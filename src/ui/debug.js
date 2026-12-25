/* Barre de debug pour l'enseignant et le développement : invisible pour les élèves.
   Ouverture : ?debug=1 dans l'adresse, ou Ctrl+Maj+D. Vues, ambiance, réponses, sauts d'étape, affaires express à la demande,
   zones bloquées. Le scénario complet est dans SCENARIO.md (npm run scenario). */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { CHAPTERS } from '../game/adventure-chapters.js';
import { ADV, advAnswer, advChapters, advGoto, advSave, advSkip } from '../game/adventure.js';
import { CFG } from '../game/config.js';
import { fmtPt, placeOf, toWorld } from '../game/coords.js';
import { DELIV, spotsAt } from '../game/delivery.js';
import { refreshLife } from '../game/etages.js';
import { TEMPLATES, TIER_LVL } from '../game/express-cases.js';
import { caseContext, EXPRESS, exSave, newCaseFrom, setMode } from '../game/express.js';
import { curStep, solveStep } from '../game/investigation.js';
import { loadCity } from '../game/loader.js';
import { setPlan } from '../game/plan.js';
import { earnPov } from '../game/reward.js';
import { jumpTo, prog, resetSave, saveGame } from '../game/save.js';
import { S, TELE } from '../game/state.js';
import { THEMES } from '../game/themes.js';
import { debugVisit, visitKinds, visitShops } from '../game/visit.js';
import { W } from '../game/world.js';
import { WEATHERS } from '../render/weather.js';
import { bindTestTable, openTestTable } from './debug-table.js';
import { applyDesign } from './design.js';
import { renderProgress } from './hud.js';
import { PITCH_MAX, setPov } from './input.js';
import { openGrandPrix } from './kart-panel.js';

const DBG = { on: false, built: false };
/* la fenêtre : position, taille et état réduit, gardés d'une session à l'autre (à part de la sauvegarde du jeu) */
const WIN_KEY = 'isomacro.debugwin', WIN = { x: null, y: null, w: null, h: null, mini: false, tab: 'aller' };
try { Object.assign(WIN, JSON.parse(localStorage.getItem(WIN_KEY)) || {}); } catch (e) { /* stockage indisponible : fenêtre à sa place d'origine */ }
const saveWin = () => { try { localStorage.setItem(WIN_KEY, JSON.stringify(WIN)); } catch (e) { /* idem */ } };

const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); Object.assign(e, attrs); kids.forEach(k => e.append(k)); return e; };
const btn = (label, fn) => el('button', { className: 'pbtn', textContent: label, onclick: fn });
const row = (title, ...kids) => el('div', { className: 'dbg-row' }, el('b', { textContent: title }), ...kids);
const select = (opts, cur, fn) => { const s = el('select'); opts.forEach(([v, l]) => s.append(el('option', { value: v, textContent: l, selected: String(v) === String(cur) }))); s.onchange = () => fn(s.value); return s; };

/* point de réponse de l'objectif en cours (repère maths), ou null */
function answerPoint() {
  const st = curStep();
  if (st && st.deliver) return DELIV.carried ? st.at : st.deliver.spots[0];
  if (st && st.at) return st.at;
  const c = EXPRESS.cur;
  if (c && c.cats) return c.goalCells[0];
  if (c && c.targets) return c.targets[0];
  return c && c.deliver ? c.deliver.spots[0] : null;
}

function answerText() {
  if (EXPRESS.mode === 'aventure') return advAnswer();
  if (EXPRESS.mode === 'story') {
    const q = QUESTS[W.id], p = prog(W.id), st = q.steps[p.step];
    if (!st) return 'Enquête terminée.';
    return `Étape ${p.step + 1}/${q.steps.length} « ${st.title} » (${st.lvl}) → ${st.deliver ? `bon animal ${placeOf(st.deliver.spots[0], spotsAt(st).floor)}, à donner en ${placeOf(st.at, st.floor)}` : placeOf(st.at, st.floor)}${st.quiz ? ` • QCM : ${st.quiz.opts[st.quiz.ok]}` : ''}`;
  }
  const c = EXPRESS.cur; if (!c) return 'Pas d\'affaire en cours.';
  const pts = c.at ? [c.at] : c.targets ? c.targets : c.cats ? c.goalCells : c.deliver ? [c.deliver.spots[0], c.deliver.to.at] : [];
  return `${c.id} (${c.lvl}) → ${pts.map(p => fmtPt(...toWorld(p))).join(' ; ')}${c.quiz ? ` • QCM : ${c.quiz.opts[c.quiz.ok]}` : ''}`;
}

