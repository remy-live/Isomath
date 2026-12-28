/* ---------- Apparences ---------- */
export const SKINS = ['#f3d2c1', '#e0ac69', '#c68642', '#f6d5b0', '#8d5524'];

export const HAIRS = ['#1e293b', '#78350f', '#b45309', '#451a03', '#64748b', '#f5d04a', '#9a3412'];

export const COATS = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0f766e', '#db2777', '#334155', '#0891b2', '#ca8a04'];

export const PANTS = ['#1e293b', '#334155', '#3f6212', '#7c2d12', '#1e3a8a', '#475569'];

export const UMBS = ['#ec4899', '#0284c7', '#f59e0b', '#10b981', '#7c3aed'];

export const SCARVES = ['#dc2626', '#f59e0b', '#0ea5e9', '#a855f7', '#16a34a', '#f8fafc'];

/* Coiffures : short (courte), long, bun (chignon), pony (queue de cheval), curly (frisée), bald (dégarnie), spiky (en épis) */
export const HAIR_STYLES = ['short', 'long', 'bun', 'pony', 'curly', 'spiky'];

/* Rôles des passants : ce qu'ils portent et comment ils bougent (render/actors.js, game/world.js) */
const ROLES = ['shopper', 'dogwalker', 'plain', 'kid', 'umbrella', 'elder', 'phone', 'tourist', 'plain', 'jogger', 'kid', 'shopper'];

export function randomLook(i, rnd) { return roleLook(ROLES[i % ROLES.length], i, rnd); }

/* Un passant d'un rôle donné : tenue tirée au hasard, accessoire et allure du rôle */
function roleLook(role, i, rnd) {
  const pick = a => a[Math.floor(rnd() * a.length)];
  const L = { coat: pick(COATS), pant: pick(PANTS), skin: pick(SKINS), hair: pick(HAIRS), collar: rnd() < 0.5 ? '#f8fafc' : '#fde68a', shoe: pick(['#1e293b', '#451a03', '#f8fafc', '#7c2d12']),
    hairStyle: pick(HAIR_STYLES), body: 0.9 + rnd() * 0.25 };
  L.long = L.hairStyle === 'long';
  if (rnd() < 0.25) L.skirt = true; else if (rnd() < 0.12) L.dress = true;
  if (rnd() < 0.22) L.glasses = true;
  if (rnd() < 0.18) L.beard = rnd() < 0.5 ? L.hair : 'mustache';
  if (rnd() < 0.2) L.scarf = pick(SCARVES);
  if (rnd() < 0.3) L.stripes = pick(['#f8fafc', '#1e293b', '#fde68a']);
  if (rnd() < 0.3) { L.hat = rnd() < 0.5 ? 'cap' : 'beret'; L.hatCol = pick(COATS); }
  if (role === 'shopper') { L.acc = 'bag'; L.accCol = pick(['#f59e0b', '#fde68a', '#a3e635', '#f472b6']); }
  else if (role === 'umbrella') { L.acc = 'umbrella'; L.accCol = UMBS[i % UMBS.length]; }
  else if (role === 'kid') { L.acc = 'backpack'; L.accCol = pick(['#f59e0b', '#22c55e', '#3b82f6', '#ec4899']); L.hat = rnd() < 0.5 ? 'cap' : undefined; L.hatCol = '#ef4444'; L.dress = false; L.beard = undefined; L.body = 1; }
  else if (role === 'jogger') { L.dress = L.skirt = false; L.pant = '#0f172a'; L.coat = pick(['#f97316', '#22d3ee', '#a3e635']); L.collar = L.coat; L.hairStyle = rnd() < 0.5 ? 'pony' : 'short'; L.scarf = undefined; L.shoe = '#f8fafc'; }
  else if (role === 'elder') { L.hair = pick(['#e5e7eb', '#cbd5e1', '#9ca3af']); L.hairStyle = pick(['bald', 'bun', 'short', 'curly']); L.acc = 'cane'; L.glasses = rnd() < 0.7; L.coat = pick(['#78716c', '#57534e', '#7c2d12', '#334155', '#166534']); }
  else if (role === 'phone') { L.acc = 'phone'; }
  else if (role === 'tourist') { L.acc = 'camera'; L.hat = pick(['straw', 'cap']); L.hatCol = '#f8fafc'; L.coat = pick(['#fde047', '#f0abfc', '#5eead4', '#fdba74']); L.stripes = undefined; }
  if (L.hat && (L.hairStyle === 'curly' || L.hairStyle === 'spiky')) L.hairStyle = 'short';
  const sc = role === 'kid' ? 0.72 + rnd() * 0.08 : role === 'elder' ? 0.9 : 0.94 + rnd() * 0.1;
  return { look: L, role, sc, pet: role === 'dogwalker' ? { kind: 'dog', col: pick(['#b45309', '#f5f5f4', '#1f2937', '#d6b98c']), col2: pick(['#92400e', '#f5f5f4', '#78350f']), breed: pick(['', 'long', 'small']) } : null };
}

