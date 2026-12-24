/* Visite libre des magasins (mode Grande enquête) : devant la porte d'un commerce nommé d'une ville quadrillée, on entre ;
   dans la salle (cities/boutique.js, décorée selon le commerce), un commerçant attend derrière le comptoir : on lui achète deux articles
   (prix à payer, puis monnaie rendue) et l'on ressort par la porte, devant le magasin. Le premier achat réussi dans chaque magasin rapporte une pièce.
   Ici le détective est le client ; dans l'aventure (chapitres « shop »), c'est lui qui tient la caisse. */
import { clamp, euros } from '../core/util.js';
import { LOOKS } from './characters.js';
import { PASS, passDoor } from './door.js';
import { EXPRESS, setMode } from './express.js';
import { loadCity } from './loader.js';
import { prog, saveGame } from './save.js';
import { SHOP_KINDS, SHOP_PLACE, SHOP_ROOM } from './shop-core.js';
import { SIDE } from './sidequests.js';
import { S } from './state.js';
import { W } from './world.js';
import { pushPerson } from '../render/actors.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress, updateCard } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

export const VISIT = { from: null, vendor: null };   /* from : { city, door, name, kind } tant qu'on est dans un magasin */
export const visiting = () => !!VISIT.from && W.id === 'boutique' && EXPRESS.mode === 'story';

/* le type de salle : d'après l'enseigne quand elle le dit, sinon d'après le thème de la devanture */
const BY_NAME = [[/banque/i, 'bank'], [/poste/i, 'post'], [/pharmac/i, 'pharmacy'], [/fleur/i, 'florist'], [/garage|pneu|pièces|station/i, 'garage'], [/jouet/i, 'toys'], [/sport|ski|voile/i, 'sport'], [/librairie|papeterie|billetterie/i, 'bookshop'],
  [/glac|barbe à papa/i, 'icecream'], [/crêp|café|cantine|gaufr|salon de thé/i, 'cafe'], [/boulang/i, 'bakery'], [/épicerie|marché|fromag|confiserie|primeur|supermarché/i, 'grocery'], [/auberge|taverne/i, 'tavern']];
const kindOf = poi => (BY_NAME.find(([re]) => re.test(poi.name)) || [0, LOOK_OF[poi.theme] ? poi.theme : 'boutique'])[1];
/* l'enseigne d'une boutique : le lieu nommé qui se trouve à son adresse, sinon le nom de son type */
const signOf = s => { const p = W.C.pois.filter(q => Math.hypot(q.x - s.x, q.y - s.y) < 0.9).sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0]; return p ? p.name : SHOP_KINDS[LOOK_OF[s.theme] ? s.theme : 'boutique']; };
/* les boutiques où l'on peut entrer, avec leur enseigne (aussi pour le debug et les tests) */
export const visitShops = () => (W.C.shops || []).map(s => ({ ...s, name: signOf(s) }));

/* par type : la tenue du commerçant et ses tarifs [article, prix en centimes] */
const LOOK_OF = { bakery: 'cheffe', grocery: 'grandmere', bookshop: 'biblio', post: 'postiere', pharmacy: 'pharmacienne', florist: 'fleuriste', bank: 'banquier', cafe: 'serveur', icecream: 'confiseuse',
  surf: 'surfeuse', boutique: 'peintre', tavern: 'cuisinier', garage: 'cheminot', toys: 'clown', sport: 'sportif' };
const CATALOG = {
  bakery: [['baguette', 110], ['croissant', 120], ['pain au chocolat', 130], ['tartelette', 250]],
  grocery: [['kilo de pommes', 240], ['bouteille de lait', 105], ['boîte d\'œufs', 280], ['paquet de pâtes', 95]],
  bookshop: [['cahier', 150], ['stylo', 80], ['roman', 690], ['bande dessinée', 1050]],
  post: [['timbre', 130], ['enveloppe', 40], ['carton d\'emballage', 320]],
  pharmacy: [['boîte de pansements', 320], ['sirop', 560], ['dentifrice', 290]],
  florist: [['rose', 200], ['plante verte', 780], ['bouquet', 1250]],
  cafe: [['chocolat chaud', 320], ['jus de fruits', 260], ['crêpe', 280]],
  icecream: [['boule de glace', 150], ['sorbet', 220], ['cornet deux boules', 280]],
  surf: [['crème solaire', 650], ['bouée', 490], ['paire de lunettes', 990]],
  boutique: [['tee-shirt', 850], ['casquette', 600], ['paire de chaussettes', 350]],
  tavern: [['bol de soupe', 450], ['tartine', 380], ['limonade', 240]],
  garage: [['ampoule de phare', 450], ['bidon de lave-glace', 390], ['essuie-glace', 1250]],
  toys: [['paquet de billes', 250], ['puzzle', 890], ['jeu de cartes', 420]],
  sport: [['balle de tennis', 180], ['gourde', 750], ['corde à sauter', 490]] };

