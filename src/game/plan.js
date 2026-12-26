/* Le bouton « Plan » : un appui, et l'on voit la ville de dessus, axes droits (les abscisses vers la droite, les ordonnées vers le haut),
   juste assez large pour voir ensemble le détective et les nombres des deux axes ; un second appui rend la vue d'avant, même angle et même grossissement.
   On marche, on touche et on demande de l'aide dans les deux. En plan, glisser déplace la vue : rien ne la remet de travers. */
import { ecranH, ecranL } from '../core/dom.js';
import { angDiff, BASE_SCALE, clamp, GRID } from '../core/util.js';
import { DEPART } from './ile.js';
import { POV } from './pov.js';
import { REV } from './reveal.js';
import { S } from './state.js';
import { W } from './world.js';
import { guideRoom } from '../ui/guide.js';
import { syncToggles } from '../ui/hud.js';
import { PITCH_MAX, setPov } from '../ui/input.js';

export const PLAN = { on: false, back: null, free: false };   /* back : la vue à rendre ; free : le joueur a bougé ou grossi le plan lui-même, on ne le recadre plus jusqu'à ce qu'il marche */

/* jusqu'où l'on peut s'éloigner : toute la ville, même la plus grande */
export const zoomMin = () => 0.4 * GRID / W.C.size;

export const axesShown = () => S.showAxes || (PLAN.on && W.C.coords !== false);

export function setPlan(on) {
  if (on === PLAN.on) return;
  if (on) {
    if (POV.on) setPov(false);
    PLAN.back = { yaw: S.tYaw, pitch: S.tPitch, zoom: S.tZoom }; PLAN.free = false;
    S.tYaw = S.yaw + angDiff(0, S.yaw); S.tPitch = PITCH_MAX;
  } else { S.tYaw = S.yaw + angDiff(PLAN.back.yaw, S.yaw); S.tPitch = PLAN.back.pitch; S.tZoom = PLAN.back.zoom; S.follow = true; }
  PLAN.on = on; syncToggles();
}

const BTNS = 58;   /* la place des boutons ronds, sur le bord : ils ne cachent pas la ville */
/* le cadre : un rectangle du plan qui contient le détective (ou le point que le jeu montre : S.aim) et l'origine, avec un carreau de marge pour les nombres */
export function planFrame() {
  const C = W.C, P = S.aim ? { x: S.aim[0], y: S.aim[1] } : W.player, [A0, A1] = C.land, { ox, oy } = C.math, far = 1.4;
  if (C.coords === false) return { x: P.x, y: P.y, w: 9, h: 9 };
  const span = (o, p) => { let lo = Math.floor(Math.min(o, p)) - 1, hi = Math.ceil(Math.max(o, p)) + 1; while (hi - lo < 7 && (hi < A1 + 1 || lo > A0 - 1)) { if (hi < A1 + 1) hi++; else lo--; } return [Math.max(lo, A0 - far), Math.min(hi, A1 + far)]; };
  const [x0, x1] = span(ox, P.x), [y0, y1] = span(oy, P.y);
  return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
}
export function tickPlan() {
  if (!PLAN.on || DEPART.on || REV.cur) return;   /* le départ tient sa caméra, une découverte aussi */
  if (PLAN.free) { if (!W.player.path) return; PLAN.free = false; }
  const f = planFrame(), r = guideRoom(), k = clamp(Math.min((r.w - 12 - BTNS) / f.w, (r.h - 12) / f.h) / BASE_SCALE, zoomMin(), 3);
  const left = ecranH() < 560 && ecranL() > ecranH();   /* téléphone couché : les boutons sont à gauche */
  S.follow = false; S.tCx = f.x + (left ? -1 : 1) * BTNS / 2 / (k * BASE_SCALE); S.tCy = f.y; S.tZoom = k;
}
