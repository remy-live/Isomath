/* L'écran « Qui joue ? » : choisir son profil, en créer un, le renommer ou le supprimer (game/profiles.js).
   Il s'ouvre au lancement, et depuis l'accueil pour changer de joueur. Un nouveau joueur commence par la présentation du jeu (game/depart.js). */
import { $, escHtml } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { createProfile, curProfile, deleteProfile, PROFILE_ICONS, profiles, renameProfile, saveOf, selectProfile } from '../game/profiles.js';
import { starSum } from '../game/save.js';
import { wantsSimple } from '../game/simple.js';
import { openHome, playMode } from './hud.js';

let icon = PROFILE_ICONS[0], adding = false, ask = null;   /* ask : le joueur qu'on renomme ('ren') ou qu'on supprime ('del'), avec sa question dans sa propre carte */

/* le joueur est choisi : la présentation s'il ne l'a jamais vue, sinon le menu */
export function enterGame() { const p = curProfile(); $('profilModal').classList.remove('show'); if (p && !p.seen && wantsSimple()) playMode('depart'); else openHome(); }

function pick(id) { SFX.click(); if (selectProfile(id)) enterGame(); }

function tools(p) {
  if (ask && ask.id === p.id) return ask.kind === 'ren'
    ? `<form class="profil-ask" id="profilRen"><input id="profilNew" maxlength="14" autocomplete="off" aria-label="Nouveau prénom" value="${escHtml(p.name)}"><button class="pbtn green" type="submit">OK</button></form>`
    : '<div class="profil-ask"><span>Effacer toute sa partie ? On ne pourra pas revenir en arrière.</span><button class="pbtn" data-no>Non</button><button class="pbtn danger" data-yes>Oui, effacer</button></div>';
  return `<span class="profil-tools"><button data-ren="${p.id}" aria-label="Renommer ${escHtml(p.name)}" title="Renommer">✏️</button><button data-del="${p.id}" aria-label="Supprimer ${escHtml(p.name)}" title="Supprimer">🗑️</button></span>`;
}

function render() {
  const list = profiles(), form = adding || !list.length, box = $('profilBody');
  icon = PROFILE_ICONS.find(i => !list.some(p => p.icon === i)) || icon;
  box.innerHTML = `${list.length ? `<div class="profil-list">${list.map(p => `<div class="profil-card"><button class="profil-go" data-id="${p.id}"><span class="profil-icon">${p.icon}</span><b>${escHtml(p.name)}</b><small>${Object.values(saveOf(p).cities || {}).reduce((a, c) => a + starSum(c), 0)} ★</small></button>
      ${tools(p)}</div>`).join('')}</div>` : ''}
    ${form ? `<form class="profil-form" id="profilForm"><label for="profilName">${list.length ? 'Nouveau joueur : ton prénom' : 'Écris ton prénom'}</label>
      <input id="profilName" maxlength="14" autocomplete="off" placeholder="Prénom">
      <div class="profil-icons" role="radiogroup" aria-label="Ton animal">${PROFILE_ICONS.map(i => `<button type="button" role="radio" aria-checked="${i === icon}" class="profil-pick${i === icon ? ' on' : ''}" data-icon="${i}">${i}</button>`).join('')}</div>
      <button class="pbtn green" type="submit">C'est parti</button></form>` : '<button class="pbtn" id="profilAdd">＋ Nouveau joueur</button>'}`;
  box.querySelectorAll('[data-id]').forEach(b => b.addEventListener('click', () => pick(b.dataset.id)));
  const question = (kind, id) => { SFX.click(); ask = kind && { kind, id }; render(); };
  box.querySelectorAll('[data-ren]').forEach(b => b.addEventListener('click', () => { question('ren', b.dataset.ren); $('profilNew').select(); }));
  box.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => question('del', b.dataset.del)));
  const ren = $('profilRen'), no = box.querySelector('[data-no]'), yes = box.querySelector('[data-yes]');
  if (ren) ren.addEventListener('submit', e => { e.preventDefault(); const n = $('profilNew').value.trim(); if (n) renameProfile(ask.id, n); question(null); });
  if (no) no.addEventListener('click', () => question(null));
  if (yes) yes.addEventListener('click', () => { deleteProfile(ask.id); adding = false; question(null); });
  box.querySelectorAll('[data-icon]').forEach(b => b.addEventListener('click', () => { icon = b.dataset.icon; box.querySelectorAll('[data-icon]').forEach(o => { o.classList.toggle('on', o === b); o.setAttribute('aria-checked', o === b); }); }));
  const add = $('profilAdd'); if (add) add.addEventListener('click', () => { SFX.click(); adding = true; render(); $('profilName').focus(); });
  const f = $('profilForm'); if (f) f.addEventListener('submit', e => { e.preventDefault(); const n = $('profilName').value.trim(); if (!n) { $('profilName').placeholder = 'Écris d\'abord ton prénom'; $('profilName').focus(); return; } adding = false; pick(createProfile(n, icon).id); });
}

export function openProfiles() { adding = false; ask = null; $('homeModal').classList.remove('show'); render(); $('profilModal').classList.add('show'); }
export const profilesOpen = () => $('profilModal').classList.contains('show');

/* le joueur en cours, rappelé dans l'accueil : un bouton pour en changer */
export function renderProfileChip() {
  const p = curProfile(), b = $('btnProfil'); b.style.display = p ? '' : 'none';
  if (p) b.textContent = `${p.icon} ${p.name} · changer de joueur`;
}
