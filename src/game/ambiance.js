/* Petits effets d'un lieu, pour l'ambiance : la sciure que soulèvent les pas (C.dust : sa couleur), les éclaboussures dans un gué (C.fords),
   les feuilles qui tombent (C.leaves : combien à la fois). Rien ici ne touche au jeu : ce ne sont que des particules (W.smoke) et des feuilles (AMB.leaves). */
import { W } from './world.js';

export const AMB = { step: 0, leaves: [] };
const LEAF_COLS = ['#65a30d', '#84cc16', '#a16207', '#ca8a04', '#4d7c0f'];

export function resetAmbiance() { AMB.step = 0; AMB.leaves = []; }

const inRect = (r, x, y) => { const dx = x - r.cx, dy = y - r.cy; return Math.abs(dx * r.c + dy * r.s) <= r.hw && Math.abs(-dx * r.s + dy * r.c) <= r.hd; };

function leaf(P, high) {
  const a = Math.random() * 6.283, d = 0.6 + Math.random() * 5.5;
  return { x: P.x + Math.cos(a) * d, y: P.y + Math.sin(a) * d, z: high ? 1.6 + Math.random() * 1.6 : Math.random() * 3, v: 0.28 + Math.random() * 0.22, ph: Math.random() * 6.283, col: LEAF_COLS[Math.floor(Math.random() * LEAF_COLS.length)] };
}

export function tickAmbiance(dt) {
  const C = W.C, P = W.player;
  /* les pas : un petit nuage de sciure, ou trois gouttes dans le gué */
  if ((C.dust || C.fords.length) && P.mv > 0.3 && !P.aloft) {
    AMB.step -= dt * (P.run ? 1.8 : 1);
    if (AMB.step <= 0) {
      AMB.step = 0.26;
      if (C.fords.some(r => inRect(r, P.x, P.y))) for (let k = 0; k < 3; k++) W.smoke.push({ x: P.x + (Math.random() - 0.5) * 0.16, y: P.y + (Math.random() - 0.5) * 0.16, z: 0.04, r: 0.02, a: 0.85, vz: 0.5 + Math.random() * 0.3, vx: (Math.random() - 0.5) * 0.5, grow: 0.02, fade: 1.6, col: '#bfe3f7' });
      else if (C.dust) W.smoke.push({ x: P.x - Math.cos(P.yaw) * 0.06, y: P.y - Math.sin(P.yaw) * 0.06, z: C.zAt(P.x, P.y) + 0.03, r: P.run ? 0.045 : 0.03, a: 0.5, vz: 0.1, vx: 0, grow: 0.1, fade: 0.9, col: C.dust });
    }
  }
  /* les feuilles : elles tombent en se balançant autour du détective, et l'on en remet une dès qu'une touche le sol */
  if (C.leaves) {
    while (AMB.leaves.length < C.leaves) AMB.leaves.push(leaf(P, AMB.leaves.length >= C.leaves - 1 && W.time > 1));
    for (let i = 0; i < AMB.leaves.length; i++) {
      const f = AMB.leaves[i]; f.z -= dt * f.v; f.x += dt * 0.25 * Math.sin(W.time * 1.7 + f.ph); f.y += dt * 0.2 * Math.cos(W.time * 1.3 + f.ph);
      if (f.z <= 0.02 || Math.hypot(f.x - P.x, f.y - P.y) > 7.5) AMB.leaves[i] = leaf(P, true);
    }
  }
}
