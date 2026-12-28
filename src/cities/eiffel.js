/* La Tour Eiffel — le premier des lieux emblématiques (world/monument.js) : une plaque donne ses vrais nombres (dossier de presse de la SETE, toureiffel.paris), et toute l'enquête se calcule avec eux.
   Un lieu à étages (game/etages.js) : le Champ-de-Mars (0), où la Tour se voit en entier, puis ses trois étages (57 m, 115 m, 276 m), Paris dessous. Le même quadrillage de 0 à 12 à chaque étage, la même place pour l'ascenseur, au milieu.
   À l'étage 0, 1 carreau = 50 m : la Tour y est à l'échelle, 125 m de côté et 330 m de haut.
   Quinze manipulations (floors.tries) : la plaque, à tous les étages, compte pour une. */
import { M4 } from '../core/math3d.js';
import { mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU, ridePos } from '../game/gadgets.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeCylHorizX, makeCylPart, makeDomePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise } from '../world/lieu-fx.js';
import { makeLieu, MEUBLES } from '../world/lieu.js';
import { plaque } from '../world/monument.js';

const FER = '#a47b53', FER2 = '#86623f', FER3 = '#c49a6c', CAB = [5.4, 5.45, 6.6, 6.55], H = 3, CX = 6, CY = 6, CIEL = '#cfe6f7', NOIR = '#1f2937';
const NOMBRES = [['Hauteur', '330 m'], ['Étage 1', '57 m, 345 marches'], ['Étage 2', '115 m, 704 marches'], ['Étage 3', '276 m, 1 665 marches'], ['Sa base', 'un carré de 125 m'], ['Piliers', '4'], ['Ascenseur', '2 m par seconde'], ['Ampoules', '20 000'], ['Elle scintille', '5 minutes chaque heure'], ['Peinture', '60 t, tous les 7 ans'], ['Chantier', '2 ans, 2 mois, 5 jours'], ['Inaugurée', 'le 31 mars 1889']];
const nombres = (C, L, x, y) => plaque(C, L, { x, y, name: 'La plaque', text: 'Les vrais nombres de la Tour Eiffel. Garde-les en tête : toute l\'enquête se calcule avec eux.', rows: NOMBRES, source: 'D\'après le site officiel de la Tour Eiffel', again: 'La plaque est à chaque étage : tu peux la relire quand tu veux.' });

/* ---------- la charpente : des poutres croisées ---------- */
const mi = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
/* une cage entre deux carrés de quatre coins, A (en bas) et B (en haut) : quatre montants, et des croix sur chaque face, sur n hauteurs */
function cage(A, B, n, r, col, col2 = col) {
  const P = []; for (let k = 0; k < 4; k++) P.push(makeRodPart(A[k], B[k], r, col, { sides: 4 }));
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, a0 = mi(A[k], B[k], i / n), a1 = mi(A[k], B[k], (i + 1) / n), b0 = mi(A[j], B[j], i / n), b1 = mi(A[j], B[j], (i + 1) / n); P.push(makeRodPart(a0, b1, r * 0.55, col2, { sides: 4 }), makeRodPart(b0, a1, r * 0.55, col2, { sides: 4 }), makeRodPart(a1, b1, r * 0.6, col, { sides: 4 })); }
  return P;
}
/* le carré d'un pied, du côté (sx, sy) : w, son bord extérieur ; e, son épaisseur */
const pied = (x, y, sx, sy, w, e, z) => [[w, w], [w - e, w], [w - e, w - e], [w, w - e]].map(([a, b]) => [x + sx * a, y + sy * b, z]);
const carre = (x, y, w, z) => [[-w, -w], [w, -w], [w, w], [-w, w]].map(([a, b]) => [x + a, y + b, z]);
const COINS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
/* un plateau carré percé en son milieu : de demi-côté w, le trou de demi-côté t */
const plateau = (x, y, w, t, z, h, col, top) => (!t ? [makeBoxPart(x - w, y - w, z, 2 * w, 2 * w, h, col, top, { includeBottom: true })] : [makeBoxPart(x - w, y - w, z, 2 * w, w - t, h, col, top, { includeBottom: true }), makeBoxPart(x - w, y + t, z, 2 * w, w - t, h, col, top, { includeBottom: true }), makeBoxPart(x - w, y - t, z, w - t, 2 * t, h, col, top, { includeBottom: true }), makeBoxPart(x + t, y - t, z, w - t, 2 * t, h, col, top, { includeBottom: true })]);
/* sans contours : de si fines poutres seraient toutes noires */
const fin = L => { for (const p of L) for (const f of p.faces) f.noEdge = true; return L; };

