/* Calculatrice du détective : + − × ÷, parenthèses, carré, racine carrée. Pas d'eval : un petit analyseur.
   L'enseignant peut la retirer (réglage calculatrice=0, voir game/config.js). */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';

const KEYS = ['C', '(', ')', '⌫', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', 'x²', '+', '√', '='];
const CALC = { expr: '', shown: false };

/* analyse descendante : somme → produit → puissance → facteur */
export function evaluate(src) {
  const s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/²/g, '^2').replace(/\s+/g, '');
  let i = 0;
  const eat = ch => { if (s[i] === ch) { i++; return true; } return false; };
  const sum = () => { let v = prod(); for (;;) { if (eat('+')) v += prod(); else if (eat('-')) v -= prod(); else return v; } };
  const prod = () => { let v = pow(); for (;;) { if (eat('*')) v *= pow(); else if (eat('/')) { const d = pow(); if (d === 0) throw new Error('division par zéro'); v /= d; } else return v; } };
  const pow = () => { let v = fac(); while (eat('^')) v = Math.pow(v, fac()); return v; };
  const fac = () => {
    if (eat('-')) return -fac();
    if (eat('√')) { const v = fac(); if (v < 0) throw new Error('racine d\'un nombre négatif'); return Math.sqrt(v); }
    if (eat('(')) { const v = sum(); if (!eat(')')) throw new Error('parenthèse manquante'); return v; }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw new Error('expression incomplète');
    i += m[0].length; return Number(m[0]);
  };
  const v = sum(); if (i < s.length) throw new Error('expression incomplète');
  return v;
}

const fmt = v => (Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : String(Number(v.toFixed(6)))).replace('.', ',').replace('-', '−');

function press(k) {
  if (k === 'C') CALC.expr = '';
  else if (k === '⌫') CALC.expr = CALC.expr.slice(0, -1);
  else if (k === 'x²') CALC.expr += '²';
  else if (k === '=') { try { const v = evaluate(CALC.expr); $('calcHist').textContent = CALC.expr + ' ='; CALC.expr = fmt(v); } catch (e) { $('calcHist').textContent = 'Erreur : ' + e.message; } }
  else CALC.expr += k;
  $('calcScreen').textContent = CALC.expr || '0';
}

export function toggleCalc(force) { CALC.shown = force ?? !CALC.shown; $('calcPanel').classList.toggle('show', CALC.shown); $('btnCalc').classList.toggle('active', CALC.shown); }

export function bindCalc(enabled) {
  if (!enabled) { $('btnCalc').style.display = 'none'; return; }
  const g = $('calcKeys');
  for (const k of KEYS) { const b = document.createElement('button'); b.textContent = k; b.className = 'calc-key' + (/[÷×−+=]/.test(k) ? ' op' : k === 'C' ? ' clr' : ''); if (k === '=') b.style.gridColumn = 'span 2'; b.addEventListener('click', () => { press(k); SFX.click(); }); g.appendChild(b); }
  $('btnCalc').addEventListener('click', () => { toggleCalc(); SFX.click(); });
  $('btnCalcClose').addEventListener('click', () => toggleCalc(false));
  /* au clavier, quand la calculatrice est ouverte */
  window.addEventListener('keydown', e => {
    if (!CALC.shown || e.target.tagName === 'INPUT') return;
    const map = { '*': '×', '/': '÷', '-': '−', '.': ',', Enter: '=', Backspace: '⌫', Delete: 'C' };
    const k = map[e.key] || (/^[0-9()+,]$/.test(e.key) ? e.key : null);
    if (k) { press(k); e.preventDefault(); e.stopPropagation(); }
  }, true);
}
