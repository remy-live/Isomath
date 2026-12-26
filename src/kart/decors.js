/* Le décor de chaque circuit. relief(x, y, d) : la hauteur du terrain (d : la distance à la piste) ; teinte(z, pente, r) : la couleur d'une facette ; monter(A) : tout ce qui se pose autour (A : kart/batir.js).
   A.anims reçoit des fonctions (I, t, dt) qui ajoutent ce qui bouge à chaque image. Sortes de faces utiles (kind, render/gl.js) : 3 une vitre allumée la nuit, 4 un néon, 5 une lumière lointaine que la brume ne cache pas. */
import { M4 } from '../core/math3d.js';
import { TAU, tintOf } from '../core/util.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylPart, makePyramid, makeRingPart, makeRodPart, makeRotZBox, makeThickGableRoof } from '../geom/primitives.js';
import { makeBeachSetup, makePalmTree, makeParkedCar, makeTreeStd } from '../geom/props.js';
import { fleurs, foule, gommes, herbe, mobile, montgolfieres, pancartes, touffes, virages } from './bords.js';
import { cadre } from './piste.js';
import { MESH } from '../render/actors.js';
import { flattenParts, placeParts } from '../render/gl.js';

const vague = (x, y, a, b, c = 0) => Math.sin(x * a + c) * Math.cos(y * b - c), bosses = (x, y) => vague(x, y, 0.21, 0.17) + 0.5 * vague(x, y, 0.43, 0.39, 1.7) + 0.25 * vague(x, y, 0.9, 0.8, 0.6);
const sorte = (kind, ...parts) => { for (const p of parts) for (const q of flattenParts([p])) for (const f of q.faces) f.kind = kind; return parts; };
const eau = (z, r = 90) => ({ faces: [{ verts: [[32 - r, 32 - r, z], [32 + r, 32 - r, z], [32 + r, 32 + r, z], [32 - r, 32 + r, z]], water: true, n: [0, 0, 1] }] });
const nuance = (cols, r) => ({ color: cols[Math.floor(r * cols.length) % cols.length] });

/* ---------- des pièces qui servent partout ---------- */
const rocher = (x, y, z, r, col, a = 0) => placeParts([makeBlobPart(0, 0, 0, r, r * 0.8, r * 0.75, 7, 4, col)], x, y, a, 1, z + r * 0.25);
const sapin = (x, y, z, h, neige) => {
  const out = [makeCylPart(x, y, z - 0.1, h * 0.05, h * 0.25, 6, '#6b4423', '#6b4423')];
  for (let k = 0; k < 3; k++) { const r = h * (0.3 - k * 0.07), b = z + h * (0.14 + k * 0.24); out.push(makeConePart(x, y, b, r, h * 0.42, 8, ['#1f6b47', '#25784f', '#2c8559'][k], { closeBottom: false })); if (neige) out.push(makeConePart(x, y, b + h * 0.17, r * 0.62, h * 0.265, 8, '#f8fbff', { closeBottom: false })); }
  return out;
};
/* une tribune : des gradins et son public, qui regarde vers les y négatifs */
const HABITS = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#f8fafc', '#14b8a6'], PEAUX = ['#f3d2c1', '#e0ac69', '#c68642', '#8d5524'];
const tribune = (rnd, n = 9, toit = '#ef4444') => {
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
function accueil(A, toit) {
  const { P, rnd } = A, e = P.w + 2.1;
  for (const [s, g] of [[3.4, 1], [6.6, 1], [3.4, -1], [P.len - 3.2, 1]]) A.poser(tribune(rnd, 9, toit), s, g * e, -0.4, g > 0 ? 0 : Math.PI);
}
const fanions = (A, s, cols, kind = 0) => { const w = A.P.w + 1.3, out = []; for (const y of [-w, w]) out.push(makeCylPart(0, y, -0.4, 0.045, 2.7, 8, '#e2e8f0', '#e2e8f0', { smooth: true }));
  const n = 13, at = k => [0, -w + 2 * w * k / n, 2.25 - 0.45 * Math.sin(Math.PI * k / n)]; for (let k = 0; k < n; k++) { const a = at(k), b = at(k + 1); out.push(makeRodPart(a, b, 0.012, '#475569')); out.push({ faces: [{ verts: [a, [0, (a[1] + b[1]) / 2, a[2] - 0.26], b], color: cols[k % cols.length], kind, noEdge: true }] }); } A.poser(out, s); };
const boite = (I, x, y, z, a, sx, sy, sz, rgba, o) => I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, z), M4.RZ(a), M4.S(sx, sy, sz)), tint: rgba, noLine: true, air: true, ...o });
const nuages = (A, n, z, r, col = '#ffffff', kind = 0) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + A.rnd() * 0.5, d = r * (0.8 + A.rnd() * 0.5), x = 32 + Math.cos(a) * d, y = 32 + Math.sin(a) * d, h = z + A.rnd() * 5, k = 1.2 + A.rnd() * 1.6; const parts = [[0, 0, 0, 1.7], [1.5, 0.3, -0.1, 1.2], [-1.5, -0.2, -0.15, 1.25], [0.4, 0.8, 0.5, 1.1]].map(q => makeBlobPart(x + q[0] * k, y + q[1] * k, h + q[2] * k, q[3] * k, q[3] * k * 0.8, q[3] * k * 0.55, 8, 5, col)); for (const p of parts) for (const f of p.faces) f.noEdge = true; A.parts.push(...sorte(kind, ...parts)); } };

