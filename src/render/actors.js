/* Rendu des acteurs animés : personnages articulés, animaux, véhicules, bateaux. */
import { M4, refleter } from '../core/math3d.js';
import { adjustHex, angDiff, clamp, lerp, TAU, tintOf, WATER_Z } from '../core/util.js';
import { pushAdv } from '../game/adventure.js';
import { PERSON_K } from '../game/characters.js';
import { COURSE } from '../game/course.js';
import { pushDoor } from '../game/door.js';
import { drawFloors, floorHidden } from '../game/etages.js';
import { figProps } from '../game/figprops.js';
import { pushSteps } from '../game/footprints.js';
import { HUNT } from '../game/hunt.js';
import { pushPuddles } from '../game/puddles.js';
import { blinkOn, codeFinds } from '../game/sacoche.js';
import { SIDE } from '../game/sidequests.js';
import { jugH, SC, spotOf, TABLE, TOP } from '../game/tabletop.js';
import { pushTraces } from '../game/traces.js';
import { pushVisit } from '../game/visit.js';
import { W } from '../game/world.js';
import { finalizePart, makeArcBlockPart, makeBallPart, makeBoxPart, makeConePart, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart, makeVaultPart } from '../geom/primitives.js';
import { makeVehBox, makeVehPrismY, makeWheelPartPro } from '../geom/vehicles.js';
import { pushGhost } from './ghost.js';
import { GLR, placeParts } from './gl.js';
import { pushPlates } from './plates.js';
import { beacons } from '../ui/draft.js';
import { pathAt } from '../world/paths.js';
import { isSmallPet, smallPetParts } from '../world/rides.js';

export const MESH = {};

