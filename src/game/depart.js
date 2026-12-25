/* Le départ d'un nouveau joueur (mode 'depart') : deux minutes, sur la Clairière (game/ile.js joue les scènes). On poursuit un chat qui a volé un croissant ; ensuite, la grande enquête commence.
   Une seule chose à la fois, et chaque chose arrive quand l'histoire en a besoin :
     rien que le détective et le chat, vus de dessus : on marche ; l'axe des abscisses pousse, puis l'axe des ordonnées, puis le quadrillage : un point ; on fouille ;
     puis l'île se relève en 3D et une maison sort de terre : on tourne autour pour voir derrière, on s'approche pour lire de tout près,
     on touche « Plan » pour tout remettre droit, et l'on finit seul. */
import { CITY_ORDER } from '../cities/index.js';
import { endDepartChapter, skipDepartChapter } from './adventure.js';
import { toMath, toWorld } from './coords.js';
import { setMode } from './express.js';
import { catGo, DEPART, departPlan, herePt, leaveDepart, lookAt, nearPt, playScenes, putCat, putHero, showCat, stopped } from './ile.js';
import { fireworks } from './investigation.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { profileSeen } from './profiles.js';
import { isDone, SAVE, saveGame } from './save.js';
import { inSight } from './sight.js';
import { fingers, S } from './state.js';
import { emote, W } from './world.js';
import { MARKS } from '../render/guide-marks.js';

const HIDE = [4.95, 4.9], DEN = [2, 3];   /* HIDE : la cachette du chat, derrière la maison ; DEN : son dernier refuge */
const drop = (trace, p, a, s = 2.6) => { const w = toWorld(p); W.C.decoys.push({ trace, x: w[0], y: w[1], a, s }); };

