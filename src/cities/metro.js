/* Le Métro de Géomé-Ville — un monde souterrain : stations carrelées, couloirs à piliers, guichets, plans du réseau,
   et des rames qui roulent dans les galeries en passant sous de vrais tunnels (îlots « hill » reliés, voir world/grid-city.js).
   Thèmes : fréquence des rames, durées, tickets, nombres relatifs (niveaux), vitesse. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'metro',
  label: 'Le Métro', icon: '🚇', meta: '1 carreau = 100 m • Galeries : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'metro', seed: 307, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#59616e', lot: '#667080', pave: '#8892a2', road: '#3a404b', grass: '#667080', mark: '#facc15', skirtA: '#2b303a', skirtB: '#22262e', hill: '#4b5563', hillTop: '#5b6575', tunnel: '#facc15', bare: true },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['hill H', 'hill H', 'lm stationmetro S | Station Sommet @9,15', 'hill H', 'hill H', 'lm escaliermetro S | Sortie Parc @15,15'],
        ['lm planmetro S | Plan du Réseau @3,12', 'lm piliers S', 'hill V', 'lm guichet S | Guichet @12,12', 'lm piliers S', 'lm stationmetro S | Station Angle @15,12'],
        ['lm stationmetro S | Station Abscisse @3,9', 'shop bookshop S flat | Kiosque à Journaux @6,9', 'hill V', 'lm piliers S', 'shop cafe S flat | Café du Quai @12,9', 'lm piliers S'],
        ['lm piliers N', 'lm stationmetro N | Station Centrale @6,6', 'lm depot N | Dépôt des Rames @9,6', 'lm piliers N', 'lm stationmetro N | Station Ordonnée @15,6', 'lm piliers N'],
        ['hill H', 'hill H', 'lm piliers N', 'shop boutique N flat | Objets Trouvés @12,3', 'lm piliers N', 'hill V'],
        ['lm escaliermetro N | Entrée Mairie @3,3', 'lm guichet N', 'lm piliers N', 'lm planmetro N', 'lm piliers N', 'hill V']
      ]
    });
    C.indoor = true; C.noDecor = true; C.bg = [0.09, 0.1, 0.13];   /* sous terre : ni pluie ni neige, ni oiseaux, ni mobilier de rue */
    /* les rames : une couleur par ligne, dans les galeries */
    C.traffic = [
      { type: 'metro', path: laneX(3, 1), s: 2, v: 0.9, col: '#dc2626' }, { type: 'metro', path: laneX(9, -1), s: 7, v: 0.9, col: '#2563eb' }, { type: 'metro', path: laneX(15, 1), s: 12, v: 0.9, col: '#16a34a' },
      { type: 'metro', path: laneY(6, 1), s: 4, v: 0.9, col: '#facc15' }, { type: 'metro', path: laneY(12, -1), s: 9, v: 0.9, col: '#7c3aed' }, { type: 'metro', path: laneY(15, 1), s: 14, v: 0.9, col: '#f97316' }
    ];
    C.boats = []; C.nWalkers = 18;
    C.spots = [
      { x: 4.5, y: 16.5, z: 1.2, icon: '🚇', title: 'Sous la colline', desc: 'Une rame toutes les 4 minutes : 15 rames par heure dans ce tunnel.' },
      { x: 7.5, y: 7.5, z: 0.9, icon: '🕓', title: 'Heure de pointe', desc: 'Entre deux stations, 90 secondes : une minute et demie.' }
    ];
    return C;
  },
  quest: {
    title: 'Le fantôme du Métro', piece: 'la goupille',
    intro: "Dans les galeries du Métro, on parle d'un fantôme… C'est le Chat Tunnel, qui file de station en station avec la goupille du Compas d'Or ! Rames, tickets, niveaux sous la surface : chaque calcul te donne les coordonnées de la station suivante.",
    steps: [
      { lvl: '6e', title: 'Le contrôleur', at: [3, 3], who: { id: 'controleur', name: 'Le contrôleur', look: 'controleur', off: [0.63, 0.63] },
        clue: "Commence par l'Entrée Mairie : le contrôleur t'attend au carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Il a sauté par-dessus le portillon ! Une rame passe toutes les 4 minutes, et il en a laissé passer pendant 24 minutes avant de monter. Le nombre de rames qu'il a vues passer est l'abscisse de sa station, et aussi son ordonnée. »" },
      { lvl: '6e', title: 'Une rame toutes les 4 minutes', at: [6, 6], who: { id: 'conductrice', name: 'La conductrice', look: 'conductrice', off: [0.63, -0.63] },
        clue: "Une rame passe toutes les 4 minutes. Le nombre de rames qui passent en 24 minutes est l'abscisse de la station, et aussi son ordonnée.",
        hint: 'Combien de fois 4 minutes dans 24 minutes ?',
        found: "« Il est monté dans ma rame ! » 24 ÷ 4 = 6 : la Station Centrale est en (6 ; 6). « Il est resté 10 stations. Entre deux stations, je mets 90 secondes. La durée de son voyage, en minutes, est l'abscisse de la station où il est descendu. Son ordonnée ne change pas. »",
        proof: [['pt', [6, 6], '24 ÷ 4 = 6']] },
      { lvl: '5e', title: 'Dix stations', at: [15, 6],
        clue: "Le voleur voyage pendant 10 stations ; entre deux stations, la rame met 90 secondes. La durée du voyage, en minutes, est l'abscisse de la station ; son ordonnée ne change pas.",
        hint: '10 × 90 secondes = 900 secondes. Puis 60 secondes font une minute.',
        found: "Un ticket froissé sur le quai de la Station Ordonnée ! 900 ÷ 60 = 15 minutes : (15 ; 6). Au dos du ticket : « Un ticket coûte 2 €. Avec 6 €, j'en achète un nombre égal à mon abscisse. Avec 18 €, un nombre égal à mon ordonnée. »",
        quiz: { q: '90 secondes, c\'est aussi…', opts: ['1 min 30 s', '1 min 50 s', '9 min', '1 h 30 min'], ok: 0, why: '90 = 60 + 30 : une minute (60 s) et encore 30 secondes.' },
        proof: [['seg', [6, 6], [15, 6]], ['pt', [15, 6], '900 s = 15 min']] },
      { lvl: '6e', title: 'Des tickets à 2 €', at: [3, 9], who: { id: 'musicienmetro', name: 'Le musicien du métro', look: 'musicien', off: [0.63, 0.63] },
        clue: "Un ticket coûte 2 €. Le nombre de tickets qu'on achète avec 6 € est l'abscisse de la station ; le nombre de tickets qu'on achète avec 18 € est son ordonnée.",
        hint: '6 ÷ 2, puis 18 ÷ 2.',
        found: "« Il m'a jeté une pièce… en chocolat ! » 6 ÷ 2 = 3 et 18 ÷ 2 = 9 : la Station Abscisse est en (3 ; 9). « Il a pris l'ascenseur. Nous sommes au niveau −3 et il est monté de 15 niveaux. Le numéro du niveau où il est arrivé est l'abscisse de l'endroit où il allait, et aussi son ordonnée. »",
        proof: [['pt', [3, 9], '(3 ; 9)']] },
      { lvl: '5e', title: 'Du niveau −3', at: [12, 12], who: { id: 'guichetiere', name: 'La guichetière', look: 'guichetiere', off: [-0.63, 0.63] },
        clue: "L'ascenseur part du niveau −3 et monte de 15 niveaux. Le numéro du niveau d'arrivée est l'abscisse du lieu, et aussi son ordonnée.",
        hint: 'De −3 à 0, on monte de 3 niveaux. Il en reste 15 − 3 à monter.',
        found: "« Il a demandé un plan ! » −3 + 15 = 12 : le Guichet est en (12 ; 12). « Il voulait la ligne rapide : la rame y roule à 36 km/h. » Mais l'employé des Objets Trouvés t'appelle au haut-parleur : il a besoin de toi !",
        proof: [['pt', [12, 12], '−3 + 15 = 12']] },
      { lvl: '5e', title: 'Le chat des Objets Trouvés', at: [12, 3], who: { id: 'employemetro', name: "L'employé des Objets Trouvés", look: 'cheminot', off: [0.63, 0.63] },
        deliver: { item: { name: 'le chat des Objets Trouvés', kind: 'cat', col: '#f97316', col2: '#f8fafc' }, spots: [[6, 9], [9, 6], [6, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse −6 + 12 et d'ordonnée 4 − (−5). »` },
        clue: "Avant de prendre la ligne rapide, aide l'employé des Objets Trouvés : son chat roux s'est perdu dans les galeries. Trois chats roux s'y promènent ; le sien est au carrefour d'abscisse −6 + 12 et d'ordonnée 4 − (−5). Va le chercher (Espace) et ramène-le devant les Objets Trouvés, en (12 ; 3).",
        hint: '−6 + 12 : on part de −6 et on avance de 12. Soustraire −5, c\'est ajouter 5.',
        found: "« Ticket ! Enfin retrouvé… c'est le comble, ici. » −6 + 12 = 6 et 4 − (−5) = 9 : il était en (6 ; 9). « Merci ! Votre fantôme ? Il a pris la ligne rapide, à 36 km/h. »",
        proof: [['pt', [6, 9], '(6 ; 9)']] },
      { lvl: '5e', title: 'La ligne rapide', at: [9, 15], who: { id: 'chattunnel', ...THIEF('Le Chat Tunnel', '#374151', '#facc15'), off: [0.63, -0.63] },
        clue: "La rame roule à 36 km/h, à vitesse constante, pendant un quart d'heure. La distance parcourue, en kilomètres, est l'abscisse de la cachette ; la durée du trajet, en minutes, est son ordonnée.",
        hint: "Un quart d'heure, c'est 60 ÷ 4 minutes. En un quart d'heure, la rame parcourt le quart de 36 km.",
        found: "Le Chat Tunnel, au bout du quai de la Station Sommet ! 36 ÷ 4 = 9 km et 60 ÷ 4 = 15 minutes : (9 ; 15). « Miaou… terminus, tout le monde descend. Voilà votre goupille. »",
        proof: [['pt', [9, 15], '9 km en 15 min']] }
    ]
  }
};
