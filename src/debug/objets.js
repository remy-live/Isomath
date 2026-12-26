/* L'onglet « Objets » : tout ce qui se trouve dans le monde affiché, à son étage, rangé par sorte ; on va voir chacun d'un clic, ou tous l'un après l'autre.
   La liste vient du monde chargé (W), décor automatique et décor de fête compris : c'est ce que le joueur a vraiment sous les yeux. */
import { CITY_DEFS } from '../cities/index.js';
import { typo } from '../core/util.js';
import { allerVoir, bouton, elt, liberer, rangee, ZONE } from './outils.js';
import { fmtPt } from '../game/coords.js';
import { ficheDe, manipsDe } from '../game/fiche.js';
import { boxes } from '../game/fouille.js';
import { doGadget } from '../game/gadgets.js';
import { SIDE } from '../game/sidequests.js';
import { debugVisit, visitShops } from '../game/visit.js';
import { W } from '../game/world.js';
import { paint } from '../ui/paint.js';

const TOUR = { i: -1, cle: '', cherche: '' };
const VEHICULES = { car: 'voiture', taxi: 'taxi', police: 'voiture de police', sport: 'voiture de sport', van: 'camionnette', icecream: 'camion de glaces', ambulance: 'ambulance', bus: 'bus', truck: 'camion', firetruck: 'camion de pompiers', metro: 'métro', bike: 'vélo', scooter: 'scooter' };
const maj = t => t.charAt(0).toUpperCase() + t.slice(1), qr = (q, r) => ({ q, r: String(r).replace('-', '−').replace('.', ',') });

/* chaque objet : nom, x, y (monde), detail, questions [{ q, r }], faire [[bouton, action]] ; bouge : il se déplace, on le retrouve à l'instant du clic */
function inventaire() {
  const C = W.C, gads = manipsDe(C), M = ficheDe(CITY_DEFS[W.id]).manips.filter(m => m.etage === undefined || m.etage === W.floor), fouille = new Set(boxes()), poi = new Set(C.pois.map(p => p.name));
  const looks = C.looks.filter(l => !fouille.has(l) && !(l.k === 'poi' && poi.has(l.name))), regarde = l => ({ nom: l.name, x: l.x, y: l.y, detail: l.text, questions: l.ask ? [qr(l.ask.q, l.ask.answer)] : [] });
  const gens = [...W.npcs.filter(n => !n.cat).map(n => ({ nom: n.name || 'Un passant', o: n, detail: n.step >= 0 ? `Témoin de l'étape ${n.step + 1}.` : n.text || '' })), ...SIDE.givers.map(g => ({ nom: g.name, o: g, detail: 'Demande un service.' }))];
  const betes = [...W.npcs.filter(n => n.cat).map(n => ({ nom: n.name || 'Un chat', o: n, detail: n.hidden ? 'Caché jusqu\'à son étape.' : '' })), ...W.pets.map(p => ({ nom: p.name || (p.kind ? maj({ dog: 'chien', cat: 'chat', bird: 'oiseau' }[p.kind] || p.kind) : 'Un animal'), o: p, detail: p.deliv ? 'Animal d\'une livraison.' : '' }))];
  return [
    ['Manipulations', gads.map((g, i) => { const m = M[i]; return { nom: m ? m.nom : g.name, x: g.x, y: g.y, vise: g.mark && [g.mark[0], g.mark[1]], detail: `${m && m.combien ? `${m.combien} à ramasser. ` : ''}${g.text || (g.game && m ? maj(m.jeu) + '.' : '')}`, questions: m ? [...m.questions.map(q => qr(q.texte, q.reponse)), ...m.choix.map(c => qr(c.texte, c.bonne))] : [], faire: [[g.verb || 'Essayer', () => doGadget(g)]] }; })],
    ['Lieux', C.pois.map(p => ({ nom: p.name, x: p.x, y: p.y, detail: p.ax === undefined || p.ax === null ? '' : `Repéré par le point ${fmtPt(p.ax, p.ay)}.` }))],
    ['Personnages', gens.map(g => ({ ...g, x: g.o.x, y: g.o.y }))],
    ['Animaux', betes.map(g => ({ ...g, x: g.o.x, y: g.o.y }))],
    ['À regarder', looks.map(regarde)],
    ['À fouiller', [...fouille].map(l => ({ ...regarde(l) }))],
    ['Affiches', (C.posters || []).map(a => ({ nom: a.title, x: a.x, y: a.y, detail: a.text, questions: a.ask ? [qr(a.ask.q, a.ask.good)] : [] }))],
    ['Curiosités', C.spots.map(s => ({ nom: s.title, x: s.x, y: s.y, detail: s.desc }))],
    ['Magasins', visitShops().map(s => ({ nom: s.name, x: s.door ? s.door[0] : s.x, y: s.door ? s.door[1] : s.y, detail: '', faire: [['Entrer', () => debugVisit(s)]] }))],
    ['Passages et portes', [...(C.passages || []).map(d => ({ nom: d.name, x: d.x, y: d.y, detail: `Mène à : ${CITY_DEFS[d.to] ? CITY_DEFS[d.to].label : d.to}.` })), ...(C.doors || []).map(d => ({ nom: d.name, x: d.x, y: d.y, detail: 'Une épreuve.' }))]],
    ['Véhicules', [...W.vehicles.map(v => ({ nom: maj(VEHICULES[v.type] || v.type), o: v, x: v.x, y: v.y, detail: '' })), ...W.boats.map(b => ({ nom: maj(b.type || 'bateau'), o: b, x: b.x, y: b.y, detail: '' }))].filter(v => Number.isFinite(v.x))]
  ].map(([titre, l]) => [titre, l.filter(o => o.nom)]).filter(([, l]) => l.length);
}

