/* Le Grand Prix des nombres : une course de karts, à part des villes. Trois tours, cinq concurrents ; à chaque porte, un calcul et plusieurs réponses : passer par la bonne donne un turbo, une mauvaise fait tourner sur soi-même.
   Tant que KART.on est vrai, la course remplace la ville (main.js) : stepGrandPrix() la fait vivre, kart/scene.js la dessine, ui/kart-panel.js tient les écrans.
   Sur un circuit du garage, KART.garage est la séance de réparation : le joueur est seul, et ne passent aux portes que ses calculs ratés.
   Sur le circuit d'une poursuite (kart/poursuite.js), KART.fuite la décrit : un seul adversaire, le voleur, que l'on rattrape.
   phase : 'menu' (on choisit), 'compte' (3, 2, 1), 'course', 'arrivee' (on a passé la ligne), 'podium'. */
import { angDiff, clamp, mulberry32 } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { CFG } from '../game/config.js';
import { playerName } from '../game/profiles.js';
import { isDone, SAVE, saveGame } from '../game/save.js';
import { S } from '../game/state.js';
import { batir } from './batir.js';
import { COULEURS, lookJoueur, RIVAUX } from './bolides.js';
import { NIVEAUX, tirerCalcul } from './calculs.js';
import { circuitDe, CIRCUITS, COUPES } from './circuits.js';
import { avancerKart, chocsKarts, neufKart, piloter, placerKart, pousser, toupie } from './conduite.js';
import { aReparer, enPanne, ouvrirSeance, reparer, usure } from './garage.js';
import { ecartS } from './piste.js';
import { centreFile, fileDe, REPONSES } from './portes.js';
import { AVANCE, conduireVoleur, etoilesFuite, fuir, glisser, PRIS } from './poursuite.js';
import { arroser, viderPoussieres } from './poussieres.js';
import { arreterMusique, BRUITS, couperMoteur, lancerMusique, moteur, tickMusique } from './sons.js';

const VOLEUR = { nom: 'Le voleur', animal: { kind: 'cat', col: '#f97316', col2: '#1f2937', mask: true }, col: '#f97316', col2: '#1f2937' };   /* KART.voleur : celui de l'enquête, quand il y en a une */
const MEMOIRE = 24;   /* combien de calculs ratés on garde, pour les courses suivantes et pour le garage (kart/garage.js) */
export const TOURS = 3, VITESSES = [['tranquille', 'Tranquille', 4.3, 5.4], ['rapide', 'Rapide', 5.5, 4.8], ['fusee', 'Fusée', 6.7, 4.3]];   /* la vitesse de pointe ; combien de secondes entre deux portes */
export const KART = { on: false, phase: 'menu', pause: false, C: null, cle: '', piste: null, karts: [], moi: null, t: 0, tFige: 0, compte: 0, porte: null, serie: 0, justes: 0, poses: 0, rates: [], garage: null, fuite: null, voleur: null, lecon: null, flash: null, dir: 0, auto: null, cam: { yaw: 0, z: 0, secousse: 0, tour: 0 }, bilan: null, deja: null, rnd: null, quitter: null };