/* ---------- Sable-d'Or ---------- */
const cabine = (x, y, z, a, col) => { const b = [makeBoxPart(-0.3, -0.35, 0, 0.6, 0.7, 0.75, '#fffbeb', '#fffbeb')]; for (let k = 0; k < 4; k += 1) if (k % 2 === 0) b.push(makeBoxPart(-0.31, -0.35 + k * 0.175, 0.01, 0.62, 0.175, 0.735, col, col)); b.push(...makeThickGableRoof(-0.3, -0.35, 0.75, 0.6, 0.7, 0.28, 0.06, 0.04, col, '#fffbeb').parts, makeBoxPart(0.3, -0.12, 0, 0.02, 0.24, 0.5, '#7c4a1e', '#7c4a1e')); return placeParts(b, x, y, a, 1, z); };
const phare = (x, y, z) => { const out = [makeCylPart(x, y, z - 0.6, 1.5, 1, 14, '#a8a29e', '#d6d3d1')]; for (let k = 0; k < 6; k++) out.push(makeCylPart(x, y, z + 0.4 + k * 0.85, 0.72 - k * 0.055, 0.85, 16, k % 2 ? '#ffffff' : '#dc2626', '#ffffff', { smooth: true })); out.push(makeCylPart(x, y, z + 5.5, 0.62, 0.1, 16, '#1e293b', '#334155', { smooth: true }), makeCylPart(x, y, z + 5.6, 0.3, 0.55, 10, '#fef08a', '#fef08a', { smooth: true }), makeConePart(x, y, z + 6.15, 0.46, 0.5, 12, '#dc2626')); return out; };
const voilier = col => [makeBlobPart(0, 0, 0.05, 0.75, 0.26, 0.2, 10, 4, '#ffffff'), makeBoxPart(-0.5, -0.17, 0.14, 0.9, 0.34, 0.05, '#b98149', '#d6a066'), makeRodPart([0.05, 0, 0.1], [0.05, 0, 1.7], 0.025, '#8a5a2f'), { faces: [{ verts: [[0.02, 0, 0.35], [0.02, 0, 1.65], [-0.62, 0.05, 0.38]], color: col, doubleSided: true }, { verts: [[0.09, 0, 0.35], [0.62, 0.03, 0.32], [0.09, 0, 1.5]], color: '#ffffff', doubleSided: true }] }];
/* une paillote sur pilotis ; un parasol n'est jamais loin (makeBeachSetup) */
const paillote = (x, y, z, a) => { const out = [makeBoxPart(-1.1, -1, 0.35, 2.2, 2, 0.1, '#b98149', '#d6a066', { includeBottom: true }), makeBoxPart(-0.65, -0.6, 0.45, 1.3, 1.2, 0.72, '#f3e3c3', '#f3e3c3'), makeBoxPart(0.65, -0.2, 0.45, 0.02, 0.4, 0.55, '#7c4a1e', '#7c4a1e'), makeConePart(0, 0, 1.1, 1.15, 0.85, 10, '#c89b4f'), makeConePart(0, 0, 1.45, 0.72, 0.6, 10, '#dcb468')]; for (const [i, j] of [[-0.95, -0.85], [0.95, -0.85], [-0.95, 0.85], [0.95, 0.85]]) out.push(makeCylPart(i, j, -1.2, 0.06, 1.6, 7, '#8a5a2f', '#8a5a2f')); return placeParts(out, x, y, a, 1.15, z); };
const chateauDeSable = (x, y, z, a) => placeParts([makeCylPart(0, 0, -0.05, 0.42, 0.12, 12, '#e9cf94', '#f1dcaa'), ...[[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].flatMap(([i, j]) => [makeCylPart(i, j, 0.05, 0.09, 0.3, 8, '#e9cf94', '#f1dcaa'), makeConePart(i, j, 0.35, 0.11, 0.15, 8, '#dcbc7c')]), makeCylPart(0, 0, 0.05, 0.14, 0.45, 9, '#e9cf94', '#f1dcaa'), makeRodPart([0, 0, 0.5], [0, 0, 0.8], 0.01, '#64748b'), { faces: [{ verts: [[0, 0, 0.79], [0.18, 0, 0.73], [0, 0, 0.66]], color: '#ef4444', doubleSided: true, noEdge: true }] }], x, y, a, 1.2, z);
const surf = (x, y, z, a, c, d) => placeParts([{ faces: makeBlobPart(0, 0, 0.62, 0.17, 0.035, 0.72, 10, 7, c).faces }, { faces: makeBlobPart(0, -0.012, 0.62, 0.05, 0.035, 0.66, 8, 6, d).faces }], x, y, a, 1, z - 0.05);
const dauphin = [makeBlobPart(0, 0, 0, 0.62, 0.17, 0.19, 12, 6, '#5b7fa6'), makeBlobPart(0.05, 0, -0.06, 0.5, 0.14, 0.14, 10, 5, '#e2ecf5'), makeBlobPart(0.62, 0, -0.03, 0.17, 0.06, 0.05, 7, 4, '#5b7fa6'), makeConePart(-0.05, 0, 0.12, 0.09, 0.24, 5, '#4b6d92'), makeBlobPart(-0.68, 0, 0.02, 0.1, 0.27, 0.03, 7, 3, '#4b6d92')];
/* l'écume, là où le sable rencontre la mer : un ruban qui va et vient avec la vague */
function ecume(A, z) {
  const F = [], N = 220, R = []; for (let i = 0; i < N; i++) { const a = i / N * TAU; let r = 8; while (r < 44 && !(A.sol(32 + Math.cos(a) * r, 32 + Math.sin(a) * r) < z && A.sol(32 + Math.cos(a) * (r + 1), 32 + Math.sin(a) * (r + 1)) < z)) r += 0.12; R.push(r); }
  const pt = (i, d) => { const a = i / N * TAU, r = R[i % N] + d * (0.8 + 0.35 * Math.sin(i * 1.7)); return [32 + Math.cos(a) * r, 32 + Math.sin(a) * r, z + 0.012]; };
  for (let i = 0; i < N; i++) if (Math.abs(R[i] - R[(i + 1) % N]) < 1.4) for (const [a, b, c] of [[-0.12, 0.34, 0.9], [0.7, 0.98, 0.5]]) F.push({ verts: [pt(i, a), pt(i, b), pt(i + 1, b), pt(i + 1, a)], color: '#ffffff', alpha: c, noEdge: true, kind: 2, n: [0, 0, 1] });
  const m = mobile([{ faces: F }]); A.anims.push((I, t) => { const k = 1 + 0.006 * Math.sin(t * 0.9); m.push(I, M4.mul(M4.T(32, 32, 0), M4.S(k, k, 1), M4.T(-32, -32, 0)), { alpha: true, flat: true, noLine: true }); });
}
const plage = {
  relief: (x, y) => { const r = Math.hypot(x - 32, y - 32), a = Math.atan2(y - 32, x - 32), R = 27.5 + 2.2 * Math.sin(a * 3 + 1) + 1.2 * Math.sin(a * 7), baie = Math.hypot(x - 56, y - 44), k = Math.max((r - R) / 4, (7 - baie) / 3); return k > 0 ? 0.35 - 1.5 * Math.min(1, k) : 0.42 + 0.34 * Math.max(0, bosses(x, y)) * Math.min(1, -k); },
  teinte: (z, pente, r) => (z < 0.02 ? nuance(['#e3c98c', '#dfc384'], r) : z < 0.52 ? nuance(['#f6e3b4', '#f3dfae', '#f8e7bd'], r) : nuance(['#8fce6a', '#84c660', '#99d574'], r)),
  monter(A) {
    const { parts, rnd, sol, anims } = A; parts.push(eau(-0.12)); accueil(A, '#0ea5e9');
    for (const s of [0.09, 0.42, 0.66, 0.91]) fanions(A, s * A.P.len, ['#ef4444', '#fbbf24', '#38bdf8', '#ffffff']);
    const sec = (x, y) => sol(x, y) > 0.2;
    A.semer(74, 0.5, (x, y, z) => { const n = rnd(); parts.push(...placeParts([makePalmTree(0, 0, 0)], x, y, rnd() * TAU, 1.5 + n * 0.9, z - 0.05)); }, sec, 1.4);
    A.semer(24, 0.4, (x, y, z, i) => parts.push(...placeParts([makeBeachSetup(0, 0, 0, 0, ['#ef4444', '#0ea5e9', '#f59e0b', '#a855f7', '#10b981'][i % 5])].flat(), x, y, rnd() * TAU, 1.5, z)), sec, 1.7);
    A.semer(16, 0.9, (x, y, z, i) => parts.push(...cabine(x, y, z - 0.03, Math.round(rnd() * 4) * Math.PI / 2 + 0.2, ['#ef4444', '#0ea5e9', '#f59e0b', '#10b981'][i % 4])), sec, 1.9);
    A.semer(26, 0.3, (x, y, z) => parts.push(...rocher(x, y, z, 0.25 + rnd() * 0.45, ['#a8a29e', '#b8b2ab', '#97908a'][Math.floor(rnd() * 3)], rnd() * 6)), sec);
    /* le bord de la route */
    gommes(A, '#74787f'); virages(A, { pneus: ['#0ea5e9', '#f8fafc'], fond: '#0369a1' }); foule(A, 15); pancartes(A, 6, '#0369a1', '#b98149');
    touffes(A, 170, herbe(['#9db45f', '#b3b968', '#86a857']), (x, y, z) => z > 0.2); touffes(A, 46, fleurs(['#f472b6', '#fde047', '#ffffff', '#fb923c']), (x, y, z) => z > 0.3);
    A.semer(9, 0.5, (x, y, z) => parts.push(...chateauDeSable(x, y, z, rnd() * TAU)), sec, 3); A.semer(20, 0.35, (x, y, z, i) => parts.push(...surf(x, y, z, rnd() * TAU, ['#f97316', '#22d3ee', '#a3e635', '#f472b6', '#facc15'][i % 5], '#ffffff')), sec, 2);
    /* la mer : l'écume, les paillotes au bout de leur ponton, les îles au loin, les dauphins */
    ecume(A, -0.12); for (const a0 of [0.62, 3.75]) for (let k = 0; k < 4; k++) { const a = a0 + k * 0.095, r = 35.5 + (k % 2) * 2.4, X = q => [32 + Math.cos(a) * q, 32 + Math.sin(a) * q]; parts.push(...paillote(...X(r), -0.1, a + Math.PI)); const p = X(31), q = X(r - 1); parts.push(...[-0.14, 0, 0.14].map(e => makeRodPart([p[0] - Math.sin(a) * e, p[1] + Math.cos(a) * e, 0.33], [q[0] - Math.sin(a) * e, q[1] + Math.cos(a) * e, 0.33], 0.07, '#c08a4e', { sides: 4 }))); }
    for (let k = 0; k < 7; k++) { const a = 0.5 + k * 0.93, r = 72 + (k % 3) * 9, x = 32 + Math.cos(a) * r, y = 32 + Math.sin(a) * r, h = 5 + (k * 3) % 5; parts.push(makeBlobPart(x, y, -0.6, 11 + k % 3 * 3, 8, 1.4, 14, 4, '#ecd8a4'), makeBlobPart(x, y, -0.2, 8.5 + k % 3 * 2, 6, h, 12, 6, ['#7cb665', '#6ba85c', '#8cc070'][k % 3]), makeBlobPart(x + 5, y - 3, -0.2, 5, 4, h * 0.62, 10, 5, '#5f9c55')); }
    { const D = mobile(dauphin); anims.push((I, t) => { for (let i = 0; i < 5; i++) { const T = 3.6, u = ((t + i * 0.55 + (i > 2 ? 1.7 : 0)) % T) / T, a = (i > 2 ? 5.5 : 1.35) + 0.1 * (i % 3) + Math.floor((t + i * 0.55 + (i > 2 ? 1.7 : 0)) / T) * 0.03 % 0.3, r = 34.5 + (i % 3) * 1.1, s = u * 2.6 - 0.4; if (s < 0 || s > 1) continue; const b = a + s * 0.12; D.push(I, M4.mul(M4.T(32 + Math.cos(b) * r, 32 + Math.sin(b) * r, -0.4 + 1.9 * Math.sin(Math.PI * s)), M4.RZ(b + Math.PI / 2), M4.RY(-0.95 * Math.cos(Math.PI * s)), M4.S(1.35))); } }); }
    montgolfieres(A, [[14, 16, 13, ['#ef4444', '#fbbf24']], [50, 46, 16, ['#0ea5e9', '#a3e635']], [34, 60, 14, ['#a855f7', '#f472b6']]]);
    parts.push(...phare(60.5, 34, -0.1), ...rocher(61, 33, -0.4, 2, '#97908a')); nuages(A, 9, 15, 62);
    const V = ['#ef4444', '#f59e0b', '#38bdf8', '#a855f7'].map(c => mobile(voilier(c)));
    anims.push((I, t) => V.forEach((v, i) => { const a = i * 1.7 + t * 0.018, r = 40 + i * 3; v.push(I, M4.mul(M4.T(32 + Math.cos(a) * r, 32 + Math.sin(a) * r, -0.1 + 0.05 * Math.sin(t * 1.4 + i)), M4.RZ(a + Math.PI / 2), M4.RX(0.07 * Math.sin(t + i)), M4.S(2.1))); }));
    const mouette = (I, x, y, z, a, b) => { boite(I, x, y, z, a, 0.34, 0.1, 0.08, [1, 1, 1, 1]); for (const g of [1, -1]) I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, z), M4.RZ(a), M4.RX(g * b), M4.T(0, g * 0.28, 0), M4.S(0.14, 0.5, 0.025)), tint: [0.92, 0.95, 1, 1], noLine: true, air: true }); };
    anims.push((I, t) => { for (let i = 0; i < 9; i++) { const a = t * 0.13 + i * 0.7, r = 14 + (i % 3) * 6; mouette(I, 32 + Math.cos(a) * r + i, 32 + Math.sin(a) * r, 6 + (i % 4) + Math.sin(t + i) * 0.4, a + Math.PI / 2, 0.45 * Math.sin(t * 5 + i * 2)); } });
  }
};

