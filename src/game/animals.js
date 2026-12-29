/* Les animaux du détective. On ne les achète pas : on les rencontre en résolvant une enquête (ou en montant en grade), puis on les adopte.
   Trois au plus vivent à la maison ; les autres attendent au refuge, où ils sont très bien : on en change quand on veut.
   Un seul accompagne le détective en ville. Aucun n'a faim, n'est triste ni ne réclame quoi que ce soit : ils sont contents de nous voir, c'est tout.
   Un animal = { id, name, icon, kind ('dog', 'cat', ou une petite bête de world/rides.js), col, col2, from (ville à résoudre) ou grade, met (la phrase de la rencontre) }. */
import { CITY_DEFS, CITY_ORDER } from '../cities/index.js';
import { currentGrade, wardrobe } from './cosmetics.js';
import { isDone, SAVE, saveGame } from './save.js';
import { GRADES } from './skills.js';

export const MAX_PETS = 3;
export const ANIMALS = [
  { id: 'farine', name: 'Farine', icon: '🐱', kind: 'cat', col: '#f5f5f4', col2: '#d6d3d1', from: 'hameau', met: 'Le chaton du Hameau a promis de ne plus rien voler. Il cherche une maison.' },
  { id: 'filou', name: 'Filou', icon: '🐶', kind: 'dog', col: '#b45309', col2: '#fde68a', breed: 'small', from: 'village', met: 'Un chiot de Petit-Repère t\'a suivi pendant toute l\'enquête.' },
  { id: 'renard', name: 'Rouquin', icon: '🦊', kind: 'dog', col: '#ea580c', col2: '#fb923c', from: 'radial', met: 'Le renard de la place de l\'Étoile veut devenir honnête.' },
  { id: 'caillou', name: 'Caillou', icon: '🐢', kind: 'tortue', from: 'tortue', met: 'Une tortue de l\'Île Tortue a fait tout le voyage. Elle vient d\'arriver.' },
  { id: 'saucisse', name: 'Règle', icon: '🐕', kind: 'dog', col: '#7c2d12', col2: '#d97706', breed: 'long', from: 'foire', met: 'Un teckel de la Fête foraine, long comme une règle de 30 cm.' },
  { id: 'coco', name: 'Coco', icon: '🐦', kind: 'perroquet', from: 'zoo', met: 'Le perroquet du Zoo répète « abscisse, ordonnée » toute la journée. Le gardien te le confie.' },
  { id: 'reglisse', name: 'Réglisse', icon: '🐈', kind: 'cat', col: '#1f2937', col2: '#475569', from: 'pirate', met: 'Le chat du bateau pirate a le mal de mer. Il préfère la terre ferme.' },
  { id: 'ouistiti', name: 'Ouistiti', icon: '🐒', kind: 'singe', from: 'jungle', met: 'Un petit singe de la jungle s\'est caché dans ta sacoche.' },
  { id: 'lapin', name: 'Pompon', icon: '🐰', kind: 'lapin', from: 'foret', met: 'Un lapin de la forêt enchantée. La fée dit qu\'il porte chance.' },
  { id: 'nimbus', name: 'Nimbus', icon: '🐑', kind: 'mouton', from: 'nuages', met: 'Un mouton de l\'île aux nuages : on ne sait pas où finit la laine et où commence le nuage.' },
  { id: 'berlingot', name: 'Berlingot', icon: '🍬', kind: 'cat', col: '#f9a8d4', col2: '#fdf2f8', from: 'bonbons', met: 'Le chat rose du royaume des bonbons sent la fraise.' },
  { id: 'glacon', name: 'Pingouille', icon: '🐧', kind: 'manchot', from: 'glaces', met: 'Un manchot du château des glaces trouve qu\'il fait trop froid là-bas.' },
  { id: 'octet', name: 'Pixel', icon: '🤖', kind: 'dog', col: '#94a3b8', col2: '#22d3ee', from: 'robots', met: 'Un robot-chien de la planète des robots. Il remue la queue en binaire.' },
  { id: 'tricot', name: 'Tricorne', icon: '🦕', kind: 'triceratops', from: 'dinos', met: 'Un bébé tricératops ! Il est herbivore, tes meubles ne risquent rien.' },
  { id: 'pacha', name: 'Pacha', icon: '🐪', kind: 'lama', from: 'machu', met: 'Un petit lama du Machu Picchu. Il descend les escaliers mieux que toi, et il crache rarement.' },
  { id: 'dog', name: 'Pisteur', icon: '🐕', kind: 'dog', col: '#b45309', col2: '#92400e', grade: 1, met: 'Le chien pisteur accompagne les détectives adjoints.' },
  { id: 'cat', name: 'Complice', icon: '🐈', kind: 'cat', col: '#f8fafc', col2: '#94a3b8', grade: 1, met: 'Le chat complice accompagne les détectives adjoints.' },
  { id: 'goldpet', name: 'Doré', icon: '🦊', kind: 'dog', col: '#f59e0b', col2: '#fde68a', grade: 5, met: 'Le renard doré n\'accompagne que les grands détectives.' }
];
export const animalOf = id => ANIMALS.find(a => a.id === id);

