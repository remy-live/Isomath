/* « Invente ton enquête » : le joueur devient l'auteur. Il choisit un monde et l'objet volé, se promène, cache des indices puis le voleur aux points de son choix, et invente les calculs qui donnent leurs coordonnées.
   Une enquête inventée : { id, monde, objet, auteur, fini, pas: [{ x, y, dx, dy, qui, dit }] }. dx, dy : comment l'énoncé dit chaque nombre (« 4 », « 10 − 6 », « le double de 2 ») ; valeurDe les calcule, donc l'énoncé est toujours juste.
   qui : la tenue d'un témoin (TEMOINS), ou pour le dernier pas le voleur : { kind, col, nom }.
   Pour y jouer, on en fait un vrai lieu et une vraie enquête, sous le nom « perso » (versQuete) : tout le reste du jeu marche comme d'habitude. ATELIER.mode : 'edit' (on la fabrique), 'joue' ou ''. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { evaluate } from '../core/calcul.js';
import { fmtCoord } from '../core/util.js';
import { toMath, toWorld } from './coords.js';
import { hereNow, loadCity, returnTo } from './loader.js';
import { NAV } from './nav.js';
import { otherSaves, playerName } from './profiles.js';
import { lastCity, prog, SAVE, saveGame } from './save.js';
import { W } from './world.js';

export const ATELIER = { mode: '', e: null };
export const enAtelier = () => W.id === 'perso' && ATELIER.mode === 'edit', enPerso = () => W.id === 'perso' && ATELIER.mode === 'joue';
export const MAX_PAS = 8, MIN_PAS = 3, MAX_MOTS = 90;   /* au moins deux indices et le voleur */

/* les mondes où l'on peut inventer : sans étages ni grilles, avec leurs axes */
export const MONDES_PERSO = ['grid', 'plage', 'manoir', 'zoo', 'cirque', 'foret', 'bonbons', 'dinos', 'robots', 'lune', 'pirate', 'farwest', 'parc', 'tresor', 'montagne', 'zero'];
export const OBJETS = [['🎂', 'le gâteau d\'anniversaire'], ['👑', 'la couronne'], ['🐻', 'le doudou'], ['💎', 'le diamant'], ['⚽', 'le ballon'], ['🎸', 'la guitare'], ['🔑', 'la clé du coffre'], ['🍫', 'le chocolat'], ['🎩', 'le chapeau du magicien'], ['📒', 'le carnet secret'], ['🚲', 'le vélo rouge'], ['🏆', 'la coupe']];
export const TEMOINS = [['boulangere', 'La boulangère'], ['marin', 'Le marin'], ['fleuriste', 'La fleuriste'], ['clown', 'Le clown'], ['fee', 'La fée'], ['pompier', 'Le pompier'], ['magicien', 'Le magicien'], ['cosmonaute', 'La cosmonaute'], ['cuisinier', 'Le cuisinier'], ['grandmere', 'La grand-mère'], ['sportif', 'Le sportif'], ['lutin', 'Le lutin'], ['capitaine', 'La capitaine'], ['musicien', 'Le musicien'], ['archeologue', 'L\'archéologue'], ['chanteuse', 'La chanteuse']];
export const VOLEURS = [['cat', '#1f2937'], ['cat', '#f97316'], ['dog', '#8a5a33'], ['lapin', '#f8fafc'], ['singe', '#7c4a24'], ['dog', '#475569'], ['tortue', '#4d7c0f'], ['cat', '#7c3aed']];
const NOMS = ['Patte-de-Velours', 'Moustache', 'Ventre-à-Terre', 'Zigzag', 'Griffe-Noire', 'Pirouette', 'Filou', 'Grignote'];
const DITS = ['J\'ai vu quelqu\'un filer par là, à toute vitesse !', 'Il portait un sac bien trop lourd pour lui.', 'Chut ! Il est encore dans le coin.', 'Il sentait le chocolat, c\'est tout ce que je sais.', 'Il a perdu un gant en courant.', 'Il riait tout seul. Bizarre, non ?', 'Demande à la personne suivante, elle a tout vu.', 'Il m\'a bousculé sans dire pardon !'];
const AVEUX = ['Bon, d\'accord… c\'était moi. Tiens, je te le rends.', 'Comment as-tu fait pour me trouver ?', 'Je voulais seulement l\'emprunter !', 'Tu es trop fort en calcul pour moi !'];
const hasard = L => L[Math.floor(Math.random() * L.length)];
export const nomHasard = () => hasard(NOMS), phrases = dernier => { const L = [...(dernier ? AVEUX : DITS)], R = []; while (R.length < 3) R.push(L.splice(Math.floor(Math.random() * L.length), 1)[0]); return R; };

