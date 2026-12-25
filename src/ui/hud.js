/* Interface : fiche d'enquête, boutons de villes, carnet. */
import { CITY_DEFS, CITY_ORDER, NB_TXT, QUESTS } from '../cities/index.js';
import { $, escHtml } from '../core/dom.js';
import { hm, typo } from '../core/util.js';
import { advCard, advChapters, advClock, advDirty, advSave } from '../game/adventure.js';
import { SFX } from '../game/audio.js';
import { CALCS, calcSetting, stepClue, stepHint } from '../game/calc.js';
import { CODES } from '../game/codes.js';
import { CFG, viewLocked } from '../game/config.js';
import { coinsLeft, currentGrade } from '../game/cosmetics.js';
import { TIER_LVL } from '../game/express-cases.js';
import { EXPRESS, exSave, fmtT, resultsCsv, setMode, todayKey } from '../game/express.js';
import { gadgetBook } from '../game/gadgets.js';
import { curStep } from '../game/investigation.js';
import { LECONS, startLesson } from '../game/lecons.js';
import { loadCity } from '../game/loader.js';
import { atMaison, maisonAllowed } from '../game/maison.js';
import { PLAN } from '../game/plan.js';
import { POV } from '../game/pov.js';
import { fmtTime, houseRecord, maxStars } from '../game/reprise.js';
import { fmtReserve, povFree, povReserve } from '../game/reward.js';
import { isDone, lastCity, prog, replaying, resetSave, SAVE, saveGame, starsIn, starSum } from '../game/save.js';
import { sideLineText } from '../game/sidequests.js';
import { SIMPLE, wantsSimple } from '../game/simple.js';
import { GRADES, MASTER, masteredCount, SKILLS } from '../game/skills.js';
import { S } from '../game/state.js';
import { SUSPECTS } from '../game/suspects.js';
import { visitCard, visiting } from '../game/visit.js';
import { W } from '../game/world.js';
import { syncBag } from './bag.js';
import { closeDlg, openDlg } from './dialog.js';
import { guidePush } from './guide.js';
import { updateMaisonCard } from './maison-panel.js';
import { hail, paint } from './paint.js';
import { renderProfileChip } from './profiles-panel.js';
import { toast } from './toast.js';

const setOn = (id, on) => { const b = $(id); b.classList.toggle('active', !!on); if (b.hasAttribute('role')) b.setAttribute('aria-checked', String(!!on)); };

export function syncToggles() {
  setOn('btnAxes', S.showAxes); setOn('btnGrid', S.showGrid); setOn('btnLabels', S.showLabels); setOn('btnGps', S.gps);
  setOn('btnAudio', !S.muted); setOn('btnTop', S.is2D); setOn('btnSimple', SIMPLE.on); setOn('btnClasse', S.classe); setOn('btnRuler', S.ruler);
  $('rulerBanner').classList.toggle('show', S.ruler); $('gl').classList.toggle('tool', S.ruler);
  $('coordPill').style.display = S.gps || S.ruler ? '' : 'none';
  $('btnVille').setAttribute('aria-pressed', String(!POV.on && !S.is2D)); $('btnDessus').setAttribute('aria-pressed', String(!POV.on && !!S.is2D)); $('btnPas').setAttribute('aria-pressed', String(POV.on));
  $('btnPlan').setAttribute('aria-pressed', String(PLAN.on)); $('btnPlan').hidden = viewLocked() || !!(W.C && W.C.fixedView);
  syncPas();
}

/* Libellé du bouton « Dans ses pas » : cadenas, réserve disponible, ou compte à rebours pendant qu'on l'utilise */
export function syncPas() {
  const free = povFree(), sec = povReserve().sec, ok = free || sec > 0;
  const txt = free ? '👁' : ok ? `👁 · ${fmtReserve(sec)}` : '🔒', [icon, ...rest] = txt.split(' ');
  if ($('pasLbl').dataset.txt !== txt) { $('pasLbl').dataset.txt = txt; $('pasLbl').innerHTML = `${icon} <span class="vlbl">Dans ses </span>pas${rest.length ? ' ' + rest.join(' ') : ''}`; }   /* écran étroit : « pas » tout court (.vlbl) */
  $('btnPas').classList.toggle('ready', ok);
}