/* ---------- les réglages et les records du joueur ---------- */
export function kartSave() {
  const k = SAVE.kart || (SAVE.kart = {}); const d = { niveau: { 1: '6e', 2: '5e', 3: '4e' }[CFG.niveau] || 'tables', vitesse: 'tranquille', reponses: 4, aide: true, style: 'kart', couleur: 0, circuits: {}, courses: 0, justes: 0, poses: 0, arevoir: [], garage: { n: 0, repares: 0 } };   /* arevoir : les calculs ratés, reposés aux courses suivantes et au garage, jusqu'à ce qu'ils soient justes ; garage : les visites, et les calculs réparés */
  for (const q of Object.keys(d)) if (k[q] === undefined) k[q] = d[q]; if (!NIVEAUX.some(n => n[0] === k.niveau)) k.niveau = 'tables'; if (!REPONSES.includes(k.reponses)) k.reponses = 4; return k;
}
/* un calcul pour une porte ; et ce qu'on retient de la réponse */
const tirer = () => { const R = kartSave(); return tirerCalcul(R.niveau, KART.rnd, KART.deja, R.arevoir.filter(q => q.niveau === R.niveau), KART.piste.P.files); };
function retenir(q, bon) { const R = kartSave(); R.arevoir = R.arevoir.filter(o => o.t !== q.t); if (!bon) { R.arevoir = [...R.arevoir, q].slice(-MEMOIRE); if (!KART.rates.some(o => o.t === q.t)) KART.rates.push(q); } }
const allure = C => VITESSES.find(v => v[0] === (C.garage ? 'tranquille' : kartSave().vitesse)), vmaxDe = () => allure(KART.C)[2];   /* au garage, on a le temps */
/* dans une coupe, le premier circuit est ouvert ; un autre s'ouvre quand on a fini une course sur celui d'avant, quelle que soit la place */
const voisin = (id, e) => { const U = COUPES.find(c => c.circuits.includes(id)); return U.garage || U.poursuite ? null : U.circuits[U.circuits.indexOf(id) + e] || null; };
export const circuitAvant = id => voisin(id, -1);
export const circuitApres = id => voisin(id, 1);
export const circuitOuvert = id => { const C = circuitDe(id); if (C.garage) return S.debug || enPanne().length > 0; if (C.poursuite) return S.debug || isDone(C.poursuite); const a = circuitAvant(id), { circuits } = kartSave(); return !a || S.debug || !!circuits[id] || !!circuits[a]; };

/* ---------- entrer, choisir, sortir ---------- */
/* les portes dépendent du nombre de réponses et de la vitesse : quand on les change, on rebâtit le circuit, au moment de partir */
export function chargerCircuit(id) {
  const R = kartSave(), [, , v, secondes] = allure(circuitDe(id)), cle = [id, R.reponses, v].join(); if (KART.cle === cle) return;
  if (KART.piste) KART.piste.libre(); KART.cle = cle; KART.C = circuitDe(id); KART.piste = batir(KART.C, { files: R.reponses, ecart: v * secondes, v }); KART.karts = []; KART.moi = null; viderPoussieres();
}
export function entrerGrandPrix(id, quitter) { KART.on = true; KART.quitter = quitter; KART.phase = 'menu'; KART.pause = false; KART.t = 0; document.body.classList.add('kart-on'); chargerCircuit(id || CIRCUITS[0].id); }
export function sortirGrandPrix() {
  couperMoteur(); arreterMusique(); if (KART.piste) KART.piste.libre(); Object.assign(KART, { on: false, C: null, cle: '', piste: null, karts: [], moi: null }); viderPoussieres(); document.body.classList.remove('kart-on'); if (KART.quitter) KART.quitter();
}
export function retourMenu() { couperMoteur(); arreterMusique(); KART.phase = 'menu'; KART.pause = false; KART.karts = []; KART.moi = null; viderPoussieres(); }

/* ---------- le départ ---------- */
export function partir() {
  chargerCircuit(KART.C.id); const { piste } = KART, R = kartSave(), rnd = KART.rnd = mulberry32((Date.now() ^ R.courses * 7919) >>> 0), L = piste.P.len, c = COULEURS[R.couleur] || COULEURS[0];
  viderPoussieres(); const moi = neufKart(0, { nom: playerName() || 'Toi', moi: true, look: lookJoueur(), style: R.style, col: c[0], col2: c[1], force: 1 });
  const G = KART.garage = KART.C.garage ? ouvrirSeance(rnd, R.niveau) : null; moi.usure = usure(G);
  const fuyard = KART.C.poursuite ? neufKart(1, { style: 'fusee', force: 1, ...(KART.voleur || VOLEUR) }) : null; KART.fuite = fuyard && fuir(fuyard, 0);
  KART.moi = moi; KART.karts = [moi, ...(G ? [] : fuyard ? [fuyard] : RIVAUX.map((r, i) => neufKart(i + 1, { ...r, humeur: rnd() * 6 })))];
  /* la grille : deux par deux derrière la ligne, le joueur au milieu du peloton */
  const rang = [3, 0, 1, 2, 4, 5]; KART.karts.forEach((k, i) => { const p = rang[i]; placerKart(k, piste, L - 1.1 - Math.floor(p / 2) * 1.25 - (p % 2) * 0.45, (p % 2 ? -1 : 1) * piste.P.w * 0.46); k.tour = 0; });
  if (fuyard) { placerKart(moi, piste, 0.6, 0); placerKart(fuyard, piste, 0.6 + AVANCE, 0); moi.tour = fuyard.tour = 1; }   /* une poursuite : il est déjà loin devant */
  Object.assign(KART, { phase: 'compte', pause: false, compte: 3.7, t: 0, serie: 0, meilleure: 0, justes: 0, poses: 0, rates: [], lecon: null, flash: null, bilan: null, deja: new Set(), dir: 0 });
  Object.assign(KART.cam, { yaw: moi.yaw, z: moi.z, secousse: 0 }); piste.portes.forEach(q => { q.q = G ? null : tirer(); q.vu = -9; }); piste.pieces.forEach(p => { p.t = 0; }); viser(); lancerMusique(KART.C.musique); SFX.ensure();
}
/* la prochaine porte du joueur : c'est elle que l'écran demande */
function viser() { const { P } = KART.piste; KART.porte = KART.piste.portes.reduce((a, b) => (((b.s - KART.moi.s - 0.3) % P.len + P.len) % P.len < ((a.s - KART.moi.s - 0.3) % P.len + P.len) % P.len ? b : a)); KART.choisi = null;
  const G = KART.garage; if (!G) return; for (const q of KART.piste.portes) if (KART.t - q.vu > 1.5) q.q = null; KART.porte.q = aReparer(G, KART.rnd, P.files); if (!KART.porte.q) KART.porte = null; }   /* au garage, une seule porte pose une question : la prochaine */
