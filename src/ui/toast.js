/* Messages éphémères : en haut de l'écran, ou dans la bulle du guide quand l'interface est simple. */
import { $ } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SIMPLE } from '../game/simple.js';
import { guideNote } from './guide.js';

let toastTimer = null;

export function toast(msg, kind = '') { if (SIMPLE.on) { guideNote(msg, kind); return; } const el = $('toast'); el.textContent = typo(msg); el.className = 'toast show' + (kind ? ' ' + kind : ''); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), Math.min(8000, 2200 + msg.length * 45)); }   /* un message long reste plus longtemps */
