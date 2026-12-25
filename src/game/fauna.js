/* Animaux en liberté, pour la vie de la ville (sans enjeu pour les énigmes) :
   - pigeons en petites bandes sur les places : ils picorent, trottinent, et s'envolent quand on s'approche, puis se reposent plus loin ;
   - canards sur l'eau : une cane suivie de ses canetons, qui nage d'un point d'eau à l'autre ;
   - chats qui font la sieste au soleil et remuent la queue.
   Dessin : render/actors.js (pushBird, pushDuck, pushPet). */
import { angDiff, clamp, mulberry32, TAU, WATER_Z } from '../core/util.js';
import { NAV } from './nav.js';
import { W } from './world.js';

const FLEE = 0.75;          /* distance à laquelle un pigeon s'envole */

const isWater = (C, x, y) => x > 0.3 && y > 0.3 && x < C.size - 0.3 && y < C.size - 0.3 && C.zAt(x, y) <= (C.waterZ ?? WATER_Z) + 0.001;

/* points d'eau assez loin des berges et des ponts */
function waterSpots(C, rnd) {
  const out = [];
  for (let t = 0; t < 1500 && out.length < 40; t++) {
    const x = rnd() * C.size, y = rnd() * C.size;
    if ([[0, 0], [0.4, 0], [-0.4, 0], [0, 0.4], [0, -0.4]].every(([dx, dy]) => isWater(C, x + dx, y + dy))) out.push([x, y]);
  }
  return out;
}

/* places où se posent les pigeons : autour des fontaines, statues, bancs, étals et terrasses */
function pigeonSpots(C) {
  const out = [];
  for (const l of C.looks) if (['fountain', 'statue', 'bench', 'stall', 'flowers', 'terrace', 'kiosk'].includes(l.k)) {
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, x = l.x + Math.cos(a) * (l.r + 0.1), y = l.y + Math.sin(a) * (l.r + 0.1); if (NAV.free(x, y)) { out.push([x, y]); break; } }
  }
  return out;
}

