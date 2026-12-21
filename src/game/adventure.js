/* ★ Mode Aventure : un scénario de calcul, à côté de la grande enquête. Une suite de chapitres (adventure-chapters.js),
   joués dans les villes existantes ou à l'Entrepôt. La progression est gardée dans SAVE.adv : { cur, done: { id: étoiles }, table }.
   Étoiles d'un chapitre : 3 sans erreur, 2 jusqu'à deux erreurs, 1 au-delà ; chaque étoile gagnée pour la première fois rapporte 10 XP.
   Les objets à ramasser sont solides (emprise dans C.col) et portent leur nombre en étiquette. */
import { CITY_ORDER } from '../cities/index.js';
import { M4 } from '../core/math3d.js';
import { mulberry32 } from '../core/util.js';
import { CHAPTERS, TABLES } from './adventure-chapters.js';
import { SFX } from './audio.js';
import { CFG } from './config.js';
import { toMath, toWorld } from './coords.js';
import { EXPRESS, setMode } from './express.js';
import { burstConfetti, tableCell } from './investigation.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { SAVE, saveGame } from './save.js';
import { initSoko, pushSoko, setSokoLevel, SOKO, sokoDone, sokoLabels, sokoPush, sokoTarget, sokoUndo, stopSoko } from './sokoban.js';
import { S } from './state.js';
import { W } from './world.js';
import { pushBox, pushShadow } from '../render/actors.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress, updateCard } from '../ui/hud.js';
import { toast } from '../ui/toast.js';
import { colCirc, colDist } from '../world/kit.js';

export const ADV = { i: 0, st: null, inTuto: false, seed: 1 };

export const advSave = () => SAVE.adv || (SAVE.adv = { cur: 0, done: {}, table: 2 });
export const advTable = () => (TABLES.includes(CFG.table) ? CFG.table : advSave().table || 2);
const chapter = () => CHAPTERS[ADV.i];
const starsFor = errors => (errors === 0 ? 3 : errors <= 2 ? 2 : 1);
const COLORS = ['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed', '#0891b2', '#db2777'];

/* ---------- entrer dans l'aventure, changer de chapitre ---------- */
export function startAdventure(i) {
  EXPRESS.mode = 'aventure'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null;
  ADV.i = Math.max(0, Math.min(CHAPTERS.length - 1, i ?? advSave().cur));
  enterChapter();
}
export function advGoto(i) { clearChapter(); startAdventure(i); }

function enterChapter(silent) {
  const ch = chapter(); ADV.st = null; ADV.silent = !!silent; ADV.seed = (Date.now() % 100000) + ADV.i * 7919;
  if (ch.type === 'tuto') { setMode('tuto'); ADV.inTuto = true; openDlg([{ who: `${ch.icon} ${ch.title}`, text: ch.intro }]); return; }
  if (ch.type === 'soko') setSokoLevel(ch.level);
  if (W.id !== ch.city || ch.type === 'soko') loadCity(ch.city, { quiet: true }); else onAdvCity();
}

/* Appelé par le tutoriel quand il se termine : s'il était un chapitre de l'aventure, on la reprend (et on renvoie true) */
export function endTutoChapter() {
  if (!ADV.inTuto) return false;
  ADV.inTuto = false; EXPRESS.mode = 'aventure'; completeChapter(0);
  return true;
}

/* Quitter l'aventure pour un autre mode : on retire ses objets, et on sort de l'Entrepôt (qui n'est pas une ville d'enquête) */
export function leaveAdventure() {
  ADV.inTuto = false;
  if (EXPRESS.mode !== 'aventure') return;
  clearChapter(); EXPRESS.mode = 'story';
  if (!CITY_ORDER.includes(W.id)) loadCity(CITY_ORDER.includes(SAVE.last) ? SAVE.last : CITY_ORDER[0], { quiet: true });
}

function clearChapter() {
  const st = ADV.st, C = W.C; ADV.st = null; stopSoko();
  if (st && st.items && C) { for (const it of st.items) if (!it.taken) C.col.splice(C.col.indexOf(it.col), 1); NAV.build(C); }
}

