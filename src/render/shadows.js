/* Ombres portées : enveloppe convexe de la projection de chaque objet le long du soleil, posée sur le sol */
import { lerp } from '../core/util.js';
import { flattenParts } from './gl.js';

export function hull2(pts) {
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop(); return lo.concat(up);
}

export function buildShadows(C, dir) {
  const polys = [];
  for (const g of C.parts) {
    if (!g || g.noShadow) continue;
    const leaves = flattenParts([g]);
    let maxZ = -1, minZ = 1e9; const vs = [];
    for (const p of leaves) for (const f of p.faces) for (const v of f.verts) { vs.push(v); if (v[2] > maxZ) maxZ = v[2]; if (v[2] < minZ) minZ = v[2]; }
    if (!vs.length || maxZ < 0.12 || minZ < -0.2) continue;
    const base0 = Math.max(minZ, -0.15);
    let k = 1, poly = null;
    for (let it = 0; it < 5 && k > 0.15; it++) {
      const pts = [];
      for (let i = 0; i < vs.length; i += (vs.length > 900 ? 3 : 1)) {
        const v = vs[i], h = Math.max(0, v[2] - base0) * k;
        pts.push([v[0], v[1]], [v[0] + dir[0] * h, v[1] + dir[1] * h]);
      }
      const hl = hull2(pts);
      if (hl.length < 3) break;
      let ok = true;
      for (let i = 0; i < hl.length && ok; i++) {
        const a = hl[i], b = hl[(i + 1) % hl.length];
        for (const t of [0, 0.5]) { const x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t); if (C.zAt(x, y) < -0.2 || !C.inside(x, y)) { ok = false; break; } }
      }
      if (ok) { poly = hl; break; }
      k *= 0.6;
    }
    if (!poly) continue;
    polys.push(poly.map(p => [p[0], p[1], C.zAt(p[0], p[1]) + 0.012]));
  }
  return polys;
}
