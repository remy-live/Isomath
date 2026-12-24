/* Mégapole — la très grande ville : vingt-cinq carrefours, des gratte-ciel, une gare, un stade, un hôpital, deux parkings et beaucoup de circulation.
   Thèmes (6e-5e) : repérage dans une grande ville, multiplication d'une coordonnée, milieu, symétrie centrale, déplacement, somme de coordonnées. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'mega',
  label: 'Mégapole', icon: '🏙', meta: '1 carreau = 100 m • Avenues : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'mega', seed: 57, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm gratteciel S', 'shop boutique S mansard', 'lm theatre S | Théâtre @6,15', 'lm gratteciel S', 'shop cafe S mansard', 'house 2 S'],
        ['shop bookshop S mansard', 'lm gratteciel S | Tour Pi @6,12', 'parking | Parking du Centre @9,12', 'lm hopital S | Hôpital @12,12', 'lm gratteciel S', 'shop pharmacy S flat'],
        ['lm stade S | Stade @3,9', 'lm gratteciel N', 'shop grocery N gable', 'park fountain', 'lm gratteciel N', 'lm entrepot S'],
        ['house 1 N', 'lm biblio N | Bibliothèque @6,9', 'lm gratteciel N', 'shop bakery N gable', 'lm pompiers N | Caserne @12,9', 'lm gratteciel N'],
        ['lm gratteciel N', 'parking | Parking de la Gare @6,6', 'shop florist N gable', 'lm gratteciel N', 'house 3 N', 'shop tavern N gable'],
        ['lm gare N | Gare Centrale @3,3', 'lm gratteciel N', 'lm mairie N | Hôtel de Ville @9,3', 'shop boutique N mansard', 'lm gratteciel N', 'lm chateaudeau N']
      ]
    });
    C.traffic = [
      { type: 'truck', path: laneX(3, 1), s: 6, v: 0.85, col: '#16a34a' }, { type: 'police', path: laneY(3, 1), s: 11, v: 1.05, col: '#1e3a8a' }, { type: 'ambulance', path: laneY(15, -1), s: 4, v: 1.0, col: '#f8fafc' },
      { type: 'bus', path: laneX(3, 1), s: 2, v: 0.95, col: '#1f6feb' }, { type: 'taxi', path: laneX(3, -1), s: 9, v: 1.3, col: '#facc15' },
      { type: 'car', path: laneX(6, 1), s: 5, v: 1.35, col: '#d13448' }, { type: 'van', path: laneX(9, -1), s: 3, v: 1.05, col: '#f8fafc' },
      { type: 'sport', path: laneX(12, 1), s: 11, v: 1.6, col: '#7c3aed' }, { type: 'car', path: laneX(15, -1), s: 7, v: 1.25, col: '#0f766e' },
      { type: 'bus', path: laneY(9, 1), s: 4, v: 0.95, col: '#dc2626' }, { type: 'taxi', path: laneY(6, -1), s: 12, v: 1.3, col: '#facc15' },
      { type: 'car', path: laneY(12, 1), s: 8, v: 1.3, col: '#2563eb' }, { type: 'scooter', path: laneY(15, -1), s: 2, v: 1.5, col: '#f97316' },
      { type: 'bike', path: laneY(3, 1), s: 10, v: 0.9, col: '#16a34a' }, { type: 'van', path: laneY(15, 1), s: 14, v: 1.0, col: '#334155' }
    ];
    C.boats = []; C.nWalkers = 18;
    C.spots = [
      { x: 6.9, y: 13.2, z: 2.6, icon: '🏢', title: 'Laveur de vitres', desc: "Suspendu au 20e étage de la Tour Pi. À 3 m par étage, il est à 60 m du sol." },
      { x: 10.5, y: 7.6, z: 0.4, icon: '⛲', title: 'Fontaine du square', desc: 'Le seul coin de verdure du quartier : un carré entouré de quatre avenues.' }
    ];
    return C;
  },
  quest: {
    title: 'Course dans la Mégapole', piece: "l'écrou",
    intro: "Mégapole : vingt-cinq carrefours, des tours de verre, des bus, des taxis… Le voleur pense qu'on ne le retrouvera jamais dans une ville aussi grande. Mais une grande ville, c'est d'abord un grand quadrillage !",
    steps: [
      { lvl: '6e', title: 'À la Gare Centrale', at: [3, 3], who: { id: 'chefgare', name: 'Le chef de gare', look: 'chef', off: [-0.63, -0.63] },
        clue: "Le chef de gare t'attend devant la Gare Centrale, tout près du carrefour (3 ; 3).",
        hint: "Abscisse 3, ordonnée 3 : le carrefour est tout près de ton point de départ.",
        found: "« Il a sauté dans un taxi ! J'ai entendu : gardez la même ordonnée, et multipliez l'abscisse par 5. »" },
      { lvl: '6e', title: 'En taxi', at: [15, 3],
        clue: "Depuis (3 ; 3), le taxi a gardé la même ordonnée et l'abscisse a été multipliée par 5. Où le voleur est-il descendu ?",
        hint: "3 × 5 pour l'abscisse ; l'ordonnée reste 3.",
        trace: 'ticket', found: "Un ticket de taxi par terre ! 3 × 5 = 15 : le carrefour (15 ; 3).",
        quiz: { q: "Le taxi a roulé 1 200 m en 4 minutes. Combien de mètres par minute ?", opts: ['300 m', '480 m', '4 800 m', '1 196 m'], ok: 0, why: '1 200 ÷ 4 = 300 m par minute.' },
        proof: [['vec', [3, 3], [15, 3]], ['pt', [3, 3], ''], ['pt', [15, 3], '(15 ; 3)']] },
      { lvl: '5e', title: 'Le cœur de la ville', at: [9, 9], who: { id: 'agente', name: "L'agente de circulation", look: 'cheffe', off: [0.63, 0.63] },
        clue: "Sur le ticket : « Rendez-vous au milieu du segment qui relie (15 ; 3) et (3 ; 15). »",
        hint: "Milieu : (15 + 3) ÷ 2 pour l'abscisse, (3 + 15) ÷ 2 pour l'ordonnée.",
        found: "« Oui, il a traversé mon carrefour ! » ((15 + 3) ÷ 2 ; (3 + 15) ÷ 2) = (9 ; 9). « Il a bousculé le chien du gardien du parking, qui s'est sauvé. »",
        proof: [['seg', [15, 3], [3, 15]], ['pt', [15, 3], ''], ['pt', [3, 15], ''], ['pt', [9, 9], 'milieu']] },
      { lvl: '5e', title: 'Le chien du gardien', at: [9, 12], who: { id: 'livr', name: 'Le gardien du parking', look: 'gardien', off: [0.5, 0] },
        deliver: { item: { name: 'le chien du gardien', kind: 'dog', col: '#1f2937', col2: '#111827' }, spots: [[12, 6], [6, 6], [15, 15]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de la Tour Pi (6 ; 12) par rapport au centre (9 ; 9). »` },
        clue: "Trois chiens noirs traînent dans la ville. Celui du gardien est au symétrique de la Tour Pi (6 ; 12) par rapport au centre de la ville (9 ; 9). Va le chercher (Espace) et ramène-le au gardien, devant le Parking du Centre, tout près du point (9 ; 12).",
        hint: "De (6 ; 12) à (9 ; 9) : +3 en abscisse, −3 en ordonnée. Refais le même déplacement à partir de (9 ; 9).",
        found: "« Réglisse ! Merci ! » Il était bien en (12 ; 6) : 9 + 3 = 12 et 9 − 3 = 6. « Le voleur ? Il est parti vers le Théâtre. »",
        proof: [['seg', [6, 12], [12, 6]], ['pt', [6, 12], 'Tour Pi'], ['pt', [9, 9], 'centre'], ['pt', [12, 6], 'le bon'], ['pt', [9, 12], '']] },
      { lvl: '5e', title: 'Vers le Théâtre', at: [6, 15],
        clue: "Depuis le carrefour (12 ; 6), le voleur a fait ce déplacement : abscisse −6, ordonnée +9. Où est-il arrivé ?",
        hint: "Abscisse : 12 − 6. Ordonnée : 6 + 9.",
        trace: 'pattes', found: "Te voilà devant le Théâtre : 12 − 6 = 6 et 6 + 9 = 15, le carrefour (6 ; 15). Par terre, des traces de pattes ; sur l'affiche, un mot griffonné…",
        proof: [['vec', [12, 6], [6, 6]], ['vec', [6, 6], [6, 15]], ['pt', [12, 6], 'départ'], ['pt', [6, 15], 'arrivée']] },
      { lvl: '5e', title: 'Le carrefour secret', at: [12, 12], who: { id: 'chatmega', ...THIEF('Le Chat Gratte-Ciel', '#475569', '#1e293b'), off: [0.63, 0.63] },
        clue: "Le mot : « Je me cache tout près du carrefour dont l'abscisse et l'ordonnée sont égales, et ont pour somme 24. »",
        hint: "Deux nombres égaux dont la somme est 24 : chacun vaut 24 ÷ 2.",
        found: "Le Chat Gratte-Ciel ! « Miaou… Vingt-cinq carrefours, et tu as trouvé le bon. 12 + 12 = 24. Voilà l'écrou du Compas. »",
        proof: [['seg', [0, 0], [18, 18], 1], ['pt', [12, 12], '(12 ; 12)']] }
    ]
  }
};
