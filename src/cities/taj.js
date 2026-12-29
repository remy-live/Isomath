/* Le Taj Mahal — un lieu emblématique (world/monument.js), à Agra. L'axe des ordonnées est l'axe de symétrie du monument : c'est là qu'on travaille les symétriques, les opposés et les milieux.
   Repère : origine dans le jardin, 1 carreau = 25 m, coordonnées de −10 à 10. Le mausolée, ses minarets, son socle et le jardin sont à l'échelle ; le fleuve et la ville autour sont resserrés.
   Les nombres de la plaque : le ministère de la Culture de l'Inde (tajmahal.gov.in), l'UNESCO et les dimensions couramment publiées (socle de 95 m, jardin de 300 m). */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU, ridePos } from '../game/gadgets.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeLathePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { fxItem, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';
import { baie, bulbe, kiosque, octogone, plaque, prisme } from '../world/monument.js';

const MARBRE = '#f4f1ea', MARBRE2 = '#e4dfd3', OMBRE = '#b9c2cf', NUIT = '#7f8fa5', GRES = '#b4533c', GRES2 = '#c96a4c', DALLE = '#dcb592', HERBE = '#7db75e', PARTERRE = '#8fca6c', PARTERRE2 = '#76b257', EAU = '#4fa9d3', OR = '#e0b040';
const NOMBRES = [['Hauteur', '73 m'], ['Côté du socle', '95 m'], ['Hauteur du socle', '6 m'], ['Minarets', '4'], ['Côté du jardin', '300 m'], ['Parterres du jardin', '16'], ['Ouvriers', '20 000'], ['Éléphants', '1 000'], ['Chantier', 'de 1632 à 1653']];
const TY = 6.3, COINS = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