/* ---------- Col-des-Cimes ---------- */
const chalet = (x, y, z, a) => placeParts([makeBoxPart(-0.8, -0.65, -0.4, 1.6, 1.3, 0.75, '#a8a29e', '#a8a29e'), makeBoxPart(-0.75, -0.6, 0.35, 1.5, 1.2, 0.75, '#9a5b2c', '#9a5b2c'), ...makeThickGableRoof(-0.75, -0.6, 1.1, 1.5, 1.2, 0.62, 0.2, 0.13, '#ffffff', '#b06d3a').parts,
  ...[-0.42, 0.18].flatMap(k => sorte(3, makeBoxPart(k, -0.625, 0.55, 0.24, 0.03, 0.3, '#fde68a', '#fde68a'))), makeBoxPart(0.4, 0.2, 1.3, 0.2, 0.2, 0.7, '#8b8580', '#ffffff')], x, y, a, 1.15, z);
const bonhomme = (x, y, z, a) => placeParts([makeBallPart(0, 0, 0.26, 0.3, 10, 7, '#ffffff'), makeBallPart(0, 0, 0.66, 0.21, 10, 7, '#ffffff'), makeBallPart(0, 0, 0.96, 0.15, 10, 7, '#ffffff'), makeConePart(0, 0, 0, 0.03, 0.2, 6, '#f97316'), makeCylPart(0, 0, 1.06, 0.17, 0.025, 12, '#1f2937', '#1f2937'), makeCylPart(0, 0, 1.08, 0.11, 0.17, 12, '#1f2937', '#1f2937'), makeCylPart(0, 0, 0.8, 0.16, 0.06, 12, '#dc2626', '#dc2626')].map((p, i) => (i === 3 ? { faces: p.faces.map(f => ({ ...f, n: null, verts: f.verts.map(v => [0.13 + v[2], v[1], 0.96 + v[0]]) })) } : p)), x, y, a, 1.1, z);
/* un tunnel : une voûte de pierre au-dessus de la piste, de l'avancée s0 à s1 ; dehors, un rocher enneigé ; dedans, des lampes */
function tunnel(A, s0, s1, dehors, neige, dedans, lampe) {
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
/* l'église du village ; des gens sur la glace, d'autres sur les pistes */
const eglise = (x, y, z, a) => placeParts([makeBoxPart(-1.3, -0.7, -0.6, 2.2, 1.4, 1.9, '#f1e9dc', '#f1e9dc'), ...makeThickGableRoof(-1.3, -0.7, 1.3, 2.2, 1.4, 0.85, 0.14, 0.13, '#ffffff', '#f1e9dc').parts, makeBoxPart(0.8, -0.45, -0.6, 0.9, 0.9, 3.4, '#e7dccb', '#e7dccb'), makePyramid(1.25, 0, 2.8, 0.62, 0.62, 1.9, '#5b6b80'), makeRodPart([1.25, 0, 4.6], [1.25, 0, 5.05], 0.025, '#d4af37'), makeRodPart([1.25, -0.13, 4.9], [1.25, 0.13, 4.9], 0.025, '#d4af37'), ...sorte(3, ...[-0.9, -0.25, 0.4].map(k => makeBoxPart(k - 0.1, -0.72, 0.25, 0.2, 0.03, 0.62, '#fde68a', '#fde68a')), makeBoxPart(1.1, -0.47, 1.9, 0.3, 0.03, 0.42, '#1f2937', '#1f2937'))], x, y, a, 1.25, z);
const glisseur = (c, skis) => [makeBoxPart(-0.05, -0.06, 0.04, 0.1, 0.12, 0.2, '#1f2937', '#1f2937'), makeBoxPart(-0.07, -0.08, 0.24, 0.14, 0.16, 0.2, c, c, { includeBottom: true }), makeBoxPart(-0.06, -0.06, 0.45, 0.12, 0.12, 0.12, '#f3d2c1', c), ...[-1, 1].map(g => makeRodPart([0, g * 0.1, 0.4], [skis ? 0.16 : 0.05, g * 0.24, skis ? 0.26 : 0.36], 0.025, c, { sides: 5 })), ...(skis ? [-1, 1].flatMap(g => [makeBoxPart(-0.32, g * 0.06 - 0.022, 0, 0.68, 0.044, 0.02, '#f97316', '#f97316'), makeRodPart([0.16, g * 0.24, 0.3], [-0.12, g * 0.27, 0.02], 0.008, '#64748b', { sides: 4 })]) : [])];
/* un endroit plat et dégagé, de rayon r : le meilleur de quelques centaines d'essais */
function plat(A, r) { let mieux = null; for (let k = 0; k < 500; k++) { const x = 6 + A.rnd() * 52, y = 6 + A.rnd() * 52; if (A.loin(x, y) < A.P.w + A.BORD + r + 0.7) continue; const h = Array.from({ length: 12 }, (_, i) => A.sol(x + Math.cos(i / 12 * TAU) * r, y + Math.sin(i / 12 * TAU) * r)), e = Math.max(...h) - Math.min(...h) - 0.12 * Math.min(6, Math.max(0, 12 - A.loin(x, y))); if (!mieux || e < mieux.e) mieux = { x, y, e, z: Math.max(...h, A.sol(x, y)) }; } return mieux; }
const montagne = {
  relief: (x, y, d) => { const bord = Math.max(Math.abs(x - 32), Math.abs(y - 32)), loin = Math.max(0, (bord - 27) / 7), pic = Math.max(0, bosses(x * 1.3, y * 1.3)); const coeur = 5.2 * Math.exp(-((x - 37) ** 2 + (y - 33) ** 2) / 150); return 0.2 + coeur + pic * 0.8 + Math.min(1.6, loin) ** 1.5 * (4.2 + 3.4 * Math.abs(vague(x, y, 0.33, 0.29, 2))) * (d > 5 ? 1 : 0.4); },
  teinte: (z, pente, r) => (pente > 1.05 ? nuance(['#8f98a8', '#7f8999', '#9aa3b2'], r) : pente > 0.72 ? nuance(['#dfe8f3', '#c9d4e2'], r) : nuance(['#ffffff', '#f6faff', '#eef5fc', '#ffffff'], r)),
  monter(A) {
    const { parts, rnd, anims, P, sol } = A; accueil(A, '#dc2626');
    for (const s of [0.07, 0.25, 0.68, 0.95]) fanions(A, s * P.len, ['#dc2626', '#ffffff', '#2563eb']);
    tunnel(A, P.len * 0.375, P.len * 0.455, ['#8a93a3', '#98a1b0', '#7d8696'], '#ffffff', ['#5b6472', '#727c8b'], '#fde68a');
    gommes(A, '#6b7482'); virages(A); foule(A, 13); pancartes(A, 6, '#b91c1c', '#8d6b4a');
    touffes(A, 90, (x, y, z, r) => { const k = 0.14 + r() * 0.22, p = makeBlobPart(x, y, z, k * 1.5, k * 1.2, k * 0.7, 8, 4, '#ffffff'); return [p]; }); touffes(A, 46, (x, y, z, r) => sapin(x, y, z, 0.5 + r() * 0.5, true)); touffes(A, 40, herbe(['#8a9a6b', '#a59a73']));
    /* un lac gelé et ses patineurs, le village autour de son église, des skieurs */
    const lac = plat(A, 3.1), place = plat(A, 2), pris = [[lac, 4], [place, 3]], libre = (x, y) => pris.every(([q, d]) => !q || Math.hypot(q.x - x, q.y - y) > d);
    if (lac) { const F = []; for (const [k, c, dz] of [[3.5, '#ffffff', 0], [3.1, '#a9d6ee', 0.03], [2.3, '#bfe3f5', 0.045]]) F.push({ verts: Array.from({ length: 26 }, (_, i) => { const a = i / 26 * TAU, r = k * (1 + 0.07 * Math.sin(a * 3 + 1)); return [lac.x + Math.cos(a) * r, lac.y + Math.sin(a) * r, lac.z + 0.05 + dz]; }), color: c, noEdge: true, kind: 2, n: [0, 0, 1] }); parts.push(makeCylPart(lac.x, lac.y, lac.z - 1.6, 3.45, 1.64, 26, '#f1f6fc', '#ffffff', { smooth: true }), { faces: F });
      const G = ['#ef4444', '#2563eb', '#f59e0b', '#22c55e', '#ec4899', '#7c3aed'].map(c => mobile(glisseur(c))); anims.push((I, t) => G.forEach((g, i) => { const a = (i % 2 ? 1 : -1) * t * (0.35 + 0.06 * i) + i * 1.3, r = 0.8 + i * 0.36; g.push(I, M4.mul(M4.T(lac.x + Math.cos(a) * r, lac.y + Math.sin(a) * r, lac.z + 0.1), M4.RZ(a + (i % 2 ? 1 : -1) * Math.PI / 2), M4.RX(0.18 * Math.sin(t * 3 + i)), M4.S(1.35))); })); }
    if (place) parts.push(...eglise(place.x, place.y, place.z - 0.2, 0.6));
    { const L = []; for (let k = 0; L.length < 7 && k < 900; k++) { const x = 4 + rnd() * 56, y = 4 + rnd() * 56, e = 0.5, gx = sol(x + e, y) - sol(x - e, y), gy = sol(x, y + e) - sol(x, y - e), g = Math.hypot(gx, gy); if (g < 0.45 || g > 1.3) continue; const pts = [[x, y]]; let [a, b] = [x, y]; for (let i = 0; i < 26; i++) { const u = sol(a + e, b) - sol(a - e, b), v = sol(a, b + e) - sol(a, b - e), n = Math.hypot(u, v); if (n < 0.16 || A.loin(a, b) < P.w + A.BORD + 0.9) break; a -= u / n * 0.45; b -= v / n * 0.45; pts.push([a, b]); } if (pts.length > 13) L.push(pts); }
      const G = L.map((_, i) => mobile(glisseur(['#ef4444', '#facc15', '#22d3ee', '#a3e635', '#f472b6'][i % 5], true))); anims.push((I, t) => L.forEach((q, i) => { const u = ((t * 2.2 + i * 7) % (q.length + 5)), k = Math.floor(u), f = u - k; if (k >= q.length - 1) return; const x = q[k][0] + (q[k + 1][0] - q[k][0]) * f, y = q[k][1] + (q[k + 1][1] - q[k][1]) * f, c = Math.sin(t * 2.6 + i), a = Math.atan2(q[k + 1][1] - q[k][1], q[k + 1][0] - q[k][0]); G[i].push(I, M4.mul(M4.T(x - Math.sin(a) * c * 0.35, y + Math.cos(a) * c * 0.35, sol(x, y) + 0.06), M4.RZ(a + 0.5 * Math.cos(t * 2.6 + i)), M4.RY(0.3), M4.S(1.3))); })); }
    montgolfieres(A, [[12, 14, 15, ['#dc2626', '#fef3c7']], [54, 40, 18, ['#2563eb', '#fbbf24']]]);
    A.semer(190, 0.55, (x, y, z) => parts.push(...sapin(x, y, z, 1.5 + rnd() * 1.5, true)), libre, 1.1);
    A.semer(13, 1.4, (x, y, z) => parts.push(...chalet(x, y, z, rnd() * TAU)), (x, y) => libre(x, y) && Math.abs(sol(x + 1, y) - sol(x - 1, y)) < 0.8 && Math.abs(sol(x, y + 1) - sol(x, y - 1)) < 0.8, 4.5);
    A.semer(14, 0.35, (x, y, z) => parts.push(...bonhomme(x, y, z - 0.05, rnd() * TAU)), libre, 3);
    A.semer(34, 0.3, (x, y, z) => parts.push(...rocher(x, y, z, 0.3 + rnd() * 0.6, ['#8a93a3', '#a3abb8'][Math.floor(rnd() * 2)], rnd() * 6)), libre);
    nuages(A, 9, 17, 64);
    /* le téléphérique : deux pylônes, un câble, trois cabines qui vont et viennent */
    const a = [8, 30], b = [57, 55], za = sol(...a) + 7, zb = sol(...b) + 7, C = ['#ef4444', '#facc15', '#38bdf8'].map(c => mobile([makeBoxPart(-0.55, -0.35, -1.25, 1.1, 0.7, 0.75, c, c, { includeBottom: true }), makeBoxPart(-0.57, -0.3, -1, 1.14, 0.6, 0.35, '#dbeafe', '#dbeafe'), makeBoxPart(-0.45, -0.37, -1, 0.9, 0.74, 0.35, '#dbeafe', '#dbeafe'), makeRodPart([0, 0, -0.5], [0, 0, 0], 0.03, '#475569')]));
    for (const [q, z] of [[a, za], [b, zb]]) parts.push(makeCylPart(q[0], q[1], z - 7.6, 0.22, 7.6, 10, '#94a3b8', '#94a3b8', { smooth: true }), makeBoxPart(q[0] - 0.7, q[1] - 0.12, z - 0.1, 1.4, 0.24, 0.16, '#475569', '#475569')); parts.push(makeRodPart([...a, za], [...b, zb], 0.025, '#334155'));
    anims.push((I, t) => C.forEach((c, i) => { const u = 0.5 - 0.5 * Math.cos(t * 0.07 + i * 2.1); c.push(I, M4.mul(M4.T(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, za + (zb - za) * u), M4.RZ(Math.atan2(b[1] - a[1], b[0] - a[0])), M4.RY(0.05 * Math.sin(t + i)))); }));
    /* la neige tombe autour de la caméra */
    anims.push((I, t, cam) => { for (let i = 0; i < 90; i++) { const u = (i * 0.618) % 1, v = (i * 0.414) % 1, x = cam[0] + ((u * 14 + t * 0.4 + i) % 14) - 7, y = cam[1] + ((v * 14 + i * 1.3) % 14) - 7, z = cam[2] + 4 - ((t * 1.3 + i * 0.37) % 6); boite(I, x, y, z, 0, 0.035, 0.035, 0.035, [1, 1, 1, 0.9], { alpha: true, flat: true }); } });
  }
};

/* ---------- Géomé-Ville, la nuit ---------- */
function tour(rnd, l, p, h, col, neon) {
  const out = [makeBoxPart(-l / 2, -p / 2, 0, l, p, h, col, '#1e293b')], F = [], nz = Math.floor(h / 0.55), e = 0.012;
  for (const [u, W, D] of [[0, l, p], [1, p, l]]) for (const g of [1, -1]) { const nx = Math.max(2, Math.floor(W / 0.5)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (rnd() < 0.34) continue; const a = -W / 2 + (i + 0.22) * W / nx, b = a + 0.56 * W / nx, z = 0.25 + j * 0.55, k = g * (D / 2 + e), v = u ? [[k, a, z], [k, b, z], [k, b, z + 0.32], [k, a, z + 0.32]] : [[b, k, z], [a, k, z], [a, k, z + 0.32], [b, k, z + 0.32]]; F.push({ verts: g > 0 ? v : v.reverse(), color: ['#fde68a', '#fef08a', '#bae6fd'][Math.floor(rnd() * 3)], kind: rnd() < 0.8 ? 3 : 4, noEdge: true }); } }
  out.push({ faces: F }); if (neon) out.push(...sorte(4, makeBoxPart(-l / 2 - 0.05, -p / 2 - 0.05, h, l + 0.1, p + 0.1, 0.1, neon, neon), ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => makeBoxPart(a * l / 2 - 0.035, b * p / 2 - 0.035, 0, 0.07, 0.07, h, neon, neon))));
  if (h > 7) out.push(makeRodPart([0, 0, h], [0, 0, h + 1.8], 0.05, '#94a3b8'), ...sorte(5, makeBallPart(0, 0, h + 1.9, 0.13, 8, 5, '#ef4444')));
  return out;
}
const NEONS = ['#ec4899', '#22d3ee', '#a78bfa', '#fbbf24', '#34d399'];
/* la grande roue : ses rayons brillent, ses nacelles restent droites */
const roue = (r, cols, n = 12) => { const out = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU, p = [Math.cos(a) * r, 0, Math.sin(a) * r], q = [Math.cos(b) * r, 0, Math.sin(b) * r]; out.push(makeRodPart([0, 0, 0], p, 0.05, cols[i % cols.length]), makeRodPart(p, q, 0.08, cols[(i + 1) % cols.length]), makeRodPart(p.map(v => v * 0.6), q.map(v => v * 0.6), 0.04, cols[i % cols.length])); } return sorte(4, ...out); };
/* le métro aérien : son rail fait le tour de la ville, sur des piles ; le tram y tourne, toutes vitres allumées */
const RAIL = 26.6, HAUT = 4.7;
function metro(A) {
  const { parts, anims, loin, P } = A; parts.push(makeRingPart(32, 32, RAIL - 0.42, RAIL + 0.42, HAUT, 0.16, ['#64748b'], '#475569', 72), ...sorte(4, makeRingPart(32, 32, RAIL + 0.42, RAIL + 0.47, HAUT + 0.02, 0.1, ['#22d3ee'], '#22d3ee', 72), makeRingPart(32, 32, RAIL - 0.47, RAIL - 0.42, HAUT + 0.02, 0.1, ['#ec4899'], '#ec4899', 72)));
  for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, x = 32 + Math.cos(a) * RAIL, y = 32 + Math.sin(a) * RAIL; if (loin(x, y) > P.w + 1.5) parts.push(makeCylPart(x, y, -0.4, 0.16, HAUT + 0.4, 9, '#64748b', '#64748b', { smooth: true }), makeBoxPart(x - 0.4, y - 0.4, HAUT - 0.2, 0.8, 0.8, 0.2, '#475569', '#475569', { includeBottom: true })); }
  const V = mobile([makeBoxPart(-0.95, -0.3, 0.1, 1.9, 0.6, 0.62, '#e2e8f0', '#94a3b8', { includeBottom: true }), ...sorte(4, makeBoxPart(-0.88, -0.315, 0.36, 1.76, 0.63, 0.22, '#fde68a', '#fde68a', { includeBottom: true }), makeBoxPart(-0.96, -0.305, 0.14, 1.92, 0.61, 0.05, '#ec4899', '#ec4899', { includeBottom: true }))]);
  anims.push((I, t) => { for (const s of [0, Math.PI]) for (let k = 0; k < 4; k++) { const a = t * 0.13 + s - k * 0.076; V.push(I, M4.mul(M4.T(32 + Math.cos(a) * RAIL, 32 + Math.sin(a) * RAIL, HAUT + 0.12), M4.RZ(a + Math.PI / 2))); } });
}
/* des projecteurs qui balaient le ciel */
function projecteurs(A, L) {
  const F = [], n = 10, R = 1.9, H = 26; for (let i = 0; i < n; i++) { const a = i / n * TAU, b = (i + 1) / n * TAU; F.push({ verts: [[0.12 * Math.cos(a), 0.12 * Math.sin(a), 0], [0.12 * Math.cos(b), 0.12 * Math.sin(b), 0], [R * Math.cos(b), R * Math.sin(b), H], [R * Math.cos(a), R * Math.sin(a), H]], color: '#e0f2fe', noEdge: true, kind: 5 }); }
  const m = mobile([{ faces: F }]); A.anims.push((I, t) => L.forEach(([x, y, z], i) => m.push(I, M4.mul(M4.T(x, y, z), M4.RX(0.5 * Math.sin(t * 0.33 + i * 2)), M4.RY(0.5 * Math.cos(t * 0.27 + i * 1.4))), { tint: [1, 1, 1, 0.1], alpha: true, flat: true })));
}
const ville = {
  relief: () => -0.25, teinte: (z, pente, r) => nuance(['#39435a', '#3d475f', '#353f55'], r),
  monter(A) {
    const { parts, rnd, anims, P, loin } = A; accueil(A, '#7c3aed');
    for (const s of [0.05, 0.22, 0.5, 0.82]) fanions(A, s * P.len, NEONS, 4);
    A.semer(98, 1.0, (x, y) => { const l = 1.5 + rnd() * 1.5, p = 1.5 + rnd() * 1.5, c = Math.hypot(x - 32, y - 32), h = (c > 30 ? 6 : 2.5) + rnd() * (c > 30 ? 9 : 5); parts.push(...placeParts(tour(rnd, l, p, h, ['#3f4a63', '#4a4668', '#38506b', '#54405f'][Math.floor(rnd() * 4)], rnd() < 0.45 ? NEONS[Math.floor(rnd() * 5)] : null), x, y, 0, 1, -0.3)); }, (x, y) => loin(x, y) > P.w + 3 && Math.hypot(x - 44, y - 20) > 6 && Math.abs(Math.hypot(x - 32, y - 32) - RAIL) > 2.1, 3.5);
    gommes(A, '#3b4458'); virages(A, { pneus: ['#22d3ee', '#1e293b'], fond: '#1e1b4b', trait: '#22d3ee', neon: true }); foule(A, 17); pancartes(A, 7, '#7c3aed', '#1e293b'); metro(A); projecteurs(A, [[10, 12, 0], [56, 40, 0], [26, 44, 0]]);
    /* des voitures garées, et des arbres où l'on a pendu des lampions */
    A.semer(26, 0.9, (x, y, z, i) => parts.push(...placeParts([makeParkedCar(0, 0, 0, 0, ['#ef4444', '#facc15', '#38bdf8', '#f8fafc', '#a78bfa', '#34d399'][i % 6])], x, y, Math.floor(rnd() * 4) * Math.PI / 2, 1.5, z)), (x, y) => loin(x, y) < P.w + 3.1, 2.4);
    A.semer(34, 0.75, (x, y, z) => { parts.push(...placeParts([makeTreeStd(0, 0, 0, 'round', ['#3f8f6a', '#4a7f8f', '#5a8f5a'][Math.floor(rnd() * 3)])], x, y, 0, 1.5, z - 0.05), ...sorte(4, ...Array.from({ length: 7 }, (_, k) => { const a = k / 7 * TAU; return makeBallPart(x + Math.cos(a) * 0.42, y + Math.sin(a) * 0.42, z + 0.72 + 0.2 * Math.sin(k * 2.3), 0.05, 6, 4, NEONS[k % 5]); }))); }, (x, y) => loin(x, y) < P.w + 3.4, 2);
    /* des réverbères le long de la piste */
    for (let s = 6; s < P.len - 4; s += 7.4) { const g = Math.round(s / 7.4) % 2 ? 1 : -1, d = P.w + 1.25; A.poser([makeCylPart(0, 0, -0.5, 0.045, 2.7, 8, '#475569', '#475569', { smooth: true }), makeRodPart([0, 0, 2.2], [0, -g * 0.75, 2.4], 0.035, '#475569'), ...sorte(5, makeBoxPart(-0.12, -g * 0.75 - 0.1, 2.33, 0.24, 0.2, 0.07, '#fff3c4', '#fff3c4'))], s, g * d);
      for (const [r, a] of [[1.25, 0.13], [0.8, 0.15]]) A.plaquer([{ verts: Array.from({ length: 18 }, (_, k) => [Math.cos(k / 18 * TAU) * r * 1.2, Math.sin(k / 18 * TAU) * r, 0.018]), color: '#fff3c4', alpha: a, kind: 4, noEdge: true }], s, g * (P.w - 0.5)); }   /* la flaque de lumière, sur la route */
    parts.push(...sorte(5, makeBallPart(-12, 74, 34, 4, 18, 12, '#fef9c3')));
    { const F = [], q = (x, y, z, k) => F.push({ verts: [[x - k, y, z], [x + k, y, z], [x, y, z + 1.6 * k]], color: '#ffffff', kind: 5, noEdge: true }, { verts: [[x, y - k, z], [x, y + k, z], [x, y, z + 1.6 * k]], color: '#ffffff', kind: 5, noEdge: true }); for (let i = 0; i < 170; i++) { const a = rnd() * TAU, h = 0.25 + rnd() * 1.1; q(32 + Math.cos(a) * 58 * Math.cos(h), 32 + Math.sin(a) * 58 * Math.cos(h), 58 * Math.sin(h), 0.09 + rnd() * 0.13); } parts.push({ faces: F }); }
    const c = [44, 20], r = 4.4, R = mobile(roue(r, NEONS)), N = NEONS.map(col => mobile([makeBoxPart(-0.32, -0.32, -0.75, 0.64, 0.64, 0.45, col, col, { includeBottom: true }), makeBoxPart(-0.34, -0.34, -0.1, 0.68, 0.68, 0.08, '#f8fafc', '#f8fafc'), makeRodPart([0, 0, -0.3], [0, 0, 0], 0.03, '#e2e8f0')]));
    for (const g of [1, -1]) for (const k of [1, -1]) parts.push(makeRodPart([c[0] + g * 2, c[1] + k * 0.75, -0.3], [c[0], c[1] + k * 0.45, r + 0.6], 0.1, '#94a3b8'));
    anims.push((I, t) => { const a = t * 0.22; R.push(I, M4.mul(M4.T(c[0], c[1], r + 0.6), M4.RY(a))); for (let i = 0; i < 12; i++) { const b = i / 12 * TAU - a; N[i % 5].push(I, M4.T(c[0] + Math.cos(b) * r, c[1], r + 0.6 + Math.sin(b) * r)); } });
    feux(A, [[20, 28], [40, 45], [32, 60], [6, 32]], 9);
  }
};
/* un feu d'artifice : des bouquets qui montent, s'ouvrent et retombent, l'un après l'autre */
function feux(A, lieux, haut) {
  A.anims.push((I, t) => lieux.forEach(([x, y], k) => { const T = 3.4, u = (t / T + k * 0.27) % 1, n = Math.floor(t / T + k * 0.27), col = tintOf(NEONS[(n + k) % 5]), z = haut + (n * 1.7 + k) % 3; if (u < 0.3) { boite(I, x, y, z * u / 0.3, 0, 0.08, 0.08, 0.35, [1, 0.9, 0.6, 1], { alpha: true, flat: true }); return; }
    const v = (u - 0.3) / 0.7, r = 3.1 * (1 - (1 - v) ** 3); for (let i = 0; i < 26; i++) { const a = i * 2.4, b = Math.acos(1 - 2 * (i + 0.5) / 26); boite(I, x + Math.cos(a) * Math.sin(b) * r, y + Math.sin(a) * Math.sin(b) * r, z + Math.cos(b) * r - v * v * 1.4, a, 0.13 * (1.2 - v), 0.13 * (1.2 - v), 0.13 * (1.2 - v), [col[0], col[1], col[2], 1 - v * v], { alpha: true, flat: true }); } }));
}