/* mener le kart à l'écart d de l'axe (d > 0 : à gauche) : il suit le doigt */
export function mener(d) { const m = KART.piste.P.w - 0.25; KART.choisi = null; KART.moi.vise = clamp(d, -m, m); return KART.moi.vise; }
/* toucher une réponse : avec l'aide à la conduite, le kart prend sa file */
export function choisirFile(f) { if ((KART.phase !== 'course' && KART.phase !== 'compte') || !kartSave().aide) return; KART.choisi = f; KART.moi.vise = centreFile(KART.piste.P, f); SFX.click(); }

/* ---------- les portes, les turbos, les pièces ---------- */
const passe = (P, ev, s) => { const e = ((s - ev.de) % P.len + P.len) % P.len; return ev.ds > 0 && e <= ev.ds; };
const dire = (txt, ok) => { KART.flash = { txt, ok, t: ok ? 1.9 : 3 }; };

function porteJoueur(q) {
  if (!q.q) return; const k = KART.moi, f = fileDe(KART.piste.P, k.d), c = q.q, bon = f === c.ok; KART.poses++; q.vu = KART.t; q.file = f; q.bon = bon;
  arroser('confettis', k, bon ? 26 : 10); if (KART.garage) { porteGarage(c, bon); return; }
  if (bon) { KART.justes++; KART.serie++; KART.meilleure = Math.max(KART.meilleure, KART.serie); const fort = KART.serie % 3 === 0; pousser(k, fort ? 2.5 : 1.6, fort); dire(fort ? `${KART.serie} de suite : super turbo !` : `Oui ! ${c.dit}`, true); BRUITS.juste(KART.serie); BRUITS.turbo(); }   /* la bonne réponse, en passant ; l'explication attend l'arrivée */
  else { KART.serie = 0; toupie(k); dire(c.dit, false); BRUITS.faux(); KART.cam.secousse = 0.5; }
  retenir(c, bon); q.q = tirer(); viser();
}

/* au garage : une bonne réponse répare ; une mauvaise ouvre l'explication, le temps de finir le tête-à-queue */
function porteGarage(c, bon) {
  const G = KART.garage, k = KART.moi; reparer(G, bon); retenir(c, bon); k.usure = usure(G); saveGame();
  if (bon) { KART.justes++; pousser(k, 1.4); arroser('etincelles', k, 16); dire(`Réparé ! ${c.dit}`, true); BRUITS.juste(G.faits); BRUITS.turbo(); } else { toupie(k); KART.flash = null; KART.lecon = { q: c, t: 0.8 }; BRUITS.faux(); KART.cam.secousse = 0.5; }
  if (G.faits === G.total) finGarage(); else viser();
}
export function finLecon() { KART.lecon = null; KART.pause = false; }

