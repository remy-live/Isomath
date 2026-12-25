/* Les traces : ce que le voleur a laissé au point d'une étape sans témoin (de la farine, un pétale, des empreintes, un ticket…).
   Une étape la nomme par `trace` : une sorte, ou plusieurs réunies par « + », chacune avec sa couleur si besoin (« mousse+pattes », « plume:#1d4ed8 »).
   Elle n'existe pas tant que le point n'est pas trouvé ; elle apparaît pendant la découverte (game/reveal.js) et reste ensuite au sol.
   Toute petite : elle tient dans un quart de carreau, seule la piste d'empreintes s'en éloigne un peu, vers le point de l'étape suivante.
   Chaque sorte est une liste de formes plates, dans un repère dont l'axe des x regarde vers l'étape suivante :
   [genre, x, y, demi-largeur, demi-hauteur, angle en degrés, couleur, opacité, hauteur] ; genre « e » : ellipse, « r » : rectangle (avec une hauteur : un petit objet).
   La même liste sert à la peindre au sol et à la dessiner, agrandie, dans la fenêtre de l'indice. */
import { QUESTS } from '../cities/index.js';
import { M4 } from '../core/math3d.js';
import { hashStr, hexToRgb, mulberry32 } from '../core/util.js';
import { toWorld } from './coords.js';
import { EXPRESS } from './express.js';
import { NAV } from './nav.js';
import { REV, revealK } from './reveal.js';
import { prog } from './save.js';
import { W } from './world.js';
import { MESH } from '../render/actors.js';

const SPOTS = [[-0.085, 0.02], [0.075, -0.035], [0.02, 0.07], [-0.04, -0.07], [0.1, 0.045], [-0.105, -0.04], [0.05, -0.09], [-0.01, 0.1], [0.0, -0.02], [-0.06, 0.06]];
const grains = (c, r = 0.008, n = 8, o = 0.95) => SPOTS.slice(0, n).map(([x, y], i) => ['e', x, y, r * (1 + (i % 3) * 0.3), r * (1 + ((i + 1) % 3) * 0.25), i * 40, c, o]);
const tache = (c, o = 0.8) => [['e', 0, 0, 0.07, 0.042, 20, c, o], ['e', 0.04, 0.03, 0.038, 0.024, -15, c, o * 0.9], ['e', -0.045, -0.02, 0.034, 0.02, 40, c, o * 0.85]];
const rot = (x, y, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [x * c - y * s, x * s + y * c]; };
/* une empreinte de coussinets, tournée de a degrés */
const patte = (x, y, a, c, o = 0.9, s = 1) => [['e', x, y, 0.014 * s, 0.011 * s, a, c, o],
  ...[[0.017, -0.012], [0.022, -0.004], [0.022, 0.005], [0.017, 0.013]].map(([dx, dy]) => { const q = rot(dx * s, dy * s, a); return ['e', x + q[0], y + q[1], 0.0052 * s, 0.0052 * s, 0, c, o]; })];
const semelle = (x, y, a, c, o = 0.8) => { const q = rot(-0.024, 0, a); return [['e', x, y, 0.02, 0.011, a, c, o], ['e', x + q[0], y + q[1], 0.009, 0.009, 0, c, o]]; };
const troisDoigts = (x, y, a, c, o = 0.85, s = 1) => [['e', x, y, 0.02 * s, 0.018 * s, a, c, o], ...[-32, 0, 32].map(d => { const q = rot(0.036 * s, 0, a + d); return ['e', x + q[0], y + q[1], 0.02 * s, 0.0075 * s, a + d, c, o]; })];
const pince = (x, y, a, c, o = 0.8) => [-1, 1].map(s => { const q = rot(0, s * 0.016, a); return ['e', x + q[0], y + q[1], 0.011, 0.005, a + s * 35, c, Math.max(o, 0.5)]; });
/* une piste : des empreintes qui s'éloignent du point, un pied de chaque côté, de plus en plus effacées */
const piste = (print, c, x0 = 0.11, n = 4, step = 0.085) => Array.from({ length: n }, (_, k) => print(x0 + k * step, (k % 2 ? -1 : 1) * 0.02, (k % 2 ? -8 : 8), c, 0.9 - k * 0.17)).flat();
const lignes = (c, w = 0.03, o = 0.7) => [-0.012, 0, 0.012].map(y => ['r', 0, y, w, 0.0028, 0, c, o]);
const feuillet = (c, w = 0.046, h = 0.03, a = -18) => [['r', 0, 0, w, h, a, c, 1], ...lignes('#475569', w * 0.7).map(l => { const q = rot(l[1], l[2], a); return ['r', q[0], q[1], l[3], l[4], a, l[6], l[7]]; })];

