/* Objets des fêtes (Noël, Halloween, Pâques). Chaque fonction renvoie une pièce posée en (x, y). */
import { makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeGroupPart, makeLocalBuilder, makeRodPart, makeThickGableRoof } from './primitives.js';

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

/* le même cadeau, en deux morceaux : la boîte ouverte (box(x, y)), et son couvercle autour de (0 ; 0) (game/fouille.js) ; bow : le nœud (une caisse n'en a pas) */
export function makeGiftParts(s, col, rib, bow = true) {
  const h = s * 0.66, e = 0.004;
  return { box: (x, y) => makeGroupPart([makeBoxPart(x - s / 2, y - s / 2, 0, s, s, h, col, '#5b3a29'), makeBoxPart(x - s * 0.08, y - s / 2 - e, 0, s * 0.16, e, h, rib, rib), makeBoxPart(x - s * 0.08, y + s / 2, 0, s * 0.16, e, h, rib, rib), makeBoxPart(x - s / 2 - e, y - s * 0.08, 0, e, s * 0.16, h, rib, rib), makeBoxPart(x + s / 2, y - s * 0.08, 0, e, s * 0.16, h, rib, rib)]),
    lid: makeGroupPart([makeBoxPart(-s * 0.55, -s * 0.55, 0, s * 1.1, s * 1.1, s * 0.18, col, col, { includeBottom: true }), makeBoxPart(-s * 0.08, -s * 0.555, 0, s * 0.16, s * 1.11, s * 0.186, rib, rib), makeBoxPart(-s * 0.555, -s * 0.08, 0, s * 1.11, s * 0.16, s * 0.192, rib, rib), ...(bow ? [makeBoxPart(-s * 0.2, -s * 0.07, s * 0.186, s * 0.4, s * 0.14, s * 0.12, rib, rib)] : [])]) };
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

/* --- décor accroché aux façades (aucune emprise au sol : tout tient à moins de 4 cm du mur) --- */
const STRING = { noel: ['#ef4444', '#fef08a', '#22c55e', '#fef08a', '#3b82f6', '#fef08a'], halloween: ['#f97316', '#7c3aed', '#f97316', '#1c1917'], paques: ['#f9a8d4', '#fde047', '#93c5fd', '#86efac', '#fdba74'] };

/* fete : 'noel' | 'halloween' | 'paques' ; repère local du bâtiment : la façade est à y = yf, la porte à x = doorX (null : pas de porte à décorer) */
export function makeFacadeDecor(fete, cx, cy, z0, ang, w, yf, zStr, doorX) {
  const b = makeLocalBuilder(cx, cy, z0, ang), cols = STRING[fete], y = yf + 0.03, n = Math.max(4, Math.round(w / 0.12));
  b.box(-w * 0.46, y, zStr + 0.03, w * 0.92, 0.008, 0.008, '#334155', '#334155');
  for (let i = 0; i < n; i++) {
    const x = -w * 0.44 + (i + 0.5) * (w * 0.88 / n), c = cols[i % cols.length], sag = 0.02 * Math.sin(i / (n - 1) * Math.PI);
    if (fete === 'noel') b.box(x - 0.018, y - 0.004, zStr - sag, 0.036, 0.022, 0.036, c, c, { includeBottom: true });          /* ampoules (les jaunes s'allument) */
    else b.box(x - 0.028, y, zStr - 0.035 - sag, 0.056, 0.01, 0.06 - (i % 2) * 0.015, c, c, { includeBottom: true });            /* fanions */
  }
  if (fete === 'halloween') {   /* toile d'araignée dans un coin et lanterne-citrouille */
    const wx = -w * 0.42, wz = zStr - 0.14;
    for (const [dx, dz] of [[0.14, 0], [0, -0.14], [0.11, -0.11]]) b.box(Math.min(wx, wx + dx), y, Math.min(wz, wz + dz), Math.abs(dx) || 0.008, 0.006, Math.abs(dz) || 0.008, '#e5e7eb', '#e5e7eb');
    b.box(wx + 0.03, y, wz - 0.07, 0.07, 0.006, 0.008, '#e5e7eb', '#e5e7eb'); b.box(wx + 0.06, y, wz - 0.1, 0.008, 0.006, 0.07, '#e5e7eb', '#e5e7eb');
    b.box(w * 0.36, y, zStr - 0.2, 0.08, 0.03, 0.08, '#f97316', '#fb923c', { includeBottom: true }); b.box(w * 0.375, y - 0.004, zStr - 0.17, 0.05, 0.036, 0.022, '#fef08a', '#fef08a', { includeBottom: true });
  }
  if (doorX !== null) {   /* sur la porte : couronne de houx, chauve-souris ou couronne de fleurs */
    const dz = 0.42;
    if (fete === 'noel') { b.box(doorX - 0.055, y - 0.012, dz - 0.055, 0.11, 0.014, 0.11, '#15803d', '#166534', { includeBottom: true }); b.box(doorX - 0.025, y - 0.008, dz - 0.025, 0.05, 0.014, 0.05, '#78350f', '#78350f'); b.box(doorX - 0.02, y - 0.004, dz - 0.065, 0.04, 0.014, 0.03, '#dc2626', '#ef4444', { includeBottom: true }); }
    else if (fete === 'halloween') { b.box(doorX - 0.02, y - 0.012, dz - 0.02, 0.04, 0.014, 0.04, '#1c1917', '#1c1917', { includeBottom: true }); b.box(doorX - 0.08, y - 0.012, dz, 0.16, 0.012, 0.025, '#1c1917', '#1c1917', { includeBottom: true }); }
    else { b.box(doorX - 0.055, y - 0.012, dz - 0.055, 0.11, 0.014, 0.11, '#86efac', '#4ade80', { includeBottom: true }); b.box(doorX - 0.025, y - 0.008, dz - 0.025, 0.05, 0.014, 0.05, '#78350f', '#78350f'); for (const [dx, ddz, c] of [[-0.05, 0.03, '#f9a8d4'], [0.02, 0.035, '#fde047'], [-0.01, -0.06, '#c084fc']]) b.box(doorX + dx, y - 0.004, dz + ddz, 0.03, 0.014, 0.03, c, c, { includeBottom: true }); }
  }
  return makeGroupPart(b.parts);
}

/* Guirlande tendue en travers d'une rue, entre deux mâts (a et b : pieds des mâts) */
export function makeStreetGarland(fete, a, b2, h = 0.98) {
  const cols = STRING[fete], parts = [makeCylPart(a[0], a[1], 0, 0.022, h, 6, '#475569', '#334155'), makeCylPart(b2[0], b2[1], 0, 0.022, h, 6, '#475569', '#334155')], n = 11;
  let prev = [a[0], a[1], h - 0.02];
  for (let i = 1; i <= n; i++) {
    const t = i / n, p = [a[0] + (b2[0] - a[0]) * t, a[1] + (b2[1] - a[1]) * t, h - 0.02 - 0.16 * Math.sin(t * Math.PI)];
    parts.push(makeRodPart(prev, p, 0.006, '#334155'));
    if (i < n) { const c = cols[i % cols.length]; parts.push(fete === 'noel' ? makeBoxPart(p[0] - 0.025, p[1] - 0.025, p[2] - 0.055, 0.05, 0.05, 0.05, c, c, { includeBottom: true }) : makeBoxPart(p[0] - 0.035, p[1] - 0.006, p[2] - 0.08, 0.07, 0.012, 0.075, c, c, { includeBottom: true })); }
    prev = p;
  }
  return makeGroupPart(parts);
}
