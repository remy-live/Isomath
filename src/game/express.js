/* Affaires express et défi du jour : déroulement, chrono, étoiles, suspects attrapés, niveau qui s'adapte.
   Les énigmes elles-mêmes sont dans express-cases.js. */
import { CITY_ORDER } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { angDiff, fmtCoord, hashStr, mulberry32 } from '../core/util.js';
import { advGoto, leaveAdventure, onAdvCity } from './adventure.js';
import { SFX } from './audio.js';
import { CFG } from './config.js';
import { onFloor, toMath, toWorld } from './coords.js';
import { unlockedBy } from './cosmetics.js';
import { startDepart } from './depart.js';
import { makeCase, TIER_LVL } from './express-cases.js';
import { leaveDepart } from './ile.js';
import { burstConfetti, tableCell, walkTo } from './investigation.js';
import { loadCity } from './loader.js';
import { leaveMaison } from './maison.js';
import { NAV } from './nav.js';
import { POV } from './pov.js';
import { startReveal } from './reveal.js';
import { earnPov, povUnlockPage } from './reward.js';
import { SAVE, saveGame } from './save.js';
import { ledThere, SIMPLE } from './simple.js';
import { GRADES, MASTER, recordSkill } from './skills.js';
import { S } from './state.js';
import { recordMiss } from './suivi.js';
import { SUSPECTS } from './suspects.js';
import { leaveVisit } from './visit.js';
import { W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { clearDraft } from '../ui/draft.js';
import { renderProgress, updateCard } from '../ui/hud.js';
import { setPov } from '../ui/input.js';
import { toast } from '../ui/toast.js';

/* mode : 'story' (grande enquête), 'express' (affaires à la suite), 'daily' (défi du jour : 5 affaires identiques pour tous) ou 'depart' (le départ guidé, voir depart.js) */
export const EXPRESS = { mode: 'story', found: [], cats: [], cur: null, t: 0, running: false, errs: 0, hints: 0, par: 60, revealed: false, daily: null, cand: null, candSet: null, candCity: null };

export const DAILY_TIERS = [1, 1, 2, 2, 3];

export function exSave() {
  const e = SAVE.express || (SAVE.express = {});
  e.skills ??= {}; e.coins ??= 0;
  e.tier ??= 1; e.auto ??= true; e.up ??= 0; e.down ??= 0; e.solved ??= 0; e.suspects ??= []; e.log ??= []; e.daily ??= {}; e.name ??= '';
  return e;
}

export const fmtT = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;


/* Points où l'on peut cacher un suspect : coordonnées entières, praticables et atteignables depuis le départ
   (les chaussées sont admises : dans une ville quadrillée, les rues passent justement par les points entiers) */
function candidates() {
  if (EXPRESS.candCity === W.id) return;
  const C = W.C, { ox, oy } = C.math; let sx = C.spawn.x, sy = C.spawn.y;
  if (!NAV.free(sx, sy)) { const c = NAV.nearest(NAV.cell(sx, sy)); if (c >= 0) [sx, sy] = NAV.pos(c); }
  const reach = NAV.reachable(sx, sy), K = [];
  for (let wy = 1; wy <= 17; wy++) for (let wx = 1; wx <= 17; wx++) {
    if (!reach[NAV.cell(wx, wy)]) continue;
    if (![[0, 0], [0.13, 0], [-0.13, 0], [0, 0.13], [0, -0.13]].every(([dx, dy]) => NAV.free(wx + dx, wy + dy))) continue;
    K.push([wx - ox, wy - oy]);
  }
  EXPRESS.cand = K; EXPRESS.candSet = new Set(K.map(p => p.join(','))); EXPRESS.candCity = W.id;
}

/* Contexte donné aux modèles d'affaires (voir express-cases.js) */
export function caseContext(rng = Math.random) {
  candidates();
  const { ox, oy } = W.C.math, K = EXPRESS.cand, set = EXPRESS.candSet;
  /* affiches que l'on peut aller lire (près d'un point praticable) : { title, look, m : position de lecture dans le repère maths } */
  const posters = (W.C.posters || []).map(p => ({ title: p.title, look: p.look, m: toMath(p.look.x, p.look.y) }))
    .filter(p => K.some(k => Math.hypot(k[0] - p.m[0], k[1] - p.m[1]) < 1));
  /* lieux nommés avec une adresse entière (repère maths) */
  const places = W.C.pois.filter(p => Number.isInteger(p.ax) && Number.isInteger(p.ay)).map(p => ({ name: p.name, m: toMath(p.ax, p.ay) }))
    .filter((p, i, all) => all.findIndex(q => q.name === p.name) === i);
  return { fete: W.C.fete || null, posters, places, r: rng, ri: (a, b) => a + Math.floor(rng() * (b - a + 1)), pick: t => t[Math.floor(rng() * t.length)], sgn: () => (rng() < 0.5 ? -1 : 1),
    K, has: (x, y) => set.has(x + ',' + y), inMap: (x, y) => x + ox >= 0.5 && x + ox <= 17.5 && y + oy >= 0.5 && y + oy <= 17.5,
    xmin: -ox, xmax: 18 - ox, ymin: -oy, ymax: 18 - oy, table: W.C.table || null };
}

/* L'étape « à trouver » que voit le reste du jeu (bouton d'action, inspection) */
export const expressStep = () => {
  const c = EXPRESS.cur; if (!EXPRESS.running || !c) return null;
  if (c.at) return { ...c, r: 0.5 };
  const t = nearestTarget(); return t ? { ...c, at: t, r: 0.5 } : null;
};

/* plusieurs bonnes cases : la plus proche du détective parmi celles qui restent à trouver */
function nearestTarget() {
  const c = EXPRESS.cur; if (!c || !c.targets) return null;
  const m = toMath(W.player.x, W.player.y); let best = null, bd = 1e9;
  for (const t of c.targets) { if (EXPRESS.found.some(f => f[0] === t[0] && f[1] === t[1])) continue; const d = Math.hypot(t[0] - m[0], t[1] - m[1]); if (d < bd) { bd = d; best = t; } }
  return best;
}

function parTime(c) {
  let len = 0, from = [W.player.x, W.player.y];
  const walk = t => { const path = NAV.path(from[0], from[1], t[0], t[1]) || [from, t]; for (let i = 1; i < path.length; i++) len += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); from = t; };
  if (c.poster) walk([c.poster.x, c.poster.y]);   /* d'abord lire l'affiche */
  if (c.at) walk(toWorld(c.at));
  else if (c.cats) c.goalCells.forEach(g => walk(toWorld(g)));
  else if (c.deliver) { walk(toWorld(c.deliver.spots[0])); walk(toWorld(c.deliver.to.at)); }
  else if (c.targets) {   /* tournée des cases à trouver, de la plus proche en plus proche */
    const left = c.targets.map(toWorld);
    for (let k = 0; k < c.need && left.length; k++) { left.sort((a, b) => Math.hypot(a[0] - from[0], a[1] - from[1]) - Math.hypot(b[0] - from[0], b[1] - from[1])); walk(left.shift()); }
  }
  return Math.ceil((15 + 8 * c.tier + len / 1.6 * 1.4 + (c.need > 1 ? 6 * c.need : 0)) / 5) * 5;
}

