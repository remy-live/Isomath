/* Le décor de chaque circuit. relief(x, y, d) : la hauteur du terrain (d : la distance à la piste) ; teinte(z, pente, r) : la couleur d'une facette ; monter(A) : tout ce qui se pose autour (A : kart/batir.js).
   A.anims reçoit des fonctions (I, t, dt) qui ajoutent ce qui bouge à chaque image. Sortes de faces utiles (kind, render/gl.js) : 3 une vitre allumée la nuit, 4 un néon, 5 une lumière lointaine que la brume ne cache pas. */
import { M4 } from '../core/math3d.js';
import { TAU, tintOf } from '../core/util.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylPart, makePyramid, makeRingPart, makeRodPart, makeRotZBox, makeThickGableRoof } from '../geom/primitives.js';
import { makeBeachSetup, makePalmTree } from '../geom/props.js';
import { cadre } from './piste.js';
import { MESH } from '../render/actors.js';
import { flattenParts, GLR, placeParts } from '../render/gl.js';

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
/* un maillage qu'on pose à chaque image, là où M le dit */
const mobile = parts => { let m = null; return { push: (I, M, o) => { m ||= GLR.mesh(parts); I.push({ mesh: m, M, air: true, ...o }); } }; };
const boite = (I, x, y, z, a, sx, sy, sz, rgba, o) => I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, z), M4.RZ(a), M4.S(sx, sy, sz)), tint: rgba, noLine: true, air: true, ...o });
const nuages = (A, n, z, r, col = '#ffffff', kind = 0) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + A.rnd() * 0.5, d = r * (0.8 + A.rnd() * 0.5), x = 32 + Math.cos(a) * d, y = 32 + Math.sin(a) * d, h = z + A.rnd() * 5, k = 1.2 + A.rnd() * 1.6; const parts = [[0, 0, 0, 1.7], [1.5, 0.3, -0.1, 1.2], [-1.5, -0.2, -0.15, 1.25], [0.4, 0.8, 0.5, 1.1]].map(q => makeBlobPart(x + q[0] * k, y + q[1] * k, h + q[2] * k, q[3] * k, q[3] * k * 0.8, q[3] * k * 0.55, 8, 5, col)); for (const p of parts) for (const f of p.faces) f.noEdge = true; A.parts.push(...sorte(kind, ...parts)); } };

