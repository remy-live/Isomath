/* Un lieu : un site en plein air sans rues (campement, jungle…) ou un intérieur fermé (chapiteau, temple, galerie…).
   Rien de quadrillé : on pose chaque chose à la main, comme elle est dans le vrai lieu. Tout se donne dans le repère de l'énigme
   (les coordonnées que lit l'élève) : origine au centre du lieu (nombres relatifs) ou dans son coin (origin: 'coin').
   makeLieu rend la ville C et sa trousse L : sols, eau, murs, clôtures, objets, figurants, manipulations (game/gadgets.js), passages. */
import { M4, refleter } from '../core/math3d.js';
import { mulberry32, TAU, tintOf } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { LOOKS, THIEF } from '../game/characters.js';
import { chaseTalk } from '../game/chase.js';
import { courseTalk } from '../game/course.js';
import { TABLE } from '../game/tabletop.js';
import { W } from '../game/world.js';
import { makeArcBlockPart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylPart, makeDomePart, makeGroupPart, makeRingPart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { flattenParts, placeParts, transformParts } from '../render/gl.js';
import { addLook, colCirc, colRect, G, newCity, PAL, PROP } from './kit.js';
import { placeLM } from './landmarks.js';
import { animAnimals } from './rides.js';
import { buildStairs, stairZ } from './terraces.js';

const SKIRT = -0.88, WALL_H = 0.42, WALL_T = 0.14;

/* distance du point (x, y) à la ligne brisée pts */
function distToLine(pts, x, y) {
  let best = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
  }
  return best;
}

/* points régulièrement espacés le long d'une ligne brisée (pour les poteaux, les lampions…) */
function alongLine(pts, step) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1], l = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(l / step));
    for (let k = 0; k < n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/* Le point d'une ligne brisée à la fraction k de sa longueur (0 : le début, 1 : la fin) : [x, y, cap] (une pirogue qui suit la rivière) */
export function polyAt(pts, k) {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let d = Math.max(0, Math.min(1, k)) * seg.reduce((a, b) => a + b, 0), i = 0;
  while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
  const a = pts[i], b = pts[i + 1], t = seg[i] ? d / seg[i] : 0;
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(b[1] - a[1], b[0] - a[0])];
}

/* Trajet en l'air d'un point à un autre : n + 1 points sur une cloche de hauteur h (le saut du canon, un plongeon) */
export function arcPts(a, b, h, n = 16) {
  return Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * u + 4 * h * u * (1 - u)]; });
}

/* o : size (le côté du monde qui le contient, 18 carreaux par défaut : à agrandir quand half dépasse 8), half (demi-côté du lieu, en carreaux), origin ('centre' ou 'coin'), salle (true : intérieur fermé), ground (couleur du sol),
   bg (couleur du vide autour d'une salle, ou du ciel autour d'un site), shape((x, y) → dans le lieu ?, repère de l'énigme : salle ronde, en L…), seed, walkers,
   crowd (les gens du lieu : tenues de LOOKS ou rôles de passants, voir crowdLook), dust (couleur de la sciure ou du sable que soulèvent les pas), leaves (nombre de feuilles qui tombent),
   coords: false (les noms des endroits s'affichent sans coordonnées : un lieu où l'on ne se repère pas avec les axes), autoSteps (les étapes se valident en arrivant sur place),
   marge (de combien on peut marcher au-delà du quadrillage : sans elle, on ne se tient pas tout à fait sur les points du bord). */
/* Un point le long d'un trajet dans l'espace : pts = [[x, y, z]…], k de 0 à 1 (à vitesse constante). Rend [x, y, z, cap]. */
export function trajetAt(pts, k) {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1], p[2] - pts[i][2])), len = seg.reduce((a, b) => a + b, 0);
  let d = Math.min(1, Math.max(0, k)) * len, i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
  const a = pts[i], b = pts[i + 1], u = seg[i] ? Math.min(1, d / seg[i]) : 0;
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])];
}

/* Les petits détails du sol (L.details) : rien de solide, on marche dessus. Chacun reçoit son point, un tirage et sa couleur, et rend ses morceaux. */
const DETAILS = {
  touffe: (x, y, r, col) => [0, 1, 2, 3].map(() => makeConePart(x + (r() - 0.5) * 0.08, y + (r() - 0.5) * 0.08, 0, 0.02 + r() * 0.014, 0.06 + r() * 0.08, 5, col, { closeBottom: false, smooth: true })),
  fleur: (x, y, r, col) => [makeConePart(x, y, 0, 0.011, 0.1, 4, '#4d8a45', { closeBottom: false, smooth: true }), makeBallPart(x, y, 0.105, 0.026, 5, 3, col), makeConePart(x + 0.035, y + 0.02, 0, 0.016, 0.055, 4, '#5a9a4f', { closeBottom: false, smooth: true }), makeConePart(x - 0.03, y + 0.03, 0, 0.014, 0.045, 4, '#5a9a4f', { closeBottom: false, smooth: true })],
  caillou: (x, y, r, col) => { const s = 0.035 + r() * 0.045, a = r() * TAU; return [makeDomePart(x, y, 0, s, s * (0.65 + r() * 0.3), s * 0.7, 6, 2, col, { closeBottom: false, smooth: true }), ...(r() < 0.6 ? [makeDomePart(x + Math.cos(a) * s * 1.5, y + Math.sin(a) * s * 1.5, 0, s * 0.5, s * 0.45, s * 0.38, 5, 2, col, { closeBottom: false, smooth: true })] : [])]; },
  champignon: (x, y, r, col) => [makeCylPart(x, y, 0, 0.012, 0.045, 5, '#f5f0e1', '#f5f0e1'), makeDomePart(x, y, 0.04, 0.04, 0.04, 0.03, 6, 2, col, { closeBottom: true }), ...(r() < 0.5 ? [makeCylPart(x + 0.06, y + 0.03, 0, 0.009, 0.03, 5, '#f5f0e1', '#f5f0e1'), makeDomePart(x + 0.06, y + 0.03, 0.026, 0.026, 0.026, 0.02, 6, 2, col, { closeBottom: true })] : [])],
  coquillage: (x, y, r, col) => [makeDomePart(x, y, 0, 0.04, 0.03, 0.02, 6, 2, col, { closeBottom: false, smooth: true }), makeConePart(x + 0.07, y - 0.03, 0, 0.018, 0.03, 5, '#f8fafc', { closeBottom: false, smooth: true })],
  brindille: (x, y, r, col) => { const a = r() * TAU; return [makeRodPart([x - Math.cos(a) * 0.09, y - Math.sin(a) * 0.09, 0.012], [x + Math.cos(a) * 0.09, y + Math.sin(a) * 0.09, 0.012], 0.01, col), makeRodPart([x, y, 0.012], [x + Math.cos(a + 0.8) * 0.06, y + Math.sin(a + 0.8) * 0.06, 0.012], 0.008, col)]; },
  gravats: (x, y, r, col) => [0, 1, 2].map(() => makeRotZBox(x + (r() - 0.5) * 0.14, y + (r() - 0.5) * 0.14, 0, 0.04 + r() * 0.05, 0.03 + r() * 0.03, 0.02 + r() * 0.025, r() * TAU, col, col)),
  herbier: (x, y, r, col) => [0, 1, 2, 3, 4].map(() => makeConePart(x + (r() - 0.5) * 0.12, y + (r() - 0.5) * 0.12, 0, 0.012, 0.12 + r() * 0.1, 4, col, { closeBottom: false, smooth: true })),   /* de hautes herbes, des roseaux */
  cratere: (x, y, r, col) => { const s = 0.07 + r() * 0.08; return [makeRingPart(x, y, s, s * 1.35, 0, 0.018, [col])]; }
};

