/* ★ Mode Aventure : un scénario de calcul, à côté de la grande enquête. Une suite de chapitres (adventure-chapters.js),
   joués dans les villes existantes ou à l'Entrepôt. La progression est gardée dans SAVE.adv : { cur, done: { id: étoiles }, table }.
   Étoiles d'un chapitre : 3 sans erreur, 2 jusqu'à deux erreurs, 1 au-delà ; chaque étoile gagnée pour la première fois rapporte 10 XP.
   Les objets à ramasser sont solides (emprise dans C.col) et portent leur nombre en étiquette. */
import { CITY_ORDER } from '../cities/index.js';
import { M4 } from '../core/math3d.js';
import { clamp, euros, hm, mulberry32 } from '../core/util.js';
import { CHAPTERS, TABLES } from './adventure-chapters.js';
import { SFX } from './audio.js';
import { LOOKS, THIEF } from './characters.js';
import { runChrono } from './chrono.js';
import { CFG } from './config.js';
import { toMath, toWorld } from './coords.js';
import { leaveDepart } from './depart.js';
import { PASS, passDoor } from './door.js';
import { EXPRESS, setMode } from './express.js';
import { burstConfetti, fireworks, tableCell } from './investigation.js';
import { inCab, LIFT, liftZ } from './lift-core.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { isDone, lastCity, SAVE, saveGame } from './save.js';
import { coinLabel, fewestCoins, SHOP_COINS, SHOP_PLACE, SHOP_ROOM } from './shop-core.js';
import { SIMPLE } from './simple.js';
import { initSoko, pushSoko, setSokoLevel, SOKO, sokoAtExit, sokoDeadEnd, sokoDone, sokoLabels, sokoPush, sokoTarget, sokoUndo, stopSoko } from './sokoban.js';
import { S } from './state.js';
import { emote, W } from './world.js';
import { pushBox, pushDisc, pushPerson, pushPet, pushShadow, pushVehicle, vehicleSpec } from '../render/actors.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress, updateCard } from '../ui/hud.js';
import { toast } from '../ui/toast.js';
import { colCirc, colDist } from '../world/kit.js';

export const ADV = { i: 0, st: null, inDepart: false, seed: 1 };

export const advSave = () => SAVE.adv || (SAVE.adv = { cur: 0, done: {}, table: 2 });
export const advTable = () => (TABLES.includes(CFG.table) ? CFG.table : advSave().table || 2);
const chapter = () => CHAPTERS[ADV.i];
const starsFor = errors => (errors === 0 ? 3 : errors <= 2 ? 2 : 1);
const COLORS = ['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed', '#0891b2', '#db2777'];

/* ---------- entrer dans l'aventure, changer de chapitre ---------- */
export function startAdventure(i) {
  EXPRESS.mode = 'aventure'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null;
  const a = advSave(); if (i === undefined && !a.cur && !a.done[CHAPTERS[0].id] && (SAVE.depart || isDone('hameau'))) { a.done[CHAPTERS[0].id] = 3; a.cur = 1; }   /* le premier chapitre est le départ guidé : on ne le rejoue pas à qui vient de le faire */
  ADV.i = Math.max(0, Math.min(CHAPTERS.length - 1, i ?? a.cur));
  enterChapter();
}
export function advGoto(i) { leaveDepart(); ADV.inDepart = false; clearChapter(); startAdventure(i); }

function enterChapter(silent) {
  const ch = chapter(); ADV.st = null; ADV.keep = null; ADV.silent = !!silent; ADV.seed = (Date.now() % 100000) + ADV.i * 7919;
  if (ch.type === 'depart') { setMode('depart'); ADV.inDepart = true; return; }
  if (ch.type === 'soko') setSokoLevel(ch.level);
  if (W.id !== ch.city || ch.type === 'soko') loadCity(ch.city, { quiet: true }); else onAdvCity();
}

/* Appelé par le départ (game/depart.js) quand il se termine : s'il était un chapitre de l'aventure, on la reprend (et on renvoie true) */
export function endDepartChapter() {
  if (!ADV.inDepart) return false;
  ADV.inDepart = false; EXPRESS.mode = 'aventure'; completeChapter(0);
  return true;
}

/* « Passer » pendant le départ : dans l'aventure, on va au chapitre suivant (et on renvoie true) */
export function skipDepartChapter() { if (!ADV.inDepart) return false; const s = advSave(); s.cur = Math.max(s.cur, ADV.i + 1); saveGame(); advGoto(ADV.i + 1); return true; }

/* Quitter l'aventure pour un autre mode : on retire ses objets, et on sort de l'Entrepôt (qui n'est pas une ville d'enquête) */
export function leaveAdventure() {
  ADV.inDepart = false;
  if (EXPRESS.mode !== 'aventure') return;
  clearChapter(); EXPRESS.mode = 'story';
  if (!CITY_ORDER.includes(W.id)) loadCity(lastCity(), { quiet: true });
}

function clearChapter() {
  const st = ADV.st, C = W.C; ADV.st = null; stopSoko(); if (st && st.marks) S.proof = null;
  if (!st || !C) return;
  const cols = [...(st.items || []).filter(it => !it.taken), ...(st.people || [])].map(o => o.col).filter(Boolean);
  for (const c of cols) C.col.splice(C.col.indexOf(c), 1);
  if (cols.length) NAV.build(C);
}

/* points entiers du quadrillage où l'on peut se tenir, mélangés ; okPt(mx, my) : condition en plus */
function gridPoints(C, rnd, okPt) {
  const seen = NAV.reachable(C.spawn.x, C.spawn.y), out = [];
  for (let mx = -2; mx <= 20; mx++) for (let my = -2; my <= 20; my++) {
    const [x, y] = toWorld([mx, my]);
    if (!C.inside(x, y) || !NAV.free(x, y) || !seen[NAV.cell(x, y)] || W.npcs.some(p => Math.hypot(p.x - x, p.y - y) < 0.9) || (okPt && !okPt(mx, my))) continue;
    out.push({ mx, my, x, y, k: rnd() });
  }
  return out.sort((a, b) => a.k - b.k);
}
const pt = (x, y) => `(${x} ; ${y})`;
const person = (C, p, look, name, seed) => ({ ...p, name, look, z: C.zAt(p.x, p.y), yaw: Math.atan2(C.spawn.y - p.y, C.spawn.x - p.x), sc: 1, seed, anim: '', mv: 0, phase: 0 });