const KINDS = {
  farine: () => [...tache('#ffffff'), ...grains('#ffffff', 0.007), ...piste(patte, '#ffffff', 0.13)],
  craie: () => [['r', 0, 0, 0.075, 0.008, 22, '#ffffff', 0.95], ['r', 0.02, -0.035, 0.05, 0.007, 16, '#ffffff', 0.85], ...grains('#ffffff', 0.005, 5, 0.8)],
  miettes: (c = '#b45309') => [...grains(c, 0.009, 10), ...grains('#fde68a', 0.005, 4)],
  paillettes: (c = '#facc15') => [...grains(c, 0.007, 10), ...grains('#fef9c3', 0.004, 6)],
  ecailles: (c = '#22d3ee') => SPOTS.slice(0, 7).map(([x, y], i) => ['e', x, y, 0.016, 0.011, i * 50, i % 2 ? c : '#a5f3fc', 0.95]),
  mousse: () => [...tache('#ffffff', 0.55), ...SPOTS.slice(0, 7).map(([x, y], i) => ['e', x * 0.8, y * 0.8, 0.014 + (i % 3) * 0.005, 0.014 + (i % 3) * 0.005, 0, '#f8fafc', 0.9])],
  huile: () => [...tache('#1e293b', 0.9), ['e', -0.018, 0.012, 0.022, 0.009, 20, '#a5b4fc', 0.55]],
  petale: (c = '#f472b6') => [['e', -0.03, 0.01, 0.03, 0.016, 30, c, 1], ['e', 0.035, -0.02, 0.026, 0.014, -40, c, 1], ['e', 0.01, 0.045, 0.02, 0.011, 80, '#fbcfe8', 1]],
  plume: (c = '#1d4ed8') => [['e', 0, 0, 0.06, 0.017, 25, c, 1], ['e', 0.012, 0.006, 0.04, 0.008, 25, '#ffffff', 0.45], ['r', -0.03, -0.014, 0.05, 0.003, 25, '#f8fafc', 1]],
  poils: (c = '#f8fafc') => [-50, -20, 5, 30, 60, 95].map((a, i) => { const q = rot(0.02 + (i % 2) * 0.012, 0, a); return ['r', q[0], q[1], 0.03, 0.0035, a, c, 0.95]; }),
  pattes: (c = '#57534e') => [...piste(patte, c, -0.09, 5)],
  patte: (c = '#57534e') => patte(0, 0, 15, c, 0.9, 1.6),
  pas: (c = '#8a6d3b') => [...piste(semelle, c, -0.08, 5, 0.09)],
  pinces: (c = '#6b4f2a') => [...piste(pince, c, -0.1, 7, 0.05)],
  dino: (c = '#5b4a2f') => troisDoigts(0, 0, 10, c, 0.85, 1.6),
  griffure: () => [-0.022, 0, 0.022].map((y, i) => ['r', 0, y, 0.055 - i * 0.006, 0.0045, -28, '#3f3f46', 0.85]),
  ticket: (c = '#fbbf24') => [...feuillet(c, 0.042, 0.022, 28), ['r', 0.055, 0.03, 0.009, 0.006, 28, c, 1]],
  mot: (c = '#f8fafc') => feuillet(c),
  papier: (c = '#f1f5f9') => [['e', 0, 0, 0.034, 0.03, 15, c, 1], ['e', -0.012, 0.01, 0.016, 0.012, 60, '#cbd5e1', 0.9], ['e', 0.014, -0.008, 0.012, 0.016, -20, '#e2e8f0', 0.9]],
  etiquette: (c = '#e7d3a8') => [...feuillet(c, 0.036, 0.022, 12), ['e', -0.028, -0.006, 0.005, 0.005, 0, '#57534e', 0.9]],
  feuille: () => [['e', 0, 0, 0.075, 0.034, 18, '#4d7c0f', 1], ['r', 0, 0, 0.07, 0.003, 18, '#a3e635', 0.9], ...[-0.03, 0, 0.03].map(x => ['r', x, 0.004, 0.016, 0.003, 70, '#1a2e05', 0.9])],
  inscription: () => [['r', 0, 0, 0.075, 0.045, 0, '#a8a29e', 1, 0.012], ...lignes('#44403c', 0.055, 0.9).map(l => ['r', l[1], l[2] * 1.6, l[3], l[4], 0, l[6], l[7], 0.0135])],
  ruban: (c = '#dc2626') => [-0.06, -0.02, 0.02, 0.06].map((x, i) => ['r', x, (i % 2 ? 0.008 : -0.008), 0.024, 0.008, i % 2 ? 22 : -22, c, 1]),
  vis: () => [['r', 0.012, 0, 0.026, 0.007, 30, '#ca8a04', 1, 0.014], ['e', -0.016, -0.009, 0.014, 0.014, 0, '#facc15', 1], ...grains('#fef08a', 0.004, 4, 0.9)],
  galet: () => [['e', 0, 0, 0.04, 0.03, 20, '#94a3b8', 1], ['e', -0.008, 0.006, 0.02, 0.012, 20, '#cbd5e1', 0.8], ['r', 0.03, -0.025, 0.03, 0.018, -15, '#f8fafc', 1]],
  glacon: () => [['r', 0, 0, 0.03, 0.026, 12, '#bae6fd', 0.95, 0.04], ...lignes('#0369a1', 0.018, 0.8).map(l => { const q = rot(l[1], l[2], 12); return ['r', q[0], q[1], l[3], l[4], 12, l[6], l[7], 0.041]; })],
  boulon: () => [['e', 0, 0, 0.026, 0.026, 0, '#94a3b8', 1], ['e', 0, 0, 0.011, 0.011, 0, '#334155', 1]],
  ecorce: () => [['r', 0, 0, 0.05, 0.028, -20, '#92400e', 1, 0.01], ...lignes('#fde68a', 0.03, 0.9).map(l => { const q = rot(l[1], l[2], -20); return ['r', q[0], q[1], l[3], l[4], -20, l[6], l[7], 0.0115]; })],
  sac: () => [['r', 0, 0, 0.045, 0.032, 15, '#92400e', 1, 0.06], ['r', 0, 0, 0.03, 0.008, 15, '#451a03', 1, 0.085]],
  pelle: () => [['e', 0, 0, 0.06, 0.04, 0, '#c9a45c', 0.9], ['r', 0, 0, 0.006, 0.006, 0, '#92400e', 1, 0.2], ['r', 0, 0, 0.012, 0.03, 0, '#94a3b8', 1, 0.075], ['r', 0, 0, 0.008, 0.02, 0, '#78350f', 1, 0.21]]
};

