/* Le panneau de l'ascenseur (game/etages.js) : il s'affiche en grand quand le détective est entré dans la cabine. Un bouton par étage, avec son nom, le plus haut en haut : c'est un axe vertical,
   0 au niveau de la rue, les étages négatifs dessous. Une petite cabine glisse le long de l'axe pendant le trajet ; l'écran du haut dit l'étage que l'on passe, et si l'on monte ou si l'on descend.
   Et, hors de la cabine : l'étage où l'on est, écrit en haut de l'écran. */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { ASC, goFloor, inLift, liftLevel, liftWorks } from '../game/etages.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';

const PANEL = { key: '', chip: '', cue: null, zoom: 0 };   /* zoom : le grossissement d'avant, rendu à la sortie */
const num = n => String(n).replace('-', '−');

/* le bouton à montrer quand le jeu accompagne le joueur (game/bulle.js) ; null : aucun */
export const cueFloor = n => { PANEL.cue = n; };
/* la place que prend le panneau à gauche de l'écran : la vue se centre à côté (ui/guide.js) */
export const liftWidth = () => { const w = PANEL.key && $('liftPanel').offsetWidth; return w ? w + 12 : 0; };

const nom = t => { const s = t.replace(/^l[ea]s? /, ''); return s[0].toUpperCase() + s.slice(1); };
const row = (n, at, F) => `<button data-f="${n}" class="${[n === at && 'cur', n === PANEL.cue && 'cue', ASC.ride && n === ASC.to && 'goal'].filter(Boolean).join(' ')}" aria-label="Étage ${num(n)}, ${F.names[n]}"${n === at ? ' aria-current="true"' : ''}><b>${num(n)}</b><span>${nom(F.names[n])}</span></button>`;

export function tickLiftPanel() {
  const F = W.floors, on = liftWorks() && !S.dlg && (ASC.ride || (inLift() && !W.player.path)), at = Math.round(liftLevel()), el = $('liftPanel');
  const chip = F && !on ? `${W.id},${at}` : ''; if (chip !== PANEL.chip) { PANEL.chip = chip; $('floorChip').hidden = !chip; if (chip) $('floorChip').innerHTML = `<b>Étage ${num(at)}</b> ${F.names[at]}`; }
  /* dans la cabine, la vue s'approche ; dehors, elle reprend son grossissement */
  if (on && !PANEL.zoom) { PANEL.zoom = S.tZoom; S.tZoom = Math.max(S.tZoom, 3.4); S.follow = true; } else if (!on && PANEL.zoom) { S.tZoom = PANEL.zoom; PANEL.zoom = 0; }
  if (on) el.style.setProperty('--cabine', ((F.max - liftLevel()) / (F.max - F.min)).toFixed(4));
  const key = on ? [W.id, at, ASC.ride, PANEL.cue].join() : ''; if (key === PANEL.key) return;
  PANEL.key = key; el.hidden = !on; if (!on) return;
  el.classList.toggle('ride', ASC.ride);
  el.innerHTML = `<div class="lift-screen"><i class="${ASC.ride && ASC.to > ASC.from ? 'on' : ''}">▲</i><b>${num(at)}</b><i class="${ASC.ride && ASC.to < ASC.from ? 'on' : ''}">▼</i></div><p>${ASC.ride ? F.names[at] : 'Quel étage ?'}</p>`
    + `<div class="lift-rows"><i class="lift-axis"></i><i class="lift-car"></i>${Array.from({ length: F.max - F.min + 1 }, (_, i) => F.max - i).map(n => row(n, at, F) + (n === 0 && F.min < 0 ? '<hr>' : '')).join('')}</div>`;
}

export function bindLiftPanel() {
  $('liftPanel').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b && !ASC.ride) { SFX.click(); goFloor(Number(b.dataset.f)); } });
}