/* la Tour entière, à l'échelle k (carreaux par mètre), debout en (x, y) */
function tour(x, y, k) {
  const P = [], Z = [0, 57 * k, 115 * k, 276 * k], W = [62.5 * k, 35 * k, 19 * k], E = [25 * k, 15 * k, 9 * k];
  for (const [sx, sy] of COINS) { const m = 0.55, wm = W[1] + (W[0] - W[1]) * (1 - m) * 0.86, em = E[1] + (E[0] - E[1]) * (1 - m); P.push(makeBoxPart(x + sx * (W[0] - E[0] / 2) - E[0] * 0.62, y + sy * (W[0] - E[0] / 2) - E[0] * 0.62, 0, E[0] * 1.24, E[0] * 1.24, 0.1, '#cfc6b4', '#e0d8c8'),
    ...cage(pied(x, y, sx, sy, W[0], E[0], 0.1), pied(x, y, sx, sy, wm, em, Z[1] * m), 2, 0.024, FER, FER2), ...cage(pied(x, y, sx, sy, wm, em, Z[1] * m), pied(x, y, sx, sy, W[1], E[1], Z[1]), 2, 0.022, FER, FER2), ...cage(pied(x, y, sx, sy, W[1] * 0.95, E[1] * 0.9, Z[1]), pied(x, y, sx, sy, W[2], E[2], Z[2]), 3, 0.018, FER, FER2)); }
  /* les quatre grands arcs, entre les pieds */
  for (let f = 0; f < 4; f++) { const c = Math.cos(f * Math.PI / 2), s = Math.sin(f * Math.PI / 2), at = (u, r, h) => { const a = Math.PI * u, X = Math.cos(a) * r, Zz = 0.12 + Math.sin(a) * h, d = W[0] + (W[1] - W[0]) * Math.min(1, Zz / Z[1]) * 0.92; return [x + X * c + d * s, y + X * s - d * c, Zz]; };
    for (let i = 0; i < 14; i++) { const a = at(i / 14, 37 * k, 44 * k), b = at((i + 1) / 14, 37 * k, 44 * k), e = at(i / 14, 32 * k, 37 * k), g = at((i + 1) / 14, 32 * k, 37 * k); P.push(makeRodPart(a, b, 0.018, FER3, { sides: 4 }), makeRodPart(e, g, 0.014, FER3, { sides: 4 }), makeRodPart(a, g, 0.008, FER2, { sides: 4 })); } }
  P.push(...plateau(x, y, 37 * k, 33 * k * 0.98, Z[1], 0.05, FER2, FER3), ...plateau(x, y, 36 * k, 14 * k, Z[1] + 0.05, 0.06, FER, FER3), ...plateau(x, y, 21.5 * k, 6 * k, Z[2], 0.09, FER, FER3));
  /* la flèche : elle s'affine en courbe, de l'étage 2 au sommet */
  const large = u => (3.6 + 13.4 * (1 - u) ** 1.75) * k, n = 9; for (let i = 0; i < n; i++) P.push(...cage(carre(x, y, large(i / n), Z[2] + 0.09 + (Z[3] - Z[2] - 0.09) * i / n), carre(x, y, large((i + 1) / n), Z[2] + 0.09 + (Z[3] - Z[2] - 0.09) * (i + 1) / n), 1, 0.017, FER, FER2));
  P.push(makeBoxPart(x - 9 * k, y - 9 * k, Z[3], 18 * k, 18 * k, 0.07, FER2, FER3, { includeBottom: true }), makeBoxPart(x - 7 * k, y - 7 * k, Z[3] + 0.07, 14 * k, 14 * k, 0.16, FER, FER3), makeDomePart(x, y, Z[3] + 0.23, 5.5 * k, 5.5 * k, 0.12, 12, 4, FER3, { closeBottom: true, smooth: true }), makeCylPart(x, y, Z[3] + 0.33, 0.022, 330 * k - Z[3] - 0.33, 7, '#e2e8f0', '#e2e8f0', { smooth: true }), makeBallPart(x, y, 330 * k, 0.035, 8, 5, '#ef4444'));
  return fin(P);
}

