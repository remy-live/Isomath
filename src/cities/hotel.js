/* Le Grand Hôtel — un immeuble de six étages, de −2 (le parking) à 3 (le toit), et son ascenseur (game/etages.js). On y repère un point avec trois nombres : l'étage, l'abscisse, l'ordonnée (5e).
   Repère : origine dans le coin de l'immeuble, le même quadrillage de 0 à 10 à chaque étage ; le numéro d'un étage se lit le long de la gaine de l'ascenseur, comme sur un axe vertical.
   build(n) construit l'étage n : le hall (0), les chambres (1), la salle de bal (2), le toit (3), la buanderie (−1), le parking (−2).
   Dix-sept manipulations (floors.tries), deux ou trois par étage. L'enquête monte et descend : un étage donné, puis un étage négatif, puis des étages à calculer. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeCylHorizY, makeCylPart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { facadeParts, rueParts, socleParts } from '../world/immeuble.js';
import { fxItem, fxMove, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { arcPts, makeLieu, MEUBLES } from '../world/lieu.js';

const H = 1.15, A = 3.8, B = 14.2, CAB = [4.25, 8.75, 5.75, 9.93], OR = '#d4af37', NOYER = '#7c4a24', NOIR = '#1f2937';
export const ETAGES_HOTEL = { min: -2, max: 3, H, cab: CAB, tries: 17, names: { 3: 'le toit', 2: 'la salle de bal', 1: 'les chambres', 0: 'le hall', '-1': 'la buanderie', '-2': 'le parking' },
  facade: n => facadeParts(n, A, B, H), ground: () => rueParts(A, B, H), base: () => socleParts(A, B) };

/* ---------- ce qui est commun à tous les étages : les murs (bas devant, plus hauts derrière), la gaine de l'ascenseur ---------- */
function etage(n, { mur = '#f3e6cf', top = '#c9a66b', fond = 0.6, bg = '#bfe3f5', crowd }) {
  const { C, L } = makeLieu('hotel', { half: 5, origin: 'coin', salle: true, bg, seed: 870 + n, walkers: 3, crowd });
  for (const [x0, y0, x1, y1, h] of [[-0.13, -0.13, 10.13, -0.13, 0.14], [-0.13, 0, -0.13, 10, 0.14], [-0.13, 10.13, 10.13, 10.13, fond], [10.13, 0, 10.13, 10, fond]]) L.wall(x0, y0, x1, y1, { h, col: mur, top });
  const [x0, y0, x1, y1] = CAB; for (const x of [x0, x1]) L.box(x, (y0 + y1) / 2 + 0.06, 0.05, y1 - y0 - 0.12, 0.5, '#e8d9a8', { top: OR });
  L.poi('L\'ascenseur', (x0 + x1) / 2, (y0 + y1) / 2, 1.0, 'L\'ascenseur du Grand Hôtel : il dessert six étages, de −2 à 3.', [5, 9]); L.spawn(5, 8.1, -1.57);
  return { C, L };
}
const pose = (L, k, x, y, ang = 0, ...cols) => { const m = MEUBLES[k](L.rnd, ...cols); L.put(m.parts, x, y, ang); L.solidCirc(x, y, m.r); };
/* un lit : le sommier, le matelas, la couette, deux oreillers ; ang : vers où regarde le dormeur */
function lit(L, x, y, ang, col) {
  L.put([makeBoxPart(-0.95, -0.6, 0, 1.9, 1.2, 0.16, NOYER, NOYER), makeBlobPart(0, 0, 0.22, 0.92, 0.58, 0.1, 10, 4, '#f8fafc'), makeBlobPart(0.22, 0, 0.27, 0.72, 0.61, 0.1, 10, 4, col), makeBoxPart(-1.0, -0.64, 0, 0.09, 1.28, 0.55, NOYER, '#9a6234'),
    ...[-0.28, 0.28].map(d => makeBlobPart(-0.66, d, 0.33, 0.16, 0.23, 0.07, 8, 4, '#ffffff'))], x, y, ang); L.solidRect(x, y, 1.95, 1.25, ang);
}
const table = (L, x, y, r, col = '#f8fafc') => { L.cyl(x, y, 0.06, 0.28, NOYER, { n: 8, ghost: true }); L.cyl(x, y, r, 0.035, col, { z: 0.28, n: 16, ghost: true }); L.solidCirc(x, y, r); };

