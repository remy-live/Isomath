/* Ce qui bouge dans les villes : manèges, attractions, numéros de cirque, animaux des enclos.
   Chaque fonction ajoute à la ville une pièce animée (C.anim : des parts et une fonction du temps qui donne leur matrice).
   Les pièces tournent, se balancent ou montent au-dessus de l'emprise du repère qui les porte : elles n'ont pas de collision propre. */
import { M4 } from '../core/math3d.js';
import { adjustHex, angDiff, TAU } from '../core/util.js';
import { W } from '../game/world.js';
import { finalizePart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeRodPart } from '../geom/primitives.js';

const at = (p, z, R) => M4.mul(M4.T(p.x, p.y, z), R);

/* la Grande Roue : douze rayons, douze nacelles, autour de son axe horizontal (repère « granderoue ») */
export function animWheel(C, p) {
  const parts = [], R = 0.98;
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU, b = (i + 1) / 12 * TAU, u = [Math.cos(a) * R, 0, Math.sin(a) * R], v = [Math.cos(b) * R, 0, Math.sin(b) * R];
    for (const y of [-0.09, 0.09]) parts.push(makeRodPart([u[0], y, u[2]], [v[0], y, v[2]], 0.022, '#f8fafc'), makeRodPart([0, y, 0], [u[0], y, u[2]], 0.014, '#cbd5e1'));
    const col = ['#dc2626', '#2563eb', '#16a34a', '#f59e0b'][i % 4]; parts.push(makeBoxPart(u[0] - 0.07, -0.08, u[2] - 0.07, 0.14, 0.16, 0.14, col, col, { includeBottom: true }));
  }
  C.anim.push({ parts, fn: t => at(p, 1.15, M4.RY(t * 0.35)) });
}

/* le plateau du manège et ses six chevaux de bois, qui montent et descendent un sur deux (repère « manege ») */
export function animCarousel(C, p) {
  const parts = [];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU, x = Math.cos(a) * 0.5, y = Math.sin(a) * 0.5, col = ['#f8fafc', '#fde047', '#93c5fd'][i % 3], h = (i % 2) * 0.08;
    parts.push(makeCylPart(x, y, 0, 0.012, 0.6, 6, '#facc15', '#facc15'), makeBoxPart(x - 0.09, y - 0.04, 0.18 + h, 0.18, 0.08, 0.1, col, col), makeBoxPart(x + 0.06, y - 0.03, 0.26 + h, 0.07, 0.06, 0.09, col, col));
  }
  C.anim.push({ parts, fn: t => at(p, 0.09, M4.RZ(t * 0.7)) });
}

/* le bateau pirate : la coque se balance sous son portique (repère « bateaupirate ») */
export function animPirateShip(C, p) {
  const parts = [makeRodPart([0, 0, 0], [-0.3, 0, -0.62], 0.02, '#475569'), makeRodPart([0, 0, 0], [0.3, 0, -0.62], 0.02, '#475569'),
    makeBoxPart(-0.46, -0.14, -0.8, 0.92, 0.28, 0.16, '#7c2d12', '#92400e', { includeBottom: true }), makeBoxPart(-0.58, -0.1, -0.7, 0.14, 0.2, 0.14, '#7c2d12', '#92400e', { includeBottom: true }),
    makeBoxPart(0.44, -0.1, -0.7, 0.14, 0.2, 0.14, '#7c2d12', '#92400e', { includeBottom: true }), makeRodPart([0, 0, -0.64], [0, 0, -0.2], 0.012, '#f8fafc'), makeBoxPart(0, -0.005, -0.4, 0.18, 0.01, 0.14, '#111827', '#111827')];
  C.anim.push({ parts, fn: t => at(p, 1.05, M4.RY(Math.sin(t * 1.3) * 0.75)) });
}

/* la tour de chute : la nacelle monte lentement le long du mât, puis tombe (repère « tourchute ») */
export function animDropTower(C, p) {
  const parts = [makeCylPart(0, 0, 0, 0.3, 0.12, 12, '#dc2626', '#fde047', { closeBottom: true })];
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; parts.push(makeBoxPart(Math.cos(a) * 0.26 - 0.04, Math.sin(a) * 0.26 - 0.04, 0.12, 0.08, 0.08, 0.1, '#1e3a8a', '#93c5fd')); }
  C.anim.push({ parts, fn: t => { const u = (t * 0.13) % 1, z = u < 0.7 ? u / 0.7 : u < 0.8 ? 1 : 1 - Math.min(1, (u - 0.8) / 0.07); return at(p, 0.3 + z * 1.7, M4.I()); } });
}

