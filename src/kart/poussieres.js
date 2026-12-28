/* Les petites choses qui volent : poussière, fumée, étincelles d'un dérapage, confettis d'une porte, pièces d'or. Chacune bouge, change de taille et disparaît. */
import { M4 } from '../core/math3d.js';
import { clamp, tintOf } from '../core/util.js';
import { MESH } from '../render/actors.js';

const L = [], MAX = 260, A = (a, b) => a + Math.random() * (b - a), FETE = ['#ef4444', '#f59e0b', '#fde047', '#22c55e', '#38bdf8', '#a855f7', '#ec4899'];
export const viderPoussieres = () => { L.length = 0; };
/* sorte : ce qui vole ; k : le kart (ou une place) d'où cela part ; n : combien */
export function arroser(sorte, k, n) {
  const c = Math.cos(k.yaw), s = Math.sin(k.yaw);
  for (let i = 0; i < n && L.length < MAX; i++) {
    const g = i % 2 ? 1 : -1, arr = (d, l) => [k.x - c * d - s * l, k.y - s * d + c * l];
    if (sorte === 'poussiere' || sorte === 'fumee') { const [x, y] = arr(0.25, g * A(0.05, 0.25)); L.push({ x, y, z: k.z + 0.05, vx: A(-0.4, 0.4), vy: A(-0.4, 0.4), vz: A(0.3, 1), g: 0, t: 0, d: A(0.35, 0.7), r: A(0.09, 0.17), gros: 1.6, col: sorte === 'fumee' ? '#e5e7eb' : '#d8c9a8', a: 0.5 }); }
    else if (sorte === 'panne') L.push({ x: k.x + c * A(0, 0.3), y: k.y + s * A(0, 0.3), z: k.z + 0.3, vx: c * k.v * 0.7 + A(-0.2, 0.2), vy: s * k.v * 0.7 + A(-0.2, 0.2), vz: A(0.5, 1.1), g: 0, t: 0, d: A(0.6, 1.1), r: A(0.12, 0.2), gros: 2.2, col: Math.random() < 0.5 ? '#2b313c' : '#59616f', a: 0.95 });
    else if (sorte === 'derapage' || sorte === 'etincelles') { const [x, y] = arr(0.26, (sorte === 'derapage' ? (Math.random() < 0.5 ? 1 : -1) : g) * 0.24); L.push({ x, y, z: k.z + 0.04, vx: -c * A(0.5, 2) + A(-0.8, 0.8), vy: -s * A(0.5, 2) + A(-0.8, 0.8), vz: A(0.8, 2.2), g: 8, t: 0, d: A(0.2, 0.45), r: 0.045, brille: true, col: k.charge > 0.95 ? '#38bdf8' : '#fbbf24', a: 1 }); }
    else if (sorte === 'or') L.push({ x: k.x, y: k.y, z: k.z + 0.35, vx: c * k.v + A(-1, 1), vy: s * k.v + A(-1, 1), vz: A(1, 2.4), g: 6, t: 0, d: 0.5, r: 0.06, brille: true, col: '#fde047', a: 1 });
    else if (sorte === 'confettis') { const l = A(-0.4, 0.4); L.push({ x: k.x + c * 0.4 - s * l, y: k.y + s * 0.4 + c * l, z: k.z + A(0.1, 1.2), vx: c * k.v * 0.85 + A(-1.3, 1.3), vy: s * k.v * 0.85 + A(-1.3, 1.3), vz: A(0.4, 2.6), g: 5, t: 0, d: A(0.6, 1.1), r: A(0.05, 0.1), col: FETE[Math.floor(A(0, 7))], a: 1 }); }
    else { const l = A(-2.2, 2.2); L.push({ x: k.x - s * l + c * A(-1, 1), y: k.y + c * l + s * A(-1, 1), z: k.z + 4, vx: A(-0.4, 0.4), vy: A(-0.4, 0.4), vz: A(-0.8, 0), g: 0.9, t: 0, d: 3.4, r: A(0.05, 0.09), col: FETE[Math.floor(A(0, 7))], a: 1 }); }
  }
}
/* oeil : la caméra ; ce qui passe tout près d'elle s'efface, pour ne jamais boucher la vue. La fumée et la poussière sont des bouffées (F), les étincelles et l'or des lueurs (L), les confettis de petits cubes (I) */
export function pushPoussieres(I, F, L2, dt, oeil) {
  for (let i = L.length - 1; i >= 0; i--) { const p = L[i]; p.t += dt; if (p.t >= p.d) { L.splice(i, 1); continue; } p.vz -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    const u = p.t / p.d, pres = clamp((Math.hypot(p.x - oeil[0], p.y - oeil[1], p.z - oeil[2]) - 1.1) / 0.6, 0, 1); if (!pres) continue; const r = p.r * (p.gros ? 1 + p.gros * u : 1 - 0.5 * u), T = tintOf(p.col, p.a * (1 - u * u) * pres);
    if (p.gros) F.push([p.x, p.y, p.z, r * 2, T[0], T[1], T[2], T[3] * 0.7]); else if (p.brille) L2.push([p.x, p.y, p.z, r * 3.2, T[0], T[1], T[2], T[3]]); else I.push({ mesh: MESH.cube, M: M4.mul(M4.T(p.x, p.y, p.z), M4.RZ(p.t * 5 + i), M4.RX(p.t * 7 + i), M4.S(r, r, r * 0.25)), tint: T, alpha: true, flat: true, noLine: true, air: true }); }
}
