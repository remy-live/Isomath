/* Chercher un monde ou un circuit du Grand Prix : par son nom, le titre de l'enquête, le niveau, une notion, une étape, ou un objet qui s'y trouve.
   Les noms, titres et étapes se lisent tout de suite ; les objets demandent de construire chaque monde : ils arrivent peu à peu, un monde à la fois, sans bloquer la page. */
import { CITY_DEFS, floorsOf, QUESTS } from '../cities/index.js';
import { typo } from '../core/util.js';
import { circuitDit, elt, escales, mondes, numeroDe } from './outils.js';
import { LECONS, notionsOf } from '../game/lecons.js';

const plat = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/’/g, '\'').toLowerCase();
const INDEX = new Map(), OBJETS = new Map(); let suite = 0;

function entree(id) {
  const k = circuitDit(id); if (k && !INDEX.has(id)) INDEX.set(id, [k.nom, 'Grand Prix des nombres', 'course de karts, circuit', k.mot].map(t => ['', [[t, plat(t)]]]));
  if (!INDEX.has(id)) {
    const c = CITY_DEFS[id], q = QUESTS[id], e = q.steps;
    INDEX.set(id, [['', [c.label]], ['', [q.title || '']], ['niveau', [...new Set(e.map(s => s.lvl))]], ['notion', [...new Set(e.flatMap(s => notionsOf(s).map(n => LECONS[n].name)))]], ['étape', e.map(s => s.title)], ['', [id, c.meta || '']], ['énoncé', e.map(s => s.clue)]].map(([quoi, l]) => [quoi, l.map(t => [t, plat(t)])]));
  }
  return INDEX.get(id);
}
function objetsDe(id) {
  if (!OBJETS.has(id)) { const c = CITY_DEFS[id], noms = new Set(); for (const n of floorsOf(c)) { const C = c.build(n); for (const o of [...C.gadgets, ...C.looks, ...C.pois]) if (o.name) noms.add(o.name); } OBJETS.set(id, [...noms].map(t => [t, plat(t)])); }
  return OBJETS.get(id);
}
/* construit la suite de l'index des objets ; dire() à chaque monde de plus */
export function indexer(dire) { clearTimeout(suite); const id = mondes().find(m => !OBJETS.has(m)); if (!id) return; objetsDe(id); dire(); suite = setTimeout(() => indexer(dire), 0); }
export const arreterIndex = () => clearTimeout(suite);
export const indexFini = () => OBJETS.size / mondes().length;

/* les mondes qui répondent à la demande, les plus justes d'abord ; pourquoi : ce qui a été trouvé */
export function chercher(demande) {
  const mots = plat(demande).split(/\s+/).filter(Boolean); if (!mots.length) return escales().map(id => ({ id, pourquoi: '' })); const num = /^\d+$/.test(demande.trim()) ? Number(demande) : 0;
  return escales().map(id => {
    if (num) return numeroDe(id).split(' /')[0] === String(num) ? { id, note: 0, pourquoi: '' } : null;
    const champs = [...entree(id), ['objet', OBJETS.get(id) || []]];
    for (const [note, [quoi, l]] of champs.entries()) { const t = l.find(([, p]) => mots.every(m => p.includes(m))); if (t) return { id, note: note + (t[1].startsWith(mots[0]) ? 0 : 0.4), pourquoi: quoi ? `${quoi} : ${t[0]}` : '' }; }
    const tout = champs.flatMap(([, l]) => l.map(([, p]) => p)).join(' '); return mots.length > 1 && mots.every(m => tout.includes(m)) ? { id, note: 9, pourquoi: '' } : null;
  }).filter(Boolean).sort((a, b) => a.note - b.note);
}

export const ligneMonde = ({ id, pourquoi }, actuel, choisir) => {
  const k = circuitDit(id), c = k ? { label: k.nom, meta: `Grand Prix : ${k.mot}` } : CITY_DEFS[id], q = k ? { steps: [] } : QUESTS[id], b = elt('button', { type: 'button', className: `z-monde${id === actuel ? ' ici' : ''}`, onclick: () => choisir(id) },
    elt('span', { className: 'z-num', textContent: k ? 'GP' : numeroDe(id).split(' /')[0].replace('hors enquête', '•') }), elt('span', { className: 'z-nom' }, elt('b', { textContent: typo(c.label) }), elt('small', { textContent: pourquoi || q.title || typo(c.meta || '') })), elt('span', { className: 'z-niv', textContent: [...new Set(q.steps.map(s => s.lvl))].sort().reverse().join(' ') })); b.dataset.id = id; return b;
};