function vivre(k, ev) {
  const { P, portes, turbos, pieces } = KART.piste, F = KART.fuite;
  for (const q of portes) if (k.passee !== q && passe(P, ev, q.s)) { k.passee = q; if (k.moi && !k.fini) porteJoueur(q); else if (F && !k.moi) arroser('confettis', k, 6); else if (k.moi || k.reussit) pousser(k, 1.25); else toupie(k, 0.8); k.vu = null; }   /* passee : bousculé, un kart peut reculer ; il ne passe pas deux fois la même porte */
  if (F && k.moi && !k.fini && glisser(F, P, k)) { toupie(k, 0.6); arroser('confettis', k, 8); BRUITS.choc(); dire('Une peau de banane !', false); }
  for (const t of turbos) if ((!F || k.moi) && passe(P, ev, t.s) && Math.abs(k.d - t.d) < 0.5 && !k.air) { pousser(k, 0.95); if (k.moi) BRUITS.turbo(); }
  if (k.moi) for (const p of pieces) if (!(p.t > KART.t) && Math.abs(ecartS(P, p.s, k.s)) < 0.4 && Math.abs(k.d - p.d) < 0.36 && Math.abs(k.z - k.sol + 0.24 - p.z) < 0.45) { p.t = KART.t + 9; k.pieces++; arroser('or', k, 5); BRUITS.piece(); }
  if (k.moi) { if (ev.choc) { BRUITS.choc(); KART.cam.secousse = 0.35 * ev.choc; arroser('etincelles', k, 7); } if (ev.saut) BRUITS.saut(); if (ev.mini) { BRUITS.turbo(); arroser('etincelles', k, 9); } if (ev.pose) { BRUITS.choc(); arroser('poussiere', k, 9); } }
  if (k.derape && k.v > 2) arroser('derapage', k, 1); if (k.hors && k.v > 1.5) arroser('poussiere', k, 1); if (k.tete > 0) arroser('fumee', k, 1);
  if (k.usure > 0 && Math.random() < k.usure * 0.3) arroser('panne', k, 1);
  if (k.tour > TOURS && !k.fini && !KART.garage && !F) { k.fini = KART.t; if (k.moi) arrivee(); }
}

/* ---------- les concurrents ---------- */
/* ils choisissent leur file à l'approche d'une porte : la bonne, plus ou moins souvent ; ils ne s'échappent pas trop, et ne se laissent pas trop distancer */
function conduireRival(k, vmax) {
  const { P, portes } = KART.piste, q = portes.find(p => { const e = ((p.s - k.s) % P.len + P.len) % P.len; return e < 9; });
  if (q && k.vu !== q) { k.vu = q; k.reussit = KART.rnd() < k.juste; k.file = k.reussit ? q.q.ok : (q.q.ok + 1 + Math.floor(KART.rnd() * (P.files - 1))) % P.files; }
  let vise = q ? centreFile(P, k.file) + 0.12 * Math.sin(k.humeur) : P.w * 0.52 * Math.sin(KART.t * 0.32 + k.humeur * 2);
  for (const o of KART.karts) { const e = ecartS(P, o.s, k.s); if (o !== k && e > 0 && e < 1.7 && Math.abs(o.d - k.d) < 0.5 && o.v < k.v + 0.3 && !q) vise = o.d + (o.d > 0 ? -0.85 : 0.85); }
  k.vise += clamp(vise - k.vise, -0.05, 0.05); const ecart = avance(k) - avance(KART.moi);
  return { dir: piloter(k, KART.piste, clamp(k.vise, -P.w + 0.28, P.w - 0.28)), vmax: vmax * k.force * clamp(1 - ecart * 0.011, 0.86, 1.12) * (1 + 0.02 * Math.sin(KART.t * 0.7 + k.humeur)) };
}
export const avance = k => (k.tour - 1) * KART.piste.P.len + k.s;
/* ce que vaut la commande du joueur : dir (−1 à 1), et l'aide, qui tient la route pour lui */
function conduireJoueur(k, vmax, dt) {
  const { P } = KART.piste, R = kartSave(), D = KART.dir; if (KART.auto !== null && KART.porte) { const e = ((KART.porte.s - k.s) % P.len + P.len) % P.len; k.vise = e < 12 ? centreFile(P, KART.auto ? KART.porte.q.ok : (KART.porte.q.ok + 1) % P.files) : 0; return { dir: piloter(k, KART.piste, k.vise), vmax }; }   /* auto : les tests conduisent, en répondant juste (true) ou faux (false) */
  if (!R.aide || k.fini) return { dir: k.fini ? piloter(k, KART.piste, 0) : D, vmax };
  if (D) { k.vise = clamp(k.vise - D * dt * 3.1, -P.w - 0.3, P.w + 0.3); KART.choisi = null; } else k.vise = clamp(k.vise, -P.w + 0.25, P.w - 0.25);
  return { dir: clamp(piloter(k, KART.piste, k.vise) + D * 0.3, -1, 1), vmax };
}