function removeSuspect() { W.npcs = W.npcs.filter(n => !n.express); }

function spawnSuspect(sp, at) {
  removeSuspect();
  if (!at) return;
  const P = W.player, t = toWorld(at);
  let best = null;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x = t[0] + Math.cos(a) * 0.38, y = t[1] + Math.sin(a) * 0.38; if (NAV.free(x, y) && Math.hypot(x - P.x, y - P.y) > 0.25) { best = [x, y]; break; } }
  if (!best) return;
  const [x, y] = best, yaw = Math.atan2(P.y - y, P.x - x);
  W.npcs.push({ kind: 'npc', express: true, id: 'express', name: sp.name, cat: true, col: sp.col, col2: sp.col2, mask: true, sit: true, sc: 1.25,
    x, y, z: W.C.zAt(x, y), yaw, yaw0: yaw, seed: x * 3 + y, phase: 0, mv: 0, step: -1, hidden: false, shown: W.time });
  startReveal(x, y);   /* le suspect sort de sa cachette sous les yeux du détective */
}

function begin(c) {
  EXPRESS.cur = c; EXPRESS.found = []; EXPRESS.t = 0; EXPRESS.hintTri = false;
  spawnCats(c); EXPRESS.errs = 0; EXPRESS.hints = 0; EXPRESS.running = true; EXPRESS.revealed = false;
  S.proof = c.marks ? { prims: c.marks, t: 0 } : null; S.wrong = null; S.quizFails = 0;
  removeSuspect(); clearDraft(); EXPRESS.par = parTime(c);
  /* repères dessinés dès le début (point mystère, témoins…) : la caméra va les montrer ; bouger le détective la ramène sur lui */
  const pts = (c.marks || []).filter(m => m[0] === 'pt').map(m => toWorld(m[1]));
  if (pts.length && !POV.on) { S.follow = false; S.tCx = pts.reduce((s, p) => s + p[0], 0) / pts.length; S.tCy = pts.reduce((s, p) => s + p[1], 0) / pts.length; }
  $('caseHint').classList.remove('show'); $('caseCard').classList.remove('collapsed'); $('btnFoldCase').textContent = '−';
  updateCard();
}

