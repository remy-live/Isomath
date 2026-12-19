/* Générateur de ville quadrillée : îlots, trottoirs, canal, ponts.
   Règle d'or : chaussée = ±0,50 ; trottoir = 0,50 → 0,76 ; tout le bâti est au-delà. */
import { adjustHex, BED_Z, clamp, GRID, lerp, mulberry32, WATER_Z } from '../core/util.js';
import { finalizePart, makeBoxPart, makeDomePart, makePyramid, makeRodPart } from '../geom/primitives.js';
import { addLook, colRect, G, newCity, PAL, placeHouse, placeShop, PROP } from './kit.js';
import { LM, placeLM } from './landmarks.js';
import { makePath } from './paths.js';

export const BR_HS = 2.2;                       // demi-longueur d'un pont (rampe comprise)

export function bridgeProf(dy, def, half) {
  if (dy >= BR_HS) return { zTop: 0, zBot: -0.04 };
  const zTop = def.zPeak * 0.5 * (1 + Math.cos(Math.PI * dy / BR_HS));
  let zBot = -0.02;
  if (dy <= half) { const a = dy / half; zBot = def.zSpring + (def.zCrownIn - def.zSpring) * Math.sqrt(Math.max(0, 1 - a * a)); }
  return { zTop, zBot: Math.min(zBot, zTop - 0.09) };
}

