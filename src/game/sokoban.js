/* Entrepôt : les caisses dans le monde 3D. Les règles pures (niveaux, but, solveur) sont dans sokoban-core.js.
   Une case (c ; r) du niveau occupe le carré de c à c + 1 et de r à r + 1 : le quadrillage dessine le bord des cases.
   On pousse avec le bouton d'action, placé contre une caisse : elle avance d'une case si la suivante est libre.
   Chaque caisse est un vrai obstacle (emprise dans C.col, puis grille de déplacement refaite après chaque coup). */
import { M4 } from '../core/math3d.js';
import { clamp, lerp } from '../core/util.js';
import { SFX } from './audio.js';
import { NAV } from './nav.js';
import { parseLevel, SOKO_LEVELS, sokoWon } from './sokoban-core.js';
import { W } from './world.js';
import { pushBox, pushShadow } from '../render/actors.js';
import { colRect } from '../world/kit.js';

export const SOKO = { def: SOKO_LEVELS[0], on: false, crates: [], pads: [], walls: new Set(), doubles: new Set(), exit: null, dead: [], W: 0, H: 0, hist: [], moves: 0 };

export function setSokoLevel(id) { SOKO.def = SOKO_LEVELS.find(l => l.id === id) || SOKO_LEVELS[0]; }

const settle = k => { k.col.cx = k.c + 0.5; k.col.cy = k.r + 0.5; };
const crateAt = (c, r) => SOKO.crates.find(k => k.c === c && k.r === r);
const cellFree = (c, r) => !SOKO.walls.has(c + ',' + r) && c >= 0 && r >= 0 && c < SOKO.W && r < SOKO.H && !crateAt(c, r);

/* À appeler une fois l'entrepôt chargé : pose les caisses du niveau */
export function initSoko() {
  const P = parseLevel(SOKO.def), C = W.C;
  Object.assign(SOKO, { on: true, W: P.W, H: P.H, walls: P.walls, doubles: P.doubles, exit: P.exit, dead: (SOKO.def.dead || []).map(d => ({ ...d, hit: false })), pads: P.pads, hist: [], moves: 0 });
  SOKO.crates = P.crates.map(k => { colRect(C, k.c + 0.5, k.r + 0.5, 0.8, 0.8); return { ...k, fc: k.c, fr: k.r, t0: -9, col: C.col[C.col.length - 1] }; });
  NAV.build(C);
}
export function stopSoko() { SOKO.on = false; SOKO.crates = []; SOKO.pads = []; SOKO.exit = null; SOKO.dead = []; }

/* labyrinthe : la case où se tient le détective est-elle la sortie ? une impasse pas encore visitée ? */
const cellOf = () => [Math.floor(W.player.x), Math.floor(W.player.y)];
export const sokoAtExit = () => { const [c, r] = cellOf(); return !!SOKO.exit && SOKO.exit[0] === c && SOKO.exit[1] === r; };
export function sokoDeadEnd() { const [c, r] = cellOf(), d = SOKO.dead.find(q => !q.hit && q.c === c && q.r === r); if (d) d.hit = true; return !!d; }

export const sokoDone = () => sokoWon(SOKO.def, SOKO.crates, SOKO.pads);

/* La caisse contre laquelle se tient le détective, et le sens où il la pousserait */
export function sokoTarget() {
  const P = W.player; let best = null, bd = 1.05;
  for (const k of SOKO.crates) {
    const dx = k.c + 0.5 - P.x, dy = k.r + 0.5 - P.y, ax = Math.abs(dx), ay = Math.abs(dy);
    if (Math.max(ax, ay) >= bd || Math.min(ax, ay) > 0.42) continue;
    bd = Math.max(ax, ay); best = { k, dc: ax > ay ? Math.sign(dx) : 0, dr: ax > ay ? 0 : Math.sign(dy) };
  }
  if (best) best.free = cellFree(best.k.c + best.dc, best.k.r + best.dr);
  return best;
}

/* Pousse une caisse d'une case. Renvoie false si la case suivante n'est pas libre. */
export function sokoPush(k, dc, dr) {
  if (!cellFree(k.c + dc, k.r + dr)) { SFX.warn(); return false; }
  SOKO.hist.push({ pos: SOKO.crates.map(q => [q.c, q.r, q.v]), px: W.player.x, py: W.player.y });
  k.fc = k.c; k.fr = k.r; k.t0 = W.time; k.c += dc; k.r += dr; settle(k);
  if (SOKO.doubles.has(k.c + ',' + k.r)) k.v *= 2;   /* dalle « × 2 » */
  SOKO.moves++; NAV.build(W.C); SFX.click();
  return true;
}

