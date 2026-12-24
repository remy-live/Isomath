/* ★ Chasse de fête : pendant Noël, Halloween ou Pâques, jusqu'à six objets dorés (cadeaux, citrouilles, œufs) sont cachés dans chaque ville
   (moins s'il n'y a pas assez de cachettes dégagées).
   On les ramasse avec le bouton d'action. Sous l'objectif, une ligne dit combien il en reste et à combien de carreaux se trouve
   le plus proche (à vol d'oiseau) : on s'en sert comme d'un jeu de « chaud ou froid ». Les six trouvés : 5 pièces.
   Sauvegarde par ville et par fête dans prog(id).hunt. Dessin : render/actors.js (objets qui tournent). */
import { $ } from '../core/dom.js';
import { GRID, mulberry32 } from '../core/util.js';
import { SFX } from './audio.js';
import { EXPRESS } from './express.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { SIDE } from './sidequests.js';
import { W } from './world.js';
import { makeEgg, makeGift, makePumpkin } from '../geom/fetes.js';
import { GLR } from '../render/gl.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress } from '../ui/hud.js';
import { toast } from '../ui/toast.js';
import { colDist } from '../world/kit.js';

export const HUNT = { items: [], mesh: null, fete: null, text: '' };
export const HUNT_N = 6, HUNT_COINS = 5;

const GOLD = { noel: () => makeGift(0, 0, 0.17, '#f59e0b', '#fef08a'), halloween: () => makePumpkin(0, 0, 0.12, true), paques: () => makeEgg(0, 0, 0.11, '#fbbf24', '#fef08a') };
const NAME = { noel: ['cadeau doré', 'cadeaux dorés'], halloween: ['citrouille magique', 'citrouilles magiques'], paques: ['œuf doré', 'œufs dorés'] };

const state = () => { const p = prog(W.id); if (!p.hunt || p.hunt.fete !== HUNT.fete.id) p.hunt = { fete: HUNT.fete.id, found: [] }; return p.hunt; };

/* keep : points d'enquête à éviter (repère monde).
   On se tient aussi à l'écart des témoins : près d'eux, le bouton d'action sert à l'enquête. */
export function spawnHunt(C, keep) {
  if (HUNT.mesh) { GLR.free(HUNT.mesh); HUNT.mesh = null; }
  HUNT.items = []; HUNT.fete = C.fete || null;
  /* pas de chasse dans une mini-ville, ni pendant l'aventure (ses objets numérotés suffisent) */
  if (!HUNT.fete || C.mini || EXPRESS.mode === 'aventure') { HUNT.fete = null; updateHuntLine(); return; }
  const rnd = mulberry32(C.id.length * 313 + HUNT.fete.id.length * 29 + 1), { ox, oy } = C.math;
  /* cachettes : atteignables à pied, jamais sur une chaussée, à l'écart des points entiers (où se jouent les énigmes) */
  const seen = NAV.reachable(C.spawn.x, C.spawn.y), offRoad = (x, y) => [[0, 0], [0.15, 0], [-0.15, 0], [0, 0.15], [0, -0.15]].every(([dx, dy]) => C.roadAt(x + dx, y + dy) === 0);
  for (let t = 0; t < 30000 && HUNT.items.length < HUNT_N; t++) {
    const x = 0.6 + rnd() * (GRID - 1.2), y = 0.6 + rnd() * (GRID - 1.2), m = [x - ox, y - oy];
    if (!NAV.free(x, y) || !seen[NAV.cell(x, y)] || !offRoad(x, y) || Math.hypot(m[0] - Math.round(m[0]), m[1] - Math.round(m[1])) < 0.45) continue;
    if (HUNT.items.some(q => Math.hypot(q.x - x, q.y - y) < 1.8) || keep.some(p => Math.hypot(p[0] - x, p[1] - y) < 2.6) || [...C.npcs, ...SIDE.givers].some(n => Math.hypot(n.x - x, n.y - y) < 1.4) || Math.hypot(C.spawn.x - x, C.spawn.y - y) < 2) continue;
    if (C.col.some(k => colDist(k, x, y) < 0.3)) continue;
    if (C.wander.some(w => Math.hypot(w.x - x, w.y - y) < 0.7) || W.walkers.some(w => Math.hypot(w.x - x, w.y - y) < 0.7)) continue;   /* pas sur les pas des passants */
    /* de la place pour l'approcher : au moins cinq points libres et atteignables sur huit, à 0,4 autour */
    if ([0, 1, 2, 3, 4, 5, 6, 7].filter(k => { const px = x + Math.cos(k * Math.PI / 4) * 0.4, py = y + Math.sin(k * Math.PI / 4) * 0.4; return NAV.free(px, py) && seen[NAV.cell(px, py)]; }).length < 5) continue;
    /* dernière vérification, objet posé : on doit encore pouvoir arriver juste à côté (il ne ferme pas lui-même le seul passage) */
    const it = { i: HUNT.items.length, x, y, z: C.zAt(x, y), seed: rnd() * 6, col: { x, y, r: 0.13 } };
    solid(it, true); const path = NAV.path(C.spawn.x, C.spawn.y, x, y), end = path && path[path.length - 1]; solid(it, false);
    if (!end || Math.hypot(end[0] - x, end[1] - y) > 0.5) continue;
    HUNT.items.push(it);
  }
  HUNT.mesh = GLR.mesh([GOLD[HUNT.fete.id]()]);
  const found = state().found; for (const it of HUNT.items) { it.found = found.includes(it.i); if (!it.found) solid(it, true); }
  updateHuntLine();
}

