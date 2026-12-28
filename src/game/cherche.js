/* « On cherche ensemble » : l'aide quand le point n'est pas écrit dans l'énoncé (un milieu, un symétrique, un calcul…). Elle ne donne pas la réponse : elle fait chercher.
   Une question à la fois — l'étage s'il y en a, l'abscisse, puis l'ordonnée. Le joueur règle la ligne rouge ou la ligne bleue avec − et +, puis valide. Ce que dit l'énoncé est dessiné, rien de plus.
   Une erreur rappelle la méthode ; après TROP erreurs, on peut voir la réponse : cela coûte une étoile, et le jeu proposera de revoir la notion (game/lecons.js).
   Ce que l'énoncé donne déjà n'est pas demandé : game/bulle.js montre alors les lignes, pour apprendre à les suivre. */
import { clamp, fmtCoord } from '../core/util.js';
import { SFX } from './audio.js';
import { toMath, toWorld } from './coords.js';
import { EXPRESS } from './express.js';
import { proofOf } from './investigation.js';
import { lessonAgain, notionsOf, startLesson } from './lecons.js';
import { S } from './state.js';
import { W } from './world.js';
import { MARKS } from '../render/guide-marks.js';
import { axeY } from '../world/kit.js';

const TROP = 3, PRES = 0.3;   /* PRES : à combien du but on accepte la réponse (sur la Place de l'Étoile, des points tombent entre deux carreaux) */
/* demande : la question ; suite : la même, quand on vient de trouver le nombre d'avant ; lui : la même, quand l'énoncé parle de deux points, l'animal à trouver et l'endroit où l'apporter */
const AXES = {
  z: { mot: 'Étage', demande: 'À quel étage ?', lui: 'L\'animal : à quel étage est-il ?' },
  x: { mot: 'Abscisse', demande: 'Quelle est l\'abscisse ? Règle la ligne rouge.', lui: 'L\'animal : quelle est son abscisse ? Règle la ligne rouge.', suite: 'Et l\'abscisse ?' },
  y: { mot: 'Ordonnée', demande: 'Quelle est l\'ordonnée ? Règle la ligne bleue.', lui: 'L\'animal : quelle est son ordonnée ? Règle la ligne bleue.', suite: 'Et l\'ordonnée ?' }
};
/* key : le point cherché ; step : l'étape ; at : { z, x, y } ; todo : ce qu'il faut trouver, i : où l'on en est ; v : la réponse en cours ; bad : la dernière erreur ; errs : combien, sur cette question ; seen : la réponse a été montrée ; done : on peut y aller */
export const FIND = { key: '', step: '', at: null, todo: [], i: 0, v: 0, bad: null, errs: 0, seen: false, done: true };
export const forgetFind = () => Object.assign(FIND, { key: '', todo: [], done: true });

/* ---------- ce que dit l'énoncé ---------- */
const NB = '([−-]?\\d+(?:,\\d+)?)', val = t => Number(t.replace('−', '-').replace(',', '.'));
const points = text => [...text.matchAll(new RegExp(`\\(\\s*${NB}\\s*;\\s*${NB}\\s*\\)`, 'g'))].map(m => [val(m[1]), val(m[2])]);
const ecrit = (text, mot, v) => { const m = text.match(new RegExp(`${mot}\\s:\\s${NB}(?:\\saussi)?\\s?(?=[.!]|\\n|$)`, 'i')); return !!m && val(m[1]) === v; };
/* ce qu'il faut trouver par soi-même : l'énoncé demande un calcul ou un raisonnement (il contient des nombres), et ne donne ni le point, ni cette coordonnée */
export function toFind(text, [x, y], floor = null) {
  if (!/\d/.test(text)) return [];
  const donne = points(text).some(p => p[0] === x && p[1] === y);
  return [...(floor === null || ecrit(text, AXES.z.mot, floor) || text.includes(`à l'étage ${fmtCoord(floor)},`) ? [] : ['z']), ...(donne || ecrit(text, AXES.x.mot, x) ? [] : ['x']), ...(donne || ecrit(text, AXES.y.mot, y) ? [] : ['y'])];
}
/* les points, la droite et le segment dont parle l'énoncé */
export function donnees(text) {
  const { ox, oy } = W.C.math, [A0, A1] = W.C.land, P = points(text), m = text.match(new RegExp(`droite d'(abscisse|ordonnée) ${NB}`)), k = m && val(m[2]), prims = P.map(p => ['pt', p, `(${fmtCoord(p[0])} ; ${fmtCoord(p[1])})`]);
  if (m) prims.unshift(m[1] === 'abscisse' ? ['axis', [k, A0 - oy], [k, A1 - oy]] : ['axis', [A0 - ox, k], [A1 - ox, k]]);
  if (/milieu/.test(text) && P.length === 2) prims.unshift(['seg', ...P]);
  return prims.length ? { prims, t: 0 } : null;
}

