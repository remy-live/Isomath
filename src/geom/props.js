/* Mobilier urbain et végétation. */
import { adjustHex, TAU } from '../core/util.js';
import { finalizePart, makeBoxPart, makeConePart, makeCylPart, makeGroupPart, makeLocalBuilder, makePyramid } from './primitives.js';

export function makeMarketStall(cx, cy, z0, ang, colA = '#d13448', colB = '#fefce8', goods = 'fruits') {
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.46, -0.22, 0, 0.92, 0.44, 0.26, '#92400e', '#b45309');
  const cols = goods === 'cheese' ? ['#facc15','#fef08a','#f59e0b'] : (goods === 'flowers' ? ['#ec4899','#a855f7','#f43f5e'] : ['#f97316','#22c55e','#ef4444']);
  for (let i = 0; i < 3; i++) b.box(-0.40 + i * 0.27, -0.14, 0.26, 0.24, 0.28, 0.08, cols[i], adjustHex(cols[i], 1.1));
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
  b.box(-0.34, -0.09, 0, 0.16, 0.18, 0.18, '#78350f', '#b45309');
  b.box( 0.18, -0.09, 0, 0.16, 0.18, 0.18, '#78350f', '#b45309');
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
  const b = makeLocalBuilder(cx, cy, z0, ang);
  b.box(-0.27, -0.06, 0, 0.03, 0.12, 0.15, '#475569', '#64748b');
  b.box( 0.24, -0.06, 0, 0.03, 0.12, 0.15, '#475569', '#64748b');
  b.box(-0.31, -0.07, 0.15, 0.62, 0.14, 0.04, '#92400e', '#b45309', { includeBottom: true });
  b.box(-0.31, -0.09, 0.21, 0.62, 0.04, 0.12, '#b45309', '#d97706', { includeBottom: true });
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
  b.box(-0.50, -0.16, 0.05, 0.04, 0.04, 0.62, '#1e293b', '#334155');
  b.box( 0.46, -0.16, 0.05, 0.04, 0.04, 0.62, '#1e293b', '#334155');
  b.box(-0.46, -0.15, 0.09, 0.92, 0.025, 0.54, '#93c5fd', '#bae6fd', { alpha: 0.55, includeBottom: true });
  b.box(-0.56, -0.20, 0.67, 1.12, 0.46, 0.05, '#334155', '#475569', { includeBottom: true });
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
    b.box(bx - 0.065, -0.075, 0.03, 0.13, 0.15, 0.22, c1, c2);
    b.box(bx - 0.07, -0.08, 0.25, 0.14, 0.16, 0.04, '#334155', c2, { includeBottom: true });
  });
  return makeGroupPart(b.parts);
}

export function makePalmTree(tx, ty, z0) {
  const b = makeLocalBuilder(tx, ty, z0, (tx * 1.7 + ty) % (Math.PI * 2));
  for (let i = 0; i < 5; i++) b.cyl(i * 0.03, 0, i * 0.18, 0.06 - i * 0.004, 0.19, 6, i % 2 ? '#a16207' : '#854d0e', '#713f12');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    b.pushPoly([
      { verts: [[0.14,0,0.94],[0.14+c*0.42-s*0.07,s*0.42+c*0.07,0.80],[0.14+c*0.42+s*0.07,s*0.42-c*0.07,0.80]], color: i % 2 ? '#16a34a' : '#22c55e', doubleSided: true }
    ], { center: [0.14 + c * 0.2, s * 0.2, 0.88] });
  }
  return makeGroupPart(b.parts);
}

export function makeTreeStd(tx, ty, z0, kind, col) {
  const h = Math.abs(Math.sin(tx * 12.9898 + ty * 78.233)) , s2 = 0.9 + h * 0.25;
  if (kind === 'pine') {
    return makeGroupPart([
      makeCylPart(tx, ty, z0, 0.05, 0.2, 7, '#7c5338', '#5c3c27'),
      makeConePart(tx, ty, z0 + 0.16, 0.25 * s2, 0.34, 8, adjustHex(col, 0.92), { closeBottom: true }),
      makeConePart(tx, ty, z0 + 0.34, 0.2 * s2, 0.32, 8, col, { closeBottom: true }),
      makeConePart(tx, ty, z0 + 0.52, 0.14 * s2, 0.3, 8, adjustHex(col, 1.12), { closeBottom: true })
    ]);
  }
  /* feuillu : une seule couronne à facettes (anneaux concentriques, faces planes), sans volumes qui se chevauchent */
  const a = h * TAU, r = 0.24 * s2, H = 0.44 * s2;
  return makeGroupPart([
    makeCylPart(tx, ty, z0, 0.045, 0.3, 7, '#7c5338', '#5c3c27'),
    makeCrownPart(tx, ty, [[z0 + 0.22, r * 0.5], [z0 + 0.22 + H * 0.28, r * 0.97], [z0 + 0.22 + H * 0.62, r], [z0 + 0.22 + H * 0.9, r * 0.66], [z0 + 0.22 + H, r * 0.28]], 8, a, col)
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
