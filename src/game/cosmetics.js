/* ★ Garde-robe du détective : objets achetés avec les pièces 💰, certains réservés à un grade.
   Pièces : une par question de passant réussie (grande enquête) et une par étoile gagnée en affaire express.
   Un objet = { id, slot, label, price, grade (indice dans GRADES, facultatif), set (champs de l'apparence) }.
   Les compagnons ne s'achètent pas : on les adopte (game/animals.js).
   Souvenir d'un lieu = { id, slot, label, lieu, set } : il ne s'achète pas, on le gagne en essayant toutes les manipulations de ce lieu. */
import { CITY_DEFS, CITY_ORDER } from '../cities/index.js';
import { prog, SAVE, saveGame } from './save.js';
import { gradeIndex, GRADES } from './skills.js';

export const SLOTS = [['hat', 'Chapeaux'], ['face', 'Visage'], ['coat', 'Manteaux'], ['acc', 'Accessoires']];

export const ITEMS = [
  { id: 'cap', slot: 'hat', label: '🧢 Casquette', price: 4, set: { hat: 'cap', hatCol: '#1d4ed8' } },
  { id: 'beret', slot: 'hat', label: '🎨 Béret rouge', price: 5, set: { hat: 'beret', hatCol: '#b91c1c' } },
  { id: 'straw', slot: 'hat', label: '👒 Chapeau de paille', price: 8, set: { hat: 'straw' } },
  { id: 'toque', slot: 'hat', label: '🍳 Toque', price: 10, set: { hat: 'toque' } },
  { id: 'helmet', slot: 'hat', label: '⛑️ Casque de chantier', price: 12, set: { hat: 'helmet', hatCol: '#facc15' } },
  { id: 'loyal', slot: 'hat', label: '🎩 Haut-de-forme de Monsieur Loyal', lieu: 'chapiteau', set: { hat: 'top', hatCol: '#18181b' } },
  { id: 'explorer', slot: 'hat', label: '🤠 Chapeau d\'exploratrice', lieu: 'jungle', set: { hat: 'fedora', hatCol: '#a16207' } },
  { id: 'crown', slot: 'hat', label: '👑 Couronne du Totem', lieu: 'totem', set: { hat: 'crown', hatCol: '#facc15' } },
  { id: 'nose', slot: 'face', label: '🔴 Nez de clown', lieu: 'cirque', set: { nose: '#dc2626' } },
  { id: 'heaume', slot: 'hat', label: '🛡️ Heaume de chevalier', lieu: 'chateau', set: { hat: 'helmet', hatCol: '#9ca3af' } },
  { id: 'goldhat', slot: 'hat', label: '🎩 Feutre doré', price: 20, grade: 3, set: { hat: 'fedora', hatCol: '#ca8a04' } },
  { id: 'blue', slot: 'coat', label: '🔵 Imper bleu', price: 6, set: { coat: '#1d4ed8', collar: '#bfdbfe' } },
  { id: 'red', slot: 'coat', label: '🔴 Imper rouge', price: 6, set: { coat: '#b91c1c', collar: '#fecaca' } },
  { id: 'green', slot: 'coat', label: '🌲 Veste forêt', price: 6, set: { coat: '#15803d', collar: '#bbf7d0' } },
  { id: 'violet', slot: 'coat', label: '💜 Cape violette', price: 9, set: { coat: '#6d28d9', collar: '#ddd6fe', long: true } },
  { id: 'safari', slot: 'coat', label: '🦁 Veste de soigneur', lieu: 'zoo', set: { coat: '#4d7c0f', collar: '#fde68a', pant: '#a16207' } },
  { id: 'sauveteur', slot: 'coat', label: '🏖️ Tenue de sauveteur', lieu: 'plage', set: { coat: '#dc2626', collar: '#fde047', pant: '#fde047' } },
  { id: 'black', slot: 'coat', label: '⚫ Trench noir', price: 12, grade: 2, set: { coat: '#18181b', collar: '#e4e4e7', pant: '#27272a' } },
  { id: 'chief', slot: 'coat', label: '⭐ Uniforme de commissaire', price: 25, grade: 4, set: { coat: '#1e3a8a', collar: '#facc15', pant: '#1e293b' } },
  { id: 'backpack', slot: 'acc', label: '🎒 Sac à dos', price: 6, set: { acc: 'backpack', accCol: '#f59e0b' } },
  { id: 'bag', slot: 'acc', label: '👜 Sacoche', price: 6, set: { acc: 'bag', accCol: '#92400e' } },
  { id: 'umbrella', slot: 'acc', label: '☂️ Parapluie', price: 8, set: { acc: 'umbrella', accCol: '#ec4899' } },
  { id: 'torch', slot: 'acc', label: '🔥 Torche du temple', lieu: 'temple', set: { acc: 'torch' } },
  /* un souvenir par lieu : gagné quand on y a tout essayé */
  { id: 's_aeroport', slot: 'hat', label: '✈️ Casquette de pilote', lieu: 'aeroport', set: { hat: 'cap', hatCol: '#0f172a' } },
  { id: 's_aquarium', slot: 'coat', label: '🐠 Veste de soigneur de l\'aquarium', lieu: 'aquarium', set: { coat: '#0e7490', collar: '#a5f3fc' } },
  { id: 's_biblio', slot: 'acc', label: '📚 Sacoche de bibliothécaire', lieu: 'biblio', set: { acc: 'bag', accCol: '#7c2d12' } },
  { id: 's_camping', slot: 'acc', label: '⛺ Sac à dos de campeur', lieu: 'camping', set: { acc: 'backpack', accCol: '#16a34a' } },
  { id: 's_chantier', slot: 'hat', label: '🏗️ Casque de chantier', lieu: 'chantier', set: { hat: 'helmet', hatCol: '#f97316' } },
  { id: 's_college', slot: 'acc', label: '🏫 Cartable du collège', lieu: 'college', set: { acc: 'bag', accCol: '#2563eb' } },
  { id: 's_depot', slot: 'hat', label: '🚌 Casquette de conductrice', lieu: 'depot', set: { hat: 'cap', hatCol: '#15803d' } },
  { id: 's_desert', slot: 'hat', label: '🏜️ Chapeau du désert', lieu: 'desert', set: { hat: 'fedora', hatCol: '#d6b98c' } },
  { id: 's_farwest', slot: 'hat', label: '🤠 Chapeau de cow-boy', lieu: 'farwest', set: { hat: 'fedora', hatCol: '#7c2d12' } },
  { id: 's_foire', slot: 'hat', label: '🎡 Haut-de-forme de forain', lieu: 'foire', set: { hat: 'top', hatCol: '#dc2626' } },
  { id: 's_gare', slot: 'hat', label: '🚉 Casquette de chef de gare', lieu: 'gare', set: { hat: 'cap', hatCol: '#b91c1c' } },
  { id: 's_gymnase', slot: 'coat', label: '🤸 Survêtement du gymnase', lieu: 'gymnase', set: { coat: '#f97316', collar: '#ffffff', pant: '#1e293b' } },
  { id: 's_hotel', slot: 'coat', label: '🏨 Veste de groom', lieu: 'hotel', set: { coat: '#b91c1c', collar: '#facc15', pant: '#1f2937' } },
  { id: 's_hopital', slot: 'coat', label: '🏥 Blouse d\'infirmier', lieu: 'hopital', set: { coat: '#ffffff', collar: '#38bdf8', pant: '#bae6fd' } },
  { id: 's_jardin', slot: 'coat', label: '🌷 Tablier de jardinier', lieu: 'jardin', set: { coat: '#65a30d', collar: '#fef9c3', pant: '#78350f' } },
  { id: 's_labo', slot: 'coat', label: '🔬 Blouse de laborantin', lieu: 'labo', set: { coat: '#f8fafc', collar: '#a3e635' } },
  { id: 's_lune', slot: 'hat', label: '🌙 Casque de cosmonaute', lieu: 'lune', set: { hat: 'helmet', hatCol: '#f8fafc' } },
  { id: 's_marche', slot: 'acc', label: '🛒 Panier du marché', lieu: 'marche', set: { acc: 'bag', accCol: '#16a34a' } },
  { id: 's_metro', slot: 'hat', label: '🚇 Casquette du métro', lieu: 'metro', set: { hat: 'cap', hatCol: '#7c3aed' } },
  { id: 's_minigolf', slot: 'hat', label: '⛳ Casquette de golfeur', lieu: 'minigolf', set: { hat: 'cap', hatCol: '#f8fafc' } },
  { id: 's_montagne', slot: 'hat', label: '🏔️ Bonnet de skieur', lieu: 'montagne', set: { hat: 'beret', hatCol: '#0ea5e9' } },
  { id: 's_musee', slot: 'coat', label: '🏛️ Veste de gardien de musée', lieu: 'musee', set: { coat: '#7f1d1d', collar: '#facc15' } },
  { id: 's_parc', slot: 'hat', label: '🎢 Casquette de Géoland', lieu: 'parc', set: { hat: 'cap', hatCol: '#ec4899' } },
  { id: 's_pirate', slot: 'hat', label: '☠️ Chapeau de pirate', lieu: 'pirate', set: { hat: 'fedora', hatCol: '#111827' } },
  { id: 's_piscine', slot: 'coat', label: '🏊 Tenue de maître-nageur', lieu: 'piscine', set: { coat: '#06b6d4', collar: '#fef08a', pant: '#0e7490' } },
  { id: 's_restaurant', slot: 'coat', label: '🍽️ Veste de chef', lieu: 'restaurant', set: { coat: '#ffffff', collar: '#dc2626', pant: '#111827' } },
  { id: 's_ruines', slot: 'hat', label: '🏛️ Casque de légionnaire', lieu: 'ruines', set: { hat: 'helmet', hatCol: '#a16207' } },
  { id: 's_sousmarin', slot: 'coat', label: '⚓ Vareuse de sous-marinier', lieu: 'sousmarin', set: { coat: '#1e293b', collar: '#f97316' } },
  { id: 's_stade', slot: 'coat', label: '🏟️ Maillot du stade', lieu: 'stade', set: { coat: '#facc15', collar: '#16a34a', pant: '#16a34a' } },
  { id: 's_supermarche', slot: 'acc', label: '🛒 Cabas du supermarché', lieu: 'supermarche', set: { acc: 'bag', accCol: '#dc2626' } },
  { id: 's_theatre', slot: 'hat', label: '🎭 Haut-de-forme de magicien', lieu: 'theatre', set: { hat: 'top', hatCol: '#7c3aed' } },
  { id: 's_tresor', slot: 'acc', label: '🏝️ Sac du chercheur de trésor', lieu: 'tresor', set: { acc: 'backpack', accCol: '#7c2d12' } },
  { id: 's_usine', slot: 'hat', label: '🏭 Casque de l\'usine', lieu: 'usine', set: { hat: 'helmet', hatCol: '#2563eb' } },
  { id: 's_vignoble', slot: 'hat', label: '🍇 Béret du vendangeur', lieu: 'vignoble', set: { hat: 'beret', hatCol: '#7c3aed' } },
  { id: 's_volcan', slot: 'hat', label: '🌋 Casque de vulcanologue', lieu: 'volcan', set: { hat: 'helmet', hatCol: '#dc2626' } },
  { id: 's_glaces', slot: 'hat', label: '❄️ Bonnet des neiges', lieu: 'glaces', set: { hat: 'beret', hatCol: '#e0f2fe' } },
  { id: 's_robots', slot: 'hat', label: '🤖 Casque de robot', lieu: 'robots', set: { hat: 'helmet', hatCol: '#22d3ee' } },
  { id: 's_eiffel', slot: 'hat', label: '🗼 Béret de Paris', lieu: 'eiffel', set: { hat: 'beret', hatCol: '#1e3a8a' } },
  { id: 's_londres', slot: 'hat', label: '💂 Bonnet de la garde', lieu: 'londres', set: { hat: 'toque', hatCol: '#111827' } },
  { id: 's_muraille', slot: 'coat', label: '🐉 Veste du dragon', lieu: 'muraille', set: { coat: '#c8102e', collar: '#fde047', pant: '#1f2937' } },
  { id: 's_venise', slot: 'hat', label: '🛶 Chapeau de gondolier', lieu: 'venise', set: { hat: 'straw', hatCol: '#fde68a' } },
  { id: 's_machu', slot: 'coat', label: '🦙 Poncho des Andes', lieu: 'machu', set: { coat: '#ea580c', collar: '#22d3ee', pant: '#7c2d12', long: true } },
  { id: 's_taj', slot: 'coat', label: '🕌 Tunique d\'Agra', lieu: 'taj', set: { coat: '#be185d', collar: '#f3d27a', pant: '#f8f1e0', long: true } },
  { id: 's_golf', slot: 'hat', label: '⛳ Casquette de golfeur', lieu: 'golf', set: { hat: 'cap', hatCol: '#15803d' } },
  { id: 's_evasion', slot: 'coat', label: '🔐 Veste du maître du jeu', lieu: 'evasion', set: { coat: '#5b21b6', collar: '#facc15', pant: '#1f2937' } },
  { id: 's_traindenuit', slot: 'coat', label: '🚂 Veste du contrôleur de nuit', lieu: 'traindenuit', set: { coat: '#1e3a8a', collar: '#facc15', pant: '#0f172a' } },
  { id: 's_kheops', slot: 'hat', label: '🐪 Casque d\'égyptologue', lieu: 'kheops', set: { hat: 'helmet', hatCol: '#e2c08d' } },
  { id: 's_newyork', slot: 'coat', label: '🗽 Veste jaune de New York', lieu: 'newyork', set: { coat: '#facc15', collar: '#1f2937', pant: '#1f2937' } },
  { id: 's_miroir', slot: 'coat', label: '🦋 Manteau du miroir', lieu: 'miroir', set: { coat: '#a78bfa', collar: '#fde68a', pant: '#4c1d95' } },
  { id: 's_neopolis', slot: 'coat', label: '🚀 Combinaison de l\'an 2326', lieu: 'neopolis', set: { coat: '#f1f5f9', collar: '#22d3ee', pant: '#475569' } },
  { id: 's_dinos', slot: 'hat', label: '🦕 Chapeau de paléontologue', lieu: 'dinos', set: { hat: 'fedora', hatCol: '#4d7c0f' } },
  { id: 'lutin', slot: 'hat', label: '🍄 Chapeau de lutin', lieu: 'foret', set: { hat: 'fedora', hatCol: '#dc2626' } },
  { id: 'zephyr', slot: 'hat', label: '☁️ Couronne des vents', lieu: 'nuages', set: { hat: 'crown', hatCol: '#7dd3fc' } },
  { id: 'praline', slot: 'coat', label: '🍭 Tablier de confiseur', lieu: 'bonbons', set: { coat: '#f472b6', collar: '#fff7ed', pant: '#7b4a2b' } },
  { id: 'scaphandre', slot: 'hat', label: '🏊 Casque de scaphandrier', lieu: 'abysses', set: { hat: 'helmet', hatCol: '#b45309' } },
  { id: 'shopbag', slot: 'acc', label: '🛍️ Sac des Galeries', lieu: 'galeries', set: { acc: 'bag', accCol: '#ec4899' } }
];

