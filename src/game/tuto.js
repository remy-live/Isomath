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
import { S } from './state.js';
import { W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { updateCard } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

export const TUTO = { i: 0, ctx: null, ev: {}, wait: 0 };

const fnc = v => String(v).replace('-', '−');

/* ★ Les étapes. text(c) : consigne ; guide(c) : tracés d'aide sur le plan ; done(c) : l'étape est-elle réussie ? ; at(c) : point à inspecter */
export const TUTO_STEPS = [
  { title: 'Se déplacer', text: () => 'Bienvenue, détective ! Déplace-toi avec les flèches ou les touches Z Q S D (Maj pour courir). Sur tablette, touche le sol : le détective y va tout seul.',
    done: c => Math.hypot(W.player.x - c.start[0], W.player.y - c.start[1]) > 1.2 },
  { title: 'L\'abscisse', text: c => `Le plan a deux axes : celui des abscisses (rouge) et celui des ordonnées (bleu). En bas à gauche, ton GPS affiche tes coordonnées (abscisse ; ordonnée).\nPlace-toi sur la ligne verte, là où l'abscisse vaut ${fnc(c.T[0])}.`,
    guide: c => [['axis', [c.T[0], c.ymin], [c.T[0], c.ymax]]], done: c => Math.abs(toMath(W.player.x, W.player.y)[0] - c.T[0]) < 0.3 },
  { title: 'L\'ordonnée', text: c => `Parfait ! Maintenant, rejoins la ligne verte où l'ordonnée vaut ${fnc(c.T[1])}.`,
    guide: c => [['axis', [c.xmin, c.T[1]], [c.xmax, c.T[1]]]], done: c => Math.abs(toMath(W.player.x, W.player.y)[1] - c.T[1]) < 0.3 },
  { title: 'Un point', text: c => `Les deux à la fois : va au point (${fnc(c.T[0])} ; ${fnc(c.T[1])}), là où les deux lignes se croisent, puis appuie sur Espace (ou sur le gros bouton d’action, en bas à droite) pour fouiller.`,
    guide: c => [['axis', [c.T[0], c.ymin], [c.T[0], c.ymax]], ['axis', [c.xmin, c.T[1]], [c.xmax, c.T[1]]], ['pt', c.T, '?']], at: c => c.T, done: () => TUTO.ev.inspected },
  { title: 'Un lieu', text: c => `Les étiquettes des lieux indiquent leurs coordonnées. Rends-toi à : ${c.poi.name}.`,
    guide: c => [['pt', c.poiM, c.poi.name]], done: c => Math.hypot(W.player.x - c.poi.x, W.player.y - c.poi.y) < 1.35 },
  { title: 'Un passant', text: () => 'Les passants marqués « ? » posent une question de calcul, une seule chacun, qui rapporte une pièce 🪙. Approche-toi de l\'un d\'eux et parle-lui avec E.',
    done: () => TUTO.ev.walker },
  { title: 'La règle', text: () => 'La règle 📏 mesure les distances à vol d\'oiseau : appuie sur R (ou ouvre « Outils » en haut, puis « Règle »), puis clique deux points du plan.',
    done: () => !!(S.rulerA && S.rulerB) },
  { title: 'Le point de vue', skip: () => viewLocked(), text: () => 'Glisse sur la ville pour la faire tourner (molette ou deux doigts : zoomer). Le bouton « Recentrer » remet tout en place.\nEn bas, la vue « Dans ses pas » suit le détective de dos. D\'habitude elle se gagne avec les affaires à 3 étoiles : ici, essaie-la gratuitement !',
    done: c => Math.abs(S.tYaw - c.yaw) > 0.4 || Math.abs(S.tPitch - c.pitch) > 0.25 || POV.on },
  { title: 'Le carnet', text: () => 'Ton carnet 📓 garde tes affaires résolues, tes étoiles et les suspects attrapés. Ouvre-le avec le bouton « Carnet » en haut.',
    done: () => TUTO.ev.book }
];

/* Contexte d'une ville : point d'entraînement atteignable proche de (6 ; 6), lieu le plus proche, bornes */
function buildCtx() {
  const X = caseContext(), P = W.player, C = W.C;
  const T = X.K.reduce((b, p) => (Math.hypot(p[0] - 6, p[1] - 6) < Math.hypot(b[0] - 6, b[1] - 6) ? p : b), X.K[0]);
  const pois = C.pois.filter(p => p.name && NAV.path(P.x, P.y, p.x, p.y));
  const poi = pois.sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[Math.min(1, pois.length - 1)] || { name: 'la place', x: P.x + 2, y: P.y };
  return { T, poi, poiM: toMath(poi.x, poi.y), start: [P.x, P.y], yaw: S.tYaw, pitch: S.tPitch, xmin: X.xmin, xmax: X.xmax, ymin: X.ymin, ymax: X.ymax };
}

const tutoCity = () => (CFG.lock.has('ville') && CFG.ville && CITY_ORDER.includes(CFG.ville) ? CFG.ville : 'grid');

export function startTuto() {
  EXPRESS.mode = 'tuto'; EXPRESS.running = false; EXPRESS.cur = null; EXPRESS.daily = null;
  TUTO.i = 0; TUTO.ev = {}; TUTO.wait = 0;
  if (W.id !== tutoCity()) loadCity(tutoCity(), { quiet: true }); else onTutoCity();
}

/* Appelé à chaque ville chargée pendant le tutoriel */
export function onTutoCity() { TUTO.ctx = buildCtx(); enterStep(); }

function enterStep() {
  while (TUTO.i < TUTO_STEPS.length && TUTO_STEPS[TUTO.i].skip && TUTO_STEPS[TUTO.i].skip()) TUTO.i++;
  if (TUTO.i >= TUTO_STEPS.length) { finish(); return; }
  const st = TUTO_STEPS[TUTO.i], c = TUTO.ctx;
  c.start = [W.player.x, W.player.y]; c.yaw = S.tYaw; c.pitch = S.tPitch;
  TUTO.ev = {}; if (st.title === 'La règle') { S.rulerA = S.rulerB = null; }
  S.proof = st.guide ? { prims: st.guide(c), t: 0 } : null;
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
  if (EXPRESS.mode !== 'tuto' || !TUTO.ctx || S.dlg) return;
  const st = TUTO_STEPS[TUTO.i]; if (!st) return;
  if (TUTO.wait > 0) { TUTO.wait -= dt; if (TUTO.wait <= 0) { TUTO.i++; enterStep(); } return; }
  if (st.done(TUTO.ctx)) { SFX.ok(); toast(`✔ ${st.title} : réussi !`, 'ok'); TUTO.wait = 0.9; }
}

function finish() {
  S.proof = null; updateCard();
  burstConfetti(W.player.x, W.player.y);
  if (endTutoChapter()) return;   /* tutoriel joué comme premier chapitre de l'aventure : elle reprend la main */
  openDlg([{ who: '🎓 Tutoriel terminé', text: 'Bravo, détective, tu connais tous les outils ! Choisis maintenant ton aventure : la grande enquête du Compas d\'Or, ou des affaires express d\'une à deux minutes.',
    buttons: [{ label: '📁 Grande enquête', cls: '', fn: () => setMode('story') }, { label: '⚡ Affaires express →', cls: 'green', fn: () => setMode('express') }] }]);
}