/* Le petit mobilier semé par L.dress : des formes rondes, solides, que l'on contourne. Chacun rend ses morceaux autour de (0 ; 0) et son rayon au sol. */
const DOME = (x, y, z, rx, ry, rz, col, n = 7) => makeDomePart(x, y, z, rx, ry, rz, n, 3, col, { closeBottom: true });
export const MEUBLES = {
  rocher: (r, col = '#a8a29e', col2 = '#8d877c') => ({ r: 0.24, parts: [DOME(0, 0, 0, 0.2, 0.16, 0.17 + r() * 0.06, col, 6), DOME(0.15, 0.08, 0, 0.11, 0.1, 0.1, col2, 5), DOME(-0.12, -0.1, 0, 0.08, 0.09, 0.07, col2, 5)] }),
  buisson: (r, col = '#4f9a4a', fleur) => ({ r: 0.24, parts: [DOME(0, 0, 0, 0.2, 0.18, 0.2, col), DOME(0.13, 0.07, 0, 0.13, 0.12, 0.15, col), DOME(-0.1, -0.09, 0, 0.12, 0.12, 0.13, col),
    ...(fleur ? [[0.05, -0.14, 0.12], [-0.15, 0.02, 0.13], [0.16, 0.12, 0.13], [0, 0.05, 0.2], [-0.08, 0.14, 0.1]].map(q => makeBallPart(q[0], q[1], q[2], 0.028, 5, 3, fleur)) : [])] }),
  souche: () => ({ r: 0.15, parts: [makeCylPart(0, 0, 0, 0.12, 0.13, 9, '#7c5a3a', '#d6b88a', { smooth: true }), makeCylPart(0, 0, 0.13, 0.07, 0.004, 9, '#b08968', '#b08968'), makeRodPart([0.1, 0, 0], [0.2, 0.03, 0], 0.03, '#7c5a3a'), makeRodPart([-0.08, 0.07, 0], [-0.16, 0.15, 0], 0.028, '#7c5a3a')] }),
  tronc: () => ({ r: 0.27, parts: [makeCylHorizX(0, 0, 0.09, 0.09, 0.5, 9, '#7c5a3a', '#d6b88a', { smooth: true }), makeRodPart([0.08, 0, 0.15], [0.12, 0.05, 0.27], 0.02, '#7c5a3a'), DOME(-0.12, 0.02, 0.15, 0.07, 0.05, 0.03, '#6aa35a', 5)] }),
  ballot: () => ({ r: 0.24, parts: [makeCylHorizX(0, 0, 0.17, 0.17, 0.3, 12, '#e0b34a', '#c99a2e', { smooth: true }), makeCylHorizX(0, 0, 0.17, 0.174, 0.03, 12, '#a16207', '#a16207', { smooth: true })] }),
  futs: (r, col = '#2563eb', col2 = '#dc2626') => ({ r: 0.25, parts: [[-0.1, -0.06, col], [0.11, -0.03, col2], [0.0, 0.13, col]].flatMap(q => [makeCylPart(q[0], q[1], 0, 0.1, 0.27, 10, q[2], '#374151', { smooth: true }), makeCylPart(q[0], q[1], 0.09, 0.104, 0.02, 10, '#1f2937', '#1f2937', { smooth: true }), makeCylPart(q[0], q[1], 0.19, 0.104, 0.02, 10, '#1f2937', '#1f2937', { smooth: true })]) }),
  pneus: () => ({ r: 0.2, parts: [[0, 0, 0], [0.015, 0.01, 0.075], [-0.01, 0.02, 0.15], [0.24, 0.05, 0]].flatMap(q => [makeCylPart(q[0], q[1], q[2], 0.13, 0.07, 10, '#1f2937', '#374151', { smooth: true, closeBottom: true }), makeCylPart(q[0], q[1], q[2] + 0.07, 0.06, 0.003, 8, '#0b1220', '#0b1220')]) }),
  tas: (r, col = '#d6c7a1') => ({ r: 0.32, parts: [DOME(0, 0, 0, 0.3, 0.27, 0.2, col, 9), DOME(0.2, 0.1, 0, 0.14, 0.13, 0.09, col, 6)] }),
  tubes: (r, col = '#94a3b8') => ({ r: 0.32, parts: [[-0.08, 0.07], [0.08, 0.07], [0, 0.2]].map(q => makeCylHorizX(0, q[0], q[1], 0.075, 0.55, 10, col, '#334155', { smooth: true })) }),
  touret: () => ({ r: 0.22, parts: [makeCylHorizX(0, 0, 0.18, 0.1, 0.2, 10, '#111827', '#111827', { smooth: true }), makeCylHorizX(-0.11, 0, 0.18, 0.18, 0.025, 12, '#b08968', '#d6b88a', { smooth: true }), makeCylHorizX(0.11, 0, 0.18, 0.18, 0.025, 12, '#b08968', '#d6b88a', { smooth: true })] }),   /* une bobine de câble */
  chateau: () => ({ r: 0.24, parts: [DOME(0, 0, 0, 0.22, 0.22, 0.07, '#e9d49a', 9), ...[[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].flatMap(q => [makeCylPart(q[0], q[1], 0.04, 0.045, 0.1, 8, '#e3c987', '#e9d49a', { smooth: true }), makeConePart(q[0], q[1], 0.14, 0.05, 0.06, 8, '#d9bc74', { smooth: true })]), makeCylPart(0, 0, 0.05, 0.07, 0.15, 8, '#e3c987', '#e9d49a', { smooth: true }), makeConePart(0, 0, 0.2, 0.075, 0.08, 8, '#d9bc74', { smooth: true }), makeRodPart([0, 0, 0.28], [0, 0, 0.36], 0.005, '#78350f'), makeBoxPart(0, -0.002, 0.32, 0.05, 0.004, 0.035, '#ef4444', '#ef4444', { includeBottom: true })] }),   /* un château de sable */
  bonhomme: () => ({ r: 0.18, parts: [makeBallPart(0, 0, 0.12, 0.14, 8, 5, '#f8fafc'), makeBallPart(0, 0, 0.31, 0.1, 8, 5, '#f8fafc'), makeBallPart(0, 0, 0.45, 0.07, 7, 4, '#f8fafc'), makeConePart(0, -0.06, 0.445, 0.014, 0.001, 5, '#f97316'), makeRodPart([0, -0.065, 0.45], [0, -0.13, 0.44], 0.012, '#f97316'), makeCylPart(0, 0, 0.5, 0.06, 0.07, 8, '#1f2937', '#1f2937', { smooth: true, closeBottom: true }), makeCylPart(0, 0, 0.5, 0.085, 0.008, 8, '#1f2937', '#1f2937', { closeBottom: true }),
    makeRodPart([0.09, 0, 0.33], [0.22, 0, 0.42], 0.008, '#7c5a3a'), makeRodPart([-0.09, 0, 0.33], [-0.22, 0, 0.42], 0.008, '#7c5a3a'), ...[-0.025, 0.025].map(x => makeBallPart(x, -0.06, 0.47, 0.01, 4, 3, '#111827'))] }),
  cactus: (r, col = '#3f9b57') => ({ r: 0.14, parts: [makeCylPart(0, 0, 0, 0.055, 0.34, 8, col, col, { smooth: true }), makeBallPart(0, 0, 0.34, 0.055, 8, 4, col), makeRodPart([0, 0, 0.17], [0.13, 0, 0.17], 0.035, col), makeRodPart([0.13, 0, 0.17], [0.13, 0, 0.3], 0.035, col), makeRodPart([0, 0, 0.11], [-0.12, 0, 0.11], 0.032, col), makeRodPart([-0.12, 0, 0.11], [-0.12, 0, 0.22], 0.032, col), makeBallPart(0, 0, 0.4, 0.025, 5, 3, '#f472b6')] }),
  fougere: (r, col = '#3f8a45') => ({ r: 0.16, parts: Array.from({ length: 7 }, (_, k) => { const a = k / 7 * TAU + r(), l = 0.2 + r() * 0.08; return makeRodPart([0, 0, 0.02], [Math.cos(a) * l, Math.sin(a) * l, 0.14 + r() * 0.08], 0.022, k % 2 ? col : '#57a05a'); }) }),
  termitiere: (r, col = '#b08968') => ({ r: 0.2, parts: [makeConePart(0, 0, 0, 0.17, 0.42, 7, col, { smooth: true }), makeConePart(0.1, 0.06, 0, 0.1, 0.24, 6, col, { smooth: true }), makeConePart(-0.08, -0.08, 0, 0.08, 0.17, 6, col, { smooth: true })] }),
  /* ---------- pour les intérieurs ---------- */
  plante: (r, col = '#3f8a45', pot = '#b45309') => ({ r: 0.17, parts: [makeCylPart(0, 0, 0, 0.1, 0.14, 9, pot, '#5b3a1e', { smooth: true }), makeCylPart(0, 0, 0.14, 0.115, 0.025, 9, pot, '#5b3a1e', { smooth: true, closeBottom: true }),
    ...Array.from({ length: 6 }, (_, k) => { const a = k / 6 * TAU + r(), l = 0.12 + r() * 0.08; return makeRodPart([0, 0, 0.16], [Math.cos(a) * l, Math.sin(a) * l, 0.4 + r() * 0.16], 0.024, k % 2 ? col : '#57a05a'); }), DOME(0, 0, 0.3, 0.1, 0.1, 0.22, col, 6)] }),
  ficus: (r, col = '#2f7d3a', pot = '#e2e8f0') => ({ r: 0.17, parts: [makeCylPart(0, 0, 0, 0.11, 0.16, 9, pot, '#5b3a1e', { smooth: true }), makeCylPart(0, 0, 0.16, 0.018, 0.34, 6, '#7c5a3a', '#7c5a3a', { smooth: true }), makeBallPart(0, 0, 0.62, 0.17, 8, 5, col), makeBallPart(0.1, 0.05, 0.52, 0.1, 6, 4, '#3f9a4a'), makeBallPart(-0.09, -0.06, 0.55, 0.1, 6, 4, '#3f9a4a')] }),
  tabouret: (r, col = '#dc2626') => ({ r: 0.14, parts: [makeCylPart(0, 0, 0.2, 0.11, 0.035, 10, col, col, { smooth: true, closeBottom: true }), ...[0, 1, 2].map(k => makeRodPart([Math.cos(k * 2.094) * 0.06, Math.sin(k * 2.094) * 0.06, 0.2], [Math.cos(k * 2.094) * 0.1, Math.sin(k * 2.094) * 0.1, 0], 0.012, '#475569')), makeCylPart(0, 0, 0.08, 0.085, 0.008, 10, '#475569', '#475569', { closeBottom: true })] }),
  poubelle: (r, col = '#64748b') => ({ r: 0.14, parts: [makeCylPart(0, 0, 0, 0.1, 0.24, 10, col, '#1f2937', { smooth: true }), makeCylPart(0, 0, 0.24, 0.112, 0.02, 10, '#334155', '#334155', { smooth: true, closeBottom: true }), DOME(0, 0, 0.26, 0.1, 0.1, 0.05, '#334155', 8)] }),
  fauteuil: (r, col = '#2563eb') => ({ r: 0.22, parts: [makeBlobPart(0, 0, 0.16, 0.19, 0.19, 0.08, 9, 4, col), makeBlobPart(-0.14, 0, 0.3, 0.07, 0.18, 0.17, 8, 4, col), ...[-0.17, 0.17].map(y => makeBlobPart(0, y, 0.24, 0.16, 0.045, 0.05, 7, 3, col)), ...[[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]].map(q => makeCylPart(q[0], q[1], 0, 0.02, 0.09, 6, '#1f2937', '#1f2937'))] }),
  lampadaire: (r, col = '#fde68a') => ({ r: 0.12, parts: [makeCylPart(0, 0, 0, 0.09, 0.02, 10, '#334155', '#334155', { smooth: true }), makeCylPart(0, 0, 0.02, 0.012, 0.62, 6, '#334155', '#334155', { smooth: true }), makeConePart(0, 0, 0.58, 0.12, 0.16, 10, col, { smooth: true }), makeBallPart(0, 0, 0.6, 0.035, 6, 4, '#fef9c3')] }),
  ballon: (r, col = '#f97316', col2 = '#2563eb') => ({ r: 0.16, parts: [makeBallPart(0, 0, 0.09, 0.09, 8, 5, col, { band: '#1f2937' }), makeBallPart(0.16, 0.06, 0.07, 0.07, 8, 5, col2), makeBallPart(0.03, -0.14, 0.06, 0.06, 7, 4, '#facc15')] }),
  plot: (r, col = '#f97316') => ({ r: 0.16, parts: [[0, 0], [0.18, 0.05], [0.06, -0.16]].flatMap(q => [makeBoxPart(q[0] - 0.06, q[1] - 0.06, 0, 0.12, 0.12, 0.012, col, col), makeConePart(q[0], q[1], 0.012, 0.05, 0.17, 8, col, { smooth: true }), makeCylPart(q[0], q[1], 0.07, 0.034, 0.03, 8, '#f8fafc', '#f8fafc', { smooth: true })]) }),
  conserves: (r, col = '#dc2626', col2 = '#facc15') => ({ r: 0.2, parts: [[-0.1, 0, 0], [0, 0, 0], [0.1, 0, 0], [-0.05, 0, 0.1], [0.05, 0, 0.1], [0, 0, 0.2]].map((q, i) => makeCylPart(q[0], q[1], q[2], 0.048, 0.1, 8, i % 2 ? col2 : col, '#cbd5e1', { smooth: true, closeBottom: true })) }),
  bonbonne: (r, col = '#0ea5e9') => ({ r: 0.15, parts: [[-0.06, 0, col], [0.07, 0.03, '#f59e0b']].flatMap(q => [makeCylPart(q[0], q[1], 0, 0.06, 0.4, 9, q[2], q[2], { smooth: true }), makeBallPart(q[0], q[1], 0.4, 0.06, 8, 4, q[2]), makeCylPart(q[0], q[1], 0.45, 0.02, 0.05, 6, '#475569', '#475569')]) }),
  jarre: (r, col = '#c2703d') => ({ r: 0.17, parts: [makeBlobPart(0, 0, 0.17, 0.14, 0.14, 0.17, 9, 5, col), makeCylPart(0, 0, 0.31, 0.06, 0.07, 8, col, '#3b1d0c', { smooth: true }), makeCylPart(0, 0, 0.38, 0.075, 0.018, 8, '#a85a2c', '#3b1d0c', { smooth: true, closeBottom: true }), ...[-1, 1].map(s => makeRodPart([s * 0.07, 0, 0.36], [s * 0.15, 0, 0.26], 0.014, '#a85a2c'))] }),
  bouee: (r, col = '#ef4444') => ({ r: 0.18, parts: [makeRingPart(0, 0, 0.08, 0.16, 0, 0.07, ['#f8fafc', col, col, col])] }),
  projecteur: () => ({ r: 0.16, parts: [...[0, 1, 2].map(k => makeRodPart([0, 0, 0.36], [Math.cos(k * 2.094) * 0.13, Math.sin(k * 2.094) * 0.13, 0], 0.012, '#1f2937')), makeCylPart(0, 0, 0.36, 0.014, 0.18, 6, '#1f2937', '#1f2937'), makeCylHorizX(0.02, 0, 0.6, 0.07, 0.16, 9, '#111827', '#fde68a', { smooth: true })] }),
  massif: (r, col = '#f472b6', col2 = '#facc15') => ({ r: 0.26, parts: [makeCylPart(0, 0, 0, 0.24, 0.05, 12, '#a8a29e', '#6b4a34', { smooth: true }), ...Array.from({ length: 9 }, (_, k) => { const a = k / 9 * TAU, d = k % 3 ? 0.15 : 0.05; return [makeConePart(Math.cos(a) * d, Math.sin(a) * d, 0.05, 0.03, 0.08, 4, '#4d8a45', { smooth: true }), makeBallPart(Math.cos(a) * d, Math.sin(a) * d, 0.14, 0.035, 5, 3, k % 2 ? col : col2)]; }).flat()] })   /* un massif de fleurs dans sa bordure de pierre */
};

/* par où passent, au ras du sol, les manèges et les véhicules d'un lieu (le trajet des manipulations) : on n'y sème rien. Des points du monde, tous les 30 cm environ */
export const trajetsAuSol = C => C.gadgets.flatMap(g => {
  if (!g.ride) return []; const Q = [];
  if (g.ride.pts) g.ride.pts.forEach((p, i, l) => { const q = l[i + 1] || p, n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.3)); for (let k = 0; k < n; k++) Q.push(p.map((v, a) => v + (q[a] - v) * k / n)); });
  else for (let k = 0; k <= 40; k++) Q.push(g.ride.at(k / 40));
  return Q.filter(q => q[2] - C.zAt(q[0], q[1]) < 0.8);
});