/* ---------- étage 0 : le hall ---------- */
function hall() {
  const { C, L } = etage(0, { crowd: ['tourist', 'elder', 'kid'] });
  L.rect(0, 0, 10, 10, '#efe4d0'); for (let i = 0; i < 10; i++) for (let j = i % 2; j < 10; j += 2) L.rect(i, j, i + 1, j + 1, '#e3d2b0');
  L.rect(4.4, 0.1, 5.6, 8.7, '#b91c1c'); for (const x of [4.5, 5.5]) L.line(x, 0.1, x, 8.7, '#e0b84a', 0.05);
  /* la réception, son tableau de clés, sa sonnette */
  L.box(2, 7.3, 2.7, 0.5, 0.42, NOYER, { top: '#d9a066' }); L.box(2, 9.85, 2.6, 0.1, 0.85, '#5b3a1e', { z: 0.02, ghost: true }); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) L.box(1 + i * 0.4, 9.77, 0.07, 0.04, 0.12, (i * 2 + j) % 5 ? OR : '#5b3a1e', { z: 0.24 + j * 0.2, ghost: true });
  const sonnette = L.gadget({ id: 'sonnette', x: 1.2, y: 6.5, at: [1.2, 7.25, 0.85], r: 0.5, name: 'La sonnette', verb: 'Appuyer sur', icon: '🛎️', dur: 1.2,
    text: 'La sonnette de la réception. Une petite carte dit : « L\'ascenseur met 2 secondes pour changer d\'étage. »', ask: { q: 'Combien de secondes met-il pour aller de l\'étage −2 à l\'étage 3 ?', answer: 10, hint: 'De −2 à 3, il y a 5 étages à monter.' },
    sfx: [[1568, 0.4, 'sine', 0.06, 0], [1568, 0.5, 'sine', 0.05, 0.25]], again: 'Ding ! Ding !' });
  L.cyl(1.2, 7.25, 0.08, 0.015, NOIR, { z: 0.42, ghost: true }); fxMove(L, sonnette, [makeBallPart(0, 0, 0, 0.06, 10, 5, OR)], 1.2, 7.25, 0.45, u => M4.S(1, 1, 1 - 0.25 * Math.abs(Math.sin(u * TAU))));
  /* la vitrine d'où le capuchon a disparu */
  L.cyl(7.5, 5, 0.3, 0.32, '#475569', { top: '#7f1d1d', n: 14 }); L.box(7.5, 5, 0.34, 0.34, 0.36, '#cfe8f5', { z: 0.33, ghost: true, alpha: 0.35 }); L.poi('La vitrine vide', 7.5, 5, 0.95, 'La vitrine du Compas d\'Or. Sur le coussin rouge, il ne reste que quelques poils gris.', [8, 5]);
  /* la porte tambour */
  const tambour = L.gadget({ id: 'tambour', x: 5, y: 1.5, at: [5, 0.55, 0.8], r: 0.5, name: 'La porte tambour', verb: 'Pousser', icon: '🚪', dur: 3,
    text: 'La porte tambour de l\'entrée. Quatre battants, qui tournent ensemble. Pour passer de la rue au hall, elle fait un demi-tour.', ask: { q: 'De combien de degrés tourne-t-elle ?', answer: 180, hint: 'Un tour complet, c\'est 360 degrés.' }, again: 'Un demi-tour, et l\'on est dehors. Encore un, et l\'on est de retour.' });
  L.cyl(5, 0.62, 0.52, 0.02, '#94a3b8', { ghost: true, n: 24, top: '#cbd5e1' }); L.solidCirc(5, 0.55, 0.45);
  fxMove(L, tambour, [makeCylPart(0, 0, 0, 0.035, 0.72, 8, OR, OR), ...[0, 1, 2, 3].map(k => makeRotZBox(Math.cos(k * TAU / 4) * 0.25, Math.sin(k * TAU / 4) * 0.25, 0.03, 0.46, 0.025, 0.62, k * TAU / 4, '#a8d5ea', OR))], 5, 0.62, 0.02, u => M4.RZ(u * TAU));
  /* le chariot à bagages : un tour de hall */
  const TOUR = [[8.6, 7.6, 0.22], [8.6, 3.4, 0.22], [6.6, 1.8, 0.22], [6.4, 6.6, 0.22], [8.6, 7.6, 0.22]];
  const chariot = L.gadget({ id: 'chariot', x: 7.8, y: 7.6, at: [8.6, 7.6, 0.9], r: 0.55, name: 'Le chariot à bagages', verb: 'Monter sur', icon: '👜', dur: 7,
    text: 'Le chariot à bagages. On y a chargé 4 valises de 12 kg et un sac de 7 kg.', ask: { q: 'Combien de kilos porte-t-il ?', answer: 55, hint: '4 × 12 = 48, puis on ajoute 7.' }, ride: { pts: TOUR, dur: 7, after: () => {} }, landed: 'Un tour de hall sur le chariot ! Le réceptionniste a fait semblant de ne rien voir.' });
  const roule = () => { const R = chariot.ride.pts, u = chariot.t < 0 ? 0 : Math.min(1, chariot.t / 7), e = u * u * (3 - 2 * u), seg = R.slice(1).map((p, i) => Math.hypot(p[0] - R[i][0], p[1] - R[i][1])); let d = e * seg.reduce((a, b) => a + b, 0), i = 0; while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
    const k = Math.min(1, d / seg[i]), p = R[i], q = R[i + 1]; return M4.mul(M4.T(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, 0), M4.RZ(u > 0 && u < 1 ? Math.atan2(q[1] - p[1], q[0] - p[0]) : 0)); };
  L.anim([makeBoxPart(-0.34, -0.2, 0.09, 0.68, 0.4, 0.05, OR, '#b91c1c', { includeBottom: true }), ...[-0.3, 0.3].flatMap(x => [-0.16, 0.16].map(y => makeCylHorizY(x, y, 0.05, 0.05, 0.04, 9, NOIR, NOIR))), ...[-0.3, 0.3].map(x => makeRodPart([x, 0.18, 0.12], [x, 0.18, 0.8], 0.016, OR)), makeRodPart([-0.3, 0.18, 0.8], [0.3, 0.18, 0.8], 0.016, OR),
    makeBoxPart(-0.26, 0.0, 0.14, 0.3, 0.15, 0.24, '#7c4a24', '#9a6234'), makeBoxPart(0.06, 0.0, 0.14, 0.2, 0.15, 0.17, '#1d4ed8', '#3b82f6')], roule); L.solidRect(8.6, 7.6, 0.7, 0.42);
  /* le salon */
  pose(L, 'fauteuil', 1.2, 3.3, 0, '#1d4ed8'); pose(L, 'fauteuil', 1.2, 1.7, 0, '#1d4ed8'); table(L, 2.2, 2.5, 0.32, '#e2e8f0'); L.cyl(2.2, 2.5, 0.05, 0.08, '#b45309', { z: 0.315, ghost: true, n: 8 });
  for (const [x, y] of [[0.5, 0.5], [9.5, 0.5], [9.5, 9.4], [3.7, 9.4]]) pose(L, 'ficus', x, y); pose(L, 'lampadaire', 0.6, 4.6); pose(L, 'plante', 6.5, 9.4);
  L.cast(8.5, 2.3, 'Un voyageur', 'vacancier', '« Je dors à l\'étage 3 et ma voiture est à l\'étage −2. Il y a 5 étages entre les deux ! »');
  return C;
}

