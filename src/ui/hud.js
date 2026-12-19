/* Interface : fiche d'enquête, boutons de villes, carnet. */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { curStep } from '../game/investigation.js';
import { loadCity } from '../game/loader.js';
import { POV } from '../game/pov.js';
import { isDone, prog, resetSave } from '../game/save.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { closeDlg } from './dialog.js';

export function syncToggles() {
  $('btnAxes').classList.toggle('active', S.showAxes); $('btnGrid').classList.toggle('active', S.showGrid);
  $('btnLabels').classList.toggle('active', S.showLabels); $('btnGps').classList.toggle('active', S.gps);
  $('btnRuler').classList.toggle('active', S.ruler); $('btnView2D').classList.toggle('active', S.is2D); $('btnPov').classList.toggle('active', POV.on);
  $('rulerBanner').classList.toggle('show', S.ruler); $('gl').classList.toggle('tool', S.ruler);
  $('coordPill').style.display = S.gps || S.ruler ? '' : 'none';
}

export function renderCityBtns() {
  const nav = $('cityBtns'); nav.innerHTML = '';
  CITY_ORDER.forEach(id => {
    const b = document.createElement('button'), d = CITY_DEFS[id];
    b.className = 'city-btn' + (id === W.id ? ' active' : '');
    b.innerHTML = `${d.icon} ${d.label}${isDone(id) ? ' <span class="ck">✔</span>' : ''}`;
    b.addEventListener('click', () => { if (id === W.id) return; SFX.click(); closeDlg(true); loadCity(id); });
    nav.appendChild(b);
  });
  let stars = 0; for (const id of CITY_ORDER) stars += prog(id).stars.reduce((a, b) => a + (b || 0), 0);
  let coins = 0; for (const id of CITY_ORDER) coins += prog(id).coins;
  $('starCount').textContent = `${stars}★ ${coins}🪙`;
}

export function updateCard() {
  const q = QUESTS[W.id], p = prog(W.id), st = curStep(), def = CITY_DEFS[W.id];
  $('caseChapter').textContent = q.title; $('caseMeta').textContent = def.meta;
  const dots = $('caseDots'); dots.innerHTML = '';
  q.steps.forEach((_, i) => { const d = document.createElement('span'); d.className = 'dot' + (i < p.step ? ' done' : i === p.step ? ' cur' : ''); dots.appendChild(d); });
  $('caseHint').classList.remove('show');
  if (st) {
    $('caseLvl').textContent = st.lvl; $('caseTitle').textContent = `${p.step + 1}/${q.steps.length} • ${st.title}`;
    $('caseClue').textContent = st.clue; $('caseHint').textContent = '💡 ' + st.hint; $('btnCaseHint').style.display = ''; $('btnCaseHint').textContent = '💡 Indice';
  } else {
    $('caseLvl').textContent = '✔'; $('caseTitle').textContent = 'Affaire résolue !';
    $('caseClue').textContent = `Tu as retrouvé ${q.piece} du Compas d'Or. Explore librement la ville, cherche les curiosités, ou choisis une autre ville en haut de l'écran.`;
    $('btnCaseHint').style.display = ''; $('btnCaseHint').textContent = '↺ Rejouer';
  }
}

export function foldCardOnSmall() { if (window.innerWidth < 700 && !$('caseCard').classList.contains('collapsed')) { $('caseCard').classList.add('collapsed'); $('btnFoldCase').textContent = '+'; } }

export function renderBook() {
  const body = $('bookBody'); let html = '<div class="pieces">';
  CITY_ORDER.forEach(id => { html += `<span class="piece ${isDone(id) ? 'got' : ''}">${isDone(id) ? '✔' : '○'} ${QUESTS[id].piece}</span>`; });
  html += '</div><p style="font-size:12px;color:var(--muted)">Les six morceaux du Compas d\'Or. Chaque ville cache un voleur… et un morceau. Les pièces 🪙 se gagnent en répondant aux passants marqués d\'un « ? » : chacun ne pose qu\'une seule question.</p>';
  CITY_ORDER.forEach(id => {
    const q = QUESTS[id], p = prog(id), C = CITY_DEFS[id];
    html += `<div class="book-city"><span>${C.icon} ${C.label} — ${q.title}</span><span>${Math.min(p.step, q.steps.length)}/${q.steps.length} • ${p.coins} 🪙 • curiosités ${p.spots.length}</span></div>`;
    for (let i = 0; i < Math.min(p.step, q.steps.length); i++) { const st = q.steps[i]; html += `<div class="book-item"><b>${'★'.repeat(p.stars[i] || 1)}${'☆'.repeat(3 - (p.stars[i] || 1))} ${st.title} <span>(${st.lvl})</span></b><span>${st.found}</span></div>`; }
  });
  html += '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="pbtn red" id="btnResetAll">Tout recommencer</button></div>';
  body.innerHTML = html;
  $('btnResetAll').addEventListener('click', () => { resetSave(); $('bookModal').classList.remove('show'); loadCity('grid'); });
}