/* Échelle des personnages : un adulte est un peu plus haut qu'une voiture, comme en vrai */
export const PERSON_K = 0.78;

export const DETECTIVE_LOOK = { coat: '#c9a26b', pant: '#3f3f46', skin: '#f3d2c1', hair: '#451a03', collar: '#b91c1c', shoe: '#27272a', hat: 'fedora', hatCol: '#5b4636', acc: 'magnifier', detective: true };

/* Tenues du détective */
export const OUTFITS = [
  { id: 'classique', label: '🕵️ Classique', look: DETECTIVE_LOOK },
  { id: 'cire', label: '🧥 Ciré jaune', look: { ...DETECTIVE_LOOK, coat: '#facc15', collar: '#ca8a04', hatCol: '#a16207', pant: '#1e3a8a' } },
  { id: 'agente', label: '👮 Agente', look: { coat: '#1e3a8a', pant: '#1e293b', skin: '#c68642', hair: '#1e293b', collar: '#e0f2fe', shoe: '#111827', hat: 'beret', hatCol: '#b91c1c', long: true, acc: 'magnifier', detective: true } },
  { id: 'savante', label: '🔬 Savante', look: { coat: '#f8fafc', pant: '#475569', skin: '#f6d5b0', hair: '#9a3412', collar: '#93c5fd', shoe: '#334155', long: true, acc: 'magnifier', detective: true } },
  { id: 'explo', label: '🗺️ Exploratrice', look: { coat: '#4d7c0f', pant: '#78350f', skin: '#8d5524', hair: '#1e293b', collar: '#fde68a', shoe: '#451a03', hat: 'straw', acc: 'magnifier', detective: true } }
];