/* les tasses : le plateau tourne dans un sens, chaque tasse dans l'autre (repère « tasses ») */
export function animCups(C, p) {
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU, col = ['#f472b6', '#38bdf8', '#facc15', '#4ade80', '#fb923c'][i];
    const parts = [makeCylPart(0, 0, 0, 0.15, 0.14, 10, col, '#f8fafc'), makeBoxPart(0.15, -0.02, 0.04, 0.06, 0.04, 0.07, col, col)];
    C.anim.push({ parts, fn: t => M4.mul(M4.T(p.x, p.y, 0.1), M4.RZ(t * 0.6 + a), M4.T(0.42, 0, 0), M4.RZ(-t * 2.2)) });
  }
}

/* le wagon des montagnes russes : il suit la boucle ovale des rails, plus vite dans la descente (repère « montagnesrusses ») */
export function animCoaster(C, p) {
  const cars = [0, 0.28, 0.56].map((d, i) => ({ d, parts: [makeBoxPart(-0.1, -0.07, 0, 0.2, 0.14, 0.1, ['#dc2626', '#facc15', '#2563eb'][i], '#1f2937', { includeBottom: true })] }));
  /* la voie : un ovale dont un bout monte haut ; s est l'angle le long de l'ovale */
  const pos = s => [Math.cos(s) * 0.66, Math.sin(s) * 0.42, 0.42 + 0.34 * Math.cos(s)];
  for (const c of cars) C.anim.push({ parts: c.parts, fn: t => { const s = t * 0.9 - 0.35 * Math.sin(t * 0.9) - c.d, q = pos(s), n = pos(s + 0.05); return M4.mul(M4.T(p.x + q[0], p.y + q[1], q[2]), M4.RZ(Math.atan2(n[1] - q[1], n[0] - q[0]))); } });
}

/* le trapèze : la barre et sa voltigeuse se balancent entre les deux mâts (repère « trapeze ») */
export function animTrapeze(C, p) {
  const parts = [makeRodPart([0, -0.16, 0], [0, -0.16, -0.5], 0.008, '#f8fafc'), makeRodPart([0, 0.16, 0], [0, 0.16, -0.5], 0.008, '#f8fafc'), makeRodPart([0, -0.18, -0.5], [0, 0.18, -0.5], 0.014, '#facc15'),
    makeBoxPart(-0.04, -0.05, -0.72, 0.08, 0.1, 0.22, '#ec4899', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.04, -0.04, -0.82, 0.08, 0.08, 0.1, '#f3d2c1', '#78350f', { includeBottom: true })];
  C.anim.push({ parts, fn: t => at(p, 1.3, M4.RY(Math.sin(t * 1.6) * 0.7)) });
}

/* ---------- animaux ----------
   Un quadrupède est fait d'un corps, d'une tête articulée (elle hoche en marchant) et de quatre pattes qui se balancent par paires en diagonale.
   Tout est décrit tourné vers les x croissants : corps et tête en boîtes [x, y, z, largeur, profondeur, hauteur, couleur] ; la tête autour de son pivot. */
/* Un morceau d'animal, décrit par la boîte qui le contient [x, y, z, largeurs, couleur], est dessiné arrondi :
   un boudin (trompe, cou, queue, défense) quand il est long et fin, un galet (corps, tête, oreille) sinon. */