/* ---------- à chaque image ---------- */
export function classer() { const L = [...KART.karts].sort((a, b) => (a.fini && b.fini ? a.fini - b.fini : a.fini ? -1 : b.fini ? 1 : avance(b) - avance(a))); L.forEach((k, i) => { k.place = i + 1; }); return L; }
function rouler(dt) {
  const vmax = vmaxDe(); for (const k of KART.karts) { const o = k.moi ? conduireJoueur(k, vmax, dt) : KART.fuite ? conduireVoleur(KART.fuite, KART.piste, KART.justes, vmax, KART.t, KART.rnd) : conduireRival(k, vmax); vivre(k, avancerKart(k, o.dir, o.vmax * (!k.fini ? 1 : KART.fuite ? Math.max(0, 0.7 - 0.5 * (KART.t - k.fini)) : 0.7), dt, KART.piste)); }
  if (KART.fuite) suivreVoleur(); else { if (chocsKarts(KART.karts)) BRUITS.choc(); classer(); }
}
export function stepGrandPrix(dt) {
  if (KART.pause) return; if (KART.lecon && (KART.lecon.t -= dt) <= 0) { KART.pause = true; return; } KART.t += dt; const cam = KART.cam, k = KART.moi; cam.secousse = Math.max(0, cam.secousse - dt * 1.6); cam.tour += dt; if (KART.flash && (KART.flash.t -= dt) <= 0) KART.flash = null;
  if (KART.phase === 'compte') { const n = Math.ceil(KART.compte); KART.compte -= dt; if (Math.ceil(KART.compte) < n && KART.compte > 0) BRUITS.bip(); if (KART.compte <= 0) { KART.phase = 'course'; KART.t = 0; BRUITS.partez(); for (const o of KART.karts) o.v = 1; } moteur(0.12 + 0.1 * Math.abs(Math.sin(KART.t * 5)), false); tickMusique(false); }
  else if (KART.phase === 'course' || KART.phase === 'arrivee') { for (let r = dt; r > 1e-5; r -= 1 / 60) rouler(Math.min(r, 1 / 60)); if (KART.phase === 'course') { moteur(k.v / vmaxDe(), k.derape); tickMusique(KART.fuite ? KART.fuite.ecart < 6 : !KART.garage && k.tour === TOURS); } else { moteur(0.35 * k.v / vmaxDe(), false); tickMusique(false); if (KART.t - k.fini > 3.4) podium(); } }
  else if (KART.phase === 'podium') { tickMusique(false); if (Math.random() < dt * 14) arroser('fete', KART.scenePodium, 2); }
  if (k) { cam.yaw += angDiff(k.yaw, cam.yaw) * Math.min(1, dt * 5.5); cam.z += ((k.air ? (k.z + k.sol) / 2 : k.z) - cam.z) * Math.min(1, dt * 9); }   /* pendant un saut, la caméra ne monte qu'à moitié : on voit le kart quitter la route */
}