/* place la fenêtre : toujours entièrement saisissable, même après un changement de taille de l'écran */
function placeWin() {
  const box = $('debugBar');
  box.classList.toggle('mini', WIN.mini);
  box.style.width = WIN.w && !WIN.mini ? WIN.w + 'px' : ''; box.style.height = WIN.h && !WIN.mini ? WIN.h + 'px' : '';
  if (WIN.x === null) { box.style.left = box.style.top = box.style.right = ''; return; }
  WIN.x = Math.max(0, Math.min(window.innerWidth - 80, WIN.x)); WIN.y = Math.max(0, Math.min(window.innerHeight - 36, WIN.y));
  box.style.left = WIN.x + 'px'; box.style.top = WIN.y + 'px'; box.style.right = 'auto';
}

/* on déplace la fenêtre par son bandeau (souris ou doigt) ; on la redimensionne par son coin, en bas à droite */
function bindWin() {
  const box = $('debugBar'); let grab = null;
  box.addEventListener('pointerdown', e => {
    const head = e.target.closest('.dbg-head'); if (!head || e.target.closest('button')) return;
    const r = box.getBoundingClientRect(); grab = { dx: e.clientX - r.left, dy: e.clientY - r.top }; head.setPointerCapture(e.pointerId); box.classList.add('drag'); e.preventDefault();
  });
  box.addEventListener('pointermove', e => { if (!grab) return; WIN.x = e.clientX - grab.dx; WIN.y = e.clientY - grab.dy; placeWin(); });
  const drop = () => {
    if (grab) { grab = null; box.classList.remove('drag'); saveWin(); return; }
    if (!WIN.mini && box.style.width) { WIN.w = box.offsetWidth; WIN.h = box.offsetHeight; saveWin(); }   /* fin d'un redimensionnement par le coin */
  };
  box.addEventListener('pointerup', drop); box.addEventListener('pointercancel', drop);
  window.addEventListener('resize', () => { if (DBG.on) placeWin(); });
}

/* « Aller tout de suite à… » : n'importe quelle ville, un lieu ou un magasin de la ville, une salle de chaque type, les lieux de l'aventure */
function placePicker() {
  const s = el('select'), pois = W.C ? W.C.pois : [];   /* avec ?debug=1, la barre s'ouvre avant le chargement de la ville */
  const group = (label, items) => { if (!items.length) return; const g = el('optgroup', { label }); items.forEach(([v, l]) => g.append(el('option', { value: v, textContent: l }))); s.append(g); };
  s.append(el('option', { value: '', textContent: 'Aller tout de suite à…' }));
  group('Villes', CITY_ORDER.map(id => ['c:' + id, `${CITY_DEFS[id].icon} ${CITY_DEFS[id].label}`]));
  group('Dans cette ville', pois.map((p, i) => ['p:' + i, p.name]));
  const gads = W.C ? W.C.gadgets.filter(g => !g.plate && (!g.item || g.first)) : [];
  group('Manipulations d\'ici', gads.map((g, i) => ['g:' + i, `${g.icon} ${g.name}`]));
  const shops = W.C ? visitShops() : [];
  group('Entrer dans un magasin d\'ici', shops.map((p, i) => ['s:' + i, '🚪 ' + p.name]));
  group('Intérieur d\'un magasin, par type', visitKinds().map(([k, l]) => ['k:' + k, '🛍️ ' + l]));
  group('Lieux de l\'aventure', [['a:soko', '📦 L\'Entrepôt'], ['a:lift', '🔼 La Tour']]);
  s.onchange = () => {
    const kind = s.value[0], v = s.value.slice(2); s.value = ''; if (!kind) return;
    $('homeModal').classList.remove('show'); document.body.classList.add('started');
    if (kind === 'c') { setMode('story'); loadCity(v); }
    else if (kind === 'p') { const p = pois[Number(v)], t = p.ax !== undefined && p.ax !== null ? [p.ax, p.ay] : [p.x, p.y];   /* ax, ay : le point du repère associé au lieu, en coordonnées du monde */ Object.assign(W.player, { x: t[0], y: t[1], z: W.C.zAt(t[0], t[1]), path: null }); }
    else if (kind === 'g') { const g = gads[Number(v)]; Object.assign(W.player, { x: g.x, y: g.y, z: W.C.zAt(g.x, g.y), path: null }); }
    else if (kind === 's') debugVisit(shops[Number(v)]);
    else if (kind === 'k') debugVisit(null, v);
    else advGoto(CHAPTERS.findIndex(c => c.type === v));
  };
  return s;
}