/* ---------- ce qu'on voit sous les étages : la charpente, puis Paris ---------- */
const LARGE = [10.6, 6.3, 4.4, 2.9], EPAIS = [4.4, 2.5, 1.7];
function dessous(n) {   /* de l'étage n (en bas) à celui d'au-dessus */
  if (n === 2) return [0, 1, 2].flatMap(i => cage(carre(CX, CY, 3.4 - i * 0.35, H * i / 3), carre(CX, CY, 3.05 - i * 0.35, H * (i + 1) / 3), 1, 0.07, FER, FER2)).concat(plateau(CX, CY, LARGE[2], 1.6, -0.12, 0.12, FER2, FER3));
  return COINS.flatMap(([sx, sy]) => cage(pied(CX, CY, sx, sy, LARGE[n], EPAIS[n], 0), pied(CX, CY, sx, sy, LARGE[n + 1], EPAIS[n + 1], H), 3, 0.09, FER, FER2)).concat(n ? plateau(CX, CY, LARGE[1], 3.4, -0.12, 0.12, FER2, FER3) : []);
}
function paris() {
  const P = [], r = mulberry32(1889), R = 24, plat = (x, y, w, d, h, col) => P.push(makeBoxPart(x - w / 2, y - d / 2, -0.06, w, d, 0.06 + h, col, col));
  plat(CX, CY, 2 * R, 2 * R, 0, '#d9cfbd'); plat(CX, CY - 10.5, 6.4, 20, 0.012, '#8cbf6c'); plat(CX, CY - 10.5, 1.4, 20, 0.02, '#e6dcc4');
  for (let i = -8; i < 8; i++) { const a = [CX + i * 3, CY + 9.2 + 2.6 * Math.sin(i * 0.32)], b = [CX + (i + 1) * 3, CY + 9.2 + 2.6 * Math.sin((i + 1) * 0.32)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); P.push(...fin([makeRotZBox((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.014 + (i & 1) * 0.004, l + 0.35, 2.7, 0.01, Math.atan2(b[1] - a[1], b[0] - a[0]), '#6fa8cf', '#6fa8cf')])); }
  plat(CX, CY + 9.3, 1.1, 4.2, 0.09, '#e8e0d0');
  for (let x = -R + 1; x < R; x += 1.55) for (let y = -R + 1; y < R; y += 1.55) {
    const seine = Math.abs(y - 9.2 - 2.6 * Math.sin(x / 3 * 0.32)), u = r(); if (seine < 2.3 || (Math.abs(x) < 4.4 && y < 1) || Math.hypot(x, y) < 6.5) continue;
    if (u < 0.13) { P.push(makeBallPart(CX + x, CY + y, 0.24, 0.34, 7, 5, '#5f9e4f')); continue; }
    const h = 0.4 + r() * 0.5, w = 1.05 + r() * 0.25, d = 1.0 + r() * 0.25; P.push(makeBoxPart(CX + x - w / 2, CY + y - d / 2, 0, w, d, h, '#efe4cf', '#8b98a8'), makeBoxPart(CX + x - w * 0.36, CY + y - d * 0.36, h, w * 0.72, d * 0.72, 0.16, '#7c8a9b', '#94a3b3'));
  }
  for (let y = 0; y < 9; y++) for (const s of [-1, 1]) P.push(makeBallPart(CX + s * 2.6, CY - 2.5 - y * 2, 0.24, 0.4, 7, 5, '#4f9148'));
  return P;
}
export const ETAGES_EIFFEL = { min: 0, max: 3, H, cab: CAB, tries: 15, plein: [0, 1.14, 2.3, 5.52], names: { 3: 'le sommet', 2: 'la grande terrasse', 1: 'le plancher de verre', 0: 'le Champ-de-Mars' }, facade: dessous, ground: paris, base: () => [] };   /* plein : d'en bas, la Tour se voit en entier, et voici la hauteur de ses étages */

const pose = (L, k, x, y, ang = 0, ...cols) => { const m = MEUBLES[k](L.rnd, ...cols); L.put(m.parts, x, y, ang); L.solidCirc(x, y, m.r); };

/* ---------- étage 0 : le Champ-de-Mars, 1 carreau = 50 m ---------- */
function champ() {
  const { C, L } = makeLieu('eiffel', { half: 6, origin: 'coin', ground: '#8fc474', bg: CIEL, seed: 1887, walkers: 6, crowd: ['tourist', 'kid', 'elder', 'plain'] });
  const X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts);
  L.rect(4.4, 4.3, 7.6, 7.9, '#e3d8c2'); L.rect(5.55, 0.1, 6.45, 4.3, '#ecdfc3'); L.path([[4.6, 0.2], [4.6, 4.4], [1.0, 7.4]], 0.4, '#ecdfc3'); L.path([[7.4, 0.2], [7.4, 4.4], [11.0, 7.4]], 0.4, '#ecdfc3'); L.path([[0.2, 8.9], [11.8, 8.9]], 0.62, '#d9d2c5'); L.path([[6, 7.9], [6, 9.6]], 0.8, '#d9d2c5'); L.path([[0.3, 2.4], [11.7, 2.4]], 0.34, '#ecdfc3');
  L.river([[-0.1, 10.35], [12.1, 10.35]], 1.35); L.bridge(6, 10.35, 1.7, 0.95, Math.PI / 2, '#ddd3bf'); L.rect(0, 11.1, 12, 12, '#d9d2c5');
  P(...tour(X(CX), Y(CY), 0.02)); for (const [sx, sy] of COINS) L.solidRect(CX + sx * 1.0, CY + sy * 1.0, 0.62, 0.62);
  L.poi('La Tour Eiffel', CX, CY, 3.2, 'La Tour Eiffel, à l\'échelle : 1 carreau pour 50 m. Sa base est un carré de 125 m de côté, soit deux carreaux et demi.', [6, 4]);
  L.poi('La Seine', 2.0, 10.35, 0.5, 'La Seine traverse Paris. Le pont d\'Iéna la franchit, juste en face de la Tour.', [2, 9]);
  const arbre = (x, y, s) => { P(makeCylPart(X(x), Y(y), 0, 0.05 * s, 0.34 * s, 7, '#7c5a3a', '#7c5a3a', { smooth: true }), makeBallPart(X(x), Y(y), 0.56 * s, 0.27 * s, 9, 6, '#4f9148'), makeBallPart(X(x + 0.12 * s), Y(y - 0.1 * s), 0.44 * s, 0.17 * s, 8, 5, '#61a656')); L.solidCirc(x, y, 0.12 * s); };
  for (const x of [3.9, 8.1]) for (const y of [0.6, 1.5, 3.3, 4.2]) arbre(x, y, 1.05); for (const [x, y] of [[0.5, 0.5], [2.2, 0.8], [0.6, 4.2], [2.5, 7.3], [0.6, 7.9], [11.5, 0.6], [9.8, 0.8], [11.4, 4.4], [11.5, 8.0], [1.2, 11.6], [2.8, 11.6], [4.4, 11.6], [7.6, 11.6], [9.2, 11.6], [10.8, 11.6]]) arbre(x, y, 1);
  nombres(C, L, 7.1, 3.35);
  /* le carrousel */
  L.lm('manege', 10.0, 6.0, 0, 'Le carrousel', { s: 1.05, at: [10, 5], text: 'Le carrousel du pont d\'Iéna, juste à côté de la Tour.' });
  L.gadget({ id: 'carrousel', x: 9.0, y: 6.0, at: [10.0, 6.0, 1.6], r: 0.5, name: 'Le carrousel', verb: 'Monter sur', icon: '🎠', dur: 8, text: 'Le carrousel. Un tour dure 20 secondes.', ask: { q: 'Combien de tours fait-il en 2 minutes ?', answer: 6, hint: '2 minutes, c\'est 120 secondes. Combien de fois 20 ?' },
    ride: { dur: 8, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), a = Math.PI + Math.min(1, Math.max(0, (u - 0.1) / 0.8)) * 2 * TAU, q = 1.0 - 0.4 * on; return [X(10.0 + Math.cos(a) * q), Y(6.0 + Math.sin(a) * q), on * (0.24 + 0.06 * Math.sin(a * 3)), a + Math.PI / 2]; } }, landed: 'Deux tours sur un cheval de bois. Vue de là, la Tour tourne !' });
  /* le bateau */
  const TOURB = [[8.6, 9.45, 0], [8.6, 10.1, 0.1], [11.3, 10.1, 0.1], [11.3, 10.6, 0.1], [8.6, 10.6, 0.1], [8.6, 10.1, 0.1], [8.6, 9.45, 0]];
  const bateau = L.gadget({ id: 'bateau', x: 8.6, y: 9.45, at: [8.6, 10.1, 0.8], r: 0.45, name: 'Le bateau de la Seine', verb: 'Embarquer sur', icon: '⛵', dur: 9, text: 'Le bateau qui promène les touristes sur la Seine. Il avance à 12 kilomètres par heure.', ask: { q: 'Quelle distance parcourt-il en 30 minutes, en kilomètres ?', answer: 6, hint: '30 minutes, c\'est une demi-heure : la moitié de 12.' }, ride: { pts: TOURB, dur: 9 }, landed: 'De la Seine, la Tour paraît encore plus haute.' });
  L.anim([makeBlobPart(0, 0, 0.0, 0.62, 0.2, 0.12, 14, 5, '#f8fafc'), makeBoxPart(-0.42, -0.14, 0.06, 0.78, 0.28, 0.03, '#b91c1c', '#dbb98a', { includeBottom: true }), ...[-0.3, -0.05, 0.2].map(a => makeBoxPart(a, -0.11, 0.09, 0.05, 0.22, 0.06, '#2563eb', '#3b82f6')), makeBoxPart(-0.42, -0.15, 0.3, 0.6, 0.3, 0.02, '#f8fafc', '#ffffff', { includeBottom: true }), ...[[-0.4, -0.13], [-0.4, 0.13], [0.15, -0.13], [0.15, 0.13]].map(([a, b]) => makeRodPart([a, b, 0.09], [a, b, 0.3], 0.012, '#64748b'))],
    () => { const u = gadgetU(bateau), q = ridePos(bateau), R = u > 0.09 && u < 0.91; return R ? M4.mul(M4.T(q[0], q[1], -0.02), M4.RZ(q[3])) : M4.T(X(8.6), Y(10.1), -0.02); });
  /* le bâton et son ombre */
  L.cyl(10.4, 3.2, 0.035, 0.62, '#dc2626', { n: 8 }); L.box(10.0, 3.55, 0.95, 0.05, 0.006, '#64748b', { z: 0.004, ang: -0.72, ghost: true }); P(makeBallPart(X(10.4), Y(3.2), 0.64, 0.05, 8, 5, '#fde047'));
  L.gadget({ id: 'ombre', x: 9.6, y: 3.2, at: [10.4, 3.2, 1.0], r: 0.5, name: 'Le bâton et son ombre', verb: 'Mesurer', icon: '📏', dur: 1.5, text: 'Un bâton de 2 m planté dans l\'herbe. Au même moment, les ombres sont proportionnelles aux hauteurs.', ask: { q: 'L\'ombre du bâton mesure 3 m. Combien de mètres mesure l\'ombre de la Tour, haute de 330 m ?', answer: 495, hint: 'L\'ombre vaut une fois et demie la hauteur. 330, plus la moitié de 330.' }, again: 'C\'est ainsi que Thalès, dit-on, mesura la Grande Pyramide.' });
  /* le marchand de crêpes */
  L.box(1.6, 5.6, 1.1, 0.6, 0.42, '#0ea5e9', { top: '#f8fafc' }); for (const [a, b] of [[-0.5, -0.26], [0.5, -0.26], [-0.5, 0.26], [0.5, 0.26]]) L.rod([1.6 + a, 5.6 + b, 0.42], [1.6 + a, 5.6 + b, 0.95], 0.016, '#e2e8f0'); for (let k = 0; k < 6; k++) L.box(1.1 + k * 0.2, 5.6, 0.2, 0.82, 0.05, k % 2 ? '#ffffff' : '#ef4444', { z: 0.95, ghost: true }); L.cyl(1.35, 5.5, 0.15, 0.03, '#1f2937', { z: 0.42, ghost: true, n: 14, top: '#e9b872' });
  const crepes = L.gadget({ id: 'crepes', x: 1.6, y: 4.75, at: [1.6, 5.6, 1.35], r: 0.5, name: 'Les crêpes', verb: 'Acheter', icon: '🥞', dur: 2, text: 'Le marchand de crêpes. Une crêpe au sucre coûte 4 €.', ask: { q: 'Tu achètes 3 crêpes avec un billet de 20 €. Combien te rend-il ?', answer: 8, hint: '3 crêpes coûtent 12 €. Puis 20 − 12.' }, again: 'Une crêpe saute, retombe… et encore une !' });
  fxMove(L, crepes, [makeCylPart(0, 0, 0, 0.13, 0.014, 14, '#e9b872', '#f3cf96', { closeBottom: true })], 1.35, 5.5, 0.47, u => M4.mul(M4.T(0, 0, 0.5 * Math.abs(Math.sin(u * 3 * Math.PI))), M4.RX(u * 3 * TAU)));
  L.cast(2.7, 3.3, 'Un professeur', 'profmaths', '« Sur ce plan, 1 carreau vaut 50 m. La Tour fait 330 m : si je la couchais dans l\'herbe, elle prendrait 6 carreaux et demi ! »');
  L.cast(4.0, 8.2, 'Une dessinatrice', 'peintre', '« Quatre pieds, quatre arcs, trois étages : quand on la dessine, on ne fait que des triangles. »');
  L.spot(6, 1.2, 0.9, '🗼', 'La Tour Eiffel', 'Construite pour l\'Exposition universelle de 1889, elle devait être démontée vingt ans plus tard. Elle est toujours là.');
  L.spawn(6, 4.75, -1.57);
  L.dress({ mix: [['massif', 2], ['buisson', 2], ['lampadaire', 1]], n: 6 }); L.details({ step: 0.75, mix: [['fleur', 2, ['#f472b6', '#facc15', '#ffffff']], ['touffe', 4, ['#6aa85a', '#7bb865']], [null, 5, ['']]] });
  return C;
}

