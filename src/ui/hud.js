/* Interface : le menu, l'accueil et sa frise des villes, le carnet. Ce qu'il y a à faire se lit dans la bulle (game/bulle.js). */
import { CITY_DEFS, CITY_ORDER, NB_TXT, QUESTS } from '../cities/index.js';
import { $, escHtml } from '../core/dom.js';
import { donnerFichier } from '../core/fichiers.js';
import { hm, typo } from '../core/util.js';
import { advChapters, advClock, advSave } from '../game/adventure.js';
import { SFX } from '../game/audio.js';
import { CALCS, calcSetting } from '../game/calc.js';
import { CODES } from '../game/codes.js';
import { CFG, viewLocked } from '../game/config.js';
import { coinsLeft, currentGrade } from '../game/cosmetics.js';
import { TIER_LVL } from '../game/express-cases.js';
import { chronoOn, EXPRESS, exSave, fmtT, resultsCsv, setMode, todayKey } from '../game/express.js';
import { gadgetBook } from '../game/gadgets.js';
import { enRelatif, golfSave } from '../game/golf.js';
import { mesEnquetes } from '../game/invente.js';
import { LECONS, startLesson } from '../game/lecons.js';
import { loadCity } from '../game/loader.js';
import { maisonAllowed } from '../game/maison.js';
import { goal } from '../game/objectif.js';
import { estMonument, MONUMENTS, tampons } from '../game/passeport.js';
import { PLAN } from '../game/plan.js';
import { POV } from '../game/pov.js';
import { fmtTime, houseRecord, maxStars } from '../game/reprise.js';
import { fmtReserve, povAvailable, povFree, povReserve } from '../game/reward.js';
import { isDone, lastCity, prog, reached, replaying, resetSave, SAVE, saveGame, starsIn, starSum } from '../game/save.js';
import { GRADES, MASTER, masteredCount, SKILLS } from '../game/skills.js';
import { fingers, S } from '../game/state.js';
import { SUSPECTS } from '../game/suspects.js';
import { W } from '../game/world.js';
import { COURSES } from '../kart/circuits.js';
import { kartSave } from '../kart/grand-prix.js';
import { closeDlg, openDlg } from './dialog.js';
import { openGolf } from './golf-panel.js';
import { openInvente } from './invente-panel.js';
import { openGrandPrix } from './kart-panel.js';
import { hail } from './paint.js';
import { openPasseport } from './passeport-panel.js';
import { renderProfileChip } from './profiles-panel.js';
import { toast } from './toast.js';

const setOn = (id, on) => { const b = $(id); b.classList.toggle('active', !!on); if (b.hasAttribute('role')) b.setAttribute('aria-checked', String(!!on)); };

export function syncToggles() {
  setOn('btnAxes', S.showAxes); setOn('btnGrid', S.showGrid); setOn('btnLabels', S.showLabels); setOn('btnGps', S.gps);
  setOn('btnAudio', !S.muted); setOn('btnTop', PLAN.on); setOn('btnClasse', S.classe); setOn('btnRuler', S.ruler); setOn('btnManette', !!SAVE.manette); setOn('btnChrono', chronoOn());
  $('gl').classList.toggle('tool', S.ruler); $('joy').hidden = !(SAVE.manette || (POV.on && fingers()));   /* la manette : à la demande, et toujours dans « Dans ses pas », où l'on ne vise pas le sol du doigt */
  $('btnPlan').setAttribute('aria-pressed', String(PLAN.on)); $('btnPlan').hidden = viewLocked() || !!(W.C && W.C.fixedView);
}

/* Le bouton « Dans ses pas » (l'œil) : il apparaît quand on a gagné du temps (game/reward.js), avec ce qu'il en reste. Appelé à chaque image. */
export function syncPas() {
  const b = $('btnPas'), free = povFree(), txt = free ? '' : fmtReserve(povReserve().sec);
  b.hidden = viewLocked() || EXPRESS.mode === 'depart' || !(POV.on || free || (povAvailable() && (SAVE.seen || []).includes('pas')));
  if ($('pasTime').textContent !== txt) $('pasTime').textContent = txt; b.setAttribute('aria-pressed', String(POV.on));
}

/* Une ville de la grande enquête s'ouvre quand la précédente est finie (ou si on y a déjà commencé). Les lieux du passeport sont ouverts dès qu'on a commencé à jouer (game/passeport.js). Zone de debug ouverte : tout est ouvert. */
export function cityUnlocked(id) {
  const i = CITY_ORDER.indexOf(id);
  return i <= 0 || S.debug || isDone(CITY_ORDER[i - 1]) || isDone(id) || reached(prog(id)) > 0 || (estMonument(id) && started()) || (CFG.lock.has('ville') && CFG.ville === id);
}

/* Ville où reprendre la grande enquête : la ville actuelle si elle est en cours, sinon la première non terminée */
export function storyCity() {
  if (CFG.lock.has('ville')) return W.id;
  const here = CITY_DEFS[W.id].place ? lastCity() : W.id;   /* depuis la maison, on repart d'où l'on venait */
  if ((!isDone(here) || (replaying(here) && prog(here).step > 0)) && cityUnlocked(here)) return here;   /* une enquête qu'on est en train de refaire se reprend aussi */
  return CITY_ORDER.find(id => !isDone(id)) || here;
}

const totalStars = () => CITY_ORDER.reduce((a, id) => a + starSum(prog(id)), 0);