/* Les trois suspects : chacun annonce par un calcul le point où il se tient ; un seul calcul tombe ailleurs (le menteur) */
function makeSuspects(C, rnd) {
  const near = (p, lo, hi) => { const d = Math.hypot(p.x - C.spawn.x, p.y - C.spawn.y); return d > lo && d < hi; }, chosen = [];
  const pts = gridPoints(C, rnd, (mx, my) => mx >= 4 && mx <= 14 && my >= 3 && my <= 14);
  for (const far of [8, 30]) for (const p of pts) if (chosen.length < 3 && !chosen.includes(p) && near(p, 1.5, far) && chosen.every(q => Math.hypot(q.x - p.x, q.y - p.y) >= 2)) chosen.push(p);
  const liar = Math.floor(rnd() * chosen.length), looks = ['fleuriste', 'pecheur', 'serveur', 'biblio', 'gardien', 'cheffe'].sort(() => rnd() - 0.5), names = ['Ada', 'Léon', 'Zoé'];
  const CLAIMS = [
    (x, y) => `« Je suis au milieu du segment qui relie ${pt(x - 2, y)} et ${pt(x + 2, y)}. »`,
    (x, y) => `« Je suis au symétrique du point ${pt(x - 2, y)} par rapport à la droite d'abscisse ${x - 1}. »`,
    (x, y) => `« Je suis parti du point ${pt(x - 3, y + 2)} et j'ai fait ce déplacement : abscisse +3, ordonnée −2. »`
  ];
  const people = chosen.map((p, i) => {
    const s = person(C, p, LOOKS[looks[i]], names[i], 0.3 + i * 0.37), lie = i === liar;
    colCirc(C, p.x, p.y, 0.1);
    return { ...s, col: C.col[C.col.length - 1], liar: lie, claim: CLAIMS[i](p.mx + (lie ? 1 : 0), p.my) };   /* le menteur annonce le point d'à côté */
  });
  NAV.build(C);
  return { errors: 0, people };
}

/* La poursuite : le voleur enchaîne quatre courses entre des points entiers libres, pas trop éloignés les uns des autres */
function makeChase(C, rnd) {
  const pts = gridPoints(C, rnd), d0 = p => Math.hypot(p.x - C.spawn.x, p.y - C.spawn.y), route = [pts.find(p => d0(p) > 2 && d0(p) < 6) || pts[0]];
  while (route.length < 5) {
    const a = route[route.length - 1], n = pts.find(p => !route.includes(p) && Math.max(Math.abs(p.mx - a.mx), Math.abs(p.my - a.my)) <= 5 && Math.abs(p.mx - a.mx) + Math.abs(p.my - a.my) >= 2);
    if (!n) break; route.push(n);
  }
  /* le voleur est un chat masqué, comme dans les enquêtes : il se dessine avec pushPet */
  return { errors: 0, k: 0, route, people: [{ ...person(C, route[0], null, 'Le Chat Filou', 0.7), ...THIEF('Le Chat Filou', '#f97316', '#9a3412'), sit: false }] };
}

/* ---------- mise en place d'un chapitre, une fois sa ville chargée ---------- */
export function onAdvCity() {
  const ch = chapter(), rnd = mulberry32(ADV.seed), C = W.C; let briefed = false;   /* briefed : la consigne de cet endroit a déjà été donnée */
  if (ch.type === 'soko') {
    initSoko(); ADV.st = { errors: 0 };
    /* tout l'entrepôt à l'écran : la caméra se pose au centre du niveau, à un zoom qui dépend de sa taille */
    S.tCx = S.cx = SOKO.W / 2; S.tCy = S.cy = SOKO.H / 2;
    S.tZoom = Math.max(1, Math.min(3, Math.min(window.innerWidth, window.innerHeight * 1.6) / ((SOKO.W + SOKO.H) * (SOKO.W + SOKO.H > 18 ? 42 : 34))));   /* un grand niveau : plus de marge autour */
  }
  else if (ch.type === 'table') ADV.st = { errors: 0, round: 0, ...ch.make(rnd) };
  else if (ch.type === 'code') ADV.st = { errors: 0, ...ch.make(rnd) };
  else if (ch.type === 'shop') {
    /* On entre dans la boutique et on en sort en changeant de lieu : le chapitre continue (ADV.keep garde où il en est).
       Dehors, on attend le détective devant la porte du commerce ; dedans, toute la salle est à l'écran. */
    const kept = ADV.keep, base = kept || { errors: 0, k: 0, extra: 0, ...ch.make(rnd) }; ADV.keep = null;
    if (W.id === 'boutique') {
      ADV.st = { ...base, inside: true, tray: [] }; seatClients(); briefed = base.briefed; ADV.st.briefed = true;
      S.tCx = S.cx = SHOP_ROOM.W / 2; S.tCy = S.cy = SHOP_ROOM.H / 2; S.tZoom = clamp(Math.min(window.innerWidth, window.innerHeight * 1.6) / ((SHOP_ROOM.W + SHOP_ROOM.H) * 33), 1, 3);   /* toute la salle à l'écran, clients compris */
    } else {
      const door = C.pois.find(q => q.name === ch.poi).door;
      ADV.st = { ...base, inside: false, tray: [], people: [], door }; briefed = !!kept;
      if (kept) Object.assign(W.player, { x: door[0], y: door[1], z: C.zAt(door[0], door[1]), path: null });   /* on ressort devant la porte */
    }
  }
  else if (ch.type === 'lift') {   /* comme une boutique : on entre dans la Tour, on en sort, le chapitre continue */
    const kept = ADV.keep, base = kept || { errors: 0, round: 0, ...ch.make(rnd) }; ADV.keep = null;
    if (W.id === 'tour') {
      LIFT.floor = base.round ? base.rounds[base.round - 1].target : 0; LIFT.z = liftZ(LIFT.floor);
      /* revenu en cours de chapitre : on se retrouve dans la cabine, à l'étage où l'on s'était arrêté (le hall n'est relié à la cabine qu'au niveau 0) */
      if (LIFT.floor !== 0) Object.assign(W.player, { x: (LIFT.cab[0] + LIFT.cab[2]) / 2, y: (LIFT.cab[1] + LIFT.cab[3]) / 2, z: LIFT.z, path: null });
      ADV.st = { ...base, inside: true }; briefed = base.briefed; ADV.st.briefed = true;
      S.tCx = S.cx = 2.4; S.tCy = S.cy = 3.4; S.tZoom = clamp(Math.min(window.innerWidth, window.innerHeight * 1.2) / 380, 1, 3.2);   /* la cage au milieu de l'écran, loin de la fiche */
    } else {
      const door = toWorld(ch.at);
      ADV.st = { ...base, inside: false, door }; briefed = !!kept;
      if (kept) Object.assign(W.player, { x: door[0], y: door[1], z: C.zAt(door[0], door[1]), path: null });
    }
  }
  else if (ch.type === 'tasks') {
    const d = ch.make(rnd, TASK_API);
    ADV.st = { errors: 0, i: 0, f0: S.quizFails, ...d, steps: d.steps.map(t => { const w = toWorld(t.at); return { ...t, x: w[0], y: w[1] }; }) };
    if (d.marks) S.proof = { prims: d.marks, t: 0 };   /* une figure tracée dans la ville et sur le plan (le terrain à mesurer) */
  }
  else if (ch.type === 'speed') ADV.st = { errors: 0, round: 0, ...ch.make(rnd) };
  else if (ch.type === 'suspects') ADV.st = makeSuspects(C, rnd);
  else if (ch.type === 'chase') ADV.st = { ...makeChase(C, rnd), t0: W.time };
  /* à deux (duo) : pas de point tiré au hasard, c'est le premier joueur qui cache le trésor */
  else if (ch.type === 'mystery') { const p = gridPoints(C, rnd)[0]; ADV.st = { errors: 0, asked: 0, pt: ch.duo ? null : [p.mx, p.my], X: [0, 18], Y: [0, 18] }; }
  else if (ch.type === 'collect') {
    const d = ch.make(rnd, advTable()), spots = placeItems(C, d.items.length, rnd);
    const items = d.items.slice(0, spots.length).map((it, k) => ({ ...it, ...spots[k], z: C.zAt(spots[k].x, spots[k].y), hue: COLORS[k % COLORS.length], seed: k * 1.3, taken: false }));
    ADV.st = { errors: 0, round: 0, rounds: d.rounds, items, wanted: d.items.length };
    skipEmptyRounds();
  }
  if (!ADV.silent && !briefed) {
    const page = { who: `${ch.icon} ${ch.title}`, text: ADV.st && ADV.st.inside ? ch.inside : ch.intro };
    /* choix de la table (sauf si elle est imposée par le réglage « table ») : le chapitre est remis en place avec la table choisie */
    if (ch.tables && !TABLES.includes(CFG.table)) page.buttons = TABLES.map(t => ({ label: `Table de ${t}`, cls: t === advTable() ? 'green' : '', fn: () => { if (t !== advTable()) { advSave().table = t; saveGame(); clearChapter(); enterChapter(true); } } }));
    if (SIMPLE.on && !page.buttons && page.text === advCard().clue) { /* la bulle dit déjà tout */ }
    else if (PASS.cur) PASS.cur.after = () => openDlg([page]); else openDlg([page]);   /* on vient de passer une porte : la consigne attend que l'écran se soit rouvert */
  }
  updateCard();
}

