/* Le Grand Garage — le quartier de l'automobile : ateliers, station-service, station de lavage, casse, parkings.
   Thèmes : consommation (proportionnalité), pourcentages de réduction, tours de roue, multiplications, vitesse. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'garage',
  label: 'Le Grand Garage', icon: '🔧', meta: '1 carreau = 100 m • Rues : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'garage', seed: 211, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#dfe3e8', lot: '#d8dde3', pave: '#e6e9ed' },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['house 1 S', 'parking', 'lm casse S | Casse Auto @9,15', 'lm casse S', 'parking', 'lm atelier S | Contrôle Technique @15,15'],
        ['shop boutique S flat | Pneus Express @3,12', 'house 3 S', 'parking', 'house 0 S', 'lm stationservice S', 'house 2 S'],
        ['house 4 S', 'lm lavage S | Station de Lavage @6,9', 'park fountain', 'house 5 S', 'parking', 'shop boutique S flat | Pièces Auto @15,9'],
        ['parking', 'house 2 N', 'lm atelier N', 'park statue', 'house 1 N', 'lm casse N'],
        ['house 0 N', 'parking', 'house 3 N', 'lm stationservice N | Station-Service @12,3', 'house 4 N', 'parking'],
        ['lm atelier N | Grand Garage @3,3', 'lm lavage N', 'house 5 N', 'parking', 'house 2 N', 'trees']
      ]
    });
    C.traffic = [
      { type: 'truck', path: laneX(3, 1), s: 2, v: 0.85, col: '#2563eb' }, { type: 'bus', path: laneX(9, -1), s: 6, v: 0.85, col: '#2563eb' }, { type: 'scooter', path: laneX(15, 1), s: 10, v: 1.3, col: '#facc15' },
      { type: 'truck', path: laneY(6, 1), s: 4, v: 0.85, col: '#16a34a' }, { type: 'police', path: laneY(9, -1), s: 7, v: 1.0, col: '#1e3a8a' }, { type: 'scooter', path: laneY(12, -1), s: 9, v: 1.3, col: '#16a34a' }, { type: 'bike', path: laneY(15, 1), s: 13, v: 0.9, col: '#f97316' }
    ];
    C.boats = []; C.nWalkers = 18;
    C.spots = [
      { x: 10.5, y: 4.5, z: 0.8, icon: '⛽', title: 'Le plein', desc: '40 litres à 2 € le litre : le plein coûte 80 €.' },
      { x: 4.5, y: 10.5, z: 0.9, icon: '🚿', title: 'Lavage express', desc: 'Un lavage dure 6 minutes : dix voitures en une heure.' }
    ];
    return C;
  },
  quest: {
    title: 'Sabotage au Grand Garage', piece: "l'écrou papillon",
    intro: "Au Grand Garage, quelqu'un a démonté le pont élévateur pour y voler l'écrou papillon du Compas d'Or ! Le Chat Cambouis laisse des traces de pattes noires partout. Consommation, réductions, tours de roue : chaque calcul te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'La mécanicienne', at: [3, 3], who: { id: 'mecano', name: 'La mécanicienne', look: 'mecano', off: [0.63, 0.63] },
        clue: "Commence par le Grand Garage : la mécanicienne t'attend tout près du carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Il est parti avec une vieille voiture qui consomme 6 litres pour 100 km, et il voulait rouler 200 km. Le nombre de litres qu'il lui faut est l'abscisse de l'endroit où il est allé ; son ordonnée est 3. »" },
      { lvl: '6e', title: 'Le plein pour 200 km', at: [12, 3], who: { id: 'pompiste', name: 'Le pompiste', look: 'pompiste', off: [-0.63, 0.63] },
        clue: "La voiture consomme 6 litres pour 100 km. Le nombre de litres nécessaires pour 200 km est l'abscisse du lieu ; son ordonnée est 3.",
        hint: '200 km, c\'est 2 fois 100 km : il faut 2 fois plus de carburant.',
        found: "« Douze litres tout rond ! » 2 × 6 = 12 : la Station-Service est en (12 ; 3). « Sa voiture était noire de cambouis. Le lavage coûte 12 € : avec mon bon de −50 %, on obtient l'abscisse de l'endroit où il est allé ; avec un bon de −25 %, son ordonnée. »",
        proof: [['pt', [12, 3], '2 × 6 = 12 L']] },
      { lvl: '5e', title: 'Les bons de réduction', at: [6, 9],
        clue: "Le lavage coûte 12 €. Son prix avec 50 % de réduction, en euros, est l'abscisse du lieu ; son prix avec 25 % de réduction est son ordonnée.",
        hint: '50 % de 12, c\'est la moitié : on enlève 6. 25 % de 12, c\'est le quart : on enlève 3.',
        trace: 'mousse+pattes+etiquette', found: "De la mousse et des traces de pattes à la Station de Lavage ! 12 − 6 = 6 € et 12 − 3 = 9 € : (6 ; 9). Sur le sol, une étiquette : « Roue neuve : 2 m de tour. » Et, au feutre : « Nombre de tours pour avancer de 30 m = mon abscisse. Mon ordonnée ne change pas. »",
        quiz: { q: 'Une réduction de 25 % sur 12 €, c\'est une économie de…', opts: ['3 €', '9 €', '25 €', '4 €'], ok: 0, why: '25 % = 1/4, et le quart de 12 € est 3 €. Le nouveau prix est donc 12 − 3 = 9 €.' },
        proof: [['pt', [6, 9], '−50 % ; −25 %']] },
      { lvl: '6e', title: 'Les tours de roue', at: [15, 9], who: { id: 'vendeurauto', name: 'Le vendeur de pièces', look: 'vendeur', off: [-0.63, -0.63] },
        clue: "Une roue avance de 2 m à chaque tour. Le nombre de tours qu'elle fait pour avancer de 30 m est l'abscisse du lieu suivant ; son ordonnée est 9, comme celle de la Station de Lavage.",
        hint: 'Combien de fois 2 m dans 30 m ?',
        found: "« Il cherchait des boulons ! » 30 ÷ 2 = 15 tours : Pièces Auto est en (15 ; 9). « Il doit changer 3 roues, et chaque roue tient par 4 boulons. Le nombre de roues est l'abscisse de l'endroit où il est parti ; le nombre de boulons est son ordonnée. »",
        proof: [['seg', [6, 9], [15, 9]], ['pt', [15, 9], '30 ÷ 2 = 15']] },
      { lvl: '6e', title: 'Les roues et les boulons', at: [3, 12], who: { id: 'monteur', name: 'Le monteur de pneus', look: 'cheminot', off: [0.63, 0.63] },
        clue: "Le voleur change 3 roues, et chaque roue tient par 4 boulons. Le nombre de roues est l'abscisse du lieu ; le nombre de boulons est son ordonnée.",
        hint: '3 roues, 4 boulons chacune : 3 × 4.',
        found: "« Ses trois roues sont montées ! » 3 × 4 = 12 boulons : Pneus Express est en (3 ; 12). « Il est reparti à 90 km/h, pile. La distance qu'il parcourt en 10 minutes, en kilomètres, est l'abscisse du carrefour tout près de sa cachette, et aussi son ordonnée. » Mais le gardien de la casse t'appelle : il a besoin de toi !",
        proof: [['pt', [3, 12], '3 × 4 = 12']] },
      { lvl: '6e', title: 'Le chien de la casse', at: [9, 15], who: { id: 'gardiencasse', name: 'Le gardien de la casse', look: 'gardien', off: [0.63, -0.63] },
        deliver: { item: { name: 'le chien du gardien', kind: 'dog', col: '#1f2937', col2: '#92400e' }, spots: [[15, 12], [12, 15], [12, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 2 × 7 + 1 et d'ordonnée 24 ÷ 2. »` },
        clue: "Avant de poursuivre le voleur, aide le gardien de la Casse Auto : son chien de garde s'est sauvé. Trois chiens noirs traînent dans le quartier ; le sien est au carrefour d'abscisse 2 × 7 + 1 et d'ordonnée 24 ÷ 2. Va le chercher (Espace) et ramène-le devant la Casse Auto, tout près du point (9 ; 15).",
        hint: "2 × 7 + 1 : la multiplication d'abord. 24 ÷ 2 pour l'ordonnée.",
        found: "« Boulon ! Au pied ! » 2 × 7 + 1 = 15 et 24 ÷ 2 = 12 : il était en (15 ; 12). « Merci ! Ton voleur roulait à 90 km/h : à toi de calculer où il est. »",
        proof: [['pt', [15, 12], '(15 ; 12)']] },
      { lvl: '5e', title: 'Dix minutes à 90 km/h', at: [15, 15], who: { id: 'chatcambouis', ...THIEF('Le Chat Cambouis', '#1f2937', '#9ca3af'), off: [-0.63, -0.63] },
        clue: "Le voleur roule à 90 km/h, à vitesse constante. La distance qu'il parcourt en 10 minutes, en kilomètres, est l'abscisse du carrefour tout près de sa cachette, et aussi son ordonnée.",
        hint: 'En 60 minutes, il parcourt 90 km. 10 minutes, c\'est 6 fois moins.',
        found: "Le Chat Cambouis, coincé au Contrôle Technique ! 90 ÷ 6 = 15 km : (15 ; 15). « Miaou… contrôle raté. Tenez, votre écrou papillon. Il est bien serré, au moins ! »",
        proof: [['pt', [15, 15], '90 ÷ 6 = 15 km']] }
    ]
  }
};
