/* Le suivi : ce que le joueur réussit et ce qui bloque, compté au fil du jeu, sans rien lui demander. Il se lit dans la page du parent (ui/suivi-panel.js).
   Gardé dans SAVE.suivi : since (le jour où l'on a commencé à compter), sec (les secondes de jeu), miss (combien de fois chaque sorte d'erreur : game/express.js, MISSES),
   th : par notion, n (énigmes résolues), ok (du premier coup, sans aide), err (erreurs), help (résolues en se faisant accompagner). */
import { SAVE } from './save.js';

/* Les notions, dans l'ordre où on les cherche dans un énoncé : la première qui correspond l'emporte. */
export const NOTIONS = [
  { id: 'codes', label: 'Lire un message codé, un graphique', re: null },
  { id: 'symetrie', label: 'Les symétries', re: /symétrique/i },
  { id: 'milieu', label: 'Le milieu d\'un segment', re: /milieu/i },
  { id: 'lettres', label: 'Calculer avec x, les fonctions', re: /\b[fghk]\(|solution|antécédent|image de|\bx\b|\dx/ },
  { id: 'fractions', label: 'Fractions et pourcentages', re: /%|\btiers\b|\bquarts?\b(?! d'heure)|cinquième|dixième|moitié|\d\/\d/i },
  { id: 'mesures', label: 'Durées, prix, longueurs, aires', re: /heure|minute|seconde|\d h\b|€|\bkm\b|\baire\b|périmètre|volume|litres|\bkg\b|\d m\b/i },
  { id: 'figures', label: 'Distances, angles et triangles', re: /distance|angle|carreaux d|triangle|équilatéral|quart de tour|\d°/i },
  { id: 'deplacer', label: 'Se déplacer sur le quadrillage', re: /Pars d|de plus\b|de moins\b|: la même|augmente|diminue/i },
  { id: 'relatifs', label: 'Les nombres négatifs', re: /[−-]\d|opposé/ },
  { id: 'calcul', label: 'Calculer : opérations et priorités', re: /[×÷+√²³]|\d −|double|triple|produit|somme|résultat/i },
  { id: 'lire', label: 'Lire les coordonnées d\'un point', re: /./ }
];
export const themeOf = st => (st.code || st.see ? 'codes' : (NOTIONS.find(t => t.re && t.re.test(st.clue || '')) || NOTIONS[NOTIONS.length - 1]).id);

const today = () => new Date().toISOString().slice(0, 10);
const suivi = () => { const s = SAVE.suivi || (SAVE.suivi = { since: today(), sec: 0 }); s.miss ??= {}; s.th ??= {}; return s; };
export function recordMiss(kind) { const s = suivi(); s.miss[kind] = (s.miss[kind] || 0) + 1; }
export function recordSolved(theme, errs, helped) {
  const s = suivi(), t = s.th[theme] || (s.th[theme] = { n: 0, ok: 0, err: 0, help: 0 });
  t.n++; t.err += errs; if (helped) t.help++; else if (!errs) t.ok++;
}
export function tickSuivi(dt) { suivi().sec += dt; }