/* Une ville de la grande enquête s'ouvre quand la précédente est finie (ou si on y a déjà commencé). Barre de debug ouverte : tout est ouvert. */
export function cityUnlocked(id) {
  const i = CITY_ORDER.indexOf(id);
  return i <= 0 || S.debug || isDone(CITY_ORDER[i - 1]) || isDone(id) || prog(id).step > 0 || (CFG.lock.has('ville') && CFG.ville === id);
}

/* Ville où reprendre la grande enquête : la ville actuelle si elle est en cours, sinon la première non terminée */
export function storyCity() {
  if (CFG.lock.has('ville')) return W.id;
  const here = CITY_DEFS[W.id].place ? lastCity() : W.id;   /* depuis la maison, on repart d'où l'on venait */
  if ((!isDone(here) || (replaying(here) && prog(here).step > 0)) && cityUnlocked(here)) return here;   /* une enquête qu'on est en train de refaire se reprend aussi */
  return CITY_ORDER.find(id => !isDone(id)) || here;
}

const totalStars = () => CITY_ORDER.reduce((a, id) => a + starSum(prog(id)), 0);

/* Étoiles, pièces et grade (barre du haut), et l'accueil s'il est ouvert */
export function renderProgress() {
  const g = GRADES[currentGrade()];
  $('starCount').textContent = `${totalStars()}★ ${coinsLeft()}💰 ${SAVE.xp || 0} XP`; $('gradeLbl').textContent = `${g.icon} ${g.label}`;
  if ($('homeModal').classList.contains('show')) renderHome();
}

/* a-t-on déjà commencé la grande enquête ? */
export const started = () => Object.values(SAVE.cities).some(c => c.step > 0 || c.intro);

/* L'accueil : continuer la grande enquête, en grand ; les autres jeux et le choix d'une ville, repliés. Méta des cartes, niveau des affaires express, frise des villes */
export function renderHome() {
  const g = GRADES[currentGrade()], e = exSave(), sc = storyCity(), q = QUESTS[sc], p = prog(sc), d = e.daily[todayKey()];
  $('homeTitle').textContent = hail('Prêt, détective ?'); $('homeGrade').textContent = `${totalStars()}★ • ${g.icon} ${g.label}`;
  $('homeIntro').textContent = started() ? '' : `Le Compas d'Or a été volé, morceau par morceau. À toi de le retrouver, dans ${NB_TXT} villes !`;
  renderProfileChip(); $('btnMaison').style.display = maisonAllowed() ? '' : 'none';
  $('storyMeta').textContent = isDone(sc) && !replaying(sc) ? 'Toutes les villes sont résolues : refais celle que tu veux.' : `${CITY_DEFS[sc].label} • étape ${p.step + 1}/${q.steps.length}`;
  $('btnStart').textContent = started() ? 'Continuer' : 'Commencer';
  $('dailyMeta').textContent = d ? `Déjà joué aujourd'hui : ${d.best === null ? '—' : fmtT(d.best)} • ${d.stars}★` : 'Pas encore joué aujourd\'hui';
  document.querySelectorAll('#expLvls .seg-btn').forEach(b => b.classList.toggle('active', e.auto ? b.dataset.tier === 'auto' : Number(b.dataset.tier) === e.tier));
  document.querySelectorAll('.mode-card').forEach(c => c.classList.toggle('imposed', c.dataset.mode === CFG.mode));
  { const a = advSave(), n = advChapters().length, k = Object.keys(a.done).length; $('advMeta').textContent = k ? `${k}/${n} chapitres • ${Object.values(a.done).reduce((x, y) => x + y, 0)} ★` : `${n} chapitres`; }
  { const vues = SAVE.lecons || [], again = SAVE.revoir || {}; $('leconRow').innerHTML = Object.entries(LECONS).map(([id, L]) => { const revoir = again[id] !== undefined, vue = vues.includes(id) && !revoir;
    return `<button class="city-chip${vue ? ' done' : ''}" data-lecon="${id}"><b>${L.name[0].toUpperCase() + L.name.slice(1)}</b><small>${revoir ? 'À revoir' : vue ? '✔ Acquise' : 'À découvrir'}</small></button>`; }).join(''); }
  $('leconRow').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { SFX.click(); SFX.ensure(); startLesson(b.dataset.lecon, { home: true }); }));
  const row = $('cityRow'); row.innerHTML = '';
  CITY_ORDER.forEach(id => {
    const b = document.createElement('button'), open = cityUnlocked(id), done = isDone(id), cp = prog(id), n = QUESTS[id].steps.length;
    b.className = 'city-chip' + (done ? ' done' : id === sc ? ' cur' : '');
    b.disabled = !open;
    b.innerHTML = `<b>${CITY_DEFS[id].icon} ${CITY_DEFS[id].label}</b><small>${done ? cityScore(id) : !open ? '🔒 Fermée' : cp.step ? `En cours • ${cp.step}/${n}` : 'Ouverte'}</small>`;
    b.addEventListener('click', () => { SFX.click(); playMode('story', id); });
    row.appendChild(b);
  });
}