/* Ce qui est gardé : home (ceux qui vivent à la maison), walk (celui qui accompagne le détective, ou null), names (les noms donnés par le joueur),
   met (ceux qu'on a déjà adoptés une fois : ils restent connus même si leur ville est rejouée).
   Les compagnons achetés à la garde-robe avant que la maison existe (v61) sont adoptés d'office, et leur prix est rendu : on n'achète plus un animal. */
const OLD_PRICE = { dog: 15, cat: 15, goldpet: 30 };
export function petSave() {
  if (!SAVE.pets) {
    const w = wardrobe(), old = w.owned.filter(id => OLD_PRICE[id]);
    SAVE.pets = { home: old.slice(0, MAX_PETS), walk: old.includes(w.worn.pet) ? w.worn.pet : null, met: old.slice() };
    w.spent = Math.max(0, w.spent - old.reduce((a, id) => a + OLD_PRICE[id], 0)); w.owned = w.owned.filter(id => !OLD_PRICE[id]); delete w.worn.pet;
  }
  const p = SAVE.pets; p.names ??= {}; p.met ??= [];
  p.home = (p.home || []).filter(animalOf).slice(0, MAX_PETS); p.met = p.met.filter(animalOf); if (!p.home.includes(p.walk)) p.walk = null;   /* une sauvegarde abîmée, ou un animal disparu du jeu, ne casse rien */
  return p;
}

export const petName = id => petSave().names[id] || animalOf(id).name;
export function renamePet(id, name) { const n = String(name || '').trim().slice(0, 14); if (n) petSave().names[id] = n; else delete petSave().names[id]; saveGame(); }

/* l'a-t-on rencontré ? */
export const petMet = a => petSave().home.includes(a.id) || petSave().met.includes(a.id) || (a.from ? CITY_ORDER.includes(a.from) && isDone(a.from) : currentGrade() >= a.grade);
export const petHow = a => (a.from ? `Résous l'enquête : ${CITY_DEFS[a.from].label}` : `Atteins le grade ${GRADES[a.grade].label}`);
/* celui que fait rencontrer la fin d'une enquête, ou null */
export const petFrom = city => ANIMALS.find(a => a.from === city) || null;

/* adopter : rend false si la maison est pleine */
export function adoptPet(id) {
  const p = petSave(); if (p.home.includes(id)) return true;
  if (p.home.length >= MAX_PETS || !petMet(animalOf(id))) return false;
  p.home.push(id); if (!p.met.includes(id)) p.met.push(id); saveGame(); return true;
}
export function leavePet(id) { const p = petSave(); p.home = p.home.filter(q => q !== id); if (p.walk === id) p.walk = null; saveGame(); }
/* celui qui sort avec le détective (le même deux fois : il reste à la maison) */
export function walkPet(id) { const p = petSave(); p.walk = p.walk === id ? null : id; saveGame(); }

const bodyOfPet = a => ({ kind: a.kind, col: a.col, col2: a.col2, breed: a.breed });
/* l'apparence du compagnon de sortie, ou null (ui/design.js) */
export const companion = () => { const id = petSave().walk; return id ? bodyOfPet(animalOf(id)) : null; };
export const petLook = id => bodyOfPet(animalOf(id));
