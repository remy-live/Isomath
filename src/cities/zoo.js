/* Le Zoo de Géomé — un vrai zoo, sans rues : des allées de gravier, quatre enclos dans les quatre coins (éléphants, girafes, lions, manchots),
   la volière au fond, la fontaine au milieu, le petit train qui fait le tour de la place.
   Repère : origine dans le coin du zoo, 1 carreau = 20 m, coordonnées de 0 à 16 (6e : entiers, opérations, périmètres, durées).
   Dix manipulations : guichet, douche de l'éléphant, mangeoire des girafes, seau des manchots, petit train, mirador des lions, volière, balance de la nurserie,
   longue-vue, plumes à ramasser. Et aussi : la course d'orientation de l'animatrice, la poursuite de Pistache la chapardeuse. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const GRAVIER = '#e9dfc6', HERBE = '#b7d99a', SAVANE = '#e3cf8f', BOIS = '#8d6e4f';
/* les quatre enclos : [x0, y0, x1, y1, sol, nom] */
const ENCLOS = { elephants: [1, 10.6, 6, 15.2, '#d9c79a'], girafes: [10, 10.6, 15, 15.2, SAVANE], lions: [1, 4.4, 5.6, 8.6, SAVANE], manchots: [10.4, 4.4, 15, 8.6, '#dbeafe'] };
const CIRCUIT = [[6.5, 3], [9.5, 3], [9.5, 9.6], [6.5, 9.6], [6.5, 3]];   /* le petit train : un rectangle de 3 carreaux sur 6,6 autour de la place */
const TOUR = 19.2;   /* longueur du circuit, en carreaux */

