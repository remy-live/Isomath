/* Objets des fêtes (Noël, Halloween, Pâques). Chaque fonction renvoie une pièce posée en (x, y). */
import { makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeGroupPart, makeThickGableRoof } from './primitives.js';

const BALLS = ['#ef4444', '#facc15', '#3b82f6', '#f8fafc', '#f472b6'];

/* Sapin décoré : 3 étages, des boules tout autour */
export function makeXmasTree(x, y, s = 1) {
  const parts = [makeCylPart(x, y, 0, 0.07 * s, 0.2 * s, 8, '#78350f', '#92400e')];
  [[0.5, 0.2, 0.55], [0.38, 0.55, 0.5], [0.25, 0.9, 0.45]].forEach(([r, z, h], k) => {
    parts.push(makeConePart(x, y, z * s, r * s, h * s, 10, k % 2 ? '#15803d' : '#166534', { closeBottom: true }));
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + k, rr = r * s * 0.86; parts.push(makeBoxPart(x + Math.cos(a) * rr - 0.025, y + Math.sin(a) * rr - 0.025, z * s + 0.02, 0.05, 0.05, 0.05, BALLS[(i + k) % 5], BALLS[(i + k) % 5], { includeBottom: true })); }
  });
  return makeGroupPart(parts);
}

export function makeGift(x, y, s, col, rib) {
  return makeGroupPart([makeBoxPart(x - s / 2, y - s / 2, 0, s, s, s * 0.8, col, col), makeBoxPart(x - s * 0.08, y - s / 2 - 0.004, 0, s * 0.16, s + 0.008, s * 0.81, rib, rib),
    makeBoxPart(x - s / 2 - 0.004, y - s * 0.08, 0, s + 0.008, s * 0.16, s * 0.81, rib, rib), makeBoxPart(x - s * 0.18, y - s * 0.06, s * 0.8, s * 0.36, s * 0.12, s * 0.12, rib, rib)]);
}

export function makeSnowman(x, y) {
  return makeGroupPart([makeDomePart(x, y, 0, 0.14, 0.14, 0.2, 10, 4, '#f8fafc', { closeBottom: true }), makeDomePart(x, y, 0.16, 0.1, 0.1, 0.15, 10, 4, '#ffffff', { closeBottom: true }),
    makeDomePart(x, y, 0.27, 0.075, 0.075, 0.11, 8, 3, '#f8fafc', { closeBottom: true }), makeBoxPart(x - 0.01, y - 0.11, 0.31, 0.02, 0.05, 0.02, '#f97316', '#f97316'),
    makeCylPart(x, y, 0.37, 0.085, 0.012, 8, '#111827', '#111827'), makeCylPart(x, y, 0.38, 0.055, 0.07, 8, '#111827', '#1f2937'), makeBoxPart(x - 0.08, y - 0.08, 0.255, 0.16, 0.16, 0.025, '#dc2626', '#ef4444')]);
}

/* Chalet du marché de Noël (ouvert du côté −y local, pivoté de ang par quarts de tour : ici non pivoté, on le place face à la zone) */
export function makeChalet(x, y, col = '#b91c1c') {
  const w = 0.8, d = 0.56;
  return makeGroupPart([makeBoxPart(x - w / 2, y - d / 2, 0, w, d, 0.5, '#92400e', '#78350f'), makeBoxPart(x - w / 2 - 0.03, y - d / 2 - 0.1, 0.24, w + 0.06, 0.1, 0.03, '#fde68a', '#fef3c7', { includeBottom: true }),
    makeBoxPart(x - w * 0.36, y - d / 2 - 0.004, 0.28, w * 0.72, 0.01, 0.18, '#451a03', '#451a03'), ...makeThickGableRoof(x - w / 2, y - d / 2, 0.5, w, d, 0.22, 0.07, 0.04, col, '#92400e').parts,
    ...[0, 1, 2, 3, 4].map(i => makeBoxPart(x - w * 0.4 + i * w * 0.2 - 0.02, y - d / 2 - 0.02, 0.47, 0.04, 0.02, 0.04, BALLS[i], BALLS[i], { includeBottom: true }))]);
}

/* Citrouille (lanterne si face est vrai : yeux et bouche du côté −y) */
export function makePumpkin(x, y, r = 0.12, face = true) {
  const parts = [makeDomePart(x, y, 0, r, r, r * 1.25, 10, 4, '#f97316', { closeBottom: true, ribStep: 1 }), makeCylPart(x, y, r * 1.2, r * 0.14, r * 0.35, 6, '#3f6212', '#4d7c0f')];
  if (face) parts.push(makeBoxPart(x - r * 0.45, y - r * 0.93, r * 0.6, r * 0.25, 0.012, r * 0.22, '#1c1917', '#1c1917'), makeBoxPart(x + r * 0.2, y - r * 0.93, r * 0.6, r * 0.25, 0.012, r * 0.22, '#1c1917', '#1c1917'),
    makeBoxPart(x - r * 0.4, y - r * 0.98, r * 0.25, r * 0.8, 0.012, r * 0.14, '#1c1917', '#1c1917'));
  return makeGroupPart(parts);
}

