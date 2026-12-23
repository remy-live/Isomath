/* Géomé-Ville — la ville quadrillée : canal y = 9, cinq ponts.
   Thèmes : lire des coordonnées, perpendiculaires, symétrie axiale et centrale, milieu, cercles. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'grid',
  label: 'Géomé-Ville', icon: '▦', meta: '1 carreau = 100 m • Canal : y = 9', yaw: 0.70, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      id: 'grid', seed: 11, rx: [3, 6, 9, 12, 15], ry: [3, 6, 12, 15],
      canal: { a: 7.6, b: 10.4, mid: 9, bridges: {
        3: { name: 'Pont de Pierre', style: 'stone', hw: 0.72, zPeak: 0.62, zSpring: -0.02, zCrownIn: 0.42 },
        6: { name: 'Pont Bowstring', style: 'bowstring', hw: 0.72, zPeak: 0.56, zSpring: 0.06, zCrownIn: 0.40 },
        9: { name: "Grand Pont d'Euclide", style: 'grand', hw: 0.9, zPeak: 0.74, zSpring: 0.04, zCrownIn: 0.52 },
        12: { name: 'Pont à Haubans', style: 'haubans', hw: 0.72, zPeak: 0.52, zSpring: 0.08, zCrownIn: 0.36 },
        15: { name: 'Passerelle', style: 'passerelle', hw: 0.46, zPeak: 0.50, zSpring: 0.06, zCrownIn: 0.36 } } },
      lots: [
        ['house 1 S', 'lm marche S | Marché Couvert @6,15', "lm tour S | Tour de l'Horloge @9,15", 'shop bookshop S mansard', 'house 3 S', 'house 4 S'],
        ['lm serres S | Serres Botaniques @3,12', 'shop icecream S flat', 'shop cafe S mansard | Banque @9,12', 'park fountain', 'lm kiosque S | Kiosque à Musique @12,12', 'house 2 S'],
        ['quay fountain bench', 'quay tree lamp tree', 'quay bench lamp', 'quay tree stall2', 'quay tree trash lamp', 'quay tree lamp tree'],
        ['quay tree lamp tree', 'quay tree booth lamp', 'quay bus', 'quay tree lamp pine', 'quay stall lamp', 'quay tree lamp tree'],
        ['shop bakery N gable | Boulangerie @3,6', 'shop cafe S mansard | La Poste @6,6', 'shop florist N gable | Fleuriste @9,6', 'shop boutique S mansard | Pharmacie @12,6', 'house 2 N', "lm gare N | Gare d'Euclide @15,6"],
        ['lm museum N | Musée des Sciences @3,3', 'shop bookshop N mansard | Librairie @6,3', 'lm mairie N | Mairie @9,3', 'shop grocery N gable | Épicerie @12,3', 'house 0 N', 'lm observatoire N | Observatoire @15,3']
      ]
    });
    C.traffic = [
      { type: 'firetruck', path: laneX(15, 1), s: 5, v: 0.95, col: '#dc2626' }, { type: 'trottinette', path: laneX(12, 1), s: 14, v: 1.0, col: '#a855f7' }, { type: 'truck', path: laneY(15, -1), s: 9, v: 0.85, col: '#0ea5e9' },
      { type: 'car', path: laneX(3, 1), s: 3.2, v: 1.35, col: '#d13448' }, { type: 'icecream', path: laneX(3, -1), s: 4, v: 0.92, col: '#f472b6' },
      { type: 'taxi', path: laneX(6, -1), s: 5, v: 1.25, col: '#facc15' }, { type: 'van', path: laneX(12, 1), s: 7, v: 1.05, col: '#f8fafc' },
      { type: 'sport', path: laneX(15, -1), s: 9, v: 1.6, col: '#2563eb' }, { type: 'bus', path: laneY(9, 1), s: 3, v: 0.95, col: '#1f6feb' },
      { type: 'car', path: laneY(6, -1), s: 4.4, v: 1.28, col: '#0f766e' }, { type: 'scooter', path: laneY(12, 1), s: 6.6, v: 1.5, col: '#6d28d9' },
      { type: 'bike', path: laneY(3, -1), s: 7.4, v: 0.88, col: '#16a34a' }
    ];
    C.boats = [
      { type: 'peniche', path: laneX(8.45, 1), s: 2.7, v: 0.6 }, { type: 'mouche', path: laneX(9.6, -1), s: 4, v: 0.8 },
      { type: 'vedette', path: laneX(8.5, 1), s: 12, v: 1.1 }, { type: 'barque', path: laneX(9.55, -1), s: 14, v: 0.5 }
    ];
    C.spots = [
      { x: 2.1, y: 7.3, z: 0.1, icon: '🐱', title: 'Chat pêcheur', desc: 'Le matou attend un poisson… juste à côté du Pont de Pierre.' },
      { x: 2.3, y: 5.3, z: 0.1, icon: '🥐', title: 'Voleur de croissants', desc: 'Un pigeon file avec un croissant tout chaud de la Boulangerie !' },
      { x: 7.9, y: 10.9, z: 0.1, icon: '🎨', title: 'Peintre du canal', desc: 'Elle peint le reflet du Grand Pont : une belle symétrie axiale.' },
      { x: 13.5, y: 13.4, z: 1.3, icon: '🎻', title: 'Violoniste perché', desc: 'Il accorde son violon sous la coupole du Kiosque.' },
      { x: 16.4, y: 2.3, z: 0.1, icon: '🔭', title: 'Astronome tête en l’air', desc: 'Il cherche l’origine O (0 ; 0) au télescope… en plein jour.' },
      { x: 10.9, y: 7.2, z: 0.1, icon: '📦', title: 'Livreur essoufflé', desc: 'Son GPS affiche « Arrivé au milieu »… mais au milieu de quoi ?' }
    ];
    return C;
  },
  quest: {
    title: "Le Vol du Compas d'Or", piece: 'la branche gauche',
    intro: "Cette nuit, le Compas d'Or a disparu du Musée des Sciences de Géomé-Ville ! Le voleur l'a démonté en plusieurs morceaux. Retrouve sa piste : chaque indice est un problème de géométrie.",
    steps: [
      { lvl: '6e', title: 'Le témoin du Musée', at: [3, 3], who: { id: 'gardien', name: 'Le gardien du Musée', look: 'gardien', off: [-0.63, -0.63] },
        clue: "Commence par interroger le gardien : il t'attend devant le Musée des Sciences, tout près du carrefour de coordonnées (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe X rouge, l'ordonnée (2e nombre) sur l'axe Y bleu.",
        found: "« Le voleur portait un masque… et une longue queue ! Il a tourné à angle droit pour prendre la rue x = 3, en direction du canal, et il a couru exactement 600 m. »" },
      { lvl: '6e', title: 'Tout droit vers le canal', at: [3, 9],
        clue: "Depuis le carrefour du Musée (3 ; 3), le voleur a couru 600 m en ligne droite sur la rue x = 3, en direction du canal (son ordonnée augmente). Rappel : 1 carreau = 100 m. Où s'est-il arrêté ?",
        hint: "Sur la rue x = 3, l'abscisse reste 3. 600 m = 6 carreaux, donc l'ordonnée augmente de 6.",
        trace: 'miettes:#d97706', found: "Des miettes de croissant sur le Pont de Pierre ! (3 ; 3) → ordonnée + 6 → (3 ; 9).",
        quiz: { q: "Le voleur est passé de la rue y = 3 à la rue x = 3 : ces deux rues sont perpendiculaires. Quel angle forment-elles ?", opts: ['45°', '60°', '90°', '180°'], ok: 2, why: 'Deux droites perpendiculaires forment un angle droit : 90°.' },
        proof: [['seg', [3, 3], [3, 9]], ['pt', [3, 3], '(3 ; 3)'], ['pt', [3, 9], '(3 ; 9)']] },
      { lvl: '5e', title: 'Le reflet dans le canal', at: [3, 12], who: { id: 'jardiniere', name: 'La jardinière des Serres', look: 'jardiniere', off: [-0.63, 0.63] },
        clue: "Les miettes viennent de la Boulangerie (3 ; 6). Un mot griffonné : « Rendez-vous au symétrique de la Boulangerie par rapport au canal. » L'axe du canal est la droite y = 9.",
        hint: "La Boulangerie est à 3 carreaux de l'axe. Son symétrique est à 3 carreaux de l'autre côté, sur la même perpendiculaire à l'axe.",
        found: "« Oui, il est passé devant mes Serres ! » (3 ; 6) et (3 ; 12) sont à la même distance de l'axe y = 9 : ils sont symétriques.",
        proof: [['axis', [0, 9], [18, 9]], ['seg', [3, 6], [3, 12]], ['pt', [3, 6], 'Boulangerie'], ['pt', [3, 12], 'symétrique']] },
      { lvl: '5e', title: 'À mi-chemin', at: [12, 9],
        clue: "La jardinière : « Il avait rendez-vous exactement au milieu du segment qui relie l'Observatoire (15 ; 3) à la Tour de l'Horloge (9 ; 15). »",
        hint: "Milieu : on fait la moyenne des abscisses (15 + 9) ÷ 2, puis la moyenne des ordonnées (3 + 15) ÷ 2.",
        trace: 'ticket:#38bdf8', found: "Un ticket de bus tombé sur le Pont à Haubans ! ((15 + 9) ÷ 2 ; (3 + 15) ÷ 2) = (12 ; 9).",
        proof: [['seg', [15, 3], [9, 15]], ['pt', [15, 3], 'Observatoire'], ['pt', [9, 15], 'Tour'], ['pt', [12, 9], 'milieu']] },
      { lvl: '5e', title: 'Demi-tour autour du Grand Pont', at: [12, 3], who: { id: 'epicier', name: "L'épicier", look: 'epicier', off: [-0.63, -0.63] },
        clue: "Au dos du ticket : « Je file au symétrique du Marché Couvert (6 ; 15) par rapport au Grand Pont d'Euclide (9 ; 9). »",
        hint: "Le centre (9 ; 9) est le milieu. De (6 ; 15) à (9 ; 9) : +3 en abscisse, −6 en ordonnée. Refais le même déplacement à partir de (9 ; 9).",
        found: "« Il m'a acheté du lait… pour un chat ? » (6 ; 15) → (9 ; 9) → (12 ; 3) : deux fois le même déplacement, c'est une symétrie centrale.",
        proof: [['seg', [6, 15], [12, 3]], ['pt', [6, 15], 'Marché'], ['pt', [9, 9], 'centre'], ['pt', [12, 3], 'symétrique']] },
      { lvl: '6e', title: 'Le chat de la fleuriste', at: [14, 12], who: { id: 'livr', name: 'La fleuriste', look: 'fleuriste', off: [0.5, 0] },
        deliver: { item: { name: 'le chat de la fleuriste', kind: 'cat', col: '#f8fafc', col2: '#f59e0b' }, spots: [[7, 15], [6, 11], [9, 11]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien dormait au milieu du segment qui relie (4 ; 14) et (10 ; 16). »` },
        clue: "Le chat de la fleuriste s'est sauvé ! Trois chats identiques traînent dans le quartier : le sien dort au milieu du segment qui relie (4 ; 14) et (10 ; 16). Trouve-le (touche Espace pour le prendre) et apporte-le à la fleuriste, qui t'attend tout près du point (14 ; 12).",
        hint: "Le milieu a pour abscisse (4 + 10) ÷ 2 et pour ordonnée (14 + 16) ÷ 2.",
        found: "« Mon Pompon ! Il était bien en (7 ; 15) : (4 + 10) ÷ 2 = 7 et (14 + 16) ÷ 2 = 15. Merci, détective… Ce matin, il a vu filer quelqu'un avec un objet doré. »",
        proof: [['pt', [7, 15], 'le bon'], ['pt', [14, 12], '']] },
      { lvl: '6e', title: 'Deux cercles, une cachette', at: [9, 12], who: { id: 'chatpi', ...THIEF('Le Chat Pi', '#1f2937', '#111827'), off: [0.63, 0.63] },
        clue: "L'épicier : « Il se cache tout près d'un carrefour. Ce carrefour est à 300 m de la Tour de l'Horloge (9 ; 15) ET à 300 m du Kiosque (12 ; 12), et son ordonnée est inférieure à 15. » (distances à vol d'oiseau)",
        hint: "Les points à 300 m d'un lieu forment un cercle de rayon 3 carreaux. Les deux cercles se coupent en deux points : un seul a une ordonnée inférieure à 15.",
        found: "Le Chat Pi ! « Miaou… d'accord, je rends ce morceau. Mais mes complices ont emporté les autres dans les villes voisines ! »",
        proof: [['circ', [9, 15], 3], ['circ', [12, 12], 3], ['pt', [9, 12], 'cachette'], ['pt', [12, 15], '']] }
    ]
  
  }
};