const SCENES = [
  { view: 'ile', text: 'Un chat a volé un croissant ! À toi de jouer, détective.', btn: 'Jouer',
    enter: () => { putCat(1.4, 3.6, 0); catGo([[1.4, 3.6], [4, 3.4], [6.1, 3]], 0.9, () => showCat(false)); } },
  { view: 'dessus', walk: true, text: () => (fingers() ? 'Touche le rond jaune : le détective y va.' : 'Clique sur le rond jaune : le détective y va.'), ring: [3, 3], hand: 'tap',
    enter: () => showCat(false), done: () => nearPt([3, 3], 0.4), bravo: 'Bravo ! Tu sais marcher.' },
  { view: 'dessus', walk: true, text: 'Voici l\'axe des abscisses. Il compte vers la droite. Va jusqu\'au 5 !', red: 5, goal: [5, 3], hand: 'tap', grow: [0],
    enter: () => drop('miettes', [5, 3], 0.4), done: () => stopped() && Math.abs(herePt()[0] - 5) < 0.3, bravo: 'Des miettes de croissant ! Tu es à l\'abscisse 5.' },
  { view: 'dessus', walk: true, text: 'Voici l\'axe des ordonnées. Il compte vers le haut. Va jusqu\'au 1 !', blue: 1, goal: [5, 1], hand: 'tap', grow: [1],
    done: () => stopped() && Math.abs(herePt()[1] - 1) < 0.3, bravo: 'Parfait ! Tu es à l\'ordonnée 1.' },
  { view: 'dessus', walk: true, me: true, text: 'Un point, c\'est les deux ensemble. Va au point (3 ; 5) !', red: 3, blue: 5, goal: [3, 5], hand: 'tap', grid: true,
    done: () => stopped() && nearPt([3, 5], 0.35), bravo: 'Oui ! 3 pour l\'abscisse, 5 pour l\'ordonnée.' },
  { view: 'dessus', text: 'Il y a quelque chose par terre…', btn: 'Fouiller',
    act: () => { drop('pattes', [3.05, 5], Math.PI, 3.4); putHero(3, 4.35); lookAt('loupe', 0.9); }, bravo: 'Des traces de pattes ! Le chat est tout près.' },
  { view: 'relief', dur: 2.6, text: 'Et maintenant… tout en relief !', btn: 'Continuer',
    enter: () => { putCat(HIDE[0], HIDE[1], -0.6); putHero(4, 1.6, 1.4); W.player.sc = 1.6; buildHouse(); } },
  { view: 'relief', turn: true, hand: 'swipe', text: () => (fingers() ? 'Le chat est derrière la maison. Glisse ton doigt pour tourner autour.' : 'Le chat est derrière la maison. Fais glisser la souris pour tourner autour.'),
    done: () => [[0, 0.05], [0, 0.35], [0.15, 0.2], [-0.15, 0.2]].every(([d, z]) => inSight(DEPART.cat.x + d, DEPART.cat.y - d, z, S.yaw, S.pitch)), hold: 0.35, show: () => { S.tYaw += 1.1; }, won: () => { DEPART.cat.hop = 1.4; lookAt('chat', 0.7); showMedal(); }, bravo: 'Le voilà ! Il porte une médaille.' },
  { view: 'chat', turn: true, zoom: true, hand: 'pinch', text: () => (fingers() ? 'Écarte deux doigts, ou touche +, pour lire sa médaille.' : 'Tourne la molette, ou clique sur +, pour lire sa médaille.'), enter: () => showMedal(),
    done: () => S.zoom > 2.75, hold: 0.2, show: () => { S.tZoom = 3.2; }, won: () => showMedal(), bravo: 'On lit (2 ; 3). C\'est sa cachette !' },
  { view: 'relief', dur: 1.2, turn: true, plan: true, hand: 'plan', text: 'Le chat file ! Tu es perdu ? Touche Plan : tout se remet droit.',
    enter: () => { const p = NAV.path(...toWorld([4.95, 5.2]), ...toWorld(DEN)) || [toWorld(DEN)]; catGo([...p.map(q => toMath(...q)), DEN], 2.4, () => { DEPART.cat.sit = true; }); },
    done: () => DEPART.view === 'dessus' && !DEPART.run, show: () => departPlan(), bravo: 'Voilà ! Touche encore Plan si tu veux revenir en relief.' },
  { walk: true, turn: true, plan: true, me: true, text: 'Rattrape le chat au point (2 ; 3) !', goal: [2, 3], help: true,
    done: () => stopped() && Math.hypot(W.player.x - DEPART.cat.x, W.player.y - DEPART.cat.y) < 0.6, won: () => { lookAt('relief', 1.2); fireworks(); emote(W.player, 'cheer', 4); }, bravo: 'Attrapé ! Bravo, détective !' },
  { view: 'relief', turn: true, text: 'Le chat cachait aussi ceci : un morceau du Compas d\'Or, volé au musée !', btn: 'Continuer' },
  { view: 'relief', turn: true, text: 'Les autres morceaux sont cachés de ville en ville. En route, détective !', btn: 'C\'est parti' }
];
/* la maison sort de terre : à partir de là, on ne la traverse plus */
function buildHouse() { const C = W.C, h = C.house; if (h.col.length) { C.col.push(...h.col); h.col = []; NAV.build(C); } h.rise = true; }
/* la médaille, à la hauteur de la tête du chat */
const showMedal = () => { const k = DEPART.cat; MARKS.medal = { x: k.x, y: k.y, z: 0.98, text: '(2 ; 3)' }; };

export function startDepart() { playScenes(SCENES, { axes: 0, grid: false, end: endDepart }); }
/* Fini : on part pour la première ville qui n'est pas résolue. Passé : pour le Hameau. Chapitre de l'Aventure : c'est elle qui reprend. */
function endDepart(skipped) {
  profileSeen();
  if (skipped) { if (skipDepartChapter()) return; setMode('story'); loadCity('hameau'); return; }
  SAVE.depart = true; saveGame(); leaveDepart(); if (endDepartChapter()) return;
  setMode('story'); loadCity(CITY_ORDER.find(id => !isDone(id)) || 'hameau');
}