export function initMeshes() {
  MESH.cube = GLR.mesh([makeBoxPart(-0.5, -0.5, -0.5, 1, 1, 1, '#ffffff', '#ffffff', { includeBottom: true })]);
  MESH.dome = GLR.mesh([makeDomePart(0, 0, 0, 1, 1, 1, 10, 4, '#ffffff', { closeBottom: true })]);
  const disc = []; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; disc.push([Math.cos(a), Math.sin(a), 0]); }
  MESH.disc = GLR.mesh([{ faces: [{ verts: disc, color: '#ffffff', n: [0, 0, 1], noEdge: true }] }]);
  MESH.tile = GLR.mesh([{ faces: [{ verts: [[-0.5, -0.5, 0], [0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 0]], color: '#ffffff', n: [0, 0, 1], noEdge: true }] }]);   /* un carré à plat d'un carreau de côté (les traces : game/traces.js) */
  MESH.ring = GLR.mesh([{ faces: (() => { const f = []; for (let i = 0; i < 28; i++) { const a = i / 28 * TAU, b = (i + 1) / 28 * TAU;
    f.push({ verts: [[Math.cos(a), Math.sin(a), 0], [Math.cos(b), Math.sin(b), 0], [Math.cos(b) * 0.8, Math.sin(b) * 0.8, 0], [Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0]], color: '#ffffff', n: [0, 0, 1], noEdge: true }); } return f; })() }]);
  MESH.ball = GLR.mesh([makeBallPart(0, 0, 0, 0.5, 10, 6, '#ffffff')]);   /* une boule d'un carreau de diamètre : pushBall l'étire en galet */
  MESH.cyl = GLR.mesh([makeCylPart(0, 0, -0.5, 0.5, 1, 9, '#ffffff', '#ffffff', { smooth: true, closeBottom: true })]);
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
    parts.push(B(-0.655, -0.19, 0.14, 0.012, 0.07, 0.05, '#dc2626', '#fca5a5'), B(-0.655, 0.12, 0.14, 0.012, 0.07, 0.05, '#dc2626', '#fca5a5'), B(-0.2, -0.225, 0.1, 0.18, 0.45, 0.17, adjustHex(col, 0.82), adjustHex(col, 0.82), { includeBottom: true }));   /* feux arrière, porte */
    wheels = [[0.39, 0.21], [0.39, -0.21], [-0.39, 0.21], [-0.39, -0.21]];
  } else if (type === 'metro') {   /* une rame : longue, basse, portes et bandeau de fenêtres, phares aux deux bouts */
    rW = 0.06; wW = 0.05; rear = -0.65; half = 0.66; span = 0.44; rad = 0.46;   /* même encombrement qu'un bus : mêmes distances de sécurité */
    parts = [B(-0.65, -0.2, 0.08, 1.3, 0.4, 0.34, col, '#e2e8f0', { includeBottom: true }), B(-0.61, -0.205, 0.24, 1.22, 0.41, 0.12, '#bae6fd', '#bae6fd', { includeBottom: true }),
      B(-0.65, -0.205, 0.08, 1.3, 0.41, 0.05, '#f8fafc', '#f8fafc', { includeBottom: true }), B(-0.5, -0.1, 0.42, 1.0, 0.2, 0.04, '#94a3b8', '#cbd5e1')];
    for (const x of [-0.36, 0, 0.36]) parts.push(B(x - 0.07, -0.208, 0.1, 0.14, 0.416, 0.28, adjustHex(col, 0.8), adjustHex(col, 0.8), { includeBottom: true }));
    parts.push(B(0.65, -0.15, 0.14, 0.02, 0.08, 0.05, '#fef08a', '#ffffff'), B(0.65, 0.07, 0.14, 0.02, 0.08, 0.05, '#fef08a', '#ffffff'), B(0.65, -0.14, 0.26, 0.012, 0.28, 0.1, '#0f172a', '#0f172a'));
    wheels = [[0.4, 0.19], [0.4, -0.19], [-0.4, 0.19], [-0.4, -0.19]];
  } else if (type === 'truck' || type === 'firetruck') {   /* camion : cabine à l'avant, caisse à l'arrière ; pompiers : citerne rouge, échelle, gyrophare */
    rW = 0.085; wW = 0.055; rear = -0.62; half = 0.64; span = 0.42; rad = 0.44;
    const fire = type === 'firetruck', cab = fire ? '#dc2626' : col;
    parts = [B(-0.62, -0.2, 0.1, 1.24, 0.4, 0.06, '#1f2937', '#334155', { includeBottom: true }), PR(-0.2, 0.2, [[0.26, 0.16], [0.62, 0.16], [0.64, 0.3], [0.54, 0.5], [0.26, 0.5]], cab, [cab, cab, '#7dd3fc', adjustHex(cab, 1.1), cab]),
      B(0.3, -0.205, 0.32, 0.2, 0.41, 0.13, '#7dd3fc', '#bae6fd', { includeBottom: true }), B(0.63, -0.16, 0.18, 0.025, 0.08, 0.05, '#fef08a', '#ffffff'), B(0.63, 0.08, 0.18, 0.025, 0.08, 0.05, '#fef08a', '#ffffff')];
    if (fire) parts.push(B(-0.6, -0.2, 0.16, 0.84, 0.4, 0.3, '#dc2626', '#b91c1c'), B(-0.58, -0.205, 0.26, 0.8, 0.41, 0.03, '#f8fafc', '#f8fafc', { includeBottom: true }), B(-0.56, -0.06, 0.48, 0.9, 0.12, 0.03, '#cbd5e1', '#e2e8f0'),
      B(0.36, -0.06, 0.5, 0.08, 0.12, 0.05, '#2563eb', '#60a5fa'));
    else parts.push(B(-0.6, -0.21, 0.16, 0.84, 0.42, 0.42, '#f1f5f9', '#e2e8f0'), B(-0.606, -0.215, 0.3, 0.852, 0.43, 0.1, adjustHex(col, 0.9), adjustHex(col, 0.9), { includeBottom: true }));   /* le bandeau déborde de la caisse sur ses quatre côtés : deux faces dans le même plan scintilleraient */
    parts.push(B(-0.634, -0.17, 0.105, 0.012, 0.07, 0.045, '#dc2626', '#fca5a5'), B(-0.634, 0.1, 0.105, 0.012, 0.07, 0.045, '#dc2626', '#fca5a5'));   /* feux arrière, sur le châssis */
    wheels = [[0.42, 0.2], [0.42, -0.2], [-0.2, 0.2], [-0.2, -0.2], [-0.44, 0.2], [-0.44, -0.2]];
  } else if (type === 'icecream' || type === 'van' || type === 'ambulance') {
    rear = -0.45; half = 0.45; span = 0.28; wW = 0.05; rad = 0.36;
    if (type === 'icecream') parts = [PR(-0.20, 0.20, [[-0.44, 0.08], [0.40, 0.08], [0.44, 0.24], [0.30, 0.44], [-0.44, 0.44]], '#fdf2f8', ['#cbd5e1', '#f472b6', '#bae6fd', '#f8fafc', '#ec4899']),
      B(-0.28, 0.20, 0.24, 0.34, 0.08, 0.05, '#ec4899', '#ffffff'), B(-0.08, -0.08, 0.44, 0.16, 0.16, 0.18, '#f472b6', '#fef08a'),
      B(0.41, -0.15, 0.14, 0.03, 0.07, 0.05, '#fef08a', '#fff'), B(0.41, 0.08, 0.14, 0.03, 0.07, 0.05, '#fef08a', '#fff')];
    else if (type === 'ambulance') parts = [PR(-0.20, 0.20, [[-0.44, 0.07], [0.42, 0.07], [0.44, 0.22], [0.26, 0.44], [-0.44, 0.44]], '#f8fafc', ['#334155', '#f8fafc', '#7dd3fc', '#f8fafc', '#e2e8f0']),
      B(-0.42, -0.205, 0.2, 0.6, 0.41, 0.05, '#dc2626', '#dc2626', { includeBottom: true }), B(-0.22, -0.208, 0.28, 0.06, 0.416, 0.14, '#dc2626', '#dc2626', { includeBottom: true }), B(-0.26, -0.208, 0.32, 0.14, 0.416, 0.06, '#dc2626', '#dc2626', { includeBottom: true }),
      B(0.06, -0.1, 0.44, 0.08, 0.2, 0.05, '#2563eb', '#60a5fa'), B(0.42, -0.16, 0.13, 0.03, 0.07, 0.05, '#fef08a', '#fff'), B(0.42, 0.09, 0.13, 0.03, 0.07, 0.05, '#fef08a', '#fff')];
    else parts = [PR(-0.20, 0.20, [[-0.44, 0.07], [0.42, 0.07], [0.44, 0.22], [0.26, 0.44], [-0.44, 0.44]], col, ['#334155', col, '#7dd3fc', '#f8fafc', adjustHex(col, 0.9)]),
      B(-0.42, -0.205, 0.18, 0.60, 0.41, 0.06, '#1f6feb', '#3b82f6'), B(-0.34, -0.14, 0.44, 0.46, 0.28, 0.05, '#b45309', '#d97706'),
      B(0.42, -0.16, 0.13, 0.03, 0.07, 0.05, '#fef08a', '#fff'), B(0.42, 0.09, 0.13, 0.03, 0.07, 0.05, '#fef08a', '#fff')];
    parts.push(B(-0.45, -0.17, 0.13, 0.012, 0.06, 0.05, '#dc2626', '#fca5a5'), B(-0.45, 0.11, 0.13, 0.012, 0.06, 0.05, '#dc2626', '#fca5a5'));   /* feux arrière */
    wheels = [[0.25, 0.19], [0.25, -0.19], [-0.25, 0.19], [-0.25, -0.19]];
  } else if (type === 'sport') {
    rim = '#facc15'; wW = 0.05;
    parts = [PR(-0.185, 0.185, [[-0.38, 0.07], [0.38, 0.07], [0.37, 0.16], [0.18, 0.20], [0.02, 0.32], [-0.20, 0.32], [-0.34, 0.20]], col, ['#1e293b', col, col, '#7dd3fc', adjustHex(col, 1.1), '#7dd3fc', col]),
      B(-0.32, -0.035, 0.205, 0.5, 0.07, 0.012, '#f8fafc', '#ffffff'), B(-0.37, -0.18, 0.23, 0.08, 0.36, 0.04, '#0f172a', '#1e293b'),
      B(0.36, -0.16, 0.11, 0.03, 0.08, 0.04, '#fef08a', '#ffffff'), B(0.36, 0.08, 0.11, 0.03, 0.08, 0.04, '#fef08a', '#ffffff')];
    wheels = [[0.22, 0.175], [0.22, -0.175], [-0.22, 0.175], [-0.22, -0.175]];
  } else if (type === 'bike' || type === 'trottinette') {
    /* vélo : un vrai cadre en losange (deux triangles), fourche, guidon, selle, pédalier ; le cycliste est penché, casque sur la tête.
       trottinette : une planche basse, une potence, de petites roues ; on y roule debout. */
    const trot = type === 'trottinette', skin = '#f3d2c1', jean = '#1e3a8a';
    wW = 0.026; rear = -0.2; half = 0.24; span = 0.17; rad = 0.2; rW = trot ? 0.045 : 0.085; rim = '#cbd5e1';
    if (trot) parts = [B(-0.15, -0.035, 0.05, 0.28, 0.07, 0.02, col, '#1f2937', { includeBottom: true }), B(0.13, -0.012, 0.05, 0.024, 0.024, 0.4, '#94a3b8', '#94a3b8'), B(0.125, -0.1, 0.44, 0.03, 0.2, 0.025, '#1f2937', '#1f2937', { includeBottom: true }),
      B(-0.05, -0.05, 0.07, 0.05, 0.04, 0.2, jean, jean), B(0.01, 0.0, 0.07, 0.05, 0.04, 0.2, jean, jean), B(-0.06, -0.065, 0.27, 0.11, 0.13, 0.2, '#f97316', '#fb923c'),
      B(0.03, -0.09, 0.36, 0.1, 0.03, 0.03, '#f97316', '#f97316', { includeBottom: true }), B(0.03, 0.06, 0.36, 0.1, 0.03, 0.03, '#f97316', '#f97316', { includeBottom: true }),
      B(-0.045, -0.05, 0.47, 0.1, 0.1, 0.1, skin, '#22c55e'), B(-0.055, -0.058, 0.54, 0.12, 0.116, 0.045, '#22c55e', '#16a34a', { includeBottom: true })];
    else parts = [PR(-0.012, 0.012, [[-0.17, 0.085], [-0.03, 0.09], [-0.06, 0.24], [-0.085, 0.24]], col, [col, col, col, col]), PR(-0.012, 0.012, [[-0.03, 0.09], [0.12, 0.25], [-0.06, 0.24]], adjustHex(col, 1.12), [col, col, col]),
      B(-0.045, -0.014, 0.075, 0.03, 0.028, 0.03, '#1f2937', '#1f2937', { includeBottom: true }), B(0.11, -0.012, 0.09, 0.022, 0.024, 0.22, '#94a3b8', '#94a3b8'), B(0.105, -0.11, 0.3, 0.03, 0.22, 0.022, '#1f2937', '#1f2937', { includeBottom: true }),
      B(-0.12, -0.035, 0.24, 0.09, 0.07, 0.025, '#1f2937', '#111827', { includeBottom: true }), B(-0.06, -0.07, 0.07, 0.05, 0.024, 0.024, '#475569', '#475569', { includeBottom: true }), B(-0.06, 0.046, 0.1, 0.05, 0.024, 0.024, '#475569', '#475569', { includeBottom: true }),
      B(-0.1, -0.06, 0.1, 0.05, 0.045, 0.17, jean, jean), B(-0.08, 0.015, 0.12, 0.05, 0.045, 0.15, jean, jean),
      PR(-0.07, 0.07, [[-0.12, 0.26], [-0.02, 0.26], [0.09, 0.42], [0.0, 0.46]], '#0f766e', ['#0f766e', '#14b8a6', '#14b8a6', '#0f766e']),
      B(0.03, -0.1, 0.3, 0.09, 0.03, 0.1, '#14b8a6', '#14b8a6', { includeBottom: true }), B(0.03, 0.07, 0.3, 0.09, 0.03, 0.1, '#14b8a6', '#14b8a6', { includeBottom: true }),
      B(0.04, -0.05, 0.44, 0.1, 0.1, 0.1, skin, '#facc15'), B(0.03, -0.058, 0.51, 0.12, 0.116, 0.045, '#facc15', '#eab308', { includeBottom: true }), B(0.13, -0.02, 0.3, 0.022, 0.04, 0.03, '#fef08a', '#ffffff')];
    wheels = trot ? [[0.15, 0], [-0.15, 0]] : [[0.17, 0], [-0.17, 0]];
  } else if (type === 'scooter') {
    wW = 0.032; rear = -0.2; half = 0.24; span = 0.17; rad = 0.2;
    parts = [B(-0.15, -0.04, 0.10, 0.32, 0.08, 0.10, col, col, { includeBottom: true }), B(0.11, -0.11, 0.28, 0.04, 0.22, 0.04, '#334155', '#64748b'),
      B(0.14, -0.03, 0.25, 0.03, 0.06, 0.05, '#fef08a', '#ffffff'), B(-0.08, -0.05, 0.13, 0.08, 0.04, 0.12, '#1e293b', '#334155'), B(-0.08, 0.01, 0.13, 0.08, 0.04, 0.12, '#1e293b', '#334155'),
      B(-0.08, -0.07, 0.23, 0.16, 0.14, 0.18, '#0f766e', '#14b8a6'), B(-0.05, -0.055, 0.41, 0.11, 0.11, 0.11, '#f3d2c1', '#dc2626'), B(-0.24, -0.08, 0.18, 0.14, 0.16, 0.15, '#d97706', '#f59e0b'),
      B(0.08, -0.07, 0.1, 0.03, 0.14, 0.2, adjustHex(col, 0.85), adjustHex(col, 0.85))];
    wheels = [[0.17, 0], [-0.17, 0]];
  } else {
    parts = [PR(-0.18, 0.18, [[-0.36, 0.07], [0.36, 0.07], [0.36, 0.18], [0.18, 0.22], [0.07, 0.36], [-0.18, 0.36], [-0.30, 0.22], [-0.36, 0.20]], col, ['#334155', col, col, '#7dd3fc', adjustHex(col, 1.12), '#7dd3fc', col, '#334155']),
      B(-0.17, -0.186, 0.23, 0.26, 0.372, 0.11, '#7dd3fc', '#bae6fd'), B(0.35, -0.15, 0.12, 0.025, 0.07, 0.048, '#fef08a', '#ffffff'), B(0.35, 0.08, 0.12, 0.025, 0.07, 0.048, '#fef08a', '#ffffff'),
      B(0.35, -0.07, 0.10, 0.022, 0.14, 0.045, '#334155', '#cbd5e1')];
    if (type === 'taxi') parts.push(B(-0.04, -0.08, 0.36, 0.08, 0.16, 0.05, '#fef08a', '#15803d'));
    if (type === 'police') parts.push(B(-0.08, -0.14, 0.36, 0.1, 0.28, 0.04, '#2563eb', '#60a5fa'), B(-0.3, -0.184, 0.2, 0.5, 0.368, 0.03, '#f8fafc', '#f8fafc', { includeBottom: true }));   /* rampe bleue, bande blanche */
    parts.push(B(-0.37, -0.15, 0.13, 0.012, 0.06, 0.045, '#dc2626', '#fca5a5'), B(-0.37, 0.09, 0.13, 0.012, 0.06, 0.045, '#dc2626', '#fca5a5'), B(0.12, -0.2, 0.24, 0.04, 0.02, 0.03, col, col), B(0.12, 0.18, 0.24, 0.04, 0.02, 0.03, col, col));   /* feux arrière, rétroviseurs */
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
  /* les rondeurs : cheminée et bouée de sauvetage des bateaux à cabine ; bancs arrondis et rames de la barque */
  if (type === 'barque') { for (const x of [-0.2, 0.1]) parts.push(makeCylHorizY(x, 0, hH - 0.005, 0.02, wid * 0.86, 6, '#78350f', '#92400e', { smooth: true })); for (const s of [-1, 1]) parts.push(makeRodPart([0, s * hw * 0.9, hH + 0.01], [-0.22, s * (hw + 0.2), 0.03], 0.012, '#d6b88a')); }
  else {   /* le toit de la cabine est bombé ; la cheminée ; une bouée de sauvetage de chaque bord, à l'avant */
    const [cx, cl, cw, ch] = type === 'mouche' ? [-hl * 0.65 + len * 0.31, len * 0.62, wid * 0.41, 0.24] : [-hl * 0.6 + len * 0.21, len * 0.42, wid * 0.39, 0.22];
    parts.push(makeVaultPart(cx, 0, hH + ch, cl, cw, 0.07, 6, roof, { endCol: roof, endAlpha: 1 }), makeCylPart(cx - cl * 0.3, 0, hH + ch + 0.05, 0.045, 0.14, 8, type === 'vedette' ? '#0f766e' : '#b91c1c', '#1f2937', { smooth: true }),
      ...[-1, 1].map(sd => makeArcBlockPart(hl * 0.55, sd * hw * 0.5, 0.03, 0.06, 0, TAU, hH, 0.025, '#f97316', '#fb923c')));
  }
  return { mesh: GLR.mesh(parts), len };
}