/* ---------- étage 1 : les chambres ---------- */
function chambres() {
  const { C, L } = etage(1, { crowd: ['tourist', 'elder', 'plain'] }), M = { h: 0.42, col: '#f7ecd8', top: '#c9a66b', t: 0.1 };
  L.rect(0, 0, 10, 10, '#dcb98a'); L.rect(0, 4.2, 10, 5.8, '#166534'); L.rect(4.2, 5.8, 5.8, 8.7, '#166534'); for (const y of [4.35, 5.65]) L.line(0, y, 10, y, '#e0b84a', 0.04);
  for (const [x0, y0, x1, y1, c] of [[0.4, 6.6, 3.4, 8.2, '#bfdbfe'], [6.6, 6.5, 9.4, 7.6, '#fde68a'], [2.2, 0.8, 4.2, 3.2, '#fecdd3'], [6, 1.6, 7.8, 3.4, '#ddd6fe']]) L.rect(x0, y0, x1, y1, c);
  for (const [x0, y0, x1, y1] of [[4.15, 5.85, 4.15, 6.5], [4.15, 7.6, 4.15, 10], [5.85, 5.85, 5.85, 6.5], [5.85, 7.6, 5.85, 10], [0, 5.85, 4.15, 5.85], [5.85, 5.85, 10, 5.85], [0, 4.15, 2.5, 4.15], [3.6, 4.15, 6.4, 4.15], [7.5, 4.15, 10, 4.15], [5, 0, 5, 4.15]]) L.wall(x0, y0, x1, y1, M);
  lit(L, 1.3, 9.2, 0, '#3b82f6'); lit(L, 8.7, 9.2, Math.PI, '#f59e0b'); lit(L, 1.2, 1.5, 0, '#e11d48'); lit(L, 8.8, 1, Math.PI, '#7c3aed');
  for (const [x, y] of [[0.4, 8.2], [9.6, 8.2], [0.4, 2.6], [9.6, 2.0]]) { L.box(x, y, 0.36, 0.36, 0.26, NOYER, { top: '#9a6234' }); L.cone(x, y, 0.1, 0.14, '#fde68a', { z: 0.36, ghost: true }); L.cyl(x, y, 0.02, 0.1, OR, { z: 0.26, ghost: true, n: 6 }); }
  /* sauter sur le lit de la chambre rose */
  const X = L.X, Y = L.Y;
  L.gadget({ id: 'lit', x: 2.6, y: 1.5, at: [1.4, 1.5, 0.9], r: 0.5, name: 'Le lit qui rebondit', verb: 'Sauter sur', icon: '🛏️', dur: 4.2,
    text: 'Le lit de la chambre rose. Le premier saut monte à 80 cm. Chaque saut est deux fois moins haut que celui d\'avant.', ask: { q: 'À combien de centimètres monte le troisième saut ?', answer: 20, hint: '80, puis 40, puis…' },
    ride: { dur: 4.2, ease: false, at: u => { const k = Math.min(1, u / 0.14, (1 - u) / 0.14), v = Math.max(0, (u - 0.14) / 0.72), h = v < 1 ? [0.8, 0.4, 0.2, 0.1][Math.min(3, Math.floor(v * 4))] * Math.abs(Math.sin(v * 4 * Math.PI)) : 0; return [X(2.6 - 1.2 * k), Y(1.5), 0.3 * k + h, Math.PI]; } }, landed: 'Boing ! Le voleur a essayé, lui aussi : il y a des poils sur l\'oreiller.' });
  /* la baignoire */
  L.put([makeBlobPart(0, 0, 0.2, 0.62, 0.36, 0.2, 14, 5, '#f8fafc'), makeBlobPart(0, 0, 0.3, 0.52, 0.27, 0.1, 14, 4, '#7dd3fc'), makeRodPart([-0.56, 0, 0.3], [-0.56, 0, 0.55], 0.02, OR), makeRodPart([-0.56, 0, 0.55], [-0.4, 0, 0.52], 0.02, OR)], 5.85, 2.9, Math.PI / 2); L.solidRect(5.85, 2.9, 0.75, 1.25);
  const bain = L.gadget({ id: 'bain', x: 6.8, y: 2.7, at: [5.9, 2.9, 0.8], r: 0.5, name: 'La baignoire', verb: 'Faire couler', icon: '🛁', toggle: true, dur: 1,
    text: 'La baignoire contient 150 litres. Le robinet donne 15 litres par minute.', ask: { q: 'En combien de minutes se remplit-elle ?', answer: 10, hint: 'Combien de fois 15 dans 150 ?' }, again: 'Des bulles partout, ou plus rien : c\'est toi qui vois.' });
  fxRise(L, bain, 5.85, 2.9, 0.32, 12, ['#ffffff', '#e0f2fe', '#bae6fd'], 0.7, { size: 0.07, spread: 0.45, rate: 0.5 });
  [[3.5, 9.4], [6.5, 5.0], [4.3, 0.6]].forEach(([x, y], i) => {
    const q = L.gadget({ id: 'cle' + i, group: 'cles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les clés égarées' : 'Une clé de chambre', verb: 'Ramasser', icon: '🔑', done: 'Trois clés : les chambres 11, 12 et 13. Le premier chiffre, c\'est l\'étage.' });
    fxItem(L, q, [makeCylPart(-0.07, 0, 0.02, 0.05, 0.016, 10, OR, OR, { closeBottom: true }), makeBoxPart(-0.03, -0.012, 0.02, 0.15, 0.024, 0.016, OR, OR), makeBoxPart(0.08, 0, 0.02, 0.02, 0.05, 0.016, OR, OR)]);
  });
  pose(L, 'ficus', 0.5, 5); pose(L, 'ficus', 9.5, 5); pose(L, 'fauteuil', 9.4, 3.3, Math.PI, '#7c3aed');
  L.cast(3.1, 5.0, 'Une cliente', 'grandmere', '« Ma chambre porte le numéro 12. Le 1, c\'est l\'étage. Celle de mon frère, la 24, est à l\'étage 2 ! »');
  return C;
}

