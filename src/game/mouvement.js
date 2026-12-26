/* « Pars du point (9 ; 4). Abscisse : 5 de plus. Ordonnée : la même. » : donné d'un bloc, un enfant ne sait pas par où commencer. On le donne donc en deux temps :
   d'abord aller au point de départ ; une fois qu'on y est, et seulement alors, le mouvement (le départ reste marqué au sol, et rappelé dans l'énoncé).
   Le texte des étapes (cities/) et des leçons (game/lecons.js) garde sa forme d'origine : c'est ici qu'il est coupé en deux, pour la bulle (game/objectif.js) et pour les leçons (game/ile.js). */
import { toWorld } from './coords.js';
import { GAD } from './gadgets.js';
import { NAV } from './nav.js';
import { W } from './world.js';

const PARS = /^(.*?)Pars (du |de la |de l'|de )([^(.]*)\(([−-]?\d+(?:,\d+)?) ; ([−-]?\d+(?:,\d+)?)\)\. +(.+)$/, GENS = /majordome|cuisinière/, val = t => Number(t.replace('−', '-').replace(',', '.'));
/* « du croisement » : on va « au croisement » ; « du majordome » : on va « voir le majordome » */
const vers = (de, nom) => (!nom.trim() ? 'au point ' : GENS.test(nom) ? `voir ${{ 'du ': 'le ', 'de la ': 'la ', 'de l\'': 'l\'' }[de]}${nom}` : `${{ 'du ': 'au ', 'de la ': 'à la ', 'de l\'': 'à l\'' }[de]}${nom}`);

/* { depart : [x, y], aller : la phrase du premier temps, suite : celle du second }, ou null si l'énoncé ne dit pas d'où partir */
export function deuxTemps(texte) {
  const m = texte.match(PARS); if (!m) return null; const p = `(${m[4]} ; ${m[5]})`;
  return { depart: [val(m[4]), val(m[5])], aller: `Va d'abord ${vers(m[2], m[3])}${p}.`, suite: `Départ : ${p}. ${m[1]}${m[6]}` };
}

/* key : l'étape dont le départ est atteint ; pose : depuis combien de temps il s'y tient (passer dessus ne suffit pas) ; lieu, r : le départ demandé, et à quelle distance on y est */
export const PARTI = { key: '', pose: 0, lieu: '', r: 0 };
/* Le détective est-il au départ ? Là où l'on ne peut pas se tenir (une fontaine, la mairie), aussi près que l'on peut aller à pied ; quand quelqu'un y est déjà, juste à côté. */
export function auDepart(p) {
  const [x, y] = toWorld(p), P = W.player, lieu = [W.id, ...p].join(); if (P.path || GAD.ride) return false;
  if (PARTI.lieu !== lieu) { const c = NAV.path(P.x, P.y, x, y), [u, v] = c && c.length ? c[c.length - 1] : [x, y]; Object.assign(PARTI, { lieu, r: 0.35 + Math.hypot(u - x, v - y) }); }
  return Math.hypot(P.x - x, P.y - y) < (W.npcs.some(n => !n.hidden && Math.hypot(n.x - x, n.y - y) < 0.4) ? Math.max(0.8, PARTI.r) : PARTI.r);
}
