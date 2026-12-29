/* Briques de géométrie : boîtes, cylindres, cônes, dômes, voûtes, toits, tiges, constructeur local pivoté. */
import { adjustHex, TAU } from '../core/util.js';

export function faceNormal(verts) {
  const a = verts[0], b = verts[1], c = verts[2];
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  const l = Math.hypot(nx, ny, nz) || 1;
  return [nx / l, ny / l, nz / l];
}

export function faceCenter(verts) {
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < verts.length; i++) { x += verts[i][0]; y += verts[i][1]; z += verts[i][2]; }
  const n = verts.length || 1;
  return [x / n, y / n, z / n];
}

/* la boîte qui contient des faces, et son centre */
export function boundsOf(faces) {
  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (const f of faces) for (const v of f.verts) {
    if (v[0] < minX) minX = v[0]; if (v[0] > maxX) maxX = v[0];
    if (v[1] < minY) minY = v[1]; if (v[1] > maxY) maxY = v[1];
    if (v[2] < minZ) minZ = v[2]; if (v[2] > maxZ) maxZ = v[2];
  }
  if (!Number.isFinite(minX)) { minX = maxX = minY = maxY = minZ = maxZ = 0; }
  return { minX, maxX, minY, maxY, minZ, maxZ, cx: (minX + maxX) * 0.5, cy: (minY + maxY) * 0.5, cz: (minZ + maxZ) * 0.5 };
}

export function finalizePart(faces, opts = {}) {
  const cleanFaces = [];
  for (const f of faces) {
    if (!f || !f.verts || f.verts.length < 3) continue;
    let verts = f.verts;
    let n = faceNormal(verts);
    const fc = faceCenter(verts);
    if (opts.center && !f.doubleSided && !opts.keepWinding) {
      const dx = fc[0] - opts.center[0], dy = fc[1] - opts.center[1], dz = fc[2] - opts.center[2];
      if (n[0] * dx + n[1] * dy + n[2] * dz < 0) {
        verts = verts.slice().reverse();
        n = [-n[0], -n[1], -n[2]];
      }
    }
    cleanFaces.push({ ...f, verts, n, c: fc });
  }
  return {
    isGroup: false,
    faces: cleanFaces,
    ...boundsOf(cleanFaces),
    alpha: opts.alpha ?? 1,
    isBridge: !!opts.isBridge,
    isDeck: !!opts.isDeck,
    isDome: !!opts.isDome,
    isActor: !!opts.isActor,
    tag: opts.tag || ''
  };
}

export function makeGroupPart(subParts, opts = {}) {
  const list = subParts.filter(Boolean);
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (const p of list) {
    if (p.minX < minX) minX = p.minX; if (p.maxX > maxX) maxX = p.maxX;
    if (p.minY < minY) minY = p.minY; if (p.maxY > maxY) maxY = p.maxY;
    if (p.minZ < minZ) minZ = p.minZ; if (p.maxZ > maxZ) maxZ = p.maxZ;
  }
  if (!Number.isFinite(minX)) { minX = maxX = minY = maxY = minZ = maxZ = 0; }
  return {
    isGroup: true, subParts: list,
    minX, maxX, minY, maxY, minZ, maxZ,
    cx: (minX + maxX) * 0.5, cy: (minY + maxY) * 0.5, cz: (minZ + maxZ) * 0.5,
    isBridge: !!opts.isBridge, isActor: !!opts.isActor, tag: opts.tag || ''
  };
}

export function makeBoxPart(x, y, z0, w, d, h, wallCol, topCol, opts = {}) {
  const x2 = x + w, y2 = y + d, z1 = z0 + h;
  const faces = [
    { verts: [[x,y,z0],[x2,y,z0],[x2,y,z1],[x,y,z1]], color: opts.southCol || wallCol },
    { verts: [[x2,y,z0],[x2,y2,z0],[x2,y2,z1],[x2,y,z1]], color: opts.eastCol || wallCol },
    { verts: [[x2,y2,z0],[x,y2,z0],[x,y2,z1],[x2,y2,z1]], color: opts.northCol || wallCol },
    { verts: [[x,y2,z0],[x,y,z0],[x,y,z1],[x,y2,z1]], color: opts.westCol || wallCol },
    { verts: [[x,y,z1],[x2,y,z1],[x2,y2,z1],[x,y2,z1]], color: topCol ?? wallCol }
  ];
  if (opts.includeBottom) faces.push({ verts: [[x,y2,z0],[x2,y2,z0],[x2,y,z0],[x,y,z0]], color: adjustHex(wallCol, 0.72) });
  return finalizePart(faces, { center: [x + w * 0.5, y + d * 0.5, z0 + h * 0.5], ...opts });
}

