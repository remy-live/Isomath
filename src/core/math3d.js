/* Matrices 4×4 (colonnes d'abord) */
export const M4 = {
  I: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  mul2(a, b) {
    const o = new Array(16);
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      o[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
      o[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
      o[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      o[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return o;
  },
  mul(...ms) { let o = ms[0]; for (let i = 1; i < ms.length; i++) o = M4.mul2(o, ms[i]); return o; },
  T: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  lean: (dx, dy, dz) => [1, 0, 0, 0, 0, 1, 0, 0, dx, dy, dz, 0, 0, 0, 0, 1],   /* cisaillement : l'axe z part vers (dx, dy, dz), la base reste à plat (un faisceau de projecteur) */
  S: (x, y = x, z = x) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  RZ(a) { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; },
  RY(a) { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; },
  RX(a) { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; }
};

/* la matrice du reflet dans un miroir dressé sur la droite d'abscisse m (repère du monde) */
export const refleter = (M, m) => { const R = M.slice(); for (const i of [0, 4, 8]) R[i] = -R[i]; R[12] = 2 * m - R[12]; return R; };

/* Triangulation « oreilles » d'un polygone simple (sols concaves) */
export function earclip(pts) {
  const n = pts.length, idx = [];
  if (n < 3) return idx;
  let area = 0;
  for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const V = []; for (let i = 0; i < n; i++) V.push(area > 0 ? i : n - 1 - i);
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let guard = 0;
  while (V.length > 3 && guard++ < 5000) {
    let cut = false;
    for (let i = 0; i < V.length; i++) {
      const ia = V[(i + V.length - 1) % V.length], ib = V[i], ic = V[(i + 1) % V.length];
      const a = pts[ia], b = pts[ib], c = pts[ic];
      if (cross(a, b, c) <= 1e-12) continue;
      let inside = false;
      for (const j of V) {
        if (j === ia || j === ib || j === ic) continue;
        const p = pts[j];
        if (cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0) { inside = true; break; }
      }
      if (inside) continue;
      idx.push(ia, ib, ic); V.splice(i, 1); cut = true; break;
    }
    if (!cut) V.splice(0, 1);
  }
  if (V.length === 3) idx.push(V[0], V[1], V[2]);
  return idx;
}
