/* État du monde et simulation : détective, passants, véhicules, bateaux, fumées. */
import { angDiff, mulberry32, TAU } from '../core/util.js';
import { crowdLook, PERSON_K, randomLook } from './characters.js';
import { updateFauna } from './fauna.js';
import { FETES } from './fetes.js';
import { NAV } from './nav.js';
import { SIDE, updateSide } from './sidequests.js';
import { S } from './state.js';
import { boatSpec, vehicleSpec } from '../render/actors.js';
import { colDist, colPush } from '../world/kit.js';
import { pathAt } from '../world/paths.js';

export const SPEED = { walk: 1.6, run: 2.8 };   /* le détective, en carreaux par seconde */
export const W = { C: null, id: '', mesh: null, player: null, walkers: [], npcs: [], vehicles: [], boats: [], anim: [], smoke: [], time: 0, pets: [], floor: 0, floors: null };   /* floor, floors : l'étage où l'on est, et les étages du lieu (game/etages.js) */

/* une réaction passagère du personnage : 'cheer' (bras en l'air) ou 'think' (main sur la tête) */
export function emote(p, k, dur = 1.8) { p.emote = { k, until: W.time + dur }; }

export function tryMove(p, nx, ny, r) {
  const C = W.C;
  if (S.noclip && p === W.player) { p.x = nx; p.y = ny; return true; }   /* debug « traverser les murs » : le détective passe partout */
  for (let it = 0; it < 3; it++) for (const k of C.col) { const d = colPush(k, nx, ny, r); if (d) { nx += d[0]; ny += d[1]; } }
  for (const v of W.vehicles) { const d = colPush(vehicleBox(v), nx, ny, r); if (d) { nx += d[0]; ny += d[1]; } }
  for (const o of W.walkers) { const dx = nx - o.x, dy = ny - o.y, d = Math.hypot(dx, dy), m = 0.075 + r; if (d < m && d > 1e-4) { nx += dx / d * (m - d); ny += dy / d * (m - d); } }
  for (const o of W.pets) { const dx = nx - o.x, dy = ny - o.y, d = Math.hypot(dx, dy), m = 0.06 + r; if (d < m && d > 1e-4) { nx += dx / d * (m - d); ny += dy / d * (m - d); } }
  for (const n of W.npcs) { if (n.hidden) continue; const dx = nx - n.x, dy = ny - n.y, d = Math.hypot(dx, dy), m = (n.cat ? 0.1 : 0.075) + r; if (d < m && d > 1e-4) { nx += dx / d * (m - d); ny += dy / d * (m - d); } }
  const bad = (x, y) => C.blocked(x, y) || !C.inside(x, y) || C.col.some(k => colDist(k, x, y) < r - 0.02);
  if (bad(nx, ny)) { if (!bad(nx, p.y)) ny = p.y; else if (!bad(p.x, ny)) nx = p.x; else return false; }
  p.x = nx; p.y = ny; return true;
}

/* Emprise au sol d'un véhicule (rectangle orienté, même format que les obstacles fixes) */
export function vehicleBox(v) { return { cx: v.x, cy: v.y, hw: v.spec.half, hd: v.spec.two ? 0.1 : 0.21, c: Math.cos(v.yaw), s: Math.sin(v.yaw) }; }

/* Personne posée sur le chemin d'un véhicule : on la repousse hors de la carrosserie */
export function pushOutOfVehicles(p, r, check) {
  for (const v of W.vehicles) {
    const k = vehicleBox(v), d = colPush(k, p.x, p.y, r); if (!d) continue;
    /* au plus court ; si c'est un mur ou une autre voiture, par le côté libre le plus proche */
    const dx = p.x - k.cx, dy = p.y - k.cy, a = dx * k.c + dy * k.s, b = -dx * k.s + dy * k.c, at = (u, w) => [k.cx + u * k.c - w * k.s, k.cy + u * k.s + w * k.c], H = k.hw + r, D = k.hd + r;
    const exits = [at(H, b), at(-H, b), at(a, D), at(a, -D)].sort((q, t) => Math.hypot(q[0] - p.x, q[1] - p.y) - Math.hypot(t[0] - p.x, t[1] - p.y));
    const out = [[p.x + d[0], p.y + d[1]], ...exits].find(([x, y]) => check(x, y) && !W.vehicles.some(o => o !== v && colDist(vehicleBox(o), x, y) < 0.02));
    if (out) [p.x, p.y] = out;
  }
}

