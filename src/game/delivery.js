/* Livraisons : retrouver un objet (un animal perdu) parmi plusieurs qui se ressemblent, et l'apporter à quelqu'un.
   Un objectif de livraison (étape de grande enquête ou affaire express) porte :
     deliver: { item: { name, kind, col, col2 }, spots: [[x, y], …] (repère maths, le PREMIER est le bon),
                to: { name, look, at: [x, y] } (affaire express ; dans la grande enquête, c'est le témoin de l'étape),
                wrong(p) → ce que répond le destinataire si on lui apporte celui trouvé en p }
   Touche Espace : prendre l'animal, l'échanger contre un autre, le donner. Une mauvaise livraison est une erreur. */
import { SFX } from './audio.js';
import { LOOKS } from './characters.js';
import { toWorld } from './coords.js';
import { W } from './world.js';
import { toast } from '../ui/toast.js';

export const DELIV = { obj: null, items: [], carried: null, npc: null };

const cap = s => s[0].toUpperCase() + s.slice(1);

/* aussi appelé au chargement d'une ville : ses personnages et ses animaux sont neufs, la livraison en cours y est recréée à l'image suivante */
export function resetDelivery() { W.pets = W.pets.filter(d => !d.deliv); W.npcs = W.npcs.filter(n => !n.deliv); DELIV.items = []; DELIV.carried = null; DELIV.obj = null; DELIV.npc = null; }

/* destinataire : le témoin de l'étape (grande enquête), ou un personnage créé pour l'affaire express */
const receiverOf = d => d.deliver.to || { name: d.who.name, at: d.at };

/* appelé à chaque image avec l'objectif en cours : (re)crée les animaux quand l'objectif change */
export function syncDelivery(goal) {
  const d = goal && goal.deliver ? goal : null;
  if (d === DELIV.obj) return;
  resetDelivery(); if (!d) return;
  DELIV.obj = d;
  if (d.who) DELIV.npc = W.npcs.find(n => n.id === d.who.id) || null;
  else {
    const to = d.deliver.to, [x, y] = toWorld(to.at), P = W.player;
    DELIV.npc = { kind: 'npc', deliv: true, id: 'deliv-to', name: cap(to.name), look: LOOKS[to.look], x, y, z: W.C.zAt(x, y), yaw: Math.atan2(P.y - y, P.x - x), yaw0: 0, sc: 1.15, seed: x * 3 + y, phase: 0, mv: 0, step: -1, hidden: false };
    W.npcs.push(DELIV.npc);
  }
  DELIV.items = d.deliver.spots.map((sp, i) => {
    const [x, y] = toWorld(sp), it = d.deliver.item;
    const pet = { kind: it.kind || 'cat', deliv: true, col: it.col, col2: it.col2, x, y, z: W.C.zAt(x, y), yaw: i * 1.3, phase: 0, mv: 0, seed: 21 + i, sc: 1, sit: true };
    W.pets.push(pet);
    return { pet, spot: sp, good: i === 0 };
  });
}

/* le destinataire de la livraison, s'il est tout près */
function nearReceiver() {
  const n = DELIV.npc; if (!n) return null;
  return Math.hypot(W.player.x - n.x, W.player.y - n.y) < 0.9 ? receiverOf(DELIV.obj) : null;
}

/* ce que la touche Espace fera ici (null : rien à voir avec la livraison) */
export function deliveryAction() {
  if (!DELIV.obj) return null;
  const P = W.player, name = DELIV.obj.deliver.item.name;
  const to = nearReceiver();
  if (to && DELIV.carried) return { kind: 'give', label: `🎁 Donner ${name} à ${to.name.toLowerCase()}` };
  let best = null, bd = 0.5;
  for (const it of DELIV.items) { if (it === DELIV.carried) continue; const dd = Math.hypot(it.pet.x - P.x, it.pet.y - P.y); if (dd < bd) { bd = dd; best = it; } }
  if (best) return { kind: 'take', item: best, label: DELIV.carried ? `🔄 Échanger contre celui-ci` : `🐾 Prendre ${name}` };
  return null;
}

/* exécute l'action ; onGood() quand la bonne livraison est faite, onBad() pour compter une erreur */
export function doDeliveryAction(a, onGood, onBad) {
  const d = DELIV.obj.deliver;
  if (a.kind === 'take') {
    if (DELIV.carried) { const c = DELIV.carried; c.pet.x = a.item.pet.x + 0.25; c.pet.y = a.item.pet.y; c.pet.sit = true; c.pet.mv = 0; }   /* échange : on repose l'autre ici */
    DELIV.carried = a.item; a.item.pet.sit = false; SFX.click();
    toast(`${cap(d.item.name)} te suit. Apporte-le à ${receiverOf(DELIV.obj).name.toLowerCase()}.`, 'ok'); return;
  }
  if (a.kind === 'give') {
    if (DELIV.carried.good) { SFX.ok(); onGood(); return; }
    SFX.warn(); toast(d.wrong(DELIV.carried.spot), 'warn'); onBad();   /* spot : là où on l'avait trouvé */
  }
}

/* l'animal porté suit le détective */
export function followDelivery(dt) {
  const c = DELIV.carried; if (!c) return;
  const P = W.player, d = c.pet, dx = P.x - d.x, dy = P.y - d.y, dd = Math.hypot(dx, dy), gap = 0.28;
  if (dd > 4) { d.x = P.x; d.y = P.y; }
  else if (dd > gap) { const st = Math.min(dd - gap, dt * (1.4 + dd * 3)); d.x += dx / dd * st; d.y += dy / dd * st; d.yaw = Math.atan2(dy, dx); d.phase += st * 40; }
  d.mv += ((dd > gap + 0.03 ? 1 : 0) - d.mv) * Math.min(1, dt * 10); d.sit = d.mv < 0.1; d.z = W.C.zAt(d.x, d.y);
}
