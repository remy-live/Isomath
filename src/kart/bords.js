/* Le bord de la piste, sur tous les circuits : traces de pneus, piles de pneus et chevrons dans les virages, touffes au ras du sol, public qui saute, panneaux de calcul, montgolfières.
   Le décor propre à chaque circuit : kart/decors.js. A : le chantier du circuit (kart/batir.js) ; BORD y est la largeur du bas-côté. */
import { M4 } from '../core/math3d.js';
import { clamp, TAU } from '../core/util.js';
import { makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { tirerCalcul } from './calculs.js';
import { KART, kartSave } from './grand-prix.js';
import { cadre } from './piste.js';
import { GLR, placeParts } from '../render/gl.js';
import { plateKnows, plateWidth, pushPlate } from '../render/plates.js';

/* un maillage qu'on pose à chaque image, là où M le dit */
export const mobile = parts => { let m = null; return { push: (I, M, o) => { m ||= GLR.mesh(parts); I.push({ mesh: m, M, air: true, ...o }); } }; };

/* ---------- sur la chaussée ---------- */
/* des traces de gomme : deux rubans sombres qui coupent les virages, un cheveu au-dessus de la route */
export function gommes(A, col) {
  const { P, parts } = A, F = [], d = i => clamp(P.pts[(i + P.n) % P.n].courbe * 7, -0.62, 0.62) * P.w;
  const doux = i => { let v = 0; for (let k = -8; k <= 8; k++) v += d(i + k); return v / 17; };
  for (let i = 0; i < P.n; i++) {
    const p = P.pts[i], q = P.pts[(i + 1) % P.n]; if (Math.abs(p.courbe) < 0.045 && Math.sin(i * 0.11) < 0.5) continue;
    for (const g of [-0.2, 0.2]) { const l = 0.045 * (0.5 + 0.5 * Math.abs(Math.sin(i * 0.7 + g))), pt = (r, e) => [r.x + r.nx * e, r.y + r.ny * e, r.z + 0.006]; F.push({ verts: [pt(p, doux(i) + g - l), pt(q, doux(i + 1) + g - l), pt(q, doux(i + 1) + g + l), pt(p, doux(i) + g + l)], color: col, noEdge: true, kind: 2 }); }
  }
  parts.push({ faces: F });
}

/* ---------- les virages ---------- */
const pile = (n, cols) => Array.from({ length: n }, (_, k) => [0, 1, 2].map(j => makeCylPart(k * 0.31, 0, j * 0.12, 0.155, 0.115, 10, cols[(k + j) % 2], '#111827', { smooth: true }))).flat();
/* un panneau à chevrons, vers les x positifs : la piste tourne de ce côté */
const chevrons = (fond, trait, neon) => {
  const F = [], out = [makeBoxPart(-0.6, -0.03, 0.42, 1.2, 0.06, 0.46, fond, fond, { includeBottom: true }), makeCylPart(-0.42, 0, -0.5, 0.03, 0.95, 6, '#64748b', '#64748b'), makeCylPart(0.42, 0, -0.5, 0.03, 0.95, 6, '#64748b', '#64748b')];
  for (let k = 0; k < 3; k++) for (const g of [1, -1]) { const x = -0.42 + k * 0.38, z = 0.65, v = [[x, 0.036, z + g * 0.18], [x + 0.13, 0.036, z + g * 0.18], [x + 0.29, 0.036, z], [x + 0.16, 0.036, z]]; F.push({ verts: g > 0 ? v.reverse() : v, color: trait, noEdge: true, kind: neon ? 4 : 2 }, { verts: (g > 0 ? v.slice().reverse() : v.slice()).map(p => [p[0], -p[1], p[2]]).reverse(), color: trait, noEdge: true, kind: neon ? 4 : 2 }); }
  return [...out, { faces: F }];
};
export function virages(A, { pneus = ['#ef4444', '#f8fafc'], fond = '#dc2626', trait = '#ffffff', neon = false } = {}) {
  const { P, BORD } = A, e = P.w + BORD + 0.42; let dernier = -99;
  for (let i = 0; i < P.n; i++) {
    const c = P.pts[i].courbe, s = i * P.pas; if (Math.abs(c) < 0.115 || s - dernier < 3.4 || A.portes.some(q => Math.abs(q.s - s) < 2)) continue; dernier = s; A.chevrons.push(s); const g = c > 0 ? -1 : 1;   /* dehors : du côté opposé au virage */
    A.poser(pile(4, pneus), s + 0.8, g * e, -0.12, 0.12 * g); A.poser(chevrons(fond, trait, neon), s, g * (e + 0.35), 0.1, c > 0 ? Math.PI / 2 : -Math.PI / 2);
  }
}

/* ---------- au ras du sol ---------- */
/* des touffes le long de la barrière ; faire(x, y, z, r) rend une petite pièce */
export function touffes(A, n, faire, ok = () => true) {
  const { P, rnd, sol, parts, loin, BORD } = A;
  for (let k = 0; k < n; k++) { const s = rnd() * P.len, g = rnd() < 0.5 ? 1 : -1, c = cadre(P, s), d = g * (P.w + BORD + 0.75 + rnd() ** 1.6 * 4.5), x = c.x + c.nx * d, y = c.y + c.ny * d, z = sol(x, y); if (loin(x, y) < P.w + BORD + 0.6 || z < -5 || !ok(x, y, z)) continue; parts.push(...faire(x, y, z, rnd)); }
}
export const herbe = cols => (x, y, z, r) => { const c = cols[Math.floor(r() * cols.length)]; return Array.from({ length: 4 }, (_, k) => { const a = k * 1.7 + r(), d = 0.09 * r(); return makeConePart(x + Math.cos(a) * d, y + Math.sin(a) * d, z - 0.04, 0.035, 0.18 + r() * 0.2, 4, c, { closeBottom: false }); }); };
export const fleurs = cols => (x, y, z, r) => Array.from({ length: 3 }, (_, k) => { const a = k * 2.1 + r(), d = 0.14, h = 0.12 + r() * 0.1, X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d; return [makeConePart(X, Y, z - 0.03, 0.018, h + 0.05, 4, '#3f8f4a', { closeBottom: false }), makeBlobPart(X, Y, z + h, 0.055, 0.055, 0.035, 6, 3, cols[Math.floor(r() * cols.length)])]; }).flat();

/* ---------- le public ---------- */
const HABITS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#f8fafc', '#14b8a6'], PEAUX = ['#f3d2c1', '#e0ac69', '#c68642', '#8d5524'], CHEVEUX = ['#451a03', '#111827', '#b45309', '#fde047', '#9ca3af'];
const spectateur = (x, y, r) => { const c = HABITS[Math.floor(r() * 8)], p = PEAUX[Math.floor(r() * 4)], h = CHEVEUX[Math.floor(r() * 5)], b = r() < 0.6; return [makeBoxPart(x - 0.05, y - 0.045, 0, 0.1, 0.09, 0.14, '#334155', '#334155'), makeBoxPart(x - 0.07, y - 0.055, 0.14, 0.14, 0.11, 0.17, c, c, { includeBottom: true }), makeBoxPart(x - 0.055, y - 0.055, 0.32, 0.11, 0.11, 0.11, p, h), makeBoxPart(x - 0.06, y + 0.02, 0.36, 0.12, 0.045, 0.09, h, h), ...[-1, 1].map(g => makeRodPart([x + g * 0.08, y, 0.29], [x + g * (b ? 0.13 : 0.11), y - 0.02, b ? 0.48 : 0.16], 0.022, b ? p : c, { sides: 5 }))]; };
/* des groupes derrière la barrière, qui sautent quand un kart arrive */
export function foule(A, n, ecart = 0.62) {
  const { P, rnd, BORD } = A, G = [0, 1, 2].map(() => [0, 1].map(k => mobile(Array.from({ length: 4 }, (_, i) => spectateur(-0.6 + i * 0.34 + rnd() * 0.08, (i % 2) * 0.24 + k * 0.05, rnd)).flat()))), lieux = [];
  for (let k = 0; lieux.length < n && k < n * 30; k++) { const s = rnd() * P.len, g = rnd() < 0.5 ? 1 : -1, c = cadre(P, s), d = g * (P.w + BORD + ecart), x = c.x + c.nx * d, y = c.y + c.ny * d, z = A.sol(x, y); if (Math.abs(z - c.z) > 0.75 || A.loin(x, y) < P.w + BORD + ecart - 0.15 || A.portes.some(q => Math.abs(q.s - s) < 1.5) || lieux.some(l => Math.abs(l.s - s) < 2.2) || (Math.abs(c.courbe) > 0.1 && Math.sign(c.courbe) !== g)) continue; lieux.push({ s, x, y, z: Math.max(z, c.z - 0.25), yaw: Math.atan2(c.ty, c.tx) + (g > 0 ? 0 : Math.PI), k: lieux.length }); }
  A.anims.push((I, t, oeil) => { for (const l of lieux) { if (Math.hypot(l.x - oeil[0], l.y - oeil[1]) > 26) continue; const joie = KART.karts.some(o => Math.hypot(o.x - l.x, o.y - l.y) < 5) ? 1 : 0.25; G[l.k % 3].forEach((m, i) => m.push(I, M4.mul(M4.T(l.x, l.y, l.z + 0.13 * joie * Math.abs(Math.sin(t * 6.5 + l.k + i * 1.3))), M4.RZ(l.yaw), M4.T(i * 0.17, 0, 0), M4.S(1.25)))); } });
}

/* ---------- les panneaux de calcul ---------- */
/* Au bord de la route, de grandes pancartes rappellent une égalité : d'abord les calculs ratés aux courses d'avant, puis d'autres du même niveau. Au garage, jamais celles que l'on répare : la réponse serait écrite au bord de la route. */
export function pancartes(A, n, col, mat = '#475569') {
  const { P, BORD, rnd } = A, L = [];
  for (let k = 0; L.length < n && k < n * 25; k++) { const s = (k / (n * 1.13) + rnd() * 0.03) * P.len % P.len, g = k % 2 ? 1 : -1, c = cadre(P, s), d = g * (P.w + BORD + 1.15); if (Math.abs(c.courbe) > 0.13 || A.portes.some(q => { const e = ((q.s - s) % P.len + P.len) % P.len; return e < 5 || e > P.len - 2; }) || A.chevrons.some(q => Math.abs(q - s) < 3.5) || L.some(l => Math.abs(l.s - s) < 7) || A.loin(c.x + c.nx * d, c.y + c.ny * d) < P.w + BORD + 0.8) continue; L.push({ s, d, c, x: c.x + c.nx * d, y: c.y + c.ny * d, z: c.z + 1.05, txt: '' }); }
  for (const l of L) { const a = Math.atan2(l.c.ty, l.c.tx); A.parts.push(...placeParts([...[-0.75, 0.75].map(y => makeCylPart(0.04, y, -1.8, 0.04, 2.1, 7, mat, mat)), makeBoxPart(0.01, -1.12, -0.32, 0.07, 2.24, 0.64, mat, mat, { includeBottom: true })], l.x, l.y, a, 1, l.z)); }
  let course = null;
  A.anims.push(I => {
    if (course !== KART.deja) {   /* une nouvelle course : d'autres égalités */
      course = KART.deja; const R = kartSave(), G = KART.garage, rate = G ? [] : R.arevoir.filter(q => q.niveau === R.niveau).map(q => q.dit), vus = new Set(G ? G.file.map(q => q.dit) : []);
      for (const l of L) { let t = rate.shift(); for (let k = 0; k < 40 && !(t && plateKnows(t) && !vus.has(t)); k++) t = tirerCalcul(R.niveau, Math.random).dit; l.txt = plateKnows(t) ? t : '1 + 1 = 2'; vus.add(l.txt); }
    }
    for (const l of L) { const k = Math.min(1.5, 2.12 / plateWidth(l.txt)), { tx, ty } = l.c; pushPlate(I, l.txt, col, [ty * k, -tx * k, 0, 0, 0, 0, k, 0, -tx, -ty, 0, 0, l.x - tx * 0.005, l.y - ty * 0.005, l.z, 1], { flat: true }); }
  });
}

/* ---------- le ciel ---------- */
/* une montgolfière à bandes, sa nacelle au bout de quatre cordes */
const ballon = cols => { const F = [], n = 12, m = 8, R = 1.5, pt = (i, j) => { const b = Math.PI * j / m, r = R * Math.sin(b) * (b > 1.9 ? 1 - (b - 1.9) * 0.28 : 1), a = i / n * TAU; return [Math.cos(a) * r, Math.sin(a) * r, 2.4 + Math.cos(b) * R * 1.12]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < m - 1; j++) F.push({ verts: [pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j), pt(i, j)], color: j === 3 ? '#ffffff' : cols[i % cols.length], noEdge: true });
  return [{ faces: F }, makeBoxPart(-0.26, -0.26, -0.3, 0.52, 0.52, 0.4, '#92400e', '#b45309', { includeBottom: true }), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => makeRodPart([a * 0.24, b * 0.24, 0.08], [a * 0.42, b * 0.42, 1.05], 0.014, '#78350f', { sides: 4 }))]; };
export function montgolfieres(A, L) {
  const B = L.map(q => mobile(ballon(q[3])));
  A.anims.push((I, t) => L.forEach(([x, y, z], i) => B[i].push(I, M4.mul(M4.T(x + 3 * Math.sin(t * 0.05 + i * 2), y + 3 * Math.cos(t * 0.04 + i), z + 0.7 * Math.sin(t * 0.3 + i * 1.7)), M4.RZ(t * 0.07 + i), M4.S(1.5)))));
}
