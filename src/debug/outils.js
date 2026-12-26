/* Les gestes communs à toute la zone de debug : fabriquer des boutons, changer de monde, aller voir un point. */
import { CITY_DEFS, CITY_ORDER, PLACES, QUESTS } from '../cities/index.js';
import { placeOf, toMath, toWorld } from '../game/coords.js';
import { spotsAt } from '../game/delivery.js';
import { goFloor } from '../game/etages.js';
import { TIER_LVL } from '../game/express-cases.js';
import { caseContext, EXPRESS, newCaseFrom, setMode } from '../game/express.js';
import { loadCity } from '../game/loader.js';
import { NAV } from '../game/nav.js';
import { setPlan } from '../game/plan.js';
import { jumpTo } from '../game/save.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { CIRCUITS } from '../kart/circuits.js';
import { KART, sortirGrandPrix } from '../kart/grand-prix.js';
import { closeDlg } from '../ui/dialog.js';
import { renderProgress } from '../ui/hud.js';
import { setPov } from '../ui/input.js';
import { openGrandPrix } from '../ui/kart-panel.js';
import { toast } from '../ui/toast.js';

export const elt = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); Object.assign(e, attrs); kids.forEach(k => { if (k !== null && k !== undefined && k !== '') e.append(k); }); return e; };
export const bouton = (texte, faire, attrs = {}) => elt('button', { type: 'button', className: 'z-btn', textContent: texte, onclick: faire, ...attrs });
export const liste = (options, courant, faire) => { const s = elt('select', { className: 'z-liste' }); options.forEach(([v, t]) => s.append(elt('option', { value: v, textContent: t, selected: String(v) === String(courant) }))); s.onchange = () => faire(s.value); return s; };
export const groupe = (titre, ...kids) => elt('section', { className: 'z-groupe' }, titre && elt('h3', { textContent: titre }), ...kids);
export const rangee = (...kids) => elt('div', { className: 'z-rangee' }, ...kids);
export const case_ = (texte, etat, faire) => elt('label', { className: 'z-case' }, elt('input', { type: 'checkbox', checked: etat, onchange: e => faire(e.target.checked) }), ` ${texte}`);

/* l'ordre des mondes : ceux de la grande enquête, puis les lieux à part (la maison, les clairières, l'Entrepôt…) */
export const mondes = () => [...CITY_ORDER, ...PLACES.map(c => c.id)];

/* où l'on peut aller avec ◀ et ▶ : tous les mondes, puis les cinq circuits du Grand Prix ('circuit:plage') ; et où l'on est */
export const escales = () => [...mondes(), ...CIRCUITS.map(c => `circuit:${c.id}`)];
export const circuitDit = id => (id.startsWith('circuit:') ? CIRCUITS.find(c => c.id === id.slice(8)) : null);
export const escaleIci = () => (KART.on ? `circuit:${KART.C.id}` : W.id);

/* on quitte tout ce qui couvre le monde : la course, l'accueil, une fenêtre, un dialogue */
export function liberer() {
  if (KART.on) sortirGrandPrix();
  document.body.classList.add('started'); document.querySelectorAll('#jeu .modal-backdrop.show').forEach(m => m.classList.remove('show')); closeDlg(true);
}
export function allerMonde(id, floor) { liberer(); const c = circuitDit(id); if (c) { openGrandPrix(c.id); return; } setMode('story'); loadCity(id, { quiet: true, snap: true, floor }); }
/* n = 1 : le monde (ou le circuit) suivant ; −1 : le précédent ; la liste boucle */
export const mondeVoisin = n => { const l = escales(); allerMonde(l[(l.indexOf(escaleIci()) + n + l.length) % l.length]); };

/* poser le détective au plus près d'un point du monde, là où l'on peut se tenir ; la vue le suit. nom : ce qu'on va voir, marqué d'un point vert en vise (où il est, si l'on ne se tient pas dessus) ; pres : la vue s'approche */
export function allerVoir(x, y, { nom = '', pres = true, pile = false, vise = [x, y] } = {}) {
  setPov(false); setPlan(false); let [px, py] = [x, y]; if (!pile && !NAV.free(x, y)) { const c = NAV.nearest(NAV.cell(x, y), 40); if (c >= 0) [px, py] = NAV.pos(c); }
  Object.assign(W.player, { x: px, y: py, z: W.C.zAt(px, py), path: null }); if (Math.hypot(vise[0] - px, vise[1] - py) > 0.05) W.player.yaw = Math.atan2(vise[1] - py, vise[0] - px);
  S.follow = true; S.aim = null; S.cx = S.tCx = px; S.cy = S.tCy = py; if (pres) S.tZoom = Math.max(S.tZoom, 3.4); S.proof = nom ? { prims: [['pt', toMath(...vise), nom]], t: 0 } : null;
}
export const etageDe = st => (st ? (st.deliver ? spotsAt(st).floor : st.floor) : undefined);
/* aller au point qui résout une étape, à son étage */
export function allerReponse(st) {
  const p = st.deliver ? st.deliver.spots[0] : st.at, n = etageDe(st); if (W.floors && n !== undefined && n !== W.floor) goFloor(n, false);
  const [x, y] = toWorld(p); allerVoir(x, y, { nom: placeOf(p) });
}
/* jouer une étape : on recharge le monde, pour que les témoins, les animaux et les objets se remettent en place */
export function jouerEtape(id, k, surPlace = false) {
  liberer(); if (EXPRESS.mode !== 'story') setMode('story'); jumpTo(id, k); const st = QUESTS[id].steps[k]; loadCity(id, { quiet: true, snap: true, floor: etageDe(st) });
  if (surPlace && st && st.at && !st.deliver) allerReponse(st); renderProgress();
}
/* une affaire express d'un modèle et d'un niveau donnés ; faux si le hasard n'a rien trouvé. Les modèles « table » se jouent à Pythagoria, les autres dans une vraie ville (ni mini-ville, trop petite, ni lieu à part) */
export function lancerModele(m, niveau) {
  liberer(); if (!!m.table !== !!W.C.table || CITY_DEFS[W.id].mini || CITY_DEFS[W.id].place || EXPRESS.mode === 'aventure') { setMode('story'); loadCity(m.table ? 'pytha' : 'grid', { quiet: true }); }
  const n = m.tier.includes(niveau) ? niveau : m.tier[0], c = m.make(caseContext(), n); if (!c) { toast('Pas de configuration trouvée pour ce modèle ici : réessaie.', 'warn'); return false; }
  newCaseFrom({ ...c, id: m.id, tier: n, lvl: TIER_LVL[n] }); return true;
}
export const numeroDe = id => { const c = circuitDit(id); if (c) return `Grand Prix ${CIRCUITS.indexOf(c) + 1} / ${CIRCUITS.length}`; const i = CITY_ORDER.indexOf(id); return i < 0 ? 'hors enquête' : `${i + 1} / ${CITY_ORDER.length}`; };

/* La zone elle-même (debug/zone.js) : ce que les onglets lui demandent ; large : sa largeur à côté du jeu ; pleine : elle prend toute la fenêtre */
export const ZONE = { on: false, onglet: 'enquete', reponses: true, repliee: false, large: 440, pleine: false, rendre: () => {}, montrerJeu: () => {} };