export function buildBridge(C, bx, def, mid, half) {
  const y0 = mid - BR_HS, y1 = mid + BR_HS, segs = 22, step = (y1 - y0) / segs, hw = def.hw, st = def.style, o = { isBridge: true };
  const isPed = st === 'passerelle';
  const deckCol = isPed ? '#b08968' : '#cbd5e1';
  const sideCol = isPed ? '#7c5338' : (st === 'stone' ? '#d6cfc2' : (st === 'grand' ? '#e5dcc9' : '#94a3b8'));
  const railCol = st === 'bowstring' ? '#2563eb' : (st === 'haubans' ? '#0f172a' : (isPed ? '#78350f' : '#9c8f7a'));
  const zt = y => bridgeProf(Math.abs(y - mid), def, half).zTop + 0.006;
  for (let i = 0; i < segs; i++) {
    const ya = y0 + i * step, yb = ya + step, za = zt(ya), zb = zt(yb);
    const ba = bridgeProf(Math.abs(ya - mid), def, half).zBot, bb = bridgeProf(Math.abs(yb - mid), def, half).zBot;
    const sc = (st === 'stone' && i % 2 === 0) ? '#c9c0b0' : sideCol;
    C.parts.push(finalizePart([
      { verts: [[bx - hw, ya, za], [bx + hw, ya, za], [bx + hw, yb, zb], [bx - hw, yb, zb]], color: deckCol },
      { verts: [[bx - hw, yb, bb], [bx + hw, yb, bb], [bx + hw, ya, ba], [bx - hw, ya, ba]], color: '#6b655c' },
      { verts: [[bx - hw, ya, ba], [bx - hw, yb, bb], [bx - hw, yb, zb], [bx - hw, ya, za]], color: sc },
      { verts: [[bx + hw, yb, bb], [bx + hw, ya, ba], [bx + hw, ya, za], [bx + hw, yb, zb]], color: sc }], { keepWinding: true }));
    if (Math.abs((ya + yb) / 2 - mid) < 1.9) {
      const rh = st === 'grand' ? 0.2 : 0.16, t = 0.035;
      for (const s of [-1, 1]) {
        const xi = bx + s * (hw - t), xo = bx + s * hw;
        C.parts.push(finalizePart([
          { verts: [[xi, ya, za], [xi, yb, zb], [xi, yb, zb + rh], [xi, ya, za + rh]], color: railCol },
          { verts: [[xo, ya, za], [xo, yb, zb], [xo, yb, zb + rh], [xo, ya, za + rh]], color: railCol },
          { verts: [[xi, ya, za + rh], [xi, yb, zb + rh], [xo, yb, zb + rh], [xo, ya, za + rh]], color: adjustHex(railCol, 1.2) }], { keepWinding: true }));
      }
    }
  }
  const a = mid - half, b = mid + half;
  if (st === 'stone') {
    [[-1, mid - 1.9], [1, mid - 1.9], [-1, mid + 1.9], [1, mid + 1.9]].forEach(([s, py]) => {
      const px = bx + s * (hw + 0.04);
      C.parts.push(makeBoxPart(px - 0.1, py - 0.1, 0, 0.2, 0.2, 0.42, '#d6cfc2', '#e7e5e4', o), makeDomePart(px, py, 0.42, 0.075, 0.075, 0.09, 8, 3, '#fef08a', { closeBottom: true }));
    });
  } else if (st === 'bowstring') {
    const n = 12, ay0 = a - 0.15, ay1 = b + 0.15;
    for (const s of [-1, 1]) {
      const ax = bx + s * (hw + 0.05);
      for (let i = 0; i < n; i++) {
        const u0 = i / n, u1 = (i + 1) / n, p0 = lerp(ay0, ay1, u0), p1 = lerp(ay0, ay1, u1);
        const z0 = zt(p0) + Math.sin(u0 * Math.PI) * 0.92, z1 = zt(p1) + Math.sin(u1 * Math.PI) * 0.92;
        C.parts.push(makeRodPart([ax, p0, z0], [ax, p1, z1], 0.042, '#2563eb', o));
        if (i > 0 && i % 2 === 0) C.parts.push(makeRodPart([ax, p0, z0], [ax, p0, zt(p0)], 0.014, '#1e40af', o));
      }
    }
  } else if (st === 'grand') {
    [[-1, a - 0.45], [1, a - 0.45], [-1, b + 0.45], [1, b + 0.45]].forEach(([s, py]) => {
      const px = bx + s * (hw + 0.12);
      C.parts.push(makeBoxPart(px - 0.13, py - 0.13, 0, 0.26, 0.26, 0.95, '#e5dcc9', '#d6cfc2', o), makePyramid(px, py, 0.95, 0.13, 0.13, 0.34, '#d4af37'));
    });
  } else if (st === 'haubans') {
    [a - 0.25, b + 0.25].forEach(py => {
      C.parts.push(makeBoxPart(bx - hw - 0.14, py - 0.09, 0, 0.13, 0.18, 2.05, '#f8fafc', '#cbd5e1', o), makeBoxPart(bx + hw + 0.01, py - 0.09, 0, 0.13, 0.18, 2.05, '#f8fafc', '#cbd5e1', o),
        makeBoxPart(bx - hw - 0.14, py - 0.07, 1.72, (hw + 0.14) * 2, 0.14, 0.14, '#e2e8f0', '#f8fafc', { includeBottom: true }));
      [-0.95, -0.45, 0.45, 0.95].forEach(off => {
        const ty = clamp(py + off, y0 + 0.3, y1 - 0.3), tz = zt(ty) + 0.06;
        C.parts.push(makeRodPart([bx - hw - 0.07, py, 1.8], [bx - hw + 0.02, ty, tz], 0.012, '#94a3b8', o), makeRodPart([bx + hw + 0.07, py, 1.8], [bx + hw - 0.02, ty, tz], 0.012, '#94a3b8', o));
      });
    });
  }
  colRect(C, bx - hw - 0.03, mid, 0.1, 3.9); colRect(C, bx + hw + 0.03, mid, 0.1, 3.9);
  C.bridges.push({ x: bx, hw, def, mid, half, ped: isPed });
  C.labels.push({ name: def.name, x: bx, y: mid, z: def.zPeak + (st === 'haubans' ? 2.0 : st === 'bowstring' ? 1.1 : 0.5), small: true });
}

export function axisBlocks(roads, cut) {
  const marks = roads.map(r => ({ a: r - 0.5, b: r + 0.5, t: 'road', r }));
  if (cut) marks.push({ a: cut[0], b: cut[1], t: 'canal' });
  marks.sort((p, q) => p.a - q.a);
  const segs = []; let cur = 0, curT = 'edge';
  for (const m of marks) { if (m.a - cur > 0.3) segs.push({ a: cur, b: m.a, ta: curT, tb: m.t }); cur = m.b; curT = m.t; }
  if (GRID - cur > 0.3) segs.push({ a: cur, b: GRID, ta: curT, tb: 'edge' });
  return segs;
}

export const INSET = { road: 0.27, edge: 0.3, canal: 0.25 };

