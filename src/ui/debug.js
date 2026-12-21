/* Barre de debug pour l'enseignant et le développement : invisible pour les élèves.
   Ouverture : ?debug=1 dans l'adresse, ou Ctrl+Maj+D. Vues, ambiance, réponses, sauts d'étape, affaires express à la demande,
   zones bloquées. Le scénario complet est dans SCENARIO.md (npm run scenario). */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { ADV, advAnswer, advChapters, advGoto, advSave, advSkip } from '../game/adventure.js';
import { CFG } from '../game/config.js';
import { fmtPt, toWorld } from '../game/coords.js';
import { DELIV } from '../game/delivery.js';
import { TEMPLATES, TIER_LVL } from '../game/express-cases.js';
import { caseContext, EXPRESS, exSave, newCaseFrom, setMode } from '../game/express.js';
import { curStep, solveStep } from '../game/investigation.js';
import { loadCity } from '../game/loader.js';
import { POV } from '../game/pov.js';
import { earnPov } from '../game/reward.js';
import { prog, resetSave, saveGame } from '../game/save.js';
import { S, TELE } from '../game/state.js';
import { THEMES } from '../game/themes.js';
import { W } from '../game/world.js';
import { WEATHERS } from '../render/weather.js';
import { bindTestTable, openTestTable } from './debug-table.js';
import { applyDesign } from './design.js';
import { renderProgress, syncPas, updateCard } from './hud.js';
import { PITCH_MAX, set2D, setPov } from './input.js';

const DBG = { on: false, built: false };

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
    return `Étape ${p.step + 1}/${q.steps.length} « ${st.title} » → ${st.deliver ? `bon animal ${fmtPt(...toWorld(st.deliver.spots[0]))}, à donner en ${fmtPt(...toWorld(st.at))}` : fmtPt(...toWorld(st.at))}${st.quiz ? ` • QCM : ${st.quiz.opts[st.quiz.ok]}` : ''}`;
  }
  const c = EXPRESS.cur; if (!c) return 'Pas d\'affaire en cours.';
  const pts = c.at ? [c.at] : c.targets ? c.targets : c.cats ? c.goalCells : c.deliver ? [c.deliver.spots[0], c.deliver.to.at] : [];
  return `${c.id} (${c.lvl}) → ${pts.map(p => fmtPt(...toWorld(p))).join(' ; ')}${c.quiz ? ` • QCM : ${c.quiz.opts[c.quiz.ok]}` : ''}`;
}

