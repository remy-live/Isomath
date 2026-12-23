/* La sacoche à l'écran : son bouton dans la barre du haut, son panneau (qu'on peut laisser ouvert en jouant), et le bouton « Méthode » de la fiche.
   Le contenu vient de game/sacoche.js. */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { stepCalc } from '../game/calc.js';
import { EXPRESS } from '../game/express.js';
import { graphSvg } from '../game/graph.js';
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

export function renderBag() { if ($('bagPanel').classList.contains('show')) $('bagBody').innerHTML = bagHtml(); }
export function openBag() { $('bagPanel').classList.add('show'); renderBag(); }
export function toggleBag() { SFX.click(); if ($('bagPanel').classList.toggle('show')) renderBag(); }

/* le bouton n'existe que dans une enquête qui se sert de la sacoche ; « Méthode » accompagne l'étape qui en a une, « Graphique » celle dont le point se lit sur une courbe */
export function syncBag() {
  const story = EXPRESS.mode === 'story' && W.id, on = story && usesBag(W.id), n = on ? bagItems().length : 0, st = story ? curStep() : null;
  $('btnBag').style.display = on ? '' : 'none'; $('bagN').textContent = n || ''; $('bagN').style.display = n ? '' : 'none';
  if (!on) $('bagPanel').classList.remove('show');
  const calc = st ? stepCalc(W.id, prog(W.id).step) : null;
  $('btnMethod').style.display = st && (st.code || calc) ? '' : 'none'; $('btnFigure').style.display = calc && calc.fig ? '' : 'none';
  renderBag();
}
export function flashBag() { const b = $('btnBag'); b.classList.remove('fresh'); void b.offsetWidth; b.classList.add('fresh'); }

/* la fiche « Méthode » de l'étape en cours, dans le Carnet : la consulter est gratuit */
export function openMethod() {
  const st = curStep(), calc = st && stepCalc(W.id, prog(W.id).step); if (!st || (!st.code && !calc)) return;
  SFX.click(); renderBook(); $('bookModal').classList.add('show');
  if (calc) for (const k of calc.kinds.slice(1)) { const o = $('met-calc-' + k); if (o) o.open = true; }
  const d = $(st.code ? 'met-' + st.code.kind : 'met-calc-' + calc.kinds[0]); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); }
}

/* le graphique de l'étape en cours (coordonnées à lire sur une courbe) */
export function openFigure() {
  const calc = stepCalc(W.id, prog(W.id).step); if (!calc || !calc.fig) return;
  const { m, p } = calc.fig; SFX.click();
  openDlg([{ who: '📈 Le graphique de la fonction g', text: 'Image : on part de l\'axe horizontal, on rejoint la droite, on lit la hauteur. Antécédent : on part de la hauteur, on rejoint la droite, on descend.', html: graphSvg({ f: x => m * x + p, name: 'g' }) }]);
}
