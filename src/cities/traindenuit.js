/* Le train de nuit — un lieu tout en longueur : cinq voitures et une locomotive, une droite graduée qui roule. L'origine est au milieu de la voiture-restaurant ; l'abscisse va de −15 à 11, l'ordonnée de −1 à 1.
   On y travaille les abscisses négatives, le milieu de deux nombres, l'opposé, les durées (le tableau des horaires).
   Le train ne bouge pas : c'est la campagne qui défile (défiler), en morceaux de 20 carreaux qui reviennent l'un après l'autre. La manette du mécanicien change la vitesse.
   À la fin, le voleur saute du train et file en kart : la dernière étape porte `poursuite` (game/investigation.js, kart/poursuite.js). */
import { M4 } from '../core/math3d.js';
import { mulberry32, TAU } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { finalizePart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeLathePart, makeRodPart, makeRotZBox, makeThickGableRoof } from '../geom/primitives.js';
import { placeParts } from '../render/gl.js';
import { fxFlames, fxItem, fxMove, fxRise } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const NUIT = '#0e1730', PRE = '#1f4037', PRE2 = '#1a372f', OR = '#e0b040', NOIR = '#1f2937', BOIS = '#8a5a33', BOIS2 = '#a8703d', LUMIERE = '#ffd977', ACIER = '#64748b', LARG = 1.6, SOL = -0.62;
const PAS = 20, N = 5, VOITURES = [[-15, -9, '#7c2d12', '#9a3412', '#d9b98c'], [-9, -3, '#1e3a8a', '#2747a8', '#c8a878'], [-3, 3, '#9f1239', '#be123c', '#b98a5a'], [3, 9, '#14532d', '#166534', '#c8a878']];
const HORAIRES = [['Géomé-Ville', '', '21 h 10'], ['Pont-Courbe', '22 h 40', '22 h 47'], ['Mont-Gradin', '23 h 55', '0 h 05'], ['Port-Zéro', '6 h 10', '']];
const TABLEAU = `<table class="dlg-table horaires"><tr><th>Gare</th><th>Arrivée</th><th>Départ</th></tr>${HORAIRES.map(([g, a, d]) => `<tr><td>${g}</td><td>${a || '—'}</td><td>${d || '—'}</td></tr>`).join('')}</table>`;

/* ---------- la campagne, par morceaux de 20 carreaux, centrés en (0 ; 0) ; la voie est le long des abscisses ---------- */
function morceau(k) {
  const P = [], r = mulberry32(77 + k * 13), boite = (x, y, z, w, d, h, c, t) => P.push(makeBoxPart(x - w / 2, y - d / 2, z, w, d, h, c, t || c, { includeBottom: false }));
  for (let i = 0; i < 4; i++) boite(-7.5 + i * 5, 0, SOL - 0.3, 5, 60, 0.3, (i + k) % 2 ? PRE : PRE2);
  boite(0, 0, SOL, PAS, 2.7, 0.05, '#4b5563', '#57616f'); boite(0, 4.6, SOL, PAS, 2.3, 0.05, '#4b5563', '#57616f');
  for (let i = 0; i < 40; i++) for (const y of [0, 4.6]) boite(-9.75 + i * 0.5, y, SOL + 0.05, 0.16, 1.9, 0.04, '#5b4632', '#6b5440');
  for (const p of P) for (const f of p.faces) f.noEdge = true;
  /* un poteau télégraphique tous les 5 carreaux */
  for (let i = 0; i < 4; i++) { const x = -7.5 + i * 5; P.push(makeCylPart(x, 2.75, SOL, 0.05, 2.1, 6, '#5b4632', '#5b4632'), makeBoxPart(x - 0.03, 2.45, SOL + 1.8, 0.06, 0.6, 0.05, '#5b4632', '#6b5440', { includeBottom: true })); for (const y of [2.55, 2.95]) P.push(makeRodPart([x - 2.5, y, SOL + 1.78], [x + 2.5, y, SOL + 1.78], 0.008, '#334155', { sides: 4 })); }
  const libre = (x, y) => Math.abs(y) > 2.6 && !(y > 2.2 && y < 6.3), arbre = (x, y, s) => (r() < 0.55 ? P.push(makeCylPart(x, y, SOL, 0.06 * s, 0.3 * s, 6, '#3f2d20', '#3f2d20'), ...[0, 1, 2].map(q => makeConePart(x, y, SOL + (0.22 + q * 0.3) * s, (0.42 - q * 0.1) * s, 0.5 * s, 8, ['#1d5c4a', '#22684f', '#2a7657'][q], { closeBottom: true }))) : P.push(makeCylPart(x, y, SOL, 0.07 * s, 0.42 * s, 7, '#3f2d20', '#3f2d20', { smooth: true }), makeBallPart(x, y, SOL + 0.75 * s, 0.4 * s, 9, 6, '#23604b')));
  const maison = (x, y, a) => { const w = 1.5, d = 1.1, h = 0.75, Q = [makeBoxPart(-w / 2, -d / 2, 0, w, d, h, '#8d93a8', '#8d93a8'), ...makeThickGableRoof(-w / 2, -d / 2, h, w, d, 0.5, 0.12, 0.07, '#5b3b46', '#8d93a8').parts, ...[-0.42, 0.42].flatMap(q => [-1, 1].map(s => makeBoxPart(q - 0.12, s * d / 2 - 0.012, 0.28, 0.24, 0.024, 0.26, LUMIERE, LUMIERE, { includeBottom: true }))), makeBoxPart(-0.1, -d / 2 - 0.012, 0, 0.2, 0.024, 0.42, '#5b3b2a', '#5b3b2a'), makeBoxPart(0.4, 0.05, h + 0.25, 0.14, 0.14, 0.42, '#6b5560', '#4b3b46')]; P.push(...placeParts(Q, x, y, a, 1, SOL)); };
  if (k === 0) { maison(-5, -7, 0.1); maison(-2.4, -8.6, -0.2); maison(3, 9.5, 0.1); }
  if (k === 1) { boite(0, -9.5, SOL, 9, 4, 0.02, '#2b5d8c', '#3d78ad'); for (let i = 0; i < 12; i++) P.push(makeConePart(-4.4 + i * 0.8, -7.4 + 0.2 * Math.sin(i * 2), SOL, 0.03, 0.5, 4, '#3f7a4d')); }
  if (k === 2) { maison(4, -6.4, -0.1); /* un moulin */ P.push(makeLathePart(-4, -7.5, SOL, [[0.62, 0], [0.46, 1.5], [0.5, 1.55]], 10, '#a5a9bb', { smooth: false }), makeConePart(-4, -7.5, SOL + 1.55, 0.56, 0.5, 10, '#5b3b46', { closeBottom: true }), makeBoxPart(-4.1, -8.12, SOL + 0.75, 0.2, 0.06, 0.24, LUMIERE, LUMIERE, { includeBottom: true })); for (let q = 0; q < 4; q++) { const a = q * Math.PI / 2 + 0.5, e = [-4 + Math.cos(a) * 1.05, -8.1, SOL + 1.6 + Math.sin(a) * 1.05]; P.push(makeRodPart([-4, -8.1, SOL + 1.6], e, 0.03, '#cbd5e1')); P.push(finalizePart([{ verts: [[-4 + Math.cos(a) * 0.3, -8.12, SOL + 1.6 + Math.sin(a) * 0.3], e.map((v, i) => (i === 1 ? -8.12 : v)), [e[0] - Math.sin(a) * 0.24, -8.12, e[2] + Math.cos(a) * 0.24], [-4 + Math.cos(a) * 0.3 - Math.sin(a) * 0.24, -8.12, SOL + 1.6 + Math.sin(a) * 0.3 + Math.cos(a) * 0.24]], color: '#e2e8f0', doubleSided: true }])); } }
  if (k === 3) { /* une petite gare endormie, son quai, ses lampadaires */ boite(0, -4.2, SOL, 9, 1.7, 0.3, '#6b7280', '#8b93a1'); P.push(makeBoxPart(-2, -5.9, SOL, 4, 1.2, 1.0, '#9a8f84', '#9a8f84'), ...makeThickGableRoof(-2, -5.9, SOL + 1.0, 4, 1.2, 0.5, 0.2, 0.08, '#5b3b46', '#9a8f84').parts); for (const x of [-1.4, -0.5, 0.5, 1.4]) P.push(makeBoxPart(x - 0.16, -4.712, SOL + 0.3, 0.32, 0.02, 0.45, LUMIERE, LUMIERE, { includeBottom: true })); for (const x of [-3.6, 0, 3.6]) P.push(makeCylPart(x, -3.7, SOL + 0.3, 0.03, 1.0, 6, NOIR, NOIR), makeBallPart(x, -3.7, SOL + 1.36, 0.1, 8, 5, '#fff3c4')); }
  if (k === 4) { maison(-6, 9, 0.2); maison(6, -9, 0.4); for (let i = 0; i < 6; i++) { const x = -2 + (i % 3) * 1.0, y = -5.2 - Math.floor(i / 3) * 0.9; P.push(makeBlobPart(x, y, SOL + 0.22, 0.26, 0.16, 0.15, 8, 5, '#e7e5e4'), makeBallPart(x + 0.27, y, SOL + 0.3, 0.09, 7, 5, '#44403c'), ...[-0.12, 0.12].map(a => makeRodPart([x + a, y, SOL + 0.12], [x + a, y, SOL], 0.02, '#44403c'))); } }
  for (let i = 0; i < 26; i++) { const x = -9.5 + r() * 19, y = (r() < 0.5 ? -1 : 1) * (3 + r() * 17); if (!libre(x, y) || (Math.abs(x) < 7.5 && y > -10.5 && y < -3 && k !== 4)) continue; arbre(x, y, 0.8 + r() * 0.7); }
  return P;
}