export function newCase() {
  const e = exSave();
  EXPRESS.mode = 'express'; EXPRESS.daily = null;
  begin(makeCase(caseContext(), e.tier, EXPRESS.cur && EXPRESS.cur.id));
}

/* démarre une affaire donnée (barre de debug) */
export function newCaseFrom(c) { EXPRESS.mode = 'express'; EXPRESS.daily = null; begin(c); }

export function setMode(m) {
  leaveDepart(); if (m !== 'story') leaveMaison();
  leaveVisit();   /* on ne change pas de mode depuis l'intérieur d'un magasin : retour dans la rue d'abord */
  if (m === 'aventure') { removeCats(); removeSuspect(); S.proof = null; advGoto(); return; }
  leaveAdventure();
  if (m === 'story') { removeCats(); EXPRESS.mode = 'story'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null; S.proof = null; removeSuspect(); updateCard(); return; }
  if (m === 'daily') { startDaily(); return; }
  if (m === 'depart') { removeCats(); removeSuspect(); S.proof = null; startDepart(); return; }
  newCase();
}

export function setTier(t) {
  const e = exSave();
  if (t === 'auto') e.auto = true; else { e.auto = false; e.tier = t; }
  e.up = e.down = 0; saveGame();
  if (EXPRESS.mode === 'express') newCase(); else updateCard();
}

/* Après chaque ville chargée */
export function onCityLoaded() {
  if (EXPRESS.mode === 'aventure') onAdvCity();
  else if (EXPRESS.mode === 'express') newCase();
  else if (EXPRESS.mode === 'daily' && (!EXPRESS.daily || EXPRESS.daily.city !== W.id)) { toast('Défi du jour abandonné : place aux affaires express.', 'warn'); newCase(); }
}

/* Chrono : il tourne pendant l'affaire, y compris pendant qu'on répond, mais pas pendant les autres dialogues */
export function tickExpress(dt) { if (EXPRESS.running && (!S.dlg || S.dlg.exQuiz)) EXPRESS.t += dt; followCats(dt); }

/* ---------- Chats à poser (Pythagoria) ---------- */
function removeCats() { W.pets = W.pets.filter(d => !d.exCat); EXPRESS.cats = []; }

export function spawnCats(c) {
  removeCats(); if (!c.cats) return;
  const P = W.player;
  EXPRESS.cats = c.cats.map((def, k) => {
    const pet = { kind: 'cat', exCat: true, col: def.col, col2: def.col2, x: P.x - 0.25 * (k + 1), y: P.y - 0.1, z: P.z, yaw: P.yaw, phase: 0, mv: 0, seed: 11 + k, sc: 1.05, sit: false };
    W.pets.push(pet); return { def, pet, at: null, v: 0 };
  });
}

