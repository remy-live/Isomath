/* Le décor de la poursuite (kart/poursuite.js) : la campagne au clair de lune, le long de la voie ferrée. Le train de nuit tourne sur son viaduc, vitres allumées. Même forme que kart/decors.js. */
import { M4 } from '../core/math3d.js';
import { mulberry32, TAU } from '../core/util.js';
import { makeBallPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeLathePart, makeRingPart, makeRodPart, makeThickGableRoof } from '../geom/primitives.js';
import { gommes, herbe, mobile, pancartes, touffes, virages } from './bords.js';
import { accueil, boite, bosses, eau, fanions, nuance, rocher, sapin, sorte, tunnel } from './decor-commun.js';
import { placeParts } from '../render/gl.js';

const RAIL = 27.2, HAUT = 3.4, LUMIERE = '#ffd977', PIERRE = '#8089a3', PIERRE2 = '#6f7892', NOIR = '#1f2937';
const maison = (r, x, y, z, a) => { const w = 1.7 + r() * 0.7, d = 1.3, h = 0.95, mur = ['#9aa0b8', '#a79aa8', '#8f9db5'][Math.floor(r() * 3)], toit = ['#5b3b52', '#4a3f63', '#6b4450'][Math.floor(r() * 3)];
  return placeParts([makeBoxPart(-w / 2, -d / 2, -0.4, w, d, h + 0.4, mur, mur), ...makeThickGableRoof(-w / 2, -d / 2, h, w, d, 0.7, 0.16, 0.09, toit, mur).parts, makeBoxPart(w * 0.22, 0.05, h + 0.3, 0.2, 0.2, 0.62, '#6b5560', '#4b3b46'), ...sorte(5, ...[-0.5, 0.5].flatMap(q => [-1, 1].map(s => makeBoxPart(q * w * 0.62 - 0.16, s * d / 2 - 0.015, 0.34, 0.32, 0.03, 0.34, LUMIERE, LUMIERE, { includeBottom: true })))), makeBoxPart(-0.14, -d / 2 - 0.015, 0, 0.28, 0.03, 0.55, '#4b3323', '#4b3323')], x, y, a, 1.15, z); };

