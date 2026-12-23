/* Mobilier urbain et végétation. */
import { adjustHex, TAU } from '../core/util.js';
import { finalizePart, makeBallPart, makeBoxPart, makeConePart, makeCylPart, makeGroupPart, makeLocalBuilder, makePyramid, makeRodPart } from './primitives.js';

export function makeMarketStall(cx, cy, z0, ang, colA = '#d13448', colB = '#fefce8', goods = 'fruits') {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.46, -0.22, 0, 0.92, 0.44, 0.26, '#92400e', '#b45309');
  const cols = goods === 'cheese' ? ['#facc15','#fef08a','#f59e0b'] : (goods === 'flowers' ? ['#ec4899','#a855f7','#f43f5e'] : ['#f97316','#22c55e','#ef4444']);
  /* trois cageots ; dedans, des fruits ronds, des meules ou des bouquets, en tas */
  const ball = (x, y, z, r, col) => { const q = b.T(x, y, z); b.parts.push(makeBallPart(q[0], q[1], q[2], r, 6, 4, col)); };
  for (let i = 0; i < 3; i++) {
    const x0 = -0.40 + i * 0.27; b.box(x0, -0.14, 0.26, 0.24, 0.28, 0.05, '#b45309', '#7c2d12');
    if (goods === 'cheese') { b.cyl(x0 + 0.12, -0.05, 0.31, 0.085, 0.05, 9, cols[i], adjustHex(cols[i], 1.1)); b.cyl(x0 + 0.12, 0.07, 0.31, 0.06, 0.04, 8, cols[(i + 1) % 3], adjustHex(cols[(i + 1) % 3], 1.1)); }
    else for (let k = 0; k < 7; k++) ball(x0 + 0.05 + (k % 3) * 0.07, -0.09 + Math.floor(k / 3) * 0.085 + (k === 6 ? -0.04 : 0), k === 6 ? 0.385 : 0.335, goods === 'flowers' ? 0.036 : 0.04, k % 4 === 3 && goods === 'flowers' ? '#22c55e' : cols[(i + (k === 6 ? 1 : 0)) % 3]);
  }
  [[-0.44,-0.20],[0.40,-0.20],[-0.44,0.16],[0.40,0.16]].forEach(([px,py]) => b.box(px, py, 0, 0.04, 0.04, 0.68, '#78350f', '#451a03'));
  b.awningStriped(-0.49, -0.28, 0.72, 0.98, 0.62, 0.08, 6, colA, colB);
  return makeGroupPart(b.parts);
}

export function makeCafeTerrace(cx, cy, z0, ang, umbCol = '#d13448') {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.cyl(0, 0, 0, 0.03, 0.26, 6, '#1e293b', '#334155');
  b.cyl(0, 0, 0.26, 0.19, 0.03, 10, '#f8fafc', '#ffffff');
  b.cyl(0, 0, 0.29, 0.018, 0.56, 6, '#475569', '#334155');
  b.cone(0, 0, 0.72, 0.44, 0.22, 8, umbCol, { closeBottom: true });
  for (const x of [-0.26, 0.26]) { b.cyl(x, 0, 0.16, 0.085, 0.03, 9, '#b45309', '#d97706'); b.cyl(x, 0, 0, 0.02, 0.16, 6, '#1e293b', '#334155'); b.cyl(x, 0, 0, 0.06, 0.012, 8, '#1e293b', '#334155'); }   /* deux tabourets ronds */
  b.cyl(0.06, 0.05, 0.29, 0.03, 0.05, 7, '#fde68a', '#fef3c7'); b.cyl(-0.07, -0.04, 0.29, 0.025, 0.035, 7, '#f8fafc', '#7c2d12');   /* un verre, une tasse */
  return makeGroupPart(b.parts);
}

export function makeBeachSetup(cx, cy, z0, ang, col = '#0284c7') {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.32, -0.14, 0.02, 0.48, 0.24, 0.05, '#f8fafc', '#38bdf8', { includeBottom: true });
  b.box( 0.10, -0.14, 0.04, 0.14, 0.24, 0.09, '#e2e8f0', '#f8fafc', { includeBottom: true });
  b.cyl(0.05, 0.26, 0, 0.02, 0.66, 6, '#92400e', '#78350f');
  b.cone(0.05, 0.26, 0.54, 0.44, 0.20, 8, col, { closeBottom: true });
  return makeGroupPart(b.parts);
}