export function fillLot(C, B, I, spec, rnd, pal) {
  const [main, rawName] = spec.split('|').map(s => s.trim()), tk = main.split(/\s+/), kind = tk[0];
  const am = rawName && rawName.match(/^(.*?)\s*@(-?[\d.]+),(-?[\d.]+)$/), name = am ? am[1] : rawName;
  const Iw = I.x1 - I.x0, Ih = I.y1 - I.y0, mx = (I.x0 + I.x1) / 2, my = (I.y0 + I.y1) / 2;
  const roadCoord = (seg, far) => far ? seg.b + 0.5 : seg.a - 0.5;
  const anchor = (face, w, total) => {
    let cx, cy, ang;
    if (face === 'N' || face === 'S') {
      w = Math.min(w, Iw);
      cx = (B.x.ta === 'road' && B.x.tb !== 'road') ? I.x0 + w / 2 : (B.x.tb === 'road' && B.x.ta !== 'road') ? I.x1 - w / 2 : mx;
      cy = face === 'N' ? I.y1 - total / 2 : I.y0 + total / 2; ang = face === 'N' ? 0 : Math.PI;
      return { cx, cy, ang, w, F: { x0: cx - w / 2, x1: cx + w / 2, y0: cy - total / 2, y1: cy + total / 2 }, fx: 0, fy: face === 'N' ? 1 : -1 };
    }
    w = Math.min(w, Ih);
    cy = (B.y.ta === 'road' && B.y.tb !== 'road') ? I.y0 + w / 2 : (B.y.tb === 'road' && B.y.ta !== 'road') ? I.y1 - w / 2 : my;
    cx = face === 'E' ? I.x1 - total / 2 : I.x0 + total / 2; ang = face === 'E' ? -Math.PI / 2 : Math.PI / 2;
    return { cx, cy, ang, w, F: { x0: cx - total / 2, x1: cx + total / 2, y0: cy - w / 2, y1: cy + w / 2 }, fx: face === 'E' ? 1 : -1, fy: 0 };
  };
  /* adresse = carrefour le plus proche de la façade */
  const address = A => {
    const xs = [], ys = [];
    if (B.x.ta === 'road') xs.push(roadCoord(B.x, false)); if (B.x.tb === 'road') xs.push(roadCoord(B.x, true));
    if (B.y.ta === 'road') ys.push(roadCoord(B.y, false)); if (B.y.tb === 'road') ys.push(roadCoord(B.y, true));
    const near = (arr, v) => arr.length ? arr.reduce((p, q) => Math.abs(q - v) < Math.abs(p - v) ? q : p) : null;
    if (am) return { ax: Number(am[2]), ay: Number(am[3]) };
    return { ax: near(xs, A.cx + A.fx * 2), ay: near(ys, A.cy + A.fy * 2) };
  };
  let F = null, grass = false;
  if (kind === 'shop') {
    const face = tk[2] || 'N', dAvail = (face === 'N' || face === 'S') ? Ih : Iw, d = Math.min(1.02, dAvail - 0.44);
    const A = anchor(face, 1.44, d + 0.44); F = A.F;
    placeShop(C, A.cx - A.fx * 0.22, A.cy - A.fy * 0.22, A.w, d, A.ang, tk[1], { roof: tk[3] || 'gable', floors: tk[4] === '1' ? 1 : 2 });
    if (name) C.pois.push({ name, x: A.cx, y: A.cy, z: 1.9, ...address(A) });
  } else if (kind === 'house') {
    const face = tk[2] || 'N', A = anchor(face, 1.4, 1.42); F = A.F;
    placeHouse(C, A.cx - A.fx * 0.11, A.cy - A.fy * 0.11, A.w, 1.18, A.ang, Number(tk[1]) || 0);
    if (name) C.pois.push({ name, x: A.cx, y: A.cy, z: 1.9, ...address(A) });
  } else if (kind === 'lm') {
    const def = LM[tk[1]](), face = tk[2] || 'N', along = (face === 'N' || face === 'S');
    const s = Math.min(1, (along ? Iw : Ih) / def.w, (along ? Ih : Iw) / def.d);
    const A = anchor(face, def.w * s, def.d * s); F = A.F;
    placeLM(C, def, A.cx, A.cy, A.ang, name, { s, ...address(A) });
  } else if (kind === 'park') {
    grass = true;
    const big = Math.min(Iw, Ih) > 1.2;
    if (tk[1] === 'fountain') PROP.fountain(C, mx, my, 0.4);
    else if (tk[1] === 'statue') PROP.statue(C, mx, my);
    else if (tk[1] === 'kiosk') { placeLM(C, 'kiosque', mx, my, 0, null, { s: 0.8 }); addLook(C, 'kiosk', mx, my, 1.0); }
    else PROP.tree(C, mx, my, 'round');
    const q = 0.26;
    [[I.x0 + q, I.y0 + q], [I.x1 - q, I.y0 + q], [I.x0 + q, I.y1 - q], [I.x1 - q, I.y1 - q]].forEach(([x, y], i) => { if (big || i % 3 === 0) PROP.tree(C, x, y, i % 2 ? 'pine' : 'round'); });
    if (big) { PROP.bench(C, mx, I.y0 + 0.14, 0); PROP.bench(C, mx, I.y1 - 0.14, Math.PI); PROP.lamp(C, I.x0 + 0.1, my); }
    if (name) C.pois.push({ name, x: mx, y: my, z: 1.1, ...address({ cx: mx, cy: my, fx: 0, fy: 0 }) });
  } else if (kind === 'quay') {
    const items = tk.slice(1), n = items.length, canalN = B.y.tb === 'canal', toCanal = canalN ? 0 : Math.PI, toRoad = canalN ? Math.PI : 0;
    items.forEach((it, k) => {
      const x = I.x0 + (k + 0.5) * Iw / n, y = my;
      if (it === 'tree' || it === 'pine') PROP.tree(C, x, y, it === 'pine' ? 'pine' : 'round');
      else if (it === 'lamp') PROP.lamp(C, x, y);
      else if (it === 'bench') PROP.bench(C, x, y, toCanal);
      else if (it === 'booth') PROP.booth(C, x, y, toRoad);
      else if (it === 'bus') PROP.bus(C, x, y - (canalN ? -0.02 : 0.02), toRoad);
      else if (it === 'stall') PROP.stall(C, x, y, toRoad, '#d13448', '#ffffff', 'fruits');
      else if (it === 'stall2') PROP.stall(C, x, y, toRoad, '#16a34a', '#fefce8', 'flowers');
      else if (it === 'trash') PROP.trash(C, x, y, toRoad);
      else if (it === 'hydrant') PROP.hydrant(C, x, y);
      else if (it === 'fountain') PROP.fountain(C, x, y, 0.27);
    });
    return;
  } else if (kind === 'trees') {
    grass = true;
    const nx = Math.max(1, Math.floor(Iw / 0.75)), ny = Math.max(1, Math.floor(Ih / 0.75));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (rnd() < 0.7) PROP.tree(C, I.x0 + (i + 0.5) * Iw / nx + (rnd() - 0.5) * 0.15, I.y0 + (j + 0.5) * Ih / ny + (rnd() - 0.5) * 0.15, rnd() < 0.35 ? 'pine' : 'round');
  }
  if (grass) G.rect(C, I.x0 - 0.02, I.y0 - 0.02, I.x1 + 0.02, I.y1 + 0.02, 0.006, pal.grass);
  if (F) {   // chutes de terrain → arbres (jamais sur un trottoir)
    const strips = [[I.x0, I.y0, F.x0, I.y1], [F.x1, I.y0, I.x1, I.y1], [F.x0, I.y0, F.x1, F.y0], [F.x0, F.y1, F.x1, I.y1]];
    for (const [x0, y0, x1, y1] of strips) {
      const w = x1 - x0, h = y1 - y0; if (Math.min(w, h) < 0.5) continue;
      G.rect(C, x0, y0, x1, y1, 0.006, pal.grass);
      const n = Math.min(3, Math.max(1, Math.floor(Math.max(w, h) / 0.75)));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n, x = w > h ? x0 + t * w : (x0 + x1) / 2, y = w > h ? (y0 + y1) / 2 : y0 + t * h;
        if (rnd() < 0.85) PROP.tree(C, x, y, rnd() < 0.3 ? 'pine' : 'round');
      }
    }
  }
}