/* ---------- dire un nombre ---------- */
const MOTS = { 'le double': v => 2 * v, 'le triple': v => 3 * v, 'la moitié': v => v / 2, 'le tiers': v => v / 3, 'le quart': v => v / 4, 'l\'opposé': v => -v };
/* la valeur d'une façon de dire (« 3 × 4 − 5 », « la moitié de 10 ») ; NaN si elle est mal écrite */
export function valeurDe(t) { const m = /^(.+?) de (.+)$/.exec(t); try { return m ? (MOTS[m[1]] ? MOTS[m[1]](evaluate(m[2])) : NaN) : evaluate(t); } catch (e) { return NaN; } }
const F = fmtCoord, un = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const FACONS = [
  n => { const a = un(1, 9); return `${F(n - a)} + ${a}`; }, n => { const a = un(1, 9); return n + a > 0 ? `${n + a} − ${a}` : null; }, n => (n > 1 && n % 2 === 0 ? `le double de ${n / 2}` : null), n => (n > 0 ? `la moitié de ${2 * n}` : null),
  n => (n > 2 && n % 3 === 0 ? `le triple de ${n / 3}` : null), n => (n > 0 && n < 11 ? `le tiers de ${3 * n}` : null), n => (n < 0 ? `l'opposé de ${-n}` : null), n => { const a = un(2, 5); return n > 0 ? `${n * a} ÷ ${a}` : null; },
  n => { const D = [2, 3, 4, 5, 6, 7, 8, 9].filter(d => n > d && n % d === 0); return D.length ? (d => `${d} × ${n / d}`)(hasard(D)) : null; }, n => { const a = un(2, 4), b = un(2, 5), c = a * b - n; return n > 0 && c > 0 ? `${a} × ${b} − ${c}` : null; }
];
/* trois façons différentes de dire n, tirées au hasard : jamais deux de la même sorte tant qu'on peut faire autrement */
export function idees(n) {
  const R = [], sortes = FACONS.map(f => [Math.random(), f]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
  for (let tour = 0; tour < 9 && R.length < 3; tour++) for (const f of sortes) { const t = R.length < 3 && f(n); if (t && valeurDe(t) === n && !R.includes(t)) R.push(t); } return R;
}

/* ---------- l'enquête inventée ---------- */
const boite = () => { const b = SAVE.invente || (SAVE.invente = {}); b.mes ??= []; b.recues ??= []; return b; };
export const mesEnquetes = () => boite().mes, recues = () => boite().recues;
/* celles des autres joueurs de l'appareil */
export const enFamille = () => otherSaves().flatMap(({ save }) => ((save.invente || {}).mes || []).filter(e => e.fini));
export const auteurDe = e => e.auteur || 'un détective', titreDe = e => `Qui a volé ${e.objet} ?`;
export function nouvelle(monde, objet) { const e = { id: 'e' + Date.now().toString(36), monde, objet, auteur: playerName(), fini: false, pas: [] }; mesEnquetes().push(e); saveGame(); return e; }
export function supprimer(e) { for (const L of [mesEnquetes(), recues()]) { const i = L.indexOf(e); if (i >= 0) L.splice(i, 1); } saveGame(); }
export function recevoir(e) { const L = recues(), cle = enCode(e), i = L.findIndex(q => enCode(q) === cle); if (i >= 0) return L[i]; L.unshift(e); L.length = Math.min(L.length, 30); saveGame(); return e; }

const temoin = qui => TEMOINS.find(t => t[0] === qui) || TEMOINS[0], simple = p => p.dx === F(p.x) && p.dy === F(p.y);
function etapeDe(p, i, n) {
  const fin = i === n - 1 && typeof p.qui === 'object', nom = fin ? p.qui.nom : temoin(p.qui)[1];
  return { lvl: p.x < 0 || p.y < 0 || /opposé/.test(p.dx + p.dy) ? '5e' : '6e', title: fin ? 'Le voleur' : nom, at: [p.x, p.y],
    who: fin ? { id: 'perso' + i, name: nom, cat: true, kind: p.qui.kind, col: p.qui.col, col2: '#f1f5f9', mask: ['cat', 'dog'].includes(p.qui.kind), sc: 1.25, sit: true, off: [0.3, 0.3] } : { id: 'perso' + i, name: nom, look: p.qui, off: [0.3, 0.3] },
    clue: `${fin ? 'Le voleur !' : `${nom}.`} Abscisse : ${p.dx}. Ordonnée : ${p.dy}.`, hint: simple(p) ? 'L\'abscisse se lit sur l\'axe rouge, l\'ordonnée sur l\'axe bleu.' : 'Un calcul à la fois : d\'abord l\'abscisse, sur l\'axe rouge. Puis l\'ordonnée, sur l\'axe bleu.',
    found: `« ${p.dit} »`, proof: [['pt', [p.x, p.y], `(${F(p.x)} ; ${F(p.y)})`]] };
}
export const versQuete = e => ({ title: titreDe(e), piece: e.objet, intro: `Cette enquête est inventée par ${auteurDe(e)}. Quelqu'un a volé ${e.objet} ! Suis les indices, et trouve le voleur.`, steps: e.pas.map((p, i) => etapeDe(p, i, e.pas.length)) });

/* on entre dans l'enquête e, pour la fabriquer ('edit') ou pour y jouer ('joue') ; reste : on garde le détective où il est */
export function entrerPerso(mode, e, reste) {
  const ici = reste && W.id === 'perso' && hereNow(); Object.assign(ATELIER, { mode, e }); QUESTS.perso = versQuete(e); CITY_DEFS.perso = { ...CITY_DEFS[e.monde], id: 'perso', label: titreDe(e), place: true, survol: false };
  SAVE.cities.perso = {}; Object.assign(prog('perso'), { step: mode === 'edit' ? e.pas.length : 0, fails: 0, stars: [], spots: [], intro: mode === 'edit' });
  if (ici) returnTo(ici); else loadCity('perso', { quiet: mode === 'edit', snap: true });
}
export function quitterPerso() { if (W.id === 'perso') { ATELIER.mode = ''; loadCity(lastCity(), { quiet: true, snap: true }); } }

/* une enquête toute faite, au hasard (le monde est chargé au passage) : pour les essais (tests, zone de debug) */
export function auHasard(monde, n = 4) {
  const e = { id: 'h' + Date.now().toString(36), monde, objet: hasard(OBJETS)[1], auteur: '', fini: true, pas: [] }; entrerPerso('edit', e); const [A0, A1] = W.C.land.map((v, i) => toMath(v, v)[0] + (i ? -1 : 1));
  for (let k = 0; k < 900 && e.pas.length < n; k++) { const x = un(Math.ceil(A0), Math.floor(A1)), y = un(Math.ceil(A0), Math.floor(A1)); if (refusPoint([x, y]) || !NAV.path(W.player.x, W.player.y, ...toWorld([x, y]))) continue; const fin = e.pas.length === n - 1, [kind, col] = hasard(VOLEURS); e.pas.push({ x, y, dx: hasard(idees(x)), dy: hasard(idees(y)), qui: fin ? { kind, col, nom: nomHasard() } : hasard(TEMOINS)[0], dit: phrases(fin)[0] }); }
  return e;
}

/* le point entier où se tient le détective, et ce qui empêche d'y cacher un indice ('' si l'on peut) */
export const pointIci = () => toMath(W.player.x, W.player.y).map(v => Math.round(v) || 0);
export function refusPoint([x, y], sauf = null) {
  const [a, b] = toWorld([x, y]), [A0, A1] = W.C.land; if (a < A0 || b < A0 || a > A1 || b > A1 || (!NAV.free(a, b) && !libreAutour(a, b)) || W.C.roadAt(a, b)) return 'On ne peut rien cacher ici. Fais encore quelques pas.';
  return ATELIER.e.pas.some(p => p !== sauf && Math.hypot(p.x - x, p.y - y) < 1.5) ? 'Il y a déjà un indice tout près. Va un peu plus loin.' : '';
}
const libreAutour = (a, b) => [[0.25, 0.25], [-0.25, 0.25], [0.25, -0.25], [-0.25, -0.25]].some(([u, v]) => NAV.free(a + u, b + v));
/* le voleur est-il caché ? c'est toujours le dernier pas */
export const aVoleur = e => e.pas.length > 0 && typeof e.pas.at(-1).qui === 'object';
export function ranger(e, p) { if (!e.pas.includes(p)) { if (aVoleur(e)) e.pas.splice(-1, 0, p); else e.pas.push(p); } e.fini = aVoleur(e) && e.pas.length >= MIN_PAS; saveGame(); }
export function retirer(e, p) { e.pas.splice(e.pas.indexOf(p), 1); e.fini = aVoleur(e) && e.pas.length >= MIN_PAS; saveGame(); }

/* ---------- l'envoyer à quelqu'un : toute l'enquête tient dans un code, donc dans une adresse ---------- */
const VERSION_CODE = 1, propre = (t, n = MAX_MOTS) => String(t ?? '').replace(/[<>&"`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);   /* un texte reçu ne contient jamais de balise */
export function enCode(e) {
  const o = OBJETS.findIndex(q => q[1] === e.objet), L = [VERSION_CODE, e.monde, o < 0 ? e.objet : o, e.auteur, e.pas.map(p => [p.x, p.y, p.dx === F(p.x) ? 0 : p.dx, p.dy === F(p.y) ? 0 : p.dy, typeof p.qui === 'object' ? [p.qui.kind, p.qui.col, p.qui.nom] : p.qui, p.dit])];
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(L)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/* l'enquête d'un code, vérifiée morceau par morceau ; null si le code n'est pas bon */
export function deCode(code) {
  try {
    const t = atob(String(code).trim().replace(/^.*enquete=/, '').replace(/[&#].*$/, '').replace(/-/g, '+').replace(/_/g, '/')), [v, monde, objet, auteur, P] = JSON.parse(new TextDecoder().decode(Uint8Array.from(t, c => c.charCodeAt(0))));
    if (v !== VERSION_CODE || !MONDES_PERSO.includes(monde) || !Array.isArray(P) || P.length < MIN_PAS || P.length > MAX_PAS) return null;
    const pas = P.map(([x, y, dx, dy, qui, dit], i) => {
      if (!Number.isInteger(x) || !Number.isInteger(y) || Math.abs(x) > 40 || Math.abs(y) > 40) throw new Error('point'); const dire = (d, n) => { const s = propre(d, 26); return d && valeurDe(s) === n ? s : F(n); };
      const voleur = i === P.length - 1; if (voleur !== Array.isArray(qui)) throw new Error('voleur'); const base = { x, y, dx: dire(dx, x), dy: dire(dy, y), dit: propre(dit) || '…' };
      return { ...base, qui: voleur ? { kind: (VOLEURS.find(q => q[0] === qui[0]) || VOLEURS[0])[0], col: /^#[0-9a-f]{6}$/i.test(qui[1]) ? qui[1] : VOLEURS[0][1], nom: propre(qui[2], 24) || NOMS[0] } : temoin(qui)[0] };
    });
    return { id: 'r' + Date.now().toString(36), monde, objet: (OBJETS[objet] || [0, propre(objet, 40) || OBJETS[0][1]])[1], auteur: propre(auteur, 14), fini: true, pas };
  } catch (err) { return null; }
}
export const ADRESSE = 'https://remy-live.github.io/Isomath/';
export const lienDe = e => `${/^https?:/.test(window.location.protocol) && !/claude|localhost|127\./.test(window.location.host) ? window.location.origin + window.location.pathname : ADRESSE}?enquete=${enCode(e)}`;