export const LOOKS = {
  gardien: { coat: '#1e3a8a', pant: '#1e293b', skin: '#e0ac69', hair: '#1e293b', collar: '#fde68a', hat: 'cap', hatCol: '#1e3a8a' },
  pecheur: { coat: '#0f766e', pant: '#475569', skin: '#f6d5b0', hair: '#64748b', collar: '#f8fafc', hat: 'straw' },
  jardiniere: { coat: '#15803d', pant: '#3f6212', skin: '#c68642', hair: '#451a03', collar: '#bbf7d0', hat: 'straw', apron: true, long: true },
  epicier: { coat: '#ea580c', pant: '#334155', skin: '#f3d2c1', hair: '#78350f', collar: '#fff', apron: true },
  boulangere: { coat: '#f8fafc', pant: '#334155', skin: '#f6d5b0', hair: '#92400e', collar: '#fde68a', hat: 'toque', apron: true, long: true },
  serveur: { coat: '#111827', pant: '#111827', skin: '#f6d5b0', hair: '#1e293b', collar: '#fff', apron: true },
  fleuriste: { coat: '#db2777', pant: '#7c2d12', skin: '#f3d2c1', hair: '#b45309', collar: '#fce7f3', long: true, dress: true, apron: true },
  kiosquier: { coat: '#475569', pant: '#1e293b', skin: '#8d5524', hair: '#1e293b', collar: '#facc15', hat: 'beret', hatCol: '#b91c1c' },
  marin: { coat: '#1d4ed8', pant: '#f8fafc', skin: '#e0ac69', hair: '#64748b', collar: '#f8fafc', hat: 'cap', hatCol: '#f8fafc' },
  glacier: { coat: '#f472b6', pant: '#f8fafc', skin: '#f3d2c1', hair: '#f5d04a', collar: '#fff', hat: 'toque', apron: true },
  fromagere: { coat: '#a16207', pant: '#451a03', skin: '#f6d5b0', hair: '#9a3412', collar: '#fef3c7', long: true, dress: true, apron: true },
  meunier: { coat: '#e7e5e4', pant: '#78350f', skin: '#e0ac69', hair: '#64748b', collar: '#fff', hat: 'toque' },
  biblio: { coat: '#6d28d9', pant: '#1e293b', skin: '#c68642', hair: '#1e293b', collar: '#ede9fe', long: true, dress: true },
  maitre: { coat: '#0f766e', pant: '#334155', skin: '#f3d2c1', hair: '#78350f', collar: '#fde68a' },
  arbitre: { coat: '#111827', pant: '#111827', skin: '#8d5524', hair: '#1e293b', collar: '#facc15', hat: 'cap', hatCol: '#facc15' },
  chef: { coat: '#b91c1c', pant: '#1e293b', skin: '#f6d5b0', hair: '#451a03', collar: '#fde68a', hat: 'helmet', hatCol: '#facc15' },
  cheffe: { coat: '#0369a1', pant: '#1e293b', skin: '#c68642', hair: '#1e293b', collar: '#e0f2fe', hat: 'cap', hatCol: '#0369a1', long: true },
  /* la Fête foraine */
  billettiste: { coat: '#7c3aed', pant: '#1e293b', skin: '#f3d2c1', hair: '#111827', collar: '#fde047', hat: 'cap', hatCol: '#7c3aed', long: true },
  forain: { coat: '#b91c1c', pant: '#1f2937', skin: '#c68642', hair: '#111827', collar: '#fde047', hat: 'straw' },
  clown: { fixed: true, coat: '#facc15', pant: '#2563eb', skin: '#fdf2e9', hair: '#ea580c', collar: '#dc2626', hat: 'beret', hatCol: '#16a34a' },
  musicien: { coat: '#1e293b', pant: '#1e293b', skin: '#8d5524', hair: '#111827', collar: '#f8fafc', hat: 'beret', hatCol: '#1e293b' },
  confiseuse: { coat: '#f9a8d4', pant: '#831843', skin: '#f6d5b0', hair: '#7c2d12', collar: '#fff', hat: 'toque', apron: true, long: true, dress: true },
  /* les clients et les gens des boutiques */
  postiere: { coat: '#ca8a04', pant: '#1e3a8a', skin: '#e0ac69', hair: '#451a03', collar: '#1e3a8a', hat: 'cap', hatCol: '#1e3a8a', long: true },
  pharmacienne: { coat: '#f8fafc', pant: '#166534', skin: '#8d5524', hair: '#111827', collar: '#86efac', long: true },
  banquier: { coat: '#334155', pant: '#1e293b', skin: '#f3d2c1', hair: '#9ca3af', collar: '#f8fafc' },
  cheminot: { coat: '#1e3a8a', pant: '#111827', skin: '#f6d5b0', hair: '#78350f', collar: '#dc2626', hat: 'cap', hatCol: '#dc2626' },
  grandmere: { coat: '#a78bfa', pant: '#4c1d95', skin: '#f3d2c1', hair: '#e5e7eb', collar: '#fdf4ff', long: true, dress: true },
  grandpere: { coat: '#57534e', pant: '#334155', skin: '#f3d2c1', hair: '#e5e7eb', collar: '#fefce8', hat: 'beret', hatCol: '#44403c' },
  sportif: { coat: '#16a34a', pant: '#111827', skin: '#c68642', hair: '#111827', collar: '#f8fafc', hat: 'cap', hatCol: '#f8fafc' },
  surveillant: { coat: '#1e3a8a', pant: '#334155', skin: '#8d5524', hair: '#111827', collar: '#f8fafc' },
  cuisinier: { coat: '#f8fafc', pant: '#475569', skin: '#f3d2c1', hair: '#78350f', collar: '#f8fafc', hat: 'toque', hatCol: '#f8fafc', apron: true },
  profmaths: { coat: '#0f766e', pant: '#1f2937', skin: '#f6d5b0', hair: '#9ca3af', collar: '#fde047', long: true },
  nageur: { coat: '#dc2626', pant: '#fde047', skin: '#c68642', hair: '#111827', collar: '#f8fafc', hat: 'cap', hatCol: '#dc2626' },
  surfeuse: { coat: '#06b6d4', pant: '#0e7490', skin: '#e0ac69', hair: '#fde047', collar: '#f472b6', long: true },
  vacancier: { coat: '#f97316', pant: '#fef3c7', skin: '#f3d2c1', hair: '#78350f', collar: '#fde047', hat: 'straw' },
  guide: { coat: '#b91c1c', pant: '#1f2937', skin: '#f6d5b0', hair: '#451a03', collar: '#f8fafc', hat: 'helmet', hatCol: '#f97316' },
  skieuse: { coat: '#7c3aed', pant: '#111827', skin: '#f3d2c1', hair: '#b45309', collar: '#f8fafc', hat: 'toque', hatCol: '#ec4899', long: true },
  berger: { coat: '#78350f', pant: '#44403c', skin: '#e0ac69', hair: '#e5e7eb', collar: '#a16207', hat: 'beret', hatCol: '#1f2937' },
  garde: { coat: '#6b7280', pant: '#374151', skin: '#f3d2c1', hair: '#111827', collar: '#dc2626', hat: 'helmet', hatCol: '#9ca3af' },
  palefrenier: { coat: '#a16207', pant: '#44403c', skin: '#c68642', hair: '#451a03', collar: '#fef3c7', hat: 'straw' },
  forgeron: { coat: '#44403c', pant: '#1c1917', skin: '#e0ac69', hair: '#111827', collar: '#f97316', apron: true },
  moine: { coat: '#78350f', pant: '#78350f', skin: '#f6d5b0', hair: '#9ca3af', collar: '#fef3c7', long: true },
  taverniere: { coat: '#15803d', pant: '#7c2d12', skin: '#f3d2c1', hair: '#b45309', collar: '#f8fafc', apron: true, long: true },
  mecano: { coat: '#1d4ed8', pant: '#1e3a8a', skin: '#c68642', hair: '#111827', collar: '#facc15', hat: 'cap', hatCol: '#dc2626', long: true },
  pompiste: { coat: '#dc2626', pant: '#1f2937', skin: '#f6d5b0', hair: '#78350f', collar: '#f8fafc', hat: 'cap', hatCol: '#f8fafc' },
  vendeur: { coat: '#7c3aed', pant: '#1f2937', skin: '#8d5524', hair: '#111827', collar: '#facc15' },
  caissiere: { coat: '#16a34a', pant: '#1f2937', skin: '#f3d2c1', hair: '#111827', collar: '#f8fafc', long: true, apron: true },
  soigneur: { coat: '#4d7c0f', pant: '#a16207', skin: '#c68642', hair: '#111827', collar: '#fef3c7', hat: 'straw' },
  veterinaire: { coat: '#f8fafc', pant: '#0e7490', skin: '#f3d2c1', hair: '#78350f', collar: '#22d3ee', long: true },
  fermiere: { coat: '#b45309', pant: '#1e3a8a', skin: '#f6d5b0', hair: '#9ca3af', collar: '#fde047', hat: 'straw', apron: true },
  loyal: { coat: '#b91c1c', pant: '#111827', skin: '#f6d5b0', hair: '#111827', collar: '#facc15', hat: 'fedora', hatCol: '#111827' },
  jongleur: { coat: '#7c3aed', pant: '#facc15', skin: '#8d5524', hair: '#111827', collar: '#22d3ee', hat: 'beret', hatCol: '#dc2626' },
  acrobate: { coat: '#ec4899', pant: '#f8fafc', skin: '#f3d2c1', hair: '#fde047', collar: '#facc15', long: true },
  canonnier: { coat: '#f8fafc', pant: '#dc2626', skin: '#e0ac69', hair: '#111827', collar: '#2563eb', hat: 'helmet', hatCol: '#dc2626' },
  mascotte: { coat: '#f97316', pant: '#f97316', skin: '#fde68a', hair: '#f97316', collar: '#f8fafc', hat: 'cap', hatCol: '#16a34a' },
  operateur: { coat: '#0369a1', pant: '#1f2937', skin: '#c68642', hair: '#111827', collar: '#facc15', hat: 'cap', hatCol: '#0369a1' },
  capitaine: { coat: '#111827', pant: '#7c2d12', skin: '#e0ac69', hair: '#451a03', collar: '#dc2626', hat: 'fedora', hatCol: '#111827' },
  lutin: { coat: '#16a34a', pant: '#7c2d12', skin: '#f6d5b0', hair: '#f97316', collar: '#facc15', hat: 'fedora', hatCol: '#dc2626' },
  fee: { coat: '#c084fc', pant: '#f5d0fe', skin: '#f6d5b0', hair: '#fde047', collar: '#f0abfc', long: true },
  magicien: { coat: '#1e1b4b', pant: '#111827', skin: '#f6d5b0', hair: '#111827', collar: '#f8fafc', hat: 'fedora', hatCol: '#1e1b4b' },
  controleur: { coat: '#065f46', pant: '#1f2937', skin: '#f3d2c1', hair: '#78350f', collar: '#facc15', hat: 'cap', hatCol: '#065f46' },
  conductrice: { coat: '#1d4ed8', pant: '#1f2937', skin: '#8d5524', hair: '#111827', collar: '#f8fafc', hat: 'cap', hatCol: '#1d4ed8', long: true },
  guichetiere: { coat: '#be185d', pant: '#1f2937', skin: '#f6d5b0', hair: '#b45309', collar: '#f8fafc', long: true },
  exploratrice: { coat: '#a16207', pant: '#57534e', skin: '#f3d2c1', hair: '#78350f', collar: '#fef3c7', hat: 'straw', long: true },
  explorateur: { coat: '#4d7c0f', pant: '#57534e', skin: '#c68642', hair: '#1f2937', collar: '#fef3c7', hat: 'helmet', hatCol: '#facc15' },
  scribe: { coat: '#fdf6e3', pant: '#fdf6e3', skin: '#a16240', hair: '#111827', collar: '#1d4ed8', long: true, skirt: true },
  pretresse: { coat: '#fdf6e3', pant: '#fdf6e3', skin: '#a16240', hair: '#111827', collar: '#eab308', long: true, dress: true },
  marchand: { coat: '#7c3aed', pant: '#fef3c7', skin: '#a16240', hair: '#1f2937', collar: '#facc15', beard: '#1f2937' },
  archeologue: { coat: '#78716c', pant: '#44403c', skin: '#e0ac69', hair: '#e5e7eb', collar: '#fde047', hat: 'fedora', hatCol: '#78350f' },
  chaman: { coat: '#7c2d12', pant: '#15803d', skin: '#8d5524', hair: '#f8fafc', collar: '#facc15', long: true },
  ouvrier: { coat: '#f97316', pant: '#1e3a8a', skin: '#c68642', hair: '#111827', collar: '#facc15', hat: 'helmet', hatCol: '#facc15' },
  ingenieure: { coat: '#f8fafc', pant: '#334155', skin: '#8d5524', hair: '#111827', collar: '#2563eb', hat: 'helmet', hatCol: '#f8fafc', long: true },
  cosmonaute: { coat: '#f8fafc', pant: '#f8fafc', skin: '#f6d5b0', hair: '#b45309', collar: '#f97316', hat: 'helmet', hatCol: '#f8fafc' },
  commandante: { coat: '#1e3a8a', pant: '#1e3a8a', skin: '#c68642', hair: '#111827', collar: '#facc15', long: true },
  astronome: { coat: '#4c1d95', pant: '#1f2937', skin: '#f3d2c1', hair: '#9ca3af', collar: '#f8fafc' },
  botaniste: { coat: '#15803d', pant: '#f8fafc', skin: '#e0ac69', hair: '#78350f', collar: '#bbf7d0', long: true, apron: true },
  peintre: { coat: '#f8fafc', pant: '#1d4ed8', skin: '#f6d5b0', hair: '#b45309', collar: '#f59e0b', hat: 'beret', hatCol: '#111827', apron: true },
  jumelle: { coat: '#f472b6', pant: '#7c3aed', skin: '#f3d2c1', hair: '#92400e', collar: '#fdf4ff', long: true },
  pompier: { coat: '#1f2937', pant: '#1f2937', skin: '#c68642', hair: '#1e293b', collar: '#facc15', hat: 'helmet', hatCol: '#dc2626' },
  taxi: { coat: '#facc15', pant: '#1f2937', skin: '#8d5524', hair: '#1f2937', collar: '#f8fafc', hat: 'cap', hatCol: '#1f2937', beard: 'mustache' },
  chanteuse: { coat: '#ec4899', pant: '#be185d', skin: '#c68642', hair: '#451a03', collar: '#fde047', long: true, dress: true },
  liftier: { coat: '#b91c1c', pant: '#1f2937', skin: '#e0ac69', hair: '#1f2937', collar: '#facc15', hat: 'cap', hatCol: '#b91c1c' },
  /* les gens de Néopolis, en 2326 : combinaisons claires, cheveux de toutes les couleurs */
  neoA: { coat: '#f1f5f9', pant: '#475569', skin: '#f3d2c1', hair: '#22d3ee', collar: '#22d3ee' },
  neoB: { coat: '#c4b5fd', pant: '#4c1d95', skin: '#c68642', hair: '#e879f9', collar: '#fdf4ff', long: true },
  neoC: { coat: '#fde047', pant: '#1e293b', skin: '#8d5524', hair: '#f8fafc', collar: '#1e293b' },
  neoD: { coat: '#0e7490', pant: '#e2e8f0', skin: '#e0ac69', hair: '#a3e635', collar: '#a5f3fc', long: true }
};

export const THIEF = (name, col, col2, mask = true) => ({ name, cat: true, kind: 'cat', col, col2, mask, sc: 1.25, sit: true });

/* Les gens d'un lieu (C.crowd) : chaque entrée est une tenue de LOOKS (« clown », « exploratrice »…) ou un rôle de passant (« kid », « tourist »…).
   Une tenue de métier garde ses couleurs ; la peau, les cheveux et la carrure changent d'une personne à l'autre (sauf tenue « fixed » : le clown garde son maquillage). */
export function crowdLook(crowd, i, rnd) {
  const key = crowd[i % crowd.length], base = LOOKS[key]; if (!base) return roleLook(key, i, rnd);
  const pick = a => a[Math.floor(rnd() * a.length)], L = base.fixed ? { ...base } : { ...base, skin: pick(SKINS), hair: pick(HAIRS), hairStyle: pick(HAIR_STYLES), body: 0.9 + rnd() * 0.25 };
  L.long = L.hairStyle === 'long'; if (L.hat && (L.hairStyle === 'curly' || L.hairStyle === 'spiky')) L.hairStyle = 'short';
  return { look: L, role: 'plain', sc: 0.94 + rnd() * 0.1, pet: null };
}