export function makeBenchProp(cx, cy, z0, ang = 0) {
  /* un banc public : pieds et accoudoirs en fonte ronde, assise et dossier en lattes */
  const b = makeLocalBuilder(cx, cy, z0, ang);
  for (const x of [-0.26, 0.26]) { b.cyl(x, 0.045, 0, 0.016, 0.16, 6, '#475569', '#64748b'); b.cyl(x, -0.075, 0, 0.016, 0.36, 6, '#475569', '#64748b'); b.cyl(x, 0.055, 0.16, 0.014, 0.1, 6, '#475569', '#64748b'); b.box(x - 0.016, -0.08, 0.255, 0.032, 0.15, 0.018, '#334155', '#475569', { includeBottom: true }); }
  for (const y of [-0.045, 0.0, 0.045]) b.box(-0.31, y - 0.018, 0.16, 0.62, 0.036, 0.022, '#92400e', '#b45309', { includeBottom: true });
  for (const z of [0.215, 0.285]) b.box(-0.31, -0.092, z, 0.62, 0.022, 0.05, '#b45309', '#d97706', { includeBottom: true });
  return makeGroupPart(b.parts);
}

export function makeNewsstandProp(cx, cy, z0, ang = 0) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.cyl(0, 0, 0, 0.42, 0.08, 8, '#cbd5e1', '#94a3b8');
  b.cyl(0, 0, 0.08, 0.34, 0.62, 8, '#14532d', '#166534');
  b.box(-0.22, 0.28, 0.18, 0.14, 0.04, 0.26, '#ef4444', '#f8fafc', { includeBottom: true });
  b.box( 0.08, 0.28, 0.18, 0.14, 0.04, 0.26, '#facc15', '#fef08a', { includeBottom: true });
  b.cyl(0, 0, 0.70, 0.44, 0.06, 8, '#1e293b', '#334155');
  b.dome(0, 0, 0.76, 0.40, 0.40, 0.30, 10, 4, '#15803d', { ribStep: 2, closeBottom: true });
  return makeGroupPart(b.parts);
}

export function makeBusStopProp(cx, cy, z0, ang = 0) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.56, -0.22, 0, 1.12, 0.44, 0.05, '#cbd5e1', '#94a3b8');
  for (const x of [-0.48, 0.48]) for (const y of [-0.14, 0.2]) b.cyl(x, y, 0.05, 0.02, 0.62, 7, '#1e293b', '#334155');   /* quatre poteaux ronds */
  b.box(-0.46, -0.15, 0.09, 0.92, 0.025, 0.54, '#93c5fd', '#bae6fd', { alpha: 0.55, includeBottom: true });
  {   /* le toit bombé : une voûte basse, d'un bout à l'autre de l'abri */
    const N = 6, P = k => [0.03 - Math.cos(k / N * Math.PI) * 0.25, 0.67 + Math.sin(k / N * Math.PI) * 0.09], faces = [];
    for (let k = 0; k < N; k++) { const [y0, z0] = P(k), [y1, z1] = P(k + 1); faces.push({ verts: [[-0.56, y0, z0], [0.56, y0, z0], [0.56, y1, z1], [-0.56, y1, z1]], color: '#475569', smooth: true, doubleSided: true }); }
    for (const x of [-0.56, 0.56]) faces.push({ verts: Array.from({ length: N + 1 }, (_, k) => [x, ...P(k)]), color: '#334155', doubleSided: true });
    b.pushPoly(faces, { center: [0, 0.03, 0.6] });
  }
  b.box(-0.34, -0.12, 0.19, 0.68, 0.14, 0.04, '#b45309', '#d97706', { includeBottom: true });
  b.cyl(0.64, 0.08, 0.05, 0.022, 0.76, 6, '#64748b', '#94a3b8');
  b.box(0.57, 0.05, 0.70, 0.14, 0.05, 0.18, '#1f6feb', '#3b82f6', { includeBottom: true });
  return makeGroupPart(b.parts);
}