/* une bouffée de fumée, sans contours */
const fumee = col => { const b = makeBallPart(0, 0, 0, 0.3, 9, 7, col, { alpha: 0.42 }); for (const f of b.faces) f.noEdge = true; return [b]; };
/* une valise, une malle */
const malle = (x, y, z, w, d, h, c, a = 0) => [makeRotZBox(x, y, z, w, d, h, a, c, c, { includeBottom: true }), makeRotZBox(x, y, z + h * 0.62, w + 0.012, d + 0.012, 0.022, a, OR, OR, { includeBottom: true })];

export default {
  id: 'traindenuit',
  label: 'Le train de nuit', icon: '🚂', meta: 'une droite graduée qui roule • origine au milieu du wagon-restaurant', yaw: 0.42, pitch: 0.74, zoom: 2.3, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('traindenuit', { size: 34, half: 15, origin: 'centre', salle: true, bg: NUIT, seed: 1883, walkers: 3, crowd: ['elder', 'plain', 'phone'], shape: (x, y) => Math.abs(y) < LARG && x < 11 && [-9, -3, 3, 9].every(c => Math.abs(x - c) > 0.1 || Math.abs(y) < 0.52) });
    const X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts); C.noSnow = true; C.landY = [Y(-1), Y(1)]; C.clip = [-90, -90, 130, 130];   /* clip : la campagne se voit jusqu'à l'horizon */
    /* ---------- dehors : la campagne défile ; la manette du mécanicien règle l'allure ---------- */
    const allure = { v: 7, d: 0, t: 0 }; let manette = null;
    const avance = t => { const dt = Math.min(0.1, Math.max(0, t - allure.t)); allure.t = t; allure.v += ((manette && manette.on ? 13 : 7) - allure.v) * dt * 0.8; allure.d += allure.v * dt; return allure.d; };
    for (let k = 0; k < N; k++) L.anim(morceau(k), t => { if (k === 0) avance(t); const T = N * PAS; return M4.T(X(((k * PAS - allure.d) % T + T) % T - T / 2 + PAS / 2), Y(0), 0); });
    for (const y of [-0.62, 0.62, 3.98, 5.22]) P(makeBoxPart(X(-52), Y(y) - 0.03, SOL + 0.09, 104, 0.06, 0.07, '#94a3b8', '#cbd5e1'));
    /* un train de marchandises qui croise le nôtre, de temps en temps */
    const FRET = [...Array.from({ length: 6 }, (_, k) => { const c = ['#b45309', '#0f766e', '#7c2d12', '#475569', '#15803d', '#92400e'][k]; return [makeBoxPart(k * 3.1, -0.8, SOL + 0.35, 2.8, 1.6, 0.12, NOIR, '#334155', { includeBottom: true }), makeBoxPart(k * 3.1 + 0.1, -0.7, SOL + 0.47, 2.6, 1.4, 1.1, c, c), ...[0.5, 2.3].flatMap(a => [-0.72, 0.72].map(b => makeCylHorizY(k * 3.1 + a, b, SOL + 0.3, 0.17, 0.08, 10, NOIR, ACIER, { smooth: true })))]; }).flat(), makeBoxPart(-3.4, -0.78, SOL + 0.35, 3.1, 1.56, 1.35, '#dc2626', '#991b1b', { includeBottom: true }), makeBoxPart(-3.42, -0.6, SOL + 1.05, 0.04, 1.2, 0.4, '#bfe3f2', '#bfe3f2', { includeBottom: true }), ...[-0.45, 0.45].map(b => makeBallPart(-3.44, b, SOL + 0.65, 0.09, 8, 5, '#fff3c4'))];
    L.anim(FRET, t => { const u = (t % 46) / 9; return u > 1 ? M4.T(0, 0, -99) : M4.T(X(60 - 150 * u), Y(4.6), 0); });
    /* ---------- les voitures ---------- */
    VOITURES.forEach(([a, b, c1, c2, sol], i) => {
      const m = (a + b) / 2, w = b - a - 0.2, vue = [];
      for (let k = 0; k < 12; k++) L.rect(a + 0.1 + k * w / 12, -LARG, a + 0.1 + (k + 1) * w / 12, LARG, k % 2 ? sol : '#b9925f');
      L.rect(a + 0.1, -0.42, b - 0.1, 0.42, i === 0 ? '#8b6b46' : c1); L.rect(a + 0.1, -0.36, b - 0.1, 0.36, i === 0 ? '#9a7850' : c2);
      P(makeBoxPart(X(m - w / 2), Y(-LARG - 0.1), -0.32, w, 2 * LARG + 0.2, 0.31, c1, c1, { includeBottom: true }), makeBoxPart(X(m - w / 2), Y(-LARG - 0.12), -0.14, w, 0.02, 0.05, OR, OR, { includeBottom: true }));
      /* le côté du devant est bas : on voit dedans ; celui du fond a ses fenêtres */
      L.box(m, -LARG - 0.04, w, 0.09, 0.2, c2, { top: OR }); L.box(m, LARG + 0.04, w, 0.09, 0.3, c2, { top: OR }); L.box(m, LARG + 0.04, w, 0.09, 0.12, c2, { z: 0.82, ghost: true, top: OR });
      for (let k = 0; k <= 5; k++) L.box(m - w / 2 + 0.05 + k * (w - 0.1) / 5, LARG + 0.04, 0.1, 0.09, 0.52, c2, { z: 0.3, ghost: true }); for (let k = 0; k < 5; k++) vue.push(m - w / 2 + 0.05 + (k + 0.5) * (w - 0.1) / 5);
      for (const x of vue) P(makeBoxPart(X(x) - (w - 0.1) / 10 + 0.05, Y(LARG + 0.03), 0.3, (w - 0.1) / 5 - 0.1, 0.02, 0.52, '#5b83b5', '#5b83b5', { includeBottom: true, alpha: 0.4 }));
      for (const x of [a + 0.14, b - 0.14]) for (const s of [-1, 1]) L.box(x, s * (LARG + 0.52) / 2, 0.08, LARG - 0.52, s < 0 ? 0.34 : 0.62, c2, { top: OR });
      L.rect(b - 0.1, -0.5, b + 0.1, 0.5, '#374151'); P(makeBoxPart(X(b - 0.1), Y(-0.55), -0.3, 0.2, 1.1, 0.28, NOIR, NOIR, { includeBottom: true }));
      for (const x of [a + 1.0, a + 1.7, b - 1.7, b - 1.0]) for (const s of [-1, 1]) L.anim([makeCylHorizY(0, 0, 0, 0.2, 0.08, 14, '#111827', ACIER, { smooth: true }), makeBoxPart(-0.17, s * 0.045 - 0.006, -0.02, 0.34, 0.012, 0.04, NOIR, NOIR, { includeBottom: true })], () => M4.mul(M4.T(X(x), Y(s * 0.78), SOL + 0.36), M4.RY(allure.d / 0.2)));
    });
    /* ---------- la locomotive ---------- */
    { const w = 2; L.rect(9.1, -LARG, 11, LARG, '#6b7280'); for (let k = 0; k < 5; k++) L.line(9.1, -1.28 + k * 0.64, 11, -1.28 + k * 0.64, '#4b5563', 0.03);
      P(makeBoxPart(X(9.1), Y(-LARG - 0.1), -0.32, w, 2 * LARG + 0.2, 0.31, NOIR, NOIR, { includeBottom: true }), makeBoxPart(X(9.1), Y(-LARG - 0.12), -0.16, w, 0.02, 0.06, '#dc2626', '#dc2626', { includeBottom: true }), makeBoxPart(X(11), Y(-0.95), -0.36, 4.1, 1.9, 0.2, '#111827', '#374151', { includeBottom: true }), makeBoxPart(X(11), Y(-0.98), -0.24, 4.1, 0.03, 0.06, '#dc2626', '#dc2626', { includeBottom: true }));
      L.box(10.1, -LARG - 0.04, 1.9, 0.09, 0.26, NOIR, { top: '#dc2626' }); L.box(10.1, LARG + 0.04, 1.9, 0.09, 0.9, NOIR, { top: '#dc2626' }); L.box(11.02, 0, 0.1, 3.2, 0.5, NOIR, { top: '#374151' });
      P(makeCylHorizX(X(12.85), Y(0), 0.52, 0.64, 3.6, 22, '#1f2937', '#374151', { smooth: true }), ...[11.6, 12.5, 13.4].map(x => makeCylHorizX(X(x), Y(0), 0.52, 0.655, 0.06, 22, OR, OR, { smooth: true })), makeCylHorizX(X(14.75), Y(0), 0.52, 0.58, 0.3, 22, '#0b1220', '#111827', { smooth: true }), makeCylHorizX(X(14.92), Y(0), 0.52, 0.2, 0.06, 14, OR, OR, { smooth: true }), makeLathePart(X(14.35), Y(0), 1.08, [[0.16, 0], [0.14, 0.12], [0.15, 0.36], [0.24, 0.5], [0.24, 0.55]], 14, '#111827'), makeDomePart(X(12.9), Y(0), 1.1, 0.24, 0.24, 0.24, 12, 6, OR, { closeBottom: true, smooth: true }), makeCylPart(X(12.05), Y(0), 1.12, 0.05, 0.16, 8, OR, OR, { smooth: true }), makeBallPart(X(12.05), Y(0), 1.32, 0.06, 8, 5, OR), makeCylHorizX(X(15.02), Y(0), 1.12, 0.12, 0.14, 12, NOIR, '#fff7cc', { smooth: true }), makeRodPart([X(11), Y(-0.6), 0.86], [X(14.6), Y(-0.6), 0.86], 0.018, OR));
      P(finalizePart([[[15.1, -0.95, -0.5], [15.1, 0.95, -0.5], [15.7, 0, -0.52], [15.1, 0, -0.12]]].flatMap(([p, q, s, h]) => [{ verts: [p, s, h], color: '#dc2626' }, { verts: [s, q, h], color: '#b91c1c' }, { verts: [p, q, s], color: '#7f1d1d' }]).map(f => ({ ...f, verts: f.verts.map(([x, y, z]) => [X(x), Y(y), z]) })), { center: [X(15.2), Y(0), -0.4] }));
      for (const x of [11.7, 12.75, 13.8]) for (const s of [-1, 1]) L.anim([makeCylHorizY(0, 0, 0, 0.42, 0.09, 20, '#dc2626', '#991b1b', { smooth: true }), makeCylHorizY(0, s * 0.012, 0, 0.36, 0.09, 20, '#1f2937', '#1f2937', { smooth: true }), ...[0, 1, 2, 3, 4].map(k => makeRodPart([0, s * 0.06, 0], [Math.cos(k * TAU / 5) * 0.37, s * 0.06, Math.sin(k * TAU / 5) * 0.37], 0.022, '#dc2626'))], () => M4.mul(M4.T(X(x), Y(s * 1.0), SOL + 0.55), M4.RY(allure.d / 0.42)));
      for (const s of [-1, 1]) L.anim([makeRodPart([-1.25, 0, 0], [1.25, 0, 0], 0.035, '#cbd5e1'), ...[-1.05, 0, 1.05].map(a => makeBallPart(a, s * 0.02, 0, 0.055, 8, 5, OR))], () => { const a = -allure.d / 0.42; return M4.T(X(12.75) + Math.cos(a) * 0.2, Y(s * 1.09), SOL + 0.55 + Math.sin(a) * 0.2); });
      for (let k = 0; k < 11; k++) L.anim(fumee(k % 2 ? '#e2e8f0' : '#cbd5e1'), t => { const u = (t * 0.36 + k / 11) % 1; return M4.mul(M4.T(X(14.35 - 9 * u * (0.5 + allure.v / 14)), Y(0.25 * Math.sin(k * 2 + t)), 1.75 + 1.5 * Math.sqrt(u)), M4.S(0.35 + 1.5 * u)); });
      L.glow(15.2, 0, 1.12, 2.4, '255,240,180', () => 1); }
    /* ---------- le fourgon : le tri du courrier, les bagages, le coffre ---------- */
    L.box(-13.0, 1.38, 2.6, 0.3, 0.95, BOIS, { top: BOIS2 }); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { L.box(-14.12 + i * 0.32, 1.222, 0.26, 0.02, 0.22, '#3b2616', { z: 0.14 + j * 0.27, ghost: true }); if ((i * 3 + j) % 4) L.box(-14.12 + i * 0.32, 1.21, 0.16, 0.02, 0.1, ['#fef3c7', '#f8fafc', '#fbcfe8'][(i + j) % 3], { z: 0.16 + j * 0.27, ghost: true }); }
    const tri = L.gadget({ id: 'tri', x: -13, y: 0.75, at: [-13, 1.3, 1.2], r: 0.5, name: 'Le tri du courrier', verb: 'Trier', icon: '✉️', dur: 2.2, text: 'Le tri du courrier. On range les lettres dans 24 cases pendant que le train roule.', ask: { q: 'Il y a 5 lettres dans chacune des 24 cases. Combien de lettres en tout ?', answer: 120, hint: '24 × 5 : la moitié de 24 × 10.' }, again: 'Un coup de tampon, et hop, dans la bonne case.' });
    fxMove(L, tri, [makeBoxPart(-0.1, -0.005, -0.06, 0.2, 0.01, 0.13, '#f8fafc', '#f8fafc', { includeBottom: true }), makeBoxPart(0.04, -0.012, 0.01, 0.045, 0.01, 0.045, '#dc2626', '#dc2626', { includeBottom: true })], -13, 0.95, 0.4, u => M4.mul(M4.T(0.9 * Math.sin(u * 9), 0.2 * Math.abs(Math.sin(u * 9 * 1.5)), 0.25), M4.RZ(0)));
    P(...[[-14.3, -1.1, 0, 0.8, 0.5, 0.34, '#7c2d12', 0.05], [-14.25, -1.12, 0.34, 0.6, 0.42, 0.24, '#1e3a8a', -0.1], [-13.3, -1.2, 0, 0.6, 0.4, 0.3, '#15803d', 0.1], [-9.7, 1.15, 0, 0.7, 0.5, 0.36, '#92400e', 0]].flatMap(q => malle(X(q[0]), Y(q[1]), ...q.slice(2)))); L.solidRect(-14.3, -1.1, 0.8, 0.5); L.solidRect(-13.3, -1.2, 0.6, 0.4); L.solidRect(-9.7, 1.15, 0.7, 0.5);
    L.box(-10.6, -1.2, 0.62, 0.52, 0.62, '#475569', { top: '#64748b' }); P(makeCylHorizY(X(-10.6), Y(-0.92), 0.34, 0.14, 0.05, 16, OR, '#1f2937', { smooth: true }));
    const coffre = L.gadget({ id: 'coffre', x: -10.6, y: -0.5, at: [-10.6, -1.2, 1.0], r: 0.5, name: 'Le coffre-fort', verb: 'Ouvrir', icon: '🔒', dur: 2.4, text: 'Le coffre-fort du wagon postal. Son code : le nombre de carreaux qui sépare les abscisses −15 et 11.', ask: { q: 'Quel est le code ?', answer: 26, hint: 'De −15 à 0, il y a 15 carreaux. De 0 à 11, il y en a 11.' }, again: 'Clic, clic… Il est vide : le voleur est passé avant toi !' });
    L.anim([makeRodPart([-0.12, 0, 0], [0.12, 0, 0], 0.018, '#f8fafc'), makeRodPart([0, 0, -0.12], [0, 0, 0.12], 0.018, '#f8fafc')], () => M4.mul(M4.T(X(-10.6), Y(-0.885), 0.34), M4.RY(gadgetU(coffre) * 3 * TAU)));
    /* un vélo accroché, une cage et son perroquet */
    { const roue = x => Array.from({ length: 14 }, (_, k) => makeRodPart([X(x) + Math.cos(k * TAU / 14) * 0.2, Y(1.46), 0.42 + Math.sin(k * TAU / 14) * 0.2], [X(x) + Math.cos((k + 1) * TAU / 14) * 0.2, Y(1.46), 0.42 + Math.sin((k + 1) * TAU / 14) * 0.2], 0.014, NOIR)), t = (a, b) => makeRodPart([X(a[0]), Y(1.46), a[1]], [X(b[0]), Y(1.46), b[1]], 0.016, '#dc2626'); P(...roue(-11.1), ...roue(-10.5), t([-11.1, 0.42], [-10.86, 0.7]), t([-10.86, 0.7], [-10.6, 0.7]), t([-10.6, 0.7], [-10.5, 0.42]), t([-11.1, 0.42], [-10.8, 0.42]), t([-10.8, 0.42], [-10.6, 0.7]), t([-10.8, 0.42], [-10.86, 0.76])); }
    /* ---------- les couchettes ---------- */
    for (const x of [-7, -5]) L.box(x, 1.05, 0.07, 1.1, 0.7, BOIS2, { top: OR });
    for (const [x, c] of [[-8, '#2563eb'], [-6, '#0ea5e9'], [-4, '#7c3aed']]) { for (const z of [0.14, 0.56]) { L.box(x, 1.36, 1.7, 0.42, 0.05, BOIS, { z, ghost: true }); L.box(x, 1.36, 1.62, 0.38, 0.07, '#f8fafc', { z: z + 0.05, ghost: true }); L.box(x + 0.22, 1.36, 1.16, 0.4, 0.02, c, { z: z + 0.12, ghost: true }); P(makeBlobPart(X(x - 0.62), Y(1.36), z + 0.15, 0.14, 0.15, 0.05, 9, 5, '#fdf6e3')); } L.solidRect(x, 1.36, 1.76, 0.44); for (const q of [-0.84, 0.84]) L.rod([x + q, 1.17, 0], [x + q, 1.17, 0.72], 0.018, OR); }
    L.gadget({ id: 'couchette', x: -8, y: 0.72, at: [-8, 1.3, 1.05], r: 0.5, name: 'La couchette du haut', verb: 'Grimper sur', icon: '🛏️', dur: 5, text: 'La couchette du haut. On s\'y endort à 22 h 30, bercé par les rails.', ask: { q: 'Tu te réveilles à 6 h 30. Combien d\'heures as-tu dormi ?', answer: 8, hint: 'De 22 h 30 à minuit : une heure et demie. Puis encore 6 heures et demie.' },
      ride: { dur: 5, ease: false, at: u => { const k = Math.max(0, Math.min(1, u / 0.18, (1 - u) / 0.18)); return [X(-8), Y(0.72 + 0.62 * k), 0.7 * k, -Math.PI / 2]; }, over: true }, landed: 'Zzz… Tac-tac, tac-tac. Tu as bien dormi.' });
    const veilleuse = L.gadget({ id: 'veilleuse', x: -4, y: 0.72, at: [-4, 1.5, 1.15], r: 0.5, name: 'La veilleuse', verb: 'Allumer', icon: '💡', toggle: true, dur: 0.6, text: 'La veilleuse du compartiment. Le wagon-lit a 3 compartiments. Dans chacun, un lit en haut et un lit en bas.', ask: { q: 'Combien de voyageurs peuvent dormir dans ce wagon ?', answer: 6, hint: '3 compartiments, 2 lits dans chacun.' }, again: 'Une petite lumière bleue, pour ne réveiller personne.' });
    P(makeBallPart(X(-4), Y(1.56), 0.98, 0.05, 8, 5, '#bfdbfe')); L.glow(-4, 1.5, 0.95, 1.1, '140,180,255', () => gadgetU(veilleuse));
    /* ---------- le restaurant ---------- */
    for (const [x, y] of [[-2, 1.2], [0, 1.2], [2, 1.2], [-1.2, -1.2], [1.2, -1.2]]) { L.box(x, y, 0.62, 0.6, 0.03, '#f8fafc', { z: 0.3, ghost: true }); L.cyl(x, y, 0.045, 0.3, BOIS, { n: 7, ghost: true }); L.solidRect(x, y, 0.6, 0.58); P(makeCylPart(X(x), Y(y), 0.33, 0.028, 0.05, 8, OR, OR), makeConePart(X(x), Y(y), 0.38, 0.085, 0.1, 10, '#f43f5e', { closeBottom: true }), ...[-0.18, 0.18].map(d => makeCylPart(X(x + d), Y(y - 0.06), 0.331, 0.08, 0.008, 12, '#e2e8f0', '#ffffff', { closeBottom: true, smooth: true }))); L.glow(x, y, 0.46, 0.75, '255,190,120', () => 0.85); for (const d of [-0.5, 0.5]) L.chair(x + d, y, d > 0 ? Math.PI : 0, '#9f1239', BOIS); }
    const cloche = L.gadget({ id: 'cloche', x: 0.0, y: 0.62, at: [0, 1.1, 0.95], r: 0.45, name: 'La cloche du dîner', verb: 'Faire tinter', icon: '🔔', dur: 1.6, text: 'La cloche du dîner. Le menu du train coûte 12 €.', ask: { q: 'Combien paient 4 voyageurs pour 4 menus, en euros ?', answer: 48, hint: '4 × 12 : quatre dizaines, et quatre fois 2.' }, again: 'Ding, ding ! Le potage est servi.' });
    L.anim([makeDomePart(0, 0, 0, 0.06, 0.06, 0.07, 12, 5, OR, { closeBottom: true, smooth: true }), makeBallPart(0, 0, 0.08, 0.015, 6, 4, OR)], () => { const u = gadgetU(cloche); return M4.mul(M4.T(X(0.1), Y(1.02), 0.335), M4.RX(0.4 * Math.sin(u * 30) * (1 - u))); });
    const theiere = L.gadget({ id: 'theiere', x: -1.2, y: -0.62, at: [-1.2, -1.15, 0.85], r: 0.45, name: 'La théière', verb: 'Servir', icon: '🍵', dur: 2.4, text: 'La théière. Elle contient 1,5 litre, et une tasse 25 centilitres.', ask: { q: 'Combien de tasses peut-elle remplir ?', answer: 6, hint: '1,5 litre, c\'est 150 centilitres. Quatre tasses font déjà 100 centilitres.' }, again: 'Attention aux virages !' });
    P(makeBlobPart(X(-1.05), Y(-1.02), 0.4, 0.075, 0.065, 0.065, 11, 7, '#0ea5e9'), makeRodPart([X(-0.99), Y(-1.02), 0.39], [X(-0.9), Y(-1.02), 0.45], 0.014, '#0ea5e9'), makeBallPart(X(-1.05), Y(-1.02), 0.475, 0.016, 6, 4, OR)); fxRise(L, theiere, -0.92, -1.02, 0.46, 7, ['#e2e8f0', '#ffffff'], 0.5, { size: 0.045, spread: 0.06, rate: 0.8 });
    /* ---------- le salon ---------- */
    L.box(4.1, 1.28, 1.1, 0.4, 0.5, '#111827', { top: '#1f2937' }); L.box(4.1, 1.04, 1.0, 0.14, 0.05, '#111827', { z: 0.3, ghost: true }); for (let k = 0; k < 14; k++) L.box(3.65 + k * 0.068, 1.03, 0.06, 0.12, 0.012, '#f8fafc', { z: 0.35, ghost: true }); for (let k = 0; k < 13; k++) if (![2, 6, 9].includes(k)) L.box(3.684 + k * 0.068, 1.055, 0.03, 0.07, 0.014, '#111827', { z: 0.362, ghost: true });
    const piano = L.gadget({ id: 'piano', x: 4.1, y: 0.5, at: [4.1, 1.2, 0.95], r: 0.5, name: 'Le piano du salon', verb: 'Jouer du', icon: '🎹', dur: 3, text: 'Le piano du salon. Une valse a 3 temps par mesure.', ask: { q: 'Combien de temps dans 16 mesures de valse ?', answer: 48, hint: '16 × 3 : 10 × 3, puis 6 × 3.' }, again: 'Un, deux, trois… un, deux, trois…', fire: () => [262, 330, 392, 523, 392, 330].forEach((f, k) => SFX.tone(f, 0.35, 'triangle', 0.05, k * 0.36)) });
    fxRise(L, piano, 4.1, 1.05, 0.55, 7, ['#f472b6', '#fde047', '#7dd3fc'], 0.7, { size: 0.05, spread: 0.4, rate: 0.6 });
    L.box(6.6, 1.42, 1.3, 0.24, 0.82, BOIS, { top: BOIS2 }); for (let j = 0; j < 3; j++) for (let k = 0; k < 11; k++) L.box(6.06 + k * 0.107, 1.29, 0.085, 0.04, 0.17 + ((k * 7 + j) % 3) * 0.02, ['#b91c1c', '#1d4ed8', '#15803d', '#ca8a04', '#7c3aed'][(k * 3 + j) % 5], { z: 0.06 + j * 0.26, ghost: true });
    L.look(6.6, 1.3, 0.5, 'La bibliothèque du train', 'Des romans policiers, bien sûr. Presque tous se passent dans un train.');
    for (const [x, y, a, c] of [[5.6, -1.15, 1.2, '#b45309'], [8.2, 1.1, -2.2, '#b45309'], [3.75, -1.15, 1.2, '#0f766e']]) { L.put([makeBlobPart(0, 0, 0.16, 0.2, 0.2, 0.08, 10, 5, c), makeBlobPart(-0.15, 0, 0.31, 0.07, 0.19, 0.18, 9, 5, c), ...[-0.18, 0.18].map(q => makeBlobPart(0, q, 0.24, 0.17, 0.05, 0.05, 8, 4, c)), ...[[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]].map(q => makeCylPart(q[0], q[1], 0, 0.02, 0.09, 6, NOIR, NOIR))], x, y, a); L.solidCirc(x, y, 0.22); }
    L.box(7.2, -1.45, 1.0, 0.1, 0.62, BOIS, { top: BOIS2 }); L.box(7.2, -1.39, 0.9, 0.02, 0.5, '#0f172a', { z: 0.07, ghost: true }); for (let j = 0; j < 4; j++) L.box(7.2, -1.375, 0.76, 0.012, 0.03, j ? '#fde68a' : '#f8fafc', { z: 0.46 - j * 0.11, ghost: true });
    L.gadget({ id: 'horaires', x: 7.2, y: -0.85, at: [7.2, -1.4, 0.95], r: 0.55, name: 'Le tableau des horaires', verb: 'Lire', icon: '🕐', dur: 0.8, text: 'Le tableau des horaires : l\'heure d\'arrivée et l\'heure de départ dans chaque gare.', figure: TABLEAU, again: 'Entre l\'arrivée et le départ, le train est à l\'arrêt.' });
    L.gadget({ id: 'poteaux', x: 8.2, y: 0.55, at: [8.2, 1.5, 1.1], r: 0.42, name: 'La fenêtre du salon', verb: 'Compter les poteaux par', icon: '🌙', dur: 2, text: 'Par la fenêtre, les poteaux défilent : il y en a un tous les 50 mètres.', ask: { q: 'Tu en comptes 20. Combien de mètres le train a-t-il parcourus ?', answer: 1000, hint: '20 × 50 : 2 × 50 = 100, puis fois 10.' }, again: 'Un village dort. Une chouette passe.' });
    /* ---------- la cabine de la locomotive ---------- */
    L.box(10.82, 0.75, 0.16, 0.6, 0.62, '#374151', { top: '#4b5563' }); L.box(10.73, 0.75, 0.02, 0.36, 0.3, '#f97316', { z: 0.1, ghost: true }); L.box(10.72, 0.75, 0.02, 0.24, 0.18, '#fde047', { z: 0.14, ghost: true });
    for (const [x, y, s] of [[9.5, 1.25, 0.2], [9.75, 1.3, 0.16], [9.4, 1.0, 0.13], [9.65, 1.1, 0.14], [9.55, 1.2, 0.12]]) P(makeBallPart(X(x), Y(y), s * 0.7, s, 6, 4, '#111827')); L.solidCirc(9.55, 1.2, 0.34);
    const feu = L.gadget({ id: 'charbon', x: 10.2, y: 0.7, at: [10.75, 0.75, 0.95], r: 0.42, name: 'Le foyer', verb: 'Charger', icon: '🔥', dur: 2.6, text: 'Le foyer de la locomotive. Il lui faut 3 pelletées de charbon par minute.', ask: { q: 'Combien de pelletées en un quart d\'heure ?', answer: 45, hint: 'Un quart d\'heure, c\'est 15 minutes : 15 × 3.' }, again: 'Le feu ronfle, la vapeur monte !' });
    fxFlames(L, feu, 10.68, 0.75, 0.16, 5, 0.07, 0.24); L.glow(10.6, 0.75, 0.3, 1.0, '255,140,50', () => 0.7);
    L.cyl(10.75, -0.55, 0.05, 0.36, ACIER, { n: 8 });
    manette = L.gadget({ id: 'manette', x: 10.15, y: -0.55, at: [10.75, -0.55, 0.95], r: 0.42, name: 'La manette de vitesse', verb: 'Pousser', icon: '🎚️', toggle: true, dur: 1.2, text: 'La manette de vitesse. En ce moment, le train roule à 90 kilomètres par heure.', ask: { q: 'Combien de kilomètres parcourt-il en 20 minutes ?', answer: 30, hint: '20 minutes, c\'est le tiers d\'une heure. Le tiers de 90 ?' }, again: 'Regarde dehors : la campagne file !' });
    L.anim([makeRodPart([0, 0, 0], [0, 0, 0.34], 0.02, '#cbd5e1'), makeBallPart(0, 0, 0.36, 0.045, 8, 5, '#dc2626')], () => M4.mul(M4.T(X(10.75), Y(-0.55), 0.36), M4.RY(-0.5 + gadgetU(manette))));
    L.rod([10.3, 1.55, 1.0], [10.3, -0.2, 1.0], 0.012, OR); L.rod([10.3, -0.9, 1.0], [10.3, -0.2, 1.0], 0.012, OR);
    const sifflet = L.gadget({ id: 'sifflet', x: 9.55, y: -0.6, at: [10.3, -0.9, 1.15], r: 0.42, name: 'Le sifflet à vapeur', verb: 'Tirer', icon: '💨', dur: 1.8, text: 'Le sifflet à vapeur. Le son parcourt 340 mètres en une seconde.', ask: { q: 'Un berger l\'entend 3 secondes plus tard. À combien de mètres est-il ?', answer: 1020, hint: '3 × 340 : 3 × 300, puis 3 × 40.' }, again: 'Tchou-tchouuu !', fire: () => { for (const [f, d] of [[466, 0], [587, 0], [466, 0.5], [587, 0.5]]) SFX.tone(f, d ? 1.0 : 0.35, 'sawtooth', 0.035, d); } });
    fxRise(L, sifflet, 12.05, 0, 1.35, 10, ['#ffffff', '#e2e8f0'], 1.1, { size: 0.14, spread: 0.15, rate: 1.1 });
    /* ---------- à ramasser : cinq billets poinçonnés ---------- */
    [[-14, 0], [-9.6, 0], [-3.6, 0], [2.6, 0], [9.6, 0]].forEach(([x, y], i) => { const q = L.gadget({ id: 'billet' + i, group: 'billets', first: i === 0, item: true, x, y, r: 0.42, name: i === 0 ? 'Les billets perdus' : 'Un billet perdu', verb: 'Ramasser', icon: '🎫', done: 'Cinq billets ! Le contrôleur te remercie : tout le monde est en règle.' }); fxItem(L, q, [makeBoxPart(-0.12, -0.07, 0.03, 0.24, 0.14, 0.012, '#fde68a', '#fef3c7', { includeBottom: true }), makeBoxPart(-0.07, -0.02, 0.043, 0.1, 0.012, 0.004, '#b45309', '#b45309', { includeBottom: true }), makeCylPart(0.08, 0.03, 0.043, 0.018, 0.004, 8, NOIR, NOIR)]); });
    L.poi('Le fourgon postal', -12, 1.0, 1.3, 'Le fourgon postal, tout au bout du train. On y voyage avec les lettres et les malles.', [-12, 0]); L.poi('Les couchettes', -6, 1.0, 1.2, 'Le wagon-lit : trois compartiments, six couchettes.', [-6, 0]); L.poi('Le restaurant', 0, -1.0, 1.0, 'Le wagon-restaurant. L\'origine est juste en son milieu.', [0, 0]); L.poi('Le salon', 6, 1.2, 1.2, 'Le salon : un piano, des livres, de grands fauteuils.', [6, 0]); L.poi('La locomotive', 13, 0, 1.9, 'La locomotive à vapeur. Six grandes roues, reliées par des bielles.', [10, 0]);
    L.cast(1.9, 0.62, 'Un serveur', 'serveur', '« Quand le train penche, je penche aussi. En dix ans, je n\'ai cassé que trois assiettes ! »');
    L.cast(-11.6, 0.55, 'Un facteur', 'postiere', '« Le train a 26 carreaux de long, de −15 à 11. Je le traverse dix fois par nuit : 260 carreaux ! »');
    L.cast(10.3, 0.0, 'Le mécanicien', 'mecano', '« À 90 km/h, on fait 1 kilomètre et demi chaque minute. »');
    L.spot(-2.4, 0.0, 0.8, '🚂', 'Le train de nuit', 'Sur une droite graduée, un seul nombre suffit pour dire où l\'on est. Ici, il t\'en faut presque un seul aussi !');
    L.spawn(-1, 0, 0);
    return C;
  },
  quest: {
    title: 'Le voleur du train de nuit', piece: 'la vis du Compas',
    intro: 'La vis du Compas d\'Or voyageait dans le coffre du train de nuit. Elle a disparu, et le train ne s\'arrête pas : le voleur est à bord !',
    steps: [
      { lvl: '5e', title: 'Le contrôleur', at: [-4, 0], who: { id: 'controleurnuit', name: 'Le contrôleur', look: 'controleur', off: [0.3, -0.55] },
        clue: 'Le contrôleur t\'attend au point (−4 ; 0).',
        hint: 'L\'origine est au milieu du restaurant. −4, c\'est 4 carreaux vers l\'arrière du train.',
        found: '« Le coffre est vide ! Un passager n\'a pas dormi dans sa couchette. Va voir. »' },
      { lvl: '5e', title: 'Le lit vide', at: [-6, 1],
        clue: 'Tu es à l\'abscisse −4. Recule encore de 2. Ordonnée : 1.',
        hint: 'Reculer, c\'est aller vers l\'arrière du train : tu t\'éloignes encore de zéro.',
        trace: 'mot', found: 'Le lit est froid. Sous l\'oreiller, un mot : « Rendez-vous au piano, à minuit. »',
        proof: [['vec', [-4, 0], [-6, 0]], ['pt', [-6, 1], '(−6 ; 1)']],
        quiz: { q: 'Range ces abscisses de la plus petite à la plus grande : −6 ; 2 ; −4.', opts: ['−6 ; −4 ; 2', '2 ; −4 ; −6', '−4 ; −6 ; 2', '2 ; −6 ; −4'], ok: 0, why: 'De l\'arrière vers l\'avant du train : −6, puis −4, puis 2.' } },
      { lvl: '5e', title: 'La pianiste', at: [4.5, 0], who: { id: 'pianistenuit', name: 'La pianiste', look: 'chanteuse', off: [0.2, -0.55] }, diagnose: p => (p[1] === 0 && (p[0] === 4 || p[0] === 5) ? 'Presque ! Le milieu tombe entre deux carreaux.' : null),
        clue: 'La pianiste est exactement au milieu, entre les abscisses 3 et 6. Ordonnée : 0.',
        hint: 'De 3 à 6, il y a 3 carreaux. Avance de la moitié de 3.',
        found: '« Il m\'a demandé une musique qui va vite. Il regardait tout le temps l\'heure du prochain arrêt. »',
        proof: [['seg', [3, 0], [6, 0]], ['pt', [3, 0], '3'], ['pt', [6, 0], '6'], ['pt', [4.5, 0], '4,5']] },
      { lvl: '6e', title: 'Les horaires', at: [10, 0], see: 'horaires',
        clue: 'Lis le tableau des horaires. Abscisse : combien de minutes le train s\'arrête-t-il à Mont-Gradin ? Ordonnée : 0.',
        hint: 'Il arrive à 23 h 55 et repart à 0 h 05. Compte jusqu\'à minuit, puis après minuit.',
        trace: 'huile', found: 'Des traces d\'huile de moteur. Drôle d\'idée, dans un train à vapeur… Il prépare sa fuite !',
        proof: [['pt', [10, 0], '10 minutes']],
        quiz: { q: 'Le train part de Géomé-Ville à 21 h 10 et arrive à Pont-Courbe à 22 h 40. Combien de temps roule-t-il ?', opts: ['1 h 10', '1 h 30', '1 h 50', '2 h 30'], ok: 1, why: 'De 21 h 10 à 22 h 10, une heure. Puis 30 minutes jusqu\'à 22 h 40.' } },
      { lvl: '5e', title: 'Le lapin du magicien', at: [2, 0], who: { id: 'livr', name: 'Le magicien', look: 'magicien', off: [0.3, -0.55] },
        deliver: { item: { name: 'le lapin du magicien', kind: 'lapin', col: '#f8fafc', col2: '#fbcfe8' }, spots: [[-12, 0], [-8, 0], [8, 0]],
          wrong: p => `« Ce n'est pas mon lapin ! Celui-là était à l'abscisse ${String(p[0]).replace('-', '−')}. Le mien est aussi loin de zéro que 12, mais de l'autre côté. »` },
        clue: 'Le lapin. Abscisse : l\'opposé de 12. Ordonnée : 0. Ramène-le en (2 ; 0).',
        hint: 'L\'opposé de 12 est aussi loin de zéro que 12, mais vers l\'arrière du train.',
        found: '« Abracadabra, merci ! Ton voleur s\'est caché derrière les malles, au bout du train. »',
        proof: [['pt', [-12, 0], 'le lapin'], ['pt', [0, 0], '0']] },
      { lvl: '5e', title: 'Au bout du train', at: [-14, 0], poursuite: 'rail', who: { id: 'eclair', ...THIEF('Zip l\'Éclair', '#f97316', '#1f2937'), off: [-0.3, 0.45] },
        clue: 'Abscisse : −5 − 9. Ordonnée : 0.',
        hint: 'Pars de −5 et recule de 9 : tu t\'éloignes encore de zéro.',
        found: 'Zip l\'Éclair ! « Tu ne m\'auras pas ! » Il saute du train… droit dans son kart !',
        proof: [['vec', [-5, 0], [-14, 0]], ['pt', [-14, 0], '−14']] }
    ]
  }
};