/* ---------- étage 2 : la salle de bal ---------- */
function bal() {
  const { C, L } = etage(2, { mur: '#fbf3df', crowd: ['tourist', 'elder', 'plain'] });
  L.rect(0, 0, 10, 10, '#c98f4e'); for (let i = 0; i < 10; i++) L.line(0.05, i + 0.5, 9.95, i + 0.5, '#bd8344', 0.03);
  L.disc(5, 4.4, 2.75, OR); L.disc(5, 4.4, 2.62, '#f0d3a0'); for (let k = 0; k < 8; k++) { const a = k * TAU / 8, b = a + TAU / 16; L.poly([[5, 4.4], [5 + 2.4 * Math.cos(a), 4.4 + 2.4 * Math.sin(a)], [5 + 1.1 * Math.cos(b), 4.4 + 1.1 * Math.sin(b)]], '#8a4b1f'); }
  /* le piano à queue */
  L.put([makeBlobPart(0.1, 0.06, 0.34, 0.72, 0.52, 0.07, 14, 4, '#111827'), makeBoxPart(-0.62, -0.5, 0.27, 1.24, 0.36, 0.13, '#111827', '#1f2937', { includeBottom: true }), makeBoxPart(-0.55, -0.53, 0.33, 1.1, 0.17, 0.05, '#f8fafc', '#f8fafc', { includeBottom: true }), ...Array.from({ length: 7 }, (_, k) => makeBoxPart(-0.48 + k * 0.15, -0.45, 0.38, 0.05, 0.09, 0.015, '#111827', '#111827')),
    ...[[-0.5, -0.4], [0.5, -0.4], [0.2, 0.42]].map(q => makeRodPart([q[0], q[1], 0.28], [q[0], q[1], 0], 0.035, '#111827')), makeRodPart([0.5, 0.1, 0.4], [0.3, 0.12, 0.75], 0.014, OR), makeRotZBox(0.06, 0.32, 0.72, 1.1, 0.5, 0.03, 0.12, '#111827', '#111827', { includeBottom: true })], 8.5, 7.9, 0); L.solidRect(8.5, 7.9, 1.4, 1.05);
  const piano = L.gadget({ id: 'piano', x: 9.3, y: 6.9, at: [8.6, 7.8, 0.95], r: 0.5, name: 'Le piano', verb: 'Jouer du', icon: '🎹', dur: 3,
    text: 'Le piano à queue. La valse dure 2 minutes et 30 secondes. Ce soir, on l\'a jouée 4 fois.', ask: { q: 'Combien de minutes de valse, en tout ?', answer: 10, hint: '4 × 2 minutes, et 4 × 30 secondes, qui font 2 minutes.' },
    sfx: [[392, 0.3, 'triangle', 0.06, 0], [523, 0.3, 'triangle', 0.06, 0.3], [659, 0.3, 'triangle', 0.06, 0.6], [523, 0.3, 'triangle', 0.05, 0.9], [784, 0.5, 'triangle', 0.06, 1.2]], again: 'Une, deux, trois… Une, deux, trois…' });
  fxRise(L, piano, 8.5, 7.8, 0.5, 8, ['#f472b6', '#facc15', '#60a5fa', '#34d399'], 1.0, { size: 0.06, spread: 0.5, rate: 0.6 });
  /* la boule à facettes, sur son mât */
  L.cyl(1.5, 7.4, 0.22, 0.04, NOIR, { n: 14 }); L.cyl(1.5, 7.4, 0.02, 1.1, '#94a3b8', { z: 0.04, ghost: true, n: 6 });
  const boule = L.gadget({ id: 'boule', x: 1.5, y: 6.7, at: [1.5, 7.4, 1.4], r: 0.5, name: 'La boule à facettes', verb: 'Allumer', icon: '💃', toggle: true, dur: 1,
    text: 'La boule à facettes fait 5 tours par minute.', ask: { q: 'Combien de tours fait-elle en 3 minutes ?', answer: 15, hint: '3 fois 5 tours.' }, again: 'Des taches de lumière courent sur les murs.' });
  L.anim([makeBallPart(0, 0, 0, 0.2, 12, 8, '#e2e8f0', { band: '#94a3b8' })], t => M4.mul(M4.T(L.X(1.5), L.Y(7.4), 1.28), M4.RZ(t * 0.6 * (0.2 + 2 * gadgetU(boule)))));
  [[2.4, 3.2, '255,120,200'], [4.6, 6.2, '120,200,255'], [7.4, 4.2, '255,220,120'], [5.2, 2.6, '150,255,170']].forEach(([x, y, col]) => L.glow(x, y, 0.05, 0.9, col, () => gadgetU(boule) * 0.8));
  /* le buffet : une pyramide de coupes */
  L.box(8.9, 1.2, 1.5, 0.8, 0.34, '#f8fafc', { top: '#ffffff' }); L.box(8.9, 1.2, 1.56, 0.86, 0.05, '#b91c1c', { z: 0.2, ghost: true });
  for (let k = 0; k < 4; k++) for (let i = 0; i < 4 - k; i++) for (let j = 0; j < 4 - k; j++) L.cyl(8.9 + (i - (3 - k) / 2) * 0.13, 1.2 + (j - (3 - k) / 2) * 0.13, 0.05, 0.1, '#e0f2fe', { z: 0.34 + k * 0.105, ghost: true, n: 7, top: '#fbbf24' });
  const coupes = L.gadget({ id: 'coupes', x: 8.0, y: 2.2, at: [8.9, 1.2, 1.1], r: 0.5, name: 'La pyramide de coupes', verb: 'Remplir', icon: '🥂', dur: 3,
    text: 'Une pyramide de coupes de jus de pomme : 4 rangées de 4 en bas, puis 3 rangées de 3, puis 2 rangées de 2, et une coupe tout en haut.', ask: { q: 'Combien de coupes en tout ?', answer: 30, hint: '16, puis 9, puis 4, puis 1.' }, again: 'Le jus coule d\'une coupe à l\'autre, sans une goutte à côté.' });
  fxSpray(L, coupes, 8.9, 1.2, 0.76, 12, ['#fbbf24', '#fde68a'], 0.4, 0.25, { size: 0.03 });
  for (const [x, y] of [[1.2, 1.3], [1.1, 4.4]]) { table(L, x, y, 0.36); for (const a of [0.8, 2.6, 4.4]) L.chair(x + Math.cos(a) * 0.6, y + Math.sin(a) * 0.6, a + Math.PI, '#b91c1c', OR); L.cyl(x, y, 0.04, 0.09, '#f472b6', { z: 0.315, ghost: true, n: 7 }); }
  for (const [x, y] of [[0.5, 9.4], [9.5, 9.5], [9.5, 3.4]]) pose(L, 'lampadaire', x, y); pose(L, 'plante', 3.6, 9.4); pose(L, 'plante', 6.4, 9.4);
  L.cast(4, 3, 'Une danseuse', 'acrobate', '« Trois pas à droite, deux pas en haut, un demi-tour : la valse, c\'est de la géométrie ! »');
  return C;
}

