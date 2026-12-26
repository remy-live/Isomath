/* Construire un circuit en 3D : le terrain, la chaussée et ses bords, les ponts, les portes de calcul, la ligne de départ, les turbos et les tremplins. Le décor de chacun : kart/decors.js.
   Tout est fait de bandes qui se touchent sans se recouvrir : rien ne clignote. */
import { clamp, lerp, mulberry32 } from '../core/util.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { DECORS } from './decors.js';
import { auPoint, cadre, tracer } from './piste.js';
import { GLR, placeParts } from '../render/gl.js';

export const BORD = 0.95;   /* largeur du bas-côté, entre la chaussée et la barrière */
export const FILES = ['#0f766e', '#b45309', '#7c3aed'];   /* les trois files d'une porte : gauche, milieu, droite */
const TAILLE = 64, MAILLE = 1.15, REMP = 0.45;   /* le monde ; la maille du terrain ; de combien il passe sous la piste */
export const centreFile = (P, k) => (1 - k) * P.w * 2 / 3;   /* l'écart du milieu de la file k (0 : à gauche) */

/* ---------- bandes le long de la piste ---------- */
/* d'une tranche à la suivante, entre les écarts d0 et d1 (d0 < d1), aux hauteurs z0 et z1 ; les murs : d0 = d1 */
function bande(F, P, i, d0, d1, z0, z1, color, o) {
  const a = P.pts[i], b = P.pts[(i + 1) % P.n], pt = (p, d, z) => [p.x + p.nx * d, p.y + p.ny * d, p.z + z];
  F.push({ verts: [pt(a, d0, z0), pt(b, d0, z0), pt(b, d1, z1), pt(a, d1, z1)], color, noEdge: true, ...o });
}
/* un mur vertical : côté = 1, sa face regarde vers la droite ; −1, vers la gauche */
const mur = (F, P, i, d, z0, z1, color, cote, o) => (cote > 0 ? bande(F, P, i, d, d, z0, z1, color, o) : bande(F, P, i, d, d, z1, z0, color, o));

function chaussee(P, C, sol, portes) {
  const F = [], w = P.w, c = C.piste, sep = w / 3, near = s => portes.find(q => { const e = ((q.s - s) % P.len + P.len) % P.len; return e < 9; });
  for (let i = 0; i < P.n; i++) {
    const p = P.pts[i], s = i * P.pas, tour = Math.abs(p.courbe) > 0.09, pair = Math.floor(i / 3) % 2 === 0, q = near(s), e = q ? ((q.s - s) % P.len + P.len) % P.len : 99;
    const fond = c.arc ? c.arc[Math.floor(i / 4) % c.arc.length] : pair ? c.sol : c.sol2, k = c.arc ? 4 : 1, o = { kind: k };
    /* la chaussée : un liseré, trois files, et entre elles un tireté ; à l'approche d'une porte, chaque file prend sa couleur */
    const file = f => (e < 3.2 ? FILES[f] : fond), trait = e < 9 ? c.trait : !c.arc && Math.floor(i / 5) % 2 && c.milieu ? c.trait : fond;
    bande(F, P, i, -w, -w + 0.1, 0, 0, c.trait, o); bande(F, P, i, w - 0.1, w, 0, 0, c.trait, o);
    bande(F, P, i, -w + 0.1, -sep - 0.025, 0, 0, file(2), o); bande(F, P, i, -sep + 0.025, sep - 0.025, 0, 0, file(1), o); bande(F, P, i, sep + 0.025, w - 0.1, 0, 0, file(0), o);
    for (const m of [-sep, sep]) bande(F, P, i, m - 0.025, m + 0.025, 0, 0, trait, o);
    /* le bas-côté et la barrière ; dans les virages, un vibreur */
    const h = C.barriere.h, r = w + BORD, haut = p.z - sol(p.x, p.y), pont = haut > 0.95;
    for (const g of [1, -1]) {
      const D = (a, b, za, zb, col, oo) => (g > 0 ? bande(F, P, i, a, b, za, zb, col, oo) : bande(F, P, i, -b, -a, zb, za, col, oo));
      const v = w + 0.24, col = tour ? (Math.floor(i / 2) % 2 ? c.vib[0] : c.vib[1]) : c.bord, kv = { kind: c.neon ? 4 : 2 };
      D(w, v, 0, tour ? 0.045 : 0, col, tour ? kv : { kind: 2 }); D(v, r, tour ? 0.045 : 0, -0.02, pont ? c.pont : c.cote, { kind: pont ? 2 : 0 });
      const bc = C.barriere.cols[Math.floor(i / 4) % C.barriere.cols.length], kb = { kind: C.barriere.neon ? 4 : 0, alpha: C.barriere.alpha };
      mur(F, P, i, g * r, -0.02, h, bc, g, kb); D(r, r + 0.09, h, h, C.barriere.haut || bc, kb); mur(F, P, i, g * (r + 0.09), -0.3, h, bc, -g, kb);
      if (pont) mur(F, P, i, g * (r + 0.09), -0.42, -0.3, c.pont, -g, { kind: 0 }); else D(r + 0.09, r + 1.1, -0.06, -REMP - 0.25, c.talus || c.cote, { kind: 0 });
    }
    if (pont) bande(F, P, i, r + 0.09, -r - 0.09, -0.42, -0.42, C.dessous || c.pont, { kind: 0 });
  }
  return { faces: F };
}
/* les piles des ponts */
function piles(P, C, sol) {
  const out = []; if (C.sansPile) return out;
  for (let i = 0; i < P.n; i += 9) {
    const p = P.pts[i], z = sol(p.x, p.y), h = p.z - 0.42 - z; if (h < 0.55 || P.pts.some((q, j) => Math.min(Math.abs(j - i), P.n - Math.abs(j - i)) > 14 && q.z < p.z - 1 && Math.hypot(q.x - p.x, q.y - p.y) < P.w + 2.4)) continue;   /* pas de pile au milieu de la piste du dessous */
    for (const d of [-P.w * 0.72, P.w * 0.72]) out.push(makeCylPart(p.x + p.nx * d, p.y + p.ny * d, z - 0.1, 0.17, h + 0.1, 10, C.piste.pile || C.piste.pont, C.piste.pont, { smooth: true }));
  }
  return out;
}

