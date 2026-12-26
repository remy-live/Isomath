/* L'arrivée dans un très grand monde (survol: true dans sa définition, cities/neopolis.js) : on le voit d'abord en entier, de haut, pendant qu'on lit l'introduction ;
   puis la vue descend en tournant jusqu'au détective. Dès qu'on le fait marcher, elle se dépêche. */
import { ecranH, ecranL } from '../core/dom.js';
import { BASE_SCALE } from '../core/util.js';
import { PLAN } from './plan.js';
import { POV } from './pov.js';
import { S } from './state.js';
import { W } from './world.js';

const DUREE = 3.2, TOUR = 0.9;   /* en secondes ; de combien la vue tourne en descendant (radians) */
const SURVOL = { k: 0 };   /* de 1 (tout le monde à l'écran) à 0 (la vue normale) */

export const startSurvol = on => { SURVOL.k = on ? 1 : 0; };
/* à chaque image, après la caméra (main.js) : on part de la vue où elle veut aller, et l'on s'en éloigne de k */
export function tickSurvol(dt) {
  if (!SURVOL.k) return;
  if (POV.on || PLAN.on) { SURVOL.k = 0; return; }
  if (!S.dlg) SURVOL.k = Math.max(0, SURVOL.k - dt / DUREE * (W.player.path || W.player.mv > 0.3 ? 3 : 1));
  const e = SURVOL.k * SURVOL.k * (3 - 2 * SURVOL.k), mix = (a, b) => a + (b - a) * e, large = Math.min(ecranL(), ecranH() * 1.25) / (W.C.size * BASE_SCALE * 1.08);
  Object.assign(S, { yaw: S.tYaw - TOUR * e, pitch: S.tPitch, zoom: S.tZoom * (large / S.tZoom) ** e, cx: mix(S.tCx, W.C.size / 2), cy: mix(S.tCy, W.C.size / 2) });
}
