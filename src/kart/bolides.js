/* Les bolides et leurs pilotes. Un bolide est bâti dans son repère : x vers l'avant, y vers la gauche, le sol à z = 0 ; il mesure environ 0,7 carreau.
   Cinq carrosseries (STYLES) ; chacune donne ses pièces, ses roues [x, y, rayon, largeur] et la place du pilote. Les pilotes sont les gens du jeu (render/actors.js), assis : pose « drive ». */
import { M4 } from '../core/math3d.js';
import { TAU, tintOf } from '../core/util.js';
import { DETECTIVE_LOOK, LOOKS, OUTFITS } from '../game/characters.js';
import { S } from '../game/state.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { makeVehPrismY } from '../geom/vehicles.js';
import { nappe } from './decor-commun.js';
import { MESH, pushPerson, pushPet, wheelMesh } from '../render/actors.js';
import { flattenParts, GLR } from '../render/gl.js';

const B = (x, y, z, l, p, h, c, t) => makeBoxPart(x, y - p / 2, z, l, p, h, c, t ?? c, { includeBottom: true });   /* une boîte centrée sur y */
const PR = (y0, y1, pts, c, bords) => makeVehPrismY(y0, y1, pts, c, bords || c, 0, 0, 0, 0, 0);
const deux = f => [1, -1].flatMap(f), NOIR = '#1f2937', GRIS = '#94a3b8';
const volant = (x, z) => [makeRodPart([x + 0.09, 0, z - 0.07], [x, 0, z], 0.011, NOIR), makeRodPart([x, -0.055, z], [x, 0.055, z], 0.012, NOIR), makeRodPart([x - 0.005, -0.055, z], [x - 0.03, -0.04, z + 0.045], 0.011, NOIR), makeRodPart([x - 0.005, 0.055, z], [x - 0.03, 0.04, z + 0.045], 0.011, NOIR), makeRodPart([x - 0.03, -0.04, z + 0.045], [x - 0.03, 0.04, z + 0.045], 0.011, NOIR)];
const pots = (x, z, y, r = 0.032) => deux(g => [makeCylHorizX(x, g * y, z, r, 0.13, 10, '#cbd5e1', '#475569', { smooth: true })]);

