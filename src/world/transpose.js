/* Symétrie d'axe y = x d'une ville entière (rivière verticale) */
import { faceNormal } from '../geom/primitives.js';
import { transformParts } from '../render/gl.js';
import { makePath } from './paths.js';

export function transposeCity(C) {
  const sw = v => [v[1], v[0], v[2]];
  C.ground = C.ground.map(f => { const verts = f.verts.map(sw); return { ...f, verts, n: faceNormal(verts) }; });
  C.parts = transformParts(C.parts, sw);
  C.col = C.col.map(k => k.r !== undefined ? { x: k.y, y: k.x, r: k.r } : { cx: k.cy, cy: k.cx, hw: k.hd, hd: k.hw, c: k.c, s: -k.s });
  const swp = o => { const t = o.x; o.x = o.y; o.y = t; if (o.ax !== undefined) { const u = o.ax; o.ax = o.ay; o.ay = u; } };
  C.pois.forEach(swp); C.looks.forEach(swp); C.lamps.forEach(swp); C.spots.forEach(swp); C.wander.forEach(swp); C.chimneys.forEach(swp); C.labels.forEach(swp);
  C.npcs.forEach(n => { swp(n); n.yaw = Math.PI / 2 - (n.yaw || 0); });
  C.crosswalks = C.crosswalks.map(k => ({ cx: k.cy, cy: k.cx, ha: k.hb, hb: k.ha, c: k.c, s: -k.s }));
  C.traffic.forEach(t => { t.path = makePath(t.path.P.slice(0, t.path.closed ? -1 : undefined).map(p => [p[1], p[0]]), t.path.closed); });
  C.boats.forEach(t => { t.path = makePath(t.path.P.slice(0, t.path.closed ? -1 : undefined).map(p => [p[1], p[0]]), t.path.closed); });
  const z = C.zAt, bl = C.blocked, ra = C.roadAt;
  C.zAt = (x, y) => z(y, x); C.blocked = (x, y) => bl(y, x); C.roadAt = (x, y) => ra(y, x);
  if (C.spawn) { swp(C.spawn); C.spawn.yaw = Math.PI / 2 - (C.spawn.yaw || 0); }
  C.lane = -C.lane; C.transposed = true;
  return C;
}
