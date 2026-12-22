/* Le Collège Thalès — un quartier d'école : le collège et sa cour, le gymnase, le terrain de sport, la cantine, le CDI.
   Thèmes : les calculs d'une journée de collégien (débit du self, moyenne, horaires, fractions d'une classe, prix des fournitures). */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'college',
  label: 'Le Collège Thalès', icon: '🏫', meta: '1 carreau = 100 m • Rues : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'college', seed: 131, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['house 2 S', 'house 0 S', 'park statue', 'lm observatoire S | Laboratoire @12,15', 'house 4 S', 'trees'],
        ['lm gymnase S | Gymnase @3,12', 'shop bookshop S mansard | Papeterie @6,12', 'house 1 S', 'park fountain', 'house 3 S', 'lm terrainsport S | Terrain de Sport @15,12'],
        ['house 5 S', 'park fountain', 'lm college S | Collège @9,9', 'lm terrainsport S', 'house 0 S', 'house 2 S'],
        ['house 3 N', 'house 1 N', 'parking | Parking des Professeurs @6,6', 'park kiosk', 'house 4 N', 'house 5 N'],
        ['house 0 N', 'trees', 'house 2 N', 'shop cafe N flat | Cantine @12,6', 'house 1 N', 'lm ecole N | Vie Scolaire @15,6'],
        ['lm mairie N | Portail du Collège @3,3', 'lm biblio N | CDI @6,3', 'house 3 N', 'park fountain', 'house 5 N', 'house 4 N']
      ]
    });
    C.traffic = [
      { type: 'bus', path: laneX(3, 1), s: 2, v: 0.85, col: '#facc15' }, { type: 'bike', path: laneX(9, -1), s: 6, v: 0.9, col: '#2563eb' },
      { type: 'trottinette', path: laneY(6, 1), s: 4, v: 1.0, col: '#dc2626' }, { type: 'trottinette', path: laneX(12, 1), s: 3, v: 0.95, col: '#22c55e' }, { type: 'ambulance', path: laneX(15, 1), s: 10, v: 1.0, col: '#f8fafc' }, { type: 'bus', path: laneY(12, -1), s: 9, v: 0.85, col: '#facc15' },
      { type: 'bike', path: laneY(15, 1), s: 12, v: 0.9, col: '#16a34a' }
    ];
    C.boats = []; C.nWalkers = 22;
    C.spots = [
      { x: 7.5, y: 10.4, z: 1.3, icon: '🕗', title: 'La sonnerie', desc: 'Une heure de cours dure 55 minutes : quatre heures de cours le matin, cela fait 220 minutes.' },
      { x: 16.5, y: 13.4, z: 0.6, icon: '🏀', title: 'Lancer franc', desc: 'Sur 20 lancers, 15 paniers : cela fait 75 % de réussite.' }
    ];
    return C;
  },
  quest: {
    title: 'Le casier forcé du Collège Thalès', piece: 'la mine',
    intro: "Ce matin, au Collège Thalès, un casier a été forcé : la mine du Compas d'Or a disparu ! Le voleur a traversé tout le collège. Ici, chaque indice est un calcul de collégien : le résultat te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'Le surveillant', at: [3, 3], who: { id: 'surveillant', name: 'Le surveillant', look: 'surveillant', off: [0.63, 0.63] },
        clue: "Commence par le Portail du Collège : le surveillant t'attend au carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un renard avec un sac ? Il avait faim ! Au self, on sert 4 élèves par minute. Le nombre d'élèves servis en 3 minutes est l'abscisse du lieu où il est allé ; la moitié de ce nombre est son ordonnée. »" },
      { lvl: '6e', title: 'La file du self', at: [12, 6], who: { id: 'cuisinier', name: 'Le chef de la cantine', look: 'cuisinier', off: [-0.63, 0.63] },
        clue: "Au self, on sert 4 élèves par minute. Le nombre d'élèves servis en 3 minutes est l'abscisse du lieu ; la moitié de ce nombre est son ordonnée.",
        hint: '4 élèves chaque minute, pendant 3 minutes : 4 × 3. Puis prends la moitié.',
        found: "« Il a avalé son dessert et il est reparti ! » 4 × 3 = 12 et 12 ÷ 2 = 6 : la Cantine est en (12 ; 6). « Il a oublié son bulletin : 7, 9 et 11 en maths. Sa moyenne est l'abscisse du bâtiment où il allait, et aussi son ordonnée. »",
        proof: [['pt', [12, 6], '4 × 3 = 12']] },
      { lvl: '5e', title: 'La moyenne du voleur', at: [9, 9], who: { id: 'profmaths', name: 'La professeure de mathématiques', look: 'profmaths', off: [0.63, -0.63] },
        clue: "Le voleur a eu 7, 9 et 11 en maths. Sa moyenne est l'abscisse du bâtiment où il est allé, et aussi son ordonnée.",
        hint: 'La moyenne de trois notes : on les additionne, puis on divise par 3.',
        found: "« Il est entré dans ma salle ! » (7 + 9 + 11) ÷ 3 = 27 ÷ 3 = 9 : le Collège est en (9 ; 9). « Il est sorti pour le cours de sport, qui commence à 14 h 20 et dure 55 minutes. »",
        quiz: { q: 'Quelle est la moyenne de 7, 9 et 11 ?', opts: ['9', '27', '11', '8'], ok: 0, why: '7 + 9 + 11 = 27, et 27 ÷ 3 = 9. Ici, la moyenne est aussi la note du milieu, car 7 et 11 sont à la même distance de 9.' },
        proof: [['pt', [9, 9], '27 ÷ 3 = 9']] },
      { lvl: '6e', title: 'La fin du cours de sport', at: [15, 12], who: { id: 'profeps', name: "Le professeur d'EPS", look: 'sportif', off: [-0.63, -0.63] },
        clue: "La professeure : « Le cours de sport commence à 14 h 20 et dure 55 minutes. À l'heure où il finit, le nombre d'heures est l'abscisse du lieu. Son ordonnée vaut 3 de moins. »",
        hint: '14 h 20 + 40 min = 15 h. Il reste 15 minutes à ajouter.',
        found: "« Il a séché la fin du cours ! » 14 h 20 + 55 min = 15 h 15, et 15 − 3 = 12 : le Terrain de Sport est en (15 ; 12). « Ma classe compte 24 élèves ; un huitième est parti au gymnase, et lui avec. »",
        proof: [['pt', [15, 12], '15 h 15']] },
      { lvl: '6e', title: 'Un huitième de la classe', at: [3, 12],
        clue: "Le professeur d'EPS : « Ma classe compte 24 élèves et un huitième est parti dans un autre bâtiment. Ce nombre d'élèves est l'abscisse du bâtiment ; l'ordonnée ne change pas. »",
        hint: 'Un huitième de 24 : on partage 24 en 8 parts égales.',
        found: "Des traces de pattes devant le Gymnase ! 24 ÷ 8 = 3 : il est en (3 ; 12). Par terre, un ticket de caisse : « 2 cahiers à 1,50 € ». Au dos : « Prix total en euros = ordonnée de ma cachette. Son abscisse est le double. » Au même moment, la CPE t'appelle : elle a besoin de toi !",
        quiz: { q: 'Quelle fraction de la classe est restée sur le terrain ?', opts: ['7/8', '1/8', '8/7', '1/7'], ok: 0, why: 'La classe entière, c\'est 8/8. Si 1/8 est parti, il reste 8/8 − 1/8 = 7/8, soit 21 élèves sur 24.' },
        proof: [['seg', [15, 12], [3, 12]], ['pt', [3, 12], '24 ÷ 8 = 3']] },
      { lvl: '6e', title: 'Le chat de la CPE', at: [15, 6], who: { id: 'cpe', name: "La CPE", look: 'postiere', off: [-0.63, -0.63] },
        deliver: { item: { name: "le chat de la CPE", kind: 'cat', col: '#f97316', col2: '#fed7aa' }, spots: [[12, 15], [15, 12], [12, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 3 × 4 et d'ordonnée 30 ÷ 2. »` },
        clue: "Avant de suivre le ticket, passe à la Vie Scolaire : le chat roux de la CPE s'est échappé. Trois chats roux se promènent dans le quartier ; le sien est au carrefour d'abscisse 3 × 4 et d'ordonnée 30 ÷ 2. Va le chercher (Espace) et ramène-le devant la Vie Scolaire, en (15 ; 6).",
        hint: "3 × 4 pour l'abscisse, 30 ÷ 2 pour l'ordonnée. Attention à l'ordre : l'abscisse d'abord.",
        found: "« Pythagore ! Te revoilà ! » 3 × 4 = 12 et 30 ÷ 2 = 15 : il était en (12 ; 15). « Merci, détective. Maintenant, retrouve ce voleur : relis bien son ticket de caisse. »",
        proof: [['pt', [12, 15], '(12 ; 15)']] },
      { lvl: '6e', title: 'Deux cahiers', at: [6, 3], who: { id: 'renardepsilon', ...THIEF('Le Renard Epsilon', '#c2410c', '#fed7aa'), off: [-0.63, 0.63] },
        clue: "Le ticket : 2 cahiers à 1,50 €. Le prix total, en euros, est l'ordonnée de la cachette ; son abscisse est le double de ce prix.",
        hint: '2 × 1,50 € : deux fois 1 €, et deux fois 50 centimes.',
        found: "Le Renard Epsilon, caché entre deux rayons du CDI ! 2 × 1,50 = 3 € et 2 × 3 = 6 : (6 ; 3). « Chut… on ne crie pas au CDI. Voilà votre mine. »",
        proof: [['pt', [6, 3], '2 × 1,50 = 3']] }
    ]
  }
};
