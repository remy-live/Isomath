/* Rendu des acteurs animés : personnages articulés, animaux, véhicules, bateaux. */
import { M4 } from '../core/math3d.js';
import { adjustHex, angDiff, clamp, TAU, tintOf, WATER_Z } from '../core/util.js';
import { PERSON_K } from '../game/characters.js';
import { W } from '../game/world.js';
import { finalizePart, makeBoxPart, makeConePart, makeDomePart } from '../geom/primitives.js';
import { makeVehBox, makeVehPrismY, makeWheelPartPro } from '../geom/vehicles.js';
import { GLR, placeParts } from './gl.js';
import { pathAt } from '../world/paths.js';

export const MESH = {};

export function initMeshes() {
  MESH.cube = GLR.mesh([makeBoxPart(-0.5, -0.5, -0.5, 1, 1, 1, '#ffffff', '#ffffff', { includeBottom: true })]);
  MESH.dome = GLR.mesh([makeDomePart(0, 0, 0, 1, 1, 1, 10, 4, '#ffffff', { closeBottom: true })]);
  const disc = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; disc.push([Math.cos(a), Math.sin(a), 0]); }
  MESH.disc = GLR.mesh([{ faces: [{ verts: disc, color: '#ffffff', n: [0, 0, 1], noEdge: true }] }]);
  MESH.ring = GLR.mesh([{ faces: (() => { const f = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, b = (i + 1) / 28 * TAU;
    f.push({ verts: [[Math.cos(a), Math.sin(a), 0], [Math.cos(b), Math.sin(b), 0], [Math.cos(b) * 0.8, Math.sin(b) * 0.8, 0], [Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0]], color: '#ffffff', n: [0, 0, 1], noEdge: true }); } return f; })() }]);
  MESH.cone = GLR.mesh([makeConePart(0, 0, 0, 1, 1, 8, '#ffffff', { closeBottom: true })]);
}

export const _wheelCache = new Map();

export function wheelMesh(r, w, rim) {
  const k = r + '|' + w + '|' + rim;
  if (!_wheelCache.has(k)) _wheelCache.set(k, GLR.mesh(placeParts([makeWheelPartPro(0, 0, r, w, 0, 0, 0, 0, 0, 0, rim)], 0, 0, 0, 1, -r)));
  return _wheelCache.get(k);
}

