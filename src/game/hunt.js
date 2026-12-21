/* ★ Chasse de fête : pendant Noël, Halloween ou Pâques, six objets dorés (cadeaux, citrouilles, œufs) sont cachés dans chaque ville.
   On les ramasse avec le bouton d'action. Sous l'objectif, une ligne dit combien il en reste et à combien de carreaux se trouve
   le plus proche (à vol d'oiseau) : on s'en sert comme d'un jeu de « chaud ou froid ». Les six trouvés : 5 pièces.
   Sauvegarde par ville et par fête dans prog(id).hunt. Dessin : render/actors.js (objets qui tournent). */
import { $ } from '../core/dom.js';
import { mulberry32 } from '../core/util.js';
import { SFX } from './audio.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { W } from './world.js';
import { makeEgg, makeGift, makePumpkin } from '../geom/fetes.js';
import { GLR } from '../render/gl.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

export const HUNT = { items: [], mesh: null, fete: null, text: '' };
export const HUNT_N = 6, HUNT_COINS = 5;

const GOLD = { noel: () => makeGift(0, 0, 0.17, '#f59e0b', '#fef08a'), halloween: () => makePumpkin(0, 0, 0.12, true), paques: () => makeEgg(0, 0, 0.11, '#fbbf24', '#fef08a') };
const NAME = { noel: ['cadeau doré', 'cadeaux dorés'], halloween: ['citrouille magique', 'citrouilles magiques'], paques: ['œuf doré', 'œufs dorés'] };

const state = () => { const p = prog(W.id); if (!p.hunt || p.hunt.fete !== HUNT.fete.id) p.hunt = { fete: HUNT.fete.id, found: [] }; return p.hunt; };

/* X : contexte des affaires express (X.K = points entiers atteignables) ; keep : points d'enquête à éviter (repère monde).
   On se tient aussi à l'écart des témoins : près d'eux, le bouton d'action sert à l'enquête. */
export function spawnHunt(C, X, keep) {
  if (HUNT.mesh) { GLR.free(HUNT.mesh); HUNT.mesh = null; }
  HUNT.items = []; HUNT.fete = C.fete || null;
  if (!HUNT.fete || X.K.length < HUNT_N) { updateHuntLine(); return; }
  const rnd = mulberry32(C.id.length * 313 + HUNT.fete.id.length * 29 + 1), { ox, oy } = C.math;
  for (let t = 0; t < 600 && HUNT.items.length < HUNT_N; t++) {
    const k = X.K[Math.floor(rnd() * X.K.length)], x = k[0] + ox + (rnd() - 0.5) * 0.7, y = k[1] + oy + (rnd() - 0.5) * 0.7;
    if (!NAV.free(x, y) || HUNT.items.some(q => Math.hypot(q.x - x, q.y - y) < 3) || keep.some(p => Math.hypot(p[0] - x, p[1] - y) < 1.2) || C.npcs.some(n => Math.hypot(n.x - x, n.y - y) < 1.4) || Math.hypot(C.spawn.x - x, C.spawn.y - y) < 2) continue;
    HUNT.items.push({ i: HUNT.items.length, x, y, z: C.zAt(x, y), seed: rnd() * 6 });
  }
  HUNT.mesh = GLR.mesh([GOLD[HUNT.fete.id]()]);
  const found = state().found; for (const it of HUNT.items) it.found = found.includes(it.i);
  updateHuntLine();
}

const left = () => HUNT.items.filter(it => !it.found);

/* L'objet doré à portée de main, ou null */
export function huntAction() {
  const P = W.player, it = left().find(q => Math.hypot(q.x - P.x, q.y - P.y) < 0.55);
  return it ? { kind: 'hunt', o: it, label: `${HUNT.fete.item.icon} Ramasser : ${NAME[HUNT.fete.id][0]}` } : null;
}

export function collectHunt(it) {
  const st = state(); it.found = true; st.found.push(it.i); SFX.ok();
  const n = HUNT.items.length - left().length;
  if (left().length) toast(`${HUNT.fete.item.icon} ${n}/${HUNT.items.length} ${NAME[HUNT.fete.id][1]} !`, 'ok');
  else { prog(W.id).coins += HUNT_COINS; openDlg([{ who: `${HUNT.fete.item.icon} Chasse terminée !`, text: `Tu as trouvé les ${HUNT.items.length} ${NAME[HUNT.fete.id][1]} de la ville. Voici ${HUNT_COINS} pièces ! (+${HUNT_COINS} 🪙)` }]); }
  saveGame(); renderProgress(); updateHuntLine();
}

/* Ligne sous l'objectif : nombre trouvé et distance (en carreaux) du plus proche ; appelée régulièrement (le détective bouge) */
export function updateHuntLine() {
  const el = $('huntLine'), rest = left(); let t = '';
  if (HUNT.fete && rest.length && W.player) {
    const P = W.player, d = Math.min(...rest.map(q => Math.hypot(q.x - P.x, q.y - P.y))), n = HUNT.items.length - rest.length;
    t = `${HUNT.fete.item.icon} Chasse : ${n}/${HUNT.items.length} ${NAME[HUNT.fete.id][1]}. Le plus proche est ${d < 1 ? 'tout près : cherche bien !' : `à environ ${Math.round(d)} carreau${Math.round(d) > 1 ? 'x' : ''} (à vol d'oiseau).`}`;
  }
  if (t !== HUNT.text) { HUNT.text = t; el.textContent = t; el.classList.toggle('show', !!t); }
}
