/* Voir un point : une maison, un arbre ou un mur le cache-t-il à la caméra ? Et si oui, d'où le verrait-on ?
   On remonte du point vers l'œil, à travers les vraies faces du décor. Sert à la découverte (game/reveal.js) et au départ guidé (game/depart.js). */
import { W } from './world.js';
import { flattenParts } from '../render/gl.js';

const LOW = 0.1, ENOUGH = 0.9;   /* ce qui dépasse de moins que LOW ne cache rien ; la part du point qui doit se voir */

/* Les triangles qui peuvent cacher le point à une caméra inclinée de pitch ou plus : assez hauts pour leur distance.
   Gardés tant qu'on parle du même endroit (le départ pose la question à chaque image). */
const near = { C: null, x: 0, y: 0, pitch: 0, tris: [] };
function around(x, y, z, pitch) {
  const C = W.C; if (near.C === C && near.house === !!(C.house && C.house.grow) && Math.hypot(near.x - x, near.y - y) < 0.5 && near.pitch <= pitch) return near.tris;
  const tris = [], k = 1 / Math.tan(pitch);
  const add = f => {
    const v = f.verts; if (!v || f.water || (f.alpha ?? 1) < 0.5) return;
    let top = -Infinity, x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of v) { top = Math.max(top, p[2]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    if (top <= z + LOW || Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1)) > (top - z) * k + 0.4) return;   /* trop bas pour sa distance */
    for (let i = 1; i < v.length - 1; i++) tris.push([v[0], v[i], v[i + 1]]);
  };
  for (const p of flattenParts(C.house && C.house.grow ? [...C.parts, ...C.house.parts] : C.parts)) p.faces.forEach(add);   /* C.house : la maison du départ (cities/clairiere.js) */
  C.ground.forEach(add);
  return Object.assign(near, { C, house: !!(C.house && C.house.grow), x, y, pitch, tris }).tris;
}

/* le rayon qui part de o vers l'œil e traverse-t-il ce triangle ? (Möller-Trumbore) */
function crosses([ox, oy, oz], [ex, ey, ez], [a, b, c]) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const px = ey * vz - ez * vy, py = ez * vx - ex * vz, pz = ex * vy - ey * vx, det = ux * px + uy * py + uz * pz; if (Math.abs(det) < 1e-9) return false;
  const tx = ox - a[0], ty = oy - a[1], tz = oz - a[2], u = (tx * px + ty * py + tz * pz) / det; if (u < 0 || u > 1) return false;
  const qx = ty * uz - tz * uy, qy = tz * ux - tx * uz, qz = tx * uy - ty * ux, v = (ex * qx + ey * qy + ez * qz) / det; if (v < 0 || u + v > 1) return false;
  return (vx * qx + vy * qy + vz * qz) / det > 0.02;
}
const eyeOf = (yaw, pitch) => [-Math.sin(yaw) * Math.cos(pitch), -Math.cos(yaw) * Math.cos(pitch), Math.sin(pitch)];

/* le point (x ; y ; z) se voit-il, avec cette vue ? */
export const inSight = (x, y, z, yaw, pitch) => { const e = eyeOf(yaw, pitch), tris = around(x, y, 0, pitch); return !tris.some(t => crosses([x, y, z], e, t)); };

/* La vue la plus proche de { yaw, pitch } d'où l'on voit bien ce qui est au sol en (x ; y ; z) et le personnage debout à côté.
   On relève la caméra avant de tourner : les nombres des axes restent du même côté. */
const SPOT = [[0, 0, 0.03], ...[0, 1, 2, 3, 4, 5].map(k => [0.26 * Math.cos(k * Math.PI / 3), 0.26 * Math.sin(k * Math.PI / 3), 0.03]), [0, 0, 0.25], [0.14, 0, 0.25], [-0.14, 0, 0.25], [0, 0.14, 0.25], [0, -0.14, 0.25], [0, 0, 0.5]];
const TURNS = [0, 0.25, -0.25, 0.5, -0.5, 0.8, -0.8, 1.1, -1.1, 1.5, -1.5], RISES = [0, 0.15, 0.3, 0.45, 0.6], TOP = 1.2;
const VIEWS = TURNS.flatMap(d => RISES.map(r => ({ d, r, cost: Math.abs(d) + r * 0.7 }))).sort((a, b) => a.cost - b.cost);
export function clearView(x, y, z, { yaw, pitch }) {
  const tris = around(x, y, z, pitch); let best = null;
  for (const v of VIEWS) {
    if (v.r && pitch + v.r > TOP) continue;
    const e = eyeOf(yaw + v.d, pitch + v.r), seen = SPOT.filter(([a, b, c]) => { const o = [x + a, y + b, z + c]; return !tris.some(t => crosses(o, e, t)); }).length / SPOT.length;
    if (!best || seen > best.seen) best = { seen, yaw: yaw + v.d, pitch: pitch + v.r };
    if (seen >= ENOUGH) break;
  }
  return best;
}