/* ---------- Carrosseries (repère local : +X = avant) ---------- */
export function vehicleSpec(type, col) {
  const B = (lx, ly, lz, w, d, h, c, t, o) => makeVehBox(lx, ly, lz, w, d, h, c, t, 0, 0, 0, 0, 0, o);
  const PR = (y0, y1, pts, sc, ec) => makeVehPrismY(y0, y1, pts, sc, ec, 0, 0, 0, 0, 0);
  let parts, wheels, rW = 0.072, wW = 0.046, rear = -0.37, half = 0.38, span = 0.22, rim = '#e2e8f0', rad = 0.3;
  if (type === 'bus') {
    rW = 0.085; wW = 0.055; rear = -0.65; half = 0.66; span = 0.44; rad = 0.46;
    parts = [PR(-0.22, 0.22, [[-0.64, 0.09], [0.64, 0.09], [0.66, 0.28], [0.56, 0.52], [-0.62, 0.52], [-0.65, 0.28]], col, [col, col, '#bae6fd', '#f8fafc', col, col]),
      B(-0.54, -0.23, 0.28, 1.02, 0.46, 0.16, '#7dd3fc', '#bae6fd', { includeBottom: true }), B(-0.34, -0.12, 0.52, 0.44, 0.24, 0.06, '#cbd5e1', '#f1f5f9'),
      B(0.58, -0.14, 0.44, 0.04, 0.28, 0.05, '#0f172a', '#f59e0b'), B(0.64, -0.18, 0.14, 0.03, 0.08, 0.05, '#fef08a', '#ffffff'), B(0.64, 0.10, 0.14, 0.03, 0.08, 0.05, '#fef08a', '#ffffff')];
    wheels = [[0.39, 0.21], [0.39, -0.21], [-0.39, 0.21], [-0.39, -0.21]];
  } else if (type === 'icecream' || type === 'van') {
    rear = -0.45; half = 0.45; span = 0.28; wW = 0.05; rad = 0.36;
    if (type === 'icecream') parts = [PR(-0.20, 0.20, [[-0.44, 0.08], [0.40, 0.08], [0.44, 0.24], [0.30, 0.44], [-0.44, 0.44]], '#fdf2f8', ['#cbd5e1', '#f472b6', '#bae6fd', '#f8fafc', '#ec4899']),
      B(-0.28, 0.20, 0.24, 0.34, 0.08, 0.05, '#ec4899', '#ffffff'), B(-0.08, -0.08, 0.44, 0.16, 0.16, 0.18, '#f472b6', '#fef08a'),
      B(0.41, -0.15, 0.14, 0.03, 0.07, 0.05, '#fef08a', '#fff'), B(0.41, 0.08, 0.14, 0.03, 0.07, 0.05, '#fef08a', '#fff')];
    else parts = [PR(-0.20, 0.20, [[-0.44, 0.07], [0.42, 0.07], [0.44, 0.22], [0.26, 0.44], [-0.44, 0.44]], col, ['#334155', col, '#7dd3fc', '#f8fafc', adjustHex(col, 0.9)]),
      B(-0.42, -0.205, 0.18, 0.60, 0.41, 0.06, '#1f6feb', '#3b82f6'), B(-0.34, -0.14, 0.44, 0.46, 0.28, 0.05, '#b45309', '#d97706'),
      B(0.42, -0.16, 0.13, 0.03, 0.07, 0.05, '#fef08a', '#fff'), B(0.42, 0.09, 0.13, 0.03, 0.07, 0.05, '#fef08a', '#fff')];
    wheels = [[0.25, 0.19], [0.25, -0.19], [-0.25, 0.19], [-0.25, -0.19]];
  } else if (type === 'sport') {
    rim = '#facc15'; wW = 0.05;
    parts = [PR(-0.185, 0.185, [[-0.38, 0.07], [0.38, 0.07], [0.37, 0.16], [0.18, 0.20], [0.02, 0.32], [-0.20, 0.32], [-0.34, 0.20]], col, ['#1e293b', col, col, '#7dd3fc', adjustHex(col, 1.1), '#7dd3fc', col]),
      B(-0.32, -0.035, 0.205, 0.5, 0.07, 0.012, '#f8fafc', '#ffffff'), B(-0.37, -0.18, 0.23, 0.08, 0.36, 0.04, '#0f172a', '#1e293b'),
      B(0.36, -0.16, 0.11, 0.03, 0.08, 0.04, '#fef08a', '#ffffff'), B(0.36, 0.08, 0.11, 0.03, 0.08, 0.04, '#fef08a', '#ffffff')];
    wheels = [[0.22, 0.175], [0.22, -0.175], [-0.22, 0.175], [-0.22, -0.175]];
  } else if (type === 'bike' || type === 'scooter') {
    wW = 0.032; rear = -0.2; half = 0.24; span = 0.17; rad = 0.2;
    parts = [B(-0.15, -0.04, 0.10, 0.32, 0.08, 0.10, col, col, { includeBottom: true }), B(0.11, -0.11, 0.28, 0.04, 0.22, 0.04, '#334155', '#64748b'),
      B(0.14, -0.03, 0.25, 0.03, 0.06, 0.05, '#fef08a', '#ffffff'), B(-0.08, -0.05, 0.13, 0.08, 0.04, 0.12, '#1e293b', '#334155'), B(-0.08, 0.01, 0.13, 0.08, 0.04, 0.12, '#1e293b', '#334155'),
      B(-0.08, -0.07, 0.23, 0.16, 0.14, 0.18, '#0f766e', '#14b8a6'), B(-0.05, -0.055, 0.41, 0.11, 0.11, 0.11, '#f3d2c1', type === 'scooter' ? '#dc2626' : '#facc15')];
    if (type === 'scooter') parts.push(B(-0.24, -0.08, 0.18, 0.14, 0.16, 0.15, '#d97706', '#f59e0b'));
    wheels = [[0.17, 0], [-0.17, 0]];
  } else {
    parts = [PR(-0.18, 0.18, [[-0.36, 0.07], [0.36, 0.07], [0.36, 0.18], [0.18, 0.22], [0.07, 0.36], [-0.18, 0.36], [-0.30, 0.22], [-0.36, 0.20]], col, ['#334155', col, col, '#7dd3fc', adjustHex(col, 1.12), '#7dd3fc', col, '#334155']),
      B(-0.17, -0.186, 0.23, 0.26, 0.372, 0.11, '#7dd3fc', '#bae6fd'), B(0.35, -0.15, 0.12, 0.025, 0.07, 0.048, '#fef08a', '#ffffff'), B(0.35, 0.08, 0.12, 0.025, 0.07, 0.048, '#fef08a', '#ffffff'),
      B(0.35, -0.07, 0.10, 0.022, 0.14, 0.045, '#334155', '#cbd5e1')];
    if (type === 'taxi') parts.push(B(-0.04, -0.08, 0.36, 0.08, 0.16, 0.05, '#fef08a', '#15803d'));
    wheels = [[0.22, 0.17], [0.22, -0.17], [-0.22, 0.17], [-0.22, -0.17]];
  }
  const k = wheels.length === 2 ? 0.8 : 1;   /* deux-roues ramenés à l'échelle des piétons */
  return { mesh: GLR.mesh(parts), wheel: wheelMesh(rW, wW, rim), wheels, rW, rear, k, half: half * k, span: span * k, rad: rad * k, two: wheels.length === 2 };
}