/* ce qu'on a gagné dans une ville résolue : ses étoiles, son meilleur temps, et celui de la maison s'il est à quelqu'un d'autre */
function cityScore(id) {
  const p = prog(id), h = houseRecord(id), time = p.time ? ` • ${fmtTime(p.time)}` : '';
  return `✔ ${starSum(p)}/${maxStars(id)} ★${time}${h && (!p.time || h.time < p.time) ? `<br>🏅 ${escHtml(h.name)} : ${fmtTime(h.time)}` : p.time && h ? ' 🏅' : ''}`;
}

export function openHome() { closeDlg(true); renderHome(); $('homeModal').classList.add('show'); }

/* Lance un mode depuis l'accueil ; city : ville choisie sur la frise (grande enquête) */
export function playMode(mode, city) {
  SFX.ensure(); $('homeModal').classList.remove('show'); document.body.classList.add('started'); closeDlg(true);
  if (mode !== 'story') { setMode(mode); return; }
  if (!city && wantsSimple() && !started()) { setMode('depart'); return; }   /* toute première partie : le départ guidé */
  const id = city || storyCity();
  if (EXPRESS.mode !== 'story') setMode('story');
  if (id !== W.id) { loadCity(id); return; }   /* le chargement ouvre l'introduction de la ville */
  const p = prog(id), q = QUESTS[id];
  if (!p.intro && !isDone(id)) { p.intro = true; saveGame(); openDlg([{ who: '📁 ' + q.title, text: q.intro }]); }
}

const showBtn = (id, on) => $(id).classList.toggle('show', !!on);

function updateExpressCard() {
  const c = EXPRESS.cur, e = exSave(), d = EXPRESS.daily, live = EXPRESS.running && c;
  $('caseDots').style.display = 'none';
  $('caseChapter').textContent = d ? `Défi du jour • affaire ${d.idx + 1}/${d.cases.length}` : `Express • ${e.solved} résolue${e.solved > 1 ? 's' : ''}`;
  $('caseHint').textContent = c ? typo('💡 ' + c.hint) : '';
  if (live) {
    $('caseLvl').textContent = c.lvl; $('caseTitle').textContent = c.title; $('caseClue').innerHTML = paint(c.clue);
    $('btnCaseHint').style.display = ''; $('btnCaseHint').textContent = '💡 Indice';
  } else {
    $('caseLvl').textContent = '⚡'; $('caseTitle').textContent = c ? 'Affaire classée !' : 'Affaires express';
    $('caseClue').textContent = c ? 'Bien joué, détective ! Lance l\'affaire suivante quand tu es prêt.' : 'Une énigme, une à deux minutes : trouve la cachette, attrape le suspect, bats ton temps. Le niveau s\'adapte à tes réussites.';
    $('btnCaseHint').style.display = 'none'; $('caseHint').classList.remove('show');
  }
  showBtn('btnAnswer', live && c.quiz); showBtn('btnReveal', live && S.classe); showBtn('btnNextCase', !live && !d); $('btnNextCase').textContent = 'Affaire suivante →';
  $('caseMeta').textContent = live ? `Objectif : ${fmtT(EXPRESS.par)} pour 3 ★` : (e.auto ? `Niveau automatique : ${TIER_LVL[e.tier]}` : `Niveau choisi : ${TIER_LVL[e.tier]}`);
}