/* le viaduc : un tablier rond sur ses piles, deux rails qui luisent ; le train y tourne, et sa vapeur s'effiloche derrière lui */
function viaduc(A) {
  const { parts, anims, loin, P } = A; parts.push(makeRingPart(32, 32, RAIL - 0.62, RAIL + 0.62, HAUT - 0.42, 0.42, [PIERRE, PIERRE2], '#5b6378', 90), ...[-0.62, 0.55].map(e => makeRingPart(32, 32, RAIL + e, RAIL + e + 0.07, HAUT, 0.16, [PIERRE], '#a3abc2', 90)), ...[-0.27, 0.23].map(e => makeRingPart(32, 32, RAIL + e, RAIL + e + 0.05, HAUT, 0.05, ['#cbd5e1'], '#e2e8f0', 90)));
  for (let k = 0; k < 36; k++) { const a = k / 36 * TAU, x = 32 + Math.cos(a) * RAIL, y = 32 + Math.sin(a) * RAIL; if (loin(x, y) > P.w + 1.6) parts.push(...placeParts([makeBoxPart(-0.32, -0.6, -1.2, 0.64, 1.2, HAUT + 0.8, PIERRE, PIERRE), makeBoxPart(-0.42, -0.66, HAUT - 0.7, 0.84, 1.32, 0.3, PIERRE2, PIERRE2, { includeBottom: true })], x, y, a + Math.PI / 2)); }
  const roues = L => L.flatMap(x => [-0.25, 0.25].map(y => makeCylHorizY(x, y, 0.13, 0.13, 0.06, 12, NOIR, '#64748b', { smooth: true })));
  const voiture = c => mobile([makeBoxPart(-1.05, -0.36, 0.16, 2.1, 0.72, 0.78, c, c, { includeBottom: true }), makeBoxPart(-1.1, -0.4, 0.94, 2.2, 0.8, 0.1, '#334155', '#475569', { includeBottom: true }), ...sorte(4, ...[-0.72, -0.24, 0.24, 0.72].flatMap(x => [-1, 1].map(s => makeBoxPart(x - 0.17, s * 0.36 - 0.012, 0.44, 0.34, 0.024, 0.3, LUMIERE, LUMIERE, { includeBottom: true })))), makeBoxPart(-1.06, -0.375, 0.28, 2.12, 0.75, 0.04, '#e0b040', '#e0b040', { includeBottom: true }), ...roues([-0.7, 0.7])]);
  const loco = mobile([makeBoxPart(-1.1, -0.36, 0.16, 0.85, 0.72, 0.95, '#1f2937', '#1f2937', { includeBottom: true }), makeBoxPart(-1.16, -0.42, 1.11, 0.98, 0.84, 0.08, '#dc2626', '#dc2626', { includeBottom: true }), makeCylHorizX(0.45, 0, 0.55, 0.31, 1.5, 16, '#1f2937', '#111827', { smooth: true }), ...[0, 0.5, 1].map(x => makeCylHorizX(x, 0, 0.55, 0.32, 0.04, 16, '#e0b040', '#e0b040', { smooth: true })), makeLathePart(0.95, 0, 0.82, [[0.08, 0], [0.075, 0.2], [0.13, 0.34]], 12, '#111827'), makeConePart(1.3, 0, 0.05, 0.3, 0.2, 4, '#dc2626'), ...sorte(5, makeCylHorizX(1.24, 0, 0.72, 0.09, 0.07, 12, '#fff7cc', '#fff7cc', { smooth: true })), ...sorte(4, makeBoxPart(-0.9, -0.373, 0.62, 0.42, 0.746, 0.3, LUMIERE, LUMIERE, { includeBottom: true })), ...[-0.1, 0.35, 0.8].flatMap(x => [-0.27, 0.27].map(y => makeCylHorizY(x, y, 0.2, 0.2, 0.06, 14, '#dc2626', '#991b1b', { smooth: true })))]);
  const T = [loco, ...['#7c2d12', '#1e3a8a', '#9f1239', '#14532d', '#1e3a8a'].map(voiture)], ou = (a, dz = 0) => M4.mul(M4.T(32 + Math.cos(a) * RAIL, 32 + Math.sin(a) * RAIL, HAUT + dz), M4.RZ(a + Math.PI / 2));
  anims.push((I, t) => { const a = t * 0.16; T.forEach((v, k) => v.push(I, ou(a - k * 0.083, 0.05))); for (let k = 0; k < 16; k++) { const u = (t * 0.55 + k / 16) % 1, b = a + 0.035 - u * 0.36, r = RAIL + Math.sin(k * 2.4) * 0.3 * u, g = 0.22 + 0.95 * u; boite(I, 32 + Math.cos(b) * r, 32 + Math.sin(b) * r, HAUT + 1.35 + 1.5 * Math.sqrt(u), b * 3 + k, g, g, g, [0.86, 0.9, 1, 0.42 * (1 - u)], { alpha: true, flat: true }); } });
}

