/* Épreuve chronométrée : une rafale de calculs courts pendant un temps donné. Le compte à rebours s'affiche dans le bandeau du dialogue ;
   chaque bonne réponse amène aussitôt la question suivante. À zéro (ou si l'on ferme), l'épreuve s'arrête et rend le nombre de bonnes réponses.
   Sert aux chapitres d'aventure dont une étape porte `chrono: { seconds, goal, make(k) → { text, answer, hint } }` (game/adventure.js). */
import { $ } from '../core/dom.js';
import { SFX } from './audio.js';
import { S } from './state.js';
import { closeDlg, nextDlg, openDlg } from '../ui/dialog.js';

export const CHRONO = { cur: null };   /* { title, seconds, goal, make, end, left, good, k, done } pendant une épreuve ; end : l'heure réelle de la fin (ms) */

const banner = c => `⏱ ${Math.max(0, Math.ceil(c.left))} s • ${c.good}/${c.goal} • ${c.title}`;

export function runChrono(o, done) {
  CHRONO.cur = { ...o, end: performance.now() + o.seconds * 1000, left: o.seconds, good: 0, k: 0, done };
  ask();
}

function ask() {
  const c = CHRONO.cur, q = c.make(c.k++); let ok = false;
  openDlg([{ who: banner(c), text: q.text, num: { answer: q.answer, hint: q.hint || 'Pas tout à fait : recompte calmement.', onGood: () => {
    ok = true; c.good++; SFX.ok();
    const d = S.dlg; setTimeout(() => { if (S.dlg === d && d.solved) nextDlg(); }, 450);   /* la suite arrive toute seule */
    return 0;
  } } }], () => { if (CHRONO.cur !== c) return; if (ok && c.left > 0) ask(); else finish(); });
}

function finish() { const c = CHRONO.cur; if (!c) return; CHRONO.cur = null; c.done(c.good); }

/* à chaque image : le temps qui reste se lit sur l'horloge réelle (un jeu qui rame ne donne pas de temps en plus) */
export function tickChrono() {
  const c = CHRONO.cur; if (!c) return;
  if (!S.dlg) { finish(); return; }   /* dialogue fermé (« Plus tard ») : l'épreuve s'arrête là */
  c.left = (c.end - performance.now()) / 1000;
  const b = banner(c); if ($('dlgWho').textContent !== b) $('dlgWho').textContent = b;
  if (c.left <= 0) { closeDlg(true); finish(); }
}