export function makeFountainProp(cx, cy, z0, r = 0.68) {
  const b = makeLocalBuilder(cx, cy, z0, 0);
  b.cyl(0, 0, 0, r, 0.20, 10, '#d6d3d1', '#e7e5e4');
  b.cyl(0, 0, 0.18, r * 0.86, 0.04, 10, '#38bdf8', '#7dd3fc');
  b.cyl(0, 0, 0.20, r * 0.18, 0.36, 8, '#e7e5e4', '#d6d3d1');
  b.cyl(0, 0, 0.52, r * 0.48, 0.07, 10, '#e7e5e4', '#38bdf8');
  b.cyl(0, 0, 0.59, r * 0.12, 0.24, 8, '#e7e5e4', '#d6d3d1');
  b.dome(0, 0, 0.83, r * 0.16, r * 0.16, 0.18, 8, 4, '#bae6fd', { closeBottom: true });
  return makeGroupPart(b.parts);
}

export function makePhoneBoothProp(cx, cy, z0, ang = 0) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.20, -0.20, 0, 0.40, 0.40, 0.05, '#cbd5e1', '#94a3b8');
  b.box(-0.16, -0.16, 0.05, 0.32, 0.32, 0.18, '#dc2626', '#b91c1c');
  b.box(-0.15, -0.15, 0.23, 0.30, 0.30, 0.42, '#bae6fd', '#e0f2fe', { alpha: 0.65 });
  b.box(-0.18, -0.18, 0.65, 0.36, 0.36, 0.06, '#dc2626', '#b91c1c', { includeBottom: true });
  b.dome(0, 0, 0.71, 0.17, 0.17, 0.10, 8, 3, '#dc2626', { closeBottom: true });
  return makeGroupPart(b.parts);
}

export function makeTrashTrioProp(cx, cy, z0, ang = 0) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.28, -0.11, 0, 0.56, 0.22, 0.03, '#cbd5e1', '#94a3b8');
  [[-0.17,'#eab308','#facc15'],[0,'#16a34a','#22c55e'],[0.17,'#2563eb','#3b82f6']].forEach(([bx,c1,c2]) => {
    b.cyl(bx, 0, 0.03, 0.07, 0.22, 9, c1, c2); b.cyl(bx, 0, 0.25, 0.078, 0.02, 9, '#334155', c2); b.dome(bx, 0, 0.27, 0.07, 0.07, 0.04, 8, 3, c2, { closeBottom: true });   /* trois bacs ronds à couvercle bombé */
  });
  return makeGroupPart(b.parts);
}

export function makePalmTree(tx, ty, z0) {
  const b = makeLocalBuilder(tx, ty, z0, (tx * 1.7 + ty) % (Math.PI * 2));
  /* le tronc : dix tronçons lisses le long d'une courbe, plus fins vers le haut, cerclés d'anneaux ; trois noix de coco ; des palmes qui retombent */
  const N = 10, at = k => { const u = k / N; return [0.14 * u * u, 0, 0.94 * u]; }, glob = q => b.T(q[0], q[1], q[2]);
  for (let k = 0; k < N; k++) { const r = 0.062 - k * 0.0028; b.parts.push(makeRodPart(glob(at(k)), glob(at(k + 1)), r, k % 2 ? '#a16207' : '#8a5a12', { sides: 8, smooth: true })); }
  for (const [dx, dy] of [[0.05, 0.03], [-0.04, 0.04], [0.0, -0.06]]) { const q = glob([0.14 + dx, dy, 0.9]); b.parts.push(makeBallPart(q[0], q[1], q[2], 0.036, 6, 4, '#5b3a1e')); }
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3, c = Math.cos(a), sn = Math.sin(a), col = i % 2 ? '#16a34a' : '#22c55e', P = (d, w, z) => [[0.14 + c * d - sn * w, sn * d + c * w, z], [0.14 + c * d + sn * w, sn * d - c * w, z]];
    const [a0, a1] = P(0.02, 0.03, 0.95), [b0, b1] = P(0.26, 0.085, 0.99), [c0, c1] = P(0.46, 0.05, 0.84), tip = [0.14 + c * 0.6, sn * 0.6, 0.66];
    b.pushPoly([{ verts: [a0, b0, b1, a1], color: col, doubleSided: true }, { verts: [b0, c0, c1, b1], color: adjustHex(col, 0.92), doubleSided: true }, { verts: [c0, tip, c1], color: adjustHex(col, 0.85), doubleSided: true }], { center: [0.14 + c * 0.25, sn * 0.25, 0.9] });
  }
  return makeGroupPart(b.parts);
}