/* ---------- étage 3 : le toit ---------- */
function toit() {
  const { C, L } = etage(3, { mur: '#e3cda6', fond: 0.24, crowd: ['tourist', 'plain', 'kid'] });
  L.rect(0, 0, 10, 10, '#d8cbb2'); for (let i = 1; i < 10; i++) { L.line(i, 0.05, i, 9.95, '#cbbd9f', 0.03); } L.rect(0.3, 0.3, 3.2, 3.8, '#7fb069'); L.rect(0.9, 5.4, 4.1, 8.4, '#f1f5f9'); L.pool(1.2, 5.7, 3.8, 8.1, '#38bdf8');
  /* le plongeoir */
  L.box(4.35, 6.9, 0.7, 0.34, 0.24, '#f8fafc', { top: '#0ea5e9' }); L.box(3.85, 6.9, 0.9, 0.22, 0.03, '#f8fafc', { z: 0.25, ghost: true, top: '#fde047' });
  const SAUT = [[5.2, 6.9, 0], [4.4, 6.9, 0.27], [3.5, 6.9, 0.27], ...arcPts([3.5, 6.9, 0.27], [2.4, 6.9, -0.25], 0.55, 10), [2.2, 6.9, -0.12], [1.6, 5.9, -0.12], [2.2, 5.0, 0]];
  L.gadget({ id: 'plongeoir', x: 5.2, y: 6.9, at: [4.3, 6.9, 0.8], r: 0.5, name: 'Le plongeoir', verb: 'Sauter du', icon: '🏊', dur: 5,
    text: 'Le plongeoir de la piscine du toit. Le bassin est un rectangle de 8 m sur 5 m.', ask: { q: 'Quelle est son aire, en mètres carrés ?', answer: 40, hint: 'Longueur × largeur.' }, ride: { pts: SAUT, dur: 5 }, landed: 'Plouf ! Une piscine à l\'étage 3, il fallait y penser.' });
  /* le télescope */
  L.put([...[0, 1, 2].map(k => makeRodPart([0, 0, 0.42], [Math.cos(k * 2.094) * 0.2, Math.sin(k * 2.094) * 0.2, 0], 0.016, NOYER)), makeRodPart([-0.22, 0, 0.4], [0.26, 0, 0.66], 0.055, OR), makeRodPart([0.24, 0, 0.65], [0.34, 0, 0.7], 0.07, NOYER)], 9.0, 2.0, 0.6); L.solidCirc(9.0, 2.0, 0.2);
  L.gadget({ id: 'telescope', x: 8.4, y: 1.5, at: [9.0, 2.0, 0.95], r: 0.5, name: 'Le télescope', verb: 'Regarder dans', icon: '🔭', dur: 2,
    text: 'Le télescope du toit. Chaque étage de l\'hôtel mesure 3 mètres de haut.', ask: { q: 'Combien de mètres séparent le sol du parking, à l\'étage −2, du sol du toit, à l\'étage 3 ?', answer: 15, hint: 'De −2 à 3, il y a 5 étages.' }, again: 'D\'ici, on voit l\'Île Zéro, et même la Grande Pyramide de Pythagoria.' });
  /* des transats, des parasols, l'antenne */
  for (const [x, y, c] of [[6.3, 5.6, '#ef4444'], [8.6, 5.2, '#2563eb']]) { L.put([makeBoxPart(-0.42, -0.17, 0.14, 0.6, 0.34, 0.03, '#f8fafc', c, { includeBottom: true }), makeRodPart([0.18, 0, 0.16], [0.46, 0, 0.42], 0.05, c), ...[-0.36, 0.1].flatMap(u => [-0.14, 0.14].map(v => makeRodPart([u, v, 0.15], [u, v, 0], 0.014, NOYER)))], x, y, Math.PI / 2); L.solidRect(x, y, 0.4, 0.95);
    L.cyl(x + 0.5, y, 0.018, 0.85, '#f8fafc', { n: 6, ghost: true }); L.cone(x + 0.5, y, 0.48, 0.2, c, { z: 0.78, n: 10, ghost: true }); }
  L.cyl(9.3, 9.2, 0.05, 1.5, '#94a3b8', { n: 8 }); for (const z of [0.8, 1.1, 1.35]) L.box(9.3, 9.2, 0.5 - z * 0.2, 0.03, 0.03, '#cbd5e1', { z, ghost: true });
  const phare = L.gadget({ id: 'enseigne', x: 8.5, y: 8.7, at: [9.3, 9.2, 1.3], r: 0.5, name: 'L\'enseigne lumineuse', verb: 'Allumer', icon: '💡', toggle: true, dur: 0.6,
    text: 'L\'enseigne de l\'hôtel : elle s\'allume à 20 h et s\'éteint à 7 h.', ask: { q: 'Combien d\'heures reste-t-elle allumée ?', answer: 11, hint: 'De 20 h à minuit, puis de minuit à 7 h.' }, again: 'Clic. Toute la ville voit l\'enseigne.' });
  fxShow(L, phare, [makeBallPart(0, 0, 0, 0.12, 9, 6, '#fde047')], 9.3, 9.2, 1.56); L.glow(9.3, 9.2, 1.56, 1.6, '255,225,120', () => gadgetU(phare));
  for (const [x, y, c] of [[0.8, 0.9, '#f472b6'], [2.6, 0.8, '#facc15'], [0.8, 3.0, '#f87171'], [2.6, 3.2, '#c084fc']]) pose(L, 'massif', x, y, 0, c); pose(L, 'ficus', 9.5, 0.5); pose(L, 'ficus', 0.5, 9.5);
  L.cast(4.4, 2.5, 'Un astronome', 'biblio', '« L\'étage 3, c\'est le plus haut : on ne peut pas monter à 4, il n\'y a que le ciel ! »');
  return C;
}