/* Un passant peut-il se tenir en (x, y) ? Case praticable et hors de l'eau. */
export function walkable(x, y) { return NAV.free(x, y) && !W.C.blocked(x, y); }

/* Un passant cède-t-il le passage ? Oui s'il va s'engager sur la chaussée (ou y est déjà)
   alors qu'un véhicule en mouvement arrive. Il n'attend pas plus de 4 s d'affilée (pas d'impasse). */
export function walkerMustYield(w) {
  const C = W.C, tg = w.path[w.pi];
  if (!tg || (w.held || 0) >= 4) return false;
  const dx = tg[0] - w.x, dy = tg[1] - w.y, d = Math.hypot(dx, dy) || 1, ax = w.x + dx / d * 0.24, ay = w.y + dy / d * 0.24;
  if (!(w.onRoad || C.roadAt(ax, ay) > 0)) return false;
  for (const v of W.vehicles) {
    if (v.cur < 0.15) continue;
    const fx = Math.cos(v.yaw), fy = Math.sin(v.yaw), rx = ax - v.x, ry = ay - v.y, al = rx * fx + ry * fy, la = Math.abs(-rx * fy + ry * fx), H = v.spec.half;
    /* au bord du trottoir : on laisse passer ; déjà engagé : on ne marche pas dans un véhicule */
    if (w.onRoad ? (la < 0.36 && al > -H - 0.12 && al < H + 0.12 + v.cur * 0.45) : (la < 0.62 && al > -H - 0.15 && al < H + 0.5 + v.cur * 1.3)) return true;
  }
  return false;
}

/* (dx, dy) : direction normalisée ; faceYaw : orientation imposée (marche à reculons), sinon il regarde où il va */
export function stepPerson(p, dt, dx, dy, speed, faceYaw = null) {
  const ox = p.x, oy = p.y;
  if (p.kind === 'player') tryMove(p, p.x + dx * speed * dt, p.y + dy * speed * dt, 0.085);
  else {   /* un passant ne quitte jamais la zone praticable ; contre un angle de mur, il glisse le long */
    const nx = p.x + dx * speed * dt, ny = p.y + dy * speed * dt;
    if (walkable(nx, ny)) { p.x = nx; p.y = ny; } else if (walkable(nx, p.y)) p.x = nx; else if (walkable(p.x, ny)) p.y = ny;
  }
  const moved = Math.hypot(p.x - ox, p.y - oy);
  const dYaw = angDiff(faceYaw ?? Math.atan2(dy, dx), p.yaw) * Math.min(1, dt * 11);
  p.yaw += dYaw; p.turn = (p.turn || 0) * 0.85 + (dYaw / Math.max(dt, 1e-3)) * 0.15;   /* vitesse de rotation lissée : le corps penche dans les virages */
  p.phase += moved * 18.5 / ((p.sc || 1) * PERSON_K);
  return moved;
}

/* Quelqu'un se tient sur ce point du trajet, et l'on est contre lui : le point est atteint (on ne lui marchera pas dessus) */
function occupied(p, [x, y]) {
  if (Math.hypot(x - p.x, y - p.y) > 0.45) return false;
  return [W.player, ...W.npcs, ...W.walkers, ...W.pets].some(o => o && o !== p && !o.hidden && Math.hypot(o.x - x, o.y - y) < 0.2 && Math.hypot(o.x - p.x, o.y - p.y) < 0.24);
}

/* Quelqu'un (détective ou passant) qui suit un trajet et touche une voiture arrêtée (elle attend qu'il passe, il attend qu'elle parte) en fait le tour,
   toujours dans le même sens tant qu'il la longe ; bloqué par un mur, il repart dans l'autre sens. */