const B = ([x, y, z, w, d, h, col]) => {
  const dims = [w, d, h], long = dims.indexOf(Math.max(w, d, h)), rest = dims.filter((_, i) => i !== long), c = [x + w / 2, y + d / 2, z + h / 2];
  if (Math.max(...rest) <= dims[long] * 0.3) { const a = [...c], b = [...c], r = (rest[0] + rest[1]) / 4 * 1.1; a[long] -= dims[long] / 2 - r * 0.5; b[long] += dims[long] / 2 - r * 0.5; return makeRodPart(a, b, r, col, { round: true }); }
  return makeBlobPart(c[0], c[1], c[2], w / 2 * 1.14, d / 2 * 1.14, h / 2 * 1.14, 8, 5, col);
};
/* les yeux d'une tête : deux perles noires à l'avant de sa première boîte */
const EYES = ([x, y, z, w, d, h]) => [-1, 1].map(s => makeBallPart(x + w * 0.9, y + d / 2 + s * d * 0.3, z + h * 0.68, Math.max(0.008, Math.min(w, d, h) * 0.07), 5, 3, '#0f172a'));
const QUADS = {
  elephant: { legs: [[-0.13, 0.13], 0.09, 0.15, 0.075, '#9ca3af'], body: [[-0.2, -0.11, 0.14, 0.42, 0.22, 0.2, '#9ca3af'], [-0.23, -0.01, 0.2, 0.04, 0.02, 0.1, '#8b939e']], pivot: [0.2, 0.3],
    head: [[-0.02, -0.08, -0.1, 0.14, 0.16, 0.16, '#a8b0ba'], [0.1, -0.02, -0.26, 0.04, 0.04, 0.2, '#9ca3af'], [-0.06, -0.15, -0.08, 0.03, 0.3, 0.13, '#8b939e'], [0.1, -0.06, -0.1, 0.07, 0.015, 0.015, '#f8fafc'], [0.1, 0.045, -0.1, 0.07, 0.015, 0.015, '#f8fafc']], swing: 0.4, nod: 0.1 },
  girafe: { legs: [[-0.09, 0.09], 0.05, 0.27, 0.035, '#eab308'], body: [[-0.12, -0.06, 0.26, 0.26, 0.12, 0.12, '#facc15'], [-0.04, -0.062, 0.3, 0.06, 0.124, 0.05, '#92400e'], [-0.15, -0.01, 0.24, 0.03, 0.02, 0.12, '#92400e']], pivot: [0.11, 0.36],
    head: [[-0.03, -0.03, 0, 0.06, 0.06, 0.34, '#facc15'], [-0.03, -0.035, 0.32, 0.13, 0.07, 0.07, '#eab308'], [-0.01, -0.03, 0.39, 0.015, 0.015, 0.04, '#92400e'], [-0.01, 0.015, 0.39, 0.015, 0.015, 0.04, '#92400e']], swing: 0.5, nod: 0.12 },
  lion: { legs: [[-0.11, 0.09], 0.05, 0.1, 0.04, '#d97706'], body: [[-0.15, -0.06, 0.09, 0.3, 0.12, 0.11, '#d97706'], [-0.23, -0.012, 0.15, 0.09, 0.024, 0.024, '#b45309']], pivot: [0.13, 0.17],
    head: [[-0.03, -0.08, -0.07, 0.12, 0.16, 0.16, '#92400e'], [0.04, -0.045, -0.04, 0.07, 0.09, 0.09, '#f59e0b']], swing: 0.6, nod: 0.14 },
  tigre: { legs: [[-0.12, 0.09], 0.05, 0.1, 0.04, '#f97316'], body: [[-0.16, -0.06, 0.09, 0.32, 0.12, 0.11, '#f97316'], [-0.1, -0.062, 0.1, 0.03, 0.124, 0.105, '#1f2937'], [0, -0.062, 0.1, 0.03, 0.124, 0.105, '#1f2937'], [-0.25, -0.012, 0.15, 0.1, 0.024, 0.024, '#f97316']], pivot: [0.15, 0.17],
    head: [[-0.02, -0.05, -0.05, 0.1, 0.1, 0.1, '#fb923c'], [0, -0.05, 0.05, 0.03, 0.025, 0.025, '#1f2937'], [0, 0.025, 0.05, 0.03, 0.025, 0.025, '#1f2937']], swing: 0.6, nod: 0.14 },
  cheval: { legs: [[-0.1, 0.08], 0.045, 0.14, 0.035, '#78350f'], body: [[-0.14, -0.055, 0.13, 0.28, 0.11, 0.1, '#92400e'], [-0.19, -0.012, 0.1, 0.05, 0.024, 0.12, '#1f2937']], pivot: [0.12, 0.22],
    head: [[-0.03, -0.035, -0.02, 0.06, 0.07, 0.13, '#92400e'], [-0.01, -0.035, 0.08, 0.12, 0.07, 0.06, '#78350f'], [-0.035, -0.012, 0.02, 0.02, 0.024, 0.1, '#1f2937']], swing: 0.7, nod: 0.18 }
};
/* les petites bêtes sans pattes articulées : une seule pièce, mais chacune a son allure (voir animAnimals) */
const SMALL = {
  singe: [[-0.05, -0.04, 0, 0.03, 0.03, 0.08, '#78350f'], [0.02, 0.01, 0, 0.03, 0.03, 0.08, '#78350f'], [-0.06, -0.045, 0.08, 0.12, 0.09, 0.12, '#92400e'], [-0.035, -0.04, 0.2, 0.08, 0.08, 0.08, '#b45309'], [-0.12, -0.01, 0.1, 0.06, 0.02, 0.02, '#78350f']],
  manchot: [[-0.035, -0.04, 0, 0.07, 0.08, 0.13, '#111827'], [0, -0.03, 0.02, 0.04, 0.06, 0.09, '#f8fafc'], [-0.03, -0.03, 0.13, 0.06, 0.06, 0.05, '#111827'], [0.03, -0.012, 0.14, 0.03, 0.024, 0.016, '#f59e0b'], [-0.02, -0.055, 0.03, 0.04, 0.015, 0.08, '#111827'], [-0.02, 0.04, 0.03, 0.04, 0.015, 0.08, '#111827']],
  crocodile: [[-0.2, -0.06, 0.02, 0.36, 0.12, 0.06, '#3f6212'], [0.14, -0.04, 0.03, 0.16, 0.08, 0.04, '#4d7c0f'], [-0.34, -0.025, 0.03, 0.16, 0.05, 0.035, '#3f6212'], [-0.12, -0.09, 0, 0.05, 0.18, 0.03, '#365314'], [0.06, -0.09, 0, 0.05, 0.18, 0.03, '#365314']],
  tortue: [[-0.08, -0.06, 0.03, 0.16, 0.12, 0.075, '#4d7c0f'], [-0.045, -0.035, 0.085, 0.09, 0.07, 0.03, '#84cc16'], [0.07, -0.022, 0.035, 0.055, 0.044, 0.044, '#a3b18a'], [0.03, -0.075, 0, 0.035, 0.03, 0.03, '#a3b18a'], [0.03, 0.045, 0, 0.035, 0.03, 0.03, '#a3b18a'], [-0.07, -0.07, 0, 0.035, 0.03, 0.03, '#a3b18a'], [-0.07, 0.04, 0, 0.035, 0.03, 0.03, '#a3b18a']],
  lapin: [[-0.06, -0.04, 0.01, 0.12, 0.08, 0.09, '#d6c7b0'], [0.03, -0.033, 0.075, 0.07, 0.066, 0.065, '#e7dcc8'], [0.045, -0.03, 0.13, 0.02, 0.018, 0.085, '#d6c7b0'], [0.045, 0.012, 0.13, 0.02, 0.018, 0.085, '#d6c7b0'], [-0.085, -0.02, 0.035, 0.04, 0.04, 0.04, '#f8fafc'], [0.02, -0.045, 0, 0.05, 0.03, 0.025, '#e7dcc8'], [0.02, 0.015, 0, 0.05, 0.03, 0.025, '#e7dcc8']],
  mouton: [[-0.09, -0.065, 0.045, 0.17, 0.13, 0.12, '#f8fafc'], [-0.05, -0.05, 0.12, 0.1, 0.1, 0.06, '#ffffff'], [0.07, -0.032, 0.085, 0.065, 0.064, 0.07, '#475569'], [0.065, -0.03, 0.14, 0.05, 0.06, 0.035, '#f8fafc'], ...[[0.03, -0.045], [0.03, 0.02], [-0.06, -0.045], [-0.06, 0.02]].map(([x, y]) => [x, y, 0, 0.025, 0.025, 0.06, '#334155'])],
  triceratops: [[-0.11, -0.06, 0.05, 0.2, 0.12, 0.11, '#65a30d'], [-0.2, -0.02, 0.07, 0.11, 0.04, 0.045, '#65a30d'], [0.075, -0.075, 0.09, 0.03, 0.15, 0.12, '#ca8a04'], [0.09, -0.045, 0.07, 0.11, 0.09, 0.08, '#84cc16'], [0.13, -0.031, 0.134, 0.075, 0.014, 0.014, '#fef9c3'], [0.13, 0.017, 0.134, 0.075, 0.014, 0.014, '#fef9c3'], [0.185, -0.008, 0.115, 0.016, 0.016, 0.035, '#fef9c3'], ...[[0.03, -0.055], [0.03, 0.02], [-0.09, -0.055], [-0.09, 0.02]].map(([x, y]) => [x, y, 0, 0.038, 0.038, 0.07, '#4d7c0f'])],
  perroquet: [[-0.05, -0.025, 0, 0.1, 0.05, 0.05, '#dc2626'], [0.04, -0.02, 0.03, 0.05, 0.04, 0.045, '#facc15'], [-0.11, -0.012, 0.01, 0.07, 0.024, 0.02, '#16a34a']]
};