function build() {
  const box = $('debugBar'); box.innerHTML = '';
  const view = (yaw, pitch) => { if (POV.on) setPov(false); if (S.is2D) set2D(false); S.tYaw = yaw; S.tPitch = pitch; };
  box.append(
    el('div', { className: 'dbg-head' }, el('span', { textContent: '🛠 Debug' }), el('span', { id: 'dbgFps' }), btn('✕', () => toggleDebug(false))),
    row('Vue', btn('Iso', () => view(0.7, 0.62)), btn('2D', () => set2D(true)), btn('Derrière', () => setPov(true)), btn('Dessus', () => view(S.tYaw, PITCH_MAX - 0.02)),
      btn('Rasante', () => view(S.tYaw, 0.3)), btn('⟲ 45°', () => { S.tYaw += Math.PI / 4; }), btn('Zoom −', () => { S.tZoom = Math.max(0.5, S.tZoom * 0.7); }), btn('Zoom +', () => { S.tZoom = Math.min(6, S.tZoom * 1.4); })),
    row('Ambiance', select(THEMES.map((t, i) => [i, t.label || t.id]), S.theme, v => { S.theme = Number(v); applyDesign(); }),
      select(WEATHERS.map(w => [w.id, w.label]), S.weather || 'beau', v => { S.weather = v; applyDesign(); }),
      el('label', {}, el('input', { type: 'checkbox', checked: !!S.tableShow, onchange: e => { S.tableShow = e.target.checked; } }), ' valeurs Pythagoria'),
      el('label', {}, el('input', { type: 'checkbox', checked: !!S.debugCol, onchange: e => { S.debugCol = e.target.checked; } }), ' zones bloquées')),
    row('Ville', select(CITY_ORDER.map(id => [id, CITY_DEFS[id].label]), W.id, v => { if (EXPRESS.mode === 'aventure') setMode('story'); loadCity(v); })),
    row('Réponse', el('span', { id: 'dbgAnswer', className: 'dbg-answer' })),
    row('Enquête', btn('Aller à la réponse', () => { const a = answerPoint(); if (a) { const t = toWorld(a); W.player.x = t[0]; W.player.y = t[1]; W.player.path = null; } }),
      btn('Valider l\'étape', () => { if (EXPRESS.mode === 'story' && curStep()) solveStep(); }),
      btn('◀ Étape', () => { const p = prog(W.id); p.step = Math.max(0, p.step - 1); saveGame(); updateCard(); renderProgress(); }),
      btn('Étape ▶', () => { const p = prog(W.id), n = QUESTS[W.id].steps.length; p.step = Math.min(n, p.step + 1); saveGame(); updateCard(); renderProgress(); }),
      btn('Tout effacer', () => { resetSave(); loadCity(W.id); setMode('story'); })),
    row('Express', ...expressPicker()),
    row('Aventure', select(advChapters(), EXPRESS.mode === 'aventure' ? ADV.i : advSave().cur, v => { $('homeModal').classList.remove('show'); document.body.classList.add('started'); advGoto(Number(v)); }),
      btn('◀', () => advGoto(Math.max(0, ADV.i - 1))), btn('▶', () => advGoto(Math.min(advChapters().length - 1, ADV.i + 1))), btn('Valider le chapitre', advSkip)),
    row('Partout', el('label', {}, el('input', { type: 'checkbox', checked: !!S.noclip, onchange: e => { S.noclip = e.target.checked; } }), ' traverser les murs'),
      el('label', {}, el('input', { type: 'checkbox', checked: !!S.tapTeleport, onchange: e => { S.tapTeleport = e.target.checked; } }), ' clic = téléportation'),
      select([['', 'Aller à un lieu…'], ...(W.C ? W.C.pois : []).map((p, i) => [i, p.name])], '',   /* avec ?debug=1, la barre s'ouvre avant le chargement de la ville */ v => { const p = W.C.pois[Number(v)]; if (v !== '' && p) { const t = p.ax !== undefined && p.ax !== null ? toWorld([p.ax, p.ay]) : [p.x, p.y]; W.player.x = t[0]; W.player.y = t[1]; W.player.z = W.C.zAt(t[0], t[1]); W.player.path = null; } })),
    row('Tester', btn('📋 Tableau de test', openTestTable), el('span', { className: 'dbg-msg', textContent: ' tout le jeu en un tableau cliquable (Ctrl+Maj+E)', style: 'color:#cbd5e1' })),
    row('Divers', btn('+50 🪙', () => { exSave().coins += 50; saveGame(); renderProgress(); }), btn('+2 min Dans ses pas', () => { earnPov(3); syncPas(); }), el('span', { id: 'dbgMsg', className: 'dbg-msg' }))
  );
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
  DBG.on = force ?? !DBG.on; S.debug = DBG.on; renderProgress();   /* barre ouverte : le debug passe avant les règles du jeu (vue « Dans ses pas » libre) */
  if (DBG.on && !DBG.built) build();
  $('debugBar').classList.toggle('show', DBG.on);
}

/* appelé à chaque image quand la barre est ouverte */
export function updateDebug() {
  if (!DBG.on) return;
  if (DBG.city !== W.id || DBG.mode !== EXPRESS.mode || DBG.adv !== ADV.i) build();   /* les listes (ville, lieux, chapitre) suivent ce qui est chargé */
  const a = answerText(); if ($('dbgAnswer').textContent !== a) $('dbgAnswer').textContent = a;
  $('dbgFps').textContent = `${TELE.fps} img/s`;
}

export function bindDebug() {
  window.addEventListener('keydown', e => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyD') { e.preventDefault(); toggleDebug(); } });
  bindTestTable();
  if (CFG.debug) toggleDebug(true);
}
