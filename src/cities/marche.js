/* Le marché de Géomé — une vraie place de marché, sans rues : la halle au milieu, des étals tout autour, la fontaine, le triporteur du livreur.
   Repère : origine dans le coin de la place, 1 carreau = 5 m, coordonnées de 0 à 14 (6e : prix, masses, monnaie, proportionnalité, fractions).
   Huit manipulations : le triporteur (un tour de la halle), la balance, la caisse, la meule de fromage, les cageots (des tours de Hanoï),
   les arrosoirs de la fontaine (un transvasement), la cloche du marché, les fruits à ramasser. Et aussi : la course d'orientation, la poursuite de Radis. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const PAVE = '#e3dccb', HALLE = [7, 7.6], FANIONS = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6'];
const TOURNEE = [[4.6, 5.2], [9.4, 5.2], [9.4, 10.0], [4.6, 10.0], [4.6, 5.2]];   /* le tour de la halle en triporteur */

export default {
  id: 'marche',
  label: 'Le marché de Géomé', icon: '🛒', meta: '1 carreau = 5 m • origine dans le coin de la place', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('marche', { half: 7, origin: 'coin', ground: PAVE, seed: 541, walkers: 11, crowd: ['shopper', 'elder', 'kid', 'shopper', 'epicier', 'shopper', 'fleuriste', 'kid', 'plain', 'shopper', 'fromagere'] });
    const X = L.X, Y = L.Y;
    /* ---------- la place : un damier de pavés, la halle, la fontaine ---------- */
    L.rect(3.6, 4.4, 10.4, 10.8, '#d8d0bc');
    L.lm('marche', HALLE[0], HALLE[1], 0, 'La halle', { s: 1.6, at: [7, 8], text: 'La halle couverte : poissons, viandes et fromages au frais.' });
    L.prop('fountain', 7, 12.2, 0.5); L.poi('La fontaine', 7, 12.2, 0.8, 'La fontaine de la place : les marchands y remplissent leurs arrosoirs.');
    /* ---------- les étals ---------- */
    [[2.0, 6.6, 1.57, '#d13448', 'fruits'], [2.0, 9.0, 1.57, '#16a34a', 'flowers'], [12.0, 6.2, -1.57, '#f59e0b', 'fruits'], [12.0, 10.4, -1.57, '#2563eb', 'flowers'], [4.6, 3.4, 0, '#7c3aed', 'fruits'], [9.8, 3.4, 0, '#d13448', 'cheese']]
      .forEach(([x, y, a, col, goods]) => L.prop('stall', x, y, a, col, '#fefce8', goods));
    [[2.0, 3.6, 1.57, '#f59e0b', 'cheese'], [3.4, 13.3, 3.14, '#0ea5e9', 'fruits'], [12.9, 13.3, 3.14, '#16a34a', 'flowers']].forEach(([x, y, a, col, goods]) => L.prop('stall', x, y, a, col, '#fefce8', goods));
    /* ---------- les guirlandes de fanions, des quatre mâts jusqu'au toit de la halle ---------- */
    for (const [x, y] of [[3.6, 4.4], [10.4, 4.4], [10.4, 10.8], [3.6, 10.8]]) {
      L.cyl(x, y, 0.04, 1.5, '#78350f'); L.rod([x, y, 1.5], [HALLE[0], HALLE[1], 2.0], 0.008, '#44403c');
      for (let k = 1; k < 9; k++) { const u = k / 9; L.box(x + (HALLE[0] - x) * u, y + (HALLE[1] - y) * u, 0.1, 0.1, 0.1, FANIONS[k % FANIONS.length], { z: 1.37 + 0.5 * u, ghost: true }); }
    }
    /* ---------- cageots, tonneaux, bancs, réverbères, arbres, la camionnette du fromager ---------- */
    for (const [x, y, col] of [[1.2, 7.8, '#b45309'], [1.25, 10.1, '#a16207'], [12.9, 5.0, '#b45309'], [5.8, 2.9, '#a16207'], [12.8, 9.4, '#b45309']]) { L.box(x, y, 0.3, 0.26, 0.16, col, { top: '#fde68a' }); L.box(x + 0.04, y, 0.26, 0.22, 0.14, col, { z: 0.16, top: '#84cc16', ghost: true }); }
    L.prop('barrels', 13.1, 7.3); L.prop('bench', 7, 13.4, 0); L.prop('bench', 0.7, 8.4, 1.57); L.prop('lamp', 5.4, 0.7); L.prop('lamp', 10.6, 0.7); L.prop('lamp', 0.7, 11.0); L.prop('lamp', 13.4, 11.9);
    for (const [x, y] of [[0.7, 0.7], [13.3, 0.7], [0.7, 13.4], [5.3, 13.4]]) L.prop('tree', x, y, 'round');
    L.prop('car', 13.3, 4.0, 0, '#f8fafc');
    L.poi('Les étals', 2.0, 7.8, 0.9, 'Les étals des maraîchers : pommes, poires, carottes et poireaux.');
    /* ---------- la balance et la caisse de l'étal aux pommes ---------- */
    L.box(3.4, 6.6, 0.4, 0.4, 0.5, '#94a3b8', { top: '#e2e8f0' });
    const balance = L.gadget({ id: 'balance', x: 4.1, y: 6.6, at: [3.4, 6.6, 1.0], r: 0.5, name: 'La balance du maraîcher', verb: 'Peser sur', icon: '⚖️', dur: 2,
      text: "La balance de l'étal. Les pommes sont à 2,40 € le kilo. Une cliente en prend 2,5 kg.",
      ask: { q: 'Combien paie-t-elle, en euros ?', answer: 6, hint: '2 kg : 4,80 €. Un demi-kilo : 1,20 €. Additionne.' }, again: 'Deux kilos et demi de pommes : 6 € tout rond.' });
    fxShow(L, balance, [makeBallPart(-0.06, 0, 0.05, 0.05, 6, 4, '#dc2626'), makeBallPart(0.05, 0.04, 0.05, 0.05, 6, 4, '#84cc16'), makeBallPart(0.02, -0.06, 0.05, 0.05, 6, 4, '#dc2626')], 3.4, 6.6, 0.5, u => M4.T(0, 0, -0.04 * Math.sin(u * Math.PI)));
    L.box(8.9, 3.4, 0.36, 0.3, 0.5, '#1f2937', { top: '#475569' });
    const caisse = L.gadget({ id: 'caisse', x: 8.9, y: 4.1, at: [8.9, 3.4, 1.0], r: 0.45, name: 'La caisse', verb: 'Rendre la monnaie à', icon: '💶', dur: 1.8,
      text: "La caisse du primeur. Un client achète pour 13,65 € de légumes et tend un billet de 20 €.",
      ask: { q: 'Combien de centimes faut-il lui rendre ?', answer: 635, hint: 'De 13,65 à 14 : 35 centimes. De 14 à 20 : 6 €. En tout 6,35 €.' }, again: 'Ding ! 6,35 € de monnaie.' });
    fxShow(L, caisse, [makeBoxPart(-0.15, -0.1, 0, 0.3, 0.2, 0.05, '#475569', '#facc15', { includeBottom: true })], 8.9, 3.6, 0.3, u => M4.T(0, 0.18 * Math.sin(u * Math.PI), 0));
    /* ---------- la meule de fromage ---------- */
    L.box(12.0, 8.3, 0.7, 0.7, 0.45, '#fef3c7', { top: '#a16207' }); L.cyl(12.0, 8.3, 0.28, 0.12, '#fde047', { z: 0.45, top: '#fef08a', ghost: true, n: 16 });
    L.gadget({ id: 'fromage', x: 11.2, y: 8.3, at: [12.0, 8.3, 1.1], r: 0.5, name: 'La meule de fromage', verb: 'Couper', icon: '🧀', dur: 2,
      text: "Une meule de comté de 40 kg. La fromagère en a déjà vendu les trois huitièmes ce matin.",
      ask: { q: 'Combien de kilogrammes de fromage reste-t-il ?', answer: 25, hint: 'Un huitième de 40 kg, c\'est 5 kg. Trois huitièmes : 15 kg de vendus.' }, again: 'Une belle part : un huitième de meule, 5 kg.' });
    /* ---------- le triporteur : un tour de la halle ---------- */
    const roule = () => (GAD.ride === tri ? Math.min(1, Math.max(0, (tri.t / tri.ride.dur - 0.08) / 0.84)) : 0);
    const tri = L.gadget({ id: 'triporteur', x: TOURNEE[0][0] - 0.7, y: TOURNEE[0][1] - 0.5, at: [TOURNEE[0][0], TOURNEE[0][1], 0.9], r: 0.5, name: 'Le triporteur', verb: 'Enfourcher', icon: '🚲', dur: 11,
      text: "Le triporteur du livreur. Le tour de la halle est un carré de 24 m de côté, et le livreur pédale à 4 mètres par seconde.",
      ask: { q: 'Combien de secondes dure un tour de halle ?', answer: 24, hint: 'Périmètre du carré : 4 × 24 = 96 m. À 4 m par seconde : 96 ÷ 4.' },
      ride: { dur: 11, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOURNEE, roule()); return [X(q[0] - 0.7 * (1 - on)), Y(q[1] - 0.5 * (1 - on)), 0.18 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[1320, 0.1, 'sine', 0.05, 0.9], [1320, 0.1, 'sine', 0.05, 1.1]], landed: 'Un tour de halle : 96 m en 24 secondes. Dring, dring !' });
    L.solidCirc(TOURNEE[0][0] + 0.1, TOURNEE[0][1], 0.3);
    L.anim([makeBoxPart(0.1, -0.2, 0.1, 0.36, 0.4, 0.2, '#92400e', '#fde68a', { includeBottom: true }), makeRodPart([-0.3, 0, 0.14], [0.1, 0, 0.2], 0.02, '#dc2626'), makeCylPart(-0.3, 0, 0.02, 0.12, 0.03, 10, '#1f2937', '#1f2937'), makeCylPart(0.28, -0.22, 0.02, 0.1, 0.03, 10, '#1f2937', '#1f2937'), makeCylPart(0.28, 0.22, 0.02, 0.1, 0.03, 10, '#1f2937', '#1f2937')],
      () => { const q = polyAt(TOURNEE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    /* ---------- les cageots à empiler : des tours de Hanoï ---------- */
    L.box(11.4, 12.4, 1.4, 0.5, 0.06, '#a16207', { top: '#ca8a04' }); const pile = { fait: false };
    const jeuCageots = L.gadget({ id: 'cageots', x: 11.4, y: 11.7, at: [11.4, 12.4, 0.9], r: 0.5, name: 'Les cageots', verb: 'Empiler', icon: '📦', dur: 1.5,
      text: "Trois cageots empilés sur une palette, du plus grand au plus petit. Il faut déplacer la pile sur la palette de droite, un cageot à la fois, sans jamais poser un grand sur un petit : il l'écraserait.",
      game: { kind: 'hanoi', n: 3, skin: { nom: ['cageot', 'cageots'], cols: ['#f59e0b', '#d97706', '#b45309'] }, rule: 'Amène les trois cageots sur l\'emplacement de droite. Touche un emplacement pour prendre le cageot du dessus, puis un autre pour le poser. Jamais un grand sur un petit.' },
      fire: () => { pile.fait = true; }, again: 'Sept coups, pas un de moins : 2 × 2 × 2 − 1.' });
    [0.44, 0.34, 0.24].forEach((w, k) => L.anim([makeBoxPart(-w / 2, -0.2, 0, w, 0.4, 0.14, ['#b45309', '#d97706', '#f59e0b'][k], '#fde68a')], () => (L.atTable(jeuCageots) ? M4.T(0, 0, -50) : M4.T(X(11.4 + (pile.fait ? 0.46 : -0.46)), Y(12.4), 0.07 + k * 0.145))));
    /* ---------- les arrosoirs de la fontaine, la cloche ---------- */
    L.gadget({ id: 'arrosoirs', x: 8.6, y: 11.5, at: [8.4, 12.1, 0.8], r: 0.45, name: 'Les arrosoirs', verb: 'Remplir', icon: '🚿', dur: 2,
      text: "La fleuriste a besoin d'exactement 5 litres d'eau pour ses bouquets. À la fontaine, deux arrosoirs sans graduation : un de 7 litres et un de 4 litres.",
      prop() { L.cyl(8.2, 12.0, 0.13, 0.22, '#16a34a', { top: '#15803d' }); L.cyl(8.55, 12.3, 0.1, 0.16, '#0ea5e9', { top: '#0369a1' }); },
      game: { kind: 'jugs', a: 7, b: 4, goal: 5, names: ["l'arrosoir de 7 L", "l'arrosoir de 4 L"], rule: 'Obtiens exactement 5 litres dans un des deux arrosoirs. Tu peux en remplir un à la fontaine, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Cinq litres : 4 + 4 + 4 − 7 = 5.' });
    for (const d of [-0.3, 0.3]) L.cyl(1.4 + d, 12.6, 0.04, 1.0, '#78350f'); L.rod([1.1, 12.6, 1.0], [1.7, 12.6, 1.0], 0.03, '#78350f');
    const cloche = L.gadget({ id: 'cloche', x: 1.4, y: 11.9, at: [1.4, 12.6, 1.3], r: 0.45, name: 'La cloche du marché', verb: 'Sonner', icon: '🔔', dur: 2.2,
      text: "La cloche du placier : elle sonne l'ouverture à 7 h 30 et la fermeture à 13 h 15.",
      ask: { q: 'Combien de minutes le marché reste-t-il ouvert ?', answer: 345, hint: 'De 7 h 30 à 13 h 30 : 6 heures, soit 360 minutes. Retire 15 minutes.' }, sfx: [[784, 0.6, 'sine', 0.08, 0], [784, 0.6, 'sine', 0.07, 0.6], [784, 0.9, 'sine', 0.06, 1.2]], again: 'Dong ! Dong ! Dong !' });
    fxMove(L, cloche, [makeCylPart(0, 0, -0.26, 0.13, 0.22, 10, '#ca8a04', '#eab308'), makeBallPart(0, 0, -0.3, 0.04, 6, 4, '#78350f')], 1.4, 12.6, 1.0, u => M4.RX(0.5 * Math.sin(u * Math.PI * 6) * (1 - u)));
    /* ---------- cinq fruits tombés des étals ---------- */
    [[3.2, 1.4], [12.8, 1.6], [0.8, 5.2], [9.6, 13.2], [13.2, 10.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'fruit' + i, group: 'fruits', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les fruits tombés' : 'Un fruit tombé', verb: 'Ramasser', icon: '🍎',
        done: 'Cinq pommes de 200 g : un kilo tout juste, soit 2,40 € de fruits sauvés.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.06, 0.06, 8, 5, ['#dc2626', '#84cc16', '#f59e0b', '#dc2626', '#facc15'][i])]);
    });
    /* ---------- les gens du marché ---------- */
    L.cast(5.6, 4.4, 'Un maraîcher', 'epicier', "« Mes carottes : 1,80 € le kilo, ou 5 € les trois kilos. Par trois, tu gagnes 40 centimes ! »");
    L.cast(10.8, 6.6, 'La fromagère', 'fromagere', "« Une meule de 40 kg, coupée en huit : des parts de 5 kg. Et chaque part en huit encore : des morceaux de 625 g. »");
    L.cast(6.2, 12.8, 'Une fleuriste', 'fleuriste', "« Mes bouquets ont 12 tulipes : 9 €. Cela met la tulipe à 75 centimes. »");
    L.cast(2.6, 11.2, 'Une cliente', 'grandmere', "« J'ai 20 €. Du fromage à 8,50 €, des pommes à 6 € : il me restera 5,50 € pour les fleurs. »");
    L.spot(7, 12.2, 0.9, '⛲', 'La fontaine', 'Le débit de la fontaine : 12 litres par minute. Un arrosoir de 4 litres se remplit en 20 secondes.');
    L.course(9.6, 1.2, 'Le garde champêtre', 'gardien');
    L.chase(5, 2, 'Radis le chapardeur', { col: '#f472b6', col2: '#166534', boast: 'J\'ai goûté une fraise sur chaque étal.' });
    L.spawn(7, 0.8);
    return C;
  },
  quest: {
    title: 'La rondelle du marché', piece: 'la rondelle de cuivre',
    intro: "Bienvenue au marché de Géomé ! Pas de rues : une grande place pavée, une halle, des étals. L'origine du repère est dans le coin de la place, et 1 carreau = 5 m. Ce matin, la rondelle de cuivre du Compas d'Or, que le placier gardait dans sa sacoche, a disparu. Interroge les marchands, et essaie tout : balance, triporteur, cageots !",
    steps: [
      { lvl: '6e', title: 'Le placier', at: [7, 2], who: { id: 'placier', name: 'Le placier', look: 'gardien', off: [-0.55, 0.3] },
        clue: "Le placier du marché t'attend à l'entrée de la place, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : tout près de l'entrée.",
        found: "« Ma sacoche a été fouillée pendant que j'installais les étals ! La maraîchère a vu une ombre. Son abscisse : le prix, en euros, de 2 kg de pommes à 1,50 € le kilo. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour un achat de 5 €. »" },
      { lvl: '6e', title: 'La maraîchère', at: [3, 5], who: { id: 'maraichere', name: 'La maraîchère', look: 'jardiniere', off: [-0.55, 0.3] },
        clue: "La maraîchère. Son abscisse : le prix, en euros, de 2 kg de pommes à 1,50 € le kilo. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour un achat de 5 €.",
        hint: "2 × 1,50 € = 3 €. Et 10 − 5 = 5 €. Le point (3 ; 5).",
        found: "« Une ombre à plumes, qui sautillait ! Elle a filé vers la halle. Le fromager : son abscisse vaut 5,50 × 2, son ordonnée 2,40 + 2,60. »",
        quiz: { q: 'Des poires à 3,20 € le kilo. Combien coûtent 500 g ?', opts: ['1,60 €', '6,40 €', '16 €', '0,64 €'], ok: 0, why: '500 g, c\'est un demi-kilo : la moitié de 3,20 €, soit 1,60 €.' },
        proof: [['pt', [3, 5], '(3 ; 5)']] },
      { lvl: '6e', title: 'Le fromager', at: [11, 5], who: { id: 'fromager', name: 'Le fromager', look: 'cuisinier', off: [-0.3, 0.6] },
        clue: "Le fromager. Son abscisse : 5,50 × 2. Son ordonnée : 2,40 + 2,60.",
        hint: "5,50 × 2 = 11. Et 2,40 + 2,60 = 5. Le point (11 ; 5).",
        found: "« Elle a volé un bout de comté au passage ! Et le chien de la fleuriste lui a couru après. La fleuriste est au point (4 ; 12). »",
        proof: [['pt', [11, 5], '(11 ; 5)']] },
      { lvl: '6e', title: 'Le chien de la fleuriste', at: [4, 12], who: { id: 'livr', name: 'La fleuriste', look: 'fleuriste', off: [-0.55, 0.3] },
        deliver: { item: { name: 'le chien de la fleuriste', kind: 'dog', col: '#f5f5f4', col2: '#d97706' }, spots: [[10, 12], [8, 10], [10, 9]],
          wrong: p => `« Ce n'est pas Pissenlit ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même ordonnée que moi, 12, et son abscisse vaut la mienne multipliée par 2,5. »` },
        clue: "La fleuriste est au point (4 ; 12). Son chien a la même ordonnée qu'elle. L'abscisse du chien vaut celle de la fleuriste multipliée par 2,5. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "4 × 2,5 = 10 (deux fois 4, plus la moitié de 4). Même ordonnée : 12. Le point (10 ; 12).",
        found: "« Pissenlit ! » Il était en (10 ; 12), près des cageots. « Il grogne devant l'ardoise du marchand d'œufs, au point (5 ; 11)… Quelqu'un a écrit dessus à la craie ! »",
        proof: [['seg', [4, 12], [10, 12], 1], ['pt', [4, 12], ''], ['pt', [10, 12], 'le bon']] },
      { lvl: '6e', title: "L'ardoise du marchand d'œufs", at: [9, 6],
        code: { kind: 'mots', msg: [['Abscisse : N + 🥚'], ["Ordonnée : une demi-douzaine d'œufs"]], sign: { at: [5, 11], name: "l'ardoise du marchand d'œufs", read: "Quelqu'un a écrit à la craie sur l'ardoise. Tu recopies le rébus." } },
        clue: "Sur l'ardoise du marchand d'œufs, au point (5 ; 11), quelqu'un a laissé un rébus à la craie. Lis-le à voix haute pour trouver deux nombres, puis va à ce point.",
        hint: "Un rébus se lit avec les sons : la lettre N, puis un œuf… dis-le vite ! Et une douzaine, c'est 12 : combien pour la moitié ?",
        trace: 'plume:#1f2937+mot', found: "« N » puis « œuf » : NEUF. Une demi-douzaine : 12 ÷ 2 = 6. Le point (9 ; 6) ! Une plume noire et blanche, et un bout de papier : « Le voleur : abscisse, le nombre de pièces de 50 centimes qu'il faut pour faire 6 € ; ordonnée, le nombre de billets de 5 € qu'il faut pour faire 15 €. »",
        quiz: { q: 'Le marchand range ses œufs par douzaines. Combien d\'œufs dans 3 douzaines et demie ?', opts: ['42', '36', '38', '45'], ok: 0, why: '3 × 12 = 36, et une demi-douzaine, c\'est 6 : 36 + 6 = 42.' },
        proof: [['pt', [9, 6], '(9 ; 6)']] },
      { lvl: '6e', title: 'Le voleur', at: [12, 3], who: { id: 'piemonnaie', ...THIEF('La Pie Monnaie', '#111827', '#f8fafc'), off: [0.5, -0.4] },
        clue: "Le voleur. Son abscisse : le nombre de pièces de 50 centimes qu'il faut pour faire 6 €. Son ordonnée : le nombre de billets de 5 € qu'il faut pour faire 15 €.",
        hint: "Deux pièces de 50 centimes font 1 € : il en faut 12 pour 6 €. Et 15 ÷ 5 = 3 billets. Le point (12 ; 3).",
        found: "La Pie Monnaie, perchée sur un cageot ! « Crôa… 12 pièces, 3 billets. Tout ce qui est rond et qui brille est à moi ! Bon… tiens, ta rondelle. »",
        proof: [['pt', [12, 3], '(12 ; 3)']] }
    ]
  }
};