/* ---------- Le Volcan ---------- */
const arbreMort = (x, y, z, h, a) => { const T = (p, q, r) => makeRodPart(p, q, r, '#3a2a2c', { sides: 5 }); return placeParts([T([0, 0, -0.1], [0.05, 0, h * 0.55], 0.07), T([0.05, 0, h * 0.5], [-0.12, 0.1, h], 0.04), T([0.04, 0, h * 0.42], [0.36, -0.12, h * 0.8], 0.035), T([0.04, 0, h * 0.34], [-0.3, -0.15, h * 0.62], 0.03)], x, y, a, 1, z); };
const colonne = (x, y, z, h, a) => placeParts([makeBoxPart(-0.32, -0.32, -0.2, 0.64, 0.64, 0.34, '#8a7a72', '#9a8a80'), makeCylPart(0, 0, 0.14, 0.22, h, 10, '#a39488', '#b8a99c', { smooth: true }), ...[0.4, 0.8].filter(k => k < h).map(k => makeCylPart(0, 0, 0.14 + k, 0.235, 0.05, 10, '#8a7a72', '#8a7a72', { smooth: true })), makeRotZBox(0.04, 0.02, 0.14 + h, 0.5, 0.46, 0.12, 0.3, '#8a7a72', '#9a8a80')], x, y, a, 1.1, z);
/* un squelette de dinosaure : l'échine, les côtes, le crâne */
const squelette = (x, y, z, a) => { const os = (p, q, r = 0.05) => makeRodPart(p, q, r, '#e7dcc4', { sides: 6 }), out = [], X = k => [-2.3 + k * 0.42, 0, 0.75 + 0.55 * Math.sin(k / 11 * Math.PI)]; for (let k = 0; k < 11; k++) { out.push(os(X(k), X(k + 1), 0.075)); if (k > 2 && k < 9) for (const g of [1, -1]) { const [u, , w] = X(k), r = 0.62 - Math.abs(k - 5.5) * 0.07; out.push(os([u, 0, w], [u, g * r, w - 0.25], 0.04), os([u, g * r, w - 0.25], [u + 0.05, g * r * 0.75, 0.05], 0.035)); } } const [u, , w] = X(11); out.push(os([u, 0, w], [u + 0.35, 0, w + 0.35], 0.08), makeBlobPart(u + 0.7, 0, w + 0.4, 0.42, 0.2, 0.2, 9, 5, '#efe5cf'), makeBlobPart(u + 0.95, 0, w + 0.2, 0.28, 0.14, 0.07, 8, 4, '#e7dcc4'), ...[1, -1].map(g => makeBallPart(u + 0.72, g * 0.16, w + 0.47, 0.06, 7, 4, '#2a1f22'))); return placeParts(out, x, y, a, 1.35, z); };
const volcan = {
  relief: (x, y, d) => { const r = Math.hypot(x - 32, y - 32), cone = 11.5 * Math.max(0, 1 - r / 17) ** 1.35, cratere = r < 3.4 ? -(3.4 - r) * 0.9 : 0, a = Math.atan2(y - 32, x - 32), coulee = r > 5 ? Math.max(0, 1 - Math.abs(((a * 5 / TAU + 10.13) % 1) - 0.5) * 9) : 0, bord = Math.max(0, (r - 31) / 7);
    return Math.min(9.2, 0.55 + cone) + cratere + 0.55 * Math.max(0, bosses(x, y)) - coulee * (r > 13 ? 2.6 : 0.5) + Math.min(1.4, bord) ** 1.4 * (3 + 3 * Math.abs(vague(x, y, 0.31, 0.27, 1))) * (d > 5 ? 1 : 0.3); },
  teinte: (z, pente, r, x, y) => { const R = Math.hypot(x - 32, y - 32), a = Math.atan2(y - 32, x - 32), c = Math.abs(((a * 5 / TAU + 10.13) % 1) - 0.5); if (R < 14.5 && R > 3 && c < 0.045 + 0.02 * r) return { ...nuance(['#ff7a18', '#ff9d2e', '#ff5a0a'], r), kind: 4 }; if (R < 2.6) return { color: '#ffb02e', kind: 4 }; return z < 0.05 ? { color: '#6b2a1f' } : pente > 0.9 ? nuance(['#3a2e35', '#44363d'], r) : nuance(['#54454c', '#4b3d44', '#5d4c52'], r); },
  monter(A) {
    const { parts, rnd, anims, P, sol, loin } = A; parts.push(eau(-0.1)); accueil(A, '#f97316');
    for (const s of [0.09, 0.56, 0.93]) fanions(A, s * P.len, ['#f97316', '#fde047', '#dc2626'], 4);
    tunnel(A, P.len * 0.195, P.len * 0.25, ['#4b3d44', '#5d4c52', '#40343a'], '#5d4c52', ['#3a2e35', '#4a3b42'], '#ffb02e');
    for (const u of [0.43, 0.79]) tunnel(A, P.len * u, P.len * u + 1.8, ['#4b3d44', '#5d4c52', '#40343a'], '#6b585e', ['#3a2e35', '#4a3b42'], '#ffb02e');   /* deux arches de pierre */
    gommes(A, '#463d43'); virages(A, { pneus: ['#facc15', '#292026'], fond: '#facc15', trait: '#292026' }); foule(A, 9); pancartes(A, 6, '#9a3412', '#3b3036');
    touffes(A, 60, herbe(['#7a5a3a', '#8f6a3f', '#5f4634']), (x, y, z) => z > 0); touffes(A, 40, (x, y, z, r) => sorte(4, ...herbe(['#ff9d2e', '#ffc24a', '#ff6a1a'])(x, y, z, r)), (x, y, z) => z > 0);
    A.semer(15, 0.6, (x, y, z) => parts.push(...colonne(x, y, z, 0.5 + rnd() * 1.5, rnd() * TAU)), (x, y) => sol(x, y) > 0.2 && sol(x, y) < 2.6, 2.4);
    { let n = 0; A.semer(3, 1.7, (x, y, z) => parts.push(...squelette(x, y, z, n++ * 2.1 + 0.5)), (x, y) => sol(x, y) > 0.2 && Math.abs(sol(x + 1.6, y) - sol(x - 1.6, y)) < 0.7 && Math.abs(sol(x, y + 1.6) - sol(x, y - 1.6)) < 0.7 && A.loin(x, y) < 7, 9); }
    /* des ptérodactyles, et la vapeur qui sort du sol */
    { const bete = (I, x, y, z, a, b) => { boite(I, x, y, z, a, 0.7, 0.16, 0.14, [0.42, 0.18, 0.2, 1]); boite(I, x + Math.cos(a) * 0.5, y + Math.sin(a) * 0.5, z + 0.07, a, 0.5, 0.09, 0.09, [0.62, 0.3, 0.2, 1]); for (const g of [1, -1]) { const M = M4.mul(M4.T(x, y, z), M4.RZ(a), M4.RX(g * b)); I.push({ mesh: MESH.cube, M: M4.mul(M, M4.T(0.05, g * 0.5, 0), M4.S(0.42, 0.9, 0.03)), tint: [0.55, 0.25, 0.22, 1], noLine: true, air: true }, { mesh: MESH.cube, M: M4.mul(M, M4.T(0.02, g * 0.95, 0), M4.RX(-g * b * 0.7), M4.T(0, g * 0.42, 0), M4.S(0.26, 0.85, 0.025)), tint: [0.48, 0.2, 0.19, 1], noLine: true, air: true }); } }; anims.push((I, t) => { for (let i = 0; i < 6; i++) { const a = t * 0.16 + i * 1.05, r = 12 + (i % 3) * 7; bete(I, 32 + Math.cos(a) * r, 32 + Math.sin(a) * r, 8 + (i % 4) * 1.2 + Math.sin(t * 0.8 + i), a + Math.PI / 2, 0.5 * Math.sin(t * 3 + i * 2)); } }); }
    { const L = []; for (let k = 0; L.length < 9 && k < 400; k++) { const x = 6 + rnd() * 52, y = 6 + rnd() * 52, d = loin(x, y); if (d > P.w + 1.7 && d < P.w + 4 && sol(x, y) > 0.1) L.push([x, y, sol(x, y)]); } anims.push((I, t) => L.forEach(([x, y, z], i) => { const vif = Math.max(0, Math.sin(t * 0.5 + i * 1.9)); for (let k = 0; k < 6; k++) { const u = (t * 0.55 + k / 6) % 1; boite(I, x + 0.12 * Math.sin(k * 5 + t), y, z + u * 2.4 * (0.5 + 0.5 * vif), k + t, 0.16 + u * 0.6, 0.16 + u * 0.6, 0.16 + u * 0.5, [0.95, 0.86, 0.82, 0.34 * (1 - u) * vif], { alpha: true, flat: true }); } })); }
    A.semer(60, 0.5, (x, y, z) => parts.push(...arbreMort(x, y, z, 1 + rnd() * 1.2, rnd() * TAU)), (x, y) => sol(x, y) > 0.2);
    A.semer(90, 0.3, (x, y, z) => parts.push(...rocher(x, y, z, 0.25 + rnd() * 0.8, ['#4a3b42', '#5d4c52', '#362a30'][Math.floor(rnd() * 3)], rnd() * 6)), (x, y) => sol(x, y) > 0);
    A.semer(26, 0.4, (x, y, z) => { const h = 0.6 + rnd() * 1.3; for (let k = 0; k < 5; k++) { const a = k * 1.3, r = k ? 0.22 : 0; parts.push(...sorte(4, makeConePart(x + Math.cos(a) * r, y + Math.sin(a) * r, z - 0.1, 0.12, h * (k ? 0.45 + rnd() * 0.3 : 1), 5, k % 2 ? '#ff9d2e' : '#ffc24a'))); } }, (x, y) => sol(x, y) > 0.2, 2.5);
    /* la fumée du cratère, et les bombes de lave */
    const zc = sol(32, 32) + 0.6; anims.push((I, t) => { for (let i = 0; i < 22; i++) { const u = (t * 0.1 + i / 22) % 1, a = i * 2.4 + t * 0.2, r = 0.8 + u * 4.5; boite(I, 32 + Math.cos(a) * r * 0.6 + u * u * 7, 32 + Math.sin(a) * r * 0.6, zc + u * 11, a, 1 + u * 3, 1 + u * 3, 0.9 + u * 2.4, [0.24 - u * 0.02, 0.15, 0.19, 0.5 * (1 - u) * Math.min(1, u * 8)], { alpha: true, flat: true }); }
      for (let i = 0; i < 9; i++) { const T = 3.1, u = ((t + i * 1.37) / T) % 1, n = Math.floor((t + i * 1.37) / T), a = (n * 2.4 + i * 1.9) % TAU, d = u * (6 + (n * 3 + i) % 6), z = zc + u * 13 - u * u * 21; if (z > -0.3) { boite(I, 32 + Math.cos(a) * d, 32 + Math.sin(a) * d, z, a + u * 9, 0.4, 0.4, 0.4, [1, 0.62, 0.14, 1], { flat: true }); boite(I, 32 + Math.cos(a) * d * 0.94, 32 + Math.sin(a) * d * 0.94, z + 0.1, a, 0.7, 0.7, 0.7, [1, 0.35, 0.05, 0.4], { alpha: true, flat: true }); } } });
    /* des braises montent partout */
    anims.push((I, t, cam) => { for (let i = 0; i < 46; i++) { const u = (i * 0.618) % 1, v = (i * 0.414) % 1; boite(I, cam[0] + ((u * 16 + t * 0.5 + i) % 16) - 8, cam[1] + ((v * 16 + i * 1.7) % 16) - 8, cam[2] - 1.5 + ((t * 0.9 + i * 0.43) % 5), t + i, 0.04, 0.04, 0.04, [1, 0.65, 0.2, 0.9], { alpha: true, flat: true }); } });
  }
};