/* ---------- Dessin d'un personnage articulé ---------- */
/* Course d'orientation : un fanion orange et blanc sur chaque balise trouvée */
function pushCourseFlags(I, t) {
  for (const l of COURSE.legs) if (l.found) {
    const M = M4.T(l.x, l.y, W.C.zAt(l.x, l.y));
    pushBox(I, M, 0.02, 0.02, 0.5, '#e5e7eb', 0, 0, 0.25); pushBox(I, M4.mul(M, M4.RZ(0.3 * Math.sin(t * 3 + l.x))), 0.2, 0.012, 0.14, '#f97316', 0.11, 0, 0.42); pushBox(I, M4.mul(M, M4.RZ(0.3 * Math.sin(t * 3 + l.x))), 0.1, 0.014, 0.07, '#f8fafc', 0.16, 0, 0.385, true);
  }
}

export function pushBox(I, M, sx, sy, sz, hex, tx = 0, ty = 0, tz = 0, noLine = false) {
  I.push({ mesh: MESH.cube, M: M4.mul2(M, [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, tx, ty, tz, 1]), tint: tintOf(hex), noLine });
}

/* comme pushBox, avec une boule (galet : corps, tête) ou un cylindre debout (patte) */
export function pushBall(I, M, sx, sy, sz, hex, tx = 0, ty = 0, tz = 0, noLine = false) {
  I.push({ mesh: MESH.ball, M: M4.mul2(M, [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, tx, ty, tz, 1]), tint: tintOf(hex), noLine });
}
function pushCyl(I, M, sx, sy, sz, hex, tx = 0, ty = 0, tz = 0) {
  I.push({ mesh: MESH.cyl, M: M4.mul2(M, [sx, 0, 0, 0, 0, sy, 0, 0, 0, 0, sz, 0, tx, ty, tz, 1]), tint: tintOf(hex), noLine: true });
}

/* un disque plat et translucide posé au sol (flaque) ; une boîte translucide (toit qui s'efface) — rgba de 0 à 1 */
export function pushDisc(I, x, y, z, rx, ry, yaw, rgba) { I.push({ mesh: MESH.disc, M: M4.mul(M4.T(x, y, z), M4.RZ(yaw), M4.S(rx, ry, 1)), tint: rgba, alpha: true, flat: true, noLine: true }); }
export function pushPane(I, x, y, z, sx, sy, sz, rgba) { I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, z), M4.S(sx, sy, sz)), tint: rgba, alpha: true, noLine: true }); }

/* Les balises lumineuses posées sur le plan (ui/draft.js) : une colonne de lumière de la couleur de la balise, un cœur plus vif, un anneau qui bat au sol.
   Carrée, comme tout le reste du décor ; dessinée sans éclairage ni contour, avec les faces translucides. */
export function pushBeacons(I, t) {
  const C = W.C, H = 7;
  for (const s of beacons()) {
    const [x, y] = s.pt, z = Math.max(0, C.zAt(x, y)), [r, g, b] = tintOf(s.col), k = 0.5 + 0.5 * Math.sin(t * 3 + s.beacon * 2), u = (t * 0.6 + s.beacon * 0.3) % 1;
    const add = (mesh, M, a) => I.push({ mesh, M, tint: [r, g, b, a], alpha: true, flat: true, noLine: true });
    add(MESH.cube, M4.mul(M4.T(x, y, z + H / 2), M4.S(0.2, 0.2, H)), 0.2 + 0.08 * k);
    add(MESH.cube, M4.mul(M4.T(x, y, z + H / 2), M4.S(0.07, 0.07, H)), 0.75);
    add(MESH.ring, M4.mul(M4.T(x, y, z + 0.04), M4.S(0.2 + 0.5 * u, 0.2 + 0.5 * u, 1)), 0.8 * (1 - u));
    add(MESH.disc, M4.mul(M4.T(x, y, z + 0.038), M4.S(0.2, 0.2, 1)), 0.5);
  }
}

export function pushShadow(I, x, y, z, rx, ry = rx, yaw = 0) {
  I.push({ mesh: MESH.disc, M: M4.mul(M4.T(x, y, z + 0.013), M4.RZ(yaw), M4.S(rx, ry, 1)), tint: [0.06, 0.09, 0.16, 0.2], alpha: true, flat: true, noLine: true });
}

/* Cheveux selon la coiffure (repère de la tête) */
function pushHair(I, Hj, L, time, seed) {
  const h = L.hair, st = L.hairStyle || (L.long ? 'long' : 'short');
  if (st === 'bald') { pushBox(I, Hj, 0.03, 0.094, 0.036, h, -0.04, 0, 0.04, true); return; }
  if (st === 'curly') { I.push({ mesh: MESH.dome, M: M4.mul(Hj, M4.T(-0.006, 0, 0.078), M4.S(0.066, 0.066, 0.05)), tint: tintOf(h) }); pushBox(I, Hj, 0.04, 0.11, 0.07, h, -0.04, 0, 0.05, true); return; }
  pushBox(I, Hj, 0.094, 0.096, 0.028, h, -0.003, 0, 0.088, true);
  pushBox(I, Hj, 0.026, 0.094, st === 'long' ? 0.11 : 0.062, h, -0.043, 0, st === 'long' ? 0.036 : 0.056, true);
  if (st === 'bun') pushBox(I, Hj, 0.04, 0.04, 0.04, h, -0.05, 0, 0.11, true);
  else if (st === 'pony') { const Pj = M4.mul(Hj, M4.T(-0.055, 0, 0.085), M4.RY(-0.5 - 0.25 * Math.sin(time * 7 + seed))); pushBox(I, Pj, 0.024, 0.026, 0.08, h, 0, 0, -0.04, true); }
  else if (st === 'spiky') for (const [dx, dy] of [[0.02, 0.025], [-0.015, -0.02], [0.025, -0.03], [-0.02, 0.03]]) pushBox(I, Hj, 0.022, 0.022, 0.03, h, dx, dy, 0.108, true);
}

/* Visage : blanc de l'œil et pupille (elle suit le regard), paupières qui clignent, sourcils, nez, oreilles, bouche qui s'ouvre
   quand le personnage parle, joues roses des enfants ; puis lunettes, barbe ou moustache. gaze : −1 (à droite) … 1 (à gauche). */
function pushFace(I, Hj, L, time, seed, o) {
  const blink = (time * 0.7 + seed * 0.37) % 4 < 0.12, dark = '#0f172a', shade = adjustHex(L.skin, 0.9);
  for (const s of [1, -1]) {
    if (blink) pushBox(I, Hj, 0.008, 0.02, 0.003, dark, 0.045, s * 0.021, 0.058, true);
    else { pushBox(I, Hj, 0.006, 0.024, 0.02, '#f8fafc', 0.0445, s * 0.021, 0.058, true); pushBox(I, Hj, 0.008, 0.012, 0.016, dark, 0.045, s * 0.021 + o.gaze * 0.005, 0.057, true); }
    pushBox(I, Hj, 0.006, 0.024, 0.005, L.hair, 0.046, s * 0.021, 0.074 + (o.talking ? 0.002 : 0), true);   /* sourcil */
    pushBox(I, Hj, 0.02, 0.008, 0.022, L.skin, -0.002, s * 0.047, 0.052, true);                              /* oreille */
    if (o.kid) pushBox(I, Hj, 0.004, 0.012, 0.008, '#fda4af', 0.0445, s * 0.03, 0.04, true);
  }
  if (L.nose) pushBox(I, Hj, 0.026, 0.026, 0.026, L.nose, 0.054, 0, 0.045, true);   /* nez de clown */
  else pushBox(I, Hj, 0.012, 0.012, 0.014, shade, 0.048, 0, 0.045, true);                                     /* nez */
  if (L.glasses) { pushBox(I, Hj, 0.006, 0.072, 0.006, '#1e293b', 0.05, 0, 0.066, true); for (const s of [1, -1]) { pushBox(I, Hj, 0.004, 0.028, 0.004, '#334155', 0.051, s * 0.021, 0.07, true); pushBox(I, Hj, 0.004, 0.028, 0.004, '#334155', 0.051, s * 0.021, 0.046, true); } }
  if (L.beard === 'mustache') pushBox(I, Hj, 0.008, 0.04, 0.01, L.hair, 0.047, 0, 0.035, true);
  else if (L.beard) { pushBox(I, Hj, 0.02, 0.08, 0.04, L.beard, 0.038, 0, 0.02, true); return; }
  /* bouche : un sourire fin ; elle s'ouvre et se ferme quand le personnage parle */
  const open = o.talking ? 0.004 + 0.012 * Math.max(0, Math.sin(time * 9 + seed)) : 0.004;
  pushBox(I, Hj, 0.006, o.talking ? 0.02 : 0.026, open, '#7f1d1d', 0.0455, 0, 0.026, true);
}