/* Silhouettes des feuillus : anneaux [hauteur, rayon] en fractions de la hauteur H et du rayon r de la couronne */
const CROWNS = [
  { r: 0.24, H: 0.44, trunk: 0.3, rings: [[0, 0.5], [0.28, 0.97], [0.62, 1], [0.9, 0.66], [1, 0.28]] },      /* rond */
  { r: 0.15, H: 0.78, trunk: 0.24, rings: [[0, 0.55], [0.2, 1], [0.6, 0.95], [0.88, 0.55], [1, 0.18]] },     /* peuplier, haut et étroit */
  { r: 0.31, H: 0.34, trunk: 0.34, rings: [[0, 0.6], [0.3, 1], [0.7, 0.92], [1, 0.4]] },                     /* large et bas */
  { r: 0.22, H: 0.56, trunk: 0.22, rings: [[0, 0.7], [0.18, 1], [0.5, 0.8], [0.8, 0.45], [1, 0.14]] }        /* en goutte */
];

/* Arbre sans feuilles (Halloween) : un tronc et des branches en fourche */
export function makeBareTree(tx, ty, z0) {
  const h = Math.abs(Math.sin(tx * 12.9898 + ty * 78.233)), parts = [makeCylPart(tx, ty, z0, 0.045, 0.34, 6, '#57463a', '#3f332b')];
  for (let i = 0; i < 5; i++) {
    const a = h * TAU + i * 1.3, l = 0.2 + (i % 3) * 0.06, ex = tx + Math.cos(a) * l, ey = ty + Math.sin(a) * l, ez = z0 + 0.5 + (i % 2) * 0.12;
    parts.push(makeRodPart([tx, ty, z0 + 0.3], [ex, ey, ez], 0.018, '#57463a'), makeRodPart([ex, ey, ez], [ex + Math.cos(a + 0.7) * 0.1, ey + Math.sin(a + 0.7) * 0.1, ez + 0.1], 0.011, '#6b5a4c'));
  }
  return makeGroupPart(parts);
}

/* un feuillage : il bouge avec le vent (voir « sway » dans render/gl.js) */
const windy = part => { part.sway = true; return part; };

export function makeTreeStd(tx, ty, z0, kind, col) {
  const h = Math.abs(Math.sin(tx * 12.9898 + ty * 78.233)) , s2 = 0.82 + h * 0.42;
  if (kind === 'pine') {
    return makeGroupPart([
      makeCylPart(tx, ty, z0, 0.05, 0.2, 7, '#7c5338', '#5c3c27'),
      windy(makeConePart(tx, ty, z0 + 0.16, 0.25 * s2, 0.34, 8, adjustHex(col, 0.92), { closeBottom: true })),
      windy(makeConePart(tx, ty, z0 + 0.34, 0.2 * s2, 0.32, 8, col, { closeBottom: true })),
      windy(makeConePart(tx, ty, z0 + 0.52, 0.14 * s2, 0.3, 8, adjustHex(col, 1.12), { closeBottom: true }))
    ]);
  }
  /* feuillu : une seule couronne à facettes (anneaux concentriques, faces planes), sans volumes qui se chevauchent */
  const a = h * TAU, K = CROWNS[Math.floor(Math.abs(Math.sin(tx * 39.3 + ty * 11.7)) * 997) % CROWNS.length], r = K.r * s2, H = K.H * s2, zc = z0 + K.trunk - 0.08;
  return makeGroupPart([
    makeCylPart(tx, ty, z0, 0.045, K.trunk, 7, '#7c5338', '#5c3c27'),
    windy(makeCrownPart(tx, ty, K.rings.map(([u, v]) => [zc + H * u, r * v]), 8, a, col))
  ]);
}