export function makeRotZBox(cx, cy, z0, len, wid, h, ang, wallCol, topCol, opts = {}) {
  const c = Math.cos(ang), s = Math.sin(ang), hl = len * 0.5, hw = wid * 0.5;
  const T = (lx, ly, lz) => [cx + lx * c - ly * s, cy + lx * s + ly * c, z0 + lz];
  const f = [
    { verts: [T(-hl,-hw,0), T(hl,-hw,0), T(hl,-hw,h), T(-hl,-hw,h)], color: wallCol },
    { verts: [T(hl,-hw,0), T(hl,hw,0), T(hl,hw,h), T(hl,-hw,h)], color: wallCol },
    { verts: [T(hl,hw,0), T(-hl,hw,0), T(-hl,hw,h), T(hl,hw,h)], color: wallCol },
    { verts: [T(-hl,hw,0), T(-hl,-hw,0), T(-hl,-hw,h), T(-hl,hw,h)], color: wallCol },
    { verts: [T(-hl,-hw,h), T(hl,-hw,h), T(hl,hw,h), T(-hl,hw,h)], color: topCol ?? wallCol }
  ];
  if (opts.includeBottom) f.push({ verts: [T(-hl,hw,0), T(hl,hw,0), T(hl,-hw,0), T(-hl,-hw,0)], color: adjustHex(wallCol, 0.72) });
  return finalizePart(f, { center: [cx, cy, z0 + h * 0.5], ...opts });
}

export function makeCylPart(cx, cy, z0, r, h, sides, wallCol, topCol, opts = {}) {
  const z1 = z0 + h, faces = [], topPts = [], botPts = [];
  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
    const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z0];
    const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z0];
    faces.push({ verts: [p0, p1, [p1[0], p1[1], z1], [p0[0], p0[1], z1]], color: wallCol, smooth: !!opts.smooth });
    topPts.push([p0[0], p0[1], z1]); botPts.push(p0);
  }
  faces.push({ verts: topPts, color: topCol ?? wallCol });
  if (opts.closeBottom) faces.push({ verts: botPts.reverse(), color: adjustHex(wallCol, 0.72) });
  return finalizePart(faces, { center: [cx, cy, z0 + h * 0.5], ...opts });
}

export function makeCylHorizX(cx, cy, cz, r, len, sides, wallCol, capCol, opts = {}) {
  const hl = len * 0.5, faces = [], cL = [], cR = [];
  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
    const p0 = [cx - hl, cy + Math.cos(a0) * r, cz + Math.sin(a0) * r];
    const p1 = [cx - hl, cy + Math.cos(a1) * r, cz + Math.sin(a1) * r];
    const q1 = [cx + hl, cy + Math.cos(a1) * r, cz + Math.sin(a1) * r];
    const q0 = [cx + hl, cy + Math.cos(a0) * r, cz + Math.sin(a0) * r];
    faces.push({ verts: [p0, p1, q1, q0], color: wallCol, smooth: !!opts.smooth });
    cL.push(p0); cR.push(q0);
  }
  faces.push({ verts: cL.reverse(), color: capCol ?? wallCol }, { verts: cR, color: capCol ?? wallCol });
  return finalizePart(faces, { center: [cx, cy, cz], ...opts });
}

/* le même, couché le long de l'axe des y (roues de roulotte, enseignes rondes) */
export function makeCylHorizY(cx, cy, cz, r, len, sides, wallCol, capCol, opts = {}) {
  const hl = len * 0.5, faces = [], cL = [], cR = [];
  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
    const p0 = [cx + Math.cos(a0) * r, cy - hl, cz + Math.sin(a0) * r], p1 = [cx + Math.cos(a1) * r, cy - hl, cz + Math.sin(a1) * r];
    const q1 = [cx + Math.cos(a1) * r, cy + hl, cz + Math.sin(a1) * r], q0 = [cx + Math.cos(a0) * r, cy + hl, cz + Math.sin(a0) * r];
    faces.push({ verts: [q0, q1, p1, p0], color: wallCol, smooth: !!opts.smooth });
    cL.push(p0); cR.push(q0);
  }
  faces.push({ verts: cL, color: capCol ?? wallCol }, { verts: cR.reverse(), color: capCol ?? wallCol });
  return finalizePart(faces, { center: [cx, cy, cz], ...opts });
}

export function makeConePart(cx, cy, z0, r, h, sides, col, opts = {}) {
  const faces = [], apex = [cx, cy, z0 + h], botPts = [];
  for (let i = 0; i < sides; i++) {
    const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
    const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z0];
    const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z0];
    faces.push({ verts: [p0, p1, apex], color: col, smooth: !!opts.smooth });
    botPts.push(p0);
  }
  if (opts.closeBottom !== false) faces.push({ verts: botPts.reverse(), color: adjustHex(col, 0.72) });
  return finalizePart(faces, { center: [cx, cy, z0 + h * 0.28], ...opts });
}