export default {
  id: 'zoo',
  label: 'Le Zoo de Géomé', icon: '🦁', meta: '1 carreau = 20 m • origine dans le coin du zoo', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('zoo', { half: 8, origin: 'coin', ground: HERBE, seed: 401, walkers: 10, crowd: ['kid', 'tourist', 'soigneur', 'kid', 'plain', 'elder', 'tourist', 'shopper', 'kid', 'veterinaire'] });
    const X = L.X, Y = L.Y;
    /* ---------- les allées de gravier : la grande allée depuis l'entrée, la place, les allées qui longent les enclos ---------- */
    L.rect(6.1, 0, 9.9, 10.2, GRAVIER); L.rect(0.4, 8.9, 15.6, 10.3, GRAVIER); L.rect(0.4, 2.6, 15.6, 4.1, GRAVIER); L.rect(6.6, 10.2, 9.4, 11.6, GRAVIER);
    L.disc(8, 6.3, 1.5, '#d6c9a8');
    for (const [x0, y0, x1, y1, col] of Object.values(ENCLOS)) { L.rect(x0, y0, x1, y1, col); L.fence([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], { h: 0.24 }); }
    /* ---------- l'entrée : le portail, le guichet ---------- */
    for (const s of [-1, 1]) L.box(8 + s * 1.5, 0.5, 0.3, 0.3, 1.1, '#92400e', { top: '#b45309' });
    L.box(8, 0.5, 3.3, 0.16, 0.26, '#15803d', { z: 1.1, top: '#16a34a', ghost: true });
    L.box(5.6, 1.3, 0.9, 0.7, 0.6, '#fde68a', { top: '#b45309' }); L.poi('Le guichet', 5.6, 1.3, 0.9, 'Le guichet du zoo : enfants 6 €, adultes 9 €.');
    const billet = L.gadget({ id: 'billet', x: 6.5, y: 1.3, at: [5.6, 1.3, 1.0], r: 0.55, name: 'Le guichet', verb: 'Prendre un billet', icon: '🎟️', dur: 1.8,
      text: "Le guichet du zoo. Tarifs : 6 € par enfant, 9 € par adulte. Devant toi, une famille : 2 adultes et 3 enfants.",
      ask: { q: 'Combien cette famille paie-t-elle en tout, en euros ?', answer: 36, hint: '2 × 9 € pour les adultes, 3 × 6 € pour les enfants, puis additionne.' }, again: 'Un billet de plus : bonne visite !' });
    fxShow(L, billet, [makeBoxPart(-0.06, -0.004, 0, 0.12, 0.008, 0.07, '#f87171', '#fecaca', { includeBottom: true })], 6.05, 1.3, 0.62, u => M4.T(u * 0.2, 0, Math.sin(u * Math.PI) * 0.25));
    /* ---------- la place : la fontaine, des bancs, le petit train et sa gare ---------- */
    L.prop('fountain', 8, 6.3, 0.6); L.poi('La fontaine', 8, 6.3, 0.9, 'La fontaine de la place, au milieu du zoo.');
    for (const [x, y, a] of [[7.0, 7.9, 0], [9.0, 7.9, 0]]) L.prop('bench', x, y, a);
    L.path(CIRCUIT, 0.16, '#78716c');
    L.box(5.3, 2.2, 0.7, 0.5, 0.5, '#b91c1c', { top: '#7f1d1d' }); L.poi('La gare du petit train', 5.3, 2.2, 0.8, 'La petite gare : le train part d\'ici et fait le tour de la place.');
    /* le train : une locomotive et deux wagons ; `back` est le retard d'un véhicule sur la locomotive, en carreaux. Avant le départ, la rame attend à plat le long du premier côté. */
    const railAt = (k, back) => { const d = k * TOUR - back; if (d < 0) return [6.5 + d, 3, 0]; return polyAt(CIRCUIT, d / TOUR); };
    const roule = u => (u < 0.06 ? 0 : u > 0.94 ? 1 : (u - 0.06) / 0.88), WAGON = 0.36;
    const train = L.gadget({ id: 'train', x: 6.5 - WAGON, y: 2.45, at: [6.3, 3, 0.85], r: 0.55, name: 'Le petit train', verb: 'Monter dans', icon: '🚂', dur: 15,
      text: "Le petit train du zoo fait le tour de la place. Son circuit est un rectangle de 60 m sur 132 m, et le train roule à 2 mètres par seconde.",
      ask: { q: 'Combien de mètres mesure le circuit (le périmètre du rectangle) ?', answer: 384, hint: 'Périmètre d\'un rectangle : 2 × (60 + 132).' },
      ride: { dur: 15, ease: false, at: u => {   /* on monte dans le premier wagon, on fait le tour, on redescend */
        const q = railAt(roule(u), WAGON), on = Math.min(1, u / 0.06, (1 - u) / 0.06);
        return [X(q[0]), Y(q[1] - 0.55 * (1 - on)), 0.14 * on, u < 0.06 ? 1.57 : u > 0.94 ? -1.57 : q[2]];
      } },
      sfx: [[520, 0.25, 'square', 0.05, 0], [520, 0.4, 'square', 0.05, 0.3]], landed: `Un tour complet : ${fmtCoord(TOUR * 20)} m en 192 secondes, un peu plus de 3 minutes.` });
    [['#dc2626', 0], ['#2563eb', WAGON], ['#facc15', 2 * WAGON - 0.04]].forEach(([col, back], i) => L.anim([makeBoxPart(-0.15, -0.1, 0.04, 0.3, 0.2, i ? 0.1 : 0.16, col, col, { includeBottom: true }), ...(i ? [] : [makeCylPart(0.08, 0, 0.2, 0.035, 0.1, 8, '#1f2937', '#1f2937')]),
      ...[-0.09, 0.09].flatMap(dx => [-0.1, 0.1].map(dy => makeBoxPart(dx - 0.03, dy - 0.015, 0, 0.06, 0.03, 0.06, '#1f2937', '#1f2937')))], () => {
      const q = railAt(GAD.ride === train ? roule(train.t / train.ride.dur) : 0, back); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2]));
    }));
    /* ---------- les éléphants : leur mare, la douche ---------- */
    L.pond(2.4, 13.6, 0.95, 0.8); L.animals('elephant', 4.3, 12.6, 2, { r: 0.85, speed: 0.2 });
    L.poi('Les éléphants', 3.5, 12.9, 1.0, "L'enclos des éléphants : un rectangle de 100 m sur 92 m, avec une mare.");
    L.cyl(3.5, 10.3, 0.05, 0.8, '#64748b', { ghost: true }); L.box(3.5, 10.5, 0.1, 0.4, 0.05, '#64748b', { z: 0.78, ghost: true });
    const douche = L.gadget({ id: 'douche', x: 3.5, y: 9.9, at: [3.5, 10.6, 1.2], r: 0.55, name: 'La douche des éléphants', verb: 'Ouvrir le robinet de', icon: '🚿', dur: 3.5,
      text: "Le robinet de la douche des éléphants. Un éléphant boit 150 litres d'eau par jour… sans compter la douche !",
      ask: { q: 'Combien de litres un éléphant boit-il en une semaine ?', answer: 1050, hint: '7 jours : 7 × 150. Calcule 7 × 100, puis 7 × 50.' }, again: 'Pschitt ! Les éléphants adorent ça.' });
    fxSpray(L, douche, 3.5, 10.75, 0.78, 14, ['#7dd3fc', '#bae6fd', '#e0f2fe'], 0.9, 0.2, { dir: Math.PI / 2, fan: 0.9, rate: 1.8 });
    /* ---------- les girafes : la mangeoire en hauteur ---------- */
    L.animals('girafe', 12.6, 13.1, 2, { r: 1.1, speed: 0.22 }); for (const [x, y] of [[10.8, 14.4], [14.2, 11.4]]) L.prop('tree', x, y, 'round');
    L.poi('Les girafes', 12.5, 12.9, 1.3, "L'enclos des girafes : un carré… ou presque. 100 m sur 92 m.");
    L.cyl(12.5, 10.85, 0.05, 1.0, BOIS, { ghost: true });
    const mangeoire = L.gadget({ id: 'mangeoire', x: 12.5, y: 10.1, at: [12.5, 10.85, 1.5], r: 0.55, name: 'La mangeoire des girafes', verb: 'Hisser', icon: '🌿', dur: 3,
      text: "Une mangeoire que l'on hisse avec une corde, tout en haut d'un poteau de 5 m : la girafe mange à hauteur de tête. Le girafon, lui, ne mesure que 2 m.",
      ask: { q: 'Combien de centimètres manque-t-il au girafon pour atteindre la mangeoire à 5 m ?', answer: 300, hint: '5 m − 2 m = 3 m, à convertir en centimètres.' }, again: 'La mangeoire remonte : à table, les girafes !' });
    fxMove(L, mangeoire, [makeBoxPart(-0.16, -0.1, 0, 0.32, 0.2, 0.1, BOIS, '#65a30d'), makeDomePart(0, 0, 0.1, 0.14, 0.09, 0.1, 6, 3, '#4d7c0f', { closeBottom: true })], 12.5, 10.85, 0.25, u => M4.T(0, 0, 0.75 * Math.sin(Math.min(1, u * 1.6) * Math.PI / 2) * (u > 0 ? 1 : 0)));
    /* ---------- les lions : leurs rochers, le mirador d'où on les observe ---------- */
    L.animals('lion', 3.3, 6.6, 2, { r: 0.8, speed: 0.16 }); L.dome(1.9, 7.7, 0.45, 0.3, '#a8a29e'); L.dome(4.7, 5.2, 0.35, 0.24, '#a8a29e'); L.prop('tree', 1.7, 5.2, 'round');
    L.poi('Les lions', 3.3, 6.5, 1.0, "L'enclos des lions : 92 m sur 84 m de savane, deux rochers, un arbre.");
    const MZ = 0.85;   /* hauteur de la plate-forme du mirador */
    for (const [dx, dy] of [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) L.cyl(3.3 + dx, 3.85 + dy, 0.035, MZ - 0.06, BOIS, { ghost: true });
    L.box(3.3, 3.85, 0.8, 0.8, 0.06, BOIS, { z: MZ - 0.06, top: '#a8825f', ghost: true }); L.solidRect(3.3, 3.95, 0.8, 0.6);
    for (let k = 1; k <= 6; k++) L.rod([3.15, 3.32, k * MZ / 7], [3.45, 3.32, k * MZ / 7], 0.012, BOIS);
    const miradorAt = u => { const up = Math.min(1, u / 0.3, (1 - u) / 0.3), on = Math.max(0, Math.min(1, (u - 0.3) / 0.1, (0.7 - u) / 0.1)); return [3.3, 3.2 + 0.55 * on, MZ * up, 1.57]; };   /* on grimpe à l'échelle, on avance sur la plate-forme, on redescend */
    L.gadget({ id: 'mirador', x: 3.3, y: 3.1, at: [3.3, 3.85, 1.5], r: 0.5, name: 'Le mirador des lions', verb: 'Grimper sur', icon: '🔭', dur: 6,
      text: "Un mirador de bois pour observer les lions sans les déranger. Sa plate-forme est à 4 m du sol, et les barreaux de l'échelle sont espacés de 25 cm.",
      ask: { q: 'Combien de barreaux faut-il monter pour arriver à 4 m ?', answer: 16, hint: '4 m = 400 cm. Combien de fois 25 cm dans 400 cm ?' },
      ride: { dur: 6, ease: false, at: u => { const q = miradorAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'De là-haut, on voyait les deux lions faire la sieste à l\'ombre du rocher.' });
    /* ---------- les manchots : le bassin, la banquise, le seau de poissons ---------- */
    L.pond(12.2, 6.1, 1.5, 1.0, '#7dd3fc'); L.disc(13.6, 7.4, 0.85, '#f8fafc'); L.box(13.9, 7.7, 0.5, 0.4, 0.14, '#e0f2fe', { top: '#f8fafc' });
    L.animals('manchot', 13.5, 7.3, 5, { r: 0.5, speed: 0.3 });
    L.poi('Les manchots', 12.7, 6.5, 0.9, "Le bassin des manchots : de l'eau bien froide et une petite banquise.");
    L.cyl(12.7, 4.05, 0.12, 0.2, '#94a3b8', { top: '#64748b' });
    const seau = L.gadget({ id: 'seau', x: 12.7, y: 3.5, at: [12.7, 4.05, 0.9], r: 0.5, name: 'Le seau de poissons', verb: 'Lancer', icon: '🐟', dur: 2.6,
      text: "Le seau du repas des manchots. Ils sont 36 dans le bassin, et chacun mange 3 poissons à chaque repas.",
      ask: { q: 'Combien de poissons faut-il pour un repas ?', answer: 108, hint: '36 × 3 : calcule 30 × 3, puis 6 × 3.' }, again: 'Les poissons volent par-dessus la clôture : les manchots se régalent.' });
    fxSpray(L, seau, 12.7, 4.2, 0.3, 8, ['#94a3b8', '#cbd5e1'], 1.3, 0.8, { dir: Math.PI / 2, fan: 0.7, rate: 1.4, size: 0.05 });
    /* ---------- la volière, au fond : on ouvre la trappe, les perroquets s'envolent ---------- */
    L.lm('voliere', 8, 13.4, 0, 'La volière', { s: 1.5, at: [8, 13], text: 'La grande volière : 24 perroquets y vivent, de quatre couleurs.' });
    const voliere = L.gadget({ id: 'voliere', x: 8, y: 11.3, at: [8, 13.4, 1.9], r: 0.6, name: 'La trappe de la volière', verb: 'Ouvrir', icon: '🐦', toggle: true, dur: 1,
      text: 'La trappe du haut de la volière s\'ouvre avec une ficelle. Dedans : 24 perroquets, dont un quart sont rouges.',
      ask: { q: 'Combien de perroquets rouges y a-t-il ?', answer: 6, hint: 'Un quart de 24 : partage 24 en 4 parts égales.' }, again: 'La trappe s\'ouvre ou se referme : les perroquets font un petit tour.' });
    fxRise(L, voliere, 8, 13.4, 1.3, 6, ['#dc2626', '#16a34a', '#2563eb', '#facc15'], 1.6, { size: 0.06, spread: 0.7 });
    L.animals('perroquet', 8, 13.4, 2, { r: 2.2, speed: 0.8, z: 2.4 });
    /* ---------- la nurserie : la balance du lionceau ; la longue-vue ; le feu du goûter ---------- */
    L.box(14.2, 2.0, 1.5, 1.0, 0.7, '#fef3c7', { top: '#dc2626' }); L.poi('La nurserie', 14.2, 2.0, 1.0, 'La nurserie : on y soigne et on y pèse les bébés animaux.');
    L.box(12.9, 2.0, 0.4, 0.4, 0.26, '#e5e7eb', { top: '#94a3b8' });
    const balance = L.gadget({ id: 'balance', x: 12.9, y: 2.7, at: [12.9, 2.0, 0.9], r: 0.5, name: 'La balance de la nurserie', verb: 'Peser le lionceau sur', icon: '⚖️', dur: 2.5,
      text: "La balance de la nurserie. Aujourd'hui, le lionceau pèse 3 kg. Il prend 500 g par semaine.",
      ask: { q: 'Combien pèsera-t-il dans 4 semaines, en kilogrammes ?', answer: 5, hint: '4 × 500 g = 2 000 g, soit 2 kg de plus que ses 3 kg.' }, again: 'Le lionceau gigote sur le plateau : 3 kg, pour l\'instant.' });
    fxShow(L, balance, [makeBoxPart(-0.09, -0.05, 0, 0.18, 0.1, 0.08, '#d97706', '#f59e0b', { includeBottom: true }), makeBoxPart(0.07, -0.04, 0.05, 0.08, 0.08, 0.08, '#b45309', '#d97706', { includeBottom: true })], 12.9, 2.0, 0.27, (u, t) => M4.RZ(Math.sin(t * 6) * 0.3));
    /* le biberon de l'éléphanteau : deux seaux sans graduation et un robinet, il faut exactement 4 litres */
    L.gadget({ id: 'seaux', x: 11.7, y: 1.9, at: [11.7, 1.2, 0.9], r: 0.5, name: "Le biberon de l'éléphanteau", verb: 'Préparer', icon: '🍼', dur: 2,
      text: "L'éléphanteau de la nurserie boit des biberons de 4 litres, pas un de plus, pas un de moins. Mais il n'y a ici qu'un robinet et deux seaux sans graduation : un de 5 litres et un de 3 litres.",
      prop() { L.cyl(11.5, 1.2, 0.13, 0.22, '#94a3b8', { top: '#38bdf8' }); L.cyl(11.9, 1.25, 0.1, 0.16, '#94a3b8', { top: '#64748b' }); L.cyl(11.7, 0.85, 0.03, 0.5, '#475569', { ghost: true }); },
      game: { kind: 'jugs', a: 5, b: 3, goal: 4, names: ['le seau de 5 L', 'le seau de 3 L'], rule: 'Obtiens exactement 4 litres dans un des deux seaux. Tu peux remplir un seau au robinet, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Quatre litres tout rond : par exemple 5 − 3 = 2, puis 2 + 5 − 3 = 4.' });
    L.cyl(2.0, 9.6, 0.04, 0.5, '#475569', { ghost: true }); L.rod([1.85, 9.6, 0.5], [2.2, 9.6, 0.62], 0.035, '#1f2937');
    L.gadget({ id: 'longuevue', x: 2.0, y: 9.2, at: [2.0, 9.6, 1.0], r: 0.5, name: 'La longue-vue', verb: 'Regarder dans', icon: '🔭', dur: 2,
      text: "Une longue-vue sur pied, pointée vers les éléphants. Elle grossit 8 fois : un oiseau y paraît mesurer 40 cm.",
      ask: { q: 'Combien de centimètres mesure-t-il en vrai ?', answer: 5, hint: 'Il paraît 8 fois plus grand : divise 40 par 8.' }, again: 'Dans la longue-vue : un pique-bœuf perché sur le dos de l\'éléphant.' });
    L.ring(10.6, 1.6, 0.2, 0.3, '#78716c');
    const feu = L.gadget({ id: 'feu', x: 10.6, y: 2.25, at: [10.6, 1.6, 0.7], r: 0.5, name: 'Le brasero du goûter', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: "Le brasero du goûter : on y grille des chamallows. Un paquet en contient 30, et chaque brochette en porte 5.",
      ask: { q: 'Combien de brochettes peut-on faire avec un paquet ?', answer: 6, hint: 'Combien de fois 5 dans 30 ?' }, again: 'Le brasero s\'allume ou s\'éteint.' });
    fxFlames(L, feu, 10.6, 1.6, 0.03, 4, 0.08, 0.32);
    /* ---------- cinq plumes de perroquet tombées dans les allées ---------- */
    [[7.2, 10.8], [1.2, 3.4], [11.4, 3.2], [9.4, 1.2], [6.5, 6.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'plume' + i, group: 'plumes', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les plumes de perroquet' : 'Une plume de perroquet', verb: 'Ramasser', icon: '🕊️',
        done: 'Cinq plumes : deux rouges, deux bleues, une jaune. Deux cinquièmes de rouges, deux cinquièmes de bleues, un cinquième de jaune.' });
      fxItem(L, q, [makeBoxPart(-0.012, -0.07, 0, 0.024, 0.14, 0.012, ['#dc2626', '#2563eb', '#dc2626', '#2563eb', '#facc15'][i], '#f8fafc', { includeBottom: true }), makeRodPart([0, -0.09, 0.006], [0, 0.07, 0.006], 0.004, '#f8fafc')]);
    });
    /* ---------- les arbres des pelouses, les gens du zoo ---------- */
    L.scatter(1.25, (x, y) => !Object.values(ENCLOS).some(e => x > e[0] - 0.4 && x < e[2] + 0.4 && y > e[1] - 0.4 && y < e[3] + 0.4) && !(x > 5.7 && x < 10.3 && y < 12) && !(y > 8.5 && y < 10.7) && !(y > 2.2 && y < 4.5) && !(x > 6 && x < 10 && y > 11.4),
      (x, y, i) => L.prop('tree', x, y, i % 3 ? 'round' : 'pine'));
    L.cast(4.6, 9.6, 'Un soigneur', 'soigneur', "« Un éléphant mange 120 kg de foin par jour. Nous en avons deux : 240 kg chaque jour, à la fourche ! »");
    L.cast(11.2, 9.6, 'Une visiteuse', 'vacancier', "« La girafe a 7 vertèbres dans le cou… comme toi et moi ! Mais les siennes mesurent 25 cm chacune. »");
    L.cast(9.1, 6.0, 'Un petit garçon', 'vacancier', "« Le train fait le tour de la place en 192 secondes. J'ai compté ! Enfin… presque jusqu'au bout. »");
    L.cast(14.6, 3.4, 'La vétérinaire de garde', 'veterinaire', "« Le lionceau boit 6 biberons par jour, un toutes les 4 heures : 6 × 4 = 24, cela fait bien le tour de l'horloge. »");
    L.cast(6.2, 11.0, 'Une ornithologue', 'botaniste', "« Vingt-quatre perroquets : 6 rouges, 6 verts, 6 bleus, 6 jaunes. Un quart de chaque couleur. »");
    L.spot(8, 6.3, 1.0, '⛲', 'La place du zoo', 'La fontaine est au point (8 ; 6) environ : toutes les allées du zoo y mènent.');
    L.course(9.3, 2.1, "L'animatrice du zoo", 'soigneur');
    L.chase(15, 10, 'Pistache la chapardeuse', { col: '#84cc16', col2: '#3f6212', boast: 'J\'ai goûté le repas des manchots. Délicieux.' });
    L.spawn(8, 1.2);
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#f472b6'], ['massif', 2], ['rocher', 2], ['souche', 1]], n: 10 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 5, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 2, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], ['caillou', 1, ['#a8a29e']], [null, 3, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Évasion au Zoo de Géomé', piece: 'la rondelle',
    intro: "Bienvenue au Zoo de Géomé ! Pas de rues ici : des allées de gravier, quatre enclos, une volière, et un petit train. L'origine du repère est dans le coin du zoo, et 1 carreau = 20 m. Cette nuit, quelqu'un a ouvert une cage… et la rondelle du Compas d'Or a disparu. Interroge les soigneurs, et essaie tout ce qui s'actionne !",
    steps: [
      { lvl: '6e', title: 'La soigneuse', at: [8, 2], who: { id: 'soigneuse', name: 'La soigneuse', look: 'soigneur', off: [0.6, 0.3] },
        clue: "La soigneuse t'attend dans la grande allée, juste après le portail : au point (8 ; 2).",
        hint: "Abscisse 8, ordonnée 2 : avance tout droit depuis l'entrée.",
        found: "« Détective ! La cage du fennec était ouverte ce matin, et il manque une rondelle dorée à la serrure. Le soigneur des éléphants a entendu du bruit : son abscisse est 2 × 3, son ordonnée 20 ÷ 2. »" },
      { lvl: '6e', title: 'Le soigneur des éléphants', at: [6, 10], who: { id: 'soigneurelephant', name: 'Le soigneur des éléphants', look: 'palefrenier', off: [-0.3, -0.55] },
        clue: "Le soigneur des éléphants : son abscisse est 2 × 3, son ordonnée est 20 ÷ 2.",
        hint: "2 × 3 = 6 et 20 ÷ 2 = 10 : le point (6 ; 10), au coin de l'enclos des éléphants.",
        found: "« Vers minuit, les éléphants ont barri : quelqu'un courait vers les manchots. La vétérinaire y était. Elle se tient au milieu du segment qui joint les points (8 ; 2) et (12 ; 6). »",
        quiz: { q: "L'enclos des éléphants est un rectangle de 100 m sur 92 m. Quel est son périmètre ?", opts: ['384 m', '192 m', '9 200 m', '292 m'], ok: 0, why: '2 × (100 + 92) = 2 × 192 = 384 m.' },
        proof: [['pt', [6, 10], '(6 ; 10)']] },
      { lvl: '6e', title: 'La vétérinaire', at: [10, 4], who: { id: 'veterinaire', name: 'La vétérinaire', look: 'veterinaire', off: [0.2, -0.6] },
        clue: "La vétérinaire est au milieu du segment qui joint les points (8 ; 2) et (12 ; 6).",
        hint: "Le milieu : à mi-chemin en abscisse (entre 8 et 12, c'est 10) et à mi-chemin en ordonnée (entre 2 et 6, c'est 4).",
        found: "« Le milieu de (8 ; 2) et (12 ; 6), c'est bien (10 ; 4). J'ai vu une ombre rayée filer vers la gare du petit train. Une fermière, venue livrer du foin, y cherche justement son chien ! Elle est au point (5 ; 3). »",
        proof: [['seg', [8, 2], [12, 6], 1], ['pt', [8, 2], ''], ['pt', [12, 6], ''], ['pt', [10, 4], 'milieu']] },
      { lvl: '6e', title: 'Le chien de la fermière', at: [5, 3], who: { id: 'livr', name: 'La fermière', look: 'fermiere', off: [-0.5, -0.35] },
        deliver: { item: { name: 'le chien de la fermière', kind: 'dog', col: '#f5f5f4', col2: '#1f2937' }, spots: [[5, 9], [9, 5], [3, 9]],
          wrong: p => `« Ce n'est pas Domino ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même abscisse que moi, 5, et une ordonnée trois fois plus grande que la mienne. »` },
        clue: "La fermière est au point (5 ; 3). Son chien Domino a suivi le voleur : il a la même abscisse qu'elle, et une ordonnée trois fois plus grande. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Même abscisse : 5. Ordonnée : 3 × 3 = 9. Le point (5 ; 9), dans l'allée qui longe les éléphants.",
        found: "« Domino ! » Il était en (5 ; 9). « Il grogne vers la nurserie… Va voir le photographe : il a tout pris en photo. Son abscisse est le nombre de dizaines de 137, son ordonnée le chiffre des unités de 49. »",
        proof: [['seg', [5, 3], [5, 9], 1], ['pt', [5, 3], ''], ['pt', [5, 9], 'le bon']] },
      { lvl: '6e', title: 'Le photographe', at: [13, 9], who: { id: 'touriste', name: 'Le photographe', look: 'vacancier', off: [0.5, 0.4] },
        clue: "Le photographe : son abscisse est le nombre de dizaines de 137, son ordonnée est le chiffre des unités de 49.",
        hint: "Dans 137, il y a 13 dizaines (130) et 7 unités. Le chiffre des unités de 49 est 9.",
        found: "« 13 dizaines dans 137, et 9 unités dans 49 : (13 ; 9). Regarde ma photo : un chat rayé, une rondelle dans la gueule ! Il s'est caché là où l'abscisse vaut 2 × 7 et l'ordonnée la moitié de 6. »",
        quiz: { q: 'Quel est le nombre de dizaines de 205 ?', opts: ['20', '0', '2', '205'], ok: 0, why: '205 = 20 dizaines et 5 unités. Le chiffre des dizaines est 0, mais le nombre de dizaines est 20.' },
        proof: [['pt', [13, 9], '(13 ; 9)']] },
      { lvl: '6e', title: 'Le voleur', at: [14, 3], who: { id: 'chatrayure', ...THIEF('Le Chat Rayure', '#f59e0b', '#1f2937'), off: [-0.5, 0.45] },
        clue: "Le voleur se cache là où l'abscisse vaut 2 × 7 et l'ordonnée la moitié de 6.",
        hint: "2 × 7 = 14, et la moitié de 6 est 3 : le point (14 ; 3), devant la nurserie.",
        found: "Le Chat Rayure, tapi devant la nurserie ! « Miaou… 2 × 7 = 14 et la moitié de 6, c'est 3. Je voulais juste voir le lionceau. Tiens, ta rondelle. »",
        proof: [['pt', [14, 3], '(14 ; 3)']] }
    ]
  }
};