export function spawnFauna(C) {
  const rnd = mulberry32(C.id.length * 53 + 9), F = W.fauna = { birds: [], ducks: [], cats: [], perches: pigeonSpots(C), water: waterSpots(C, rnd) };
  const perches = [...F.perches].sort(() => rnd() - 0.5).slice(0, C.pigeonGroups ?? 4);
  perches.forEach((p, g) => {
    const n = 3 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++) {
      const x = p[0] + (rnd() - 0.5) * 0.5, y = p[1] + (rnd() - 0.5) * 0.5;
      if (!NAV.free(x, y)) continue;
      F.birds.push({ x, y, z: C.zAt(x, y), yaw: rnd() * TAU, st: 'peck', t: rnd() * 2, seed: rnd() * 10, col: ['#94a3b8', '#64748b', '#cbd5e1', '#78716c'][Math.floor(rnd() * 4)], home: g, fly: null });
    }
  });
  if (C.seagulls) for (let i = 0; i < C.seagulls; i++) F.birds.push({ x: rnd() * C.size, y: rnd() * C.size, z: 2.2 + rnd() * 1.2, yaw: 0, st: 'glide', t: 0, seed: rnd() * 10, col: '#f8fafc', gull: true, cx: 3 + rnd() * 12, cy: 3 + rnd() * 12, R: 1.5 + rnd() * 2.5, w: (0.25 + rnd() * 0.2) * (rnd() < 0.5 ? 1 : -1) });
  if (C.fete && C.fete.id === 'halloween') for (let i = 0; i < 6; i++) F.birds.push({ x: 0, y: 0, z: 1.4 + rnd() * 0.9, yaw: 0, st: 'glide', t: 0, seed: rnd() * 10, col: '#1f2937', gull: true, bat: true, cx: 3 + rnd() * 12, cy: 3 + rnd() * 12, R: 1 + rnd() * 2, w: (0.7 + rnd() * 0.5) * (rnd() < 0.5 ? 1 : -1) });
  for (let f = 0; f < Math.min(2, Math.floor(F.water.length / 6)); f++) {
    const [x, y] = F.water[Math.floor(rnd() * F.water.length)], mom = { x, y, yaw: rnd() * TAU, tgt: null, seed: rnd() * 10, mom: true };
    F.ducks.push(mom);
    for (let k = 0; k < 3; k++) F.ducks.push({ x: x - 0.15 * (k + 1), y, yaw: mom.yaw, seed: rnd() * 10, lead: F.ducks[F.ducks.length - 1] });
  }
  /* La vie au-dessus des toits et dans les jardins (vraies villes seulement) : un vol d'oiseaux en V qui traverse le ciel,
     une montgolfière qui dérive, des papillons autour des lieux de promenade. Rien de tout cela ne gêne le jeu : c'est du décor. */
  F.sky = [];
  if (!C.indoor && !C.noDecor && !C.mini) {
    const a = rnd() * TAU;
    F.sky.push({ kind: 'flock', x: rnd() * C.size, y: rnd() * C.size, z: 3.4 + rnd(), yaw: a, v: 1.1 + rnd() * 0.5, seed: rnd() * 10, n: 5 + Math.floor(rnd() * 3) });
    F.sky.push({ kind: 'balloon', x: rnd() * C.size, y: rnd() * C.size, z: 4.6 + rnd(), yaw: a + 1.3, v: 0.16 + rnd() * 0.08, seed: rnd() * 10, cols: [['#dc2626', '#fde68a'], ['#2563eb', '#f8fafc'], ['#16a34a', '#fde047'], ['#7c3aed', '#f9a8d4']][Math.floor(rnd() * 4)] });
    for (const w of C.wander.filter(q => NAV.free(q.x, q.y)).sort(() => rnd() - 0.5).slice(0, 7)) F.sky.push({ kind: 'butterfly', ax: w.x, ay: w.y, x: w.x, y: w.y, z: 0.3, yaw: 0, seed: rnd() * 10, col: ['#f59e0b', '#f472b6', '#60a5fa', '#fde047', '#a78bfa'][Math.floor(rnd() * 5)] });
  }
  const catSpots = C.wander.filter(w => NAV.free(w.x, w.y)).sort(() => rnd() - 0.5).slice(0, C.napCats ?? 2);
  for (const w of catSpots) {
    const a = rnd() * TAU, x = w.x + Math.cos(a) * 0.25, y = w.y + Math.sin(a) * 0.25;
    if (NAV.free(x, y)) F.cats.push({ kind: 'cat', x, y, z: C.zAt(x, y), yaw: rnd() * TAU, sit: true, sc: 0.85, mv: 0, phase: 0, seed: rnd() * 10, col: ['#f59e0b', '#1f2937', '#f8fafc', '#78716c'][Math.floor(rnd() * 4)], col2: '#fde68a', nap: true });
  }
}

const SKY_OUT = 10;   /* jusqu'où vole le décor du ciel au-delà du bord, en carreaux : vu de haut, il semble encore au-dessus de la ville */
const outside = o => Math.max(-o.x, -o.y, o.x - W.C.size, o.y - W.C.size);

