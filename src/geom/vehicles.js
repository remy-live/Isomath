/* Pièces de carrosserie dans le repère local d'un véhicule (+X = avant). */
import { adjustHex } from '../core/util.js';
import { finalizePart } from './primitives.js';

export function xformVehPt(lx, ly, lz, wx, wy, wz, yaw, pitch) {
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const x1 = lx * cp + lz * sp, z1 = -lx * sp + lz * cp;
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  return [wx + x1 * cy - ly * sy, wy + x1 * sy + ly * cy, wz + z1];
}

export function makeVehBox(lx, ly, lz, w, d, h, col, topCol, wx, wy, wz, yaw, pitch, opts = {}) {
  const P = (x, y, z) => xformVehPt(x, y, z, wx, wy, wz, yaw, pitch);
  const x2 = lx + w, y2 = ly + d, z1 = lz + h;
  const f = [
    { verts: [P(lx,ly,lz), P(x2,ly,lz), P(x2,ly,z1), P(lx,ly,z1)], color: col },
    { verts: [P(x2,ly,lz), P(x2,y2,lz), P(x2,y2,z1), P(x2,ly,z1)], color: col },
    { verts: [P(x2,y2,lz), P(lx,y2,lz), P(lx,y2,z1), P(x2,y2,z1)], color: col },
    { verts: [P(lx,y2,lz), P(lx,ly,lz), P(lx,ly,z1), P(lx,y2,z1)], color: col },
    { verts: [P(lx,ly,z1), P(x2,ly,z1), P(x2,y2,z1), P(lx,y2,z1)], color: topCol ?? col }
  ];
  if (opts.includeBottom) f.push({ verts: [P(lx,y2,lz), P(x2,y2,lz), P(x2,ly,lz), P(lx,ly,lz)], color: adjustHex(col, 0.72) });
  return finalizePart(f, { center: P(lx + w * 0.5, ly + d * 0.5, lz + h * 0.5), isActor: true, ...opts });
}

export function makeVehPrismY(y0, y1, ptsXZ, sideCol, edgeCols, wx, wy, wz, yaw, pitch, opts = {}) {
  const P = (x, y, z) => xformVehPt(x, y, z, wx, wy, wz, yaw, pitch);
  const fFront = ptsXZ.map(([x, z]) => P(x, y0, z));
  const fBack = ptsXZ.map(([x, z]) => P(x, y1, z)).reverse();
  const faces = [{ verts: fFront, color: sideCol }, { verts: fBack, color: sideCol }];
  const n = ptsXZ.length;
  for (let i = 0; i < n; i++) {
    const a = ptsXZ[i], b = ptsXZ[(i + 1) % n];
    const eCol = Array.isArray(edgeCols) ? (edgeCols[i] || sideCol) : edgeCols;
    faces.push({ verts: [P(a[0],y0,a[1]), P(b[0],y0,b[1]), P(b[0],y1,b[1]), P(a[0],y1,a[1])], color: eCol });
  }
  const cx = ptsXZ.reduce((s, p) => s + p[0], 0) / n;
  const cz = ptsXZ.reduce((s, p) => s + p[1], 0) / n;
  return finalizePart(faces, { center: P(cx, (y0 + y1) * 0.5, cz), isActor: true, alpha: opts.alpha ?? 1 });
}

export function makeWheelPartPro(wxLocal, wyLocal, radius, width, wAng, wx, wy, wz, yaw, pitch, rimCol = '#e2e8f0') {
  const P = (x, y, z) => xformVehPt(x, y, z, wx, wy, wz, yaw, pitch);
  const segs = 12, hw = width * 0.5, yL = wyLocal + hw, yR = wyLocal - hw, zC = radius;
  const faces = [], capL = [], capR = [], hubL = [], hubR = [];
  for (let i = 0; i < segs; i++) {
    const a0 = wAng + (i / segs) * Math.PI * 2, a1 = wAng + ((i + 1) / segs) * Math.PI * 2;
    const x0 = wxLocal + Math.cos(a0) * radius, z0 = zC + Math.sin(a0) * radius;
    const x1 = wxLocal + Math.cos(a1) * radius, z1 = zC + Math.sin(a1) * radius;
    faces.push({ verts: [P(x0,yL,z0), P(x1,yL,z1), P(x1,yR,z1), P(x0,yR,z0)], color: i % 2 === 0 ? '#0f172a' : '#1e293b' });
    capL.push(P(x0,yL,z0)); capR.push(P(x0,yR,z0));
    const xr = wxLocal + Math.cos(a0) * radius * 0.62, zr = zC + Math.sin(a0) * radius * 0.62;
    hubL.push(P(xr, yL + 0.005, zr)); hubR.push(P(xr, yR - 0.005, zr));
  }
  faces.push({ verts: capL, color: '#111827' }, { verts: capR.reverse(), color: '#111827' });
  faces.push({ verts: hubL, color: rimCol }, { verts: hubR.reverse(), color: rimCol });
  [0, Math.PI * 0.5].forEach(off => {
    const sx = Math.cos(wAng + off) * radius * 0.58, sz = Math.sin(wAng + off) * radius * 0.58;
    const tx = -Math.sin(wAng + off) * 0.012, tz = Math.cos(wAng + off) * 0.012;
    faces.push({ verts: [P(wxLocal-sx-tx,yL+0.008,zC-sz-tz), P(wxLocal+sx-tx,yL+0.008,zC+sz-tz), P(wxLocal+sx+tx,yL+0.008,zC+sz+tz), P(wxLocal-sx+tx,yL+0.008,zC-sz+tz)], color: '#475569' });
    faces.push({ verts: [P(wxLocal+sx+tx,yR-0.008,zC+sz+tz), P(wxLocal+sx-tx,yR-0.008,zC+sz-tz), P(wxLocal-sx-tx,yR-0.008,zC-sz-tz), P(wxLocal-sx+tx,yR-0.008,zC-sz+tz)], color: '#475569' });
  });
  return finalizePart(faces, { center: P(wxLocal, wyLocal, zC), isActor: true });
}