/* les mêmes petites bêtes, en compagnons du détective (game/animals.js) : leurs morceaux, avec deux yeux ; la tête de chacune est le morceau n° HEAD */
const HEAD = { singe: 3, manchot: 2, perroquet: 1, tortue: 2, lapin: 1, mouton: 2, triceratops: 3 };
export const isSmallPet = kind => HEAD[kind] !== undefined;
export const smallPetParts = kind => [...SMALL[kind].map(B), ...EYES(SMALL[kind][HEAD[kind]])];

/* n animaux dans leur enclos. Ils ne tournent pas comme des automates : chacun suit sa propre boucle, un peu ovale, ralentit, repart ;
   les pattes se balancent au rythme de la distance parcourue, la tête hoche, le corps se soulève à chaque foulée.
   options : r (rayon), speed, z (hauteur du sol), hop (sautille), phase,
   round (true : un cercle exact, pour une piste où rien ne doit être frôlé), jump ([angle, hauteur, demi-largeur en radians] : il saute en passant là, à travers un cerceau). */
/* l'ombre d'un animal : une tache sombre au sol, sous lui (comme celle des personnages ; la carte d'ombre ne voit que le décor immobile) */
const blob = () => finalizePart([{ verts: Array.from({ length: 14 }, (_, k) => [Math.cos(k / 14 * TAU), Math.sin(k / 14 * TAU), 0]), color: '#0f172a', alpha: 0.2, noEdge: true }], { alpha: 0.2 });

