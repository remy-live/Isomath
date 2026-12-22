/* L'Usine à Maths — ateliers au toit en dents de scie, tapis roulants, cuves, silos, grues qui tournent, bras de robot, camions.
   Thèmes : cadence, conditionnement par lots, pourcentage de défauts, engrenages (rapport de dents), amplitude horaire. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { animConveyor, animCrane, animRobot } from '../world/rides.js';

export default {
  id: 'usine',
  label: "L'Usine à Maths", icon: '🏭', meta: '1 carreau = 100 m • Voies : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'usine', seed: 353, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#d9dde2', lot: '#cfd4da', pave: '#e2e5e9', grass: '#cfdcc4' },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm usinebat S | Salle des Machines @3,15', 'lm silo S', 'parking', 'lm cuve S | Cuves @12,15', 'lm cuve S', 'lm grue S | Grande Grue @15,15'],
        ['parking', 'lm observatoire S | Laboratoire @6,12', 'lm convoyeur S | Tapis Roulant @9,12', 'park fountain', 'lm usinebat S', 'parking'],
        ['lm silo S', 'house 2 S', 'lm entrepot S | Entrepôt @9,9', 'lm convoyeur S | Ligne 2 @12,9', 'house 4 S', 'lm grue S | Grue @15,9'],
        ['lm usinebat N', 'parking', 'park statue', 'shop cafe N flat | Cantine @12,6', 'lm silo N', 'trees'],
        ['lm cuve N', 'house 0 N', 'lm robot N | Atelier des Robots @9,6', 'parking', 'lm convoyeur N | Convoyeur @15,3', 'lm silo N'],
        ["lm mairie N | Portail de l'Usine @3,3", 'parking', 'lm usinebat N', 'house 3 N', 'parking', 'trees']
      ]
    });
    /* les machines tournent (world/rides.js) */
    const poi = n => C.pois.find(p => p.name === n);
    for (const n of ['Convoyeur', 'Tapis Roulant', 'Ligne 2']) animConveyor(C, poi(n));
    animCrane(C, poi('Grue')); animCrane(C, poi('Grande Grue')); animRobot(C, poi('Atelier des Robots'));
    C.traffic = [
      { type: 'truck', path: laneX(3, 1), s: 2, v: 0.8, col: '#2563eb' }, { type: 'truck', path: laneX(9, -1), s: 7, v: 0.8, col: '#f97316' }, { type: 'van', path: laneX(15, 1), s: 11, v: 0.9, col: '#facc15' },
      { type: 'truck', path: laneY(6, 1), s: 4, v: 0.8, col: '#16a34a' }, { type: 'bike', path: laneY(12, -1), s: 9, v: 0.85, col: '#dc2626' }, { type: 'firetruck', path: laneY(15, 1), s: 13, v: 0.9, col: '#dc2626' }
    ];
    C.boats = []; C.nWalkers = 18;
    C.spots = [
      { x: 13.5, y: 4.5, z: 0.6, icon: '📦', title: 'Le tapis roulant', desc: '3 pièces par minute : 180 pièces en une heure.' },
      { x: 16.5, y: 10.5, z: 1.7, icon: '🏗️', title: 'En haut de la grue', desc: 'La flèche fait un tour en 30 secondes : deux tours par minute.' }
    ];
    return C;
  },
  quest: {
    title: "Sabotage à l'Usine à Maths", piece: 'le boulon',
    intro: "À l'Usine à Maths, une machine vient de s'arrêter : le Chat Rouage a dévissé le boulon du Compas d'Or, qui tenait tout l'engrenage ! Cadences, boîtes, engrenages : chaque calcul te donne les coordonnées de l'atelier suivant.",
    steps: [
      { lvl: '6e', title: "La cheffe d'atelier", at: [3, 3], who: { id: 'cheffeatelier', name: "La cheffe d'atelier", look: 'ingenieure', off: [0.63, 0.63] },
        clue: "Commence par le Portail de l'Usine : la cheffe d'atelier t'attend au carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat sur ma chaîne ! Elle produit 3 pièces par minute, et il est resté dessus 5 minutes. Le nombre de pièces fabriquées pendant ce temps est l'abscisse du tapis où il est descendu ; son ordonnée est 3. »" },
      { lvl: '6e', title: 'Trois pièces par minute', at: [15, 3], who: { id: 'ouvrier', name: "L'ouvrier du convoyeur", look: 'ouvrier', off: [-0.63, 0.63] },
        clue: "La chaîne produit 3 pièces par minute. Le nombre de pièces fabriquées en 5 minutes est l'abscisse du lieu ; son ordonnée est 3.",
        hint: '3 pièces chaque minute, pendant 5 minutes.',
        found: "« Il a sauté dans une caisse ! » 3 × 5 = 15 pièces : le Convoyeur est en (15 ; 3). « Ici, on range les pièces par boîtes de 12. Avec 108 pièces, le nombre de boîtes pleines est l'abscisse de l'endroit où la caisse est partie, et aussi son ordonnée. »",
        proof: [['pt', [15, 3], '3 × 5 = 15']] },
      { lvl: '6e', title: 'Par boîtes de 12', at: [9, 9],
        clue: "On range 108 pièces par boîtes de 12. Le nombre de boîtes pleines est l'abscisse du lieu suivant, et aussi son ordonnée.",
        hint: '12 × 10 = 120, c\'est trop. Essaie 12 × 9.',
        found: "Une caisse ouverte dans l'Entrepôt, pleine de poils ! 108 ÷ 12 = 9 boîtes : (9 ; 9). Un bon de contrôle traîne : « Sur 200 pièces, 3 % ont un défaut. » Au dos : « Le nombre de pièces à défaut est mon abscisse. Le double est mon ordonnée. »",
        proof: [['pt', [9, 9], '108 ÷ 12 = 9']] },
      { lvl: '5e', title: 'Trois pour cent', at: [6, 12], who: { id: 'ingenieure', name: "L'ingénieure du laboratoire", look: 'veterinaire', off: [0.63, -0.63] },
        clue: "Sur 200 pièces, 3 % ont un défaut. Le nombre de pièces à défaut est l'abscisse du lieu suivant ; le double est son ordonnée.",
        hint: '3 % de 100, c\'est 3. 200, c\'est deux fois 100.',
        found: "« Il a renversé mes éprouvettes ! » 3 % de 200 = 6 pièces, et 2 × 6 = 12 : le Laboratoire est en (6 ; 12). « Regardez cet engrenage : la grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse de la salle où il est allé. Quand la grande en fait 5, c'est son ordonnée. »",
        quiz: { q: 'Sur 200 pièces, combien n\'ont aucun défaut ?', opts: ['194', '197', '170', '203'], ok: 0, why: '6 pièces ont un défaut : 200 − 6 = 194. Cela fait 97 % des pièces.' },
        proof: [['pt', [6, 12], '3 % de 200 = 6']] },
      { lvl: '5e', title: "L'engrenage", at: [3, 15], who: { id: 'mecanicienusine', name: 'Le mécanicien', look: 'mecano', off: [0.63, -0.63] },
        clue: "La grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse du lieu ; quand la grande fait 5 tours, c'est son ordonnée.",
        hint: 'À chaque tour, la grande roue fait défiler 60 dents : combien de fois les 20 dents de la petite ?',
        found: "« Il a dévissé le boulon de cette machine ! » 60 ÷ 20 = 3 tours, et 5 × 3 = 15 : la Salle des Machines est en (3 ; 15). « Une cuve de 1 200 litres se vide dans des bidons de 100 litres ; l'usine tourne de 6 h à 21 h. » Mais le cuisinier de la Cantine t'appelle : il a besoin de toi !",
        proof: [['pt', [3, 15], '60 ÷ 20 = 3']] },
      { lvl: '6e', title: 'Le chien de la cantine', at: [12, 6], who: { id: 'cuisinierusine', name: 'Le cuisinier de la Cantine', look: 'cuisinier', off: [-0.63, 0.63] },
        deliver: { item: { name: 'le chien du cuisinier', kind: 'dog', col: '#92400e', col2: '#f8fafc' }, spots: [[15, 9], [9, 15], [15, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 150 ÷ 10 et dont l'ordonnée est la moitié de 18. »` },
        clue: "Avant de vider cette cuve, aide le cuisinier : son chien a suivi un camion. Trois chiens bruns traînent dans l'usine ; le sien est au carrefour d'abscisse 150 ÷ 10 et dont l'ordonnée est la moitié de 18. Va le chercher (Espace) et ramène-le devant la Cantine, en (12 ; 6).",
        hint: "150 ÷ 10 pour l'abscisse, 18 ÷ 2 pour l'ordonnée.",
        found: "« Écrou ! À la niche ! » 150 ÷ 10 = 15 et 18 ÷ 2 = 9 : il était en (15 ; 9). « Merci ! Et ton saboteur ? Pense à la cuve et aux horaires de l'usine. »",
        proof: [['pt', [15, 9], '(15 ; 9)']] },
      { lvl: '6e', title: 'La cuve et les horaires', at: [12, 15], who: { id: 'chatrouage', ...THIEF('Le Chat Rouage', '#475569', '#f97316'), off: [-0.63, -0.63] },
        clue: "Une cuve de 1 200 litres remplit des bidons de 100 litres : le nombre de bidons est l'abscisse de la cachette. L'usine tourne de 6 h à 21 h : le nombre d'heures de marche est son ordonnée.",
        hint: 'Combien de fois 100 dans 1 200 ? Puis 21 − 6.',
        found: "Le Chat Rouage, coincé entre deux Cuves ! 1 200 ÷ 100 = 12 bidons et 21 − 6 = 15 heures : (12 ; 15). « Miaou… quelle mécanique ! Tenez, votre boulon. Resserrez-le bien. »",
        proof: [['pt', [12, 15], '12 bidons ; 15 h']] }
    ]
  }
};