/* Pose n objets solides et renvoie [{ x, y, col }]. Chaque objet doit rester accessible une fois TOUS les objets posés :
   on pose, on refait la grille de déplacement, on vérifie le trajet depuis le départ, et on replace ceux qui sont enfermés. */
function placeItems(C, n, rnd) {
  let kept = [];
  const near = p => { const path = NAV.path(C.spawn.x, C.spawn.y, p.x, p.y), e = path && path[path.length - 1]; return !!e && Math.hypot(e[0] - p.x, e[1] - p.y) <= 0.5; };
  for (let pass = 0; pass < 6 && kept.length < n; pass++) {
    for (const [x, y] of scatter(C, n - kept.length, rnd, kept)) { colCirc(C, x, y, 0.13); kept.push({ x, y, col: C.col[C.col.length - 1] }); }
    NAV.build(C);
    const bad = kept.filter(p => !near(p));
    for (const p of bad) C.col.splice(C.col.indexOf(p.col), 1);
    kept = kept.filter(p => !bad.includes(p));
    if (bad.length) NAV.build(C);
  }
  return kept;
}

/* cachettes possibles : atteignables à pied, hors chaussée, à l'écart des obstacles et des objets déjà posés, d'abord près du départ */
function scatter(C, n, rnd, taken) {
  const seen = NAV.reachable(C.spawn.x, C.spawn.y), [x0, y0, size] = C.view, out = [];
  const free = (x, y) => NAV.free(x, y) && seen[NAV.cell(x, y)], offRoad = (x, y) => [[0, 0], [0.15, 0], [-0.15, 0], [0, 0.15], [0, -0.15]].every(([dx, dy]) => C.roadAt(x + dx, y + dy) === 0);
  for (let t = 0; t < 40000 && out.length < n; t++) {
    const x = x0 + rnd() * size, y = y0 + rnd() * size, d = Math.hypot(x - C.spawn.x, y - C.spawn.y);
    if (d < 1 || d > (t < 20000 ? 6.5 : 30) || !free(x, y) || !offRoad(x, y)) continue;
    if ([0, 1, 2, 3, 4, 5, 6, 7].filter(k => free(x + Math.cos(k * Math.PI / 4) * 0.42, y + Math.sin(k * Math.PI / 4) * 0.42)).length < 6) continue;
    if (C.col.some(k => colDist(k, x, y) < 0.3) || W.npcs.some(p => Math.hypot(p.x - x, p.y - y) < 1) || [...taken, ...out.map(q => ({ x: q[0], y: q[1] }))].some(q => Math.hypot(q.x - x, q.y - y) < 1.3)) continue;
    out.push([x, y]);
  }
  return out;
}

const left = () => ADV.st.items.filter(it => !it.taken);
const curRound = () => ADV.st.rounds[ADV.st.round];
/* une manche sans bon objet restant est finie (toujours le cas après le dernier bon ramassage) */
function skipEmptyRounds() { const st = ADV.st; while (st.round < st.rounds.length && !curRound().sum && !left().some(it => curRound().ok(it, left()))) st.round++; }

/* ---------- bouton d'action ---------- */
export function advAction() {
  const st = ADV.st, ch = chapter(), P = W.player;
  if (EXPRESS.mode !== 'aventure' || !st || st.done) return null;
  if (ch.type === 'soko' && sokoAtExit()) return { kind: 'adv', exit: true, label: '🚪 Sortir du labyrinthe' };
  if (ch.type === 'mystery' && !st.pt) {
    const m = toMath(P.x, P.y).map(Math.round), w = toWorld(m);
    return Math.hypot(P.x - w[0], P.y - w[1]) < 0.4 ? { kind: 'adv', hide: m, label: `🙈 Cacher le trésor ici : ${pt(m[0], m[1])}` } : null;
  }
  if (ch.type === 'mystery') return { kind: 'adv', ask: true, label: '❓ Poser une question' };
  if (ch.type === 'soko') { const t = sokoTarget(); return t ? { kind: 'adv', push: t, label: t.free ? `📦 Pousser la caisse${SOKO.def.goal === 'any' ? '' : ' ' + t.k.v}` : '📦 Caisse bloquée de ce côté' } : null; }
  if (ch.type === 'table') { const c = tableCell(); return c ? { kind: 'adv', cell: c, label: '🔍 Vérifier cette case' } : null; }
  if (ch.type === 'code') { const t = toWorld(ch.at); return Math.hypot(P.x - t[0], P.y - t[1]) < 0.7 ? { kind: 'adv', code: true, label: '🔢 Taper le code' } : null; }
  if (ch.type === 'shop' && !st.inside) return Math.hypot(P.x - st.door[0], P.y - st.door[1]) < 0.75 ? { kind: 'adv', shop: true, label: `🚪 Entrer : ${ch.poi}` } : null;
  if (ch.type === 'shop') {
    if (Math.hypot(P.x - SHOP_ROOM.door[0], P.y - SHOP_ROOM.door[1]) < 0.6) return { kind: 'adv', leave: true, label: '🚪 Sortir de la boutique' };
    const s = P.y > SHOP_ROOM.counter[3] && shopSpots(st).find(([x]) => Math.abs(P.x - x) < 0.33); return s ? { kind: 'adv', ...s[1] } : null;
  }
  if (ch.type === 'lift' && !st.inside) return Math.hypot(P.x - st.door[0], P.y - st.door[1]) < 0.8 ? { kind: 'adv', tower: true, label: '🚪 Entrer dans la Tour' } : null;
  if (ch.type === 'lift') {
    if (Math.hypot(P.x - LIFT.exit[0], P.y - LIFT.exit[1]) < 0.6) return { kind: 'adv', leave: true, label: '🚪 Sortir de la Tour' };
    /* sur un palier, devant sa porte : l'escalier ramène dehors, de n'importe quel étage */
    if (P.x < LIFT.cab[0] && Math.hypot(P.x - LIFT.stairs[0], P.y - LIFT.stairs[1]) < 0.55) return { kind: 'adv', leave: true, label: "🚪 Sortir par l'escalier" };
    return inCab(P.x, P.y) && Math.abs(LIFT.z - liftZ(LIFT.floor)) < 0.02 ? { kind: 'adv', panel: true, label: "🔼 Ouvrir le panneau de l'ascenseur" } : null;
  }
  if (ch.type === 'tasks') { const t = st.steps[st.i]; return Math.hypot(P.x - t.x, P.y - t.y) < 0.8 ? { kind: 'adv', task: true, label: t.act } : null; }
  if (ch.type === 'speed') {
    const m = toMath(P.x, P.y).map(Math.round), w = toWorld(m);
    return Math.hypot(P.x - w[0], P.y - w[1]) < 0.4 ? { kind: 'adv', wait: m, label: `✋ Attendre le voleur ici : ${pt(m[0], m[1])}` } : null;
  }
  if (ch.type === 'suspects') { const s = st.people.find(q => Math.hypot(q.x - P.x, q.y - P.y) < 0.75); return s ? { kind: 'adv', sus: s, label: `💬 Interroger ${s.name}` } : null; }
  if (ch.type === 'chase') {
    const m = toMath(P.x, P.y).map(Math.round), w = toWorld(m);
    return Math.hypot(P.x - w[0], P.y - w[1]) < 0.4 ? { kind: 'adv', post: m, label: `✋ Attendre le voleur ici : ${pt(m[0], m[1])}` } : null;
  }
  let best = null, bd = 0.62;
  for (const it of left()) { const d = Math.hypot(it.x - P.x, it.y - P.y); if (d < bd) { bd = d; best = it; } }
  return best ? { kind: 'adv', item: best, label: `🎁 Ramasser : ${best.btn || best.label}` } : null;
}

