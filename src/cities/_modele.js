/* MODÈLE DE VILLE — copier ce fichier (ex. cities/ma-ville.js), le remplir, puis l'ajouter à CITIES dans cities/index.js.
   Ce fichier n'est pas chargé par le jeu tant qu'il n'est pas dans CITIES.

   Repère : 1 unité = 1 carreau = 100 m ; la carte va de 0 à 18 en x et en y ; z est la hauteur.
   Les coordonnées des énigmes (`at`, `proof`…) sont en repère « maths » : identiques au monde,
   sauf si la ville décale l'origine avec C.math = { ox, oy } (voir ile-zero.js). */
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'modele',                 // identifiant unique (sert aussi de clé de sauvegarde : ne plus le changer ensuite)
  label: 'Ma Ville', icon: '★',
  meta: '1 carreau = 100 m',    // rappel affiché en tête du menu, avec le nom de la ville
  yaw: 0.7, pitch: 0.82,        // angle de caméra au chargement
  showGrid: true, showAxes: true,

  build() {
    /* Ville quadrillée : rues verticales (rx) et horizontales (ry), un îlot entre deux rues.
       lots : une ligne par rangée d'îlots, DU NORD AU SUD ; une case par îlot, d'ouest en est.
       Syntaxe d'une case :
         'shop <thème> <N|S|E|W> <toit> [1]'   boutique (thèmes : bakery florist bookshop cafe grocery icecream surf pharmacy boutique tavern)
         'house <style 0-5> <N|S|E|W>'          maison
         'lm <monument> <N|S|E|W>'              monument de world/landmarks.js (museum, gare, mairie, ecole, tour…)
         'park [fountain|statue|kiosk]'         square
         'quay <objets…>'                        bord de canal (tree pine lamp bench booth bus stall stall2 trash hydrant fountain)
         'trees'                                 petit bois
         'parking'                               parking : places peintes, voitures garées, une question sur les places libres
         'vieux'                                 vieux quartier : petites maisons de travers autour d'une ruelle en biais
       Ajouter ' | Nom @x,y' pour afficher le nom du lieu et son adresse (un carrefour). */
    const C = gridCity({
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },   // départ du détective (sur un trottoir)
      id: 'modele', seed: 3,
      rx: [3, 9, 15], ry: [3, 9, 15],
      lots: [
        ['house 1 S', 'park fountain | Square @9,15', 'shop cafe S mansard', 'house 2 S'],
        ['shop bakery N gable | Boulangerie @3,9', 'trees', 'lm mairie N | Mairie @9,9', 'house 3 N'],
        ['house 0 N', 'shop florist N gable', 'lm ecole N | École @9,3', 'trees'],
        ['trees', 'house 4 N', 'park statue', 'house 5 N']
      ]
    });
    /* Véhicules : un tracé (laneX(y, sens) = rue horizontale y ; laneY(x, sens) = rue verticale x),
       une position de départ s (en unités le long du tracé) et une vitesse v. */
    C.traffic = [
      { type: 'car', path: laneX(9, 1), s: 2, v: 1.3, col: '#d13448' },
      { type: 'bus', path: laneY(9, -1), s: 6, v: 0.95, col: '#1f6feb' }
    ];
    C.boats = [];
    /* Portes : bâtiments où l'on entre pour une épreuve de trois questions (game/trials.js : biblio, horloger, atelier, tresor).
       (x, y) : le point devant la porte, sur un endroit où l'on peut marcher.
       C.doors = [{ x: 9.6, y: 8.2, name: 'Mairie', trial: 'atelier' }]; */
    /* Curiosités : icônes à toucher, sans enjeu, pour le plaisir d'explorer */
    C.spots = [{ x: 9.6, y: 14.4, z: 0.2, icon: '🐦', title: 'Pigeon', desc: 'Il tourne autour de la fontaine… en décrivant un cercle.' }];
    return C;
  },

  quest: {
    title: "L'Affaire Modèle", piece: 'un morceau',     // `piece` : ce que l'on récupère à la fin
    intro: "Texte d'introduction affiché à la première visite.",
    steps: [
      {
        lvl: '6e', title: 'Le témoin', at: [9, 3],
        /* who : témoin (ou voleur) posté près du point, décalé de `off`. look = une clé de LOOKS (game/characters.js) */
        who: { id: 'temoin', name: 'Le directeur', look: 'maitre', off: [0.63, -0.63] },
        clue: "Ce qu'affiche la bulle : l'énigme à résoudre. Ici : va au carrefour (9 ; 3).",
        hint: "L'indice, montré à la demande ou après deux erreurs.",
        found: "Ce que dit le témoin quand on trouve le bon endroit."
      },
      /* Une étape sans témoin peut nommer la trace que le voleur a laissée (`trace`, les sortes sont dans game/traces.js ; plusieurs se réunissent par « + »,
         une couleur se précise après « : », par exemple 'plume:#1d4ed8+mot'). Elle n'apparaît qu'au moment où l'on trouve le point, puis reste au sol. */
      {
        lvl: '6e', title: 'Au milieu', at: [9, 9], r: 0.6,     // r : rayon de tolérance (0,55 par défaut)
        who: { id: 'voleur', ...THIEF('Le Chat Modèle', '#1f2937', '#111827'), off: [0.63, 0.63] },
        clue: "Le voleur se cache au milieu du segment qui joint (9 ; 3) et (9 ; 15).",
        hint: "Moyenne des ordonnées : (3 + 15) ÷ 2.",
        found: "Le voleur est démasqué !",
        /* quiz facultatif posé après la découverte (plusieurs essais possibles, moins d'étoiles) */
        quiz: { q: 'Quelle est la longueur du segment ?', opts: ['600 m', '1 200 m', '1 800 m', '900 m'], ok: 1, why: '15 − 3 = 12 carreaux, soit 1 200 m.' },
        /* tracé affiché une fois l'étape résolue : seg (pointillé si 4e valeur), vec, axis, circ, arc, poly, pt */
        proof: [['seg', [9, 3], [9, 15]], ['pt', [9, 9], 'milieu']]
      }
    ]
  }
};