/* le mausolée : un socle, un cube aux coins coupés, quatre grands porches, un tambour et sa coupole */
function mausolee(x, y) {
  const P = [prisme(octogone(x, y, 1.9, 0.02), 0, 0.24, MARBRE2, MARBRE), prisme(octogone(x, y, 1.14, 0.34), 0.24, 1.0, MARBRE)], z = 0.24;
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), d = 1.14, px = x + c * d, py = y + s * d, T = u => [px - s * u, py + c * u];
    P.push(makeRotZBox(px - c * 0.05, py - s * 0.05, z, 0.14, 0.86, 1.2, a, MARBRE, MARBRE2), baie(px + c * 0.02, py + s * 0.02, z + 0.02, 0.6, 1.0, a, OMBRE), baie(px + c * 0.026, py + s * 0.026, z + 0.02, 0.24, 0.5, a, NUIT), baie(px + c * 0.026, py + s * 0.026, z + 0.6, 0.2, 0.26, a, NUIT));
    for (const u of [-0.6, 0.6]) { const [tx, ty] = T(u); for (const h of [0.03, 0.52]) P.push(baie(tx, ty, z + h, 0.22, 0.42, a, OMBRE), baie(tx + c * 0.006, ty + s * 0.006, z + h, 0.1, 0.25, a, NUIT)); }
    for (const u of [-0.42, 0.42]) { const [tx, ty] = T(u); P.push(makeRodPart([tx, ty, z + 1.0], [tx, ty, z + 1.42], 0.016, MARBRE), makeBallPart(tx, ty, z + 1.44, 0.025, 7, 5, MARBRE)); }
    const b = a + Math.PI / 4, qx = x + Math.cos(b) * 1.372, qy = y + Math.sin(b) * 1.372; for (const h of [0.03, 0.52]) P.push(baie(qx, qy, z + h, 0.28, 0.44, b, OMBRE), baie(qx + Math.cos(b) * 0.006, qy + Math.sin(b) * 0.006, z + h, 0.12, 0.26, b, NUIT));
    P.push(...kiosque(x + COINS[k][0] * 0.66, y + COINS[k][1] * 0.66, z + 1.0, 0.17, 0.2, MARBRE, 8));
  }
  P.push(makeLathePart(x, y, z + 1.0, [[0.56, 0], [0.56, 0.05], [0.5, 0.07], [0.5, 0.34], [0.55, 0.36], [0.55, 0.4]], 26, MARBRE), makeLathePart(x, y, z + 1.2, [[0.505, 0], [0.505, 0.035]], 26, '#c9b27a'), ...bulbe(x, y, z + 1.4, 0.6, 0.94, '#f8f6f0', 0.34));
  return P;
}
/* un minaret : un fût qui s'amincit, trois balcons, un kiosque */
const minaret = (x, y) => [makeLathePart(x, y, 0.24, [[0.115, 0], [0.105, 0.44], [0.145, 0.46], [0.145, 0.5], [0.1, 0.5], [0.092, 0.92], [0.13, 0.94], [0.13, 0.98], [0.088, 0.98], [0.08, 1.36], [0.118, 1.38], [0.118, 1.42]], 14, MARBRE), ...kiosque(x, y, 1.66, 0.075, 0.12, MARBRE, 6)];
/* la mosquée et sa jumelle, la maison des hôtes : grès rouge, trois coupoles blanches ; ang : vers où elles regardent */
const jumelle = ang => {
  const P = [makeBoxPart(-0.42, -1.15, 0, 0.84, 2.3, 0.5, GRES, GRES2), makeBoxPart(0.3, -0.36, 0, 0.2, 0.72, 0.66, GRES2, GRES), baie(0.5, 0, 0.01, 0.46, 0.56, 0, '#6b2f27')];
  for (const s of [-1, 1]) P.push(baie(0.42, s * 0.72, 0.01, 0.34, 0.4, 0, '#6b2f27'), ...[-1.13, 1.13].map(b => makeRodPart([0.4 * s, b, 0], [0.4 * s, b, 0.62], 0.035, GRES2)), ...kiosque(0.4 * s, 1.13, 0.62, 0.06, 0.08, MARBRE, 5), ...kiosque(0.4 * s, -1.13, 0.62, 0.06, 0.08, MARBRE, 5));
  for (const b of [-0.72, 0, 0.72]) P.push(makeCylPart(0, b, 0.5, b ? 0.2 : 0.26, 0.07, 16, MARBRE, MARBRE, { smooth: true }), ...bulbe(0, b, 0.57, b ? 0.22 : 0.29, b ? 0.32 : 0.42, MARBRE, 0.12)); return { P, ang };
};
/* la grande porte : grès rouge, un porche blanc, onze petites coupoles sur chaque bord */
const porte = [makeBoxPart(-0.95, -0.36, 0, 1.9, 0.72, 0.78, GRES, GRES2), makeBoxPart(-0.42, 0.3, 0, 0.84, 0.14, 0.92, MARBRE2, GRES2), baie(0, 0.44, 0.01, 0.54, 0.78, Math.PI / 2, '#6b2f27'), ...[-0.7, 0.7].flatMap(a => [0.02, 0.4].map(h => baie(a, 0.36, h, 0.3, 0.32, Math.PI / 2, '#e8ddc9'))), ...[-0.95, 0.95].flatMap(a => [-0.36, 0.36].flatMap(b => [makeCylPart(a, b, 0, 0.11, 0.9, 10, GRES2, GRES, { smooth: true }), ...kiosque(a, b, 0.9, 0.09, 0.12, MARBRE, 6)])), ...[0.3, -0.3].flatMap(b => Array.from({ length: 11 }, (_, k) => bulbe(-0.35 + k * 0.07, b, b > 0 ? 0.92 : 0.78, 0.03, 0.05, MARBRE, 0)[0]))];
const cypres = h => [makeCylPart(0, 0, 0, 0.03, 0.08, 6, '#6b4a34', '#6b4a34'), makeLathePart(0, 0, 0.06, [[0.05, 0], [0.11, h * 0.18], [0.12, h * 0.4], [0.08, h * 0.72], [0, h]], 9, '#2f6b45')];
/* l'éléphant et son palanquin */
const ELEPHANT = [makeBlobPart(0, 0, 0.36, 0.3, 0.19, 0.2, 14, 9, '#8b95a3'), ...[-0.17, 0.16].flatMap(a => [-0.1, 0.1].map(b => makeCylPart(a, b, 0, 0.055, 0.28, 9, '#7d8796', '#7d8796', { smooth: true }))), makeBlobPart(0.33, 0, 0.45, 0.14, 0.13, 0.15, 12, 8, '#8b95a3'), makeRodPart([0.43, 0, 0.42], [0.5, 0, 0.22], 0.045, '#8b95a3'), makeRodPart([0.5, 0, 0.22], [0.49, 0, 0.07], 0.033, '#8b95a3'), ...[-1, 1].flatMap(s => [makeBlobPart(0.27, s * 0.15, 0.46, 0.035, 0.09, 0.13, 9, 6, '#a3adba'), makeRodPart([0.41, s * 0.06, 0.38], [0.53, s * 0.07, 0.33], 0.014, '#fdf6e3'), makeBallPart(0.44, s * 0.085, 0.5, 0.014, 6, 4, '#1f2937')]), makeRodPart([-0.29, 0, 0.42], [-0.35, 0, 0.2], 0.012, '#7d8796'), makeBoxPart(-0.17, -0.2, 0.44, 0.34, 0.4, 0.12, '#be185d', '#db2777', { includeBottom: true }), makeBoxPart(-0.13, -0.13, 0.56, 0.26, 0.26, 0.05, OR, '#f3d27a', { includeBottom: true }), ...COINS.map(([a, b]) => makeRodPart([a * 0.12, b * 0.12, 0.6], [a * 0.12, b * 0.12, 0.98], 0.01, OR)), makeConePart(0, 0, 0.98, 0.2, 0.13, 8, '#db2777', { closeBottom: true }), makeBallPart(0, 0, 1.12, 0.02, 7, 5, OR)];
const FLEUR = [...Array.from({ length: 8 }, (_, k) => makeRotZBox(Math.cos(k * TAU / 8) * 0.13, Math.sin(k * TAU / 8) * 0.13, 0, 0.17, 0.07, 0.012, k * TAU / 8, k % 2 ? '#dc2626' : '#ea7317', k % 2 ? '#dc2626' : '#ea7317', { includeBottom: true })), makeCylPart(0, 0, 0, 0.05, 0.02, 12, OR, OR, { closeBottom: true })];