/* les chats pas encore posés suivent le détective en file indienne */
function followCats(dt) {
  let lead = W.player, gap = 0.26;
  for (const k of EXPRESS.cats) {
    const d = k.pet;
    if (k.at) { const w = toWorld(k.at); d.x += (w[0] - d.x) * Math.min(1, dt * 8); d.y += (w[1] - d.y) * Math.min(1, dt * 8); d.sit = true; d.mv = 0; d.z = W.C.zAt(d.x, d.y); continue; }
    const dx = lead.x - d.x, dy = lead.y - d.y, dd = Math.hypot(dx, dy);
    if (dd > 4) { d.x = lead.x; d.y = lead.y; }
    else if (dd > gap) { const st = Math.min(dd - gap, dt * (1.4 + dd * 3)); d.x += dx / dd * st; d.y += dy / dd * st; d.yaw += angDiff(Math.atan2(dy, dx), d.yaw) * Math.min(1, dt * 10); d.phase += st * 40; }
    d.mv += ((dd > gap + 0.03 ? 1 : 0) - d.mv) * Math.min(1, dt * 10); d.sit = d.mv < 0.1; d.z = W.C.zAt(d.x, d.y);
    lead = d; gap = 0.22;
  }
}


/* Où mener un chat, pour accompagner le joueur : le premier qui n'est pas sur sa case ; s'il est posé ailleurs, il faut d'abord le reprendre */
export function catWay() {
  if (!EXPRESS.running || !EXPRESS.cats.length) return null;
  const goal = EXPRESS.cur.goalCells, i = EXPRESS.cats.findIndex((k, n) => !k.at || k.at[0] !== goal[n][0] || k.at[1] !== goal[n][1]);
  return i < 0 ? null : EXPRESS.cats[i].at || goal[i];
}

/* ce que la touche Espace fera avec les chats ici (null : rien à voir avec les chats) */
export function catAction() {
  if (!EXPRESS.running || !EXPRESS.cats.length) return null;
  const cell = tableCell(); if (!cell) return null;
  const sitting = EXPRESS.cats.find(k => k.at && k.at[0] === cell[0] && k.at[1] === cell[1]);
  if (sitting) return { kind: 'pick', cat: sitting, label: `🐈 Reprendre ${sitting.def.name}` };
  const next = EXPRESS.cats.find(k => !k.at);
  return next ? { kind: 'place', cat: next, cell, label: `🐈 Poser ${next.def.name}` } : null;
}

export function doCatAction(a) {
  if (a.kind === 'pick') { a.cat.at = null; a.cat.v = 0; SFX.click(); toast(`${a.cat.def.name[0].toUpperCase() + a.cat.def.name.slice(1)} te suit à nouveau.`); updateCard(); return; }
  const v = a.cell[0] * a.cell[1];
  if (!a.cat.def.accepts(v)) { EXPRESS.errs++; SFX.warn(); toast(a.cat.def.refuse(v), 'warn'); if (EXPRESS.errs >= 2) $('caseHint').classList.add('show'); return; }
  a.cat.at = a.cell; a.cat.v = v; SFX.talk();
  if (EXPRESS.cats.some(k => !k.at)) { toast(`Miaou ! ${a.cat.def.name[0].toUpperCase() + a.cat.def.name.slice(1)} s'installe sur ${v}.`, 'ok'); return; }
  const r = EXPRESS.cur.judge(EXPRESS.cats.map(k => ({ i: k.at[0], j: k.at[1], v: k.v })));
  if (r.done) { expressSolve(); return; }
  if (r.error) EXPRESS.errs++;
  SFX.warn(); toast(r.msg, 'warn');
}

/* une erreur qui n'est pas une inspection (mauvaise livraison…) */
export function countError() { EXPRESS.errs++; if (EXPRESS.errs >= 2) $('caseHint').classList.add('show'); }