export function animAnimals(C, p, kind, n = 1, o = {}) {
  const r = o.r ?? 0.3, sp = (o.speed ?? 0.5) / r, z = o.z ?? 0.03, Q = QUADS[kind];
  for (let i = 0; i < n; i++) {
    const a0 = i / n * TAU + (o.phase || 0), k1 = 0.37 + i * 0.11, k2 = 0.23 + i * 0.07, ecc = 0.82 + 0.12 * Math.sin(i * 2.3);
    /* l'angle sur la boucle : une vitesse moyenne, modulée par deux ondes lentes (jamais à reculons) */
    const ang = t => a0 + t * sp + 0.55 * sp * (Math.sin(t * k1) / k1 * 0.5 + Math.sin(t * k2 + i) / k2 * 0.4);
    const speed = t => 1 + 0.55 * (Math.cos(t * k1) * 0.5 + Math.cos(t * k2 + i) * 0.4);   /* 0,5 à 1,5 fois l'allure moyenne */
    const pos = t => { const a = ang(t), rr = o.round ? r : r * (0.86 + 0.14 * Math.sin(a * 2 + i)); return [p.x + Math.cos(a) * rr, p.y + Math.sin(a) * rr * (o.round ? 1 : ecc)]; };
    const leap = t => { if (!o.jump) return 0; const [ja, jh, jw] = o.jump, d = Math.abs(angDiff(ang(t), ja)); return d < jw ? jh * Math.cos(d / jw * Math.PI / 2) ** 2 : 0; };   /* le saut : une bosse autour de l'angle du cerceau */
    const pose = t => { const q = pos(t), q2 = pos(t + 0.05); return [q, Math.atan2(q2[1] - q[1], q2[0] - q[0])]; };
    const dist = t => ang(t) * r;
    /* son horloge à lui : elle s'arrête tant que le détective ou un promeneur est juste devant — il attend au lieu de leur passer au travers */
    let tau = null, last = 0;
    const ahead = 0.26 / (o.speed ?? 0.5), ground = kind !== 'perroquet';
    const clock = t => {
      if (tau === null) { tau = last = t; return tau; }
      if (t === last) return tau;
      const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
      const q = ground ? pos(tau + ahead) : null;
      if (!q || ![W.player, ...W.walkers].some(w => w && !w.hidden && !w.aloft && Math.hypot(w.x - q[0], w.y - q[1]) < 0.3)) tau += dt;
      return tau;
    };
    const push = (parts, fn) => C.anim.push({ parts, fn: t => fn(clock(t)) });   /* distance parcourue : c'est elle qui fait avancer les pattes */
    {   /* son ombre : sous le corps pour une bête qui marche, au sol sous l'oiseau qui vole ; plus petite quand il saute */
      const [sx, sy] = Q ? [Q.body[0][3] / 2 + 0.05, Q.body[0][4] / 2 + 0.05] : kind === 'crocodile' ? [0.3, 0.09] : [0.08, 0.07], gz = kind === 'perroquet' ? 0.012 : z + 0.004;   /* au-dessus des sols peints et du quadrillage */
      push([blob()], t => { const [q, h] = pose(t), k = 1 - 0.35 * (o.jump ? leap(t) / o.jump[1] : 0); return M4.mul(M4.T(q[0], q[1], gz), M4.RZ(h), M4.S(sx * k, sy * k, 1)); });
    }
    if (Q) {
      const [lx, ly, lh, lw, lcol] = Q.legs, stride = 5.5 / lh * 0.14;
      const base = (t, bob = 0) => { const [q, h] = pose(t); return M4.mul(M4.T(q[0], q[1], z + bob + leap(t)), M4.RZ(h)); };
      const lift = t => Math.abs(Math.sin(dist(t) * stride)) * lh * 0.1 * speed(t);
      push(Q.body.map(B), t => M4.mul(base(t, lift(t)), M4.RY(Math.sin(dist(t) * stride * 2) * 0.03)));
      push([...Q.head.map(B), ...(kind === 'girafe' ? EYES(Q.head[1]) : EYES(Q.head[0]))], t => M4.mul(base(t, lift(t)), M4.T(Q.pivot[0], 0, Q.pivot[1]), M4.RY(Math.sin(dist(t) * stride * 2 + 0.6) * Q.nod - 0.05), M4.RZ(Math.sin(t * 0.6 + i * 2) * 0.25)));
      [[lx[1], -ly, 0], [lx[0], ly - lw, 0], [lx[1], ly - lw, Math.PI], [lx[0], -ly, Math.PI]].forEach(([x, y, ph]) =>   /* pattes en diagonale : ensemble */
        push([makeCylPart(0, lw / 2, -lh, lw * 0.5, lh, 7, lcol, lcol, { smooth: true, closeBottom: true }), makeCylPart(0, lw / 2, -lh, lw * 0.56, lh * 0.14, 7, adjustHex(lcol, 0.78), adjustHex(lcol, 0.78), { smooth: true, closeBottom: true })], t => M4.mul(base(t), M4.T(x + lw / 2, y, lh), M4.RY(Math.sin(dist(t) * stride + ph) * Q.swing * Math.min(1.2, speed(t))))));
      continue;
    }
    const parts = SMALL[kind].map(B);
    if (kind === 'perroquet') {   /* il vole en cercle, penché dans le virage, en battant des ailes */
      const fly = t => { const [q, h] = pose(t); return M4.mul(M4.T(q[0], q[1], z + 0.12 * Math.sin(t * 1.3 + i)), M4.RZ(h), M4.RX(-0.35)); };
      push(parts, fly);
      for (const s of [-1, 1]) push([makeBoxPart(-0.03, 0, -0.006, 0.07, 0.13, 0.012, '#2563eb', '#3b82f6', { includeBottom: true })], t => M4.mul(fly(t), M4.T(0, s * 0.02, 0.03), M4.RZ(s < 0 ? Math.PI : 0), M4.RX(Math.sin(t * 14 + i) * 0.9)));
      continue;
    }
    push(parts, t => {
      const [q, h] = pose(t), d = dist(t);
      if (kind === 'manchot') return M4.mul(M4.T(q[0], q[1], z + Math.abs(Math.sin(d * 26)) * 0.012), M4.RZ(h), M4.RX(Math.sin(d * 26) * 0.24));   /* il se dandine d'une patte sur l'autre */
      if (kind === 'crocodile') return M4.mul(M4.T(q[0], q[1], z), M4.RZ(h + Math.sin(d * 14) * 0.16));   /* il ondule */
      const hopT = (d * 9) % 1, up = o.hop ? Math.sin(hopT * Math.PI) * 0.07 : 0;   /* le singe avance par bonds, penché en avant au décollage */
      return M4.mul(M4.T(q[0], q[1], z + up), M4.RZ(h), M4.RY(o.hop ? (0.5 - hopT) * 0.5 : 0));
    });
  }
}