/* Couronne d'arbre : anneaux [z, rayon] reliés par des trapèzes plans, fond et sommet fermés */
export function makeCrownPart(cx, cy, rings, n, rot, col) {
  const ring = ([z, rr]) => Array.from({ length: n }, (_, i) => { const t = rot + i / n * TAU; return [cx + Math.cos(t) * rr, cy + Math.sin(t) * rr, z]; });
  const R = rings.map(ring), faces = [];
  for (let k = 0; k < R.length - 1; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, shade = k === 0 ? 0.86 : k === R.length - 2 ? 1.1 : 1;
    faces.push({ verts: [R[k][i], R[k][j], R[k + 1][j], R[k + 1][i]], color: adjustHex(col, shade) });
  }
  faces.push({ verts: R[0].slice().reverse(), color: adjustHex(col, 0.7) });
  faces.push({ verts: R[R.length - 1].slice(), color: adjustHex(col, 1.12) });
  return finalizePart(faces, { center: [cx, cy, (rings[0][0] + rings[rings.length - 1][0]) / 2] });
}

export function makeLamp(lx, ly, z0 = 0) {
  return makeGroupPart([
    makeCylPart(lx, ly, z0, 0.04, 0.06, 8, '#1e293b', '#334155'),
    makeCylPart(lx, ly, z0 + 0.06, 0.016, 0.62, 6, '#334155', '#475569', { smooth: true }),
    makeBoxPart(lx - 0.038, ly - 0.038, z0 + 0.66, 0.076, 0.076, 0.012, '#1e293b', '#1e293b', { includeBottom: true }),
    makeBoxPart(lx - 0.03, ly - 0.03, z0 + 0.672, 0.06, 0.06, 0.07, '#fef08a', '#fef08a'),
    makePyramid(lx, ly, z0 + 0.742, 0.045, 0.045, 0.05, '#1e293b')
  ]);
}

/* ---------- Affiches et mobilier de rue ---------- */

/* Une affiche à plat, tournée vers −y du repère local : fond, bandeau de titre, lignes de texte, dessin */
export function posterPanel(b, x, y, z, w, h, P) {
  b.box(x - w / 2, y, z, w, 0.012, h, P.bg, P.bg);
  b.box(x - w / 2 + 0.015, y - 0.004, z + h * 0.74, w - 0.03, 0.006, h * 0.18, P.fg, P.fg);
  for (let k = 0; k < 3; k++) b.box(x - w / 2 + 0.025, y - 0.004, z + h * (0.16 + k * 0.17), w * (k === 1 ? 0.38 : 0.5), 0.006, h * 0.06, P.ink, P.ink);
  b.box(x + w * 0.12, y - 0.005, z + h * 0.18, w * 0.28, 0.006, h * 0.42, P.fg, P.fg);
}

/* Colonne d'affichage ronde, avec des affiches sur quatre côtés */
export function makeMorrisColumn(cx, cy, z0, posters) {
  const parts = [makeCylPart(cx, cy, z0, 0.2, 0.06, 12, '#14532d', '#166534'), makeCylPart(cx, cy, z0 + 0.06, 0.17, 0.84, 12, '#15803d', '#15803d', { smooth: true }),
    makeCylPart(cx, cy, z0 + 0.9, 0.21, 0.05, 12, '#14532d', '#166534'), makeConePart(cx, cy, z0 + 0.95, 0.19, 0.14, 12, '#166534', { closeBottom: true }), makeCylPart(cx, cy, z0 + 1.09, 0.03, 0.06, 6, '#facc15', '#fde047')];
  posters.forEach((P, k) => { const b = makeLocalBuilder(cx, cy, z0, k * Math.PI / 2 + Math.PI / 4); posterPanel(b, 0, -0.178, 0.22, 0.2, 0.56, P); parts.push(...b.parts); });
  return makeGroupPart(parts);
}

/* Panneau d'affichage sur deux pieds, la même affiche des deux côtés */
export function makeBillboard(cx, cy, z0, ang, P) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.3, -0.015, 0, 0.04, 0.03, 0.42, '#334155', '#475569'); b.box(0.26, -0.015, 0, 0.04, 0.03, 0.42, '#334155', '#475569');
  b.box(-0.34, -0.02, 0.36, 0.68, 0.04, 0.5, '#e2e8f0', '#cbd5e1');
  posterPanel(b, 0, -0.032, 0.39, 0.6, 0.44, P);
  const back = makeLocalBuilder(cx, cy, z0, ang + Math.PI); posterPanel(back, 0, -0.032, 0.39, 0.6, 0.44, P);   /* la même affiche des deux côtés */
  return makeGroupPart([...b.parts, ...back.parts]);
}

