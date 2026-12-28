/* New York — un lieu emblématique (world/monument.js) : une grande maquette du port et de Manhattan. Les rues y sont un quadrillage, et une adresse (5e Avenue, 34e Rue) y vaut des coordonnées.
   1 carreau = 150 m environ : 2 rues vers le haut, une demi-avenue vers la droite. L'abscisse des avenues : 7 (8e), 9 (7e), 11 (6e), 13 (5e), 15 (Park Avenue) ; l'ordonnée des rues : (numéro − 32) ÷ 2, donc 1 pour la 34e, 5 pour la 42e.
   Le port, lui, n'est pas à l'échelle : l'île de la Liberté est bien plus loin, et la statue bien plus petite à côté des tours. Un ferry y mène (une grille qui s'ouvre).
   Les nombres de la plaque viennent du National Park Service (nps.gov) et de l'Empire State Building (esbnyc.com). */
import { M4 } from '../core/math3d.js';
import { mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU, ridePos } from '../game/gadgets.js';
import { finalizePart, makeArcBlockPart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizY, makeCylPart, makeLathePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';
import { plaque } from '../world/monument.js';

const RUE = '#a3a8b0', TROTTOIR = '#d9d6cd', HERBE = '#83bd6a', PIERRE = '#cfc7b5', VERT = '#86c0ab', VERT2 = '#74ad99', OR = '#facc15', NOIR = '#1f2937', RIVE = 5.5;
const AVENUES = [[7, '8e Avenue'], [9, '7e Avenue'], [11, '6e Avenue'], [13, '5e Avenue'], [15, 'Park Avenue']], RUES = [34, 38, 42, 46, 50, 54, 58], rueY = n => (n - 32) / 2;
const NOMBRES = [['Statue et socle', '93 m'], ['Son socle', '47 m'], ['La statue seule', '46 m'], ['Sa tablette', '4,14 m de large'], ['Sa couronne', '7 rayons, 25 fenêtres'], ['Son escalier', '377 marches'], ['Empire State Building', '381 m'], ['Avec son antenne', '443 m'], ['Ses étages', '102'], ['Ses ascenseurs', '73']];
const BROADWAY = [[11, 1], [9, 6.2], [7, 13.5]];

/* ---------- la statue, debout sur son fort en étoile, tournée vers les petites ordonnées ---------- */
function liberte() {
  const P = [], z = 0.98, etoile = (r, q) => Array.from({ length: 22 }, (_, k) => [Math.cos(k * TAU / 22) * (k % 2 ? q : r), Math.sin(k * TAU / 22) * (k % 2 ? q : r)]);
  const F = etoile(0.98, 0.76); P.push(finalizePart([{ verts: F.map(([x, y]) => [x, y, 0.2]), color: '#c9c0ac', concave: true }, ...F.map(([x, y], i) => { const [u, v] = F[(i + 1) % 22]; return { verts: [[x, y, 0], [u, v, 0], [u, v, 0.2], [x, y, 0.2]], color: '#a89f8b' }; })]));
  const carre = (r, h, z0, col, top) => P.push(makeBoxPart(-r, -r, z0, 2 * r, 2 * r, h, col, top || col, { includeBottom: true }));
  carre(0.42, 0.08, 0.2, '#b8ae99', '#d4cbb8'); carre(0.33, 0.34, 0.28, PIERRE); carre(0.36, 0.05, 0.62, '#b8ae99', '#d4cbb8'); carre(0.27, 0.2, 0.67, PIERRE); carre(0.3, 0.05, 0.87, '#b8ae99', '#d4cbb8'); carre(0.22, 0.06, 0.92, PIERRE);
  for (const s of [-1, 1]) for (let k = -1; k <= 1; k++) P.push(makeBoxPart(k * 0.16 - 0.03, s * 0.332 - 0.006, 0.36, 0.06, 0.012, 0.18, '#6b6355', '#6b6355', { includeBottom: true }), makeBoxPart(s * 0.332 - 0.006, k * 0.16 - 0.03, 0.36, 0.012, 0.06, 0.18, '#6b6355', '#6b6355', { includeBottom: true }));
  P.push(makeLathePart(0, 0, z, [[0.2, 0], [0.185, 0.12], [0.165, 0.4], [0.15, 0.62], [0.13, 0.74]], 20, VERT, { plis: 0.13 }), makeLathePart(0, 0, z, [[0.13, 0.74], [0.145, 0.86], [0.125, 0.96], [0.06, 1.02], [0.045, 1.08]], 16, VERT, {}), makeRodPart([0.13, -0.05, z + 0.9], [-0.13, -0.09, z + 0.48], 0.035, VERT2), makeRodPart([0.13, -0.02, z + 0.88], [0.15, -0.02, z + 0.3], 0.045, VERT2));
  P.push(makeBlobPart(0, -0.005, z + 1.15, 0.07, 0.075, 0.09, 12, 8, VERT), makeBlobPart(0, 0.03, z + 1.16, 0.074, 0.07, 0.085, 10, 6, VERT2), makeConePart(0, -0.082, z + 1.13, 0.012, 0.035, 5, VERT2), makeRodPart([-0.03, -0.072, z + 1.165], [-0.012, -0.079, z + 1.165], 0.006, '#3f6b5d'), makeRodPart([0.012, -0.079, z + 1.165], [0.03, -0.072, z + 1.165], 0.006, '#3f6b5d'), makeRodPart([-0.018, -0.079, z + 1.095], [0.018, -0.079, z + 1.095], 0.005, '#3f6b5d'));
  P.push(makeCylPart(0, 0, z + 1.195, 0.084, 0.035, 14, VERT2, VERT2, { smooth: true, closeBottom: true })); for (let k = 0; k < 7; k++) { const a = Math.PI * (k + 0.5) / 7, c = Math.cos(a), s = Math.sin(a); P.push(makeRodPart([c * 0.07, -0.03, z + 1.21 + s * 0.05], [c * 0.21, -0.05, z + 1.21 + s * 0.2], 0.0095, VERT, { sides: 5 })); }
  P.push(makeBallPart(-0.13, 0, z + 0.9, 0.05, 8, 6, VERT), makeRodPart([-0.13, 0, z + 0.9], [-0.2, -0.03, z + 1.12], 0.042, VERT), makeRodPart([-0.2, -0.03, z + 1.12], [-0.185, -0.04, z + 1.36], 0.032, VERT), makeRodPart([-0.185, -0.04, z + 1.34], [-0.185, -0.04, z + 1.5], 0.018, VERT2), makeLathePart(-0.185, -0.04, z + 1.46, [[0.02, 0], [0.055, 0.03], [0.06, 0.05]], 12, VERT2), makeLathePart(-0.185, -0.04, z + 1.51, [[0.03, 0], [0.046, 0.04], [0.03, 0.1], [0, 0.16]], 10, OR));
  P.push(makeBallPart(0.13, 0, z + 0.9, 0.05, 8, 6, VERT), makeRodPart([0.13, 0, z + 0.9], [0.19, -0.05, z + 0.7], 0.04, VERT), makeRodPart([0.19, -0.05, z + 0.7], [0.13, -0.15, z + 0.66], 0.034, VERT), makeRotZBox(0.15, -0.15, z + 0.58, 0.17, 0.035, 0.26, -0.35, VERT2, VERT));
  return P;
}

/* ---------- les immeubles : des étages de murs et de vitres, un toit, parfois un réservoir ---------- */
const MURS = [['#b8694f', '#e2b9a3'], ['#c9a884', '#efe0c6'], ['#9c7a62', '#d8c3ac'], ['#d8c6a4', '#f3ead6'], ['#8d99a8', '#c7d0da'], ['#a85f4c', '#dcae98'], ['#7f97ab', '#bccbd8']];
function immeuble(x, y, w, d, h, r, reservoir) {
  const [mur, toit] = MURS[Math.floor(r() * MURS.length)], vitre = r() < 0.5 ? '#48627a' : '#5d7a91', n = Math.max(2, Math.round(h / 0.13)), e = h / n, P = [], q = 0.018;
  for (let k = 0; k < n; k++) P.push(makeBoxPart(x - w / 2, y - d / 2, k * e, w, d, e * 0.62, mur, mur), makeBoxPart(x - w / 2 + q, y - d / 2 + q, (k + 0.62) * e, w - 2 * q, d - 2 * q, e * 0.38, vitre, vitre));
  for (const p of P) for (const f of p.faces) f.noEdge = true;
  P.push(makeBoxPart(x - w / 2 - 0.012, y - d / 2 - 0.012, h, w + 0.024, d + 0.024, 0.035, mur, toit, { includeBottom: true }));
  if (reservoir) { const a = x + w * 0.16, b = y + d * 0.12; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P.push(makeRodPart([a + i * 0.045, b + j * 0.045, h + 0.035], [a + i * 0.04, b + j * 0.04, h + 0.11], 0.008, '#57534e', { sides: 4 })); P.push(makeCylPart(a, b, h + 0.11, 0.068, 0.12, 10, '#a16f42', '#a16f42', { smooth: true, closeBottom: true }), makeConePart(a, b, h + 0.23, 0.076, 0.06, 10, '#57534e', { closeBottom: true })); }
  else if (r() < 0.6) P.push(makeBoxPart(x - w * 0.3, y - d * 0.25, h + 0.035, w * 0.32, d * 0.3, 0.06, '#94a3b8', '#cbd5e1'));
  return P;
}
/* une tour de l'entre-deux-guerres : un bloc et ses lignes verticales */
function raye(x, y, w, d, z, h, col, trait, n) {
  const P = [makeBoxPart(x - w / 2, y - d / 2, z, w, d, h, col, '#e7dfce', { includeBottom: z > 0 })];
  for (let k = 0; k < n; k++) { const u = (k + 0.5) / n - 0.5; for (const s of [-1, 1]) P.push(makeBoxPart(x + u * w - 0.011, y + s * d / 2 - 0.006, z + 0.02, 0.022, 0.012, h - 0.05, trait, trait, { includeBottom: true })); if (Math.abs(u) * d < d / 2 - 0.02) for (const s of [-1, 1]) P.push(makeBoxPart(x + s * w / 2 - 0.006, y + u * d - 0.011, z + 0.02, 0.012, 0.022, h - 0.05, trait, trait, { includeBottom: true })); }
  for (const p of P.slice(1)) for (const f of p.faces) f.noEdge = true;
  return P;
}
const empire = (x, y) => [...raye(x, y, 0.62, 0.36, 0, 0.24, '#d6cbb4', '#a49a86', 9), ...raye(x, y, 0.54, 0.33, 0.24, 0.32, '#dcd2bc', '#a49a86', 8), ...raye(x, y, 0.44, 0.29, 0.56, 1.36, '#dcd2bc', '#a49a86', 6), ...raye(x, y, 0.34, 0.25, 1.92, 0.22, '#dcd2bc', '#a49a86', 5), makeBoxPart(x - 0.19, y - 0.145, 2.14, 0.38, 0.29, 0.03, '#a8b2bf', '#cbd5e1', { includeBottom: true }), makeLathePart(x, y, 2.17, [[0.1, 0], [0.095, 0.1], [0.075, 0.12], [0.07, 0.3], [0.05, 0.36], [0.018, 0.39]], 12, '#b6c0cc'), makeCylPart(x, y, 2.54, 0.014, 0.4, 6, '#e2e8f0', '#e2e8f0', { smooth: true }), makeBallPart(x, y, 2.95, 0.024, 7, 5, '#ef4444')];
function chrysler(x, y) {
  const P = [...raye(x, y, 0.5, 0.5, 0, 0.42, '#d5dbe2', '#94a3b8', 6), ...raye(x, y, 0.36, 0.36, 0.42, 1.0, '#e2e7ec', '#94a3b8', 5)];
  for (let k = 0; k < 5; k++) { const w = 0.33 - k * 0.06, z = 1.42 + k * 0.085; P.push(makeBoxPart(x - w / 2, y - w / 2, z, w, w, 0.085, '#cbd5e1', '#f1f5f9')); for (const [i, j] of [[0, -1], [-1, 0], [0, 1], [1, 0]]) P.push(makeConePart(x + i * w / 2, y + j * w / 2, z + 0.012, 0.028, 0.055, 4, '#fde68a')); }
  P.push(makeConePart(x, y, 1.845, 0.045, 0.3, 8, '#e2e8f0')); return P;
}
/* Grand Central : trois grandes baies, et l'horloge sur le toit */
function grandeGare(x, y) {
  const P = [makeBoxPart(x - 0.56, y - 0.42, 0, 1.12, 0.84, 0.44, '#e3d9c3', '#b7c4b1'), makeBoxPart(x - 0.6, y - 0.46, 0.44, 1.2, 0.92, 0.05, '#cbbfa5', '#a9b8a4', { includeBottom: true })];
  for (let k = -1; k <= 1; k++) P.push(makeBoxPart(x + k * 0.33 - 0.1, y - 0.428, 0.06, 0.2, 0.014, 0.24, '#5d7a91', '#5d7a91', { includeBottom: true }), baie(x + k * 0.33, y - 0.421, 0.3, 0.1)); for (let k = 0; k < 4; k++) P.push(makeCylPart(x - 0.495 + k * 0.33, y - 0.45, 0, 0.028, 0.44, 8, '#f3ead6', '#f3ead6', { smooth: true }));
  P.push(makeCylHorizY(x, y - 0.45, 0.62, 0.13, 0.06, 20, '#e0b040', '#e0b040', { smooth: true }), makeCylHorizY(x, y - 0.462, 0.62, 0.105, 0.05, 20, '#f8fafc', '#f8fafc', { smooth: true }), makeRodPart([x, y - 0.49, 0.62], [x + 0.045, y - 0.49, 0.66], 0.008, NOIR), makeRodPart([x, y - 0.49, 0.62], [x, y - 0.49, 0.7], 0.006, NOIR), makeBlobPart(x - 0.17, y - 0.42, 0.54, 0.07, 0.05, 0.06, 8, 5, '#d9cdb4'), makeBlobPart(x + 0.17, y - 0.42, 0.54, 0.07, 0.05, 0.06, 8, 5, '#d9cdb4'), makeBallPart(x, y - 0.43, 0.8, 0.05, 8, 6, '#d9cdb4'));
  return P;
}
/* le haut arrondi d'une baie, à plat sur une façade */
const baie = (x, y, z, r) => finalizePart([{ verts: Array.from({ length: 11 }, (_, k) => { const a = Math.PI * k / 10; return [x + Math.cos(a) * r, y - 0.007, z + Math.sin(a) * r]; }), color: '#5d7a91', concave: false }], { center: [x, y + 1, z] });
const TAXI = [makeBoxPart(-0.24, -0.11, 0.05, 0.48, 0.22, 0.09, '#facc15', '#fde047', { includeBottom: true }), makeBoxPart(-0.13, -0.095, 0.14, 0.25, 0.19, 0.08, '#475569', '#fde047'), makeBoxPart(-0.05, -0.03, 0.22, 0.06, 0.06, 0.025, '#f8fafc', '#f8fafc'), ...[[-0.15, -0.11], [0.15, -0.11], [-0.15, 0.11], [0.15, 0.11]].map(([a, b]) => makeCylHorizY(a, b, 0.05, 0.05, 0.03, 10, NOIR, '#94a3b8', { smooth: true })), ...[-0.07, 0.07].map(b => makeBallPart(0.24, b, 0.1, 0.018, 6, 4, '#fffbe6'))];
const HELICO = [makeBlobPart(0, 0, 0.17, 0.2, 0.12, 0.12, 12, 7, '#dc2626'), makeBlobPart(0.1, 0, 0.18, 0.11, 0.1, 0.09, 10, 6, '#bfe3f2'), makeRodPart([-0.15, 0, 0.2], [-0.48, 0, 0.25], 0.03, '#dc2626'), makeBoxPart(-0.52, -0.012, 0.22, 0.08, 0.024, 0.14, '#f8fafc', '#f8fafc', { includeBottom: true }), makeCylPart(0, 0, 0.28, 0.018, 0.06, 6, NOIR, NOIR), ...[-0.09, 0.09].flatMap(b => [makeRodPart([-0.16, b, 0.015], [0.18, b, 0.015], 0.012, NOIR), makeRodPart([-0.07, b, 0.015], [-0.06, b * 0.6, 0.1], 0.009, NOIR), makeRodPart([0.08, b, 0.015], [0.07, b * 0.6, 0.1], 0.009, NOIR)])];

export default {
  id: 'newyork',
  label: 'New York', icon: '🗽', meta: 'Manhattan • 1 carreau = 2 rues, 150 m environ', yaw: 0.7, pitch: 0.92, zoom: 1.5, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('newyork', { half: 8, origin: 'coin', ground: TROTTOIR, bg: '#cfe3f2', seed: 1886, walkers: 9, crowd: ['tourist', 'plain', 'phone', 'shopper', 'jogger', 'kid'] });
    const X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts), r = mulberry32(1931);
    /* ---------- le plan : le port, les avenues, les rues, Broadway en travers, Central Park ---------- */
    L.pool(0, 0, RIVE, 16, undefined, [[0.5, 1.7, 3.5, 5.5], [4.7, 10.5, RIVE, 11.5]]); L.rect(0.5, 1.7, 3.5, 5.5, HERBE); L.rect(0.5, 1.7, 3.5, 2.05, '#d6cfc0'); L.rect(3.15, 2.05, 3.5, 5.5, '#d6cfc0');
    for (const [x] of AVENUES) { if (x === 15) { L.rect(x - 0.27, 0, x + 0.27, 5.27, RUE); L.rect(x - 0.27, 6.73, x + 0.27, 16, RUE); } else L.rect(x - 0.27, 0, x + 0.27, x > 7 && x < 13 ? 13.27 : 16, RUE); }
    for (const n of RUES) L.rect(6.73, rueY(n) - 0.21, 16, rueY(n) + 0.21, RUE);
    L.path(BROADWAY, 0.36, RUE); L.rect(7.32, 13.35, 12.68, 16, HERBE);
    for (const [x] of AVENUES) for (let y = 0.25; y < (x > 7 && x < 13 ? 13 : 15.8); y += 0.5) if (Math.abs(y % 2 - 1) > 0.3 && !(x === 15 && y > 5.2 && y < 6.8)) L.rect(x - 0.015, y - 0.1, x + 0.015, y + 0.1, '#f3e8a8');
    for (const [x, name] of AVENUES) for (const y of [0.45, 6.2, 12.2]) if (!(x === 15 && y === 6.2)) C.labels.push({ name, x: X(x), y: Y(y), z: 0.1 });
    for (const n of RUES) for (const x of [6.3, 10, 14]) C.labels.push({ name: `${n}e Rue`, x: X(x), y: Y(rueY(n)), z: 0.1 });
    /* ---------- l'île de la Liberté ---------- */
    L.put(liberte(), 2.3, 3.75, -0.35); L.solidCirc(2.3, 3.75, 0.9);
    L.poi('La statue de la Liberté', 2.3, 3.75, 2.75, 'La statue de la Liberté, offerte par la France en 1886. Sa charpente est l\'œuvre de Gustave Eiffel. Sur cette maquette, l\'île a été rapprochée de la ville.', [2, 2]);
    for (const [x, y] of [[0.8, 5.2], [3.0, 5.25], [0.75, 2.35]]) { P(makeCylPart(X(x), Y(y), 0, 0.045, 0.3, 7, '#7c5a3a', '#7c5a3a', { smooth: true }), makeBallPart(X(x), Y(y), 0.46, 0.22, 9, 6, '#4f9148')); L.solidCirc(x, y, 0.12); }
    plaque(C, L, { x: 6.15, y: 1.55, name: 'La plaque', text: 'Les vrais nombres de New York. Toute l\'enquête se calcule avec eux.', rows: NOMBRES, source: 'D\'après le National Park Service et l\'Empire State Building', again: 'La plaque reste sur le quai : reviens la lire quand tu veux.' });
    /* le ferry : à quai, il relie l'île à la ville */
    L.deck(4.5, 3, 2.3, 0.8); const quai = L.gate(4.5, 3, 1.9, 0.95);
    const ferry = L.gadget({ id: 'ferry', x: 6.0, y: 3, at: [4.9, 3, 0.95], r: 0.55, name: 'Le ferry', verb: 'Appeler', icon: '⛴️', dur: 3, gate: quai, text: 'Le ferry de la Liberté. Il part toutes les 20 minutes.', ask: { q: 'Combien de ferries en 2 heures ?', answer: 6, hint: '2 heures, c\'est 120 minutes. Combien de fois 20 ?' }, again: 'Le ferry est à quai : traverse par le pont du bateau.' });
    const BAC = [makeBoxPart(-0.98, -0.42, -0.04, 1.96, 0.84, 0.05, '#f97316', '#e8d9bd', { includeBottom: true }), ...[-1, 1].flatMap(s => [makeBoxPart(-0.9, s * 0.4 - 0.025, 0.01, 1.8, 0.05, 0.2, '#f97316', '#fdba74'), makeBoxPart(-0.42, s * 0.4 - 0.03, 0.21, 0.84, 0.06, 0.16, '#fff7ed', '#fff7ed')]), ...[-0.4, 0.4].flatMap(a => [-0.4, 0.4].map(b => makeRodPart([a, b, 0.37], [a, b, 0.56], 0.014, '#7c2d12'))), makeBoxPart(-0.46, -0.45, 0.56, 0.92, 0.9, 0.03, '#f97316', '#fdba74', { includeBottom: true }), makeBoxPart(-0.12, -0.12, 0.59, 0.24, 0.24, 0.14, '#fff7ed', '#f97316'), makeCylPart(-0.26, 0, 0.59, 0.06, 0.18, 10, NOIR, '#f97316', { smooth: true })];
    L.anim(BAC, t => { const u = quai.open ? (ferry.t >= 0 ? gadgetU(ferry) : 1) : 0, e = u * u * (3 - 2 * u); return M4.T(X(4.5), Y(3 + 6.6 * (1 - e)), 0.015 * Math.sin(t * 1.7) * (1 - u)); });
    /* monter dans la couronne, allumer la flamme */
    L.gadget({ id: 'couronne', x: 2.3, y: 2.05, at: [2.3, 2.7, 1.0], r: 0.5, name: 'L\'escalier de la couronne', verb: 'Monter', icon: '👑', dur: 7, text: 'L\'escalier de la couronne : 377 marches, et 25 fenêtres pour regarder le port.', ask: { q: 'Tu as déjà monté 200 marches. Combien en reste-t-il ?', answer: 177, hint: '377 − 200.' },
      ride: { dur: 7, ease: false, at: u => { const k = u < 0.4 ? u / 0.4 : u > 0.6 ? (1 - u) / 0.4 : 1, m = Math.min(1, k * 5), h = Math.max(0, (k - 0.2) / 0.8); return [X(2.3), Y(2.05 + 1.02 * m), 2.2 * h, -1.92]; }, over: true }, landed: 'De la couronne, on voit tout le port. Le vent la fait bouger de quelques centimètres !' });
    const flamme = L.gadget({ id: 'flamme', x: 1.15, y: 2.75, at: [1.95, 3.4, 2.7], r: 0.5, name: 'La flamme', verb: 'Éclairer', icon: '🔥', toggle: true, dur: 0.8, text: 'La flamme de la statue, couverte d\'or. Elle est à 93 m du sol. La couronne a 7 rayons.', ask: { q: 'La statue seule mesure 46 m. Combien mesure son socle, en mètres ?', answer: 47, hint: '93 m en tout : 93 − 46.' }, again: 'La nuit, on la voit de très loin en mer.' });
    L.glow(2.12, 3.78, 2.55, 0.9, '255,214,90', () => gadgetU(flamme));
    /* ---------- les quartiers ---------- */
    const VIDES = [[11.2, 0, 13, 0.95], [7.95, 1.2, 8.85, 1.95], [9.35, 5.2, 10.75, 6.2], [11.3, 5.2, 12.8, 6.4], [11.2, 3.2, 12.8, 4.8], [11.2, 7.2, 12.8, 8.8], [14.2, 5.2, 16, 6.8], [8.1, 8.15, 8.75, 8.8], [13.3, 0, 13.95, 0.8]];
    for (let bx = 7; bx < 16; bx += 2) for (let by = 1; by < 16; by += 2) for (const [i, j] of [[0.66, 0.66], [1.34, 0.66], [0.66, 1.34], [1.34, 1.34]]) {
      const x = bx + i, y = by + j; if (x > 15.7 || y > 15.7 || (y > 13 && x < 13)) continue;
      if (VIDES.some(v => x + 0.3 > v[0] && x - 0.3 < v[2] && y + 0.3 > v[1] && y - 0.3 < v[3]) || L.far(BROADWAY, x, y) < 0.44) continue;
      const centre = Math.max(0, 1 - Math.hypot(x - 13, y - 7) / 6), h = 0.28 + r() * 0.34 + centre * r() * 0.75; P(...immeuble(X(x), Y(y), 0.56 + r() * 0.06, 0.56 + r() * 0.06, h, r, h < 0.75 && r() < 0.45)); L.solidRect(x, y, 0.64, 0.64);
    }
    P(...empire(X(12.55), Y(0.62))); L.solidRect(12.55, 0.62, 0.64, 0.38); L.poi('L\'Empire State Building', 12.55, 0.62, 3.0, 'L\'Empire State Building, à l\'échelle. Il a été construit en 13 mois, de 1930 à 1931.', [13, 1]);
    P(...chrysler(X(15.62), Y(5.95))); L.solidRect(15.62, 5.95, 0.52, 0.52); L.poi('Le Chrysler Building', 15.62, 5.95, 2.2, 'Le Chrysler Building et sa couronne d\'acier : 319 m. Il a été le plus haut du monde pendant onze mois, avant l\'Empire State Building.', [16, 5]);
    P(...grandeGare(X(14.72), Y(5.98))); L.solidRect(14.72, 5.98, 1.16, 0.94); L.poi('Grand Central', 14.72, 5.98, 1.0, 'Grand Central : 44 quais. C\'est la gare qui en a le plus au monde.', [14, 5]);
    /* la bibliothèque et Bryant Park */
    L.rect(11.32, 3.3, 12.1, 4.7, HERBE); L.box(12.4, 4, 0.5, 1.2, 0.34, '#e8e0cf', { top: '#c9d2c4' }); for (let k = 0; k < 6; k++) P(makeCylPart(X(12.12), Y(3.5 + k * 0.2), 0, 0.025, 0.34, 7, '#f8f3e6', '#f8f3e6', { smooth: true })); for (const [x, y] of [[11.5, 3.5], [11.5, 4.5]]) { P(makeCylPart(X(x), Y(y), 0, 0.03, 0.2, 6, '#7c5a3a', '#7c5a3a'), makeBallPart(X(x), Y(y), 0.32, 0.17, 8, 5, '#4f9148')); L.solidCirc(x, y, 0.1); }
    L.poi('La bibliothèque', 12.4, 4, 0.75, 'La grande bibliothèque de New York et ses deux lions de marbre, Patience et Courage.', [13, 4]);
    /* Times Square : les écrans, et leurs couleurs */
    P(...immeuble(X(10.32), Y(5.66), 0.7, 0.5, 0.95, r, false)); L.solidRect(10.32, 5.66, 0.72, 0.52);
    const ECRANS = [[10.12, 0.62, 0.22, 0.36], [10.48, 0.5, 0.3, 0.2], [10.48, 0.76, 0.3, 0.2], [10.12, 0.3, 0.22, 0.26], [10.48, 0.28, 0.3, 0.18]], TEINTES = ['#ec4899', '#22d3ee', '#facc15', '#a3e635', '#f97316', '#8b5cf6'];
    const ecrans = L.gadget({ id: 'ecrans', x: 10.2, y: 5, at: [10.32, 5.45, 1.3], r: 0.5, name: 'Les écrans géants', verb: 'Allumer', icon: '📺', toggle: true, dur: 0.6, text: 'Les écrans géants de Times Square. Un spectacle de Broadway commence à 20 h et dure 2 h 30.', ask: { q: 'Combien de minutes dure-t-il ?', answer: 150, hint: '2 heures, c\'est 120 minutes. Ajoute 30.' }, again: 'Rose, bleu, jaune… il fait jour même la nuit.' });
    ECRANS.forEach(([x, z, w, h], i) => { P(makeBoxPart(X(x - w / 2), Y(5.385), z, w, 0.03, h, NOIR, NOIR, { includeBottom: true })); TEINTES.forEach((col, k) => L.anim([makeBoxPart(X(x - w / 2 + 0.015), Y(5.375), z + 0.015, w - 0.03, 0.012, h - 0.03, col, col, { includeBottom: true })], t => (gadgetU(ecrans) > 0.5 && Math.floor(t * 1.6 + i * 1.7) % 6 === k ? M4.T(0, 0, 0) : M4.T(0, 0, -9)))); });
    L.poi('Times Square', 9.4, 5.6, 0.6, 'Times Square, là où Broadway croise la 7e Avenue. Ses écrans ne s\'éteignent jamais.', [9, 6]);
    /* la nacelle de l'Empire State Building, et le paratonnerre */
    const nacelle = L.gadget({ id: 'nacelle', x: 11.85, y: 0.62, at: [12.15, 0.62, 1.0], r: 0.45, name: 'La nacelle du laveur de vitres', verb: 'Monter dans', icon: '💦', dur: 8, text: 'La nacelle du laveur de vitres. Elle monte de 6 étages par minute, et l\'Empire State Building en a 102.', ask: { q: 'En combien de minutes arrive-t-elle tout en haut ?', answer: 17, hint: 'Combien de fois 6 dans 102 ? 6 × 10 = 60, il reste 42.' },
      ride: { dur: 8, ease: false, at: u => { const k = u < 0.45 ? u / 0.45 : u > 0.55 ? (1 - u) / 0.45 : 1, m = Math.min(1, k * 7), h = Math.max(0, (k - 1 / 7) * 7 / 6); return [X(11.85 + 0.25 * m), Y(0.62), 1.98 * h + 0.03 * m, 0]; }, over: true }, landed: 'Du haut de la tour, les taxis sont des points jaunes.' });
    L.anim([makeBoxPart(-0.13, -0.15, -0.02, 0.24, 0.3, 0.03, '#eab308', '#fde047', { includeBottom: true }), makeBoxPart(-0.13, -0.15, 0.01, 0.02, 0.3, 0.12, '#eab308', '#fde047'), ...[-0.14, 0.14].map(b => makeRodPart([0.09, b, 0], [0.09, b, 0.5], 0.008, '#475569'))], () => { const q = ridePos(nacelle); return M4.T(X(12.12), Y(0.62), Math.max(0.03, q[2])); });
    const foudre = L.gadget({ id: 'foudre', x: 13, y: 0.45, at: [12.55, 0.62, 2.9], r: 0.45, name: 'Le paratonnerre', verb: 'Attendre l\'orage près de', icon: '⚡', dur: 1.6, text: 'Le paratonnerre de l\'Empire State Building. La foudre y tombe en moyenne 25 fois par an.', ask: { q: 'Combien de fois en 4 ans, en moyenne ?', answer: 100, hint: '4 × 25, comme quatre pièces de 25 centimes.' }, again: 'Crac ! La tour n\'a rien : la foudre descend jusqu\'au sol par son armature d\'acier.' });
    { const z = [2.95, 3.35, 3.6, 4.05, 4.4, 5.0], d = [0, 0.16, -0.04, 0.2, 0.02, 0.16]; L.anim(z.slice(1).map((q, i) => makeRodPart([d[i], 0, z[i]], [d[i + 1], 0, q], 0.03, '#fde047', { sides: 5 })), () => { const u = gadgetU(foudre); return M4.mul(M4.T(X(12.55), Y(0.62), 0), M4.S(u > 0.1 && u < 0.7 && Math.sin(u * 60) > -0.2 ? 1 : 0.001)); }); L.glow(12.55, 0.62, 2.95, 1.6, '253,224,71', () => { const u = gadgetU(foudre); return u > 0.1 && u < 0.7 ? 1 : 0; }); }
    /* le taxi jaune */
    const TOUR = [[13, 3, 0], [13, 3.3, 0.12], [13, 9, 0.12], [11, 9, 0.12], [11, 3, 0.12], [12.7, 3, 0.12], [13, 3, 0]];
    const taxi = L.gadget({ id: 'taxi', x: 13, y: 3, at: [13, 2.55, 0.6], r: 0.5, name: 'Le taxi jaune', verb: 'Prendre', icon: '🚕', dur: 9, text: 'Un taxi jaune. Celui-ci demande 3 dollars au départ, puis 2 dollars par kilomètre.', ask: { q: 'Combien de dollars pour 5 kilomètres ?', answer: 13, hint: '5 kilomètres à 2 dollars, puis ajoute les 3 dollars du départ.' }, ride: { pts: TOUR, dur: 9 }, landed: 'Quatre virages à angle droit, et te voilà revenu au point de départ : un rectangle !' });
    L.anim(TAXI, () => { const q = ridePos(taxi); return taxi.t >= 0 ? M4.mul(M4.T(q[0], q[1], 0), M4.RZ(q[3])) : M4.mul(M4.T(X(13), Y(2.55), 0), M4.RZ(Math.PI / 2)); });
    /* les bretzels */
    L.box(8.4, 1.6, 0.6, 0.3, 0.3, '#2563eb', { top: '#cbd5e1' }); for (const a of [-0.2, 0.2]) P(makeCylHorizY(X(8.4 + a), Y(1.42), 0.07, 0.07, 0.03, 12, NOIR, '#94a3b8', { smooth: true })); L.rod([8.4, 1.6, 0.3], [8.4, 1.6, 0.72], 0.012, '#94a3b8'); P(makeConePart(X(8.4), Y(1.6), 0.68, 0.34, 0.14, 8, '#facc15'));
    const BRETZEL = [...Array.from({ length: 9 }, (_, k) => { const f = u => { const a = -0.4 + u * (Math.PI + 0.8); return [Math.cos(a) * 0.09, 0, 0.1 + Math.sin(a) * 0.07]; }; return makeRodPart(f(k / 9), f((k + 1) / 9), 0.016, '#a16207'); }), makeRodPart([0.083, 0, 0.073], [-0.04, 0.012, 0.03], 0.016, '#a16207'), makeRodPart([-0.083, 0, 0.073], [0.04, -0.012, 0.03], 0.016, '#a16207')];
    const bretzels = L.gadget({ id: 'bretzels', x: 8.4, y: 1.0, at: [8.4, 1.6, 0.95], r: 0.5, name: 'Les bretzels', verb: 'Acheter', icon: '🥨', dur: 2, text: 'Le marchand de bretzels. Un bretzel coûte 4 dollars.', ask: { q: 'Combien de bretzels peux-tu acheter avec 30 dollars ?', answer: 7, hint: '7 × 4 = 28, et 8 × 4 = 32 : c\'est trop.' }, again: 'Il est encore chaud, avec de gros grains de sel.' });
    fxMove(L, bretzels, BRETZEL, 8.4, 1.5, 0.3, u => M4.mul(M4.T(0, 0, 0.35 * Math.sin(u * Math.PI)), M4.RZ(u * 2 * TAU), M4.S(1.5)));
    /* le piano géant du magasin de jouets */
    L.box(12, 6.0, 1.3, 0.06, 0.5, '#dc2626', { top: '#dc2626' }); L.rect(11.4, 5.42, 12.6, 5.92, '#1f2937'); const TOUCHES = [];
    for (let k = 0; k < 8; k++) { P(makeBoxPart(X(11.42 + k * 0.147), Y(5.44), 0, 0.137, 0.46, 0.012, '#f8fafc', '#f8fafc')); TOUCHES.push(11.4885 + k * 0.147); if (![2, 6, 7].includes(k)) P(makeBoxPart(X(11.42 + (k + 1) * 0.147 - 0.045), Y(5.62), 0.012, 0.08, 0.28, 0.02, '#111827', '#111827')); }
    const piano = L.gadget({ id: 'piano', x: 12, y: 5.0, at: [12, 5.7, 0.75], r: 0.5, name: 'Le piano géant', verb: 'Sauter sur', icon: '🎹', dur: 4, text: 'Le piano géant du magasin de jouets : on en joue avec les pieds. Il a 8 touches blanches et 5 touches noires.', ask: { q: 'Tu sautes 3 fois sur chacune de ses touches. Combien de sauts en tout ?', answer: 39, hint: '8 + 5 touches, puis fois 3.' },
      ride: { dur: 4, ease: false, at: u => { const m = Math.min(1, u / 0.12, (1 - u) / 0.12), s = Math.max(0, Math.min(1, (u - 0.12) / 0.76)) * 8, x = 11.49 + Math.min(7, Math.max(0, s - 0.5)) * 0.147; return [X(12 + (x - 12) * m), Y(5.0 + 0.6 * m), 0.16 * Math.abs(Math.sin(s * Math.PI)) * m, Math.PI / 2]; } }, landed: 'Do, ré, mi, fa, sol, la, si, do !' });
    TOUCHES.forEach((x, k) => L.anim([makeBoxPart(-0.066, -0.225, 0, 0.132, 0.45, 0.01, TEINTES[k % 6], TEINTES[k % 6], { includeBottom: true })], () => { const u = gadgetU(piano), s = (u - 0.12) / 0.76 * 8; return u > 0.12 && u < 0.88 && Math.round(s - 0.5) === k ? M4.T(X(x), Y(5.67), 0.013) : M4.T(0, 0, -9); }));
    /* la patinoire du Rockefeller Center */
    P(...raye(X(12), Y(8.45), 1.0, 0.3, 0, 1.55, '#d9d2c0', '#a8a08d', 12), ...raye(X(12), Y(8.45), 0.7, 0.26, 1.55, 0.2, '#d9d2c0', '#a8a08d', 8)); L.solidRect(12, 8.45, 1.02, 0.32); L.rect(11.42, 7.42, 12.58, 8.12, '#e2f3fb'); L.fence([[11.38, 7.38], [11.38, 8.16], [12.62, 8.16], [12.62, 7.38]], { h: 0.12, col: '#c2410c', step: 0.3 }); L.fence([[11.38, 7.38], [11.8, 7.38]], { h: 0.12, col: '#c2410c', step: 0.2 }); L.fence([[12.2, 7.38], [12.62, 7.38]], { h: 0.12, col: '#c2410c', step: 0.2 }); P(makeBlobPart(X(12), Y(8.23), 0.2, 0.1, 0.05, 0.07, 10, 6, '#e0b040'), makeRodPart([X(12), Y(8.23), 0.22], [X(12.08), Y(8.2), 0.36], 0.02, '#e0b040'), makeArcBlockPart(X(12), Y(8.23), 0.1, 0.13, 0, TAU / 2, 0.12, 0.02, '#e0b040', '#facc15'));
    L.gadget({ id: 'patinoire', x: 12, y: 7.0, at: [12, 7.75, 0.6], r: 0.5, name: 'La patinoire', verb: 'Patiner sur', icon: '⛸️', dur: 8, text: 'La patinoire du Rockefeller Center : un rectangle de 37 m sur 18 m.', ask: { q: 'Quel est son périmètre, en mètres ?', answer: 110, hint: 'Longueur + largeur, puis le double : 37 + 18 = 55.' },
      ride: { dur: 8, ease: false, at: u => { const m = Math.min(1, u / 0.12, (1 - u) / 0.12), a = -Math.PI / 2 + Math.max(0, Math.min(1, (u - 0.12) / 0.76)) * 3 * TAU, q = m < 1 ? 0 : 1; return [X(12 + Math.cos(a) * 0.4), Y(7.0 + (7.77 + Math.sin(a) * 0.22 - 7.0) * m), 0, q ? Math.atan2(Math.cos(a) * 0.22, -Math.sin(a) * 0.4) : Math.PI / 2 * (u < 0.5 ? 1 : -1)]; } }, landed: 'Trois tours sans tomber. Bravo !' });
    L.poi('Le Rockefeller Center', 12, 8.45, 1.9, 'Le Rockefeller Center. À Noël, on y dresse un sapin de plus de 20 mètres.', [12, 9]);
    /* le métro */
    L.box(8.42, 8.48, 0.5, 0.36, 0.006, '#0f172a', { z: 0.004, ghost: true }); for (let k = 0; k < 4; k++) L.box(8.24 + k * 0.1, 8.48, 0.09, 0.32, 0.012, '#94a3b8', { z: 0.012 + 0.0, ghost: true }); L.solidRect(8.42, 8.5, 0.5, 0.34); for (const y of [8.3, 8.68]) L.rod([8.16, y, 0.18], [8.68, y, 0.18], 0.013, '#15803d'); for (const [x, y] of [[8.16, 8.3], [8.68, 8.3], [8.16, 8.68], [8.68, 8.68]]) L.rod([x, y, 0], [x, y, 0.32], 0.013, '#15803d'); for (const x of [8.16, 8.68]) P(makeBallPart(X(x), Y(8.3), 0.36, 0.05, 9, 6, '#22c55e'));
    const metro = L.gadget({ id: 'metro', x: 8.4, y: 9.0, at: [8.42, 8.5, 0.65], r: 0.5, name: 'La bouche de métro', verb: 'Écouter', icon: '🚇', dur: 2.4, text: 'La bouche de métro. Ici, une rame passe toutes les 6 minutes, jour et nuit.', ask: { q: 'Combien de rames en une heure ?', answer: 10, hint: '60 minutes : combien de fois 6 ?' }, again: 'Le sol tremble : en voilà une !' });
    fxRise(L, metro, 8.42, 8.5, 0.1, 9, ['#e2e8f0', '#cbd5e1'], 0.7, { size: 0.09, spread: 0.2, rate: 0.6 });
    /* l'horloge de Grand Central */
    const horloge = L.gadget({ id: 'horloge', x: 14.4, y: 5.0, at: [14.72, 5.53, 1.05], r: 0.5, name: 'L\'horloge de la gare', verb: 'Régler sa montre sur', icon: '🕐', dur: 2, text: 'L\'horloge de Grand Central. Quand il est midi à Paris, il est 6 h du matin à New York.', ask: [{ q: 'Il est 20 h à Paris. Quelle heure est-il à New York ?', answer: 14, hint: '6 heures de moins : 20 − 6.' }, { q: 'Il est 9 h à New York. Quelle heure est-il à Paris ?', answer: 15, hint: 'Cette fois, 6 heures de plus.' }], again: 'Ding, dong ! Quatre coups.' });
    fxSpray(L, horloge, 14.72, 5.5, 0.75, 9, ['#fde68a', '#ffffff'], 0.4, 0.3, { size: 0.03 });
    /* l'hélicoptère, sur son quai */
    L.rect(4.7, 10.5, RIVE, 11.5, '#94a3b8'); L.disc(5.1, 11, 0.36, '#fde047'); L.disc(5.1, 11, 0.3, '#64748b');
    const helico = L.gadget({ id: 'helico', x: 6.0, y: 11, at: [5.1, 11, 0.85], r: 0.5, name: 'L\'hélicoptère', verb: 'S\'envoler dans', icon: '🚁', dur: 12, text: 'L\'hélicoptère fait le tour de Manhattan. Il vole à 180 kilomètres par heure.', ask: { q: 'Combien de kilomètres parcourt-il en une minute ?', answer: 3, hint: 'Une heure, c\'est 60 minutes. Combien de fois 60 dans 180 ?' },
      ride: { dur: 12, ease: false, pose: 'fly', at: u => { const m = Math.min(1, u / 0.08, (1 - u) / 0.08), v = Math.max(0, Math.min(1, (u - 0.08) / 0.84)), a = Math.PI + v * TAU, h = Math.min(1, v / 0.16, (1 - v) / 0.16), s = h * h * (3 - 2 * h), cx = 9.6, cy = 11 - 4.6 * Math.sin(Math.PI * v), rx = 4.5; const px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * 1.2, x = 6 + (5.1 - 6) * m, d = 1e-3, v2 = Math.min(1, v + d), a2 = Math.PI + v2 * TAU, qx = cx + Math.cos(a2) * rx, qy = 11 - 4.6 * Math.sin(Math.PI * v2) + Math.sin(a2) * 1.2; return m < 1 ? [X(x), Y(11), 0.1 * m, Math.PI * (u < 0.5 ? 1 : 0)] : [X(px), Y(py), 0.1 + 3.3 * s, Math.atan2(qy - py, qx - px)]; } }, landed: 'Vu du ciel, Manhattan est une feuille de papier quadrillé !' });
    const auQuai = () => M4.T(X(5.1), Y(11), 0.02), enVol = () => { const u = gadgetU(helico), q = ridePos(helico); return u > 0.08 && u < 0.92 ? M4.mul(M4.T(q[0], q[1], q[2] - 0.08), M4.RZ(q[3])) : auQuai(); };
    L.anim(HELICO, enVol); L.anim([makeRotZBox(0, 0, 0.335, 0.9, 0.035, 0.008, 0, NOIR, NOIR), makeRotZBox(0, 0, 0.335, 0.9, 0.035, 0.008, Math.PI / 2, NOIR, NOIR)], t => M4.mul(enVol(), M4.RZ(t * (helico.t >= 0 ? 26 : 0.6))));
    /* le porte-avions devenu musée */
    { const [px, py] = [3.9, 7.2]; L.put([makeBlobPart(0, 0, 0.02, 1.02, 0.2, 0.16, 18, 6, '#94a3b8'), makeBoxPart(-1.0, -0.22, 0.16, 2.0, 0.44, 0.05, '#64748b', '#7c8896', { includeBottom: true }), makeBoxPart(-0.15, 0.1, 0.21, 0.36, 0.11, 0.2, '#94a3b8', '#cbd5e1'), makeCylPart(0.02, 0.15, 0.41, 0.012, 0.22, 5, '#475569', '#475569'), ...[-0.75, -0.4, 0.45, 0.75].flatMap(a => [makeBlobPart(a, -0.06, 0.25, 0.11, 0.022, 0.022, 8, 4, '#e2e8f0'), makeBoxPart(a - 0.03, -0.17, 0.245, 0.05, 0.22, 0.01, '#cbd5e1', '#e2e8f0', { includeBottom: true })])], px, py, 0); L.poi('L\'Intrepid', px, py, 0.7, 'L\'Intrepid, un porte-avions devenu musée. Il est amarré tout près de la 46e Rue.', [6, 7]); }
    /* ---------- Central Park ---------- */
    L.path([[7.4, 13.9], [9.4, 13.8], [10, 14], [12.6, 14.6]], 0.26, '#e6d9bb'); L.path([[10, 14], [10.9, 15.8]], 0.26, '#e6d9bb'); L.pond(9, 15.0, 0.95, 0.55);
    const BARQUE = [[9, 14.1, 0], [9, 14.65, 0.03], [9.55, 15.0, 0.03], [9, 15.3, 0.03], [8.45, 15.0, 0.03], [9, 14.65, 0.03], [9, 14.1, 0]];
    const barque = L.gadget({ id: 'barque', x: 9, y: 14.1, at: [9, 15, 0.6], r: 0.5, name: 'La barque de Central Park', verb: 'Ramer dans', icon: '🛶', dur: 8, text: 'La barque de Central Park. Le parc est un rectangle de 4 km sur 800 m.', ask: { q: 'Combien de mètres mesure son plus grand côté ?', answer: 4000, hint: 'Un kilomètre, c\'est 1 000 mètres.' }, ride: { pts: BARQUE, dur: 8 }, landed: 'Un petit tour sur l\'eau, au milieu des gratte-ciel.' });
    L.anim([makeBlobPart(0, 0, 0.01, 0.24, 0.1, 0.07, 12, 5, '#9a5b2b'), makeBoxPart(-0.15, -0.06, 0.04, 0.3, 0.12, 0.012, '#d6a56a', '#e3b87f', { includeBottom: true }), makeRodPart([0, 0.08, 0.08], [0.05, 0.27, 0.0], 0.008, '#e3b87f'), makeRodPart([0, -0.08, 0.08], [0.05, -0.27, 0.0], 0.008, '#e3b87f')], t => { const u = gadgetU(barque), q = ridePos(barque); return u > 0.12 && u < 0.88 ? M4.mul(M4.T(q[0], q[1], 0), M4.RZ(q[3])) : M4.T(X(9), Y(14.72), 0.008 * Math.sin(t * 1.6)); });
    const arbre = (x, y, s) => { P(makeCylPart(X(x), Y(y), 0, 0.04 * s, 0.26 * s, 7, '#7c5a3a', '#7c5a3a', { smooth: true }), makeBallPart(X(x), Y(y), 0.44 * s, 0.22 * s, 9, 6, r() < 0.5 ? '#4f9148' : '#5fa552')); L.solidCirc(x, y, 0.1 * s); };
    for (const [x, y] of [[7.6, 14.5], [7.7, 15.5], [8.2, 14.3], [10.5, 15.3], [11.6, 13.7], [12.4, 13.7], [11.5, 15.0], [12.3, 15.4], [11.6, 15.7], [10.2, 15.7], [6.35, 5.5], [6.35, 6.4], [6.35, 8.4], [6.35, 9.3], [6.35, 12.6], [6.35, 14.2], [6.35, 15.4], [6.4, 0.4]]) arbre(x, y, 0.9 + r() * 0.25);
    L.poi('Central Park', 11.2, 14.7, 0.6, 'Central Park : 341 hectares de prés, de lacs et de bois, au beau milieu de la ville.', [11, 15]);
    /* ---------- à ramasser : cinq pommes (« la Grosse Pomme » est le surnom de la ville) ---------- */
    [[7, 3], [11, 5], [15, 9], [9, 13], [13, 13]].forEach(([x, y], i) => { const q = L.gadget({ id: 'pomme' + i, group: 'pommes', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les grosses pommes' : 'Une grosse pomme', verb: 'Ramasser', icon: '🍎', done: 'Cinq pommes ! « La Grosse Pomme », c\'est le surnom de New York.' }); fxItem(L, q, [makeBlobPart(0, 0, 0.09, 0.1, 0.1, 0.09, 12, 8, '#dc2626'), makeRodPart([0, 0, 0.17], [0.015, 0, 0.23], 0.009, '#7c5a3a'), makeBlobPart(0.045, 0, 0.215, 0.04, 0.018, 0.012, 8, 4, '#22c55e')]); });
    /* ---------- le port : un voilier, un paquebot au loin, des mouettes ---------- */
    L.anim([makeBlobPart(0, 0, 0.01, 0.28, 0.09, 0.07, 12, 5, '#f8fafc'), makeRodPart([0, 0, 0.05], [0, 0, 0.7], 0.012, '#7c5a3a'), finalizePart([{ verts: [[0.02, 0, 0.1], [0.02, 0, 0.68], [-0.24, 0, 0.12]], color: '#f97316', doubleSided: true }]), finalizePart([{ verts: [[0.04, 0, 0.14], [0.04, 0, 0.6], [0.24, 0, 0.12]], color: '#fff7ed', doubleSided: true }])], t => { const a = t * 0.09; return M4.mul(M4.T(X(2.4 + 1.2 * Math.cos(a)), Y(12.6 + 2.0 * Math.sin(a)), 0.012 * Math.sin(t * 1.9)), M4.RZ(Math.atan2(2.0 * Math.cos(a), -1.2 * Math.sin(a)))); });
    for (let k = 0; k < 5; k++) L.anim([makeBlobPart(0, 0, 0, 0.06, 0.022, 0.02, 7, 4, '#ffffff'), makeBoxPart(-0.02, -0.12, 0.005, 0.045, 0.24, 0.006, '#f1f5f9', '#ffffff', { includeBottom: true })], t => { const a = t * (0.35 + k * 0.03) + k * 1.3; return M4.mul(M4.T(X(2.6 + Math.cos(a) * (1.4 + k * 0.2)), Y(5.4 + Math.sin(a) * (2 + k * 0.3)), 1.5 + 0.25 * k + 0.1 * Math.sin(t * 2 + k)), M4.RZ(a + Math.PI / 2)); });
    /* ---------- les gens ---------- */
    L.cast(10.6, 7.0, 'Une danseuse', 'acrobate', '« Le spectacle fait 8 représentations par semaine. En 4 semaines, je danse 32 fois ! »');
    L.cast(6.2, 7.6, 'Un pompier', 'pompier', '« Ma caserne est au coin de la 8e Avenue et de la 48e Rue. Avec deux nombres, on trouve n\'importe quelle adresse. »');
    L.cast(12.6, 14.1, 'Un joueur d\'échecs', 'grandpere', '« Un échiquier a 8 lignes de 8 cases. Combien de cases ? 64 ! »');
    L.cast(3.3, 2.4, 'Une gardienne du parc', 'garde', '« L\'index de la statue mesure 2,44 m : plus grand que toi et moi. »');
    L.cast(15.0, 10.3, 'Un livreur à vélo', 'sportif', '« 20 rues, ça fait un mile : environ 1 600 m. Une rue, c\'est donc 80 m. »');
    L.spot(6.5, 2.2, 0.8, '🗽', 'New York', 'Ici, presque toutes les rues se croisent à angle droit. On dit « 5e Avenue, 34e Rue », comme on dit « abscisse 13, ordonnée 1 ».');
    L.spawn(6.4, 2.3, -2.2);
    L.dress({ mix: [['lampadaire', 3], ['plante', 2, '#4f9148', '#8a8578'], ['poubelle', 2, '#15803d'], ['massif', 1]], n: 14, keep: x => x > 5.8, gap: 1.6 });
    return C;
  },
  quest: {
    title: 'Le voleur au bretzel', piece: 'le ressort du Compas',
    intro: 'Le ressort du Compas d\'Or a traversé l\'océan ! À New York, les rues forment un immense quadrillage.',
    steps: [
      { lvl: '6e', title: 'La capitaine du ferry', at: [6, 4], who: { id: 'capitaineny', name: 'La capitaine du ferry', look: 'capitaine', off: [0.4, 0.35] },
        clue: 'La capitaine du ferry t\'attend sur le quai, au point (6 ; 4).',
        hint: 'Abscisse 6, ordonnée 4 : au bord de l\'eau, juste au-dessus du ferry.',
        found: '« Un passager louche est allé sur l\'île. Lis la plaque du quai : elle te servira. Puis appelle mon ferry ! »' },
      { lvl: '6e', title: 'L\'île de la Liberté', at: [1, 4], see: 'plaque',
        clue: 'Prends le ferry. Abscisse : combien de mètres le socle a-t-il de plus que la statue seule ? Ordonnée : la largeur de la tablette, arrondie au mètre.',
        hint: 'Lis les deux hauteurs sur la plaque, et soustrais. Pour arrondir 4,14 m : est-ce plus près de 4 m ou de 5 m ?',
        trace: 'miettes', found: 'Des miettes de bretzel, encore tièdes. Le voleur a goûté ici, puis il est retourné en ville.',
        proof: [['pt', [1, 4], '(1 ; 4)']],
        quiz: { q: 'La couronne a 25 fenêtres. Cinq visiteurs regardent par chaque fenêtre. Combien de visiteurs en tout ?', opts: ['30', '100', '125', '255'], ok: 2, why: '25 × 5 = 125.' } },
      { lvl: '6e', title: 'Une adresse', at: [13, 1], who: { id: 'liftierny', name: 'Le liftier de l\'Empire State Building', look: 'liftier', off: [0.4, 0.35] },
        clue: 'Va au coin de la 5e Avenue et de la 34e Rue.',
        hint: 'Cherche les deux noms sur les chaussées : l\'avenue monte, la rue traverse. Elles se croisent au pied de la plus haute tour.',
        found: '« Il a voulu cacher le ressort tout en haut. Mais la foudre est tombée sur l\'antenne, et il s\'est sauvé ! »',
        quiz: { q: 'La tour mesure 381 m, et 443 m avec l\'antenne. Combien mesure l\'antenne ?', opts: ['52 m', '62 m', '72 m', '824 m'], ok: 1, why: '443 − 381 = 62. On vérifie : 381 + 62 = 443.' },
        proof: [['axis', [13, 0], [13, 16]], ['axis', [6.7, 1], [16, 1]], ['pt', [13, 1], 'le coin']] },
      { lvl: '6e', title: 'Times Square', at: [9, 5], who: { id: 'chanteuseny', name: 'La chanteuse de Broadway', look: 'chanteuse', off: [-0.45, 0.3] },
        clue: 'Va sur la 7e Avenue, 8 rues plus haut que la 34e Rue. 1 carreau = 2 rues.',
        hint: 'Trouve d\'abord le coin de la 7e Avenue et de la 34e Rue. Puis monte : 8 rues, à 2 rues par carreau, combien de carreaux ?',
        found: '« Il m\'a demandé une pomme pour aller avec son bretzel ! Il a aussi fait peur au chien d\'un taxi. »',
        proof: [['pt', [9, 1], 'la 34e Rue'], ['vec', [9, 1], [9, 5]], ['pt', [9, 5], 'la 42e Rue']] },
      { lvl: '6e', title: 'Le chien du taxi', at: [13, 9], see: 'plaque', who: { id: 'livr', name: 'Le chauffeur de taxi', look: 'taxi', off: [0.45, 0.4] },
        deliver: { item: { name: 'le chien du taxi', kind: 'dog', col: '#fde047', col2: '#1f2937' }, spots: [[7, 11], [11, 7], [7, 7]],
          wrong: p => `« Ce n'est pas Dollar ! Ce chien-là était en (${p[0]} ; ${p[1]}). La couronne a 7 rayons, et 73 − 62 = 11. »` },
        clue: 'Le chien. Abscisse : combien de rayons a la couronne ? Ordonnée : 73 ascenseurs, 62 occupés, combien de libres ? Ramène-le en (13 ; 9).',
        hint: 'Les rayons de la couronne sont sur la plaque. Pour les ascenseurs libres : 73 − 62.',
        found: '« Dollar ! Merci. Ton voleur est parti vers les arbres, avec un sac plein de bretzels. »',
        proof: [['pt', [7, 11], 'Dollar'], ['pt', [13, 9], '']] },
      { lvl: '6e', title: 'Dans Central Park', at: [10, 14], who: { id: 'bretzel', ...THIEF('Tony Bretzel', '#a16207', '#fef3c7'), off: [0.35, 0.35] },
        clue: '1 carreau = 150 m. Abscisse : 1 500 m. Ordonnée : 2 100 m.',
        hint: 'Combien de fois 150 dans 1 500 ? Et dans 2 100 ? 150 × 10 = 1 500, et 150 × 4 = 600.',
        found: 'Tony Bretzel ! « Avec ce ressort, mes bretzels auraient sauté tout seuls… Bon, tiens. »',
        proof: [['pt', [10, 14], '(10 ; 14)']] }
    ]
  }
};
