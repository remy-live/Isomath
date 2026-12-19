/* Messages éphémères. */
import { $ } from '../core/dom.js';

let toastTimer = null;

export function toast(msg, kind = '') { const el = $('toast'); el.textContent = msg; el.className = 'toast show' + (kind ? ' ' + kind : ''); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3200); }
