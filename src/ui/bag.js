/* La sacoche à l'écran : son panneau, qu'on peut laisser ouvert en jouant ; la bulle la propose quand elle sert (game/objectif.js), et la touche B l'ouvre.
   Le contenu vient de game/sacoche.js. */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { stepCalc } from '../game/calc.js';
import { EXPRESS } from '../game/express.js';
import { figPage } from '../game/figures.js';
import { curStep } from '../game/investigation.js';
import { bagItems, usesBag } from '../game/sacoche.js';
import { prog } from '../game/save.js';
import { W } from '../game/world.js';
import { openDlg } from './dialog.js';
import { renderBook } from './hud.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/* le contenu, pour le panneau et pour le côté du brouillon */
export function bagHtml() {
  const items = bagItems();
  return items.length ? items.map(it => `<section class="bag-item"><b>${it.icon} ${esc(it.title[0].toUpperCase() + it.title.slice(1))}</b>${it.html}</section>`).join('')
    : '<p class="bag-empty">Ta sacoche est vide. Ce que tu ramasses et les messages que tu relèves pendant l\'enquête se rangent ici.</p>';
}

function renderBag() { $('bagBody').innerHTML = bagHtml(); }
export function openBag() { $('bagPanel').classList.add('show'); renderBag(); }
export function toggleBag() { if (!bagUsed()) return; SFX.click(); if ($('bagPanel').classList.toggle('show')) renderBag(); }

/* la sacoche ne sert que dans une enquête qui a des messages codés */
export const bagUsed = () => EXPRESS.mode === 'story' && !!W.id && usesBag(W.id);
/* à chaque image : le panneau, resté ouvert, suit ce qu'on ramasse ; il se ferme quand l'enquête ne s'en sert pas */
export function tickBag() {
  const box = $('bagPanel'); if (!box.classList.contains('show')) return;
  if (!bagUsed()) { box.classList.remove('show'); return; }
  const n = `${W.id}${prog(W.id).step}|${bagItems().length}`; if (box.dataset.n !== n) { box.dataset.n = n; renderBag(); }
}

/* la fiche « Méthode » de l'étape en cours, dans le Carnet : la consulter est gratuit */
export function openMethod() {
  const st = curStep(), calc = st && stepCalc(W.id, prog(W.id).step); if (!st || (!st.code && !calc)) return;
  SFX.click(); renderBook(); $('bookModal').classList.add('show');
  if (calc) for (const k of calc.kinds.slice(1)) { const o = $('met-calc-' + k); if (o) o.open = true; }
  const d = $(st.code ? 'met-' + st.code.kind : 'met-calc-' + calc.kinds[0]); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); }
}

/* les figures de l'étape en cours (un graphique, une horloge, un domino…) : une page chacune */
export function openFigure() {
  const calc = stepCalc(W.id, prog(W.id).step); if (!calc || !calc.figs.length) return;
  SFX.click(); openDlg(calc.figs.map(figPage));
}
