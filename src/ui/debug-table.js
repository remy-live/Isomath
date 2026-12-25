/* Tableau de test (debug) : tout ce qui se joue, dans un seul tableau où l'on clique pour y aller directement.
   Chaque case de la grande enquête lance une étape, chaque ligne de l'aventure un chapitre, chaque case express un modèle d'affaire ;
   en bas, les ambiances, la météo, les fêtes, les vues et les modes. Une case déjà essayée reste cochée (mémoire du navigateur) :
   on voit d'un coup d'œil ce qu'il reste à tester. Ouverture : bouton « 📋 Tableau de test » de la barre de debug, ou Ctrl+Maj+E. */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { CHAPTERS } from '../game/adventure-chapters.js';
import { advGoto, advSave } from '../game/adventure.js';
import { placeOf, toWorld } from '../game/coords.js';
import { spotsAt } from '../game/delivery.js';
import { TEMPLATES, TIER_LVL } from '../game/express-cases.js';
import { caseContext, EXPRESS, newCaseFrom, setMode } from '../game/express.js';
import { FETES } from '../game/fetes.js';
import { loadCity } from '../game/loader.js';
import { setPlan } from '../game/plan.js';
import { jumpTo } from '../game/save.js';
import { S } from '../game/state.js';
import { THEMES } from '../game/themes.js';
import { W } from '../game/world.js';
import { CIRCUITS } from '../kart/circuits.js';
import { WEATHERS } from '../render/weather.js';
import { applyDesign, applyFete } from './design.js';
import { renderProgress } from './hud.js';
import { PITCH_MAX, setPov } from './input.js';
import { essayerGrandPrix } from './kart-panel.js';
import { toast } from './toast.js';

const KEY = 'isomacro_teste';
const seen = new Set();   /* cases déjà essayées : relues dans la mémoire du navigateur à l'ouverture du tableau */
const recall = () => { try { for (const k of JSON.parse(localStorage.getItem(KEY) || '[]')) seen.add(k); } catch (e) { /* mémoire indisponible : on repart d'un tableau vide */ } };
const remember = () => { try { localStorage.setItem(KEY, JSON.stringify([...seen])); } catch (e) { /* idem */ } };
const OPT = { onAnswer: false };   /* arriver directement sur le point de réponse d'une étape */

const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); Object.assign(e, attrs); kids.forEach(k => e.append(k)); return e; };
const TYPES = { depart: 'départ guidé', table: 'table', collect: 'ramassage', code: 'pavé numérique', soko: 'Entrepôt', suspects: 'suspects', chase: 'poursuite', mystery: 'questions' };

/* une case cliquable : lance « run », se coche, et referme le tableau pour laisser jouer (run renvoie false : rien à lancer) */
function cell(key, label, title, run) {
  const b = el('button', { className: 'tt-cell' + (seen.has(key) ? ' seen' : ''), textContent: label, title });
  b.onclick = ev => {
    if (ev.shiftKey) { seen.delete(key); remember(); b.classList.remove('seen'); return; }   /* Maj+clic : décocher sans lancer */
    $('homeModal').classList.remove('show'); document.body.classList.add('started');
    if (run() === false) return;
    seen.add(key); remember(); closeTestTable();
  };
  return b;
}
const section = (title, note, ...kids) => el('section', { className: 'tt-sec' }, el('h3', { textContent: title }), el('p', { className: 'tt-note', textContent: note }), ...kids);
const tr = (...tds) => el('tr', {}, ...tds.map(t => (t && t.tagName === 'TD' ? t : el('td', {}, t))));

function goStep(id, k) {
  if (EXPRESS.mode !== 'story') setMode('story');
  jumpTo(id, k);
  const st = QUESTS[id].steps[k]; loadCity(id, { quiet: true, floor: st && (st.deliver ? spotsAt(st).floor : st.floor) });   /* on recharge la ville : témoins, animaux et objets se remettent en place pour cette étape */
  if (OPT.onAnswer && st && st.at && !st.deliver) { const t = toWorld(st.at); Object.assign(W.player, { x: t[0], y: t[1], z: W.C.zAt(t[0], t[1]), path: null }); }
  renderProgress();
}

