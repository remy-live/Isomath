/* ★ Garde-robe du détective : objets achetés avec les pièces 🪙, certains réservés à un grade.
   Pièces : une par question de passant réussie (grande enquête) et une par étoile gagnée en affaire express.
   Un objet = { id, slot, label, price, grade (indice dans GRADES, facultatif), set (champs de l'apparence) }. */
import { CITY_ORDER } from '../cities/index.js';
import { prog, SAVE, saveGame } from './save.js';
import { gradeIndex, GRADES } from './skills.js';

export const SLOTS = [['hat', 'Chapeaux'], ['coat', 'Manteaux'], ['acc', 'Accessoires'], ['pet', 'Compagnon']];

export const ITEMS = [
  { id: 'cap', slot: 'hat', label: '🧢 Casquette', price: 4, set: { hat: 'cap', hatCol: '#1d4ed8' } },
  { id: 'beret', slot: 'hat', label: '🎨 Béret rouge', price: 5, set: { hat: 'beret', hatCol: '#b91c1c' } },
  { id: 'straw', slot: 'hat', label: '👒 Chapeau de paille', price: 8, set: { hat: 'straw' } },
  { id: 'toque', slot: 'hat', label: '👨‍🍳 Toque', price: 10, set: { hat: 'toque' } },
  { id: 'helmet', slot: 'hat', label: '⛑️ Casque de chantier', price: 12, set: { hat: 'helmet', hatCol: '#facc15' } },
  { id: 'goldhat', slot: 'hat', label: '🎩 Feutre doré', price: 20, grade: 3, set: { hat: 'fedora', hatCol: '#ca8a04' } },
  { id: 'blue', slot: 'coat', label: '🔵 Imper bleu', price: 6, set: { coat: '#1d4ed8', collar: '#bfdbfe' } },
  { id: 'red', slot: 'coat', label: '🔴 Imper rouge', price: 6, set: { coat: '#b91c1c', collar: '#fecaca' } },
  { id: 'green', slot: 'coat', label: '🟢 Veste forêt', price: 6, set: { coat: '#15803d', collar: '#bbf7d0' } },
  { id: 'violet', slot: 'coat', label: '🟣 Cape violette', price: 9, set: { coat: '#6d28d9', collar: '#ddd6fe', long: true } },
  { id: 'black', slot: 'coat', label: '⚫ Trench noir', price: 12, grade: 2, set: { coat: '#18181b', collar: '#e4e4e7', pant: '#27272a' } },
  { id: 'chief', slot: 'coat', label: '⭐ Uniforme de commissaire', price: 25, grade: 4, set: { coat: '#1e3a8a', collar: '#facc15', pant: '#1e293b' } },
  { id: 'backpack', slot: 'acc', label: '🎒 Sac à dos', price: 6, set: { acc: 'backpack', accCol: '#f59e0b' } },
  { id: 'bag', slot: 'acc', label: '👜 Sacoche', price: 6, set: { acc: 'bag', accCol: '#92400e' } },
  { id: 'umbrella', slot: 'acc', label: '☂️ Parapluie', price: 8, set: { acc: 'umbrella', accCol: '#ec4899' } },
  { id: 'dog', slot: 'pet', label: '🐕 Chien pisteur', price: 15, grade: 1, set: { kind: 'dog', col: '#b45309', col2: '#92400e' } },
  { id: 'cat', slot: 'pet', label: '🐈 Chat complice', price: 15, grade: 1, set: { kind: 'cat', col: '#f8fafc', col2: '#94a3b8' } },
  { id: 'goldpet', slot: 'pet', label: '🦊 Renard doré', price: 30, grade: 5, set: { kind: 'dog', col: '#f59e0b', col2: '#fde68a' } }
];

export function wardrobe() {
  const w = SAVE.wardrobe || (SAVE.wardrobe = {});
  w.owned ??= []; w.spent ??= 0; w.worn ??= {};
  return w;
}

/* Pièces gagnées partout, moins celles dépensées */
export function coinsEarned() {
  let n = 0; for (const id of CITY_ORDER) n += prog(id).coins;
  return n + ((SAVE.express && SAVE.express.coins) || 0);
}
export const coinsLeft = () => coinsEarned() - wardrobe().spent;

export const currentGrade = () => gradeIndex((SAVE.express && SAVE.express.skills) || {});

/* état d'un objet pour la boutique */
export function itemState(it) {
  const w = wardrobe();
  if (w.owned.includes(it.id)) return w.worn[it.slot] === it.id ? 'worn' : 'owned';
  if ((it.grade || 0) > currentGrade()) return 'locked';
  return coinsLeft() >= it.price ? 'buyable' : 'expensive';
}

/* acheter, porter ou retirer ; renvoie un message */
export function useItem(id) {
  const it = ITEMS.find(i => i.id === id), w = wardrobe(); if (!it) return '';
  const st = itemState(it);
  if (st === 'locked') return `🔒 Réservé au grade ${GRADES[it.grade].label}.`;
  if (st === 'expensive') return `Il te manque ${it.price - coinsLeft()} 🪙.`;
  if (st === 'buyable') { w.owned.push(it.id); w.spent += it.price; w.worn[it.slot] = it.id; saveGame(); return `${it.label} : acheté et porté !`; }
  if (st === 'worn') { delete w.worn[it.slot]; saveGame(); return `${it.label} rangé.`; }
  w.worn[it.slot] = it.id; saveGame(); return `${it.label} porté.`;
}

/* apparence finale du détective : tenue de base + objets portés */
export function dressLook(base) {
  const w = wardrobe(), L = { ...base };
  for (const slot of ['hat', 'coat', 'acc']) { const it = ITEMS.find(i => i.id === w.worn[slot]); if (it) Object.assign(L, it.set); }
  return L;
}

export const wornPet = () => { const it = ITEMS.find(i => i.id === wardrobe().worn.pet); return it ? it.set : null; };

/* objets débloqués par un grade (pour le message de promotion) */
export const unlockedBy = g => ITEMS.filter(i => i.grade === g).map(i => i.label);