/* ---------- ce qui est commun aux trois étages : le plancher de demi-côté w, le garde-corps, les poutres qui montent ---------- */
function etage(n, w, o) {
  const { C, L } = makeLieu('eiffel', { half: 6, origin: 'coin', salle: true, bg: CIEL, seed: 1890 + n, walkers: 2, crowd: ['tourist', 'plain', 'kid'], shape: (x, y) => Math.abs(x - CX) < w && Math.abs(y - CY) < w });
  const a = CX - w, b = CX + w; C.noSnow = true; C.gridOut = true;
  C.parts.push(...plateau(L.X(CX), L.Y(CY), w, o.verre || 0, -0.14, 0.14, FER2, '#d8c7ab'));
  if (o.verre) { const t = o.verre, [x0, y0, x1, y1] = CAB, vitre = (u, v, p, q) => C.parts.push(makeBoxPart(L.X(u), L.Y(v), -0.05, p - u, q - v, 0.05, '#bfe3f2', '#bfe3f2', { includeBottom: true, alpha: 0.4 })); vitre(CX - t, CY - t, CX + t, y0); vitre(CX - t, y1, CX + t, CY + t); vitre(CX - t, y0, x0, y1); vitre(x1, y0, CX + t, y1); for (let k = -t; k <= t + 0.01; k += t / 2) { L.box(CX + k, CY, 0.06, 2 * t, 0.012, FER, { z: -0.004, ghost: true }); L.box(CX, CY + k, 2 * t, 0.06, 0.014, FER, { z: -0.004, ghost: true }); } }
  for (const [p, q] of [[[a, a], [b, a]], [[a, a], [a, b]]]) L.fence([p, q], { h: 0.2, col: FER2, step: 0.6 }); for (const [p, q] of [[[a, b], [b, b]], [[b, a], [b, b]]]) L.fence([p, q], { h: 0.42, col: FER2, step: 0.6 });
  L.poi('L\'ascenseur', CX, CY, 1.25, 'L\'ascenseur de la Tour monte de 2 mètres par seconde.', [6, 5]); L.spawn(6, 4.75, -1.57);
  return { C, L };
}
const mat = (C, L, x, y, z0, dx, dy, h) => { C.parts.push(...cage(pied(L.X(x), L.Y(y), 1, 1, 0.34, 0.68, z0), pied(L.X(x + dx), L.Y(y + dy), 1, 1, 0.3, 0.6, h), 2, 0.045, FER, FER2)); L.solidRect(x, y, 0.72, 0.72); };