/* ---------- étage −1 : la buanderie ---------- */
function buanderie() {
  const { C, L } = etage(-1, { mur: '#cfd8e0', top: '#94a3b8', bg: '#3a2d26', crowd: ['plain', 'elder', 'plain'] });
  L.rect(0, 0, 10, 10, '#dbe3ea'); for (let i = 0; i < 10; i++) for (let j = i % 2; j < 10; j += 2) L.rect(i, j, i + 1, j + 1, '#cfd8e0');
  /* les machines à laver : le hublot tourne */
  const laver = L.gadget({ id: 'machines', x: 1.9, y: 8.3, at: [1.9, 9.3, 0.9], r: 0.6, name: 'Les machines à laver', verb: 'Lancer', icon: '👕', toggle: true, dur: 1,
    text: 'Quatre machines à laver. Chacune lave 7 kg de linge à la fois. Ce matin, il y a 84 kg de draps.', ask: { q: 'Combien de fois faut-il lancer les quatre machines ensemble ?', answer: 3, hint: 'Les quatre ensemble lavent 28 kg. Combien de fois 28 dans 84 ?' }, again: 'Ça tourne, ça mousse, ça s\'arrête.' });
  [0.6, 1.5, 2.4, 3.3].forEach((x, i) => { L.box(x, 9.45, 0.76, 0.7, 0.62, '#f8fafc', { top: '#e2e8f0' }); L.box(x, 9.08, 0.7, 0.03, 0.1, '#94a3b8', { z: 0.5, ghost: true });
    L.anim([makeCylHorizY(0, 0, 0, 0.21, 0.05, 14, '#64748b', '#334155'), makeCylHorizY(0, -0.02, 0, 0.16, 0.05, 14, '#7dd3fc', '#7dd3fc'), makeBoxPart(-0.12, -0.055, -0.03, 0.24, 0.02, 0.06, ['#f472b6', '#facc15', '#4ade80', '#a78bfa'][i], '#ffffff', { includeBottom: true })], t => M4.mul(M4.T(L.X(x), L.Y(9.07), 0.28), M4.RY(gadgetU(laver) * t * (6 + i)))); });
  /* la chaudière */
  L.cyl(8.9, 8.9, 0.52, 1.0, '#b91c1c', { top: '#7f1d1d', n: 18 }); L.cyl(8.9, 8.9, 0.54, 0.05, OR, { z: 0.3, ghost: true, n: 18 }); L.cyl(8.9, 8.9, 0.54, 0.05, OR, { z: 0.75, ghost: true, n: 18 }); L.rod([8.9, 8.9, 1], [8.9, 8.9, 1.1], 0.09, '#94a3b8'); L.rod([8.4, 8.9, 0.55], [6.6, 9.6, 0.55], 0.05, '#c2703d'); L.rod([6.6, 9.6, 0.55], [6.6, 9.6, 0], 0.05, '#c2703d'); L.solidCirc(6.6, 9.6, 0.1);
  const chaud = L.gadget({ id: 'chaudiere', x: 8.0, y: 8.0, at: [8.9, 8.9, 1.3], r: 0.5, name: 'La chaudière', verb: 'Régler', icon: '🌡️', dur: 3,
    text: 'La chaudière. L\'eau y entre à 12 °C et en sort à 60 °C.', ask: { q: 'De combien de degrés l\'a-t-elle réchauffée ?', answer: 48, hint: 'De 12 à 60 : 60 − 12.' }, again: 'Pschhh… Tout l\'hôtel a de l\'eau chaude.' });
  fxRise(L, chaud, 8.9, 8.9, 1.1, 10, ['#f8fafc', '#e2e8f0'], 0.9, { size: 0.12, spread: 0.35, rate: 0.7 });
  /* les draps qui sèchent, la table à repasser, les paniers */
  for (const y of [5.4, 6.5]) { L.rod([1.0, y, 0.95], [4.0, y, 0.95], 0.01, '#334155'); for (const x of [1.0, 4.0]) L.cyl(x, y, 0.035, 0.97, '#94a3b8', { n: 7 }); [['#f8fafc', 1.6], ['#bfdbfe', 2.5], ['#fecdd3', 3.35]].forEach(([c, x], k) => { L.box(x, y, 0.66, 0.025, 0.6 - (k % 2) * 0.12, c, { z: 0.34 + (k % 2) * 0.12, ghost: true }); }); L.solidRect(2.5, y, 3.1, 0.1); }
  L.box(8.7, 4.6, 1.1, 0.34, 0.03, '#60a5fa', { z: 0.34, ghost: true }); L.rod([8.3, 4.6, 0.34], [9.0, 4.6, 0], 0.016, '#475569'); L.rod([9.0, 4.6, 0.34], [8.3, 4.6, 0], 0.016, '#475569'); L.solidRect(8.7, 4.6, 1.1, 0.34);
  const fer = L.gadget({ id: 'fer', x: 8.7, y: 3.9, at: [8.7, 4.6, 0.8], r: 0.5, name: 'Le fer à repasser', verb: 'Prendre', icon: '👔', dur: 2.6,
    text: 'La table à repasser. Il faut 3 minutes pour repasser une chemise. Il y en a 14 dans le panier.', ask: { q: 'Combien de minutes pour tout repasser ?', answer: 42, hint: '10 chemises : 30 minutes. 4 chemises : 12 minutes.' }, again: 'Un coup à droite, un coup à gauche. Plus un pli.' });
  fxMove(L, fer, [makeBoxPart(-0.12, -0.06, 0, 0.24, 0.12, 0.05, '#dc2626', '#f8fafc', { includeBottom: true }), makeRodPart([-0.08, 0, 0.1], [0.08, 0, 0.1], 0.018, NOIR)], 8.7, 4.6, 0.375, u => M4.T(0.34 * Math.sin(u * 3 * TAU), 0, 0));
  for (const [x, y, c] of [[1.1, 1.4, '#fde68a'], [2.1, 1.1, '#bfdbfe'], [9.2, 1.4, '#fecdd3']]) { L.cyl(x, y, 0.32, 0.3, '#d6b98c', { top: '#b08968', n: 14 }); L.dome(x, y, 0.28, 0.2, c, { z: 0.28, ghost: true }); }
  for (let k = 0; k < 5; k++) L.box(5.0, 0.6, 0.5, 0.36, 0.05, ['#f8fafc', '#bae6fd', '#fbcfe8', '#fef3c7', '#bbf7d0'][k], { z: k * 0.052, ghost: k > 0 });
  L.cast(4.6, 3.1, 'Un groom', 'lutin', '« Je vais chercher les draps à l\'étage 2, je les descends ici, à −1 : 3 étages à chaque voyage. »');
  return C;
}

