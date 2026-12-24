/* L'interface simple de la grande enquête : une phrase en bas, « Aide-moi », et un gros bouton. Les textes courts d'une étape sont dans son champ
   simple : { clue, hint, found, quiz } (à défaut, ses textes habituels).
   L'aide vient en deux temps : un indice, puis l'accompagnement pas à pas (la ligne rouge, puis la bleue). Si l'on cherche longtemps ou qu'on se trompe
   deux fois, c'est le jeu qui la propose. */
import { SFX } from './audio.js';
import { CFG } from './config.js';
import { toMath, toWorld } from './coords.js';
import { calmTown, startDepart } from './depart.js';
import { curStep, doAction, findInteract } from './investigation.js';
import { loadCity } from './loader.js';
import { prog } from './save.js';
import { S } from './state.js';
import { W } from './world.js';
import { clearMarks, MARKS } from '../render/guide-marks.js';
import { guideHand, guideHide, guideSay } from '../ui/guide.js';

export const SIMPLE = { on: false, step: -1, t: 0, errs: 0, help: 0, offer: false, note: '', from: null };
const SLOW = 40, DEMO = 3;   /* SLOW : secondes de recherche avant de proposer de l'aide ; DEMO : étapes jouables dans la maquette */

export function startSimple(id = 'village') {
  document.body.classList.add('guided', 'simple'); SIMPLE.on = true;
  const p = prog(id); Object.assign(p, { step: 0, fails: 0, stars: [], intro: true });
  S.calm = true; loadCity(id, { quiet: true }); calmTown(); MARKS.me = true; enterStage();
}
export function stopSimple() { SIMPLE.on = false; document.body.classList.remove('guided', 'simple'); clearMarks(); MARKS.me = false; S.showLabels = true; S.calm = false; guideHide(); }

const short = st => st.simple || { clue: st.clue, hint: st.hint, found: st.found, quiz: st.quiz };
function enterStage() { Object.assign(SIMPLE, { step: prog(W.id).step, t: 0, errs: 0, help: 0, offer: false, note: '', from: [W.player.x, W.player.y] }); clearMarks(); guideHand(null); S.proof = null; }

/* Accompagner : d'abord l'abscisse, puis l'ordonnée ; la main montre où toucher */
function lead(st) {
  const m = toMath(W.player.x, W.player.y), [a, b] = st.at, okX = Math.abs(m[0] - a) < 0.35;
  if (!okX) { Object.assign(MARKS, { red: a, blue: null, ring: [a, Math.round(m[1])] }); return `D'abord, marche jusqu'au ${a} rouge.`; }
  Object.assign(MARKS, { red: a, blue: b, ring: st.at });
  return Math.abs(m[1] - b) < 0.35 ? 'Tu y es !' : `Puis marche jusqu'au ${b} bleu.`;
}

const ask = () => { SFX.click(); SIMPLE.offer = false; SIMPLE.note = ''; SIMPLE.t = 0; SIMPLE.help = Math.min(2, SIMPLE.help + 1); };
const accept = () => { ask(); SIMPLE.help = 2; };
const decline = () => { SFX.click(); SIMPLE.offer = false; SIMPLE.t = 0; SIMPLE.errs = 0; };

/* Le gros bouton : parler ou fouiller. Se tromper ne coûte rien : on dit où l'on est, et l'on continue. */
function act() {
  if (findInteract().kind === 'solve') { guideHide(); clearMarks(); doAction(); return; }
  SFX.warn(); SIMPLE.errs++; const m = toMath(W.player.x, W.player.y).map(Math.round);
  SIMPLE.note = `Rien ici. Tu es en (${m[0]} ; ${m[1]}).`; SIMPLE.from = [W.player.x, W.player.y]; if (SIMPLE.errs >= 2) SIMPLE.offer = true;
}

export function tickSimple(dt) {
  if (!SIMPLE.on || S.dlg) return;
  const P = W.player, st = curStep(), n = prog(W.id).step;
  if (n !== SIMPLE.step) enterStage();
  if (CFG.depart && n >= DEMO) { guideSay({ text: 'C\'est la fin de la maquette. Merci d\'avoir joué !', btn: 'Recommencer', fn: () => { stopSimple(); startDepart(); }, ok: true }); return; }
  if (!st) return;
  SIMPLE.t += dt; if (SIMPLE.t > SLOW && SIMPLE.help < 2) SIMPLE.offer = true;
  if (SIMPLE.offer) { guideSay({ text: 'Tu veux qu\'on cherche ensemble ?', btn: 'Oui, montre-moi', fn: accept, alt: 'Non merci', altFn: decline }); return; }
  const T = short(st), moved = Math.hypot(P.x - SIMPLE.from[0], P.y - SIMPLE.from[1]) > 0.4; if (moved) SIMPLE.note = '';
  const text = SIMPLE.help === 2 ? lead(st) : SIMPLE.note || (SIMPLE.help ? T.hint : T.clue), here = !P.path && moved, w = toWorld(st.at);
  const good = SIMPLE.help === 2 && Math.hypot(P.x - w[0], P.y - w[1]) < 0.5;
  guideSay({ text, btn: here || good ? (st.who ? 'Parler' : 'Fouiller') : '', fn: act, alt: SIMPLE.help < 2 ? (SIMPLE.help ? 'Montre-moi' : 'Aide-moi') : '', altFn: ask });
}

/* les textes d'une étape, selon l'interface */
export const stepText = st => (SIMPLE.on ? { ...st, ...short(st), quiz: short(st).quiz } : st);
