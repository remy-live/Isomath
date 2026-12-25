/* Revenir sur une étape déjà réussie, sans rien perdre : l'enquête attend où elle en était (prog(id).back), et l'on y retourne quand l'étape est refaite, ou quand on le demande.
   Seules les meilleures étoiles comptent. Les nombres de l'énoncé changent quand le jeu sait en faire d'autres (roundOf : game/variantes.js, game/calc.js). La liste des étapes : ui/etapes-panel.js. */
import { SFX } from './audio.js';
import { hereNow, returnTo } from './loader.js';
import { prog, reached, saveGame } from './save.js';
import { W } from './world.js';

export const revisiting = (id = W.id) => prog(id).back !== undefined;

/* le lieu est rechargé : le voleur de cette étape retourne se cacher, sa trace s'efface (stepDone, game/save.js) */
function go(p) { p.fails = 0; SFX.click(); saveGame(); returnTo(hereNow()); }

export function revisit(i) {
  const p = prog(W.id), end = reached(p); if (i >= end || (i === p.step && revisiting())) return;
  p.back = end; p.step = i; p.redo = { ...p.redo, [i]: ((p.redo || {})[i] || 0) + 1 }; go(p);
}
export function leaveRevisit() { const p = prog(W.id); if (!revisiting()) return; p.step = p.back; delete p.back; go(p); }