const montrer = o => { const q = o.o || o; allerVoir(q.x, q.y, { nom: typo(o.nom), vise: o.vise }); };

export function ongletObjets(corps) {
  const cle = `${W.id}/${W.floor}`; if (TOUR.cle !== cle) Object.assign(TOUR, { cle, i: -1 });
  const groupes = inventaire(), plat = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), tous = groupes.flatMap(([, l]) => l), lignes = [];
  if (!tous.length) { corps.append(elt('p', { className: 'z-note', textContent: 'Rien à regarder ici : ce lieu est fait pour une seule épreuve.' })); return; }
  const titre = elt('b', { className: 'z-tour' }), voir = i => { TOUR.i = (i + tous.length) % tous.length; montrer(tous[TOUR.i]); marquer(); }, marquer = () => { titre.textContent = TOUR.i < 0 ? `${tous.length} objets` : `${TOUR.i + 1} / ${tous.length} : ${typo(tous[TOUR.i].nom)}`; lignes.forEach((d, i) => { d.classList.toggle('ici', i === TOUR.i); if (i === TOUR.i) { d.open = true; d.parentNode.open = true; d.scrollIntoView({ block: 'nearest' }); } }); };
  corps.append(elt('div', { className: 'z-colle' }, rangee(bouton('◀', () => voir(TOUR.i < 0 ? -1 : TOUR.i - 1), { ariaLabel: 'Objet précédent' }), titre, bouton('▶', () => voir(TOUR.i + 1), { ariaLabel: 'Objet suivant' }))));
  const champ = elt('input', { type: 'search', className: 'z-champ', placeholder: 'Chercher un objet dans ce monde', value: TOUR.cherche }); corps.append(champ);
  for (const [nom, l] of groupes) {
    const D = elt('details', { className: 'z-sorte', open: nom === 'Manipulations' || l.length <= 6 }, elt('summary', { textContent: `${nom} (${l.length})` }));
    for (const o of l) {
      const i = lignes.length, d = elt('details', { className: 'z-objet' }, elt('summary', {}, elt('b', { textContent: typo(o.nom) }), elt('small', { textContent: fmtPt(o.x, o.y) })));
      if (o.detail) d.append(elt('p', { innerHTML: paint(typo(o.detail)) }));
      for (const q of o.questions || []) d.append(elt('p', { innerHTML: `${paint(typo(q.q))} <strong class="rep">${paint(typo(q.r))}</strong>` }));
      d.append(rangee(bouton('Aller voir', () => { voir(i); ZONE.montrerJeu(); }, { className: 'z-btn fort' }), ...(o.faire || []).map(([t, f]) => bouton(t, () => { liberer(); voir(i); f(); ZONE.montrerJeu(); }))));
      d.dataset.mots = plat([o.nom, o.detail, ...(o.questions || []).map(q => q.q)].join(' ')); lignes.push(d); D.append(d);
    }
    corps.append(D);
  }
  const filtrer = () => { TOUR.cherche = champ.value; const m = plat(champ.value.trim()); for (const d of lignes) d.hidden = !!m && !d.dataset.mots.includes(m); corps.querySelectorAll('.z-sorte').forEach(D => { const vus = [...D.querySelectorAll('.z-objet')].filter(d => !d.hidden).length; D.hidden = !vus; if (m) D.open = true; }); };
  champ.addEventListener('input', filtrer); if (TOUR.cherche) filtrer(); marquer();
}