/* ---------- étage −2 : le parking ---------- */
function parking() {
  const { C, L } = etage(-2, { mur: '#9aa1ab', top: '#6b7280', bg: '#2a211c', crowd: ['plain', 'plain', 'tourist'] });
  L.rect(0, 0, 10, 10, '#5b6470'); L.rect(4.2, 0, 5.8, 8.7, '#4b5563'); for (const x of [4.3, 5.7]) L.line(x, 0.1, x, 8.6, '#facc15', 0.05);
  for (const y of [0.4, 2.0, 3.6, 5.2]) for (const [x0, x1] of [[0.2, 2.2], [7.8, 9.8]]) L.line(x0, y, x1, y, '#f8fafc', 0.05);
  for (const [x, y, c] of [[1.2, 1.2, '#dc2626'], [1.2, 4.4, '#2563eb'], [8.8, 1.2, '#facc15'], [8.8, 2.8, '#16a34a'], [8.8, 4.4, '#f8fafc']]) L.prop('car', x, y, Math.PI / 2, c);
  for (const [x, y] of [[3.4, 3], [6.6, 3], [3.4, 6], [6.6, 6]]) { L.box(x, y, 0.34, 0.34, 1.0, '#cbd5e1', { top: '#94a3b8' }); for (const z of [0.12, 0.3]) L.box(x, y, 0.36, 0.36, 0.09, z > 0.2 ? NOIR : '#facc15', { z, ghost: true }); }
  /* la barrière */
  L.box(6.1, 0.8, 0.26, 0.26, 0.5, '#f97316', { top: '#fdba74' });
  const barriere = L.gadget({ id: 'barriere', x: 6.1, y: 1.7, at: [6.1, 0.8, 0.9], r: 0.5, name: 'La barrière', verb: 'Lever', icon: '🚧', toggle: true, dur: 1.2,
    text: 'La barrière du parking. Le panneau dit : 40 places, dont les trois quarts sont prises.', ask: { q: 'Combien de places sont libres ?', answer: 10, hint: 'Un quart des places est libre : 40 ÷ 4.' }, again: 'La barrière monte et descend, comme un bras qui salue.' });
  fxMove(L, barriere, [makeBoxPart(-1.75, -0.03, -0.03, 1.75, 0.06, 0.06, '#f8fafc', '#f8fafc', { includeBottom: true }), ...[0.3, 0.8, 1.3].map(k => makeBoxPart(-k - 0.25, -0.034, -0.034, 0.25, 0.068, 0.068, '#dc2626', '#dc2626', { includeBottom: true }))], 6.1, 0.8, 0.44, u => M4.RY(u * 1.25));
  /* la borne de recharge */
  L.box(0.5, 6.6, 0.3, 0.3, 0.75, '#0f766e', { top: '#5eead4' }); L.box(0.66, 6.6, 0.02, 0.18, 0.16, '#bbf7d0', { z: 0.48, ghost: true }); L.rod([0.62, 6.5, 0.4], [1.0, 5.4, 0.2], 0.02, NOIR);
  const borne = L.gadget({ id: 'borne', x: 1.3, y: 6.8, at: [0.5, 6.6, 1.05], r: 0.5, name: 'La borne de recharge', verb: 'Brancher', icon: '🔌', dur: 2.6,
    text: 'La borne de recharge. La batterie de la voiture bleue est à 20 %. Elle gagne 10 % toutes les 6 minutes.', ask: { q: 'Dans combien de minutes sera-t-elle à 80 % ?', answer: 36, hint: 'De 20 à 80, il manque 60 % : 6 fois 10 %.' }, again: 'Bzzz… La voiture ronronne.' });
  fxSpray(L, borne, 0.7, 6.6, 0.6, 8, ['#5eead4', '#fde047'], 0.35, 0.2, { size: 0.035 });
  pose(L, 'pneus', 9.3, 8.9); pose(L, 'plot', 7.6, 9.2); pose(L, 'plot', 2.6, 9.3); pose(L, 'futs', 0.6, 9.2); pose(L, 'poubelle', 9.5, 6.6);
  L.cast(7.6, 8.0, 'Le voiturier', 'pompiste', '« L\'étage −2 est sous l\'étage −1. Plus on descend, plus le nombre est petit ! »');
  return C;
}