/* La fenêtre : un bandeau (déplacer, réduire, fermer), une ligne « où suis-je » avec le saut direct, puis cinq onglets.
   Un seul onglet est affiché à la fois : on ne voit que les commandes de ce que l'on est en train de faire. */
const TABS = [['aller', '🗺️ Aller'], ['enquete', '🔎 Enquête'], ['aventure', '🎒 Aventure'], ['vue', '🎥 Vue'], ['divers', '🔧 Divers']];
const MODES = { story: 'Grande enquête', express: 'Affaires express', daily: 'Défi du jour', aventure: 'Aventure', depart: 'Départ' };

function tabRows(tab) {
  const view = (yaw, pitch) => { setPov(false); setPlan(false); S.tYaw = yaw; S.tPitch = pitch; };
  const check = (label, key, then = () => {}) => el('label', {}, el('input', { type: 'checkbox', checked: !!S[key], onchange: e => { S[key] = e.target.checked; then(); } }), ' ' + label);
  if (tab === 'aller') return [
    row('Mode', ...Object.entries(MODES).filter(([m]) => m !== 'daily' && m !== 'depart').map(([m, l]) => { const b = btn(l, () => setMode(m)); if (m === EXPRESS.mode) b.classList.add('green'); return b; }), btn('Grand Prix', () => openGrandPrix())),
    row('Réponse', btn('M\'y poser', () => { const a = answerPoint(); if (a) { const t = toWorld(a); W.player.x = t[0]; W.player.y = t[1]; W.player.path = null; } })),
    row('Libre', check('traverser les murs', 'noclip'), check('clic = téléportation', 'tapTeleport'))];
  if (tab === 'enquete') return [
    row('Étape', btn('◀', () => { jumpTo(W.id, Math.max(0, prog(W.id).step - 1)); renderProgress(); }),
      btn('Valider', () => { if (EXPRESS.mode === 'story' && curStep()) solveStep(); }),
      btn('▶', () => { jumpTo(W.id, Math.min(QUESTS[W.id].steps.length, prog(W.id).step + 1)); renderProgress(); })),
    row('Express', ...expressPicker()),
    row('Partie', btn('Tout effacer', () => { resetSave(); loadCity(W.id); setMode('story'); }))];
  if (tab === 'aventure') return [
    row('Chapitre', select(advChapters(), EXPRESS.mode === 'aventure' ? ADV.i : advSave().cur, v => { $('homeModal').classList.remove('show'); document.body.classList.add('started'); advGoto(Number(v)); })),
    row('', btn('◀ Précédent', () => advGoto(Math.max(0, ADV.i - 1))), btn('Valider', advSkip), btn('Suivant ▶', () => advGoto(Math.min(advChapters().length - 1, ADV.i + 1))))];
  if (tab === 'vue') return [
    row('Caméra', btn('Iso', () => view(0.7, 0.62)), btn('Plan', () => setPlan(true)), btn('Derrière', () => setPov(true)), btn('Dessus', () => view(S.tYaw, PITCH_MAX - 0.02)), btn('Rasante', () => view(S.tYaw, 0.3)),
      btn('⟲ 45°', () => { S.tYaw += Math.PI / 4; }), btn('Zoom −', () => { S.tZoom = Math.max(0.5, S.tZoom * 0.7); }), btn('Zoom +', () => { S.tZoom = Math.min(6, S.tZoom * 1.4); })),
    row('Ambiance', select(THEMES.map((t, i) => [i, t.label || t.id]), S.theme, v => { S.theme = Number(v); applyDesign(); }), select(WEATHERS.map(w => [w.id, w.label]), S.weather || 'beau', v => { S.weather = v; applyDesign(); })),
    row('Afficher', check('vue de l\'élève (ce qu\'il voit, rien de plus)', 'vueEleve', refreshLife), check('valeurs Pythagoria', 'tableShow'), check('zones bloquées', 'debugCol'))];
  return [
    row('Tester', btn('📋 Tableau de test', openTestTable), el('span', { className: 'dbg-note', textContent: 'tout le jeu en un tableau cliquable (Ctrl+Maj+E)' })),
    row('Gains', btn('+50 💰', () => { exSave().coins += 50; saveGame(); renderProgress(); }), btn('+2 min Dans ses pas', () => earnPov(3)))];
}