export const STYLES = {
  kart: { nom: 'Le kart', siege: [-0.1, 0.1], pot: [-0.36, 0.14, 0.09], roues: [[0.23, 0.2, 0.078, 0.08], [-0.21, 0.21, 0.098, 0.1]],
    parts: (c, d) => [B(-0.3, 0, 0.05, 0.62, 0.27, 0.035, NOIR), PR(-0.095, 0.095, [[0.1, 0.06], [0.39, 0.06], [0.4, 0.1], [0.24, 0.17], [0.1, 0.18]], c, [c, d, c, c, c]), B(0.33, 0, 0.055, 0.075, 0.4, 0.035, d), B(0.335, 0, 0.09, 0.02, 0.4, 0.02, '#ffffff'),
      ...deux(g => [PR(g > 0 ? 0.12 : -0.2, g > 0 ? 0.2 : -0.12, [[-0.13, 0.06], [0.14, 0.06], [0.1, 0.13], [-0.09, 0.15]], c, [d, c, c, c])]), B(-0.21, 0, 0.085, 0.05, 0.2, 0.17, NOIR), B(-0.16, 0, 0.085, 0.14, 0.18, 0.025, NOIR),
      B(-0.33, 0, 0.085, 0.12, 0.2, 0.11, GRIS, '#64748b'), makeCylPart(-0.27, 0, 0.195, 0.045, 0.05, 10, '#475569', d), ...pots(-0.38, 0.14, 0.09), ...deux(g => [B(-0.34, g * 0.12, 0.19, 0.03, 0.015, 0.11, GRIS)]), B(-0.4, 0, 0.3, 0.12, 0.38, 0.02, c, d), ...volant(0.04, 0.215)] },
  fusee: { nom: 'La fusée', siege: [-0.06, 0.16], pot: [-0.43, 0.15, 0], roues: [[0.18, 0.18, 0.066, 0.06], [-0.2, 0.2, 0.076, 0.07]],
    parts: (c, d) => [makeCylHorizX(-0.02, 0, 0.15, 0.125, 0.52, 14, c, c, { smooth: true }), cone(0.24, 0.15, 0.125, 0.22, d), makeCylHorizX(-0.13, 0, 0.15, 0.129, 0.05, 14, '#ffffff', '#ffffff', { smooth: true }), makeCylHorizX(-0.31, 0, 0.15, 0.1, 0.09, 12, '#475569', NOIR, { smooth: true }), makeCylHorizX(-0.37, 0, 0.15, 0.115, 0.05, 12, '#94a3b8', NOIR, { smooth: true }),
      ...deux(g => [PR(g * 0.115 - 0.012, g * 0.115 + 0.012, [[-0.34, 0.1], [-0.12, 0.12], [-0.2, 0.2], [-0.4, 0.3]], d)]), PR(-0.012, 0.012, [[-0.33, 0.25], [-0.12, 0.27], [-0.3, 0.46], [-0.4, 0.46]], d), makeDomePart(0.1, 0, 0.21, 0.1, 0.09, 0.1, 10, 4, '#bae6fd', { closeBottom: true }), B(-0.17, 0, 0.24, 0.04, 0.16, 0.13, NOIR), ...volant(0.05, 0.275)] },
  baignoire: { nom: 'La baignoire', siege: [-0.08, 0.13], pot: [-0.36, 0.1, 0.07], roues: [[0.2, 0.17, 0.066, 0.05], [-0.2, 0.17, 0.066, 0.05]],
    parts: (c, d) => { const out = []; for (const [k, z, h, r] of [[0, 0.075, 0.05, 0.8], [1, 0.125, 0.06, 0.92], [2, 0.185, 0.07, 1]]) out.push(ovale(0.34 * r, 0.18 * r, z, h, k === 2 ? '#ffffff' : c, c)); out.push(ovale(0.365, 0.2, 0.255, 0.022, d, d), ovale(0.325, 0.165, 0.279, 0.004, '#a5e8ff', '#d9f6ff'), makeRodPart([0.31, 0, 0.27], [0.31, 0, 0.4], 0.014, '#facc15'), makeRodPart([0.31, 0, 0.4], [0.24, 0, 0.385], 0.014, '#facc15'), ...deux(g => [makeCylHorizY(0.31, g * 0.045, 0.335, 0.016, 0.03, 8, g > 0 ? '#ef4444' : '#3b82f6', '#ffffff')]));
      for (const [x, y, r] of [[0.2, 0.09, 0.05], [0.24, -0.05, 0.06], [-0.24, 0.1, 0.055], [0.15, -0.11, 0.045], [-0.27, -0.06, 0.05], [0.27, 0.03, 0.04]]) out.push(makeBallPart(x, y, 0.29, r, 8, 5, '#f8fdff')); out.push(makeBlobPart(0.17, 0.12, 0.31, 0.045, 0.03, 0.028, 8, 4, '#fde047'), makeBallPart(0.205, 0.12, 0.345, 0.024, 7, 5, '#fde047'), makeConePart(0.232, 0.12, 0.34, 0.01, 0.012, 5, '#f97316'), ...volant(0.06, 0.32)); return out; } },
  buggy: { nom: 'Le buggy', siege: [-0.06, 0.15], pot: [-0.36, 0.2, 0.06], roues: [[0.24, 0.21, 0.112, 0.1], [-0.23, 0.22, 0.128, 0.12]],
    parts: (c, d) => [B(-0.27, 0, 0.11, 0.52, 0.24, 0.05, NOIR), PR(-0.13, 0.13, [[0.08, 0.13], [0.36, 0.13], [0.35, 0.2], [0.14, 0.27], [0.08, 0.27]], c, [c, d, c, c, c]), ...deux(g => [B(-0.24, g * 0.14, 0.15, 0.34, 0.025, 0.09, c, d), makeRodPart([0.1, g * 0.12, 0.26], [-0.02, g * 0.12, 0.55], 0.016, d), makeRodPart([-0.02, g * 0.12, 0.55], [-0.2, g * 0.12, 0.55], 0.016, d), makeRodPart([-0.2, g * 0.12, 0.55], [-0.28, g * 0.12, 0.2], 0.016, d), makeBallPart(0.34, g * 0.075, 0.185, 0.028, 8, 5, '#fef9c3')]),
      makeRodPart([-0.02, -0.12, 0.55], [-0.02, 0.12, 0.55], 0.016, d), makeRodPart([-0.2, -0.12, 0.55], [-0.2, 0.12, 0.55], 0.016, d), B(-0.33, 0, 0.16, 0.12, 0.2, 0.12, GRIS, '#475569'), ...pots(-0.36, 0.2, 0.06), B(-0.17, 0, 0.16, 0.04, 0.17, 0.16, NOIR), ...volant(0.06, 0.29)] },
  requin: { nom: 'Le requin', siege: [-0.04, 0.17], pot: [-0.3, 0.12, 0.05], roues: [[0.2, 0.19, 0.07, 0.07], [-0.17, 0.19, 0.08, 0.08]],
    parts: (c, d) => { const out = [makeBlobPart(0.02, 0, 0.17, 0.4, 0.155, 0.13, 14, 7, c), makeBlobPart(0.05, 0, 0.13, 0.36, 0.14, 0.105, 12, 6, '#f1f5f9'), PR(-0.012, 0.012, [[-0.17, 0.26], [-0.02, 0.27], [-0.17, 0.44]], c), PR(-0.012, 0.012, [[-0.33, 0.17], [-0.26, 0.17], [-0.38, 0.36], [-0.44, 0.36]], c), PR(-0.012, 0.012, [[-0.33, 0.16], [-0.27, 0.16], [-0.42, 0.06]], c), B(-0.12, 0, 0.25, 0.035, 0.15, 0.11, NOIR), ...volant(0.07, 0.29)];
      out.push(...deux(g => [makeBallPart(0.31, g * 0.09, 0.215, 0.03, 8, 5, '#ffffff'), makeBallPart(0.33, g * 0.1, 0.218, 0.016, 6, 4, '#0f172a'), PR(g * 0.2 - 0.05, g * 0.2 + 0.05, [[-0.06, 0.13], [0.1, 0.13], [-0.08, 0.15]], c)])); for (let i = -3; i <= 3; i++) out.push(dent(0.385 - Math.abs(i) * 0.016, i * 0.034, 0.118, d)); return out; } }
};
/* une ogive le long de x ; un ovale à plat ; une dent */
function cone(x, z, r, l, col) { const F = [], n = 14; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const a = i / n * TAU, b = (i + 1) / n * TAU, R = u => r * Math.sqrt(1 - u * u * 0.999), p = (t, u) => [x + l * u, Math.cos(t) * R(u), z + Math.sin(t) * R(u)]; F.push({ verts: [p(a, k / 3), p(b, k / 3), p(b, (k + 1) / 3), p(a, (k + 1) / 3)].reverse(), color: col, smooth: true }); } return { faces: F }; }
function ovale(a, b, z, h, col, dessus) { const F = [], T = [], n = 18; for (let i = 0; i < n; i++) { const p = i / n * TAU, q = (i + 1) / n * TAU, A = [Math.cos(p) * a, Math.sin(p) * b], C = [Math.cos(q) * a, Math.sin(q) * b]; F.push({ verts: [[...A, z], [...C, z], [...C, z + h], [...A, z + h]], color: col, smooth: true }); T.push([...A, z + h]); } F.push({ verts: T, color: dessus }); return { faces: F }; }
const dent = (x, y, z, col) => ({ faces: [{ verts: [[x, y - 0.015, z], [x, y + 0.015, z], [x + 0.012, y, z - 0.035]], color: col === '#ffffff' ? col : '#ffffff', doubleSided: true, noEdge: true }] });