export function gridCity(cfg) {
  const C = newCity(cfg.id); C.bridges = [];
  const pal = { ...PAL, ...(cfg.pal || {}) }, RXs = cfg.rx, RYs = cfg.ry, canal = cfg.canal || null;
  const pedX = (cfg.ped && cfg.ped.x) || [], pedY = (cfg.ped && cfg.ped.y) || [];
  const rnd = mulberry32(cfg.seed || 7);
  C.rx = RXs; C.ry = RYs; C.canal = canal;
  /* --- socle --- */
  if (cfg.island) {
    G.rect(C, -9, -9, GRID + 9, GRID + 9, WATER_Z, '#38bdf8');
    const e = 1.5, zb = -0.66, S = pal.sand;
    G.quad(C, [0, 0, 0], [GRID, 0, 0], [GRID + e, -e, zb], [-e, -e, zb], S); G.quad(C, [GRID, 0, 0], [GRID, GRID, 0], [GRID + e, GRID + e, zb], [GRID + e, -e, zb], S);
    G.quad(C, [GRID, GRID, 0], [0, GRID, 0], [-e, GRID + e, zb], [GRID + e, GRID + e, zb], S); G.quad(C, [0, GRID, 0], [0, 0, 0], [-e, -e, zb], [-e, GRID + e, zb], S);
    G.rect(C, 0, 0, GRID, GRID, 0, pal.base);
  } else {
    const zs = -0.88, side = (ax, ay, bx2, by2, col, zt = 0) => G.quad(C, [ax, ay, zt], [bx2, by2, zt], [bx2, by2, zs], [ax, ay, zs], col);
    side(0, 0, GRID, 0, pal.skirtA); side(GRID, GRID, 0, GRID, pal.skirtA);
    if (canal) {
      for (const x of [0, GRID]) { side(x, 0, x, canal.a, pal.skirtB); side(x, canal.b, x, GRID, pal.skirtB); side(x, canal.a, x, canal.b, '#3b82c4', WATER_Z); }
      G.rect(C, 0, 0, GRID, canal.a, 0, pal.base); G.rect(C, 0, canal.b, GRID, GRID, 0, pal.base);
      G.rect(C, 0, canal.a, GRID, canal.b, BED_Z, pal.bed); G.rect(C, 0, canal.a, GRID, canal.b, WATER_Z, pal.water, { alpha: 0.86 });
      G.quad(C, [0, canal.a, 0], [GRID, canal.a, 0], [GRID, canal.a, BED_Z], [0, canal.a, BED_Z], pal.quay); G.quad(C, [0, canal.b, 0], [GRID, canal.b, 0], [GRID, canal.b, BED_Z], [0, canal.b, BED_Z], pal.quay);
      G.rect(C, 0, canal.a - 0.12, GRID, canal.a, 0.012, '#cfc7b8'); G.rect(C, 0, canal.b, GRID, canal.b + 0.12, 0.012, '#cfc7b8');
    } else { side(0, 0, 0, GRID, pal.skirtB); side(GRID, 0, GRID, GRID, pal.skirtB); G.rect(C, 0, 0, GRID, GRID, 0, pal.base); }
  }
  /* --- chaussées --- */
  const nearRoad = (v, arr) => arr.some(r => Math.abs(v - r) < 0.8);
  for (const r of RYs) {
    const pd = pedY.includes(r);
    G.rect(C, 0, r - 0.5, GRID, r + 0.5, 0.003, pd ? pal.prom : pal.road);
    if (!pd) G.dash(C, 0, r, GRID, r, 0.008, pal.mark, 0.035, 0.26, 0.26, x => !nearRoad(x, RXs));
  }
  for (const r of RXs) {
    const pd = pedX.includes(r), col = pd ? pal.prom : pal.road;
    if (canal) { G.rect(C, r - 0.5, 0, r + 0.5, canal.a, 0.0035, col); G.rect(C, r - 0.5, canal.b, r + 0.5, GRID, 0.0035, col); }
    else G.rect(C, r - 0.5, 0, r + 0.5, GRID, 0.0035, col);
    if (!pd && !(canal && canal.bridges[r] && canal.bridges[r].style === 'passerelle'))
      G.dash(C, r, 0, r, GRID, 0.008, pal.mark, 0.035, 0.26, 0.26, (x, y) => !nearRoad(y, RYs) && !(canal && Math.abs(y - canal.mid) < BR_HS + 0.1));
  }
  /* --- îlots --- */
  const bxs = axisBlocks(RXs, null), bys = axisBlocks(RYs, canal ? [canal.a, canal.b] : null);
  C.blocks = [];
  bys.forEach((sy, j) => bxs.forEach((sx, i) => {
    const B = { x: sx, y: sy, i, j };
    G.rect(C, sx.a, sy.a, sx.b, sy.b, 0.004, pal.pave);
    const I = { x0: sx.a + INSET[sx.ta], x1: sx.b - INSET[sx.tb], y0: sy.a + INSET[sy.ta], y1: sy.b - INSET[sy.tb] };
    G.rect(C, I.x0 - 0.03, I.y0 - 0.03, I.x1 + 0.03, I.y1 + 0.03, 0.005, pal.lot);
    const row = cfg.lots[bys.length - 1 - j] || [], spec = row[i] || 'trees';
    fillLot(C, B, I, spec, rnd, pal);
    C.blocks.push({ B, I });
  }));
  /* --- passages piétons à chaque carrefour --- */
  const okY = y => y > 0.3 && y < GRID - 0.3 && !(canal && Math.abs(y - canal.mid) < BR_HS);
  for (const rx of RXs) for (const ry of RYs) {
    if (!pedX.includes(rx)) for (const s of [-1, 1]) { const y = ry + s * 0.63; if (okY(y)) G.zebra(C, rx, y, 0.5, 0.13, 0); }
    if (!pedY.includes(ry)) for (const s of [-1, 1]) { const x = rx + s * 0.63; if (x > 0.3 && x < GRID - 0.3) G.zebra(C, x, ry, 0.5, 0.13, Math.PI / 2); }
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) C.wander.push({ x: rx + sx * 0.63, y: ry + sy * 0.63 });
  }
  /* --- ponts --- */
  if (canal) for (const r of RXs) if (canal.bridges[r]) buildBridge(C, r, canal.bridges[r], canal.mid, (canal.b - canal.a) / 2);
  /* --- fonctions de terrain --- */
  const carX = RXs.filter(r => !pedX.includes(r)), carY = RYs.filter(r => !pedY.includes(r));
  C.zAt = (x, y) => {
    if (canal && Math.abs(y - canal.mid) < BR_HS) {
      for (const b of C.bridges) if (Math.abs(x - b.x) <= b.hw + 0.02) return bridgeProf(Math.abs(y - canal.mid), b.def, b.half).zTop + 0.006;
      if (y > canal.a && y < canal.b) return WATER_Z;
    }
    return 0;
  };
  C.blocked = (x, y) => x < 0.06 || y < 0.06 || x > GRID - 0.06 || y > GRID - 0.06 ||
    (canal && y > canal.a - 0.05 && y < canal.b + 0.05 && !C.bridges.some(b => Math.abs(x - b.x) <= b.hw - 0.06));
  const inZebra = (x, y) => { for (const k of C.crosswalks) { const dx = x - k.cx, dy = y - k.cy; if (Math.abs(dx * k.c + dy * k.s) <= k.ha && Math.abs(-dx * k.s + dy * k.c) <= k.hb + 0.02) return true; } return false; };
  C.roadAt = (x, y) => {
    if (canal && Math.abs(y - canal.mid) < BR_HS) {
      for (const b of C.bridges) if (Math.abs(x - b.x) <= b.hw) return (b.ped || Math.abs(x - b.x) > 0.46) ? 0 : 1;
      return 0;
    }
    let road = false;
    for (const r of carY) if (Math.abs(y - r) < 0.5) road = true;
    for (const r of carX) if (Math.abs(x - r) < 0.5) road = true;
    if (!road) return 0;
    return inZebra(x, y) ? 2 : 1;
  };
  if (cfg.after) cfg.after(C, pal, rnd);
  return C;
}

/* voie rectiligne d'un bord à l'autre (dir = ±1) */
export const laneX = (y, dir) => makePath(dir > 0 ? [[-1.2, y], [GRID + 1.2, y]] : [[GRID + 1.2, y], [-1.2, y]]);

export const laneY = (x, dir) => makePath(dir > 0 ? [[x, -1.2], [x, GRID + 1.2]] : [[x, GRID + 1.2], [x, -1.2]]);
