/* L'onglet « Grand Prix » : les dix circuits, la poursuite et les trois du garage, chacun avec son tracé et ses raccourcis (partir, dernier tour ou explication, arrivée), et des calculs tirés comme aux portes de la course. */
import { typo } from '../core/util.js';
import { bouton, elt, groupe, liberer, liste, rangee, ZONE } from './outils.js';
import { saveGame } from '../game/save.js';
import { NIVEAUX, tirerCalcul } from '../kart/calculs.js';
import { CIRCUITS } from '../kart/circuits.js';
import { KART, kartSave } from '../kart/grand-prix.js';
import { dessinCircuit, essayerGrandPrix, openGrandPrix } from '../ui/kart-panel.js';
import { paint } from '../ui/paint.js';

const EXEMPLES = 8, PRIX = { niveau: '', calculs: [] };
const tirer = () => { const deja = new Set(); PRIX.niveau = kartSave().niveau; PRIX.calculs = Array.from({ length: EXEMPLES }, () => tirerCalcul(PRIX.niveau, Math.random, deja)); };

export function ongletPrix(corps) {
  const ici = KART.on ? KART.C.id : null;
  const essai = (id, quoi) => () => { liberer(); essayerGrandPrix(id, quoi); ZONE.montrerJeu(); };
  corps.append(groupe('Le Grand Prix des nombres', elt('p', { className: 'z-note', textContent: 'Une course de karts : à chaque porte, un calcul et trois à cinq réponses. Ici, tous les circuits sont ouverts ; au garage, quatre calculs tirés au hasard si aucun n\'est à réparer.' }),
    rangee(bouton(ici ? 'Retour au choix du circuit' : 'Ouvrir le Grand Prix', () => { liberer(); openGrandPrix(ici); ZONE.montrerJeu(); }, { className: 'z-btn fort' }), ici ? bouton('Quitter le Grand Prix', () => { liberer(); ZONE.rendre(); }) : null, bouton('Voir la révision', essai(ici || CIRCUITS[0].id, 'erreurs'), { title: 'Une course finie avec trois calculs ratés' }))));
  corps.append(elt('div', { className: 'z-circuits' }, ...CIRCUITS.map((C, i) => elt('div', { className: `z-circuit${ici === C.id ? ' ici' : ''}` }, elt('span', { className: 'z-trace', innerHTML: dessinCircuit(C).svg }),
    elt('div', {}, elt('b', { textContent: `${C.garage ? 'Garage' : C.poursuite ? 'Poursuite' : i + 1}. ${typo(C.nom)}` }), elt('small', { textContent: typo(C.mot) }), rangee(bouton('Partir', essai(C.id, 'depart'), { className: 'z-btn fort' }), C.garage ? bouton('Erreur', essai(C.id, 'lecon'), { title: 'L\'explication après une mauvaise réponse' }) : bouton(C.poursuite ? 'Presque pris' : 'Dernier tour', essai(C.id, 'tour')), bouton('Arrivée', essai(C.id, 'podium'))))))));
  if (PRIX.niveau !== kartSave().niveau) tirer();
  corps.append(groupe('Les calculs', rangee(liste(NIVEAUX, PRIX.niveau, v => { kartSave().niveau = v; saveGame(); ZONE.rendre(); }), bouton('D\'autres calculs', () => { tirer(); ZONE.rendre(); })),
    elt('ul', { className: 'z-calculs' }, ...PRIX.calculs.map(q => elt('li', { innerHTML: `${paint(typo(q.t))} ${q.choix.map((c, k) => (k === q.ok ? `<strong class="rep">${c}</strong>` : c)).join(' ; ')}` })))));
}