/* ---------- les couleurs au choix, et les cinq concurrents ---------- */
export const COULEURS = [['#ef4444', '#fde047'], ['#2563eb', '#7dd3fc'], ['#16a34a', '#fde047'], ['#f97316', '#fff7ed'], ['#a855f7', '#fbcfe8'], ['#0f172a', '#22d3ee']];
export const RIVAUX = [
  { nom: 'Turbo', animal: { kind: 'cat', col: '#7c3aed', col2: '#e9d5ff', mask: true }, style: 'fusee', col: '#7c3aed', col2: '#22d3ee', force: 1.0, juste: 0.8 },
  { nom: 'Nova', look: LOOKS.commandante, style: 'kart', col: '#0ea5e9', col2: '#f8fafc', force: 0.99, juste: 0.76 },
  { nom: 'Zéro', look: LOOKS.clown, style: 'baignoire', col: '#38bdf8', col2: '#facc15', force: 0.95, juste: 0.55 },
  { nom: 'Mimi', look: LOOKS.confiseuse, style: 'buggy', col: '#ec4899', col2: '#fef9c3', force: 0.97, juste: 0.68 },
  { nom: 'Croc', look: LOOKS.capitaine, style: 'requin', col: '#475569', col2: '#ffffff', force: 0.975, juste: 0.62 }
];
export const lookJoueur = () => (OUTFITS[S.outfit] || {}).look || DETECTIVE_LOOK;

