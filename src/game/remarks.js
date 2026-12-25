/* Les remarques des testeurs : pendant qu'il joue, un enfant écrit ce qui ne va pas ; chaque remarque garde l'endroit où il était
   (lieu, étape, position du détective, mode). Le rapport est conservé à part de la partie (« Tout effacer » ne le vide pas) et se partage en texte. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { fmtCoord } from '../core/util.js';
import { EXPRESS } from './express.js';
import { curProfile } from './profiles.js';
import { prog } from './save.js';
import { W } from './world.js';

export const VERSION = 'v78';
const KEY = 'isomacro-remarques';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { who: '', list: [] }; } catch (e) { return { who: '', list: [] }; } };
const write = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* stockage indisponible : la remarque reste dans la page jusqu'à sa fermeture */ } };
const R = read();

const MODE = { story: 'Enquête', express: 'Express', daily: 'Défi du jour', aventure: 'Aventure', depart: 'Le départ' };   /* le nom du mode, dans le rapport */
/* où en est le joueur, en une ligne */
export function remarkContext() {
  const C = W.C, P = W.player, q = QUESTS[W.id], p = prog(W.id), st = EXPRESS.mode === 'story' && q ? q.steps[p.step] : null, c = EXPRESS.cur;
  const where = CITY_DEFS[W.id] ? CITY_DEFS[W.id].label : W.id;
  const step = st ? `étape ${p.step + 1}/${q.steps.length} « ${st.title} »` : EXPRESS.mode === 'story' ? 'enquête terminée' : c ? `affaire « ${c.title} »` : '';
  return [where, step, `détective en (${fmtCoord(P.x - C.math.ox)} ; ${fmtCoord(P.y - C.math.oy)})`, `mode ${MODE[EXPRESS.mode] || EXPRESS.mode}`].filter(Boolean).join(', ');
}
export const remarks = () => R.list;
export const remarkWho = () => { const p = curProfile(); return p ? p.name : R.who; };   /* le prénom du joueur en cours, s'il y a des profils */
export function addRemark(text, who) {
  const t = String(text).trim(); if (!t) return false;
  R.who = String(who || '').trim(); R.list.push({ at: Date.now(), who: R.who, ctx: remarkContext(), txt: t }); write(R); return true;
}
export function removeRemark(i) { R.list.splice(i, 1); write(R); }
export function clearRemarks() { R.list.length = 0; write(R); }
const when = ms => { const d = new Date(ms), z = n => String(n).padStart(2, '0'); return `${z(d.getDate())}/${z(d.getMonth() + 1)} ${z(d.getHours())}:${z(d.getMinutes())}`; };
export const remarkLine = r => `[${when(r.at)}]${r.who ? ' ' + r.who : ''} — ${r.ctx} : ${r.txt}`;
/* le rapport entier, en texte à envoyer */
export const remarkReport = () => [`IsoMacro ${VERSION} — rapport de test (${R.list.length} remarque${R.list.length > 1 ? 's' : ''})`, ...R.list.map(remarkLine)].join('\n');
