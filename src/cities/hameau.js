/* Le Hameau — la toute première mini-ville : un îlot de 6 carreaux de côté, deux chemins qui se croisent, quatre terrains.
   Trois étapes très courtes pour découvrir l'abscisse et l'ordonnée. Pas de voitures, pas de livraison.
   Thèmes (6e) : lire les coordonnées d'un point, changer une seule coordonnée. */
import { THIEF } from '../game/characters.js';
import { gridCity } from '../world/grid-city.js';

export default {
  id: 'hameau', mini: true,
  label: 'Le Hameau', icon: '🌱', meta: '1 carreau = 100 m • Chemins : 3 et 3', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'hameau', seed: 5, rx: [3], ry: [3], ped: { x: [3], y: [3] }, island: true, land: [0, 6],
      spawn: { x: 3, y: 0.8, yaw: 1.57 },
      lots: [
        ['house 1 S', 'park'],
        ['shop bakery N gable 1 | Boulangerie @3,3', 'house 3 N']
      ]
    });
    C.traffic = []; C.boats = []; C.nWalkers = 3; C.seagulls = 2;
    C.spots = [{ x: 3, y: 5.6, z: 0.2, icon: '🗺️', title: 'Le bout du chemin', desc: "Sur ce chemin, l'abscisse vaut toujours 3 : seule l'ordonnée change quand on avance." }];
    return C;
  },
  quest: {
    title: 'Premiers pas', piece: 'la première vis',
    intro: "Bienvenue au Hameau, détective ! Chaque point a deux nombres : l'abscisse, sur l'axe rouge, puis l'ordonnée, sur l'axe bleu.",
    steps: [
      { lvl: '6e', title: 'Le croisement', at: [3, 3], who: { id: 'boulangere', name: 'La boulangère', look: 'boulangere', off: [-0.63, -0.63] },
        clue: "La boulangère t'attend près du point (3 ; 3), là où les deux chemins se croisent.",
        hint: "Le 3 rouge, et le 3 bleu : avance tout droit jusqu'au croisement.",
        found: "« On a volé ma recette ! Le voleur est parti sur ce chemin, jusqu'à l'abscisse 5. »" },
      { lvl: '6e', title: "L'abscisse change", at: [5, 3],
        clue: "Le voleur a la même ordonnée que le croisement (3 ; 3), mais son abscisse vaut 5. Où est-il allé ?",
        hint: "L'ordonnée reste 3 : garde le même chemin. L'abscisse 5 se lit sur l'axe rouge.",
        trace: 'farine', found: "De la farine par terre ! C'est bien le point (5 ; 3).",
        proof: [['vec', [3, 3], [5, 3]], ['pt', [3, 3], ''], ['pt', [5, 3], '(5 ; 3)']] },
      { lvl: '6e', title: "L'ordonnée change", at: [3, 5], who: { id: 'chathameau', ...THIEF('Le Chaton Farine', '#f5f5f4', '#a8a29e'), off: [0.63, 0.63] },
        clue: "Le voleur se cache au point d'abscisse 3 et d'ordonnée 5.",
        hint: "Reviens au croisement (3 ; 3), puis monte jusqu'au 5 bleu.",
        found: "Le Chaton Farine ! « Je voulais juste un croissant. Tiens, ta recette, et une vis du Compas d'Or. »",
        proof: [['pt', [3, 5], '(3 ; 5)']] }
    ]
  }
};
