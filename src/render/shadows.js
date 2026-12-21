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
    /* objet suspendu au-dessus du sol : pas d'ombre posée (elle flotterait) */
    { const c = vs.reduce((m, v) => (v[2] < m[2] ? v : m)); if (minZ > C.zAt(c[0], c[1]) + 0.06) continue; }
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
    drape(C, poly, polys);
  }
  return polys;
}

/* Découpe l'ombre (polygone convexe) en petits triangles qui épousent le relief : rampes, berges, collines */
function drape(C, poly, out) {
  const z = (x, y) => C.zAt(x, y) + 0.012, c = poly[0];
  /* un triangle à cheval sur un mur de terrasse traverserait le décor : l'ombre ne grimpe pas les ressauts.
     On le reconnaît à ses arêtes : sur une pente, l'altitude y varie régulièrement ; sur un ressaut, elle saute.
     Sur un escalier (C.stepped), pas d'ombre du tout : découpée marche par marche, elle ferait des taches. */
  const jump = (a, b) => [0.25, 0.5, 0.75].some(t => Math.abs(z(lerp(a[0], b[0], t), lerp(a[1], b[1], t)) - lerp(a[2], b[2], t)) > 0.02);
  const onSteps = p => C.stepped && C.stepped(p[0], p[1]);
  const add = (p, q, r) => { if (!onSteps(p) && !onSteps(q) && !onSteps(r) && !jump(p, q) && !jump(q, r) && !jump(r, p)) out.push([p, q, r]); };
  for (let i = 1; i < poly.length - 1; i++) {
    const A = c, B = poly[i], D = poly[i + 1], L = Math.max(Math.hypot(B[0] - A[0], B[1] - A[1]), Math.hypot(D[0] - A[0], D[1] - A[1]), Math.hypot(D[0] - B[0], D[1] - B[1]));
    const n = Math.max(1, Math.min(12, Math.ceil(L / 0.3)));
    const P = (u, v) => { const x = A[0] + (B[0] - A[0]) * u / n + (D[0] - A[0]) * v / n, y = A[1] + (B[1] - A[1]) * u / n + (D[1] - A[1]) * v / n; return [x, y, z(x, y)]; };
    for (let u = 0; u < n; u++) for (let v = 0; v < n - u; v++) {
      add(P(u, v), P(u + 1, v), P(u, v + 1));
      if (u + v < n - 1) add(P(u + 1, v), P(u + 1, v + 1), P(u, v + 1));
    }
  }
}