export function makeScarecrow(x, y) {
  return makeGroupPart([makeCylPart(x, y, 0, 0.025, 0.62, 6, '#78350f', '#92400e'), makeBoxPart(x - 0.3, y - 0.02, 0.44, 0.6, 0.04, 0.04, '#78350f', '#92400e'),
    makeBoxPart(x - 0.12, y - 0.05, 0.3, 0.24, 0.1, 0.26, '#7c3aed', '#6d28d9'), makeBoxPart(x - 0.3, y - 0.03, 0.42, 0.18, 0.06, 0.08, '#7c3aed', '#6d28d9'), makeBoxPart(x + 0.12, y - 0.03, 0.42, 0.18, 0.06, 0.08, '#7c3aed', '#6d28d9'),
    makeDomePart(x, y, 0.56, 0.1, 0.1, 0.13, 8, 3, '#f97316', { closeBottom: true }), makeCylPart(x, y, 0.67, 0.16, 0.012, 10, '#1c1917', '#1c1917'), makeConePart(x, y, 0.68, 0.09, 0.22, 8, '#1c1917', { closeBottom: true })]);
}

export function makeCauldron(x, y) {
  return makeGroupPart([makeCylPart(x, y, 0.04, 0.17, 0.2, 10, '#1f2937', '#111827', { smooth: true, closeBottom: true }), makeCylPart(x, y, 0.24, 0.19, 0.03, 10, '#111827', '#22c55e'),
    ...[[0.12, 0.08], [-0.12, 0.08], [0, -0.14]].map(([dx, dy]) => makeBoxPart(x + dx - 0.02, y + dy - 0.02, 0, 0.04, 0.04, 0.05, '#111827', '#111827')),
    makeDomePart(x - 0.06, y + 0.03, 0.27, 0.04, 0.04, 0.04, 6, 2, '#86efac', {}), makeDomePart(x + 0.07, y - 0.04, 0.27, 0.03, 0.03, 0.03, 6, 2, '#bbf7d0', {})]);
}

/* Œuf décoré à bandes */
export function makeEgg(x, y, r = 0.1, a = '#fde047', b = '#f472b6') {
  return makeGroupPart([makeCylPart(x, y, 0, r * 0.72, r * 0.35, 10, a, a, { smooth: true }), makeCylPart(x, y, r * 0.35, r, r * 0.3, 10, b, b, { smooth: true }), makeCylPart(x, y, r * 0.65, r, r * 0.3, 10, a, a, { smooth: true }),
    makeCylPart(x, y, r * 0.95, r * 0.96, r * 0.22, 10, b, b, { smooth: true }), makeDomePart(x, y, r * 1.17, r * 0.92, r * 0.92, r * 0.95, 10, 4, a, {})]);
}

export function makeBasket(x, y) {
  return makeGroupPart([makeCylPart(x, y, 0, 0.16, 0.12, 10, '#a16207', '#4d7c0f', { smooth: true }), makeBoxPart(x - 0.16, y - 0.012, 0.12, 0.024, 0.024, 0.14, '#854d0e', '#854d0e'), makeBoxPart(x + 0.136, y - 0.012, 0.12, 0.024, 0.024, 0.14, '#854d0e', '#854d0e'),
    makeBoxPart(x - 0.16, y - 0.012, 0.26, 0.32, 0.024, 0.024, '#854d0e', '#854d0e', { includeBottom: true }),
    ...[['#f472b6', -0.06, 0.03], ['#60a5fa', 0.05, 0.04], ['#fde047', 0, -0.06]].map(([c, dx, dy]) => makeDomePart(x + dx, y + dy, 0.12, 0.045, 0.045, 0.06, 6, 2, c, {}))]);
}

/* --- pièces animées, construites autour de l'origine (placées par une matrice à chaque image) --- */
export const starParts = () => [makeBoxPart(-0.09, -0.015, -0.03, 0.18, 0.03, 0.06, '#fde047', '#fef08a', { includeBottom: true }), makeBoxPart(-0.03, -0.015, -0.09, 0.06, 0.03, 0.18, '#fde047', '#fef08a', { includeBottom: true }),
  makeBoxPart(-0.05, -0.02, -0.05, 0.1, 0.04, 0.1, '#facc15', '#fde047', { includeBottom: true })];

export const ghostParts = () => [makeDomePart(0, 0, 0.12, 0.11, 0.11, 0.13, 10, 4, '#f8fafc', {}), makeCylPart(0, 0, 0, 0.11, 0.12, 10, '#f8fafc', '#f8fafc', { smooth: true, closeBottom: true }),
  makeBoxPart(0.085, -0.05, 0.13, 0.03, 0.03, 0.04, '#0f172a', '#0f172a'), makeBoxPart(0.085, 0.02, 0.13, 0.03, 0.03, 0.04, '#0f172a', '#0f172a')];

export const bunnyParts = () => [makeBoxPart(-0.08, -0.05, 0.02, 0.16, 0.1, 0.09, '#f8fafc', '#ffffff', { includeBottom: true }), makeBoxPart(0.05, -0.04, 0.08, 0.08, 0.08, 0.08, '#ffffff', '#ffffff', { includeBottom: true }),
  makeBoxPart(0.07, -0.035, 0.16, 0.025, 0.02, 0.09, '#f8fafc', '#fbcfe8'), makeBoxPart(0.07, 0.015, 0.16, 0.025, 0.02, 0.09, '#f8fafc', '#fbcfe8'), makeBoxPart(-0.1, -0.02, 0.06, 0.04, 0.04, 0.04, '#ffffff', '#ffffff', { includeBottom: true }),
  makeBoxPart(0.125, -0.012, 0.1, 0.012, 0.024, 0.016, '#f472b6', '#f472b6')];