export function makeDomePart(cx, cy, zBase, rx, ry, rz, slices, stacks, col, opts = {}) {
  const faces = [], botPts = [];
  for (let st = 0; st < stacks; st++) {
    const p0 = (st / stacks) * (Math.PI / 2), p1 = ((st + 1) / stacks) * (Math.PI / 2);
    const cp0 = Math.cos(p0), sp0 = Math.sin(p0), cp1 = Math.cos(p1), sp1 = Math.sin(p1);
    for (let sl = 0; sl < slices; sl++) {
      const th0 = (sl / slices) * Math.PI * 2, th1 = ((sl + 1) / slices) * Math.PI * 2;
      const v00 = [cx + rx * cp0 * Math.cos(th0), cy + ry * cp0 * Math.sin(th0), zBase + rz * sp0];
      const v10 = [cx + rx * cp0 * Math.cos(th1), cy + ry * cp0 * Math.sin(th1), zBase + rz * sp0];
      const v11 = [cx + rx * cp1 * Math.cos(th1), cy + ry * cp1 * Math.sin(th1), zBase + rz * sp1];
      const v01 = [cx + rx * cp1 * Math.cos(th0), cy + ry * cp1 * Math.sin(th0), zBase + rz * sp1];
      if (st === 0) botPts.push(v00);
      const verts = st === stacks - 1 ? [v00, v10, [cx, cy, zBase + rz]] : [v00, v10, v11, v01];
      faces.push({ verts, color: col, smooth: true, rib: sl % (opts.ribStep || 2) === 0 });
    }
  }
  if (opts.closeBottom) faces.push({ verts: botPts.reverse(), color: adjustHex(col, 0.72) });
  return finalizePart(faces, { center: [cx, cy, zBase + rz * 0.22], isDome: true, ...opts });
}

/* Un morceau d'anneau (gradin, banquette de piste, mur rond) : entre les rayons r0 et r1, de l'angle a0 à l'angle a1, de z0 à z0 + h.
   Deux morceaux voisins se touchent par une arête sans se recouvrir : des boîtes tournées se chevaucheraient, et leurs dessus clignoteraient. */
export function makeArcBlockPart(cx, cy, r0, r1, a0, a1, z0, h, wallCol, topCol, opts = {}) {
  const z1 = z0 + h, P = (r, a, z) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z];
  const faces = [[P(r0, a0, z0), P(r1, a0, z0), P(r1, a0, z1), P(r0, a0, z1)], [P(r1, a0, z0), P(r1, a1, z0), P(r1, a1, z1), P(r1, a0, z1)],
    [P(r1, a1, z0), P(r0, a1, z0), P(r0, a1, z1), P(r1, a1, z1)], [P(r0, a1, z0), P(r0, a0, z0), P(r0, a0, z1), P(r0, a1, z1)]].map(verts => ({ verts, color: wallCol }));
  faces.push({ verts: [P(r0, a0, z1), P(r1, a0, z1), P(r1, a1, z1), P(r0, a1, z1)], color: topCol ?? wallCol });
  return finalizePart(faces, { center: P((r0 + r1) / 2, (a0 + a1) / 2, (z0 + z1) / 2), ...opts });
}

/* Un anneau entier, posé à plat (margelle, bouée, bord de panier), en n pans jointifs ; cols : ses couleurs, l'une après l'autre (une seule en général) */
export function makeRingPart(cx, cy, r0, r1, z0, h, cols, topCol = null, n = 16) {
  const faces = [], z1 = z0 + h, P = (r, i, z) => { const a = i / n * TAU; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]; };
  for (let i = 0; i < n; i++) {
    const color = cols[i % cols.length];
    faces.push({ verts: [P(r1, i, z0), P(r1, i + 1, z0), P(r1, i + 1, z1), P(r1, i, z1)], color, smooth: true }, { verts: [P(r0, i + 1, z0), P(r0, i, z0), P(r0, i, z1), P(r0, i + 1, z1)], color, smooth: true }, { verts: [P(r0, i, z1), P(r1, i, z1), P(r1, i + 1, z1), P(r0, i + 1, z1)], color: topCol || color, smooth: true });
  }
  return finalizePart(faces, { center: [cx, cy, z0 + h / 2] });
}

/* Une boule entière (ballon, boule d'équilibre, planète) centrée en (cx, cy, cz) ; o.band : couleur d'une bande à l'équateur */
/* un ellipsoïde (un galet, un corps d'animal) : comme makeBallPart, avec un rayon par axe */
export function makeBlobPart(cx, cy, cz, rx, ry, rz, slices, stacks, col, opts = {}) {
  const faces = [], P = (th, ph) => [cx + rx * Math.cos(ph) * Math.cos(th), cy + ry * Math.cos(ph) * Math.sin(th), cz + rz * Math.sin(ph)];
  for (let st = 0; st < stacks; st++) {
    const p0 = -Math.PI / 2 + st / stacks * Math.PI, p1 = -Math.PI / 2 + (st + 1) / stacks * Math.PI;
    for (let sl = 0; sl < slices; sl++) {
      const t0 = sl / slices * Math.PI * 2, t1 = (sl + 1) / slices * Math.PI * 2;
      faces.push({ verts: st === 0 ? [P(t0, p0), P(t1, p1), P(t0, p1)] : st === stacks - 1 ? [P(t0, p0), P(t1, p0), P(t0, p1)] : [P(t0, p0), P(t1, p0), P(t1, p1), P(t0, p1)], color: col, smooth: true });
    }
  }
  return finalizePart(faces, { center: [cx, cy, cz], isDome: true, ...opts });
}

