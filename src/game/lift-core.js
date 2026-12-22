/* La Tour et son ascenseur (aventure, chapitre « ascenseur ») : ce que le lieu (cities/tour.js) et les règles (game/adventure.js) partagent.
   Dix niveaux, de l'étage −3 (parkings) à l'étage 6 ; le rez-de-chaussée est l'étage 0. Le hall est au niveau 0, à côté de la cage.
   La cabine monte et descend pour de vrai : LIFT.floor est l'étage visé, LIFT.z sa hauteur du moment (elle le rejoint peu à peu). */
export const LIFT = { floor: 0, z: 0, min: -3, max: 6, H: 0.8,
  cab: [1.4, 3.6, 2.8, 5.0],          /* la cabine : x0, y0, x1, y1 */
  ledge: [0, 3.4, 1.4, 5.2],          /* le palier de chaque étage, à gauche de la cage */
  hall: [[2.8, 3.6, 4.2, 5.0], [4.2, 0.6, 8, 5.0]],   /* au niveau 0 : la passerelle, puis le hall */
  stairs: [0.7, 4.55],                /* devant la porte de l'escalier, sur chaque palier */
  exit: [7.5, 2.8] };                /* la porte de la Tour, au bout du hall */
export const liftZ = n => (n - LIFT.min) * LIFT.H;
export const inCab = (x, y) => x > LIFT.cab[0] && x < LIFT.cab[2] && y > LIFT.cab[1] && y < LIFT.cab[3];