/* les formes d'une trace nommée ; les sortes réunies par « + » se décalent un peu pour ne pas se recouvrir */
function shapes(name) {
  const parts = name.split('+');
  return parts.flatMap((p, k) => {
    const [kind, col] = p.split(':'), list = KINDS[kind](col), trail = kind === 'pattes' || kind === 'pas' || kind === 'pinces';
    const dy = parts.length > 1 && !trail ? (k - (parts.length - 1) / 2) * 0.1 : 0;
    return dy ? list.map(s => { const t = s.slice(); t[2] += dy; return t; }) : list;
  });
}
/* un liseré sous chaque forme plate, sombre sous une forme claire et clair sous une sombre : la farine se lit sur un chemin pâle ou sur la neige, l'huile sur un sol noir */
function halo(s) {
  const c = hexToRgb(s[6]), light = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11 > 140, t = s.slice();
  t[3] += 0.004; t[4] += 0.004; t[6] = light ? '#1e293b' : '#ffffff'; t[7] = s[7] * (light ? 0.3 : 0.28);
  return t;
}
/* les liserés d'abord, les formes par-dessus */
const drawn = name => { const list = shapes(name); return [...list.filter(s => !s[8]).map(halo), ...list]; };
export const traceKnown = name => name.split('+').every(p => !!KINDS[p.split(':')[0]]);