export function makeBallPart(cx, cy, cz, r, slices, stacks, col, opts = {}) {
  const faces = [], P = (th, ph) => [cx + r * Math.cos(ph) * Math.cos(th), cy + r * Math.cos(ph) * Math.sin(th), cz + r * Math.sin(ph)];
  for (let st = 0; st < stacks; st++) {
    const p0 = -Math.PI / 2 + st / stacks * Math.PI, p1 = -Math.PI / 2 + (st + 1) / stacks * Math.PI, c = opts.band && (st === Math.floor(stacks / 2) || st === Math.floor(stacks / 2) - 1) ? opts.band : col;
    for (let sl = 0; sl < slices; sl++) {
      const t0 = sl / slices * Math.PI * 2, t1 = (sl + 1) / slices * Math.PI * 2;
      const verts = st === 0 ? [P(t0, p0), P(t1, p1), P(t0, p1)] : st === stacks - 1 ? [P(t0, p0), P(t1, p0), P(t0, p1)] : [P(t0, p0), P(t1, p0), P(t1, p1), P(t0, p1)];
      faces.push({ verts, color: c, smooth: true });
    }
  }
  return finalizePart(faces, { center: [cx, cy, cz], isDome: true, ...opts });
}

export function makeVaultPart(cx, cy, zBase, lenX, radY, radZ, segs, col, opts = {}) {
  const faces = [], endL = [], endR = [], x0 = cx - lenX * 0.5, x1 = cx + lenX * 0.5;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI, a1 = ((i + 1) / segs) * Math.PI;
    const y0 = cy - Math.cos(a0) * radY, z0 = zBase + Math.sin(a0) * radZ;
    const y1 = cy - Math.cos(a1) * radY, z1 = zBase + Math.sin(a1) * radZ;
    faces.push({ verts: [[x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1]], color: col, smooth: true, rib: i % 2 === 0 });
    endL.push([x0, y0, z0]); endR.push([x1, y0, z0]);
  }
  endL.push([x0, cy + radY, zBase]); endR.push([x1, cy + radY, zBase]);
  faces.push({ verts: endL.reverse(), color: opts.endCol || col, alpha: opts.endAlpha ?? 0.55 });
  faces.push({ verts: endR, color: opts.endCol || col, alpha: opts.endAlpha ?? 0.55 });
  return finalizePart(faces, { center: [cx, cy, zBase + radZ * 0.2], ...opts });
}

export function makeThickGableRoof(x, y, zBase, w, d, ridgeH, ovh, thick, roofCol, gableCol) {
  const ym = y + d * 0.5, hs = Math.max(0.01, d * 0.5), ovZ = ovh * (ridgeH / hs);
  const xe0 = x - ovh, xe1 = x + w + ovh, ye0 = y - ovh, ye1 = y + d + ovh;
  const ze = zBase - ovZ, zr = zBase + ridgeH, sCol = '#d6cfc2';
  const pGable = finalizePart([
    { verts: [[x, y + d, zBase], [x, y, zBase], [x, ym, zr]], color: gableCol },
    { verts: [[x + w, y, zBase], [x + w, y + d, zBase], [x + w, ym, zr]], color: gableCol },
    { verts: [[x, y, zBase], [x + w, y, zBase], [x + w, ym, zr], [x, ym, zr]], color: sCol },
    { verts: [[x + w, y + d, zBase], [x, y + d, zBase], [x, ym, zr], [x + w, ym, zr]], color: sCol }
  ], { center: [x + w * 0.5, ym, zBase + ridgeH * 0.25] });
  const zb = ze, zt = ze + thick, zrb = zr, zrt = zr + thick;
  const pS = finalizePart([
    { verts: [[xe0, ye0, zt], [xe1, ye0, zt], [xe1, ym, zrt], [xe0, ym, zrt]], color: roofCol },
    { verts: [[xe0, ym, zrb], [xe1, ym, zrb], [xe1, ye0, zb], [xe0, ye0, zb]], color: sCol },
    { verts: [[xe0, ye0, zb], [xe1, ye0, zb], [xe1, ye0, zt], [xe0, ye0, zt]], color: adjustHex(roofCol, 0.78) },
    { verts: [[xe0, ym, zrb], [xe0, ye0, zb], [xe0, ye0, zt], [xe0, ym, zrt]], color: sCol },
    { verts: [[xe1, ye0, zb], [xe1, ym, zrb], [xe1, ym, zrt], [xe1, ye0, zt]], color: sCol }
  ], { center: [x + w * 0.5, (ye0 + ym) * 0.5, (zb + zrt) * 0.5] });
  const pN = finalizePart([
    { verts: [[xe1, ye1, zt], [xe0, ye1, zt], [xe0, ym, zrt], [xe1, ym, zrt]], color: roofCol },
    { verts: [[xe1, ym, zrb], [xe0, ym, zrb], [xe0, ye1, zb], [xe1, ye1, zb]], color: sCol },
    { verts: [[xe1, ye1, zb], [xe0, ye1, zb], [xe0, ye1, zt], [xe1, ye1, zt]], color: adjustHex(roofCol, 0.78) },
    { verts: [[xe1, ym, zrb], [xe1, ye1, zb], [xe1, ye1, zt], [xe1, ym, zrt]], color: sCol },
    { verts: [[xe0, ye1, zb], [xe0, ym, zrb], [xe0, ym, zrt], [xe0, ye1, zt]], color: sCol }
  ], { center: [x + w * 0.5, (ye1 + ym) * 0.5, (zb + zrt) * 0.5] });
  const pRidge = makeBoxPart(xe0, ym - 0.03, zr + thick - 0.002, xe1 - xe0, 0.06, 0.038, adjustHex(roofCol, 0.86), adjustHex(roofCol, 1.06), { includeBottom: true });
  return {
    parts: [pGable, pS, pN, pRidge],
    roofZAtY: py => zBase + ridgeH * (1 - Math.abs(py - ym) / hs) + thick
  };
}