const PLANS = { 0: hall, 1: chambres, 2: bal, 3: toit, '-1': buanderie, '-2': parking };

export default {
  id: 'hotel',
  label: 'Le Grand Hôtel', icon: '🏨', meta: '6 étages, de −2 à 3 • 1 ascenseur', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true, floors: ETAGES_HOTEL,
  build(n = 0) { const C = PLANS[n](); C.npcs.forEach(q => { q.id += `-e${n}`; }); return C; },   /* deux figurants d'étages différents ne sont pas la même personne */
  quest: {
    title: 'Drôle de nuit au Grand Hôtel', piece: 'le capuchon doré',
    intro: 'Le capuchon doré du Compas a disparu de sa vitrine ! L\'hôtel a six étages, et le voleur aime l\'ascenseur.',
    steps: [
      { lvl: '5e', title: 'Le réceptionniste', floor: 0, at: [3, 4], who: { id: 'receptionniste', name: 'Le réceptionniste', look: 'cheminot', off: [0.5, 0.4] },
        clue: 'Le réceptionniste t\'attend dans le hall, au point (3 ; 4).',
        hint: 'Le hall, c\'est l\'étage 0 : tu y es déjà. Abscisse 3, ordonnée 4.',
        found: '« Un petit dormeur masqué a pris l\'ascenseur ! La gouvernante l\'a vu, juste au-dessus. »' },
      { lvl: '5e', title: 'La gouvernante', floor: 1, at: [8, 7], who: { id: 'gouvernante', name: 'La gouvernante', look: 'biblio', off: [0.4, -0.4] },
        clue: 'La gouvernante. Étage : 1. Abscisse : 8. Ordonnée : 7.',
        hint: 'D\'abord l\'étage : va dans l\'ascenseur et appuie sur 1. Ensuite, cherche le 8 rouge et le 7 bleu.',
        found: '« Il a sauté sur tous les lits ! Puis il est descendu sous le hall, à la buanderie. »',
        proof: [['pt', [8, 7], '(8 ; 7)']] },
      { lvl: '5e', title: 'La lingère', floor: -1, at: [7, 3], who: { id: 'lingere', name: 'La lingère', look: 'caissiere', off: [0.4, 0.4] },
        clue: 'La lingère. Étage : −1. Abscisse : 7. Ordonnée : 3.',
        hint: 'L\'étage −1 est un étage sous le hall. Dans l\'ascenseur, appuie sur −1.',
        found: '« Il a fait la sieste dans mes serviettes, et il est remonté de trois étages. »',
        proof: [['pt', [7, 3], '(7 ; 3)']] },
      { lvl: '5e', title: 'Le pianiste', floor: 2, at: [8, 6], who: { id: 'pianiste', name: 'Le pianiste', look: 'musicien', off: [-0.5, -0.3] },
        clue: 'Le pianiste. Étage : −1 + 3. Abscisse : 8. Ordonnée : 6.',
        hint: 'L\'étage : pars de −1 et monte de 3. Tu passes par 0, puis 1.',
        found: '« Il ronflait sur mon piano ! Le caniche de la directrice l\'a poursuivi jusqu\'au parking. »',
        proof: [['pt', [8, 6], '(8 ; 6)']] },
      { lvl: '5e', title: 'Le caniche de la directrice', floor: 0, at: [7, 3], who: { id: 'directrice', name: 'La directrice', look: 'postiere', off: [0.5, -0.3] },
        deliver: { floor: -2, item: { name: 'le caniche', kind: 'dog', col: '#f8fafc', col2: '#fbcfe8' }, spots: [[3, 7], [7, 7], [3, 8]],
          wrong: () => '« Ce n\'est pas mon caniche ! Le mien : son abscisse est 3, et son ordonnée est 7. »' },
        clue: 'Le caniche. Étage : 1 − 3. Abscisse : 3. Ordonnée : 7. Ramène-le à la directrice, à l\'étage 0, en (7 ; 3).',
        hint: 'L\'étage : pars de 1 et descends de 3. Tu passes par 0, puis −1.',
        found: '« Mon Pompon ! Il a trois poils gris dans la gueule. Le voleur dort sûrement sous les étoiles. »',
        proof: [['pt', [7, 3], ''], ['pt', [3, 7], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', floor: 3, at: [7, 4], who: { id: 'loir', ...THIEF('Le Loir Ronfleur', '#9ca3af', '#f3f4f6'), off: [0.5, 0.4] },
        clue: 'Le voleur dort. Étage : −2 + 5. Abscisse : 9 − 2. Ordonnée : 2 × 2.',
        hint: 'L\'étage : pars de −2 et monte de 5. Puis 9 − 2 en abscisse, et 2 × 2 en ordonnée.',
        found: 'Le Loir Ronfleur bâille : « Le capuchon doré ? C\'est mon bonnet de nuit… Bon, d\'accord, reprends-le. »',
        proof: [['pt', [7, 4], '(7 ; 4)']] }
    ]
  }
};