/* vers où regarde la trace : le point de l'étape suivante */
export function traceHeading(q, i) {
  const a = toWorld(q.steps[i].at), nx = q.steps.slice(i + 1).find(s => s.at), b = nx ? toWorld(nx.at) : null;
  return b && Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.1 ? Math.atan2(b[1] - a[1], b[0] - a[0]) : 0.5;
}

const SIZE = 1.2, Z0 = 0.036;   /* Z0 : au-dessus du sol, du quadrillage et des axes (0,03) */
/* peint une trace au sol en (x ; y), tournée de a ; k de 0 à 1 : son apparition ; s : son agrandissement */
function paint(I, name, x, y, a, k, s = 1) {
  const ca = Math.cos(a), sa = Math.sin(a), z = W.C.zAt(x, y) + Z0, g = SIZE * s * (0.35 + 0.65 * k);
  drawn(name).forEach(([kind, lx, ly, rx, ry, deg, col, o, h], n) => {
    const wx = x + (lx * ca - ly * sa) * g, wy = y + (lx * sa + ly * ca) * g, yaw = a + deg * Math.PI / 180, c = hexToRgb(col), tint = [c[0] / 255, c[1] / 255, c[2] / 255, o * k], zz = z + n * 0.0004;
    if (kind === 'e') I.push({ mesh: MESH.disc, M: M4.mul(M4.T(wx, wy, zz), M4.RZ(yaw), M4.S(rx * g, ry * g, 1)), tint, alpha: true, flat: true, noLine: true });
    else if (h) I.push({ mesh: MESH.cube, M: M4.mul(M4.T(wx, wy, z - Z0 + h * k / 2), M4.RZ(yaw), M4.S(rx * 2 * g, ry * 2 * g, h * k)), tint: [tint[0], tint[1], tint[2], 1], noLine: true });
    else I.push({ mesh: MESH.tile, M: M4.mul(M4.T(wx, wy, zz), M4.RZ(yaw), M4.S(rx * 2 * g, ry * 2 * g, 1)), tint, alpha: true, flat: true, noLine: true });
  });
}

export function pushTraces(I) {
  for (const d of W.C.decoys || []) paint(I, d.trace, d.x, d.y, d.a, 1, d.s);
  if (EXPRESS.mode !== 'story') return;
  const q = QUESTS[W.id], p = prog(W.id);
  q.steps.forEach((st, i) => {
    const k = REV.cur && REV.cur.city === W.id && REV.cur.step === i ? revealK() : i < p.step ? 1 : 0; if (!st.trace || k <= 0) return;   /* celle qu'on vient de trouver apparaît pendant sa découverte */
    const [x, y] = toWorld(st.at); paint(I, st.trace, x, y, traceHeading(q, i), k);
  });
}

/* Les indices parasites : de petites choses qui traînent par terre, visibles dès l'arrivée, et qui n'ont rien à voir avec l'enquête.
   Tout ce qu'on voit au sol n'est pas un indice : on peut les regarder (bouton d'action), cela ne coûte rien et n'apprend rien ; seul le calcul mène au bon point.
   `out` : seulement dehors. Toujours aux mêmes endroits dans un lieu donné, loin des points des étapes (`keep`). */
