/* Calculatrice du détective : + − × ÷, parenthèses, carré, racine carrée (core/calcul.js).
   L'enseignant peut la retirer (réglage calculatrice=0, voir game/config.js). */
import { evaluate } from '../core/calcul.js';
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';

const KEYS = ['C', '(', ')', '⌫', '7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', ',', 'x²', '+', '√', '='];
const CALC = { expr: '', shown: false };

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
