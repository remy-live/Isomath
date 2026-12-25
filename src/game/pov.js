/* Vue « derrière le détective » : caméra en perspective qui suit le personnage de dos.
   Commandes dans cette vue : avancer / reculer (haut, bas), tourner (gauche, droite) ; glisser pour regarder autour. */
import { angDiff, clamp } from '../core/util.js';
import { S } from './state.js';
import { W } from './world.js';
import { makePerspCamera } from '../render/gl.js';
import { colDist } from '../world/kit.js';

export const POV = {
  on: false,
  head: 0, tHead: 0,        // direction du regard (angle dans le plan, comme le yaw d'un personnage)
  pitch: 0.5, tPitch: 0.5,   // plongée de la caméra (radians)
  dist: 2.0, tDist: 2.0,     // distance souhaitée derrière le détective
  camDist: 2.0,              // distance réelle (raccourcie si un objet gêne)
  camPitch: 0.5,             // plongée réelle (la caméra monte au-dessus de l'obstacle plutôt que de coller au détective)
  manualT: 0,                // temps depuis le dernier geste « regarder autour »
  FOV: 0.95
};
export const POV_PITCH_MIN = 0.08, POV_PITCH_MAX = 1.25, POV_DIST_MIN = 0.7, POV_DIST_MAX = 6;

export function enterPov() {
  const P = W.player;
  POV.on = true; POV.back = { yaw: S.tYaw, pitch: S.tPitch }; POV.head = POV.tHead = P.yaw; POV.camDist = POV.dist; POV.camPitch = POV.pitch;
}
export function leavePov() {
  POV.on = false; S.tYaw = S.yaw = POV.back.yaw; S.tPitch = POV.back.pitch;   /* on retrouve la ville comme on l'avait laissée */
}

const STICK_DEAD = 0.25, STICK_TURN = 1.25;   /* manette tactile : zone morte latérale, vitesse de virage au maximum (rad/s) */

/* Commandes du joueur → déplacement du détective. ix : gauche/droite (tourner), iy : avant/arrière. */
export function povInput(ix, iy, run, dt, stick) {
  const P = W.player;
  if (stick) {   /* à la manette tactile, le pouce n'est jamais pile dans l'axe : zone morte sur les côtés, virage progressif et plus lent, pas de course */
    const a = Math.abs(ix), k = a < STICK_DEAD ? 0 : (a - STICK_DEAD) / (1 - STICK_DEAD);
    ix = Math.sign(ix) * k * k * STICK_TURN / 2.1; iy *= 0.8; run = false;
  }
  if (Math.abs(ix) > 0.05) { POV.tHead -= ix * (run ? 2.6 : 2.1) * dt; POV.manualT = 0; }
  if (Math.abs(iy) < 0.05) { if (!P.path) P.yaw += angDiff(POV.tHead, P.yaw) * Math.min(1, dt * 10); return { mag: 0, dx: 0, dy: 0, run: false }; }
  const back = iy < 0, h = POV.tHead;
  return { mag: Math.min(1, Math.abs(iy)) * (back ? 0.55 : 1), dx: Math.cos(h) * (back ? -1 : 1), dy: Math.sin(h) * (back ? -1 : 1), run: run && !back, keepYaw: back ? h : null };
}

/* Regarder autour (glisser à la souris ou au doigt) */
export function povLook(dx, dy) {
  POV.tHead -= dx * 0.008; POV.tPitch = clamp(POV.tPitch + dy * 0.005, POV_PITCH_MIN, POV_PITCH_MAX); POV.manualT = 0;
}
export function povZoom(k) { POV.tDist = clamp(POV.tDist * k, POV_DIST_MIN, POV_DIST_MAX); }

/* Distance libre derrière le détective avant de heurter un bâtiment (la caméra traverse les petits objets : lampadaires, parasols, bancs) */
function freeDistance(x, y, ux, uy, max) {
  const C = W.C;
  for (let d = 0.05; d <= max; d += 0.05) {
    const px = x + ux * d, py = y + uy * d;
    if (!C.inside(px, py)) return Math.max(0.02, d - 0.05);
    for (const k of C.col) if ((k.r ?? Math.min(k.hw, k.hd)) >= 0.28 && colDist(k, px, py) < 0.1) return Math.max(0.02, d - 0.12);
  }
  return max;
}

/* Lissage, suivi automatique quand le détective marche seul, garde-fou contre les murs */
export function updatePov(dt) {
  const P = W.player, e = Math.min(1, dt * 7);
  POV.manualT += dt;
  if (P.path && P.mv > 0.5 && POV.manualT > 1.2) POV.tHead = POV.head + angDiff(P.yaw, POV.head);   // clic pour aller : la caméra se replace derrière
  POV.head += angDiff(POV.tHead, POV.head) * e; POV.pitch += (POV.tPitch - POV.pitch) * e; POV.dist += (POV.tDist - POV.dist) * e;
  /* un objet derrière le détective : on rapproche la caméra, sans descendre sous MIN_DIST ; au-delà, elle monte */
  const MIN_DIST = 1.0, ux = -Math.cos(POV.head), uy = -Math.sin(POV.head);
  const free = freeDistance(P.x, P.y, ux, uy, POV.dist * Math.cos(POV.pitch));
  let dist = Math.min(POV.dist, free / Math.max(0.2, Math.cos(POV.pitch))), pitch = POV.pitch;
  if (dist < MIN_DIST) {
    const MAX_PITCH = 1.5;   // dos au mur : la caméra passe presque à la verticale du détective
    dist = Math.min(MIN_DIST, POV.dist);
    pitch = Math.max(pitch, Math.acos(clamp(free / dist, 0, 1)));
    if (pitch > MAX_PITCH) { pitch = MAX_PITCH; dist = Math.max(0.6, free / Math.cos(MAX_PITCH)); }   // jamais plus près que 0,6 : le détective reste net à l'écran
  }
  /* rapprochement immédiat (jamais d'image dans un mur), éloignement en douceur */
  const k = dist * Math.cos(pitch) < POV.camDist * Math.cos(POV.camPitch) ? 1 : e;
  POV.camDist += (dist - POV.camDist) * k; POV.camPitch += (pitch - POV.camPitch) * k;
  S.yaw = S.tYaw = Math.PI / 2 - POV.head;   // boussole et curseur de rotation
}

export function povCamera(W2, H2) {
  const P = W.player, h = POV.head, c = Math.cos(POV.camPitch), d = POV.camDist;
  const tx = P.x, ty = P.y, tz = P.z + 0.3;
  const eye = [tx - Math.cos(h) * d * c, ty - Math.sin(h) * d * c, tz + d * Math.sin(POV.camPitch)];
  /* caméra relevée au-dessus d'un obstacle : on vise le détective lui-même pour le garder à l'écran */
  const ahead = 0.5 * (1 - clamp((POV.camPitch - POV.pitch) / 0.35, 0, 1));
  const look = [tx + Math.cos(h) * ahead, ty + Math.sin(h) * ahead, tz + 0.08];
  return makePerspCamera(eye, look, POV.FOV, W2, H2);
}
