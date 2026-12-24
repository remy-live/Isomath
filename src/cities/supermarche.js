/* Le supermarché — un vrai intérieur, vu sans plafond : les caisses, cinq gondoles, les fruits et légumes, la poissonnerie, le rayon frais, la boulangerie
   et la réserve. Repère : l'origine O est au milieu du magasin ; 1 carreau = 4 m ; coordonnées de −7 à 7
   (4e : pourcentages, proportionnalité, expressions littérales, nombres relatifs).
   Neuf manipulations : le caddie (le tour des gondoles), le transpalette (deux où l'on est emmené), la balance, la caisse, la promo « −20 % »,
   l'offre « 3 pour 2 », le four de la boulangerie, le congélateur, la pyramide de conserves ; et les jetons de caddie à ramasser.
   Et aussi : la poursuite de Ticket le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f1f5f9', top: '#94a3b8' }, CARRELAGE = '#eef1f4', METAL = '#cbd5e1', METAL2 = '#94a3b8';
const PRODUITS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#f472b6', '#facc15'];
const TOURNEE = [[-5.5, -2.5], [4.4, -2.5], [4.4, 3.65], [-5.5, 3.65], [-5.5, -2.5]];   /* le tour des gondoles, en caddie */

export default {
  id: 'supermarche',
  label: 'Le supermarché', icon: '🛒', meta: '1 carreau = 4 m • origine au milieu du magasin', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('supermarche', { half: 7, salle: true, bg: '#1e293b', seed: 601, walkers: 8, crowd: ['shopper', 'shopper', 'kid', 'elder', 'caissiere', 'shopper', 'vendeur', 'shopper'] });
    const X = L.X, Y = L.Y;
    /* une gondole le long des ordonnées : un meuble de métal, trois étages de produits de chaque côté */
    const gondole = (x, y0, y1) => { L.box(x, (y0 + y1) / 2, 0.3, y1 - y0, 0.8, METAL, { top: METAL2 });
      /* sur le dessus : une rangée de bouteilles, de bocaux et de melons */
      for (let y = y0 + 0.2, k = Math.round(x * 3); y < y1 - 0.15; y += 0.24, k++) { const c = PRODUITS[k % PRODUITS.length];
        if (k % 3 === 0) C.parts.push(makeCylPart(X(x), Y(y), 0.8, 0.04, 0.11, 7, c, c, { smooth: true }), makeCylPart(X(x), Y(y), 0.91, 0.016, 0.05, 6, c, '#f8fafc', { smooth: true }));
        else if (k % 3 === 1) C.parts.push(makeCylPart(X(x), Y(y), 0.8, 0.055, 0.08, 8, '#e0f2fe', c, { smooth: true }));
        else C.parts.push(makeBallPart(X(x), Y(y), 0.86, 0.06, 7, 4, c)); } for (const s of [-1, 1]) for (const z of [0.07, 0.31, 0.55]) L.box(x + s * 0.19, (y0 + y1) / 2, 0.09, y1 - y0 - 0.06, 0.014, METAL2, { z, ghost: true });   /* trois étagères de chaque côté */
      for (let y = y0 + 0.14, k = 0; y < y1 - 0.1; y += 0.28, k++) for (const s of [-1, 1]) for (const z of [0.084, 0.324, 0.564]) {   /* sur chacune : boîtes de conserve, bouteilles, fruits */
        const c = PRODUITS[(k * 3 + Math.round(z * 10) + (s > 0 ? 2 : 0) + Math.round(x)) % PRODUITS.length], sorte = (k + Math.round(z * 10)) % 3, px = X(x + s * 0.195);
        for (const dy of [-0.07, 0.07]) C.parts.push(sorte === 0 ? makeCylPart(px, Y(y + dy), z, 0.036, 0.1, 6, c, '#e2e8f0', { smooth: true }) : sorte === 1 ? makeCylPart(px, Y(y + dy), z, 0.028, 0.15, 6, c, '#f8fafc', { smooth: true }) : makeBallPart(px, Y(y + dy), z + 0.045, 0.045, 6, 3, c));
      } };
    const panneau = (x, y, col) => { L.cyl(x, y, 0.025, 0.9, METAL2); L.box(x, y, 0.5, 0.04, 0.36, col, { z: 0.6, ghost: true }); };
    /* ---------- le sol, les murs (entrée en bas, à droite), la réserve ---------- */
    L.rect(-7, -7, 7, 7, CARRELAGE); L.rect(-7, 4, -3, 7, '#b8b2a7'); L.rect(4, 3.4, 7, 7, '#f6e3c0'); L.rect(1.2, -7, 2.8, -5.6, '#94a3b8');
    for (const [x0, y0, x1, y1] of [[-7, -7, 1.2, -7], [2.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7], [-7, 4, -5.4, 4], [-4.4, 4, -3, 4], [-3, 4, -3, 7]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('La réserve', -5, 6.2, 0.8, 'La réserve : les palettes attendent d\'être mises en rayon.'); L.poi('La boulangerie', 5.5, 5.8, 0.9, 'La boulangerie du magasin : du pain chaud toutes les vingt minutes.');
    /* ---------- les trois caisses ---------- */
    for (const x of [-5.2, -3.4, -1.6]) { L.box(x, -4.6, 0.4, 1.4, 0.4, '#475569', { top: '#1f2937' }); L.box(x, -4.05, 0.3, 0.2, 0.3, '#e2e8f0', { z: 0.4, ghost: true }); L.cyl(x - 0.3, -5.5, 0.02, 0.9, METAL2, { ghost: true }); L.box(x - 0.3, -5.5, 0.2, 0.03, 0.14, '#22c55e', { z: 0.9, ghost: true }); }
    L.poi('Les caisses', -3.4, -4.6, 0.9, 'Les caisses : bip, bip, bip.');
    const caisse = L.gadget({ id: 'caisse', x: -2.5, y: -4.6, at: [-3.4, -4.6, 1.0], r: 0.55, name: 'La caisse', verb: 'Scanner à', icon: '📃', dur: 2.5,
      text: "La caisse n° 2. Sur le tapis : 3 paquets de biscuits à 2,50 € pièce et 2 boîtes de thé à 4,25 € pièce.",
      ask: { q: 'Quel est le total du ticket, en euros ?', answer: 16, hint: '3 × 2,50 = 7,50 et 2 × 4,25 = 8,50.' }, sfx: [[1400, 0.06, 'square', 0.04, 0.2], [1400, 0.06, 'square', 0.04, 0.6], [1400, 0.06, 'square', 0.04, 1.0], [1400, 0.06, 'square', 0.04, 1.4], [1400, 0.06, 'square', 0.04, 1.8]], again: 'Bip, bip, bip, bip, bip : seize euros tout rond.' });
    fxShow(L, caisse, [makeBoxPart(-0.1, -0.08, 0, 0.2, 0.16, 0.14, '#f59e0b', '#fde68a', { includeBottom: true })], -3.4, -5.2, 0.4, u => M4.T(0, 1.1 * ((u * 5) % 1), 0));
    /* ---------- les gondoles ---------- */
    for (const x of [-4.5, -2.5, -0.5, 1.5, 3.5]) gondole(x, -1.8, 3.2);
    L.poi('Les gondoles', 0, 0.7, 1.0, 'Cinq gondoles de 20 m : épicerie, boissons, biscuits, hygiène, jouets.');
    /* ---------- le caddie : le tour des gondoles ---------- */
    const roule = () => (GAD.ride === caddie ? Math.min(1, Math.max(0, (caddie.t / caddie.ride.dur - 0.08) / 0.84)) : 0);
    const caddie = L.gadget({ id: 'caddie', x: -6.2, y: -3.0, at: [TOURNEE[0][0], TOURNEE[0][1], 0.8], r: 0.5, name: 'Le caddie', verb: 'Grimper dans', icon: '🛒', dur: 12,
      text: "Un caddie abandonné, avec dedans x paquets de pâtes à 2 € pièce et un melon à 3 €. Le prix du contenu est donc 2x + 3 euros.",
      ask: { q: 'Combien vaut ce prix, en euros, pour x = 6 ?', answer: 15, hint: 'On remplace x par 6 : 2 × 6 + 3.' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOURNEE, roule()); return [X(q[0] - 0.7 * (1 - on)), Y(q[1] - 0.5 * (1 - on)), 0.2 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[400, 0.05, 'triangle', 0.03, 1], [400, 0.05, 'triangle', 0.03, 3], [400, 0.05, 'triangle', 0.03, 5]], landed: 'Le tour des cinq gondoles, assis dans le caddie. La roue de devant couine toujours.' });
    L.anim([makeBoxPart(-0.2, -0.14, 0.18, 0.4, 0.28, 0.02, METAL2, METAL, { includeBottom: true }), ...[[-0.2, -0.14, 0.2, -0.14], [-0.2, 0.14, 0.2, 0.14], [-0.2, -0.14, -0.2, 0.14], [0.2, -0.14, 0.2, 0.14]].map(([a, b, c, d]) => makeRodPart([a, b, 0.42], [c, d, 0.42], 0.01, METAL2)),
      ...[-0.2, 0.2].flatMap(x => [-0.14, 0.14].map(y => makeRodPart([x, y, 0.06], [x, y, 0.42], 0.008, METAL2))), makeRodPart([-0.2, -0.14, 0.42], [-0.3, -0.14, 0.52], 0.01, '#dc2626'), makeRodPart([-0.2, 0.14, 0.42], [-0.3, 0.14, 0.52], 0.01, '#dc2626'), makeRodPart([-0.3, -0.14, 0.52], [-0.3, 0.14, 0.52], 0.014, '#dc2626'),
      ...[-0.16, 0.16].flatMap(x => [-0.12, 0.12].map(y => makeCylPart(x, y, 0, 0.035, 0.03, 6, '#1f2937', '#1f2937')))], () => { const q = polyAt(TOURNEE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(TOURNEE[0][0], TOURNEE[0][1], 0.24);
    /* ---------- les fruits et légumes, la balance ---------- */
    L.box(5.8, -1.0, 1.2, 2.4, 0.4, '#15803d', { top: '#166534' }); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) L.dome(5.5 + j * 0.6, -1.9 + i * 0.6, 0.22, 0.16, ['#ef4444', '#f59e0b', '#84cc16', '#facc15', '#a855f7', '#fb923c', '#22c55e', '#dc2626'][i * 2 + j], { z: 0.4, ghost: true });
    L.poi('Les fruits et légumes', 5.8, -1.0, 0.9, 'Les fruits et légumes : tout se vend au kilo.');
    L.box(5.8, -3.2, 0.4, 0.4, 0.5, METAL, { top: '#e2e8f0' });
    const balance = L.gadget({ id: 'balance', x: 5.0, y: -3.2, at: [5.8, -3.2, 1.0], r: 0.5, name: 'La balance', verb: 'Peser sur', icon: '⚖️', dur: 2,
      text: "La balance du rayon. Les cerises sont à 6 € le kilo. Tu en poses 750 g sur le plateau.",
      ask: { q: 'Quel prix l\'étiquette affiche-t-elle, en centimes ?', answer: 450, hint: '750 g, c\'est les trois quarts d\'un kilo : les trois quarts de 6 €, soit 4,50 €.' }, again: 'Sept cent cinquante grammes de cerises : 4,50 €.' });
    fxShow(L, balance, [makeBallPart(-0.05, 0, 0.04, 0.04, 6, 4, '#b91c1c'), makeBallPart(0.04, 0.03, 0.04, 0.04, 6, 4, '#dc2626'), makeBallPart(0.01, -0.05, 0.04, 0.04, 6, 4, '#b91c1c')], 5.8, -3.2, 0.5, u => M4.T(0, 0, -0.03 * Math.sin(u * Math.PI)));
    /* ---------- la pyramide de conserves ---------- */
    L.box(5.8, 2.2, 0.8, 0.8, 0.06, '#e2e8f0');
    const pyramide = L.gadget({ id: 'pyramide', x: 5.0, y: 2.2, at: [5.8, 2.2, 1.1], r: 0.5, name: 'La pyramide de conserves', verb: 'Compter les boîtes de', icon: '🥫', dur: 3,
      text: "Une pyramide de boîtes de conserve à quatre étages : l'étage du bas est un carré de 4 boîtes de côté, puis un carré de 3, un de 2, et une seule boîte tout en haut.",
      ask: { q: 'Combien de boîtes y a-t-il en tout ?', answer: 30, hint: '4² + 3² + 2² + 1² = 16 + 9 + 4 + 1.' }, again: 'Trente boîtes : 16 + 9 + 4 + 1. Surtout, ne pas prendre celle du bas !' });
    for (let e = 0; e < 4; e++) for (let i = 0; i < 4 - e; i++) for (let j = 0; j < 4 - e; j++) {
      const bx = 5.8 + (i - (3 - e) / 2) * 0.18, by = 2.2 + (j - (3 - e) / 2) * 0.18;
      fxMove(L, pyramide, [makeCylPart(0, 0, 0, 0.08, 0.16, 8, (i + j + e) % 2 ? '#dc2626' : '#f59e0b', '#e5e7eb', { closeBottom: true })], bx, by, 0.06 + e * 0.16, u => M4.T(0, 0, u > 0 && u < 1 ? 0.03 * Math.sin(u * 30 + i + j) * e : 0));
    }
    /* ---------- les deux panneaux de promotion ---------- */
    panneau(3.6, -3.4, '#dc2626');
    L.gadget({ id: 'promo', x: 3.6, y: -4.1, at: [3.6, -3.4, 1.2], r: 0.5, name: 'La promo « −20 % »', verb: 'Lire', icon: '🏷️', dur: 1.5,
      text: "« SOLDES : −20 % sur le petit électroménager ! » Un grille-pain affiché 45 € est concerné.",
      ask: { q: 'Quel est son nouveau prix, en euros ?', answer: 36, hint: '10 % de 45 €, c\'est 4,50 €. 20 %, c\'est 9 €. On les retire.' }, again: 'Baisser de 20 %, c\'est multiplier par 0,8 : 45 × 0,8 = 36.' });
    panneau(0.8, -3.5, '#f59e0b');
    L.gadget({ id: 'troispourdeux', x: 0.8, y: -4.2, at: [0.8, -3.5, 1.2], r: 0.5, name: "L'offre « 3 pour 2 »", verb: 'Lire', icon: '🎁', dur: 1.5,
      text: "« 3 paquets de café pour le prix de 2 ! » Un paquet coûte 2,40 €.",
      ask: [{ q: 'Combien paie-t-on pour les 3 paquets, en centimes ?', answer: 480, hint: 'On ne paie que 2 paquets : 2 × 2,40 €.' }, { q: 'À combien revient alors chaque paquet, en centimes ?', answer: 160, hint: '4,80 € partagés en 3.' }], again: 'Trois pour deux : chaque paquet revient à 1,60 € au lieu de 2,40 €.' });
    /* ---------- la poissonnerie, le rayon frais et son congélateur ---------- */
    L.box(-6.5, 0.6, 0.6, 2.2, 0.45, '#e0f2fe', { top: '#bae6fd' }); for (const y of [-0.1, 0.6, 1.3]) L.box(-6.5, y, 0.3, 0.14, 0.05, '#64748b', { z: 0.45, ghost: true });
    L.box(1.0, 6.6, 4.2, 0.5, 0.7, '#e0f2fe', { top: '#bae6fd' }); for (let k = 0; k < 7; k++) L.box(-0.8 + k * 0.6, 6.345, 0.5, 0.012, 0.5, PRODUITS[k], { z: 0.12, ghost: true, alpha: 0.9 });
    L.gadget({ id: 'congelateur', x: 1.0, y: 5.8, at: [1.0, 6.6, 1.1], r: 0.5, name: 'Le congélateur', verb: 'Lire le thermomètre de', icon: '❄️', dur: 1.5,
      text: "Le thermomètre du congélateur indique −18 °C. Celui de la vitrine des yaourts, juste à côté, indique 4 °C.",
      ask: { q: 'Quel est l\'écart entre ces deux températures, en degrés ?', answer: 22, hint: '4 − (−18) = 4 + 18.' }, again: 'Brrr : vingt-deux degrés d\'écart entre deux vitrines voisines.' });
    /* ---------- la boulangerie et son four ---------- */
    L.box(5.4, 4.0, 1.8, 0.4, 0.45, '#b45309', { top: '#fde68a' }); for (const d of [-0.5, 0, 0.5]) L.box(5.4 + d, 4.0, 0.34, 0.1, 0.06, '#d97706', { z: 0.45, ghost: true });
    L.box(6.5, 6.3, 0.7, 0.9, 0.9, '#44403c', { top: '#57534e' }); L.box(6.14, 6.3, 0.012, 0.6, 0.4, '#1c1917', { z: 0.3, ghost: true });
    const four = L.gadget({ id: 'four', x: 5.7, y: 6.3, at: [6.5, 6.3, 1.2], r: 0.5, name: 'Le four de la boulangerie', verb: 'Allumer', icon: '🥖', toggle: true, dur: 1,
      text: "Le four de la boulangerie cuit une fournée de 48 baguettes toutes les 20 minutes.",
      ask: { q: 'Combien de baguettes cuit-il en 3 heures ?', answer: 432, hint: '3 heures, c\'est 9 fois 20 minutes : 9 fournées de 48 baguettes.' }, again: 'Le four chauffe ou refroidit : ça sent le pain chaud.' });
    L.glow(6.1, 6.3, 0.5, 0.8, '251,146,60', () => gadgetU(four)); fxRise(L, four, 6.5, 6.3, 0.9, 4, ['#e7e5e4', '#f5f5f4'], 0.8, { size: 0.06, rate: 0.5 });
    /* ---------- le transpalette, dans l'allée du fond ---------- */
    const pousse = () => (GAD.ride === transpalette ? Math.sin(Math.min(1, Math.max(0, (transpalette.t / transpalette.ride.dur - 0.1) / 0.8)) * Math.PI) : 0);
    const transpalette = L.gadget({ id: 'transpalette', x: -2.0, y: 4.4, at: [-2.0, 3.7, 0.8], r: 0.5, name: 'Le transpalette', verb: 'Monter sur', icon: '📦', dur: 9,
      text: "Le transpalette de la réserve, chargé d'une palette : 48 cartons de 12,5 kg.",
      ask: { q: 'Quelle masse porte-t-il, en kilogrammes ?', answer: 600, hint: '4 cartons pèsent 50 kg. Et 48, c\'est 12 fois 4.' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(-2.0 + 5.4 * pousse()), Y(3.7 + 0.7 * (1 - on)), 0.36 * on, 0]; } }, landed: 'Six cents kilos livrés au bout de l\'allée, et retour à vide.' });
    L.anim([makeBoxPart(-0.26, -0.2, 0.04, 0.52, 0.4, 0.05, '#f59e0b', '#fbbf24', { includeBottom: true }), makeBoxPart(-0.22, -0.18, 0.09, 0.44, 0.36, 0.26, '#a16207', '#ca8a04', { includeBottom: true }), makeRodPart([-0.26, 0, 0.06], [-0.4, 0, 0.5], 0.016, '#dc2626'), makeRodPart([-0.4, -0.1, 0.5], [-0.4, 0.1, 0.5], 0.016, '#dc2626')], () => M4.T(X(-2.0 + 5.4 * pousse()), Y(3.7), 0));
    L.solidCirc(-2.0, 3.7, 0.26);
    for (const [x, y] of [[-6.2, 4.8], [-3.7, 6.3], [-4.4, 5.0]]) { L.box(x, y, 0.6, 0.5, 0.06, '#a16207', { top: '#ca8a04' }); L.box(x, y, 0.54, 0.44, 0.4, '#d6b98c', { z: 0.06, top: '#e7d3b0', ghost: true }); }
    /* ---------- cinq jetons de caddie ---------- */
    [[6.3, -6.2], [-6.4, -6.2], [-1.6, 5.6], [6.4, 3.3], [-6.3, 3.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'jeton' + i, group: 'jetons', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les jetons de caddie' : 'Un jeton de caddie', verb: 'Ramasser', icon: '💰',
        done: 'Cinq jetons rendus à l\'accueil : cinq caddies de plus pour les clients.' });
      fxItem(L, q, [makeCylPart(0, 0, 0.03, 0.05, 0.012, 10, PRODUITS[i], '#f8fafc', { closeBottom: true })]);
    });
    /* ---------- les gens du magasin ---------- */
    L.cast(4.6, -5.6, 'Une cliente pressée', 'banquier', "« Avec ma carte, j'ai 5 % de réduction : sur 80 € de courses, j'économise 4 €. »");
    L.cast(-0.2, 4.6, 'Un employé', 'vendeur', "« Augmenter un prix de 10 %, c'est le multiplier par 1,1. Le baisser de 10 %, c'est le multiplier par 0,9. »");
    L.cast(-6.0, -1.4, 'Un petit gourmand', 'vacancier', "« Trois sucettes coûtent 1,20 €. Alors cinq coûtent 2 € : c'est 40 centimes la sucette ! »");
    L.chase(-1, -3, 'Ticket le chapardeur', { col: '#16a34a', col2: '#fef08a', boast: 'J\'ai goûté tous les échantillons. Deux fois.' });
    L.spawn(2, -6.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['conserves', 3], ['conserves', 2, '#16a34a', '#f8fafc'], ['plante', 2], ['poubelle', 1], ['ballon', 1], ['ficus', 1]], n: 12 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'La balance du magasin', piece: 'le poids étalon',
    intro: "Bienvenue au supermarché ! Des caisses, cinq gondoles, une boulangerie qui sent bon. L'origine du repère est au milieu du magasin, 1 carreau = 4 m, et les coordonnées vont de −7 à 7. Le poids étalon du Compas d'Or, qui servait à vérifier toutes les balances, a disparu du bureau du directeur. Interroge le personnel, et essaie tout : le caddie, la balance, la pyramide de conserves !",
    steps: [
      { lvl: '4e', title: 'Le directeur', at: [2, -5], who: { id: 'directeur', name: 'Le directeur', look: 'banquier', off: [0.6, 0.3] },
        clue: "Le directeur du magasin t'attend à l'entrée, au point (2 ; −5).",
        hint: "Abscisse 2, ordonnée −5 : juste après les portes.",
        found: "« Le poids étalon a disparu ! La caissière a vu passer quelqu'un. Pour la trouver, prends x = 3 : son abscisse vaut 2x − 10, son ordonnée x − 6. »" },
      { lvl: '4e', title: 'La caissière', at: [-4, -3], who: { id: 'caissieresm', name: 'La caissière', look: 'caissiere', off: [-0.4, 0.4] },
        clue: "La caissière. Pour x = 3 : son abscisse vaut 2x − 10, son ordonnée vaut x − 6.",
        hint: "On remplace x par 3 : 2 × 3 − 10 = −4 et 3 − 6 = −3. Le point (−4 ; −3).",
        found: "« Un petit animal aux joues toutes gonflées ! Il a filé vers la boulangerie. Le boulanger : pour x = −2, son abscisse vaut 3 − x, son ordonnée x² + 1. »",
        proof: [['pt', [-4, -3], '(−4 ; −3)']] },
      { lvl: '4e', title: 'Le boulanger', at: [5, 5], who: { id: 'boulangersm', name: 'Le boulanger', look: 'boulangere', off: [-0.5, 0.3] },
        clue: "Le boulanger. Pour x = −2 : son abscisse vaut 3 − x, son ordonnée vaut x² + 1.",
        hint: "3 − (−2) = 3 + 2 = 5. Et (−2)² + 1 = 4 + 1 = 5. Le point (5 ; 5).",
        found: "« Il m'a chipé un croissant, puis il a traversé tout le magasin. Le chat de la poissonnière l'a pris en chasse ! Elle est au point (−5 ; 1). »",
        quiz: { q: 'Un pull coûte 40 €. Son prix augmente de 25 %. Quel est le nouveau prix ?', opts: ['50 €', '65 €', '45 €', '30 €'], ok: 0, why: '25 % de 40 €, c\'est le quart : 10 €. 40 + 10 = 50 €. (On peut aussi calculer 40 × 1,25.)' },
        proof: [['pt', [5, 5], '(5 ; 5)']] },
      { lvl: '4e', title: 'Le chat de la poissonnière', at: [-5, 1], who: { id: 'livr', name: 'La poissonnière', look: 'marin', off: [-0.4, -0.5] },
        deliver: { item: { name: 'le chat de la poissonnière', kind: 'cat', col: '#f59e0b', col2: '#fef3c7' }, spots: [[2, -1], [2, 1], [-2, -1]],
          wrong: p => `« Ce n'est pas Sardine ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : pour x = 4, son abscisse vaut 2x − 6 et son ordonnée 3 − x. »` },
        clue: "La poissonnière est au point (−5 ; 1). Pour x = 4, l'abscisse de son chat vaut 2x − 6 et son ordonnée vaut 3 − x. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "2 × 4 − 6 = 2 et 3 − 4 = −1. Le point (2 ; −1), entre deux gondoles.",
        found: "« Sardine ! » Il était en (2 ; −1). « Il miaule vers la réserve… Le voleur : pour x = −3, son abscisse vaut 2x et son ordonnée x² − 3. »",
        proof: [['pt', [-5, 1], ''], ['pt', [2, -1], 'le bon']] },
      { lvl: '4e', title: 'Le voleur', at: [-6, 6], who: { id: 'hamsterpromo', ...THIEF('Le Hamster Promo', '#d97706', '#fef3c7'), off: [0.5, -0.3] },
        clue: "Le voleur se cache dans la réserve. Pour x = −3 : son abscisse vaut 2x, son ordonnée vaut x² − 3.",
        hint: "2 × (−3) = −6. Et (−3)² − 3 = 9 − 3 = 6. Le point (−6 ; 6).",
        found: "Le Hamster Promo, les joues pleines de graines ! « Mmpf… Che voulais pecher mes provichions. Moins vingt pour chent chur les noichettes ! Tiens, ton poids. »",
        proof: [['pt', [-6, 6], '(−6 ; 6)']] }
    ]
  }
};
