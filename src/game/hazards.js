/* Pièges et épreuves de réflexes d'un lieu (le sanctuaire du Totem) : sol piégé, flèches, boule de pierre, passage gardé.
   Le lieu les déclare avec sa trousse (world/lieu.js : L.trapFloor, L.arrows, L.boulder, L.guard, L.checkpoint) dans C.hazards et C.checkpoints.
   Un piège dit seulement s'il touche le détective (hit) ; touché, le détective tombe et repart du dernier point de reprise atteint.
   Rien n'est bloqué dans la grille de déplacement : un piège ne ferme pas le passage, il le rend risqué. */
import { SFX } from './audio.js';
import { GAD } from './gadgets.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { S } from './state.js';
import { emote, W } from './world.js';
import { toast } from '../ui/toast.js';

export const HAZ = { cp: null, fall: null };
const FALL = 0.75;   /* durée de la chute, en secondes */

export function resetHazards() {
  if (HAZ.fall) { W.frozen = false; W.player.aloft = false; }   /* on quitte le lieu en pleine chute */
  HAZ.cp = null; HAZ.fall = null; for (const h of (W.C && W.C.hazards) || []) if (h.reset) h.reset();
}

/* le point de reprise courant : le dernier atteint, sinon l'entrée du lieu */
const restart = () => HAZ.cp || W.C.spawn;

function fail(h) {
  const P = W.player, p = prog(W.id);
  HAZ.fall = { t: 0, h }; p.traps = (p.traps || 0) + 1; saveGame();
  P.path = null; P.aloft = true; W.frozen = true; SFX.warn(); emote(P, 'think', 1.2); toast(h.msg, 'warn');
}

/* À chaque image : la chute en cours, les points de reprise, puis chaque piège */
export function tickHazards(dt) {
  const C = W.C, P = W.player; if (!C.hazards || !C.hazards.length) return;
  if (HAZ.fall) {
    const f = HAZ.fall; f.t += dt; P.z -= dt * 1.6; P.yaw += dt * 9;
    if (f.t >= FALL) {
      let { x, y } = restart(); if (!NAV.free(x, y)) { const c = NAV.nearest(NAV.cell(x, y)); if (c >= 0) [x, y] = NAV.pos(c); }
      P.x = x; P.y = y; P.z = C.zAt(x, y); P.aloft = false; W.frozen = !!S.dlg; HAZ.fall = null;
      for (const h of C.hazards) if (h.reset) h.reset();
    }
    return;
  }
  if (W.frozen || S.dlg || GAD.ride || S.noclip) return;
  for (const cp of C.checkpoints || []) if (cp !== HAZ.cp && Math.hypot(cp.x - P.x, cp.y - P.y) < cp.r) { HAZ.cp = cp; SFX.click(); toast('🚩 Point de reprise atteint : si un piège te prend, tu repartiras d\'ici.', 'ok'); }
  for (const h of C.hazards) if (!(h.off && h.off()) && h.hit(P, W.time)) { fail(h); return; }
}