function updateVisitCard() {
  const v = visitCard();
  $('caseDots').style.display = 'none'; $('caseHint').classList.remove('show'); $('btnCaseHint').style.display = 'none';
  $('caseLvl').textContent = '🛍️'; $('caseChapter').textContent = v.chapter; $('caseTitle').textContent = v.title; $('caseClue').innerHTML = paint(v.clue); $('caseMeta').textContent = v.meta;
  showBtn('btnAnswer', false); showBtn('btnReveal', false); showBtn('btnNextCase', false);
}

function updateAdvCard() {
  const v = advCard(), dots = $('caseDots');
  dots.style.display = 'none';   /* trop de chapitres pour une rangée de points : le numéro du chapitre suffit */
  $('caseLvl').textContent = v.icon; $('caseChapter').textContent = v.chapter; $('caseTitle').textContent = v.title; $('caseClue').innerHTML = paint(v.clue);
  $('caseHint').textContent = typo('💡 ' + v.hint); $('btnCaseHint').style.display = v.hint ? '' : 'none'; $('btnCaseHint').textContent = '💡 Indice';
  showBtn('btnAnswer', false); showBtn('btnReveal', false); showBtn('btnNextCase', false); showBtn('btnAdvUndo', v.soko); showBtn('btnAdvReset', true);
  $('caseMeta').textContent = v.meta;
}

export function updateCard() {
  syncBag();
  showBtn('btnAdvUndo', false); showBtn('btnAdvReset', false); $('maisonActs').classList.remove('show');
  if (EXPRESS.mode === 'aventure') { updateAdvCard(); return; }
  if (EXPRESS.mode === 'depart') return;
  if (EXPRESS.mode !== 'story') { updateExpressCard(); return; }
  if (visiting()) { updateVisitCard(); return; }
  if (atMaison()) { updateMaisonCard(); return; }
  $('caseDots').style.display = '';
  showBtn('btnAnswer', false); showBtn('btnReveal', false); showBtn('btnNextCase', false);
  const q = QUESTS[W.id], p = prog(W.id), st = curStep(), def = CITY_DEFS[W.id];
  $('caseChapter').textContent = q.title; $('caseMeta').textContent = typo(def.meta);
  const dots = $('caseDots'); dots.innerHTML = '';
  q.steps.forEach((_, i) => { const d = document.createElement('span'); d.className = 'dot' + (i < p.step ? ' done' : i === p.step ? ' cur' : ''); dots.appendChild(d); });
  $('caseHint').classList.remove('show'); $('caseBody').scrollTop = 0;
  if (st) {
    $('caseLvl').textContent = st.lvl; $('caseTitle').textContent = `${p.step + 1}/${q.steps.length} • ${st.title}`;
    $('caseClue').innerHTML = paint(stepClue(W.id, p.step)); $('caseHint').textContent = typo('💡 ' + stepHint(W.id, p.step)); $('btnCaseHint').style.display = ''; $('btnCaseHint').textContent = '💡 Indice';
  } else {
    $('caseLvl').textContent = '✔'; $('caseTitle').textContent = 'Affaire résolue !';
    $('caseClue').textContent = `Tu as retrouvé ${q.piece} du Compas d'Or. Explore librement la ville, cherche les curiosités, ou passe à la ville suivante : touche sa pastille dans la frise, en haut.`;
    $('btnCaseHint').style.display = ''; $('btnCaseHint').textContent = '↺ Refaire';
  }
}

/* Un nouvel énoncé se signale, une fois : la fiche se déplie, son fond jaunit puis s'éteint et son halo bat deux fois (.fresh, styles.css).
   L'énoncé change pendant le dialogue de réussite : on attend que tout soit refermé pour que l'élève le voie. En Aventure, le compteur
   de l'énoncé bouge sans cesse : seul un nouveau titre compte. */