export function makeLieu(id, o) {
  const C = newCity(id, o.size), mid = C.size / 2, h = o.half, a = mid - h, b = mid + h, ox = o.origin === 'coin' ? a : mid, oy = ox, rnd = mulberry32(o.seed || 7);
  const waters = [], figes = [], lavas = [], dry = [], gates = C.gates, trails = [];   /* eau (fonctions du point), gués et ponts (rectangles qui rendent le passage), grilles fermées */
  /* Décors peints au sol : deux décors de couleurs différentes qui se recouvrent ne sont jamais à la même hauteur (ils clignoteraient).
     Chacun passe un niveau au-dessus de ceux qu'il recouvre ; quatre niveaux au plus, sous l'ombre de contact des bâtiments (0,0076) et le quadrillage (0,011). */
  const decals = [], STEP = 0.0016, floor0 = o.salle ? 0 : 1;   /* une salle n'a pas de terrain dessous : son premier sol est à la hauteur 0 */
  const zOf = (boxes, col) => {
    let k = floor0;
    for (const b of boxes) for (const d of decals) if (b[0] < d.b[2] - 1e-6 && b[2] > d.b[0] + 1e-6 && b[1] < d.b[3] - 1e-6 && b[3] > d.b[1] + 1e-6) k = Math.max(k, d.col === col ? d.k : d.k + 1);
    k = Math.min(k, 4); for (const b of boxes) decals.push({ b, col, k });
    return k * STEP;
  };
  /* un ruban de biais : son emprise est une suite de petits pavés, pas le grand rectangle qui contient tout le terrain */
  const pavesOf = (p, q, w) => { const n = p[0] === q[0] || p[1] === q[1] ? 1 : Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1])), at = i => [p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n]; return Array.from({ length: n }, (_, i) => { const b = boxOf([at(i), at(i + 1)]); return [b[0] - w / 2, b[1] - w / 2, b[2] + w / 2, b[3] + w / 2]; }); };
  const boxOf = pts => [Math.min(...pts.map(p => p[0])), Math.min(...pts.map(p => p[1])), Math.max(...pts.map(p => p[0])), Math.max(...pts.map(p => p[1]))];
  const inRect = (r, x, y) => { const dx = x - r.cx, dy = y - r.cy, lx = dx * r.c + dy * r.s, ly = -dx * r.s + dy * r.c; return Math.abs(lx) <= r.hw && Math.abs(ly) <= r.hd; };
  const shape = o.shape ? (x, y) => o.shape(x - ox, y - oy) : () => true;
  C.math = { ox, oy }; C.land = [a, b]; C.view = [a - 0.5, a - 0.5, 2 * h + 1]; C.clip = [a - 0.6, a - 0.6, b + 0.6, b + 0.6];
  C.lieu = o.salle ? 'salle' : 'site'; C.noDecor = true; C.noExtras = true; C.crowd = o.crowd || null; C.dust = o.dust || null; C.leaves = o.leaves || 0; C.autoSteps = !!o.autoSteps; C.coords = o.coords !== false; C.nWalkers = o.walkers ?? (o.salle ? 5 : 9); C.pigeonGroups = o.salle ? 0 : 1;
  if (o.salle) C.indoor = true;
  if (o.salle || o.bg) C.bg = tintOf(o.bg || '#1f2430').slice(0, 3);   /* un site aussi peut imposer la couleur de ce qui l'entoure (le ciel autour d'une île volante) */
  const m = o.marge || 0; C.inside = (x, y) => x >= a - m && x <= b + m && y >= a - m && y <= b + m && shape(x, y);
  C.zAt = () => 0; C.roadAt = () => 0;
  C.blocked = (x, y) => x < a - m + 0.06 || y < a - m + 0.06 || x > b + m - 0.06 || y > b + m - 0.06 || !shape(x, y) || gates.some(g => !g.open && inRect(g, x, y)) || ((waters.some(w => w(x, y)) || lavas.some(w => w(x, y))) && !dry.some(r => inRect(r, x, y)));
  /* ce que montre le plan (ui/draft.js) en un point : l'eau, les ponts et les gués, les allées, ce qui est hors du lieu */
  C.planAt = (x, y) => (!C.inside(x, y) ? '#d9d5ca' : dry.some(r => inRect(r, x, y)) ? '#d8c3a0' : lavas.some(w => w(x, y)) ? '#f6a45c' : figes.some(w => w.f(x, y)) ? figes.find(w => w.f(x, y)).col : waters.some(w => w(x, y)) ? '#9fd3f0' : trails.some(t => distToLine(t.P, x, y) < t.w / 2) ? '#eadfc4' : null);
  if (!o.salle) {   /* le terrain : un carré de sol posé sur son socle */
    G.rect(C, a, a, b, b, 0, o.ground || PAL.grass);
    const side = (ax, ay, bx, by, col) => G.quad(C, [ax, ay, 0], [bx, by, 0], [bx, by, SKIRT], [ax, ay, SKIRT], col);
    side(a, a, b, a, PAL.skirtA); side(b, b, a, b, PAL.skirtA); side(a, b, a, a, PAL.skirtB); side(b, a, b, b, PAL.skirtB);
  }
  const terrain = C.ground.length;   /* ce qui précède est le terrain lui-même, qui ne bouge pas quand le lieu prend du relief (L.relief) */
  const X = x => x + ox, Y = y => y + oy, pt = p => [p[0] + ox, p[1] + oy];
  const put = (parts, x, y, ang = 0, s = 1, z = 0) => C.parts.push(makeGroupPart(placeParts(parts, X(x), Y(y), ang, s, z)));
  const L = {
    ox, oy, half: h, rnd, X, Y, pt,
    /* ---------- sols peints (on marche dessus) ---------- */
    rect(x0, y0, x1, y1, col, opt) { G.rect(C, X(x0), Y(y0), X(x1), Y(y1), zOf([[Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)]], col), col, opt); },
    poly(pts, col, opt) { G.poly(C, pts.map(pt), zOf([boxOf(pts)], col), col, opt); },
    disc(x, y, r, col, n = 40) { G.poly(C, Array.from({ length: n }, (_, i) => [X(x) + Math.cos(i / n * TAU) * r, Y(y) + Math.sin(i / n * TAU) * r]), zOf([[x - r, y - r, x + r, y + r]], col), col); },
    ring(x, y, r0, r1, col, n = 48) { G.ring(C, X(x), Y(y), r0, r1, zOf([[x - r1, y - r1, x + r1, y + r1]], col), col, n); },
    /* un ruban le long d'une ligne brisée (allée de sciure, sentier, ruisseau), arrondi aux coudes */
    path(pts, w, col, opt) {
      const P = pts.map(pt), z = zOf(pts.slice(1).flatMap((q, i) => pavesOf(pts[i], q, w)), col);
      if (!opt || !opt.water) trails.push({ P, w });
      for (let i = 0; i < P.length - 1; i++) {
        const [ax, ay] = P[i], [bx, by] = P[i + 1], l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l * w / 2, ny = (bx - ax) / l * w / 2;
        G.poly(C, [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], z, col, opt);
      }
      for (const [x, y] of P) G.poly(C, Array.from({ length: 14 }, (_, i) => [x + Math.cos(i / 14 * TAU) * w / 2, y + Math.sin(i / 14 * TAU) * w / 2]), z, col, opt);
    },
    line(ax, ay, bx, by, col, w = 0.05) { const b = boxOf([[ax, ay], [bx, by]]); G.line(C, X(ax), Y(ay), X(bx), Y(by), zOf([[b[0] - w / 2, b[1] - w / 2, b[2] + w / 2, b[3] + w / 2]], col), col, w); },   /* son emprise compte sa largeur : un trait le long d'un axe ne se confond pas avec le sol qu'il longe */
    /* ---------- eau : on ne la traverse que sur un pont ou un gué ---------- */
    pond(x, y, rx, ry = rx, col = PAL.water, o2 = {}) {   /* o2.fige : ce n'est pas de l'eau (un lac de chocolat) — la couleur donnée est gardée, sans vagues */
      G.poly(C, Array.from({ length: 36 }, (_, i) => [X(x) + Math.cos(i / 36 * TAU) * rx, Y(y) + Math.sin(i / 36 * TAU) * ry]), zOf([[x - rx, y - ry, x + rx, y + ry]], col), col, o2.fige ? {} : { water: true });
      const dedans = (px, py) => ((px - X(x)) / rx) ** 2 + ((py - Y(y)) / ry) ** 2 < 1;
      waters.push(dedans); if (o2.fige) figes.push({ f: dedans, col });   /* le plan le montre de sa couleur */
    },
    /* un bassin rectangulaire (piscine, darse, port) : de l'eau entre deux coins opposés, que l'on ne traverse pas à pied. iles : des rectangles [x0, y0, x1, y1] où la terre reste à sec (l'eau se dessine par-dessus les sols peints : on la découpe autour) */
    pool(x0, y0, x1, y1, col = PAL.water, iles = []) {
      const z = zOf([[x0, y0, x1, y1]], col), coupes = (a0, a1, i) => [...new Set([a0, a1, ...iles.flatMap(t => [t[i], t[i + 2]])])].filter(v => v >= a0 && v <= a1).sort((p, q) => p - q), U = coupes(x0, x1, 0), V = coupes(y0, y1, 1);
      const sec = (px, py) => iles.some(t => px > t[0] && px < t[2] && py > t[1] && py < t[3]);
      for (let i = 1; i < U.length; i++) for (let j = 1; j < V.length; j++) if (!sec((U[i - 1] + U[i]) / 2, (V[j - 1] + V[j]) / 2)) G.poly(C, [[U[i - 1], V[j - 1]], [U[i], V[j - 1]], [U[i], V[j]], [U[i - 1], V[j]]].map(pt), z, col, { water: true });
      waters.push((px, py) => px > X(x0) && px < X(x1) && py > Y(y0) && py < Y(y1) && !sec(px - ox, py - oy));
    },
    river(pts, w, col = PAL.water) { L.path(pts, w, col, { water: true }); const P = pts.map(pt); waters.push((px, py) => distToLine(P, px, py) < w / 2); },
    /* une coulée de lave : comme une rivière, on ne la franchit que sur un pont, mais elle garde ses couleurs (bord sombre, cœur clair) */
    lava(pts, w, col = '#f97316', core = '#fde047') { const n = trails.length; L.path(pts, w, col); L.path(pts, w * 0.4, core); trails.length = n; const P = pts.map(pt); lavas.push((px, py) => distToLine(P, px, py) < w / 2); },
    /* un pont de planches (ou de lianes) posé en travers de l'eau : len le long de la traversée, wid en largeur */
    bridge(x, y, len, wid, ang, col = '#b08968') {
      const c = Math.cos(ang), s = Math.sin(ang), n = Math.round(len / 0.16), P = [];
      dry.push({ cx: X(x), cy: Y(y), hw: len / 2, hd: wid / 2, c, s });
      for (let k = 0; k < n; k++) P.push(makeBoxPart(-len / 2 + k * len / n + 0.012, -wid / 2, 0.02, len / n - 0.024, wid, 0.03, k % 2 ? col : '#9c7653', k % 2 ? col : '#9c7653', { includeBottom: true }));
      for (const sd of [-1, 1]) {
        P.push(makeRodPart([-len / 2, sd * wid / 2, 0.24], [len / 2, sd * wid / 2, 0.24], 0.014, '#6b4a34'));
        for (let k = 0; k <= 4; k++) P.push(makeRodPart([-len / 2 + k * len / 4, sd * wid / 2, 0.02], [-len / 2 + k * len / 4, sd * wid / 2, 0.25], 0.012, '#6b4a34'));
      }
      put(P, x, y, ang);
    },
    /* un passage au sec en travers de l'eau, que le lieu dessine lui-même (tunnel de verre, quai, passerelle vitrée) */
    deck(x, y, len, wid, ang = 0) { dry.push({ cx: X(x), cy: Y(y), hw: len / 2, hd: wid / 2, c: Math.cos(ang), s: Math.sin(ang) }); },
    ford(x, y, len, wid, ang) { const r = { cx: X(x), cy: Y(y), hw: len / 2, hd: wid / 2, c: Math.cos(ang), s: Math.sin(ang) }; dry.push(r); C.fords.push(r); },   /* on y marche dans l'eau : les pas éclaboussent */
    /* ---------- volumes ---------- */
    put,
    solidRect(x, y, w, d, ang = 0) { colRect(C, X(x), Y(y), w, d, ang); },
    solidCirc(x, y, r) { colCirc(C, X(x), Y(y), r); },
    /* une boîte centrée en (x ; y) ; o : z, ang, top (couleur du dessus), ghost (true : on passe au travers) */
    box(x, y, w, d, hgt, col, o2 = {}) {
      const top = o2.top || col, z = o2.z || 0;
      C.parts.push(o2.ang ? makeRotZBox(X(x), Y(y), z, w, d, hgt, o2.ang, col, top, { includeBottom: z > 0 }) : makeBoxPart(X(x) - w / 2, Y(y) - d / 2, z, w, d, hgt, col, top, { includeBottom: z > 0, alpha: o2.alpha }));
      if (!o2.ghost && z < 0.3) colRect(C, X(x), Y(y), w, d, o2.ang || 0);
    },
    cyl(x, y, r, hgt, col, o2 = {}) { C.parts.push(makeCylPart(X(x), Y(y), o2.z || 0, r, hgt, o2.n || 12, col, o2.top || col, { smooth: true, closeBottom: (o2.z || 0) > 0 })); if (!o2.ghost && (o2.z || 0) < 0.3) colCirc(C, X(x), Y(y), r); },
    cone(x, y, r, hgt, col, o2 = {}) { C.parts.push(makeConePart(X(x), Y(y), o2.z || 0, r, hgt, o2.n || 12, col, { closeBottom: true })); if (!o2.ghost && (o2.z || 0) < 0.3) colCirc(C, X(x), Y(y), r); },
    dome(x, y, r, hgt, col, o2 = {}) { C.parts.push(makeDomePart(X(x), Y(y), o2.z || 0, r, r, hgt, 12, 5, col, { closeBottom: true })); if (!o2.ghost && (o2.z || 0) < 0.3) colCirc(C, X(x), Y(y), r); },
    rod(p, q, r, col) { C.parts.push(makeRodPart([X(p[0]), Y(p[1]), p[2]], [X(q[0]), Y(q[1]), q[2]], r, col)); },
    /* une chaise (on passe au travers, comme les tabourets d'une salle où l'on circule) : assise ronde, quatre pieds, dossier ; ang : vers où elle regarde */
    chair(x, y, ang = 0, col = '#7c2d12', bois = '#5b3a1e') {
      put([makeCylPart(0, 0, 0.17, 0.095, 0.03, 9, col, col, { smooth: true, closeBottom: true }), ...[[-0.06, -0.06], [0.06, -0.06], [-0.06, 0.06], [0.06, 0.06]].map(q => makeRodPart([q[0], q[1], 0.17], [q[0] * 1.25, q[1] * 1.25, 0], 0.011, bois)),
        ...[-0.065, 0.065].map(d => makeRodPart([-0.075, d, 0.19], [-0.095, d, 0.4], 0.011, bois)), makeBlobPart(-0.09, 0, 0.36, 0.022, 0.095, 0.06, 7, 3, col)], x, y, ang);
    },
    /* une table de classe ou de cantine : un plateau sur quatre pieds (obstacle), et ce qui traîne dessus */
    desk(x, y, w, d, col = '#d6b98c', pied = '#64748b') {
      L.box(x, y, w, d, 0.03, col, { z: 0.25, top: col, ghost: true }); for (const sx of [-1, 1]) for (const sy of [-1, 1]) L.rod([x + sx * (w / 2 - 0.05), y + sy * (d / 2 - 0.05), 0], [x + sx * (w / 2 - 0.05), y + sy * (d / 2 - 0.05), 0.25], 0.014, pied);
      L.solidRect(x, y, w, d);
    },
    /* un monument de world/landmarks.js, posé où l'on veut, tourné et mis à l'échelle (o.s) */
    lm(key, x, y, ang = 0, name, o2 = {}) {
      const def = placeLM(C, key, X(x), Y(y), ang, name, { ...o2, ax: X(o2.at ? o2.at[0] : Math.round(x)), ay: Y(o2.at ? o2.at[1] : Math.round(y)) });
      if (name && o2.text) C.pois[C.pois.length - 1].text = o2.text;
      return def;
    },
    /* mobilier de world/kit.js (PROP) : tree, palm, lamp, bench, fountain, stall, barrels, well, signpost, clock… */
    prop(k, x, y, ...rest) { PROP[k](C, X(x), Y(y), ...rest); },
    /* un semis d'arbres (ou d'autre chose) : sur une trame de pas `step`, on plante en chaque point que ok(x, y) accepte ; plant(x, y, i) pose l'objet */
    scatter(step, ok, plant) {
      let i = 0; const x0 = a - ox, y0 = a - oy, side = 2 * h;   /* le coin du terrain, dans le repère de l'énigme (origine au centre ou dans le coin) */
      for (let x = 0.5; x < side - 0.3; x += step) for (let y = 0.5; y < side - 0.3; y += step) {
        const px = x0 + x + (rnd() - 0.5) * step * 0.7, py = y0 + y + (rnd() - 0.5) * step * 0.7;
        if (px > x0 + 0.35 && px < x0 + side - 0.35 && py > y0 + 0.35 && py < y0 + side - 0.35 && !C.blocked(X(px), Y(py)) && ok(px, py)) plant(px, py, i++);
      }
    },
    /* distance (repère de l'énigme) d'un point à une ligne brisée : pour tenir un semis à l'écart d'un sentier */
    far(pts, x, y) { return distToLine(pts, x, y); },
    /* ---------- murs et clôtures ---------- */
    /* un mur coupé à mi-hauteur (comme au Manoir : on voit dedans), d'un point à l'autre */
    wall(x0, y0, x1, y1, o2 = {}) {
      const len = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0), t = o2.t || WALL_T, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      C.parts.push(makeRotZBox(X(cx), Y(cy), 0, len + t, t, o2.h || WALL_H, ang, o2.col || '#f5efe2', o2.top || '#b9ad98'));
      colRect(C, X(cx), Y(cy), len + t, t, ang); C.col[C.col.length - 1].wall = true;   /* dessiné sur le plan (ui/draft.js) */
    },
    /* Un bloc en arc de cercle (gradin, banquette de piste, mur rond) : n morceaux jointifs (makeArcBlockPart) entre les rayons r0 et r1, de l'angle a0 à l'angle a1.
       o2 : z, top, cols (couleurs alternées), ghost (on passe au travers), wall (dessiné sur le plan) */
    arcBlock(cx, cy, r0, r1, a0, a1, n, hgt, col, o2 = {}) {
      const z0 = o2.z || 0;
      for (let i = 0; i < n; i++) {
        const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n, m = (u + v) / 2, c2 = o2.cols ? o2.cols[i % o2.cols.length] : col;
        C.parts.push(makeArcBlockPart(X(cx), Y(cy), r0, r1, u, v, z0, hgt, c2, o2.cols ? c2 : o2.top || col));
        if (!o2.ghost && z0 < 0.3) { colRect(C, X(cx) + Math.cos(m) * (r0 + r1) / 2, Y(cy) + Math.sin(m) * (r0 + r1) / 2, r1 * Math.abs(v - u), r1 - r0, m + Math.PI / 2); if (o2.wall) C.col[C.col.length - 1].wall = true; }
      }
    },
    /* un mur en arc de cercle, de l'angle a0 à l'angle a1 (salle ronde) ; une porte = un trou entre deux arcs */
    arcWall(cx, cy, r, a0, a1, o2 = {}) {
      const t = o2.t || WALL_T;
      L.arcBlock(cx, cy, r - t / 2, r + t / 2, a0, a1, Math.max(2, Math.round(Math.abs(a1 - a0) * r / 0.7)), o2.h || WALL_H, o2.col || '#f5efe2', { top: o2.top || '#b9ad98', wall: true });
    },
    /* une clôture basse le long d'une ligne brisée (un trou = deux clôtures) */
    fence(pts, o2 = {}) {
      const hgt = o2.h || 0.2, col = o2.col || '#8d6e4f';
      for (const [x, y] of alongLine(pts, o2.step || 0.5)) C.parts.push(makeBoxPart(X(x) - 0.025, Y(y) - 0.025, 0, 0.05, 0.05, hgt + 0.04, col, col));
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        for (const z of [hgt * 0.5, hgt]) L.rod([ax, ay, z], [bx, by, z], 0.012, col);
        colRect(C, X((ax + bx) / 2), Y((ay + by) / 2), Math.hypot(bx - ax, by - ay), 0.07, Math.atan2(by - ay, bx - ax));
      }
    },
    /* une grille qui barre le passage tant qu'elle est fermée (rectangle len × wid) : rend { open } , à ouvrir par une manipulation */
    gate(x, y, len, wid, ang = 0) { const g = { cx: X(x), cy: Y(y), hw: len / 2, hd: wid / 2, c: Math.cos(ang), s: Math.sin(ang), open: false }; gates.push(g); return g; },
    /* ---------- ce qu'on regarde, ceux à qui l'on parle ---------- */
    /* une lueur (torche, feu, lampe) : col en « r,v,b », on() → 0 à 1 (éteinte à allumée) */
    glow(x, y, z, r, col, on) { C.glows.push({ x: X(x), y: Y(y), z, r, col, on }); },
    look(x, y, r, name, text, ask) { addLook(C, 'lieu' + C.looks.length, X(x), Y(y), r, { name, text, ask }); },
    /* un repère nommé ; at : le point entier qu'annonce son étiquette, s'il n'est pas le plus proche (l'adresse d'un stand, devant lui) */
    poi(name, x, y, z, text, at) { C.pois.push({ name, x: X(x), y: Y(y), z, text, ...(o.coords === false ? {} : { ax: X(at ? at[0] : Math.round(x)), ay: Y(at ? at[1] : Math.round(y)) }) }); },
    spot(x, y, z, icon, title, desc) { C.spots.push({ x: X(x), y: Y(y), z, icon, title, desc }); },
    /* un figurant du lieu : il a un nom, une tenue (clé de LOOKS) et une phrase à lui, souvent un petit calcul */
    cast(x, y, name, look, text, face) {
      if (!LOOKS[look]) throw new Error(`${id} : tenue inconnue « ${look} » pour ${name}`);
      C.npcs.push({ id: 'cast' + C.npcs.length, name, look: LOOKS[look], x: X(x), y: Y(y), yaw: face ?? Math.atan2(-y, -x), step: -1, extra: true, text });
    },
    /* ---------- ce qui bouge ---------- */
    /* le moniteur de la course d'orientation (game/course.js) : trois balises données par des calculs, à trouver en courant */
    course(x, y, name = 'Le moniteur', look = 'sportif') {
      C.course = { x: X(x), y: Y(y), name };
      C.npcs.push({ id: 'course', name, look: LOOKS[look], x: X(x), y: Y(y), yaw: Math.atan2(-y, -x), step: -1, extra: true, alert: true, act: courseTalk });
    },
    /* un chapardeur à poursuivre (game/chase.js), à un point entier (une balise ne se pose que là) : il annonce son trajet, on l'attend avec une balise au point d'arrivée. count : nombre de déplacements */
    chase(x, y, name, o = {}) {
      C.npcs.push({ id: 'chase' + C.npcs.length, name, ...THIEF(name, o.col || '#57534e', o.col2 || '#292524'), x: X(x), y: Y(y), home: [X(x), Y(y)], yaw: Math.atan2(-y, -x), step: -1, extra: true, act: chaseTalk,
        count: o.count || 3, boast: o.boast || 'Je suis le plus rapide du coin.' });
    },
    anim(parts, fn) { C.anim.push({ parts, fn }); },
    animals(kind, x, y, n, o2) { animAnimals(C, { x: X(x), y: Y(y) }, kind, n, o2); },
    /* Une manipulation (game/gadgets.js) : un objet du lieu que l'on actionne avec le bouton d'action.
       g : id, x, y (le point où l'on se tient pour l'actionner, libre), at ([x, y, z] de l'objet : sa pastille), r (portée), name, verb, icon, text (lu la première fois), ask ({ q, answer, hint } : il faut répondre pour l'actionner),
       dur (durée de l'animation) ou toggle (marche / arrêt), ride ({ pts: [[x, y, z]…] ou at(u) → [x, y, z, cap] en coordonnées du monde, dur } : emmène le détective), item (objet à ramasser, group),
       gate (grille qu'elle ouvre), livre (livre d'énigmes qu'elle ouvre), fire (fonction appelée quand elle se déclenche), prop() (dessine les pièces d'un casse-tête : elles quittent le décor tant que la table est ouverte), bonus (pièces offertes la première fois), loin (ce qu'on dit à qui touche l'objet de loin, au lieu d'y mener le détective : c'est à lui de trouver la place),
       choose (un réglage à choisir à chaque fois : setup(), text(), opts() → [{ label, value, good }], pick(value)) ; ride.pose (posture pendant le trajet), ride.after() (à l'arrivée) ; landed peut être une fonction. Le gadget rendu porte son horloge : g.t (−1 au repos), g.on. */
    /* la hauteur du sol en (x ; y), coordonnées du lieu : pour poser à la bonne hauteur ce qui bouge sur une terrasse */
    sol(x, y) { return C.zAt(X(x), Y(y)); },
    gadget(g) {
      const q = { r: 0.75, icon: '🖐', verb: 'Utiliser', dur: 2.5, ...g, x: X(g.x), y: Y(g.y), t: -1, on: false };
      q.mark = g.at ? [X(g.at[0]), Y(g.at[1]), g.at[2] ?? 0.8] : [q.x, q.y, 0.8];   /* où flotte sa pastille : au-dessus de l'objet (at), sinon au-dessus du point où l'on se tient */
      if (g.ride) q.ride = { dur: 4, ...g.ride, pts: g.ride.pts && g.ride.pts.map(p => [X(p[0]), Y(p[1]), p[2] || 0]) };
      if (g.prop) {   /* les pièces d'un casse-tête, posées dans le décor : pendant qu'on y joue, elles sont sur la table et plus ici */
        const n0 = C.parts.length; g.prop(); const parts = C.parts.splice(n0);
        C.anim.push({ parts, fn: () => (TABLE.g === q ? M4.T(0, 0, -50) : M4.T(0, 0, 0)) });
      }
      C.gadgets.push(q); return q;
    },
    /* vrai tant qu'on joue le casse-tête de cette manipulation sur la table : ses pièces animées (une pile qui change de place) s'effacent alors du décor */
    atTable(q) { return TABLE.g === q; },
    /* ---------- pièges et épreuves de réflexes (game/hazards.js) : rien n'est bloqué, le passage est seulement risqué ---------- */
    /* un point de reprise : touché par un piège, le détective repart du dernier qu'il a atteint */
    checkpoint(x, y, r = 1) { C.checkpoints.push({ x: X(x), y: Y(y), r }); },
    /* un passage gardé : la zone est mortelle tant que off() est faux (des flammes tant que l'énigme d'à côté n'est pas résolue) */
    guard(x0, y0, x1, y1, off, msg) { C.hazards.push({ kind: 'guard', fx: 'burn', zone: [X(x0), Y(y0), X(x1), Y(y1)], off, msg, hit: P => P.x > X(x0) && P.x < X(x1) && P.y > Y(y0) && P.y < Y(y1) }); },
    /* Un sol piégé : des dalles numérotées au-dessus d'une fosse. o.cells = [[x, y, nombre]…], o.ok(nombre) : la dalle tient-elle ? o.msg(nombre) : pourquoi elle a cédé.
       Toutes les dalles se ressemblent. Une bonne dalle s'illumine sous le pied (et le reste : le chemin trouvé se voit) ; une mauvaise se brise en quatre morceaux qui tombent. */
    trapFloor(o) {
      const xs = o.cells.map(c => c[0]), ys = o.cells.map(c => c[1]), broke = o.cells.map(() => -1), lit = o.cells.map(() => -1);   /* l'instant où chaque dalle a cédé, s'est allumée (−1 : jamais) */
      L.rect(Math.min(...xs) - 0.5, Math.min(...ys) - 0.5, Math.max(...xs) + 0.5, Math.max(...ys) + 0.5, '#14110d');
      C.floorText = C.floorText || [];
      let last = -1;   /* la dalle brisée : ses quatre morceaux n'existent qu'une fois, posés là où il faut */
      o.cells.forEach(([x, y, n], i) => {
        const top = (x + y) % 2 ? '#cfc09a' : '#b9a882';
        C.floorText.push({ x: X(x), y: Y(y), txt: String(n), col: o.col || '#5b4a2e', off: () => broke[i] >= 0 });
        L.anim([makeBoxPart(-0.44, -0.44, -0.3, 0.88, 0.88, 0.31, '#8f8168', top)], () => (broke[i] < 0 ? M4.T(X(x), Y(y), 0) : M4.S(0)));
        L.anim([makeBoxPart(-0.44, -0.44, 0, 0.88, 0.88, 0.012, '#fde047', '#fef08a', { alpha: 0.55, includeBottom: true })], t => (lit[i] < 0 ? M4.S(0) : M4.T(X(x), Y(y), 0.012 + 0.004 * Math.sin(t * 3 + i))));
        L.glow(x, y, 0.1, 0.9, '255,220,90', () => (lit[i] < 0 ? 0 : 0.55 + 0.45 * Math.min(1, Math.max(0, 1.5 - (W.time - lit[i])))));
      });
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy], q) => L.anim([makeBoxPart(-0.22, -0.22, -0.3, 0.44, 0.44, 0.31, '#8f8168', '#c4b58e', { includeBottom: true })], t => {
        if (last < 0 || broke[last] < 0) return M4.S(0);
        const [x, y] = o.cells[last], k = t - broke[last];   /* les morceaux s'écartent, basculent et tombent */
        return M4.mul(M4.T(X(x) + sx * (0.22 + 0.25 * k), Y(y) + sy * (0.22 + 0.25 * k), -2.6 * k * k + 0.25 * k * (q % 2)), M4.RX(sy * k * 2.6), M4.RY(-sx * k * 2.2));
      }));
      const under = P => o.cells.findIndex(([x, y]) => Math.abs(P.x - X(x)) < 0.4 && Math.abs(P.y - Y(y)) < 0.4);
      const h = { kind: 'floor', fx: 'fall', msg: '', reset() { broke.fill(-1); last = -1; }, hit(P, t) {
        const i = under(P); if (i < 0) return false;
        if (o.ok(o.cells[i][2])) { if (lit[i] < 0) { lit[i] = t; SFX.tone(660 + 40 * (lit.filter(v => v >= 0).length % 8), 0.18, 'sine', 0.06, 0); } return false; }
        broke[i] = t; last = i; h.msg = o.msg(o.cells[i][2]); SFX.tone(220, 0.12, 'square', 0.07, 0); return true;
      } };
      C.hazards.push(h); (C.trapFloors = C.trapFloors || []).push({ cells: o.cells.map(([x, y, n]) => [X(x), Y(y), n]), ok: o.ok, lit });
    },
    /* Un tir de flèches en travers du passage, de (x0 ; y) à (x1 ; y) : toutes les `period` secondes, le trou rougeoie (0,6 s) puis trois flèches partent (0,9 s).
       Pendant la salve, toute la ligne est mortelle. o.phase décale les lignes entre elles. */
    arrows(x0, y, x1, o = {}) {
      const T = o.period || 2.6, ph = o.phase || 0, WARN = 0.6, FIRE = 0.9, z = 0.34, flip = x1 < x0 ? Math.PI : 0;
      const u = t => (((t + ph) % T) + T) % T;
      L.rect(Math.min(x0, x1), y - 0.05, Math.max(x0, x1), y + 0.05, '#57493a');   /* une rainure dans le dallage : là passent les flèches */
      for (const x of [x0, x1]) C.parts.push(makeBoxPart(X(x) - 0.06, Y(y) - 0.08, z - 0.08, 0.12, 0.16, 0.16, '#1c1917', '#1c1917', { includeBottom: true }));
      for (let k = 0; k < 3; k++) L.anim([makeRodPart([-0.3, 0, 0], [0.1, 0, 0], 0.014, '#a16207'), makeRodPart([0.1, 0, 0], [0.2, 0, 0], 0.03, '#e5e7eb'), makeBoxPart(-0.32, -0.035, -0.003, 0.08, 0.07, 0.006, '#dc2626', '#dc2626', { includeBottom: true })], t => {
        const s = (u(t) - WARN - k * 0.25) / 0.4; return s < 0 || s > 1 ? M4.S(0) : M4.mul(M4.T(X(x0 + (x1 - x0) * s), Y(y), z), M4.RZ(flip));
      });
      L.anim([makeBoxPart(-0.05, -0.1, -0.1, 0.1, 0.2, 0.2, '#ef4444', '#fca5a5', { includeBottom: true })], t => { const v = u(t); return v < WARN ? M4.mul(M4.T(X(x0), Y(y), z), M4.S(0.4 + v / WARN)) : M4.S(0); });
      L.glow(x0, y, z, 0.5, '255,80,60', () => { const v = u(W.time); return v < WARN ? v / WARN : 0; });
      C.hazards.push({ kind: 'arrows', fx: 'arrow', dir: [Math.sign(x1 - x0), 0], line: [X(Math.min(x0, x1)), Y(y), X(Math.max(x0, x1))], period: T, msg: 'Touché par une flèche ! Observe le rythme : le trou rougeoie juste avant la salve.',
        hit: (P, t) => { const v = u(t); return v > WARN && v < WARN + FIRE && Math.abs(P.y - Y(y)) < 0.24 && P.x > X(Math.min(x0, x1)) && P.x < X(Math.max(x0, x1)); } });
    },
    /* Une boule de pierre qui remplit le couloir : elle attend perchée (o.perch) au-dessus de o.from, tombe quand le détective entre dans o.zone [x0, y0, x1, y1],
       puis roule jusqu'à o.to à o.speed carreaux par seconde et bascule dans la fosse du bout. o.band : demi-largeur du couloir (rien n'y échappe) ; o.safe : le renfoncement, seul abri.
       Rend { rolling(), done() } : une fois la boule dans la fosse, le couloir est sûr (jusqu'au prochain chargement du lieu). */
    boulder(o) {
      const [ax, ay] = o.from, [bx, by] = o.to, len = Math.hypot(bx - ax, by - ay), r = o.r || 0.8, st = { t0: -1, done: false }, [zx0, zy0, zx1, zy1] = o.zone, ux = (bx - ax) / len, uy = (by - ay) / len;
      const DROP = o.perch ? 0.5 : 0, FALL = 0.9, T = len / o.speed;
      const run = t => (st.done ? T + FALL : st.t0 < 0 ? -DROP : t - st.t0 - DROP);   /* le temps de roulage (négatif : elle tombe encore de son perchoir) */
      const at = t => { const d = Math.min(len, Math.max(0, run(t)) * o.speed); return [ax + ux * d, ay + uy * d, d]; };
      L.anim([makeBallPart(0, 0, 0, r, 16, 10, '#8a8578', { band: '#6b665b' })], t => {
        const q = at(t), tr = run(t), high = (o.perch || 0) * Math.min(1, Math.max(0, -tr / (DROP || 1))), sink = tr > T ? Math.min(1, (tr - T) / FALL) : 0;
        return M4.mul(M4.T(X(q[0] + ux * sink * r * 1.2), Y(q[1] + uy * sink * r * 1.2), r + high - sink * sink * (2 * r + 0.6)), M4.RZ(Math.atan2(uy, ux)), M4.RY(q[2] / r));
      });
      const h = { kind: 'boulder', fx: 'crush', from: [X(ax), Y(ay)], zone: [X(zx0), Y(zy0), X(zx1), Y(zy1)], safe: [X(o.safe[0]), Y(o.safe[1])], time: DROP + T,
        msg: o.msg || 'Aplati par la boule ! Elle remplit tout le couloir : cours te jeter dans le renfoncement, et laisse-la passer.',
        reset() { if (!st.done) st.t0 = -1; },
        hit(P, t) {
          if (st.done) return false;
          if (st.t0 < 0) { if (P.x > X(zx0) && P.x < X(zx1) && P.y > Y(zy0) && P.y < Y(zy1)) { st.t0 = t; SFX.tone(90, 0.6, 'sawtooth', 0.08, 0.3); } return false; }
          const tr = run(t); if (tr > T + FALL) { st.done = true; SFX.tone(60, 0.5, 'sine', 0.1, 0); if (o.onDone) o.onDone(); return false; }
          if (tr < 0 || tr > T) return false;
          const q = at(t), dx = P.x - X(q[0]), dy = P.y - Y(q[1]), along = dx * ux + dy * uy, across = Math.abs(-dx * uy + dy * ux);
          return Math.abs(along) < r * 0.85 && across < (o.band || r);
        } };
      C.hazards.push(h);
      return { rolling: () => st.t0 >= 0 && !st.done, done: () => st.done };
    },
    /* un passage vers un autre lieu : name (affiché), to (identifiant du lieu), face (orientation de la porte, pour le battant) */
    passage(x, y, name, to, text) { C.passages.push({ x: X(x), y: Y(y), name, to, text }); },
    spawn(x, y, yaw = 1.57) { C.spawn = { x: X(x), y: Y(y), yaw }; },
    /* ---------- du relief : des terrasses reliées par des escaliers ----------
       terrasses : [[x0, y0, x1, y1, n], …], des rectangles à l'étage n (1, 2…), une terrasse plus haute pouvant être posée sur une plus basse ;
       stairs : [{ x, y, L, up, name }] comme dans world/terraces.js (une emprise de 1 × 1 à l'étage L, qui monte dans le sens `up` jusqu'au bord de l'étage L + 1) ;
       H : la hauteur d'un étage ; col : le dessus des terrasses ; wall : leurs murs.
       À appeler quand le lieu est bâti mais avant L.dress et L.details (qui évitent ainsi les bords et les marches). Le lieu se construit à plat, comme les autres :
       L.relief rend la fonction qui, appelée tout à la fin, soulève ce qui se trouve sur une terrasse (objets, sols peints, repères, manipulations).
       Ce qui est à cheval sur un bord n'est pas soulevé proprement, ni ce qui bouge (L.anim, L.animals) : on les laisse en bas. */
    relief({ terrasses, stairs, H = 0.5, col = o.ground || PAL.grass, wall = '#b9ad98' }) {
      const T = terrasses.map(t => ({ x0: X(t[0]), y0: Y(t[1]), x1: X(t[2]), y1: Y(t[3]), n: t[4] })).sort((p, q) => p.n - q.n);
      const S = stairs.map(st => ({ ...st, x: X(st.x), y: Y(st.y) }));
      const lvl = (x, y) => T.reduce((m, t) => (x >= t.x0 && x <= t.x1 && y >= t.y0 && y <= t.y1 ? Math.max(m, t.n) : m), 0);
      const fixed = new Set(), mark = (list, from) => { for (let i = from; i < list.length; i++) fixed.add(list[i]); };
      const p0 = C.parts.length, g0 = C.ground.length;
      C.terraced = true;
      C.zAt = (x, y) => { for (const st of S) { const z = stairZ(st, x, y, H); if (z !== null) return z; } return lvl(x, y) * H; };
      for (const t of T) {
        G.rect(C, t.x0, t.y0, t.x1, t.y1, t.n * H, col);
        for (const [ax, ay, bx, by] of [[t.x0, t.y0, t.x1, t.y0], [t.x1, t.y0, t.x1, t.y1], [t.x1, t.y1, t.x0, t.y1], [t.x0, t.y1, t.x0, t.y0]]) {
          G.quad(C, [ax, ay, 0], [bx, by, 0], [bx, by, t.n * H], [ax, ay, t.n * H], wall);
          /* le bord : on ne le franchit que par un escalier. Par bouts d'un demi-carreau, là où l'étage change vraiment et où aucun escalier n'arrive. */
          const len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, n = Math.round(len / 0.5);
          for (let k = 0; k < n; k++) {
            const mx = ax + ux * (k + 0.5) * len / n, my = ay + uy * (k + 0.5) * len / n, ex = mx + uy * 0.2, ey = my - ux * 0.2;   /* un point juste dehors */
            if (!C.inside(ex, ey) || lvl(ex, ey) >= t.n || S.some(st => stairZ(st, ex, ey, H) !== null)) continue;
            colRect(C, mx, my, len / n, 0.12, Math.atan2(uy, ux)); C.col[C.col.length - 1].wall = true;
          }
        }
      }
      buildStairs(C, S, H);
      for (const st of S) decals.push({ b: [st.x - ox - 0.6, st.y - oy - 0.6, st.x - ox + 0.6, st.y - oy + 0.6], col: 'escalier', k: 0 });   /* rien ne se sème sur les marches */
      mark(C.parts, p0); mark(C.ground, g0);
      const seen = new Set(), lift = (p, dz) => {
        if (p.subParts) for (const q of p.subParts) lift(q, dz);
        else for (const f of p.faces) { for (const v of f.verts) if (!seen.has(v)) { seen.add(v); v[2] += dz; } if (f.c && !seen.has(f.c)) { seen.add(f.c); f.c[2] += dz; } }
        p.minZ += dz; p.maxZ += dz; if (p.cz !== undefined) p.cz += dz;
      };
      return () => {
        for (const p of C.parts) { if (fixed.has(p)) continue; const dz = lvl((p.minX + p.maxX) / 2, (p.minY + p.maxY) / 2) * H; if (dz) lift(p, dz); }
        for (let i = terrain; i < C.ground.length; i++) {
          const f = C.ground[i]; if (fixed.has(f)) continue;
          const dz = lvl(f.verts.reduce((m, v) => m + v[0], 0) / f.verts.length, f.verts.reduce((m, v) => m + v[1], 0) / f.verts.length) * H;
          if (dz) for (const v of f.verts) v[2] += dz;
        }
        for (const q of [...C.pois, ...C.spots, ...C.glows]) q.z += lvl(q.x, q.y) * H;
        for (const g of C.gadgets) g.mark[2] += lvl(g.mark[0], g.mark[1]) * H;
      };
    },
    /* ---------- les petits détails du sol : touffes, fleurs, cailloux… ----------
       À appeler à la fin, quand tout est posé : semés sur le sol nu seulement (ni allée, ni dalle, ni eau, ni objet, ni manipulation), et jamais solides.
       mix : [[sorte (DETAILS), poids, couleurs], …] ; step : la trame ; on : couleurs de sols peints où l'on sème quand même ; keep(x, y) : un tri de plus. */
    details({ mix, step = 0.8, on = [], keep }) {
      const r = mulberry32((o.seed || 7) * 31 + 977), total = mix.reduce((n, m) => n + m[1], 0), side = 2 * h, lot = [];   /* un tirage à part : celui du lieu n'est pas décalé */
      const flush = () => { if (lot.length) C.parts.push(makeGroupPart(lot.splice(0))); };
      const bare = (x, y) => {
        const wx = X(x), wy = Y(y);
        if (wx < a + 0.2 || wy < a + 0.2 || wx > b - 0.2 || wy > b - 0.2 || C.blocked(wx, wy)) return false;
        if (decals.some(d => !on.includes(d.col) && x > d.b[0] - 0.06 && x < d.b[2] + 0.06 && y > d.b[1] - 0.06 && y < d.b[3] + 0.06)) return false;
        if (C.col.some(k => (k.r !== undefined ? Math.hypot(wx - k.x, wy - k.y) < k.r + 0.1 : inRect({ ...k, hw: k.hw + 0.1, hd: k.hd + 0.1 }, wx, wy)))) return false;
        return C.gadgets.every(g => Math.hypot(g.x - wx, g.y - wy) > 0.45) && Math.hypot(C.spawn.x - wx, C.spawn.y - wy) > 0.5;
      };
      for (let u = 0.3; u < side - 0.2; u += step) for (let v = 0.3; v < side - 0.2; v += step) {
        const x = a - ox + u + (r() - 0.5) * step * 0.9, y = a - oy + v + (r() - 0.5) * step * 0.9; let t = r() * total; const m = mix.find(q => (t -= q[1]) < 0) || mix[0], col = m[2][Math.floor(r() * m[2].length)];
        if (!m[0] || !bare(x, y) || (keep && !keep(x, y))) continue;
        lot.push(...DETAILS[m[0]](X(x), Y(y), r, col)); if (lot.length > 40) flush();
      }
      flush();
    },
    /* ---------- le petit mobilier semé : rochers, buissons, souches, fûts… (MEUBLES) ----------
       À appeler à la fin, avant L.details. Chaque objet est solide et se pose au milieu d'un carreau nu, loin de tout : jamais sur un point entier
       (témoin, indice, animal), ni près d'une manipulation, d'un trajet ou d'un autre objet. mix : [[sorte, poids, ...couleurs], …] ; n : combien ; on : 'tout' dans une salle, dont tout le sol est peint. */
    /* Un miroir dressé sur la droite d'abscisse x : tout ce qui est déjà posé (morceaux, obstacles, pièces animées) a son reflet de l'autre côté, dans une autre teinte (teinte(couleur)).
       À appeler quand la moitié réelle est finie ; ce que l'on pose ensuite n'a pas de reflet. Les gens et les animaux se reflètent d'eux-mêmes, à chaque image (C.miroir, render/actors.js). */
    miroir(x, teinte = c => c) {
      const m = C.miroir = X(x), peindre = L => L.map(p => ({ ...p, faces: p.faces.map(f => ({ ...f, color: teinte(f.color) })) }));
      const envers = p => ({ ...p, faces: p.faces.map(f => ({ ...f, verts: [...f.verts].reverse(), n: f.n.map(q => -q) })) });   /* une face vue dans un miroir regarderait vers l'intérieur : on retourne ses sommets */
      /* le reflet de ce qui a été posé depuis le morceau p, la pièce animée a, l'obstacle k (les caisses que le chargement ajoute : game/fouille.js) */
      C.refleter = (p = 0, a = 0, k = 0) => {
        C.parts.push(makeGroupPart(peindre(transformParts(C.parts.slice(p), v => [2 * m - v[0], v[1], v[2]]).map(envers)))); C.anim.push(...C.anim.slice(a).map(q => ({ parts: peindre(flattenParts(q.parts)), fn: t => refleter(q.fn(t), m) })));
        C.col.push(...C.col.slice(k).map(q => (q.r !== undefined ? { ...q, x: 2 * m - q.x } : { ...q, cx: 2 * m - q.cx, s: -q.s })));
      };
      C.refleter();
    },
    dress({ mix, n = 10, on = [], keep, gap = 2.2 }) {
      const r = mulberry32((o.seed || 7) * 17 + 4421), total = mix.reduce((k, m) => k + m[1], 0), done = [], cells = [];
      const rides = trajetsAuSol(C);
      const clear = (wx, wy, m) => {
        if (wx < a + 0.5 || wy < a + 0.5 || wx > b - 0.5 || wy > b - 0.5) return false;
        for (let k = 0; k < 8; k++) if (C.blocked(wx + Math.cos(k * 0.785) * m, wy + Math.sin(k * 0.785) * m)) return false;
        const x = wx - ox, y = wy - oy;
        if (on !== 'tout' && decals.some(d => !on.includes(d.col) && x > d.b[0] - m && x < d.b[2] + m && y > d.b[1] - m && y < d.b[3] + m)) return false;
        if (C.col.some(k => (k.r !== undefined ? Math.hypot(wx - k.x, wy - k.y) < k.r + m + 0.3 : inRect({ ...k, hw: k.hw + m + 0.3, hd: k.hd + m + 0.3 }, wx, wy)))) return false;
        return C.gadgets.every(g => Math.hypot(g.x - wx, g.y - wy) > 1.2 && (!g.mark || Math.hypot(g.mark[0] - wx, g.mark[1] - wy) > 1.2)) && rides.every(q => Math.hypot(q[0] - wx, q[1] - wy) > 0.9)
          && [...C.npcs, ...(C.passages || []), C.spawn].every(q => Math.hypot(q.x - wx, q.y - wy) > 1) && done.every(q => Math.hypot(q[0] - wx, q[1] - wy) > gap);
      };
      for (let i = Math.ceil(a); i < b; i++) for (let j = Math.ceil(a); j < b; j++) cells.push([i + 0.5, j + 0.5]);
      for (let k = cells.length - 1; k > 0; k--) { const q = Math.floor(r() * (k + 1)); [cells[k], cells[q]] = [cells[q], cells[k]]; }
      for (const [wx, wy] of cells) {
        if (done.length >= n) break;
        let t = r() * total; const m = mix.find(q => (t -= q[1]) < 0) || mix[0], it = MEUBLES[m[0]](r, ...m.slice(2));
        if (!clear(wx, wy, it.r) || (keep && !keep(wx - ox, wy - oy))) continue;
        C.parts.push(makeGroupPart(placeParts(it.parts, wx, wy, r() * TAU, 0.9 + r() * 0.25, 0))); colCirc(C, wx, wy, it.r); done.push([wx, wy]);
      }
    }
  };
  /* où flânent les promeneurs : partout où l'on peut marcher (le chargement retire les points pris par un objet) */
  for (let i = -h; i < h; i++) for (let j = -h; j < h; j++) { const x = mid + i + 0.5 + (rnd() - 0.5) * 0.4, y = mid + j + 0.5 + (rnd() - 0.5) * 0.4; if (C.inside(x, y)) C.wander.push({ x, y }); }
  return { C, L };
}