/* ---------- le terrain : une nappe à facettes, qui passe sous la piste et rejoint le relief du décor ---------- */
function terrain(P, C, base, teinte) {
  const x0 = -14, n = Math.ceil((TAILLE + 28) / MAILLE), H = [], D = [], rnd = mulberry32(C.id.length * 77 + 5), bas = P.w + BORD + 1.2;
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const x = x0 + i * MAILLE, y = x0 + j * MAILLE; let d = Infinity, z = 0, dz = Infinity;
    for (const p of P.pts) { const e = Math.hypot(p.x - x, p.y - y); if (e < d) { d = e; z = p.z; } if (e < bas + 0.6 && p.z < dz) dz = p.z; }   /* sous un pont, c'est la piste du bas qui compte */
    if (dz < Infinity) z = dz;
    const b = base(x, y, d), u = clamp((d - bas) / 5, 0, 1), k = u * u * (3 - 2 * u); H.push(lerp(Math.min(z - REMP, b > z - 1.3 ? 1e3 : b), b, k)); D.push(d);
  }
  const at = (i, j) => H[clamp(j, 0, n) * (n + 1) + clamp(i, 0, n)];
  const sol = (x, y) => { const u = clamp((x - x0) / MAILLE, 0, n - 0.001), v = clamp((y - x0) / MAILLE, 0, n - 0.001), i = Math.floor(u), j = Math.floor(v); return lerp(lerp(at(i, j), at(i + 1, j), u - i), lerp(at(i, j + 1), at(i + 1, j + 1), u - i), v - j); };
  const faces = [], V = (i, j) => [x0 + i * MAILLE, x0 + j * MAILLE, at(i, j)];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)], tri = (i + j) % 2 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]];
    for (const t of tri) { const v = t.map(k => q[k]), z = (v[0][2] + v[1][2] + v[2][2]) / 3; if (Math.max(...v.map(p => p[2])) < C.noie) continue; const pente = Math.max(...v.map(p => p[2])) - Math.min(...v.map(p => p[2])); faces.push({ verts: v, noEdge: true, ...teinte(z, pente / MAILLE, rnd(), v[0][0], v[0][1]) }); }
  }
  return { part: { faces }, sol, loin: (x, y) => { let d = Infinity; for (const p of P.pts) d = Math.min(d, (p.x - x) ** 2 + (p.y - y) ** 2); return Math.sqrt(d); } };
}

/* ---------- ce qui se pose sur la piste ---------- */
/* des pièces bâties le long de l'axe des x (l'avant), posées à l'avancée s et à l'écart d */
export function poser(P, parts, s, d = 0, dz = 0, tourne = 0) { const c = cadre(P, s); return placeParts(parts, c.x + c.nx * d, c.y + c.ny * d, Math.atan2(c.ty, c.tx) + tourne, 1, c.z + dz); }