/* ---------- mise en place d'un chapitre, une fois sa ville chargée ---------- */
export function onAdvCity() {
  const ch = chapter(), rnd = mulberry32(ADV.seed), C = W.C;
  if (ch.type === 'soko') {
    initSoko(); ADV.st = { errors: 0 };
    /* tout l'entrepôt à l'écran : la caméra se pose au centre du niveau, à un zoom qui dépend de sa taille */
    S.tCx = S.cx = SOKO.W / 2; S.tCy = S.cy = SOKO.H / 2;
    S.tZoom = Math.max(1, Math.min(3, Math.min(window.innerWidth, window.innerHeight * 1.6) / ((SOKO.W + SOKO.H) * 34)));
  }
  else if (ch.type === 'table') ADV.st = { errors: 0, round: 0, ...ch.make(rnd) };
  else if (ch.type === 'code') ADV.st = { errors: 0, ...ch.make(rnd) };
  else if (ch.type === 'collect') {
    const d = ch.make(rnd, advTable()), spots = placeItems(C, d.items.length, rnd);
    const items = d.items.slice(0, spots.length).map((it, k) => ({ ...it, ...spots[k], z: C.zAt(spots[k].x, spots[k].y), hue: COLORS[k % COLORS.length], seed: k * 1.3, taken: false }));
    ADV.st = { errors: 0, round: 0, rounds: d.rounds, items, wanted: d.items.length };
    skipEmptyRounds();
  }
  if (!ADV.silent) {
    const page = { who: `${ch.icon} ${ch.title}`, text: ch.intro };
    /* choix de la table (sauf si elle est imposée par le réglage « table ») : le chapitre est remis en place avec la table choisie */
    if (ch.tables && !TABLES.includes(CFG.table)) page.buttons = TABLES.map(t => ({ label: `Table de ${t}`, cls: t === advTable() ? 'green' : '', fn: () => { if (t !== advTable()) { advSave().table = t; saveGame(); clearChapter(); enterChapter(true); } } }));
    openDlg([page]);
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
function skipEmptyRounds() { const st = ADV.st; while (st.round < st.rounds.length && !left().some(it => curRound().ok(it, left()))) st.round++; }

/* ---------- bouton d'action ---------- */
export function advAction() {
  const st = ADV.st, ch = chapter(), P = W.player;
  if (EXPRESS.mode !== 'aventure' || !st || st.done) return null;
  if (ch.type === 'soko') { const t = sokoTarget(); return t ? { kind: 'adv', push: t, label: t.free ? `📦 Pousser la caisse${SOKO.def.goal === 'any' ? '' : ' ' + t.k.v}` : '📦 Caisse bloquée de ce côté' } : null; }
  if (ch.type === 'table') { const c = tableCell(); return c ? { kind: 'adv', cell: c, label: '🔍 Vérifier cette case' } : null; }
  if (ch.type === 'code') { const t = toWorld(ch.at); return Math.hypot(P.x - t[0], P.y - t[1]) < 0.7 ? { kind: 'adv', code: true, label: '🔢 Taper le code' } : null; }
  let best = null, bd = 0.62;
  for (const it of left()) { const d = Math.hypot(it.x - P.x, it.y - P.y); if (d < bd) { bd = d; best = it; } }
  return best ? { kind: 'adv', item: best, label: `🎁 Ramasser : ${best.label}` } : null;
}

export function doAdvAction(a) {
  const st = ADV.st, ch = chapter();
  if (a.push) {
    if (sokoPush(a.push.k, a.push.dc, a.push.dr) && sokoDone()) completeChapter(st.errors);
    updateCard(); return;
  }
  if (a.cell) {
    const v = a.cell[0] * a.cell[1], want = st.rounds[st.round].v;
    if (v === want) { SFX.ok(); toast(`✔ ${a.cell[0]} × ${a.cell[1]} = ${v}`, 'ok'); st.round++; if (st.round >= st.rounds.length) completeChapter(st.errors); }
    else { st.errors++; SFX.warn(); toast(`Cette case vaut ${a.cell[0]} × ${a.cell[1]} = ${v} : ce n'est pas ${want}.`, 'warn'); }
    updateCard(); return;
  }
  if (a.code) {
    openDlg([{ who: `${ch.icon} ${ch.title}`, text: st.text, num: { answer: st.answer, hint: st.hint, onGood: tries => { st.errors = tries; st.solved = true; return 0; } } }], () => { if (st.solved) completeChapter(st.errors); });
    return;
  }
  const it = a.item, r = curRound(), rest = left();
  if (!r.ok(it, rest)) { st.errors++; SFX.warn(); toast(r.why(it, rest), 'warn'); updateCard(); return; }
  it.taken = true; W.C.col.splice(W.C.col.indexOf(it.col), 1); NAV.build(W.C); SFX.ok();
  const before = st.round; skipEmptyRounds();
  if (st.round >= st.rounds.length) completeChapter(st.errors);
  else toast(st.round !== before ? '✔ Bien joué ! Manche suivante.' : `✔ ${it.label} : c'est un bon.`, 'ok');
  updateCard();
}

export function advUndo() { if (chapter().type === 'soko' && ADV.st && !ADV.st.done && sokoUndo()) updateCard(); }
export function advReset() { if (EXPRESS.mode === 'aventure') { clearChapter(); enterChapter(true); } }
/* debug : valider le chapitre sans le jouer */
export function advSkip() { if (EXPRESS.mode === 'aventure' || ADV.inTuto) { ADV.inTuto = false; EXPRESS.mode = 'aventure'; if (!ADV.st) ADV.st = { errors: 0 }; completeChapter(0); } }

/* ---------- fin d'un chapitre ---------- */
function completeChapter(errors) {
  const ch = chapter(), s = advSave(), stars = starsFor(errors), gain = Math.max(0, stars - (s.done[ch.id] || 0)) * 10, last = ADV.i >= CHAPTERS.length - 1;
  if (ADV.st) ADV.st.done = true;
  s.done[ch.id] = Math.max(s.done[ch.id] || 0, stars); if (!last) s.cur = Math.max(s.cur, ADV.i + 1);
  SAVE.xp = (SAVE.xp || 0) + gain; saveGame(); renderProgress(); updateCard();
  burstConfetti(W.player.x, W.player.y); SFX.ok();
  const text = `${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}  ${errors ? `${errors} erreur${errors > 1 ? 's' : ''}.` : 'Sans une seule erreur !'}${gain ? ` +${gain} XP.` : ''}`
    + (last ? "\nC'était le dernier chapitre : l'aventure est terminée. Bravo ! Tu peux rejouer n'importe quel chapitre pour gagner les étoiles qui te manquent." : `\nChapitre suivant : ${CHAPTERS[ADV.i + 1].icon} ${CHAPTERS[ADV.i + 1].title}.`);
  const buttons = [{ label: '↺ Rejouer', cls: '', fn: () => advGoto(ADV.i) }];
  if (!last) buttons.push({ label: 'Chapitre suivant →', cls: 'green', fn: () => advGoto(ADV.i + 1) });
  openDlg([{ who: `🏅 ${ch.title} : chapitre réussi`, text, buttons }]);
}

/* ---------- fiche d'objectif (ui/hud.js) ---------- */
export function advCard() {
  const ch = chapter(), st = ADV.st, s = advSave(), base = { icon: ch.icon, chapter: `Aventure • chapitre ${ADV.i + 1}/${CHAPTERS.length}`, title: ch.title, hint: ch.hint, soko: false, i: ADV.i, n: CHAPTERS.length, done: s.done };
  if (!st) return { ...base, clue: ch.intro, meta: '' };
  if (st.done) return { ...base, clue: 'Chapitre réussi ! Ouvre le menu pour changer de mode, ou rejoue-le.', meta: `${'★'.repeat(s.done[ch.id] || 0)}` };
  const err = st.errors ? ` • ${st.errors} erreur${st.errors > 1 ? 's' : ''}` : '';
  if (ch.type === 'soko') return { ...base, soko: true, clue: ch.intro, meta: `${SOKO.moves} coup${SOKO.moves > 1 ? 's' : ''}` };
  if (ch.type === 'table') return { ...base, clue: `Trouve une case de la table qui vaut ${st.rounds[st.round].v}, place-toi dessus et vérifie.`, meta: `Case ${st.round + 1}/${st.rounds.length}${err}` };
  if (ch.type === 'code') return { ...base, clue: ch.intro, meta: 'Le code a trois chiffres' };
  const r = curRound(); if (!r) return { ...base, clue: ch.intro, meta: '' };
  const good = left().filter(it => r.ok(it, left())).length;
  return { ...base, clue: r.text, meta: (st.rounds.length > 1 ? `Manche ${st.round + 1}/${st.rounds.length}` : `Encore ${good} à ramasser`) + err };
}

/* ---------- affichage : objets à ramasser, caisses, étiquettes ---------- */
export function pushAdv(I, t) {
  if (EXPRESS.mode !== 'aventure' || !ADV.st) return;
  if (SOKO.on) pushSoko(I, t);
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
  for (const it of ADV.st.items || []) if (!it.taken) out.push({ x: it.x, y: it.y, z: it.z + 0.42, text: it.label, o });
  if (chapter().type === 'code' && !ADV.st.done) { const t = toWorld(chapter().at); out.push({ x: t[0], y: t[1], z: 0.5, text: '🔢 Digicode', o }); }
  return out;
}

/* pour la barre de debug et les tests */
export const advChapters = () => CHAPTERS.map((c, i) => [i, `${i + 1}. ${c.icon} ${c.title}`]);
export const advAnswer = () => {
  const st = ADV.st, ch = chapter(); if (EXPRESS.mode !== 'aventure' || !st || st.done) return '';
  if (ch.type === 'code') return `code ${st.answer}`;
  if (ch.type === 'table') return `une case qui vaut ${st.rounds[st.round].v}`;
  if (ch.type === 'collect') return left().filter(it => curRound().ok(it, left())).map(it => { const m = toMath(it.x, it.y); return `${it.label} vers (${Math.round(m[0])} ; ${Math.round(m[1])})`; }).join(', ');
  return 'pousser les caisses (voir solveSoko)';
};
