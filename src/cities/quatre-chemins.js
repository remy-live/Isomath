/* Les Quatre-Chemins — la deuxième mini-ville : un îlot de 9 carreaux de côté, quatre chemins, neuf terrains.
   Quatre étapes courtes. Pas de voitures, pas de livraison.
   Thèmes (6e) : lire des coordonnées, ne pas inverser abscisse et ordonnée, avancer d'un nombre de carreaux. */
import { THIEF } from '../game/characters.js';
import { gridCity } from '../world/grid-city.js';

export default {
  id: 'chemins', mini: true,
  label: 'Les Quatre-Chemins', icon: '🍀', meta: '1 carreau = 100 m • Chemins : 3 et 6', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'chemins', seed: 11, rx: [3, 6], ry: [3, 6], ped: { x: [3, 6], y: [3, 6] }, island: true, land: [0, 9],
      spawn: { x: 3, y: 0.8, yaw: 1.57 },
      lots: [
        ['house 2 S', 'trees', 'house 4 S'],
        ['shop florist E gable 1 | Fleuriste @3,6', 'park fountain', 'house 0 W'],
        ['house 1 N', 'shop grocery N gable 1 | Épicerie @6,3', 'trees']
      ]
    });
    C.traffic = []; C.boats = []; C.nWalkers = 5; C.seagulls = 3;
    C.spots = [{ x: 4.5, y: 4.5, z: 0.4, icon: '⛲', title: 'La fontaine', desc: 'Elle est au milieu du village : à égale distance des quatre croisements.' }];
    return C;
  },
  quest: {
    title: 'Le Bouquet envolé', piece: 'la deuxième vis',
    intro: "Ici, il y a quatre croisements. Attention à l'ordre : (3 ; 6) et (6 ; 3), ce n'est pas le même point !",
    steps: [
      { lvl: '6e', title: 'La fleuriste', at: [3, 6], who: { id: 'fleuriste', name: 'La fleuriste', look: 'fleuriste', off: [-0.63, 0.63] },
        clue: "La fleuriste t'attend près du croisement (3 ; 6).",
        hint: "D'abord l'abscisse, 3, sur l'axe rouge. Puis l'ordonnée, 6, sur l'axe bleu.",
        found: "« Mon bouquet a disparu ! Le voleur a mélangé les deux nombres : il est allé en (6 ; 3). »" },
      { lvl: '6e', title: "Dans l'autre sens", at: [6, 3],
        clue: "Le voleur a inversé les deux nombres : il est allé au point (6 ; 3).",
        hint: "Cette fois, c'est le 6 rouge et le 3 bleu.",
        trace: 'petale', found: "Un pétale ! (6 ; 3) et (3 ; 6) sont bien deux points différents.",
        quiz: { q: "Dans le point (6 ; 3), quel nombre est l'ordonnée ?", opts: ['3', '6', '9', '63'], ok: 0, why: "Le second nombre est l'ordonnée : ici, 3. Le premier, 6, est l'abscisse." },
        proof: [['pt', [3, 6], '(3 ; 6)'], ['pt', [6, 3], '(6 ; 3)']] },
      { lvl: '6e', title: 'Deux carreaux plus loin', at: [8, 3],
        clue: "Depuis (6 ; 3), l'abscisse du voleur a augmenté de 2. Son ordonnée n'a pas changé.",
        hint: "Abscisse : 6 + 2. L'ordonnée reste 3.",
        trace: 'petale', found: "Encore un pétale ! 6 + 2 = 8 : c'est bien le point (8 ; 3).",
        proof: [['vec', [6, 3], [8, 3]], ['pt', [6, 3], ''], ['pt', [8, 3], '(8 ; 3)']] },
      { lvl: '6e', title: 'Le dernier croisement', at: [6, 6], who: { id: 'chatchemins', ...THIEF('Le Chat Pétale', '#fda4af', '#be123c'), off: [0.63, 0.63] },
        clue: "Le voleur se cache au dernier croisement : son abscisse et son ordonnée valent 6 toutes les deux.",
        hint: "Le 6 rouge et le 6 bleu : c'est le croisement le plus loin du 0.",
        found: "Le Chat Pétale ! « C'était pour offrir. Tiens, le bouquet, et une vis du Compas d'Or. »",
        proof: [['pt', [6, 6], '(6 ; 6)']] }
    ]
  }
};
