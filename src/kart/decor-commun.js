/* Ce que partagent les décors des circuits (kart/decors.js, kart/decors-legendes.js) : le relief, les arbres et les rochers, les tribunes, les fanions, les nuages, les tunnels, les étoiles.
   A : le chantier du circuit (kart/batir.js). Sortes de faces utiles (kind, render/gl.js) : 3 une vitre allumée la nuit, 4 un néon, 5 une lumière lointaine que la brume ne cache pas. */
import { M4 } from '../core/math3d.js';
import { TAU, tintOf } from '../core/util.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { cadre } from './piste.js';
import { MESH } from '../render/actors.js';
import { flattenParts, placeParts } from '../render/gl.js';

export const vague = (x, y, a, b, c = 0) => Math.sin(x * a + c) * Math.cos(y * b - c);
export const bosses = (x, y) => vague(x, y, 0.21, 0.17) + 0.5 * vague(x, y, 0.43, 0.39, 1.7) + 0.25 * vague(x, y, 0.9, 0.8, 0.6);
export const sorte = (kind, ...parts) => { for (const p of parts) for (const q of flattenParts([p])) for (const f of q.faces) f.kind = kind; return parts; };
export const eau = (z, r = 90) => ({ faces: [{ verts: [[32 - r, 32 - r, z], [32 + r, 32 - r, z], [32 + r, 32 + r, z], [32 - r, 32 + r, z]], water: true, n: [0, 0, 1] }] });
export const nuance = (cols, r) => ({ color: cols[Math.floor(r * cols.length) % cols.length] });

/* ---------- des pièces qui servent partout ---------- */
export const rocher = (x, y, z, r, col, a = 0) => placeParts([makeBlobPart(0, 0, 0, r, r * 0.8, r * 0.75, 7, 4, col)], x, y, a, 1, z + r * 0.25);
export const sapin = (x, y, z, h, neige) => {
  const out = [makeCylPart(x, y, z - 0.1, h * 0.05, h * 0.25, 6, '#6b4423', '#6b4423')];
  for (let k = 0; k < 3; k++) { const r = h * (0.3 - k * 0.07), b = z + h * (0.14 + k * 0.24); out.push(makeConePart(x, y, b, r, h * 0.42, 8, ['#1f6b47', '#25784f', '#2c8559'][k], { closeBottom: false })); if (neige) out.push(makeConePart(x, y, b + h * 0.17, r * 0.62, h * 0.265, 8, '#f8fbff', { closeBottom: false })); }
  return out;
};
/* une tribune : des gradins et son public, qui regarde vers les y négatifs */
export const HABITS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#f8fafc', '#14b8a6'], PEAUX = ['#f3d2c1', '#e0ac69', '#c68642', '#8d5524'];
export const tribune = (rnd, n = 9, toit = '#ef4444') => {
  const out = [], L = n * 0.3;
  for (let k = 0; k < 4; k++) {
    out.push(makeBoxPart(-L / 2, k * 0.34, 0, L, 0.34, 0.26 + k * 0.24, '#cbd5e1', '#e2e8f0'));
    for (let i = 0; i < n; i++) if (rnd() < 0.86) { const x = -L / 2 + 0.15 + i * 0.3, z = 0.26 + k * 0.24, y = k * 0.34 + 0.15, c = HABITS[Math.floor(rnd() * 8)]; out.push(makeBoxPart(x - 0.07, y - 0.05, z, 0.14, 0.1, 0.16, c, c), makeBoxPart(x - 0.05, y - 0.05, z + 0.17, 0.1, 0.1, 0.1, PEAUX[Math.floor(rnd() * 4)], ['#451a03', '#111827', '#b45309', '#fde047'][Math.floor(rnd() * 4)])); }
  }
  for (const x of [-L / 2, L / 2]) out.push(makeRodPart([x, 1.4, 0], [x, 1.4, 1.95], 0.035, '#64748b'), makeRodPart([x, 0.1, 0], [x, 0.1, 1.75], 0.025, '#64748b'));
  out.push(makeRotZBox(0, 0.72, 1.86, L + 0.4, 1.7, 0.06, 0, toit, toit, { includeBottom: true }));
  return out;
};
/* deux tribunes au départ, et des fanions au-dessus de la piste */
export function accueil(A, toit) {
  const { P, rnd } = A, e = P.w + 2.1;
  for (const [s, g] of [[3.4, 1], [6.6, 1], [3.4, -1], [P.len - 3.2, 1]]) A.poser(tribune(rnd, 9, toit), s, g * e, -0.4, g > 0 ? 0 : Math.PI);
}
export const fanions = (A, s, cols, kind = 0) => { const w = A.P.w + 1.3, out = []; for (const y of [-w, w]) out.push(makeCylPart(0, y, -0.4, 0.045, 2.7, 8, '#e2e8f0', '#e2e8f0', { smooth: true }));
  const n = 13, at = k => [0, -w + 2 * w * k / n, 2.25 - 0.45 * Math.sin(Math.PI * k / n)]; for (let k = 0; k < n; k++) { const a = at(k), b = at(k + 1); out.push(makeRodPart(a, b, 0.012, '#475569')); out.push({ faces: [{ verts: [a, [0, (a[1] + b[1]) / 2, a[2] - 0.26], b], color: cols[k % cols.length], kind, noEdge: true }] }); } A.poser(out, s); };