function roundVehicle(p, ux, uy) {
  for (const v of W.vehicles) {
    const d = colPush(vehicleBox(v), p.x, p.y, 0.15); if (!d) continue;
    const l = Math.hypot(d[0], d[1]); if (l < 1e-4) continue;
    const nx = d[0] / l, ny = d[1] / l; if (ux * nx + uy * ny > -0.05) continue;   /* il s'en éloigne déjà */
    if (!p.round || p.round.v !== v || W.time - p.round.t > 0.5) {
      const k = -ux * ny + uy * nx, back = Math.cos(v.yaw) * ny - Math.sin(v.yaw) * nx;   /* vers son but ; droit dedans : par l'arrière */
      p.round = { v, rot: Math.abs(k) > 0.3 ? Math.sign(k) : back >= 0 ? 1 : -1 };
    } else if (Math.hypot(p.x - p.round.x, p.y - p.round.y) < 0.002) p.round.rot *= -1;
    Object.assign(p.round, { t: W.time, x: p.x, y: p.y });
    const vx = -ny * p.round.rot + nx * 0.25, vy = nx * p.round.rot + ny * 0.25, n = Math.hypot(vx, vy);
    return [vx / n, vy / n];
  }
  return [ux, uy];
}

/* Le détective n'avance plus (poussé derrière un muret, coincé entre un bus et quelqu'un) : on recalcule son trajet depuis là où il est,
   en tenant compte des gens et des véhicules tels qu'ils sont maintenant. */
function replan(p) {
  const w = p.watch;
  if (!w || w.path !== p.path || Math.hypot(p.x - w.x, p.y - w.y) > 0.15) { p.watch = { path: p.path, x: p.x, y: p.y, t: W.time }; return; }
  if (W.time - w.t < 0.8) return;
  const cars = W.vehicles.flatMap(v => [-1, -0.5, 0, 0.5, 1].map(k => ({ x: v.x + Math.cos(v.yaw) * v.spec.half * k, y: v.y + Math.sin(v.yaw) * v.spec.half * k }))), end = p.path[p.path.length - 1];
  const way = NAV.pathAmong([...W.npcs.filter(n => !n.hidden), ...W.walkers, ...cars], p.x, p.y, end[0], end[1]);
  if (way) { if (p.yield && p.yield.way === p.path) p.yield.way = way; p.path = way; p.pi = 0; }   /* pendant qu'il s'écarte (giveWay), c'est toujours vers son abri qu'il va */
  p.watch = null;
}

/* Le point où va le détective est sous un véhicule arrêté : contre la carrosserie, il l'empêche de repartir, et tous deux attendent sans fin.
   Il se met donc à l'abri, hors de la chaussée, laisse passer, puis va à son point : le joueur n'a rien à retoucher. */
const parked = ([x, y], m) => W.vehicles.find(v => colDist(vehicleBox(v), x, y) < m);
function shelter(p, v) {   /* la place la plus proche hors de la chaussée, à l'écart des véhicules et de la route que v va suivre */
  const lane = Array.from({ length: 20 }, (_, i) => lanePoint(v, v.s - v.spec.half + i * 0.2)), off = (x, y) => [[0, 0], [0.12, 0], [-0.12, 0], [0, 0.12], [0, -0.12]].every(([a, b]) => !W.C.roadAt(x + a, y + b)) && lane.every(q => Math.hypot(q.x - x, q.y - y) > 0.5);
  let best = null, bd = 3;
  for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) {
    const x = p.x + i * 0.12, y = p.y + j * 0.12, d = Math.hypot(x - p.x, y - p.y);
    if (d < bd && walkable(x, y) && off(x, y) && ![...W.npcs, ...W.walkers].some(o => Math.hypot(o.x - x, o.y - y) < 0.25) && !parked([x, y], 0.2)) { const way = NAV.path(p.x, p.y, x, y); if (way) { best = way; bd = d; } }
  }
  return best;
}
function giveWay(p, dt) {
  const g = p.yield;
  if (!g) {
    if (!p.path) return;
    const end = p.path[p.path.length - 1], v = parked(end, 0.1); if (!v || v.cur > 0.3 || colDist(vehicleBox(v), p.x, p.y) > 0.32) return;
    const way = shelter(p, v); if (way) { p.yield = { v, goal: end, then: p.onArrive, way, t: 0 }; p.path = way; p.pi = 0; p.onArrive = null; }
    return;
  }
  if (p.path && p.path !== g.way) { p.yield = null; return; }   /* le joueur a choisi un autre point */
  if (p.path) return;
  if (p.onRoad && g.t < 1) { g.t++; const way = shelter(p, g.v); if (way) { g.way = p.path = way; p.pi = 0; return; } }   /* quelqu'un occupait la place : il en cherche une autre */
  if ((g.t += dt) < 7 && parked(g.goal, 0.8)) return;
  p.yield = null; p.path = NAV.path(p.x, p.y, g.goal[0], g.goal[1]); p.pi = 0; p.onArrive = g.then;
}

