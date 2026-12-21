/* --- monuments : centrés à l'origine, façade vers +Y --- */
import { TAU } from '../core/util.js';
import { makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeGroupPart, makeLocalBuilder, makePyramid, makeRodPart, makeThickGableRoof, makeVaultPart } from '../geom/primitives.js';
import { placeParts } from '../render/gl.js';
import { colCirc, colRect } from './kit.js';

export const LM = {
  museum() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.74, -0.68, 0, 1.48, 1.36, 0.14, '#d6d3d1', '#e7e5e4');
    b.box(-0.62, -0.58, 0.14, 1.24, 1.06, 0.9, '#f5f0e6', '#d6cfc2');
    b.cyl(0, -0.05, 1.04, 0.46, 0.22, 14, '#ede8dc', '#d6cfc2');
    b.dome(0, -0.05, 1.26, 0.46, 0.46, 0.42, 14, 6, '#5a8f85', { ribStep: 2, closeBottom: true });
    [-0.33, -0.11, 0.11, 0.33].forEach(x => b.cyl(x, 0.58, 0.14, 0.04, 0.6, 8, '#faf7f0', '#e7e0d2', { smooth: true }));
    b.box(-0.42, 0.48, 0.74, 0.84, 0.18, 0.1, '#e2dac9', '#d6cfc2', { includeBottom: true });
    b.box(-0.14, 0.482, 0.14, 0.28, 0.02, 0.44, '#78350f', '#92400e');
    return { w: 1.48, d: 1.36, h: 1.9, parts: b.parts };
  },
  observatoire() {
    return { w: 1.36, d: 1.36, round: 0.66, h: 2.05, parts: [
      makeCylPart(0, 0, 0, 0.66, 0.16, 14, '#cbd5e1', '#e2e8f0'), makeCylPart(0, 0, 0.16, 0.5, 1.2, 14, '#f8fafc', '#e2e8f0', { smooth: true }),
      makeDomePart(0, 0, 1.36, 0.5, 0.5, 0.48, 14, 6, '#38bdf8', { ribStep: 3, closeBottom: true }),
      makeRodPart([0.1, 0.1, 1.62], [0.42, 0.34, 2.02], 0.055, '#334155'), makeBoxPart(-0.1, 0.49, 0.16, 0.2, 0.03, 0.36, '#78350f', '#92400e')] };
  },
  gare() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.74, -0.64, 0, 1.48, 1.28, 0.14, '#d6d3d1', '#e7e5e4');
    b.box(-0.68, -0.56, 0.14, 1.36, 1.12, 0.58, '#f0ebe0', '#d6cfc2');
    b.box(-0.3, 0.56, 0.42, 0.6, 0.16, 0.05, '#475569', '#64748b', { includeBottom: true });
    b.box(-0.2, 0.562, 0.14, 0.4, 0.02, 0.28, '#1e293b', '#bae6fd');
    b.box(-0.09, 0.562, 0.5, 0.18, 0.03, 0.18, '#fef08a', '#facc15');
    const v = makeVaultPart(0, 0, 0.72, 1.32, 0.54, 0.52, 12, '#64748b', { endCol: '#bae6fd', endAlpha: 0.72 });
    return { w: 1.48, d: 1.28, h: 1.4, parts: [...b.parts, v] };
  },
  serres() {
    return { w: 1.46, d: 1.2, h: 1.05, parts: [
      makeBoxPart(-0.73, -0.6, 0, 1.46, 1.2, 0.2, '#e2e8f0', '#cbd5e1'),
      makeCylPart(-0.32, 0, 0.2, 0.07, 0.22, 6, '#7c5338', '#5c3c27'), makeDomePart(-0.32, 0, 0.4, 0.2, 0.2, 0.26, 8, 4, '#22c55e', { closeBottom: true }),
      makeDomePart(0.3, 0.05, 0.2, 0.18, 0.18, 0.22, 8, 4, '#16a34a', { closeBottom: true }), makeDomePart(0.02, -0.1, 0.2, 0.1, 0.1, 0.14, 7, 3, '#f472b6', { closeBottom: true }),
      makeVaultPart(0, 0, 0.2, 1.4, 0.54, 0.7, 12, '#bae6fd', { alpha: 0.5, endCol: '#7dd3fc', endAlpha: 0.45 })] };
  },
  marche() {
    const roof = makeThickGableRoof(-0.6, -0.5, 0.7, 1.2, 1.0, 0.46, 0.09, 0.05, '#c8614a', '#f7f1e3').parts;
    const arches = [-0.38, 0, 0.38].map(x => makeBoxPart(x - 0.13, 0.5, 0.1, 0.26, 0.02, 0.44, '#78350f', '#92400e'));
    return { w: 1.4, d: 1.2, h: 1.35, parts: [makeBoxPart(-0.7, -0.6, 0, 1.4, 1.2, 0.1, '#d6d3d1', '#cbd5e1'), makeBoxPart(-0.6, -0.5, 0.1, 1.2, 1.0, 0.6, '#f7f1e3', '#b86852'), ...arches, ...roof] };
  },
  tour() {
    const P = [makeBoxPart(-0.55, -0.55, 0, 1.1, 1.1, 0.22, '#d6d3d1', '#e7e5e4'), makeBoxPart(-0.4, -0.4, 0.22, 0.8, 0.8, 2.1, '#f4efe6', '#d6cfc2'),
      makeBoxPart(-0.46, -0.46, 2.32, 0.92, 0.92, 0.07, '#e2dac9', '#d6cfc2', { includeBottom: true }), makePyramid(0, 0, 2.39, 0.46, 0.46, 0.85, '#334155'),
      makeBoxPart(-0.12, 0.4, 0.22, 0.24, 0.02, 0.4, '#78350f', '#92400e')];
    [[0, 0.41, 0], [0, -0.41, 0], [0.41, 0, 1], [-0.41, 0, 1]].forEach(([x, y, r]) =>
      P.push(r ? makeBoxPart(x - 0.012, y - 0.2, 1.78, 0.024, 0.4, 0.4, '#fef08a', '#facc15', { includeBottom: true }) : makeBoxPart(x - 0.2, y - 0.012, 1.78, 0.4, 0.024, 0.4, '#fef08a', '#facc15', { includeBottom: true })));
    return { w: 1.1, d: 1.1, h: 3.3, parts: P };
  },
  kiosque() {
    const P = [makeCylPart(0, 0, 0, 0.66, 0.2, 8, '#e8dfce', '#cfc5b2')];
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + 0.39; P.push(makeCylPart(Math.cos(a) * 0.54, Math.sin(a) * 0.54, 0.2, 0.03, 0.56, 6, '#f8f5ec', '#d0c8b8')); }
    P.push(makeCylPart(0, 0, 0.76, 0.66, 0.05, 12, '#f8f5ec', '#d0c8b8', { closeBottom: true }), makeDomePart(0, 0, 0.81, 0.62, 0.62, 0.4, 12, 5, '#5a8f85', { ribStep: 2, closeBottom: true }));
    return { w: 1.32, d: 1.32, round: 0.66, h: 1.3, parts: P };
  },
  mairie() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.72, -0.52, 0, 1.44, 1.04, 0.1, '#d6d3d1', '#e7e5e4');
    b.box(-0.7, -0.44, 0.1, 1.4, 0.86, 0.8, '#f4efe6', '#475569');
    b.box(-0.72, -0.46, 0.9, 1.44, 0.9, 0.07, '#475569', '#64748b', { includeBottom: true });
    b.box(-0.28, -0.45, 0.1, 0.56, 0.925, 1.08, '#ece5d6', '#d6cfc2');   /* un peu en retrait de la corniche : pas de faces confondues */
    b.frontWin(-0.5, 0.42, 0.36, 0.2, 0.3, '#64748b', false); b.frontWin(0.5, 0.42, 0.36, 0.2, 0.3, '#64748b', false);
    b.box(-0.1, 0.482, 0.1, 0.2, 0.02, 0.4, '#78350f', '#92400e');
    b.box(-0.11, 0.484, 0.74, 0.22, 0.02, 0.22, '#fef08a', '#facc15');
    b.box(0.3, 0.5, 0.1, 0.02, 0.02, 1.4, '#94a3b8', '#cbd5e1');
    b.box(0.32, 0.505, 1.34, 0.06, 0.01, 0.14, '#1d4ed8', '#1d4ed8'); b.box(0.38, 0.505, 1.34, 0.06, 0.01, 0.14, '#f8fafc', '#f8fafc'); b.box(0.44, 0.505, 1.34, 0.06, 0.01, 0.14, '#dc2626', '#dc2626');
    return { w: 1.44, d: 1.04, h: 1.7, parts: [...b.parts, makePyramid(0, 0.01, 1.18, 0.32, 0.5, 0.3, '#475569')] };
  },
  ecole() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.72, -0.5, 0, 1.44, 1.0, 0.08, '#d6d3d1', '#e7e5e4');
    b.box(-0.68, -0.44, 0.08, 1.36, 0.88, 0.74, '#f3c98b', '#b86852');
    b.gable(-0.68, -0.44, 0.82, 1.36, 0.88, 0.36, 0.07, 0.05, '#b86852', '#f3c98b');
    [-0.46, -0.16, 0.46].forEach(x => b.frontWin(x, 0.44, 0.34, 0.2, 0.26, null, false));
    b.box(0.08, 0.44, 0.08, 0.22, 0.02, 0.42, '#1e3a8a', '#1d4ed8');
    b.box(-0.08, -0.08, 1.14, 0.16, 0.16, 0.2, '#f3c98b', '#d6cfc2');
    return { w: 1.44, d: 1.0, h: 1.5, parts: [...b.parts, makePyramid(0, 0, 1.34, 0.11, 0.11, 0.16, '#334155')] };
  },
  biblio() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.72, -0.54, 0, 1.44, 1.08, 0.12, '#d6d3d1', '#e7e5e4');
    b.box(-0.66, -0.48, 0.12, 1.32, 0.94, 0.78, '#f1ebe0', '#cbd5e1');
    b.box(-0.7, -0.52, 0.9, 1.4, 1.02, 0.08, '#e2dac9', '#cbd5e1', { includeBottom: true });
    [-0.5, -0.25, 0.25, 0.5].forEach(x => b.cyl(x, 0.5, 0.12, 0.035, 0.78, 8, '#faf7f0', '#e7e0d2', { smooth: true }));
    b.box(-0.12, 0.462, 0.12, 0.24, 0.02, 0.46, '#451a03', '#78350f');
    const sky = makeVaultPart(0, 0, 0.98, 0.9, 0.3, 0.22, 8, '#bae6fd', { alpha: 0.7, endCol: '#7dd3fc', endAlpha: 0.6 });
    return { w: 1.44, d: 1.08, h: 1.3, parts: [...b.parts, sky] };
  },
  hopital() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.72, -0.56, 0, 1.44, 1.12, 0.08, '#d6d3d1', '#e7e5e4');
    b.box(-0.68, -0.5, 0.08, 1.36, 1.0, 0.56, '#f8fafc', '#e2e8f0');
    b.box(-0.46, -0.44, 0.64, 0.92, 0.88, 0.5, '#f1f5f9', '#cbd5e1');
    b.box(-0.05, 0.442, 0.74, 0.1, 0.02, 0.3, '#dc2626', '#ef4444'); b.box(-0.15, 0.442, 0.84, 0.3, 0.02, 0.1, '#dc2626', '#ef4444');
    [-0.48, 0.48].forEach(x => b.frontWin(x, 0.5, 0.26, 0.2, 0.22, null, false));
    b.box(-0.16, 0.5, 0.08, 0.32, 0.02, 0.36, '#bae6fd', '#e0f2fe');
    return { w: 1.44, d: 1.12, h: 1.3, parts: b.parts };
  },
  theatre() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.72, -0.56, 0, 1.44, 1.12, 0.1, '#d6d3d1', '#e7e5e4');
    b.box(-0.66, -0.5, 0.1, 1.32, 1.0, 0.7, '#f5e6d3', '#b45309');
    b.box(-0.3, 0.5, 0.1, 0.6, 0.02, 0.5, '#991b1b', '#b91c1c');
    b.box(-0.4, 0.5, 0.62, 0.8, 0.12, 0.06, '#d4af37', '#fde68a', { includeBottom: true });
    b.dome(0, 0, 0.8, 0.6, 0.46, 0.34, 12, 5, '#9a3412', { ribStep: 2, closeBottom: true });
    return { w: 1.44, d: 1.12, h: 1.3, parts: b.parts };
  },
  stade() {
    const P = [makeBoxPart(-0.72, -0.6, 0, 1.44, 1.2, 0.03, '#cbd5e1', '#94a3b8'), makeBoxPart(-0.5, -0.32, 0.03, 1.0, 0.64, 0.012, '#15803d', '#22c55e'),
      makeBoxPart(-0.005, -0.32, 0.042, 0.01, 0.64, 0.004, '#fff', '#fff')];
    P.push(makeBoxPart(-0.6, -0.58, 0.1, 1.2, 0.1, 0.1, '#64748b', '#94a3b8'), makeBoxPart(-0.6, 0.48, 0.1, 1.2, 0.1, 0.1, '#64748b', '#94a3b8'));
    [-0.52, 0.5].forEach(x => P.push(makeBoxPart(x, -0.1, 0.042, 0.02, 0.2, 0.12, '#f8fafc', '#f8fafc')));
    return { w: 1.44, d: 1.2, h: 0.5, parts: P };
  },
  pompiers() {
    return { w: 1.44, d: 1.12, h: 1.15, parts: [makeBoxPart(-0.7, -0.54, 0, 1.4, 1.08, 0.86, '#b91c1c', '#991b1b'), makeBoxPart(-0.52, 0.54, 0, 0.4, 0.02, 0.5, '#cbd5e1', '#fff'),
      makeBoxPart(0.12, 0.54, 0, 0.4, 0.02, 0.5, '#cbd5e1', '#fff'), makeBoxPart(-0.72, -0.56, 0.86, 1.44, 1.12, 0.1, '#cbd5e1', '#64748b', { includeBottom: true }),
      makeBoxPart(0.4, -0.4, 0.96, 0.22, 0.22, 0.7, '#b91c1c', '#991b1b'), makePyramid(0.51, -0.29, 1.66, 0.13, 0.13, 0.16, '#334155')] };
  },
  chateaudeau() {
    return { w: 1.2, d: 1.2, round: 0.3, h: 2.1, parts: [makeCylPart(0, 0, 0, 0.26, 1.15, 10, '#cbd5e1', '#94a3b8', { smooth: true }), makeCylPart(0, 0, 1.15, 0.56, 0.6, 12, '#e2e8f0', '#38bdf8', { closeBottom: true, smooth: true }),
      makeConePart(0, 0, 1.75, 0.6, 0.24, 12, '#64748b', { closeBottom: true })] };
  },
  gratteciel() {
    return { w: 1.0, d: 1.0, h: 2.9, parts: [makeBoxPart(-0.5, -0.5, 0, 1.0, 1.0, 0.1, '#cbd5e1', '#e2e8f0'), makeBoxPart(-0.44, -0.44, 0.1, 0.88, 0.88, 1.6, '#38bdf8', '#bae6fd'),
      makeBoxPart(-0.46, -0.46, 0.62, 0.92, 0.92, 0.03, '#e2e8f0', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.46, -0.46, 1.14, 0.92, 0.92, 0.03, '#e2e8f0', '#f8fafc', { includeBottom: true }),
      makeBoxPart(-0.32, -0.32, 1.7, 0.64, 0.64, 0.7, '#0284c7', '#7dd3fc'), makeCylPart(0, 0, 2.4, 0.03, 0.45, 6, '#64748b', '#ef4444')] };
  },
  pagode() {
    return { w: 1.3, d: 1.3, h: 1.6, parts: [makeBoxPart(-0.52, -0.52, 0, 1.04, 1.04, 0.52, '#fef3c7', '#991b1b'), makePyramid(0, 0, 0.52, 0.66, 0.66, 0.3, '#b91c1c'),
      makeBoxPart(-0.32, -0.32, 0.74, 0.64, 0.64, 0.4, '#fef3c7', '#991b1b'), makePyramid(0, 0, 1.14, 0.46, 0.46, 0.3, '#b91c1c'), makeBoxPart(-0.12, 0.52, 0, 0.24, 0.02, 0.36, '#7f1d1d', '#991b1b')] };
  },
  entrepot() {
    return { w: 1.44, d: 1.04, h: 1.0, parts: [makeBoxPart(-0.72, -0.52, 0, 1.44, 1.04, 0.7, '#475569', '#334155'), makeVaultPart(0, 0, 0.7, 1.44, 0.52, 0.2, 8, '#64748b', { endCol: '#475569', endAlpha: 1 }),
      makeBoxPart(-0.34, 0.52, 0, 0.68, 0.02, 0.5, '#d97706', '#f59e0b')] };
  },
  chapelle() {
    return { w: 1.44, d: 1.1, h: 2.0, parts: [makeBoxPart(-0.3, -0.5, 0, 1.02, 0.9, 0.8, '#f1ebe0', '#d6cfc2'), ...makeThickGableRoof(-0.3, -0.5, 0.8, 1.02, 0.9, 0.46, 0.06, 0.05, '#475569', '#f1ebe0').parts,
      makeBoxPart(-0.72, -0.35, 0, 0.5, 0.6, 1.5, '#e7e0d2', '#d6cfc2'), makePyramid(-0.47, -0.05, 1.5, 0.27, 0.32, 0.6, '#334155'), makeBoxPart(0.1, 0.4, 0, 0.22, 0.02, 0.4, '#451a03', '#78350f')] };
  },
  phare() {
    return { w: 1.0, d: 1.0, round: 0.48, h: 2.2, parts: [makeCylPart(0, 0, 0, 0.48, 0.16, 10, '#cbd5e1', '#e2e8f0'), makeCylPart(0, 0, 0.16, 0.36, 0.46, 12, '#f8fafc', '#f8fafc', { smooth: true }),
      makeCylPart(0, 0, 0.62, 0.32, 0.44, 12, '#dc2626', '#dc2626', { smooth: true }), makeCylPart(0, 0, 1.06, 0.28, 0.42, 12, '#f8fafc', '#f8fafc', { smooth: true }),
      makeCylPart(0, 0, 1.48, 0.38, 0.07, 12, '#334155', '#475569', { closeBottom: true }), makeCylPart(0, 0, 1.55, 0.21, 0.28, 10, '#fef08a', '#facc15', { alpha: 0.9 }),
      makeDomePart(0, 0, 1.83, 0.24, 0.24, 0.22, 10, 5, '#dc2626', { closeBottom: true })] };
  },
  villa(wall = '#fffbeb', roof = '#c8614a') {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.8, -0.6, 0, 1.6, 1.2, 0.98, wall, roof);
    b.gable(-0.8, -0.6, 0.98, 1.6, 1.2, 0.4, 0.09, 0.05, roof, wall);
    b.frontBalcony(0, 0.6, 0.52, 0.9, 0.2, '#0284c7');
    b.frontWin(-0.5, 0.6, 0.14, 0.2, 0.24, '#0284c7', true); b.box(0.36, 0.6, 0, 0.22, 0.02, 0.4, '#78350f', '#92400e');
    return { w: 1.6, d: 1.2, h: 1.5, parts: b.parts };
  },
  chaumiere() {
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.7, -0.54, 0, 1.4, 1.08, 0.7, '#fef3c7', '#9a3412');
    b.gable(-0.7, -0.54, 0.7, 1.4, 1.08, 0.46, 0.09, 0.05, '#9a3412', '#fef3c7');
    b.frontWin(-0.3, 0.54, 0.28, 0.24, 0.24, '#78350f', true); b.box(0.2, 0.54, 0, 0.22, 0.02, 0.4, '#451a03', '#78350f');
    return { w: 1.4, d: 1.08, h: 1.25, parts: b.parts };
  }
};

export function placeLM(C, key, cx, cy, ang, name, o = {}) {
  const def = typeof key === 'string' ? LM[key](...(o.args || [])) : key, s = o.s || 1;
  C.parts.push(makeGroupPart(placeParts(def.parts, cx, cy, ang, s, o.z || 0)));
  if (def.round) colCirc(C, cx, cy, def.round * s); else colRect(C, cx, cy, def.w * s, def.d * s, ang);
  if (name) C.pois.push({ name, x: cx, y: cy, z: def.h * s + (o.z || 0), ax: o.ax, ay: o.ay });
  return def;
}