/* ---------- L'Anneau de Néopolis ---------- */
const fleche = (rnd, h, col) => { const out = [makeCylPart(0, 0, -6, 1.5, 6, 14, '#4c3f8f', '#6d5fc0', { smooth: true }), makeConePart(0, 0, -9, 0.01, 3, 6, '#4c3f8f')]; for (let k = 0; k < 5; k++) { const r = 1.15 - k * 0.2, z = k * h / 5; out.push(makeCylPart(0, 0, z, r, h / 5 - 0.12, 16, k % 2 ? '#8b7fe0' : '#a99cf5', '#e0e7ff', { smooth: true }), ...sorte(4, makeCylPart(0, 0, z + h / 5 - 0.12, r + 0.07, 0.12, 16, col, col, { smooth: true }))); } out.push(...sorte(4, makeConePart(0, 0, h, 0.3, h * 0.22, 10, col))); return out; };
/* une île volante : la roche dessous, l'herbe dessus, un arbre, une maison, et l'eau qui tombe dans le vide */
const ile = (rnd, c) => { const out = [makeCylPart(0, 0, -0.35, 1.7, 0.35, 14, '#7a62b8', '#7ed6a5', { smooth: true })], T = ['#8f78cf', '#7a62b8', '#6a53a6']; for (let k = 0; k < 7; k++) { const a = k / 7 * TAU, r = k ? 0.85 : 0, h = k ? 1 + rnd() * 1.2 : 2.6, p = makeConePart(0, 0, 0, k ? 0.62 : 1.15, h, 7, T[k % 3], { closeBottom: false }); out.push({ faces: p.faces.map(f => ({ ...f, n: null, verts: f.verts.map(v => [v[0] + Math.cos(a) * r, v[1] + Math.sin(a) * r, -0.3 - v[2]]).reverse() })) }); }
  for (const [x, y, k] of [[-0.8, 0.5, 1], [-0.3, 0.95, 0.75], [0.9, 0.55, 0.85]]) out.push(makeCylPart(x, y, 0, 0.07, 0.45 * k, 6, '#8a5a6f', '#8a5a6f'), makeBlobPart(x, y, 0.75 * k, 0.4 * k, 0.4 * k, 0.42 * k, 8, 5, ['#f9a8d4', '#a7f3d0', '#fcd34d'][Math.floor(rnd() * 3)]));
  out.push(makeCylPart(0.15, -0.45, 0, 0.36, 0.5, 12, '#f5f3ff', '#f5f3ff', { smooth: true }), makeConePart(0.15, -0.45, 0.5, 0.48, 0.55, 12, c), ...sorte(4, makeBoxPart(0.08, -0.83, 0.16, 0.14, 0.03, 0.22, '#fde68a', '#fde68a')));
  out.push({ faces: [{ verts: [[1.1, -0.62, 0.015], [1.72, -0.7, 0.015], [1.72, -0.3, 0.015], [1.1, -0.28, 0.015]], color: '#67e8f9', kind: 4, noEdge: true }, { verts: [[1.72, -0.7, 0], [1.72, -0.3, 0], [1.86, -0.36, -4], [1.86, -0.64, -4]], color: '#a5f3fc', alpha: 0.5, kind: 4, doubleSided: true, noEdge: true }] }); return out; };
