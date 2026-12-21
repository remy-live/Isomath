/* Traces de pas : quand il y a de la neige (ambiance Hiver ou Noël), le détective laisse derrière lui des empreintes
   qui restent une quarantaine de secondes. Rien à l'intérieur d'une maison. */
import { M4 } from '../core/math3d.js';
import { S } from './state.js';
import { THEMES } from './themes.js';
import { W } from './world.js';
import { pushBox } from '../render/actors.js';

const STEPS = { list: [], city: '', lx: 0, ly: 0, side: 1 };

export function trackSteps() {
  const P = W.player;
  if (!THEMES[S.theme].snow || W.C.indoor) { STEPS.list.length = 0; return; }
  if (STEPS.city !== W.id) { STEPS.city = W.id; STEPS.list = []; STEPS.lx = P.x; STEPS.ly = P.y; }
  if (Math.hypot(P.x - STEPS.lx, P.y - STEPS.ly) < 0.11) return;
  STEPS.lx = P.x; STEPS.ly = P.y; STEPS.side = -STEPS.side;   /* un pied, puis l'autre, de part et d'autre du trajet */
  STEPS.list.push({ x: P.x - Math.sin(P.yaw) * 0.03 * STEPS.side, y: P.y + Math.cos(P.yaw) * 0.03 * STEPS.side, z: P.z || 0, yaw: P.yaw, t: W.time });
  if (STEPS.list.length > 90) STEPS.list.shift();
}

export function pushSteps(I, t) {
  for (const f of STEPS.list) if (t - f.t < 40) pushBox(I, M4.mul(M4.T(f.x, f.y, f.z + 0.004), M4.RZ(f.yaw)), 0.05, 0.026, 0.004, '#a9b6cd', 0, 0, 0, true);
}
