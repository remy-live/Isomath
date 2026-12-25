/* Le panneau de l'ascenseur (game/etages.js) : un bouton par étage, le plus haut en haut, comme sur un axe vertical. Il s'ouvre quand le détective est dans la cabine ;
   pendant le trajet, l'étage que l'on passe s'allume. Et, dans l'interface simple, l'étage où l'on est, écrit en haut de l'écran. */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { ASC, goFloor, inLift, liftLevel, liftWorks } from '../game/etages.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';

const PANEL = { key: '', chip: '', cue: null };
const num = n => String(n).replace('-', '−');

/* le bouton à montrer quand le jeu accompagne le joueur (game/simple.js) ; null : aucun */
export const cueFloor = n => { PANEL.cue = n; };

export function tickLiftPanel() {
  const F = W.floors, on = liftWorks() && !S.dlg && (ASC.ride || (inLift() && !W.player.path)), at = Math.round(liftLevel());
  const key = on ? [W.id, at, ASC.ride, PANEL.cue].join() : '', chip = F ? `${W.id},${at}` : '', el = $('liftPanel');
  if (chip !== PANEL.chip) { PANEL.chip = chip; $('floorChip').hidden = !F; $('floorChip').innerHTML = F ? `<b>Étage ${num(at)}</b> ${F.names[at]}` : ''; }
  if (key === PANEL.key) return;
  PANEL.key = key; el.hidden = !on; if (!on) return;
  el.classList.toggle('ride', ASC.ride);
  el.innerHTML = '<span>Étage</span>' + Array.from({ length: F.max - F.min + 1 }, (_, i) => F.max - i).map(n => `<button data-f="${n}" class="${n === at ? 'cur' : n === PANEL.cue ? 'cue' : ''}" aria-label="Étage ${num(n)}"${n === at ? ' aria-current="true"' : ''}>${num(n)}</button>`).join('');
}

export function bindLiftPanel() {
  $('liftPanel').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b && !ASC.ride) { SFX.click(); goFloor(Number(b.dataset.f)); } });
}