/* une baleine qui nage dans le ciel */
const baleine = [makeBlobPart(0, 0, 0, 2.6, 0.95, 0.9, 16, 8, '#6d7fe0'), makeBlobPart(0.35, 0, -0.32, 2.2, 0.8, 0.66, 14, 6, '#e0e7ff'), makeBlobPart(-2.7, 0, 0.12, 0.9, 0.26, 0.24, 10, 5, '#6d7fe0'), ...[1, -1].flatMap(g => [makeBlobPart(-3.55, g * 0.55, 0.22, 0.32, 0.62, 0.08, 9, 4, '#5b6cd0'), makeBallPart(1.75, g * 0.72, 0.12, 0.1, 8, 5, '#1e1b4b'), makeBlobPart(0.55, g * 1.25, -0.4, 0.38, 0.75, 0.08, 9, 4, '#5b6cd0')]), ...sorte(4, ...[-1.2, -0.4, 0.4, 1.2].flatMap(k => [1, -1].map(g => makeBallPart(k, g * 0.62, 0.68, 0.06, 6, 4, '#a5f3fc'))))];
const neopolis = {
  monter(A) {
    const { parts, rnd, anims, P, loin } = A;
    for (const [s, g] of [[3.4, 1], [6.6, 1], [3.4, -1], [P.len - 3.2, 1]]) { A.poser([...tribune(rnd, 9, '#8b5cf6'), makeBlobPart(0, 0.7, -0.5, 1.9, 1.3, 0.55, 12, 5, '#6d5fc0')], s, g * (P.w + 2.3), 0, g > 0 ? 0 : Math.PI); }
    virages(A, { pneus: ['#a78bfa', '#f8fafc'], fond: '#312e81', trait: '#22d3ee', neon: true }); pancartes(A, 7, '#4f46e5', '#4c3f8f'); montgolfieres(A, [[16, 20, 14, ['#ec4899', '#fde047']], [48, 14, 17, ['#22d3ee', '#a78bfa']], [40, 50, 15, ['#34d399', '#f0abfc']]]);
    for (const u of [0.2, 0.36, 0.55, 0.71, 0.84]) { const s = u * P.len, g = Math.round(u * 100) % 2 ? 1 : -1, c = cadre(P, s), d = g * (P.w + 2.5); if (loin(c.x + c.nx * d, c.y + c.ny * d) > P.w + 1.6) A.poser([...tribune(rnd, 7, NEONS[Math.round(u * 50) % 5]), makeBlobPart(0, 0.7, -0.5, 1.6, 1.3, 0.55, 12, 5, '#6d5fc0')], s, d, 0, g > 0 ? 0 : Math.PI); }
    /* des îles volantes, et une baleine qui fait le tour */
    const I0 = []; A.semer(13, 2.2, (x, y) => { const z = 0.5 + rnd() * 5.5, k = 0.9 + rnd() * 0.7; I0.push([x, y]); parts.push(...placeParts(ile(rnd, NEONS[I0.length % 5]), x, y, rnd() * TAU, k, z)); }, (x, y) => loin(x, y) < P.w + 9, 5.5);
    { const B = mobile(baleine); anims.push((I, t) => { const a = -t * 0.05 + 1; B.push(I, M4.mul(M4.T(32 + Math.cos(a) * 21, 32 + Math.sin(a) * 21, 11.5 + 1.2 * Math.sin(t * 0.35)), M4.RZ(a - Math.PI / 2), M4.RY(-0.12 * Math.cos(t * 0.35)), M4.S(1.25))); }); }
    /* des anneaux de lumière que la piste traverse */
    for (let s = 11; s < P.len - 6; s += 14.5) { const n = 22, R = P.w + 1.75, col = NEONS[Math.round(s) % 5], out = []; for (let k = 0; k < n; k++) { const q = u => { const a = u / n * TAU; return [0, Math.cos(a) * R, 0.75 + Math.sin(a) * R]; }; out.push(makeRodPart(q(k), q(k + 1), 0.06, col, { sides: 6 })); } A.poser(sorte(4, ...out), s); }
    A.semer(34, 2.4, (x, y) => { const h = 3 + rnd() * 6; parts.push(...placeParts(fleche(rnd, h, NEONS[Math.floor(rnd() * 5)]), x, y, 0, 0.8 + rnd() * 0.7, rnd() * 3 - 1)); }, (x, y) => I0.every(q => Math.hypot(q[0] - x, q[1] - y) > 4.5), 5);
    for (let i = 0; i < 95; i++) { const a = rnd() * TAU, r = 6 + rnd() * 62, x = 32 + Math.cos(a) * r, y = 32 + Math.sin(a) * r, k = 2.2 + rnd() * 3.4; const p = makeBlobPart(x, y, -3.4 - rnd() * 1.6, k, k * 0.85, k * 0.36, 9, 4, ['#c9a9ef', '#b993e6', '#d8bdf5', '#a884dc'][i % 4]); p.faces.forEach(f => { f.noEdge = true; }); parts.push(p); }
    /* les planètes et les étoiles */
    parts.push(...sorte(5, makeBallPart(84, 70, 27, 8, 24, 16, '#ff9d7a', { band: '#ffc9a3' })), ...sorte(5, ...placeParts([makeRingPart(0, 0, 10.5, 13.5, 0, 0.2, ['#ffe3b8'], '#ffe3b8', 40)], 84, 70, 0, 1, 27)), ...sorte(5, makeBallPart(-22, 62, 30, 4.4, 20, 14, '#8be9fd')), ...sorte(5, makeBallPart(20, -34, 25, 3, 18, 12, '#f0abfc')));
    { const F = [], q = (x, y, z, k) => F.push({ verts: [[x - k, y, z], [x + k, y, z], [x, y, z + 1.6 * k]], color: '#ffffff', kind: 5, noEdge: true }, { verts: [[x, y - k, z], [x, y + k, z], [x, y, z + 1.6 * k]], color: '#ffffff', kind: 5, noEdge: true }); for (let i = 0; i < 260; i++) { const a = rnd() * TAU, h = 0.12 + rnd() * 1.25; q(32 + Math.cos(a) * 60 * Math.cos(h), 32 + Math.sin(a) * 60 * Math.cos(h), 60 * Math.sin(h), 0.09 + rnd() * 0.16); } parts.push({ faces: F }); }
    const V = NEONS.map(c => mobile([makeBlobPart(0, 0, 0, 0.75, 0.32, 0.2, 10, 5, '#f8fafc'), makeBlobPart(0.12, 0, 0.14, 0.32, 0.2, 0.17, 8, 4, '#1e1b4b'), ...sorte(4, makeCylHorizX(-0.72, 0.2, 0, 0.09, 0.2, 8, c, c), makeCylHorizX(-0.72, -0.2, 0, 0.09, 0.2, 8, c, c), makeBoxPart(-0.5, -0.5, -0.04, 0.4, 1, 0.05, c, c))]));
    anims.push((I, t) => { for (let i = 0; i < 12; i++) { const a = (i % 2 ? 1 : -1) * t * (0.09 + (i % 3) * 0.02) + i * 0.9, r = 12 + (i % 5) * 5; V[i % 5].push(I, M4.mul(M4.T(32 + Math.cos(a) * r, 32 + Math.sin(a) * r, 8.5 + (i % 4) * 1.6 + 0.3 * Math.sin(t + i)), M4.RZ(a + (i % 2 ? 1 : -1) * Math.PI / 2), M4.S(1.2))); } });
    /* des cristaux qui flottent en tournant */
    const K = NEONS.map(c => mobile(sorte(4, makePyramid(0, 0, 0, 0.3, 0.3, 0.55, c), ...[makePyramid(0, 0, 0, 0.3, 0.3, 0.55, c)].map(p => ({ faces: p.faces.map(f => ({ ...f, n: null, verts: f.verts.map(v => [v[0], v[1], -v[2]]).reverse() })) }))))), L = []; for (let k = 0; L.length < 26 && k < 900; k++) { const x = 4 + rnd() * 56, y = 4 + rnd() * 56, d = loin(x, y); if (d > P.w + 1.7 && d < P.w + 5) L.push([x, y, 1 + rnd() * 6]); }
    anims.push((I, t) => L.forEach(([x, y, z], i) => K[i % 5].push(I, M4.mul(M4.T(x, y, z + 0.25 * Math.sin(t * 1.5 + i)), M4.RZ(t + i)))));
    feux(A, [[32, 32], [58, 34], [22, 44]], 11);
  }
};

export const DECORS = { plage, montagne, ville, volcan, neopolis };