export default {
  id: 'taj',
  label: 'Le Taj Mahal', icon: '🕌', meta: '1 carreau = 25 m • origine dans le jardin', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('taj', { size: 22, half: 10, origin: 'centre', ground: '#d9c08f', bg: '#f3dfc4', seed: 1632, walkers: 8, crowd: ['tourist', 'plain', 'elder', 'kid', 'vacancier'], dust: '#e6cfa3' });
    const X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts);
    /* ---------- le jardin : quatre quarts, seize parterres, deux canaux qui se croisent dans un bassin ---------- */
    L.rect(-6, -8, 6, 4, DALLE); for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x0 = 0.8 + i * 2.55, y0 = 0.7 + j * 2.6, q = [sx * x0, -2 + sy * y0, sx * (x0 + 2.35), -2 + sy * (y0 + 2.4)]; L.rect(Math.min(q[0], q[2]), Math.min(q[1], q[3]), Math.max(q[0], q[2]), Math.max(q[1], q[3]), (i + j) % 2 ? PARTERRE : PARTERRE2); }
    L.pool(-0.17, -7.2, 0.17, 3.4, EAU); L.pool(-5.6, -2.17, 5.6, -1.83, EAU); L.box(0, -2, 1.5, 1.5, 0.05, MARBRE2, { top: MARBRE, ghost: true }); L.solidRect(0, -2, 1.5, 1.5); L.put([makeBoxPart(-0.6, -0.6, 0.05, 1.2, 1.2, 0.012, EAU, '#6cc3e6', { includeBottom: true })], 0, -2);
    for (const [x, y, a] of [[0, -5, 0], [0, 1, 0], [-3.3, -2, 1], [3.3, -2, 1]]) { L.deck(x, y, a ? 0.7 : 0.7, a ? 0.7 : 0.7); L.box(x, y, a ? 0.6 : 0.5, a ? 0.5 : 0.6, 0.02, DALLE, { top: '#ecd2b4', ghost: true }); }
    for (let k = 0; k < 9; k++) for (const s of [-1, 1]) { const y = -7 + k * 1.24; if (Math.abs(y + 2) < 1.1 || Math.abs(y + 5) < 0.35 || Math.abs(y - 1) < 0.35) continue; L.put(cypres(0.62 + 0.07 * (k % 3)), s * 0.55, y); L.solidCirc(s * 0.55, y, 0.08); }
    for (const [sx, sy] of COINS) for (const [a, b] of [[1.2, 1.1], [2.8, 1.1], [1.2, 2.8], [3.7, 3.0], [5.3, 1.2], [5.3, 4.8]]) { const x = sx * a, y = -2 + sy * b; L.prop('tree', x, y, 0.62); }
    /* les murs, leurs passages et leurs pavillons */
    for (const s of [-1, 1]) { L.wall(s * 6.25, -8.1, s * 6.25, -2.6, { h: 0.34, col: GRES, top: GRES2 }); L.wall(s * 6.25, -1.4, s * 6.25, 4.1, { h: 0.34, col: GRES, top: GRES2 }); L.wall(s * 1.05, -8.35, s * 6.25, -8.35, { h: 0.34, col: GRES, top: GRES2 }); for (const y of [-2.62, -1.38]) { L.put([makeCylPart(0, 0, 0, 0.16, 0.5, 8, GRES2, GRES), ...kiosque(0, 0, 0.5, 0.1, 0.14, MARBRE, 6)], s * 6.25, y); L.solidCirc(s * 6.25, y, 0.17); } L.put([makeCylPart(0, 0, 0, 0.27, 0.66, 8, GRES2, GRES), ...kiosque(0, 0, 0.66, 0.19, 0.24, MARBRE, 8)], s * 6.25, -8.35); L.solidCirc(s * 6.25, -8.35, 0.28); }
    L.put(porte, 0, -8.8); L.solidRect(0, -8.8, 2.1, 0.9); L.poi('La grande porte', 0, -8.8, 1.25, 'La grande porte : on ne voit le Taj Mahal qu\'une fois dessous. Elle porte deux rangées de onze petites coupoles.', [0, -8]);
    /* ---------- la terrasse : le mausolée, ses quatre minarets, la mosquée et sa jumelle ---------- */
    L.rect(-6.2, 4.1, 6.2, 8.6, '#c98563'); for (let k = 0; k < 12; k++) for (const y of [4.12, 8.36]) L.rect(-6 + k * 1.02, y, -5.55 + k * 1.02, y + 0.2, '#efe3cf');
    P(...mausolee(X(0), Y(TY))); for (const [a, b] of COINS) P(...minaret(X(a * 1.74), Y(TY + b * 1.74))); L.solidRect(0, TY, 3.8, 3.8);
    L.poi('Le Taj Mahal', 0, TY, 3.05, 'Le Taj Mahal, à l\'échelle : 1 carreau pour 25 m. L\'empereur Shah Jahan l\'a fait construire pour sa femme, Mumtaz Mahal.', [0, 4]);
    for (const s of [-1, 1]) { const { P: Q, ang } = jumelle(s > 0 ? Math.PI : 0); L.put(Q, s * 5.3, TY, ang); L.solidRect(s * 5.3, TY, 0.95, 2.4); L.poi(s < 0 ? 'La mosquée' : 'La maison des hôtes', s * 5.3, TY, 1.2, s < 0 ? 'La mosquée, en grès rouge. En face, de l\'autre côté, il y a la même… en miroir.' : 'La maison des hôtes : elle a été bâtie pour que le côté droit soit pareil au côté gauche.', [s * 5, 5]); }
    /* le fleuve et sa barque */
    L.pool(-10, 8.75, 10, 10, '#5b9fb5'); L.poi('La Yamuna', 4, 9.4, 0.3, 'La Yamuna, le fleuve qui passe derrière le Taj Mahal.', [4, 9]);
    plaque(C, L, { x: 4.6, y: -6.9, name: 'La plaque', text: 'Les vrais nombres du Taj Mahal.', rows: NOMBRES, source: 'D\'après le ministère de la Culture de l\'Inde et l\'UNESCO', again: 'La plaque reste dans le jardin : reviens la lire quand tu veux.' });
    const barque = L.gadget({ id: 'barque', x: -3.0, y: 8.25, at: [-3.0, 9.0, 0.6], r: 0.5, name: 'La barque', verb: 'Monter dans', icon: '🛶', dur: 9, text: 'La barque longe le Taj Mahal. Elle avance de 50 m par minute, et la promenade fait 300 m.', ask: { q: 'Combien de minutes dure la promenade ?', answer: 6, hint: 'Combien de fois 50 dans 300 ?' },
      ride: { dur: 9, ease: false, at: u => { const m = Math.min(1, u / 0.1, (1 - u) / 0.1), k = Math.max(0, Math.min(1, (u - 0.1) / 0.8)), a = k * TAU; return [X(-3 + (u < 0.1 || u > 0.9 ? 0 : 3 * (1 - Math.cos(a)))), Y(8.25 + 0.85 * m + (m < 1 ? 0 : 0.28 * Math.sin(a))), 0.08 * m, m < 1 ? (u < 0.5 ? Math.PI / 2 : -Math.PI / 2) : k < 0.5 ? 0 : Math.PI]; } }, landed: 'Du fleuve, on voit que l\'arrière est pareil que l\'avant : encore une symétrie !' });
    L.anim([makeBlobPart(0, 0, 0.03, 0.42, 0.15, 0.09, 14, 6, '#7c4a24'), makeBoxPart(-0.3, -0.09, 0.06, 0.6, 0.18, 0.02, '#a16f42', '#c08a56', { includeBottom: true }), makeRodPart([0.4, 0, 0.05], [0.54, 0, 0.2], 0.022, '#7c4a24'), makeRodPart([-0.4, 0, 0.05], [-0.52, 0, 0.16], 0.022, '#7c4a24'), makeRodPart([-0.1, 0.05, 0.1], [-0.35, 0.34, 0.0], 0.012, '#d6b98c')], t => { const q = ridePos(barque), on = barque.t >= 0 && q[1] > Y(9.0); return on ? M4.mul(M4.T(q[0], q[1], 0.01 * Math.sin(t * 2)), M4.RZ(q[3])) : M4.mul(M4.T(X(-3.0), Y(9.1), 0.01 * Math.sin(t * 2)), M4.RZ(0)); });
    /* ---------- les manipulations du jardin ---------- */
    const jets = L.gadget({ id: 'fontaines', x: 1.0, y: -5.6, at: [0, -5.9, 0.6], r: 0.55, name: 'Les fontaines', verb: 'Ouvrir', icon: '⛲', toggle: true, dur: 0.8, text: 'Les fontaines du canal. Sur cette rangée, il y a 24 jets d\'eau, et un sur trois est bouché.', ask: { q: 'Combien de jets marchent encore ?', answer: 16, hint: 'Un tiers de 24, c\'est 8. Il en reste deux tiers.' }, again: 'Les fontaines s\'ouvrent, ou se referment.' });
    for (const y of [-6.6, -5.9, -4.2, -3.4, -0.4, 0.4, 1.9, 2.7]) fxSpray(L, jets, 0, y, 0.02, 7, ['#e0f2fe', '#bae6fd', '#ffffff'], 0.13, 0.26, { size: 0.028 }); fxSpray(L, jets, 0, -2, 0.07, 16, ['#e0f2fe', '#ffffff'], 0.42, 0.5, { size: 0.035 });
    const reflet = L.gadget({ id: 'reflet', x: -1.15, y: -3.2, at: [-0.5, -2.5, 0.55], r: 0.5, name: 'Le reflet dans le bassin', verb: 'Observer', icon: '🪞', dur: 2.4, text: 'Le bassin est calme : le Taj Mahal s\'y reflète, la tête en bas. Son sommet est à 73 m au-dessus de l\'eau. Dans le reflet, il semble être à −73 m.', ask: { q: 'Combien de mètres séparent le sommet et son reflet ?', answer: 146, hint: '73 m au-dessus, puis encore 73 m en dessous.' }, again: 'L\'eau est un miroir : la surface est l\'axe de symétrie.' }); fxRise(L, reflet, 0, -2, 0.08, 8, ['#ffffff', '#fde68a'], 0.6, { size: 0.04, spread: 0.4 });
    L.box(-2.7, 4.55, 0.9, 0.1, 0.62, MARBRE2, { top: MARBRE }); const mosaique = L.gadget({ id: 'mosaique', x: -2.7, y: 3.75, at: [-2.7, 4.5, 0.95], r: 0.5, name: 'La fleur de pierres', verb: 'Compléter', icon: '🌸', toggle: true, dur: 1.2, text: 'Une fleur en pierres de couleur, incrustée dans le marbre. Elle a 8 pétales, tous pareils, autour de son cœur.', ask: { q: 'Quel angle y a-t-il entre deux pétales voisins, en degrés ?', answer: 45, hint: 'Un tour complet, c\'est 360°. Partage-le en 8.' }, again: 'Un tour, 8 pétales : 45° de l\'un à l\'autre.' });
    L.anim(FLEUR, () => M4.mul(M4.T(X(-2.7), Y(4.495), 0.33), M4.RX(Math.PI / 2), M4.RZ(gadgetU(mosaique) * TAU / 4), M4.S(0.75 + 0.25 * gadgetU(mosaique)))); L.glow(-2.7, 4.4, 0.33, 0.7, '255,190,120', () => gadgetU(mosaique) * 0.8);
    L.gadget({ id: 'minaret', x: 2.15, y: 4.05, at: [1.74, 4.56, 2.1], r: 0.5, name: 'Le minaret', verb: 'Monter dans', icon: '🗼', dur: 8, text: 'Un minaret. On le monte à raison de 2 marches par seconde.', ask: { q: 'Combien de marches en 1 minute ?', answer: 120, hint: '1 minute, c\'est 60 secondes : 60 × 2.' },
      ride: { dur: 8, ease: false, at: u => { const k = u < 0.42 ? u / 0.42 : u > 0.58 ? (1 - u) / 0.42 : 1, m = Math.min(1, k * 6), h = Math.max(0, (k - 1 / 6) * 1.2); return [X(2.15 - 0.27 * m), Y(4.05 + 0.33 * m), 1.66 * h, h > 0.98 ? -1.2 : 1.57]; }, over: true }, landed: 'Les minarets penchent un tout petit peu vers l\'extérieur : s\'ils tombaient, ce ne serait pas sur le tombeau.' });
    L.box(-1.75, -7.95, 0.62, 0.1, 0.78, GRES, { top: GRES2 }); L.box(-1.75, -7.893, 0.46, 0.014, 0.66, MARBRE, { z: 0.06, ghost: true }); for (let k = 0; k < 4; k++) for (let i = 0; i < 4; i++) L.rod([-1.92 + i * 0.1, -7.882, 0.12 + k * 0.145], [-1.92 + i * 0.1 + (i % 2 ? 0.05 : 0.02), -7.882, 0.15 + k * 0.155 + (k + i) % 2 * 0.02], 0.007 + k * 0.0025, '#1f2937');
    L.gadget({ id: 'lettres', x: -1.75, y: -7.3, at: [-1.75, -7.95, 1.0], r: 0.5, name: 'Les lettres de marbre', verb: 'Lire', icon: '✍️', dur: 1.6, text: 'Autour des porches, les lettres du haut sont plus grandes que celles du bas. Vues d\'en bas, elles semblent toutes pareilles ! Imagine : en bas, une lettre mesure 40 cm ; en haut, une fois et demie plus.', ask: { q: 'Combien de centimètres mesure celle du haut ?', answer: 60, hint: '40, plus la moitié de 40.' }, again: 'Un truc d\'architecte : agrandir ce qui est loin.' });
    /* ---------- dehors : l'éléphant, le marché aux épices, le cerf-volant ---------- */
    const TOUR = [[-8.6, -5.4, 0.46], [-7.2, -5.4, 0.46], [-7.2, 2.6, 0.46], [-8.8, 2.6, 0.46], [-8.8, -5.4, 0.46], [-8.6, -5.4, 0.46]]; L.path([[-8.8, -5.4], [-7.2, -5.4], [-7.2, 2.6], [-8.8, 2.6], [-8.8, -5.4]], 0.7, '#cdb07a');
    const elephant = L.gadget({ id: 'elephant', x: -8.6, y: -6.3, at: [-8.6, -5.4, 1.35], r: 0.55, name: 'L\'éléphant', verb: 'Monter sur', icon: '🐘', dur: 14, text: 'Mille éléphants ont porté le marbre jusqu\'ici. Imagine que celui-ci porte 400 kg à chaque voyage.', ask: { q: 'Combien de voyages pour 2 000 kg ?', answer: 5, hint: '400, 800, 1 200… continue jusqu\'à 2 000.' }, ride: { dur: 14, pts: [[-8.6, -6.3, 0], ...TOUR, [-8.6, -6.3, 0]] }, landed: 'Il avance doucement, mais on voit tout de là-haut.' });
    L.anim(ELEPHANT, t => { const q = ridePos(elephant), u = gadgetU(elephant), on = GAD.ride === elephant && u > 0.05 && u < 0.95; return on ? M4.mul(M4.T(q[0], q[1], 0.02 * Math.abs(Math.sin(t * 5))), M4.RZ(q[3])) : M4.mul(M4.T(X(-8.6), Y(-5.4), 0.004 * Math.sin(t)), M4.RZ(0)); });
    for (const [x, y, c1, c2] of [[8.4, -6.2, '#db2777', '#fef3c7'], [8.4, -4.4, '#ea7317', '#fef3c7'], [8.4, -0.2, '#15803d', '#fef3c7']]) L.prop('stall', x, y, Math.PI, c1, c2);
    L.box(8.4, 1.8, 1.3, 0.6, 0.24, '#7c4a24', { top: '#a16f42' }); ['#eab308', '#dc2626', '#a16207', '#16a34a', '#ea7317'].forEach((c, k) => L.cone(7.92 + k * 0.24, 1.8, 0.1, 0.14, c, { z: 0.24, ghost: true })); const epices = L.gadget({ id: 'epices', x: 8.4, y: 1.0, at: [8.4, 1.8, 0.85], r: 0.5, name: 'Les épices', verb: 'Goûter', icon: '🌶️', dur: 2.2, text: 'Le marché aux épices. 100 g de curry coûtent 40 roupies.', ask: { q: 'Combien de roupies pour 250 g ?', answer: 100, hint: '200 g : 80 roupies. Et 50 g : la moitié de 40.' }, again: 'Atchoum ! Le poivre aussi est très frais.' }); fxRise(L, epices, 8.4, 1.8, 0.4, 12, ['#eab308', '#dc2626', '#ea7317', '#16a34a'], 0.7, { size: 0.045, spread: 0.35, rate: 0.6 });
    const volant = L.gadget({ id: 'cerfvolant', x: 8.4, y: 5.4, at: [8.4, 5.9, 0.7], r: 0.5, name: 'Le cerf-volant', verb: 'Lancer', icon: '🪁', toggle: true, dur: 1.5, text: 'Un cerf-volant en papier. Son fil est à moitié déroulé : 35 m sont dehors.', ask: { q: 'Quelle est la longueur du fil entier, en mètres ?', answer: 70, hint: '35 m, c\'est la moitié.' }, again: 'Il monte dès qu\'on lui donne du fil.' }); L.box(8.4, 5.9, 0.16, 0.16, 0.12, '#7c4a24', { top: '#a16f42' });
    L.anim([makeRotZBox(0, 0, 0, 0.34, 0.34, 0.012, Math.PI / 4, '#db2777', '#f472b6', { includeBottom: true }), makeRodPart([-0.24, 0, 0.015], [0.24, 0, 0.015], 0.008, '#fef3c7'), ...[1, 2, 3].map(k => makeBoxPart(-0.24 - k * 0.12, -0.03, 0, 0.07, 0.06, 0.012, k % 2 ? OR : '#38bdf8', k % 2 ? OR : '#38bdf8', { includeBottom: true }))], t => { const u = gadgetU(volant); return M4.mul(M4.T(X(8.4) + u * (0.5 + 0.3 * Math.sin(t * 0.9)), Y(5.9) + u * (0.9 + 0.2 * Math.cos(t * 0.7)), 0.14 + u * (2.0 + 0.2 * Math.sin(t * 1.3))), M4.RZ(0.8 + 0.3 * Math.sin(t)), M4.RY(-0.6 * u)); });
    /* cinq fleurs de lotus */
    [[-4, -6], [5, 1], [-5, 0], [3, -4], [-8, 6]].forEach(([x, y], i) => { const q = L.gadget({ id: 'lotus' + i, group: 'lotus', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les fleurs de lotus' : 'Une fleur de lotus', verb: 'Ramasser', icon: '🌷', done: 'Cinq fleurs de lotus ! On en voit une, sculptée, tout en haut de la coupole.' }); fxItem(L, q, [...Array.from({ length: 7 }, (_, k) => makeBlobPart(Math.cos(k * TAU / 7) * 0.055, Math.sin(k * TAU / 7) * 0.055, 0.045, 0.03, 0.03, 0.05, 7, 5, k % 2 ? '#f9a8d4' : '#f472b6')), makeBallPart(0, 0, 0.06, 0.03, 8, 5, '#fde68a')]); });
    /* ---------- les gens, les singes ---------- */
    L.cast(3.4, 3.6, 'Un tailleur de marbre', 'ouvrier', '« Le marbre change de couleur : rose le matin, blanc à midi, doré le soir. »'); L.cast(-6.9, -7.4, 'Un cornac', 'palefrenier', '« Mon éléphant mange 150 kg par jour. Pour une semaine : 1 050 kg ! »'); L.cast(8.4, -2.3, 'Une marchande de tissus', 'fleuriste', '« 3 m pour une tunique, 5 m pour un sari. Il m\'en faut 8 m pour les deux. »');
    L.animals('singe', 7.4, 3.4, 3, { r: 0.6, speed: 0.4 }); L.animals('perroquet', -2.4, -4.4, 2, { r: 0.8, speed: 0.6, z: 0.9 });
    L.spot(0, 3.7, 0.4, '🕌', 'Le Taj Mahal', 'Tout y est symétrique, sauf une chose : le tombeau de l\'empereur, ajouté plus tard à côté de celui de sa femme.');
    L.spawn(-0.9, -7.6, 1.57);
    for (const [x, y] of [[-9.3, -8.8], [-7.6, -9.2], [9.3, -8.9], [7.4, -8.8], [-9.4, 4.6], [-9.3, 7.4], [9.4, 7.6], [9.5, 3.4], [-9.5, 0]]) L.prop('palm', x, y);
    L.dress({ mix: [['jarre', 3], ['buisson', 2, '#5b9a4a', '#f9a8d4'], ['rocher', 1, '#d6bb85', '#c2a269']], n: 9 }); L.details({ step: 0.75, on: [PARTERRE, PARTERRE2], mix: [['fleur', 4, ['#f472b6', '#fbbf24', '#f8fafc', '#dc2626']], ['touffe', 1, ['#5b9a4a']], [null, 3, ['']]], keep: (x, y) => Math.abs(x) < 6 && y < 4 });
    return C;
  },
  quest: {
    title: 'La rose de marbre', piece: 'la rose des vents',
    intro: 'Au Taj Mahal, tout est symétrique : la gauche est le reflet de la droite. Mais une rose de marbre a disparu, avec un morceau du Compas. Retrouve qui a cassé la symétrie !',
    steps: [
      { lvl: '5e', title: 'Le guide', at: [-2, -7], who: { id: 'guide', name: 'Le guide du Taj Mahal', look: 'guide', off: [-0.4, 0.3] },
        clue: 'Le guide. Abscisse : l\'opposé de 2. Ordonnée : l\'opposé de 7.', hint: 'L\'opposé de 5, c\'est −5 : il est aussi loin de zéro, de l\'autre côté.',
        found: '« L\'axe bleu coupe tout le Taj Mahal en deux moitiés pareilles. Hier, j\'avais deux roses de marbre. Il n\'en reste qu\'une ! »', proof: [['pt', [-2, -7], '(−2 ; −7)']] },
      { lvl: '5e', title: 'De l\'autre côté', at: [5, -4],
        clue: 'La première rose était en (−5 ; −4). Trouve son symétrique par rapport à l\'axe bleu, celui des ordonnées.', hint: 'De l\'autre côté de l\'axe bleu, à la même distance et à la même hauteur.',
        trace: 'petale:#f8fafc', found: 'La deuxième rose était ici. Il ne reste qu\'un éclat de marbre, et de la poussière blanche.', quiz: { q: 'Combien d\'axes de symétrie a un carré, comme le jardin du Taj Mahal ?', opts: ['4', '2', '1', '8'], ok: 0, why: 'Deux passent par les milieux des côtés, et deux par les coins.' },
        proof: [['pt', [-5, -4], ''], ['axis', [0, -8], [0, 4]], ['seg', [-5, -4], [5, -4], 1], ['pt', [5, -4], '(5 ; −4)']] },
      { lvl: '5e', title: 'La plaque du jardin', at: [4, -5], see: 'plaque',
        clue: 'Lis la plaque. Abscisse : nombre de parterres dans un quart du jardin. Ordonnée : nombre à ajouter à 100 pour trouver le côté du socle.', hint: 'Le jardin a 16 parterres. Le socle mesure moins de 100 m : il faut ajouter un nombre négatif.',
        trace: 'pas:#e7e5e4', found: '16 ÷ 4 = 4, et 100 + (−5) = 95. Des pas couverts de poussière de marbre partent vers la ville.', proof: [['pt', [4, -5], '(4 ; −5)']] },
      { lvl: '5e', title: 'Le singe de la marchande', at: [8, -3], who: { id: 'livr', name: 'La marchande de guirlandes', look: 'fleuriste', off: [0.4, -0.3] },
        deliver: { item: { name: 'le singe de la marchande', kind: 'singe' }, spots: [[-3, 1], [3, 1], [-3, -1]], wrong: p => `« Ce n'est pas Chapati ! Ce singe-là était en (${String(p[0]).replace('-', '−')} ; ${String(p[1]).replace('-', '−')}). Le mien : l'opposé de 3, puis l'opposé de −1. »` },
        clue: 'Le singe est au symétrique de (3 ; −1) par rapport à O. Ramène-le à la marchande, en (8 ; −3).', hint: 'Par rapport à O, les deux nombres changent de signe.', found: '« Chapati ! Il a suivi un drôle de sculpteur, qui copiait tout ce qu\'il voyait. Il est monté sur la terrasse. »', proof: [['seg', [3, -1], [-3, 1], 1], ['pt', [-3, 1], 'le singe'], ['pt', [8, -3], '']] },
      { lvl: '5e', title: 'Au milieu', at: [-4, 4],
        clue: 'Le sculpteur s\'est arrêté au milieu du segment qui relie (−7 ; 2) et (−1 ; 6).', hint: 'Cherche le milieu de −7 et −1, puis le milieu de 2 et 6.',
        trace: 'craie', found: 'Un dessin à la craie : la rose, et à côté la même rose… à l\'envers. C\'est un faussaire !', proof: [['seg', [-7, 2], [-1, 6]], ['pt', [-7, 2], ''], ['pt', [-1, 6], ''], ['pt', [-4, 4], '(−4 ; 4)']] },
      { lvl: '5e', title: 'Les années du chantier', at: [-4, -7], see: 'plaque',
        clue: 'Relis la plaque. Abscisse : la durée du chantier, en années, moins 25. Ordonnée : la hauteur du Taj Mahal, en mètres, moins 80.', hint: 'De 1632 à 1653, il y a 21 ans. Les deux résultats sont négatifs.',
        trace: 'papier', found: '21 − 25 = −4, et 73 − 80 = −7. Un billet : « Rendez-vous à la place du guide… mais de l\'autre côté. »', proof: [['pt', [-4, -7], '(−4 ; −7)']] },
      { lvl: '5e', title: 'Le reflet du guide', at: [2, -7], who: { id: 'faussaire', ...THIEF('Doublon le Faussaire', '#be185d', '#fde68a'), off: [0.4, 0.3] },
        clue: 'Le voleur ! Le guide est en (−2 ; −7). Trouve son symétrique par rapport à l\'axe bleu, celui des ordonnées.', hint: 'L\'axe bleu est un miroir : l\'abscisse change de signe, l\'ordonnée reste la même.',
        found: 'Doublon le Faussaire ! « Je voulais juste une copie de la copie… Tiens, voilà la vraie rose. »', proof: [['axis', [0, -8], [0, 4]], ['seg', [-2, -7], [2, -7], 1], ['pt', [2, -7], '(2 ; −7)']] }
    ]
  }
};