export function makeRodPart(a, b, r, col, opts = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const fx = dx / len, fy = dy / len, fz = dz / len;
  let ux = Math.abs(fz) < 0.9 ? 0 : 1, uy = 0, uz = Math.abs(fz) < 0.9 ? 1 : 0;
  let px = fy * uz - fz * uy, py = fz * ux - fx * uz, pz = fx * uy - fy * ux;
  const pl = Math.hypot(px, py, pz) || 1; px /= pl; py /= pl; pz /= pl;
  const qx = fy * pz - fz * py, qy = fz * px - fx * pz, qz = fx * py - fy * px;
  const sides = opts.sides || 5, faces = [], cA = [], cB = [];
  for (let i = 0; i < sides; i++) {
    const th0 = (i / sides) * Math.PI * 2, th1 = ((i + 1) / sides) * Math.PI * 2;
    const o0x = (Math.cos(th0) * px + Math.sin(th0) * qx) * r;
    const o0y = (Math.cos(th0) * py + Math.sin(th0) * qy) * r;
    const o0z = (Math.cos(th0) * pz + Math.sin(th0) * qz) * r;
    const o1x = (Math.cos(th1) * px + Math.sin(th1) * qx) * r;
    const o1y = (Math.cos(th1) * py + Math.sin(th1) * qy) * r;
    const o1z = (Math.cos(th1) * pz + Math.sin(th1) * qz) * r;
    const p0 = [a[0] + o0x, a[1] + o0y, a[2] + o0z], p1 = [a[0] + o1x, a[1] + o1y, a[2] + o1z];
    const q1 = [b[0] + o1x, b[1] + o1y, b[2] + o1z], q0 = [b[0] + o0x, b[1] + o0y, b[2] + o0z];
    faces.push({ verts: [p0, p1, q1, q0], color: col, smooth: !!opts.smooth });
    cA.push(p0); cB.push(q0);
  }
  faces.push({ verts: cA.reverse(), color: col, smooth: !!opts.smooth }, { verts: cB, color: col });
  return finalizePart(faces, { center: [(a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5], ...opts });
}

/* Constructeur local pivoté (x, y, z, angle) pour boutiques & mobilier */
export function makeLocalBuilder(ox, oy, oz, ang = 0) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const T = (x, y, z) => [ox + x * c - y * s, oy + x * s + y * c, oz + z];
  const parts = [];
  const pushPoly = (facesLocal, opts = {}) => {
    const faces = facesLocal.map(f => ({ ...f, verts: f.verts.map(v => T(v[0], v[1], v[2])) }));
    const center = opts.center ? T(opts.center[0], opts.center[1], opts.center[2]) : undefined;
    parts.push(finalizePart(faces, { ...opts, center }));
  };
  const box = (x, y, z0, w, d, h, col, roofCol, opts = {}) => {
    const x2 = x + w, y2 = y + d, z1 = z0 + h;
    const f = [
      { verts: [[x,y,z0],[x2,y,z0],[x2,y,z1],[x,y,z1]], color: opts.southCol || col },
      { verts: [[x2,y,z0],[x2,y2,z0],[x2,y2,z1],[x2,y,z1]], color: opts.eastCol || col },
      { verts: [[x2,y2,z0],[x,y2,z0],[x,y2,z1],[x2,y2,z1]], color: opts.northCol || col },
      { verts: [[x,y2,z0],[x,y,z0],[x,y,z1],[x,y2,z1]], color: opts.westCol || col },
      { verts: [[x,y,z1],[x2,y,z1],[x2,y2,z1],[x,y2,z1]], color: roofCol ?? col }
    ];
    if (opts.includeBottom) f.push({ verts: [[x,y2,z0],[x2,y2,z0],[x2,y,z0],[x,y,z0]], color: adjustHex(col, 0.72) });
    pushPoly(f, { center: [x + w * 0.5, y + d * 0.5, z0 + h * 0.5], ...opts });
  };
  const cyl = (cx, cy, z0, r, h, sides, wallCol, topCol, opts = {}) => {
    const z1 = z0 + h, f = [], topPts = [], botPts = [];
    for (let i = 0; i < sides; i++) {
      const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z0];
      const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z0];
      f.push({ verts: [p0, p1, [p1[0], p1[1], z1], [p0[0], p0[1], z1]], color: wallCol, smooth: !!opts.smooth });
      topPts.push([p0[0], p0[1], z1]); botPts.push(p0);
    }
    f.push({ verts: topPts, color: topCol ?? wallCol });
    if (opts.closeBottom) f.push({ verts: botPts.reverse(), color: adjustHex(wallCol, 0.72) });
    pushPoly(f, { center: [cx, cy, z0 + h * 0.5], ...opts });
  };
  const cone = (cx, cy, z0, r, h, sides, col, opts = {}) => {
    const f = [], apex = [cx, cy, z0 + h], botPts = [];
    for (let i = 0; i < sides; i++) {
      const a0 = (i / sides) * Math.PI * 2, a1 = ((i + 1) / sides) * Math.PI * 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, z0];
      const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, z0];
      f.push({ verts: [p0, p1, apex], color: col, smooth: !!opts.smooth });
      botPts.push(p0);
    }
    if (opts.closeBottom !== false) f.push({ verts: botPts.reverse(), color: adjustHex(col, 0.72) });
    pushPoly(f, { center: [cx, cy, z0 + h * 0.28], ...opts });
  };
  const dome = (cx, cy, zBase, rx, ry, rz, slices, stacks, col, opts = {}) => {
    const f = [], botPts = [];
    for (let st = 0; st < stacks; st++) {
      const p0 = (st / stacks) * (Math.PI / 2), p1 = ((st + 1) / stacks) * (Math.PI / 2);
      const cp0 = Math.cos(p0), sp0 = Math.sin(p0), cp1 = Math.cos(p1), sp1 = Math.sin(p1);
      for (let sl = 0; sl < slices; sl++) {
        const th0 = (sl / slices) * Math.PI * 2, th1 = ((sl + 1) / slices) * Math.PI * 2;
        const v00 = [cx + rx * cp0 * Math.cos(th0), cy + ry * cp0 * Math.sin(th0), zBase + rz * sp0];
        const v10 = [cx + rx * cp0 * Math.cos(th1), cy + ry * cp0 * Math.sin(th1), zBase + rz * sp0];
        const v11 = [cx + rx * cp1 * Math.cos(th1), cy + ry * cp1 * Math.sin(th1), zBase + rz * sp1];
        const v01 = [cx + rx * cp1 * Math.cos(th0), cy + ry * cp1 * Math.sin(th0), zBase + rz * sp1];
        if (st === 0) botPts.push(v00);
        const verts = st === stacks - 1 ? [v00, v10, [cx, cy, zBase + rz]] : [v00, v10, v11, v01];
        f.push({ verts, color: col, smooth: true, rib: sl % (opts.ribStep || 2) === 0 });
      }
    }
    if (opts.closeBottom) f.push({ verts: botPts.reverse(), color: adjustHex(col, 0.72) });
    pushPoly(f, { center: [cx, cy, zBase + rz * 0.2], isDome: true, ...opts });
  };
  const gable = (x, y, zBase, w, d, ridgeH, ovh, thick, roofCol, gableCol) => {
    const ym = y + d * 0.5, hs = Math.max(0.01, d * 0.5), ovZ = ovh * (ridgeH / hs);
    const xe0 = x - ovh, xe1 = x + w + ovh, ye0 = y - ovh, ye1 = y + d + ovh;
    const ze = zBase - ovZ, zr = zBase + ridgeH, sCol = '#d6cfc2';
    pushPoly([
      { verts: [[x,y+d,zBase],[x,y,zBase],[x,ym,zr]], color: gableCol },
      { verts: [[x+w,y,zBase],[x+w,y+d,zBase],[x+w,ym,zr]], color: gableCol },
      { verts: [[x,y,zBase],[x+w,y,zBase],[x+w,ym,zr],[x,ym,zr]], color: sCol },
      { verts: [[x+w,y+d,zBase],[x,y+d,zBase],[x,ym,zr],[x+w,ym,zr]], color: sCol }
    ], { center: [x + w * 0.5, ym, zBase + ridgeH * 0.25] });
    const zb = ze, zt = ze + thick, zrb = zr, zrt = zr + thick;
    pushPoly([
      { verts: [[xe0,ye0,zt],[xe1,ye0,zt],[xe1,ym,zrt],[xe0,ym,zrt]], color: roofCol },
      { verts: [[xe0,ym,zrb],[xe1,ym,zrb],[xe1,ye0,zb],[xe0,ye0,zb]], color: sCol },
      { verts: [[xe0,ye0,zb],[xe1,ye0,zb],[xe1,ye0,zt],[xe0,ye0,zt]], color: adjustHex(roofCol, 0.78) },
      { verts: [[xe0,ym,zrb],[xe0,ye0,zb],[xe0,ye0,zt],[xe0,ym,zrt]], color: sCol },
      { verts: [[xe1,ye0,zb],[xe1,ym,zrb],[xe1,ym,zrt],[xe1,ye0,zt]], color: sCol }
    ], { center: [x + w * 0.5, (ye0 + ym) * 0.5, (zb + zrt) * 0.5] });
    pushPoly([
      { verts: [[xe1,ye1,zt],[xe0,ye1,zt],[xe0,ym,zrt],[xe1,ym,zrt]], color: roofCol },
      { verts: [[xe1,ym,zrb],[xe0,ym,zrb],[xe0,ye1,zb],[xe1,ye1,zb]], color: sCol },
      { verts: [[xe1,ye1,zb],[xe0,ye1,zb],[xe0,ye1,zt],[xe1,ye1,zt]], color: adjustHex(roofCol, 0.78) },
      { verts: [[xe1,ym,zrb],[xe1,ye1,zb],[xe1,ye1,zt],[xe1,ym,zrt]], color: sCol },
      { verts: [[xe0,ye1,zb],[xe0,ym,zrb],[xe0,ym,zrt],[xe0,ye1,zt]], color: sCol }
    ], { center: [x + w * 0.5, (ye1 + ym) * 0.5, (zb + zrt) * 0.5] });
    box(xe0, ym - 0.032, zr + thick - 0.002, xe1 - xe0, 0.064, 0.04, adjustHex(roofCol, 0.86), adjustHex(roofCol, 1.06), { includeBottom: true });
    return py => zBase + ridgeH * (1 - Math.abs(py - ym) / hs) + thick;
  };
  const awningStriped = (x0, yWall, zTop, width, proj, drop, nStripes, colA, colB) => {
    const sw = width / nStripes;
    for (let i = 0; i < nStripes; i++) {
      const sx = x0 + i * sw, col = i % 2 === 0 ? colA : colB;
      const yF = yWall + proj, zF = zTop - drop;
      pushPoly([
        { verts: [[sx,yWall,zTop],[sx+sw,yWall,zTop],[sx+sw,yF,zF],[sx,yF,zF]], color: col, doubleSided: true },
        { verts: [[sx,yF,zF],[sx+sw,yF,zF],[sx+sw,yF,zF-0.065],[sx,yF,zF-0.065]], color: adjustHex(col, 0.90), doubleSided: true }
      ], { center: [sx + sw * 0.5, yWall + proj * 0.5, zTop - drop * 0.5] });
    }
  };
  const frontWin = (cx, yWall, zBot, ww, wh, sCol, flowers = false) => {
    box(cx - ww * 0.5, yWall + 0.008, zBot, ww, 0.018, wh, '#93c5fd', '#bae6fd', { includeBottom: true });
    box(cx - 0.01, yWall + 0.016, zBot, 0.02, 0.012, wh, '#f8fafc');
    box(cx - ww * 0.5, yWall + 0.016, zBot + wh * 0.5, ww, 0.012, 0.016, '#f8fafc');
    if (sCol) {
      box(cx - ww * 0.5 - 0.082, yWall + 0.004, zBot, 0.072, 0.016, wh, sCol, sCol, { includeBottom: true });
      box(cx + ww * 0.5 + 0.010, yWall + 0.004, zBot, 0.072, 0.016, wh, sCol, sCol, { includeBottom: true });
    }
    if (flowers) {
      box(cx - ww * 0.46, yWall + 0.006, zBot - 0.044, ww * 0.92, 0.056, 0.044, '#b45309', '#16a34a', { includeBottom: true });
      box(cx - ww * 0.24, yWall + 0.014, zBot - 0.002, 0.045, 0.04, 0.03, '#ef4444', '#f87171', { includeBottom: true });
      box(cx + ww * 0.08, yWall + 0.014, zBot - 0.002, 0.045, 0.04, 0.03, '#facc15', '#fef08a', { includeBottom: true });
    } else {
      box(cx - ww * 0.5 - 0.018, yWall + 0.006, zBot - 0.022, ww + 0.036, 0.036, 0.022, '#e7e5e4', '#f5f5f4', { includeBottom: true });
    }
  };
  const frontBalcony = (cx, yWall, zFl, len, depth, sCol) => {
    const hl = len * 0.5, railH = 0.19;
    box(cx - hl, yWall + 0.008, zFl, len, depth, 0.046, '#e7e5e4', '#f5f5f4', { includeBottom: true });
    box(cx - hl + 0.01, yWall + depth - 0.012, zFl + 0.046 + railH - 0.022, len - 0.02, 0.024, 0.022, '#334155', '#64748b', { includeBottom: true });
    for (let u = -hl + 0.04; u <= hl - 0.04; u += 0.10) {
      box(cx + u - 0.009, yWall + depth - 0.009, zFl + 0.046, 0.018, 0.018, railH - 0.02, '#1e293b', '#334155', { includeBottom: true });
    }
    frontWin(cx, yWall, zFl + 0.048, Math.min(len * 0.58, 0.34), 0.36, sCol, true);
  };
  /* fenêtre sur un mur latéral (x = xWall, side = ±1 vers l'extérieur) ou sur le mur arrière (y = yWall) */
  const sideWin = (xWall, side, cy, zBot, ww, wh) => {
    box(side > 0 ? xWall + 0.004 : xWall - 0.022, cy - ww * 0.5, zBot, 0.018, ww, wh, '#93c5fd', '#bae6fd', { includeBottom: true });
    box(side > 0 ? xWall + 0.014 : xWall - 0.026, cy - 0.01, zBot, 0.012, 0.02, wh, '#f8fafc');
    box(side > 0 ? xWall + 0.002 : xWall - 0.038, cy - ww * 0.5 - 0.018, zBot - 0.022, 0.036, ww + 0.036, 0.022, '#e7e5e4', '#f5f5f4', { includeBottom: true });
  };
  const backWin = (cx, yWall, zBot, ww, wh) => {
    box(cx - ww * 0.5, yWall - 0.022, zBot, ww, 0.018, wh, '#93c5fd', '#bae6fd', { includeBottom: true });
    box(cx - 0.01, yWall - 0.026, zBot, 0.02, 0.012, wh, '#f8fafc');
    box(cx - ww * 0.5 - 0.018, yWall - 0.038, zBot - 0.022, ww + 0.036, 0.036, 0.022, '#e7e5e4', '#f5f5f4', { includeBottom: true });
  };
  return { parts, pushPoly, box, cyl, cone, dome, gable, awningStriped, frontWin, frontBalcony, sideWin, backWin, T };
}