export function pushPerson(I, p, time) {
  const L = p.look, sc = (p.sc || 1) * PERSON_K, mv = p.mv || 0, ph = p.phase || 0, a = p.emote && time < p.emote.until ? p.emote.k : p.anim || '', seed = p.seed || 0, bw = L.body || 1;
  const elder = L.acc === 'cane', kid = p.role === 'kid', idle = 1 - mv;
  /* --- cycle de marche : ph avance avec la distance parcourue (les pieds ne glissent pas) ; un tour = deux pas ---
     bassin : monte au milieu de l'appui, descend à la pose du talon ; il tourne avec la jambe qui avance, les épaules en sens inverse ;
     jambe : la cuisse balance, le genou plie pendant que le pied passe en l'air, la cheville garde le pied à plat pendant l'appui ;
     à l'arrêt : respiration, poids qui passe d'une jambe à l'autre ; en virage, le corps penche vers l'intérieur. */
  const A = (p.run ? 0.95 : 0.6) * mv * (elder ? 0.55 : 1) * (kid ? 1.15 : 1);
  const bounce = mv * (p.run ? 0.03 : 0.013) * -Math.cos(2 * ph) + (kid ? 0.012 * mv * Math.abs(Math.sin(ph)) : 0);
  const breath = idle * Math.sin(time * 1.8 + seed), shift = idle * Math.sin(time * 0.45 + seed * 2);
  const hipYaw = 0.13 * mv * Math.sin(ph), shYaw = -0.16 * mv * Math.sin(ph) * (p.run ? 1.4 : 1);
  const bank = clamp((p.turn || 0) * 0.045, -0.2, 0.2) * mv;
  const lean = (p.run ? 0.22 : 0.07) * mv + (a === 'inspect' ? 0.42 : 0) + (elder ? 0.16 : 0) + (a === 'phone' ? 0.06 : 0);
  /* tilt : il bascule en arrière (touché par une flèche) ; squash : il est aplati (la boule de pierre) — voir game/hazards.js */
  /* M : il est assis dans un bolide (kart/bolides.js), c'est lui qui le porte */
  const sq = p.squash ?? 1, sit = !!p.M, R = M4.mul(p.M || M4.mul(M4.T(p.x, p.y, p.z), M4.RZ(p.yaw), M4.RY(-(p.tilt || 0))), M4.S(sc * (1 + (1 - sq) * 0.5), sc * (1 + (1 - sq) * 0.5), sc * sq));
  const Pv = M4.mul(R, M4.T(0, 0.007 * mv * Math.cos(ph) + 0.006 * shift, 0.165 + bounce - 0.004 * Math.abs(shift)), M4.RX(bank + 0.03 * shift), M4.RZ(hipYaw));
  const B = M4.mul(Pv, M4.RZ(shYaw - hipYaw), M4.RY(lean), M4.RX(-0.02 * shift));
  if (!p.M) pushShadow(I, p.x, p.y, p.z, 0.12 * sc);
  for (const s of [1, -1]) {
    const lp = ph + (s > 0 ? 0 : Math.PI), fwd = Math.cos(lp), th = sit ? 1.45 : A * Math.sin(lp);
    const swing = Math.max(0, fwd), stance = clamp(0.5 - fwd * 1.5, 0, 1);
    const kn = sit ? 0.35 : mv * (0.12 + (p.run ? 1.5 : 1.05) * Math.pow(swing, 1.3)) + 0.06 * idle * Math.max(0, -s * shift);
    const Jh = M4.mul(Pv, M4.T(0, s * 0.034 * bw, 0), M4.RY(-th));
    pushBox(I, Jh, 0.05, 0.05, 0.085, L.pant, 0, 0, -0.04, true);
    const Jk = M4.mul(Jh, M4.T(0, 0, -0.08), M4.RY(kn));
    pushBox(I, Jk, 0.046, 0.046, 0.08, L.skirt ? L.skin : L.pant, 0, 0, -0.04, true);
    /* cheville : à plat pendant l'appui, pointe baissée au décollage, relevée avant la pose */
    const ank = (th - kn) * stance * 0.9 + (1 - stance) * mv * 0.4 * Math.sin(lp);
    const Ja = M4.mul(Jk, M4.T(0, 0, -0.07), M4.RY(ank));
    pushBox(I, Ja, 0.078, 0.05, 0.03, L.shoe || '#1e293b', 0.014, 0, 0, true);
  }
  if (L.dress || L.detective) pushBox(I, B, L.detective ? 0.1 : 0.098, 0.154 * bw, L.detective ? 0.08 : 0.1, L.coat, 0, 0, L.detective ? -0.03 : -0.04);
  if (L.skirt) pushBox(I, B, 0.104, 0.16 * bw, 0.075, L.pant, 0, 0, -0.03);
  pushBox(I, B, 0.09 * bw * (1 + 0.035 * breath), 0.144 * bw, 0.146, L.coat, 0, 0, 0.073);
  if (L.stripes) for (const z of [0.05, 0.1]) pushBox(I, B, 0.093 * bw, 0.147 * bw, 0.016, L.stripes, 0, 0, z, true);
  if (L.detective) pushBox(I, B, 0.094, 0.148, 0.018, '#5b4636', 0, 0, 0.03, true);
  /* détails du vêtement, selon le personnage : boutons, fermeture éclair ou poches ; une ceinture quand on voit le pantalon */
  if (!L.apron && !L.detective && !L.stripes) {
    const kind = Math.floor(seed * 7.3 + 0.5) % 3, light = adjustHex(L.coat, 1.3), deep = adjustHex(L.coat, 0.78);
    if (kind === 0) for (const z of [0.045, 0.08, 0.115]) pushBox(I, B, 0.006, 0.012, 0.012, light, 0.045 * bw, 0, z, true);
    else if (kind === 1) pushBox(I, B, 0.004, 0.008, 0.13, deep, 0.045 * bw, 0, 0.073, true);
    else for (const s of [1, -1]) pushBox(I, B, 0.004, 0.034, 0.026, deep, 0.045 * bw, s * 0.04 * bw, 0.04, true);
    if (!L.dress && !L.skirt) { pushBox(I, B, 0.093 * bw, 0.147 * bw, 0.012, '#3f3f46', 0, 0, 0.006, true); pushBox(I, B, 0.006, 0.018, 0.014, '#d4af37', 0.046 * bw, 0, 0.006, true); }
  }
  pushBox(I, B, 0.074, 0.1, 0.022, L.scarf || L.collar || '#f8fafc', 0.012, 0, 0.15, true);
  if (L.scarf) pushBox(I, B, 0.012, 0.03, 0.07, L.scarf, 0.05, 0.03, 0.115, true);
  if (L.apron) pushBox(I, B, 0.012, 0.112, 0.17, '#ffffff', 0.048, 0, 0.04);
  if (L.acc === 'backpack') pushBox(I, B, 0.045, 0.1, 0.11, L.accCol, -0.067, 0, 0.085);
  if (L.acc === 'surf') pushBox(I, B, 0.42, 0.03, 0.11, L.accCol || '#06b6d4', 0.02, -0.125, 0.06);
  if (L.acc === 'camera') { pushBox(I, B, 0.03, 0.06, 0.04, '#111827', 0.058, 0, 0.09, true); pushBox(I, B, 0.02, 0.02, 0.02, '#64748b', 0.075, 0, 0.09, true); }
  /* tête : regarde autour à l'arrêt, baisse les yeux sur son téléphone, hoche la tête en écoutant */
  let hy = (1 - mv) * 0.4 * Math.sin(time * 0.6 + seed * 3), hp = 0;
  /* un personnage à l'arrêt tourne la tête vers le détective qui s'approche (progressivement : pas de sursaut) */
  const Pl = W.player, dP = Pl && p !== Pl && !p.M ? Math.hypot(Pl.x - p.x, Pl.y - p.y) : 9, notice = clamp((1.7 - dP) / 0.6, 0, 1) * idle;
  if (notice > 0) hy = lerp(hy, clamp(angDiff(Math.atan2(Pl.y - p.y, Pl.x - p.x), p.yaw), -1.1, 1.1), notice);
  if (a === 'inspect') hp = 0.25; else if (a === 'phone' || a === 'watch') { hp = 0.35; hy *= 0.2; } else if (a === 'listen') { hp = 0.08 + 0.08 * Math.sin(time * 4 + seed); hy = 0; } else if (a === 'talk' || a === 'chat') hy = 0.15 * Math.sin(time * 1.3 + seed);
  /* la tête reste tournée vers l'avant pendant que les épaules balancent, et compense l'inclinaison du buste */
  const Hj = M4.mul(B, M4.T(0, 0, 0.158 + 0.002 * breath), M4.RZ(hy - shYaw * 0.8), M4.RY(hp - lean * 0.6), M4.RX(-bank * 0.7), M4.S(kid ? 1.12 : 1));
  pushBox(I, Hj, 0.088, 0.088, 0.088, L.skin, 0, 0, 0.05);
  pushFace(I, Hj, L, time, seed, { gaze: clamp(hy * 1.5, -1, 1) * (1 - notice), talking: a === 'talk' || a === 'chat', kid });
  if (L.hat !== 'toque') pushHair(I, Hj, L, time, seed);
  if (L.hat === 'fedora') { pushBox(I, Hj, 0.15, 0.15, 0.014, L.hatCol, 0, 0, 0.104); pushBox(I, Hj, 0.094, 0.094, 0.042, L.hatCol, 0, 0, 0.13); pushBox(I, Hj, 0.097, 0.097, 0.012, '#27272a', 0, 0, 0.116, true); }
  else if (L.hat === 'cap') { pushBox(I, Hj, 0.096, 0.096, 0.026, L.hatCol, 0, 0, 0.108); pushBox(I, Hj, 0.05, 0.08, 0.01, L.hatCol, 0.066, 0, 0.1, true); }
  else if (L.hat === 'beret') pushBox(I, Hj, 0.116, 0.116, 0.024, L.hatCol, -0.008, 0.008, 0.108);
  else if (L.hat === 'toque') { pushBox(I, Hj, 0.092, 0.092, 0.022, '#f8fafc', 0, 0, 0.105); pushBox(I, Hj, 0.078, 0.078, 0.07, '#ffffff', 0, 0, 0.15); }
  else if (L.hat === 'straw') { pushBox(I, Hj, 0.17, 0.17, 0.012, '#eab308', 0, 0, 0.104); pushBox(I, Hj, 0.09, 0.09, 0.034, '#facc15', 0, 0, 0.126); }
  else if (L.hat === 'helmet') pushBox(I, Hj, 0.1, 0.1, 0.045, L.hatCol, 0, 0, 0.115);
  else if (L.hat === 'top') { pushBox(I, Hj, 0.15, 0.15, 0.012, L.hatCol, 0, 0, 0.104); pushBox(I, Hj, 0.09, 0.09, 0.1, L.hatCol, 0, 0, 0.16); pushBox(I, Hj, 0.093, 0.093, 0.016, '#dc2626', 0, 0, 0.122, true); }
  else if (L.hat === 'crown') { pushBox(I, Hj, 0.1, 0.1, 0.026, L.hatCol, 0, 0, 0.11); for (const [cx, cy] of [[0.04, 0.04], [0.04, -0.04], [-0.04, 0.04], [-0.04, -0.04]]) pushBox(I, Hj, 0.02, 0.02, 0.03, L.hatCol, cx, cy, 0.136, true); pushBox(I, Hj, 0.014, 0.014, 0.014, '#dc2626', 0.05, 0, 0.11, true); }
  else if (L.hat === 'santa') { pushBox(I, Hj, 0.1, 0.1, 0.022, '#ffffff', 0, 0, 0.104); pushBox(I, Hj, 0.085, 0.085, 0.05, '#dc2626', 0, 0, 0.14); pushBox(I, Hj, 0.05, 0.05, 0.04, '#dc2626', -0.03, 0, 0.175, true); pushBox(I, Hj, 0.03, 0.03, 0.03, '#ffffff', -0.06, 0, 0.19 + 0.006 * Math.sin(time * 6 + seed), true); }
  else if (L.hat === 'witch') { pushBox(I, Hj, 0.17, 0.17, 0.012, '#1c1917', 0, 0, 0.104); I.push({ mesh: MESH.cone, M: M4.mul(Hj, M4.T(0, 0, 0.11), M4.S(0.055, 0.055, 0.16)), tint: tintOf('#1c1917') }); pushBox(I, Hj, 0.1, 0.1, 0.014, '#7c3aed', 0, 0, 0.117, true); }
  else if (L.hat === 'ears') for (const e of [1, -1]) { const Ej = M4.mul(Hj, M4.T(0, e * 0.025, 0.1), M4.RX(e * (0.12 + 0.08 * Math.sin(time * 3 + seed)))); pushBox(I, Ej, 0.016, 0.03, 0.09, '#f8fafc', 0, 0, 0.045, true); pushBox(I, Ej, 0.006, 0.016, 0.06, '#f9a8d4', 0.01, 0, 0.045, true); }
  /* bras : s = 1 bras droit, s = −1 bras gauche */
  const speak = Math.sin(time * 5 + seed);
  for (const s of [1, -1]) {
    const ap = ph + (s > 0 ? 0 : Math.PI), fw = Math.max(0, -Math.sin(ap));   /* le bras avance quand la jambe du même côté recule */
    let ua = -A * 0.9 * Math.sin(ap) + 0.04 * breath, el = 0.2 + mv * (p.run ? 1.25 : 0.25 + 0.4 * fw), spread = 0.03 * idle;
    if (a === 'cheer') { ua = 2.85; el = 0.2 + 0.25 * Math.sin(time * 11 + s); spread = -0.28; }   /* les deux bras en l'air */
    else if (a === 'hang') { ua = 3.05; el = 0.05; spread = -0.05; }   /* suspendu par les bras (trapèze, tyrolienne, liane) */
    else if (sit) { ua = 1.12 + s * 0.22 * (p.vire || 0); el = 0.5; spread = 0.12; }   /* les mains sur le volant, qui tournent avec lui */
    else if (a === 'fly') { ua = 1.57 + 1.45; el = 0; spread = -0.1; }   /* les bras en avant, comme un boulet */
    else if (s === -1) {
      if (a === 'think') { ua = 2.25; el = 2.05 + 0.1 * Math.sin(time * 5); }   /* la main sur la tête */
      else if (a === 'wave') { ua = 2.7; el = 0.35 + 0.45 * Math.sin(time * 9); spread = -0.25; }
      else if (a === 'talk' || a === 'chat') { ua = 0.85 + 0.22 * speak; el = 1.15 + 0.2 * Math.sin(time * 3.1); }
      else if (a === 'inspect') { ua = 1.15; el = 0.55; }
      else if (a === 'phone') { ua = 0.55; el = 1.65; }
      else if (a === 'stretch') { ua = 2.9; el = 0.1; spread = -0.2 * Math.sin(time * 2); }
      else if (L.acc === 'magnifier') { ua = 0.45 + ua * 0.3; el = 1.25; }
      else if (L.acc === 'umbrella' || L.acc === 'torch') { ua = 0.35; el = 1.7; }
    } else {
      if (a === 'talk') { ua = 0.3; el = 0.9; }
      else if (a === 'chat') { ua = 0.5 + 0.3 * Math.max(0, -speak); el = 1.0; spread = 0.15; }
      else if (a === 'watch') { ua = 0.7; el = 1.6; spread = -0.3; }
      else if (a === 'stretch') { ua = 2.9; el = 0.1; spread = 0.2 * Math.sin(time * 2); }
      else if (elder) { ua = 0.35 + 0.15 * mv * Math.sin(ph); el = 0.3; }
      else if (L.acc === 'bag') { ua *= 0.35; el = 0.12; }   /* le bras qui porte le sac balance peu */
    }
    const Js = M4.mul(B, M4.T(0, s * 0.09 * bw, 0.13), M4.RX(spread * s), M4.RY(-ua));
    pushBox(I, Js, 0.036, 0.036, 0.07, L.coat, 0, 0, -0.035, true);
    const Je = M4.mul(Js, M4.T(0, 0, -0.07), M4.RY(-el));
    pushBox(I, Je, 0.032, 0.032, 0.06, L.coat, 0, 0, -0.03, true);
    pushBox(I, Je, 0.03, 0.03, 0.028, L.skin, 0, 0, -0.072, true);
    if (s === -1 && L.acc === 'magnifier') {
      pushBox(I, Je, 0.012, 0.012, 0.05, '#5b4636', 0, 0, -0.105, true);
      pushBox(I, Je, 0.012, 0.064, 0.064, '#1e293b', 0, 0, -0.158);
      I.push({ mesh: MESH.cube, M: M4.mul2(Je, [0.016, 0, 0, 0, 0, 0.046, 0, 0, 0, 0, 0.046, 0, 0, 0, -0.158, 1]), tint: [0.73, 0.9, 0.99, 0.7], alpha: true, noLine: true });
    }
    if (s === -1 && a === 'phone') pushBox(I, Je, 0.014, 0.034, 0.05, '#111827', 0.016, 0, -0.08, true);
    if (s === 1 && L.acc === 'bag') { pushBox(I, Je, 0.034, 0.075, 0.08, L.accCol, 0, 0, -0.125); pushBox(I, Je, 0.008, 0.02, 0.03, '#78350f', 0, 0, -0.085, true); }
  }
  if (elder) {   /* canne : posée au sol à chaque pas */
    const cz = 0.09 + 0.02 * mv * Math.max(0, Math.sin(ph));
    const Cj = M4.mul(R, M4.T(0.1 + 0.03 * mv * Math.sin(ph), 0.1 * bw, cz), M4.RY(0.12));
    pushBox(I, Cj, 0.014, 0.014, 0.19, '#78350f', 0, 0, -0.005, true); pushBox(I, Cj, 0.04, 0.014, 0.014, '#78350f', 0.015, 0, 0.09, true);
  }
  if (L.acc === 'torch') {   /* la torche : un manche, une flamme qui danse */
    pushBox(I, B, 0.016, 0.016, 0.16, '#78350f', 0.06, -0.09, 0.2, true);
    for (const [k, col] of [[1, '#f97316'], [0.6, '#fde047']]) I.push({ mesh: MESH.cone, M: M4.mul(B, M4.T(0.06, -0.09, 0.28), M4.S(0.03 * k, 0.03 * k, (0.09 + 0.02 * Math.sin(time * 11 + seed)) * k)), tint: tintOf(col), noLine: true });
  }
  if (L.acc === 'umbrella') {
    pushBox(I, B, 0.012, 0.012, 0.3, '#334155', 0.06, -0.09, 0.22, true);
    I.push({ mesh: MESH.dome, M: M4.mul(B, M4.T(0.06, -0.09, 0.35), M4.S(0.2, 0.2, 0.09)), tint: tintOf(L.accCol) });
  }
}

