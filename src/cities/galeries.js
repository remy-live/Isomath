/* La galerie marchande — un vrai centre commercial, vu sans plafond : deux allées carrelées qui se croisent, la fontaine de l'atrium à leur croisement,
   quatre boutiques ouvertes dans les quatre coins (librairie, jouets, confiserie, sport), deux escalators et leur passerelle au bout de la grande allée.
   Repère : l'origine O est le centre de la fontaine ; 1 carreau = 5 m ; coordonnées de −7 à 7 (nombres relatifs).
   Onze manipulations : escalators, fontaine, photomaton, distributeur, cheval à pièces, piano, train électrique, panier de basket, machine à bonbons,
   échelle de la librairie, paniers à ranger. Thèmes (5e) : relatifs, symétries, pourcentages et prix soldés. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.5, col: '#f1ede4', top: '#c9c2b4' }, A = 1.5;   /* A : demi-largeur des allées */
/* les quatre boutiques : signe en x, signe en y, nom, couleur du sol */
const BOUTIQUES = [[-1, 1, 'La librairie', '#e8dcc4'], [1, 1, 'Le magasin de jouets', '#fde2e4'], [-1, -1, 'La confiserie', '#fce7f3'], [1, -1, 'Le magasin de sport', '#dbeafe']];

export default {
  id: 'galeries',
  label: 'La galerie marchande', icon: '🛍️', meta: "1 carreau = 5 m • origine à la fontaine de l'atrium", yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('galeries', { crowd: ['shopper', 'kid', 'shopper', 'phone', 'elder', 'vendeur', 'shopper', 'plain', 'kid'], half: 7, salle: true, bg: '#20242c', seed: 347, walkers: 9 });
    const X = L.X, Y = L.Y;
    /* ---------- les sols : carrelage en damier des deux allées, un sol par boutique ---------- */
    L.rect(-7, -7, 7, 7, '#e9e6df');
    for (const [sx, sy, , col] of BOUTIQUES) L.rect(sx * A, sy * A, sx * 7, sy * 7, col);
    for (let i = -14; i < 14; i++) for (let j = -3; j < 3; j++) if ((i + j) % 2 === 0) { L.rect(i * 0.5, j * 0.5, i * 0.5 + 0.5, j * 0.5 + 0.5, '#d4cfc4'); if (Math.abs(i * 0.5 + 0.25) > A) L.rect(j * 0.5, i * 0.5, j * 0.5 + 0.5, i * 0.5 + 0.5, '#d4cfc4'); }
    L.ring(0, 0, 1.15, 1.3, '#b9a98a');
    /* ---------- les murs : l'enceinte (entrée en bas), les vitrines des boutiques (une porte sur chaque allée) ---------- */
    for (const [x0, y0, x1, y1] of [[-7, -7, -1.1, -7], [1.1, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7]]) L.wall(x0, y0, x1, y1, MUR);
    for (const [sx, sy] of BOUTIQUES) for (const [a, b] of [[A, 3.4], [5, 7]]) { L.wall(sx * A, sy * a, sx * A, sy * b, { ...MUR, h: 0.34, col: '#bae6fd', top: '#7dd3fc' }); L.wall(sx * a, sy * A, sx * b, sy * A, { ...MUR, h: 0.34, col: '#bae6fd', top: '#7dd3fc' }); }
    for (const [sx, sy, name] of BOUTIQUES) L.poi(name, sx * 4.2, sy * 4.2, 0.9, `${name} : une boutique ouverte sur les deux allées, par deux portes vitrées.`);
    /* un rayonnage : une étagère pleine de marchandises, contre un mur (centre, longueur, sens) */
    const rayon = (x, y, len, horiz, cols) => {
      L.box(x, y, horiz ? len : 0.4, horiz ? 0.4 : len, 0.44, '#a8a29e', { top: '#d6d3d1' });
      const n = Math.round(len / 0.3); for (let k = 0; k < n; k++) { const d = -len / 2 + (k + 0.5) * len / n; L.box(horiz ? x + d : x, horiz ? y : y + d, 0.2, 0.2, 0.16, cols[k % cols.length], { z: 0.44, ghost: true }); }
    };
    /* ---------- l'atrium : la fontaine (son centre est l'origine), des bancs, des bacs à fleurs ---------- */
    L.prop('fountain', 0, 0, 0.72);
    const fontaine = L.gadget({ id: 'fontaine', x: 0, y: -1.25, at: [0, 0, 1.1], r: 0.55, name: 'La fontaine aux pièces', verb: 'Lancer une pièce', icon: '⛲', dur: 2.2,
      text: "La fontaine de l'atrium : son centre est l'origine du repère. Au fond de l'eau brillent 20 pièces de 5 centimes.",
      ask: { q: 'Combien de centimes y a-t-il au fond de la fontaine ?', answer: 100, hint: '20 pièces de 5 centimes.' }, again: 'Plouf ! Une pièce de plus au fond de l\'eau.' });
    fxShow(L, fontaine, [makeCylPart(0, 0, 0, 0.035, 0.008, 8, '#facc15', '#fde047', { closeBottom: true })], 0, -1.25, 0.4, u => M4.mul(M4.T(0, Math.min(1, u / 0.5) * 1.1, Math.sin(Math.min(1, u / 0.5) * Math.PI) * 0.6), M4.RX(u * 20)));
    fxSpray(L, fontaine, 0, -0.15, 0.3, 8, ['#7dd3fc', '#bae6fd'], 0.35, 0.3, { rate: 1.6 });
    for (const [x, y, a] of [[-2.6, 1.15, 0], [2.3, 1.15, 0], [1.15, 2.6, Math.PI / 2], [-1.15, -2.6, Math.PI / 2]]) L.prop('bench', x, y, a);
    for (const [x, y, c] of [[-4.4, -1.2, '#ec4899'], [4.4, 1.2, '#f59e0b'], [-1.2, 3.0, '#8b5cf6'], [1.2, -4.3, '#22c55e']]) L.prop('planter', x, y, Math.abs(x) > 2 ? 0 : Math.PI / 2, c);
    /* ---------- au bout de la grande allée : deux escalators et la passerelle ---------- */
    const EZ = 0.9;
    L.box(0, 6.5, 3.0, 0.8, 0.05, '#94a3b8', { z: EZ - 0.05, top: '#cbd5e1', ghost: true }); L.solidRect(0, 6.6, 3.0, 0.7);
    for (const s of [-1, 1]) {
      L.solidRect(s * 1.1, 5.55, 0.5, 1.5);
      for (const d of [-0.25, 0.25]) L.rod([s * 1.1 + d, 4.85, 0.3], [s * 1.1 + d, 6.1, EZ + 0.3], 0.02, '#1f2937');
      C.parts.push(makeBoxPart(X(s * 1.1) - 0.25, Y(4.8), 0, 0.5, 0.12, 0.06, '#475569', '#64748b'));
    }
    const escAt = u => {   /* on monte par l'escalator de gauche, on traverse la passerelle, on redescend par celui de droite */
      if (u < 0.08) return [-1.1, 4.5 + 0.35 * u / 0.08, 0, 1.57];
      if (u < 0.4) { const k = (u - 0.08) / 0.32; return [-1.1, 4.85 + 1.4 * k, EZ * k, 1.57]; }
      if (u < 0.6) { const k = (u - 0.4) / 0.2; return [-1.1 + 2.2 * k, 6.25, EZ, 0]; }
      if (u < 0.92) { const k = (u - 0.6) / 0.32; return [1.1, 6.25 - 1.4 * k, EZ * (1 - k), -1.57]; }
      return [1.1, 4.85 - 0.35 * (u - 0.92) / 0.08, 0, -1.57];
    };
    L.gadget({ id: 'escalator', x: -1.1, y: 4.5, at: [0, 6.5, EZ + 0.9], r: 0.5, name: "L'escalator", verb: 'Monter', icon: '🛗', dur: 9,
      text: "Deux escalators et une passerelle, au bout de la grande allée. L'escalator a 30 marches ; il en défile 2 par seconde.",
      ask: { q: 'En combien de secondes une marche va-t-elle du bas jusqu\'en haut ?', answer: 15, hint: '30 marches, 2 marches chaque seconde.' },
      ride: { dur: 9, at: u => { const q = escAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u < 0.08 || u > 0.92 || (u > 0.4 && u < 0.6) ? 0.7 : 0) }, landed: 'Un tour complet : en haut par un escalator, en bas par l\'autre.' });
    for (const s of [-1, 1]) for (let k = 0; k < 7; k++) L.anim([makeBoxPart(-0.22, -0.1, -0.03, 0.44, 0.2, 0.03, '#64748b', '#94a3b8', { includeBottom: true })], t => { const f = ((t * 0.25 * -s + k / 7) % 1 + 1) % 1; return M4.T(X(s * 1.1), Y(4.9 + 1.25 * f), 0.03 + EZ * f); });
    L.look(0, 4.4, 0.4, 'Le plan de la galerie', "Un plan de la galerie : deux allées qui se croisent à angle droit, et une boutique dans chacun des quatre coins.",
      { q: 'La galerie est un carré de 70 m de côté. Quelle est son aire, en mètres carrés ?', answer: 4900, hint: 'Aire d\'un carré : côté × côté.' });
    /* ---------- dans les allées : photomaton, distributeur, cheval à pièces, piano ---------- */
    L.box(-6.4, 1.0, 0.7, 0.8, 0.9, '#7c3aed', { top: '#6d28d9' }); L.box(-6.03, 1.0, 0.04, 0.4, 0.5, '#1f2937', { z: 0.2, ghost: true });
    const photo = L.gadget({ id: 'photomaton', x: -5.6, y: 1.0, at: [-6.4, 1.0, 1.25], r: 0.5, name: 'Le photomaton', verb: 'Se faire photographier', icon: '📸', dur: 2,
      text: 'Un photomaton violet, avec son rideau. Tarif : 4 photos pour 5 €.',
      ask: { q: 'Combien coûtent 12 photos, en euros ?', answer: 15, hint: '12 photos, c\'est 3 fois 4 photos.' }, again: 'Flash ! Quatre photos tombent dans le bac.',
      sfx: [[1800, 0.05, 'square', 0.05, 0], [1800, 0.05, 'square', 0.05, 0.5], [1800, 0.05, 'square', 0.05, 1.0], [1800, 0.05, 'square', 0.05, 1.5]] });
    fxShow(L, photo, [makeBoxPart(-0.25, -0.25, 0, 0.5, 0.5, 0.5, '#fef9c3', '#ffffff', { alpha: 0.55, includeBottom: true })], -6.0, 1.0, 0.3, u => M4.S((u * 4) % 1 < 0.3 ? 1 : 0));
    L.box(-6.5, -1.0, 0.5, 0.7, 0.85, '#dc2626', { top: '#b91c1c' }); L.box(-6.23, -1.0, 0.03, 0.5, 0.4, '#1f2937', { z: 0.35, ghost: true });
    const distri = L.gadget({ id: 'distributeur', x: -5.8, y: -1.0, at: [-6.5, -1.0, 1.2], r: 0.5, name: 'Le distributeur de boissons', verb: 'Acheter une boisson', icon: '🥤', dur: 2,
      text: 'Un distributeur rouge. La canette coûte 1,60 €. Tu glisses une pièce de 2 €.',
      ask: { q: 'Combien de centimes la machine te rend-elle ?', answer: 40, hint: '2 € = 200 centimes, 1,60 € = 160 centimes.' }, again: 'Cling ! La canette tombe, et la machine rend 40 centimes.' });
    fxShow(L, distri, [makeCylPart(0, 0, 0, 0.05, 0.13, 8, '#2563eb', '#e2e8f0', { closeBottom: true })], -6.15, -1.0, 0.1, u => M4.T(0, 0, Math.max(0, 0.6 * (1 - u * 3))));
    L.box(5.9, -0.2, 0.7, 0.4, 0.1, '#facc15', { top: '#eab308' });
    const chevalAt = u => { const k = u < 0.1 ? u / 0.1 : u > 0.9 ? (1 - u) / 0.1 : 1; return [5.9, 0.6 + (-0.2 - 0.6) * k, 0.36 * k + (k === 1 ? 0.05 * Math.sin(u * 60) : 0.2 * Math.sin(k * Math.PI)), Math.PI]; };
    const cheval = L.gadget({ id: 'cheval', x: 5.9, y: 0.6, at: [5.9, -0.2, 1.1], r: 0.5, name: 'Le cheval à pièces', verb: 'Monter dessus', icon: '🎠', dur: 6,
      text: 'Un petit cheval mécanique sur son socle jaune. Il se balance 2 minutes pour 1 €.',
      ask: { q: 'Combien de minutes se balance-t-il pour 5 € ?', answer: 10, hint: '5 fois 2 minutes.' },
      ride: { dur: 6, ease: false, at: u => { const q = chevalAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'Hue ! Deux minutes de galop pour 1 €.' });
    fxMove(L, cheval, [makeBoxPart(-0.2, -0.07, 0.12, 0.4, 0.14, 0.14, '#f8fafc', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.3, -0.05, 0.2, 0.12, 0.1, 0.2, '#f8fafc', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.38, -0.04, 0.32, 0.12, 0.08, 0.08, '#f8fafc', '#92400e', { includeBottom: true }),
      makeBoxPart(-0.02, -0.01, 0, 0.04, 0.02, 0.12, '#475569', '#475569'), makeBoxPart(-0.1, -0.075, 0.24, 0.2, 0.15, 0.03, '#dc2626', '#dc2626', { includeBottom: true })], 5.9, -0.2, 0.1, (u, t) => M4.RY(u > 0.1 && u < 0.9 ? Math.sin(t * 6) * 0.22 : 0));
    L.box(3.3, -1.05, 0.9, 0.36, 0.3, '#111827', { top: '#1f2937' }); L.box(3.3, -0.84, 0.8, 0.1, 0.03, '#f8fafc', { z: 0.26, ghost: true });
    const piano = L.gadget({ id: 'piano', x: 3.3, y: -0.45, at: [3.3, -1.05, 0.85], r: 0.5, name: 'Le piano en libre-service', verb: 'Jouer', icon: '🎹', toggle: true, dur: 0.4,
      text: 'Un piano noir en libre-service, au milieu de l\'allée. Un piano a 88 touches ; 52 sont blanches, les autres sont noires.',
      ask: { q: 'Combien de touches noires a-t-il ?', answer: 36, hint: 'Enlève les 52 touches blanches des 88 touches.' }, again: 'Quelques notes s\'envolent sous la verrière.',
      sfx: [[262, 0.2, 'triangle', 0.06, 0], [330, 0.2, 'triangle', 0.06, 0.2], [392, 0.2, 'triangle', 0.06, 0.4], [523, 0.4, 'triangle', 0.06, 0.6]] });
    fxRise(L, piano, 3.3, -1.05, 0.5, 6, ['#111827', '#7c3aed', '#2563eb'], 1.2, { size: 0.055 });
    /* ---------- la librairie (abscisses négatives, ordonnées positives) : rayonnages, échelle roulante ---------- */
    rayon(-6.65, 4.3, 4.6, false, ['#dc2626', '#2563eb', '#16a34a', '#f59e0b']); rayon(-4.3, 6.65, 4.0, true, ['#7c3aed', '#0891b2', '#f59e0b']); rayon(-5.2, 4.6, 1.6, true, ['#dc2626', '#16a34a']);
    L.box(-2.3, 6.2, 0.9, 0.4, 0.3, '#78350f', { top: '#92400e' });
    const ECH = [-5.6, 6.2];
    for (const d of [-0.12, 0.12]) L.rod([ECH[0] + d, ECH[1] - 0.35, 0], [ECH[0] + d, ECH[1] + 0.2, 0.95], 0.014, '#b45309');
    for (let k = 1; k < 7; k++) L.rod([ECH[0] - 0.12, ECH[1] - 0.35 + k * 0.08, k * 0.135], [ECH[0] + 0.12, ECH[1] - 0.35 + k * 0.08, k * 0.135], 0.01, '#b45309');
    const echAt = u => { const k = u < 0.4 ? u / 0.4 : u < 0.6 ? 1 : (1 - u) / 0.4; return [ECH[0], ECH[1] - 0.55 + 0.45 * k, 0.6 * k, 1.57]; };
    const echelle = L.gadget({ id: 'echelle', x: ECH[0], y: ECH[1] - 0.55, at: [ECH[0], 6.65, 1.3], r: 0.5, name: "L'échelle de la librairie", verb: 'Grimper', icon: '📚', dur: 5,
      text: 'Une échelle de bois, appuyée contre le grand rayonnage. Ce rayonnage a 6 étagères de 35 livres chacune.',
      ask: { q: 'Combien de livres porte ce rayonnage ?', answer: 210, hint: '6 × 35 : calcule 6 × 30, puis 6 × 5.' },
      ride: { dur: 5, ease: false, at: u => { const q = echAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'Tout en haut : « Les Éléments » d\'Euclide, treize livres en un seul.' });
    /* ---------- le magasin de jouets : le train électrique tourne sur sa table ronde ---------- */
    L.cyl(5, 5, 0.9, 0.26, '#92400e', { top: '#65a30d', n: 20 });
    rayon(6.65, 3.6, 3.2, false, ['#f472b6', '#facc15', '#38bdf8']); rayon(3.4, 6.65, 2.6, true, ['#fb923c', '#a78bfa', '#4ade80']);
    const train = L.gadget({ id: 'train', x: 3.85, y: 5, at: [5, 5, 0.9], r: 0.5, name: 'Le train électrique', verb: 'Mettre en marche', icon: '🚂', toggle: true, dur: 0.5,
      text: 'Un train électrique sur une table ronde : une locomotive rouge et deux wagons. Quand il roule, il fait un tour de table en 6 secondes.',
      ask: { q: 'Combien de tours fait-il en 1 minute ?', answer: 10, hint: 'Une minute, c\'est 60 secondes : combien de fois 6 secondes ?' }, again: 'Tchou-tchou ! Un tour en 6 secondes.' });
    L.ring(5, 5, 0.66, 0.72, '#44403c');
    let trainA = 0, trainT = 0;
    ['#dc2626', '#2563eb', '#facc15'].forEach((col, i) => L.anim([makeBoxPart(-0.09, -0.045, 0, 0.18, 0.09, i ? 0.07 : 0.1, col, col, { includeBottom: true })], t => {
      if (i === 0) { if (train.on) trainA += (t - trainT) * TAU / 6; trainT = t; }
      const a = trainA - i * 0.36; return M4.mul(M4.T(X(5) + Math.cos(a) * 0.69, Y(5) + Math.sin(a) * 0.69, 0.27), M4.RZ(a + Math.PI / 2));
    }));
    /* ---------- la confiserie : la machine à bonbons, les bocaux ---------- */
    rayon(-6.65, -4.3, 4.6, false, ['#f472b6', '#facc15', '#4ade80', '#fb923c']); rayon(-4.2, -6.65, 3.8, true, ['#c084fc', '#f87171', '#fde047']);
    L.cyl(-5.2, -2.6, 0.16, 0.34, '#dc2626', { top: '#b91c1c' }); L.put([makeBallPart(0, 0, 0.56, 0.24, 10, 6, '#bae6fd', { alpha: 0.55 }), ...Array.from({ length: 10 }, (_, k) => makeBallPart(Math.cos(k * 2.4) * 0.1, Math.sin(k * 2.4) * 0.1, 0.42 + (k % 3) * 0.07, 0.045, 6, 4, k % 5 === 0 ? '#ef4444' : ['#facc15', '#22c55e', '#3b82f6', '#f472b6'][k % 4]))], -5.2, -2.6);
    const bonbons = L.gadget({ id: 'bonbons', x: -4.55, y: -2.6, at: [-5.2, -2.6, 1.15], r: 0.5, name: 'La machine à bonbons', verb: 'Tourner la poignée', icon: '🍬', dur: 2.2,
      text: 'Une machine à bonbons : un globe de verre sur un pied rouge. Dans le globe, 1 bonbon sur 5 est rouge. La machine contient 60 bonbons.',
      ask: { q: 'Combien de bonbons rouges contient-elle ?', answer: 12, hint: 'Un cinquième de 60 : partage 60 en 5 parts égales.' }, again: 'Un bonbon roule dans la trappe.' });
    fxShow(L, bonbons, [makeBallPart(0, 0, 0, 0.05, 6, 4, '#ef4444')], -5.0, -2.6, 0.2, u => M4.T(u * 0.5, 0, Math.abs(Math.sin(u * 9)) * 0.15 * (1 - u)));
    L.box(-2.4, -6.2, 1.0, 0.4, 0.3, '#f9a8d4', { top: '#fbcfe8' });
    /* ---------- le magasin de sport : le panier de basket, les portants ---------- */
    rayon(6.65, -4.3, 4.6, false, ['#2563eb', '#f8fafc', '#dc2626']); rayon(4.6, -6.65, 3.2, true, ['#16a34a', '#f59e0b', '#0891b2']);
    L.cyl(5.6, -2.2, 0.04, 1.0, '#475569'); L.box(5.6, -2.2, 0.5, 0.04, 0.34, '#f8fafc', { z: 0.86, ghost: true });
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, b = (k + 1) / 10 * TAU; L.rod([5.6 + Math.cos(a) * 0.13, -2.37 + Math.sin(a) * 0.13, 0.9], [5.6 + Math.cos(b) * 0.13, -2.37 + Math.sin(b) * 0.13, 0.9], 0.012, '#f97316'); }
    const basket = L.gadget({ id: 'basket', x: 5.6, y: -3.6, at: [5.6, -2.3, 1.45], r: 0.5, name: 'Le panier de basket', verb: 'Tirer', icon: '🏀', dur: 2.2,
      text: 'Un panier de basket pour essayer les ballons du magasin. Ici, chaque tir réussi rapporte 3 points.',
      ask: { q: 'Combien de points rapportent 7 tirs réussis ?', answer: 21, hint: '7 fois 3 points.' }, again: 'Et hop, dans le panier : 3 points de plus !' });
    fxShow(L, basket, [makeBallPart(0, 0, 0, 0.09, 8, 6, '#f97316', { band: '#1f2937' })], 5.6, -3.6, 0.4, u => { const k = Math.min(1, u / 0.6), d = u > 0.6 ? (u - 0.6) / 0.4 : 0; return M4.T(0, 1.23 * k, 0.5 * k + 1.6 * k * (1 - k) - d * 0.8); });
    L.box(2.4, -6.2, 1.0, 0.4, 0.3, '#1e3a8a', { top: '#2563eb' });
    /* ---------- cinq paniers oubliés dans les allées ---------- */
    [[-3.4, -0.9], [0.6, 3.6], [4.6, 0.2], [-0.9, -3.6], [-2.2, 3.9]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'panier' + i, group: 'paniers', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les paniers oubliés' : 'Un panier oublié', verb: 'Ranger', icon: '🧺',
        done: 'Les cinq paniers sont rangés ! Chacun contenait 4 articles oubliés : 20 articles retournent en rayon.' });
      fxItem(L, q, [makeBoxPart(-0.09, -0.06, 0, 0.18, 0.12, 0.09, '#dc2626', '#fca5a5', { includeBottom: true }), makeRodPart([-0.07, 0, 0.09], [0.07, 0, 0.16], 0.008, '#1f2937')]);
    });
    /* ---------- les commerçants et les clients à qui parler ---------- */
    L.cast(-2.3, 5.6, 'Une lectrice', 'grandmere', "« Trois livres de poche pour le prix de deux : à 6 € le livre, tu paies 12 € au lieu de 18 €. »");
    L.cast(3.2, 5.9, 'Le vendeur de jouets', 'vendeur', "« Mon train fait le tour de la table en 6 secondes. Appuie sur le bouton, tu verras ! »");
    L.cast(-2.4, -5.6, 'Un gourmand', 'vacancier', "« Ici, les bonbons sont à 2 € les 100 g. Un sachet de 250 g ? Cela fait 5 €. »");
    L.cast(2.4, -5.6, 'Une cliente sportive', 'surfeuse', "« Tout le magasin de sport est soldé à −25 % : on enlève le quart du prix. »");
    L.cast(1.0, -5.6, "L'agent de sécurité", 'gardien', "« La galerie ouvre à 9 h 30 et ferme à 20 h : dix heures et demie d'ouverture, tous les jours. »");
    L.spot(0, 0, 1.0, '⛲', "L'atrium", "La fontaine est au croisement des deux allées : son centre est l'origine du repère, le point (0 ; 0).");
    /* ---------- Caddie, le chat chapardeur des Galeries ---------- */
    L.chase(-5, 2, 'Caddie le chapardeur', { col: '#e5e7eb', col2: '#475569', boast: 'J\'ai emprunté un bonbon ou deux à la confiserie.' });
    L.spawn(0, -6.3);
    L.dress({ on: 'tout', gap: 1.8, mix: [['ficus', 3], ['plante', 3], ['fauteuil', 2, '#f472b6'], ['poubelle', 2], ['lampadaire', 1], ['ballon', 1]], n: 14 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Soldes mouvementés à la galerie', piece: 'le crayon',
    intro: "Bienvenue dans la galerie marchande ! Deux allées se croisent à la fontaine de l'atrium : c'est l'origine du repère, et 1 carreau = 5 m. Une boutique dans chaque coin… et un voleur, le Chat des Soldes, qui a filé avec le crayon du Compas d'Or. Entre dans les boutiques, et essaie tout : escalator, piano, train électrique !",
    steps: [
      { lvl: '5e', title: "L'hôtesse d'accueil", at: [0, -5], who: { id: 'hotesse', name: "L'hôtesse d'accueil", look: 'guichetiere', off: [0.6, 0.2] },
        clue: "L'hôtesse d'accueil est dans l'allée d'entrée, au point (0 ; −5).",
        hint: "Abscisse 0 : reste sur l'axe des ordonnées, celui qui passe par la fontaine. Arrête-toi à la graduation −5.",
        found: "« Un chat a traversé toute la galerie avec un crayon doré dans la gueule ! La libraire l'a vu passer : elle est dans sa boutique, au point (−4 ; 3). »" },
      { lvl: '5e', title: 'La libraire', at: [-4, 3], who: { id: 'librairegal', name: 'La libraire', look: 'biblio', off: [-0.55, 0.4] },
        clue: "La libraire est dans sa boutique, au point (−4 ; 3) : abscisse négative, ordonnée positive.",
        hint: "Depuis la fontaine : 4 carreaux du côté des abscisses négatives, puis 3 carreaux du côté des ordonnées positives. Entre par une porte vitrée.",
        found: "« Il a sauté par-dessus mes livres ! Puis il a filé au magasin de sport : le vendeur est au symétrique de ma place, (−4 ; 3), par rapport à l'origine. »" },
      { lvl: '5e', title: 'Le vendeur de sport', at: [4, -3], who: { id: 'vendeursport', name: 'Le vendeur de sport', look: 'sportif', off: [0.5, -0.45] },
        clue: "Le vendeur de sport est au symétrique du point (−4 ; 3) par rapport à l'origine O, le centre de la fontaine.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.",
        found: "« Il s'est caché derrière les ballons, puis il est reparti ! Le chien de la confiseuse lui a couru après. » Tu es au point (4 ; −3) : l'opposé de −4 et l'opposé de 3.",
        quiz: { q: 'Ici, tout est soldé à −25 %. Un ballon coûtait 20 €. Quel est son nouveau prix ?', opts: ['15 €', '5 €', '25 €', '17,50 €'], ok: 0, why: '25 % de 20 €, c\'est le quart : 5 €. Nouveau prix : 20 − 5 = 15 €.' },
        proof: [['seg', [-4, 3], [4, -3], 1], ['pt', [0, 0], 'O'], ['pt', [-4, 3], ''], ['pt', [4, -3], 'symétrique']] },
      { lvl: '5e', title: 'Le chien de la confiseuse', at: [-3, -4], who: { id: 'livr', name: 'La patronne de la confiserie', look: 'confiseuse', off: [-0.55, 0.3] },
        deliver: { item: { name: 'le chien de la confiseuse', kind: 'dog', col: '#d6a77a', col2: '#8b5e34' }, spots: [[3, -4], [3, 4], [-3, 4]],
          wrong: p => `« Ce n'est pas Caramel ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (−3 ; −4), par rapport à l'axe des ordonnées : seule l'abscisse change de signe. »` },
        clue: "La patronne de la confiserie est au point (−3 ; −4). Son chien Caramel a couru après le voleur : il est au symétrique du point (−3 ; −4) par rapport à l'axe des ordonnées. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« Caramel ! » Il était en (3 ; −4), au magasin de sport, une étiquette déchirée coincée dans son collier. « Il aboie vers les jouets : le voleur doit y être ! »",
        proof: [['axis', [0, -7], [0, 7]], ['seg', [-3, -4], [3, -4], 1], ['pt', [-3, -4], ''], ['pt', [3, -4], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [4, 4], who: { id: 'chatsoldes', ...THIEF('Le Chat des Soldes', '#7c3aed', '#facc15'), off: [-0.45, -0.45] },
        clue: "Une étiquette déchirée : « Mon abscisse : le prix, en euros, d'un jouet de 16 € soldé à −75 %. Mon ordonnée : la moitié de 8. »",
        hint: "−75 % : on enlève les trois quarts, il reste le quart du prix. Le quart de 16 € est 4 €. Et la moitié de 8 est 4.",
        found: "Le Chat des Soldes, caché près du train électrique ! « Miaou… Il reste le quart de 16 €, soit 4 €, et la moitié de 8 fait 4 : le point (4 ; 4). Voilà le crayon. »",
        proof: [['pt', [4, 4], '(4 ; 4)']] }
    ]
  }
};
