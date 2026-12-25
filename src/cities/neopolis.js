/* Néopolis, l'an 2326 — le plus grand monde du jeu : une cité ronde de 33 carreaux de côté, qui flotte au-dessus des nuages.
   Repère : origine au centre, 1 carreau = 100 m, coordonnées de −16 à 16 (4e-3e : relatifs, symétrie centrale, quart de tour, homothétie, Pythagore, somme et différence).
   Au milieu, la Flèche. Quatre quartiers, un par quart du repère : les Tours (+ ; +), les Jardins suspendus (− ; +), le Spatioport (− ; −), les Ateliers (+ ; −).
   L'aérotrain en fait le tour : d'une gare à la suivante, c'est un quart de tour autour du centre. Les propulseurs lancent par-dessus la Flèche : c'est la symétrie de centre (0 ; 0).
   Manipulations : les quatre gares, les deux propulseurs, l'ascenseur de la Flèche, l'hologramme qui agrandit, la navette, la tour de contrôle (l'altitude, troisième coordonnée),
   le robot géant (programme de calcul), la ferme verticale (volumes, pourcentages), deux casse-tête, et les cristaux à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { isDone } from '../game/save.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeDomePart, makePyramid, makeRingPart, makeRodPart, makeRotZBox, makeVaultPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const R = 16.6, RAIL = 13, GARE = 12, HAUT = 1.6;   /* le bord de la cité ; le rayon de l'aérotrain ; où l'on attend ; la hauteur du rail */
const NACRE = '#f3f6fb', PERLE = '#dfe7f0', DALLE = '#e9eef6', ACIER = '#94a3b8', NUIT = '#1e293b', VERRE = '#7dd3fc', VERRE2 = '#38bdf8', CYAN = '#22d3ee', ROSE = '#e879f9', OR = '#facc15', VERT = '#4ade80', VIOLET = '#8b5cf6';
const doux = u => u * u * (3 - 2 * u), monte = (u, k) => Math.min(1, u / k, (1 - u) / k);   /* un mouvement qui part et s'arrête en douceur ; de 0 à 1 et retour, au début et à la fin */