/* Annule le dernier coup : les caisses et le détective reprennent leur place */
export function sokoUndo() {
  const h = SOKO.hist.pop(); if (!h) return false;
  SOKO.crates.forEach((k, i) => { [k.c, k.r, k.v] = h.pos[i]; k.fc = k.c; k.fr = k.r; k.t0 = -9; settle(k); });
  W.player.x = h.px; W.player.y = h.py; W.player.path = null; SOKO.moves--; NAV.build(W.C); SFX.click();
  return true;
}

/* une caisse est-elle bien placée ? (égalités : la bonne valeur ; sinon : posée sur une dalle) */
const wellPlaced = k => { const p = SOKO.pads.find(q => q.c === k.c && q.r === k.r); return !!p && (SOKO.def.goal !== 'equal' || p.v === k.v); };

export function pushSoko(I, t) {
  for (const k of SOKO.crates) {
    const u = clamp((t - k.t0) / 0.14, 0, 1), x = lerp(k.fc, k.c, u) + 0.5, y = lerp(k.fr, k.r, u) + 0.5, M = M4.T(x, y, 0), ok = u === 1 && wellPlaced(k);
    pushShadow(I, x, y, 0, 0.5);
    pushBox(I, M, 0.8, 0.8, 0.5, ok ? '#16a34a' : '#c2853a', 0, 0, 0.25);
    pushBox(I, M, 0.82, 0.82, 0.07, ok ? '#166534' : '#8a5a1f', 0, 0, 0.12, true); pushBox(I, M, 0.82, 0.82, 0.07, ok ? '#166534' : '#8a5a1f', 0, 0, 0.38, true);
  }
}

/* étiquettes : le nombre de chaque caisse, l'égalité de chaque dalle, et la consigne somme / produit au-dessus des dalles */
export function sokoLabels() {
  const L = SOKO.def, out = [], big = { bg: 'rgba(15,23,42,0.92)', fg: '#fff', font: '800 13px sans-serif', h: 22, noStroke: true };
  if (L.goal !== 'any') for (const k of SOKO.crates) out.push({ x: k.c + 0.5, y: k.r + 0.5, z: 0.72, text: String(k.v).replace('-', '−'), o: big });
  for (const d of SOKO.doubles) { const [c, r] = d.split(',').map(Number); if (!crateAt(c, r)) out.push({ x: c + 0.5, y: r + 0.5, z: 0.1, text: '× 2', o: { bg: 'rgba(124,58,237,0.95)', fg: '#fff', font: '800 13px sans-serif', h: 22, noStroke: true } }); }
  for (const sg of L.signs || []) out.push({ x: sg.c + 0.5, y: sg.r + 0.5, z: 0.75, text: sg.text, o: sg.text.includes('?') ? { bg: 'rgba(254,243,199,0.97)', fg: '#78350f', font: '800 13px sans-serif', h: 22, noStroke: true } : big });
  if (SOKO.exit) out.push({ x: SOKO.exit[0] + 0.5, y: SOKO.exit[1] + 0.5, z: 0.5, text: '🚪 Sortie', o: big });
  if (L.goal === 'equal') for (const p of SOKO.pads) if (!crateAt(p.c, p.r)) out.push({ x: p.c + 0.5, y: p.r + 0.5, z: 0.12, text: p.label, o: { bg: 'rgba(254,243,199,0.96)', fg: '#78350f', font: '800 12px sans-serif', h: 20, noStroke: true } });
  if (L.goal === 'sumprod' && SOKO.pads.length) {
    const on = SOKO.pads.map(p => crateAt(p.c, p.r)), txt = v => (v ? String(v.v) : '?');
    out.push({ x: SOKO.pads.reduce((a, p) => a + p.c + 0.5, 0) / SOKO.pads.length + 0.9, y: SOKO.pads.reduce((a, p) => a + p.r + 0.5, 0) / SOKO.pads.length, z: 1.1,
      text: `${on.map(txt).join(' × ')} = ${L.prod}   •   ${on.map(txt).join(' + ')} = ${L.sum}`, o: { bg: 'rgba(254,243,199,0.96)', fg: '#78350f', font: '800 12px sans-serif', h: 20, noStroke: true } });
  }
  return out;
}
