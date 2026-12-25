/* Les étapes de l'enquête : celles qui sont validées, celle où l'on en est, celles qui viennent. On l'ouvre en touchant les pastilles en haut de la bulle, ou l'étape en cours dans le menu.
   Une étape validée se déplie : son énoncé, ce qu'on y a appris, et de quoi la refaire (game/etapes.js). Les suivantes restent secrètes. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { $, escHtml } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { stepClue } from '../game/calc.js';
import { placeOf } from '../game/coords.js';
import { revisit, revisiting } from '../game/etapes.js';
import { spoken } from '../game/investigation.js';
import { fmtTime, maxStars } from '../game/reprise.js';
import { isDone, prog, reached, starsIn, stepDone } from '../game/save.js';
import { W } from '../game/world.js';
import { paint, paintClue } from './paint.js';

const stars = n => `<span class="etape-stars" aria-label="${n} étoile${n > 1 ? 's' : ''} sur 3">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>`;
function row(st, i, p) {
  const n = i + 1, name = `${n}. ${escHtml(st.title)}`;
  if (i === p.step) return `<div class="etape now"><i>${n}</i><b>${name}</b><span>${revisiting() ? 'Tu la refais' : 'En cours'}</span></div>`;
  if (!stepDone(p, i)) return `<div class="etape next"><i>${n}</i><b>Étape ${n}</b><span>${i < reached(p) ? '' : 'À venir'}</span></div>`;
  return `<details class="etape done"><summary><i>✓</i><b>${name}</b>${stars(starsIn(p)[i] || 1)}</summary>
    <p>${paintClue(stepClue(W.id, i))}</p>${isDone(W.id) ? `<p class="etape-at">C'était ici : ${paint(placeOf(st.at, st.floor))}</p>` : ''}<p class="etape-tale">${paint(spoken(st))}</p>
    <button class="pbtn" data-step="${i}">Refaire cette étape</button></details>`;
}
export function openEtapes() {
  const q = QUESTS[W.id], p = prog(W.id), n = reached(p), got = starsIn(p).reduce((a, b) => a + b, 0);
  SFX.click(); $('etapesTitle').textContent = `${CITY_DEFS[W.id].label} : ${q.title}`;
  $('etapesSum').textContent = `${n} étape${n > 1 ? 's' : ''} validée${n > 1 ? 's' : ''} sur ${q.steps.length} • ${got} ★ sur ${maxStars(W.id)}${p.time ? ` • ${fmtTime(p.time)}` : ''}`;
  $('etapesList').innerHTML = q.steps.map((st, i) => row(st, i, p)).join(''); $('etapesModal').classList.add('show');
}
export const closeEtapes = () => $('etapesModal').classList.remove('show');
export const etapesOpen = () => $('etapesModal').classList.contains('show');
export function bindEtapes(before) {
  for (const id of ['guideDots', 'btnEtapes']) $(id).addEventListener('click', () => { before(); openEtapes(); });
  $('btnCloseEtapes').addEventListener('click', closeEtapes);
  $('etapesList').addEventListener('click', ev => { const b = ev.target.closest('button[data-step]'); if (b) { closeEtapes(); revisit(Number(b.dataset.step)); } });
}