export function doAdvAction(a) {
  const st = ADV.st, ch = chapter();
  const oops = msg => { st.errors++; SFX.warn(); emote(W.player, 'think'); toast(msg, 'warn'); updateCard(); };
  if (a.push) {
    /* étoiles de l'Entrepôt : le nombre de coups, comparé à celui du solveur (par) */
    if (sokoPush(a.push.k, a.push.dc, a.push.dr) && sokoDone()) { const par = SOKO.def.par || SOKO.moves; completeChapter(SOKO.moves <= par + 2 ? 0 : SOKO.moves <= par * 2 ? 1 : 3, `${SOKO.moves} coups (on peut y arriver en ${par}).`); }
    updateCard(); return;
  }
  if (a.exit) { completeChapter(st.errors); return; }
  if (a.shop) { const poi = W.C.pois.find(q => q.name === ch.poi); passDoor(() => { SHOP_PLACE.kind = ch.shop; ADV.keep = st; loadCity('boutique', { quiet: true }); }, { door: st.door, face: poi.face }); return; }
  if (a.leave) { passDoor(() => { ADV.keep = st; loadCity(ch.city, { quiet: true }); }); return; }
  if (a.tower) { passDoor(() => { ADV.keep = st; loadCity('tour', { quiet: true }); }); return; }
  if (a.panel) {   /* l'étage à taper (touche + / −) : la cabine y va, puis on passe au trajet suivant */
    const r = curRound();
    openDlg([{ who: "🔼 Le panneau de l'ascenseur", text: `${r.text}\nTape le numéro de cet étage.`, num: { answer: r.target, hint: r.hint, signed: true, onGood: tries => { st.errors += tries; r.ok = true; return 0; } } }], () => {
      if (!r.ok) return;
      LIFT.floor = r.target; st.round++; SFX.ok();
      if (st.round >= st.rounds.length) completeChapter(st.errors, st.errors ? '' : 'Tous les étages trouvés du premier coup !'); else { toast('🔼 En route ! Lis la demande suivante pendant le trajet.', 'ok'); updateCard(); }
    });
    return;
  }
  if (a.till) {   /* la caisse enregistreuse : le prix à taper, l'énigme à côté du pavé */
    const c = st.clients[st.k];
    openDlg([{ who: `📃 ${ch.title}`, text: `${c.say}\n${c.q}`, table: c.table, num: { answer: c.answer, hint: c.hint, signed: c.signed, onGood: tries => { st.errors += tries; c.paid = true; return 0; } } }], () => { if (c.paid) nextClient(`✔ ${c.done}`); });
    return;
  }
  if (a.task) {
    const t = st.steps[st.i];
    if (!t.chrono) { openDlg(t.pages(st), nextTask); return; }
    /* épreuve chronométrée (game/chrono.js) : l'objectif atteint vaut trois étoiles ; en dessous de 3 réponses sur 10 visées, on recommence */
    runChrono({ title: ch.title, ...t.chrono }, good => {
      const g = t.chrono.goal;
      if (good < Math.ceil(g * 0.3)) { SFX.warn(); toast(`${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} : il en faut au moins ${Math.ceil(g * 0.3)}. Relance le chrono !`, 'warn'); return; }
      st.errors += good >= g ? 0 : good >= Math.ceil(g * 0.6) ? 1 : 3; st.note = `${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} en ${t.chrono.seconds} secondes (objectif : ${g}).`; nextTask();
    });
    return;
  }
  if (a.wait) {
    const r = curRound();
    if (a.wait[0] !== r.target[0] || a.wait[1] !== r.target[1]) { oops(`Le voleur n'arrive pas ici. ${r.hint}`); return; }
    st.round++; SFX.ok(); if (st.round >= st.rounds.length) completeChapter(st.errors); else { toast('✔ Il arrive bien là… et repart aussitôt !', 'ok'); updateCard(); }
    return;
  }
  if (a.coin) { if (st.tray.length < 12) { st.tray.push(a.coin); SFX.click(); } else toast('Le plateau est plein.', 'warn'); return; }
  if (a.back) { st.tray = []; SFX.click(); return; }
  if (a.give) { giveChange(); return; }
  if (a.hide) {   /* à deux : le trésor est caché, le détective revient au départ pour ne rien trahir, et on passe l'appareil */
    st.pt = a.hide; const C = W.C; Object.assign(W.player, { x: C.spawn.x, y: C.spawn.y, z: C.zAt(C.spawn.x, C.spawn.y), path: null }); SFX.ok();
    openDlg([{ who: '🙈 Trésor caché !', text: "Le détective est revenu à son point de départ. Passe l'appareil au deuxième joueur : à lui de retrouver le trésor en posant des questions." }]);
    updateCard(); return;
  }
  if (a.ask) {   /* le point mystère : deux questions fermées (chacune coupe en deux ce qui reste possible), ou annoncer le point où l'on se tient */
    const here = toMath(W.player.x, W.player.y).map(Math.round), buttons = [];
    const q = (axis, word, i) => {
      const [lo, hi] = st[axis]; if (lo === hi) return;
      const m = Math.floor((lo + hi) / 2);
      buttons.push({ label: `${word} > ${m} ?`, cls: '', fn: () => { st.asked++; const yes = st.pt[i] > m; st[axis] = yes ? [m + 1, hi] : [lo, m]; toast(`${word} supérieure à ${m} ? ${yes ? 'Oui.' : 'Non.'}`, 'ok'); updateCard(); } });
    };
    q('X', 'Abscisse', 0); q('Y', 'Ordonnée', 1);
    buttons.push({ label: `Il est ici : ${pt(here[0], here[1])} !`, cls: 'green', fn: () => {
      if (here[0] === st.pt[0] && here[1] === st.pt[1]) completeChapter(st.errors + (st.asked > 10 ? 1 : 0) + (st.asked > 14 ? 2 : 0), `Trouvé en ${st.asked} question${st.asked > 1 ? 's' : ''}${st.errors ? ` et ${st.errors} erreur${st.errors > 1 ? 's' : ''}` : ''}.`);
      else oops("Le trésor n'est pas ici. Relis ce que tu sais déjà sur son abscisse et son ordonnée.");
    } });
    openDlg([{ who: '❓ Le point mystère', text: 'Choisis une question, ou annonce le point où tu te tiens. Moins tu poses de questions, plus tu gagnes d\'étoiles.', buttons }]);
    return;
  }
  if (a.sus) {
    const s = a.sus;
    openDlg([{ who: `🕵️ ${s.name}`, text: `${s.claim}\nIl se tient au point que tu lis sous ses pieds, sur le quadrillage. Son calcul tombe-t-il juste ?`, buttons: [
      { label: 'Il dit vrai', cls: '', fn: () => {} },
      { label: "Il ment : je l'accuse !", cls: 'green', fn: () => { if (s.liar) completeChapter(st.errors); else oops(`Le calcul de ${s.name} tombe juste : ce n'est pas le voleur.`); } }] }]);
    return;
  }
  if (a.post) {
    const target = st.route[st.k + 1], th = st.people[0];
    if (a.post[0] !== target.mx || a.post[1] !== target.my) { oops("Le voleur n'arrive pas ici. Refais le calcul : l'abscisse d'abord, puis l'ordonnée."); return; }
    Object.assign(th, { x: target.x, y: target.y, z: W.C.zAt(target.x, target.y), mx: target.mx, my: target.my }); st.k++; SFX.ok();
    if (st.k >= st.route.length - 1) { const secs = Math.round(W.time - st.t0), slow = secs > 150; completeChapter(st.errors + (slow ? 1 : 0), `${st.errors ? `${st.errors} erreur${st.errors > 1 ? 's' : ''}` : 'Aucune erreur'}, ${secs} s${slow ? ' (plus de 2 min 30 : une étoile de moins)' : ''}.`); }
    else toast('✔ Il arrive bien là… mais il repart aussitôt !', 'ok');
    updateCard(); return;
  }
  if (a.cell) {
    const v = a.cell[0] * a.cell[1], want = st.rounds[st.round].v;
    if (v === want) { SFX.ok(); toast(`✔ ${a.cell[0]} × ${a.cell[1]} = ${v}`, 'ok'); st.round++; if (st.round >= st.rounds.length) completeChapter(st.errors); }
    else oops(`Cette case vaut ${a.cell[0]} × ${a.cell[1]} = ${v} : ce n'est pas ${want}.`);
    updateCard(); return;
  }
  if (a.code) {
    openDlg([{ who: `${ch.icon} ${ch.title}`, text: st.text, num: { answer: st.answer, hint: st.hint, onGood: tries => { st.errors = tries; st.solved = true; return 0; } } }], () => { if (st.solved) completeChapter(st.errors); });
    return;
  }
  const it = a.item, r = curRound(), rest = left();
  const take = () => { it.taken = true; W.C.col.splice(W.C.col.indexOf(it.col), 1); NAV.build(W.C); SFX.ok(); };
  if (r.sum) {   /* manche « total à atteindre » : on additionne ce qu'on ramasse, sans jamais dépasser */
    const total = (st.total || 0) + it.v;
    if (total > r.sum) { oops(`Avec cet objet, le total ferait ${r.unit(total)} : c'est trop. Il t'en faut ${r.unit(r.sum)} exactement.`); return; }
    take(); st.total = total;
    if (total === r.sum) { st.round++; st.total = 0; if (st.round >= st.rounds.length) completeChapter(st.errors); }
    else if (!left().some(q => total + q.v <= r.sum)) toast("Plus aucun objet ne convient : il faut recommencer (bouton « Recommencer »).", 'warn');
    else toast(`✔ Total : ${r.unit(total)}.`, 'ok');
    updateCard(); return;
  }
  if (!r.ok(it, rest)) { oops(r.why(it, rest)); return; }
  take();
  const before = st.round; skipEmptyRounds();
  if (st.round >= st.rounds.length) completeChapter(st.errors);
  else toast(st.round !== before ? '✔ Bien joué ! Manche suivante.' : `✔ ${it.label} : c'est un bon.`, 'ok');
  updateCard();
}