/* une inspection au mauvais endroit ; msg : ce qu'on dit quand l'affaire n'a pas de point à expliquer */
export function expressWrong(msg) {
  const m = toMath(W.player.x, W.player.y), r = [Math.round(m[0]), Math.round(m[1])];
  if (EXPRESS.found.some(f => f[0] === r[0] && f[1] === r[1])) { toast('Cette case, tu l\'as déjà trouvée : cherche les autres !', 'ok'); return; }   /* pas une erreur */
  EXPRESS.errs++;
  const miss = explainMiss(EXPRESS.cur, m);
  if (miss) recordMiss(miss.kind);
  toast(miss ? miss.text : msg, 'warn', miss && miss.axis);
  if (EXPRESS.errs >= 2) $('caseHint').classList.add('show');
}

/* Erreurs expliquées. Où s'est-on trompé, en m au lieu de T ? kind : la sorte d'erreur (le suivi les compte : game/suivi.js) ; axis : la coordonnée à revoir ('x', 'y', 'xy' ; '' : ni l'une ni l'autre) */
const MISSES = {
  entre: { axis: '', long: 'entre deux points du quadrillage : mets-toi sur un croisement.', court: 'Tu es entre deux points : mets-toi sur un croisement.' },
  inverse: { axis: 'xy', long: ': tu as inversé l\'abscisse et l\'ordonnée. On écrit toujours l\'abscisse en premier.', court: 'Tu as échangé les deux nombres : l\'abscisse d\'abord !' },
  signe: { axis: 'xy', long: ': les nombres sont bons, mais pas les signes. Avec un signe −, on va de l\'autre côté de l\'axe.', court: 'Les nombres sont bons. Regarde les signes −.' },
  ordonnee: { axis: 'y', long: ': ton abscisse est la bonne, mais pas ton ordonnée.', court: 'Ton abscisse est bonne. Regarde l\'ordonnée.' },
  abscisse: { axis: 'x', long: ': ton ordonnée est la bonne, mais pas ton abscisse.', court: 'Ton ordonnée est bonne. Regarde l\'abscisse.' },
  etage: { axis: 'z', long: ': le point est le bon, mais pas l\'étage. Prends l\'ascenseur !', court: 'Le point est bon, mais pas l\'étage. Prends l\'ascenseur !' },
  autre: { axis: 'z', long: ': commence par l\'étage. Prends l\'ascenseur !', court: 'Regarde d\'abord l\'étage, et prends l\'ascenseur.' },
  loin: { axis: '', long: ': ce n\'est pas la cachette. Relis l\'indice.', court: 'Rien ici. Relis les deux nombres.' }
};
export function missKind(T, m) {
  const u = T.some(c => c % 1) ? 0.5 : 1, r = m.map(c => Math.round(c / u) * u);
  if (Math.hypot(m[0] - r[0], m[1] - r[1]) > 0.35 * u) return 'entre';
  if (r[0] === T[1] && r[1] === T[0] && T[0] !== T[1]) return 'inverse';
  if (r[0] === T[0]) return 'ordonnee';
  if (r[1] === T[1]) return 'abscisse';
  return Math.abs(r[0]) === Math.abs(T[0]) && Math.abs(r[1]) === Math.abs(T[1]) ? 'signe' : 'loin';
}
/* Rend { text, axis, kind }, ou null quand il n'y a pas de point à trouver. L'interface simple parle plus court : l'étiquette du détective dit déjà où il est. */
export function explainMiss(c, m) {
  if (!c || (!c.at && !c.targets)) return null;
  const T = c.at || nearestTarget() || c.targets[0], r = [Math.round(m[0]), Math.round(m[1])], kind = onFloor(c) ? missKind(T, m) : Math.hypot(m[0] - T[0], m[1] - T[1]) < 0.55 ? 'etage' : 'autre', M = MISSES[kind], P = kind === 'entre' ? m : r;
  const d = kind !== 'entre' && c.diagnose && c.diagnose(r); if (d) return { text: d, axis: '', kind };
  return { text: S.calm ? M.court : `Tu es en (${fmtCoord(P[0])} ; ${fmtCoord(P[1])})${kind === 'entre' ? ',' : ''} ${M.long}`, axis: M.axis, kind };
}

