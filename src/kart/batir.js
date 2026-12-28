/* Construire un circuit en 3D : le terrain, la chaussée et ses bords, les ponts, les portes de calcul, la ligne de départ, les turbos et les tremplins. Le décor de chacun : kart/decors.js, kart/decors-legendes.js, kart/decors-garage.js.
   Tout est fait de bandes qui se touchent sans se recouvrir : rien ne clignote. */
import { clamp, hexToRgb, lerp, mulberry32 } from '../core/util.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { dureeVol, elan, PESANTEUR, TURBO } from './conduite.js';
import { GARAGE } from './decors-garage.js';
import { LEGENDES } from './decors-legendes.js';
import { POURSUITES } from './decors-rail.js';
import { DECORS } from './decors.js';
import { auPoint, cadre, ecartS, tracer } from './piste.js';
import { avantPorte, FILES, largeurFile, placerPortes, portique } from './portes.js';
import { flattenParts, GLR, placeParts } from '../render/gl.js';

export const BORD = 0.95;   /* largeur du bas-côté, entre la chaussée et la barrière */
const VIBREUR = [0.24, 0.045], CREUX = 0.02, vibre = p => Math.abs(p.courbe) > 0.09;   /* dans les virages, le bord se soulève : largeur et hauteur ; le bas-côté descend un peu */
const TAILLE = 64, MAILLE = 1.15, REMP = 0.45;   /* le monde ; la maille du terrain ; de combien il passe sous la piste */
const cote = (P, k) => (1 - k) * P.w * 0.62;   /* où posent les turbos et les pièces : 0 à gauche, 1 au milieu, 2 à droite */

/* ---------- bandes le long de la piste ---------- */
/* d'une tranche à la suivante, entre les écarts d0 et d1 (d0 < d1), aux hauteurs z0 et z1 ; les murs : d0 = d1 */
function bande(F, P, i, d0, d1, z0, z1, color, o) {
  const a = P.pts[i], b = P.pts[(i + 1) % P.n], pt = (p, d, z) => [p.x + p.nx * d, p.y + p.ny * d, p.z + z];
  const s = i * P.pas; F.push({ verts: [pt(a, d0, z0), pt(b, d0, z0), pt(b, d1, z1), pt(a, d1, z1)], uv: [[s, d0], [s + P.pas, d0], [s + P.pas, d1], [s, d1]], color, noEdge: true, ...o });
}
/* un mur vertical : côté = 1, sa face regarde vers la droite ; −1, vers la gauche */
const mur = (F, P, i, d, z0, z1, color, cote, o) => (cote > 0 ? bande(F, P, i, d, d, z0, z1, color, o) : bande(F, P, i, d, d, z1, z0, color, o));