export function boatSpec(type) {
  const K = { peniche: [1.62, 0.44, '#7c2d12', '#f8fafc', '#cbd5e1'], mouche: [1.78, 0.48, '#1e3a8a', '#bae6fd', '#f8fafc'], vedette: [1.08, 0.34, '#f8fafc', '#0f766e', '#e2e8f0'], barque: [0.8, 0.28, '#b45309', '#d97706', '#92400e'] }[type];
  const [len, wid, hull, cabin, roof] = K, hl = len / 2, hw = wid / 2, hH = type === 'barque' ? 0.14 : 0.2;
  const B = (lx, ly, lz, w, d, h, c, t, o) => makeVehBox(lx, ly, lz, w, d, h, c, t, 0, 0, 0, 0, 0, o);
  const parts = [B(-hl, -hw, 0, len * 0.86, wid, hH, hull, adjustHex(hull, 1.15), { includeBottom: true }),
    finalizePart([{ verts: [[hl * 0.72, -hw, 0], [hl, 0, 0], [hl, 0, hH], [hl * 0.72, -hw, hH]], color: hull }, { verts: [[hl, 0, 0], [hl * 0.72, hw, 0], [hl * 0.72, hw, hH], [hl, 0, hH]], color: hull },
      { verts: [[hl * 0.72, -hw, hH], [hl, 0, hH], [hl * 0.72, hw, hH]], color: adjustHex(hull, 1.15) }], { keepWinding: true })];
  if (type === 'mouche') parts.push(B(-hl * 0.65, -hw * 0.82, hH, len * 0.62, wid * 0.82, 0.24, cabin, roof, { alpha: 0.85 }));
  else if (type !== 'barque') { parts.push(B(-hl * 0.6, -hw * 0.78, hH, len * 0.42, wid * 0.78, 0.22, cabin, roof)); parts.push(B(hl * 0.0, -hw * 0.55, hH, len * 0.24, wid * 0.55, 0.14, '#cbd5e1', '#e2e8f0')); }
  else parts.push(B(-0.1, -hw * 0.9, hH - 0.03, 0.1, wid * 0.9, 0.03, '#78350f', '#92400e'));
  return { mesh: GLR.mesh(parts), len };
}

/* ---------- Dessin d'un personnage articulé ---------- */
export function pushBox(I, M, sx, sy, sz, hex, tx = 0, ty = 0, tz = 0, noLine = false) {
  I.push({ mesh: MESH.cube, M: M4.mul2(M, [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, tx, ty, tz, 1]), tint: tintOf(hex), noLine });
}

export function pushShadow(I, x, y, z, rx, ry = rx, yaw = 0) {
  I.push({ mesh: MESH.disc, M: M4.mul(M4.T(x, y, z + 0.013), M4.RZ(yaw), M4.S(rx, ry, 1)), tint: [0.06, 0.09, 0.16, 0.2], alpha: true, flat: true, noLine: true });
}