const left = () => HUNT.items.filter(it => !it.found);

/* Un objet doré est solide tant qu'il n'est pas ramassé : on ne passe pas à travers (le détective comme les passants).
   Il apparaît après la construction de la ville : on ajoute son emprise et on ferme les cases de passage qu'il occupe, puis on les rend. */
function solid(it, on) {
  const C = W.C, N = NAV.N, cs = NAV.cs;
  if (on) { C.col.push(it.col); it.cells = []; }
  else C.col.splice(C.col.indexOf(it.col), 1);
  for (let j = Math.floor((it.y - 0.3) / cs); j <= Math.floor((it.y + 0.3) / cs); j++) for (let i = Math.floor((it.x - 0.3) / cs); i <= Math.floor((it.x + 0.3) / cs); i++) {
    if (i < 0 || j < 0 || i >= N || j >= N || Math.hypot((i + 0.5) * cs - it.x, (j + 0.5) * cs - it.y) > it.col.r + 0.135) continue;
    const c = j * N + i;
    if (on) { it.cells.push([c, NAV.cost[c]]); NAV.cost[c] = 0; }
  }
  if (!on) for (const [c, v] of it.cells) NAV.cost[c] = v;
}

/* L'objet doré à portée de main, ou null */
export function huntAction() {
  const P = W.player, it = left().find(q => Math.hypot(q.x - P.x, q.y - P.y) < 0.55);
  return it ? { kind: 'hunt', o: it, label: `${HUNT.fete.item.icon} Ramasser : ${NAME[HUNT.fete.id][0]}` } : null;
}

export function collectHunt(it) {
  const st = state(); it.found = true; st.found.push(it.i); SFX.ok(); solid(it, false);
  const n = HUNT.items.length - left().length;
  if (left().length) toast(`${HUNT.fete.item.icon} ${n}/${HUNT.items.length} ${NAME[HUNT.fete.id][1]} !`, 'ok');
  else { prog(W.id).coins += HUNT_COINS; openDlg([{ who: `${HUNT.fete.item.icon} Chasse terminée !`, text: `Tu as trouvé les ${HUNT.items.length} ${NAME[HUNT.fete.id][1]} de la ville. Voici ${HUNT_COINS} pièces ! (+${HUNT_COINS} 💰)` }]); }
  saveGame(); renderProgress(); updateHuntLine();
}

/* Ligne sous l'objectif : nombre trouvé et distance (en carreaux) du plus proche ; appelée régulièrement (le détective bouge) */
export function updateHuntLine() {
  const el = $('huntLine'), rest = left(); let t = '';
  if (HUNT.fete && rest.length && W.player && EXPRESS.mode !== 'tuto') {   /* pas pendant l'entraînement : la fiche n'y parle que de la consigne */
    const P = W.player, d = Math.min(...rest.map(q => Math.hypot(q.x - P.x, q.y - P.y))), n = HUNT.items.length - rest.length;
    t = `${HUNT.fete.item.icon} Chasse : ${n}/${HUNT.items.length} ${NAME[HUNT.fete.id][1]}. Le plus proche est ${d < 1 ? 'tout près : cherche bien !' : `à environ ${Math.round(d)} carreau${Math.round(d) > 1 ? 'x' : ''} (à vol d'oiseau).`}`;
  }
  if (t !== HUNT.text) { HUNT.text = t; el.textContent = t; el.classList.toggle('show', !!t); }
}
