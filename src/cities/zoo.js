/* Le Zoo de Géomé — des enclos où les animaux tournent, une volière, une banquise, la ferme des enfants.
   Thèmes : rations (division), comparaison de tailles, durées, fractions d'un groupe, périmètre. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { animAnimals } from '../world/rides.js';

export default {
  id: 'zoo',
  label: 'Le Zoo de Géomé', icon: '🦁', meta: '1 carreau = 100 m • Allées : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'zoo', seed: 257, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#dfe9cf', lot: '#d6e3c4', pave: '#ece6d3', road: '#e2d9c2' },
      spawn: { x: 9.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm enclos S | Singes @3,15', 'trees', 'lm bassin S', 'park fountain', 'trees', 'lm enclos S | Lions @15,15'],
        ['trees', 'lm enclos S | Éléphants @6,12', 'park statue', 'lm voliere S | Volière @12,12', 'shop icecream S flat | Glacier du Zoo @15,12', 'trees'],
        ['lm enclos S | Zèbres @3,9', 'trees', 'lm ecurie S | Ferme des Enfants @9,9', 'shop cafe S mansard | Buvette @12,9', 'trees', 'lm bassin S | Banquise @15,9'],
        ['lm enclos N | Girafes @3,6', 'park fountain', 'trees', 'lm enclos N | Poneys @9,6', 'shop boutique N flat | Boutique Souvenirs @12,6', 'trees'],
        ['trees', 'lm voliere N', 'park kiosk', 'trees', 'lm enclos N | Petits Singes @15,3', 'park fountain'],
        ['parking | Parking du Zoo @3,3', 'trees', 'lm mairie N | Entrée du Zoo @9,3', 'shop bookshop N flat | Billetterie @12,3', 'trees', 'parking']
      ]
    });
    /* les animaux tournent dans leur enclos (world/rides.js) */
    const poi = n => C.pois.find(p => p.name === n);
    animAnimals(C, poi('Lions'), 'lion', 2, { r: 0.3, speed: 0.22 }); animAnimals(C, poi('Éléphants'), 'elephant', 1, { r: 0.24, speed: 0.12 });
    animAnimals(C, poi('Girafes'), 'girafe', 2, { r: 0.3, speed: 0.16 }); animAnimals(C, poi('Singes'), 'singe', 3, { r: 0.28, speed: 0.4, hop: true });
    animAnimals(C, poi('Petits Singes'), 'singe', 2, { r: 0.24, speed: 0.45, hop: true }); animAnimals(C, poi('Zèbres'), 'cheval', 2, { r: 0.3, speed: 0.28 });
    animAnimals(C, poi('Poneys'), 'cheval', 1, { r: 0.26, speed: 0.2 }); animAnimals(C, poi('Banquise'), 'manchot', 4, { r: 0.42, speed: 0.14, hop: true, z: 0.1 });
    C.traffic = [
      { type: 'icecream', path: laneX(6, 1), s: 3, v: 0.7, col: '#f472b6' }, { type: 'bike', path: laneX(12, -1), s: 8, v: 0.8, col: '#16a34a' },
      { type: 'van', path: laneY(9, 1), s: 5, v: 0.7, col: '#facc15' }, { type: 'bike', path: laneY(15, -1), s: 11, v: 0.8, col: '#f97316' }
    ];
    C.boats = []; C.nWalkers = 24;
    C.spots = [
      { x: 4.5, y: 13.5, z: 0.5, icon: '🐘', title: 'Le repas de l\'éléphant', desc: '150 kg de foin par jour : plus d\'une tonne par semaine (7 × 150 = 1 050 kg).' },
      { x: 16.5, y: 10.5, z: 0.4, icon: '🐧', title: 'Les manchots', desc: 'Quatre manchots à la queue leu leu : un quart de tour d\'écart, 90 degrés entre deux.' }
    ];
    return C;
  },
  quest: {
    title: 'Évasion au Zoo de Géomé', piece: 'la rondelle',
    intro: "Au Zoo de Géomé, le Chat Rayure s'est glissé entre les enclos avec la rondelle du Compas d'Or ! Rations de foin, tailles des girafes, repas des manchots : chaque calcul te donne les coordonnées de l'enclos suivant.",
    steps: [
      { lvl: '6e', title: 'La soigneuse', at: [9, 3], who: { id: 'soigneuse', name: 'La soigneuse', look: 'soigneur', off: [0.63, 0.63] },
        clue: "Commence par l'Entrée du Zoo : la soigneuse t'attend au carrefour (9 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat rayé ? Il a sauté dans mon chariot de foin ! L'éléphant mange 150 kg de foin par jour. Le nombre de jours qu'il met à manger 900 kg est l'abscisse de son enclos ; le double est son ordonnée. »" },
      { lvl: '6e', title: 'Le foin de l\'éléphant', at: [6, 12], who: { id: 'soigneurelephant', name: 'Le soigneur des éléphants', look: 'palefrenier', off: [0.63, -0.63] },
        clue: "L'éléphant mange 150 kg de foin par jour. Le nombre de jours qu'il met à manger 900 kg est l'abscisse de son enclos ; le double est son ordonnée.",
        hint: 'Combien de fois 150 dans 900 ? Essaie : 150 × 2, × 4, × 6…',
        found: "« Il a filé entre les pattes de Bertha ! » 900 ÷ 150 = 6 jours, et 2 × 6 = 12 : les Éléphants sont en (6 ; 12). « Il regardait les girafes. La mère mesure 4,50 m et son girafon 1,50 m. Combien de fois la mère est-elle plus grande ? C'est l'abscisse de leur enclos. La somme des deux tailles, en mètres, est son ordonnée. »",
        proof: [['pt', [6, 12], '900 ÷ 150 = 6']] },
      { lvl: '6e', title: 'La girafe et son girafon', at: [3, 6],
        clue: "La girafe mesure 4,50 m et son girafon 1,50 m. Le nombre de fois où la mère est plus grande que son petit est l'abscisse de leur enclos ; la somme des deux tailles, en mètres, est son ordonnée.",
        hint: '1,50 + 1,50 + 1,50 = 4,50 : combien de fois ? Puis 4,50 + 1,50.',
        found: "Une touffe de poils rayés sur la clôture des Girafes ! 4,50 ÷ 1,50 = 3 et 4,50 + 1,50 = 6 : (3 ; 6). Un panneau annonce : « Repas des manchots dans un quart d'heure. Il dure 9 minutes. » Et, griffonné : « Les minutes d'attente : mon abscisse. La durée du repas : mon ordonnée. »",
        quiz: { q: 'Le girafon mesure 1,50 m. Quelle fraction de la taille de sa mère (4,50 m) cela représente-t-il ?', opts: ['Un tiers', 'La moitié', 'Un quart', 'Trois quarts'], ok: 0, why: '3 × 1,50 = 4,50 : il faut trois girafons pour faire la hauteur de la mère. Le girafon mesure donc un tiers de sa taille.' },
        proof: [['pt', [3, 6], '(3 ; 6)']] },
      { lvl: '6e', title: 'Le repas des manchots', at: [15, 9], who: { id: 'veterinaire', name: 'La vétérinaire', look: 'veterinaire', off: [-0.63, 0.63] },
        clue: "Le repas des manchots commence dans un quart d'heure et dure 9 minutes. Le nombre de minutes d'attente est l'abscisse du lieu ; la durée du repas est son ordonnée.",
        hint: "Un quart d'heure : 60 minutes partagées en 4.",
        found: "« Il a volé un poisson ! » 60 ÷ 4 = 15 minutes : la Banquise est en (15 ; 9). « J'ai 36 manchots. Un tiers nage dans le bassin : ce nombre est l'abscisse de l'endroit où il est parti. Les autres se partagent en deux groupes égaux sur la glace : la taille d'un groupe est son ordonnée. »",
        proof: [['seg', [3, 6], [15, 9]], ['pt', [15, 9], '15 min ; 9 min']] },
      { lvl: '6e', title: 'Trente-six manchots', at: [12, 12], who: { id: 'touriste', name: 'Le photographe', look: 'vacancier', off: [0.63, -0.63] },
        clue: "Sur 36 manchots, un tiers nage : ce nombre est l'abscisse du lieu. Les autres se partagent en deux groupes égaux : la taille d'un groupe est son ordonnée.",
        hint: '36 ÷ 3 nagent. Il en reste 36 − 12, à partager en 2.',
        found: "« Je l'ai en photo, sous la Volière ! » 36 ÷ 3 = 12 nagent ; il en reste 24, soit deux groupes de 12 : (12 ; 12). « Il a lu le panneau des lions : un enclos rectangulaire de 50 m sur 25 m. » Mais la fermière t'appelle : elle a besoin de toi !",
        proof: [['pt', [12, 12], '36 ÷ 3 = 12']] },
      { lvl: '6e', title: 'Le chien de la fermière', at: [9, 9], who: { id: 'fermiere', name: 'La fermière', look: 'fermiere', off: [0.63, 0.63] },
        deliver: { item: { name: 'le chien de la fermière', kind: 'dog', col: '#f8fafc', col2: '#1f2937' }, spots: [[12, 3], [3, 12], [12, 9]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour dont l'abscisse est les trois quarts de 16 et l'ordonnée le cinquième de 15. »` },
        clue: "Avant d'aller voir les lions, aide la fermière : son chien de berger s'est sauvé de la Ferme des Enfants. Trois chiens blancs courent dans le zoo ; le sien est au carrefour dont l'abscisse est les trois quarts de 16 et l'ordonnée le cinquième de 15. Va le chercher (Espace) et ramène-le devant la Ferme, en (9 ; 9).",
        hint: "Un quart de 16, c'est 4 : il en faut trois. Le cinquième de 15 : 15 ÷ 5.",
        found: "« Réglisse ! Viens garder tes brebis ! » Les trois quarts de 16 font 12, le cinquième de 15 fait 3 : il était en (12 ; 3). « Merci ! Les lions ? Calcule le tour de leur enclos. »",
        proof: [['pt', [12, 3], '(12 ; 3)']] },
      { lvl: '6e', title: "Le tour de l'enclos", at: [15, 15], who: { id: 'chatrayure', ...THIEF('Le Chat Rayure', '#f59e0b', '#1f2937'), off: [-0.63, -0.63] },
        clue: "L'enclos des lions est un rectangle de 50 m sur 25 m. Son périmètre, en dizaines de mètres, est l'abscisse de la cachette, et aussi son ordonnée.",
        hint: 'Périmètre : 2 × (50 + 25). Puis 1 dizaine de mètres = 10 m.',
        found: "Le Chat Rayure, tout petit devant ses cousins les lions ! 2 × (50 + 25) = 150 m, soit 15 dizaines de mètres : (15 ; 15). « Miaou… ils rugissent trop fort. Reprenez votre rondelle ! »",
        proof: [['pt', [15, 15], '2 × (50 + 25) = 150 m']] }
    ]
  }
};
