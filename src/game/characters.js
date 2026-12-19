/* ---------- Apparences ---------- */
export const SKINS = ['#f3d2c1', '#e0ac69', '#c68642', '#f6d5b0', '#8d5524'];

export const HAIRS = ['#1e293b', '#78350f', '#b45309', '#451a03', '#64748b', '#f5d04a', '#9a3412'];

export const COATS = ['#dc2626', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0f766e', '#db2777', '#334155', '#0891b2', '#ca8a04'];

export const PANTS = ['#1e293b', '#334155', '#3f6212', '#7c2d12', '#1e3a8a', '#475569'];

export const UMBS = ['#ec4899', '#0284c7', '#f59e0b', '#10b981', '#7c3aed'];

export function randomLook(i, rnd) {
  const role = ['shopper', 'dogwalker', 'plain', 'kid', 'umbrella', 'plain', 'shopper', 'jogger'][i % 8];
  const L = { coat: COATS[Math.floor(rnd() * COATS.length)], pant: PANTS[Math.floor(rnd() * PANTS.length)], skin: SKINS[Math.floor(rnd() * SKINS.length)],
    hair: HAIRS[Math.floor(rnd() * HAIRS.length)], collar: rnd() < 0.5 ? '#f8fafc' : '#fde68a', shoe: '#1e293b', long: rnd() < 0.4, dress: rnd() < 0.22 };
  if (rnd() < 0.3) { L.hat = rnd() < 0.5 ? 'cap' : 'beret'; L.hatCol = COATS[Math.floor(rnd() * COATS.length)]; }
  if (role === 'shopper') { L.acc = 'bag'; L.accCol = '#f59e0b'; }
  else if (role === 'umbrella') { L.acc = 'umbrella'; L.accCol = UMBS[i % UMBS.length]; }
  else if (role === 'kid') { L.acc = 'backpack'; L.accCol = '#f59e0b'; L.hat = 'cap'; L.hatCol = '#ef4444'; L.dress = false; }
  else if (role === 'jogger') { L.dress = false; L.pant = '#0f172a'; L.coat = '#f97316'; L.collar = '#f97316'; }
  return { look: L, role, sc: role === 'kid' ? 0.76 : 0.94 + rnd() * 0.1, pet: role === 'dogwalker' ? { kind: 'dog', col: rnd() < 0.5 ? '#b45309' : '#f5f5f4', col2: '#92400e' } : null };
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
  { id: 'explo', label: '🧭 Exploratrice', look: { coat: '#4d7c0f', pant: '#78350f', skin: '#8d5524', hair: '#1e293b', collar: '#fde68a', shoe: '#451a03', hat: 'straw', acc: 'magnifier', detective: true } }
];

export const LOOKS = {
  gardien: { coat: '#1e3a8a', pant: '#1e293b', skin: '#e0ac69', hair: '#1e293b', collar: '#fde68a', hat: 'cap', hatCol: '#1e3a8a' },
  pecheur: { coat: '#0f766e', pant: '#475569', skin: '#f6d5b0', hair: '#64748b', collar: '#f8fafc', hat: 'straw' },
  jardiniere: { coat: '#15803d', pant: '#3f6212', skin: '#c68642', hair: '#451a03', collar: '#bbf7d0', hat: 'straw', apron: true, long: true },
  epicier: { coat: '#ea580c', pant: '#334155', skin: '#f3d2c1', hair: '#78350f', collar: '#fff', apron: true },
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
  cheffe: { coat: '#0369a1', pant: '#1e293b', skin: '#c68642', hair: '#1e293b', collar: '#e0f2fe', hat: 'cap', hatCol: '#0369a1', long: true }
};

export const THIEF = (name, col, col2, mask = true) => ({ name, cat: true, kind: 'cat', col, col2, mask, sc: 1.25, sit: true });
