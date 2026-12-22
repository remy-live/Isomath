/* Sable-d'Or — une station balnéaire sur une île de sable : parasols, paillote, poste de secours, phare, club de voile.
   Thèmes : la marée (proportionnalité), la monnaie rendue, l'écart de températures, la vitesse d'un voilier, le volume d'un bassin. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'plage',
  label: "Sable-d'Or", icon: '🏖️', meta: '1 carreau = 100 m • Rues : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'plage', seed: 157, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15], island: true,
      pal: { base: '#f6e7b4', lot: '#f3e2ac', grass: '#f1dfa2', pave: '#f4ecd8', prom: '#f0e2c0' },
      spawn: { x: 9.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm parasols S | Plage des Parasols @3,15', 'lm parasols S', 'house 2 S', 'lm parasols S', 'shop surf S flat | Surf Shop @12,15', 'lm phare S | Phare @15,15'],
        ['lm parasols S', 'house 0 S', 'park fountain', 'lm serres S | Aquarium @12,12', 'house 4 S', 'lm parasols S'],
        ['lm paillote S', 'house 3 S', 'shop cafe S mansard | Café du Port @9,9', 'park statue', 'house 1 S', 'shop boutique S flat | Club de Voile @15,9'],
        ['lm parasols N', 'shop icecream N flat | Glacier @6,9', 'house 5 N', 'parking | Parking de la Plage @12,6', 'house 2 N', 'lm parasols N'],
        ['lm paillote N | Paillote @3,6', 'house 1 N', 'park fountain', 'house 0 N', 'shop grocery N gable | Marché aux Poissons @15,6', 'lm parasols N'],
        ['lm parasols N', 'lm parasols N', 'lm secours N | Poste de Secours @9,3', 'lm parasols N', 'house 3 N', 'lm parasols N']
      ]
    });
    C.traffic = [
      { type: 'icecream', path: laneX(9, 1), s: 3, v: 0.8, col: '#f472b6' }, { type: 'bike', path: laneX(12, -1), s: 7, v: 0.9, col: '#f97316' },
      { type: 'scooter', path: laneY(6, 1), s: 4, v: 1.2, col: '#06b6d4' }, { type: 'bike', path: laneY(12, -1), s: 10, v: 0.85, col: '#16a34a' }
    ];
    C.nWalkers = 20;
    C.spots = [
      { x: 1.5, y: 16.5, z: 0.5, icon: '🌊', title: 'Marée montante', desc: 'La mer monte de 50 cm par heure : en trois heures, elle a monté de 1,50 m.' },
      { x: 16.4, y: 16.4, z: 2.3, icon: '🔦', title: 'Le feu du phare', desc: 'Le phare lance un éclat toutes les 5 secondes : 12 éclats par minute.' }
    ];
    return C;
  },
  quest: {
    title: "Marée haute à Sable-d'Or", piece: 'la vis',
    intro: "À Sable-d'Or, tout le monde est à la plage… sauf le Crabe Delta, qui file avec la vis du Compas d'Or ! Marée, monnaie, températures, vitesse : chaque calcul te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'Le maître-nageur', at: [9, 3], who: { id: 'nageur', name: 'Le maître-nageur', look: 'nageur', off: [0.63, 0.63] },
        clue: "Commence par le Poste de Secours : le maître-nageur t'attend au carrefour (9 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un crabe pressé ? Il a attendu la marée ! La mer monte de 50 cm par heure, et il est parti quand elle avait monté de 1,50 m. Le nombre d'heures qu'il a attendu est l'abscisse du lieu où il est allé ; le double est son ordonnée. »" },
      { lvl: '6e', title: 'La marée monte', at: [3, 6], who: { id: 'vacancier', name: 'Le patron de la Paillote', look: 'vacancier', off: [0.63, -0.63] },
        clue: "La mer monte de 50 cm par heure. Le voleur a attendu qu'elle monte de 1,50 m : le nombre d'heures est l'abscisse du lieu, le double est son ordonnée.",
        hint: '1,50 m = 150 cm. Combien de fois 50 cm dans 150 cm ?',
        found: "« Il sort d'ici ! » 150 ÷ 50 = 3 heures, et 2 × 3 = 6 : la Paillote est en (3 ; 6). « Il a pris 3 beignets à 2 € et m'a tendu 15 €. Le prix des beignets est l'abscisse de l'endroit où il allait ; la monnaie que je lui ai rendue est son ordonnée. »",
        proof: [['pt', [3, 6], '150 ÷ 50 = 3 h']] },
      { lvl: '6e', title: 'Trois beignets', at: [6, 9], who: { id: 'glacier', name: 'La marchande de glaces', look: 'confiseuse', off: [-0.63, -0.63] },
        clue: "Le voleur a pris 3 beignets à 2 € et a payé avec 15 €. Le prix des beignets, en euros, est l'abscisse du lieu ; la monnaie rendue est son ordonnée.",
        hint: 'Le prix : 3 × 2. La monnaie : 15 moins ce prix.',
        found: "« Une glace à la vanille, et il a filé ! » 3 × 2 = 6 € et 15 − 6 = 9 € : le Glacier est en (6 ; 9). « Il se plaignait de la chaleur : 27 °C à midi, alors qu'il faisait 12 °C cette nuit. »",
        proof: [['pt', [6, 9], '15 − 6 = 9']] },
      { lvl: '6e', title: 'Chaud le jour, frais la nuit', at: [15, 9], who: { id: 'surfeuse', name: 'La monitrice de voile', look: 'surfeuse', off: [-0.63, 0.63] },
        clue: "La marchande : « Il faisait 12 °C cette nuit et 27 °C à midi. L'écart de température, en degrés, est l'abscisse du lieu où il est allé. Son ordonnée ne change pas. »",
        hint: "L'écart entre deux températures : la plus grande moins la plus petite.",
        found: "« Il voulait louer un voilier ! » 27 − 12 = 15 : le Club de Voile est en (15 ; 9). « Mon voilier parcourt 4 km en 20 minutes. La distance qu'il parcourt en une heure, en kilomètres, est l'abscisse du lieu où il est reparti… et aussi son ordonnée. »",
        proof: [['seg', [6, 9], [15, 9]], ['pt', [15, 9], '27 − 12 = 15']] },
      { lvl: '5e', title: 'La vitesse du voilier', at: [12, 12],
        clue: "Le voilier parcourt 4 km en 20 minutes, toujours à la même vitesse. La distance parcourue en une heure, en kilomètres, est l'abscisse du lieu, et aussi son ordonnée.",
        hint: 'Une heure, c\'est 60 minutes : 3 fois 20 minutes. Il parcourt donc 3 fois plus de distance.',
        found: "Des traces mouillées devant l'Aquarium ! 3 × 4 = 12 km en une heure : (12 ; 12). Sur la vitre, une étiquette : « Grand bassin : 5 m de long, 3 m de large, 1 m de profondeur. » Et, griffonné : « Son volume en m³ : mon abscisse et mon ordonnée ! » Mais on t'appelle du Marché aux Poissons : le pêcheur a besoin de toi !",
        quiz: { q: 'Quelle est la vitesse du voilier ?', opts: ['12 km/h', '4 km/h', '20 km/h', '80 km/h'], ok: 0, why: 'La vitesse en km/h, c\'est la distance parcourue en une heure : 12 km en 1 h, donc 12 km/h.' },
        proof: [['pt', [12, 12], '12 km en 1 h']] },
      { lvl: '6e', title: 'Le chien du pêcheur', at: [15, 6], who: { id: 'pecheurplage', name: "Le pêcheur", look: 'pecheur', off: [0.63, -0.63] },
        deliver: { item: { name: "le chien du pêcheur", kind: 'dog', col: '#92400e', col2: '#fde68a' }, spots: [[3, 12], [12, 3], [3, 9]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour dont l'abscisse est le quart de 12 et l'ordonnée le triple de 4. »` },
        clue: "Avant de calculer ce volume, aide le pêcheur du Marché aux Poissons : son chien brun court après les mouettes. Trois chiens bruns gambadent sur l'île ; le sien est au carrefour dont l'abscisse est le quart de 12 et l'ordonnée le triple de 4. Va le chercher (Espace) et ramène-le devant le Marché aux Poissons, en (15 ; 6).",
        hint: "Le quart de 12 : 12 ÷ 4. Le triple de 4 : 3 × 4. Attention à l'ordre : l'abscisse d'abord.",
        found: "« Moussaillon ! Viens là ! » Le quart de 12 est 3, le triple de 4 est 12 : il était en (3 ; 12). « Merci ! Ton crabe ? Retourne lire l'étiquette du grand bassin. »",
        proof: [['pt', [3, 12], '(3 ; 12)']] },
      { lvl: '5e', title: 'Le volume du bassin', at: [15, 15], who: { id: 'crabedelta', ...THIEF('Le Crabe Delta', '#b91c1c', '#fecaca'), off: [-0.63, -0.63] },
        clue: "Le grand bassin est un pavé droit de 5 m de long, 3 m de large et 1 m de profondeur. Son volume, en mètres cubes, est l'abscisse de la cachette, et aussi son ordonnée.",
        hint: 'Volume d\'un pavé droit = longueur × largeur × hauteur.',
        found: "Le Crabe Delta, coincé au pied du Phare ! 5 × 3 × 1 = 15 m³ : (15 ; 15). « Clic-clac… d'accord, je rends la vis. Mais je marche de travers, pas mes calculs ! »",
        proof: [['pt', [15, 15], '5 × 3 × 1 = 15 m³']] }
    ]
  }
};
