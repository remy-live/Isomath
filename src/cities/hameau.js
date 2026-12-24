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
    intro: "Bienvenue au Hameau, détective ! Deux chemins, quatre terrains : c'est tout petit, parfait pour apprendre. Chaque point a deux nombres : son abscisse (sur l'axe rouge) et son ordonnée (sur l'axe bleu).",
    steps: [
      { lvl: '6e', title: 'Le croisement', at: [3, 3], who: { id: 'boulangere', name: 'La boulangère', look: 'boulangere', off: [-0.63, -0.63] },
        clue: "La boulangère t'attend au croisement des deux chemins : le point (3 ; 3). Abscisse 3, ordonnée 3.",
        hint: "Avance tout droit : tu es déjà sur le chemin d'abscisse 3. Arrête-toi quand l'ordonnée vaut 3.",
        found: "« Bonjour ! Quelqu'un a pris ma recette secrète. Il est parti sur ce chemin : même ordonnée que moi, mais son abscisse vaut 5. »" },
      { lvl: '6e', title: "L'abscisse change", at: [5, 3],
        clue: "Le voleur a gardé la même ordonnée que le croisement (3 ; 3), mais son abscisse vaut 5. Va à ce point.",
        hint: "L'ordonnée reste 3 : tu restes sur le même chemin. L'abscisse 5 se lit sur l'axe rouge.",
        trace: 'farine', found: "De la farine par terre ! Tu es au point (5 ; 3) : abscisse 5, ordonnée 3.",
        proof: [['vec', [3, 3], [5, 3]], ['pt', [3, 3], ''], ['pt', [5, 3], '(5 ; 3)']] },
      { lvl: '6e', title: "L'ordonnée change", at: [3, 5], who: { id: 'chathameau', ...THIEF('Le Chaton Farine', '#f5f5f4', '#a8a29e'), off: [0.63, 0.63] },
        clue: "Les traces de farine repartent vers l'autre chemin. Le voleur se cache au point d'abscisse 3 et d'ordonnée 5.",
        hint: "Reviens au croisement (3 ; 3), puis prends le chemin d'abscisse 3 jusqu'à l'ordonnée 5.",
        found: "Le Chaton Farine ! « Miaou… Je voulais juste un croissant. Tiens, ta recette, et une vis du Compas d'Or en prime. »",
        proof: [['pt', [3, 5], '(3 ; 5)']] }
    ]
  }
};