export default {
  id: 'neopolis',
  label: 'Néopolis, 2326', icon: '🚀', meta: '1 carreau = 100 m • origine au centre, de −16 à 16', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true, survol: true,
  build() {
    const { C, L } = makeLieu('neopolis', { size: 40, half: 16, salle: true, bg: '#bfdcff', seed: 2326, walkers: 16, crowd: ['neoA', 'neoB', 'neoC', 'neoD', 'ingenieure', 'neoA', 'cosmonaute', 'neoC'], shape: (x, y) => Math.hypot(x, y) < R });
    const X = L.X, Y = L.Y, rnd = mulberry32(2326), P = (...parts) => C.parts.push(...parts), T = (x, y, z) => M4.T(X(x), Y(y), z);
    C.clip = [-20, -20, C.size + 20, C.size + 20];   /* les nuages passent autour et dessous */

    /* ---------- la cité flottante : la dalle ronde, sa coque, ses réacteurs ---------- */
    L.disc(0, 0, R + 0.5, PERLE, 96);
    for (const [r, z, h, col] of [[R + 0.5, -0.9, 0.88, '#cbd5e1'], [R + 0.62, -0.62, 0.16, CYAN], [R - 1.6, -1.8, 0.9, ACIER], [11, -2.7, 0.9, '#64748b'], [5, -3.6, 0.9, '#475569']]) P(makeCylPart(X(0), Y(0), z, r, h, 72, col, col, { smooth: true }));
    for (let k = 0; k < 24; k++) { const a = k / 24 * TAU; P(makeBoxPart(X(Math.cos(a) * (R + 0.4)) - 0.09, Y(Math.sin(a) * (R + 0.4)) - 0.09, 0, 0.18, 0.18, 0.2, NACRE, k % 2 ? CYAN : ROSE)); }   /* les balises du bord */
    for (let k = 0; k < 14; k++) {   /* les nuages : ils tournent lentement autour, un peu plus bas */
      const a0 = k / 14 * TAU + rnd() * 0.3, r = R + 3 + rnd() * 5, z = -1.2 - rnd() * 1.8, s = 0.8 + rnd() * 0.9, v = 0.008 + rnd() * 0.008;
      L.anim([makeBlobPart(0, 0, 0, 1.5 * s, 0.8 * s, 0.42 * s, 10, 5, '#ffffff'), makeBlobPart(1.0 * s, 0.25 * s, -0.1, 0.9 * s, 0.6 * s, 0.32 * s, 8, 4, '#f1f7ff'), makeBlobPart(-1.0 * s, -0.1, -0.08, 0.8 * s, 0.55 * s, 0.3 * s, 8, 4, '#f1f7ff')], t => M4.mul(T(Math.cos(a0 + t * v) * r, Math.sin(a0 + t * v) * r, z), M4.RZ(a0 + t * v + 1.57)));
    }

    /* ---------- le sol : quatre quartiers, l'anneau, les avenues des axes, la place ---------- */
    const quart = (k, col) => { const g = 0.55, r0 = 4.2, r1 = R - 0.35, arc = (r, d) => Array.from({ length: 19 }, (_, i) => { const e = Math.asin(g / r), a = k * Math.PI / 2 + e + (Math.PI / 2 - 2 * e) * (d ? 18 - i : i) / 18; return [Math.cos(a) * r, Math.sin(a) * r]; }); L.poly([...arc(r0, false), ...arc(r1, true)].reverse(), col); };
    ['#d3e4f7', '#c5e6c9', '#c3cedd', '#e6dcf3'].forEach((col, k) => quart(k, col));
    L.ring(0, 0, 8, 9, DALLE, 72);
    L.rect(-R + 0.3, -0.55, R - 0.3, 0.55, DALLE); L.rect(-0.55, -R + 0.3, 0.55, R - 0.3, DALLE);
    L.disc(0, 0, 4.2, NACRE, 64);
    for (const [r, col] of [[3.9, CYAN], [2.6, ROSE], [7.95, CYAN], [9.05, CYAN]]) L.ring(0, 0, r - 0.03, r + 0.03, col, 72);

    /* ---------- la Flèche : 800 m de haut, trois anneaux qui tournent, et le Cœur d'énergie tout en haut (il revient quand l'enquête est résolue) ---------- */
    P(makeCylPart(X(0), Y(0), 0, 1.1, 0.35, 32, NACRE, PERLE, { smooth: true }), makeCylPart(X(0), Y(0), 0.35, 0.95, 0.08, 32, CYAN, CYAN, { smooth: true }), makeConePart(X(0), Y(0), 0.43, 0.8, 7.6, 20, NACRE, { smooth: true }));
    for (let k = 0; k < 6; k++) { const a = k * TAU / 6; L.rod([Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0.3], [Math.cos(a) * 0.34, Math.sin(a) * 0.34, 4.6], 0.045, k % 2 ? VERRE2 : ACIER); }
    for (const [z, r] of [[2.2, 0.72], [3.6, 0.56], [5.0, 0.42]]) P(makeCylPart(X(0), Y(0), z, r, 0.18, 24, VERRE2, NACRE, { smooth: true, closeBottom: true }));
    P(makeCylPart(X(0), Y(0), 6.3, 0.62, 0.14, 24, NACRE, '#e2e8f0', { smooth: true, closeBottom: true }), makeRingPart(X(0), Y(0), 0.58, 0.63, 6.44, 0.12, [VERRE], null, 24));   /* la terrasse panoramique */
    [[3.0, 1.35, 0.5, CYAN, 0.35], [4.4, 1.05, -0.7, ROSE, -0.3], [5.7, 0.85, 0.9, OR, 0.42]].forEach(([z, r, v, col, tilt]) => L.anim([makeRingPart(0, 0, r - 0.06, r + 0.06, -0.04, 0.08, [NACRE, NACRE, col], null, 30)], t => M4.mul(T(0, 0, z), M4.RX(tilt), M4.RZ(t * v))));
    const pleine = () => (isDone('neopolis') ? 1 : 0.35);   /* sans son Cœur, la Flèche pâlit */
    L.anim([makeBlobPart(0, 0, 0, 0.2, 0.2, 0.42, 6, 4, CYAN), makeBlobPart(0, 0, 0, 0.1, 0.1, 0.55, 6, 4, '#ecfeff')], t => (isDone('neopolis') ? M4.mul(T(0, 0, 8.6 + 0.06 * Math.sin(t * 2)), M4.RZ(t)) : M4.S(0)));
    L.glow(0, 0, 8.4, 2.6, '120,230,255', () => pleine() * (0.7 + 0.3 * Math.sin(C.t0 = (C.t0 || 0) + 0.03)));
    L.solidCirc(0, 0, 1.12); L.poi('La Flèche', 0, 0, 8.8, 'La Flèche de Néopolis : 800 m de haut, soit 8 carreaux posés debout. C\'est l\'origine du repère : le point (0 ; 0).');

    /* ---------- le quartier des Tours (+ ; +) ---------- */
    const antenne = (x, y, z, h) => P(makeCylPart(X(x), Y(y), z, 0.02, h, 5, ACIER, ACIER), makeBallPart(X(x), Y(y), z + h, 0.05, 6, 4, ROSE));
    const torsade = (x, y, s, n, da) => { for (let i = 0; i < n; i++) { const k = s * (1 - 0.018 * i), z = i * 0.42; P(makeRotZBox(X(x), Y(y), z, k, k, 0.34, i * da, i % 2 ? VERRE : VERRE2, VERRE), makeRotZBox(X(x), Y(y), z + 0.34, k + 0.09, k + 0.09, 0.08, i * da, NACRE, NACRE, { includeBottom: true })); } antenne(x, y, n * 0.42, 0.6); L.solidRect(x, y, s, s); };
    const ronde = (x, y, r, niveaux) => { let z = 0; niveaux.forEach(([k, h], i) => { P(makeCylPart(X(x), Y(y), z, r * k, h, 24, i % 2 ? VERRE2 : VERRE, NACRE, { smooth: true })); for (let q = 0.3; q < h - 0.1; q += 0.42) P(makeCylPart(X(x), Y(y), z + q, r * k + 0.03, 0.06, 24, NACRE, NACRE, { smooth: true, closeBottom: true })); z += h; }); P(makeDomePart(X(x), Y(y), z, r * 0.62, r * 0.62, r * 0.6, 16, 4, NACRE, { closeBottom: true })); antenne(x, y, z + r * 0.58, 0.55); L.solidCirc(x, y, r + 0.03); };
    const soucoupe = (x, y, h, col) => {   /* une tour-soucoupe : trois pieds, un fût, un grand disque habité */
      for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + 0.4; L.rod([x + Math.cos(a) * 0.48, y + Math.sin(a) * 0.48, 0], [x + Math.cos(a) * 0.1, y + Math.sin(a) * 0.1, h * 0.7], 0.05, NACRE); }
      P(makeCylPart(X(x), Y(y), 0, 0.17, h, 12, ACIER, ACIER, { smooth: true }), makeBlobPart(X(x), Y(y), h, 1.15, 1.15, 0.26, 24, 6, NACRE), makeRingPart(X(x), Y(y), 1.0, 1.2, h - 0.05, 0.1, [col, NACRE], null, 24), makeDomePart(X(x), Y(y), h + 0.16, 0.62, 0.62, 0.42, 16, 4, VERRE, { closeBottom: true })); antenne(x, y, h + 0.56, 0.4); L.solidCirc(x, y, 0.55);
    };
    torsade(4.6, 4.6, 1.35, 13, 0.13); ronde(6.6, 2.7, 0.66, [[1, 2.2], [0.82, 1.4]]); ronde(2.7, 6.6, 0.66, [[1, 1.8], [0.82, 1.3]]);
    for (const [a, b] of [[[6.35, 3.2], [5.1, 4.15]], [[3.2, 6.35], [4.15, 5.1]]]) { L.rod([...a, 1.5], [...b, 1.5], 0.09, NACRE); L.rod([...a, 1.62], [...b, 1.62], 0.06, VERRE); }   /* les passerelles de verre */
    soucoupe(11.0, 2.2, 3.4, CYAN); soucoupe(2.2, 11.0, 2.8, ROSE);
    for (let k = 0; k < 4; k++) { const w = 1.15 - 0.26 * k, z = k * 0.6; P(makeBoxPart(X(7.9) - w, Y(7.9) - w, z, 2 * w, 2 * w, 0.6, k % 2 ? VERRE : VERRE2, '#86cf8f')); for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P(makeBallPart(X(7.9 + sx * (w - 0.13)), Y(7.9 + sy * (w - 0.13)), z + 0.7, 0.12, 7, 4, '#3f9a4a')); }
    P(makePyramid(X(7.9), Y(7.9), 2.4, 0.24, 0.24, 1.1, CYAN)); L.solidRect(7.9, 7.9, 2.3, 2.3);
    L.poi('La Tour torsadée', 4.6, 4.6, 6.2, 'La Tour torsadée : 13 étages géants, et chacun tourne de 7,5° par rapport à celui du dessous. Du premier au dernier : 12 × 7,5 = 90°, un quart de tour.');
    L.poi("L'Arcologie", 7.9, 7.9, 3.3, "L'Arcologie : une pyramide-village. Quatre jardins carrés empilés, 60 000 habitants, et pas une seule voiture au sol.");
    L.poi('La tour-soucoupe', 11.0, 2.2, 4.4, 'La tour-soucoupe : son disque fait 240 m de diamètre. Il tourne si lentement que personne ne renverse son thé.');

    /* ---------- les Jardins suspendus (− ; +) : le lac, l'île volante et sa cascade, la serre, les arbres-tours ---------- */
    L.pond(-4.3, 4.3, 1.3, 1.2, '#7dd3fc');
    P(makeBlobPart(X(-4.4), Y(4.7), 3.0, 1.0, 0.85, 0.5, 14, 5, '#a8a29e'), makeCylPart(X(-4.4), Y(4.7), 3.06, 1.04, 0.22, 20, '#8d877c', '#7cc27f', { smooth: true }), makeCylPart(X(-4.6), Y(4.95), 3.28, 0.05, 0.3, 6, '#7c5a3a', '#7c5a3a'), makeBallPart(X(-4.6), Y(4.95), 3.75, 0.3, 9, 6, '#4f9a4a'), makeBallPart(X(-4.05), Y(5.05), 3.45, 0.19, 8, 5, '#65b05c'), makeCylPart(X(-4.25), Y(4.15), 3.29, 0.3, 0.012, 12, VERRE, '#bae6fd'));
    P(makeCylPart(X(-4.2), Y(3.75), 0, 0.13, 3.2, 10, '#bae6fd', '#e0f2fe', { smooth: true, alpha: 0.55 }));
    for (let k = 0; k < 7; k++) L.anim([makeBallPart(0, 0, 0, 0.06, 5, 3, '#ffffff')], t => { const u = (t * 0.55 + k / 7) % 1; return T(-4.2 + 0.09 * Math.sin(k * 2.4), 3.75 + 0.09 * Math.cos(k * 2.4), 3.2 * (1 - u * u)); });
    L.anim([makeRingPart(0, 0, 0.2, 0.24, 0, 0.012, ['#f0f9ff'], null, 14)], t => { const u = (t * 0.5) % 1; return M4.mul(T(-4.2, 3.75, 0.02), M4.S(0.6 + u * 2.4, 0.6 + u * 2.4, 1 - u * 0.5)); });
    P(makeDomePart(X(-7.9), Y(7.9), 0, 1.35, 1.35, 1.25, 20, 6, '#a5f3fc', { alpha: 0.38 }), makeRingPart(X(-7.9), Y(7.9), 1.32, 1.44, 0, 0.12, [NACRE], null, 28));
    for (let k = 0; k < 6; k++) { const a = k * TAU / 6, q = i => { const f = i * Math.PI / 12; return [-7.9 + Math.cos(a) * 1.36 * Math.cos(f), 7.9 + Math.sin(a) * 1.36 * Math.cos(f), 1.26 * Math.sin(f)]; }; for (let i = 0; i < 6; i++) L.rod(q(i), q(i + 1), 0.022, NACRE); }
    for (const [dx, dy, h, col] of [[0, 0, 0.72, '#3f9a4a'], [0.6, 0.3, 0.4, '#65b05c'], [-0.5, 0.45, 0.5, '#4f9a4a'], [-0.2, -0.65, 0.36, '#86cf6f'], [0.55, -0.5, 0.44, ROSE]]) P(makeCylPart(X(-7.9 + dx), Y(7.9 + dy), 0, 0.035, h * 0.6, 6, '#7c5a3a', '#7c5a3a'), makeBallPart(X(-7.9 + dx), Y(7.9 + dy), h * 0.8, h * 0.32, 8, 5, col));
    L.solidCirc(-7.9, 7.9, 1.44);
    const arbreTour = (x, y, h, col) => {   /* un arbre-tour : un fût couvert de plantes, une couronne de branches qui récolte le soleil */
      P(makeCylPart(X(x), Y(y), 0, 0.15, h, 10, '#7c6aa8', '#7c6aa8', { smooth: true }), ...[0.35, 0.8, 1.25].filter(z => z < h).map(z => makeBlobPart(X(x), Y(y), z, 0.21, 0.21, 0.13, 9, 4, '#5cae63')));
      for (let k = 0; k < 12; k++) { const a = k * TAU / 12, c = Math.cos(a), s = Math.sin(a); L.rod([x + c * 0.1, y + s * 0.1, h - 0.25], [x + c * 0.5, y + s * 0.5, h + 0.22], 0.025, col); L.rod([x + c * 0.5, y + s * 0.5, h + 0.22], [x + c * 0.98, y + s * 0.98, h + 0.32], 0.02, col); }
      P(makeRingPart(X(x), Y(y), 0.93, 1.03, h + 0.28, 0.06, [col, NACRE], null, 24), makeRingPart(X(x), Y(y), 0.47, 0.54, h + 0.2, 0.05, [NACRE], null, 18), ...Array.from({ length: 6 }, (_, k) => makeBallPart(X(x + Math.cos(k * TAU / 6 + 0.26) * 0.75), Y(y + Math.sin(k * TAU / 6 + 0.26) * 0.75), h + 0.36, 0.13, 7, 4, k % 2 ? '#65b05c' : '#4f9a4a')));
      L.solidCirc(x, y, 0.22);
    };
    arbreTour(-10.9, 2.7, 2.3, ROSE); arbreTour(-2.4, 10.9, 2.0, CYAN); arbreTour(-6.6, 2.2, 1.6, OR); arbreTour(-10.7, 9.6, 2.1, VIOLET);
    P(...Array.from({ length: 6 }, (_, k) => [makeCylPart(X(-2.7), Y(6.9), k * 0.42, 0.5, 0.3, 16, VERRE, NACRE, { smooth: true }), makeRingPart(X(-2.7), Y(6.9), 0.5, 0.64, k * 0.42 + 0.26, 0.05, ['#5cae63', '#86cf6f'], null, 20)]).flat(), makeDomePart(X(-2.7), Y(6.9), 2.4, 0.46, 0.46, 0.3, 14, 3, VERRE, { closeBottom: true })); L.solidCirc(-2.7, 6.9, 0.66);
    L.poi('La serre aux nuages', -7.9, 7.9, 1.7, 'La serre aux nuages : une demi-sphère de 135 m de rayon. Il y pleut tous les jours à 7 h, pile.');
    L.poi("L'île volante", -4.4, 4.6, 4.2, "L'île volante : elle flotte à 300 m. Sa cascade verse 40 m³ d'eau par minute, et le lac la lui renvoie.", [-4, 6]);

    /* ---------- le Spatioport (− ; −) : l'aire de lancement et sa navette, la tour de contrôle, le hangar, les astronefs garés, le radar ---------- */
    const [nx, ny] = [-7.9, -7.9];
    P(makeCylPart(X(nx), Y(ny), 0, 1.55, 0.05, 36, '#475569', '#64748b', { smooth: true }), makeRingPart(X(nx), Y(ny), 1.2, 1.32, 0.05, 0.02, [OR, NUIT], null, 32));
    for (const s of [-1, 1]) { P(makeBoxPart(X(nx + s * 0.95) - 0.1, Y(ny + 0.6) - 0.1, 0.05, 0.2, 0.2, 2.4, ACIER, NACRE)); L.rod([nx + s * 0.85, ny + 0.55, 2.1], [nx + s * 0.42, ny + 0.2, 2.1], 0.035, ROSE); }
    L.solidCirc(nx, ny, 0.72); for (const s of [-1, 1]) L.solidRect(nx + s * 0.95, ny + 0.6, 0.2, 0.2);
    const astronef = (x, y, ang, col) => { L.put([makeBlobPart(0, 0, 0.24, 0.55, 0.2, 0.13, 14, 5, NACRE), makeBlobPart(0.2, 0, 0.33, 0.18, 0.11, 0.08, 9, 4, VERRE2), makeRotZBox(-0.2, 0.26, 0.2, 0.34, 0.36, 0.035, -0.4, col, col, { includeBottom: true }), makeRotZBox(-0.2, -0.26, 0.2, 0.34, 0.36, 0.035, 0.4, col, col, { includeBottom: true }), ...[-0.12, 0.12].map(d => makeBallPart(-0.52, d, 0.24, 0.07, 7, 4, CYAN)), ...[[0.25, 0.1], [0.25, -0.1], [-0.25, 0]].map(q => makeCylPart(q[0], q[1], 0, 0.02, 0.18, 5, ACIER, ACIER))], x, y, ang); L.solidCirc(x, y, 0.5); };
    astronef(-2.6, -10.8, 0.5, ROSE); astronef(-4.6, -10.6, 0.9, CYAN); astronef(-10.9, -10.2, 0.8, OR);
    P(makeCylPart(X(-4.5), Y(-4.5), 0, 0.3, 2.3, 14, NACRE, NACRE, { smooth: true }), makeCylPart(X(-4.5), Y(-4.5), 2.3, 0.62, 0.42, 10, VERRE2, NACRE, { closeBottom: true }), makeCylPart(X(-4.5), Y(-4.5), 2.72, 0.68, 0.08, 10, NACRE, NACRE, { closeBottom: true }), makeCylPart(X(-4.5), Y(-4.5), 0.9, 0.32, 0.1, 14, ROSE, ROSE, { smooth: true })); L.solidCirc(-4.5, -4.5, 0.34);
    L.anim([makeCylPart(0, 0, 0, 0.02, 0.2, 5, ACIER, ACIER), makeRotZBox(0, 0, 0.18, 0.5, 0.06, 0.1, 0, ROSE, NACRE, { includeBottom: true })], t => M4.mul(T(-4.5, -4.5, 2.8), M4.RZ(t * 1.4)));
    P(makeVaultPart(X(-11.0), Y(-2.7), 0, 1.9, 0.85, 0.95, 12, '#cbd5e1'), makeVaultPart(X(-10.35), Y(-2.7), 0, 0.12, 0.89, 0.99, 12, CYAN)); L.box(-10.03, -2.7, 0.03, 1.2, 0.6, NUIT, { ghost: true }); L.solidRect(-11.0, -2.7, 1.95, 1.75);
    P(makeCylPart(X(-6.8), Y(-2.4), 0, 0.2, 0.12, 10, ACIER, ACIER, { smooth: true }), makeCylPart(X(-6.8), Y(-2.4), 0.12, 0.05, 0.75, 6, ACIER, ACIER)); L.anim([makeDomePart(0, 0, -0.28, 0.55, 0.55, -0.24, 16, 3, NACRE, { closeBottom: true }), makeRodPart([0, 0, -0.28], [0, 0, 0.16], 0.015, ACIER), makeBallPart(0, 0, 0.18, 0.05, 6, 4, ROSE)], t => M4.mul(T(-6.8, -2.4, 1.15), M4.RZ(t * 0.35), M4.RY(0.7))); L.solidCirc(-6.8, -2.4, 0.22);
    for (const [dx, dy, r] of [[0, 0, 0.42], [0.85, 0.3, 0.34], [0.2, 0.85, 0.3]]) { P(makeBallPart(X(-4.9 + dx), Y(-9.3 + dy), r + 0.12, r, 12, 8, NACRE, { band: OR }), makeCylPart(X(-4.9 + dx), Y(-9.3 + dy), 0, r * 0.6, 0.2, 10, ACIER, ACIER, { smooth: true })); L.solidCirc(-4.9 + dx, -9.3 + dy, r); }   /* les sphères de carburant */
    P(makeCylPart(X(11.4), Y(11.4), 0, 0.42, 0.5, 14, NUIT, '#475569', { smooth: true }), makeCylPart(X(11.4), Y(11.4), 0.5, 0.3, 0.3, 14, CYAN, NACRE, { smooth: true }), ...[-0.1, 0.1].map(d => makeCylPart(X(11.4 + d), Y(11.4), 0.8, 0.012, 16, 4, ACIER, ACIER))); L.solidCirc(11.4, 11.4, 0.45);   /* l'ascenseur orbital : deux câbles tendus jusqu'à la station, et sa cabine */
    L.anim([makeCylPart(0, 0, 0, 0.19, 0.34, 12, NACRE, CYAN, { smooth: true, closeBottom: true }), makeCylPart(0, 0, 0.1, 0.195, 0.12, 12, VERRE2, VERRE2, { smooth: true })], t => { const u = (t * 0.03) % 2; return T(11.4, 11.4, 0.8 + 14 * doux(u < 1 ? u : 2 - u)); });
    L.poi("L'ascenseur orbital", 11.4, 11.4, 2.2, "L'ascenseur orbital : un câble de 36 000 km jusqu'à la station. À 300 km/h, le voyage dure 120 heures, soit 5 jours.", [11, 11]);
    L.poi('Le spatioport', nx, ny, 4.6, 'Le spatioport : trois départs par jour pour la Lune, un par semaine pour Mars.', [-8, -10]);
    L.poi('Le hangar', -11.0, -2.7, 1.3, 'Le hangar : on y répare les astronefs. 190 m de long, 170 m de large.', [-9, -3]);

    /* ---------- les Ateliers (+ ; −) : le robot géant, le projecteur d'hologrammes, la fabrique de drones ---------- */
    const [rx, ry] = [7.9, -7.9];
    P(makeCylPart(X(rx), Y(ry), 0, 0.95, 0.14, 8, NUIT, '#475569', { smooth: true }), ...[-0.24, 0.24].flatMap(d => [makeBoxPart(X(rx + d) - 0.14, Y(ry) - 0.2, 0.14, 0.28, 0.4, 0.12, NUIT, NUIT), makeBoxPart(X(rx + d) - 0.1, Y(ry) - 0.1, 0.26, 0.2, 0.2, 0.85, ACIER, ACIER)]),
      makeBoxPart(X(rx) - 0.46, Y(ry) - 0.26, 1.11, 0.92, 0.52, 0.95, NACRE, PERLE, { includeBottom: true }), makeBoxPart(X(rx) - 0.2, Y(ry) - 0.29, 1.4, 0.4, 0.03, 0.4, CYAN, CYAN, { includeBottom: true }), makeCylPart(X(rx), Y(ry), 2.06, 0.12, 0.12, 8, ACIER, ACIER),
      makeBoxPart(X(rx) - 0.32, Y(ry) - 0.25, 2.18, 0.64, 0.5, 0.5, NACRE, PERLE, { includeBottom: true }), makeBoxPart(X(rx) - 0.26, Y(ry) - 0.28, 2.32, 0.52, 0.03, 0.2, NUIT, NUIT, { includeBottom: true }), ...[-0.13, 0.13].map(d => makeBallPart(X(rx + d), Y(ry - 0.285), 2.42, 0.06, 8, 5, CYAN)), makeCylPart(X(rx), Y(ry), 2.68, 0.02, 0.25, 5, ACIER, ACIER), makeBallPart(X(rx), Y(ry), 2.96, 0.06, 7, 4, ROSE)); L.solidCirc(rx, ry, 0.97);
    P(makeCylPart(X(4.6), Y(-4.6), 0, 0.62, 0.12, 24, NUIT, '#334155', { smooth: true }), makeRingPart(X(4.6), Y(-4.6), 0.42, 0.5, 0.12, 0.03, [ROSE, CYAN], null, 24)); for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + 0.5; L.rod([4.6 + Math.cos(a) * 0.55, -4.6 + Math.sin(a) * 0.55, 0.12], [4.6 + Math.cos(a) * 0.4, -4.6 + Math.sin(a) * 0.4, 0.5], 0.03, ACIER); } L.solidCirc(4.6, -4.6, 0.64);
    P(makeCylPart(X(11.0), Y(-2.7), 0, 0.85, 1.3, 6, '#c4b5fd', NACRE), makeCylPart(X(11.0), Y(-2.7), 0.5, 0.88, 0.3, 6, VERRE2, VERRE2, { closeBottom: true }), makeCylPart(X(11.0), Y(-2.7), 1.3, 0.5, 0.25, 6, NACRE, CYAN)); L.solidCirc(11.0, -2.7, 0.88);
    P(makeCylPart(X(2.7), Y(-10.8), 0, 0.75, 0.9, 20, NACRE, PERLE, { smooth: true }), makeCylPart(X(2.7), Y(-10.8), 0.35, 0.78, 0.25, 20, VIOLET, VIOLET, { smooth: true, closeBottom: true }), makeDomePart(X(2.7), Y(-10.8), 0.9, 0.62, 0.62, 0.5, 18, 4, '#c4b5fd', { closeBottom: true })); antenne(2.7, -10.8, 1.38, 0.35); L.solidCirc(2.7, -10.8, 0.8);
    P(makeCylPart(X(6.7), Y(-2.5), 0, 0.42, 1.7, 5, VERRE, NACRE), makeCylPart(X(6.7), Y(-2.5), 1.7, 0.3, 0.9, 5, VERRE2, NACRE), makeConePart(X(6.7), Y(-2.5), 2.6, 0.28, 0.6, 5, NACRE)); L.solidCirc(6.7, -2.5, 0.45);
    L.poi('Titan, le robot géant', rx, ry, 3.3, 'Titan mesure 300 m. Il pèse 9 × 10⁵ tonnes : neuf cent mille.', [8, -9]);
    L.poi('La fabrique de drones', 11.0, -2.7, 1.9, 'La fabrique de drones : 15 drones toutes les 4 minutes, donc 225 par heure.');
    L.poi('Le laboratoire du temps', 2.7, -10.8, 1.9, 'Le laboratoire du temps : on y remonte de vieilles pendules. Pour le reste, les savants cherchent encore.');
    ronde(5.2, -9.9, 0.42, [[1, 1.1], [0.8, 0.8]]); ronde(5.0, 9.8, 0.4, [[1, 1.7], [0.8, 1.2]]);
    [[0.46, CYAN, [1, 0]], [0.36, OR, [0.4, 1]], [0.26, ROSE, [0, 1]]].forEach(([r, col, [ax, ay]], i) => L.anim([makeRingPart(0, 0, r - 0.03, r, -0.02, 0.04, [NACRE, col], null, 22)], t => M4.mul(T(2.7, -10.8, 2.25), M4.RX(ax * t * 0.8 + i), M4.RY(ay * t * 1.1))));   /* la sphère armillaire du laboratoire */
    const PISTE = [6.2, -6.2, 3.5, 4.1], boucle = M4.mul(T(PISTE[0], PISTE[1], PISTE[3]), M4.RX(0.16), M4.RY(0.1));   /* la piste de course, en plein ciel */
    L.anim([makeRingPart(0, 0, PISTE[2] - 0.2, PISTE[2] - 0.16, 0, 0.05, [ROSE, NACRE], null, 48), makeRingPart(0, 0, PISTE[2] + 0.16, PISTE[2] + 0.2, 0, 0.05, [CYAN, NACRE], null, 48)], () => boucle);   /* deux rails de lumière : on voit la ville au travers */
    for (let k = 0; k < 6; k++) L.anim([makeBlobPart(0, 0, 0.07, 0.16, 0.07, 0.04, 9, 4, [ROSE, OR, CYAN, VERT, NACRE, VIOLET][k]), makeBoxPart(-0.15, -0.06, 0.05, 0.05, 0.12, 0.07, NUIT, NUIT, { includeBottom: true })], t => { const a = k * 0.55 + t * (0.62 + 0.03 * k) + 0.25 * Math.sin(t * 0.3 + k * 2); return M4.mul(boucle, M4.RZ(a), M4.T(PISTE[2] + (k % 2 ? 0.07 : -0.07), 0, 0.02), M4.RZ(Math.PI / 2)); });
    for (let k = 0; k < 5; k++) { const a0 = k * TAU / 5; L.anim([makeBoxPart(-0.07, -0.05, -0.03, 0.14, 0.1, 0.06, NACRE, CYAN, { includeBottom: true }), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(q => makeCylPart(q[0] * 0.11, q[1] * 0.1, 0.02, 0.055, 0.012, 8, ROSE, ROSE, { closeBottom: true }))], t => { const u = (t * 0.09 + k / 5) % 1, r = 0.5 + 3.2 * Math.sin(u * Math.PI); return M4.mul(T(11.0 - r * Math.abs(Math.cos(a0)), -2.7 - r * Math.sin(a0) * 0.9, 1.8 + 1.6 * Math.sin(u * Math.PI)), M4.RZ(a0 + u * 3)); }); }   /* les drones qui sortent de la fabrique et y rentrent */

    /* ---------- autour de la cité : les logis en arc, avec leurs toits-jardins ; les trouées laissent voir le vide ---------- */
    const logis = (a0, a1, toits, mur, baie) => {
      const n = Math.round((a1 - a0) / 6.5), d = Math.PI / 180;
      for (let i = 0; i < n; i++) { const u = (a0 + (a1 - a0) * i / n) * d, v = (a0 + (a1 - a0) * (i + 1) / n) * d, h = 0.75 + 0.45 * ((i * 3 + n) % 4);
        L.arcBlock(0, 0, 14.75, 15.75, u, v, 2, h, mur, { top: toits[i % toits.length] });
        for (let z = 0.22; z < h - 0.2; z += 0.36) L.arcBlock(0, 0, 14.72, 15.78, u + 0.012, v - 0.012, 2, 0.17, baie, { z, ghost: true }); }
    };
    const JARDINS = ['#86cf8f', '#5cae63', '#a7dba0'];
    for (const a of [12, 52]) { logis(a, a + 26, [NACRE, ...JARDINS.slice(0, 1)], NACRE, VERRE2); logis(a + 90, a + 116, JARDINS, '#e7f3e8', '#5fbfa8'); logis(a + 180, a + 206, [ACIER, '#64748b'], '#cbd5e1', '#334155'); }
    logis(-25, -12, [PERLE, ROSE], NACRE, VIOLET); logis(-79, -60, [PERLE, '#c4b5fd'], NACRE, VIOLET);

    /* ---------- le mobilier des avenues : des lampes qui flottent, des arbres, des bancs ---------- */
    for (let k = 0; k < 16; k++) {
      const a = (k + 0.5) * TAU / 16, x = Math.cos(a) * 9.45, y = Math.sin(a) * 9.45; if (Math.abs(x) < 1.2 || Math.abs(y) < 1.2) continue;
      P(makeCylPart(X(x), Y(y), 0, 0.09, 0.05, 8, ACIER, NUIT, { smooth: true })); L.solidCirc(x, y, 0.1);
      L.anim([makeBallPart(0, 0, 0, 0.09, 8, 5, '#ecfeff'), makeRingPart(0, 0, 0.12, 0.15, -0.01, 0.02, [k % 2 ? CYAN : ROSE], null, 14)], t => T(x, y, 0.62 + 0.04 * Math.sin(t * 1.6 + k)));
    }
    for (let k = 0; k < 12; k++) { const a = (k + 0.5) * TAU / 12, x = Math.cos(a) * 3.25, y = Math.sin(a) * 3.25; if (Math.abs(x) < 1 || Math.abs(y) < 1) continue; P(makeCylPart(X(x), Y(y), 0, 0.2, 0.12, 12, NACRE, '#7c5a3a', { smooth: true }), makeCylPart(X(x), Y(y), 0.12, 0.03, 0.25, 6, '#7c5a3a', '#7c5a3a'), makeBallPart(X(x), Y(y), 0.55, 0.22, 9, 5, k % 2 ? '#5cae63' : '#f9a8d4')); L.solidCirc(x, y, 0.21); }
    L.scatter(1.5, (x, y) => { const r = Math.hypot(x, y); return x < -1 && y > 1 && r > 9.8 && r < 11.8 && Math.hypot(x + 7.9, y - 7.9) > 2.1 && [[-10.9, 2.7], [-2.4, 10.9], [-10.7, 9.6], [-5, 9], [-8, 6]].every(q => Math.hypot(x - q[0], y - q[1]) > 1.1); }, (x, y, i) => { const h = 0.35 + rnd() * 0.25; P(makeCylPart(X(x), Y(y), 0, 0.03, h, 6, '#7c5a3a', '#7c5a3a'), makeBallPart(X(x), Y(y), h + 0.14, 0.2, 8, 5, ['#4f9a4a', '#65b05c', '#f9a8d4'][i % 3])); L.solidCirc(x, y, 0.12); });

    /* ---------- l'aérotrain : le rail sur ses pylônes, les quatre gares, quatre rames qui avancent ensemble d'un quart de tour ---------- */
    P(makeRingPart(X(0), Y(0), RAIL - 0.09, RAIL + 0.09, HAUT - 0.14, 0.09, [NACRE], null, 96), makeRingPart(X(0), Y(0), RAIL - 0.03, RAIL + 0.03, HAUT - 0.05, 0.03, [CYAN], null, 96));
    for (let k = 0; k < 16; k++) { const a = (k + 0.5) * TAU / 16, x = Math.cos(a) * RAIL, y = Math.sin(a) * RAIL; P(makeCylPart(X(x), Y(y), 0, 0.09, HAUT - 0.14, 8, PERLE, PERLE, { smooth: true })); L.solidCirc(x, y, 0.1); }
    const NOMS = ['gare Est', 'gare Nord', 'gare Ouest', 'gare Sud'], gares = [0, 1, 2, 3].map(k => { const a = k * Math.PI / 2; return [Math.round(Math.cos(a)), Math.round(Math.sin(a))]; }), ligne = { tours: 0, g: null };
    const cap = () => (ligne.tours + (ligne.g ? doux(Math.min(1, Math.max(0, (gadgetU(ligne.g) - 0.14) / 0.72))) : 0)) * Math.PI / 2;   /* de combien les rames ont tourné */
    gares.forEach(([c, s]) => {
      for (const d of [-0.85, 0.85]) { const x = c * RAIL - s * d, y = s * RAIL + c * d; P(makeCylPart(X(x), Y(y), 0, 0.08, HAUT + 0.75, 8, NACRE, CYAN, { smooth: true })); L.solidCirc(x, y, 0.1); }
      const q = d => [c * RAIL - s * d, s * RAIL + c * d]; for (let i = 0; i < 6; i++) { const f = j => { const e = j * Math.PI / 6; return [...q(-0.85 * Math.cos(e)), HAUT + 0.75 + 0.35 * Math.sin(e)]; }; L.rod(f(i), f(i + 1), 0.05, i % 2 ? NACRE : CYAN); }
    });
    const rame = [makeBlobPart(0, 0, 0.17, 0.3, 0.17, 0.16, 12, 6, NACRE), makeBlobPart(0, 0, 0.2, 0.24, 0.175, 0.07, 12, 4, NUIT), makeBoxPart(-0.2, -0.05, -0.02, 0.4, 0.1, 0.04, ROSE, ROSE, { includeBottom: true })];
    for (let k = 0; k < 4; k++) for (let j = -1; j <= 1; j++) L.anim(rame, () => { const a = k * Math.PI / 2 + cap() + j * 0.05; return M4.mul(T(Math.cos(a) * RAIL, Math.sin(a) * RAIL, HAUT), M4.RZ(a + Math.PI / 2)); });
    const QUARTS = [
      { q: 'Un quart de tour autour du centre envoie (12 ; 0) en (0 ; 12). Où envoie-t-il (5 ; 0) ? Donne son ordonnée.', answer: 5, hint: 'L\'axe des abscisses tourne et vient sur l\'axe des ordonnées : la distance au centre ne change pas.' },
      { q: 'Encore un quart de tour : (0 ; 12) arrive de l\'autre côté du centre, sur l\'axe des abscisses. Quelle est son abscisse ?', answer: -12, signed: true, hint: 'À gauche du centre, les abscisses sont négatives. La distance au centre reste 12.' },
      { q: 'Combien de degrés dans un quart de tour ?', answer: 90, hint: 'Un tour complet fait 360°. Divise par 4.' },
      { q: 'Combien de quarts de tour pour revenir au même endroit ?', answer: 4, hint: 'Compte les gares : Sud, Est, Nord, Ouest.' }];
    gares.forEach(([c, s], k) => {
      const g = L.gadget({ id: 'gare' + k, x: c * GARE, y: s * GARE, at: [c * RAIL, s * RAIL, HAUT + 1.3], r: 0.5, name: `L'aérotrain, ${NOMS[k]}`, verb: 'Monter', icon: '🚄', dur: 11,
        text: `${NOMS[k][0].toUpperCase() + NOMS[k].slice(1)}. L'aérotrain fait le tour de la cité, à 13 carreaux du centre. D'une gare à la suivante, il tourne d'un quart de tour, dans le sens inverse des aiguilles d'une montre.`,
        ask: QUARTS[k], again: `Prochain arrêt : ${NOMS[(k + 1) % 4]}.`, landed: `Un quart de tour autour de (0 ; 0) : te voilà à la ${NOMS[(k + 1) % 4]}.`, fire: q => { ligne.g = q; },
        ride: { dur: 11, ease: false, over: true, after: () => { ligne.tours++; ligne.g = null; }, at: u => { const on = monte(u, 0.12), a = k * Math.PI / 2 + doux(Math.min(1, Math.max(0, (u - 0.14) / 0.72))) * Math.PI / 2, r = GARE + (RAIL - GARE) * on; return [X(Math.cos(a) * r), Y(Math.sin(a) * r), (HAUT + 0.2) * on, a + Math.PI / 2]; } } });
      return g;
    });

    /* ---------- les propulseurs : un saut par-dessus la Flèche, jusqu'au symétrique par rapport à (0 ; 0) ---------- */
    [[-10, -6], [10, 6]].forEach(([x, y], k) => {
      const d = Math.hypot(x, y), sx = x + x / d * 0.95, sy = y + y / d * 0.95;   /* l'anneau de départ, juste derrière */
      const g = L.gadget({ id: 'propulseur' + k, x, y, at: [sx, sy, 1.5], r: 0.5, name: 'Le propulseur', verb: 'Sauter', icon: '✨', dur: 6,
        text: 'Le propulseur à champ magnétique. Il te lance par-dessus la Flèche, en ligne droite, et te pose à la même distance de l\'autre côté. Le centre (0 ; 0) est donc le milieu de ton saut : c\'est la symétrie centrale.',
        ask: k ? [{ q: 'D\'ici, le point (10 ; 6), on arrive au symétrique par rapport à (0 ; 0). Quelle est son ordonnée ?', answer: -6, signed: true, hint: 'Avec le centre (0 ; 0), les deux coordonnées changent de signe.' }]
          : [{ q: 'D\'ici, le point (−10 ; −6), on arrive au symétrique par rapport à (0 ; 0). Quelle est son abscisse ?', answer: 10, hint: 'Avec le centre (0 ; 0), les deux coordonnées changent de signe.' }],
        again: 'Symétrie de centre (0 ; 0) : (x ; y) devient (−x ; −y).', landed: `Atterrissage en (${fmtCoord(-x)} ; ${fmtCoord(-y)}) : le symétrique de ton point de départ.`,
        ride: { dur: 6, ease: false, over: true, pose: 'fly', at: u => { const v = doux(Math.min(1, Math.max(0, (u - 0.06) / 0.88))); return [X(x - 2 * x * v), Y(y - 2 * y * v), 4 * 9.6 * v * (1 - v), Math.atan2(-y, -x)]; } } });
      for (let i = 0; i < 16; i++) { const f = j => { const a = j * TAU / 16; return [sx - y / d * Math.cos(a) * 0.72, sy + x / d * Math.cos(a) * 0.72, 0.78 + Math.sin(a) * 0.72]; }; L.rod(f(i), f(i + 1), 0.06, i % 4 ? NACRE : CYAN); }
      P(makeCylPart(X(sx), Y(sy), 0, 0.4, 0.07, 14, ACIER, NUIT, { smooth: true })); L.solidCirc(sx, sy, 0.42);
      fxShow(L, g, [makeRingPart(0, 0, 0.3, 0.36, 0, 0.03, [CYAN, ROSE], null, 20)], x, y, 0.05, (u, t) => M4.S(1 + 2 * ((t * 1.5) % 1)));
    });

    /* ---------- l'ascenseur de la Flèche ---------- */
    const asc = L.gadget({ id: 'fleche', x: 0, y: -1.75, at: [0, -1.05, 1.0], r: 0.5, name: "L'ascenseur de la Flèche", verb: 'Monter', icon: '🗼', dur: 13,
      text: "L'ascenseur de verre grimpe le long de la Flèche jusqu'à la terrasse. De là-haut, on voit les quatre quartiers : un par quart du repère.",
      ask: [{ q: 'L\'ascenseur monte de 16 m par seconde, pendant 40 s. À quelle hauteur est la terrasse, en mètres ?', answer: 640, hint: '16 × 40 : 16 × 4 = 64, puis fois 10.' }, { q: 'La Flèche mesure 800 m. La terrasse est à 640 m. À quel pourcentage de la hauteur ?', answer: 80, hint: '640 ÷ 800 = 64 ÷ 80 = 0,8.' }],
      again: '640 m sur 800 m : 80 % de la hauteur.', landed: 'Les Tours (+ ; +), les Jardins (− ; +), le Spatioport (− ; −), les Ateliers (+ ; −) : quatre quartiers, quatre couples de signes.',
      ride: { dur: 13, ease: false, over: true, at: u => { const on = monte(u, 0.06), h = doux(Math.min(1, monte(Math.min(0.94, Math.max(0.06, u)) - 0.06, 0.36) * 1)); return [X(0), Y(-1.75 + 0.62 * on - 0.0), 0.05 * on + 6.3 * h, -1.57]; } } });
    L.anim([makeCylPart(0, 0, 0, 0.2, 0.04, 14, NACRE, CYAN, { smooth: true, closeBottom: true }), makeCylPart(0, 0, 0.04, 0.2, 0.44, 14, VERRE, NACRE, { smooth: true, alpha: 0.3 })], () => { const u = gadgetU(asc), h = u > 0 ? doux(Math.min(1, monte(Math.min(0.94, Math.max(0.06, u)) - 0.06, 0.36))) : 0; return T(0, -1.13, 0.02 + 6.3 * h); });

    /* ---------- l'hologramme : un agrandissement ---------- */
    const holo = L.gadget({ id: 'hologramme', x: 4.6, y: -3.4, at: [4.6, -4.6, 1.3], r: 0.5, name: "Le projecteur d'hologrammes", verb: 'Agrandir', icon: '🔮', dur: 7,
      text: "Ce projecteur agrandit tout ce qu'on lui montre. Les architectes de Néopolis dessinent leurs tours en petit, puis les agrandissent 3 fois, ou 100 fois. C'est une homothétie.",
      ask: [{ q: 'La maquette mesure 7 cm. On l\'agrandit 3 fois. Combien de centimètres mesure l\'hologramme ?', answer: 21, hint: 'Toutes les longueurs sont multipliées par 3.' },
        { q: 'Sa façade a une aire de 10 cm². Quelle est l\'aire après l\'agrandissement 3 fois, en cm² ?', answer: 90, hint: 'La longueur est multipliée par 3, la largeur aussi : l\'aire est multipliée par 3 × 3.' },
        { q: 'Depuis le centre (0 ; 0), on agrandit 3 fois. Le point (2 ; −1) arrive en (6 ; ?). Quelle est son ordonnée ?', answer: -3, signed: true, hint: 'Les deux coordonnées sont multipliées par 3. Attention au signe.' }],
      again: 'Agrandir 3 fois : longueurs × 3, aires × 9, volumes × 27.' });
    L.anim([makeBoxPart(-0.1, -0.1, 0, 0.2, 0.2, 0.14, CYAN, CYAN, { alpha: 0.5, includeBottom: true }), makePyramid(0, 0, 0.14, 0.13, 0.13, 0.12, ROSE, { alpha: 0.55 }), makeBoxPart(-0.03, -0.105, 0, 0.06, 0.01, 0.09, '#ecfeff', '#ecfeff', { includeBottom: true })], t => { const u = gadgetU(holo), k = 1 + 2 * doux(Math.min(1, monte(u, 0.3))); return M4.mul(T(4.6, -4.6, 0.55 + 0.03 * Math.sin(t * 2)), M4.mul(M4.RZ(t * 0.6), M4.S(k))); });
    L.glow(4.6, -4.6, 0.8, 1.4, '232,121,249', () => 0.5 + 0.5 * gadgetU(holo));

    /* ---------- la navette ---------- */
    const nav = L.gadget({ id: 'navette', x: -6.3, y: -6.3, at: [nx, ny, 2.0], r: 0.5, name: 'La navette', verb: 'Lancer', icon: '🚀', dur: 10,
      text: 'La navette « Hypatie » part pour la station en orbite. Le compte à rebours n\'attend plus que toi.',
      ask: [{ q: 'La navette vole à 2,8 × 10⁴ km/h. Écris ce nombre sans puissance.', answer: 28000, hint: '10⁴ = 10 000. Et 2,8 × 10 000 : la virgule avance de 4 rangs.' }, { q: 'À 28 000 km/h, quelle distance parcourt-elle en 3 h, en kilomètres ?', answer: 84000, hint: 'Distance = vitesse × durée : 28 000 × 3.' }],
      again: '2,8 × 10⁴ = 28 000.', sfx: [[90, 1.6, 'sawtooth', 0.08, 0], [130, 2.2, 'sawtooth', 0.05, 0.4]] });
    const vol = () => { const u = gadgetU(nav); return u <= 0 || u >= 1 ? 0 : 11 * doux(Math.min(1, monte(u, 0.42))); };
    L.anim([makeCylPart(0, 0, 0.35, 0.36, 1.7, 16, NACRE, NACRE, { smooth: true, closeBottom: true }), makeConePart(0, 0, 2.05, 0.36, 0.95, 16, ROSE, { smooth: true }), makeCylPart(0, 0, 1.55, 0.375, 0.14, 16, CYAN, CYAN, { smooth: true, closeBottom: true }), makeConePart(0, 0, 0.08, 0.26, 0.4, 10, NUIT, { closeBottom: true }), makeBlobPart(0, -0.33, 1.95, 0.13, 0.08, 0.16, 9, 5, VERRE2),
      ...[0, 1, 2, 3].map(k => makeRotZBox(Math.cos(k * TAU / 4 + 0.78) * 0.5, Math.sin(k * TAU / 4 + 0.78) * 0.5, 0.1, 0.36, 0.05, 0.75, k * TAU / 4 + 0.78, VIOLET, ROSE, { includeBottom: true }))], () => T(nx, ny, 0.05 + vol()));
    fxRise(L, nav, nx, ny, 0.1, 14, ['#f8fafc', '#e2e8f0'], 1.6, { size: 0.16, rate: 0.7, spread: 1.5 });
    for (let i = 0; i < 3; i++) L.anim([makeConePart(0, 0, 0, 0.2 - i * 0.05, -0.9 + i * 0.2, 9, ['#f97316', OR, '#fef9c3'][i])], t => { const z = vol(); return z > 0.02 ? M4.mul(T(nx, ny, z + 0.12), M4.S(1, 1, 0.8 + 0.3 * Math.sin(t * 30 + i))) : M4.S(0); });
    L.glow(nx, ny, 0.6, 3, '255,170,70', () => (vol() > 0.02 && vol() < 5 ? 1 - vol() / 5 : 0));

    /* ---------- la tour de contrôle : l'altitude, troisième coordonnée ---------- */
    L.gadget({ id: 'controle', x: -4.5, y: -3.5, at: [-4.5, -4.5, 1.6], r: 0.5, name: 'La tour de contrôle', verb: 'Guider', icon: '📡', dur: 2,
      text: 'Dans le ciel de Néopolis, deux nombres ne suffisent plus : il en faut trois. L\'abscisse, l\'ordonnée, et l\'altitude. Le drone (5 ; −4 ; 3) est au-dessus du point (5 ; −4), à 3 carreaux de haut.',
      ask: [{ q: 'Un drone est en (2 ; −6 ; 5). Quelle est son altitude, en carreaux ?', answer: 5, hint: 'L\'altitude est le troisième nombre.' },
        { q: 'Il descend de 3 carreaux, et avance de 4 dans le sens des abscisses. Il arrive en (? ; −6 ; 2). Quelle est son abscisse ?', answer: 6, hint: 'Descendre ne change que l\'altitude. Avancer dans le sens des abscisses : 2 + 4.' },
        { q: 'Un drone va de (1 ; 1 ; 0) à (1 ; 1 ; 7). De combien de carreaux a-t-il monté ?', answer: 7, hint: 'Seule l\'altitude a changé : de 0 à 7.' }],
      again: 'Dans l\'espace : (abscisse ; ordonnée ; altitude).' });

    /* ---------- le robot géant : un programme de calcul ---------- */
    const titan = L.gadget({ id: 'titan', x: 6.6, y: -6.8, at: [rx, ry, 1.8], r: 0.5, name: 'Titan', verb: 'Programmer', icon: '🤖', dur: 6,
      text: 'Titan exécute les programmes à la lettre. « Choisis un nombre. Ajoute 3. Multiplie par 2. Enlève 6. » Donne-lui le résultat, et il dansera.',
      ask: [{ q: 'On choisit 7. Quel est le résultat du programme ?', answer: 14, hint: '7 + 3 = 10, puis 10 × 2 = 20, puis 20 − 6.' }, { q: 'On choisit −4. Quel est le résultat ?', answer: -8, signed: true, hint: '−4 + 3 = −1, puis −1 × 2 = −2, puis −2 − 6.' }, { q: 'Le résultat est toujours le nombre de départ multiplié par… combien ?', answer: 2, hint: '2(x + 3) − 6 = 2x + 6 − 6.' }],
      again: '2(x + 3) − 6 = 2x : le programme double le nombre.' });
    for (const s of [-1, 1]) L.anim([makeBallPart(0, 0, 0, 0.15, 9, 6, ACIER), makeBoxPart(-0.09, -0.09, -0.78, 0.18, 0.18, 0.7, NACRE, NACRE, { includeBottom: true }), makeBoxPart(-0.12, -0.12, -1.0, 0.24, 0.24, 0.24, NUIT, NUIT, { includeBottom: true })], t => { const u = gadgetU(titan), k = Math.min(1, monte(u, 0.12)); return M4.mul(T(rx + s * 0.6, ry, 1.9), M4.RY(-s * k * (2.2 + 0.5 * Math.sin(t * 7 + s)))); });

    /* ---------- la ferme verticale ---------- */
    const ferme = L.gadget({ id: 'ferme', x: -2.7, y: 5.8, at: [-2.7, 6.9, 1.2], r: 0.5, name: 'La ferme verticale', verb: 'Arroser', icon: '🌱', dur: 5,
      text: 'Six étages de salades, sans un gramme de terre. Une ferme verticale produit autant qu\'un champ vingt fois plus grand.',
      ask: [{ q: 'Six étages, 250 salades par étage. Combien de salades ?', answer: 1500, hint: '6 × 250 : 4 × 250 = 1 000, et encore 2 × 250.' }, { q: 'On en récolte 20 % aujourd\'hui. Combien ?', answer: 300, hint: '10 % de 1 500, c\'est 150. Et 20 %, c\'est le double.' }], again: '20 % de 1 500 = 300 salades.' });
    fxRise(L, ferme, -2.7, 6.9, 0.3, 12, ['#7dd3fc', '#bae6fd'], 2.2, { size: 0.06, rate: 0.6, spread: 1.3 });

    /* ---------- deux casse-tête : les piles à hydrogène, les anneaux d'énergie ---------- */
    L.gadget({ id: 'piles', x: 10.0, y: -4.4, at: [10.9, -4.9, 0.8], r: 0.5, name: 'Les piles à hydrogène', verb: 'Remplir', icon: '🔋', dur: 2,
      text: 'Un drone a besoin d\'exactement 5 litres d\'hydrogène. À la fabrique, il n\'y a que deux réservoirs sans graduation : un de 8 litres et un de 3 litres.',
      prop() { for (const [d, h, c] of [[-0.2, 0.44, CYAN], [0.18, 0.28, ROSE]]) { L.cyl(10.9 + d, -4.9, 0.14, h, NACRE, { n: 12, top: c }); L.cyl(10.9 + d, -4.9, 0.15, 0.06, c, { z: h * 0.5, n: 12, ghost: true }); } },
      game: { kind: 'jugs', a: 8, b: 3, goal: 5, names: ['le réservoir de 8 L', 'le réservoir de 3 L'] }, done: 'Cinq litres : 8 − 3 = 5.' });
    L.solidCirc(-3.0, -7.4, 0.32);
    L.gadget({ id: 'anneaux', x: -3.0, y: -6.5, at: [-3.0, -7.4, 0.8], r: 0.5, name: "Les anneaux d'énergie", verb: 'Empiler', icon: '💫', dur: 2,
      text: 'Quatre anneaux d\'énergie à déplacer sur le socle de droite. Un seul à la fois, et jamais un grand sur un petit : court-circuit garanti !',
      prop() { P(makeCylPart(X(-3.0), Y(-7.4), 0, 0.05, 0.46, 8, ACIER, OR)); for (let k = 0; k < 4; k++) P(makeRingPart(X(-3.0), Y(-7.4), 0.07, 0.32 - k * 0.055, k * 0.085, 0.07, [[VIOLET, ROSE, CYAN, OR][k]], null, 16)); },
      game: { kind: 'hanoi', n: 4, skin: { nom: ['anneau', 'anneaux'], cols: [OR, CYAN, ROSE, VIOLET] } }, done: 'Quinze coups : 2⁴ − 1. Personne ne peut faire mieux.' });

    /* ---------- six cristaux d'énergie, éparpillés dans toute la cité ---------- */
    [[13.2, 5.6], [5.6, 13.2], [-5.6, 13.2], [-14.2, -1.6], [-1.8, -14.2], [14.2, -2.8]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'cristal' + i, group: 'cristaux', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? "Les cristaux d'énergie" : "Un cristal d'énergie", verb: 'Ramasser', icon: '💎',
        done: 'Six cristaux ! Un cristal éclaire 10⁴ maisons : à eux six, 60 000 maisons.' });
      fxItem(L, q, [makeBlobPart(0, 0, 0.14, 0.06, 0.06, 0.14, 6, 4, [CYAN, ROSE, OR, VERT, VIOLET, CYAN][i])]);
    });

    /* ---------- la circulation : trois couloirs aériens, de plus en plus haut ---------- */
    const voiture = col => [makeBlobPart(0, 0, 0, 0.3, 0.14, 0.075, 12, 5, col), makeBlobPart(0.03, 0, 0.06, 0.15, 0.1, 0.07, 10, 4, NUIT), makeBoxPart(-0.29, -0.09, -0.03, 0.05, 0.18, 0.03, ROSE, ROSE, { includeBottom: true }), makeBoxPart(0.24, -0.08, -0.02, 0.05, 0.16, 0.03, '#fef9c3', '#fef9c3', { includeBottom: true })];
    [[6.0, 2.75, 5, 0.17], [10.3, 3.9, 7, -0.13], [15.2, 2.6, 7, 0.1]].forEach(([r, z, n, v], k) => { for (let i = 0; i < n; i++) { const a0 = (i + rnd() * 0.5) * TAU / n, dz = rnd() * 0.25, col = [NACRE, '#fca5a5', CYAN, OR, '#c4b5fd', VERT][(i + k) % 6]; L.anim(voiture(col), t => { const a = a0 + t * v; return M4.mul(T(Math.cos(a) * r, Math.sin(a) * r, z + dz), M4.RZ(a + Math.sign(v) * Math.PI / 2), M4.RX(-0.12 * Math.sign(v))); }); } });
    L.anim([makeBlobPart(0, 0, 0, 1.3, 0.42, 0.38, 18, 7, NACRE, { band: CYAN }), makeBlobPart(0.1, 0, -0.38, 0.5, 0.16, 0.12, 12, 5, NUIT), ...[-1, 1].map(s => makeRotZBox(-1.05, s * 0.28, -0.03, 0.4, 0.36, 0.05, -s * 0.4, ROSE, ROSE, { includeBottom: true })), makeBoxPart(-1.3, -0.025, 0, 0.42, 0.05, 0.42, ROSE, ROSE, { includeBottom: true })], t => { const a = t * 0.045; return M4.mul(T(Math.cos(a) * 8.5, Math.sin(a) * 8.5, 5.4 + 0.15 * Math.sin(t * 0.5)), M4.RZ(a + Math.PI / 2)); });   /* le dirigeable-paquebot */

    /* ---------- les habitants ---------- */
    L.cast(1.7, -6.3, 'Une habitante', 'neoB', '« Quatre quartiers, quatre couples de signes ! Chez moi, aux Jardins, l\'abscisse est négative et l\'ordonnée positive. »');
    L.cast(-9.4, 4.7, 'Un jardinier du ciel', 'botaniste', '« Un quart de tour envoie (x ; y) en (−y ; x). Regarde : (4 ; 1) devient (−1 ; 4). »');
    L.cast(-6.6, -10.6, 'Un pilote de ligne', 'cosmonaute', '« Agrandir 10 fois depuis (0 ; 0) ? Je multiplie mes deux coordonnées par 10. C\'est ma façon préférée de voyager. »');
    L.cast(10.2, -10.2, 'Une inventrice', 'neoD', '« 6² + 8² = 36 + 64 = 100. Donc le point (6 ; 8) est à 10 carreaux du centre. Pythagore, toujours jeune ! »');
    L.cast(9.9, 9.9, 'Un enfant de Néopolis', 'neoC', '« Mon cousin de 2026 dit que chez lui les voitures roulent par terre. N\'importe quoi ! »');
    L.spot(0, -14.6, 0.9, '🏙️', 'Le bord du monde', 'La cité fait 3,3 km de large. Dessous : 2 km de vide, et les nuages.');
    L.course(1.8, 9.6, 'Le moniteur à réaction', 'neoA');
    L.chase(3, -12, 'Turbo le chapardeur', { col: '#e879f9', col2: '#22d3ee', boast: 'Mes chaussures ont des réacteurs. Attrape-moi si tu peux !' });
    L.spawn(0, -10.4);
    L.dress({ on: 'tout', mix: [['ficus', 2, '#3f9a4a', NACRE], ['massif', 2, ROSE, CYAN], ['buisson', 2, '#5cae63']], n: 16, gap: 3, keep: (x, y) => Math.abs(x) > 1.2 && Math.abs(y) > 1.2 });
    /* la nuit, Néopolis brille : ses vitres s'éclairent, ses lignes de lumière gardent leur couleur */
    const allume = p => { for (const q of p.subParts || []) allume(q); for (const f of p.faces || []) f.kind = f.color === VERRE || f.color === VERRE2 ? 3 : [CYAN, ROSE, OR, VERT, '#ecfeff', '#5fbfa8'].includes(f.color) ? 4 : f.kind; };
    C.parts.forEach(allume); C.ground.forEach(f => { if (f.color === CYAN || f.color === ROSE) f.kind = 4; }); for (const a of C.anim) a.parts.forEach(allume);
    return C;
  },
  quest: {
    title: "Le Cœur d'énergie", piece: "le Cœur d'énergie",
    intro: "Nous sommes en 2326. Néopolis flotte au-dessus des nuages… mais on lui a volé son Cœur d'énergie ! Sans lui, la cité descend. Vite, détective !",
    steps: [
      { lvl: '5e', title: 'La commandante', at: [0, -5], who: { id: 'commandante', name: 'La commandante', look: 'commandante', off: [0.45, 0.3] },
        clue: "La commandante t'attend au point (0 ; −5), devant la Flèche.",
        hint: "Abscisse 0 : reste sur l'avenue. Ordonnée −5 : 5 carreaux sous le centre.",
        found: "« Le Cœur a disparu cette nuit ! L'ingénieure a vu passer une ombre. »" },
      { lvl: '5e', title: "L'ingénieure", at: [9, -5], who: { id: 'inge', name: "L'ingénieure", look: 'ingenieure', off: [0.35, 0.4] },
        clue: "L'ingénieure. Pars du point (−3 ; 4). Abscisse : 12 de plus. Ordonnée : 9 de moins.",
        hint: "−3 + 12 pour l'abscisse. 4 − 9 pour l'ordonnée.",
        found: "« Une ombre a sauté par-dessus la ville ! Le jardinier en chef l'a vue atterrir. »" },
      { lvl: '4e', title: 'Le jardinier en chef', at: [-5, 9], who: { id: 'jardinier', name: 'Le jardinier en chef', look: 'botaniste', off: [0.3, 0.4] },
        clue: "Le jardinier en chef est au symétrique de (3 ; −5) par rapport au point (−1 ; 2).",
        hint: "Le point (−1 ; 2) est au milieu. De 3 à −1, on recule de 4 : recule encore de 4. Fais pareil avec −5 et 2.",
        found: "« Le voleur avait un plan en miniature. Il a tout agrandi pour ne pas se perdre. »",
        quiz: { q: "Quel est le symétrique de (4 ; −7) par rapport à l'origine (0 ; 0) ?", opts: ['(−4 ; 7)', '(4 ; 7)', '(−4 ; −7)', '(−7 ; 4)'], ok: 0, why: "Avec le centre (0 ; 0), les deux coordonnées changent de signe : (4 ; −7) devient (−4 ; 7)." } },
      { lvl: '3e', title: 'Le plan en miniature', at: [9, -12],
        clue: "Sur le plan, une croix en (3 ; −4). On agrandit 3 fois depuis le centre (0 ; 0). Où est la croix ?",
        hint: "Agrandir 3 fois depuis (0 ; 0) : multiplie chaque coordonnée par 3, et garde les signes.",
        trace: 'papier+boulon', found: "Un plan froissé ! Au dos : « Rendez-vous un quart de tour plus loin. »",
        proof: [['seg', [0, 0], [9, -12], 1], ['pt', [3, -4], ''], ['pt', [9, -12], '(9 ; −12)']] },
      { lvl: '4e', title: 'Le quart de tour', at: [11, 4], who: { id: 'architecte', name: "L'architecte", look: 'neoB', off: [0.35, 0.35] },
        clue: "Pars de (4 ; −11). Fais un quart de tour autour de (0 ; 0), dans le sens inverse des aiguilles d'une montre.",
        hint: "Le quart de tour envoie (x ; y) en (−y ; x) : on échange les deux nombres, et le premier change de signe.",
        found: "« Le voleur m'a demandé son chemin. Il avait un robot-chat dans les bras. »",
        proof: [['seg', [0, 0], [4, -11], 1], ['seg', [0, 0], [11, 4], 1], ['pt', [11, 4], '(11 ; 4)']] },
      { lvl: '3e', title: 'Le robot-chat', at: [-9, -4], who: { id: 'mecano', name: 'La mécanicienne', look: 'mecano', off: [0.45, -0.2] },
        deliver: { item: { name: 'le robot-chat', kind: 'cat', col: '#e2e8f0', col2: '#22d3ee' }, spots: [[-6, -9], [6, -9], [6, 9]],
          wrong: p => `« Ce n'est pas Zébulon ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : une abscisse négative, dont le carré est 36, et une ordonnée égale à −3². »` },
        clue: "Le robot-chat. Abscisse : le nombre négatif dont le carré est 36. Ordonnée : −3². Ramène-le en (−9 ; −4).",
        hint: "−3², c'est l'opposé de 3². Le carré d'abord, le signe ensuite.",
        found: "« Zébulon ! Ses yeux ont tout filmé : le voleur est passé à 10 carreaux de la Flèche. »",
        proof: [['pt', [-9, -4], ''], ['pt', [-6, -9], 'le bon']] },
      { lvl: '4e', title: 'À dix carreaux du centre', at: [-8, 6],
        clue: "Une trace, à 10 carreaux exactement du centre (0 ; 0). Abscisse : −8. L'ordonnée est positive.",
        hint: "Un triangle rectangle : 8² + ordonnée² = 10². Donc ordonnée² = 100 − 64.",
        trace: 'huile+vis', found: "De l'huile de réacteur, et un mot : « Je guette sous le rail, côté Ateliers. »",
        proof: [['seg', [-8, 0], [-8, 6], 1], ['seg', [0, 0], [-8, 0], 1], ['seg', [0, 0], [-8, 6], 1], ['pt', [-8, 6], '(−8 ; 6)']] },
      { lvl: '3e', title: 'Le voleur', at: [12, -8], who: { id: 'eclipse', ...THIEF('Éclipse', '#312e81', '#e879f9'), off: [0.3, 0.35] },
        clue: "Deux nombres. Leur somme est 4, leur différence est 20. Le plus grand est l'abscisse, l'autre l'ordonnée.",
        hint: "x + y = 4 et x − y = 20. En ajoutant les deux égalités : 2x = 24.",
        found: "Éclipse, le Cœur serré contre lui ! « Il brillait si fort… Je voulais une veilleuse. Je le remets en haut. »",
        proof: [['pt', [12, -8], '(12 ; −8)']] }
    ]
  }
};
