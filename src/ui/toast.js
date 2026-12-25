/* Messages éphémères : dans la bulle, le seul endroit à lire. Quand une fenêtre la recouvre (le carnet, la maison…), ils s'affichent par-dessus, en haut de l'écran. */
import { $ } from '../core/dom.js';
import { typo } from '../core/util.js';
import { guideNote } from './guide.js';
import { hail } from './paint.js';

let timer = null;

/* axis : l'erreur porte sur 'x', 'y' ou 'xy' (la bulle fait clignoter la ligne à revoir) */
export function toast(msg, kind = '', axis = null) {
  if (!document.querySelector('.modal-backdrop.show')) { guideNote(msg, kind, axis); return; }
  const el = $('toast'); el.textContent = typo(hail(msg)); el.className = 'toast show' + (kind ? ' ' + kind : '');
  clearTimeout(timer); timer = setTimeout(() => el.classList.remove('show'), Math.min(8000, 2200 + msg.length * 45));   /* un message long reste plus longtemps */
}