/* ---------- étage 1 : 57 m, le plancher de verre, 1 carreau = 6 m ---------- */
function premier() {
  const { C, L } = etage(1, 6.1, { verre: 2.7 }), X = L.X, Y = L.Y;
  for (const [sx, sy] of COINS) mat(C, L, CX + sx * 5.45, CY + sy * 5.45, 0, -sx * 0.4, -sy * 0.4, sy > 0 || sx > 0 ? 1.7 : 1.0);
  nombres(C, L, 8.5, 1.4);
  /* la boutique, le restaurant */
  L.box(0.95, 6.2, 1.1, 2.6, 0.75, '#b91c1c', { top: '#7f1d1d' }); L.box(1.52, 6.2, 0.02, 2.2, 0.44, '#cfe8f5', { z: 0.18, ghost: true }); for (let k = 0; k < 5; k++) L.box(1.62, 5.2 + k * 0.5, 0.26, 0.5, 0.04, k % 2 ? '#ffffff' : '#ef4444', { z: 0.68, ghost: true }); L.poi('La boutique', 0.95, 6.2, 1.1, 'La boutique : des centaines de petites tours Eiffel, de 2 cm à 1 m.', [2, 6]);
  for (const [x, y] of [[10.6, 4.6], [10.6, 6.6], [10.2, 8.4]]) { L.cyl(x, y, 0.3, 0.035, '#f8fafc', { z: 0.28, n: 14, ghost: true }); L.cyl(x, y, 0.05, 0.28, '#57534e', { n: 7, ghost: true }); L.solidCirc(x, y, 0.3); for (const a of [0.6, 2.7, 4.8]) L.chair(x + Math.cos(a) * 0.55, y + Math.sin(a) * 0.55, a + Math.PI, '#1d4ed8', '#334155'); }
  /* le plancher de verre */
  const verre = L.gadget({ id: 'verre', x: 4.4, y: 4.4, at: [3.9, 5.2, 0.7], r: 0.5, name: 'Le plancher de verre', verb: 'Sauter sur', icon: '👟', dur: 2.6, text: 'Le plancher de verre. Sous tes pieds : 57 mètres de vide. L\'étage 2 est à 115 mètres.',
    ask: { q: 'Combien de mètres séparent l\'étage 1 de l\'étage 2 ?', answer: 58, hint: '115 − 57. De 57 à 60, puis de 60 à 115.' }, ride: { dur: 2.6, ease: false, at: u => [X(4.4), Y(4.4), 0.26 * Math.abs(Math.sin(u * 3 * Math.PI)), -2.3] }, landed: 'Il tient ! Il peut porter tout un groupe de visiteurs.' });
  fxRise(L, verre, 4.4, 4.4, 0.05, 8, ['#ffffff', '#bfe3f2'], 0.5, { size: 0.05, spread: 0.4, rate: 0.6 });
  /* l'escalier du pilier Est */
  for (let k = 0; k < 9; k++) L.box(9.4 + k * 0.16, 10.6, 0.17, 0.62, 0.05, FER3, { z: 0.06 + k * 0.1, ghost: true }); for (const y of [10.28, 10.92]) L.rod([9.35, y, 0.35], [10.75, y, 1.25], 0.018, FER2); L.solidRect(10.05, 10.6, 1.45, 0.66);
  L.gadget({ id: 'escalier', x: 8.7, y: 10.6, at: [9.7, 10.6, 1.1], r: 0.5, name: 'L\'escalier', verb: 'Compter', icon: '👣', dur: 1.6, text: 'L\'escalier. Il y a 345 marches du sol à l\'étage 1, et 704 du sol à l\'étage 2.', ask: { q: 'Combien de marches de l\'étage 1 à l\'étage 2 ?', answer: 359, hint: '704 − 345. De 345 à 400, puis de 400 à 704.' }, again: 'Et encore une… et encore une…' });
  /* les pots de peinture */
  for (const [a, b, z, c] of [[0, 0, 0, FER3], [0.32, 0.06, 0, FER], [0.14, 0.02, 0.24, FER2]]) { L.cyl(2.9 + a, 10.4 + b, 0.14, 0.24, '#cbd5e1', { z, n: 12, top: c, ghost: z > 0 }); }
  const pots = L.gadget({ id: 'peinture', x: 3.05, y: 9.6, at: [3.05, 10.4, 0.8], r: 0.5, name: 'Les pots de peinture', verb: 'Ouvrir', icon: '🎨', dur: 2, text: 'La Tour est repeinte à la main, avec 60 tonnes de peinture, tous les 7 ans.', ask: { q: 'Combien de tonnes de peinture en 35 ans ?', answer: 300, hint: 'En 35 ans, on la repeint 5 fois. 5 × 60.' }, again: 'Vingt couches déjà, l\'une sur l\'autre.' });
  fxRise(L, pots, 3.05, 10.4, 0.5, 7, [FER3, FER, '#f3d6ac'], 0.6, { size: 0.06, spread: 0.25, rate: 0.7 });
  [[2.6, 2.6], [6.0, 1.2], [9.4, 3.2], [9.2, 7.4], [6.0, 11.2]].forEach(([x, y], i) => { const q = L.gadget({ id: 'rivet' + i, group: 'rivets', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les rivets dorés' : 'Un rivet doré', verb: 'Ramasser', icon: '🔩', done: 'Cinq rivets ! La Tour en a 2 500 000 : il en reste 2 499 995.' }); fxItem(L, q, [makeCylPart(0, 0, 0, 0.035, 0.13, 9, '#eab308', '#eab308', { smooth: true }), makeDomePart(0, 0, 0.12, 0.075, 0.075, 0.06, 10, 4, '#facc15', { closeBottom: true, smooth: true })]); });
  pose(L, 'projecteur', 2.2, 1.3, 0.8); pose(L, 'projecteur', 11.2, 2.9, 2.4);
  L.cast(7.4, 8.2, 'Un guide', 'guide', '« 2 500 000 rivets tiennent la Tour. Chacun était posé brûlant, par une équipe de quatre ouvriers. »');
  return C;
}

/* ---------- étage 2 : 115 m, 1 carreau = 5 m ---------- */
function deuxieme() {
  const { C, L } = etage(2, 4.2, {}), P = (...parts) => C.parts.push(...parts), X = L.X, Y = L.Y;
  for (const [sx, sy] of COINS) { P(makeRodPart([X(CX + sx * 1.75), Y(CY + sy * 1.75), 0], [X(CX + sx * 1.5), Y(CY + sy * 1.5), 1.9], 0.09, FER, { sides: 6 })); L.solidCirc(CX + sx * 1.75, CY + sy * 1.75, 0.13); }
  P(...cage(carre(X(CX), Y(CY), 1.52, 1.75), carre(X(CX), Y(CY), 1.45, 2.3), 1, 0.05, FER, FER2));
  nombres(C, L, 8.6, 3.2);
  /* la longue-vue */
  L.cyl(2.7, 6.0, 0.13, 0.55, '#475569', { n: 10 }); L.rod([2.98, 6.0, 0.62], [2.4, 6.0, 0.76], 0.085, '#94a3b8'); L.rod([2.42, 6.0, 0.755], [2.32, 6.0, 0.78], 0.11, NOIR);
  L.gadget({ id: 'longuevue', x: 3.5, y: 6.0, at: [2.7, 6.0, 1.15], r: 0.5, name: 'La longue-vue', verb: 'Regarder dans', icon: '🔭', dur: 1.8, text: 'La longue-vue de l\'étage 2. Elle grossit 10 fois : tout paraît 10 fois plus près.', ask: { q: 'Un bateau est à 800 m. À combien de mètres semble-t-il ?', answer: 80, hint: '10 fois plus près : 800 ÷ 10.' }, again: 'On voit même les crêpes du marchand.' });
  /* les ampoules */
  L.box(8.6, 8.9, 0.8, 0.4, 0.7, '#334155', { top: '#475569' }); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) P(makeBallPart(X(8.33 + i * 0.18), Y(8.69), 0.28 + j * 0.2, 0.035, 6, 4, (i + j) % 2 ? '#22c55e' : '#facc15'));
  const feux = L.gadget({ id: 'ampoules', x: 8.6, y: 8.0, at: [8.6, 8.9, 1.1], r: 0.5, name: 'Les ampoules', verb: 'Allumer', icon: '💡', toggle: true, dur: 1, text: 'Le tableau des 20 000 ampoules. Il y en a autant sur chacune des quatre faces de la Tour. Elles scintillent 5 minutes, au début de chaque heure.',
    ask: [{ q: 'Combien d\'ampoules sur chaque face ?', answer: 5000, hint: '20 000 partagé en 4.' }, { q: 'Combien de minutes de scintillement en 3 heures ?', answer: 15, hint: '3 fois 5 minutes.' }], again: 'Toute la Tour se met à briller.' });
  const r = mulberry32(20000); for (let k = 0; k < 46; k++) { const c = COINS[k % 4], z = -2.8 + r() * 4.9, w = 1.62 - 0.12 * z + (z < 0 ? -z * 0.55 : 0), [x, y] = r() < 0.5 ? [c[0] * w, c[1] * w * (2 * r() - 1)] : [c[0] * w * (2 * r() - 1), c[1] * w], ph = r() * 9; L.anim([makeBallPart(0, 0, 0, 0.05, 6, 4, '#fffbe6')], t => { const s = gadgetU(feux) * Math.max(0, Math.sin(t * 7 + ph * 5)); return M4.mul(M4.T(X(CX + x), Y(CY + y), z), M4.S(s + 0.001)); }); }
  /* le moteur de l'ascenseur */
  P(makeCylHorizX(X(3.4), Y(9.0), 0.42, 0.34, 0.24, 18, '#dc2626', '#7f1d1d', { smooth: true }), makeBoxPart(X(3.1), Y(8.7), 0, 0.6, 0.6, 0.16, '#475569', '#64748b')); L.solidRect(3.4, 9.0, 0.7, 0.7);
  const moteur = L.gadget({ id: 'moteur', x: 4.3, y: 8.9, at: [3.4, 9.0, 1.1], r: 0.5, name: 'La roue de l\'ascenseur', verb: 'Chronométrer', icon: '⏱️', dur: 3, text: 'La grande roue qui tire l\'ascenseur. Il monte de 2 mètres par seconde.', ask: { q: 'De l\'étage 1 à l\'étage 2, il y a 58 m. En combien de secondes les monte-t-il ?', answer: 29, hint: 'Combien de fois 2 m dans 58 m ?' }, again: 'Elle tourne sans bruit, depuis l\'étage 0.' });
  L.anim([0, 1, 2, 3, 4].map(k => { const a = k * TAU / 5; return makeBallPart(0.13, Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0.05, 7, 4, '#fde68a'); }), t => M4.mul(M4.T(X(3.4), Y(9.0), 0.42), M4.RX(gadgetU(moteur) * 4 * TAU + t * 0.15)));
  pose(L, 'plante', 9.6, 6.0); pose(L, 'lampadaire', 2.4, 2.4);
  L.cast(7.4, 2.8, 'Une photographe', 'surfeuse', '« De l\'étage 2 au sommet, il reste 161 m : 276 moins 115. »');
  return C;
}

/* ---------- étage 3 : le sommet, 276 m ---------- */
function sommet() {
  const { C, L } = etage(3, 2.8, {}), P = (...parts) => C.parts.push(...parts), X = L.X, Y = L.Y;
  nombres(C, L, 7.9, 4.3);
  /* le mât et son antenne */
  P(...cage(carre(X(6), Y(8.2), 0.16, 0), carre(X(6), Y(8.2), 0.09, 1.7), 5, 0.02, '#e2e8f0', '#cbd5e1'), makeCylPart(X(6), Y(8.2), 1.7, 0.03, 0.9, 7, '#e2e8f0', '#e2e8f0', { smooth: true })); L.solidRect(6, 8.2, 0.36, 0.36);
  const antenne = L.gadget({ id: 'antenne', x: 6, y: 7.4, at: [6, 8.2, 1.4], r: 0.5, name: 'L\'antenne', verb: 'Allumer', icon: '📡', toggle: true, dur: 0.8, text: 'Tout en haut, l\'antenne. Sa pointe est à 330 mètres du sol. Toi, tu es à 276 mètres.', ask: { q: 'À combien de mètres au-dessus de toi est la pointe ?', answer: 54, hint: '330 − 276. De 276 à 300, puis de 300 à 330.' }, again: 'Bip… bip… bip…' });
  L.anim([makeBallPart(0, 0, 0, 0.09, 9, 6, '#ef4444')], t => M4.mul(M4.T(X(6), Y(8.2), 2.65), M4.S(0.8 + 0.5 * gadgetU(antenne) * Math.abs(Math.sin(t * 4)))));
  /* le bureau de Gustave Eiffel */
  L.box(4.1, 7.7, 1.1, 0.5, 0.36, '#7c4a24', { top: '#a8703d' }); L.box(4.1, 7.75, 0.3, 0.2, 0.012, '#f8fafc', { z: 0.36, ghost: true }); L.cyl(4.45, 7.8, 0.035, 0.18, '#1d4ed8', { z: 0.36, ghost: true, n: 7 }); L.chair(4.1, 8.25, -Math.PI / 2, '#7f1d1d', '#5b3a1e');
  L.gadget({ id: 'bureau', x: 4.1, y: 6.95, at: [4.1, 7.7, 0.9], r: 0.45, name: 'Le bureau de Gustave Eiffel', verb: 'Visiter', icon: '✒️', dur: 1.4, text: 'Le petit bureau de Gustave Eiffel, au sommet de sa tour. Elle a été inaugurée en 1889.', ask: { q: 'En quelle année fêtera-t-elle ses 150 ans ?', answer: 2039, hint: '1889 + 150. Ajoute 100, puis 50.' }, again: 'Le savant Thomas Edison est venu lui rendre visite ici.' });
  /* le calendrier du chantier */
  L.box(8.3, 7.0, 0.1, 0.8, 0.7, '#7c4a24', { z: 0.25, ghost: true }); L.box(8.24, 7.0, 0.02, 0.68, 0.58, '#fffdf5', { z: 0.31, ghost: true }); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) L.box(8.225, 6.76 + j * 0.12, 0.01, 0.07, 0.07, (i * 5 + j) % 4 ? '#cbd5e1' : '#ef4444', { z: 0.35 + i * 0.13, ghost: true }); L.box(8.3, 7.0, 0.08, 0.1, 0.26, '#7c4a24'); L.solidRect(8.3, 7.0, 0.16, 0.8);
  L.gadget({ id: 'calendrier', x: 7.5, y: 6.9, at: [8.3, 7.0, 1.2], r: 0.45, name: 'Le calendrier du chantier', verb: 'Lire', icon: '📅', dur: 1.2, text: 'Le calendrier du chantier : 2 ans, 2 mois et 5 jours, du premier coup de pelle à l\'inauguration.', ask: { q: '2 ans et 2 mois, combien de mois cela fait-il ?', answer: 26, hint: 'Un an, c\'est 12 mois. 12 × 2, plus 2.' }, again: 'Le 28 janvier 1887, on creuse. Le 31 mars 1889, c\'est la fête.' });
  L.cast(4.2, 4.3, 'Un amoureux', 'musicien', '« Je lui ai demandé sa main à 276 m de haut. Elle a dit oui ! »');
  return C;
}

const PLANS = [champ, premier, deuxieme, sommet];
export default {
  id: 'eiffel',
  label: 'La Tour Eiffel', icon: '🗼', meta: 'Paris • 330 m, trois étages • en bas, 1 carreau = 50 m', yaw: 0.7, pitch: 0.82, zoom: 1.9, showGrid: true, showAxes: true, floors: ETAGES_EIFFEL,
  build(n = 0) { const C = PLANS[n](); C.npcs.forEach(q => { q.id += `-e${n}`; }); return C; },
  quest: {
    title: 'Le Monte-en-l\'air de la Tour Eiffel', piece: 'la pointe du Compas',
    intro: 'La pointe du Compas d\'Or a disparu, tout là-haut ! Pour la retrouver, sers-toi des vrais nombres de la Tour.',
    steps: [
      { lvl: '6e', title: 'La guide de la Tour', floor: 0, at: [5, 3], who: { id: 'guidetour', name: 'La guide de la Tour', look: 'commandante', off: [-0.4, 0.35] },
        clue: 'La guide de la Tour t\'attend dans l\'allée, au point (5 ; 3).',
        hint: 'Tu es au pied de la Tour. Abscisse 5, ordonnée 3.',
        found: '« Lis bien la plaque de bronze : tous les nombres de la Tour y sont. Tu en auras besoin ! »' },
      { lvl: '6e', title: 'À l\'échelle', floor: 0, at: [11, 4], see: 'plaque',
        clue: '1 carreau = 50 m. Abscisse : pars de 6, avance de 250 m. Ordonnée : combien de piliers a la Tour ?',
        hint: '250 m, c\'est combien de fois 50 m ? Le nombre de piliers est sur la plaque.',
        trace: 'pas:#1f2937', found: 'Des traces de pas, tout noirs. Elles vont vers l\'ascenseur.',
        proof: [['vec', [6, 4], [11, 4]], ['pt', [11, 4], '(11 ; 4)']],
        quiz: { q: 'La base de la Tour est un carré de 125 m de côté. Quel est son périmètre ?', opts: ['250 m', '375 m', '500 m', '15 625 m'], ok: 2, why: 'Un carré a quatre côtés égaux : 4 × 125 = 500. 500 m, c\'est dix carreaux.' } },
      { lvl: '6e', title: 'Le peintre', floor: 1, at: [7, 10], see: 'plaque', who: { id: 'peintretour', name: 'Le peintre de la Tour', look: 'peintre', off: [0.4, 0.4] },
        clue: 'Étage : celui à 57 m. Abscisse : combien d\'années entre deux peintures ? Ordonnée : combien de minutes la Tour scintille-t-elle en 2 h ?',
        hint: 'Tout est sur la plaque. La Tour scintille 5 minutes la première heure, et encore 5 minutes la deuxième.',
        found: '« Une ombre a grimpé par l\'escalier ! Elle comptait les marches à voix haute. »',
        proof: [['pt', [7, 10], '(7 ; 10)']] },
      { lvl: '6e', title: 'L\'électricienne', floor: 2, at: [5, 9], see: 'plaque', who: { id: 'electricienne', name: 'L\'électricienne', look: 'ingenieure', off: [0.4, 0.35] },
        clue: 'Étage : en haut des 704 marches. Abscisse : combien de milliers d\'ampoules par face ? Ordonnée : combien de peintures en 63 ans ?',
        hint: 'La Tour a 4 faces, et 20 000 ampoules : 20 milliers partagés en 4. On la repeint tous les 7 ans : combien de fois 7 dans 63 ?',
        found: '« Il a débranché mes ampoules pour passer dans le noir. Et le chien de la touriste l\'a suivi ! »',
        quiz: { q: 'De l\'étage 1 (345 marches) à l\'étage 2 (704 marches), combien de marches a-t-il montées ?', opts: ['359', '459', '1 049', '441'], ok: 0, why: '704 − 345 = 359. On vérifie : 345 + 359 = 704.' },
        proof: [['pt', [5, 9], '(5 ; 9)']] },
      { lvl: '6e', title: 'Le chien de la touriste', floor: 2, at: [8, 4], see: 'plaque', who: { id: 'livr', name: 'La touriste', look: 'vacancier', off: [0.4, 0.4] },
        deliver: { floor: 1, item: { name: 'le chien de la touriste', kind: 'dog', col: '#fef3c7', col2: '#92400e' }, spots: [[8, 3], [3, 8], [8, 9]],
          wrong: p => `« Ce n'est pas Ficelle ! Ce chien-là était en (${p[0]} ; ${p[1]}). L'ascenseur monte de 2 m chaque seconde : pour 16 m, il lui faut 8 secondes. »` },
        clue: 'Le chien. Étage : 1. Abscisse : combien de secondes d\'ascenseur pour monter 16 m ? Ordonnée : 60 ÷ 20. Ramène-le en (8 ; 4), étage 2.',
        hint: 'L\'ascenseur monte de 2 m chaque seconde : combien de fois 2 dans 16 ? Et combien de fois 20 dans 60 ?',
        found: '« Ficelle ! Merci. Le voleur est monté tout en haut. On ne peut pas aller plus loin. »',
        proof: [['pt', [8, 4], '']] },
      { lvl: '6e', title: 'Au sommet', floor: 3, at: [5, 8], see: 'plaque', who: { id: 'monteenlair', ...THIEF('Félix le Monte-en-l\'air', '#334155', '#0f172a'), off: [0.35, -0.35] },
        clue: 'Étage : celui à 276 m. Abscisse : combien de minutes la Tour scintille-t-elle en 1 h ? Ordonnée : le double du nombre de piliers.',
        hint: 'Relis la plaque : l\'étage le plus haut, 5 minutes chaque heure, et 4 piliers. Le double de 4, c\'est 4 + 4.',
        found: 'Félix le Monte-en-l\'air ! « D\'ici, je voulais juste piquer une étoile… Tiens, reprends ta pointe. »',
        proof: [['pt', [5, 8], '(5 ; 8)']] }
    ]
  }
};
