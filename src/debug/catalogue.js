/* Tout ce que le jeu sait montrer, hors d'un monde : les gens, les animaux, les véhicules, les objets de décor, les meubles et les trophées, rangés par sorte (debug/galerie.js).
   Un nouveau personnage, un nouvel objet de décor s'ajoute dans son propre fichier ; il apparaît ici de lui-même, sous son nom si on le lui donne plus bas. */
import { CITIES } from '../cities/index.js';
import { mulberry32 } from '../core/util.js';
import { BATEAUX, maj, VEHICULES } from './objets.js';
import { modeleBateau, modeleBete, modeleGens, modeleParts, modeleVehicule } from './vues3d.js';
import { ANIMALS } from '../game/animals.js';
import { LOOKS, OUTFITS } from '../game/characters.js';
import { FURNITURE } from '../game/furniture.js';
import { POSTERS } from '../game/posters.js';
import { SUSPECTS } from '../game/suspects.js';
import { TROPHIES } from '../game/trophies.js';
import { RIVAUX, STYLES } from '../kart/bolides.js';
import { boatSpec, vehicleSpec } from '../render/actors.js';
import { bolideSeul, modeleNomme } from '../ui/vitrine.js';
import { NAMES, newCity, PROP } from '../world/kit.js';
import { MEUBLES } from '../world/lieu.js';

/* les gens qu'aucune étape ne nomme, et le petit mobilier des lieux */
const GENS = { grandpere: 'Un grand-père', surveillant: 'Un surveillant', jongleur: 'Un jongleur', liftier: 'Un liftier', neoA: 'Une habitante de Néopolis', neoB: 'Un habitant de Néopolis', neoC: 'Un habitant de Néopolis', neoD: 'Une habitante de Néopolis' };
const PETITS = { rocher: 'Rocher', buisson: 'Buisson', souche: 'Souche', tronc: 'Tronc couché', ballot: 'Botte de paille', futs: 'Fûts', pneus: 'Pneus', tas: 'Tas de sable', tubes: 'Tubes', touret: 'Touret de câble', chateau: 'Château de sable', bonhomme: 'Bonhomme de neige', cactus: 'Cactus', fougere: 'Fougère', termitiere: 'Termitière', plante: 'Plante en pot', ficus: 'Ficus', tabouret: 'Tabouret', poubelle: 'Corbeille', fauteuil: 'Fauteuil', lampadaire: 'Lampadaire de salon', ballon: 'Ballons', plot: 'Plots', conserves: 'Boîtes de conserve', bonbonne: 'Bonbonnes', jarre: 'Jarre', bouee: 'Bouée de sauvetage', projecteur: 'Projecteur', massif: 'Massif de fleurs' };
/* ce qu'il faut donner aux objets de rue qui en demandent plus que leur place (world/kit.js, PROP) ; nom : celui qu'ils n'ont pas dans NAMES */
const RUE = { beach: { args: [0, 0, '#f97316'] }, morris: { nom: 'Colonne d\'affiches', args: [POSTERS.slice(0, 3)] }, board: { nom: 'Panneau d\'affichage', args: [0, POSTERS[0]] }, wallPoster: { nom: 'Affiche', args: [0.5, 0, POSTERS[1]] }, bikes: { args: [0, ['#dc2626', '#2563eb', '#16a34a']] }, planter: { args: [0, '#f472b6'] }, car: { nom: 'Voiture garée', args: [0, '#2563eb'] }, mailbox: { args: [0] }, buoy: { args: ['#f97316'] } };

const memo = new Map(), une = (cle, f) => { if (!memo.has(cle)) memo.set(cle, f()); return memo.get(cle); };   /* un véhicule se fabrique une fois */
const deRue = k => { const C = newCity('vue', 8); PROP[k](C, 0, 0, ...((RUE[k] || {}).args || [])); return modeleParts(C.parts); };

/* où l'on rencontre chacun : { boulangere: { nom, ou: ['Le Hameau', …] } } */
const rencontres = () => une('gens', () => { const R = {}; for (const c of CITIES) for (const s of c.quest.steps) if (s.who && s.who.look) { const r = R[s.who.look] ||= { nom: s.who.name, ou: [] }; if (!r.ou.includes(c.label)) r.ou.push(c.label); } return R; });

export function catalogue() {
  const R = rencontres(), sc = 1;
  return [
    ['Personnages', Object.entries(LOOKS).map(([k, look]) => ({ nom: GENS[k] || (R[k] ? R[k].nom : maj(k)), detail: R[k] ? `Témoin : ${R[k].ou.join(', ')}.` : '', modele: () => modeleGens({ look, sc }) }))],
    ['Tenues du détective', OUTFITS.map(o => ({ nom: o.label.replace(/^\P{L}+/u, ''), detail: '', modele: () => modeleGens({ look: o.look, sc }) }))],
    ['Animaux de la maison', ANIMALS.map(a => ({ nom: a.name, detail: a.met, modele: () => modeleBete(a) }))],
    ['Chats voleurs', SUSPECTS.map(s => ({ nom: s.name, detail: '', modele: () => modeleBete({ kind: 'cat', col: s.col, col2: s.col2, mask: true }) }))],
    ['Grand Prix', RIVAUX.map(r => ({ nom: r.nom, detail: `Il conduit : ${STYLES[r.style].nom.toLowerCase()}.`, modele: () => bolideSeul(r) }))],
    ['Véhicules', [...Object.entries(VEHICULES).map(([k, nom]) => ({ nom: maj(nom), detail: '', modele: () => modeleVehicule({ spec: une(k, () => vehicleSpec(k, '#2563eb')) }) })), ...Object.entries(BATEAUX).map(([k, nom]) => ({ nom: maj(nom), detail: '', modele: () => modeleBateau({ spec: une(k, () => boatSpec(k)) }) }))]],
    ['Dans la rue', Object.keys(PROP).map(k => ({ nom: (RUE[k] || {}).nom || NAMES[k] || maj(k), detail: '', modele: () => deRue(k) }))],
    ['Dans les lieux', Object.keys(MEUBLES).map(k => ({ nom: PETITS[k] || maj(k), detail: '', modele: () => ({ parts: MEUBLES[k](mulberry32(5)).parts }) }))],
    ['Meubles de la maison', FURNITURE.map(f => ({ nom: f.label, detail: f.txt, modele: () => modeleNomme(`meuble:${f.id}`) }))],
    ['Trophées', Object.entries(TROPHIES).map(([k, t]) => ({ nom: t[0], detail: '', modele: () => modeleNomme(`trophee:${k}`) }))]
  ];
}