/* chien / chat */
/* une petite bête (tortue, lapin, manchot…) : une seule pièce, qui se dandine, sautille ou rampe selon l'espèce */
const _smallMesh = new Map(), SMALL_SC = { tortue: 0.8, singe: 0.85, mouton: 0.85, triceratops: 0.8, lama: 0.85 };   /* les plus grosses sont ramenées à la taille d'un chien */
function pushSmallPet(I, d, time) {
  if (!_smallMesh.has(d.kind)) _smallMesh.set(d.kind, GLR.mesh(smallPetParts(d.kind)));
  const sc = (d.sc || 1) * (SMALL_SC[d.kind] || 1.05), mv = d.mv || 0, ph = (d.phase || 0) * 0.55, hops = d.kind === 'lapin' || d.kind === 'singe', breathe = 1 + 0.02 * Math.sin(time * 2.2 + (d.seed || 0));
  const up = d.kind === 'perroquet' ? 0.02 + mv * (0.22 + 0.03 * Math.sin(time * 9)) : hops ? Math.abs(Math.sin(ph)) * 0.07 * mv : Math.abs(Math.sin(ph)) * 0.01 * mv;
  pushShadow(I, d.x, d.y, d.z, 0.1 * sc, 0.07 * sc, d.yaw);
  I.push({ mesh: _smallMesh.get(d.kind), M: M4.mul(M4.T(d.x, d.y, d.z + up), M4.RZ(d.yaw), M4.RX(hops ? 0 : 0.16 * mv * Math.sin(ph)), M4.RY(hops ? -0.2 * mv * Math.cos(ph) : 0), M4.S(sc, sc, sc * breathe * (d.nap ? 0.9 : 1))) });
}