export function expressHint() {
  const h = $('caseHint'), c = EXPRESS.cur;
  if (!h.classList.contains('show') && EXPRESS.running) { EXPRESS.hints++; if (c && c.hintMarks) S.proof = { prims: [...(c.marks || []), ...c.hintMarks], t: 0 }; }   /* l'indice se dessine aussi sur le plan */
  h.classList.toggle('show'); $('caseCard').classList.remove('collapsed');
}

/* Répondre à une affaire à QCM */
export function expressAnswer() {
  const c = EXPRESS.cur; if (!c || !c.quiz || !EXPRESS.running) return;
  S.quizFails = 0;
  openDlg([{ who: '✍️ ' + c.title, text: c.quiz.q, quiz: { ...c.quiz, single: false }, onHint: () => { if (!EXPRESS.hintTri) { EXPRESS.hintTri = true; EXPRESS.hints++; } } }], () => { EXPRESS.errs += S.quizFails; expressSolve(); });
  S.dlg.exQuiz = true;
}

/* Mode classe : montrer la solution à tout le monde (ne compte ni étoiles ni suspect) */
export function expressReveal() {
  const c = EXPRESS.cur; if (!c || !EXPRESS.running) return;
  EXPRESS.revealed = true;
  if (c.cats) { EXPRESS.cats.forEach((k, i) => { k.at = c.goalCells[i]; k.v = k.at[0] * k.at[1]; }); expressSolve(); return; }
  if (c.deliver) { const t = toWorld(c.deliver.to.at); S.proof = { prims: c.proof, t: 0 }; walkTo(t[0], t[1], () => expressSolve()); return; }
  const goal = c.at || (c.targets && c.targets[0]);
  if (goal) { const t = toWorld(goal); S.proof = { prims: c.proof, t: 0 }; walkTo(t[0], t[1], () => expressSolve()); }
  else expressSolve();
}

/* Interface simple : pas de chrono. Trois étoiles du premier coup, deux après une erreur ou un indice, une quand on s'est fait accompagner. */
function starsFor(t, par, pen) { if (SIMPLE.on) return ledThere() ? 1 : pen ? 2 : 3; return pen === 0 && t <= par ? 3 : pen <= 1 && t <= par * 2 ? 2 : 1; }

function nextSuspect(e) {
  const free = SUSPECTS.filter(s => !e.suspects.includes(s.id));
  const sp = free.length ? free[Math.floor(Math.random() * free.length)] : SUSPECTS[Math.floor(Math.random() * SUSPECTS.length)];
  const isNew = free.length > 0; if (isNew) e.suspects.push(sp.id);
  return { sp, isNew };
}

function adapt(e, stars) {
  if (!e.auto) return '';
  if (stars === 3) { e.up++; e.down = 0; } else if (stars === 1) { e.down++; e.up = 0; } else { e.up = 0; e.down = 0; }
  if (e.up >= 3 && e.tier < 3) { e.tier++; e.up = 0; return `\n\n📈 Bravo ! Tu passes aux énigmes de ${TIER_LVL[e.tier]}.`; }
  if (e.down >= 2 && e.tier > 1) { e.tier--; e.down = 0; return `\n\n📉 On revient aux énigmes de ${TIER_LVL[e.tier]} pour s'entraîner.`; }
  return '';
}

