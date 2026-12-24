/* Les Deux-Rives — Géomé-Ville « transposée » : le fleuve est vertical (x = 9), via transposeCity().
   Thèmes : translations, parallélogramme, Pythagore. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { transposeCity } from '../world/transpose.js';

export default {
  id: 'rives',
  label: 'Les Deux-Rives', icon: '⇄', meta: '1 carreau = 100 m • Fleuve : x = 9', yaw: 0.8, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      spawn: { x: 2.37, y: 3.63, yaw: 0.3 },
      id: 'rives', seed: 41, rx: [3, 6, 9, 12, 15], ry: [3, 6, 12, 15], pal: { water: '#5eb3f0', lot: '#e3e4de' },
      canal: { a: 7.6, b: 10.4, mid: 9, bridges: {
        3: { name: 'Pont des Translations', style: 'haubans', hw: 0.72, zPeak: 0.54, zSpring: 0.08, zCrownIn: 0.36 },
        6: { name: 'Pont Thalès', style: 'stone', hw: 0.72, zPeak: 0.62, zSpring: -0.02, zCrownIn: 0.42 },
        9: { name: 'Pont Pythagore', style: 'grand', hw: 0.9, zPeak: 0.74, zSpring: 0.04, zCrownIn: 0.52 },
        12: { name: 'Pont des Vecteurs', style: 'bowstring', hw: 0.72, zPeak: 0.56, zSpring: 0.06, zCrownIn: 0.40 },
        15: { name: 'Passerelle Chasles', style: 'passerelle', hw: 0.46, zPeak: 0.5, zSpring: 0.06, zCrownIn: 0.36 } } },
      lots: [
        ['lm gratteciel S | Tour Vecteur @3,15', 'shop cafe S flat', 'lm pompiers S | Caserne @9,15', 'house 5 S', 'shop boutique S flat', 'lm entrepot S | Entrepôt @15,15'],
        ['lm gare S | Gare @3,12', 'house 2 S', 'park statue', 'shop bookshop S mansard', 'lm hopital S | Clinique @12,12', 'house 1 S'],
        ['quay tree lamp bench', 'quay pine lamp', 'quay stall2 lamp', 'quay tree tree', 'quay bench lamp', 'quay tree lamp tree'],
        ['quay tree lamp tree', 'quay bus', 'quay tree lamp', 'quay stall lamp', 'quay tree booth', 'quay pine lamp tree'],
        ['shop grocery N flat', 'lm biblio N | Médiathèque @6,6', 'house 4 N', 'shop pharmacy N flat', 'lm theatre N | Théâtre @12,6', 'house 3 N'],
        ["lm chateaudeau N | Château d'Eau @3,3", 'house 0 N', 'shop bakery N gable', 'lm ecole N | Collège @9,3', 'shop florist N mansard', 'lm pagode N | Pagode @15,3']
      ]
    });
    C.traffic = [
      { type: 'bus', path: laneY(9, 1), s: 2, v: 0.95, col: '#0f766e' }, { type: 'car', path: laneY(6, -1), s: 5, v: 1.3, col: '#d13448' }, { type: 'taxi', path: laneY(12, 1), s: 9, v: 1.25, col: '#facc15' },
      { type: 'bike', path: laneY(3, -1), s: 12, v: 0.88, col: '#16a34a' }, { type: 'van', path: laneX(3, 1), s: 4, v: 1.05, col: '#f8fafc' }, { type: 'sport', path: laneX(6, -1), s: 7, v: 1.6, col: '#7c3aed' },
      { type: 'scooter', path: laneX(12, 1), s: 10, v: 1.5, col: '#ea580c' }, { type: 'car', path: laneX(15, -1), s: 14, v: 1.28, col: '#2563eb' }
    ];
    C.boats = [{ type: 'peniche', path: laneX(8.45, 1), s: 3, v: 0.6 }, { type: 'vedette', path: laneX(9.6, -1), s: 8, v: 1.1 }, { type: 'mouche', path: laneX(9.55, -1), s: 16, v: 0.75 }];
    C.spots = [
      { x: 2.3, y: 7.2, z: 0.1, icon: '➡️', title: 'Flèche gravée', desc: 'Une translation fait glisser chaque point dans la même direction, de la même longueur.' },
      { x: 16.4, y: 11.0, z: 0.1, icon: '↔️', title: 'Ville miroir', desc: 'Les deux rives se ressemblent : un bel axe de symétrie.' },
      { x: 5.2, y: 11.0, z: 0.1, icon: '🔢', title: 'Boulier géant', desc: '3² + 4² = 5² : le triplet préféré des détectives.' },
      { x: 12.6, y: 7.2, z: 0.1, icon: '🚤', title: 'Batelier', desc: 'Sa péniche suit une droite parallèle aux quais.' }
    ];
    transposeCity(C);
    return C;
  },
  quest: {
    title: "L'Hermine aux Vecteurs", piece: 'la molette',
    intro: "Nouvelle piste : aux Deux-Rives, l'Hermine Vecteur ne se déplace que par translations. Même direction, même sens, même longueur… à toi de glisser comme elle !",
    steps: [
      { lvl: '4e', title: 'La même translation', at: [15, 9], who: { id: 'chef', name: 'Le chef de chantier', look: 'chef', off: [0.63, -0.63] },
        clue: "La translation qui envoie le point A (3 ; 3) sur le point B (6 ; 9) a emporté l'Hermine depuis la Gare (12 ; 3). Où a-t-elle atterri ?",
        hint: "De A à B : +3 en abscisse et +6 en ordonnée. Applique exactement le même déplacement au point (12 ; 3).",
        found: "« Une hermine blanche ? Elle a bondi par ici, oui ! »",
        quiz: { q: 'Quelle est, à vol d\'oiseau, la longueur du déplacement de A (3 ; 3) à B (6 ; 9) ?', opts: ['≈ 520 m', '≈ 671 m', '900 m', '1 800 m'], ok: 1, why: '3² + 6² = 9 + 36 = 45, et √45 ≈ 6,71 carreaux, soit environ 671 m.' },
        proof: [['vec', [3, 3], [6, 9]], ['vec', [12, 3], [15, 9]], ['pt', [3, 3], 'A'], ['pt', [6, 9], 'B'], ['pt', [12, 3], 'Gare']] },
      { lvl: '5e', title: 'Le quatrième sommet', at: [6, 12],
        clue: "Le chef de chantier : « Elle a dit : mon prochain arrêt est le point D tel que ABCD soit un parallélogramme, avec A (3 ; 3), B (12 ; 3) et C (15 ; 12). »",
        hint: "Dans un parallélogramme ABCD, on va de B à C comme on va de A à D. De B à C : +3 et +9.",
        trace: 'pattes:#ffffff', found: "Des traces de pattes blanches ! D (6 ; 12) : les côtés opposés [AB] et [DC] sont parallèles et de même longueur.",
        proof: [['poly', [[3, 3], [12, 3], [15, 12], [6, 12]]], ['pt', [3, 3], 'A'], ['pt', [12, 3], 'B'], ['pt', [15, 12], 'C'], ['pt', [6, 12], 'D']] },
      { lvl: '4e', title: 'Sur un pont', at: [10, 15], r: 0.6,
        clue: "Un message : « Je t'attends sur un pont, à exactement 500 m de D (6 ; 12), avec une ordonnée supérieure à 12. »",
        hint: "Triplet 3-4-5 : un écart de 4 en abscisse et de 3 en ordonnée donne exactement 5 carreaux. Les ponts sont dans le prolongement des rues horizontales.",
        trace: 'poils:#ffffff', found: "Une touffe de poils blancs sur la Passerelle ! 4² + 3² = 5² : (10 ; 15) est bien à 500 m de D.",
        proof: [['circ', [6, 12], 5], ['seg', [6, 12], [10, 15]], ['pt', [6, 12], 'D'], ['pt', [10, 15], ''], ['pt', [10, 9], '']] },
      { lvl: '5e', title: 'Le chien du meunier', at: [3, 3], who: { id: 'livr', name: 'Le meunier', look: 'meunier', off: [0.5, 0] },
        deliver: { item: { name: 'le chien du meunier', kind: 'dog', col: '#e5e7eb', col2: '#78350f' }, spots: [[7, 9], [6, 5], [3, 6]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien était au milieu du segment qui relie (4 ; 7) et (10 ; 11). »` },
        clue: "Le chien du meunier s'est sauvé près du fleuve ! Trois chiens se ressemblent : le sien est au milieu du segment qui relie (4 ; 7) et (10 ; 11). Prends-le (touche Espace) et ramène-le au meunier, tout près du point (3 ; 3).",
        hint: "Abscisse du milieu : (4 + 10) ÷ 2. Ordonnée : (7 + 11) ÷ 2.",
        found: "« Farine ! (4 + 10) ÷ 2 = 7 et (7 + 11) ÷ 2 = 9 : il était en (7 ; 9). Merci ! Il a reniflé une piste qui mène au bout du chemin… »",
        proof: [['pt', [7, 9], 'le bon'], ['pt', [3, 3], '']] },
      { lvl: '4e', title: 'Le dernier bond', at: [6, 9], who: { id: 'hermine', ...THIEF("L'Hermine Vecteur", '#f8fafc', '#e2e8f0', false), off: [-0.63, 0.63] },
        clue: "« Dernier bond : une translation qui enlève 4 à mon abscisse et 6 à mon ordonnée. » Elle partait du point (10 ; 15), et elle se cache tout près de son point d'arrivée.",
        hint: "10 − 4 = … et 15 − 6 = …",
        found: "L'Hermine Vecteur ! « Tu m'as suivie à la trace… Tiens, voilà la molette du Compas d'Or ! »",
        quiz: { q: 'Quelle translation ramènerait l\'Hermine à son point de départ (10 ; 15) ?', opts: ['+4 en abscisse, +6 en ordonnée', '−4 en abscisse, −6 en ordonnée', '+6 en abscisse, +4 en ordonnée', '+4 en abscisse, −6 en ordonnée'], ok: 0, why: 'La translation « retour » a la même direction et la même longueur, mais le sens contraire.' },
        proof: [['vec', [10, 15], [6, 9]], ['pt', [10, 15], 'départ'], ['pt', [6, 9], 'arrivée']] }
    ]
  
  }
};