/* pareil, mais collées à la chaussée : elles en suivent la courbe et la pente (ce qui est peint au sol, un tremplin) */
const plaquer = (P, faces, s, d = 0) => ({ faces: faces.map(f => ({ ...f, verts: f.verts.map(v => auPoint(P, s + v[0], d + v[1], v[2])) })) });

/* une porte de calcul : quatre montants, trois passages, une poutre et les quatre opérations */
function porte(P, col, neon) {
  const w = P.w, out = [], kind = neon ? 4 : 0, K = p => { for (const f of p.faces) f.kind = kind; return p; };
  for (const y of [-w - 0.1, -w / 3, w / 3, w + 0.1]) out.push(makeCylPart(0, y, 0, 0.055, 1.5, 10, '#f8fafc', '#f8fafc', { smooth: true }), K(makeCylPart(0, y, 0, 0.085, 0.16, 10, col, col, { smooth: true })));
  out.push(K(makeBoxPart(-0.08, -w - 0.22, 1.5, 0.16, 2 * w + 0.44, 0.24, col, col, { includeBottom: true })));
  [0, 1, 2].forEach(f => out.push(K(makeBoxPart(-0.095, centreFile(P, f) - w / 3 + 0.1, 1.55, 0.19, 2 * w / 3 - 0.2, 0.13, FILES[f], FILES[f]))));
  const T = (y, segs) => { for (const [a, b] of segs) out.push(K(makeRodPart([0, y + a[0], 1.95 + a[1]], [0, y + b[0], 1.95 + b[1]], 0.035, '#fde047', { sides: 6 }))); }, r = 0.11;
  T(w * 0.75, [[[-r, 0], [r, 0]], [[0, -r], [0, r]]]); T(w * 0.25, [[[-r, 0], [r, 0]]]); T(-w * 0.25, [[[-r, -r], [r, r]], [[-r, r], [r, -r]]]); T(-w * 0.75, [[[-r, 0], [r, 0]], [[0, 0.09], [0, 0.13]], [[0, -0.13], [0, -0.09]]]);
  return out;
}
/* la ligne de départ : un damier au sol, une arche à damier */
function damier(P) {
  const w = P.w, F = [], k = 12, l = 2 * w / k;
  for (let i = 0; i < k; i++) for (let j = 0; j < 3; j++) F.push({ verts: [[j * 0.24 - 0.36, -w + i * l, 0.012], [j * 0.24 - 0.12, -w + i * l, 0.012], [j * 0.24 - 0.12, -w + (i + 1) * l, 0.012], [j * 0.24 - 0.36, -w + (i + 1) * l, 0.012]], color: (i + j) % 2 ? '#0f172a' : '#ffffff', noEdge: true, kind: 2 });
  return F;
}
function arche(P) {
  const w = P.w, out = [], F = [], l = w / 6, k = 12;
  for (let i = 0; i < k + 4; i++) for (let j = 0; j < 2; j++) for (const x of [-0.13, 0.13]) { const y0 = -w - 2 * l + i * l, z0 = 1.95 + j * 0.24, v = [[x, y0, z0], [x, y0 + l, z0], [x, y0 + l, z0 + 0.24], [x, y0, z0 + 0.24]]; F.push({ verts: x > 0 ? v : v.reverse(), color: (i + j) % 2 ? '#0f172a' : '#ffffff', noEdge: true, kind: 2 }); }
  out.push({ faces: F }, makeBoxPart(-0.12, -w - 2 * l, 1.94, 0.24, 2 * w + 4 * l, 0.5, '#334155', '#dc2626', { includeBottom: true }));
  for (const y of [-w - BORD - 0.25, w + BORD + 0.25]) { out.push(makeCylPart(0, y, -0.4, 0.11, 2.95, 12, '#dc2626', '#f8fafc', { smooth: true })); for (const z of [0.5, 1.2, 1.9]) out.push(makeCylPart(0, y, z, 0.115, 0.22, 12, '#f8fafc', '#f8fafc', { smooth: true })); }
  out.push(makeRodPart([0, -w - BORD - 0.25, 2.2], [0, w + BORD + 0.25, 2.2], 0.06, '#94a3b8'));
  return out;
}
/* un turbo : trois chevrons au sol */
function turbo(neon) {
  const F = [], cols = ['#f97316', '#fbbf24', '#fde047'];
  for (let k = 0; k < 3; k++) { const x = k * 0.34; for (const g of [1, -1]) { const v = [[x, 0, 0.014], [x + 0.2, 0, 0.014], [x, g * 0.36, 0.014], [x - 0.2, g * 0.36, 0.014]]; F.push({ verts: g > 0 ? v : v.reverse(), color: cols[k], noEdge: true, kind: neon ? 4 : 2 }); } }
  return F;
}
export const TREMPLIN = [1.15, 0.46];   /* longueur et hauteur d'un tremplin */
function tremplin(P, neon) {
  const [L, h] = TREMPLIN, w = P.w * 0.96, F = [], n = 5;
  for (let k = 0; k < n; k++) { const a = k / n, b = (k + 1) / n; F.push({ verts: [[a * L, -w, a * h], [b * L, -w, b * h], [b * L, w, b * h], [a * L, w, a * h]], color: k % 2 ? '#fde047' : '#f97316', noEdge: true, kind: neon ? 4 : 2 }); }
  F.push({ verts: [[L, -w, 0], [L, w, 0], [L, w, h], [L, -w, h]], color: '#c2410c' });
  for (const g of [1, -1]) { const v = [[0, g * w, 0], [L, g * w, 0], [L, g * w, h]]; F.push({ verts: g < 0 ? v : v.reverse(), color: '#ea580c' }); }
  return F;
}