export function pushPerson(I, p, time) {
  const L = p.look, sc = (p.sc || 1) * PERSON_K, mv = p.mv || 0, ph = p.phase || 0, a = p.anim || '', seed = p.seed || 0;
  const run = p.run ? 1.25 : 1;
  const bob = 0.012 * mv * (1 - Math.cos(2 * ph)) * 0.5 + (1 - mv) * 0.003 * Math.sin(time * 2.2 + seed);
  const lean = 0.09 * mv * run + (a === 'inspect' ? 0.42 : 0);
  const R = M4.mul(M4.T(p.x, p.y, p.z), M4.RZ(p.yaw), M4.S(sc));
  const B = M4.mul(R, M4.T(0, 0, 0.165 + bob), M4.RY(lean));
  const A = 0.62 * mv * run;
  pushShadow(I, p.x, p.y, p.z, 0.12 * sc);
  for (const s of [1, -1]) {
    const th = s * A * Math.sin(ph), kn = 1.0 * mv * Math.max(0, s * Math.cos(ph));
    const Jh = M4.mul(R, M4.T(0, s * 0.034, 0.165 + bob), M4.RY(-th));
    pushBox(I, Jh, 0.05, 0.05, 0.085, L.pant, 0, 0, -0.04, true);
    const Jk = M4.mul(Jh, M4.T(0, 0, -0.08), M4.RY(kn));
    pushBox(I, Jk, 0.046, 0.046, 0.08, L.pant, 0, 0, -0.04, true);
    pushBox(I, Jk, 0.078, 0.05, 0.03, L.shoe || '#1e293b', 0.014, 0, -0.07, true);
  }
  if (L.dress || L.detective) pushBox(I, B, L.detective ? 0.1 : 0.098, 0.154, L.detective ? 0.08 : 0.1, L.coat, 0, 0, L.detective ? -0.03 : -0.04);
  pushBox(I, B, 0.09, 0.144, 0.146, L.coat, 0, 0, 0.073);
  if (L.detective) pushBox(I, B, 0.094, 0.148, 0.018, '#5b4636', 0, 0, 0.03, true);
  pushBox(I, B, 0.074, 0.1, 0.022, L.collar || '#f8fafc', 0.012, 0, 0.15, true);
  if (L.apron) pushBox(I, B, 0.012, 0.112, 0.17, '#ffffff', 0.048, 0, 0.04);
  if (L.acc === 'backpack') pushBox(I, B, 0.045, 0.1, 0.11, L.accCol, -0.067, 0, 0.085);
  if (L.acc === 'surf') pushBox(I, B, 0.42, 0.03, 0.11, L.accCol || '#06b6d4', 0.02, -0.125, 0.06);
  /* tête */
  let hy = (1 - mv) * 0.4 * Math.sin(time * 0.6 + seed * 3);
  if (p.lookYaw !== undefined) hy = clamp(angDiff(p.lookYaw, p.yaw), -1.1, 1.1);
  const Hj = M4.mul(B, M4.T(0, 0, 0.158), M4.RZ(hy), M4.RY(a === 'inspect' ? 0.25 : 0));
  pushBox(I, Hj, 0.088, 0.088, 0.088, L.skin, 0, 0, 0.05);
  pushBox(I, Hj, 0.008, 0.016, 0.018, '#0f172a', 0.045, 0.021, 0.058, true); pushBox(I, Hj, 0.008, 0.016, 0.018, '#0f172a', 0.045, -0.021, 0.058, true);
  if (L.hat !== 'toque') { pushBox(I, Hj, 0.094, 0.096, 0.028, L.hair, -0.003, 0, 0.088, true); pushBox(I, Hj, 0.026, 0.094, L.long ? 0.11 : 0.062, L.hair, -0.043, 0, L.long ? 0.036 : 0.056, true); }
  if (L.hat === 'fedora') { pushBox(I, Hj, 0.15, 0.15, 0.014, L.hatCol, 0, 0, 0.104); pushBox(I, Hj, 0.094, 0.094, 0.042, L.hatCol, 0, 0, 0.13); pushBox(I, Hj, 0.097, 0.097, 0.012, '#27272a', 0, 0, 0.116, true); }
  else if (L.hat === 'cap') { pushBox(I, Hj, 0.096, 0.096, 0.026, L.hatCol, 0, 0, 0.108); pushBox(I, Hj, 0.05, 0.08, 0.01, L.hatCol, 0.066, 0, 0.1, true); }
  else if (L.hat === 'beret') pushBox(I, Hj, 0.116, 0.116, 0.024, L.hatCol, -0.008, 0.008, 0.108);
  else if (L.hat === 'toque') { pushBox(I, Hj, 0.092, 0.092, 0.022, '#f8fafc', 0, 0, 0.105); pushBox(I, Hj, 0.078, 0.078, 0.07, '#ffffff', 0, 0, 0.15); }
  else if (L.hat === 'straw') { pushBox(I, Hj, 0.17, 0.17, 0.012, '#eab308', 0, 0, 0.104); pushBox(I, Hj, 0.09, 0.09, 0.034, '#facc15', 0, 0, 0.126); }
  else if (L.hat === 'helmet') pushBox(I, Hj, 0.1, 0.1, 0.045, L.hatCol, 0, 0, 0.115);
  /* bras */
  for (const s of [1, -1]) {
    let ua = -s * A * 0.85 * Math.sin(ph), el = 0.22 + 0.25 * mv, spread = 0;
    if (s === -1) {
      if (a === 'wave') { ua = 2.7; el = 0.35 + 0.45 * Math.sin(time * 9); spread = -0.25; }
      else if (a === 'talk') { ua = 0.85 + 0.22 * Math.sin(time * 5 + seed); el = 1.15 + 0.2 * Math.sin(time * 3.1); }
      else if (a === 'inspect') { ua = 1.15; el = 0.55; }
      else if (L.acc === 'magnifier') { ua = 0.45 + ua * 0.3; el = 1.25; }
      else if (L.acc === 'umbrella') { ua = 0.35; el = 1.7; }
    } else if (a === 'talk') { ua = 0.3; el = 0.9; }
    const Js = M4.mul(B, M4.T(0, s * 0.09, 0.13), M4.RX(spread * s), M4.RY(-ua));
    pushBox(I, Js, 0.036, 0.036, 0.07, L.coat, 0, 0, -0.035, true);
    const Je = M4.mul(Js, M4.T(0, 0, -0.07), M4.RY(-el));
    pushBox(I, Je, 0.032, 0.032, 0.06, L.coat, 0, 0, -0.03, true);
    pushBox(I, Je, 0.03, 0.03, 0.028, L.skin, 0, 0, -0.072, true);
    if (s === -1 && L.acc === 'magnifier') {
      pushBox(I, Je, 0.012, 0.012, 0.05, '#5b4636', 0, 0, -0.105, true);
      pushBox(I, Je, 0.012, 0.064, 0.064, '#1e293b', 0, 0, -0.158);
      I.push({ mesh: MESH.cube, M: M4.mul2(Je, [0.016, 0, 0, 0, 0, 0.046, 0, 0, 0, 0, 0.046, 0, 0, 0, -0.158, 1]), tint: [0.73, 0.9, 0.99, 0.7], alpha: true, noLine: true });
    }
    if (s === 1 && L.acc === 'bag') { pushBox(I, Je, 0.034, 0.075, 0.08, L.accCol, 0, 0, -0.125); pushBox(I, Je, 0.008, 0.02, 0.03, '#78350f', 0, 0, -0.085, true); }
  }
  if (L.acc === 'umbrella') {
    pushBox(I, B, 0.012, 0.012, 0.3, '#334155', 0.06, -0.09, 0.22, true);
    I.push({ mesh: MESH.dome, M: M4.mul(B, M4.T(0.06, -0.09, 0.35), M4.S(0.2, 0.2, 0.09)), tint: tintOf(L.accCol) });
  }
}

