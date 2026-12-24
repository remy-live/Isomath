/* Le panneau de l'enseignant « Coordonnées à calculer » : la fréquence, et les sortes de calculs, rangées par niveau. */
import { $ } from '../core/dom.js';
import { CALC_FREQS, CALCS, calcSetting, setCalc } from '../game/calc.js';
import { saveGame } from '../game/save.js';
import { updateCard } from './hud.js';

export function renderCalcPanel() {
  const set = calcSetting(), body = $('coordsBody'), dis = set.locked ? ' disabled' : '';
  let html = set.locked ? '<p class="calc-note">Réglage imposé par la page qui accueille le jeu.</p>' : '<p class="calc-note">De temps en temps, une étape qui donnait son point en clair le donne par deux calculs. Chaque sorte ne sert qu\'à partir de son niveau ; sa fiche « Méthode » est dans le Carnet.</p>';
  html += '<div class="sec-lbl">Fréquence</div>' + CALC_FREQS.map(f => `<label class="calc-row"><input type="radio" name="calcFreq" value="${f[0]}"${f[0] === set.freq ? ' checked' : ''}${dis}> ${f[1]}</label>`).join('');
  for (const lv of ['6e', '5e', '4e', '3e']) {
    const ids = Object.keys(CALCS).filter(id => CALCS[id].lv === lv); if (!ids.length) continue;
    html += `<div class="sec-lbl">À partir de la ${lv}</div>` + ids.map(id => `<label class="calc-row"><input type="checkbox" name="calcType" value="${id}"${set.types.includes(id) ? ' checked' : ''}${dis}> ${CALCS[id].label}</label>`).join('');
  }
  body.innerHTML = html;
  body.onchange = () => {
    setCalc(body.querySelector('[name=calcFreq]:checked').value, [...body.querySelectorAll('[name=calcType]:checked')].map(c => c.value));
    saveGame(); updateCard();
  };
}