/* ---------- chercher ---------- */
const pas = () => MARKS.unit, bornes = a => (a === 'z' ? [W.floors.min, W.floors.max] : (a === 'x' ? W.C.land : axeY(W.C)).map(v => v - W.C.math[a === 'x' ? 'ox' : 'oy']));
/* la question suivante part de là où est le détective */
function ouvrir() { const a = FIND.todo[FIND.i], m = toMath(W.player.x, W.player.y); Object.assign(FIND, { v: a === 'z' ? W.floor : Math.round(m[a === 'x' ? 0 : 1] / pas()) * pas(), bad: null, errs: 0 }); }
/* commencer, ou continuer : rend vrai tant qu'il reste quelque chose à trouver */
export function finding(step, text, at, floor = null) {
  const key = [step, ...at].join('|');   /* sans l'étage : une fois qu'on y est, on ne recommence pas */
  if (FIND.key !== key) {
    const todo = toFind(text, at, floor); Object.assign(FIND, { key, step, at: { x: at[0], y: at[1], z: floor }, todo, i: 0, seen: false, done: !todo.length });
    if (todo.length) { ouvrir(); S.proof ||= donnees(text); }
  }
  return !FIND.done;
}
export function moveFind(d) { const [lo, hi] = bornes(FIND.todo[FIND.i]), u = FIND.todo[FIND.i] === 'z' ? 1 : pas(); FIND.v = clamp(FIND.v + d * u, lo, hi); FIND.bad = null; }
export function checkFind() {
  const F = FIND, a = F.todo[F.i]; if (Math.abs(F.v - F.at[a]) >= PRES) { F.errs++; F.bad = F.v; SFX.warn(); return; }
  SFX.ok(); F.v = F.at[a]; F.i++; if (F.i >= F.todo.length) { F.done = true; return; } ouvrir();
}
/* « Voir la réponse » : le dessin de la solution, et les nombres */
function reveal(st) { SFX.click(); FIND.seen = true; if (EXPRESS.mode === 'story') lessonAgain(notionsOf(st), FIND.step); const p = proofOf(st); if (p) S.proof = { prims: p, t: 0 }; }

/* Ce que la bulle montre pendant qu'on cherche (ui/guide.js) ; les lignes suivent la réponse en cours, et la vue suit les lignes. g : l'étape (game/bulle.js) */
export function findView(g) {
  const F = FIND, a = F.todo[F.i], A = AXES[a], place = q => (F.seen || !F.todo.includes(q) || F.todo.indexOf(q) < F.i ? F.at[q] : q === a ? F.v : null);
  Object.assign(MARKS, { red: place('x'), blue: place('y'), ring: F.seen ? [F.at.x, F.at.y] : null });
  const p = toMath(W.player.x, W.player.y); S.aim = a === 'z' ? null : toWorld([MARKS.red ?? p[0], MARKS.blue !== null && a === 'y' ? MARKS.blue : p[1]]);
  /* s'entraîner sur la notion : proposé dès la première erreur, dans la grande enquête (ailleurs, on perdrait l'affaire en cours) */
  const notion = EXPRESS.mode === 'story' && notionsOf(g.st)[0], acts = notion && (F.errs || F.seen) ? [{ label: 'S\'entraîner', fn: () => { SFX.click(); startLesson(notion, { key: F.step }); } }] : [];
  if (F.seen) return { aid: F.todo.map(q => `${AXES[q].mot} : ${fmtCoord(F.at[q])}.`).join(' '), btn: 'J\'ai compris', fn: () => { SFX.click(); F.done = true; }, acts };
  if (F.errs >= TROP) acts.push({ label: 'Voir la réponse', fn: () => reveal(g.st) });
  return { aid: F.errs ? `${F.bad === null ? '' : `Non, ce n'est pas ${fmtCoord(F.bad)}. `}${g.hint}` : F.i ? `Oui ! ${F.todo.slice(0, F.i).map(q => `${AXES[q].mot} : ${fmtCoord(F.at[q])}.`).join(' ')} ${A.suite}` : g.st.deliver && !g.carry ? A.lui : A.demande, step: { axis: a, v: fmtCoord(F.v), move: moveFind, ok: checkFind }, acts };
}
