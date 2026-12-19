/* Interface : fiche d'enquête, boutons de villes, carnet. */
import { CITY_DEFS, CITY_ORDER, NB_TXT, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { CFG } from '../game/config.js';
import { coinsLeft, currentGrade } from '../game/cosmetics.js';
import { TIER_LVL } from '../game/express-cases.js';
import { EXPRESS, exSave, fmtT, resultsCsv, setMode } from '../game/express.js';
import { curStep } from '../game/investigation.js';
import { loadCity } from '../game/loader.js';
import { POV } from '../game/pov.js';
import { isDone, prog, resetSave, saveGame } from '../game/save.js';
import { SKETCH } from '../game/sketch.js';
import { GRADES, MASTER, masteredCount, SKILLS } from '../game/skills.js';
import { S } from '../game/state.js';
import { SUSPECTS } from '../game/suspects.js';
import { TUTO, TUTO_STEPS } from '../game/tuto.js';
import { W } from '../game/world.js';
import { closeDlg } from './dialog.js';
import { toast } from './toast.js';

export function syncToggles() {
  $('btnAxes').classList.toggle('active', S.showAxes); $('btnGrid').classList.toggle('active', S.showGrid);
  $('btnLabels').classList.toggle('active', S.showLabels); $('btnGps').classList.toggle('active', S.gps);
  $('btnRuler').classList.toggle('active', S.ruler); $('btnView2D').classList.toggle('active', S.is2D); $('btnPov').classList.toggle('active', POV.on);
  $('rulerBanner').classList.toggle('show', S.ruler); $('gl').classList.toggle('tool', S.ruler || SKETCH.on);
  $('btnPencil').classList.toggle('active', SKETCH.on); $('sketchBar').classList.toggle('show', SKETCH.on);
  document.querySelectorAll('#sketchTools .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.tool === SKETCH.tool));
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
  $('starCount').textContent = `${stars}★ ${coinsLeft()}🪙`;
  const g = GRADES[currentGrade()]; $('btnGrade').textContent = `${g.icon} ${g.label}`;
}

const showBtn = (id, on) => $(id).classList.toggle('show', !!on);

function updateTutoCard() {
  const st = TUTO_STEPS[TUTO.i], n = TUTO_STEPS.length;
  $('expLvls').style.display = 'none'; $('caseDots').style.display = '';
  const dots = $('caseDots'); dots.innerHTML = '';
  TUTO_STEPS.forEach((_, i) => { const d = document.createElement('span'); d.className = 'dot' + (i < TUTO.i ? ' done' : i === TUTO.i ? ' cur' : ''); dots.appendChild(d); });
  $('caseLvl').textContent = '🎓'; $('caseChapter').textContent = st ? `Tutoriel • étape ${TUTO.i + 1}/${n}` : 'Tutoriel terminé';
  $('caseTitle').textContent = st ? st.title : 'Bravo !'; $('caseClue').textContent = st && TUTO.ctx ? st.text(TUTO.ctx) : 'Tu connais tous les outils. Choisis un mode en haut de la fiche.';
  $('caseHint').classList.remove('show'); $('btnCaseHint').style.display = 'none';
  showBtn('btnAnswer', false); showBtn('btnReveal', false); showBtn('btnNextCase', !!st);
  $('btnNextCase').textContent = 'Passer cette étape →'; $('caseMeta').textContent = 'Chaque étape se valide toute seule.';
}

function updateExpressCard() {
  const c = EXPRESS.cur, e = exSave(), d = EXPRESS.daily, live = EXPRESS.running && c;
  $('caseDots').style.display = 'none'; $('expLvls').style.display = d ? 'none' : 'inline-flex';
  document.querySelectorAll('#expLvls .seg-btn').forEach(b => b.classList.toggle('active', e.auto ? b.dataset.tier === 'auto' : Number(b.dataset.tier) === e.tier));
  $('caseChapter').textContent = d ? `Défi du jour • affaire ${d.idx + 1}/${d.cases.length}` : `Express • ${e.solved} résolue${e.solved > 1 ? 's' : ''}`;
  $('caseHint').textContent = c ? '💡 ' + c.hint : '';
  if (live) {
    $('caseLvl').textContent = c.lvl; $('caseTitle').textContent = c.title; $('caseClue').textContent = c.clue;
    $('btnCaseHint').style.display = ''; $('btnCaseHint').textContent = '💡 Indice';
  } else {
    $('caseLvl').textContent = '⚡'; $('caseTitle').textContent = c ? 'Affaire classée !' : 'Affaires express';
    $('caseClue').textContent = c ? 'Bien joué, détective ! Lance l\'affaire suivante quand tu es prêt.' : 'Une énigme, une à deux minutes : trouve la cachette, attrape le suspect, bats ton temps. Le niveau s\'adapte à tes réussites.';
    $('btnCaseHint').style.display = 'none'; $('caseHint').classList.remove('show');
  }
  showBtn('btnAnswer', live && c.quiz); showBtn('btnReveal', live && S.classe); showBtn('btnNextCase', !live && !d); $('btnNextCase').textContent = 'Affaire suivante →';
  $('caseMeta').textContent = live ? `Objectif : ${fmtT(EXPRESS.par)} pour 3 ★` : (e.auto ? `Niveau automatique : ${TIER_LVL[e.tier]}` : `Niveau choisi : ${TIER_LVL[e.tier]}`);
}

export function updateCard() {
  $('btnValues').style.display = W.C && W.C.table && !CFG.lock.has('valeurs') ? '' : 'none';
  $('btnValues').classList.toggle('blue', !!S.tableShow); $('btnValues').textContent = S.tableShow ? '🔢 Valeurs affichées' : '🔢 Valeurs cachées';
  document.querySelectorAll('#modeTabs .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === EXPRESS.mode));
  if (EXPRESS.mode === 'tuto') { updateTutoCard(); return; }
  if (EXPRESS.mode !== 'story') { updateExpressCard(); return; }
  $('caseDots').style.display = ''; $('expLvls').style.display = 'none';
  showBtn('btnAnswer', false); showBtn('btnReveal', false); showBtn('btnNextCase', false);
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
  html += `</div><p style="font-size:12px;color:var(--muted)">Les ${NB_TXT} morceaux du Compas d'Or. Chaque ville cache un voleur… et un morceau. Les pièces 🪙 se gagnent en répondant aux passants marqués d'un « ? » : chacun ne pose qu'une seule question.</p>`;
  CITY_ORDER.forEach(id => {
    const q = QUESTS[id], p = prog(id), C = CITY_DEFS[id];
    html += `<div class="book-city"><span>${C.icon} ${C.label} — ${q.title}</span><span>${Math.min(p.step, q.steps.length)}/${q.steps.length} • ${p.coins} 🪙 • curiosités ${p.spots.length}</span></div>`;
    for (let i = 0; i < Math.min(p.step, q.steps.length); i++) { const st = q.steps[i]; html += `<div class="book-item"><b>${'★'.repeat(p.stars[i] || 1)}${'☆'.repeat(3 - (p.stars[i] || 1))} ${st.title} <span>(${st.lvl})</span></b><span>${st.found}</span></div>`; }
  });
  const e = exSave(), gi = currentGrade(), next = GRADES[gi + 1], nm = masteredCount(e.skills);
  html += `<div class="book-city"><span>🎖️ Compétences du détective</span><span>${GRADES[gi].icon} ${GRADES[gi].label}</span></div>`;
  html += `<p style="font-size:12px;color:var(--muted)">${nm} compétence${nm > 1 ? 's' : ''} maîtrisée${nm > 1 ? 's' : ''} sur ${SKILLS.length}${next ? ` • prochain grade, ${next.icon} ${next.label}, à ${next.at}` : ' • grade maximal !'}. Une compétence est maîtrisée après ${MASTER} affaires express réussies avec au moins 2 ★.</p>`;
  for (const lv of ['6e', '5e', '4e']) {
    html += `<div class="skill-lvl">${lv}</div>`;
    for (const sk of SKILLS.filter(s => s.lvl === lv)) { const n = Math.min(e.skills[sk.id] || 0, MASTER), ok = n >= MASTER; html += `<div class="skill-row${ok ? ' ok' : ''}"><span>${ok ? '✔' : '○'} ${sk.label}</span><span class="skill-bar"><i style="width:${n / MASTER * 100}%"></i></span><span>${n}/${MASTER}</span></div>`; }
  }
  html += `<div class="book-city"><span>⚡ Affaires express</span><span>${e.solved} résolue${e.solved > 1 ? 's' : ''} • niveau ${TIER_LVL[e.tier]}${e.auto ? ' (auto)' : ''}</span></div>`;
  html += `<p style="font-size:12px;color:var(--muted)">Suspects attrapés : ${e.suspects.length} sur ${SUSPECTS.length}.</p><div class="suspects">`;
  for (const sp of SUSPECTS) if (e.suspects.includes(sp.id)) html += `<span class="suspect got" style="--c:${sp.col};--c2:${sp.col2}"><i></i>${sp.name}</span>`;
  if (e.suspects.length < SUSPECTS.length) html += `<span class="suspect">❔ ${SUSPECTS.length - e.suspects.length} encore en fuite</span>`;
  html += '</div>';
  const days = Object.keys(e.daily).sort().reverse().slice(0, 7);
  html += '<div class="book-city"><span>📅 Défis du jour</span></div>';
  html += days.length ? days.map(k => { const r = e.daily[k], [y, m, d] = k.split('-'); return `<div class="daily-row"><span>${d}/${m}/${y}</span><span>${r.best === null ? '—' : fmtT(r.best)} • ${r.stars}★ • ${r.tries} essai${r.tries > 1 ? 's' : ''}</span></div>`; }).join('')
    : '<p style="font-size:12px;color:var(--muted)">Pas encore de défi terminé. Lance « 📅 Défi du jour » en haut de la fiche.</p>';
  html += '<div class="book-city"><span>📤 Résultats pour l\'enseignant</span></div>';
  html += `<div class="export-row"><input id="pupilName" maxlength="40" placeholder="Prénom et classe (ex. : Léo 5e B)" value="${e.name.replace(/"/g, '&quot;')}"><button class="pbtn" id="btnCopyRes">📋 Copier</button><button class="pbtn" id="btnDlRes">⬇ Fichier CSV</button></div>`;
  html += `<p style="font-size:11.5px;color:var(--muted)">${e.log.length} affaire${e.log.length > 1 ? 's' : ''} enregistrée${e.log.length > 1 ? 's' : ''} (date, ville, niveau, temps, étoiles). Le fichier s'ouvre dans un tableur.</p>`;
  html += '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="pbtn red" id="btnResetAll">Tout recommencer</button></div>';
  body.innerHTML = html;
  $('pupilName').addEventListener('input', ev => { e.name = ev.target.value; saveGame(); });
  $('btnCopyRes').addEventListener('click', () => copyText(resultsCsv()));
  $('btnDlRes').addEventListener('click', () => saveCsv(`isomacro-${(e.name || 'resultats').replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/ +/g, '-') || 'resultats'}.csv`, '\ufeff' + resultsCsv()));
  $('btnResetAll').addEventListener('click', () => { resetSave(); setMode('story'); $('bookModal').classList.remove('show'); loadCity('grid'); });
}

/* Copie dans le presse-papiers, avec une solution de repli si l'API est refusée */
export function copyText(txt) {
  const done = () => toast('Résultats copiés : colle-les dans un tableur ou un courriel.', 'ok');
  const fallback = () => {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove(); if (ok) done(); else toast('Copie impossible ici : utilise « Fichier CSV ».', 'warn');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
}

/* Téléchargement d'un fichier : par la plateforme quand le jeu est affiché comme artefact Claude, sinon par un lien classique (AtoutMath, fichier ouvert seul) */
export async function saveCsv(filename, data) {
  const api = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (api) { try { await api.save({ filename, data }); } catch (err) { toast('Téléchargement annulé. « Copier » fonctionne aussi.', 'warn'); } return; }
  const a = document.createElement('a'), url = URL.createObjectURL(new Blob([data], { type: 'text/csv;charset=utf-8' }));
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
}
