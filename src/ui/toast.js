/* Messages éphémères : en haut de l'écran, ou dans la bulle du guide quand l'interface est simple. */
import { $ } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SIMPLE } from '../game/simple.js';
import { guideNote } from './guide.js';
import { hail } from './paint.js';

let toastTimer = null;

/* axis : l'erreur porte sur 'x', 'y' ou 'xy' (la bulle fait clignoter la ligne à revoir) */
export function toast(msg, kind = '', axis = null) { if (SIMPLE.on) { guideNote(msg, kind, axis); return; } const el = $('toast'); el.textContent = typo(hail(msg)); el.className = 'toast show' + (kind ? ' ' + kind : ''); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), Math.min(8000, 2200 + msg.length * 45)); }   /* un message long reste plus longtemps */