export function pushPet(I, d, time) {
  if (isSmallPet(d.kind)) { pushSmallPet(I, d, time); return; }
  const cat = d.kind === 'cat', sc = (d.sc || 1) * PERSON_K * (d.breed === 'small' ? 0.72 : 1), mv = d.mv || 0, ph = (d.phase || 0) * 1.6;
  const lg = d.breed === 'long' ? 1.45 : 1, lh = d.breed === 'long' ? 0.6 : 1;   /* teckel : long et bas sur pattes */
  const R = M4.mul(d.M || M4.mul(M4.T(d.x, d.y, d.z), M4.RZ(d.yaw)), M4.S(sc));   /* M : au volant d'un bolide */
  if (!d.M) pushShadow(I, d.x, d.y, d.z, 0.09 * sc, 0.05 * sc, d.yaw);
  const sit = d.sit ? 1 : 0, trot = mv * Math.abs(Math.sin(ph)), breathe = (1 - mv) * Math.sin(time * 2.4 + (d.seed || 0));
  /* trot : le corps rebondit à chaque foulée et tangue un peu ; au repos, il respire */
  const Bd = M4.mul(R, M4.T(0, 0, 0.075 - 0.046 * (1 - lh) + 0.012 * trot + 0.002 * breathe), M4.RY(-0.5 * sit + 0.07 * mv * Math.sin(ph * 2)), M4.RX(d.nap ? 0 : 0.05 * mv * Math.sin(ph)));
  pushBall(I, Bd, 0.18 * lg, 0.085, 0.088, d.col, 0, 0, 0); pushBall(I, Bd, 0.09, 0.08, 0.05, d.col2 || d.col, 0.03 * lg, 0, -0.022, true);   /* le corps, le poitrail plus clair */
  const Hd = M4.mul(Bd, M4.T(0.085 * lg, 0, 0.045), M4.RY(0.5 * sit - 0.12 * mv * Math.sin(ph * 2 + 0.6) + (d.nap ? 0.5 : 0)), M4.RZ((d.nap ? 0.05 : 0.25) * Math.sin(time * 0.9 + (d.seed || 0))));
  pushBall(I, Hd, 0.084, 0.08, 0.074, d.col2 || d.col, 0, 0, 0);
  pushBall(I, Hd, cat ? 0.034 : 0.046, cat ? 0.04 : 0.04, cat ? 0.028 : 0.032, cat ? '#fef3c7' : adjustHex(d.col, 0.8), cat ? 0.036 : 0.044, 0, -0.012, true);   /* le museau */
  pushBall(I, Hd, 0.014, 0.016, 0.012, cat ? '#f472b6' : '#0f172a', cat ? 0.052 : 0.066, 0, -0.004, true);   /* la truffe */
  for (const s of [1, -1]) pushBall(I, Hd, 0.014, 0.014, 0.016, d.nap ? d.col : '#0f172a', 0.034, s * 0.022, 0.012, true);
  for (const s of [1, -1]) {
    if (cat) I.push({ mesh: MESH.cone, M: M4.mul2(Hd, [0.016, 0, 0, 0, 0, 0.018, 0, 0, 0, 0, 0.04, 0, -0.004, s * 0.024, 0.026, 1]), tint: tintOf(d.col), noLine: true });   /* oreilles pointues */
    else pushBall(I, M4.mul(Hd, M4.T(-0.012, s * 0.036, 0.022), M4.RX(s * (0.5 + 0.15 * mv * Math.sin(ph * 2)))), 0.03, 0.014, 0.05, adjustHex(d.col, 0.72), 0, 0, -0.016, true);   /* oreilles tombantes, qui battent au trot */
  }
  if (d.mask) pushBall(I, Hd, 0.03, 0.084, 0.026, '#0f172a', 0.026, 0, 0.012, true);
  [[0.05, 0.022, 1], [0.05, -0.022, -1], [-0.05, 0.022, -1], [-0.05, -0.022, 1]].forEach(([lx, ly, s]) => {
    /* pattes en diagonale ; la patte se replie quand elle avance */
    const sw = s * Math.sin(ph), J = M4.mul(R, M4.T(lx * lg, ly, 0.045 * lh + 0.012 * trot), M4.RY(-0.7 * mv * sw - (lx < 0 ? 0.9 * sit : 0)));
    pushCyl(I, J, 0.024, 0.024, 0.028 * lh, adjustHex(d.col, 0.85), 0, 0, -0.012 * lh);
    const Jp = M4.mul(J, M4.T(0, 0, -0.024 * lh), M4.RY(0.9 * mv * Math.max(0, s * Math.cos(ph))));
    pushCyl(I, Jp, 0.021, 0.021, 0.024 * lh, adjustHex(d.col, 0.78), 0, 0, -0.011 * lh);
    pushBall(I, Jp, 0.03, 0.026, 0.014, d.col2 || adjustHex(d.col, 0.7), 0.004, 0, -0.022 * lh, true);   /* le bout de la patte */
  });
  const Tj = M4.mul(Bd, M4.T(-0.075 * lg, 0, 0.02), M4.RZ((cat ? 0.5 : 0.5 + 0.3 * mv) * Math.sin(time * (cat ? 2 : 9 + 5 * mv) + (d.seed || 0))), M4.RY(cat ? 1.25 : 0.7));
  pushBall(I, Tj, cat ? 0.11 : 0.07, 0.022, 0.022, d.col2 || d.col, cat ? -0.05 : -0.03, 0, 0, true);
  if (cat) pushBall(I, Tj, 0.03, 0.026, 0.026, d.col, -0.1, 0, 0, true);
}

/* pigeon ou mouette : picore (tête qui plonge), marche, vole (ailes qui battent) */
export function pushBird(I, b, time) {
  const sc = b.bat ? 1 : b.gull ? 1.5 : 1, fly = b.st === 'fly' || b.gull, R = M4.mul(M4.T(b.x, b.y, b.z), M4.RZ(b.yaw), M4.S(sc * PERSON_K * (b.near ?? 1)));
  if (!b.gull) pushShadow(I, b.x, b.y, W.C.zAt(b.x, b.y), 0.05, 0.03, b.yaw);
  const body = M4.mul(R, M4.T(0, 0, fly ? 0.02 : 0.05));
  pushBall(I, body, 0.12, 0.068, 0.066, b.col, 0, 0, 0);
  pushBox(I, body, 0.05, 0.04, 0.02, adjustHex(b.col, 0.8), -0.07, 0, 0.005, true);
  const peck = b.st === 'peck' ? Math.max(0, Math.sin(time * 6 + b.seed)) : 0;
  const Hd = M4.mul(body, M4.T(0.05, 0, 0.04), M4.RY(peck * 1.1));
  pushBall(I, Hd, 0.054, 0.05, 0.05, b.bat ? '#111827' : b.gull ? '#f8fafc' : '#475569', 0.01, 0, 0.01);
  pushBox(I, Hd, 0.025, 0.012, 0.012, b.gull ? '#f59e0b' : '#1e293b', 0.04, 0, 0.005, true);
  if (!b.gull) pushBox(I, Hd, 0.008, 0.042, 0.012, '#10b981', -0.005, 0, -0.01, true);
  if (fly) {
    const flap = b.bat ? 0.8 * Math.sin(time * 16 + b.seed) : b.gull ? 0.25 * Math.sin(time * 3 + b.seed) : 0.9 * Math.sin(time * 22 + b.seed);
    for (const s of [1, -1]) { const Wj = M4.mul(body, M4.T(0, s * 0.025, 0.02), M4.RX(s * flap)); pushBox(I, Wj, 0.06, 0.12 * (b.gull ? 1.4 : 1), 0.01, adjustHex(b.col, 0.9), 0, s * 0.06, 0, true); }
  } else for (const s of [1, -1]) pushBox(I, R, 0.008, 0.008, 0.03, '#f97316', 0, s * 0.015, 0.012, true);
}

/* décor vivant du ciel et des jardins (game/fauna.js) : vol d'oiseaux en V, montgolfière, papillon */
export function pushSky(I, o, time) {
  if (o.kind === 'flock') {
    for (let i = 0; i < o.n; i++) {
      const k = Math.ceil(i / 2), s = i % 2 ? 1 : -1, bx = -k * 0.34, by = s * k * 0.26, ca = Math.cos(o.yaw), sa = Math.sin(o.yaw);
      pushBird(I, { x: o.x + bx * ca - by * sa, y: o.y + bx * sa + by * ca, z: o.z + 0.06 * Math.sin(time * 2 + i), yaw: o.yaw, gull: true, st: 'glide', seed: o.seed + i * 1.7, col: '#475569', near: o.near }, time * 2.4);
    }
    return;
  }
  if (o.kind === 'butterfly') {
    const R = M4.mul(M4.T(o.x, o.y, o.z), M4.RZ(o.yaw)), flap = 0.9 * Math.sin(time * 14 + o.seed);
    pushBox(I, R, 0.05, 0.012, 0.012, '#1f2937', 0, 0, 0, true);
    for (const s of [1, -1]) pushBox(I, M4.mul(R, M4.RX(s * flap)), 0.045, 0.05, 0.004, o.col, 0, s * 0.028, 0, true);
    return;
  }
  /* montgolfière : l'enveloppe en trois étages rayés, la jupe, la nacelle ; elle se balance doucement et son ombre court sur la ville */
  const z = o.z + 0.12 * Math.sin(time * 0.6 + o.seed), M = M4.mul(M4.T(o.x, o.y, z), M4.RZ(time * 0.08 + o.seed), M4.S(o.near ?? 1)), [a, b] = o.cols;
  pushShadow(I, o.x, o.y, W.C.zAt(o.x, o.y), 0.42 * (o.near ?? 1), 0.42 * (o.near ?? 1), 0);
  pushBall(I, M, 0.84, 0.84, 1.08, a, 0, 0, 1.18); pushBall(I, M, 0.87, 0.87, 0.34, b, 0, 0, 1.2, true); pushBall(I, M, 0.7, 0.7, 0.2, b, 0, 0, 1.52, true); pushBall(I, M, 0.62, 0.62, 0.2, b, 0, 0, 0.86, true);   /* l'enveloppe ronde et ses trois ceintures */
  I.push({ mesh: MESH.cone, M: M4.mul(M, M4.T(0, 0, 0.74), M4.S(0.2, 0.2, -0.3)), tint: tintOf(b), noLine: true });   /* la jupe, pointe en bas */
  for (const [dx, dy] of [[0.09, 0.09], [-0.09, 0.09], [0.09, -0.09], [-0.09, -0.09]]) pushBox(I, M, 0.012, 0.012, 0.3, '#44403c', dx, dy, 0.18, true);
  pushBox(I, M, 0.22, 0.22, 0.16, '#92400e', 0, 0, 0.04);
}

/* cane (brune) ou caneton (jaune), qui flotte en se balançant */
export function pushDuck(I, d, time) {
  const z = (W.C.waterZ ?? WATER_Z) + Math.sin(time * 2 + d.seed) * 0.006, k = d.mom ? 1 : 0.55;
  const R = M4.mul(M4.T(d.x, d.y, z), M4.RZ(d.yaw), M4.RX(Math.sin(time * 1.7 + d.seed) * 0.08), M4.S(k * PERSON_K));
  const col = d.mom ? '#a16207' : '#fde047';
  pushBall(I, R, 0.19, 0.11, 0.08, col, 0, 0, 0.02);
  pushBox(I, R, 0.05, 0.07, 0.03, d.mom ? '#78350f' : '#facc15', -0.08, 0, 0.05, true);
  const Hd = M4.mul(R, M4.T(0.07, 0, 0.07), M4.RZ(0.3 * Math.sin(time * 0.8 + d.seed)));
  pushBall(I, Hd, 0.07, 0.066, 0.07, d.mom ? '#166534' : '#fde047', 0, 0, 0.02);
  pushBox(I, Hd, 0.04, 0.03, 0.014, '#f97316', 0.045, 0, 0.012, true);
  pushBox(I, Hd, 0.008, 0.058, 0.01, '#0f172a', 0.02, 0, 0.03, true);
}