/* ---------- l'arrivée ---------- */
export const ETOILES = ['Finir la course', 'Monter sur le podium', 'Au moins 4 calculs justes sur 5'];
function arrivee() {
  KART.phase = 'arrivee'; KART.flash = null; const k = KART.moi, R = kartSave(), L = classer(), id = KART.C.id, c = R.circuits[id] || (R.circuits[id] = { n: 0, place: 9, temps: {}, etoiles: 0 }), vieux = c.temps[R.vitesse], t = Math.round(k.fini * 10) / 10;
  const et = [true, k.place <= 3, KART.poses > 0 && KART.justes / KART.poses >= 0.8], n = et.filter(Boolean).length, record = !vieux || t < vieux, neuf = c.n === 0 && circuitApres(id) && circuitDe(circuitApres(id));
  KART.bilan = { place: k.place, temps: t, record, vieux, justes: KART.justes, poses: KART.poses, rates: KART.rates, revu: false, etoiles: et, ordre: L, ouvre: neuf && !R.circuits[neuf.id] ? neuf : null, pieces: k.pieces, xp: KART.justes };
  c.n++; c.place = Math.min(c.place, k.place); if (record) c.temps[R.vitesse] = t; c.etoiles = Math.max(c.etoiles, n); R.courses++; R.justes += KART.justes; R.poses += KART.poses; SAVE.xp = (SAVE.xp || 0) + KART.justes; saveGame();
  k.pose = k.place <= 3 ? 'cheer' : 'drive'; if (k.place === 1) SFX.ok(); BRUITS.partez();
}
/* la poursuite : son avance, en carreaux ; quand il n'en a plus, il est pris */
function suivreVoleur() { const F = KART.fuite, k = KART.moi; if (F.pris) return; F.ecart = avance(F.voleur) - avance(k); if (F.ecart > PRIS) return; F.pris = true; const v = F.voleur; toupie(v, 1.6); v.fini = KART.t; attraper(); }
function attraper() {
  const k = KART.moi, R = kartSave(), id = KART.C.id, c = R.circuits[id] || (R.circuits[id] = { n: 0, place: 1, temps: {}, etoiles: 0 }), vieux = c.temps[R.vitesse], t = Math.round(KART.t * 10) / 10, n = etoilesFuite(KART.justes, KART.poses), record = !vieux || t < vieux;
  KART.phase = 'arrivee'; KART.flash = null; KART.porte = null; k.fini = KART.t; k.pose = 'cheer'; KART.cam.secousse = 0.5; arroser('fete', k, 30); KART.bilan = { poursuite: true, temps: t, record, vieux, justes: KART.justes, poses: KART.poses, rates: KART.rates, revu: false, etoiles: n, xp: KART.justes };
  c.n++; if (record) c.temps[R.vitesse] = t; c.etoiles = Math.max(c.etoiles, n); R.justes += KART.justes; R.poses += KART.poses; SAVE.xp = (SAVE.xp || 0) + KART.justes; saveGame(); SFX.ok(); BRUITS.partez();
}
/* à la fin, le voleur est arrêté à côté du détective, du côté du milieu de la route */
function garer(v, k) { const e = k.d > 0 ? -1 : 1; return Object.assign(v, { x: k.x - Math.sin(k.yaw) * e, y: k.y + Math.cos(k.yaw) * e, z: k.z, sol: k.sol, yaw: k.yaw, pente: k.pente, roulis: k.roulis, glisse: 0, v: 0, air: false, i: k.i, s: k.s, d: k.d + e }); }
/* pour les essais : le voleur est tout près */
export function presquePris() { const F = KART.fuite; placerKart(F.voleur, KART.piste, 0.6 + 4, 0); F.voleur.tour = 1; }
/* une course sans podium : au garage, ou à la fin d'une poursuite */
export const sansPodium = () => !!KART.garage || !!KART.fuite;
/* au garage, pas de podium : le kart réparé, vu de face */
function finGarage() { const G = KART.garage, k = KART.moi, R = kartSave(); KART.phase = 'arrivee'; KART.porte = null; k.fini = KART.t; k.pose = 'cheer'; R.garage.n++; R.garage.repares += G.total; SAVE.xp = (SAVE.xp || 0) + G.total; KART.bilan = { garage: true, repares: G.repares, essais: G.essais, xp: G.total }; saveGame(); SFX.ok(); BRUITS.partez(); }
function podium() { couperMoteur(); KART.phase = 'podium'; KART.cam.tour = 0; if (sansPodium()) { const k = KART.moi, v = KART.fuite ? garer(KART.fuite.voleur, k) : k; KART.scenePodium = { x: (k.x + v.x) / 2, y: (k.y + v.y) / 2, z: k.z, sol: k.sol, yaw: k.yaw, v: 0, recul: KART.fuite ? 1.3 : 1 }; return; } const { P } = KART.piste, a = P.pts[Math.round(9.5 / P.pas)]; KART.scenePodium = { x: a.x, y: a.y, z: a.z, sol: a.z, yaw: Math.atan2(a.ty, a.tx) + Math.PI, v: 0 }; KART.podiumL = classer().slice(0, 3); }