export function updateFauna(dt) {
  const F = W.fauna; if (!F) return;
  const C = W.C, P = W.player, peds = [P, ...W.walkers];
  for (const b of F.birds) {
    b.t += dt;
    if (b.gull) { b.ang = (b.ang ?? b.seed) + b.w * dt; b.x = b.cx + Math.cos(b.ang) * b.R; b.y = b.cy + Math.sin(b.ang) * b.R; b.yaw = b.ang + Math.sign(b.w) * Math.PI / 2; continue; }
    if (b.st === 'fly') {
      const f = b.fly; f.u = Math.min(1, f.u + dt / f.dur);
      const u = f.u, x = f.x0 + (f.x1 - f.x0) * u, y = f.y0 + (f.y1 - f.y0) * u;
      b.yaw = Math.atan2(f.y1 - f.y0, f.x1 - f.x0); b.x = x; b.y = y; b.z = f.z0 + (f.z1 - f.z0) * u + Math.sin(u * Math.PI) * f.h;
      if (u >= 1) { b.st = 'peck'; b.t = 0; b.z = C.zAt(b.x, b.y); b.fly = null; }
      continue;
    }
    const near = peds.find(p => Math.hypot(p.x - b.x, p.y - b.y) < (p === P ? FLEE : FLEE * 0.6) && (p.mv || 0) > 0.2);
    if (near) {   /* envol vers un autre perchoir, ou plus loin dans la même direction */
      const away = Math.atan2(b.y - near.y, b.x - near.x), ok = F.perches.filter(q => Math.hypot(q[0] - b.x, q[1] - b.y) > 2);
      let tx, ty;
      if (ok.length && Math.random() < 0.6) { const q = ok[Math.floor(Math.random() * ok.length)]; tx = q[0] + (Math.random() - 0.5) * 0.5; ty = q[1] + (Math.random() - 0.5) * 0.5; }
      else { tx = b.x + Math.cos(away) * (2 + Math.random() * 2); ty = b.y + Math.sin(away) * (2 + Math.random() * 2); }
      if (!NAV.free(tx, ty)) { const c = NAV.nearest(NAV.cell(tx, ty)); if (c >= 0) [tx, ty] = NAV.pos(c); else { tx = b.x; ty = b.y; } }
      const d = Math.hypot(tx - b.x, ty - b.y);
      b.st = 'fly'; b.fly = { x0: b.x, y0: b.y, x1: tx, y1: ty, z0: b.z, z1: C.zAt(tx, ty), u: 0, dur: 0.6 + d * 0.28, h: 0.6 + d * 0.12 };
      continue;
    }
    if (b.st === 'peck' && b.t > 1.5 + (b.seed % 1) * 2) { b.st = 'walk'; b.t = 0; b.yaw += (Math.random() - 0.5) * 2.4; }
    if (b.st === 'walk') {
      const nx = b.x + Math.cos(b.yaw) * dt * 0.18, ny = b.y + Math.sin(b.yaw) * dt * 0.18;
      if (NAV.free(nx, ny)) { b.x = nx; b.y = ny; } else b.yaw += 2;
      if (b.t > 0.8) { b.st = 'peck'; b.t = 0; }
    }
  }
  for (const o of F.sky) {
    if (o.kind === 'butterfly') {   /* une boucle en huit autour de son coin, en montant et descendant */
      const t = W.time * 0.7 + o.seed, nx = o.ax + Math.sin(t) * 0.55, ny = o.ay + Math.sin(t * 2.1) * 0.3;
      o.yaw = Math.atan2(ny - o.y, nx - o.x); o.x = nx; o.y = ny; o.z = C.zAt(o.ax, o.ay) + 0.28 + 0.12 * Math.sin(t * 3.3);
      continue;
    }
    o.x += Math.cos(o.yaw) * o.v * dt; o.y += Math.sin(o.yaw) * o.v * dt;
    if (outside(o) > SKY_OUT) {   /* parti au loin : il revient par le bord opposé, sur une autre route */
      o.yaw += (Math.random() - 0.5) * 0.8; const off = (Math.random() - 0.5) * C.size * 0.7;
      o.x = C.size / 2 - Math.sin(o.yaw) * off; o.y = C.size / 2 + Math.cos(o.yaw) * off;
      while (outside(o) < SKY_OUT - 0.1) { o.x -= Math.cos(o.yaw) * 0.1; o.y -= Math.sin(o.yaw) * 0.1; }
    }
    o.near = clamp((SKY_OUT - outside(o)) / 4, 0.001, 1);   /* il rapetisse en s'éloignant : jamais de disparition d'un coup */
  }
  for (const d of F.ducks) {
    if (d.mom) {
      if (!d.tgt || Math.hypot(d.tgt[0] - d.x, d.tgt[1] - d.y) < 0.2) d.tgt = F.water[Math.floor(Math.random() * F.water.length)];
      const want = Math.atan2(d.tgt[1] - d.y, d.tgt[0] - d.x); d.yaw += angDiff(want, d.yaw) * Math.min(1, dt * 1.5);
      const nx = d.x + Math.cos(d.yaw) * dt * 0.16, ny = d.y + Math.sin(d.yaw) * dt * 0.16;
      if (isWater(C, nx, ny)) { d.x = nx; d.y = ny; } else d.tgt = null;
    } else {   /* caneton : suit celui qui le précède, en file indienne */
      const L = d.lead, dx = L.x - d.x, dy = L.y - d.y, dd = Math.hypot(dx, dy);
      if (dd > 0.13) { d.x += dx / dd * (dd - 0.13); d.y += dy / dd * (dd - 0.13); }
      d.yaw += angDiff(Math.atan2(dy, dx), d.yaw) * Math.min(1, dt * 4);
    }
  }
}