export function expressSolve() {
  const c = EXPRESS.cur; if (!c || !EXPRESS.running) return;
  /* plusieurs cases à trouver : on coche celle-ci et on continue tant qu'il en manque */
  if (c.targets && !EXPRESS.revealed) {
    const t = nearestTarget(); if (t) EXPRESS.found.push(t);
    const left = c.need - EXPRESS.found.length;
    if (left > 0) {
      const w = toWorld(t); burstConfetti(w[0], w[1]); SFX.ok();
      S.proof = { prims: EXPRESS.found.map(f => ['pt', f, '✔']), t: 1 };
      toast(`✔ Bien vu ! Encore ${left} case${left > 1 ? 's' : ''} à trouver.`, 'ok'); updateCard(); return;
    }
  }
  EXPRESS.running = false; W.player.path = null;
  const e = exSave(), t = EXPRESS.t, pen = EXPRESS.errs + EXPRESS.hints, d = EXPRESS.daily;
  S.proof = { prims: c.proof, t: 0 };
  const spot = c.cats || c.deliver ? null : c.catchAt !== undefined ? c.catchAt : c.at || EXPRESS.found[EXPRESS.found.length - 1] || (c.targets && c.targets[0]);   /* les chats posés font la fête eux-mêmes */
  if (c.cats) { const w = toWorld(EXPRESS.cats[EXPRESS.cats.length - 1].at); burstConfetti(w[0], w[1]); }
  if (spot) { const w = toWorld(spot); burstConfetti(w[0], w[1]); }
  SFX.ok();
  if (EXPRESS.revealed) {
    openDlg([{ who: '👁 Solution', text: c.found, buttons: [{ label: 'Affaire suivante →', cls: 'green', fn: () => (d ? dailyNext() : newCase()) }] }]);
    if (d) { d.total += t; d.stars.push(0); }
    updateCard(); return;
  }
  const stars = starsFor(t, EXPRESS.par, pen), { sp, isNew } = nextSuspect(e);
  spawnSuspect(sp, spot);
  e.solved++; e.coins += stars;
  const sk = recordSkill(e.skills, c.id, stars);
  e.log.push({ d: new Date().toISOString(), city: W.id, lvl: c.lvl, title: c.title, t: Math.round(t), stars, errs: pen, daily: d ? d.key : '' });
  if (e.log.length > 400) e.log.splice(0, e.log.length - 400);
  const lvlMsg = d ? '' : adapt(e, stars), pov = SIMPLE.on ? null : earnPov(stars);
  saveGame(); renderProgress(); updateCard();
  const score = `⏱ ${fmtT(t)} (objectif ${fmtT(EXPRESS.par)}) • ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}${pen ? ` • ${pen} erreur${pen > 1 ? 's' : ''} ou indice${pen > 1 ? 's' : ''}` : ''}`;
  const skMsg = !sk ? '' : sk.mastered ? `\n✔ Compétence maîtrisée : ${sk.skill.label} !` : `\n🧠 ${sk.skill.label} : ${Math.min(sk.count, MASTER)}/${MASTER}${stars < 2 ? ' (il faut au moins 2 ★ pour progresser)' : ''}`;
  const promo = sk && sk.promoted ? `\n\n🎉 Promotion : tu deviens ${sk.promoted.icon} ${sk.promoted.label} !${unlockedBy(GRADES.indexOf(sk.promoted)).length ? ' Nouveau dans la garde-robe : ' + unlockedBy(GRADES.indexOf(sk.promoted)).join(', ') + '.' : ''}` : '';
  const text = SIMPLE.on ? `${c.found}\n\n${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}${lvlMsg}${promo}` : `${c.found}\n\n${score} • +${stars} 💰${pov ? '\n' + pov.text : ''}${skMsg}${isNew ? `\n🐾 Nouveau suspect dans ton carnet (${e.suspects.length}/${SUSPECTS.length}).` : ''}${lvlMsg}${promo}`;
  let buttons;
  if (d) {
    d.total += t; d.stars.push(stars);
    buttons = d.idx < d.cases.length - 1 ? [{ label: `Affaire ${d.idx + 2}/${d.cases.length} →`, cls: 'green', fn: dailyNext }] : [{ label: 'Voir le résultat du défi →', cls: 'green', fn: dailyDone }];
  } else buttons = [{ label: 'Pause', cls: '' }, { label: 'Affaire suivante →', cls: 'green', fn: newCase }];
  const res = { who: SIMPLE.on ? 'Suspect attrapé !' : `🚨 Suspect attrapé : ${sp.name}`, text, buttons };
  openDlg(pov && pov.first ? [{ ...res, buttons: null }, povUnlockPage(buttons, () => setPov(true))] : [res]);
}