let seenClue = '';
export function tickCard() {
  { const w = window.innerWidth, h = window.innerHeight, c = $('caseCard'), small = w < 700 && h > w && !c.classList.contains('collapsed') && c.checkVisibility(), low = small ? c.getBoundingClientRect().bottom : 0;
    const want = small ? Math.max(0, low + (h - 120 - low) / 2 - h * 0.52) : guidePush(); S.cardPush = (S.cardPush || 0) + (want - (S.cardPush || 0)) * 0.12; }   /* la vue se centre dans la place libre sous la fiche (ui/input.js, curCam) */
  const title = $('caseTitle').textContent, key = EXPRESS.mode + W.id + title + (EXPRESS.mode === 'aventure' ? '' : $('caseClue').textContent);
  if (key === seenClue || S.dlg || document.querySelector('.modal-backdrop.show')) return;
  seenClue = key;
  const c = $('caseCard'); c.classList.remove('collapsed', 'fresh'); $('btnFoldCase').textContent = '−';
  void c.offsetWidth; c.classList.add('fresh');   /* relire la largeur fait repartir l'animation */
}

/* L'horloge de la ville, dans la barre du haut : une minute de jeu toutes les deux secondes et demie, de 8 h à 20 h, puis la journée recommence.
   Quand un chapitre impose son heure (fiches horaires), c'est elle qui s'affiche. */
export const cityClock = () => advClock() ?? 8 * 60 + Math.floor(W.time / 2.5) % 720;
export function tickClock() { const el = $('hudClock'), txt = `🕑 ${hm(cityClock())}`; if (el.textContent !== txt) el.textContent = txt; }

/* ce que la fiche affiche en ce moment, pour le rappeler ailleurs (panneau du brouillon) */
export const cardView = () => { const h = $('caseHint'), b = $('btnCaseHint'); return { title: $('caseTitle').textContent, clue: $('caseClue').textContent, hint: h.textContent, shown: h.classList.contains('show'), can: b.style.display !== 'none' && b.textContent.includes('Indice') }; };

/* les boutons que la fiche propose en ce moment : l'interface simple les montre dans sa bulle */
const ACTS = { btnAnswer: ['Répondre', true], btnReveal: ['Révéler'], btnNextCase: ['Affaire suivante', true], btnAdvUndo: ['Annuler le coup'], btnAdvReset: ['Recommencer'] };   /* true : c'est ce qui fait avancer, donc le gros bouton */
const idle = id => id.startsWith('btnAdv') && !advDirty();   /* rien à annuler pour l'instant */
export const cardActs = () => [...Object.entries(ACTS).filter(([id]) => $(id).classList.contains('show') && !idle(id)).map(([id, [label, main]]) => ({ label, main, fn: () => $(id).click() })),
  ...($('maisonActs').classList.contains('show') ? [...$('maisonActs').children].map(b => ({ label: b.lastChild.textContent.trim(), fn: () => b.click() })) : [])];

export function foldCardOnSmall() { if (atMaison()) return;   /* chez soi, la fiche porte les boutons Meubles, Animaux, Trophées : elle reste ouverte */
  if ((window.innerWidth < 700 || window.innerHeight < 560) && !$('caseCard').classList.contains('collapsed')) { $('caseCard').classList.add('collapsed'); $('btnFoldCase').textContent = '+'; } }

