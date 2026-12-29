/* Tout ce qui se trouve dans le monde affiché, à son étage, rangé par sorte, avec de quoi le montrer seul en 3D (debug/galerie.js).
   La liste vient du monde chargé (W), décor automatique et décor de fête compris : c'est ce que le joueur a vraiment sous les yeux. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { modeleBateau, modeleBete, modeleGens, modeleObjet, modeleVehicule } from './vues3d.js';
import { fmtPt, toWorld } from '../game/coords.js';
import { cabineSeule } from '../game/etages.js';
import { ficheDe, manipsDe } from '../game/fiche.js';
import { boxes } from '../game/fouille.js';
import { doGadget } from '../game/gadgets.js';
import { SIDE } from '../game/sidequests.js';
import { traceSeule } from '../game/traces.js';
import { debugVisit, visitShops } from '../game/visit.js';
import { W } from '../game/world.js';
import { NAMES } from '../world/kit.js';

export const VEHICULES = { car: 'voiture', taxi: 'taxi', police: 'voiture de police', sport: 'voiture de sport', van: 'camionnette', icecream: 'camion de glaces', ambulance: 'ambulance', bus: 'bus', truck: 'camion', firetruck: 'camion de pompiers', metro: 'métro', bike: 'vélo', scooter: 'scooter' };
export const BATEAUX = { peniche: 'péniche', mouche: 'bateau-mouche', vedette: 'vedette', barque: 'barque' };
const PASSANTS = { shopper: 'Passant avec ses courses', dogwalker: 'Passant qui promène son chien', kid: 'Enfant', umbrella: 'Passant au parapluie', elder: 'Passant âgé', phone: 'Passant au téléphone', tourist: 'Touriste', jogger: 'Joggeur' }, BETES = { dog: 'chien', cat: 'chat', bird: 'oiseau' };
export const maj = t => t.charAt(0).toUpperCase() + t.slice(1);
const qr = (q, r) => ({ q, r: String(r).replace('-', '−').replace('.', ',') });

/* chaque objet : nom, x, y (monde), modele() (vues3d.js), detail, questions [{ q, r }], faire [[bouton, action]] ; o : il se déplace, on le retrouve à l'instant du clic ; vise : là où il est, si l'on ne se tient pas dessus */
export function inventaire() {
  const C = W.C, gads = manipsDe(C), M = ficheDe(CITY_DEFS[W.id]).manips.filter(m => m.etage === undefined || m.etage === W.floor), fouille = new Set(boxes()), poi = new Set(C.pois.map(p => p.name));
  const decor = (o, sorte = 'machine', [x, y] = o.vise || [o.x, o.y]) => ({ ...o, modele: () => modeleObjet(x, y, sorte) }), vivant = (nom, o, modele, detail = '') => ({ nom, o, x: o.x, y: o.y, detail, modele: () => modele(o) });
  const looks = C.looks.filter(l => !fouille.has(l) && l.k !== 'parasite' && !(l.k === 'poi' && poi.has(l.name))), repere = l => C.pois.find(p => p.name === l.name),   /* le même objet, repéré par son milieu : on le regarde depuis son bord */
    regarde = l => { const p = repere(l); return decor({ nom: l.name, x: l.x, y: l.y, vise: p && [p.x, p.y], detail: l.text, questions: l.ask ? [qr(l.ask.q, l.ask.answer)] : [] }, p ? 'batiment' : NAMES[l.k] || l.poster ? 'seul' : 'machine'); };   /* NAMES : les objets de rue, d'un seul morceau (world/kit.js) */
  const trace = (nom, x, y, detail, quoi) => ({ nom, x, y, detail, modele: () => traceSeule(quoi) }), etapes = QUESTS[W.id].steps.map((s, i) => [s, i]).filter(([s]) => s.trace && s.at && (s.floor === undefined || s.floor === W.floor)), cabine = p => W.floors && Math.hypot(p.x - C.math.ox - (W.floors.cab[0] + W.floors.cab[2]) / 2, p.y - C.math.oy - (W.floors.cab[1] + W.floors.cab[3]) / 2) < 0.2;
  return [
    ['Manipulations', gads.map((g, i) => { const m = M[i]; return decor({ nom: m ? m.nom : g.name, x: g.x, y: g.y, vise: g.mark && [g.mark[0], g.mark[1]], detail: `${m && m.combien ? `${m.combien} à ramasser. ` : ''}${g.text || (g.game && m ? maj(m.jeu) + '.' : '')}`, questions: m ? [...m.questions.map(q => qr(q.texte, q.reponse)), ...m.choix.map(c => qr(c.texte, c.bonne))] : [], faire: [[g.verb || 'Essayer', () => doGadget(g)]] }); })],
    ['Personnages', [...W.npcs.filter(n => !n.cat).map(n => vivant(n.name || 'Un passant', n, modeleGens, n.step >= 0 ? `Témoin de l'étape ${n.step + 1}.` : n.text || '')), ...SIDE.givers.map(g => vivant(g.name, g, modeleGens, 'Demande un service.'))]],
    ['Animaux', [...W.npcs.filter(n => n.cat).map(n => vivant(n.name || 'Un chat', n, modeleBete, n.hidden ? 'Caché jusqu\'à son étape.' : '')), ...W.pets.map(p => vivant(p.name || (p.kind ? maj(BETES[p.kind] || p.kind) : 'Un animal'), p, modeleBete, p.deliv ? 'Animal d\'une livraison.' : ''))]],
    ['Passants', W.walkers.map(w => vivant(PASSANTS[w.role] || 'Passant', w, modeleGens))],
    ['Lieux', C.pois.map(p => decor({ nom: p.name, x: p.x, y: p.y, detail: p.ax === undefined || p.ax === null ? '' : `Repéré par le point ${fmtPt(p.ax, p.ay)}.` }, 'batiment')).map((o, i) => (cabine(C.pois[i]) ? { ...o, modele: cabineSeule } : o))],
    ['À regarder', looks.map(regarde)],
    ['Traces au sol', [...etapes.map(([s, i]) => trace(`Étape ${i + 1} : ${s.title}`, ...toWorld(s.at), s.found || '', s.trace)), ...(C.decoys || []).map(d => { const l = C.looks.find(q => q.k === 'parasite' && q.x === d.x && q.y === d.y); return trace(l.name, d.x, d.y, l.text, d.trace); })]],
    ['À fouiller', [...fouille].map(regarde)],
    ['Affiches', (C.posters || []).map(a => decor({ nom: a.title, x: a.x, y: a.y, detail: a.text, questions: a.ask ? [qr(a.ask.q, a.ask.good)] : [] }))],
    ['Curiosités', C.spots.map(s => decor({ nom: s.title, x: s.x, y: s.y, detail: s.desc }, 'batiment'))],
    ['Magasins', visitShops().map(s => decor({ nom: s.name, x: s.door ? s.door[0] : s.x, y: s.door ? s.door[1] : s.y, detail: '', faire: [['Entrer', () => debugVisit(s)]] }, 'batiment', [s.x, s.y]))],
    ['Passages et portes', [...(C.passages || []).map(d => decor({ nom: d.name, x: d.x, y: d.y, detail: `Mène à : ${CITY_DEFS[d.to] ? CITY_DEFS[d.to].label : d.to}.` })), ...(C.doors || []).map(d => decor({ nom: d.name, x: d.x, y: d.y, detail: 'Une épreuve.' }))]],
    ['Véhicules', [...W.vehicles.map(v => vivant(maj(VEHICULES[v.type] || v.type), v, modeleVehicule)), ...W.boats.map(b => vivant(maj(BATEAUX[b.type] || 'bateau'), b, modeleBateau))].filter(v => Number.isFinite(v.x))]
  ].map(([titre, l]) => [titre, l.filter(o => o.nom)]).filter(([, l]) => l.length);
}
