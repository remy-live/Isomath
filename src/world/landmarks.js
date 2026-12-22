/* --- monuments : centrés à l'origine, façade vers +Y --- */
import { TAU } from '../core/util.js';
import { makeArcBlockPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeGroupPart, makeLocalBuilder, makePyramid, makeRodPart, makeRotZBox, makeThickGableRoof, makeVaultPart } from '../geom/primitives.js';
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
    const P = [makeBoxPart(-0.8, -0.5, 0, 1.6, 1.0, 0.02, '#c2410c', '#ea580c'), makeBoxPart(-0.012, -0.44, 0.02, 0.024, 0.88, 0.004, '#f8fafc', '#f8fafc'), makeCylPart(0, 0, 0.02, 0.16, 0.003, 14, '#f8fafc', '#fb923c')];   /* le rond central reste sous la ligne médiane (0,004) : pas dans le même plan */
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
  enclos() {   /* un enclos de zoo : sol de terre, clôture basse tout autour, un rocher et un abreuvoir dans les coins (le milieu reste libre pour les animaux) */
    const P = [makeBoxPart(-0.75, -0.6, 0, 1.5, 1.2, 0.02, '#d9c79a', '#e4d4a8'), makeBoxPart(0.42, 0.3, 0.02, 0.24, 0.2, 0.16, '#78716c', '#a8a29e'), makeBoxPart(-0.66, -0.52, 0.02, 0.26, 0.14, 0.06, '#57534e', '#38bdf8')];
    for (let i = 0; i <= 6; i++) for (const y of [-0.6, 0.6]) P.push(makeBoxPart(-0.75 + i * 0.245, y - 0.015, 0.02, 0.03, 0.03, 0.2, '#92400e', '#78350f'));
    for (let i = 1; i < 5; i++) for (const x of [-0.75, 0.72]) P.push(makeBoxPart(x, -0.6 + i * 0.24 - 0.015, 0.02, 0.03, 0.03, 0.2, '#92400e', '#78350f'));
    for (const z of [0.1, 0.18]) { for (const y of [-0.605, 0.595]) P.push(makeBoxPart(-0.75, y, z, 1.5, 0.012, 0.02, '#b45309', '#b45309', { includeBottom: true })); for (const x of [-0.745, 0.735]) P.push(makeBoxPart(x, -0.6, z, 0.012, 1.2, 0.02, '#b45309', '#b45309', { includeBottom: true })); }
    return { w: 1.5, d: 1.2, h: 0.6, parts: P };
  },
  voliere() {   /* la volière : un grand dôme grillagé sur un muret, un arbre mort au milieu pour les oiseaux */
    return { w: 1.4, d: 1.4, round: 0.7, h: 1.3, parts: [makeCylPart(0, 0, 0, 0.7, 0.14, 16, '#a8a29e', '#86efac'), makeCylPart(0, 0, 0.14, 0.035, 0.6, 6, '#78350f', '#78350f'),
      makeRodPart([0, 0, 0.55], [0.3, 0.1, 0.8], 0.014, '#78350f'), makeRodPart([0, 0, 0.45], [-0.26, -0.14, 0.7], 0.014, '#78350f'),
      makeBoxPart(0.26, 0.07, 0.8, 0.08, 0.05, 0.06, '#dc2626', '#facc15'), makeBoxPart(-0.3, -0.17, 0.7, 0.08, 0.05, 0.06, '#2563eb', '#facc15'),
      makeDomePart(0, 0, 0.14, 0.68, 0.68, 1.1, 14, 6, '#cbd5e1', { alpha: 0.32 })] };
  },
  bassin() {   /* la banquise : un bassin d'eau froide, des blocs de glace et un plongeoir de neige */
    const P = [makeBoxPart(-0.75, -0.55, 0, 1.5, 1.1, 0.1, '#e2e8f0', '#f8fafc'), makeBoxPart(-0.62, -0.42, 0.1, 1.24, 0.84, 0.004, '#38bdf8', '#7dd3fc'),
      makeBoxPart(0.3, 0.12, 0.1, 0.3, 0.26, 0.2, '#eff6ff', '#ffffff'), makeBoxPart(-0.58, -0.36, 0.1, 0.22, 0.2, 0.1, '#eff6ff', '#ffffff'), makeBoxPart(0.36, 0.16, 0.3, 0.16, 0.14, 0.14, '#eff6ff', '#ffffff')];
    return { w: 1.5, d: 1.1, h: 0.5, parts: P };
  },
  roulotte() {   /* une roulotte de cirque : caisse colorée, toit bombé, quatre roues, un petit escalier */
    const P = [makeBoxPart(-0.5, -0.24, 0.14, 1.0, 0.48, 0.4, '#b91c1c', '#b91c1c', { includeBottom: true }), makeVaultPart(0, 0, 0.54, 1.06, 0.27, 0.14, 8, '#facc15', { endCol: '#facc15' }),
      makeBoxPart(-0.3, 0.24, 0.3, 0.2, 0.012, 0.16, '#bae6fd', '#bae6fd'), makeBoxPart(0.12, 0.24, 0.14, 0.18, 0.012, 0.34, '#1e3a8a', '#1e3a8a'), makeBoxPart(0.12, 0.25, 0, 0.18, 0.12, 0.07, '#92400e', '#92400e'),
      makeBoxPart(-0.5, -0.25, 0.44, 1.0, 0.5, 0.03, '#facc15', '#facc15', { includeBottom: true })];
    for (const x of [-0.32, 0.32]) for (const y of [-0.27, 0.23]) P.push(makeCylHorizY(x, y, 0.1, 0.1, 0.04, 10, '#1f2937', '#facc15'));
    return { w: 1.1, d: 0.6, h: 0.72, parts: P };
  },
  piste() {   /* la piste : un anneau rouge et blanc autour du sable (les chevaux y tournent) */
    const P = [makeCylPart(0, 0, 0, 0.72, 0.02, 20, '#e7c98a', '#f0d9a4')];
    for (let i = 0; i < 16; i++) { const col = i % 2 ? '#dc2626' : '#f8fafc'; P.push(makeArcBlockPart(0, 0, 0.665, 0.735, i / 16 * TAU, (i + 1) / 16 * TAU, 0.02, 0.1, col, col)); }   /* seize morceaux jointifs : rien ne se recouvre */
    P.push(makeCylPart(0, 0, 0.02, 0.1, 0.08, 10, '#1e3a8a', '#facc15'));
    return { w: 1.5, d: 1.5, round: 0.74, h: 0.5, parts: P };
  },
  trapeze() {   /* le portique du trapèze : deux mâts haubanés, la barre du haut et le filet (le trapèze lui-même se balance) */
    const P = [makeBoxPart(-0.7, -0.3, 0.24, 1.4, 0.6, 0.012, '#f8fafc', '#f8fafc', { includeBottom: true, alpha: 0.55 }), makeRodPart([-0.7, 0, 1.3], [0.7, 0, 1.3], 0.018, '#475569')];
    for (const x of [-0.7, 0.7]) { P.push(makeRodPart([x, 0, 0], [x, 0, 1.36], 0.028, '#dc2626'), makeConePart(x, 0, 1.36, 0.05, 0.1, 6, '#facc15')); for (const y of [-0.3, 0.3]) P.push(makeRodPart([x, y, 0], [x, y, 0.25], 0.012, '#475569')); }
    return { w: 1.5, d: 0.7, h: 1.5, parts: P };
  },
  canon() {   /* le canon de l'homme-canon, pointé vers une cible */
    const P = [makeCylHorizY(-0.2, -0.16, 0.14, 0.14, 0.06, 10, '#7c2d12', '#facc15'), makeCylHorizY(-0.2, 0.1, 0.14, 0.14, 0.06, 10, '#7c2d12', '#facc15'), makeRodPart([-0.3, 0, 0.2], [0.26, 0, 0.5], 0.09, '#1f2937'),
      makeRodPart([0.6, 0, 0], [0.6, 0, 0.5], 0.016, '#475569'), makeCylHorizX(0.59, 0, 0.5, 0.2, 0.03, 12, '#f8fafc', '#dc2626')];
    return { w: 1.4, d: 0.6, h: 0.7, parts: P };
  },
  cage() {   /* la ménagerie : une roulotte-cage à barreaux dorés, un fauve endormi dedans */
    const P = [makeBoxPart(-0.5, -0.25, 0.14, 1.0, 0.5, 0.05, '#1e3a8a', '#1e3a8a', { includeBottom: true }), makeBoxPart(-0.52, -0.27, 0.6, 1.04, 0.54, 0.07, '#b91c1c', '#facc15', { includeBottom: true }), makeBoxPart(-0.2, -0.1, 0.19, 0.36, 0.2, 0.13, '#d97706', '#d97706'), makeBoxPart(0.12, -0.07, 0.2, 0.12, 0.14, 0.14, '#92400e', '#92400e')];
    for (let i = 0; i <= 8; i++) for (const y of [-0.24, 0.24]) P.push(makeRodPart([-0.48 + i * 0.12, y, 0.19], [-0.48 + i * 0.12, y, 0.6], 0.008, '#facc15'));
    for (const x of [-0.32, 0.32]) for (const y of [-0.28, 0.24]) P.push(makeCylHorizY(x, y, 0.1, 0.1, 0.04, 10, '#1f2937', '#facc15'));
    return { w: 1.1, d: 0.62, h: 0.7, parts: P };
  },
  montagnesrusses() {   /* le Grand Huit : une voie ovale sur ses pylônes, haute d'un côté (le train roule dessus) */
    const P = [makeBoxPart(-0.8, -0.55, 0, 1.6, 1.1, 0.02, '#cbd5e1', '#e2e8f0')], pos = s => [Math.cos(s) * 0.66, Math.sin(s) * 0.42, 0.4 + 0.34 * Math.cos(s)];
    for (let i = 0; i < 24; i++) { const a = pos(i / 24 * TAU), b = pos((i + 1) / 24 * TAU); P.push(makeRodPart(a, b, 0.016, '#dc2626')); if (i % 3 === 0) P.push(makeRodPart([a[0], a[1], 0.02], a, 0.012, '#f8fafc')); }
    return { w: 1.6, d: 1.1, h: 0.95, parts: P };
  },
  bateaupirate() {   /* le portique du bateau pirate : deux grands A (la coque se balance entre eux) */
    const P = [makeBoxPart(-0.7, -0.4, 0, 1.4, 0.8, 0.02, '#cbd5e1', '#e2e8f0')];
    for (const y of [-0.3, 0.3]) P.push(makeRodPart([-0.5, y, 0.02], [0, y, 1.08], 0.03, '#1e3a8a'), makeRodPart([0.5, y, 0.02], [0, y, 1.08], 0.03, '#1e3a8a'));
    P.push(makeRodPart([0, -0.32, 1.06], [0, 0.32, 1.06], 0.03, '#facc15'));
    return { w: 1.4, d: 0.8, h: 1.15, parts: P };
  },
  tourchute() {   /* la tour de chute : un socle, un mât très haut, une couronne au sommet (la nacelle monte et tombe) */
    return { w: 0.9, d: 0.9, round: 0.42, h: 2.4, parts: [makeCylPart(0, 0, 0, 0.42, 0.12, 12, '#475569', '#64748b'), makeCylPart(0, 0, 0.12, 0.09, 2.1, 8, '#f8fafc', '#f8fafc'),
      makeCylPart(0, 0, 2.2, 0.2, 0.1, 10, '#dc2626', '#facc15', { closeBottom: true }), makeConePart(0, 0, 2.3, 0.14, 0.18, 8, '#facc15')] };
  },
  tasses() {   /* le manège des tasses : le plateau et sa théière centrale (les tasses tournent dessus) */
    return { w: 1.4, d: 1.4, round: 0.7, h: 0.6, parts: [makeCylPart(0, 0, 0, 0.7, 0.1, 18, '#7c3aed', '#ede9fe'), makeCylPart(0, 0, 0.1, 0.14, 0.24, 10, '#f8fafc', '#f472b6'), makeConePart(0, 0, 0.34, 0.12, 0.12, 10, '#f472b6')] };
  },
  stationmetro() {   /* une station : le quai carrelé, le mur de faïence, la voûte, le grand « M », un banc */
    const P = [makeBoxPart(-0.8, -0.5, 0, 1.6, 1.0, 0.08, '#e2e8f0', '#f1f5f9'), makeBoxPart(-0.8, -0.5, 0.08, 1.6, 0.1, 0.62, '#f8fafc', '#cbd5e1'), makeBoxPart(-0.8, -0.4, 0.3, 1.6, 0.012, 0.08, '#2563eb', '#2563eb'),
      makeBoxPart(-0.8, 0.44, 0.08, 1.6, 0.06, 0.012, '#facc15', '#facc15'), makeBoxPart(-0.3, 0.1, 0.08, 0.6, 0.16, 0.12, '#475569', '#64748b'),
      makeRodPart([0.6, 0.3, 0.08], [0.6, 0.3, 0.86], 0.018, '#1f2937'), makeCylHorizY(0.6, 0.29, 0.92, 0.13, 0.04, 12, '#facc15', '#1d4ed8'),
      makeVaultPart(0, -0.2, 0.7, 1.6, 0.34, 0.2, 8, '#94a3b8', { endCol: '#cbd5e1' })];
    return { w: 1.6, d: 1.0, h: 1.1, parts: P };
  },
  guichet() {   /* le guichet : une cabine vitrée et ses deux portillons */
    const P = [makeBoxPart(-0.3, -0.3, 0, 0.6, 0.5, 0.5, '#1e3a8a', '#1e40af'), makeBoxPart(-0.26, 0.2, 0.5, 0.52, 0.012, 0.3, '#bae6fd', '#bae6fd'), makeBoxPart(-0.32, -0.32, 0.8, 0.64, 0.54, 0.06, '#facc15', '#facc15', { includeBottom: true })];
    for (const x of [-0.26, 0.26]) P.push(makeRodPart([x, 0.2, 0.5], [x, 0.2, 0.8], 0.016, '#1e3a8a'), makeRodPart([x, -0.28, 0.5], [x, -0.28, 0.8], 0.016, '#1e3a8a'));
    for (const x of [0.5, 0.68]) P.push(makeBoxPart(x, -0.1, 0, 0.06, 0.4, 0.34, '#94a3b8', '#dc2626'));
    return { w: 1.5, d: 0.7, h: 0.9, parts: P };
  },
  planmetro() {   /* le plan du réseau : un grand panneau sur deux pieds, quatre lignes de couleur */
    const P = [makeBoxPart(-0.5, -0.03, 0.3, 1.0, 0.06, 0.62, '#f8fafc', '#1f2937')];
    for (const x of [-0.42, 0.42]) P.push(makeRodPart([x, 0, 0], [x, 0, 0.3], 0.02, '#1f2937'));
    [['#dc2626', 0.78], ['#2563eb', 0.66], ['#16a34a', 0.54], ['#facc15', 0.42]].forEach(([col, z], i) => P.push(makeBoxPart(-0.42, 0.03, z, 0.84 - i * 0.12, 0.008, 0.035, col, col), makeBoxPart(-0.2 + i * 0.14, 0.034, z - 0.012, 0.05, 0.008, 0.06, '#1f2937', '#1f2937')));
    return { w: 1.0, d: 0.3, h: 0.95, parts: P };
  },
  escaliermetro() {   /* la bouche du métro : un escalier qui monte vers la lumière du jour, sous un auvent */
    const P = [makeBoxPart(-0.5, -0.5, 0, 1.0, 1.0, 0.02, '#94a3b8', '#a8b3c2')];
    for (let k = 0; k < 6; k++) P.push(makeBoxPart(-0.3, 0.3 - k * 0.13, 0, 0.6, 0.13, 0.08 + k * 0.1, '#cbd5e1', '#e2e8f0'));
    P.push(makeBoxPart(-0.34, -0.5, 0, 0.68, 0.12, 1.0, '#fef9c3', '#fde047'), makeBoxPart(-0.4, -0.5, 1.0, 0.8, 0.9, 0.06, '#16a34a', '#15803d', { includeBottom: true }));
    for (const x of [-0.36, 0.36]) P.push(makeRodPart([x, 0.36, 0.02], [x, 0.36, 1.0], 0.016, '#15803d'), makeBoxPart(x - 0.02, -0.4, 0, 0.04, 0.76, 0.5, '#15803d', '#15803d'));
    return { w: 1.0, d: 1.0, h: 1.1, parts: P };
  },
  piliers() {   /* une salle des pas perdus : quatre piliers carrelés, un luminaire au plafond de chacun, un banc au milieu */
    const P = [makeBoxPart(-0.7, -0.5, 0, 1.4, 1.0, 0.015, '#64748b', '#737f90'), makeBoxPart(-0.3, -0.08, 0.015, 0.6, 0.16, 0.12, '#475569', '#94a3b8')];
    for (const [x, y] of [[-0.55, -0.36], [0.55, -0.36], [-0.55, 0.36], [0.55, 0.36]]) P.push(makeBoxPart(x - 0.07, y - 0.07, 0.015, 0.14, 0.14, 0.7, '#e2e8f0', '#f8fafc'), makeBoxPart(x - 0.07, y - 0.07, 0.2, 0.142, 0.142, 0.05, '#2563eb', '#2563eb'), makeBoxPart(x - 0.1, y - 0.1, 0.715, 0.2, 0.2, 0.05, '#fef08a', '#fde047'));
    return { w: 1.4, d: 1.0, h: 0.8, parts: P };
  },
  depot() {   /* le dépôt : un hangar ouvert, une rame à l'arrêt sur sa voie */
    const P = [makeBoxPart(-0.8, -0.5, 0, 1.6, 1.0, 0.02, '#475569', '#525d6c'), makeBoxPart(-0.8, -0.5, 0.02, 1.6, 0.08, 0.7, '#64748b', '#475569'), makeBoxPart(-0.8, -0.5, 0.72, 1.6, 0.9, 0.06, '#334155', '#1f2937', { includeBottom: true }),
      makeBoxPart(-0.6, -0.2, 0.08, 1.2, 0.36, 0.34, '#16a34a', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.56, 0.16, 0.24, 1.12, 0.012, 0.12, '#bae6fd', '#bae6fd')];
    for (const x of [-0.76, 0.76]) P.push(makeRodPart([x, 0.36, 0.02], [x, 0.36, 0.72], 0.02, '#334155'));
    for (const y of [-0.12, 0.08]) P.push(makeBoxPart(-0.8, y, 0.02, 1.6, 0.02, 0.02, '#94a3b8', '#cbd5e1'));
    return { w: 1.6, d: 1.0, h: 0.8, parts: P };
  },
  temple() {   /* le temple perdu : une pyramide à cinq degrés, un escalier sur la façade, un sanctuaire au sommet */
    const P = [];
    for (let k = 0; k < 5; k++) { const h = 0.78 - k * 0.13; P.push(makeBoxPart(-h, -h, k * 0.2, 2 * h, 2 * h, 0.2, k % 2 ? '#a8a29e' : '#b8b2ad', '#c4beb8')); }
    for (let k = 0; k < 10; k++) P.push(makeBoxPart(-0.13, 0.78 - k * 0.065, k * 0.1, 0.26, 0.07, 0.104, '#e7e5e4', '#f5f5f4'));   /* chaque marche dépasse d'un cheveu : jamais dans le plan d'un degré de la pyramide */
    P.push(makeBoxPart(-0.16, -0.16, 1.0, 0.32, 0.32, 0.22, '#78716c', '#facc15'), makeBoxPart(-0.06, 0.16, 1.0, 0.12, 0.012, 0.16, '#1c1917', '#1c1917'));
    return { w: 1.6, d: 1.6, h: 1.3, parts: P };
  },
  cabanearbre() {   /* la cabane dans l'arbre : un gros tronc, une plate-forme, la cabane et son échelle */
    const P = [makeCylPart(0, 0, 0, 0.14, 0.9, 8, '#78350f', '#78350f'), makeCylPart(0, 0, 0.6, 0.5, 0.05, 10, '#92400e', '#b45309', { closeBottom: true }), makeBoxPart(-0.26, -0.26, 0.65, 0.52, 0.46, 0.34, '#b45309', '#92400e'),
      makeConePart(0, -0.03, 0.99, 0.46, 0.3, 8, '#4d7c0f'), makeBoxPart(-0.06, 0.2, 0.65, 0.12, 0.012, 0.22, '#1c1917', '#1c1917'), makeDomePart(0, 0, 1.2, 0.6, 0.6, 0.4, 8, 4, '#3f9142')];
    for (const x of [0.36, 0.46]) P.push(makeRodPart([x, 0.3, 0], [x, 0.3, 0.62], 0.01, '#92400e'));
    for (let k = 1; k < 6; k++) P.push(makeRodPart([0.36, 0.3, k * 0.1], [0.46, 0.3, k * 0.1], 0.008, '#92400e'));
    return { w: 1.1, d: 1.1, round: 0.52, h: 1.6, parts: P };
  },
  cascade() {   /* la cascade : une falaise, l'eau qui tombe, le bassin à ses pieds */
    const P = [makeBoxPart(-0.7, -0.5, 0, 1.4, 0.5, 1.0, '#78716c', '#4d7c0f'), makeBoxPart(-0.5, -0.56, 0, 0.5, 0.2, 0.6, '#8a817c', '#4d7c0f'), makeBoxPart(-0.16, 0, 0, 0.32, 0.03, 1.0, '#7dd3fc', '#bae6fd'),
      makeBoxPart(-0.16, -0.2, 1.0, 0.32, 0.23, 0.01, '#7dd3fc', '#bae6fd'), makeBoxPart(-0.6, 0, 0, 1.2, 0.5, 0.03, '#38bdf8', '#7dd3fc'), makeBoxPart(-0.26, 0.02, 0.03, 0.52, 0.12, 0.06, '#e0f2fe', '#ffffff'),
      makeBoxPart(0.42, 0.2, 0, 0.2, 0.18, 0.14, '#a8a29e', '#a8a29e'), makeBoxPart(-0.64, 0.26, 0, 0.16, 0.16, 0.1, '#a8a29e', '#a8a29e')];
    return { w: 1.4, d: 1.0, h: 1.1, parts: P };
  },
  totem() {   /* un totem : quatre visages peints empilés, deux ailes en haut */
    const P = [makeCylPart(0, 0, 0, 0.3, 0.06, 10, '#a8a29e', '#a8a29e')];
    ['#dc2626', '#facc15', '#16a34a', '#2563eb'].forEach((col, k) => P.push(makeBoxPart(-0.14, -0.14, 0.06 + k * 0.3, 0.28, 0.28, 0.3, col, '#78350f'), makeBoxPart(-0.09, 0.14, 0.2 + k * 0.3, 0.06, 0.012, 0.06, '#f8fafc', '#f8fafc'), makeBoxPart(0.03, 0.14, 0.2 + k * 0.3, 0.06, 0.012, 0.06, '#f8fafc', '#f8fafc'), makeBoxPart(-0.07, 0.14, 0.1 + k * 0.3, 0.14, 0.012, 0.04, '#1c1917', '#1c1917')));
    P.push(makeBoxPart(-0.4, -0.03, 1.06, 0.8, 0.06, 0.14, '#b45309', '#92400e', { includeBottom: true }));
    return { w: 0.7, d: 0.7, round: 0.32, h: 1.4, parts: P };
  },
  campement() {   /* le campement des explorateurs : une grande tente, des caisses, un feu de camp */
    const P = [...makeThickGableRoof(-0.6, -0.4, 0, 0.9, 0.7, 0.5, 0, 0.03, '#a3b18a', '#8a9a72').parts, makeBoxPart(0.44, -0.3, 0, 0.2, 0.2, 0.18, '#b98a57', '#d6b98c'), makeBoxPart(0.5, -0.06, 0, 0.16, 0.16, 0.14, '#b98a57', '#d6b98c'),
      makeCylPart(0.44, 0.3, 0, 0.12, 0.03, 8, '#57534e', '#1c1917'), makeConePart(0.44, 0.3, 0.03, 0.07, 0.16, 6, '#f97316'), makeConePart(0.44, 0.3, 0.03, 0.04, 0.22, 5, '#facc15')];
    return { w: 1.4, d: 0.9, h: 0.6, parts: P };
  },
  hutte() {   /* une hutte ronde : murs de terre, grand toit de palmes */
    return { w: 1.0, d: 1.0, round: 0.48, h: 1.0, parts: [makeCylPart(0, 0, 0, 0.4, 0.4, 12, '#d6b98c', '#d6b98c'), makeConePart(0, 0, 0.4, 0.58, 0.56, 12, '#a16207'), makeBoxPart(-0.08, 0.38, 0, 0.16, 0.03, 0.3, '#451a03', '#451a03')] };
  },
  clairiere() {   /* une clairière : de l'herbe rase, deux rochers et une souche (les bêtes y tournent) */
    return { w: 1.5, d: 1.2, h: 0.4, parts: [makeBoxPart(-0.75, -0.6, 0, 1.5, 1.2, 0.015, '#a3c97a', '#b5d68c'), makeBoxPart(0.5, 0.36, 0.015, 0.2, 0.18, 0.14, '#78716c', '#a8a29e'), makeBoxPart(-0.7, -0.54, 0.015, 0.16, 0.14, 0.1, '#78716c', '#a8a29e'), makeCylPart(-0.6, 0.44, 0.015, 0.08, 0.1, 8, '#78350f', '#d6b98c')] };
  },
  usinebat() {   /* l'usine : un grand atelier au toit en dents de scie, deux cheminées */
    const b = makeLocalBuilder(0, 0, 0, 0);
    b.box(-0.8, -0.5, 0, 1.6, 1.0, 0.6, '#b45309', '#92400e'); [-0.5, 0, 0.5].forEach(x => b.frontWin(x, 0.5, 0.2, 0.28, 0.22, null, false)); b.box(-0.78, 0.5, 0, 0.2, 0.02, 0.4, '#334155', '#334155');
    const P = [...b.parts];
    for (let k = 0; k < 4; k++) P.push(...makeThickGableRoof(-0.8 + k * 0.4, -0.5, 0.6, 0.4, 1.0, 0.2, 0, 0.03, '#64748b', '#bae6fd').parts);
    for (const x of [-0.6, -0.3]) P.push(makeCylPart(x, -0.3, 0.6, 0.08, 0.9, 8, '#7c2d12', '#1c1917'), makeCylPart(x, -0.3, 1.36, 0.085, 0.08, 8, '#f8fafc', '#f8fafc'));
    return { w: 1.6, d: 1.0, h: 1.5, parts: P };
  },
  convoyeur() {   /* le tapis roulant : un long bâti sur pieds, le tapis noir, deux rouleaux (les caisses avancent dessus) */
    const P = [makeBoxPart(-0.8, -0.5, 0, 1.6, 1.0, 0.015, '#9ca3af', '#aab2bc'), makeBoxPart(-0.7, -0.14, 0.2, 1.4, 0.28, 0.06, '#475569', '#111827', { includeBottom: true }), makeBoxPart(-0.7, -0.16, 0.26, 1.4, 0.02, 0.05, '#facc15', '#facc15'), makeBoxPart(-0.7, 0.14, 0.26, 1.4, 0.02, 0.05, '#facc15', '#facc15')];
    for (const x of [-0.6, -0.2, 0.2, 0.6]) for (const y of [-0.12, 0.12]) P.push(makeRodPart([x, y, 0.015], [x, y, 0.2], 0.02, '#475569'));
    P.push(makeBoxPart(0.72, -0.3, 0.015, 0.06, 0.6, 0.5, '#f97316', '#f97316'), makeBoxPart(-0.78, -0.3, 0.015, 0.06, 0.6, 0.5, '#f97316', '#f97316'));
    return { w: 1.6, d: 1.0, h: 0.6, parts: P };
  },
  cuve() {   /* deux grandes cuves reliées par un tuyau, une échelle */
    const P = [makeBoxPart(-0.7, -0.45, 0, 1.4, 0.9, 0.04, '#9ca3af', '#aab2bc')];
    for (const x of [-0.34, 0.34]) P.push(makeCylPart(x, 0, 0.04, 0.3, 0.8, 14, '#e2e8f0', '#cbd5e1', { smooth: true }), makeCylPart(x, 0, 0.3, 0.305, 0.06, 14, '#2563eb', '#2563eb'), makeDomePart(x, 0, 0.84, 0.3, 0.3, 0.12, 12, 3, '#cbd5e1'));
    P.push(makeRodPart([-0.34, 0, 0.96], [0.34, 0, 0.96], 0.03, '#dc2626'), makeRodPart([0.66, 0, 0.04], [0.66, 0, 0.84], 0.012, '#475569'));
    return { w: 1.4, d: 0.9, h: 1.0, parts: P };
  },
  grue() {   /* la grue : un socle et un mât en treillis (la flèche tourne tout en haut) */
    const P = [makeBoxPart(-0.3, -0.3, 0, 0.6, 0.6, 0.1, '#475569', '#64748b'), makeBoxPart(-0.06, -0.06, 0.1, 0.12, 0.12, 1.4, '#facc15', '#eab308')];
    for (let k = 0; k < 6; k++) P.push(makeBoxPart(-0.065, -0.065, 0.2 + k * 0.22, 0.13, 0.13, 0.02, '#1f2937', '#1f2937'));
    return { w: 0.7, d: 0.7, h: 1.6, parts: P };
  },
  silo() {   /* trois silos à grain et leur passerelle */
    const P = [];
    for (const x of [-0.4, 0, 0.4]) P.push(makeCylPart(x, 0, 0, 0.19, 0.9, 12, '#d6d3d1', '#a8a29e', { smooth: true }), makeConePart(x, 0, 0.9, 0.2, 0.16, 12, '#78716c'));
    P.push(makeBoxPart(-0.6, 0.17, 0.6, 1.2, 0.08, 0.02, '#475569', '#475569', { includeBottom: true }));
    return { w: 1.3, d: 0.5, h: 1.1, parts: P };
  },
  robot() {   /* le poste du robot : un socle rayé jaune et noir, la colonne (le bras pivote dessus), une caisse à remplir */
    return { w: 1.2, d: 1.0, h: 0.7, parts: [makeBoxPart(-0.6, -0.5, 0, 1.2, 1.0, 0.02, '#1f2937', '#facc15'), makeCylPart(0, 0, 0.02, 0.16, 0.1, 10, '#475569', '#64748b'), makeCylPart(0, 0, 0.12, 0.07, 0.24, 8, '#f97316', '#f97316'),
      makeBoxPart(0.34, 0.2, 0.02, 0.2, 0.2, 0.16, '#b98a57', '#d6b98c'), makeBoxPart(-0.5, -0.4, 0.02, 0.2, 0.2, 0.16, '#b98a57', '#d6b98c')] };
  },
  module() {   /* un module d'habitation : un gros cylindre couché, hublots, deux sas aux bouts */
    const P = [makeBoxPart(-0.7, -0.3, 0, 1.4, 0.6, 0.08, '#475569', '#64748b'), makeCylHorizX(0, 0, 0.4, 0.34, 1.3, 14, '#e2e8f0', '#94a3b8', { smooth: true }), makeCylHorizX(0, 0, 0.4, 0.36, 0.1, 14, '#f97316', '#f97316')];
    for (const x of [-0.42, 0.42]) P.push(makeBoxPart(x - 0.07, 0.3, 0.34, 0.14, 0.05, 0.14, '#1e293b', '#38bdf8'));
    return { w: 1.4, d: 0.7, h: 0.8, parts: P };
  },
  coupole() {   /* la coupole d'observation : un dôme de verre, un télescope pointé vers le ciel */
    return { w: 1.2, d: 1.2, round: 0.6, h: 0.9, parts: [makeCylPart(0, 0, 0, 0.6, 0.16, 16, '#64748b', '#94a3b8'), makeRodPart([0, 0, 0.16], [0.2, 0.1, 0.56], 0.05, '#f8fafc'), makeCylPart(0, 0, 0.16, 0.08, 0.14, 8, '#475569', '#475569'),
      makeDomePart(0, 0, 0.16, 0.56, 0.56, 0.6, 14, 6, '#bae6fd', { alpha: 0.38 })] };
  },
  panneaux() {   /* un champ de panneaux solaires inclinés sur leurs pieds */
    const P = [makeBoxPart(-0.7, -0.5, 0, 1.4, 1.0, 0.02, '#334155', '#3f4a5e')];
    for (const y of [-0.3, 0.02, 0.34]) { P.push(makeRotZBox(0, y, 0.2, 1.24, 0.24, 0.025, 0, '#1d4ed8', '#3b82f6'), makeBoxPart(-0.62, y - 0.01, 0.225, 1.24, 0.02, 0.004, '#bfdbfe', '#bfdbfe')); for (const x of [-0.5, 0.5]) P.push(makeRodPart([x, y, 0.02], [x, y, 0.2], 0.014, '#94a3b8')); }
    return { w: 1.4, d: 1.0, h: 0.4, parts: P };
  },
  fusee() {   /* la fusée sur son pas de tir : le corps blanc, la coiffe rouge, trois ailerons, la tour de service */
    const P = [makeCylPart(0, 0, 0, 0.5, 0.08, 14, '#475569', '#64748b'), makeCylPart(0, 0, 0.2, 0.17, 1.2, 12, '#f8fafc', '#f8fafc', { smooth: true }), makeConePart(0, 0, 1.4, 0.17, 0.36, 12, '#dc2626'), makeCylPart(0, 0, 0.08, 0.12, 0.12, 10, '#1f2937', '#f97316'),
      makeCylPart(0, 0, 0.9, 0.175, 0.08, 12, '#dc2626', '#dc2626'), makeBoxPart(-0.42, -0.06, 0.08, 0.1, 0.12, 1.3, '#f97316', '#f97316'), makeBoxPart(-0.32, -0.03, 1.0, 0.16, 0.06, 0.04, '#f97316', '#f97316', { includeBottom: true })];
    for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.5; P.push(makeRotZBox(Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0.2, 0.16, 0.03, 0.3, a, '#dc2626', '#dc2626')); }
    return { w: 1.1, d: 1.1, round: 0.52, h: 1.8, parts: P };
  },
  sas() {   /* le sas d'entrée : un portail rond bordé d'orange, sa porte blindée, deux gyrophares */
    const P = [makeBoxPart(-0.6, -0.3, 0, 1.2, 0.6, 0.9, '#cbd5e1', '#94a3b8'), makeCylHorizY(0, 0.3, 0.42, 0.34, 0.04, 16, '#f97316', '#f97316'), makeCylHorizY(0, 0.31, 0.42, 0.28, 0.04, 16, '#475569', '#334155'), makeBoxPart(-0.02, 0.33, 0.16, 0.04, 0.012, 0.52, '#94a3b8', '#94a3b8')];
    for (const x of [-0.5, 0.5]) P.push(makeCylPart(x, 0.2, 0.9, 0.05, 0.07, 8, '#dc2626', '#fca5a5'));
    return { w: 1.2, d: 0.7, h: 1.0, parts: P };
  },
  antenne() {   /* l'antenne : un socle et un mât (la parabole tourne au sommet) */
    return { w: 0.9, d: 0.9, round: 0.4, h: 1.3, parts: [makeCylPart(0, 0, 0, 0.4, 0.1, 12, '#475569', '#64748b'), makeCylPart(0, 0, 0.1, 0.06, 0.9, 8, '#e2e8f0', '#e2e8f0'), makeCylPart(0, 0, 0.5, 0.09, 0.06, 8, '#f97316', '#f97316')] };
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