export function renderBook() {
  const body = $('bookBody'), here = gadgetBook(); let html = '';
  if (here) {
    const n = here.items.filter(g => g.done).length;
    html += `<div class="book-city"><span>🖐 Carnet du lieu — ${CITY_DEFS[W.id].label}</span><span>${n}/${here.items.length} essayé${n > 1 ? 's' : ''}${here.traps === null ? '' : ` • pièges déclenchés : ${here.traps}`}</span></div><div class="pieces">`;
    for (const g of here.items) html += g.done ? `<span class="piece got">${g.icon} ${g.name}</span>` : '<span class="piece">❔ ???</span>';
    html += `</div><p style="font-size:12px;color:var(--muted)">${n < here.items.length ? 'Chaque « ??? » est quelque chose à actionner, à regarder ou à ramasser dans ce lieu. Tout essayer rapporte 3 💰.' : 'Tu as tout essayé dans ce lieu !'}</p>`;
  }
  /* les morceaux du Compas : repliés, pour que les résultats du joueur viennent tout de suite */
  html += `<details class="method"><summary>📐 Le Compas d'Or : ${CITY_ORDER.filter(isDone).length} morceau(x) sur ${CITY_ORDER.length}</summary><div class="pieces">`;
  CITY_ORDER.forEach(id => { html += `<span class="piece ${isDone(id) ? 'got' : ''}">${isDone(id) ? '✔' : '○'} ${QUESTS[id].piece}</span>`; });
  html += `</div><p style="font-size:12px;color:var(--muted)">Les ${NB_TXT} morceaux du Compas d'Or. Chaque ville cache un voleur… et un morceau. Les pièces 💰 se gagnent en répondant aux passants marqués d'un « ? » : chacun ne pose qu'une seule question.</p></details>`;
  CITY_ORDER.forEach(id => {
    const q = QUESTS[id], p = prog(id), C = CITY_DEFS[id], n = isDone(id) ? q.steps.length : p.step, stars = starsIn(p);
    html += `<div class="book-city"><span>${C.icon} ${C.label} — ${q.title}</span><span>${n}/${q.steps.length}${p.time ? ` • ⏱ ${fmtTime(p.time)}` : ''} • ${p.coins} 💰 • curiosités ${p.spots.length}</span></div>`;
    for (let i = 0; i < n; i++) { const st = q.steps[i]; html += `<div class="book-item"><b>${'★'.repeat(stars[i] || 1)}${'☆'.repeat(3 - (stars[i] || 1))} ${st.title} <span>(${st.lvl})</span></b><span>${st.found}</span></div>`; }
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
    : '<p style="font-size:12px;color:var(--muted)">Pas encore de défi terminé. Lance le « Défi du jour » depuis l’accueil (Menu, puis « Changer de mode »).</p>';
  html += '<div class="book-city"><span>📤 Résultats pour l\'enseignant</span></div>';
  html += `<div class="export-row"><input id="pupilName" maxlength="40" placeholder="Prénom et classe (ex. : Léo 5e B)" value="${e.name.replace(/"/g, '&quot;')}"><button class="pbtn" id="btnCopyRes">📋 Copier</button><button class="pbtn" id="btnDlRes">⬇ Fichier CSV</button></div>`;
  html += `<p style="font-size:11.5px;color:var(--muted)">${e.log.length} affaire${e.log.length > 1 ? 's' : ''} enregistrée${e.log.length > 1 ? 's' : ''} (date, ville, niveau, temps, étoiles). Le fichier s'ouvre dans un tableur.</p>`;
  html += '<div style="display:flex;justify-content:flex-end;margin-top:8px"><button class="pbtn red" id="btnResetAll">Tout recommencer</button></div>';
  /* les méthodes, à la fin : une fiche par sorte d'énigme, à relire quand on veut (le bouton « Méthode » de la fiche ouvre la bonne) */
  html += '<div class="book-city"><span>📖 Méthodes</span><span>à relire quand tu veux</span></div>';
  for (const [id, K] of Object.entries(CODES)) html += `<details class="method" id="met-${id}"><summary>${K.icon} ${K.method[0]}</summary><p>${K.method[1]}</p><p class="ex"><b>Exemple.</b> ${K.method[2]}</p></details>`;
  if (calcSetting().freq !== 'jamais') for (const id of calcSetting().types) { const K = CALCS[id]; html += `<details class="method" id="met-calc-${id}"><summary>🔢 ${K.method[0]}</summary><p>${K.method[1]}</p><p class="ex"><b>Exemple.</b> ${K.method[2]}</p></details>`; }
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

/* Ligne « Service » : la quête de passant en cours */
export function updateSideLine() { const t = sideLineText(), el = $('sideLine'); el.textContent = typo(t || ''); el.classList.toggle('show', !!t); }