export function pushVehicle(I, v, C) {
  const S = v.spec, fx = Math.cos(v.yaw), fy = Math.sin(v.yaw);
  const zF = C.zAt(v.x + fx * S.span, v.y + fy * S.span), zR = C.zAt(v.x - fx * S.span, v.y - fy * S.span);
  const z = Math.max((zF + zR) / 2, C.zAt(v.x, v.y) - 0.03), pitch = -Math.atan2(zF - zR, S.span * 2);
  /* suspension : la caisse pique du nez au freinage, se cabre à l'accélération et vibre un peu en roulant */
  const dive = clamp((v.acc || 0) * -0.035, -0.05, 0.07), hum = Math.sin(v.wAng * 0.5) * 0.004 * Math.min(1, v.cur);
  const Bm = M4.mul(M4.T(v.x, v.y, z + hum), M4.RZ(v.yaw), M4.RY(pitch + dive), M4.S(S.k));
  v.z = z;
  pushShadow(I, v.x, v.y, z, S.half * 0.95, S.two ? 0.08 : 0.22, v.yaw);
  I.push({ mesh: S.mesh, M: Bm });
  for (const [wx, wy] of S.wheels) I.push({ mesh: S.wheel, M: M4.mul(Bm, M4.T(wx, wy, S.rW), M4.RY(v.wAng)) });
  const tl = v.braking ? '#ff2a2a' : '#8f1d1d';
  if (!S.two) { pushBox(I, Bm, 0.025, 0.07, 0.048, tl, S.rear, -0.115, 0.154, true); pushBox(I, Bm, 0.025, 0.07, 0.048, tl, S.rear, 0.115, 0.154, true); }
  else pushBox(I, Bm, 0.02, 0.04, 0.03, tl, S.rear, 0, 0.2, true);
}

/* Messages codés (game/sacoche.js). Un papier à ramasser flotte et tourne. Un support est un poteau qui porte, tourné vers l'entrée du lieu :
   un panneau gravé, la lanterne qui clignote le message en morse, ou la guirlande dont les lampions sont ceux du message. */
const SIGN_COL = { romains: ['#a8a29e', '#e7e5e4'], mayas: ['#78716c', '#b5b38a'], egypte: ['#b45309', '#fde68a'], braille: ['#64748b', '#f8fafc'], mots: ['#78350f', '#fef3c7'], encre: ['#78350f', '#ffffff'], morse: ['#334155', '#fde047'], lampions: ['#78350f', '#78350f'] };
/* Le casse-tête en cours, sur sa table (game/tabletop.js) : tout est rond, tout bouge.
   Hanoï : trois piquets, les disques posés, celui qu'on tient en l'air, celui qui voyage. Récipients : fontaine, deux bocaux de verre où l'eau monte, bonde, filet d'eau qui coule. */
function pushTable(I) {
  const T = TABLE; if (!T.g) return;
  const k = T.pop * T.pop * (3 - 2 * T.pop), n = T.G.spots(), R = n === 3 ? 1.36 : 1.5, O = M4.mul(M4.T(T.x, T.y, T.z), M4.S(k * SC, k * SC, k * SC)), at = i => { const s = spotOf(i); return [(s.x - T.x) / SC, (s.y - T.y) / SC]; };
  const cyl = (dia, h, hex, x, y, z) => pushCyl(I, O, dia, dia, h, hex, x, y, z + h / 2), glass = (dia, h, x, y, z, a) => I.push({ mesh: MESH.cyl, M: M4.mul(O, M4.T(x, y, z + h / 2), M4.S(dia, dia, h)), tint: [0.78, 0.92, 1, a], alpha: true, noLine: true });
  cyl(0.5, 0.03, '#7c5a3a', 0, 0, 0); cyl(0.11, TOP - 0.04, '#8a6a47', 0, 0, 0.03); cyl(R, 0.04, '#b98d5b', 0, 0, TOP - 0.04); cyl(R - 0.08, 0.006, '#d2a877', 0, 0, TOP);   /* le guéridon */
  pushShadow(I, T.x, T.y, T.z, R * 0.6 * k * SC, R * 0.6 * k * SC, 0.2);
  if (T.st.pegs) {
    const dia = d => 0.13 + 0.2 * d / T.st.n, zOf = j => TOP + 0.03 + j * 0.05, A = T.anim;
    for (let i = 0; i < 3; i++) {
      const can = T.held !== null && !T.won && i !== T.held && !(T.st.pegs[i].length && T.st.pegs[i][T.st.pegs[i].length - 1] < T.st.pegs[T.held][T.st.pegs[T.held].length - 1]);   /* une tour où l'on peut poser le disque soulevé */
      const [x, y] = at(i); cyl(0.34, 0.024, T.held === i && !T.won ? '#f59e0b' : can ? '#86efac' : '#8a6a47', x, y, TOP + 0.006); cyl(0.032, 0.36, '#5b3a1e', x, y, TOP + 0.03); pushBall(I, O, 0.05, 0.05, 0.05, '#5b3a1e', x, y, TOP + 0.39, true);
      T.st.pegs[i].forEach((d, j) => {
        let px = x, py = y, pz = zOf(j); const top = j === T.st.pegs[i].length - 1;
        if (A && top && i === A.b && d === A.disc) {   /* il monte, traverse, redescend */
          const [ax, ay] = at(A.a), u = A.t, up = TOP + 0.5, m = Math.min(1, Math.max(0, (u - 0.3) / 0.4)), e = m * m * (3 - 2 * m);
          px = ax + (x - ax) * e; py = ay + (y - ay) * e; pz = u < 0.3 ? zOf(A.from) + (up - zOf(A.from)) * (u / 0.3) : u > 0.7 ? up + (zOf(j) - up) * ((u - 0.7) / 0.3) : up;
        } else if (top && T.held === i && !T.won) { const e = T.lift * T.lift * (3 - 2 * T.lift); pz += (TOP + 0.5 - pz) * e + Math.sin(T.t * 5) * 0.012; }   /* celui qu'on a soulevé : au-dessus du piquet */
        const sk = T.st.skin, c = sk.cols[(d - 1) % sk.cols.length];
        if (sk.forme === 'dome') { cyl(dia(d), 0.014, adjustHex(c, 0.8), px, py, pz); pushBall(I, O, dia(d) * 0.9, dia(d) * 0.9, 0.11, c, px, py, pz + 0.012, true); }   /* un chapeau : un bord, une calotte bombée */
        else { cyl(dia(d), 0.046, c, px, py, pz); cyl(dia(d) - 0.03, 0.006, sk.forme === 'glace' ? '#ffffff' : adjustHex(c, 1.25), px, py, pz + 0.046); }
      });
    }
    return;
  }
  const A = T.anim, rim = i => (i === 0 ? TOP + 0.4 : i === 3 ? TOP + 0.02 : TOP + 0.03 + jugH(i - 1));
  { const [x, y] = at(0); cyl(0.2, 0.05, '#94a3b8', x, y, TOP); cyl(0.15, 0.012, '#38bdf8', x, y, TOP + 0.05); cyl(0.045, 0.42, '#64748b', x, y, TOP + 0.05); pushBall(I, O, 0.09, 0.09, 0.09, '#475569', x, y, TOP + 0.47, true);
    const [x1, y1] = at(1); pushBall(I, O, 0.05, 0.05, 0.05, '#64748b', x + (x1 - x) * 0.2, y + (y1 - y) * 0.2, TOP + 0.42, true); }
  { const [x, y] = at(3); cyl(0.2, 0.012, '#475569', x, y, TOP); cyl(0.13, 0.006, '#0f172a', x, y, TOP + 0.012); }
  for (let j = 0; j < 2; j++) {
    const [x, y] = at(j + 1), h = jugH(j), lift = T.held === j + 1 && !T.won ? 0.05 + Math.sin(T.t * 5) * 0.01 : 0, z0 = TOP + 0.006 + lift, w = Math.max(0, T.shown[j] / T.st.cap[j]) * (h - 0.01);
    cyl(0.215, 0.022, '#94a3b8', x, y, z0); if (w > 0.003) cyl(0.176, w, T.won && T.st.lv[j] === T.st.goal ? '#22c55e' : '#38bdf8', x, y, z0 + 0.022);
    glass(0.2, h, x, y, z0 + 0.022, 0.26); cyl(0.212, 0.012, '#e0f2fe', x, y, z0 + 0.022 + h);
  }
  if (A) {   /* le filet d'eau, de la source vers l'endroit où il tombe */
    const [ax, ay] = at(A.a), [bx, by] = at(A.b), za = rim(A.a), zb = rim(A.b);
    for (let q = 0; q < 9; q++) { const u = (q / 9 + A.t * 2) % 1, e = Math.sin(Math.min(1, A.t * 4) * 1.57) * Math.sin(Math.min(1, (1 - A.t) * 4) * 1.57); if (e < 0.05) continue; pushBall(I, O, 0.04 * e, 0.04 * e, 0.05 * e, '#7dd3fc', ax + (bx - ax) * u, ay + (by - ay) * u, za + (zb - za) * u + Math.sin(u * Math.PI) * 0.16, true); }
  }
}

/* les figures de l'énoncé sur leur chevalet (game/figprops.js) : trois pieds de bois, une planche claire tournée vers l'endroit d'où l'on vient */
function pushFigProps(I) {
  for (const f of figProps()) {
    const M = M4.mul(M4.T(f.x, f.y, f.z), M4.RZ(f.yaw));
    pushShadow(I, f.x, f.y, f.z, 0.2);
    for (const y of [-0.16, 0.16]) pushBox(I, M, 0.03, 0.03, 0.62, '#8a5a34', 0.02, y, 0.31);
    pushBox(I, M, 0.03, 0.03, 0.56, '#8a5a34', -0.16, 0, 0.28); pushBox(I, M, 0.05, 0.4, 0.03, '#6b4f35', 0.03, 0, 0.3);
    pushBox(I, M, 0.03, 0.44, 0.34, '#fffdf5', 0.04, 0, 0.5); pushBox(I, M, 0.034, 0.36, 0.05, '#dc2626', 0.044, 0, 0.6, true); for (const z of [0.5, 0.43]) pushBox(I, M, 0.034, 0.3, 0.018, '#94a3b8', 0.044, 0, z, true);
  }
}

