/* Fouiller le décor : un cadeau, une poubelle, une boîte aux lettres, un tonneau… On s'approche, on ouvre : il y a dedans une petite surprise, ou une pièce.
   Cela ne fait pas avancer l'enquête et ne coûte rien. Chaque chose ne s'ouvre qu'une fois (prog(id).opened), et chaque ville cache COINS pièces, toujours aux mêmes endroits.
   Ce sont les objets à regarder (C.looks) dont la sorte est dans BOXES. Le couvercle d'un cadeau se soulève pour de bon (addGift). */
import { M4 } from '../core/math3d.js';
import { hashStr } from '../core/util.js';
import { SFX } from './audio.js';
import { EXPRESS } from './express.js';
import { burstConfetti, walkTo } from './investigation.js';
import { prog, saveGame } from './save.js';
import { W } from './world.js';
import { makeGiftParts } from '../geom/fetes.js';
import { renderProgress } from '../ui/hud.js';
import { toast } from '../ui/toast.js';
import { addLook, colCirc } from '../world/kit.js';

const COINS = 3;
export const BOXES = {
  gift: { label: '🎁 Ouvrir le cadeau', in: ['Une toupie ! Elle tourne, elle tourne…', 'Des moufles en laine. Elles sont bien trop petites pour toi !', 'Un tangram : 7 pièces pour faire mille dessins.', 'Un autre cadeau, plus petit. Et dedans… un autre encore !', 'Un yo-yo rouge.', 'Une boîte de crayons de couleur.'] },
  egg: { label: '🥚 Ouvrir l\'œuf', in: ['Un petit chocolat !', 'Un poussin en sucre.', 'Un bonbon au caramel.'] },
  pumpkin: { label: '🎃 Regarder dedans', in: ['Un bonbon à la réglisse.', 'Une araignée… en plastique !', 'Une bougie éteinte.'] },
  trash: { label: '🗑️ Fouiller la poubelle', in: ['Une peau de banane. Beurk !', 'Une chaussette toute seule.', 'Un vieux journal, sans rien d\'intéressant.', 'Une souris ! Elle file se cacher.'] },
  mailbox: { label: '✉️ Ouvrir la boîte aux lettres', in: ['Une carte postale du bord de mer.', 'Une lettre qui n\'est pas pour toi. Tu la remets en place.', 'Un mot : « Merci, détective ! »'] },
  barrels: { label: '🛢️ Fouiller les tonneaux', in: ['Des pommes bien rouges.', 'Du jus de raisin.', 'Une souris ! Elle file se cacher.'] },
  planter: { label: '🌷 Fouiller le bac à fleurs', in: ['Un ver de terre. Bonjour !', 'Une graine de tournesol.', 'Un joli caillou rond.'] },
  booth: { label: '☎️ Fouiller la cabine', in: ['Un numéro griffonné, à moitié effacé.', 'Un vieux ticket de bus.', 'Personne au bout du fil.'] }
};

const keyOf = l => `${l.k}@${l.x.toFixed(1)},${l.y.toFixed(1)}`;
const opened = l => (prog(W.id).opened || []).includes(keyOf(l));
const boxes = () => W.C.looks.filter(l => BOXES[l.k]);
export const canOpen = l => EXPRESS.mode === 'story' && !!BOXES[l.k] && !opened(l);

/* Un cadeau posé au sol : la boîte reste dans le décor, le couvercle est une pièce à part, qui se soulève et se pose à côté */
export function addGift(C, x, y, s, col, rib) {
  const { box, lid } = makeGiftParts(s, col, rib), g = { x, y, u: 0, open: false };
  C.parts.push(box(x, y)); colCirc(C, x, y, 0.11); addLook(C, 'gift', x, y, 0.41); C.looks[C.looks.length - 1].gift = g;
  C.anim.push({ parts: [lid], fn: () => { if (g.open && g.u < 1) g.u = Math.min(1, g.u + 0.035); const k = g.u; return M4.mul(M4.T(x + k * s * 1.12, y - k * s * 0.2, s * 0.66 * (1 - k) + Math.sin(k * Math.PI) * s * 1.3), M4.RZ(k * 1.1), M4.RY(Math.sin(k * Math.PI) * 0.7)); } });
}
/* au chargement : ce qui a déjà été ouvert le reste */
export function restoreBoxes() { for (const l of boxes()) if (l.gift && opened(l)) Object.assign(l.gift, { u: 1, open: true }); }

/* la chose à ouvrir à portée de main, ou null */
export function boxAction() {
  const P = W.player; let best = null, bd = 1;
  for (const l of boxes()) { const d = Math.hypot(l.x - P.x, l.y - P.y) / l.r; if (d < bd && canOpen(l)) { bd = d; best = l; } }
  return best && { kind: 'box', o: best, label: BOXES[best.k].label };
}
export function openBox(l) {
  const p = prog(W.id), P = W.player, order = boxes().sort((a, b) => hashStr(W.id + keyOf(a)) - hashStr(W.id + keyOf(b))), coin = order.indexOf(l) < COINS, list = BOXES[l.k].in;
  P.yaw = Math.atan2(l.y - P.y, l.x - P.x); P.anim = 'inspect'; P.animT = 0.9; if (l.gift) l.gift.open = true;
  (p.opened || (p.opened = [])).push(keyOf(l)); if (coin) p.coins++; saveGame(); renderProgress();
  if (coin) { SFX.ok(); burstConfetti(l.x, l.y); } else SFX.click();
  toast(coin ? 'Une pièce d\'or ! +1 💰' : list[hashStr(keyOf(l)) % list.length], coin ? 'ok' : '');
}
/* toucher un cadeau ou une poubelle : le détective y va, et l'ouvre */
export function tapBox(sx, sy, cam) {
  const l = boxes().find(q => { const s = cam.proj(q.x, q.y, 0.1); return canOpen(q) && Math.hypot(s.x - sx, s.y - sy) < Math.max(20, cam.scale * 0.16); }); if (!l) return false;
  const P = W.player, a = Math.atan2(P.y - l.y, P.x - l.x), go = () => { if (canOpen(l) && Math.hypot(l.x - P.x, l.y - P.y) < l.r + 0.25) openBox(l); };
  if (Math.hypot(l.x - P.x, l.y - P.y) < l.r) go(); else walkTo(l.x + Math.cos(a) * l.r * 0.8, l.y + Math.sin(a) * l.r * 0.8, go);
  return true;
}
