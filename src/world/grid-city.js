/* Générateur de ville quadrillée : îlots, trottoirs, canal, ponts.
   Règle d'or : chaussée = ±0,50 ; trottoir = 0,50 → 0,76 ; tout le bâti est au-delà. */
import { adjustHex, BED_Z, clamp, GRID, lerp, mulberry32, WATER_Z } from '../core/util.js';
import { currentFete } from '../game/fetes.js';
import { posterAt } from '../game/posters.js';
import { makeStreetGarland } from '../geom/fetes.js';
import { finalizePart, makeBoxPart, makeDomePart, makePyramid, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { makeTreeStd } from '../geom/props.js';
import { addLook, colCirc, colDist, colRect, G, newCity, PAL, placeHouse, placeShop, PROP, putFete } from './kit.js';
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

export function axisBlocks(roads, cut, from = 0, to = GRID) {
  const marks = roads.map(r => ({ a: r - 0.5, b: r + 0.5, t: 'road', r }));
  if (cut) marks.push({ a: cut[0], b: cut[1], t: 'canal' });
  marks.sort((p, q) => p.a - q.a);
  const segs = []; let cur = from, curT = 'edge';
  for (const m of marks) { if (m.a - cur > 0.3) segs.push({ a: cur, b: m.a, ta: curT, tb: m.t }); cur = m.b; curT = m.t; }
  if (to - cur > 0.3) segs.push({ a: cur, b: to, ta: curT, tb: 'edge' });
  return segs;
}

export const INSET = { road: 0.27, edge: 0.3, canal: 0.25 };

/* Nombre pseudo-aléatoire stable tiré d'une position (n'utilise pas le hasard de la ville : le reste du plan ne bouge pas) */
const hash = (x, y, k = 0) => { const v = Math.sin(x * 12.9898 + y * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); };

/* Herbe moins plate : taches plus sombres, taches plus claires, et quelques fleurs.
   Trois niveaux distincts au-dessus de la pelouse (0,006) : deux taches de teintes différentes qui se recouvrent ne sont jamais dans le même plan (elles clignoteraient). */
function grassDetail(C, x0, y0, x1, y1, col) {
  const w = x1 - x0, h = y1 - y0, n = Math.round(w * h * 5);
  for (let k = 0; k < n; k++) {
    const u = hash(x0 + k, y0, 21), v = hash(x0, y0 + k, 22), s = 0.1 + hash(k, x0 + y0, 23) * 0.22, x = x0 + 0.04 + u * Math.max(0, w - s - 0.08), y = y0 + 0.04 + v * Math.max(0, h - s - 0.08);
    if (w < s + 0.1 || h < s + 0.1) break;
    if (k % 4 === 3) G.rect(C, x, y, x + 0.035, y + 0.035, 0.0072, ['#f9a8d4', '#fde047', '#ffffff', '#c4b5fd'][(k >> 2) & 3]);
    else G.rect(C, x, y, x + s, y + s * (0.5 + v * 0.6), k % 2 ? 0.0064 : 0.0068, adjustHex(col, k % 2 ? 0.94 : 1.05));
  }
}

/* Un objet de fête dans une bande de terrain : petit sapin, bonhomme de neige, cadeau ; citrouilles ; œufs */
function feteItem(C, id, x, y, u) { putFete(C, id, Math.floor(u * 100) % 3, x, y); }

/* Un objet de rue dans une bande de terrain (à la place d'un arbre) : vélos, bac à fleurs, panneau d'affiche, boîte aux lettres.
   ang : orientation (l'affiche regarde vers −y local, à l'opposé du bâtiment) ; len : place disponible le long de la bande */
function stripDecor(C, x, y, ang, len, u) {
  const k = Math.floor(u * 10) % 4;
  if (k === 0 && len >= 0.8) PROP.bikes(C, x, y, ang, ['#dc2626', '#2563eb', '#16a34a'].slice(0, 2 + Math.floor(hash(x, y, 12) * 2)));
  else if (k === 1 && len >= 0.75) PROP.board(C, x, y, ang, posterAt(hash(x, y, 13) * 1000));
  else if (k === 2 && len >= 0.55) PROP.planter(C, x, y, ang, ['#ec4899', '#a855f7', '#f97316'][Math.floor(hash(x, y, 14) * 3)]);
  else if (hash(x, y, 15) < 0.5) PROP.mailbox(C, x, y, ang);
  else [PROP.clock, PROP.signpost, PROP.barrels][Math.floor(hash(x, y, 16) * 3)](C, x, y, ang);
}

/* Une maison « pas alignée » dans son emplacement A (profondeur total) : taille variable, un peu tournée, plus ou moins en retrait,
   avec un jardinet devant, parfois une haie et une affiche sur la façade. Elle reste toujours dans son emplacement. */
function looseHouse(C, A, total, style, pal) {
  const h = k => hash(A.cx, A.cy, k);
  const w = A.w * (0.74 + 0.26 * h(1)), d = 1.18 * (0.8 + 0.2 * h(2)), th = (h(3) - 0.5) * 0.3;
  const c = Math.abs(Math.cos(th)), sn = Math.abs(Math.sin(th));
  const along = w / 2 * c + d / 2 * sn, depth = w / 2 * sn + d / 2 * c;
  const slack = Math.max(0, A.w / 2 - along), shift = (h(4) - 0.5) * 2 * slack;
  const back = -total / 2 + depth, front = total / 2 - depth - 0.1, set = back + (front - back) * (0.25 + 0.75 * h(5));
  const ux = A.fy !== 0 ? 1 : 0, uy = A.fx !== 0 ? 1 : 0;                 /* direction de la rue */
  const hx = A.cx + ux * shift + A.fx * set, hy = A.cy + uy * shift + A.fy * set, ang = A.ang + th;
  placeHouse(C, hx, hy, w, d, ang, style);
  const gap = total / 2 - set - depth;                                     /* jardinet devant la maison */
  if (gap > 0.22 && h(6) < 0.6) {                                          /* haie basse au bord du jardinet, avec une ouverture */
    const ex = A.cx + A.fx * (total / 2 - 0.06), ey = A.cy + A.fy * (total / 2 - 0.06), half = A.w / 2 - 0.04;
    for (const sgn of [-1, 1]) {
      const a0 = sgn < 0 ? -half : 0.16, a1 = sgn < 0 ? -0.16 : half, mid = (a0 + a1) / 2, len = a1 - a0;
      C.parts.push(makeRotZBox(ex + ux * mid, ey + uy * mid, 0, len, 0.08, 0.13, ux ? 0 : Math.PI / 2, '#3f7d4a', '#4d9a5a'));
      colRect(C, ex + ux * mid, ey + uy * mid, len, 0.08, ux ? 0 : Math.PI / 2); addLook(C, 'hedge', ex + ux * mid, ey + uy * mid, 0.3);
    }
  }
  if (h(7) < 0.6) {                                                        /* affiche sur la façade, entre la fenêtre et la porte */
    const cs = Math.cos(ang), ss = Math.sin(ang), lx = -0.03 * w, ly = d / 2 + 0.008;
    PROP.wallPoster(C, hx + lx * cs - ly * ss, hy + lx * ss + ly * cs, 0.2, ang + Math.PI, posterAt(h(8) * 1000));
  }
}

const HILL_H = 1.1, TUNNEL_Z = 0.82;   /* hauteur d'une colline ; hauteur libre sous un tunnel (un bus mesure 0,6) */
/* Tunnels : entre deux collines voisines de même sens, la crête continue par-dessus la rue. Rien ne touche le sol : la chaussée et les trottoirs
   restent libres dessous. Chaque bouche est soulignée d'un bandeau de pierre ; le mobilier de rue se tient à l'écart (C.keepClear). */
function linkHills(C, pal) {
  const kindOf = b => { const t = b.spec.split('|')[0].trim().split(/\s+/); return t[0] === 'hill' ? (t[1] === 'V' ? 'V' : 'H') : ''; };
  const hw = 0.58, top = pal.hillTop || pal.grass, wall = pal.hill || '#8fae7a', stone = pal.tunnel || '#78716c';
  C.tunnels = [];
  for (const a of C.blocks) for (const b of C.blocks) {
    const k = kindOf(a); if (!k || kindOf(b) !== k) continue;
    if (k === 'H' && b.B.i === a.B.i + 1 && b.B.j === a.B.j) {
      const x0 = a.I.x1, x1 = b.I.x0, my = (a.I.y0 + a.I.y1) / 2;
      C.parts.push(makeBoxPart(x0, my - hw, TUNNEL_Z, x1 - x0, 2 * hw, HILL_H - TUNNEL_Z, wall, top, { includeBottom: true }));
      for (const y of [my - hw - 0.03, my + hw]) C.parts.push(makeBoxPart(x0, y, TUNNEL_Z - 0.04, x1 - x0, 0.03, HILL_H - TUNNEL_Z + 0.1, stone, stone, { includeBottom: true }));
      C.tunnels.push([x0, my - hw, x1, my + hw]);
    }
    if (k === 'V' && b.B.j === a.B.j + 1 && b.B.i === a.B.i) {
      const y0 = a.I.y1, y1 = b.I.y0, mx = (a.I.x0 + a.I.x1) / 2;
      C.parts.push(makeBoxPart(mx - hw, y0, TUNNEL_Z, 2 * hw, y1 - y0, HILL_H - TUNNEL_Z, wall, top, { includeBottom: true }));
      for (const x of [mx - hw - 0.03, mx + hw]) C.parts.push(makeBoxPart(x, y0, TUNNEL_Z - 0.04, 0.03, y1 - y0, HILL_H - TUNNEL_Z + 0.1, stone, stone, { includeBottom: true }));
      C.tunnels.push([mx - hw, y0, mx + hw, y1]);
    }
  }
  C.keepClear = [...(C.keepClear || []), ...C.tunnels.flatMap(([x0, y0, x1, y1]) => { const out = []; for (let x = x0; x <= x1 + 0.01; x += 0.3) for (let y = y0; y <= y1 + 0.01; y += 0.3) out.push([x, y]); return out; })];
}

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
    const shop = placeShop(C, A.cx - A.fx * 0.22, A.cy - A.fy * 0.22, A.w, d, A.ang, tk[1], { roof: tk[3] || 'gable', floors: tk[4] === '1' ? 1 : 2 });
    if (name) C.pois.push({ name, x: A.cx, y: A.cy, z: 1.9, door: shop.door, face: shop.face, theme: tk[1], ...address(A) });
  } else if (kind === 'house') {
    const face = tk[2] || 'N', A = anchor(face, 1.4, 1.42); F = A.F;
    looseHouse(C, A, 1.42, Number(tk[1]) || 0, pal);
    if (name) C.pois.push({ name, x: A.cx, y: A.cy, z: 1.9, ...address(A) });
  } else if (kind === 'lm') {
    const def = LM[tk[1]](), face = tk[2] || 'N', along = (face === 'N' || face === 'S');
    const s = Math.min(1, (along ? Iw : Ih) / def.w, (along ? Ih : Iw) / def.d);
    const A = anchor(face, def.w * s, def.d * s); F = A.F;
    placeLM(C, def, A.cx, A.cy, A.ang, name, { s, ...address(A) });
  } else if (kind === 'park') {
    grass = true;
    const big = Math.min(Iw, Ih) > 1.2;
    /* pendant une fête, le premier square de la ville laisse sa place centrale à la zone de fête (world/fetes-decor.js) */
    const party = B.fete;
    if (party) C.feteLot = [mx, my];
    else if (tk[1] === 'fountain') PROP.fountain(C, mx, my, 0.4);
    else if (tk[1] === 'statue') PROP.statue(C, mx, my);
    else if (tk[1] === 'kiosk') { placeLM(C, 'kiosque', mx, my, 0, null, { s: 0.8 }); addLook(C, 'kiosk', mx, my, 1.0); }
    else PROP.tree(C, mx, my, 'round');
    const q = 0.26;
    if (!party) [[I.x0 + q, I.y0 + q], [I.x1 - q, I.y0 + q], [I.x0 + q, I.y1 - q], [I.x1 - q, I.y1 - q]].forEach(([x, y], i) => { if (big || i % 3 === 0) PROP.tree(C, x, y, i % 2 ? 'pine' : 'round'); });
    if (big && !party) { PROP.bench(C, mx, I.y0 + 0.14, 0); PROP.bench(C, mx, I.y1 - 0.14, Math.PI); PROP.lamp(C, I.x0 + 0.1, my); }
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
  } else if (kind === 'parking') {
    /* parking : deux rangées de places peintes au sol, quelques voitures garées ; le texte et la question comptent ce que l'on voit */
    G.rect(C, I.x0, I.y0, I.x1, I.y1, 0.006, '#aab2bc');
    const n = Math.max(2, Math.floor((Iw - 0.1) / 0.32)), bw = (Iw - 0.1) / n, cols = ['#d13448', '#2563eb', '#f8fafc', '#16a34a', '#facc15', '#334155', '#f97316'];
    let cars = 0;
    for (const [row, y0, y1] of [[0, I.y0 + 0.04, I.y0 + 0.58], [1, I.y1 - 0.58, I.y1 - 0.04]]) {
      for (let k = 0; k <= n; k++) G.line(C, I.x0 + 0.05 + k * bw, y0, I.x0 + 0.05 + k * bw, y1, 0.008, '#ffffff', 0.025);
      for (let k = 0; k < n; k++) if (hash(mx + k, my + row, 31) < 0.6) { PROP.car(C, I.x0 + 0.05 + (k + 0.5) * bw, (y0 + y1) / 2, row ? Math.PI : 0, cols[Math.floor(hash(mx + k, my + row, 32) * cols.length)]); cars++; }
    }
    addLook(C, 'parking', mx, my, 0.9, { text: `Un parking de ${2 * n} places : 2 rangées de ${n}. ${cars} voiture${cars > 1 ? 's y sont garées' : ' y est garée'}.`,
      ask: { q: 'Combien de places sont encore libres ?', answer: 2 * n - cars, hint: `Il y a ${2 * n} places en tout : enlève celles qui sont prises.` } });
    if (name) C.pois.push({ name, x: mx, y: my, z: 0.8, ...address({ cx: mx, cy: my, fx: 0, fy: 0 }) });
  } else if (kind === 'vieux') {
    /* vieux quartier : petites maisons posées de travers autour d'une ruelle pavée en biais (le quadrillage, lui, reste droit) */
    G.rect(C, I.x0 - 0.02, I.y0 - 0.02, I.x1 + 0.02, I.y1 + 0.02, 0.006, pal.cobble);
    G.line(C, I.x0 + 0.1, I.y0 + 0.2, I.x1 - 0.1, I.y1 - 0.2, 0.007, adjustHex(pal.cobble, 0.93), 0.34);
    const hs = [], onAlley = (x, y) => { const ax = I.x1 - I.x0 - 0.2, ay = I.y1 - I.y0 - 0.4, t = clamp(((x - I.x0 - 0.1) * ax + (y - I.y0 - 0.2) * ay) / (ax * ax + ay * ay), 0, 1); return Math.hypot(x - (I.x0 + 0.1 + t * ax), y - (I.y0 + 0.2 + t * ay)); };
    for (let t = 0; t < 400 && hs.length < 5; t++) {
      const w = 0.8 + rnd() * 0.3, d = 0.66 + rnd() * 0.2, r = Math.hypot(w, d) / 2 + 0.04;
      const x = I.x0 + r + rnd() * Math.max(0, Iw - 2 * r), y = I.y0 + r + rnd() * Math.max(0, Ih - 2 * r);
      if (Iw < 2 * r || Ih < 2 * r || onAlley(x, y) < r + 0.1 || hs.some(q => Math.hypot(q[0] - x, q[1] - y) < q[2] + r + 0.1)) continue;
      /* la porte regarde vers la ruelle, à un angle quelconque */
      placeHouse(C, x, y, w, d, Math.atan2(y - my, x - mx) + Math.PI / 2 + (rnd() - 0.5) * 0.9, Math.floor(rnd() * 6)); hs.push([x, y, r]);
    }
    if (name) C.pois.push({ name, x: mx, y: my, z: 1.5, ...address({ cx: mx, cy: my, fx: 0, fy: 0 }) });
  } else if (kind === 'palms') {
    /* palmeraie : des palmiers en quinconce (la jungle) */
    grass = true;
    const nx = Math.max(1, Math.floor(Iw / 0.8)), ny = Math.max(1, Math.floor(Ih / 0.8));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (rnd() < 0.75) { const x = I.x0 + (i + 0.5) * Iw / nx + (rnd() - 0.5) * 0.2, y = I.y0 + (j + 0.5) * Ih / ny + (rnd() - 0.5) * 0.2; if (rnd() < 0.7) PROP.palm(C, x, y); else PROP.tree(C, x, y, 'round'); }
  } else if (kind === 'hill') {
    /* colline : une crête qui traverse l'îlot de part en part (H : le long des abscisses, V : le long des ordonnées).
       Deux collines voisines de même sens se rejoignent par-dessus la rue : un tunnel (voir linkHills). */
    const H = tk[1] !== 'V', hw = 0.58, x0 = H ? I.x0 : mx - hw, x1 = H ? I.x1 : mx + hw, y0 = H ? my - hw : I.y0, y1 = H ? my + hw : I.y1;
    C.parts.push(makeBoxPart(x0, y0, 0, x1 - x0, y1 - y0, HILL_H, pal.hill || '#8fae7a', pal.hillTop || pal.grass));
    colRect(C, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0, 0);
    if (!pal.bare) for (let k = 0; k < 3; k++) { const u = (k + 0.5) / 3; C.parts.push(makeTreeStd(H ? x0 + u * (x1 - x0) : mx + (k - 1) * 0.2, H ? my + (k - 1) * 0.2 : y0 + u * (y1 - y0), HILL_H, k % 2 ? 'pine' : 'round')); }
    grass = !pal.bare;
    if (name) C.pois.push({ name, x: mx, y: my, z: HILL_H + 0.6, ...address({ cx: mx, cy: my, fx: 0, fy: 0 }) });
  } else if (kind === 'trees') {
    grass = true;
    const nx = Math.max(1, Math.floor(Iw / 0.75)), ny = Math.max(1, Math.floor(Ih / 0.75));
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) if (rnd() < 0.7) PROP.tree(C, I.x0 + (i + 0.5) * Iw / nx + (rnd() - 0.5) * 0.15, I.y0 + (j + 0.5) * Ih / ny + (rnd() - 0.5) * 0.15, rnd() < 0.35 ? 'pine' : 'round');
  }
  if (grass) { G.rect(C, I.x0 - 0.02, I.y0 - 0.02, I.x1 + 0.02, I.y1 + 0.02, 0.006, pal.grass); grassDetail(C, I.x0, I.y0, I.x1, I.y1, pal.grass); }
  if (F && !pal.bare) {   // chutes de terrain → arbres (jamais sur un trottoir) ; pal.bare : pas de verdure (le Métro)
    const strips = [[I.x0, I.y0, F.x0, I.y1], [F.x1, I.y0, I.x1, I.y1], [F.x0, I.y0, F.x1, F.y0], [F.x0, F.y1, F.x1, I.y1]];
    for (const [x0, y0, x1, y1] of strips) {
      const w = x1 - x0, h = y1 - y0; if (Math.min(w, h) < 0.5) continue;
      G.rect(C, x0, y0, x1, y1, 0.006, pal.grass); grassDetail(C, x0, y0, x1, y1, pal.grass);
      const n = Math.min(3, Math.max(1, Math.floor(Math.max(w, h) / 0.75)));
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n, x = w > h ? x0 + t * w : (x0 + x1) / 2, y = w > h ? (y0 + y1) / 2 : y0 + t * h;
        const tree = rnd() < 0.85, pine = rnd() < 0.3, alt = hash(x, y, 11);
        const fcx = (F.x0 + F.x1) / 2, fcy = (F.y0 + F.y1) / 2;   /* l'objet tourne le dos au bâtiment */
        const fete = currentFete();
        if (fete && alt >= 0.4 && alt < 0.75) feteItem(C, fete.id, x, y, alt);
        else if (alt < 0.4) stripDecor(C, x, y, w > h ? (y < fcy ? 0 : Math.PI) : (x < fcx ? -Math.PI / 2 : Math.PI / 2), Math.max(w, h) / n, alt);
        else if (tree) PROP.tree(C, x, y, pine ? 'pine' : 'round');
      }
    }
  }
}

