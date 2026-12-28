/* La bibliothèque à l'écran : les livres rangés par catégorie, puis les énigmes d'un livre, l'une après l'autre (game/books.js, game/puzzles.js).
   Une énigme se résout en touchant son dessin (data-k) ou en écrivant un nombre ; on peut demander un indice, recommencer, sauter à une autre. */
import { $, ecranH, ecranL } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { bookDone, BOOKS, kindOf, puzzleSolved } from '../game/books.js';
import { coinsLeft } from '../game/cosmetics.js';
import { PUZZLES } from '../game/puzzles.js';
import { renderProgress } from './hud.js';
import { furnitureDlg } from './maison-panel.js';

/* p : le meuble où on lit ; b, i : le livre ouvert et son énigme ; st : l'état d'un dessin qu'on touche ; val : le nombre écrit ; ok : résolue */
const V = { p: null, b: null, i: 0, st: null, val: '', msg: '', cls: '', hint: false, ok: false };
export const livresOpen = () => $('livresModal').classList.contains('show');
/* p : le meuble où on lit ; id : un livre à ouvrir tout de suite, à sa première énigme pas encore résolue */
export function openLivres(p, id) { V.p = p || null; V.b = null; if (id) openBook(id); else render(); $('livresModal').classList.add('show'); }
function openBook(id) { const b = BOOKS.find(q => q.id === id); openPuzzle(b, Math.max(0, b.puzzles.findIndex((_, k) => !bookDone(b).includes(k)))); }
const closeLivres = () => { const quitte = V.b && V.b.seule && !V.ok && V.b.quitte; $('livresModal').classList.remove('show'); if (quitte) quitte(); };
/* une énigme toute seule, hors des livres : celle d'une étape (enigme, game/investigation.js). e : { titre, dit (ce qu'on trouve sur place), kind, q } ; fin : quand elle est résolue ; quitte : si on la referme avant */
export function openEnigme(e, fin, quitte) { V.p = null; openPuzzle({ seule: true, icon: '🔍', title: e.titre, dit: e.dit, kind: e.kind, puzzles: [e.q], fin, quitte }, 0); $('livresModal').classList.add('show'); }
/* pour les essais (tests, debug) : l'énigme ouverte est résolue avec les gestes d'un joueur, et l'on continue */
export function resoudreEnigme() {
  const { b, i } = V, K = PUZZLES[kindOf(b, i)], q = b.puzzles[i]; openPuzzle(b, i);
  if (K.answer) [...String(K.answer(q)), 'OK'].forEach(typeKey); else K.solve(q).forEach(tap); if (V.ok) act('next');
}

function openPuzzle(b, i) { const K = PUZZLES[kindOf(b, i)]; Object.assign(V, { b, i, st: K.start ? K.start(b.puzzles[i], { large: ecranL() > ecranH() }) : null, val: '', msg: '', cls: '', hint: false, ok: false }); render(); $('livresBody').scrollTop = 0; }
/* la première énigme pas encore résolue après la i-ième (ou -1 : le livre est fini) */
const nextOf = (b, i) => { const d = bookDone(b), n = b.puzzles.length; for (let k = 1; k <= n; k++) if (!d.includes((i + k) % n)) return (i + k) % n; return i + 1 < n ? i + 1 : -1; };   /* livre fini : on le feuillette page après page */