function chaussee(P, C, sol, portes) {
  const F = [], w = P.w, c = C.piste, n = P.files, l = largeurFile(P);
  for (let i = 0; i < P.n; i++) {
    const p = P.pts[i], s = i * P.pas, tour = vibre(p), pair = Math.floor(i / 3) % 2 === 0, e = avantPorte(P, portes, s);
    const fond = c.arc ? c.arc[Math.floor(i / 4) % c.arc.length] : pair ? c.sol : c.sol2, k = c.arc ? 4 : 1, o = { kind: k };
    /* la chaussée : un liseré, les files, et entre elles un tireté ; à l'approche d'une porte, chaque file prend sa couleur */
    const trait = e < 9 ? c.trait : !c.arc && Math.floor(i / 5) % 2 && c.milieu ? c.trait : fond;
    bande(F, P, i, -w, -w + 0.1, 0, 0, c.trait, o); bande(F, P, i, w - 0.1, w, 0, 0, c.trait, o);
    for (let f = 0; f < n; f++) { const g = w - f * l, d = g - l; bande(F, P, i, d + (f === n - 1 ? 0.1 : 0.025), g - (f ? 0.025 : 0.1), 0, 0, e < 3.2 ? FILES[f] : fond, o); if (f) bande(F, P, i, g - 0.025, g + 0.025, 0, 0, trait, o); }
    /* le bas-côté et la barrière ; dans les virages, un vibreur */
    const h = C.barriere.h, r = w + BORD, haut = p.z - sol(p.x, p.y), pont = haut > 0.95;
    for (const g of [1, -1]) {
      const D = (a, b, za, zb, col, oo) => (g > 0 ? bande(F, P, i, a, b, za, zb, col, oo) : bande(F, P, i, -b, -a, zb, za, col, oo));
      const v = w + VIBREUR[0], col = tour ? (Math.floor(i / 2) % 2 ? c.vib[0] : c.vib[1]) : c.bord, kv = { kind: c.neon ? 4 : 2 };
      D(w, v, 0, tour ? VIBREUR[1] : 0, col, tour ? kv : { kind: 2 }); D(v, r, tour ? VIBREUR[1] : 0, -CREUX, pont ? c.pont : c.cote, { kind: pont ? 2 : 6 });
      const bc = C.barriere.cols[Math.floor(i / 4) % C.barriere.cols.length], kb = { kind: C.barriere.neon ? 4 : 0, alpha: C.barriere.alpha };
      mur(F, P, i, g * r, -CREUX, h, bc, g, kb); D(r, r + 0.09, h, h, C.barriere.haut || bc, kb); mur(F, P, i, g * (r + 0.09), -0.3, h, bc, -g, kb);
      if (pont) mur(F, P, i, g * (r + 0.09), -0.42, -0.3, c.pont, -g, { kind: 0 }); else D(r + 0.09, r + 1.1, -0.06, -REMP - 0.25, c.talus || c.cote, { kind: 6 });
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

/* ---------- le terrain : une nappe, qui passe sous la piste et rejoint le relief du décor ---------- */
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
  /* une couleur par sommet, qui change en douceur : la pente, la hauteur, et de larges taches */
  const faces = [], V = (i, j) => [x0 + i * MAILLE, x0 + j * MAILLE, at(i, j)], tache = (x, y) => clamp(0.5 + 0.3 * Math.sin(x * 0.31 + 1.7 * Math.sin(y * 0.23)) + 0.24 * Math.sin(y * 0.47 + x * 0.19 + 2) + (rnd() - 0.5) * 0.3, 0, 0.999), cols = [];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const [x, y, z] = V(i, j), pente = Math.hypot(at(i + 1, j) - at(i - 1, j), at(i, j + 1) - at(i, j - 1)) / (2 * MAILLE); cols.push(teinte(z, pente * 1.15, tache(x, y), x, y).color); }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)], tri = (i + j) % 2 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 3], [1, 2, 3]];
    for (const t of tri) { const v = t.map(k => q[k]); if (Math.max(...v.map(p => p[2])) < C.noie) continue; const c = t.map(k => cols[(j + (k > 1 ? 1 : 0)) * (n + 1) + i + (k === 1 || k === 2 ? 1 : 0)]); faces.push({ verts: v, noEdge: true, kind: 6, color: c[0], cols: c }); }
  }
  return { part: { faces }, sol, loin: (x, y) => { let d = Infinity; for (const p of P.pts) d = Math.min(d, (p.x - x) ** 2 + (p.y - y) ** 2); return Math.sqrt(d); } };
}

/* ---------- ce qui se pose sur la piste ---------- */
/* des pièces bâties le long de l'axe des x (l'avant), posées à l'avancée s et à l'écart d */
export function poser(P, parts, s, d = 0, dz = 0, tourne = 0) { const c = cadre(P, s); return placeParts(parts, c.x + c.nx * d, c.y + c.ny * d, Math.atan2(c.ty, c.tx) + tourne, 1, c.z + dz); }