/* ce que le bouton d'action fait : entrer (dans la rue), acheter ou sortir (dans le magasin) */
export function visitAction() {
  if (EXPRESS.mode !== 'story' || PASS.cur) return null;
  const P = W.player;
  if (visiting()) {
    const [dx, dy] = SHOP_ROOM.door, [cx0, cy0, cx1] = SHOP_ROOM.counter;
    if (Math.hypot(P.x - dx, P.y - dy) < 0.6) return { kind: 'visit', leave: true, label: '🚪 Sortir' };
    if (P.x > cx0 && P.x < cx1 && P.y > cy0 - 1 && P.y < cy0) return { kind: 'visit', buy: true, label: VISIT.from.kind === 'bank' ? '💶 Changer des billets' : '🛒 Acheter' };
    return null;
  }
  const near = (W.C.shops || []).find(q => Math.hypot(q.door[0] - P.x, q.door[1] - P.y) < 0.45), poi = near && { ...near, name: signOf(near) };
  return poi ? { kind: 'visit', poi, label: `🚪 Entrer : ${poi.name}` } : null;
}

export function doVisitAction(a) {
  if (a.buy) { buy(); return; }
  if (a.leave) { passDoor(backToStreet); return; }
  if (SIDE.active) { toast('Termine d\'abord le service en cours : tu entreras ensuite.', 'warn'); return; }
  const from = { city: W.id, door: a.poi.door, name: a.poi.name, kind: kindOf(a.poi) };
  passDoor(() => enterShop(from), { door: a.poi.door, face: a.poi.face });
}

/* charge la salle du magasin. from = { city, door, name, kind } : la ville et la porte où l'on ressortira */
function enterShop(from) {
  VISIT.from = from; SHOP_PLACE.kind = from.kind; SHOP_PLACE.name = from.name; loadCity('boutique', { quiet: true }); SHOP_PLACE.name = '';
  const x = SHOP_ROOM.tillX + 1.6, y = SHOP_ROOM.standY;
  VISIT.vendor = { x, y, z: 0, yaw: -Math.PI / 2, name: '', look: LOOKS[LOOK_OF[from.kind]], sc: 1, seed: 0.37, anim: '', mv: 0, phase: 0 };
  /* toute la salle à l'écran, comme dans l'aventure */
  S.tCx = S.cx = SHOP_ROOM.W / 2; S.tCy = S.cy = SHOP_ROOM.H / 2; S.tZoom = clamp(Math.min(window.innerWidth, window.innerHeight * 1.6) / ((SHOP_ROOM.W + SHOP_ROOM.H) * 33), 1, 3);
  updateCard();
}

/* debug : entrer tout de suite, sans porte. Dans un magasin de la ville (poi), ou dans une salle d'un type donné (on ressortira où l'on était). */
export function debugVisit(poi, kind) {
  leaveVisit(); if (EXPRESS.mode !== 'story') setMode('story');
  const P = W.player;
  enterShop(poi ? { city: W.id, door: poi.door, name: poi.name, kind: kindOf(poi) } : { city: W.id, door: [P.x, P.y], name: SHOP_KINDS[kind], kind });
}
export const visitKinds = () => Object.keys(LOOK_OF).map(k => [k, SHOP_KINDS[k]]);