export function advUndo() { if (chapter().type === 'soko' && ADV.st && !ADV.st.done && sokoUndo()) updateCard(); }
export function advReset() { if (EXPRESS.mode === 'aventure') { clearChapter(); enterChapter(true); } }
/* debug : valider le chapitre sans le jouer */
export function advSkip() { if (EXPRESS.mode === 'aventure' || ADV.inDepart) { ADV.inDepart = false; EXPRESS.mode = 'aventure'; if (!ADV.st) ADV.st = { errors: 0 }; completeChapter(0); } }

/* À chaque image : dans le labyrinthe, entrer dans une impasse compte une erreur (une seule fois par impasse) */
export function tickAdv() {
  if (EXPRESS.mode !== 'aventure' || !ADV.st) { if (ADV.ride) { W.player.riding = false; ADV.ride = null; } return; }
  tickRide();
  if (W.id === 'tour') {   /* la cabine rejoint son étage, le détective et la caméra montent ou descendent avec elle */
    const dt = clamp(W.time - (ADV.tLift ?? W.time), 0, 0.1), d = liftZ(LIFT.floor) - LIFT.z, P = W.player; ADV.tLift = W.time;
    LIFT.z += Math.sign(d) * Math.min(Math.abs(d), dt * 1.4);
    if (P.x < LIFT.cab[2]) P.z = LIFT.z;   /* dans la cabine comme sur le palier où elle s'est arrêtée */
    S.cz = LIFT.z;
  }
  if (ADV.st.done || !SOKO.on || !sokoDeadEnd()) return;
  ADV.st.errors++; SFX.warn(); emote(W.player, 'think'); toast("Impasse ! Ce n'était pas le bon résultat : reviens au carrefour.", 'warn'); updateCard();
}