export function gridCity(cfg) {
  const C = newCity(cfg.id); C.bridges = []; C.spawn = cfg.spawn;
  const pal = { ...PAL, ...(cfg.pal || {}) }, RXs = cfg.rx, RYs = cfg.ry, canal = cfg.canal || null;
  const pedX = (cfg.ped && cfg.ped.x) || [], pedY = (cfg.ped && cfg.ped.y) || [];
  const rnd = mulberry32(cfg.seed || 7);
  C.rx = RXs; C.ry = RYs; C.canal = canal;
  /* cfg.land = [a, b] (avec island) : la terre n'occupe que le carré de a à b ; autour, la mer. Sert aux mini-villes. */
  const [LA, LB] = cfg.land || [0, GRID];
  if (cfg.land) { C.land = [LA, LB]; C.inside = (x, y) => x >= LA && x <= LB && y >= LA && y <= LB; C.view = [LA - 1, LA - 1, LB - LA + 2]; C.clip = [LA - 3, LA - 3, LB + 3, LB + 3]; }
  /* --- socle --- */
  if (cfg.island) {
    G.rect(C, -9, -9, GRID + 9, GRID + 9, WATER_Z, '#38bdf8');
    const e = 1.5, zb = -0.66, S = pal.sand;
    /* la plage, en pente vers l'eau : sommets tournés vers le ciel (dans l'autre sens, elle serait éclairée par en dessous) */
    G.quad(C, [LA - e, LA - e, zb], [LB + e, LA - e, zb], [LB, LA, 0], [LA, LA, 0], S); G.quad(C, [LB + e, LA - e, zb], [LB + e, LB + e, zb], [LB, LB, 0], [LB, LA, 0], S);
    G.quad(C, [LB + e, LB + e, zb], [LA - e, LB + e, zb], [LA, LB, 0], [LB, LB, 0], S); G.quad(C, [LA - e, LB + e, zb], [LA - e, LA - e, zb], [LA, LA, 0], [LA, LB, 0], S);
    G.rect(C, LA, LA, LB, LB, 0, pal.base);
  } else {
    const zs = -0.88, side = (ax, ay, bx2, by2, col, zt = 0) => G.quad(C, [ax, ay, zt], [bx2, by2, zt], [bx2, by2, zs], [ax, ay, zs], col);
    side(0, 0, GRID, 0, pal.skirtA); side(GRID, GRID, 0, GRID, pal.skirtA);
    if (canal) {
      for (const x of [0, GRID]) { side(x, 0, x, canal.a, pal.skirtB); side(x, canal.b, x, GRID, pal.skirtB); side(x, canal.a, x, canal.b, '#3b82c4', WATER_Z); }
      G.rect(C, 0, 0, GRID, canal.a, 0, pal.base); G.rect(C, 0, canal.b, GRID, GRID, 0, pal.base);
      G.rect(C, 0, canal.a, GRID, canal.b, BED_Z, pal.bed); G.rect(C, 0, canal.a, GRID, canal.b, WATER_Z, pal.water, { alpha: 0.86 });
      G.quad(C, [0, canal.a, 0], [GRID, canal.a, 0], [GRID, canal.a, BED_Z], [0, canal.a, BED_Z], pal.quay); G.quad(C, [0, canal.b, 0], [GRID, canal.b, 0], [GRID, canal.b, BED_Z], [0, canal.b, BED_Z], pal.quay);
      G.rect(C, 0, canal.a - 0.12, GRID, canal.a, 0.012, '#cfc7b8'); G.rect(C, 0, canal.b, GRID, canal.b + 0.12, 0.012, '#cfc7b8');
      /* berge : un filet d'écume claire au pied des quais */
      G.rect(C, 0, canal.a, GRID, canal.a + 0.08, WATER_Z + 0.003, '#dbeafe', { alpha: 0.5 }); G.rect(C, 0, canal.b - 0.08, GRID, canal.b, WATER_Z + 0.003, '#dbeafe', { alpha: 0.5 });
    } else { side(0, 0, 0, GRID, pal.skirtB); side(GRID, 0, GRID, GRID, pal.skirtB); G.rect(C, 0, 0, GRID, GRID, 0, pal.base); }
  }
  /* --- chaussées --- */
  const nearRoad = (v, arr) => arr.some(r => Math.abs(v - r) < 0.8);
  for (const r of RYs) {
    const pd = pedY.includes(r);
    G.rect(C, LA, r - 0.5, LB, r + 0.5, 0.003, pd ? pal.prom : pal.road);
    if (!pd) G.dash(C, LA, r, LB, r, 0.008, pal.mark, 0.035, 0.26, 0.26, x => !nearRoad(x, RXs));
  }
  for (const r of RXs) {
    const pd = pedX.includes(r), col = pd ? pal.prom : pal.road;
    if (canal) { G.rect(C, r - 0.5, 0, r + 0.5, canal.a, 0.0035, col); G.rect(C, r - 0.5, canal.b, r + 0.5, GRID, 0.0035, col); }
    else G.rect(C, r - 0.5, LA, r + 0.5, LB, 0.0035, col);
    if (!pd && !(canal && canal.bridges[r] && canal.bridges[r].style === 'passerelle'))
      G.dash(C, r, LA, r, LB, 0.008, pal.mark, 0.035, 0.26, 0.26, (x, y) => !nearRoad(y, RYs) && !(canal && Math.abs(y - canal.mid) < BR_HS + 0.1));
  }
  /* --- bordures de trottoir : un liseré plus sombre le long de chaque chaussée, interrompu aux carrefours --- */
  const kerb = adjustHex(pal.road, 0.86);
  for (const r of RYs) if (!pedY.includes(r)) for (const s of [-0.5, 0.5]) G.dash(C, LA, r + s, LB, r + s, 0.0046, kerb, 0.035, 0.25, 0, x => !RXs.some(q => Math.abs(x - q) < 0.52));
  for (const r of RXs) if (!pedX.includes(r)) for (const s of [-0.5, 0.5]) G.dash(C, r + s, LA, r + s, LB, 0.0046, kerb, 0.035, 0.25, 0, (x, y) => !RYs.some(q => Math.abs(y - q) < 0.52) && !(canal && Math.abs(y - canal.mid) < BR_HS + 0.05));
  /* --- îlots --- */
  const bxs = axisBlocks(RXs, null, LA, LB), bys = axisBlocks(RYs, canal ? [canal.a, canal.b] : null, LA, LB);
  C.blocks = [];
  const specOf = (i, j) => (cfg.lots[bys.length - 1 - j] || [])[i] || 'trees';
  if (currentFete()) {   /* la zone de fête s'installe dans le square le plus proche du départ du détective (world/fetes-decor.js) */
    let bd = 1e9;
    bys.forEach((sy, j) => bxs.forEach((sx, i) => {
      const tk = specOf(i, j).split('|')[0].trim().split(/\s+/); if (tk[0] !== 'park' || tk[1] === 'kiosk') return;
      const d = Math.hypot((sx.a + sx.b) / 2 - cfg.spawn.x, (sy.a + sy.b) / 2 - cfg.spawn.y); if (d < bd) { bd = d; C.feteAt = [i, j]; }
    }));
  }
  bys.forEach((sy, j) => bxs.forEach((sx, i) => {
    const B = { x: sx, y: sy, i, j, fete: !!C.feteAt && C.feteAt[0] === i && C.feteAt[1] === j };
    G.rect(C, sx.a, sy.a, sx.b, sy.b, 0.004, pal.pave);
    const I = { x0: sx.a + INSET[sx.ta], x1: sx.b - INSET[sx.tb], y0: sy.a + INSET[sy.ta], y1: sy.b - INSET[sy.tb] };
    G.rect(C, I.x0 - 0.03, I.y0 - 0.03, I.x1 + 0.03, I.y1 + 0.03, 0.005, pal.lot);
    fillLot(C, B, I, specOf(i, j), rnd, pal);
    C.blocks.push({ B, I, spec: specOf(i, j) });
  }));
  linkHills(C, pal);
  /* --- passages piétons à chaque carrefour --- */
  const okY = y => y > LA + 0.3 && y < LB - 0.3 && !(canal && Math.abs(y - canal.mid) < BR_HS);
  for (const rx of RXs) for (const ry of RYs) {
    if (!pedX.includes(rx)) for (const s of [-1, 1]) { const y = ry + s * 0.63; if (okY(y)) G.zebra(C, rx, y, 0.5, 0.13, 0); }
    if (!pedY.includes(ry)) for (const s of [-1, 1]) { const x = rx + s * 0.63; if (x > LA + 0.3 && x < LB - 0.3) G.zebra(C, x, ry, 0.5, 0.13, Math.PI / 2); }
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
    return cfg.land && !C.inside(x, y) ? WATER_Z : 0;
  };
  C.blocked = (x, y) => x < LA + 0.06 || y < LA + 0.06 || x > LB - 0.06 || y > LB - 0.06 ||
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
  /* --- fête : guirlandes en travers des rues, entre deux mâts plantés au bord des terrains (jamais sur le trottoir) --- */
  const fete = currentFete();
  if (fete) bxs.forEach((sx, i) => carY.forEach((r, j) => {
    if ((i + j) % 2 || sx.b - sx.a < 1.2) return;
    const x = (sx.a + sx.b) / 2 + 0.31, a = [x, r - 0.83], b = [x, r + 0.83];
    if ([a, b].some(p => p[1] < LA + 0.3 || p[1] > LB - 0.3 || C.blocked(p[0], p[1]) || C.col.some(k => colDist(k, p[0], p[1]) < 0.1))) return;
    C.parts.push(makeStreetGarland(fete.id, a, b)); colCirc(C, a[0], a[1], 0.03); colCirc(C, b[0], b[1], 0.03); addLook(C, 'garland', a[0], a[1], 0.3); addLook(C, 'garland', b[0], b[1], 0.3);
  }));
  if (cfg.after) cfg.after(C, pal, rnd);
  return C;
}

/* voie rectiligne d'un bord à l'autre (dir = ±1) */
export const laneX = (y, dir) => makePath(dir > 0 ? [[-1.2, y], [GRID + 1.2, y]] : [[GRID + 1.2, y], [-1.2, y]]);

export const laneY = (x, dir) => makePath(dir > 0 ? [[x, -1.2], [x, GRID + 1.2]] : [[x, GRID + 1.2], [x, -1.2]]);