/* le tapis roulant : des caisses avancent d'un bout à l'autre, puis reviennent au début (repère « convoyeur ») */
export function animConveyor(C, p) {
  for (let i = 0; i < 4; i++) C.anim.push({ parts: [makeBoxPart(-0.08, -0.08, 0, 0.16, 0.16, 0.14, ['#b98a57', '#d6b98c'][i % 2], '#e7d2ad', { includeBottom: true })], fn: t => M4.T(p.x - 0.6 + ((t * 0.22 + i / 4) % 1) * 1.2, p.y, 0.3) });
}
/* la grue : la flèche tourne lentement autour du mât, son crochet monte et descend (repère « grue ») */
export function animCrane(C, p) {
  C.anim.push({ parts: [makeBoxPart(-0.3, -0.03, 0, 1.2, 0.06, 0.06, '#facc15', '#eab308', { includeBottom: true }), makeBoxPart(-0.32, -0.08, -0.06, 0.16, 0.16, 0.14, '#475569', '#475569', { includeBottom: true }), makeRodPart([0.2, 0, 0.06], [0, 0, 0.3], 0.01, '#1f2937'), makeRodPart([0.6, 0, 0.06], [0, 0, 0.3], 0.01, '#1f2937')], fn: t => at(p, 1.5, M4.RZ(t * 0.2)) });
  C.anim.push({ parts: [makeRodPart([0, 0, 0], [0, 0, -0.5], 0.008, '#1f2937'), makeBoxPart(-0.09, -0.09, -0.68, 0.18, 0.18, 0.18, '#dc2626', '#b91c1c', { includeBottom: true })], fn: t => M4.mul(M4.T(p.x, p.y, 1.5 + 0.2 * Math.sin(t * 0.8)), M4.RZ(t * 0.2), M4.T(0.75, 0, 0)) });
}
/* le bras du robot : il pivote d'un côté à l'autre et plie le coude (repère « robot ») */
export function animRobot(C, p) {
  C.anim.push({ parts: [makeRodPart([0, 0, 0], [0.34, 0, 0.3], 0.04, '#f97316'), makeRodPart([0.34, 0, 0.3], [0.6, 0, 0.1], 0.03, '#fb923c'), makeBoxPart(0.56, -0.05, 0.02, 0.1, 0.1, 0.1, '#1f2937', '#475569', { includeBottom: true })], fn: t => at(p, 0.36, M4.RZ(Math.sin(t * 0.9) * 1.3)) });
}
/* l'antenne : la parabole balaie le ciel (repère « antenne ») */
export function animDish(C, p) {
  C.anim.push({ parts: [makeConePart(0, 0, 0, 0.42, 0.16, 14, '#e2e8f0'), makeRodPart([0, 0, 0.02], [0, 0, 0.36], 0.012, '#475569'), makeBoxPart(-0.03, -0.03, 0.34, 0.06, 0.06, 0.06, '#dc2626', '#dc2626', { includeBottom: true })], fn: t => at(p, 1.0, M4.mul(M4.RZ(t * 0.4), M4.RY(0.6))) });
}
/* un satellite qui tourne très haut autour du point p, panneaux déployés */
export function animOrbit(C, p, r = 5, z = 2.6) {
  C.anim.push({ parts: [makeBoxPart(-0.1, -0.08, -0.08, 0.2, 0.16, 0.16, '#e2e8f0', '#cbd5e1', { includeBottom: true }), makeBoxPart(-0.06, -0.5, -0.01, 0.12, 0.4, 0.02, '#1d4ed8', '#3b82f6', { includeBottom: true }), makeBoxPart(-0.06, 0.1, -0.01, 0.12, 0.4, 0.02, '#1d4ed8', '#3b82f6', { includeBottom: true })],
    fn: t => M4.mul(M4.T(p.x + Math.cos(t * 0.15) * r, p.y + Math.sin(t * 0.15) * r, z), M4.RZ(t * 0.15 + Math.PI / 2)) });
}