export function followPath(p, dt, speed) {
  if (!p.path) return 0;
  if (p.kind === 'player') replan(p);
  let tgt = p.path[p.pi];
  while (tgt && (Math.hypot(tgt[0] - p.x, tgt[1] - p.y) < 0.07 || (p.kind === 'player' && occupied(p, tgt)))) { p.pi++; tgt = p.path[p.pi]; }
  if (!tgt) { p.path = null; return 0; }
  const dx = tgt[0] - p.x, dy = tgt[1] - p.y, d = Math.hypot(dx, dy);
  let [ux, uy] = p.kind === 'walker' || p.kind === 'player' ? steerAround(p, dx / d, dy / d) : [dx / d, dy / d];
  if (p.kind === 'walker' || p.kind === 'player') [ux, uy] = roundVehicle(p, ux, uy);
  return stepPerson(p, dt, ux, uy, Math.min(speed, d / dt));
}

/* Un passant, ou le détective qui suit un trajet, contourne la personne qui se trouve droit devant lui (témoin assis, détective, autre passant)
   au lieu de buter contre elle : sans cela, l'écartement entre personnes le repousse exactement autant qu'il avance. */
export function steerAround(p, ux, uy) {
  let sx = 0, sy = 0;
  for (const o of [W.player, ...W.npcs, ...W.walkers]) {
    if (!o || o === p || o.hidden) continue;
    const rx = o.x - p.x, ry = o.y - p.y, ahead = rx * ux + ry * uy;
    if (ahead <= 0 || ahead > 0.4) continue;
    const side = rx * -uy + ry * ux;            /* > 0 : l'obstacle est à gauche */
    if (Math.abs(side) > 0.2) continue;
    const k = (1 - ahead / 0.4) * (side >= 0 ? -1 : 1);
    sx += -uy * k; sy += ux * k;
  }
  if (!sx && !sy) return [ux, uy];
  const vx = ux + sx * 1.6, vy = uy + sy * 1.6, n = Math.hypot(vx, vy) || 1;
  return [vx / n, vy / n];
}

/* Allure des passants selon leur rôle (unités par seconde) */
const WALK_SPEED = { jogger: 0.95, kid: 0.5, elder: 0.26, phone: 0.32, tourist: 0.34 };

/* Ce qu'un passant fait quand il s'arrête : regarder autour, consulter son téléphone, sa montre, s'étirer */
const IDLES = ['', '', 'watch', 'phone', 'stretch'];

/* Un passant arrêté près d'un autre engage la conversation : ils se font face et parlent à tour de rôle */
function startChat(w, o) {
  const t = 4 + Math.random() * 5;
  w.chat = o; o.chat = w; w.path = o.path = null; w.wait = o.wait = t; w.chatSeed = o.chatSeed = Math.random() * 10;
}

function endChat(w) { const o = w.chat; w.chat = null; w.chatCd = 25; if (o) o.chatCd = 25;   /* on ne rebavarde pas tout de suite : la ville doit rester en mouvement */
  if (o && o.chat === w) { o.chat = null; o.wait = Math.min(o.wait, 0.4); } }

