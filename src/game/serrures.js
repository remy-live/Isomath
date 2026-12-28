/* Les portes qu'une étape ouvre (la salle d'évasion) : une grille (L.gate, world/lieu.js) qui porte `etape`, le rang d'une étape de l'enquête, est fermée tant que cette étape n'est pas résolue.
   Rien n'est retenu ici : l'état se lit dans la sauvegarde, à chaque image. Refaire l'enquête les referme ; hors de la grande enquête, tout est ouvert. */
import { EXPRESS } from './express.js';
import { NAV } from './nav.js';
import { prog, reached } from './save.js';
import { W } from './world.js';

/* met les portes comme elles doivent être ; rend vrai si l'une d'elles a bougé */
export function reglerPortes(C, id) {
  let bouge = false; const n = EXPRESS.mode === 'story' ? reached(prog(id)) : Infinity;
  for (const g of C.gates) if (g.etape !== undefined && g.open !== n > g.etape) { g.open = !g.open; g.t0 = W.time; bouge = true; }
  return bouge;
}
export function tickPortes() { if (W.C && W.C.gates.length && reglerPortes(W.C, W.id)) NAV.build(W.C); }
