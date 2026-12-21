/* ★ Compétences et grades du détective.
   Chaque affaire express travaille une compétence (d'après le modèle qui l'a créée, voir express-cases.js).
   Une compétence est « maîtrisée » après MASTER affaires réussies avec au moins 2 étoiles.
   Le grade dépend du nombre de compétences maîtrisées ; chaque promotion débloque un objet de la boutique (cosmetics.js). */
export const MASTER = 3;

export const SKILLS = [
  { id: 'reperer', lvl: '6e', label: 'Se repérer dans un plan', models: ['reperage', 'lecture', 'quelLieu', 'affiche', 'chasse'] },
  { id: 'deplacer', lvl: '6e', label: 'Calculer un déplacement', models: ['trajet', 'carreaux'] },
  { id: 'symAxe', lvl: '6e', label: 'Symétrique par rapport à une droite', models: ['symAxe'] },
  { id: 'angles', lvl: '6e', label: 'Mesurer et construire un angle', models: ['angleMesure', 'angleConstruit'] },
  { id: 'milieu', lvl: '6e', label: 'Milieu d\'un segment', models: ['milieuDroit', 'milieu'] },
  { id: 'relatifs', lvl: '5e', label: 'Additionner des nombres relatifs', models: ['relatifs'] },
  { id: 'symCentre', lvl: '5e', label: 'Symétrique par rapport à un point', models: ['symCentre'] },
  { id: 'mediatrice', lvl: '5e', label: 'Médiatrice : à égale distance', models: ['mediatrice'] },
  { id: 'raisonner', lvl: '5e', label: 'Vérifier des affirmations', models: ['intrus'] },
  { id: 'pythagore', lvl: '4e', label: 'Théorème de Pythagore', models: ['pythagore', 'distance'] },
  { id: 'translation', lvl: '4e', label: 'Translation', models: ['translation'] },
  { id: 'tables', lvl: '6e', label: 'Tables de multiplication', models: ['produitCase', 'carres', 'toutesCases', 'miaou'] },
  { id: 'equations', lvl: '5e', label: 'Trouver le facteur qui manque', models: ['abscProduit', 'deuxConditions', 'doubleProduit', 'etal'] },
  { id: 'multiples', lvl: '5e', label: 'Multiples et diviseurs communs', models: ['chatsMultiples', 'chatsLigne'] }
];

export const GRADES = [
  { at: 0, label: 'Stagiaire', icon: '🔰' },
  { at: 1, label: 'Détective adjoint', icon: '🕵️' },
  { at: 3, label: 'Inspecteur', icon: '🎖️' },
  { at: 5, label: 'Inspecteur principal', icon: '🏅' },
  { at: 8, label: 'Commissaire', icon: '⭐' },
  { at: 13, label: 'Grand détective', icon: '🏆' }
];

export const skillOfModel = id => SKILLS.find(s => s.models.includes(id)) || null;

export const masteredCount = skills => SKILLS.filter(s => (skills[s.id] || 0) >= MASTER).length;

export const gradeIndex = skills => { const n = masteredCount(skills); let g = 0; GRADES.forEach((G, i) => { if (n >= G.at) g = i; }); return g; };

/* Après une affaire réussie : met à jour la compétence et dit ce qui a changé */
export function recordSkill(skills, modelId, stars) {
  const sk = skillOfModel(modelId); if (!sk) return null;
  const before = skills[sk.id] || 0, g0 = gradeIndex(skills);
  if (stars >= 2) skills[sk.id] = before + 1;
  const after = skills[sk.id] || 0, g1 = gradeIndex(skills);
  return { skill: sk, count: after, mastered: before < MASTER && after >= MASTER, promoted: g1 > g0 ? GRADES[g1] : null };
}
