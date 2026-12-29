/* Ce qu'il y a à faire en ce moment, en données : c'est la seule source de l'énoncé et de l'indice, pour la bulle (game/bulle.js) comme pour le brouillon (ui/draft.js).
   goal() rend { key (change quand l'objectif change), title, text (l'énoncé), hint (l'indice, '' s'il n'y en a pas), st (l'étape ou l'affaire, quand il y a un point à trouver), tool (l'outil conseillé),
   btn / fn (le gros bouton, quand le jeu n'attend pas un point), free (on se promène : le gros bouton n'empêche pas de regarder autour), acts (les petits boutons { label, fn }), way (la case d'un chat), recall (l'énoncé, rappelé en petit au-dessus), step (la même pour les deux temps d'une livraison), carry (un animal suit le détective), aller, depart (le premier et le second temps d'un déplacement), sub (une ligne plus petite), dots ([étape, nombre d'étapes, combien sont validées : dans une enquête, on peut alors les revoir (ui/etapes-panel.js)]) } */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
import { advCard, advDirty, advReset, advUndo } from './adventure.js';
import { SFX } from './audio.js';
import { stepCalc, stepClue, stepHint } from './calc.js';
import { DELIV, deliverTo } from './delivery.js';
import { leaveRevisit, revisiting } from './etapes.js';
import { catWay, chronoOn, EXPRESS, expressAnswer, expressReveal, fmtT, newCase } from './express.js';
import { enAtelier, enPerso } from './invente.js';
import { curStep } from './investigation.js';
import { loadCity } from './loader.js';
import { atMaison } from './maison.js';
import { deuxTemps, PARTI } from './mouvement.js';
import { askReplay, maxStars } from './reprise.js';
import { bagItems } from './sacoche.js';
import { isDone, prog, reached, starSum } from './save.js';
import { S } from './state.js';
import { visitCard, visiting } from './visit.js';
import { W } from './world.js';
import { bagUsed, openFigure, openMethod, toggleBag } from '../ui/bag.js';
import { openEtapes } from '../ui/etapes-panel.js';
import { inventeGoal, persoFini } from '../ui/invente-panel.js';
import { maisonGoal } from '../ui/maison-panel.js';

/* Une livraison a deux temps : trouver l'animal, puis l'apporter à quelqu'un. Dès qu'un animal suit le détective, l'objectif devient de l'apporter ; l'énoncé reste au-dessus, en petit, pour vérifier que c'est le bon. */
function carrying(g) {
  if (!DELIV.carried) return g;
  const { to, at } = deliverTo(g.st, g.text), base = { ...g, key: g.key + '>', carry: true };
  return at ? { ...base, recall: g.text, text: `Un animal te suit : est-ce le bon ?\nApporte-le ${to}, ${at}.`, hint: '', tool: '' } : { ...base, recall: `Un animal te suit. Apporte-le ${to}.` };   /* le point où l'apporter est à calculer : l'énoncé reste en grand */
}

/* Un déplacement a deux temps, lui aussi (game/mouvement.js). aller : on va au point de départ, et le mouvement n'est pas encore donné ; depart : on y est, il est donné. */
function moving(g) {
  const d = deuxTemps(g.text); if (!d) return g;
  return PARTI.key === g.key ? { ...g, key: g.key + '>', text: d.suite, depart: d.depart } : { ...g, text: d.aller, hint: '', tool: '', aller: d.depart, st: { ...g.st, at: d.depart, who: null } };
}

