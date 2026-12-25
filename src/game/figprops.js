/* Les figures posées dans la ville. Quand l'énoncé d'une étape s'accompagne d'une figure (une horloge arrêtée, un domino, deux affiches… : game/figures.js),
   elle est aussi dressée sur un chevalet, tout près de l'endroit où l'on vient de recevoir l'indice : le point de l'étape précédente, ou le départ.
   On va la regarder (bouton d'action), comme on lirait une affiche ; « Le dessin », dans la bulle, reste là pour qui est déjà loin. */
import { QUESTS } from '../cities/index.js';
import { stepCalc } from './calc.js';
import { toWorld } from './coords.js';
import { EXPRESS } from './express.js';
import { figIcon, figTitle } from './figures.js';
import { NAV } from './nav.js';
import { prog } from './save.js';
import { W } from './world.js';

const FP = { key: '', list: [] }, REACH = 0.75;

/* les chevalets de l'étape en cours : [{ fig, x, y, z, yaw, icon, name }] */
export function figProps() {
  const step = EXPRESS.mode === 'story' ? prog(W.id).step : -1, calc = step >= 0 && step < QUESTS[W.id].steps.length ? stepCalc(W.id, step) : null;
  const key = `${W.id}:${step}:${calc ? calc.figs.length : 0}:${calc ? calc.clue : ''}`;
  if (key === FP.key) return FP.list;
  FP.key = key; FP.list = [];
  if (!calc || !calc.figs.length) return FP.list;
  const C = W.C, steps = QUESTS[W.id].steps, from = step > 0 ? toWorld(steps[step - 1].at) : [C.spawn.x, C.spawn.y], seen = NAV.reachable(C.spawn.x, C.spawn.y);
  const taken = [...W.npcs, ...C.gadgets, ...(C.decoys || []), ...steps.map(s => { const t = toWorld(s.at); return { x: t[0], y: t[1] }; })];
  for (const fig of calc.figs) {
    let spot = null;
    for (const r of [0.95, 1.3, 1.7]) { for (let k = 0; k < 12 && !spot; k++) {
      const a = k * Math.PI / 6 + 0.4, x = from[0] + Math.cos(a) * r, y = from[1] + Math.sin(a) * r;
      if (C.inside(x, y) && NAV.free(x, y) && seen[NAV.cell(x, y)] && !C.roadAt(x, y) && !(C.stepped && C.stepped(x, y)) && [...taken, ...FP.list].every(o => Math.hypot(o.x - x, o.y - y) > 0.75)) spot = [x, y];
    } if (spot) break; }
    if (spot) FP.list.push({ fig, x: spot[0], y: spot[1], z: C.zAt(spot[0], spot[1]), yaw: Math.atan2(from[1] - spot[1], from[0] - spot[0]), icon: figIcon(fig), name: figTitle(fig) });
  }
  return FP.list;
}

export function figAction() {
  const P = W.player; let best = null, bd = REACH;
  for (const f of figProps()) { const d = Math.hypot(f.x - P.x, f.y - P.y); if (d < bd) { bd = d; best = f; } }
  return best ? { kind: 'fig', o: best, label: `${best.icon} Regarder : ${best.name}` } : null;
}
