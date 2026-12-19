/* --- tracés pour véhicules / bateaux --- */
import { lerp, TAU } from '../core/util.js';

export function makePath(pts, closed = false) {
  const P = pts.map(p => [p[0], p[1]]); if (closed) P.push(P[0].slice());
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  return { P, L, len: L[L.length - 1], closed };
}

export function pathAt(path, s) {
  const { P, L, len } = path; s = ((s % len) + len) % len;
  let lo = 0, hi = L.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] <= s) lo = m; else hi = m; }
  const t = (s - L[lo]) / Math.max(1e-6, L[hi] - L[lo]), a = P[lo], b = P[hi], dl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return { x: lerp(a[0], b[0], t), y: lerp(a[1], b[1], t), tx: (b[0] - a[0]) / dl, ty: (b[1] - a[1]) / dl };
}

export function roundedLoop(corners, r = 0.4, n = 6) {
  const out = [], m = corners.length;
  for (let i = 0; i < m; i++) {
    const P = corners[i], A = corners[(i + m - 1) % m], B = corners[(i + 1) % m];
    const la = Math.hypot(A[0] - P[0], A[1] - P[1]), lb = Math.hypot(B[0] - P[0], B[1] - P[1]);
    const s = [P[0] + (A[0] - P[0]) / la * r, P[1] + (A[1] - P[1]) / la * r], e = [P[0] + (B[0] - P[0]) / lb * r, P[1] + (B[1] - P[1]) / lb * r];
    for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t; out.push([u * u * s[0] + 2 * u * t * P[0] + t * t * e[0], u * u * s[1] + 2 * u * t * P[1] + t * t * e[1]]); }
  }
  return out;
}

export const circlePts = (cx, cy, r, n = 72, ccw = true) => { const o = []; for (let i = 0; i < n; i++) { const a = (ccw ? 1 : -1) * i / n * TAU; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