/* pareil, mais collées à la chaussée : elles en suivent la courbe et la pente (ce qui est peint au sol, un tremplin) */
const plaquer = (P, faces, s, d = 0) => ({ faces: faces.map(f => ({ ...f, verts: f.verts.map(v => auPoint(P, s + v[0], d + v[1], v[2])) })) });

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
/* Un tremplin : il part à plat et se relève, d'une barrière à l'autre, comme un quart de cylindre ; au bout, on décolle dans son prolongement. */
export const TREMPLIN = { long: 2.3, haut: 0.5, pente: 2 * 0.5 / 2.3 };   /* pente : celle du bout */
const levee = e => TREMPLIN.haut * (e / TREMPLIN.long) ** 2;
function tremplin(P, neon) {
  const { long: L, haut: h } = TREMPLIN, w = P.w + BORD - 0.01, F = [], n = 9, kind = neon ? 4 : 2, sol = (a, b, y0, y1, color) => F.push({ verts: [[a, y0, levee(a) + 0.004], [b, y0, levee(b) + 0.004], [b, y1, levee(b) + 0.004], [a, y1, levee(a) + 0.004]], color, noEdge: true, kind });
  for (let k = 0; k < n; k++) { const a = k / n * L, b = (k + 1) / n * L; sol(a, b, -P.w, P.w, k % 2 ? '#fbbf24' : '#f97316'); sol(a, b, -w, -P.w, '#9a3412'); sol(a, b, P.w, w, '#9a3412'); }
  F.push({ verts: [[L, -w, -CREUX], [L, w, -CREUX], [L, w, h], [L, -w, h]], color: '#7c2d12' });
  for (let k = 0; k < 8; k++) { const y = -P.w + (k + 0.5) * P.w / 4, d = P.w / 8 - 0.04; F.push({ verts: [[L + 0.006, y - d, 0.08], [L + 0.006, y + d, 0.08], [L + 0.006, y + d, h - 0.08], [L + 0.006, y - d, h - 0.08]], color: k % 2 ? '#fde047' : '#ea580c', noEdge: true, kind }); }
  return F;
}
/* des pièces en l'air, sur le chemin du kart qui saute à la vitesse v */
const enLAir = (s, v) => { const vz = elan(v); return [0.12, 0.26, 0.4, 0.54].map(t => ({ s: s + TREMPLIN.long + v * t, d: 0, z: TREMPLIN.haut + vz * t - PESANTEUR * t * t / 2 + 0.24, t: 0 })); };

/* une lueur autour de chaque petite lampe (sorte 5) du décor : [x, y, z, rayon, r, v, b, force] */
function lampes(parts) {
  const L = []; for (const p of flattenParts(parts)) { if (!p.faces.length || p.faces[0].kind !== 5) continue; let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (const f of p.faces) for (const v of f.verts) { a = a.map((q, i) => Math.min(q, v[i])); b = b.map((q, i) => Math.max(q, v[i])); }
    const t = Math.max(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (t < 0.9) L.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, 0.35 + t * 2.6, ...hexToRgb(p.faces[0].color).map(v => v / 255), 0.5]); }
  return L;
}