function pushCodes(I, t) {
  for (const f of codeFinds()) {
    if (f.paper) {
      const z = f.z + 0.34 + 0.05 * Math.sin(t * 2.4 + f.seed), M = M4.mul(M4.T(f.x, f.y, z), M4.RZ(t * 1.2 + f.seed), M4.RX(0.9));
      pushShadow(I, f.x, f.y, f.z, 0.1);
      if (f.kind === 'encre') { pushBox(I, M, 0.07, 0.2, 0.07, '#6d28d9'); pushBox(I, M, 0.11, 0.06, 0.11, '#c4b5fd', 0, 0.12, 0); }
      else { pushBox(I, M, 0.2, 0.26, 0.012, '#fffdf5'); pushBox(I, M, 0.14, 0.03, 0.016, '#b45309', 0, 0.07, 0, true); for (const y of [0, -0.06]) pushBox(I, M, 0.14, 0.018, 0.016, '#94a3b8', 0, y, 0, true); }
      continue;
    }
    const [post, face] = SIGN_COL[f.kind], M = M4.mul(M4.T(f.x, f.y, f.z), M4.RZ(f.yaw));
    pushShadow(I, f.x, f.y, f.z, 0.16);
    if (f.kind === 'morse') {
      const on = blinkOn(f, t);
      pushBox(I, M, 0.07, 0.07, 0.68, post, 0, 0, 0.34); pushBox(I, M, 0.17, 0.17, 0.18, on ? face : '#57534e', 0, 0, 0.77, !on); pushBox(I, M, 0.22, 0.22, 0.04, post, 0, 0, 0.88);
      if (on) pushPane(I, f.x, f.y, f.z + 0.77, 0.3, 0.3, 0.3, [1, 0.9, 0.3, 0.28]);
    } else if (f.kind === 'lampions') {
      const xs = []; let x = 0; f.lamps.forEach(g => { g.forEach(() => { xs.push(x); x += 0.17; }); x += 0.14; }); const w = x - 0.31, cols = f.lamps.flat();
      pushBox(I, M, 0.07, 0.07, 0.98, post, 0, 0, 0.49); pushBox(I, M, w + 0.24, 0.04, 0.04, post, 0, 0, 0.96);
      cols.forEach((col, k) => { const lx = xs[k] - w / 2, sw = 0.03 * Math.sin(t * 2 + k); pushBox(I, M, 0.008, 0.008, 0.1, '#44403c', lx, 0, 0.9, true); pushBox(I, M, 0.12, 0.12, 0.13, col, lx + sw * 0.2, 0, 0.78); });
    } else {
      pushBox(I, M, 0.08, 0.08, 0.5, post, 0, 0, 0.25); pushBox(I, M, 0.52, 0.06, 0.36, face, 0, 0, 0.66);
      for (const [lw, lz] of [[0.36, 0.76], [0.28, 0.67], [0.34, 0.58]]) pushBox(I, M, lw, 0.012, 0.03, post, 0, -0.032, lz, true);
    }
  }
}

/* Le voleur caché qui se montre (n.shown : l'instant où on l'a trouvé) : rien pendant que la caméra arrive, puis il jaillit
   de sa cachette d'un petit bond, dans un nuage de poussière qui s'élargit et s'efface. */
const POP_WAIT = 0.3, POP_END = 1.0;
function pushPop(I, n, t) {
  const a = (t - n.shown - POP_WAIT) / (POP_END - POP_WAIT); if (a <= 0) return;
  const grow = 1 + 0.25 * Math.sin(Math.PI * a) * (1 - a), s = Math.min(1, a * 2.2) * grow, o = { ...n, sc: (n.sc || 1) * s, z: n.z + 0.14 * Math.sin(Math.PI * a) };
  if (n.cat) pushPet(I, o, t); else pushPerson(I, o, t);
  for (let k = 0; k < 6; k++) { const g = k * 1.047 + (n.seed || 0), r = 0.06 + 0.2 * a; pushDisc(I, n.x + Math.cos(g) * r, n.y + Math.sin(g) * r, n.z + 0.04 + k * 0.0005, 0.05 + 0.04 * a, 0.035 + 0.03 * a, g, [0.93, 0.89, 0.8, 0.7 * (1 - a)]); }
}

/* Dans un lieu coupé par un miroir (C.miroir, l'abscisse de la glace : world/lieu.js), tout ce qui vit a son reflet, un peu bleuté : le détective, les gens, les animaux, ce qu'on leur donne. reflet: false : cela n'en a pas ; reflet: 'seul' : on ne voit que lui. */
function reflets(I, n0, m) {
  for (let i = n0, n = I.length; i < n; i++) { const q = I[i]; if (q.reflet === false) continue; const [r, g, b, a] = q.tint || [1, 1, 1, 1], R = { ...q, M: refleter(q.M, m), tint: [r * 0.82 + 0.1, g * 0.84 + 0.1, b * 0.88 + 0.14, a] }; if (q.reflet === 'seul') I[i] = R; else I.push(R); }
}

export function collectInstances(I, cam, vis) {
  const C = W.C, t = W.time;
  /* à dessiner ? En vue de dessus, on teste le pied de l'objet à l'écran. En perspective, les pieds d'un personnage proche sont
     souvent sous le bas de l'écran alors que son buste est visible : tout ce qui est près de l'œil est dessiné, le reste est testé à mi-hauteur. */
  /* ce qui vole se teste là où on le voit, en l'air : testé par son ombre au sol, un oiseau haut dans le ciel disparaissait d'un coup près des bords */
  const airM = 2.2 * cam.scale;   /* marge : la taille d'une montgolfière à l'écran */
  const onAir = (x, y, z) => { if (cam.persp) return cam.depth([x, y, z]) > -2; const p = cam.proj(x, y, z); return p.x > -airM && p.y > -airM && p.x < vis.W + airM && p.y < vis.H + airM; };
  const on = cam.persp
    ? (x, y) => { const d = cam.depth([x, y, 0.25]); if (d < -1) return false; if (d < 4) return true; const p = cam.proj(x, y, 0.25); return p.x > -vis.W * 0.25 && p.x < vis.W * 1.25 && p.y > -vis.H * 0.5 && p.y < vis.H * 1.5; }
    : (x, y) => { const p = cam.proj(x, y, 0); return p.x > -80 && p.y > -120 && p.x < vis.W + 80 && p.y < vis.H + 80; };
  drawFloors(I); if (floorHidden()) { pushPerson(I, W.player, t); return; }   /* un immeuble : les autres étages, l'ascenseur ; en chemin, l'étage d'arrivée attend (game/etages.js) */
  pushPlates(I, cam);   /* les nombres des axes, peints au sol : en premier, pour que les ombres des personnages passent dessus */
  for (const v of W.vehicles) if (on(v.x, v.y)) pushVehicle(I, v, C);
  for (const b of W.boats) {
    const q = pathAt(b.path, b.s), z = (C.waterZ ?? WATER_Z) + Math.sin(t * 2.2 + b.seed) * 0.012 - 0.02;
    if (!on(q.x, q.y)) continue;
    I.push({ mesh: b.spec.mesh, M: M4.mul(M4.T(q.x, q.y, z), M4.RZ(Math.atan2(q.ty, q.tx)), M4.RX(Math.sin(t * 1.7 + b.seed) * 0.035)) });
    /* sillage : trois chevrons posés sur l'eau, derrière le bateau (dans la scène : un bâtiment devant les cache) */
    const L = b.spec.len || 1, hz = (C.waterZ ?? WATER_Z) + 0.012;
    for (let k = 1; k <= 3; k++) {
      const back = L * 0.5 + k * 0.32, wd = 0.12 + k * 0.1, mx = q.x - q.tx * (back - 0.3), my = q.y - q.ty * (back - 0.3);
      for (const s of [1, -1]) {
        const ex = q.x - q.tx * back - s * q.ty * wd, ey = q.y - q.ty * back + s * q.tx * wd;
        I.push({ mesh: MESH.cube, M: M4.mul(M4.T((mx + ex) / 2, (my + ey) / 2, hz), M4.RZ(Math.atan2(ey - my, ex - mx)), M4.S(Math.hypot(ex - mx, ey - my), 0.022, 0.002)), tint: [1, 1, 1, 0.6 - k * 0.15], alpha: true, flat: true, noLine: true });
      }
    }
  }
  const vivants = I.length;
  for (const w of W.walkers) if (on(w.x, w.y)) pushPerson(I, w, t);
  for (const n of W.npcs) if (!n.hidden && on(n.x, n.y)) { if (n.shown !== undefined && t - n.shown < POP_END) pushPop(I, n, t); else if (n.cat) pushPet(I, n, t); else pushPerson(I, n, t); }
  for (const d of W.pets) if (on(d.x, d.y)) pushPet(I, d, t);
  if (W.fauna) {
    const n0 = I.length; for (const b of W.fauna.birds) if (onAir(b.x, b.y, b.z)) pushBird(I, b, t);
    for (const o of W.fauna.sky || []) if (onAir(o.x, o.y, o.z)) pushSky(I, o, t);
    for (let i = n0; i < I.length; i++) if (!I[i].alpha) I[i].air = true;   /* leurs ombres, elles, s'arrêtent au bord de la ville */
    for (const d of W.fauna.ducks) if (on(d.x, d.y)) pushDuck(I, d, t);
    for (const c of W.fauna.cats) if (on(c.x, c.y)) pushPet(I, c, t);
  }
  for (const g of SIDE.givers) if (on(g.x, g.y)) pushPerson(I, g, t);
  /* chasse de fête : les objets dorés tournent et flottent un peu */
  if (HUNT.mesh) for (const it of HUNT.items) if (!it.found && on(it.x, it.y)) { pushShadow(I, it.x, it.y, it.z, 0.09); I.push({ mesh: HUNT.mesh, M: M4.mul(M4.T(it.x, it.y, it.z + 0.06 + 0.04 * Math.sin(t * 2.5 + it.seed)), M4.RZ(t * 1.6 + it.seed)) }); }
  pushCodes(I, t); pushTable(I);
  pushPuddles(I); pushSteps(I, t); pushTraces(I); pushFigProps(I); pushGhost(I, t);   /* flaques sous la pluie, empreintes dans la neige, traces laissées par le voleur */
  if (W.C.draw) W.C.draw(I, t);   /* ce qu'une ville dessine elle-même à chaque image (le toit du Manoir) */
  pushAdv(I, t);   /* mode Aventure : objets numérotés, caisses de l'Entrepôt */
  pushVisit(I, t); pushDoor(I);   /* visite d'un magasin : le commerçant ; le battant d'une porte qu'on passe */
  if (!W.player.riding) pushPerson(I, W.player, t);   /* à bord du bus (aventure), on ne voit que le bus */
  if (C.miroir !== undefined) reflets(I, vivants, C.miroir);
  for (const a of W.anim) I.push({ mesh: a.mesh, M: a.fn(t) });
  pushCourseFlags(I, t);
  pushBeacons(I, t);   /* en dernier : la lumière passe par-dessus les ombres et les plaques */
}