export function spawnActors(C) {
  W.hailed = null;
  const rnd = mulberry32(C.id.length * 97 + 5);
  W.walkers = []; W.vehicles = []; W.boats = []; W.npcs = []; W.pets = [];
  const nW = C.nWalkers ?? 12;
  for (let i = 0; i < nW && C.wander.length; i++) {
    const sp = C.wander[Math.floor(rnd() * C.wander.length)], k = C.crowd ? crowdLook(C.crowd, i, rnd) : randomLook(i, rnd);
    const w = { kind: 'walker', idx: i, x: sp.x, y: sp.y, z: C.zAt(sp.x, sp.y), yaw: rnd() * TAU, look: k.look, sc: k.sc * 1.15, role: k.role, seed: i * 1.7, phase: rnd() * 6, mv: 0, wait: rnd() * 2,
      speed: (WALK_SPEED[k.role] ?? 0.4) + rnd() * 0.1, run: k.role === 'jogger', path: null, pi: 0 };
    if (i % 3 === 1 && C.life >= 3) w.quiz = true;
    if (C.fete && i % 3 === 0 && k.role !== 'umbrella') w.look.hat = FETES.find(f => f.id === C.fete.id).hat;   /* un passant sur trois est costumé pour la fête */
    if (k.pet) { w.pet = { ...k.pet, x: w.x, y: w.y, z: w.z, yaw: w.yaw, phase: 0, mv: 0, seed: i, sc: 0.9 }; W.pets.push(w.pet); }
    W.walkers.push(w);
  }
  for (const n of C.npcs) {
    const p = { kind: 'npc', ...n, z: C.zAt(n.x, n.y), yaw0: n.yaw || 0, yaw: n.yaw || 0, sc: (n.sc || 1) * (n.cat ? 1 : 1.15), seed: n.x * 3 + n.y, phase: 0, mv: 0 };
    if (n.pet) { const a = p.yaw + 1.2; p.petObj = { ...n.pet, x: n.x + Math.cos(a) * 0.2, y: n.y + Math.sin(a) * 0.2, z: p.z, yaw: p.yaw, phase: 0, mv: 0, seed: 2, sit: true }; W.pets.push(p.petObj); }
    W.npcs.push(p);
  }
  C.traffic.forEach((t, i) => W.vehicles.push({ idx: i, type: t.type, path: t.path, s: t.s, vmax: t.v, cur: t.v, col: t.col, wAng: 0, braking: false, stall: 0, spec: vehicleSpec(t.type, t.col), x: 0, y: 0, z: 0, yaw: 0 }));
  C.boats.forEach((b, i) => W.boats.push({ ...b, spec: boatSpec(b.type), seed: i * 2.1 }));
  W.vehicles.forEach(placeVehicle);
}

/* où passe le véhicule quand il en est à s de son trajet : à droite de l'axe de la rue */
function lanePoint(v, s) { const q = pathAt(v.path, (s + v.path.len) % v.path.len), off = 0.22 * W.C.lane * (v.spec.two ? 1.25 : 1); return { x: q.x + q.ty * off, y: q.y - q.tx * off, yaw: Math.atan2(q.ty, q.tx) }; }
export function placeVehicle(v) { Object.assign(v, lanePoint(v, v.s)); }