/* Affiche collée sur un mur (repère du mur : l'affiche dépasse vers −y) */
export function makeWallPoster(cx, cy, z, ang, P, w = 0.2, h = 0.26) {
  const b = makeLocalBuilder(cx, cy, z, ang); posterPanel(b, 0, -0.012, 0, w, h, P); return makeGroupPart(b.parts);
}

/* Arceau avec deux ou trois vélos garés côte à côte (un par couleur de cols).
   Chaque vélo : deux roues (pneu, jante et rayons), un cadre en tubes, une fourche, un guidon, une selle. */
export function makeBikeRack(cx, cy, z0, ang, cols) {
  const b = makeLocalBuilder(cx, cy, z0, ang), n = cols.length, span = (n - 1) * 0.2, R = 0.075;
  const rod = (p, q, r, col) => b.parts.push(makeRodPart(b.T(...p), b.T(...q), r, col));
  const disc = (x, y, r, col) => { const v = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; v.push([x, y + Math.cos(a) * r, R + Math.sin(a) * r]); } b.pushPoly([{ verts: v, color: col, doubleSided: true }], { center: [x, y, R] }); };
  /* l'arceau : une barre devant les roues avant */
  rod([-span / 2 - 0.12, 0.2, 0], [-span / 2 - 0.12, 0.2, 0.2], 0.014, '#64748b'); rod([span / 2 + 0.12, 0.2, 0], [span / 2 + 0.12, 0.2, 0.2], 0.014, '#64748b');
  rod([-span / 2 - 0.12, 0.2, 0.2], [span / 2 + 0.12, 0.2, 0.2], 0.014, '#94a3b8');
  cols.forEach((col, i) => {
    const x = -span / 2 + i * 0.2, A = [x, -0.13, R], F = [x, 0.13, R], BB = [x, -0.02, R + 0.005], S = [x, -0.055, 0.2], Hd = [x, 0.095, 0.205];
    for (const yw of [-0.13, 0.13]) { disc(x - 0.006, yw, R, '#1e293b'); disc(x + 0.006, yw, R, '#1e293b'); disc(x - 0.008, yw, R * 0.72, '#cbd5e1'); disc(x + 0.008, yw, R * 0.72, '#cbd5e1'); disc(x - 0.01, yw, 0.014, '#475569'); disc(x + 0.01, yw, 0.014, '#475569'); }
    rod(A, BB, 0.008, col); rod(A, S, 0.008, col); rod(BB, S, 0.009, col); rod(BB, Hd, 0.009, col); rod(S, Hd, 0.009, col); rod(Hd, F, 0.008, '#475569');
    rod(S, [x, -0.06, 0.235], 0.006, '#475569'); b.box(x - 0.018, -0.095, 0.235, 0.036, 0.07, 0.014, '#111827', '#1f2937', { includeBottom: true });   /* selle */
    rod(Hd, [x, 0.09, 0.245], 0.006, '#475569'); rod([x - 0.055, 0.09, 0.245], [x + 0.055, 0.09, 0.245], 0.007, '#111827');                               /* guidon */
    b.box(x - 0.012, -0.03, R - 0.01, 0.024, 0.02, 0.02, '#475569', '#64748b');                                                                              /* pédalier */
  });
  return makeGroupPart(b.parts);
}