export const boite = (I, x, y, z, a, sx, sy, sz, rgba, o) => I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, z), M4.RZ(a), M4.S(sx, sy, sz)), tint: rgba, noLine: true, air: true, ...o });
export const nuages = (A, n, z, r, col = '#ffffff', kind = 0) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + A.rnd() * 0.5, d = r * (0.8 + A.rnd() * 0.5), x = 32 + Math.cos(a) * d, y = 32 + Math.sin(a) * d, h = z + A.rnd() * 5, k = 1.2 + A.rnd() * 1.6; const parts = [[0, 0, 0, 1.7], [1.5, 0.3, -0.1, 1.2], [-1.5, -0.2, -0.15, 1.25], [0.4, 0.8, 0.5, 1.1]].map(q => makeBlobPart(x + q[0] * k, y + q[1] * k, h + q[2] * k, q[3] * k, q[3] * k * 0.8, q[3] * k * 0.55, 8, 5, col)); for (const p of parts) for (const f of p.faces) f.noEdge = true; A.parts.push(...sorte(kind, ...parts)); } };

export const NEONS = ['#ec4899', '#22d3ee', '#a78bfa', '#fbbf24', '#34d399'];
export const arbreMort = (x, y, z, h, a) => { const T = (p, q, r) => makeRodPart(p, q, r, '#3a2a2c', { sides: 5 }); return placeParts([T([0, 0, -0.1], [0.05, 0, h * 0.55], 0.07), T([0.05, 0, h * 0.5], [-0.12, 0.1, h], 0.04), T([0.04, 0, h * 0.42], [0.36, -0.12, h * 0.8], 0.035), T([0.04, 0, h * 0.34], [-0.3, -0.15, h * 0.62], 0.03)], x, y, a, 1, z); };
/* un tunnel : une voûte de pierre au-dessus de la piste, de l'avancée s0 à s1 ; dehors, un rocher enneigé ; dedans, des lampes */
export function tunnel(A, s0, s1, dehors, neige, dedans, lampe) {
  const { P, rnd } = A, F = [], N = 10, r = P.w + 1.5, h = 2.5, pas = 0.9, n = Math.round((s1 - s0) / pas), ang = k => Math.PI * k / N, bruit = Array.from({ length: n + 1 }, () => Array.from({ length: N + 1 }, () => 0.55 + rnd() * 0.75));
  const pt = (i, k, R, H) => { const c = cadre(P, s0 + i * pas), d = Math.cos(ang(k)) * R; return [c.x + c.nx * d, c.y + c.ny * d, c.z - 0.35 + Math.sin(ang(k)) * H]; };
  for (let i = 0; i < n; i++) for (let k = 0; k < N; k++) {
    F.push({ verts: [pt(i, k, r, h), pt(i, k + 1, r, h), pt(i + 1, k + 1, r, h), pt(i + 1, k, r, h)].reverse(), color: i % 4 === 0 ? dedans[1] : dedans[0], noEdge: true });
    const e = (a, b) => pt(a, b, r + bruit[a][b] * 1.3, h + bruit[a][b] * 1.5), z = Math.sin(ang(k + 0.5)); F.push({ verts: [e(i, k), e(i + 1, k), e(i + 1, k + 1), e(i, k + 1)], color: z > 0.72 ? neige : dehors[Math.floor(rnd() * dehors.length)], noEdge: true });
  }
  for (const [i, sens] of [[0, 1], [n, -1]]) for (let k = 0; k < N; k++) { const e = b => pt(i, b, r + bruit[i][b] * 1.3, h + bruit[i][b] * 1.5), v = [pt(i, k, r, h), e(k), e(k + 1), pt(i, k + 1, r, h)]; F.push({ verts: sens > 0 ? v : v.reverse(), color: dehors[k % 2], noEdge: true }); }
  for (let i = 2; i < n; i += 3) for (const k of [3, 7]) { const p = pt(i, k, r - 0.12, h - 0.12); A.parts.push(...sorte(5, makeBallPart(p[0], p[1], p[2], 0.12, 8, 5, lampe))); }
  A.parts.push({ faces: F });
}
/* un endroit plat et dégagé, de rayon r : le meilleur de quelques centaines d'essais */
export function plat(A, r) { let mieux = null; for (let k = 0; k < 500; k++) { const x = 6 + A.rnd() * 52, y = 6 + A.rnd() * 52; if (A.loin(x, y) < A.P.w + A.BORD + r + 0.7) continue; const h = Array.from({ length: 12 }, (_, i) => A.sol(x + Math.cos(i / 12 * TAU) * r, y + Math.sin(i / 12 * TAU) * r)), e = Math.max(...h) - Math.min(...h) - 0.12 * Math.min(6, Math.max(0, 12 - A.loin(x, y))); if (!mieux || e < mieux.e) mieux = { x, y, e, z: Math.max(...h, A.sol(x, y)) }; } return mieux; }
/* un feu d'artifice : des bouquets qui montent, s'ouvrent et retombent, l'un après l'autre */
export function feux(A, lieux, haut) {
  A.anims.push((I, t) => lieux.forEach(([x, y], k) => { const T = 3.4, u = (t / T + k * 0.27) % 1, n = Math.floor(t / T + k * 0.27), col = tintOf(NEONS[(n + k) % 5]), z = haut + (n * 1.7 + k) % 3; if (u < 0.3) { boite(I, x, y, z * u / 0.3, 0, 0.08, 0.08, 0.35, [1, 0.9, 0.6, 1], { alpha: true, flat: true }); return; }
    const v = (u - 0.3) / 0.7, r = 3.1 * (1 - (1 - v) ** 3); for (let i = 0; i < 26; i++) { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 26); boite(I, x + Math.cos(a) * Math.sin(b) * r, y + Math.sin(a) * Math.sin(b) * r, z + Math.cos(b) * r - v * v * 1.4, a, 0.13 * (1.2 - v), 0.13 * (1.2 - v), 0.13 * (1.2 - v), [col[0], col[1], col[2], 1 - v * v], { alpha: true, flat: true }); } }));
}

/* un ciel d'étoiles : n petites croix de lumière, sur une voûte de rayon R */
export function etoiles(A, n, R) {
  const F = [], q = (x, y, z, k) => F.push({ verts: [[x - k, y, z], [x + k, y, z], [x, y, z + 1.6 * k]], color: '#ffffff', kind: 5, noEdge: true }, { verts: [[x, y - k, z], [x, y + k, z], [x, y, z + 1.6 * k]], color: '#ffffff', kind: 5, noEdge: true });
  for (let i = 0; i < n; i++) { const a = A.rnd() * TAU, h = 0.2 + A.rnd() * 1.15; q(32 + Math.cos(a) * R * Math.cos(h), 32 + Math.sin(a) * R * Math.cos(h), R * Math.sin(h), 0.09 + A.rnd() * 0.15); } A.parts.push({ faces: F });
}