const DECOYS = [
  { trace: 'ticket:#cbd5e1', name: 'Un vieux ticket', text: "Un ticket tout délavé, jeté là depuis des semaines. Il n'a rien à voir avec ton enquête." },
  { trace: 'papier', name: 'Un papier froissé', text: "Une liste de courses : du pain, des œufs, du lait. Rien à voir avec ton enquête." },
  { trace: 'plume:#94a3b8', name: 'Une plume grise', text: "Une plume de pigeon. Les pigeons ne volent pas de compas : ce n'est pas un indice." },
  { trace: 'miettes', name: 'Des miettes', text: "Les restes d'un goûter. Les moineaux s'en occuperont ; toi, relis plutôt ton indice.", out: true },
  { trace: 'boulon', name: 'Un boulon', text: "Un boulon rouillé, tombé d'on ne sait où. Ce n'est pas un indice." },
  { trace: 'petale:#fbbf24', name: 'Des pétales', text: "Des pétales tombés d'un bouquet. C'est joli, mais ce n'est pas un indice.", out: true },
  { trace: 'galet', name: 'Un caillou', text: "Un caillou posé sur un bout de papier blanc, sans rien d'écrit dessus. Fausse piste !" },
  { trace: 'feuille', name: 'Une grande feuille', text: "Une feuille tombée d'un arbre, griffée par un oiseau. Rien à voir avec ton enquête.", out: true }
];
export function plantDecoys(C, keep) {
  C.decoys = [];
  if (C.fixedView || C.autoSteps || C.home || !C.view) return;   /* pas dans une salle cadrée en entier ni dans un parcours d'épreuves */
  const rnd = mulberry32(hashStr('parasites-' + C.id)), [x0, y0, size] = C.view, seen = NAV.reachable(C.spawn.x, C.spawn.y), kinds = DECOYS.filter(d => !(d.out && C.indoor)), want = C.mini ? 2 : 4;
  const far = (list, x, y, d) => list.every(o => Math.hypot((o.x ?? o[0]) - x, (o.y ?? o[1]) - y) > d);
  for (let t = 0; t < 3000 && C.decoys.length < want; t++) {
    const x = x0 + rnd() * size, y = y0 + rnd() * size, d = kinds[(Math.floor(rnd() * kinds.length) + C.decoys.length) % kinds.length];
    if (!C.inside(x, y) || !NAV.free(x, y) || !seen[NAV.cell(x, y)] || C.roadAt(x, y) || C.zAt(x, y) < -0.01) continue;
    if (Math.abs(x - C.math.ox) < 0.55 || Math.abs(y - C.math.oy) < 0.55) continue;   /* pas sur un axe ni sur ses nombres peints */
    if (!far(keep, x, y, 1.2) || !far(C.looks, x, y, 0.9) || !far(C.npcs, x, y, 0.8) || !far(C.decoys, x, y, 2) || C.decoys.some(o => o.trace === d.trace)) continue;
    C.decoys.push({ x, y, a: rnd() * 6.283, trace: d.trace });
    C.looks.push({ k: 'parasite', x, y, r: 0.4, name: d.name, text: d.text });
  }
}

/* la même trace, vue de dessus et agrandie, pour la fenêtre de l'indice */
export function traceSvg(name) {
  const f = v => Math.round(v * 1000) / 10;
  const body = drawn(name).map(([kind, x, y, rx, ry, deg, col, o]) => kind === 'e'
    ? `<ellipse cx="${f(x)}" cy="${f(-y)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${-deg} ${f(x)} ${f(-y)})" fill="${col}" opacity="${o}"/>`
    : `<rect x="${f(x - rx)}" y="${f(-y - ry)}" width="${f(rx * 2)}" height="${f(ry * 2)}" transform="rotate(${-deg} ${f(x)} ${f(-y)})" fill="${col}" opacity="${o}"/>`).join('');
  return `<svg class="dlg-trace" viewBox="-15 -13 60 26" role="img" aria-label="La trace trouvée, vue de près"><rect x="-15" y="-13" width="60" height="26" rx="3" fill="#b9a884"/>${body}</svg>`;
}
