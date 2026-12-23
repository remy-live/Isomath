/* La fenêtre des remarques (bouton 💬 de la barre du haut) : écrire une remarque là où l'on est, relire le rapport, le partager.
   Dans l'appli Android, le partage passe par IsoApp.share (feuille de partage du téléphone) ; ailleurs par le partage du navigateur, sinon par le presse-papiers. */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { addRemark, clearRemarks, remarkContext, remarkLine, remarkReport, remarks, remarkWho, removeRemark } from '../game/remarks.js';
import { toast } from './toast.js';

function render() {
  const list = remarks(), box = $('noteList'); box.innerHTML = '';
  $('noteCount').textContent = list.length ? `Le rapport (${list.length})` : 'Le rapport est vide';
  list.forEach((r, i) => {
    const row = document.createElement('div'); row.className = 'note-row';
    const txt = document.createElement('span'); txt.textContent = remarkLine(r);
    const del = document.createElement('button'); del.className = 'pbtn'; del.type = 'button'; del.textContent = '✕'; del.setAttribute('aria-label', 'Supprimer cette remarque'); del.addEventListener('click', () => { removeRemark(i); render(); });
    row.append(txt, del); box.prepend(row);   /* la plus récente en haut */
  });
  $('btnNoteShare').disabled = $('btnNoteClear').disabled = !list.length; $('btnNoteClear').textContent = '🗑 Tout effacer';
  $('btnNote').classList.toggle('has', list.length > 0);
}

export function openRemarks() { SFX.click(); $('noteCtx').textContent = remarkContext(); $('noteWho').value = remarkWho(); render(); $('noteModal').classList.add('show'); $('noteText').focus(); }
export const closeRemarks = () => $('noteModal').classList.remove('show');
export const remarksOpen = () => $('noteModal').classList.contains('show');

async function share() {
  const text = remarkReport();
  if (window.IsoApp && window.IsoApp.share) { window.IsoApp.share(text); return; }
  if (navigator.share) { try { await navigator.share({ title: 'IsoMacro — rapport de test', text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('📋 Rapport copié : colle-le dans un message.', 'ok'); }
  catch (e) { const out = $('noteOut'); out.value = text; out.style.display = ''; out.focus(); out.select(); toast('Sélectionne le texte et copie-le.', 'warn'); }
}

export function bindRemarks() {
  $('btnNote').addEventListener('click', openRemarks); $('btnCloseNote').addEventListener('click', closeRemarks);
  $('btnNoteSave').addEventListener('click', () => {
    if (!addRemark($('noteText').value, $('noteWho').value)) { toast('Écris ta remarque avant d\'enregistrer.', 'warn'); $('noteText').focus(); return; }
    $('noteText').value = ''; SFX.ok(); toast('💬 Remarque enregistrée. Merci !', 'ok'); closeRemarks(); render();
  });
  $('btnNoteShare').addEventListener('click', share);
  $('btnNoteClear').addEventListener('click', e => {   /* deux appuis : le premier demande confirmation */
    if (e.currentTarget.textContent.startsWith('🗑')) { e.currentTarget.textContent = 'Vraiment tout effacer ?'; return; }
    clearRemarks(); render();
  });
  render();
}
