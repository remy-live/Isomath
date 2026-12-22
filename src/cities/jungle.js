/* La Jungle des Nombres — palmeraies, temple perdu, cascades, totems, huttes, une crête rocheuse percée d'un tunnel, et des bêtes partout.
   Thèmes : échelle d'une carte, débit, hauteurs additionnées, division, multiplication, priorités de calcul. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { animAnimals } from '../world/rides.js';

export default {
  id: 'jungle',
  label: 'La Jungle des Nombres', icon: '🌴', meta: '1 carreau = 100 m • Pistes : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'jungle', seed: 331, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#cfe3b0', lot: '#c3dba0', pave: '#dccfa0', road: '#d8c99a', grass: '#b5d68c', mark: '#c9b889', hill: '#8a817c', hillTop: '#9cc56f', tunnel: '#57534e' },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['palms', 'hill H', 'hill H', 'palms', 'lm hutte S', 'lm hutte S | Village @15,15'],
        ['lm totem S', "lm cabanearbre S | Cabane dans l'Arbre @6,12", 'palms', 'lm cascade S', 'palms', 'lm hutte S'],
        ['lm hutte S | Hutte du Chaman @3,9', 'palms', 'lm temple S | Temple Perdu @9,9', 'palms', 'lm clairiere S | Clairière des Tigres @12,9', 'lm totem S | Totem @15,9'],
        ['palms', 'lm clairiere N | Clairière des Éléphants @6,6', 'palms', 'lm cascade N | Cascade @12,6', 'palms', 'hill V'],
        ['lm cabanearbre N', 'palms', 'lm totem N', 'palms', 'lm clairiere N | Clairière des Singes @15,3', 'hill V'],
        ['lm campement N | Campement @3,3', 'palms', 'lm hutte N', 'palms', 'palms', 'palms']
      ]
    });
    /* les bêtes (world/rides.js) */
    const poi = n => C.pois.find(p => p.name === n);
    animAnimals(C, poi('Clairière des Tigres'), 'tigre', 2, { r: 0.32, speed: 0.3 }); animAnimals(C, poi('Clairière des Éléphants'), 'elephant', 2, { r: 0.3, speed: 0.12 });
    animAnimals(C, poi('Clairière des Singes'), 'singe', 4, { r: 0.3, speed: 0.45, hop: true }); animAnimals(C, poi('Cascade'), 'crocodile', 1, { r: 0.22, speed: 0.08, z: 0.03, phase: 1.2 });
    animAnimals(C, poi('Temple Perdu'), 'perroquet', 3, { r: 0.9, speed: 0.9, z: 1.5 }); animAnimals(C, poi("Cabane dans l'Arbre"), 'perroquet', 2, { r: 0.7, speed: 0.8, z: 1.75 });
    C.traffic = [{ type: 'van', path: laneX(6, 1), s: 3, v: 0.7, col: '#a16207' }, { type: 'bike', path: laneY(9, 1), s: 6, v: 0.75, col: '#4d7c0f' }, { type: 'truck', path: laneY(15, -1), s: 10, v: 0.7, col: '#65a30d' }];
    C.boats = []; C.nWalkers = 16;
    C.spots = [
      { x: 7.5, y: 10.5, z: 1.4, icon: '🛕', title: 'Au sommet du temple', desc: 'Cinq degrés de 3 marches chacun : 15 marches à gravir.' },
      { x: 4.5, y: 16.5, z: 1.2, icon: '⛰️', title: 'Sous la roche', desc: 'Le tunnel traverse la crête : 100 m de long, un carreau tout rond.' }
    ];
    return C;
  },
  quest: {
    title: 'Le trésor de la Jungle des Nombres', piece: 'le niveau à bulle',
    intro: "Au cœur de la Jungle des Nombres, le Chat Liane saute d'arbre en arbre avec le niveau à bulle du Compas d'Or ! Carte au trésor, cascade, totem, temple perdu : chaque calcul te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: "L'exploratrice", at: [3, 3], who: { id: 'exploratrice', name: "L'exploratrice", look: 'exploratrice', off: [0.63, 0.63] },
        clue: "Commence par le Campement : l'exploratrice t'attend au carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat dans les lianes ? Il m'a volé ma carte ! Sur cette carte, 1 cm représente 2 km, et la cascade est à 6 cm du campement. La distance réelle, en kilomètres, est l'abscisse de la cascade ; la moitié de cette distance est son ordonnée. »" },
      { lvl: '6e', title: "L'échelle de la carte", at: [12, 6], who: { id: 'pecheurjungle', name: 'Le pêcheur de la cascade', look: 'pecheur', off: [-0.63, 0.63] },
        clue: "Sur la carte, 1 cm représente 2 km. La cascade est à 6 cm du campement : la distance réelle, en kilomètres, est son abscisse ; la moitié de cette distance est son ordonnée.",
        hint: '6 cm sur la carte : 6 fois 2 km. Puis prends la moitié.',
        found: "« Il a bu à la cascade ! » 6 × 2 = 12 km et 12 ÷ 2 = 6 : la Cascade est en (12 ; 6). « L'eau tombe à raison de 3 litres par seconde. Le nombre de litres tombés en 5 secondes est l'abscisse de l'endroit où il est allé ; son ordonnée est 9. »",
        proof: [['pt', [12, 6], '6 cm → 12 km']] },
      { lvl: '6e', title: 'Trois litres par seconde', at: [15, 9],
        clue: "La cascade verse 3 litres par seconde. Le nombre de litres tombés en 5 secondes est l'abscisse du lieu suivant ; son ordonnée est 9.",
        hint: '3 litres chaque seconde, pendant 5 secondes.',
        found: "Des griffures toutes fraîches sur le Totem ! 3 × 5 = 15 litres : (15 ; 9). Quelqu'un a gravé : « Ce totem empile 4 visages de 1,50 m. Sa hauteur, en mètres, est mon abscisse. Le double est mon ordonnée. »",
        proof: [['pt', [15, 9], '3 × 5 = 15 L']] },
      { lvl: '6e', title: 'Quatre visages', at: [6, 12], who: { id: 'rangerjungle', name: 'Le garde de la réserve', look: 'guide', off: [0.63, -0.63] },
        clue: "Le totem empile 4 visages de 1,50 m chacun. Sa hauteur, en mètres, est l'abscisse du lieu suivant ; le double de cette hauteur est son ordonnée.",
        hint: '4 × 1,50 m : quatre fois 1 m, et quatre fois 50 cm.',
        found: "« Il est monté dans ma cabane ! » 4 × 1,50 = 6 m et 2 × 6 = 12 : la Cabane dans l'Arbre est en (6 ; 12). « Mon échelle a 36 barreaux et il en grimpe 4 par seconde. Le nombre de secondes qu'il lui a fallu est l'abscisse de l'endroit où il est reparti, et aussi son ordonnée. »",
        quiz: { q: 'Quelle fraction de la hauteur du totem un seul visage représente-t-il ?', opts: ['Un quart', 'Un tiers', 'La moitié', 'Un sixième'], ok: 0, why: 'Le totem est fait de 4 visages de même hauteur : chacun en représente un quart, 1,50 m sur 6 m.' },
        proof: [['pt', [6, 12], '4 × 1,50 = 6 m']] },
      { lvl: '6e', title: "L'échelle de la cabane", at: [9, 9], who: { id: 'archeologue', name: "L'archéologue", look: 'archeologue', off: [0.63, -0.63] },
        clue: "L'échelle a 36 barreaux et le voleur en grimpe 4 par seconde. Le nombre de secondes nécessaires est l'abscisse du lieu suivant, et aussi son ordonnée.",
        hint: 'Combien de fois 4 dans 36 ?',
        found: "« Chut… il vient d'entrer dans le temple. » 36 ÷ 4 = 9 secondes : le Temple Perdu est en (9 ; 9). « Cette pyramide a 5 degrés de 3 marches chacun. Le nombre total de marches est l'abscisse de sa cachette, et aussi son ordonnée. » Mais le chaman t'appelle au tambour : il a besoin de toi !",
        proof: [['pt', [9, 9], '36 ÷ 4 = 9 s']] },
      { lvl: '5e', title: 'Le chat du chaman', at: [3, 9], who: { id: 'chaman', name: 'Le chaman', look: 'chaman', off: [0.63, 0.63] },
        deliver: { item: { name: 'le chat du chaman', kind: 'cat', col: '#facc15', col2: '#92400e' }, spots: [[9, 15], [15, 12], [9, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse (2 + 1) × 3 et d'ordonnée 20 − 5. »` },
        clue: "Avant de compter les marches, aide le chaman : son chat doré a filé dans les fougères. Trois chats dorés rôdent dans la jungle ; le sien est au carrefour d'abscisse (2 + 1) × 3 et d'ordonnée 20 − 5. Va le chercher (Espace) et ramène-le devant la Hutte du Chaman, en (3 ; 9).",
        hint: "(2 + 1) × 3 : les parenthèses d'abord. 20 − 5 pour l'ordonnée.",
        found: "« Jaguar ! Petit, mais fier. » (2 + 1) × 3 = 9 et 20 − 5 = 15 : il était en (9 ; 15). « Les esprits te remercient. Le voleur ? Compte les marches du temple. »",
        proof: [['pt', [9, 15], '(9 ; 15)']] },
      { lvl: '6e', title: 'Les marches du temple', at: [15, 15], who: { id: 'chatliane', ...THIEF('Le Chat Liane', '#4d7c0f', '#fde047'), off: [-0.63, -0.63] },
        clue: "La pyramide a 5 degrés de 3 marches chacun. Le nombre total de marches est l'abscisse de la cachette, et aussi son ordonnée.",
        hint: '5 degrés, 3 marches à chaque degré.',
        found: "Le Chat Liane, caché derrière une hutte du Village ! 5 × 3 = 15 marches : (15 ; 15). « Miaou… on ne peut plus voler tranquille dans cette jungle. Tenez, votre niveau à bulle. »",
        proof: [['pt', [15, 15], '5 × 3 = 15']] }
    ]
  }
};