/* ---------- tout le circuit ---------- */
/* choix : { files : le nombre de réponses, ecart : la distance entre deux portes, v : la vitesse de pointe } */
export function batir(C, { files, ecart, v }) {
  const P = tracer(C.points, C.w, files), D = DECORS[C.id] || LEGENDES[C.id] || GARAGE[C.id] || POURSUITES[C.id], rnd = mulberry32(C.id.length * 1009 + 3), parts = [], sauts = (C.sauts || []).map(u => ({ s: u * P.len, vol: TREMPLIN.long + v * TURBO * dureeVol(v * TURBO) }));
  const portes = placerPortes(P, ecart, sauts).map((s, i) => ({ i, s, q: null, vu: 0 })), loinDesPortes = (s, av, ap) => portes.every(q => { const e = ecartS(P, q.s, s); return e > av || e < -ap; });
  const T = D.relief ? terrain(P, C, D.relief, D.teinte) : { part: null, sol: () => -1e3, loin: null };
  if (T.part) parts.push(T.part);
  const loin = T.loin || ((x, y) => { let d = Infinity; for (const p of P.pts) d = Math.min(d, (p.x - x) ** 2 + (p.y - y) ** 2); return Math.sqrt(d); });
  parts.push(...piles(P, C, T.sol), ...poser(P, arche(P), 0), plaquer(P, damier(P), 0));
  for (const q of portes) parts.push(...poser(P, portique(P, C.porte, C.piste.neon), q.s));
  /* un turbo ne pousse pas vers une réponse : trop près d'une porte, il passe derrière elle */
  const turbos = C.turbos.map(([u, k]) => { let s = u * P.len; while (!loinDesPortes(s, 7, 1.5)) s = (s + 0.5) % P.len; return { s, d: cote(P, k) }; }).filter((t, i, L) => L.findIndex(o => Math.abs(ecartS(P, o.s, t.s)) < 3) === i && !sauts.some(o => Math.abs(ecartS(P, o.s, t.s)) < 2.5));
  for (const t of turbos) parts.push(plaquer(P, turbo(C.piste.neon), t.s - 0.3, t.d));
  for (const t of sauts) parts.push(plaquer(P, tremplin(P, C.piste.neon), t.s));
  const pieces = [...C.pieces.flatMap(([u, k, n]) => Array.from({ length: n }, (_, i) => ({ s: (u * P.len + i * 1.1) % P.len, d: cote(P, k), z: 0.24, t: 0 }))).filter(p => p.s > 1 && p.s < P.len - 5 && loinDesPortes(p.s, 4.5, 0.8) && sauts.every(t => { const e = ecartS(P, p.s, t.s); return e < -0.5 || e > t.vol; })), ...sauts.flatMap(t => enLAir(t.s, v))];   /* pas de pièce sur la grille de départ, ni devant une réponse */
  /* le décor : des pièces fixes, et de quoi animer (anim : à chaque image) */
  const A = { P, C, BORD, portes, sauts, sol: T.sol, loin, rnd, parts, anims: [], lueurs: [], chevrons: [], plaquer: (faces, s, d) => parts.push(plaquer(P, faces, s, d)), poser: (p, s, d, dz, a) => parts.push(...poser(P, p, s, d, dz, a)) };
  /* un point au hasard, à l'écart de la piste ; ok(x, y) : ce que le décor accepte */
  A.semer = (n, ecart, f, ok = () => true, espace = 1.2) => { const faits = []; for (let t = 0; t < n * 60 && faits.length < n; t++) { const x = rnd() * (TAILLE + 8) - 4, y = rnd() * (TAILLE + 8) - 4; if (loin(x, y) < P.w + BORD + ecart || !ok(x, y) || faits.some(q => Math.hypot(q[0] - x, q[1] - y) < espace)) continue; faits.push([x, y]); f(x, y, T.sol(x, y), faits.length - 1); } };
  D.monter(A);
  /* deux maillages : le décor, assombri au pied de chaque objet, là où il touche le sol ; et la route, qui sait où elle est (avancée, écart) pour porter sa matière (render/shaders-course.js) */
  const ombre = (x, y, z) => { const h = z - T.sol(x, y); return h > 1.1 || h < -0.6 ? 1 : 0.66 + 0.34 * clamp(h / 1.1, 0, 1) ** 0.7; }, mesh = GLR.mesh(parts, { lisse: true, ombre, sansTrait: true }), route = GLR.mesh([chaussee(P, C, T.sol, portes)], { uv: true, sansTrait: true });
  /* la hauteur de ce qu'on touche à l'avancée s et à l'écart d : la chaussée, le vibreur, le bas-côté, les tremplins ; exactement celle du dessin */
  const surface = (s, d = 0) => {
    const { z } = cadre(P, s); for (const t of sauts) { const e = ((s - t.s) % P.len + P.len) % P.len; if (e < TREMPLIN.long) return z + levee(e); }
    const e = Math.abs(d) - P.w; if (e <= 0) return z; const h = vibre(P.pts[Math.floor(((s / P.pas) % P.n + P.n) % P.n) % P.n]) ? VIBREUR[1] : 0;
    return z + (e < VIBREUR[0] ? h * e / VIBREUR[0] : lerp(h, -CREUX, clamp((e - VIBREUR[0]) / (BORD - VIBREUR[0]), 0, 1)));
  };
  return { C, P, mesh, route, portes, turbos, sauts, pieces, surface, sol: T.sol, anims: A.anims, lueurs: [...A.lueurs, ...lampes(parts)], taille: TAILLE, libre: () => { GLR.free(mesh); GLR.free(route); } };
}
