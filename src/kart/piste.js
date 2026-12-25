/* La piste d'un circuit : une boucle lisse qui passe par une dizaine de points [x, y, z], découpée en tranches d'environ PAS carreau.
   Chaque tranche connaît sa place, sa direction (tx, ty), sa gauche (nx, ny), sa pente et sa courbure (1 / rayon, positive quand ça tourne à gauche).
   On repère un kart par son avancée s (en carreaux depuis la ligne) et son écart d (vers la gauche, depuis le milieu de la piste). */
import { clamp, lerp } from '../core/util.js';

const PAS = 0.3;
const lisse = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);   /* une courbe qui passe par b et c */

/* points : [[x, y, z], …] ; w : la demi-largeur de la chaussée */
export function tracer(points, w) {
  const m = points.length, fin = [], L = [0], P = i => points[(i + m) % m];
  for (let i = 0; i < m; i++) for (let k = 0; k < 48; k++) fin.push([0, 1, 2].map(j => lisse(P(i - 1)[j] || 0, P(i)[j] || 0, P(i + 1)[j] || 0, P(i + 2)[j] || 0, k / 48)));
  for (let i = 0; i < fin.length; i++) { const a = fin[i], b = fin[(i + 1) % fin.length]; L.push(L[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const len = L[fin.length], n = Math.round(len / PAS), pas = len / n, pts = [];
  for (let i = 0, k = 0; i < n; i++) {
    const s = i * pas; while (L[k + 1] < s) k++;
    const t = (s - L[k]) / (L[k + 1] - L[k] || 1), a = fin[k], b = fin[(k + 1) % fin.length]; pts.push({ x: lerp(a[0], b[0], t), y: lerp(a[1], b[1], t), z: lerp(a[2], b[2], t) });
  }
  const at = i => pts[(i + n) % n];
  const zs = pts.map((_, i) => { let v = 0; for (let k = -5; k <= 5; k++) v += at(i + k).z; return v / 11; }); pts.forEach((p, i) => { p.z = zs[i]; });
  pts.forEach((p, i) => { const a = at(i - 1), b = at(i + 1), l = Math.hypot(b.x - a.x, b.y - a.y) || 1; Object.assign(p, { tx: (b.x - a.x) / l, ty: (b.y - a.y) / l, pente: (b.z - a.z) / l }); p.nx = -p.ty; p.ny = p.tx; });
  pts.forEach((p, i) => { const a = at(i - 3), b = at(i + 3); p.courbe = Math.asin(clamp(a.tx * b.ty - a.ty * b.tx, -1, 1)) / (6 * pas); });
  return { pts, n, pas, len, w };
}

/* la tranche de l'avancée s, entre deux échantillons */
export function cadre(P, s) {
  const u = (((s / P.pas) % P.n) + P.n) % P.n, i = Math.floor(u), t = u - i, a = P.pts[i % P.n], b = P.pts[(i + 1) % P.n], c = {};
  for (const k of ['x', 'y', 'z', 'tx', 'ty', 'nx', 'ny', 'pente', 'courbe']) c[k] = lerp(a[k], b[k], t);
  return c;
}
/* un point du monde : avancée s, écart d, hauteur dz au-dessus de la chaussée */
export function auPoint(P, s, d = 0, dz = 0) { const c = cadre(P, s); return [c.x + c.nx * d, c.y + c.ny * d, c.z + dz]; }

/* Où est ce point par rapport à la piste ? On cherche près de la tranche i0 où l'on était : sous un pont, la piste du dessus ne trompe pas. Sans i0, on cherche partout. */
export function reperer(P, x, y, i0 = null) {
  let best = 0, bd = Infinity; const a = i0 === null ? 0 : i0 - 12, b = i0 === null ? P.n - 1 : i0 + 20;
  for (let k = a; k <= b; k++) { const i = (k + P.n) % P.n, p = P.pts[i], d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = i; } }
  const p = P.pts[best], dx = x - p.x, dy = y - p.y;
  return { i: best, s: (((best * P.pas + dx * p.tx + dy * p.ty) % P.len) + P.len) % P.len, d: dx * p.nx + dy * p.ny };
}
/* de s0 à s, en avançant : entre −len/2 et len/2 */
export const ecartS = (P, s, s0) => { const d = (((s - s0) % P.len) + P.len) % P.len; return d > P.len / 2 ? d - P.len : d; };