export function makePyramid(cx, cy, z0, hw, hd, h, col, opts = {}) {
  const a = [cx - hw, cy - hd, z0], b = [cx + hw, cy - hd, z0], c = [cx + hw, cy + hd, z0], d = [cx - hw, cy + hd, z0], t = [cx, cy, z0 + h];
  return finalizePart([{ verts: [a, b, t], color: col }, { verts: [b, c, t], color: adjustHex(col, 0.9) }, { verts: [c, d, t], color: col },
    { verts: [d, a, t], color: adjustHex(col, 0.9) }, { verts: [d, c, b, a], color: adjustHex(col, 0.7) }], { center: [cx, cy, z0 + h * 0.3], ...opts });
}

/* Une forme tournée autour d'un axe vertical (robe, dôme en bulbe, coupe, colonne) : profil = [[rayon, hauteur], …], du bas vers le haut. o.plis : de combien une face sur deux rentre (un drapé) ; o.ang : un quart de tour de plus ou de moins. */
export function makeLathePart(cx, cy, z0, profil, n, col, o = {}) {
  const R = (r, i) => r * (o.plis && i % 2 ? 1 - o.plis : 1), P = (k, i) => { const a = (i % n) / n * Math.PI * 2 + (o.ang || 0), [r, z] = profil[k]; return [cx + Math.cos(a) * R(r, i % n), cy + Math.sin(a) * R(r, i % n), z0 + z]; }, faces = [];
  for (let k = 0; k < profil.length - 1; k++) for (let i = 0; i < n; i++) {
    const q = [P(k, i), P(k, i + 1), P(k + 1, i + 1), P(k + 1, i)], verts = profil[k + 1][0] < 1e-6 ? q.slice(0, 3) : profil[k][0] < 1e-6 ? [q[0], q[2], q[3]] : q; faces.push({ verts, color: col, smooth: o.smooth !== false });
  }
  const bout = (k, sens) => { if (profil[k][0] > 1e-6) { const v = Array.from({ length: n }, (_, i) => P(k, i)); faces.push({ verts: sens > 0 ? v : v.reverse(), color: o.top && sens > 0 ? o.top : col }); } };
  bout(profil.length - 1, 1); bout(0, -1);
  return finalizePart(faces, o);
}