function build() {
  const box = $('debugBar'), tab = TABS.some(([k]) => k === WIN.tab) ? WIN.tab : 'aller'; box.innerHTML = '';
  const body = el('div', { className: 'dbg-body' });
  box.append(el('div', { className: 'dbg-head', title: 'Glisser pour déplacer' }, el('span', { textContent: '🛠 Debug' }), el('span', { id: 'dbgFps' }),
    el('span', { className: 'dbg-win' }, btn(WIN.mini ? '▢' : '▁', () => { WIN.mini = !WIN.mini; saveWin(); build(); }), btn('✕', () => toggleDebug(false)))), body);
  const tabs = el('div', { className: 'dbg-tabs' }, ...TABS.map(([k, l]) => { const b = btn(l, () => { WIN.tab = k; saveWin(); build(); }); if (k === tab) b.classList.add('on'); return b; }));
  body.append(
    el('div', { className: 'dbg-where' }, el('span', { id: 'dbgWhere' }), placePicker()),
    el('div', { id: 'dbgAnswer', className: 'dbg-answer' }),
    tabs, ...tabRows(tab), el('span', { id: 'dbgMsg', className: 'dbg-msg' }));
  placeWin();
  DBG.built = true; DBG.city = W.id; DBG.mode = EXPRESS.mode; DBG.adv = ADV.i;
}

function expressPicker() {
  let model = TEMPLATES[0].id, tier = 1;
  const models = select(TEMPLATES.map(t => [t.id, `${t.id}${t.table ? ' (Pythagoria)' : ''}`]), model, v => { model = v; });
  const tiers = select([1, 2, 3].map(k => [k, TIER_LVL[k]]), tier, v => { tier = Number(v); });
  return [models, tiers, btn('Générer', () => {
    const tpl = TEMPLATES.find(t => t.id === model);
    if (!!tpl.table !== !!W.C.table) { $('dbgMsg').textContent = tpl.table ? 'Ce modèle ne marche qu\'à Pythagoria.' : 'Ce modèle ne marche pas à Pythagoria.'; return; }
    const tierOk = tpl.tier.includes(tier) ? tier : tpl.tier[0];
    const c = tpl.make(caseContext(), tierOk);
    if (!c) { $('dbgMsg').textContent = 'Pas de configuration trouvée, réessaie.'; return; }
    $('dbgMsg').textContent = '';
    newCaseFrom({ ...c, id: tpl.id, tier: tierOk, lvl: TIER_LVL[tierOk] });
  })];
}

export function toggleDebug(force) {
  DBG.on = force ?? !DBG.on; S.debug = DBG.on; renderProgress(); refreshLife();   /* barre ouverte : le debug passe avant les règles du jeu (vue « Dans ses pas » libre, toute la vie de la ville) */
  if (DBG.on && !DBG.built) build();
  $('debugBar').classList.toggle('show', DBG.on);
}

/* appelé à chaque image quand la barre est ouverte */
export function updateDebug() {
  if (!DBG.on) return;
  if (DBG.city !== W.id || DBG.mode !== EXPRESS.mode || DBG.adv !== ADV.i) build();   /* les listes (ville, lieux, chapitre) suivent ce qui est chargé */
  const a = '🎯 ' + answerText(); if ($('dbgAnswer').textContent !== a) $('dbgAnswer').textContent = a;
  const w = `📍 ${W.C && W.C.label ? W.C.label : CITY_DEFS[W.id].label} • ${MODES[EXPRESS.mode] || EXPRESS.mode}`; if ($('dbgWhere').textContent !== w) $('dbgWhere').textContent = w;
  $('dbgFps').textContent = `${TELE.fps} img/s`;
}

export function bindDebug() {
  window.addEventListener('keydown', e => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyD') { e.preventDefault(); toggleDebug(); } });
  bindTestTable(); bindWin();
  if (CFG.debug) toggleDebug(true);
}