/* ---------- dessiner ---------- */
const memo = new Map();
export function bolideMesh(style, c, d) {
  const k = [style, c, d].join(); if (!memo.has(k)) memo.set(k, GLR.mesh(flattenParts(STYLES[style].parts(c, d)), { lisse: true })); return memo.get(k);
}
/* la nuit, les phares éclairent la route : un éventail de lumière qui s'efface au loin et sur les côtés */
let phares = null, dessous = null;
const eventail = () => { const F = [], n = 8, m = 5, pt = (i, k) => { const a = (i / n - 0.5) * 0.62, r = 0.1 + 3.1 * k / m; return [0.36 + r * Math.cos(a), (i / n - 0.5) * 0.28 + r * Math.sin(a), 0.03]; }, force = (i, k) => 0.5 * (1 - k / m) ** 1.3 * (1 - (2 * i / n - 1) ** 2); for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) F.push({ verts: [pt(i, k), pt(i, k + 1), pt(i + 1, k + 1), pt(i + 1, k)], alphas: [force(i, k), force(i, k + 1), force(i + 1, k + 1), force(i + 1, k)], color: '#ffe9a8', kind: 4, noEdge: true, n: [0, 0, 1] }); return F; };
const pousserPhares = (I, M) => { phares ||= GLR.mesh([{ faces: eventail() }]); I.push({ mesh: phares, M, alpha: true, flat: true, noLine: true, air: true }); };

/* L'ombre sous la caisse, posée sur la route, douce sur les bords. C'est elle qui « colle » le kart au sol : l'ombre du soleil, elle, part de côté. */
const pousserDessous = (I, k, a) => {
  dessous ||= GLR.mesh([{ faces: nappe(u => { const f = q => Math.sign(q) * Math.abs(q) ** 0.6; return [f(Math.cos(u * TAU)) * 0.5, f(Math.sin(u * TAU)) * 0.37]; }, '#0b1020', 0.66, { plein: 0.55, kind: 0 }) }]);
  const haut = k.air ? Math.max(0, k.z - k.sol) : 0, g = 1.12 + haut * 0.25, M = M4.mul(M4.T(k.x, k.y, k.air ? k.sol : k.z), M4.RZ(a), M4.RY(-Math.atan(k.penteSol)), M4.RX(k.air ? 0 : Math.atan(k.roulis)), M4.S(g, g, 1)); I.push({ mesh: dessous, M, tint: [1, 1, 1, 1 / (1 + haut * 1.6)], alpha: true, flat: true, noLine: true, air: true });
};

