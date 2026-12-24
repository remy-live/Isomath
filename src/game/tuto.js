/* Tutoriel guidé : une suite de petites missions (se déplacer, lire les axes, aller à un point, à un lieu,
   parler à un passant, mesurer, changer de vue, ouvrir le carnet). Chaque étape se valide toute seule. */
import { CITY_ORDER } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { endTutoChapter } from './adventure.js';
import { SFX } from './audio.js';
import { CFG, viewLocked } from './config.js';
import { toMath, toWorld } from './coords.js';
import { caseContext, EXPRESS, setMode } from './express.js';
import { burstConfetti } from './investigation.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { POV } from './pov.js';
import { profileSeen } from './profiles.js';
import { fingers, S } from './state.js';
import { W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { openHome, updateCard } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

export const TUTO = { i: 0, ctx: null, ev: {}, wait: 0, first: false };   /* first : c'est la présentation d'un nouveau joueur (game/welcome.js), qui finit au menu */

const fnc = v => String(v).replace('-', '−');

/* ★ Les étapes. text(c) : consigne ; guide(c) : tracés d'aide sur le plan ; done(c) : l'étape est-elle réussie ? ; at(c) : point à inspecter ;
   ui : l'élément de l'écran dont parle la consigne, qui clignote pendant l'étape */
export const TUTO_STEPS = [
  { title: 'Se déplacer', text: () => (fingers() ? 'Bienvenue, détective ! Touche le sol : le détective y va tout seul. Tu peux aussi le guider avec la manette ronde.' : 'Bienvenue, détective ! Déplace-toi avec les flèches du clavier (Maj pour courir), ou clique sur le sol : le détective y va tout seul.'),
    done: c => Math.hypot(W.player.x - c.start[0], W.player.y - c.start[1]) > 1.2 },
  { title: 'L\'abscisse', ui: 'coordPill', text: c => `Le plan a deux axes : celui des abscisses (rouge) et celui des ordonnées (bleu). En bas à gauche, ton GPS affiche tes coordonnées (abscisse ; ordonnée).\nPlace-toi sur la ligne verte, là où l'abscisse vaut ${fnc(c.T[0])}.`,
    guide: c => [['axis', [c.T[0], c.ymin], [c.T[0], c.ymax]]], done: c => Math.abs(toMath(W.player.x, W.player.y)[0] - c.T[0]) < 0.3 },
  { title: 'L\'ordonnée', ui: 'coordPill', text: c => `Parfait ! Maintenant, rejoins la ligne verte où l'ordonnée vaut ${fnc(c.T[1])}.`,
    guide: c => [['axis', [c.xmin, c.T[1]], [c.xmax, c.T[1]]]], done: c => Math.abs(toMath(W.player.x, W.player.y)[1] - c.T[1]) < 0.3 },
  { title: 'Un point', ui: 'btnAct', text: c => `Les deux à la fois : va au point (${fnc(c.T[0])} ; ${fnc(c.T[1])}), là où les deux lignes se croisent, puis appuie sur ${fingers() ? 'le gros bouton d’action, en bas à droite,' : 'Espace (ou sur le gros bouton d’action, en bas à droite)'} pour fouiller.`,
    guide: c => [['axis', [c.T[0], c.ymin], [c.T[0], c.ymax]], ['axis', [c.xmin, c.T[1]], [c.xmax, c.T[1]]], ['pt', c.T, '?']], at: c => c.T, done: () => TUTO.ev.inspected },
  { title: 'Un lieu', text: c => `Chaque lieu a une adresse : le point écrit sur son étiquette, au croisement juste à côté. Rends-toi à l'adresse de « ${c.poi.name} » : le point (${fnc(c.poiM[0])} ; ${fnc(c.poiM[1])}).`,
    guide: c => [['pt', c.poiM, c.poi.name]], done: c => Math.hypot(W.player.x - c.poiAt[0], W.player.y - c.poiAt[1]) < 0.6 || Math.hypot(W.player.x - c.poi.x, W.player.y - c.poi.y) < 1.35 },   /* à son adresse (le point de l'étiquette), ou tout contre le lieu */
  { title: 'Un passant', ui: 'btnAct', text: () => 'Les passants marqués « ? » posent une question de calcul, une seule chacun, qui rapporte une pièce 💰. Approche-toi de l\'un d\'eux, puis ' + (fingers() ? 'touche le bouton d\'action.' : 'parle-lui avec E.'),
    done: () => TUTO.ev.walker },
  { title: 'La règle', ui: 'btnTools', text: () => (fingers() ? 'La règle 📏 mesure les distances à vol d\'oiseau : ouvre « Outils » en haut, choisis « Règle », puis touche deux points du plan. La croix ✕ la range.' : 'La règle 📏 mesure les distances à vol d\'oiseau : appuie sur R (ou ouvre « Outils » en haut, puis « Règle »), puis clique deux points du plan.'),
    done: () => !!(S.rulerA && S.rulerB) },
  { title: 'Le point de vue', ui: 'btnPas', skip: () => viewLocked(), text: () => 'Glisse sur la ville pour la faire tourner (molette ou deux doigts : zoomer). Le bouton « Recentrer » remet tout en place.\nLa vue « Dans ses pas » suit le détective de dos. D\'habitude elle se gagne avec les affaires à 3 étoiles : ici, essaie-la gratuitement !',
    done: c => Math.abs(S.tYaw - c.yaw) > 0.4 || Math.abs(S.tPitch - c.pitch) > 0.25 || POV.on },
  { title: 'Le carnet', ui: 'btnBook', text: () => 'Ton carnet 📓 garde tes affaires résolues, tes étoiles et les suspects attrapés. Ouvre-le avec le bouton « Carnet » en haut.',
    done: () => TUTO.ev.book }
];

/* Contexte d'une ville : point d'entraînement atteignable proche de (6 ; 6), lieu le plus proche, bornes */
function buildCtx() {
  const X = caseContext(), P = W.player, C = W.C;
  const T = X.K.reduce((b, p) => (Math.hypot(p[0] - 6, p[1] - 6) < Math.hypot(b[0] - 6, b[1] - 6) ? p : b), X.K[0]);
  const pois = C.pois.filter(p => p.name && p.ax != null && p.ay != null && NAV.path(P.x, P.y, p.ax, p.ay));   /* ceux qui ont une adresse où l'on peut aller */
  const poi = pois.sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[Math.min(1, pois.length - 1)] || { name: 'la place', x: P.x + 2, y: P.y, ax: P.x + 2, ay: P.y };
  return { T, poi, poiAt: [poi.ax, poi.ay], poiM: toMath(poi.ax, poi.ay), start: [P.x, P.y], yaw: S.tYaw, pitch: S.tPitch, xmin: X.xmin, xmax: X.xmax, ymin: X.ymin, ymax: X.ymax };
}

const tutoCity = () => (CFG.lock.has('ville') && CFG.ville && CITY_ORDER.includes(CFG.ville) ? CFG.ville : 'grid');

export function startTuto() {
  EXPRESS.mode = 'tuto'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null;
  TUTO.i = 0; TUTO.ev = {}; TUTO.wait = 0;
  if (W.id !== tutoCity()) loadCity(tutoCity(), { quiet: true }); else onTutoCity();
}

/* Appelé à chaque ville chargée pendant le tutoriel */
export function onTutoCity() { TUTO.ctx = buildCtx(); enterStep(); }

/* ce dont parle la consigne clignote (un seul élément à la fois) ; rien ne clignote hors du tutoriel */
function pulse(id) { document.querySelectorAll('.tuto-pulse').forEach(e => e.classList.remove('tuto-pulse')); if (id && $(id)) $(id).classList.add('tuto-pulse'); }

function enterStep() {
  while (TUTO.i < TUTO_STEPS.length && TUTO_STEPS[TUTO.i].skip && TUTO_STEPS[TUTO.i].skip()) TUTO.i++;
  if (TUTO.i >= TUTO_STEPS.length) { finish(); return; }
  const st = TUTO_STEPS[TUTO.i], c = TUTO.ctx;
  c.start = [W.player.x, W.player.y]; c.yaw = S.tYaw; c.pitch = S.tPitch;
  TUTO.ev = {}; if (st.title === 'La règle') { S.rulerA = S.rulerB = null; }
  S.proof = st.guide ? { prims: st.guide(c), t: 0 } : null;
  pulse(st.ui);
  $('caseCard').classList.remove('collapsed'); $('btnFoldCase').textContent = '−';
  updateCard();
}

/* L'étape « à inspecter » vue par le reste du jeu */
export const tutoStep = () => { const st = TUTO_STEPS[TUTO.i]; return st && st.at && TUTO.ctx && !TUTO.ev.inspected ? { at: st.at(TUTO.ctx), r: 0.5 } : null; };

export function tutoSolved() {
  TUTO.ev.inspected = true; SFX.ok();
  const t = toWorld(TUTO.ctx.T); burstConfetti(t[0], t[1]);
}

export function tutoSkip() { TUTO.i++; enterStep(); }

export function tickTuto(dt) {
  if (EXPRESS.mode !== 'tuto') { if (TUTO.ctx) { TUTO.ctx = null; TUTO.first = false; pulse(null); } return; }   /* on a quitté le tutoriel en route */
  if (!TUTO.ctx || S.dlg) return;
  const st = TUTO_STEPS[TUTO.i]; if (!st) return;
  if (TUTO.wait > 0) { TUTO.wait -= dt; if (TUTO.wait <= 0) { TUTO.i++; enterStep(); } return; }
  if (st.done(TUTO.ctx)) { SFX.ok(); toast(`✔ ${st.title} : réussi !`, 'ok'); TUTO.wait = 0.9; }
}

function finish() {
  S.proof = null; pulse(null); updateCard();
  burstConfetti(W.player.x, W.player.y);
  if (TUTO.first) {   /* la présentation d'un nouveau joueur : elle finit au menu */
    TUTO.first = false; profileSeen();
    openDlg([{ who: '🎓 Tu es prêt !', text: 'Bravo, détective, tu connais tous les outils !\nAu menu, commence par « La grande enquête » : la première ville est toute petite, parfaite pour débuter.', buttons: [{ label: 'Aller au menu →', cls: 'green', fn: () => openHome() }] }]);
    return;
  }
  if (endTutoChapter()) return;   /* tutoriel joué comme premier chapitre de l'aventure : elle reprend la main */
  openDlg([{ who: '🎓 Tutoriel terminé', text: 'Bravo, détective, tu connais tous les outils ! Choisis maintenant ton aventure : la grande enquête du Compas d\'Or, ou des affaires express d\'une à deux minutes.',
    buttons: [{ label: '📁 Grande enquête', cls: '', fn: () => setMode('story') }, { label: '⚡ Affaires express →', cls: 'green', fn: () => setMode('express') }] }]);
}