/* Bac à fleurs en bois : 5 fleurs en quinconce (tige, cœur, pétales) */
export function makePlanter(cx, cy, z0, ang, flower = '#ec4899') {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.24, -0.1, 0.02, 0.48, 0.2, 0.15, '#a16207', '#78350f'); b.box(-0.25, -0.11, 0.15, 0.5, 0.22, 0.025, '#854d0e', '#854d0e', { includeBottom: true });
  for (const x of [-0.2, 0.17]) b.box(x, -0.09, 0, 0.03, 0.18, 0.02, '#57534e', '#57534e');
  b.box(-0.23, -0.09, 0.172, 0.46, 0.18, 0.012, '#3f2d1c', '#4d7c0f');
  for (let i = 0; i < 5; i++) {
    const x = -0.18 + i * 0.09, y = i % 2 ? 0.035 : -0.035, c = i % 2 ? '#facc15' : flower, h = 0.07 + (i % 3) * 0.015;
    b.box(x - 0.005, y - 0.005, 0.18, 0.01, 0.01, h, '#15803d', '#15803d'); b.box(x - 0.022, y + 0.004, 0.2, 0.02, 0.006, 0.02, '#22c55e', '#22c55e', { includeBottom: true });
    b.dome(x, y, 0.18 + h, 0.032, 0.032, 0.022, 6, 2, c, { closeBottom: true }); b.box(x - 0.01, y - 0.01, 0.18 + h + 0.018, 0.02, 0.02, 0.012, '#92400e', '#b45309');
  }
  return makeGroupPart(b.parts);
}

/* Boîte aux lettres jaune : pied, caisse au toit arrondi, fente, plaque des levées */
export function makeMailbox(cx, cy, z0, ang) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.05, -0.05, 0, 0.1, 0.1, 0.02, '#334155', '#475569'); b.box(-0.02, -0.02, 0.02, 0.04, 0.04, 0.26, '#334155', '#475569');
  b.box(-0.1, -0.075, 0.28, 0.2, 0.15, 0.19, '#facc15', '#eab308'); b.dome(0, 0, 0.47, 0.1, 0.075, 0.035, 8, 2, '#eab308', {});
  b.box(-0.07, -0.079, 0.41, 0.14, 0.006, 0.018, '#1e293b', '#1e293b'); b.box(-0.06, -0.079, 0.31, 0.12, 0.006, 0.07, '#f8fafc', '#f8fafc'); b.box(-0.045, -0.082, 0.345, 0.09, 0.004, 0.01, '#1e3a8a', '#1e3a8a');
  return makeGroupPart(b.parts);
}

/* ---------- Autres objets de rue et de square ---------- */

/* Horloge sur son mât (deux cadrans dos à dos) */
export function makeStreetClock(cx, cy, z0, ang) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.cyl(0, 0, 0, 0.05, 0.05, 8, '#1e293b', '#334155'); b.cyl(0, 0, 0.05, 0.02, 0.6, 6, '#334155', '#475569');
  b.box(-0.11, -0.035, 0.62, 0.22, 0.07, 0.22, '#1e293b', '#334155');
  for (const y of [-0.04, 0.034]) { b.box(-0.09, y, 0.64, 0.18, 0.006, 0.18, '#f8fafc', '#f8fafc'); b.box(-0.006, y - 0.002, 0.73, 0.012, 0.01, 0.075, '#111827', '#111827'); b.box(-0.006, y - 0.002, 0.724, 0.06, 0.01, 0.012, '#111827', '#111827'); }
  return makeGroupPart(b.parts);
}

/* Panneau indicateur à trois flèches */
export function makeSignpost(cx, cy, z0, ang) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.cyl(0, 0, 0, 0.022, 0.72, 6, '#57534e', '#78716c');
  [['#1d4ed8', 0.58, 0.02], ['#15803d', 0.46, -0.24], ['#b91c1c', 0.34, 0.02]].forEach(([c, z, x]) => b.box(x, -0.012, z, 0.24, 0.024, 0.085, c, c, { includeBottom: true }));
  return makeGroupPart(b.parts);
}

/* Puits de pierre avec son petit toit */
export function makeWell(cx, cy, z0) {
  return makeGroupPart([makeCylPart(cx, cy, z0, 0.2, 0.2, 10, '#a8a29e', '#57534e', { smooth: true }), makeCylPart(cx, cy, z0 + 0.2, 0.22, 0.03, 10, '#d6d3d1', '#1e3a5f'),
    makeBoxPart(cx - 0.2, cy - 0.015, z0 + 0.23, 0.03, 0.03, 0.34, '#78350f', '#92400e'), makeBoxPart(cx + 0.17, cy - 0.015, z0 + 0.23, 0.03, 0.03, 0.34, '#78350f', '#92400e'),
    makePyramid(cx, cy, z0 + 0.57, 0.27, 0.2, 0.16, '#9a3412')]);
}

