/* Passer une porte (boutiques, Tour) : la transition entre la rue et l'intérieur. Sert à l'aventure (game/adventure.js) et à la visite libre (game/visit.js). */
import { $ } from '../core/dom.js';
import { M4 } from '../core/math3d.js';
import { clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { W } from './world.js';
import { pushBox } from '../render/actors.js';
import { curCam } from '../ui/input.js';

/* ---------- passer une porte : le battant s'ouvre, le détective s'avance, l'écran se referme en rond sur lui puis se rouvre de l'autre côté ----------
   pass = { t0, load, leaf? } ; leaf : le battant à dessiner sur la devanture, { x, y, z, ang } (ui : pushAdv).
   Sans animation (réglage « réduire les animations » du système, ou PASS.instant pour les tests), on change de lieu tout de suite. */
export const PASS = { cur: null, instant: false };
const DOOR = { open: 0.35, close: 0.8, reopen: 1.45 };   /* secondes : battant ouvert, rond refermé (on change de lieu), rond rouvert */
export function passDoor(load, o) {
  if (PASS.cur) return;
  if (PASS.instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { load(); return; }
  const P = W.player; let leaf = null;
  if (o) {   /* la porte est sur la devanture, à 0,62 derrière l'endroit où l'on se tient */
    const fx = -Math.sin(o.face), fy = Math.cos(o.face), hx = o.door[0] - fx * 0.6, hy = o.door[1] - fy * 0.6;
    leaf = { x: hx - Math.cos(o.face) * 0.12, y: hy - Math.sin(o.face) * 0.12, z: W.C.zAt(hx, hy), ang: o.face, to: [hx + fx * 0.1, hy + fy * 0.1] };
    P.yaw = Math.atan2(-fy, -fx);
  }
  PASS.cur = { t0: performance.now(), load, leaf, from: [P.x, P.y], loaded: false }; W.frozen = true; P.path = null; SFX.click();
}
/* avancement du passage, à chaque image */
export function tickDoor() {
  const p = PASS.cur, el = $('iris'); if (!p) return;
  const t = (performance.now() - p.t0) / 1000, P = W.player;
  if (!p.loaded && p.leaf) { const u = clamp((t - 0.15) / (DOOR.close - 0.15), 0, 1); P.x = p.from[0] + (p.leaf.to[0] - p.from[0]) * u; P.y = p.from[1] + (p.leaf.to[1] - p.from[1]) * u; P.mv = u > 0 && u < 1 ? 1 : 0; }
  if (!p.loaded && t >= DOOR.close) { p.loaded = true; p.leaf = null; p.load(); W.frozen = true; }
  /* le rond : grand ouvert, puis refermé sur le détective, puis rouvert (rayon en pixels) */
  const cv = $('gl'), r = cv.getBoundingClientRect(), q = curCam().proj(P.x, P.y, P.z + 0.3), big = Math.hypot(r.width, r.height);
  const k = t < DOOR.open ? 1 : t < DOOR.close ? 1 - (t - DOOR.open) / (DOOR.close - DOOR.open) : clamp((t - DOOR.close - 0.1) / (DOOR.reopen - DOOR.close - 0.1), 0, 1), R = k * k * big;
  el.style.display = 'block'; el.style.background = `radial-gradient(circle at ${r.left + q.x * r.width / cv.width}px ${r.top + q.y * r.height / cv.height}px, transparent ${R}px, #000 ${R + 2}px)`;
  if (t >= DOOR.reopen) { PASS.cur = null; el.style.display = 'none'; W.frozen = false; if (p.after) p.after(); }
}

/* le battant de la porte, qui pivote vers l'intérieur pendant qu'on entre (render/actors.js) */
export function pushDoor(I) {
  const p = PASS.cur; if (!p || !p.leaf) return;
  const L = p.leaf, u = clamp((performance.now() - p.t0) / 1000 / DOOR.open, 0, 1);
  pushBox(I, M4.mul(M4.T(L.x, L.y, L.z + 0.05), M4.RZ(L.ang - u * 1.7)), 0.24, 0.03, 0.42, '#6b4a34', 0.12, 0, 0);
}
