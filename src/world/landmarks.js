/* --- monuments : centrés à l'origine, façade vers +Y --- */
import { TAU } from '../core/util.js';
import { makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeGroupPart, makeLocalBuilder, makePyramid, makeRodPart, makeRotZBox, makeThickGableRoof, makeVaultPart } from '../geom/primitives.js';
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
  /* --- la Fête foraine : ce qui tourne (roue, plateau du manège) est ajouté par la ville, en pièces animées (cities/foire.js) --- */
  granderoue() {   /* le socle et les deux portiques ; l'axe de la roue est à 1,15 de haut */
    const P = [makeBoxPart(-0.8, -0.4, 0, 1.6, 0.8, 0.06, '#94a3b8', '#cbd5e1'), makeBoxPart(-0.2, 0.28, 0.06, 0.4, 0.14, 0.2, '#b91c1c', '#fde047')];
    for (const y of [-0.16, 0.16]) for (const x of [-0.55, 0.55]) P.push(makeRodPart([x, y, 0.06], [0, y, 1.15], 0.035, '#1e3a8a'));
    P.push(makeRodPart([0, -0.2, 1.15], [0, 0.2, 1.15], 0.05, '#facc15'));
    return { w: 1.6, d: 0.8, h: 2.25, parts: P };
  },
  chapiteau() {   /* toile rayée : un tambour, un grand cône, un mât et son fanion */
    const P = [makeCylPart(0, 0, 0, 0.78, 0.36, 16, '#f8fafc', '#f8fafc')];
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; P.push(makeBoxPart(Math.cos(a) * 0.77 - 0.06, Math.sin(a) * 0.77 - 0.06, 0, 0.12, 0.12, 0.37, '#dc2626', '#dc2626')); }
    P.push(makeConePart(0, 0, 0.36, 0.86, 0.62, 16, '#dc2626'), makeConePart(0, 0, 0.62, 0.5, 0.44, 16, '#fde047'), makeRodPart([0, 0, 1.0], [0, 0, 1.38], 0.02, '#334155'), makeBoxPart(0, -0.01, 1.26, 0.2, 0.02, 0.1, '#2563eb', '#2563eb'));
    P.push(makeBoxPart(-0.14, 0.72, 0, 0.28, 0.1, 0.3, '#7c2d12', '#451a03'));   /* l'entrée, côté façade */
    return { w: 1.72, d: 1.72, round: 0.86, h: 1.45, parts: P };
  },
  manege() {   /* l'estrade, le mât et le toit ; le plateau et ses chevaux tournent */
    const P = [makeCylPart(0, 0, 0, 0.72, 0.08, 16, '#f8fafc', '#e2e8f0'), makeCylPart(0, 0, 0.08, 0.08, 0.72, 8, '#facc15', '#facc15'),
      makeConePart(0, 0, 0.8, 0.8, 0.34, 16, '#ec4899'), makeCylPart(0, 0, 0.74, 0.8, 0.07, 16, '#fde047', '#fde047', { closeBottom: true }), makeCylPart(0, 0, 1.14, 0.05, 0.08, 8, '#facc15', '#facc15')];
    return { w: 1.6, d: 1.6, round: 0.74, h: 1.25, parts: P };
  },
  college() {   /* un bâtiment long à deux étages, toit plat, horloge au-dessus de la porte, mât et drapeau dans la cour */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.8, -0.5, 0, 1.6, 1.0, 0.06, '#d6d3d1', '#e7e5e4');
    b.box(-0.76, -0.46, 0.06, 1.52, 0.72, 1.0, '#f1e7d0', '#9aa5b1');
    b.box(-0.78, -0.48, 1.06, 1.56, 0.76, 0.05, '#64748b', '#64748b');
    for (const z of [0.2, 0.66]) [-0.58, -0.32, 0.32, 0.58].forEach(x => b.frontWin(x, 0.26, z, 0.18, 0.24, null, false));
    b.box(-0.13, 0.26, 0.06, 0.26, 0.02, 0.42, '#1e3a8a', '#1d4ed8'); b.box(-0.09, 0.26, 0.74, 0.18, 0.02, 0.18, '#f8fafc', '#f8fafc');
    return { w: 1.6, d: 1.0, h: 1.2, parts: [...b.parts, makeRodPart([0.62, 0.4, 0.06], [0.62, 0.4, 0.9], 0.014, '#475569'), makeBoxPart(0.62, 0.395, 0.74, 0.18, 0.01, 0.12, '#2563eb', '#2563eb')] };
  },
  gymnase() {   /* une grande halle sous une voûte bleue */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.75, -0.5, 0, 1.5, 1.0, 0.5, '#e2e8f0', '#94a3b8');
    [-0.5, 0.5].forEach(x => b.frontWin(x, 0.5, 0.2, 0.26, 0.2, null, false)); b.box(-0.14, 0.5, 0, 0.28, 0.02, 0.36, '#b91c1c', '#dc2626');
    return { w: 1.5, d: 1.0, h: 0.95, parts: [...b.parts, makeVaultPart(0, 0, 0.5, 1.5, 0.5, 0.42, 12, '#2563eb', { endCol: '#e2e8f0' })] };
  },
  terrainsport() {   /* un terrain de basket clos : sol orange, lignes blanches, deux paniers */
    const P = [makeBoxPart(-0.8, -0.5, 0, 1.6, 1.0, 0.02, '#c2410c', '#ea580c'), makeBoxPart(-0.012, -0.44, 0.02, 0.024, 0.88, 0.004, '#f8fafc', '#f8fafc'), makeCylPart(0, 0, 0.02, 0.16, 0.004, 14, '#f8fafc', '#fb923c')];
    for (const s of [-1, 1]) P.push(makeRodPart([s * 0.74, 0, 0.02], [s * 0.74, 0, 0.52], 0.02, '#334155'), makeBoxPart(s * 0.7 - 0.012, -0.11, 0.42, 0.024, 0.22, 0.16, '#f8fafc', '#f8fafc'), makeCylPart(s * 0.63, 0, 0.44, 0.05, 0.012, 10, '#dc2626', '#dc2626'));
    return { w: 1.6, d: 1.0, h: 0.6, parts: P };
  },
  secours() {   /* le poste de secours : une cabine sur pilotis, toit rouge et fanion */
    const P = [makeBoxPart(-0.3, -0.3, 0.5, 0.6, 0.6, 0.05, '#f8fafc', '#e2e8f0', { includeBottom: true }), makeBoxPart(-0.24, -0.24, 0.55, 0.48, 0.42, 0.36, '#f8fafc', '#f8fafc'),
      makePyramid(0, -0.03, 0.91, 0.3, 0.27, 0.2, '#dc2626'), makeRodPart([0, -0.03, 1.1], [0, -0.03, 1.42], 0.012, '#475569'), makeBoxPart(0, -0.035, 1.3, 0.16, 0.01, 0.1, '#16a34a', '#16a34a'),
      makeRotZBox(0, 0.42, 0.24, 0.16, 0.34, 0.04, 0, '#e2e8f0', '#e2e8f0')];
    for (const [x, y] of [[-0.26, -0.26], [0.26, -0.26], [-0.26, 0.26], [0.26, 0.26]]) P.push(makeRodPart([x, y, 0], [x, y, 0.5], 0.022, '#92400e'));
    return { w: 0.7, d: 0.7, h: 1.4, parts: P };
  },
  paillote() {   /* un bar de plage rond sous un toit de paille */
    const P = [makeCylPart(0, 0, 0, 0.44, 0.34, 12, '#b45309', '#fde68a'), makeCylPart(0, 0, 0.34, 0.05, 0.4, 6, '#92400e', '#92400e'), makeConePart(0, 0, 0.66, 0.74, 0.42, 14, '#eab308')];
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; P.push(makeRodPart([Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], [Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0.72], 0.016, '#92400e')); }
    return { w: 1.1, d: 1.1, round: 0.55, h: 1.1, parts: P };
  },
  parasols() {   /* un coin de plage : sable, trois parasols et leurs serviettes */
    const P = [makeBoxPart(-0.75, -0.5, 0, 1.5, 1.0, 0.02, '#fde68a', '#fde68a')];
    [[-0.45, -0.15, '#dc2626', '#38bdf8'], [0.05, 0.18, '#2563eb', '#fde047'], [0.5, -0.2, '#f97316', '#a7f3d0']].forEach(([x, y, col, towel]) => {
      P.push(makeRodPart([x, y, 0.02], [x, y, 0.5], 0.012, '#f8fafc'), makeConePart(x, y, 0.42, 0.26, 0.13, 10, col), makeBoxPart(x + 0.06, y - 0.2, 0.02, 0.14, 0.3, 0.008, towel, towel));
    });
    return { w: 1.5, d: 1.0, h: 0.6, parts: P };
  },
  chalet() {   /* soubassement de pierre, étage de bois, grand toit enneigé */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.6, -0.45, 0, 1.2, 0.9, 0.3, '#a8a29e', '#a8a29e'); b.box(-0.6, -0.45, 0.3, 1.2, 0.9, 0.38, '#92400e', '#78350f');
    b.gable(-0.6, -0.45, 0.68, 1.2, 0.9, 0.44, 0.13, 0.07, '#f8fafc', '#92400e');
    [-0.36, 0.36].forEach(x => b.frontWin(x, 0.45, 0.36, 0.2, 0.2, '#b91c1c', true)); b.box(-0.1, 0.45, 0, 0.2, 0.02, 0.3, '#451a03', '#78350f');
    b.box(0.3, -0.2, 0.9, 0.12, 0.12, 0.3, '#a8a29e', '#f8fafc');
    return { w: 1.2, d: 0.9, h: 1.2, parts: b.parts };
  },
  sommet() {   /* un pic rocheux à deux pointes, coiffé de neige */
    return { w: 1.72, d: 1.72, round: 0.86, h: 2.2, parts: [makeConePart(0, 0, 0, 0.85, 2.2, 7, '#78716c'), makeConePart(0, 0, 1.4, 0.33, 0.82, 7, '#f8fafc'),
      makeConePart(0.36, 0.3, 0, 0.46, 1.2, 6, '#8a817c'), makeConePart(0.36, 0.3, 0.78, 0.18, 0.44, 6, '#f8fafc'), makeConePart(-0.4, 0.34, 0, 0.3, 0.5, 5, '#6b635f')] };
  },
  telepherique() {   /* une gare de téléphérique : le bâtiment et son pylône, d'où part le câble (tendu par la ville) */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.5, -0.4, 0, 1.0, 0.8, 0.6, '#e2e8f0', '#64748b'); b.frontWin(-0.26, 0.4, 0.24, 0.22, 0.2, null, false); b.box(0.1, 0.4, 0, 0.24, 0.02, 0.4, '#b91c1c', '#dc2626');
    return { w: 1.0, d: 0.8, h: 1.95, parts: [...b.parts, makeBoxPart(-0.06, -0.06, 0.6, 0.12, 0.12, 1.3, '#475569', '#475569'), makeBoxPart(-0.2, -0.04, 1.86, 0.4, 0.08, 0.06, '#334155', '#334155')] };
  },
  patinoire() {   /* la glace et sa rambarde basse */
    const P = [makeBoxPart(-0.75, -0.5, 0, 1.5, 1.0, 0.03, '#dbeafe', '#eff6ff')];
    for (const [x, y, w, d] of [[-0.75, -0.5, 1.5, 0.03], [-0.75, 0.47, 1.5, 0.03], [-0.75, -0.5, 0.03, 1.0], [0.72, -0.5, 0.03, 1.0]]) P.push(makeBoxPart(x, y, 0.03, w, d, 0.1, '#f8fafc', '#dc2626'));
    return { w: 1.5, d: 1.0, h: 0.5, parts: P };
  },
  donjon() {   /* le donjon : une grosse tour carrée crénelée, quatre tourelles d'angle à toit pointu, une bannière */
    const P = [makeBoxPart(-0.62, -0.62, 0, 1.24, 1.24, 1.25, '#a8a29e', '#8a817c'), makeBoxPart(-0.14, 0.62, 0, 0.28, 0.02, 0.44, '#451a03', '#451a03'), makeBoxPart(-0.06, 0.62, 0.7, 0.12, 0.02, 0.22, '#1f2937', '#1f2937')];
    for (let i = 0; i < 5; i++) for (const y of [-0.62, 0.52]) P.push(makeBoxPart(-0.58 + i * 0.265, y, 1.25, 0.1, 0.1, 0.12, '#a8a29e', '#8a817c'), makeBoxPart(y, -0.58 + i * 0.265, 1.25, 0.1, 0.1, 0.12, '#a8a29e', '#8a817c'));
    for (const [x, y] of [[-0.62, -0.62], [0.62, -0.62], [-0.62, 0.62], [0.62, 0.62]]) P.push(makeCylPart(x, y, 0, 0.17, 1.5, 10, '#b5aea9', '#8a817c'), makeConePart(x, y, 1.5, 0.22, 0.38, 10, '#1e3a8a'));
    P.push(makeRodPart([0, 0, 1.25], [0, 0, 1.95], 0.014, '#334155'), makeBoxPart(0, -0.005, 1.74, 0.24, 0.01, 0.16, '#dc2626', '#dc2626'));
    return { w: 1.62, d: 1.62, h: 1.95, parts: P };
  },
  tourronde() {   /* une tour de rempart : ronde, couronnée d'un chemin de ronde, toit rouge */
    return { w: 0.9, d: 0.9, round: 0.44, h: 1.75, parts: [makeCylPart(0, 0, 0, 0.36, 1.1, 12, '#b5aea9', '#8a817c'), makeCylPart(0, 0, 1.1, 0.43, 0.14, 12, '#a8a29e', '#8a817c', { closeBottom: true }),
      makeConePart(0, 0, 1.24, 0.42, 0.5, 12, '#b91c1c'), makeBoxPart(-0.05, 0.35, 0.5, 0.1, 0.02, 0.2, '#1f2937', '#1f2937')] };
  },
  rempart() {   /* un pan de muraille crénelée, percé d'une porte en son milieu */
    const P = [makeBoxPart(-0.8, -0.15, 0, 1.6, 0.3, 0.7, '#a8a29e', '#8a817c'), makeBoxPart(-0.16, 0.15, 0, 0.32, 0.02, 0.46, '#451a03', '#451a03')];
    for (let i = 0; i < 7; i++) P.push(makeBoxPart(-0.78 + i * 0.245, -0.15, 0.7, 0.1, 0.3, 0.12, '#a8a29e', '#8a817c'));
    return { w: 1.6, d: 0.32, h: 0.85, parts: P };
  },
  ecurie() {   /* les écuries : un long bâtiment de bois sous un toit de chaume, trois stalles ouvertes */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.75, -0.4, 0, 1.5, 0.8, 0.5, '#92400e', '#78350f'); b.gable(-0.75, -0.4, 0.5, 1.5, 0.8, 0.34, 0.1, 0.06, '#ca8a04', '#92400e');
    [-0.5, 0, 0.5].forEach(x => b.box(x - 0.17, 0.4, 0, 0.34, 0.02, 0.38, '#292524', '#292524'));
    return { w: 1.5, d: 0.8, h: 0.9, parts: b.parts };
  },
  forge() {   /* la forge : murs de pierre, grande cheminée rougeoyante, enclume devant */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.55, -0.45, 0, 1.1, 0.8, 0.6, '#78716c', '#57534e'); b.gable(-0.55, -0.45, 0.6, 1.1, 0.8, 0.32, 0.08, 0.05, '#44403c', '#78716c');
    b.box(-0.2, 0.35, 0, 0.4, 0.02, 0.4, '#292524', '#292524'); b.box(-0.12, 0.36, 0.04, 0.24, 0.02, 0.16, '#f97316', '#fdba74');
    b.box(0.28, -0.3, 0.6, 0.2, 0.2, 0.6, '#57534e', '#f97316'); b.box(-0.5, 0.42, 0, 0.2, 0.1, 0.16, '#1f2937', '#334155');
    return { w: 1.1, d: 1.0, h: 1.2, parts: b.parts };
  },
  lice() {   /* la lice du tournoi : une piste de sable, la barrière centrale et quatre oriflammes */
    const P = [makeBoxPart(-0.8, -0.5, 0, 1.6, 1.0, 0.02, '#e7c98a', '#f0d9a4'), makeBoxPart(-0.6, -0.02, 0.02, 1.2, 0.04, 0.16, '#92400e', '#78350f')];
    [[-0.76, -0.46, '#dc2626'], [0.76, -0.46, '#2563eb'], [-0.76, 0.46, '#facc15'], [0.76, 0.46, '#16a34a']].forEach(([x, y, col]) => P.push(makeRodPart([x, y, 0], [x, y, 0.6], 0.014, '#475569'), makeBoxPart(x - (x > 0 ? 0.16 : 0), y - 0.005, 0.44, 0.16, 0.01, 0.14, col, col)));
    return { w: 1.6, d: 1.0, h: 0.6, parts: P };
  },
  atelier() {   /* un garage : deux grandes portes d'atelier, un bandeau rouge, une enseigne sur le toit */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.75, -0.45, 0, 1.5, 0.9, 0.62, '#e5e7eb', '#9ca3af'); b.box(-0.77, -0.47, 0.62, 1.54, 0.94, 0.1, '#b91c1c', '#991b1b');
    [-0.38, 0.38].forEach(x => { b.box(x - 0.27, 0.45, 0, 0.54, 0.02, 0.46, '#334155', '#334155'); for (let k = 1; k < 4; k++) b.box(x - 0.27, 0.455, k * 0.115, 0.54, 0.02, 0.012, '#64748b', '#64748b'); });
    b.box(-0.3, -0.05, 0.72, 0.6, 0.06, 0.2, '#facc15', '#facc15');
    return { w: 1.5, d: 0.9, h: 0.95, parts: b.parts };
  },
  stationservice() {   /* la station-service : un auvent sur deux poteaux, deux pompes, la petite boutique */
    const P = [makeBoxPart(-0.75, -0.5, 0, 1.5, 1.0, 0.02, '#9ca3af', '#aab2bc'), makeBoxPart(-0.7, -0.1, 0.62, 1.0, 0.56, 0.07, '#f8fafc', '#dc2626', { includeBottom: true }),
      makeBoxPart(0.36, -0.46, 0.02, 0.36, 0.5, 0.46, '#f8fafc', '#dc2626'), makeBoxPart(0.36, 0.04, 0.14, 0.02, 0.2, 0.22, '#93c5fd', '#93c5fd')];
    for (const x of [-0.58, 0.18]) P.push(makeRodPart([x, 0.18, 0.02], [x, 0.18, 0.62], 0.03, '#475569'));
    for (const x of [-0.36, -0.06]) P.push(makeBoxPart(x - 0.06, 0.12, 0.02, 0.12, 0.12, 0.3, '#facc15', '#1f2937'), makeBoxPart(x - 0.04, 0.24, 0.2, 0.08, 0.01, 0.08, '#1f2937', '#1f2937'));
    return { w: 1.5, d: 1.0, h: 0.75, parts: P };
  },
  lavage() {   /* la station de lavage : un portique, deux grands rouleaux bleus, le sol mouillé */
    const P = [makeBoxPart(-0.6, -0.5, 0, 1.2, 1.0, 0.02, '#93c5fd', '#bfdbfe')];
    for (const x of [-0.5, 0.5]) P.push(makeBoxPart(x - 0.05, -0.3, 0.02, 0.1, 0.6, 0.7, '#f8fafc', '#e2e8f0'), makeCylPart(x * 0.62, 0, 0.02, 0.1, 0.6, 10, '#2563eb', '#1d4ed8'));
    P.push(makeBoxPart(-0.55, -0.3, 0.72, 1.1, 0.6, 0.08, '#0ea5e9', '#0284c7', { includeBottom: true }));
    return { w: 1.2, d: 1.0, h: 0.85, parts: P };
  },
  casse() {   /* la casse : des carcasses empilées derrière une palissade, une pile de pneus */
    const P = [makeBoxPart(-0.7, -0.5, 0, 1.4, 1.0, 0.02, '#a8a29e', '#b8b2ad')];
    [[-0.3, -0.1, 0.02, '#dc2626'], [-0.28, -0.08, 0.22, '#2563eb'], [-0.3, -0.12, 0.42, '#facc15'], [0.3, 0.1, 0.02, '#16a34a'], [0.32, 0.08, 0.22, '#f97316']].forEach(([x, y, z, col]) => P.push(makeBoxPart(x - 0.24, y - 0.13, z, 0.48, 0.26, 0.12, col, col), makeBoxPart(x - 0.12, y - 0.11, z + 0.12, 0.26, 0.22, 0.08, '#cbd5e1', col)));
    for (let k = 0; k < 4; k++) P.push(makeCylPart(0.42, -0.32, 0.02 + k * 0.07, 0.11, 0.07, 10, '#1f2937', '#111827'));
    for (const [x, y, w, d] of [[-0.7, -0.5, 1.4, 0.03], [-0.7, -0.5, 0.03, 1.0], [0.67, -0.5, 0.03, 1.0]]) P.push(makeBoxPart(x, y, 0.02, w, d, 0.3, '#78350f', '#92400e'));
    return { w: 1.4, d: 1.0, h: 0.7, parts: P };
  },
  galerie() {   /* la galerie marchande : un grand hall sous une verrière, l'entrée vitrée et l'enseigne */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.8, -0.6, 0, 1.6, 1.2, 0.66, '#f1f5f9', '#cbd5e1'); b.box(-0.82, -0.62, 0.66, 1.64, 1.24, 0.06, '#7c3aed', '#6d28d9');
    b.box(-0.3, 0.6, 0, 0.6, 0.02, 0.44, '#93c5fd', '#bae6fd'); b.box(-0.01, 0.605, 0, 0.02, 0.02, 0.44, '#f8fafc', '#f8fafc');
    [-0.58, 0.58].forEach(x => b.frontWin(x, 0.6, 0.18, 0.3, 0.3, null, false)); b.box(-0.36, 0.6, 0.5, 0.72, 0.03, 0.14, '#facc15', '#facc15');
    return { w: 1.6, d: 1.2, h: 1.1, parts: [...b.parts, makeVaultPart(0, 0, 0.72, 1.3, 0.4, 0.34, 12, '#bae6fd', { alpha: 0.6, endCol: '#7dd3fc', endAlpha: 0.5 })] };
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