export function wardrobe() {
  const w = SAVE.wardrobe || (SAVE.wardrobe = {});
  w.owned ??= []; w.spent ??= 0; w.worn ??= {};
  return w;
}

/* Pièces gagnées partout, moins celles dépensées */
export function coinsEarned() {
  let n = 0; for (const id of CITY_ORDER) n += prog(id).coins;
  return n + ((SAVE.express && SAVE.express.coins) || 0) + ((SAVE.livres && SAVE.livres.coins) || 0);   /* les affaires express, et les énigmes des livres (game/books.js) */
}
export const coinsLeft = () => coinsEarned() - wardrobe().spent;

export const currentGrade = () => gradeIndex((SAVE.express && SAVE.express.skills) || {});

/* état d'un objet pour la boutique */
export function itemState(it) {
  const w = wardrobe();
  if (it.lieu ? prog(it.lieu).gadAll : w.owned.includes(it.id)) return w.worn[it.slot] === it.id ? 'worn' : 'owned';
  if (it.lieu) return 'locked';
  if ((it.grade || 0) > currentGrade()) return 'locked';
  return coinsLeft() >= it.price ? 'buyable' : 'expensive';
}

/* acheter, porter ou retirer ; renvoie un message */
export function useItem(id) {
  const it = ITEMS.find(i => i.id === id), w = wardrobe(); if (!it) return '';
  const st = itemState(it);
  if (st === 'locked') return it.lieu ? `🔒 Un souvenir à gagner : essaie tout ce qui s'actionne dans « ${CITY_DEFS[it.lieu].label} ».` : `🔒 Réservé au grade ${GRADES[it.grade].label}.`;
  if (st === 'expensive') return `Il te manque ${it.price - coinsLeft()} 💰.`;
  if (st === 'buyable') { w.owned.push(it.id); w.spent += it.price; w.worn[it.slot] = it.id; saveGame(); return `${it.label} : acheté et porté !`; }
  if (st === 'worn') { delete w.worn[it.slot]; saveGame(); return `${it.label} rangé.`; }
  w.worn[it.slot] = it.id; saveGame(); return `${it.label} porté.`;
}

/* apparence finale du détective : tenue de base + objets portés */
export function dressLook(base) {
  const w = wardrobe(), L = { ...base };
  for (const slot of ['hat', 'face', 'coat', 'acc']) { const it = ITEMS.find(i => i.id === w.worn[slot]); if (it) Object.assign(L, it.set); }
  return L;
}

/* objets débloqués par un grade (pour le message de promotion) */
export const unlockedBy = g => ITEMS.filter(i => i.grade === g).map(i => i.label);

/* le souvenir d'un lieu, s'il y en a un (game/gadgets.js l'annonce quand tout y est essayé) */
export const souvenirOf = id => ITEMS.find(i => i.lieu === id) || null;