/* k : un kart de la course (kart/conduite.js) ; t : le temps, pour ce qui bouge ; nuit : les phares sont allumés */
export function pushBolide(I, k, t, nuit = false) {
  const Y = STYLES[k.style], choc = k.tete > 0 ? (1 - k.tete / k.tete0) * TAU * 2 : 0, a = k.yaw + k.glisse * 0.55 + choc, rebond = k.air ? 0 : 0.006 * Math.sin(t * 31 + k.id) * Math.min(1, k.v / 3) + k.bosse + k.usure * 0.018 * Math.sin(t * 13);   /* usure : au garage, un kart en panne boite, et sa peinture est ternie */
  /* R : le plan des quatre roues, qui touchent la route ; M : la caisse, qui bouge au-dessus (le moteur la secoue, elle penche dans les virages et se cabre avec un turbo) */
  const R = M4.mul(M4.T(k.x, k.y, k.z), M4.RZ(a), M4.RY(-Math.atan(k.pente)), M4.RX(Math.atan(k.roulis)), M4.S(1.12)), M = M4.mul(R, M4.T(-0.2, 0, 0.08 + rebond), M4.RY(k.turbo > 0 ? -0.06 : 0), M4.RX(k.volant * -0.07 + k.usure * (0.05 + 0.035 * Math.sin(t * 9))), M4.T(0.2, 0, -0.08));
  pousserDessous(I, k, a);
  if (nuit && !k.air) pousserPhares(I, R); I.push({ mesh: bolideMesh(k.style, k.col, k.col2), M, vernis: 1 - k.usure, tint: k.usure ? [1 - 0.36 * k.usure, 1 - 0.44 * k.usure, 1 - 0.5 * k.usure, 1] : undefined, air: true });
  Y.roues.forEach(([x, y, r, l], i) => { for (const g of [1, -1]) I.push({ mesh: wheelMesh(r, l, k.col2), M: M4.mul(R, M4.T(x, g * y, r), i ? M4.I() : M4.RZ(-k.volant * 0.42), M4.RY(k.roule / r)), vernis: 0.35, air: true }); });
  const [sx, sz] = Y.siege;
  if (k.animal) { pushPet(I, { ...k.animal, M: M4.mul(M, M4.T(sx + 0.02, 0, sz + 0.02), M4.S(1.5)), sit: true, mv: 0, seed: 3 }, t); }
  else pushPerson(I, { look: k.look, M: M4.mul(M, M4.T(sx, 0, sz - 0.135), M4.S(1.12)), anim: k.pose || 'drive', mv: 0, seed: k.id * 3 + 1, vire: k.volant }, t);
  /* les flammes du turbo, et la fumée d'un tête-à-queue : kart/scene.js */
  if (k.turbo > 0) { const [px, pz, py] = Y.pot, f = 0.7 + 0.3 * Math.sin(t * 47 + k.id), L = k.superT ? 1.7 : 1; for (const g of py ? [1, -1] : [1]) for (const [r, l, col, a] of [[0.062, 0.42, k.superT ? '#a855f7' : '#f97316', 0.75], [0.038, 0.26, k.superT ? '#67e8f9' : '#fde047', 0.95]]) { const c = tintOf(col, a); I.push({ mesh: MESH.cone, M: M4.mul(M, M4.T(px, g * py, pz), M4.RY(-Math.PI / 2), M4.S(r * (py ? 1 : 1.6), r * (py ? 1 : 1.6), l * f * L)), tint: c, alpha: true, flat: true, noLine: true, air: true }); } }
}
/* la lumière qui rayonne d'un kart : les flammes du turbo, les phares la nuit ; L : la liste des lueurs (render/gl-course.js) */
export function lueursBolide(L, k, t, nuit) {
  const c = Math.cos(k.yaw + k.glisse * 0.55), s = Math.sin(k.yaw + k.glisse * 0.55), [px, pz, py] = STYLES[k.style].pot, au = (x, y, z) => [k.x + (x * c - y * s) * 1.12, k.y + (x * s + y * c) * 1.12, k.z + z * 1.12];
  if (k.turbo > 0) for (const g of py ? [1, -1] : [1]) L.push([...au(px - 0.12, g * py, pz), 0.42 + 0.08 * Math.sin(t * 41 + k.id), ...(k.superT ? [0.62, 0.4, 1] : [1, 0.55, 0.16]), 0.75]);
  if (nuit) for (const g of [1, -1]) L.push([...au(0.4, g * 0.12, 0.12), 0.24, 1, 0.92, 0.66, 0.55], [...au(-0.38, g * 0.15, 0.16), 0.2, 1, 0.16, 0.12, 0.6]);
}
