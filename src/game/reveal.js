/* La découverte : au moment où l'on trouve le bon point, la caméra plonge dessus et ce qui s'y cachait apparaît
   (une trace au sol, le voleur qui sort de sa cachette). Tant que la fenêtre de l'indice est ouverte, la vue reste là,
   remontée pour que le point se lise au-dessus de la fenêtre ; ensuite elle revient d'où elle venait. Sans question, il n'y a pas de fenêtre :
   la réplique se lit dans la bulle, la vue reste sur la découverte le temps de la voir, et rend la main dès que le joueur repart.
   Avant ce moment, rien n'est visible : en vue isométrique tout se voit de loin, et une trace posée d'avance se trouverait sans calculer. */
import { ecranH } from '../core/dom.js';
import { angDiff, clamp } from '../core/util.js';
import { NAV } from './nav.js';
import { POV } from './pov.js';
import { clearView } from './sight.js';
import { S } from './state.js';
import { W } from './world.js';
import { guideRoom } from '../ui/guide.js';

export const REV = { cur: null, lift: 0 };   /* cur : { x, y, t, hold, step, zoom, zoomed, city, move, from, view } ; lift : de 0 à 1, la vue remontée ; from, view : la vue d'avant et celle de la découverte { yaw, pitch } */
const ZOOM = 6.5, ZOOM_MIN = 3.5, TOP = 50, DLG = 260, STEP_BACK = 0.24, MOVE_T = 0.3;   /* le grossissement de la découverte */

/* away : la direction (angle) où part la trace trouvée en (x ; y). Le détective recule d'un pas et la regarde, au lieu de rester debout dessus.
   hold : combien de secondes la vue y reste (0 : tant que la fenêtre de l'indice est ouverte) ; step : l'étape dont la trace apparaît. */
export function startReveal(x, y, { away = null, hold = 0, step = -1 } = {}) {
  if (REV.cur) endReveal();
  const still = POV.on || W.C.fixedView, from = { yaw: S.tYaw, pitch: S.tPitch }, view = still ? from : clearView(x, y, W.C.zAt(x, y), from);   /* still : derrière le détective, ou dans une salle cadrée en entier, la vue ne bouge pas ; ailleurs, si une maison cache le point, la caméra se relève ou tourne */
  REV.cur = { x, y, t: 0, hold, step, zoom: Math.min(S.tZoom, 3), city: W.id, move: null, from, view };
  if (away !== null) {
    /* où reculer : derrière la trace vue de la caméra (devant elle, il la cacherait), jamais sur la piste d'empreintes ; dans ses pas, simplement en arrière */
    const P = W.player, back = POV.on ? P.yaw + Math.PI : Math.atan2(Math.cos(view.yaw), Math.sin(view.yaw));
    const spots = [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8].map(d => back + d).filter(a => Math.abs(angDiff(a, away)) > 0.7).map(a => [x + Math.cos(a) * STEP_BACK, y + Math.sin(a) * STEP_BACK]);
    const to = spots.find(q => NAV.free(q[0], q[1]));
    if (to) REV.cur.move = { x0: P.x, y0: P.y, x1: to[0], y1: to[1] };
  }
  if (still) return;
  S.tYaw = view.yaw; S.tPitch = view.pitch; S.follow = false; S.tCx = x; S.tCy = y; REV.cur.zoomed = S.tZoom = Math.max(S.tZoom, clamp((hold ? guideRoom().h : room(ecranH())) / 38, ZOOM_MIN, ZOOM));
}

function endReveal() {
  const r = REV.cur; REV.cur = null;
  if (r.city !== W.id || POV.on || W.C.fixedView) return;   /* on a changé de ville entre-temps : sa caméra est déjà en place */
  /* on ne défait que ce que la découverte a réglé : si le jeu a déjà visé autre chose (l'affaire suivante montre ses repères), on n'y touche pas */
  if (S.tZoom === r.zoomed) S.tZoom = r.zoom;
  if (S.tYaw === r.view.yaw && S.tPitch === r.view.pitch) { S.tYaw = r.from.yaw; S.tPitch = r.from.pitch; }
  if (!S.follow && S.tCx === r.x && S.tCy === r.y) S.follow = true;
}

export function tickReveal(dt) {
  const r = REV.cur;
  if (r) { r.t += dt; if (r.city !== W.id || (r.hold ? r.t > r.hold || W.player.path || (r.t > 0.6 && W.player.mv > 0.3) : !S.dlg)) endReveal(); }
  if (REV.cur && r.move && r.t < MOVE_T + dt) {
    const k = clamp(r.t / MOVE_T, 0, 1), P = W.player, m = r.move;
    P.x = m.x0 + (m.x1 - m.x0) * k; P.y = m.y0 + (m.y1 - m.y0) * k; P.z = W.C.zAt(P.x, P.y); P.yaw = Math.atan2(r.y - P.y, r.x - P.x);
  }
  REV.lift += ((REV.cur && !REV.cur.hold && !POV.on && !W.C.fixedView ? 1 : 0) - REV.lift) * Math.min(1, dt * 6);
}

/* de 0 à 1 : où en est l'apparition de ce qui se découvre (elle commence quand la caméra est presque arrivée) */
export const revealK = () => (REV.cur ? clamp((REV.cur.t - 0.3) / 0.55, 0, 1) : 1);

/* Ce qui reste de l'écran (de hauteur h) entre la barre du haut et la fenêtre de l'indice : sur un téléphone couché, une bande étroite,
   et le grossissement s'y adapte. La vue remonte de revealLift pixels : le point se place aux deux tiers de cette bande, le personnage debout au-dessus. */
const room = h => Math.max(60, h - DLG - TOP);
export const revealLift = h => REV.lift * Math.max(0, h * 0.52 - (TOP + Math.max(70, room(h) * 0.7)));