/* ---------- tout le circuit ---------- */
export function batir(C) {
  const P = tracer(C.points, C.w), D = DECORS[C.id], rnd = mulberry32(C.id.length * 1009 + 3), parts = [], portes = C.portes.map((u, i) => ({ i, s: u * P.len, q: null, vu: 0 }));
  const T = D.relief ? terrain(P, C, D.relief, D.teinte) : { part: null, sol: () => -1e3, loin: null };
  if (T.part) parts.push(T.part);
  const loin = T.loin || ((x, y) => { let d = Infinity; for (const p of P.pts) d = Math.min(d, (p.x - x) ** 2 + (p.y - y) ** 2); return Math.sqrt(d); });
  parts.push(chaussee(P, C, T.sol, portes), ...piles(P, C, T.sol), ...poser(P, arche(P), 0), plaquer(P, damier(P), 0));
  for (const q of portes) parts.push(...poser(P, porte(P, C.porte, C.piste.neon), q.s));
  const turbos = C.turbos.map(([u, k]) => ({ s: u * P.len, d: centreFile(P, k) })), sauts = (C.sauts || []).map(u => ({ s: u * P.len }));
  for (const t of turbos) parts.push(plaquer(P, turbo(C.piste.neon), t.s - 0.3, t.d));
  for (const t of sauts) parts.push(plaquer(P, tremplin(P, C.piste.neon), t.s));
  const pieces = C.pieces.flatMap(([u, k, n]) => Array.from({ length: n }, (_, i) => ({ s: (u * P.len + i * 1.1) % P.len, d: centreFile(P, k), t: 0 }))).filter(p => p.s > 1 && p.s < P.len - 5);   /* pas de pièce sur la grille de départ */
  /* le décor : des pièces fixes, et de quoi animer (anim : à chaque image) */
  const A = { P, C, BORD, portes, sol: T.sol, loin, rnd, parts, anims: [], chevrons: [], plaquer: (faces, s, d) => parts.push(plaquer(P, faces, s, d)), poser: (p, s, d, dz, a) => parts.push(...poser(P, p, s, d, dz, a)) };
  /* un point au hasard, à l'écart de la piste ; ok(x, y) : ce que le décor accepte */
  A.semer = (n, ecart, f, ok = () => true, espace = 1.2) => { const faits = []; for (let t = 0; t < n * 60 && faits.length < n; t++) { const x = rnd() * (TAILLE + 8) - 4, y = rnd() * (TAILLE + 8) - 4; if (loin(x, y) < P.w + BORD + ecart || !ok(x, y) || faits.some(q => Math.hypot(q[0] - x, q[1] - y) < espace)) continue; faits.push([x, y]); f(x, y, T.sol(x, y), faits.length - 1); } };
  D.monter(A);
  const mesh = GLR.mesh(parts);
  /* la hauteur de la chaussée, tremplins compris */
  const surface = s => { let z = cadre(P, s).z; for (const t of sauts) { const e = ((s - t.s) % P.len + P.len) % P.len; if (e < TREMPLIN[0]) z += e / TREMPLIN[0] * TREMPLIN[1]; } return z; };
  return { C, P, mesh, portes, turbos, sauts, pieces, surface, sol: T.sol, anims: A.anims, taille: TAILLE, libre: () => GLR.free(mesh) };
}