/* ---------- fin d'un chapitre ---------- */
/* ---------- les boutiques (chapitres « shop ») : voir shop-core.js pour la disposition de la salle ---------- */
const SHOP_LOOKS = ['grandmere', 'sportif', 'fleuriste', 'peintre', 'pecheur', 'musicien', 'biblio', 'cheminot'];
/* le client servi devant le comptoir, les suivants en file ; l'étiquette du premier rappelle sa commande en deux mots */
function seatClients() {
  const st = ADV.st, C = W.C, spots = [SHOP_ROOM.client, ...SHOP_ROOM.queue];
  st.people = st.clients.slice(st.k).map((c, i) => ({ ...person(C, { x: spots[i][0], y: spots[i][1] }, LOOKS[SHOP_LOOKS[(st.k + i) % SHOP_LOOKS.length]], i ? '' : c.tag, 0.3 + (st.k + i) * 0.41), yaw: Math.PI / 2 }));
}
/* client servi : le suivant avance, ou le chapitre se termine */
function nextClient(msg) {
  const st = ADV.st; st.k++; st.tray = []; SFX.ok(); seatClients();
  if (st.k < st.clients.length) { toast(`${msg} Au client suivant !`, 'ok'); updateCard(); return; }
  /* à la boulangerie l'objectif est double : la monnaie juste, et avec le moins de pièces possible (sinon, une étoile de moins) */
  if (chapter().shop !== 'bakery') completeChapter(st.errors, st.errors ? '' : 'Tous les prix justes du premier coup !');
  else completeChapter(st.errors + (st.extra ? 1 : 0), st.extra ? `Monnaie juste pour tout le monde. ${st.extra} fois, tu aurais pu la rendre avec moins de pièces et de billets : une étoile de moins.` : 'Monnaie juste pour tout le monde, et toujours avec le moins de pièces possible !');
}
/* Boulangerie : une monnaie fausse compte une erreur (on dit ce qui a été rendu, pas ce qu'il fallait) ; une monnaie juste
   avec plus de pièces que nécessaire est acceptée, mais coûte une étoile au bilan. */
function giveChange() {
  const st = ADV.st, c = st.clients[st.k], due = c.pay - c.price, sum = st.tray.reduce((a, b) => a + b, 0);
  if (sum !== due) { st.errors++; SFX.warn(); emote(W.player, 'think'); toast(`Tu rends ${euros(sum)}. Ajouté au prix, cela fait ${euros(c.price + sum)} : ce n'est pas ce que le client a donné.`, 'warn'); updateCard(); return; }
  if (st.tray.length > fewestCoins(due)) st.extra++;
  nextClient(`✔ ${euros(c.price)} + ${euros(due)} = ${euros(c.pay)}.`);
}
/* ce qu'on peut utiliser sur le comptoir : [x, action] ; le détective s'en sert en se tenant derrière, à la même abscisse */
const shopSpots = st => (chapter().shop !== 'bakery' ? [[SHOP_ROOM.tillX, { till: true, label: '📃 Encaisser à la caisse' }]]
  : [...(st.tray.length ? [[SHOP_ROOM.giveX, { give: true, label: '🤝 Rendre cette monnaie au client' }], [SHOP_ROOM.binX, { back: true, label: '↩ Tout remettre dans le tiroir' }]] : []),
    ...SHOP_COINS.map((v, i) => [SHOP_ROOM.slotX(i), { coin: v, label: `💰 Prendre ${v >= 500 ? 'un billet de' : 'une pièce de'} ${coinLabel(v)}` }])]);
/* un clic sur l'un d'eux : où aller se placer pour s'en servir (ui/input.js y mène le détective puis déclenche l'action) */
export function advTap(sx, sy, cam) {
  const st = ADV.st; if (EXPRESS.mode !== 'aventure' || !st || !st.inside || st.done) return null;
  for (const [x] of shopSpots(st)) { const q = cam.proj(x, SHOP_ROOM.rowY, SHOP_ROOM.top + 0.05); if (Math.hypot(sx - q.x, sy - q.y) < 26) return { x, y: SHOP_ROOM.standY }; }
  return null;
}