/* ---------- Sable-d'Or ---------- */
const cabine = (x, y, z, a, col) => { const b = [makeBoxPart(-0.3, -0.35, 0, 0.6, 0.7, 0.75, '#fffbeb', '#fffbeb')]; for (let k = 0; k < 4; k += 1) if (k % 2 === 0) b.push(makeBoxPart(-0.31, -0.35 + k * 0.175, 0.01, 0.62, 0.175, 0.735, col, col)); b.push(...makeThickGableRoof(-0.3, -0.35, 0.75, 0.6, 0.7, 0.28, 0.06, 0.04, col, '#fffbeb').parts, makeBoxPart(0.3, -0.12, 0, 0.02, 0.24, 0.5, '#7c4a1e', '#7c4a1e')); return placeParts(b, x, y, a, 1, z); };
const phare = (x, y, z) => { const out = [makeCylPart(x, y, z - 0.6, 1.5, 1, 14, '#a8a29e', '#d6d3d1')]; for (let k = 0; k < 6; k++) out.push(makeCylPart(x, y, z + 0.4 + k * 0.85, 0.72 - k * 0.055, 0.85, 16, k % 2 ? '#ffffff' : '#dc2626', '#ffffff', { smooth: true })); out.push(makeCylPart(x, y, z + 5.5, 0.62, 0.1, 16, '#1e293b', '#334155', { smooth: true }), makeCylPart(x, y, z + 5.6, 0.3, 0.55, 10, '#fef08a', '#fef08a', { smooth: true }), makeConePart(x, y, z + 6.15, 0.46, 0.5, 12, '#dc2626')); return out; };
const voilier = col => [makeBlobPart(0, 0, 0.05, 0.75, 0.26, 0.2, 10, 4, '#ffffff'), makeBoxPart(-0.5, -0.17, 0.14, 0.9, 0.34, 0.05, '#b98149', '#d6a066'), makeRodPart([0.05, 0, 0.1], [0.05, 0, 1.7], 0.025, '#8a5a2f'), { faces: [{ verts: [[0.02, 0, 0.35], [0.02, 0, 1.65], [-0.62, 0.05, 0.38]], color: col, doubleSided: true }, { verts: [[0.09, 0, 0.35], [0.62, 0.03, 0.32], [0.09, 0, 1.5]], color: '#ffffff', doubleSided: true }] }];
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
const montagne = {
  relief: (x, y, d) => { const bord = Math.max(Math.abs(x - 32), Math.abs(y - 32)), loin = Math.max(0, (bord - 27) / 7), pic = Math.max(0, bosses(x * 1.3, y * 1.3)); const coeur = 5.2 * Math.exp(-((x - 37) ** 2 + (y - 33) ** 2) / 150); return 0.2 + coeur + pic * 0.8 + Math.min(1.6, loin) ** 1.5 * (4.2 + 3.4 * Math.abs(vague(x, y, 0.33, 0.29, 2))) * (d > 5 ? 1 : 0.4); },
  teinte: (z, pente, r) => (pente > 1.05 ? nuance(['#8f98a8', '#7f8999', '#9aa3b2'], r) : pente > 0.72 ? nuance(['#dfe8f3', '#c9d4e2'], r) : nuance(['#ffffff', '#f6faff', '#eef5fc', '#ffffff'], r)),
  monter(A) {
    const { parts, rnd, anims, P, sol } = A; accueil(A, '#dc2626');
    for (const s of [0.07, 0.25, 0.68, 0.95]) fanions(A, s * P.len, ['#dc2626', '#ffffff', '#2563eb']);
    tunnel(A, P.len * 0.375, P.len * 0.455, ['#8a93a3', '#98a1b0', '#7d8696'], '#ffffff', ['#5b6472', '#727c8b'], '#fde68a');
    A.semer(190, 0.55, (x, y, z) => parts.push(...sapin(x, y, z, 1.5 + rnd() * 1.5, true)), () => true, 1.1);
    A.semer(13, 1.4, (x, y, z) => parts.push(...chalet(x, y, z, rnd() * TAU)), (x, y) => Math.abs(sol(x + 1, y) - sol(x - 1, y)) < 0.8 && Math.abs(sol(x, y + 1) - sol(x, y - 1)) < 0.8, 4.5);
    A.semer(14, 0.35, (x, y, z) => parts.push(...bonhomme(x, y, z - 0.05, rnd() * TAU)), () => true, 3);
    A.semer(34, 0.3, (x, y, z) => parts.push(...rocher(x, y, z, 0.3 + rnd() * 0.6, ['#8a93a3', '#a3abb8'][Math.floor(rnd() * 2)], rnd() * 6)));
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
const ville = {
  relief: () => -0.25, teinte: (z, pente, r) => nuance(['#39435a', '#3d475f', '#353f55'], r),
  monter(A) {
    const { parts, rnd, anims, P, loin } = A; accueil(A, '#7c3aed');
    for (const s of [0.05, 0.22, 0.5, 0.82]) fanions(A, s * P.len, NEONS, 4);
    A.semer(98, 1.0, (x, y) => { const l = 1.5 + rnd() * 1.5, p = 1.5 + rnd() * 1.5, c = Math.hypot(x - 32, y - 32), h = (c > 30 ? 6 : 2.5) + rnd() * (c > 30 ? 9 : 5); parts.push(...placeParts(tour(rnd, l, p, h, ['#3f4a63', '#4a4668', '#38506b', '#54405f'][Math.floor(rnd() * 4)], rnd() < 0.45 ? NEONS[Math.floor(rnd() * 5)] : null), x, y, 0, 1, -0.3)); }, (x, y) => loin(x, y) > P.w + 3 && Math.hypot(x - 44, y - 20) > 6, 3.5);
    /* des réverbères le long de la piste */
    for (let s = 6; s < P.len - 4; s += 7.4) { const g = Math.round(s / 7.4) % 2 ? 1 : -1, d = P.w + 1.25; A.poser([makeCylPart(0, 0, -0.5, 0.045, 2.7, 8, '#475569', '#475569', { smooth: true }), makeRodPart([0, 0, 2.2], [0, -g * 0.75, 2.4], 0.035, '#475569'), ...sorte(5, makeBoxPart(-0.12, -g * 0.75 - 0.1, 2.33, 0.24, 0.2, 0.07, '#fff3c4', '#fff3c4'))], s, g * d); }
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
const volcan = {
  relief: (x, y, d) => { const r = Math.hypot(x - 32, y - 32), cone = 11.5 * Math.max(0, 1 - r / 17) ** 1.35, cratere = r < 3.4 ? -(3.4 - r) * 0.9 : 0, a = Math.atan2(y - 32, x - 32), coulee = r > 5 ? Math.max(0, 1 - Math.abs(((a * 5 / TAU + 10.13) % 1) - 0.5) * 9) : 0, bord = Math.max(0, (r - 31) / 7);
    return Math.min(9.2, 0.55 + cone) + cratere + 0.55 * Math.max(0, bosses(x, y)) - coulee * (r > 13 ? 2.6 : 0.5) + Math.min(1.4, bord) ** 1.4 * (3 + 3 * Math.abs(vague(x, y, 0.31, 0.27, 1))) * (d > 5 ? 1 : 0.3); },
  teinte: (z, pente, r, x, y) => { const R = Math.hypot(x - 32, y - 32), a = Math.atan2(y - 32, x - 32), c = Math.abs(((a * 5 / TAU + 10.13) % 1) - 0.5); if (R < 14.5 && R > 3 && c < 0.045 + 0.02 * r) return { ...nuance(['#ff7a18', '#ff9d2e', '#ff5a0a'], r), kind: 4 }; if (R < 2.6) return { color: '#ffb02e', kind: 4 }; return z < 0.05 ? { color: '#6b2a1f' } : pente > 0.9 ? nuance(['#3a2e35', '#44363d'], r) : nuance(['#54454c', '#4b3d44', '#5d4c52'], r); },
  monter(A) {
    const { parts, rnd, anims, P, sol } = A; parts.push(eau(-0.1)); accueil(A, '#f97316');
    for (const s of [0.09, 0.56, 0.93]) fanions(A, s * P.len, ['#f97316', '#fde047', '#dc2626'], 4);
    tunnel(A, P.len * 0.195, P.len * 0.25, ['#4b3d44', '#5d4c52', '#40343a'], '#5d4c52', ['#3a2e35', '#4a3b42'], '#ffb02e');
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
const neopolis = {
  monter(A) {
    const { parts, rnd, anims, P, loin } = A;
    for (const [s, g] of [[3.4, 1], [6.6, 1], [3.4, -1], [P.len - 3.2, 1]]) { A.poser([...tribune(rnd, 9, '#8b5cf6'), makeBlobPart(0, 0.7, -0.5, 1.9, 1.3, 0.55, 12, 5, '#6d5fc0')], s, g * (P.w + 2.3), 0, g > 0 ? 0 : Math.PI); }
    /* des anneaux de lumière que la piste traverse */
    for (let s = 11; s < P.len - 6; s += 14.5) { const n = 22, R = P.w + 1.75, col = NEONS[Math.round(s) % 5], out = []; for (let k = 0; k < n; k++) { const q = u => { const a = u / n * TAU; return [0, Math.cos(a) * R, 0.75 + Math.sin(a) * R]; }; out.push(makeRodPart(q(k), q(k + 1), 0.06, col, { sides: 6 })); } A.poser(sorte(4, ...out), s); }
    A.semer(34, 2.4, (x, y) => { const h = 3 + rnd() * 6; parts.push(...placeParts(fleche(rnd, h, NEONS[Math.floor(rnd() * 5)]), x, y, 0, 0.8 + rnd() * 0.7, rnd() * 3 - 1)); }, () => true, 5);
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
