/* Pièges et épreuves de réflexes d'un lieu (le sanctuaire du Totem) : sol piégé, flèches, boule de pierre, passage gardé.
   Le lieu les déclare avec sa trousse (world/lieu.js : L.trapFloor, L.arrows, L.boulder, L.guard, L.checkpoint) dans C.hazards et C.checkpoints.
   Un piège dit seulement s'il touche le détective (hit) et comment (fx) ; touché, le détective a sa petite scène, puis repart du dernier point de reprise atteint.
   Rien n'est bloqué dans la grille de déplacement : un piège ne ferme pas le passage, il le rend risqué. */
import { SFX } from './audio.js';
import { GAD } from './gadgets.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { S } from './state.js';
import { emote, W } from './world.js';
import { toast } from '../ui/toast.js';

export const HAZ = { cp: null, fall: null };

/* Les scènes : fx du piège → durée (s) et mouvement du détective, k allant de 0 à 1. f.dir : d'où venait le coup (flèche). */
const puff = (P, n, col, o = {}) => { for (let i = 0; i < n; i++) W.smoke.push({ x: P.x + (Math.random() - 0.5) * 0.3, y: P.y + (Math.random() - 0.5) * 0.3, z: Math.max(0, P.z) + 0.05 + Math.random() * (o.h || 0.1), r: o.r || 0.04, a: 0.8, vz: o.vz ?? 0.25, vx: (Math.random() - 0.5) * 0.5, grow: 0.12, fade: 1.1, col }); };
const SCENES = {
  /* la dalle cède : il tombe en tournoyant dans un nuage de poussière */
  fall: { dur: 0.9, start(P) { puff(P, 8, '#cbbf9e'); SFX.tone(160, 0.5, 'sawtooth', 0.07, 0); }, step(P, f, dt) { P.z -= dt * 1.7; P.yaw += dt * 9; } },
  /* une flèche : il est projeté en arrière, retombe sur le dos, des étoiles montent */
  arrow: { dur: 1.5, start(P, f) { f.x0 = P.x; f.y0 = P.y; P.yaw = Math.atan2(-f.dir[1], -f.dir[0]); SFX.tone(880, 0.07, 'square', 0.06, 0); SFX.tone(140, 0.25, 'sine', 0.09, 0.05); },
    step(P, f, dt, k) { const j = Math.min(1, k / 0.35); P.x = f.x0 + f.dir[0] * 0.55 * j; P.y = f.y0 + f.dir[1] * 0.55 * j; P.z = f.z0 + 0.5 * j * (1 - j); P.tilt = 1.45 * Math.min(1, k / 0.3);
      if (k > 0.35 && Math.random() < dt * 9) W.smoke.push({ x: P.x + (Math.random() - 0.5) * 0.3, y: P.y + (Math.random() - 0.5) * 0.3, z: 0.25, r: 0.03, a: 1, vz: 0.5, vx: 0, grow: 0, fade: 1.3, col: '#fde047' }); } },
  /* la boule : aplati comme une crêpe, dans un anneau de poussière */
  crush: { dur: 1.6, start(P) { puff(P, 12, '#bdb5a4', { r: 0.06, vz: 0.1 }); SFX.tone(70, 0.5, 'sawtooth', 0.1, 0); }, step(P, f, dt, k) { P.squash = k < 0.12 ? 1 - 0.88 * k / 0.12 : k > 0.8 ? 0.12 + 0.3 * (k - 0.8) / 0.2 : 0.12; } },
  /* des flammes ou un mur de fléchettes : il bondit en arrière en secouant les bras */
  burn: { dur: 1.2, start(P, f) { f.x0 = P.x; f.y0 = P.y; emote(P, 'cheer', 1.2); SFX.tone(500, 0.3, 'sawtooth', 0.06, 0); },
    step(P, f, dt, k) { const c = Math.cos(P.yaw), s = Math.sin(P.yaw), j = Math.min(1, k * 1.6); P.x = f.x0 - c * 0.6 * j; P.y = f.y0 - s * 0.6 * j; P.z = f.z0 + 0.35 * Math.abs(Math.sin(k * Math.PI * 3)) * (1 - k); if (Math.random() < dt * 14) puff(P, 1, Math.random() < 0.5 ? '#fb923c' : '#57534e', { h: 0.3, r: 0.03 }); } }
};

const upright = P => { P.tilt = 0; P.squash = 1; P.aloft = false; };

export function resetHazards() {
  if (HAZ.fall) { W.frozen = false; upright(W.player); }   /* on quitte le lieu en pleine scène */
  HAZ.cp = null; HAZ.fall = null;
  for (const h of (W.C && W.C.hazards) || []) if (h.reset) h.reset();
}

/* le point de reprise courant : le dernier atteint, sinon l'entrée du lieu */
const restart = () => HAZ.cp || W.C.spawn;

function fail(h) {
  const P = W.player, p = prog(W.id), fx = SCENES[h.fx] ? h.fx : 'fall', f = { t: 0, h, fx, dir: h.dir || [0, 0], z0: P.z };
  HAZ.fall = f; p.traps = (p.traps || 0) + 1; saveGame();
  P.path = null; P.aloft = true; W.frozen = true; SCENES[fx].start(P, f); toast(h.msg, 'warn');
}

/* À chaque image : la scène en cours, les points de reprise, puis chaque piège */
export function tickHazards(dt) {
  const C = W.C, P = W.player; if (!C.hazards || !C.hazards.length) return;
  if (HAZ.fall) {
    const f = HAZ.fall, sc = SCENES[f.fx]; f.t += dt; sc.step(P, f, dt, Math.min(1, f.t / sc.dur));
    if (f.t >= sc.dur) {
      let { x, y } = restart(); if (!NAV.free(x, y)) { const c = NAV.nearest(NAV.cell(x, y)); if (c >= 0) [x, y] = NAV.pos(c); }
      P.x = x; P.y = y; P.z = C.zAt(x, y); upright(P); W.frozen = !!S.dlg; HAZ.fall = null;
      for (const h of C.hazards) if (h.reset) h.reset();
    }
    return;
  }
  if (W.frozen || S.dlg || GAD.ride || S.noclip) return;
  for (const cp of C.checkpoints || []) if (cp !== HAZ.cp && Math.hypot(cp.x - P.x, cp.y - P.y) < cp.r) { HAZ.cp = cp; if (cp !== C.checkpoints[0]) { SFX.click(); toast('🚩 Point de reprise atteint : si un piège te prend, tu repartiras d\'ici.', 'ok'); } }
  for (const h of C.hazards) if (!(h.off && h.off()) && h.hit(P, W.time)) { fail(h); return; }
}