export function updateSim(dt, input) {
  const C = W.C, P = W.player; W.time += dt;
  /* --- détective --- */
  let moved = 0;
  if (!W.frozen) {
    giveWay(P, dt);
    if (input.mag > 0.05) { P.path = P.yield = null; P.run = input.run; moved = stepPerson(P, dt, input.dx, input.dy, (input.run ? SPEED.run : SPEED.walk) * Math.min(1, input.mag), input.keepYaw ?? null); }
    else if (P.path) { let rem = 0; for (let i = P.pi; i < P.path.length; i++) { const a = i === P.pi ? [P.x, P.y] : P.path[i - 1]; rem += Math.hypot(P.path[i][0] - a[0], P.path[i][1] - a[1]); }
      P.run = rem > 3.2; moved = followPath(P, dt, P.run ? SPEED.run : SPEED.walk); if (!P.path && P.onArrive) { const f = P.onArrive; P.onArrive = null; f(); } }
  }
  P.mv += ((moved > 1e-4 ? 1 : 0) - P.mv) * Math.min(1, dt * 12);
  if (!P.aloft) P.z += (C.zAt(P.x, P.y) - P.z) * Math.min(1, dt * 18);   /* aloft : une manipulation l'emmène en l'air (game/gadgets.js) */
  P.onRoad = C.roadAt(P.x, P.y) > 0;
  /* --- passants --- */
  for (const w of W.walkers) {
    let mv = 0;
    if (w.talking) {
      if (w.chat) endChat(w);
      w.anim = 'talk';
      w.yaw += angDiff(Math.atan2(P.y - w.y, P.x - w.x), w.yaw) * Math.min(1, dt * 6); w.mv += (0 - w.mv) * Math.min(1, dt * 10);
      continue;
    }
    /* hélé par le détective (W.hailed : on a cliqué sur lui, game/investigation.js) : s'il traverse, il finit de traverser ; puis il s'arrête, se tourne vers lui et l'attend */
    if (W.hailed && W.hailed.w === w && !w.onRoad) {
      if (w.chat) endChat(w);
      w.path = null; w.wait = 0.6; w.anim = Math.hypot(P.x - w.x, P.y - w.y) > 0.9 ? 'wave' : '';
      w.yaw += angDiff(Math.atan2(P.y - w.y, P.x - w.x), w.yaw) * Math.min(1, dt * 6); w.mv += (0 - w.mv) * Math.min(1, dt * 10);
      continue;
    }
    if (w.chatCd > 0) w.chatCd -= dt;
    if (w.chat) {
      const o = w.chat, d = Math.hypot(o.x - w.x, o.y - w.y);
      if ((w.wait -= dt) <= 0 || d > 1 || o.talking) endChat(w);
      else {
        w.yaw += angDiff(Math.atan2(o.y - w.y, o.x - w.x), w.yaw) * Math.min(1, dt * 5);
        const turn = Math.floor(W.time / 2.2 + w.chatSeed) % 2, first = w.idx < o.idx;
        w.anim = (turn === 0) === first ? 'chat' : 'listen';
        w.mv += (0 - w.mv) * Math.min(1, dt * 10); w.z = C.zAt(w.x, w.y);
        continue;
      }
    }
    if (w.path) {
      w.waiting = walkerMustYield(w);
      w.held = w.waiting ? (w.held || 0) + dt : Math.max(0, (w.held || 0) - dt * 0.5);
      if (!w.waiting) mv = followPath(w, dt, w.speed);
    }
    else if ((w.wait -= dt) <= 0) {
      const tg = C.wander[Math.floor(Math.random() * C.wander.length)];
      const offRoad = o => C.roadAt(o.x, o.y) === 0;   /* on ne bavarde pas au milieu de la chaussée */
      const mate = !(w.chatCd > 0) && offRoad(w) && W.walkers.find(o => o !== w && !(o.chatCd > 0) && !o.path && !o.chat && !o.talking && offRoad(o) && Math.hypot(o.x - w.x, o.y - w.y) < 0.7);
      if (mate && Math.random() < 0.6) startChat(w, mate);
      else if (tg && Math.hypot(tg.x - w.x, tg.y - w.y) > 1.2) { w.path = NAV.path(w.x, w.y, tg.x + (Math.random() - 0.5) * 0.1, tg.y + (Math.random() - 0.5) * 0.1); w.pi = 0; }
      if (!w.chat) w.wait = 1.5 + Math.random() * 4;
      w.idle = w.role === 'phone' ? 'phone' : IDLES[Math.floor(Math.random() * IDLES.length)];
    }
    if (!w.chat) w.anim = w.role === 'phone' ? 'phone' : w.mv < 0.3 && !w.path ? w.idle || '' : '';
    /* on ne se traverse pas : écartement doux entre personnes */
    for (const o of [P, ...W.walkers, ...W.npcs, ...SIDE.givers]) {
      if (o === w || o.hidden) continue;
      const dx = w.x - o.x, dy = w.y - o.y, d = Math.hypot(dx, dy), m = o === P ? 0.17 : 0.15;
      if (d < m && d > 1e-4) { const k = (m - d) * (o === P ? 1 : 0.5), nx = w.x + dx / d * k, ny = w.y + dy / d * k; if (walkable(nx, ny)) { w.x = nx; w.y = ny; } }
    }
    /* bloqué (par le détective ou un autre passant) : on change d'itinéraire */
    if (w.path) {
      w.chkT = (w.chkT || 0) + dt;
      if (w.chkT > 1.4) { if (Math.hypot(w.x - (w.chkX ?? 1e9), w.y - (w.chkY ?? 1e9)) < 0.08 && !w.waiting) { w.path = null; w.wait = 0.3; } w.chkT = 0; w.chkX = w.x; w.chkY = w.y; }
    }
    w.mv += ((mv > 1e-5 ? 1 : 0) - w.mv) * Math.min(1, dt * 10);
    w.z = C.zAt(w.x, w.y); w.onRoad = C.roadAt(w.x, w.y) > 0;
    if (w.pet) {
      const d = w.pet, tx = w.x + Math.cos(w.yaw) * 0.16 + Math.cos(w.yaw - 1.57) * 0.08, ty = w.y + Math.sin(w.yaw) * 0.16 + Math.sin(w.yaw - 1.57) * 0.08;
      const dx = tx - d.x, dy = ty - d.y, dd = Math.hypot(dx, dy), st = Math.min(dd, dt * (w.speed * 1.3 + dd * 2));
      if (dd > 0.02) { d.x += dx / dd * st; d.y += dy / dd * st; d.yaw += angDiff(Math.atan2(dy, dx), d.yaw) * Math.min(1, dt * 10); d.phase += st * 40; }
      d.mv += ((dd > 0.03 ? 1 : 0) - d.mv) * Math.min(1, dt * 10); d.z = C.zAt(d.x, d.y);
    }
  }
  /* --- compagnon du détective : il trotte à ses côtés --- */
  if (P.pet) {
    const d = P.pet, tx = P.x - Math.cos(P.yaw) * 0.2 + Math.cos(P.yaw + 1.57) * 0.12, ty = P.y - Math.sin(P.yaw) * 0.2 + Math.sin(P.yaw + 1.57) * 0.12;
    const dx = tx - d.x, dy = ty - d.y, dd = Math.hypot(dx, dy);
    if (dd > 3) { d.x = tx; d.y = ty; }   /* téléportation du détective : le compagnon le rejoint */
    else { const st = Math.min(dd, dt * (1.2 + dd * 3)); if (dd > 0.02) { d.x += dx / dd * st; d.y += dy / dd * st; d.yaw += angDiff(Math.atan2(dy, dx), d.yaw) * Math.min(1, dt * 10); d.phase += st * 40; } }
    d.mv += ((dd > 0.04 ? 1 : 0) - d.mv) * Math.min(1, dt * 10); d.z = C.zAt(d.x, d.y); d.sit = dd < 0.04 && P.mv < 0.1;
  }
  /* --- témoins : se tournent vers le détective --- */
  for (const n of W.npcs) {
    if (n.moving) continue;   /* il court (game/chase.js) */
    const d = Math.hypot(P.x - n.x, P.y - n.y);
    const want = d < 1.6 ? Math.atan2(P.y - n.y, P.x - n.x) : n.yaw0;
    n.yaw += angDiff(want, n.yaw) * Math.min(1, dt * 5);
    n.anim = n.talking || W.time < (n.talkUntil || 0) ? 'talk' : (n.alert && d < 4.5 && d > 0.9 ? 'wave' : '');
  }
  /* --- véhicules : priorité aux piétons, distance de sécurité, pas de blocage --- */
  const peds = [P, ...W.walkers];
  for (const v of W.vehicles) {
    const fx = Math.cos(v.yaw), fy = Math.sin(v.yaw), H = v.spec.half;
    let stop = false, cross = false;
    for (const p of peds) {
      if (!p.onRoad && p !== P) continue;
      const rx = p.x - v.x, ry = p.y - v.y, al = rx * fx + ry * fy, la = Math.abs(-rx * fy + ry * fx);
      /* le détective est vu tout autour de la carrosserie ; un passant seulement devant (il n'entre jamais dans un véhicule) */
      const from = p === P ? -H - 0.15 : H * 0.5;
      const side = (v.spec.two ? 0.1 : 0.21) + (p === P ? 0.21 : 0.12);   /* demi-largeur du véhicule + marge */
      /* le détective hors chaussée (bord de trottoir, virage serré) n'arrête que le véhicule qui va le toucher */
      if (p === P && !p.onRoad) { if (al > from && al < H + 0.3 && la < side - 0.09) { stop = true; break; } continue; }
      if (al > from && al < H + 0.95 && la < side) { stop = true; break; }
    }
    if (!stop) for (const da of [0.5, 1.0]) {      // virages : on regarde aussi le long de la trajectoire
      const q = pathAt(v.path, v.s + H + da * 0.6), off = 0.22 * C.lane, qx = q.x + q.ty * off, qy = q.y - q.tx * off;
      for (const p of peds) if (p.onRoad && Math.hypot(p.x - qx, p.y - qy) < 0.3) { stop = true; break; }
      if (stop) break;
    }
    if (!stop) for (const o of W.vehicles) {
      if (o === v) continue;
      const rx = o.x - v.x, ry = o.y - v.y, al = rx * fx + ry * fy, ls = -rx * fy + ry * fx, la = Math.abs(ls), h = Math.cos(o.yaw - v.yaw);
      if (h > 0.6) { if (al > 0 && al < H + o.spec.half + 0.55 && la < 0.3) { stop = true; break; } }
      else if (h > -0.6 && al > 0 && al < H + 1.7 && la < 1.9) {
        /* croisement : le plus proche du point de conflit passe en premier */
        const toward = ls * (-Math.cos(o.yaw) * fy + Math.sin(o.yaw) * fx) < 0;
        const blocking = la < o.spec.half + 0.3 && al < H + 0.55;
        const yieldTo = toward ? (la < al - 0.02 || (Math.abs(la - al) <= 0.02 && o.idx < v.idx)) : blocking;
        if ((yieldTo || blocking) && v.stall < 4) { stop = true; cross = true; break; }
      }
    }
    v.braking = stop;
    v.stall = (stop && cross) ? v.stall + dt : Math.max(0, v.stall - dt * 2);
    const was = v.cur;
    v.cur += ((stop ? 0 : v.vmax) - v.cur) * Math.min(1, dt * (stop ? 9 : 2.5));
    v.acc = (v.acc || 0) * 0.8 + ((v.cur - was) / Math.max(dt, 1e-3)) * 0.2;
    const step = v.cur * dt; v.s += step; v.wAng += step / v.spec.rW;
    if (v.s > v.path.len) v.s -= v.path.len;
    placeVehicle(v);
  }
  const free = (x, y) => !C.blocked(x, y) && C.inside(x, y) && !C.col.some(k => colDist(k, x, y) < 0.06);
  pushOutOfVehicles(P, 0.085, free);
  for (const w of W.walkers) pushOutOfVehicles(w, 0.07, walkable);
  for (const b of W.boats) { b.s += b.v * dt; if (b.s > b.path.len) b.s -= b.path.len; }
  updateFauna(dt); updateSide(dt);
  /* fumées des cheminées, et toute autre particule (game/ambiance.js) : { x, y, z, r, a } et, au besoin, vz, vx, grow, fade, col */
  if (C.chimneys.length && Math.random() < dt * 3.5) { const ch = C.chimneys[Math.floor(Math.random() * C.chimneys.length)]; W.smoke.push({ x: ch.x, y: ch.y, z: ch.z, r: 0.05, a: 0.5 }); }
  for (let i = W.smoke.length - 1; i >= 0; i--) { const s = W.smoke[i]; s.z += dt * (s.vz ?? 0.34); s.x += dt * (s.vx ?? 0.14); s.r += dt * (s.grow ?? 0.09); s.a -= dt * (s.fade ?? 0.22); if (s.a <= 0.01) W.smoke.splice(i, 1); }
}