/* chien / chat */
export function pushPet(I, d, time) {
  const cat = d.kind === 'cat', sc = (d.sc || 1) * PERSON_K, mv = d.mv || 0, ph = (d.phase || 0) * 1.6;
  const R = M4.mul(M4.T(d.x, d.y, d.z), M4.RZ(d.yaw), M4.S(sc));
  pushShadow(I, d.x, d.y, d.z, 0.09 * sc, 0.05 * sc, d.yaw);
  const sit = d.sit ? 1 : 0, Bd = M4.mul(R, M4.T(0, 0, 0.075), M4.RY(-0.5 * sit));
  pushBox(I, Bd, 0.15, 0.066, 0.07, d.col, 0, 0, 0);
  const Hd = M4.mul(Bd, M4.T(0.085, 0, 0.045), M4.RY(0.5 * sit), M4.RZ(0.25 * Math.sin(time * 0.9 + (d.seed || 0))));
  pushBox(I, Hd, 0.07, 0.064, 0.06, d.col2 || d.col, 0, 0, 0);
  pushBox(I, Hd, 0.032, 0.034, 0.026, cat ? d.col : adjustHex(d.col, 0.8), 0.045, 0, -0.012, true);
  pushBox(I, Hd, 0.008, 0.012, 0.012, '#0f172a', 0.036, 0.02, 0.012, true); pushBox(I, Hd, 0.008, 0.012, 0.012, '#0f172a', 0.036, -0.02, 0.012, true);
  for (const s of [1, -1]) pushBox(I, Hd, 0.018, 0.02, cat ? 0.034 : 0.026, cat ? d.col : adjustHex(d.col, 0.75), cat ? 0 : -0.01, s * 0.024, cat ? 0.042 : 0.03, true);
  if (d.mask) pushBox(I, Hd, 0.012, 0.066, 0.02, '#0f172a', 0.031, 0, 0.012, true);
  [[0.05, 0.022, 1], [0.05, -0.022, -1], [-0.05, 0.022, -1], [-0.05, -0.022, 1]].forEach(([lx, ly, s]) => {
    const J = M4.mul(R, M4.T(lx, ly, 0.045), M4.RY(-s * 0.55 * mv * Math.sin(ph) - (lx < 0 ? 0.9 * sit : 0)));
    pushBox(I, J, 0.022, 0.02, 0.046, adjustHex(d.col, 0.85), 0, 0, -0.022, true);
  });
  const Tj = M4.mul(Bd, M4.T(-0.075, 0, 0.02), M4.RZ(0.5 * Math.sin(time * (cat ? 2 : 9) + (d.seed || 0))), M4.RY(cat ? 1.25 : 0.7));
  pushBox(I, Tj, cat ? 0.1 : 0.06, 0.016, 0.016, d.col2 || d.col, cat ? -0.05 : -0.03, 0, 0, true);
}