/* ---------- Défi du jour : même ville et mêmes affaires pour toute la classe ---------- */
export function dailyCases(key) {
  const rng = mulberry32(hashStr('isomacro-' + key)), X = caseContext(rng); let prev = null;
  return DAILY_TIERS.map(t => { const c = makeCase(X, t, prev); prev = c.id; return c; });
}

export const dailyCity = key => (CFG.lock.has('ville') && CITY_ORDER.includes(CFG.ville) ? CFG.ville : CITY_ORDER[hashStr('ville-' + key) % CITY_ORDER.length]);

export function startDaily(key = todayKey()) {
  const city = dailyCity(key);
  EXPRESS.mode = 'daily'; EXPRESS.daily = { key, city, idx: 0, cases: [], total: 0, stars: [] };
  loadCity(city, { quiet: true });   /* on repart du point de départ de la ville : même trajet pour tout le monde */
  EXPRESS.daily.cases = dailyCases(key);
  begin(EXPRESS.daily.cases[0]);
  toast(SIMPLE.on ? `Défi du jour : ${EXPRESS.daily.cases.length} affaires à résoudre !` : `Défi du jour : ${EXPRESS.daily.cases.length} affaires, le chrono tourne !`, 'ok');
}

function dailyNext() { const d = EXPRESS.daily; if (!d) return newCase(); d.idx++; begin(d.cases[d.idx]); }

function dailyDone() {
  const e = exSave(), d = EXPRESS.daily, got = d.stars.reduce((a, b) => a + b, 0), max = d.cases.length * 3, revealed = d.stars.includes(0);
  const rec = e.daily[d.key] || (e.daily[d.key] = { best: null, stars: 0, tries: 0 });
  let msg = '';
  if (!revealed) {
    rec.tries++;
    if (rec.best === null || d.total < rec.best) { msg = rec.best === null ? '' : '\n🏅 Nouveau record du jour !'; rec.best = Math.round(d.total); rec.stars = got; }
    saveGame();
  }
  const [y, m, dd] = d.key.split('-');
  const text = SIMPLE.on ? `Défi terminé ! ${got} étoile${got > 1 ? 's' : ''} sur ${max}.` : `Défi du ${dd}/${m}/${y} terminé en ${fmtT(d.total)} avec ${got} étoile${got > 1 ? 's' : ''} sur ${max}.${msg}` +
    (rec.best !== null ? `\nTon meilleur temps aujourd'hui : ${fmtT(rec.best)}.` : '') + (revealed ? '\n(Solutions affichées : ce passage ne compte pas.)' : '') +
    '\nCompare ton temps avec ta classe : tout le monde a les mêmes affaires aujourd\'hui.';
  openDlg([{ who: '📅 Défi du jour', text, buttons: [{ label: 'Rejouer le défi', cls: '', fn: () => startDaily(d.key) }, { label: 'Affaires express →', cls: 'green', fn: newCase }] }]);
  EXPRESS.mode = 'express'; EXPRESS.daily = null; EXPRESS.cur = null; updateCard();
}

/* ---------- Export des résultats (pour l'enseignant) ---------- */
export function resultsCsv() {
  const e = exSave(), name = (e.name || 'Élève').replace(/[;\n]/g, ' ');
  const rows = [['Élève', 'Date', 'Mode', 'Ville', 'Niveau', 'Affaire', 'Temps (s)', 'Étoiles', 'Erreurs et indices']];
  for (const r of e.log) rows.push([name, r.d.slice(0, 16).replace('T', ' '), r.daily ? 'Défi du ' + r.daily : 'Express', r.city, r.lvl, r.title, r.t, r.stars, r.errs]);
  return rows.map(r => r.join(';')).join('\n');
}