/* la grande enquête : l'étape en cours, ou l'enquête résolue */
export const stepKey = (id, n) => id + (n < QUESTS[id].steps.length ? n : 'fin');
function storyGoal() {
  const q = QUESTS[W.id], p = prog(W.id), n = p.step, st = curStep();
  const again = revisiting(), stop = again && { label: p.back < q.steps.length ? `Revenir à l'étape ${p.back + 1}` : 'Arrêter', fn: leaveRevisit };
  if (st) return { key: stepKey(W.id, n), title: `${n + 1}/${q.steps.length} • ${st.title}`, text: stepClue(W.id, n), hint: stepHint(W.id, n), st, tool: st.tool, dots: [n, q.steps.length, reached(p)], acts: [...(again ? [stop] : []), ...stepActs(st)], sub: again ? `Tu refais l'étape ${n + 1}.` : '' };
  const next = CITY_ORDER.find(id => !isDone(id)), got = starSum(p), max = maxStars(W.id);
  return { key: stepKey(W.id, n), title: 'Affaire résolue !', dots: [n, n, n], hint: '', free: true, btn: next && 'Ville suivante', fn: () => { SFX.click(); loadCity(next); },
    text: `${next ? 'Affaire résolue !' : 'Tu as résolu toutes les enquêtes. Bravo, détective !'} Ici, tu as ${got} étoiles sur ${max}.${got < max ? ' Tu peux faire mieux !' : ''}`,
    acts: [{ label: 'Refaire l\'enquête', fn: () => { SFX.click(); askReplay(); } }, { label: 'Le bilan', fn: openEtapes }] };
}
/* ce qui accompagne une étape : l'objet à regarder (une courbe, une horloge, un domino…), la méthode, la sacoche */
function stepActs(st) {
  const calc = stepCalc(W.id, prog(W.id).step), acts = [];
  if (calc && calc.figs.length) acts.push({ label: calc.figs.length > 1 ? 'Les dessins' : 'Le dessin', fn: openFigure });
  if (st.code || calc) acts.push({ label: 'La méthode', fn: openMethod });
  if (bagUsed() && bagItems().length) acts.push({ label: 'La sacoche', fn: toggleBag });
  return acts;
}
/* une affaire express, ou une affaire du défi du jour */
function caseGoal() {
  const c = EXPRESS.cur, d = EXPRESS.daily, dots = d && d.cases.length ? [d.idx, d.cases.length] : null;
  if (!c || !EXPRESS.running) return { key: EXPRESS.mode + W.id + (c ? 'fin' : ''), title: c ? 'Affaire classée !' : 'Affaires express', hint: '', dots, acts: [], btn: d ? '' : 'Affaire suivante', fn: () => { SFX.click(); newCase(); },
    text: c ? 'Bien joué, détective ! Lance l\'affaire suivante quand tu es prêt.' : 'Une énigme courte, à ton niveau.' };
  return { key: EXPRESS.mode + W.id + c.title + c.clue, title: c.title, text: c.clue, hint: c.hint || '', st: c.deliver ? c : curStep(), tool: c.tool, way: catWay(), dots, sub: chronoOn() ? `⏱ ${fmtT(EXPRESS.t)} • 3 ★ en moins de ${fmtT(EXPRESS.par)}` : '',
    btn: c.quiz ? 'Répondre' : '', fn: () => { SFX.click(); expressAnswer(); }, acts: S.classe ? [{ label: 'Révéler', fn: () => { SFX.click(); expressReveal(); } }] : [] };
}
/* l'aventure des nombres */
function advGoal() {
  const v = advCard();
  return { key: 'aventure' + v.i + v.title, title: v.title, text: v.clue, hint: v.hint || '', sub: v.meta, acts: advDirty() ? [...(v.soko ? [{ label: 'Annuler le coup', fn: advUndo }] : []), { label: 'Recommencer', fn: () => { SFX.click(); advReset(); } }] : [] };
}
/* dans un magasin */
const visitGoal = () => { const v = visitCard(); return { key: 'visite' + W.id + v.title, title: v.title, text: v.clue, hint: '', sub: v.meta, acts: [] }; };

function plainGoal() {
  if (EXPRESS.mode === 'aventure') return advGoal();
  if (EXPRESS.mode !== 'story') return caseGoal();
  return visiting() ? visitGoal() : atMaison() ? maisonGoal() : enAtelier() ? inventeGoal() : enPerso() && !curStep() ? persoFini() : storyGoal();
}
export function goal() {
  const g = plainGoal(); return { ...(g.st && g.st.deliver ? carrying(g) : g.st && g.st.at ? moving(g) : g), step: g.key };
}