function shelf() {
  const cats = [...new Set(BOOKS.map(b => b.cat))];
  return `<p class="maison-note">Choisis un livre : chaque page est un casse-tête à manipuler. Une énigme résolue rapporte 1 💰 la première fois, un livre terminé 3 💰 de plus.</p>${cats.map(c => `<h3 class="livre-cat">${c}</h3><div class="livre-shelf">${BOOKS.filter(b => b.cat === c).map(b => {
    const n = bookDone(b).length, N = b.puzzles.length;
    return `<button class="livre${n === N ? ' fini' : ''}" style="--c:${b.col}" data-book="${b.id}"><i>${b.icon}</i><b>${b.title}</b><small>${n === N ? '★ terminé' : `${n} / ${N}`}</small></button>`; }).join('')}</div>`).join('')}${V.p ? '<p class="livre-btns"><button class="pbtn" data-act="meuble">🛋️ Déplacer ou tourner ce meuble</button></p>' : ''}`;
}
const KEYS = ['1', '2', '3', '4', '5', '⌫', '6', '7', '8', '9', '0', 'OK'];
function page() {
  const { b, i } = V, kind = kindOf(b, i), K = PUZZLES[kind], q = b.puzzles[i], done = bookDone(b);
  return `${b.seule ? `<p class="livre-dit">${typo(b.dit)}</p>` : `<div class="livre-nums">${b.puzzles.map((_, k) => `<button data-go="${k}" class="${k === i ? 'cur' : ''}${done.includes(k) ? ' done' : ''}" aria-label="Énigme ${k + 1}">${done.includes(k) ? '✓' : k + 1}</button>`).join('')}</div>`}
    <p class="livre-ask">${typo(K.ask(q, V.st))}</p><div class="livre-fig k-${kind}${V.ok ? ' win' : ''}">${K.svg(q, V.st)}</div>
    <p class="livre-msg ${V.cls}" role="status">${typo(V.msg)}</p>${V.hint && !V.ok ? `<p class="livre-hint">💡 ${typo(K.hint(q, V.st))}</p>` : ''}
    ${K.answer && !V.ok ? `<div class="livre-num"><span class="livre-val">${V.val || '?'}</span><div class="place-keys">${KEYS.map(k => `<button class="num-key${k === 'OK' ? ' ok' : ''}" data-key="${k}"${k === '⌫' ? ' aria-label="Effacer"' : ''}>${k}</button>`).join('')}</div></div>` : ''}
    <div class="livre-btns">${V.ok ? `<button class="pbtn green" data-act="next">${b.seule ? 'Continuer' : nextOf(b, i) < 0 ? '📚 Retour aux livres' : 'Énigme suivante →'}</button>` : `${V.hint ? '' : '<button class="pbtn" data-act="hint">💡 Indice</button>'}${K.start ? '<button class="pbtn" data-act="reset">↺ Recommencer</button>' : ''}`}</div>`;
}
function render() {
  $('livresTitle').textContent = V.b ? `${V.b.icon} ${V.b.title}` : '📚 Ma bibliothèque'; $('btnLivresBack').style.display = V.b && !V.b.seule ? '' : 'none'; $('livresCoins').textContent = V.b && V.b.seule ? '' : `${coinsLeft()} 💰`;
  $('livresBody').innerHTML = V.b ? page() : shelf(); $('livresBody').classList.toggle('page', !!V.b); $('livresModal').dataset.sorte = V.b ? kindOf(V.b, V.i) : '';
}