/* Étoiles, pièces et grade (en tête du menu), et l'accueil s'il est ouvert */
export function renderProgress() {
  const g = GRADES[currentGrade()];
  $('starCount').textContent = `${totalStars()}★ ${coinsLeft()}💰 ${SAVE.xp || 0} XP`; $('gradeLbl').textContent = `${g.icon} ${g.label}`;
  if ($('homeModal').classList.contains('show')) renderHome();
}

/* « Où en suis-je ? », sous les étoiles du menu : l'objectif et son niveau, la ville et son échelle */
export function renderIci() {
  const g = goal(), d = CITY_DEFS[W.id], lvl = g.st && g.st.lvl;
  $('btnEtapes').disabled = !g.dots || g.dots[2] === undefined;   /* dans une enquête, on ouvre d'ici la liste de ses étapes */
  $('iciObjectif').textContent = typo(g.title + (lvl ? ` (${lvl})` : '')); $('iciVille').textContent = typo([`${d.icon} ${d.label}`, d.meta].filter(Boolean).join(' • '));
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
  { const k = kartSave(), n = COURSES.filter(c => k.circuits[c.id]).length; $('kartMeta').textContent = n ? `${n}/${COURSES.length} circuits • ${COURSES.reduce((s, c) => s + ((k.circuits[c.id] || {}).etoiles || 0), 0)} ★` : `${COURSES.length} circuits`; }
  { const g = golfSave(); $('golfMeta').textContent = g.parties ? `Record : ${enRelatif(g.best)}` : ''; }
  { const n = mesEnquetes().filter(e => e.fini).length; $('inventeMeta').textContent = n ? `${n} enquête${n > 1 ? 's' : ''} inventée${n > 1 ? 's' : ''}` : ''; }
  $('mondeMeta').textContent = `${tampons().length}/${MONUMENTS.length} tampons`;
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
    b.innerHTML = `<b>${CITY_DEFS[id].icon} ${CITY_DEFS[id].label}</b><small>${done ? cityScore(id) : !open ? '🔒 Fermée' : reached(cp) ? `En cours • ${reached(cp)}/${n}` : 'Ouverte'}</small>`;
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
  if (mode === 'kart') { openGrandPrix(CFG.circuit); return; }
  if (mode === 'monde') { openPasseport(); return; }
  if (mode === 'invente') { openInvente(); return; }
  if (mode === 'golf') { openGolf(); return; }
  if (mode !== 'story') { setMode(mode); return; }
  if (!city && !started()) { setMode('depart'); return; }   /* toute première partie : le départ guidé */
  const id = city || storyCity();
  if (EXPRESS.mode !== 'story') setMode('story');
  if (id !== W.id) { loadCity(id); return; }   /* le chargement ouvre l'introduction de la ville */
  const p = prog(id), q = QUESTS[id];
  if (!p.intro && !isDone(id)) { p.intro = true; saveGame(); openDlg([{ who: '📁 ' + q.title, text: q.intro }]); }
}

/* L'horloge de la ville, en tête du menu : une minute de jeu toutes les deux secondes et demie, de 8 h à 20 h, puis la journée recommence.
   Quand un chapitre impose son heure (fiches horaires), c'est elle qui s'affiche. */
export const cityClock = () => advClock() ?? 8 * 60 + Math.floor(W.time / 2.5) % 720;
export function tickClock() { const el = $('hudClock'), txt = `🕑 ${hm(cityClock())}`; if (el.textContent !== txt) el.textContent = txt; }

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
    const q = QUESTS[id], p = prog(id), C = CITY_DEFS[id], n = isDone(id) ? q.steps.length : reached(p), stars = starsIn(p);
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
  /* les méthodes, à la fin : une fiche par sorte d'énigme, à relire quand on veut (« La méthode », dans la bulle, ouvre la bonne) */
  html += '<div class="book-city"><span>📖 Méthodes</span><span>à relire quand tu veux</span></div>';
  for (const [id, K] of Object.entries(CODES)) html += `<details class="method" id="met-${id}"><summary>${K.icon} ${K.method[0]}</summary><p>${K.method[1]}</p><p class="ex"><b>Exemple.</b> ${K.method[2]}</p></details>`;
  if (calcSetting().freq !== 'jamais') for (const id of calcSetting().types) { const K = CALCS[id]; html += `<details class="method" id="met-calc-${id}"><summary>🔢 ${K.method[0]}</summary><p>${K.method[1]}</p><p class="ex"><b>Exemple.</b> ${K.method[2]}</p></details>`; }
  body.innerHTML = html;
  $('pupilName').addEventListener('input', ev => { e.name = ev.target.value; saveGame(); });
  $('btnCopyRes').addEventListener('click', () => copyText(resultsCsv()));
  $('btnDlRes').addEventListener('click', () => donnerFichier(`isomacro-${(e.name || 'resultats').replace(/[^\p{L}\p{N} _-]/gu, '').trim().replace(/ +/g, '-') || 'resultats'}.csv`, '\ufeff' + resultsCsv(), 'text/csv;charset=utf-8').then(ok => { if (!ok) toast('Téléchargement annulé. « Copier » fonctionne aussi.', 'warn'); }));
  $('btnResetAll').addEventListener('click', () => { resetSave(); setMode('story'); $('bookModal').classList.remove('show'); loadCity('grid'); });
}

/* Copie dans le presse-papiers, avec une solution de repli si l'API est refusée */
export function copyText(txt, dit = 'Résultats copiés : colle-les dans un tableur ou un courriel.') {
  const done = () => toast(dit, 'ok');
  const fallback = () => {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove(); if (ok) done(); else toast('Copie impossible ici : enregistre plutôt le fichier.', 'warn');
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
}