const rail = {
  relief: (x, y, d) => { const lac = Math.max(0, 1 - Math.hypot(x - 33, (y - 42) * 1.15) / 5.2); return 0.1 + 0.55 * Math.max(0, bosses(x, y)) * Math.min(1, d / 5) - 2.2 * lac + (Math.hypot(x - 32, y - 32) > 33 ? 1.6 * Math.abs(bosses(x * 0.6, y * 0.6)) : 0); },
  teinte: (z, pente, r, x, y) => (z < -0.55 ? { color: '#3b4a5c' } : Math.floor(x / 5) % 2 === Math.floor(y / 7) % 2 && pente < 0.5 ? nuance(['#3c5a45', '#40604a', '#38543f'], r) : nuance(['#2f5143', '#335747', '#2b4a3d'], r)),
  monter(A) {
    const { parts, rnd, anims, P, sol, loin } = A, r = mulberry32(2210); parts.push(eau(-0.62, 60)); accueil(A, '#1e3a8a'); viaduc(A);
    for (const s of [0.06, 0.4, 0.75]) fanions(A, s * P.len, ['#facc15', '#f97316', '#e2e8f0'], 4);
    tunnel(A, P.len * 0.3, P.len * 0.345, ['#4b5670', '#566180', '#424c64'], '#5d6884', ['#39415a', '#444d68'], '#ffd58a');
    gommes(A, '#3f4a5e'); virages(A, { pneus: ['#facc15', '#1e293b'], fond: '#1e293b', trait: '#facc15' }); pancartes(A, 6, '#1e3a8a', '#1e293b');
    /* le village, ses jardins, un moulin ; des meules, des sapins, des rochers */
    A.semer(15, 1.7, (x, y, z) => parts.push(...maison(r, x, y, z, r() * TAU)), (x, y) => sol(x, y) > -0.1 && Math.abs(Math.hypot(x - 32, y - 32) - RAIL) > 2.2, 3.6);
    A.semer(18, 0.8, (x, y, z) => parts.push(makeCylPart(x, y, z - 0.1, 0.55, 0.6, 14, '#b89a55', '#c9ab63', { smooth: true }), makeConePart(x, y, z + 0.5, 0.6, 0.5, 14, '#c9ab63', { smooth: true })), (x, y) => sol(x, y) > 0 && Math.abs(Math.hypot(x - 32, y - 32) - RAIL) > 1.6, 2);
    A.semer(90, 0.8, (x, y, z) => parts.push(...sapin(x, y, z, 1.6 + rnd() * 1.7, false)), (x, y) => sol(x, y) > -0.2 && Math.abs(Math.hypot(x - 32, y - 32) - RAIL) > 1.4, 1.3); A.semer(40, 0.4, (x, y, z) => parts.push(...rocher(x, y, z, 0.25 + rnd() * 0.5, ['#5b6478', '#6b7488', '#4d5568'][Math.floor(rnd() * 3)], rnd() * 6)), (x, y) => sol(x, y) > -0.4);
    touffes(A, 110, herbe(['#3f6b52', '#4a7a5e', '#355c47']), (x, y, z) => z > -0.3);
    { let q = null; A.semer(1, 2, (x, y, z) => { q = [x, y, z]; }, (x, y) => sol(x, y) > 0 && Math.abs(Math.hypot(x - 32, y - 32) - RAIL) > 3 && loin(x, y) < 9, 1); if (q) { const [x, y, z] = q, F = mobile([0, 1, 2, 3].flatMap(k => { const a = k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a); return [makeRodPart([0, 0, 0], [c * 2.1, 0, s * 2.1], 0.05, '#cbd5e1'), { faces: [{ verts: [[c * 0.5, 0, s * 0.5], [c * 2.1, 0, s * 2.1], [c * 2.1 - s * 0.45, 0, s * 2.1 + c * 0.45], [c * 0.5 - s * 0.45, 0, s * 0.5 + c * 0.45]], color: '#e2e8f0', noEdge: true, doubleSided: true }] }]; }));
      parts.push(makeLathePart(x, y, z - 0.3, [[1.15, 0], [0.8, 3.0], [0.88, 3.1]], 14, '#a3a9bf', {}), makeConePart(x, y, z + 2.8, 1.0, 0.95, 14, '#5b3b52', { smooth: true }), ...sorte(5, makeBoxPart(x - 0.16, y - 1.06, z + 1.5, 0.32, 0.3, 0.36, LUMIERE, LUMIERE, { includeBottom: true }))); anims.push((I, t) => F.push(I, M4.mul(M4.T(x, y - 1.15, z + 2.9), M4.RY(t * 0.6)))); } }
    /* des signaux de voie au bord de la piste, rouge ou vert ; des lucioles */
    for (let s = 9; s < P.len - 5; s += 13) { const g = Math.round(s / 13) % 2 ? 1 : -1; A.poser([makeCylPart(0, 0, -0.5, 0.05, 2.2, 8, '#475569', '#475569', { smooth: true }), makeBoxPart(-0.07, -0.13, 1.55, 0.14, 0.26, 0.56, '#111827', '#111827', { includeBottom: true }), ...sorte(5, makeBallPart(-0.09, 0, 1.97, 0.075, 8, 5, g > 0 ? '#22c55e' : '#4b1f24'), makeBallPart(-0.09, 0, 1.72, 0.075, 8, 5, g > 0 ? '#12331f' : '#ef4444'))], s, g * (P.w + 1.35)); }
    const L = []; for (let k = 0; L.length < 60 && k < 900; k++) { const x = 5 + rnd() * 54, y = 5 + rnd() * 54; if (loin(x, y) > P.w + 0.6 && loin(x, y) < P.w + 6) L.push([x, y, sol(x, y), rnd() * TAU]); }
    anims.push((I, t) => { for (const [x, y, z, f] of L) { const b = Math.max(0, Math.sin(t * 1.6 + f * 3)); if (b > 0.1) boite(I, x + 0.5 * Math.sin(t * 0.7 + f), y + 0.5 * Math.cos(t * 0.6 + f * 2), z + 0.6 + 0.35 * Math.sin(t * 0.9 + f), 0, 0.07, 0.07, 0.07, [0.85, 1, 0.45, b], { alpha: true, flat: true }); } });
    parts.push(...sorte(5, makeBallPart(78, 70, 36, 4.6, 20, 14, '#fef9c3')));
  }
};
export const POURSUITES = { rail };