/* retour devant la porte du magasin */
function backToStreet() {
  const f = VISIT.from; VISIT.from = null; VISIT.vendor = null;
  loadCity(f.city, { quiet: true });
  Object.assign(W.player, { x: f.door[0], y: f.door[1], z: W.C.zAt(f.door[0], f.door[1]), path: null }); S.cx = S.tCx = f.door[0]; S.cy = S.tCy = f.door[1];
}
/* avant de changer de mode : on ne reste pas dans un magasin (game/express.js) */
export function leaveVisit() { if (VISIT.from && W.id === 'boutique') backToStreet(); else { VISIT.from = null; VISIT.vendor = null; } }

/* un achat : deux articles tirés au sort, le prix à payer puis la monnaie sur le plus petit billet qui suffit. À la banque : du change. */
export function makePurchase(kind, rnd = Math.random) {
  if (kind === 'bank') {
    const big = [20, 50, 100][Math.floor(rnd() * 3)], n = 2 + Math.floor(rnd() * 3);
    return { pages: [
      { text: `« Bonjour ! » Tu veux changer un billet de ${big} € en billets de 5 €. Combien de billets de 5 € reçois-tu ?`, answer: big / 5, hint: `Combien de fois 5 dans ${big} ?` },
      { text: `Tu changes maintenant ${n} billets de 10 € en pièces de 2 €. Combien de pièces reçois-tu ?`, answer: n * 5, hint: `${n} billets de 10 €, cela fait ${n * 10} €. Combien de fois 2 € ?` }] };
  }
  const list = CATALOG[kind], i = Math.floor(rnd() * list.length), j = (i + 1 + Math.floor(rnd() * (list.length - 1))) % list.length, a = 2 + Math.floor(rnd() * 2), [A, pa] = list[i], [B, pb] = list[j];
  const total = a * pa + pb, bill = [500, 1000, 2000, 5000].find(v => v > total);
  const table = { caption: 'Tarifs', head: ['Article', 'Prix'], rows: list.map(([n, p]) => [n, euros(p)]) };
  return { table, total, bill, pages: [
    { text: `« Bonjour ! Et pour vous ? » Tu prends ${a} × « ${A} » et 1 × « ${B} ». Combien paies-tu, en euros ?`, answer: total / 100, hint: `${a} × ${euros(pa)}, puis ajoute ${euros(pb)}.` },
    { text: `Cela fait ${euros(total)}. Tu donnes un billet de ${bill / 100} €. Combien le commerçant te rend-il, en euros ?`, answer: (bill - total) / 100, hint: `${bill / 100} € − ${euros(total)} : complète d'abord jusqu'à l'euro suivant.` }] };
}

function buy() {
  const f = VISIT.from, q = makePurchase(f.kind), p = prog(f.city), who = `🛍️ ${f.name}`; let tries = 0, solved = 0;
  W.player.yaw = Math.PI / 2;
  openDlg(q.pages.map(pg => ({ who, table: q.table, text: pg.text, num: { answer: pg.answer, hint: pg.hint, onGood: t => { tries += t; solved++; return 0; } } })), () => {
    if (solved < q.pages.length) return;
    const first = !(p.shops || (p.shops = [])).includes(f.name);
    if (first) { p.shops.push(f.name); p.coins++; saveGame(); renderProgress(); }
    openDlg([{ who, text: `« Merci, et bonne journée ! »${tries ? '' : ' Sans une seule erreur !'}${first ? '\n+1 💰 pour ton premier achat ici.' : '\nTu peux racheter autre chose : les articles changent à chaque fois.'}` }]);
    updateCard();
  });
}

export function visitCard() {
  const f = VISIT.from, done = (prog(f.city).shops || []).includes(f.name);
  return { chapter: 'Visite', title: f.name, meta: done ? '✔ Premier achat fait' : 'Premier achat : +1 💰',
    clue: f.kind === 'bank' ? 'Avance jusqu\'au guichet pour changer des billets (Espace). Pour repartir, retourne à la porte.' : 'Avance jusqu\'au comptoir pour acheter (Espace) : calcule le prix, puis la monnaie. Pour repartir, retourne à la porte.' };
}

/* le commerçant, derrière son comptoir (render/actors.js) */
export function pushVisit(I, t) { if (visiting() && VISIT.vendor) pushPerson(I, VISIT.vendor, t); }