function win(msg) {
  const q = V.b.puzzles[V.i], gain = V.b.seule ? 0 : puzzleSolved(V.b, V.i);
  V.ok = true; V.cls = 'good'; V.msg = `✔ ${msg}${q.after ? ' ' + q.after : ''}${gain ? ` +${gain} 💰${gain > 1 ? ' : le livre est terminé !' : ''}` : ''}`; SFX.ok(); renderProgress();
}
function typeKey(k) {
  const K = V.b && PUZZLES[kindOf(V.b, V.i)]; if (!K || V.ok || !K.answer) return;
  if (k === '⌫') V.val = V.val.slice(0, -1);
  else if (k !== 'OK') { if (V.val.length < 3) V.val = V.val === '0' ? k : V.val + k; }
  else if (V.val !== '') { if (+V.val === K.answer(V.b.puzzles[V.i])) win(`${V.val} : c'est ça !`); else { V.msg = `${V.val} : ce n'est pas ça. Regarde encore.`; V.cls = 'bad'; V.val = ''; SFX.warn(); } }
  render();
}
function tap(k) {
  const K = PUZZLES[kindOf(V.b, V.i)]; if (!V.st || V.ok) return;
  const msg = K.tap(V.b.puzzles[V.i], V.st, k);
  if (V.st.done) win(msg); else { V.msg = msg; V.cls = V.st.bad || V.st.fail || V.st.moved ? 'bad' : ''; if (V.cls) SFX.warn(); else SFX.click(); }
  render();
}
function act(a) {
  SFX.click();
  if (a === 'hint') { V.hint = true; if (V.st) V.st.hint = true; }
  else if (a === 'reset') { openPuzzle(V.b, V.i); return; }
  else if (a === 'next' && V.b.seule) { const { fin } = V.b; closeLivres(); fin(); return; }
  else if (a === 'next') { const n = nextOf(V.b, V.i); if (n < 0) V.b = null; else { openPuzzle(V.b, n); return; } }
  else if (a === 'meuble') { closeLivres(); furnitureDlg(V.p); return; }
  render();
}
/* une pièce que l'on fait glisser (les sortes qui ont `glisser`, game/puzzles-tangram.js) : elle suit le doigt, puis on la lâche ; sans bouger, c'est un toucher */
function bindGlisser(corps) {
  let G = null; const ici = e => { const m = G.svg.getScreenCTM(); return [(e.clientX - G.x) / m.a, (e.clientY - G.y) / m.d]; };
  corps.addEventListener('pointerdown', e => {
    const o = e.target.closest('.glisse'), K = o && V.b && PUZZLES[kindOf(V.b, V.i)]; if (!o || G || V.ok || !K.glisser) return;
    e.preventDefault(); G = { o, K, i: +o.dataset.k.slice(1), id: e.pointerId, x: e.clientX, y: e.clientY, svg: o.ownerSVGElement, bouge: false }; corps.setPointerCapture(e.pointerId); o.parentNode.append(o); o.classList.add('tenue');
  });
  corps.addEventListener('pointermove', e => { if (!G || e.pointerId !== G.id) return; if (Math.hypot(e.clientX - G.x, e.clientY - G.y) > 7) G.bouge = true; if (G.bouge) { const [x, y] = ici(e); G.o.setAttribute('transform', `translate(${x} ${y})`); } });
  const lacher = e => { if (!G || e.pointerId !== G.id) return; const { K, i, bouge } = G, [x, y] = ici(e); G = null; tap(e.type === 'pointerup' && bouge ? K.glisser(V.st, i, x, y) : e.type === 'pointerup' ? `t${i}` : K.glisser(V.st, i, 0, 0)); };
  for (const t of ['pointerup', 'pointercancel']) corps.addEventListener(t, lacher);
}

/* au clavier : les chiffres, Entrée, Effacer ; Échap referme le livre, puis la bibliothèque */
export function livresKey(e) {
  if (/^[0-9]$/.test(e.key)) typeKey(e.key); else if (e.key === 'Backspace') typeKey('⌫'); else if (e.key === 'Enter') { e.preventDefault(); if (V.ok) act('next'); else typeKey('OK'); }
  else if (e.key === 'Escape') { if (V.b && !V.b.seule) { V.b = null; render(); } else closeLivres(); }
}

export function bindLivres() {
  bindGlisser($('livresBody'));
  $('livresBody').addEventListener('click', e => {
    const t = e.target.closest('[data-k],[data-go],[data-act],[data-book],[data-key]'); if (!t || t.classList.contains('glisse')) return;
    const d = t.dataset;
    if (d.k !== undefined) tap(d.k); else if (d.key) { SFX.click(); typeKey(d.key); } else if (d.go) { SFX.click(); openPuzzle(V.b, +d.go); } else if (d.act) act(d.act);
    else if (d.book) { SFX.click(); openBook(d.book); }
  });
  $('btnLivresBack').addEventListener('click', () => { SFX.click(); V.b = null; render(); });
  $('btnCloseLivres').addEventListener('click', closeLivres);
}