/* ---------- chapitres « tasks » (adventure-time.js) : ce que leurs dialogues peuvent faire ---------- */
function nextTask() {
  const st = ADV.st; st.i++;
  if (st.i >= st.steps.length) completeChapter(st.errors + S.quizFails - st.f0, st.note || ''); else updateCard();   /* les mauvais choix d'un quiz sont comptés par le dialogue (S.quizFails) */
}
const TASK_API = {
  tries: n => { ADV.st.errors += n; return 0; },
  oops: msg => { ADV.st.errors++; SFX.warn(); emote(W.player, 'think'); toast(msg, 'warn'); updateCard(); },
  /* le trajet en bus : on voit le bus rouler de l'arrêt au terminus (rue d'abord le long des abscisses, puis des ordonnées), la caméra le suit ;
     sans animation (réglage du système, ou PASS.instant pour les tests), on arrive tout de suite */
  ride(at, clock, note) {
    const w = toWorld(at), C = W.C, P = W.player, arrive = () => {
      Object.assign(P, { x: w[0], y: w[1], z: C.zAt(w[0], w[1]), path: null, riding: false }); ADV.st.clock = clock; ADV.st.note = note; SFX.ok(); toast(`🚌 Terminus de ta course : il est ${hm(clock)}.`, 'ok');
      const r = ADV.ride; ADV.ride = null; W.frozen = !!S.dlg; if (r && r.after) r.after();
    };
    if (PASS.instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { arrive(); return; }
    const a = [Math.round(P.x), Math.round(P.y)], pts = [a, [w[0], a[1]], w].filter((p, i, arr) => !i || Math.hypot(p[0] - arr[i - 1][0], p[1] - arr[i - 1][1]) > 0.01);
    let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    ADV.ride = { t0: W.time, pts, len, dur: clamp(len / 3.2, 1.2, 5), arrive, after: null, bus: { type: 'bus', spec: vehicleSpec('bus', '#f59e0b'), x: a[0], y: a[1], z: 0, yaw: 0, wAng: 0, cur: 1, acc: 0 } };
    P.riding = true; P.path = null; W.frozen = true; SFX.click();
  },
  next: () => { if (ADV.ride) ADV.ride.after = nextTask; else nextTask(); }   /* pendant un trajet, l'étape suivante attend le terminus */
};
/* à chaque image : le bus avance le long de son trajet, le détective (caché à bord) et la caméra avec lui */
function tickRide() {
  const r = ADV.ride; if (!r) return;
  const u = clamp((W.time - r.t0) / r.dur, 0, 1), e = u * u * (3 - 2 * u); let d = e * r.len, P = W.player, b = r.bus;
  for (let i = 1; i < r.pts.length; i++) {
    const p = r.pts[i - 1], q = r.pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (d <= L || i === r.pts.length - 1) { const k = Math.min(1, d / L), tx = (q[0] - p[0]) / L, ty = (q[1] - p[1]) / L, off = 0.22 * W.C.lane;   /* sur sa voie, à droite de l'axe */
      b.wAng += Math.hypot(p[0] + (q[0] - p[0]) * k + ty * off - b.x, p[1] + (q[1] - p[1]) * k - tx * off - b.y) / b.spec.rW;
      b.x = p[0] + (q[0] - p[0]) * k + ty * off; b.y = p[1] + (q[1] - p[1]) * k - tx * off; b.yaw = Math.atan2(ty, tx); break; }
    d -= L;
  }
  P.x = b.x; P.y = b.y; P.z = W.C.zAt(b.x, b.y);
  if (u >= 1) r.arrive();
}

function completeChapter(errors, note) {
  const ch = chapter(), s = advSave(), stars = starsFor(errors), gain = Math.max(0, stars - (s.done[ch.id] || 0)) * 10, last = ADV.i >= CHAPTERS.length - 1;
  if (ADV.st) ADV.st.done = true;
  s.done[ch.id] = Math.max(s.done[ch.id] || 0, stars); if (!last) s.cur = Math.max(s.cur, ADV.i + 1);
  SAVE.xp = (SAVE.xp || 0) + gain; saveGame(); renderProgress(); updateCard();
  burstConfetti(W.player.x, W.player.y); SFX.ok(); emote(W.player, 'cheer', 3); if (last) fireworks();
  const text = `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}  ${note || (errors ? `${errors} erreur${errors > 1 ? 's' : ''}.` : 'Sans une seule erreur !')}${gain ? ` +${gain} XP.` : ''}`
    + (last ? "\nC'était le dernier chapitre : l'aventure est terminée. Bravo ! Tu peux rejouer n'importe quel chapitre pour gagner les étoiles qui te manquent." : `\nChapitre suivant : ${CHAPTERS[ADV.i + 1].icon} ${CHAPTERS[ADV.i + 1].title}.`);
  const buttons = [{ label: '↺ Rejouer', cls: '', fn: () => advGoto(ADV.i) }];
  if (!last) buttons.push({ label: 'Chapitre suivant →', cls: 'green', fn: () => advGoto(ADV.i + 1) });
  openDlg([{ who: `🏅 ${ch.title} : chapitre réussi`, text, buttons }]);
}

/* y a-t-il quelque chose à annuler ou à recommencer dans ce chapitre ? */
export const advDirty = () => !!ADV.st && !ADV.st.done && (SOKO.moves > 0 || !!ADV.st.errors || !!ADV.st.total);

/* ---------- fiche d'objectif (ui/hud.js) ---------- */
export function advCard() {
  const ch = chapter(), st = ADV.st, s = advSave(), base = { icon: ch.icon, chapter: `Aventure • chapitre ${ADV.i + 1}/${CHAPTERS.length}`, title: ch.title, hint: ch.hint, soko: false, i: ADV.i, n: CHAPTERS.length, done: s.done };
  if (!st) return { ...base, clue: ch.intro, meta: '' };
  if (st.done) return { ...base, clue: 'Chapitre réussi !', meta: `${'★'.repeat(s.done[ch.id] || 0)}` };
  const err = st.errors ? ` • ${st.errors} erreur${st.errors > 1 ? 's' : ''}` : '';
  if (ch.type === 'soko') return { ...base, soko: true, clue: ch.intro, meta: `${SOKO.moves} coup${SOKO.moves > 1 ? 's' : ''}` };
  if (ch.type === 'table') return { ...base, clue: `Trouve une case qui vaut ${st.rounds[st.round].v}, et va dessus.`, meta: `Case ${st.round + 1}/${st.rounds.length}${err}` };
  if (ch.type === 'code') return { ...base, clue: ch.intro, meta: 'Le code a trois chiffres' };
  if (ch.type === 'shop' && !st.inside) return { ...base, clue: ch.intro, meta: `${st.clients.length - st.k} client${st.clients.length - st.k > 1 ? 's' : ''} à servir${err}` };
  if (ch.type === 'shop') { const c = st.clients[st.k], bak = ch.shop === 'bakery'; return { ...base, clue: `${c.say}\n${bak ? 'Prends sa monnaie, puis rends-la sur le plateau noir.' : 'Va à la caisse, et tape ta réponse.'}`, meta: `Client ${st.k + 1}/${st.clients.length}${bak ? ' • objectif : le moins de pièces possible' : ''}${err}` }; }
  if (ch.type === 'lift' && !st.inside) return { ...base, clue: ch.intro, meta: `${st.rounds.length - st.round} trajet${st.rounds.length - st.round > 1 ? 's' : ''} à faire${err}` };
  if (ch.type === 'lift') return { ...base, clue: `${curRound().text}\nEntre dans la cabine, et tape l'étage.`, meta: `Trajet ${st.round + 1}/${st.rounds.length}${err}` };
  if (ch.type === 'tasks') return { ...base, clue: st.steps[st.i].card, meta: `${st.clock !== undefined ? `🕑 Il est ${hm(st.clock)}` : `Étape ${st.i + 1}/${st.steps.length}`}${err}` };
  if (ch.type === 'speed') return { ...base, clue: curRound().text, meta: `Course ${st.round + 1}/${st.rounds.length}${err}` };
  if (ch.type === 'mystery' && !st.pt) return { ...base, clue: 'Premier joueur : va sur un point, et cache le trésor. L\'autre ne regarde pas !', meta: 'À deux joueurs' };
  if (ch.type === 'mystery') return { ...base, clue: ch.intro, meta: `Abscisse entre ${st.X[0]} et ${st.X[1]} • ordonnée entre ${st.Y[0]} et ${st.Y[1]} • ${st.asked} question${st.asked > 1 ? 's' : ''}${err}` };
  if (ch.type === 'suspects') return { ...base, clue: ch.intro, meta: `${st.people.length} suspects${err}` };
  if (ch.type === 'chase') {
    const a = st.route[st.k], b = st.route[st.k + 1], sg = d => (d > 0 ? `+${d}` : d < 0 ? `−${-d}` : '+0');
    return { ...base, clue: `Le voleur est au point ${pt(a.mx, a.my)}. Il crie : « abscisse ${sg(b.mx - a.mx)}, ordonnée ${sg(b.my - a.my)} ! » Va l'attendre au point où il arrive.`, meta: `Course ${st.k + 1}/${st.route.length - 1}${err}` };
  }
  const r = curRound(); if (!r) return { ...base, clue: ch.intro, meta: '' };
  if (r.sum) return { ...base, clue: r.text, meta: `Total : ${r.unit(st.total || 0)} sur ${r.unit(r.sum)}${err}` };
  const good = left().filter(it => r.ok(it, left())).length;
  return { ...base, clue: r.text, meta: (st.rounds.length > 1 ? `Manche ${st.round + 1}/${st.rounds.length}` : `Encore ${good} à ramasser`) + err };
}

/* ---------- affichage : objets à ramasser, caisses, étiquettes ---------- */
export function pushAdv(I, t) {
  if (EXPRESS.mode !== 'aventure' || !ADV.st) return;
  if (SOKO.on) pushSoko(I, t);
  for (const p of ADV.st.people || []) { if (p.cat) pushPet(I, p, t); else pushPerson(I, p, t); }
  if (ADV.ride) pushVehicle(I, ADV.ride.bus, W.C);   /* le bus qui emmène le détective */
  (ADV.st.tray || []).forEach((v, j) => {   /* la monnaie posée sur le plateau : billets en rectangles, pièces en disques, rangés par quatre */
    const x = SHOP_ROOM.giveX - 0.24 + (j % 4) * 0.16, y = SHOP_ROOM.rowY + 0.12 - Math.floor(j / 4) * 0.12, z = SHOP_ROOM.top + 0.03 + j * 0.001;
    if (v >= 500) pushBox(I, M4.T(x, y, z), 0.15, 0.09, 0.008, v === 1000 ? '#e08f86' : '#a9b9af', 0, 0, 0, true);
    else pushDisc(I, x, y, z, 0.055, 0.055, 0, v >= 100 ? [0.86, 0.84, 0.8, 1] : v === 5 ? [0.81, 0.53, 0.32, 1] : [0.9, 0.73, 0.25, 1]);
  });
  for (const it of ADV.st.items || []) {
    if (it.taken) continue;
    const M = M4.mul(M4.T(it.x, it.y, it.z + 0.03 * Math.sin(t * 2.4 + it.seed) + 0.03), M4.RZ(it.seed));
    pushShadow(I, it.x, it.y, it.z, 0.12);
    pushBox(I, M, 0.2, 0.2, 0.18, it.hue, 0, 0, 0.09); pushBox(I, M, 0.21, 0.05, 0.185, '#fef3c7', 0, 0, 0.09, true); pushBox(I, M, 0.05, 0.21, 0.185, '#fef3c7', 0, 0, 0.09, true);
  }
}
export function advLabels() {
  if (EXPRESS.mode !== 'aventure' || !ADV.st) return [];
  const out = SOKO.on ? sokoLabels() : [], o = { bg: 'rgba(15,23,42,0.92)', fg: '#fff', font: '800 12.5px sans-serif', h: 21, noStroke: true };
  for (const it of ADV.st.items || []) if (!it.taken) out.push({ x: it.x, y: it.y, z: it.z + 0.42, text: it.label, pie: it.pie, o });
  for (const p of ADV.st.people || []) if (p.name) out.push({ x: p.x, y: p.y, z: p.z + 0.66, text: p.name, o });
  /* manche où le détective « porte » un nombre (compléments) : il s'affiche au-dessus de lui, en gros */
  const r = ADV.st.rounds && !ADV.st.done ? curRound() : null, P = W.player;
  if (r && r.carry !== undefined) out.push({ x: P.x, y: P.y, z: (P.z || 0) + 1.05, text: String(r.carry), o: { bg: '#f59e0b', fg: '#17202a', font: '800 17px sans-serif', h: 28, noStroke: true } });
  const ch = chapter(), st = ADV.st;
  if (ch.type === 'lift' && !st.done && !st.inside) out.push({ x: st.door[0], y: st.door[1], z: 0.55, text: "🚪 Tour de l'Horloge", o });
  if (ch.type === 'lift' && st.inside) {   /* le numéro de chaque palier, et la sortie */
    if (Math.abs(LIFT.z - liftZ(LIFT.floor)) < 0.02) out.push({ x: LIFT.stairs[0], y: LIFT.stairs[1], z: LIFT.z + 0.75, text: '🚪 Escalier', o });
    for (let n = LIFT.min; n <= LIFT.max; n++) out.push({ x: LIFT.ledge[0] + 0.7, y: LIFT.ledge[3] - 0.5, z: liftZ(n) + 0.3, text: n === 0 ? 'Étage 0' : `Étage ${String(n).replace('-', '−')}`, o: n === LIFT.floor ? { ...o, bg: '#f59e0b', fg: '#17202a' } : o });
    out.push({ x: LIFT.exit[0], y: LIFT.exit[1], z: liftZ(0) + 0.5, text: '🚪 Sortie', o });
  }
  if (ch.type === 'tasks' && !st.done) { const t = st.steps[st.i]; out.push({ x: t.x, y: t.y, z: 0.5, text: t.label, o }); }
  if (ch.type === 'shop' && !st.done && !st.inside) out.push({ x: st.door[0], y: st.door[1], z: 0.55, text: `🚪 ${ch.poi}`, o });
  if (ch.type === 'shop' && st.inside && !st.done) {
    out.push({ x: SHOP_ROOM.door[0], y: SHOP_ROOM.door[1] - 0.3, z: 0.3, text: '🚪 Sortie', o });
    if (ch.shop !== 'bakery') out.push({ x: SHOP_ROOM.tillX, y: SHOP_ROOM.rowY, z: SHOP_ROOM.top + 0.6, text: '📃 Caisse', o });
    else {   /* la valeur de chaque casier, et ce qu'il y a sur le plateau (sans le total : compter, c'est l'exercice) */
      SHOP_COINS.forEach((v, i) => out.push({ x: SHOP_ROOM.slotX(i), y: SHOP_ROOM.rowY, z: SHOP_ROOM.top + 0.32, text: coinLabel(v), o }));
      out.push({ x: SHOP_ROOM.giveX, y: SHOP_ROOM.rowY, z: SHOP_ROOM.top + 0.32, text: st.tray.length ? st.tray.map(coinLabel).join(' + ') : 'Plateau vide', o: { ...o, bg: '#fff', fg: '#17202a' } });
    }
  }
  if (chapter().type === 'code' && !ADV.st.done) { const t = toWorld(chapter().at); out.push({ x: t[0], y: t[1], z: 0.5, text: '🔢 Digicode', o }); }
  return out;
}

/* l'heure du scénario, quand le chapitre en a une (fiches horaires) : l'horloge de la barre du haut l'affiche */
export const advClock = () => (EXPRESS.mode === 'aventure' && ADV.st && !ADV.st.done && ADV.st.clock !== undefined ? ADV.st.clock : null);

/* pour la barre de debug et les tests */
export const advChapters = () => CHAPTERS.map((c, i) => [i, `${i + 1}. ${c.icon} ${c.title}`]);
export const advAnswer = () => {
  const st = ADV.st, ch = chapter(); if (EXPRESS.mode !== 'aventure' || !st || st.done) return '';
  if (ch.type === 'code') return `code ${st.answer}`;
  if (ch.type === 'shop') { const c = st.clients[st.k]; return !st.inside ? `entrer : ${ch.poi}` : !c ? '' : ch.shop === 'bakery' ? `rendre ${euros(c.pay - c.price)}` : `taper ${String(c.answer).replace('.', ',')}`; }
  if (ch.type === 'tasks') return `aller à ${pt(...st.steps[st.i].at)} et répondre`;
  if (ch.type === 'lift') return !st.inside ? 'entrer dans la Tour' : `étage ${curRound().target}`;
  if (ch.type === 'speed') return `se poster en ${pt(...curRound().target)}`;
  if (ch.type === 'table') return `une case qui vaut ${st.rounds[st.round].v}`;
  if (ch.type === 'mystery') return st.pt ? `le point ${pt(st.pt[0], st.pt[1])}` : 'trésor pas encore caché';
  if (ch.type === 'suspects') return `le menteur : ${st.people.find(p => p.liar).name}`;
  if (ch.type === 'chase') return `se poster en ${pt(st.route[st.k + 1].mx, st.route[st.k + 1].my)}`;
  if (ch.type === 'collect' && curRound().sum) return `total ${curRound().unit(curRound().sum)}`;
  if (ch.type === 'collect') return left().filter(it => curRound().ok(it, left())).map(it => { const m = toMath(it.x, it.y); return `${it.label} vers (${Math.round(m[0])} ; ${Math.round(m[1])})`; }).join(', ');
  return 'pousser les caisses (voir solveSoko)';
};
