/* La salle d'évasion — quatre pièces d'un vieux manoir, une par quart du repère (origine au milieu, 1 carreau = 1 m, de −7 à 7). On y est enfermé : chaque énigme à manipuler ouvre la porte suivante.
   On y travaille les nombres relatifs (repérer, additionner, soustraire, opposé), le raisonnement et les durées.
   Une étape qui porte `enigme` s'ouvre dans l'écran des livres (openEnigme, ui/livres-panel.js) ; une grille qui porte `etape` s'ouvre quand cette étape est résolue (game/serrures.js).
   Les cloisons passent à côté des axes (en MX et en −0,5) : on voit les axes et leurs nombres au pied des murs. */
import { M4 } from '../core/math3d.js';
import { mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { prog, reached } from '../game/save.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeLathePart, makeRingPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu, MEUBLES } from '../world/lieu.js';

const MX = -0.62, BOIS = '#6b3f22', BOIS2 = '#8a5530', CLAIR = '#d9b98a', OR = '#e0b040', ACIER = '#7b8794';
const PIECES = [['Le bureau', '#3f6b56', '#5b8a70'], ['La bibliothèque', '#7a2f3b', '#9c4a55'], ['Le laboratoire', '#4b7f8c', '#6ba3b0'], ['La salle du coffre', '#5a5470', '#7a7392']];   /* le nom, la couleur des murs, celle de leur dessus */
const LIVRES = ['#b91c1c', '#1d4ed8', '#15803d', '#a16207', '#7c3aed', '#0e7490'];
/* les sept pièces de bois sur le bureau */
const TANGRAM = [[-0.3, 0.02, 0.2, 3, '#e4572e', 0.2], [-0.02, 0.06, 0.2, 3, '#f3a712', 2.1], [0.24, -0.02, 0.14, 3, '#2e9e5b', 1.1], [0.42, 0.08, 0.1, 4, '#3b6fe0', 0.4], [-0.5, -0.06, 0.09, 3, '#d6409f', 0.7], [0.12, -0.14, 0.09, 3, '#0ea5b7', 2.6], [0.45, -0.12, 0.1, 4, '#8b5cf6', 1.2]];

export default {
  id: 'evasion',
  label: 'La salle d\'évasion', icon: '🔐', meta: '1 carreau = 1 m • origine au milieu du manoir', yaw: 0.62, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('evasion', { half: 7, origin: 'centre', salle: true, bg: '#15121c', seed: 87, walkers: 0 });
    const X = L.X, Y = L.Y, r = mulberry32(12), fait = k => reached(prog('evasion')) > k;   /* fait(k) : l'étape de rang k est résolue */
    /* ---------- les sols ---------- */
    L.rect(-7, -0.5, MX, 7, '#b98a5a'); for (let k = 0; k < 15; k++) L.line(-7, -0.5 + k * 0.5, MX, -0.5 + k * 0.5, '#a87a4c', 0.02); L.ring(-4, 3, 0, 1.5, '#8e2f3a'); L.ring(-4, 3, 1.25, 1.38, OR);
    L.rect(MX, -0.5, 7, 7, '#8a5a3a'); L.rect(2, 2.4, 6, 4.6, '#35507a'); L.rect(2.2, 2.6, 5.8, 4.4, '#4669a0');
    L.rect(MX, -7, 7, -0.5, '#dfe7ea'); for (let i = 0; i < 15; i++) for (let j = 0; j < 13; j++) if ((i + j) % 2) L.rect(-0.5 + i * 0.5, -7 + j * 0.5, i * 0.5, -6.5 + j * 0.5, '#b9c9cf');
    L.rect(-7, -7, MX, -0.5, '#9a96a8'); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) L.rect(-7 + i * 1.276, -7 + j * 1.3, -5.724 + i * 1.276, -5.7 + j * 1.3, '#8b8798');
    /* ---------- les murs, avec les trous des portes ---------- */
    const mur = (x0, y0, x1, y1, k, h = 0.6) => L.wall(x0, y0, x1, y1, { h: h + 0.012 * k, col: PIECES[k][1], top: PIECES[k][2] });   /* chaque pièce a sa hauteur : aux angles, deux dessus ne sont jamais dans le même plan */
    mur(-7, 7, MX, 7, 0, 0.9); mur(-7, -0.5, -7, 7, 0); mur(MX, 7, 7, 7, 1, 0.9); mur(7, -0.5, 7, 7, 1, 0.9); mur(7, -7, 7, -0.5, 2, 0.9); mur(MX, -7, 7, -7, 2); mur(-7, -7, MX, -7, 3); mur(-7, -7, -7, -0.5, 3);
    mur(MX, -0.5, MX, 4.45, 0); mur(MX, 5.55, MX, 7, 0); mur(-7, -0.5, MX, -0.5, 3); mur(MX, -0.5, 2.9, -0.5, 1); mur(MX, -3.45, MX, -0.5, 2); mur(MX, -7, MX, -4.55, 2);
    PIECES.forEach(([nom], k) => L.poi(nom, [-3.5, 3.5, 3.5, -3.5][k], [6.6, 6.6, -1.2, -1.2][k], 1.0, `${nom}. ${['La porte vient de claquer derrière toi.', 'Trois portraits te regardent.', 'Ça sent le soufre et l\'ozone.', 'Tout au fond, une porte ronde en acier.'][k]}`));
    /* ---------- les portes : chacune s'ouvre quand son étape est résolue, et sa lampe passe du rouge au vert ---------- */
    const porte = (x, y, ang, etape, parts, m) => {
      const g = Object.assign(L.gate(x, y, 0.36, 1.1, ang), { etape, k: 0 }); let vue = -1;
      L.anim(parts, t => { const dt = vue < 0 ? 9 : t - vue; vue = t; g.k = Math.max(0, Math.min(1, g.k + (g.open ? dt : -dt) / 1.6)); return m(g.k * g.k * (3 - 2 * g.k)); }); return g;
    };
    const voyant = (x, y, z, g) => { for (const [col, on] of [['#ef4444', false], ['#22c55e', true]]) L.anim([makeBallPart(0, 0, 0, 0.055, 8, 5, col)], () => (g.open === on ? M4.T(X(x), Y(y), z) : M4.S(0))); L.glow(x, y, z, 0.5, '120,255,150', () => (g.open ? 0.7 : 0)); L.glow(x, y, z, 0.5, '255,90,90', () => (g.open ? 0 : 0.7)); };
    const battant = [makeBoxPart(-0.06, -0.53, 0, 0.12, 1.06, 0.98, BOIS, BOIS2), ...[-0.27, 0.27].flatMap(d => [-0.07, 0.06].map(x => makeBoxPart(x, d - 0.18, 0.12, 0.01, 0.36, 0.7, BOIS2, BOIS2, { includeBottom: true }))), makeBallPart(0.1, 0.42, 0.48, 0.04, 7, 5, OR), makeBallPart(-0.1, 0.42, 0.48, 0.04, 7, 5, OR)];
    const p1 = porte(MX, 5, 0, 1, battant, k => M4.mul(M4.T(X(MX), Y(5.53), 0), M4.RZ(1.45 * k), M4.T(0, -0.53, 0))); voyant(MX, 4.36, 0.72, p1);
    /* la bibliothèque : une étagère entière glisse derrière sa voisine */
    const etagere = (l) => [makeBoxPart(-l / 2, -0.15, 0, l, 0.3, 1.02, BOIS, BOIS2), ...[0.08, 0.4, 0.72].flatMap((z, e) => Array.from({ length: Math.floor((l - 0.1) / 0.09) }, (_, i) => { const h = 0.17 + r() * 0.07; return [-1, 1].map(s => makeBoxPart(-l / 2 + 0.06 + i * 0.09, s > 0 ? 0.15 : -0.162, z, 0.075, 0.012, h, LIVRES[(i * 5 + e * 2 + (s > 0 ? 1 : 0)) % 6], LIVRES[(i + e) % 6], { includeBottom: true })); }).flat())];
    for (const [x, l] of [[3.65, 1.5], [6.25, 1.3]]) { L.put(etagere(l), x, -0.5); L.solidRect(x, -0.5, l, 0.32); }
    const p2 = porte(5, -0.5, Math.PI / 2, 2, etagere(1.1), k => M4.T(X(5 - 1.32 * k), Y(-0.5 + 0.36 * Math.min(1, k * 4)), 0)); voyant(4.42, -0.32, 1.1, p2);
    const blinde = [makeBoxPart(-0.08, -0.53, 0, 0.16, 1.06, 0.98, ACIER, '#94a3b8'), ...[-0.4, 0, 0.4].flatMap(d => [0.12, 0.8].flatMap(z => [-0.09, 0.08].map(x => makeBallPart(x, d, z, 0.028, 6, 4, '#cbd5e1')))), makeBoxPart(0.08, -0.3, 0.42, 0.012, 0.6, 0.16, '#facc15', '#facc15', { includeBottom: true }), makeBoxPart(-0.092, -0.3, 0.42, 0.012, 0.6, 0.16, '#facc15', '#facc15', { includeBottom: true })];
    const p3 = porte(MX, -4, 0, 5, blinde, k => M4.T(X(MX), Y(-4 + 1.08 * k), 0)); voyant(MX, -4.66, 0.72, p3);
    /* ---------- le bureau ---------- */
    L.box(-2, 5.85, 1.7, 0.75, 0.34, BOIS, { top: '#2f5d46' }); L.box(-2, 5.85, 1.56, 0.62, 0.006, '#3c7359', { z: 0.34, ghost: true });
    for (const [x, y, ra, n, col, a] of TANGRAM) L.put([makeCylPart(0, 0, 0, ra, 0.025, n, col, col, { closeBottom: true })], -2 + x, 5.85 + y, a, 1, 0.347);
    L.cyl(-2.72, 6.05, 0.03, 0.26, OR, { z: 0.34, ghost: true }); L.cone(-2.72, 6.05, 0.13, 0.13, '#15803d', { z: 0.58, n: 10, ghost: true }); L.glow(-2.72, 6.05, 0.6, 1.3, '255,214,120', () => 0.8);
    L.put([makeBlobPart(0, 0, 0.2, 0.24, 0.24, 0.1, 10, 4, '#7c2d12'), makeBlobPart(-0.19, 0, 0.4, 0.08, 0.23, 0.24, 9, 5, '#7c2d12'), ...[-0.22, 0.22].map(d => makeBlobPart(0.02, d, 0.3, 0.2, 0.05, 0.06, 8, 3, '#92400e'))], -5.9, 1.3, 0.6); L.solidCirc(-5.9, 1.3, 0.28);
    L.box(-6.7, 5.1, 0.42, 0.5, 1.2, BOIS, { top: BOIS2 }); L.box(-6.7, 5.1, 0.5, 0.6, 0.06, BOIS2, { z: 1.2, ghost: true }); L.box(-6.7, 5.1, 0.34, 0.4, 0.08, BOIS, { z: 1.26, top: BOIS2, ghost: true });
    L.put([makeCylHorizX(0, 0, 0, 0.17, 0.02, 18, OR, '#fef9e7')], -6.49, 5.1, 0, 1, 0.95); const pendule = L.gadget({ id: 'pendule', x: -6, y: 5, at: [-6.6, 5.1, 1.45], r: 0.5, name: 'L\'horloge du manoir', verb: 'Remonter', icon: '🕰️', dur: 4,
      text: 'Une grande horloge. À chaque heure, elle sonne autant de coups que l\'heure : un coup à 1 h, deux coups à 2 h…', ask: { q: 'Combien de coups sonne-t-elle en tout, de 1 h à 5 h ?', answer: 15, hint: '1 + 2 + 3 + 4 + 5.' }, sfx: [[330, 0.7, 'sine', 0.06, 0.1], [262, 0.9, 'sine', 0.06, 1], [330, 0.7, 'sine', 0.06, 2]], again: 'Dong… dong… : quinze coups, de 1 h à 5 h.' });
    fxMove(L, pendule, [makeRodPart([0, 0, 0], [0, 0, -0.46], 0.012, OR), makeCylHorizX(0, 0, -0.48, 0.07, 0.02, 12, OR, '#fde68a')], -6.47, 5.1, 0.76, (u, t) => M4.RX(0.32 * Math.sin(t * 3.2)));
    for (const [a, l] of [[0, 0.1], [2.1, 0.14]]) fxMove(L, pendule, [makeRodPart([0, 0, 0], [0, 0, l], 0.01, '#1f2937')], -6.465, 5.1, 0.95, u => M4.RX(a + u * TAU * (a ? 3 : 0.25)));
    for (const s of [-1, 1]) L.put(battant, -5.6 + s * 0.53, 6.88, Math.PI / 2); for (const a of [-0.5, 0.5]) L.rod([-6.3, 6.79, 0.5 + a * 0.5], [-4.9, 6.79, 0.5 - a * 0.5], 0.022, '#475569'); L.look(-5.6, 6.6, 0.8, 'La porte d\'entrée', 'La porte par où tu es entré. Une grosse chaîne la bloque : il faut trouver une autre sortie.');
    const tableau = L.gadget({ id: 'tableau', x: -3.7, y: 6.2, at: [-3.7, 6.9, 1.25], r: 0.55, name: 'Le tableau de travers', verb: 'Redresser', icon: '🖼️', toggle: true, dur: 1.2, text: 'Un vieux paysage, tout de travers : son côté fait un angle de 78° avec le sol, au lieu d\'un angle droit.', ask: { q: 'De combien de degrés faut-il le tourner pour qu\'il soit bien droit ?', answer: 12, hint: 'Un angle droit mesure 90°. 90 − 78.' }, again: 'Le tableau penche, puis se redresse : 12° d\'écart.' });
    L.anim([makeBoxPart(-0.45, 0, -0.3, 0.9, 0.05, 0.6, OR, OR, { includeBottom: true }), makeBoxPart(-0.38, -0.012, -0.23, 0.76, 0.012, 0.46, '#8ecae6', '#8ecae6', { includeBottom: true }), makeBoxPart(-0.38, -0.02, -0.23, 0.76, 0.01, 0.2, '#4f9a4a', '#4f9a4a', { includeBottom: true }), makeCylHorizY(0.2, -0.02, 0.12, 0.06, 0.012, 12, '#fde047', '#fde047')], () => M4.mul(M4.T(X(-3.7), Y(6.86), 0.62), M4.RY(0.21 * (1 - gadgetU(tableau)))));
    L.box(-1.9, 1.3, 0.7, 0.7, 0.36, BOIS2, { top: CLAIR }); L.put([makeBoxPart(-0.17, -0.14, 0, 0.34, 0.28, 0.12, '#c2561b', '#f3a712')], -1.9, 1.3, 0.3, 1, 0.36);
    L.gadget({ id: 'boite', x: -2.6, y: 1.3, at: [-1.9, 1.3, 0.9], r: 0.5, name: 'La boîte de tangrams', verb: 'Ouvrir', icon: '🔶', livre: 'tangram', text: 'Une boîte de bois : sept pièces, et un carnet de silhouettes à recouvrir.', again: 'Le carnet s\'ouvre à la bonne page.' });
    /* ---------- la bibliothèque : trois portraits, un harmonium, un échiquier, une armure ---------- */
    L.box(4, 6.86, 3.6, 0.16, 1.35, '#5f2430', { top: '#7a2f3b' });
    [['#e4572e', '#7c4a24', 2.9], ['#3b6fe0', '#1f2937', 4], ['#2e9e5b', '#e0a83a', 5.1]].forEach(([habit, cheveux, x]) => L.put([makeBoxPart(-0.38, 0, 0.42, 0.76, 0.05, 0.84, OR, OR, { includeBottom: true }), makeBoxPart(-0.31, -0.012, 0.49, 0.62, 0.012, 0.7, '#3b3346', '#3b3346', { includeBottom: true }), makeBoxPart(-0.2, -0.04, 0.49, 0.4, 0.03, 0.22, habit, habit, { includeBottom: true }), makeBoxPart(-0.13, -0.05, 0.71, 0.26, 0.04, 0.28, '#f1c9a0', '#f1c9a0', { includeBottom: true }), makeBoxPart(-0.15, -0.056, 0.92, 0.3, 0.05, 0.12, cheveux, cheveux, { includeBottom: true }), ...[-0.06, 0.06].map(d => makeBoxPart(d - 0.018, -0.056, 0.83, 0.036, 0.008, 0.036, '#1f2937', '#1f2937', { includeBottom: true }))], x, 6.74));
    L.glow(4, 6.2, 1.2, 1.8, '255,205,130', () => 0.55);
    L.box(6.5, 2, 0.6, 1.5, 0.62, BOIS, { top: BOIS2 }); L.box(6.1, 2, 0.24, 1.3, 0.05, '#f8fafc', { z: 0.4, ghost: true }); for (let k = 0; k < 9; k++) L.box(6.12, 1.44 + k * 0.14, 0.13, 0.05, 0.03, '#111827', { z: 0.45, ghost: true }); for (let k = 0; k < 7; k++) L.cyl(6.6, 1.45 + k * 0.18, 0.055, 0.5 + 0.12 * Math.sin(k * 0.52), '#cbb26a', { z: 0.62, n: 8, ghost: true });
    const orgue = L.gadget({ id: 'orgue', x: 5.6, y: 2, at: [6.4, 2, 1.4], r: 0.5, name: 'L\'orgue mécanique', verb: 'Jouer de', icon: '🎹', dur: 3.5, text: 'Un orgue à manivelle : 7 tuyaux par rangée, et 6 rangées.', ask: { q: 'Combien de tuyaux a-t-il ?', answer: 42, hint: 'La table de 7 : 7, 14, 21, 28, 35, 42.' }, sfx: [[196, 0.6, 'triangle', 0.06, 0.1], [233, 0.6, 'triangle', 0.06, 0.7], [294, 0.6, 'triangle', 0.06, 1.3], [392, 1.1, 'triangle', 0.06, 1.9]], again: 'Un air de fantôme sort des 42 tuyaux.' });
    fxRise(L, orgue, 6.6, 2, 1.2, 7, ['#c4b5fd', '#fde68a', '#fca5a5'], 1.0, { up: true, r: 0.045 });
    L.box(2.6, 1.2, 0.72, 0.72, 0.34, BOIS2, { top: CLAIR }); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) L.box(2.6 - 0.25 + i * 0.1, 1.2 - 0.25 + j * 0.1, 0.1, 0.1, 0.006, '#4a2c17', { z: 0.34, ghost: true });
    for (const [x, y, col] of [[-0.25, -0.25, '#f8fafc'], [0.05, -0.15, '#f8fafc'], [0.15, 0.25, '#1f2937'], [-0.15, 0.15, '#1f2937'], [0.25, -0.05, '#1f2937']]) L.put([makeLathePart(0, 0, 0, [[0.035, 0], [0.018, 0.04], [0.02, 0.09], [0.006, 0.12]], 8, col, { smooth: true })], 2.6 + x, 1.2 + y, 0, 1, 0.346);
    L.gadget({ id: 'carnet', x: 2, y: 1.2, at: [2.6, 1.2, 0.85], r: 0.5, name: 'Le carnet du professeur', verb: 'Feuilleter', icon: '📒', livre: 'logigramme', text: 'Oublié à côté de l\'échiquier, un carnet plein d\'énigmes de logique.', again: 'Le carnet s\'ouvre à la bonne page.' });
    L.put([makeCylPart(0, 0, 0, 0.24, 0.07, 10, '#4b5563', '#6b7280'), ...[-0.08, 0.08].map(d => makeCylPart(d, 0, 0.07, 0.055, 0.34, 8, '#a8b3c1', '#a8b3c1', { smooth: true })), makeLathePart(0, 0, 0.4, [[0.13, 0], [0.2, 0.2], [0.17, 0.36], [0.07, 0.42]], 10, '#b8c2cf', { smooth: true }), ...[-0.24, 0.24].map(d => makeRodPart([d, 0, 0.74], [d * 1.15, -0.06, 0.4], 0.05, '#a8b3c1')), makeRodPart([0.32, -0.08, 0.05], [0.32, -0.08, 1.35], 0.018, BOIS2), makeConePart(0.32, -0.08, 1.35, 0.05, 0.16, 6, '#e2e8f0')], 1.1, 6.5, 0); L.solidCirc(1.1, 6.5, 0.26);
    const armure = L.gadget({ id: 'armure', x: 1.5, y: 6, at: [1.1, 6.5, 1.5], r: 0.5, name: 'L\'armure', verb: 'Saluer', icon: '🛡️', dur: 2.6, text: 'Une armure de chevalier. Elle pèse 25 kg, et l\'épée 2 kg de plus que le bouclier : 8 kg à eux deux.', ask: { q: 'Combien pèse l\'épée, en kilogrammes ?', answer: 5, hint: 'Deux nombres qui font 8 en tout, avec 2 d\'écart.' }, sfx: [[700, 0.1, 'square', 0.04, 0.2], [500, 0.12, 'square', 0.04, 0.5]], again: 'La visière se lève : personne dedans !' });
    L.put([makeBallPart(0, 0, 0.92, 0.12, 10, 7, '#a8b3c1'), makeConePart(0, 0.02, 1.02, 0.035, 0.18, 6, '#dc2626')], 1.1, 6.5); fxMove(L, armure, [makeBoxPart(-0.1, -0.135, -0.07, 0.2, 0.05, 0.13, '#cbd5e1', '#e2e8f0', { includeBottom: true }), makeBoxPart(-0.075, -0.142, -0.01, 0.15, 0.01, 0.022, '#111827', '#111827', { includeBottom: true })], 1.1, 6.5, 0.93, u => M4.RX(-1.1 * Math.sin(Math.min(1, u * 1.6) * Math.PI)));
    /* ---------- le laboratoire : le tableau électrique, l'armoire, une bobine, des fioles, un squelette ---------- */
    L.box(5.95, -3, 0.34, 1.3, 1.1, '#475569', { top: '#64748b' }); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const y = -3.36 + i * 0.36, z = 0.3 + j * 0.26; L.put([makeCylHorizX(0, 0, 0, 0.09, 0.03, 12, '#1e293b', '#1e293b')], 5.77, y, 0, 1, z);
      L.anim([makeBallPart(0, 0, 0, 0.065, 9, 6, '#fde047')], () => (fait(3) || (i + j) % 2 === 0 && i !== j ? M4.T(X(5.75), Y(y), z) : M4.S(0))); L.anim([makeBallPart(0, 0, 0, 0.065, 9, 6, '#475569')], () => (fait(3) || (i + j) % 2 === 0 && i !== j ? M4.S(0) : M4.T(X(5.75), Y(y), z))); }
    L.glow(5.3, -3, 0.7, 3.4, '255,240,170', () => (fait(3) ? 0.75 : 0.12)); L.rod([6.1, -3, 0.9], [6.9, -3, 0.75], 0.03, '#1f2937');
    L.box(2, -6.72, 1.1, 0.46, 1.3, '#5b7083', { top: '#7b93a8' }); L.box(2, -6.482, 0.014, 0.014, 1.2, '#334155', { z: 0.05, ghost: true }); for (const d of [-0.28, 0.28]) for (const z of [1.0, 1.08, 1.16]) L.box(2 + d, -6.482, 0.3, 0.014, 0.025, '#334155', { z, ghost: true });
    L.put([makeCylHorizY(0, 0, 0.09, 0.075, 0.05, 12, '#f5b82e', '#fde68a'), makeRodPart([-0.045, 0, 0.14], [-0.045, 0, 0.22], 0.014, '#cbd5e1'), makeRodPart([0.045, 0, 0.14], [0.045, 0, 0.22], 0.014, '#cbd5e1'), makeRodPart([-0.045, 0, 0.22], [0.045, 0, 0.22], 0.014, '#cbd5e1')], 2, -6.45, 0, 1, 0.5);
    L.put([makeCylPart(0, 0, 0, 0.32, 0.12, 14, '#334155', '#475569'), makeCylPart(0, 0, 0.12, 0.1, 0.7, 12, '#b45309', '#d97706', { smooth: true }), makeRingPart(0, 0, 0.09, 0.24, 0.82, 0.12, ['#cbd5e1', '#e2e8f0'])], 3.7, -5.3); L.solidCirc(3.7, -5.3, 0.33);
    const bobine = L.gadget({ id: 'bobine', x: 3.7, y: -4.5, at: [3.7, -5.3, 1.4], r: 0.55, name: 'La bobine à éclairs', verb: 'Brancher', icon: '⚡', toggle: true, dur: 0.5, text: 'Une bobine à éclairs : 100 tours de fil par centimètre, sur 7 cm de haut.', ask: { q: 'Combien de tours de fil en tout ?', answer: 700, hint: '7 fois 100.' }, sfx: [[90, 0.5, 'sawtooth', 0.05, 0], [140, 0.4, 'sawtooth', 0.04, 0.3]], again: 'Bzzz ! La bobine s\'allume ou s\'éteint.' });
    for (let k = 0; k < 5; k++) L.anim([makeRodPart([0.2, 0, 0], [0.34, 0.05, 0.12], 0.012, '#e0f2fe'), makeRodPart([0.34, 0.05, 0.12], [0.42, -0.05, 0.06], 0.01, '#bae6fd'), makeRodPart([0.42, -0.05, 0.06], [0.58, 0.02, 0.2], 0.008, '#7dd3fc')], t => (gadgetU(bobine) > 0.5 && Math.sin(t * 31 + k * 2.4) > -0.2 ? M4.mul(M4.T(X(3.7), Y(-5.3), 0.88), M4.RZ(k * 1.26 + Math.floor(t * 9) * 0.7)) : M4.S(0)));
    L.glow(3.7, -5.3, 0.9, 1.5, '125,211,252', () => gadgetU(bobine));
    L.desk(6.35, -5.7, 0.8, 1.7, '#e2e8f0'); const FIOLES = [['#ef4444', -6.2], ['#3b82f6', -5.75], ['#a855f7', -5.3]]; for (const [col, y] of FIOLES) L.put([makeLathePart(0, 0, 0, [[0.09, 0], [0.09, 0.03], [0.035, 0.16], [0.035, 0.24]], 12, col, { smooth: true })], 6.35, y, 0, 1, 0.28);
    const fioles = L.gadget({ id: 'fioles', x: 5.6, y: -5.75, at: [6.35, -5.75, 0.95], r: 0.5, name: 'Les fioles', verb: 'Mélanger', icon: '⚗️', dur: 3, text: 'La recette du violet : 3 gouttes de bleu pour 2 gouttes de rouge.', ask: { q: 'Avec 12 gouttes de bleu, combien de gouttes de rouge ?', answer: 8, hint: '12, c\'est 4 fois 3. Donc 4 fois 2.' }, again: 'Pschitt ! Un nuage violet monte de la fiole.' });
    fxRise(L, fioles, 6.35, -5.3, 0.55, 9, ['#a855f7', '#c084fc', '#e9d5ff'], 0.9, { up: true, r: 0.06 });
    L.put([makeCylPart(0, 0, 0, 0.18, 0.04, 10, '#334155', '#475569'), makeRodPart([0, 0.05, 0.04], [0, 0.05, 1.3], 0.014, '#64748b'), makeRodPart([0, 0, 0.55], [0, 0, 1.0], 0.022, '#f5f0e1'), ...[0.72, 0.79, 0.86, 0.93].map(z => makeRingPart(0, 0, 0.09, 0.115, z, 0.02, ['#f5f0e1'])), ...[-1, 1].flatMap(s => [makeRodPart([s * 0.04, 0, 0.55], [s * 0.07, 0, 0.3], 0.017, '#f5f0e1'), makeRodPart([s * 0.07, 0, 0.3], [s * 0.07, 0, 0.06], 0.014, '#f5f0e1'), makeRodPart([s * 0.12, 0, 0.98], [s * 0.17, -0.02, 0.76], 0.014, '#f5f0e1')]), makeBoxPart(-0.08, -0.04, 0.53, 0.16, 0.08, 0.05, '#f5f0e1', '#f5f0e1', { includeBottom: true })], 1.2, -1.2); L.solidCirc(1.2, -1.2, 0.2);
    const os = L.gadget({ id: 'squelette', x: 1.9, y: -1.6, at: [1.2, -1.2, 1.55], r: 0.55, name: 'Le squelette', verb: 'Serrer la main du', icon: '💀', dur: 2.4, text: 'Le squelette du labo s\'appelle Oscar. Un adulte a 206 os, dont 27 dans chaque main.', ask: { q: 'Combien d\'os dans les deux mains ?', answer: 54, hint: '27 × 2.' }, sfx: [[900, 0.05, 'square', 0.03, 0.1], [820, 0.05, 'square', 0.03, 0.25], [900, 0.05, 'square', 0.03, 0.4], [760, 0.05, 'square', 0.03, 0.55]], again: 'Clac, clac : Oscar claque des dents.' });
    fxMove(L, os, [makeBallPart(0, 0, 0.1, 0.1, 10, 7, '#f5f0e1'), ...[-0.035, 0.035].map(d => makeBallPart(d, -0.085, 0.11, 0.024, 6, 4, '#1f2937')), makeBoxPart(-0.05, -0.08, -0.03, 0.1, 0.1, 0.05, '#f5f0e1', '#f5f0e1', { includeBottom: true })], 1.2, -1.2, 1.06, (u, t) => M4.mul(M4.RZ(0.25 * Math.sin(t * 0.7)), M4.T(0, 0, 0.03 * Math.abs(Math.sin(u * TAU * 4)))));
    for (const [on, x, y] of [[0.4, 1.5, -5.4], [0.3, 6.5, -1.3]]) { L.box(x, y, 0.5, 0.5, on, '#92400e', { top: '#b45309' }); L.box(x, y, 0.52, 0.52, 0.04, '#6b3f22', { z: on * 0.45, ghost: true }); }
    /* ---------- la salle du coffre : la balance, les lingots, et la porte ronde du coffre où Loquet s'est caché ---------- */
    L.put([makeCylPart(0, 0, 0, 0.3, 0.08, 14, '#92700c', OR), makeCylPart(0, 0, 0.08, 0.045, 0.95, 10, OR, OR, { smooth: true }), makeBallPart(0, 0, 1.07, 0.07, 9, 6, '#fde68a')], -3, -5.85); L.solidCirc(-3, -5.85, 0.32);
    L.anim([makeRodPart([-0.62, 0, 0], [0.62, 0, 0], 0.025, OR)], t => M4.mul(M4.T(X(-3), Y(-5.85), 1.0), M4.RY(fait(6) ? 0 : 0.13 * Math.sin(t * 0.9)))); for (const s of [-1, 1]) L.anim([...[0, 1, 2].map(k => makeRodPart([0, 0, 0], [Math.cos(k * 2.094) * 0.2, Math.sin(k * 2.094) * 0.2, -0.42], 0.007, '#a16207')), makeLathePart(0, 0, -0.47, [[0.08, 0], [0.24, 0.05]], 14, OR, { smooth: true }), makeBallPart(-0.06, 0, -0.36, 0.08, 8, 5, s > 0 ? '#3b82f6' : '#ef4444'), makeBallPart(0.08, 0.04, -0.37, 0.07, 8, 5, '#ef4444')], t => M4.T(X(-3 + 0.62 * s), Y(-5.85), 1.0 - (fait(6) ? 0 : 0.62 * s * 0.13 * Math.sin(t * 0.9))));
    for (let e = 0; e < 4; e++) for (let k = 0; k < 4 - e; k++) L.box(-1.5 + (k - (3 - e) / 2) * 0.34, -1.1, 0.3, 0.5, 0.13, e % 2 ? '#f5c542' : OR, { z: e * 0.135, top: '#fde68a', ghost: e > 0 || k > 0 }); L.solidRect(-1.5, -1.1, 1.4, 0.52);
    const lingots = L.gadget({ id: 'lingots', x: -1.5, y: -1.8, at: [-1.5, -1.1, 1.0], r: 0.55, name: 'Le tas de lingots', verb: 'Compter', icon: '🏆', dur: 2.4, text: 'Des lingots de 12 kg, rangés en triangle : 4 en bas, puis 3, puis 2, puis 1.', ask: { q: 'Quelle est la masse du tas, en kilogrammes ?', answer: 120, hint: '4 + 3 + 2 + 1 = 10 lingots de 12 kg.' }, again: 'Dix lingots, 120 kg. Bien trop lourd à emporter !' });
    fxShow(L, lingots, [makeBallPart(0, 0, 0, 0.05, 6, 4, '#fffbeb'), makeRodPart([-0.16, 0, 0], [0.16, 0, 0], 0.012, '#fffbeb'), makeRodPart([0, 0, -0.16], [0, 0, 0.16], 0.012, '#fffbeb')], -1.4, -1.36, 0.6, (u, t) => M4.mul(M4.RY(t * 3), M4.S(0.5 + Math.abs(Math.sin(u * TAU * 1.5)))));
    L.box(-1.4, -6.4, 0.7, 0.4, 0.5, BOIS, { top: BOIS2 }); for (let k = 0; k < 4; k++) L.put([makeCylHorizY(0, 0, 0.06, 0.055, 0.045, 10, ['#f5b82e', '#94a3b8', '#d97706', '#64748b'][k], '#fde68a'), makeRodPart([-0.03, 0, 0.1], [-0.03, 0, 0.16], 0.01, '#cbd5e1'), makeRodPart([0.03, 0, 0.1], [0.03, 0, 0.16], 0.01, '#cbd5e1'), makeRodPart([-0.03, 0, 0.16], [0.03, 0, 0.16], 0.01, '#cbd5e1')], -1.64 + k * 0.16, -6.4, 0, 1, 0.5);
    L.gadget({ id: 'cadenas', x: -1.4, y: -5.8, at: [-1.4, -6.4, 0.95], r: 0.5, name: 'La collection de cadenas', verb: 'Essayer', icon: '🔒', livre: 'cadenas', text: 'Des cadenas à code, chacun avec ses indices.', again: 'Un cadenas de plus à ouvrir.' });
    const MURC = { h: 1.05, col: '#4b5563', top: '#6b7280' }; L.wall(-5.1, -5.2, -5.1, -4.6, MURC); L.wall(-5.1, -3.4, -5.1, -2.8, MURC); L.wall(-7, -2.8, -5.1, -2.8, MURC); L.wall(-7, -5.2, -5.1, -5.2, MURC);
    const ronde = [makeCylHorizX(0, 0, 0.56, 0.56, 0.16, 24, '#94a3b8', '#cbd5e1'), makeCylHorizX(0.09, 0, 0.56, 0.4, 0.03, 24, '#64748b', '#94a3b8'), ...[0, 1, 2, 3].map(k => makeRodPart([0.13, 0, 0.56], [0.13, 0.26 * Math.cos(k * TAU / 4 + 0.4), 0.56 + 0.26 * Math.sin(k * TAU / 4 + 0.4)], 0.02, OR)), makeCylHorizX(0.14, 0, 0.56, 0.07, 0.06, 12, OR, '#fde68a')];
    const p4 = porte(-5.1, -4, 0, 6, ronde, k => M4.mul(M4.T(X(-5.05), Y(-3.44), 0), M4.RZ(-1.75 * k), M4.T(0, -0.56, 0))); voyant(-5.0, -4.72, 1.15, p4);
    for (const [x, y] of [[-6.6, -5.0], [-6.65, -3.05], [-5.6, -3.05]]) L.put([makeBlobPart(0, 0, 0.13, 0.15, 0.13, 0.14, 9, 5, '#b08d57'), makeCylPart(0, 0, 0.24, 0.05, 0.05, 8, '#8a6a3a', '#8a6a3a')], x, y); L.glow(-6.2, -4, 0.8, 1.4, '255,220,130', () => (p4.open ? 0.8 : 0));
    /* ---------- quatre clés rouillées, une par pièce ---------- */
    [[-6.3, 3.2], [6.4, 5.4], [4.6, -1.4], [-4.2, -2.0]].forEach(([x, y], i) => { const q = L.gadget({ id: 'cle' + i, group: 'cles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les clés rouillées' : 'Une clé rouillée', verb: 'Ramasser', icon: '🗝️', done: 'Quatre clés, et aucune n\'ouvre rien : ici, seules les énigmes ouvrent les portes.' });
      fxItem(L, q, [makeRingPart(-0.07, 0, 0.022, 0.05, 0.03, 0.018, ['#b45309']), makeRodPart([-0.02, 0, 0.039], [0.12, 0, 0.039], 0.01, '#b45309'), makeRodPart([0.1, 0, 0.039], [0.1, 0.045, 0.039], 0.01, '#b45309'), makeRodPart([0.07, 0, 0.039], [0.07, 0.035, 0.039], 0.01, '#b45309')]); });
    /* ---------- d'autres joueurs ---------- */
    L.cast(-1.4, 3.2, 'Une joueuse', 'exploratrice', '« Nous, on cherche depuis 50 minutes. Le record est de 38 minutes : il fallait aller 12 minutes plus vite. »');
    L.cast(6.3, 4.0, 'Un joueur', 'vacancier', '« L\'orgue, l\'armure… tout s\'essaie, ici. Moi, j\'ai peur des portraits. »', Math.PI);
    L.spawn(-6, 0.5, 0.6);
    for (const [quoi, x, y, ...o] of [['plante', -6.6, 6.5], ['lampadaire', -6.5, 0.2], ['tabouret', -2, 5.0 - 0.75, '#92400e'], ['lampadaire', 6.55, 6.45], ['ficus', 6.5, 0.2], ['tabouret', 3.2, 1.2, '#7a2f3b'], ['tabouret', 5.4, -6.3, '#0e7490'], ['poubelle', 0.2, -6.5], ['tabouret', -4.6, -6.4, '#5a5470']]) { const m = MEUBLES[quoi](r, ...o); L.put(m.parts, x, y); L.solidCirc(x, y, m.r); }
    return C;
  },
  quest: {
    title: 'Enfermés !', piece: 'la serrure du boîtier',
    intro: 'Clac ! La porte s\'est refermée. Loquet le Malin t\'a enfermé dans son manoir, avec un morceau du Compas. Quatre pièces, quatre portes : chaque énigme en ouvre une.',
    steps: [
      { lvl: '5e', title: 'Le maître du jeu', at: [-5, 3], who: { id: 'maitre', name: 'Le maître du jeu', look: 'magicien', off: [0.5, 0.3] },
        clue: 'Le maître du jeu. Abscisse : −5. Ordonnée : 3.',
        hint: 'L\'abscisse est négative : va à gauche de zéro.',
        found: '« Tu veux sortir ? Alors réfléchis ! La première énigme est sur le bureau. »',
        proof: [['pt', [-5, 3], '(−5 ; 3)']] },
      { lvl: '5e', title: 'Les sept pièces de bois', at: [-2, 5],
        clue: 'Abscisse : l\'opposé de 2. Ordonnée : −1 + 6.',
        hint: 'L\'opposé d\'un nombre : la même distance à zéro, mais de l\'autre côté.',
        trace: 'miettes:#d9b98a', found: 'Sur le bureau, sept pièces de bois, et la forme d\'une clé creusée dans la table.',
        enigme: { kind: 'tangram', q: { nom: 'une clé', traits: true, sol: 'G 0 2 4 2 2 0 | G 0 2 4 2 2 4 | L 3 1 5 1 6 2 4 2 | P 5 1 7 1 6 2 | P 6 2 8 2 7 1 | M 6 2 8 2 8 4 | C 6 2 7 3 6 4 5 3' }, apres: 'Clic ! La clé de bois tourne toute seule, et la porte de la bibliothèque s\'ouvre.' },
        proof: [['pt', [2, 5], '2'], ['pt', [-2, 5], '−2']] },
      { lvl: '5e', title: 'Les trois portraits', at: [4, 5],
        clue: 'Abscisse : −3 + 7. Ordonnée : 9 − 4.',
        hint: 'Pars de −3 et avance de 7 : tu passes par zéro.',
        trace: 'pas', found: 'Trois portraits : Anselme, Berthe et Colin. Sous le cadre, une phrase : « Tire le livre de Berthe. »',
        enigme: { kind: 'logigramme', q: { histoire: 'Chaque portrait a son livre, et chaque livre son étagère.', gens: ['Anselme', 'Berthe', 'Colin'], cats: { livre: ['le conte', 'l\'atlas', 'le roman'], 'étagère': ['en haut', 'au milieu', 'en bas'] }, icones: { 'le conte': '📕', 'l\'atlas': '📘', 'le roman': '📗' }, indices: [
          ['Le livre de Berthe est l\'atlas.', q => q('Berthe', 'livre') === 'l\'atlas'], ['Le roman est en bas.', q => q(q.qui('le roman'), 'étagère') === 'en bas'], ['Le livre de Colin est en haut.', q => q('Colin', 'étagère') === 'en haut']] },
          apres: 'L\'atlas de Berthe, au milieu : tu le tires… et l\'étagère glisse sur le côté. Un passage secret !' },
        proof: [['vec', [-3, 5], [4, 5]], ['pt', [4, 5], '4']] },
      { lvl: '5e', title: 'Le tableau électrique', at: [5, -3],
        clue: 'Abscisse : l\'opposé de −5. Ordonnée : 1 − 4.',
        hint: 'Pour l\'ordonnée, pars de 1 et descends de 4.',
        trace: 'ticket', found: 'Le labo est presque dans le noir. Voici le tableau électrique.',
        enigme: { kind: 'lampes', q: { g: '001010100' }, apres: 'Le courant revient ! Au fond du labo, une armoire apparaît, fermée par un cadenas.' },
        proof: [['pt', [5, -3], '(5 ; −3)']] },
      { lvl: '5e', title: 'La tortue du labo', at: [2, -2], who: { id: 'livr', name: 'La laborantine', look: 'veterinaire', off: [0.5, 0.3] },
        deliver: { item: { name: 'la tortue de la laborantine', kind: 'tortue', col: '#4d7c0f', col2: '#a3e635' }, spots: [[3, -4], [3, 4], [-3, 4]],
          wrong: p => `« Ce n'est pas Turbine ! Cette tortue-là était en (${String(p[0]).replace('-', '−')} ; ${p[1]}). La mienne a une ordonnée négative. »` },
        clue: 'La tortue. Abscisse : 3. Ordonnée : l\'opposé de 4. Ramène-la en (2 ; −2).',
        hint: 'L\'ordonnée est négative : cherche-la en bas, dans le labo.',
        found: '« Turbine, te voilà ! Le voleur ? Il a noté son code sur l\'armoire, tout au fond. »',
        proof: [['pt', [3, 4], '4'], ['pt', [3, -4], '−4'], ['pt', [2, -2], '']] },
      { lvl: '5e', title: 'L\'armoire au cadenas', at: [2, -6],
        clue: 'L\'armoire. Abscisse : −4 + 6. Ordonnée : −2 − 4.',
        hint: 'Pour l\'ordonnée, pars de −2 et descends encore de 4 : tu t\'éloignes de zéro.',
        trace: 'vis', found: 'Une armoire d\'acier. Trois phrases sont gravées sur la porte.',
        enigme: { kind: 'cadenas', q: { n: 3, indices: [['Le premier chiffre est le double du dernier.', (a, b, c) => a === 2 * c], ['Le chiffre du milieu est la somme des deux autres.', (a, b, c) => b === a + c], ['La somme des trois chiffres est 12.', (a, b, c) => a + b + c === 12]] },
          apres: 'Dans l\'armoire, un gros bouton rouge. Tu appuies : la porte blindée coulisse.' },
        proof: [['vec', [-4, -6], [2, -6]], ['pt', [2, -6], '2']] },
      { lvl: '5e', title: 'La balance du coffre', at: [-3, -5],
        clue: 'La balance. Abscisse : 2 − 5. Ordonnée : −8 + 3.',
        hint: 'Pour l\'ordonnée, pars de −8 et remonte de 3.',
        trace: 'paillettes:#e0b040', found: 'Une grande balance dorée. Trouve la masse du triangle bleu, et le coffre s\'ouvrira.',
        enigme: { kind: 'balance', q: { what: 't', eq: [[['c', 'c', 'c'], [15]], [['t', 'c'], [12]]] }, apres: 'Les plateaux s\'équilibrent… et la porte ronde du coffre tourne lentement.' },
        proof: [['vec', [-3, -8], [-3, -5]], ['pt', [-3, -5], '−5']] },
      { lvl: '5e', title: 'Dans le coffre', at: [-6, -4], who: { id: 'loquet', ...THIEF('Loquet le Malin', '#6b7280', '#facc15'), off: [0.4, 0.3] },
        clue: 'Abscisse : −10 + 4. Ordonnée : −1 − 3.',
        hint: 'Pars de −10 et avance de 4 : tu te rapproches de zéro, sans l\'atteindre.',
        found: 'Loquet le Malin ! « Personne n\'était jamais arrivé jusqu\'ici ! Tiens, voilà ta serrure… et la clé de la sortie. »',
        quiz: { q: 'La porte s\'est fermée à 14 h 35. Il est 15 h 20. Combien de minutes es-tu resté enfermé ?', opts: ['45 minutes', '55 minutes', '85 minutes', '15 minutes'], ok: 0, why: 'De 14 h 35 à 15 h : 25 minutes. Puis 20 minutes de plus : 25 + 20 = 45.' },
        proof: [['pt', [-6, -4], '(−6 ; −4)']] }
    ]
  }
};