function runCase(tpl, tier) {
  if (EXPRESS.mode === 'aventure') setMode('story');
  /* les modèles « table » se jouent à Pythagoria, les autres dans une vraie ville (pas une mini-ville, trop petite) */
  if (!!tpl.table !== !!W.C.table || CITY_DEFS[W.id].mini) loadCity(tpl.table ? 'pytha' : 'grid', { quiet: true });
  const c = tpl.make(caseContext(), tier);
  if (!c) { toast('Pas de configuration trouvée pour ce modèle ici : réessaie.', 'warn'); return false; }
  newCaseFrom({ ...c, id: tpl.id, tier, lvl: TIER_LVL[tier] });
}

function build() {
  const body = $('testBody'); body.innerHTML = '';
  /* --- grande enquête : une ligne par ville, une case par étape --- */
  const maxSteps = Math.max(...CITY_ORDER.map(id => QUESTS[id].steps.length));
  const story = el('table', { className: 'tt' }, el('tr', {}, el('th', { textContent: 'Ville' }), ...Array.from({ length: maxSteps }, (_, k) => el('th', { textContent: `Étape ${k + 1}` }))));
  for (const id of CITY_ORDER) {
    const q = QUESTS[id], d = CITY_DEFS[id];
    story.append(tr(el('td', { className: 'tt-name', textContent: `${d.icon} ${d.label}` }), ...Array.from({ length: maxSteps }, (_, k) => {
      const st = q.steps[k]; if (!st) return el('td', { className: 'tt-none' });
      return el('td', {}, cell(`s:${id}:${k}`, `${st.deliver ? '🐾' : st.who ? '💬' : '📍'} ${st.lvl}`, `${st.title} — ${placeOf(st.at, st.floor)}${st.quiz ? ' — avec question' : ''}`, () => goStep(id, k)));
    })));
  }
  const opt = el('label', { className: 'tt-opt' }, el('input', { type: 'checkbox', checked: OPT.onAnswer, onchange: e => { OPT.onAnswer = e.target.checked; } }), ' arriver directement sur le point de réponse');
  body.append(section('Grande enquête', '💬 un témoin attend au point • 📍 un point à trouver • 🐾 un animal à ramener. Survole une case pour lire le titre et la réponse.', opt, el('div', { className: 'tt-scroll' }, story)));

  /* --- aventure : une ligne par chapitre --- */
  const done = advSave().done, adv = el('table', { className: 'tt' }, el('tr', {}, ...['N°', 'Chapitre', 'Genre', 'Lieu', '★'].map(t => el('th', { textContent: t }))));
  CHAPTERS.forEach((c, i) => adv.append(tr(String(i + 1), cell(`a:${c.id}`, `${c.icon} ${c.title}`, c.intro, () => advGoto(i)), TYPES[c.type] || c.type, c.city ? CITY_DEFS[c.city].label : 'Géomé-Ville', '★'.repeat(done[c.id] || 0))));
  body.append(section("L'aventure des nombres", 'Un clic lance le chapitre, même s\'il n\'est pas encore débloqué.', el('div', { className: 'tt-scroll' }, adv)));

  /* --- le Grand Prix : une ligne par circuit --- */
  const gp = el('table', { className: 'tt' }, el('tr', {}, ...['Circuit', 'Course', 'Dernier tour', 'Podium'].map(t => el('th', { textContent: t }))));
  for (const C of CIRCUITS) gp.append(tr(el('td', { className: 'tt-name', textContent: C.nom }), ...[['depart', 'Partir'], ['tour', 'Dernier tour'], ['podium', 'Arrivée']].map(([k, t]) => el('td', {}, cell(`k:${C.id}:${k}`, t, `${C.nom} : ${t.toLowerCase()}`, () => essayerGrandPrix(C.id, k))))));
  body.append(section('Le Grand Prix', 'Tous les circuits sont ouverts pendant le debug. « Arrivée » joue la course d\'un coup, sans une erreur.', el('div', { className: 'tt-scroll' }, gp)));

  /* --- affaires express : une ligne par modèle, une case par niveau --- */
  const ex = el('table', { className: 'tt' }, el('tr', {}, el('th', { textContent: 'Modèle' }), ...[1, 2, 3].map(t => el('th', { textContent: TIER_LVL[t] }))));
  for (const tpl of TEMPLATES) ex.append(tr(el('td', { className: 'tt-name', textContent: tpl.id + (tpl.table ? ' (Pythagoria)' : '') }), ...[1, 2, 3].map(t => (tpl.tier.includes(t) ? el('td', {}, cell(`e:${tpl.id}:${t}`, 'Jouer', `Modèle ${tpl.id}, niveau ${TIER_LVL[t]}`, () => runCase(tpl, t))) : el('td', { className: 'tt-none' })))));
  body.append(section('Affaires express', 'Chaque modèle fabrique une affaire au hasard, au niveau choisi.', el('div', { className: 'tt-scroll' }, ex)));

  /* --- réglages d'affichage et modes --- */
  const chips = (...kids) => el('div', { className: 'tt-chips' }, ...kids);
  body.append(section('Ambiances, météo, fêtes, vues, modes', 'Ces cases changent l\'affichage ou le mode sans quitter l\'endroit où tu es.',
    chips(el('b', { textContent: 'Ambiance' }), ...THEMES.map((t, i) => cell(`t:${t.id}`, t.label || t.id, 'Ambiance', () => { S.theme = i; applyDesign(); }))),
    chips(el('b', { textContent: 'Météo' }), ...WEATHERS.map(w => cell(`w:${w.id}`, w.label, 'Météo', () => { S.weather = w.id; applyDesign(); }))),
    chips(el('b', { textContent: 'Fête' }), ...FETES.map(f => cell(`f:${f.id}`, f.label, 'La ville est reconstruite avec le décor de la fête', () => { S.fete = f.id; applyFete(); applyDesign(); loadCity(W.id, { quiet: true }); }))),
    chips(el('b', { textContent: 'Vue' }), cell('v:iso', 'Ville', 'Vue de dessus inclinée', () => { setPov(false); setPlan(false); S.tPitch = 0.62; }), cell('v:2d', 'Plan', 'La ville vue de dessus, axes droits', () => { setPlan(true); }),
      cell('v:pov', 'Dans ses pas', 'Vue de derrière (libre tant que le debug est ouvert)', () => { setPov(true); }), cell('v:top', 'Dessus', 'Vue verticale', () => { setPov(false); setPlan(false); S.tPitch = PITCH_MAX - 0.02; })),
    chips(el('b', { textContent: 'Mode' }), cell('m:tuto', '🎓 Départ', 'Le départ guidé', () => setMode('depart')), cell('m:daily', '📅 Défi du jour', 'Les affaires du jour', () => setMode('daily')),
      cell('m:express', '⚡ Express', 'Une affaire au hasard', () => { if (CITY_DEFS[W.id].place) setMode('story'); setMode('express'); }), cell('m:story', '🗺️ Grande enquête', 'Reprendre l\'enquête', () => setMode('story')))));
  $('testCount').textContent = `${body.querySelectorAll('.tt-cell.seen').length} / ${body.querySelectorAll('.tt-cell').length} cases essayées`;
}

export function openTestTable() { recall(); build(); $('testModal').classList.add('show'); }
export function closeTestTable() { $('testModal').classList.remove('show'); }

export function bindTestTable() {
  $('btnTestClose').addEventListener('click', closeTestTable);
  $('btnTestReset').addEventListener('click', () => { seen.clear(); remember(); build(); });
  $('testModal').addEventListener('click', e => { if (e.target === $('testModal')) closeTestTable(); });
  /* en phase de capture, et sans laisser passer la touche : sinon le « E » déclencherait aussi l'action du détective */
  window.addEventListener('keydown', e => { if (e.ctrlKey && e.shiftKey && e.code === 'KeyE') { e.preventDefault(); e.stopImmediatePropagation(); if ($('testModal').classList.contains('show')) closeTestTable(); else openTestTable(); } }, true);
}