export function pushVehicle(I, v, C) {
  const S = v.spec, fx = Math.cos(v.yaw), fy = Math.sin(v.yaw);
  const zF = C.zAt(v.x + fx * S.span, v.y + fy * S.span), zR = C.zAt(v.x - fx * S.span, v.y - fy * S.span);
  const z = Math.max((zF + zR) / 2, C.zAt(v.x, v.y) - 0.03), pitch = -Math.atan2(zF - zR, S.span * 2);
  const Bm = M4.mul(M4.T(v.x, v.y, z), M4.RZ(v.yaw), M4.RY(pitch), M4.S(S.k));
  v.z = z;
  pushShadow(I, v.x, v.y, z, S.half * 0.95, S.two ? 0.08 : 0.22, v.yaw);
  I.push({ mesh: S.mesh, M: Bm });
  for (const [wx, wy] of S.wheels) I.push({ mesh: S.wheel, M: M4.mul(Bm, M4.T(wx, wy, S.rW), M4.RY(v.wAng)) });
  const tl = v.braking ? '#ff2a2a' : '#8f1d1d';
  if (!S.two) { pushBox(I, Bm, 0.025, 0.07, 0.048, tl, S.rear, -0.115, 0.154, true); pushBox(I, Bm, 0.025, 0.07, 0.048, tl, S.rear, 0.115, 0.154, true); }
  else pushBox(I, Bm, 0.02, 0.04, 0.03, tl, S.rear, 0, 0.2, true);
}

export function collectInstances(I, cam, vis) {
  const C = W.C, t = W.time;
  const on = (x, y) => { const p = cam.proj(x, y, 0); return p.x > -80 && p.y > -120 && p.x < vis.W + 80 && p.y < vis.H + 80; };
  for (const v of W.vehicles) if (on(v.x, v.y)) pushVehicle(I, v, C);
  for (const b of W.boats) {
    const q = pathAt(b.path, b.s), z = (C.waterZ ?? WATER_Z) + Math.sin(t * 2.2 + b.seed) * 0.012 - 0.02;
    if (!on(q.x, q.y)) continue;
    I.push({ mesh: b.spec.mesh, M: M4.mul(M4.T(q.x, q.y, z), M4.RZ(Math.atan2(q.ty, q.tx)), M4.RX(Math.sin(t * 1.7 + b.seed) * 0.035)) });
  }
  for (const w of W.walkers) if (on(w.x, w.y)) pushPerson(I, w, t);
  for (const n of W.npcs) if (!n.hidden && on(n.x, n.y)) { if (n.cat) pushPet(I, n, t); else pushPerson(I, n, t); }
  for (const d of W.pets) if (on(d.x, d.y)) pushPet(I, d, t);
  pushPerson(I, W.player, t);
  for (const a of W.anim) I.push({ mesh: a.mesh, M: a.fn(t) });
}
