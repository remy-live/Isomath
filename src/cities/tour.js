/* La Tour — lieu fermé du mode Aventure (chapitre « ascenseur ») : un immeuble vu en coupe, pour réviser les nombres relatifs.
   À gauche, les paliers empilés de l'étage −3 à l'étage 6 ; au milieu, la cage de l'ascenseur ; à droite, au niveau 0, le hall et la porte.
   Le hall est posé à côté de la cage (et non devant) : il ne cache jamais les étages du bas.
   La cabine est dessinée à chaque image à la hauteur LIFT.z (C.draw), et le sol sous le détective la suit (C.zAt). */
import { M4 } from '../core/math3d.js';
import { LIFT, liftZ } from '../game/lift-core.js';
import { makeBoxPart } from '../geom/primitives.js';
import { pushBox } from '../render/actors.js';
import { colRect, G, newCity } from '../world/kit.js';

export default {
  id: 'tour', place: true,
  label: 'La Tour', icon: '🔼', meta: "Prends l'ascenseur", yaw: 0.7, pitch: 0.9, showGrid: false, showAxes: false,
  build() {
    LIFT.floor = 0; LIFT.z = liftZ(0);   /* la ville se construit cabine au niveau 0 : la grille de déplacement voit tous les passages ouverts */
    const C = newCity('tour'), z0 = liftZ(0), top = liftZ(LIFT.max) + 0.9, [cx0, cy0, cx1, cy1] = LIFT.cab, [lx0, ly0, lx1, ly1] = LIFT.ledge;
    C.indoor = true; C.noDecor = true; C.nWalkers = 0; C.pigeonGroups = 0; C.fixedView = true;
    C.land = [0, 8]; C.view = [-1, -2, 10]; C.clip = [-1.5, -0.5, 9, 6.5];   /* tout est en coordonnées positives : la grille de déplacement ne couvre que celles-là */
    /* où l'on peut marcher : la cabine et la passerelle d'un seul tenant (jusque dans le hall, pour qu'aucune marge ne coupe le passage), puis le hall */
    const decks = [[lx0, cy0, LIFT.hall[1][0] + 0.6, cy1], LIFT.hall[1]];   /* palier + cabine + passerelle d'un seul tenant, puis le hall */
    const onDeck = (x, y, m = 0) => decks.some(([x0, y0, x1, y1]) => x > x0 + m && x < x1 - m && y > y0 + m && y < y1 - m);
    C.inside = (x, y) => onDeck(x, y);
    /* la cabine en marche ne s'ouvre pas sur le palier ; elle ne s'ouvre sur la passerelle du hall qu'arrêtée au niveau 0 */
    const still = () => Math.abs(LIFT.z - liftZ(LIFT.floor)) < 0.02, atHall = () => Math.abs(LIFT.z - z0) < 0.02;
    C.blocked = (x, y) => !onDeck(x, y, 0.1) || (Math.abs(x - cx0) < 0.13 && !still()) || (Math.abs(x - cx1) < 0.13 && !atHall());
    C.zAt = x => (x < cx1 ? LIFT.z : z0);   /* dans la cabine et sur le palier où elle s'est arrêtée, le sol est à sa hauteur */
    C.roadAt = () => 0;
    const box = (x0, y0, x1, y1, z, h, col, topCol) => C.parts.push(makeBoxPart(x0, y0, z, x1 - x0, y1 - y0, h, col, topCol || col));
    G.rect(C, -1.2, -0.2, 8.8, 6.2, -0.004, '#94a3b8');   /* le sol du dernier sous-sol, juste sous le palier (jamais dans son plan) */
    /* un palier par étage : la dalle, la porte palière (grise au parking, bleue au rez-de-chaussée), une applique */
    for (let n = LIFT.min; n <= LIFT.max; n++) {
      const z = liftZ(n), col = n < 0 ? '#64748b' : n === 0 ? '#1d4ed8' : ['#b45309', '#15803d', '#7c3aed'][n % 3];
      box(lx0, ly0, lx1, ly1, z - 0.07, 0.07, n < 0 ? '#475569' : '#b98a57', n < 0 ? '#cbd5e1' : '#ead9bd');
      box(lx0, ly1 - 0.08, lx1, ly1, z, 0.66, n < 0 ? '#94a3b8' : '#f3e3c8', n < 0 ? '#94a3b8' : '#e7d2ad');   /* le mur du fond */
      box(lx0 + 0.45, ly1 - 0.12, lx0 + 0.95, ly1 - 0.08, z, 0.5, col, col);                                    /* la porte */
      if (n < 0) box(lx0 + 0.15, ly0 + 0.3, lx0 + 0.75, ly0 + 0.62, z, 0.16, ['#dc2626', '#2563eb', '#16a34a'][-n % 3], '#e2e8f0');   /* une voiture garée */
      else if (n > 0) box(lx0 + 0.12, ly0 + 0.25, lx0 + 0.36, ly0 + 0.49, z, 0.2 + (n % 2) * 0.1, '#15803d', '#22c55e');           /* une plante */
    }
    /* la cage : quatre rails du sous-sol au toit, et le chapeau de la machinerie */
    for (const [x, y] of [[cx0, cy0], [cx1, cy0], [cx0, cy1], [cx1, cy1]]) box(x - 0.04, y - 0.04, x + 0.04, y + 0.04, 0, top, '#334155');
    box(cx0 - 0.08, cy0 - 0.08, cx1 + 0.08, cy1 + 0.08, top, 0.16, '#475569', '#64748b');
    /* le niveau 0 : passerelle, hall sur ses piliers, comptoir d'accueil, porte de la Tour */
    for (const [x0, y0, x1, y1] of LIFT.hall) box(x0, y0, x1, y1, z0 - 0.1, 0.1, '#8a5a33', '#ead9bd');
    for (const [x, y] of [[4.4, 0.8], [7.8, 0.8], [4.4, 4.8], [7.8, 4.8]]) box(x - 0.08, y - 0.08, x + 0.08, y + 0.08, 0, z0 - 0.1, '#64748b');
    box(4.2, 4.92, 8, 5.0, z0, 0.9, '#f3e3c8', '#e7d2ad'); box(7.92, 0.6, 8, 5.0, z0, 0.9, '#efdcbd', '#e7d2ad');
    box(5.2, 4.0, 6.8, 4.5, z0, 0.42, '#a8703d', '#d9a066'); colRect(C, 6, 4.25, 1.6, 0.5);
    box(7.86, 2.3, 7.92, 3.3, z0, 0.8, '#1d4ed8', '#1e3a8a'); G.rect(C, 7.1, 2.4, 7.86, 3.2, z0 + 0.004, '#7c2d12');
    box(4.5, 0.8, 4.9, 1.2, z0, 0.14, '#b45309', '#78350f'); box(4.56, 0.86, 4.84, 1.14, z0 + 0.14, 0.4, '#15803d', '#22c55e'); colRect(C, 4.7, 1, 0.4, 0.4);
    /* la cabine : plancher, paroi du fond, deux montants, toit ajouré */
    C.draw = I => {
      const M = M4.T((cx0 + cx1) / 2, (cy0 + cy1) / 2, LIFT.z), w = cx1 - cx0 - 0.1, d = cy1 - cy0 - 0.1;
      pushBox(I, M, w, d, 0.06, '#e2e8f0', 0, 0, -0.06); pushBox(I, M, w, 0.05, 0.7, '#cbd5e1', 0, d / 2, 0); pushBox(I, M, 0.05, d, 0.7, '#cbd5e1', -w / 2, 0, 0);
      pushBox(I, M, w, 0.05, 0.05, '#f59e0b', 0, -d / 2, 0.66, true); pushBox(I, M, w, d, 0.04, '#f59e0b', 0, 0, 0.72);
      for (const sx of [-1, 1]) pushBox(I, M, 0.06, 0.06, 0.72, '#f59e0b', sx * (w / 2 - 0.03), -d / 2 + 0.03, 0, true);   /* deux montants orange devant : on repère la cabine d'un coup d'œil */
      pushBox(I, M, w - 0.1, d - 0.1, 0.012, '#fde68a', 0, 0, 0, true);
    };
    C.spawn = { x: LIFT.exit[0] - 0.5, y: LIFT.exit[1], yaw: Math.PI };
    return C;
  },
  quest: { title: 'La Tour', piece: '', intro: '', steps: [] }
};
