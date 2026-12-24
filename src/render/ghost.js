/* Le point fantôme : pendant qu'on écrit les coordonnées d'un meuble (ui/maison-panel.js), on voit où il va tomber.
   Un anneau au sol, vert si la place est bonne, rouge sinon, et le meuble lui-même, translucide, qui flotte un peu au-dessus. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { toWorld } from '../game/coords.js';
import { furnitureOf } from '../game/furniture.js';
import { W } from '../game/world.js';
import { MESH } from './actors.js';
import { GLR } from './gl.js';
import { placingGhost } from '../ui/maison-panel.js';

const G = { id: null, mesh: null };
export function pushGhost(I, t) {
  const g = placingGhost(); if (!g) return;
  const f = furnitureOf(g.id), [x, y] = toWorld([g.x, g.y]), z = W.C.zAt(x, y), c = g.ok ? [0.13, 0.77, 0.37] : [0.86, 0.15, 0.15], b = 1 + 0.06 * Math.sin(t * 5), flat = { alpha: true, flat: true, noLine: true };
  I.push({ mesh: MESH.disc, M: M4.mul(M4.T(x, y, z + 0.04), M4.S(0.42 * b, 0.42 * b, 1)), tint: [...c, 0.3], ...flat }, { mesh: MESH.ring, M: M4.mul(M4.T(x, y, z + 0.042), M4.S(0.5 * b, 0.5 * b, 1)), tint: [...c, 0.95], ...flat });
  I.push({ mesh: MESH.cyl, M: M4.mul(M4.T(x, y, z + 1.1), M4.S(0.05, 0.05, 2.2)), tint: [...c, 0.45], ...flat });   /* un fil de lumière : on le voit même derrière un mur bas */
  if (!f.make) return;
  if (G.id !== g.id) { if (G.mesh) GLR.free(G.mesh); G.id = g.id; G.mesh = GLR.mesh(f.make()); }
  I.push({ mesh: G.mesh, M: M4.mul(M4.T(x, y, z + 0.12 + 0.03 * Math.sin(t * 3)), M4.RZ(g.r * TAU / 4)), tint: [1, 1, 1, g.ok ? 0.72 : 0.4], alpha: true, noLine: true });
}