/* Balançoire : portique et deux sièges */
export function makeSwing(cx, cy, z0, ang) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  for (const x of [-0.34, 0.31]) b.box(x, -0.015, 0, 0.03, 0.03, 0.52, '#dc2626', '#ef4444');
  b.box(-0.34, -0.015, 0.52, 0.68, 0.03, 0.03, '#dc2626', '#ef4444', { includeBottom: true });
  for (const x of [-0.16, 0.12]) { b.box(x - 0.045, -0.004, 0.17, 0.006, 0.006, 0.35, '#475569', '#475569'); b.box(x + 0.045, -0.004, 0.17, 0.006, 0.006, 0.35, '#475569', '#475569'); b.box(x - 0.055, -0.03, 0.15, 0.11, 0.06, 0.02, '#facc15', '#fde047', { includeBottom: true }); }
  return makeGroupPart(b.parts);
}

/* Toboggan : échelle, plate-forme et glissière */
export function makeSlide(cx, cy, z0, ang) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.3, -0.09, 0, 0.03, 0.03, 0.36, '#2563eb', '#3b82f6'); b.box(-0.3, 0.06, 0, 0.03, 0.03, 0.36, '#2563eb', '#3b82f6');
  for (let i = 0; i < 4; i++) b.box(-0.3, -0.07, 0.06 + i * 0.08, 0.02, 0.14, 0.015, '#93c5fd', '#93c5fd', { includeBottom: true });
  b.box(-0.3, -0.09, 0.36, 0.16, 0.18, 0.025, '#facc15', '#fde047', { includeBottom: true });
  b.pushPoly([{ verts: [[-0.14, -0.08, 0.37], [0.34, -0.08, 0.03], [0.34, 0.08, 0.03], [-0.14, 0.08, 0.37]], color: '#ef4444', doubleSided: true }], { center: [0.1, 0, 0.2] });
  return makeGroupPart(b.parts);
}

/* Tonneaux et caisses empilés */
export function makeBarrels(cx, cy, z0, ang) {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.cyl(-0.12, 0, 0, 0.09, 0.2, 8, '#92400e', '#b45309', { smooth: true }); b.cyl(0.08, 0.04, 0, 0.09, 0.2, 8, '#a16207', '#ca8a04', { smooth: true });
  b.box(-0.02, -0.2, 0, 0.16, 0.14, 0.13, '#d6b98c', '#e7d3b0'); b.box(-0.09, -0.02, 0.2, 0.14, 0.12, 0.11, '#d6b98c', '#e7d3b0');
  return makeGroupPart(b.parts);
}

/* Voiture garée (immobile) : caisse, habitacle vitré, quatre roues, phares. L'avant est du côté +y local. */
export function makeParkedCar(cx, cy, z0, ang, col) {
  /* une voiture garée : caisse basse, habitacle arrondi et vitré sous son toit, roues rondes, phares et feux bombés */
  const b = makeLocalBuilder(cx, cy, z0, ang), ball = (x, y, z, r, c) => { const q = b.T(x, y, z); b.parts.push(makeBallPart(q[0], q[1], q[2], r, 6, 4, c)); };
  b.box(-0.105, -0.23, 0.045, 0.21, 0.46, 0.085, col, adjustHex(col, 1.1), { includeBottom: true });
  b.dome(0, -0.02, 0.13, 0.098, 0.15, 0.085, 8, 3, '#93c5fd', { closeBottom: true }); b.dome(0, -0.02, 0.165, 0.08, 0.1, 0.055, 8, 3, adjustHex(col, 1.15), { closeBottom: true });
  b.dome(0, 0.2, 0.128, 0.1, 0.05, 0.012, 6, 2, adjustHex(col, 1.1), { closeBottom: true });
  for (const [x, y] of [[-0.1, -0.13], [0.1, -0.13], [-0.1, 0.13], [0.1, 0.13]]) { ball(x, y, 0.04, 0.042, '#1e293b'); ball(x + (x > 0 ? 0.012 : -0.012), y, 0.04, 0.026, '#cbd5e1'); }
  for (const x of [-0.065, 0.065]) { ball(x, 0.228, 0.095, 0.02, '#fef08a'); ball(x, -0.232, 0.095, 0.018, '#b91c1c'); }
  return makeGroupPart(b.parts);
}
