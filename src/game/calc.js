/* Coordonnées à calculer (réglage de l'enseignant) : de temps en temps, une étape qui donnait son point en clair le donne par deux calculs.
   L'enseignant choisit la fréquence (jamais, parfois, souvent) et les sortes de calculs ; chaque sorte ne sert qu'à partir de son niveau.
   Le tirage dépend de l'élève (SAVE.seed), sauf en mode classe où tout le monde a le même énoncé.
   Chaque sorte fabrique son calcul à partir de nombres tirés, puis le refait dans le sens de l'élève : elle ne rend rien si le résultat n'est pas le bon. */
import { QUESTS } from '../cities/index.js';
import { mulberry32 } from '../core/util.js';
import { CFG } from './config.js';
import { prog, SAVE } from './save.js';
import { S } from './state.js';
import { variante } from './variantes.js';

const LV = { '6e': 0, '5e': 1, '4e': 2, '3e': 3 };
const M = '−', neg = n => (n < 0 ? M + -n : String(n)), fr = n => String(n).replace('.', ',').replace('-', M), par = n => (n < 0 ? `(${neg(n)})` : String(n));
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a)), lcm = (a, b) => a * b / gcd(a, b);
const isPrime = n => n > 1 && [2, 3, 5, 7, 11, 13].every(p => p === n || n % p);
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/* Une sorte de calcul : lv (niveau à partir duquel elle sert), label (pour l'enseignant), method [titre, règle, exemple] (la fiche du Carnet),
   et one(n, k) pour une coordonnée — ou both(x, y, k) pour les deux d'un coup. k(a, b) tire un entier de a à b.
   Elles rendent { t: le texte, v: la valeur recalculée, w: la valeur de l'élève qui se trompe (fausse piste), why: l'explication } ou null. */
export const CALCS = {
  P1: { lv: '5e', label: 'La multiplication avant l\'addition', method: ['La multiplication avant l\'addition', 'Sans parenthèses, on calcule d\'abord les multiplications et les divisions, ensuite les additions et les soustractions.', '3 + 2 × 4 : d\'abord 2 × 4 = 8, puis 3 + 8 = 11 (et non 5 × 4 = 20).'],
    one(n, k) { const b = k(2, 4), c = k(2, 4), a = n - b * c; if (a < 1) return null; return { t: `${a} + ${b} × ${c}`, v: a + b * c, w: (a + b) * c, why: `Dans ${a} + ${b} × ${c}, la multiplication se fait d'abord : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${n}.` }; } },
  P2: { lv: '6e', label: 'Les parenthèses d\'abord', method: ['Les parenthèses d\'abord', 'On commence toujours par le calcul entre parenthèses.', '(2 + 5) × 2 : d\'abord 2 + 5 = 7, puis 7 × 2 = 14. Et 12 − (3 + 4) : d\'abord 3 + 4 = 7, puis 12 − 7 = 5.'],
    one(n, k) {
      const cs = [2, 3, 4, 5].filter(c => n % c === 0 && n / c >= 2);
      if (cs.length && k(0, 1)) { const c = cs[k(0, cs.length - 1)], s = n / c, a = k(1, s - 1); return { t: `(${a} + ${s - a}) × ${c}`, v: (a + (s - a)) * c }; }
      if (n < 0) return null; const b = k(1, 5), c = k(1, 5); return { t: `${n + b + c} ${M} (${b} + ${c})`, v: n + b + c - (b + c) };
    } },
  P3: { lv: '5e', label: 'La division avant la soustraction', method: ['La division avant la soustraction', 'Sans parenthèses, la division se fait avant la soustraction.', '20 − 12 ÷ 2 : d\'abord 12 ÷ 2 = 6, puis 20 − 6 = 14 (et non 8 ÷ 2 = 4).'],
    one(n, k) { if (n < 0) return null; const c = k(2, 4), q = k(2, 5), A = n + q, B = q * c, w = (A - B) / c; return { t: `${A} ${M} ${B} ÷ ${c}`, v: A - B / c, w: Number.isInteger(w) ? w : null, why: `Dans ${A} ${M} ${B} ÷ ${c}, la division se fait d'abord : ${B} ÷ ${c} = ${q}, puis ${A} ${M} ${q} = ${n}.` }; } },
  P6: { lv: '5e', label: 'Le quotient de deux calculs', method: ['Le quotient de deux calculs', 'Quand un quotient est écrit avec deux calculs entre parenthèses, on calcule chacun, puis on divise le premier par le second.', '(9 + 6) ÷ (5 − 2) : 9 + 6 = 15 et 5 − 2 = 3, puis 15 ÷ 3 = 5.'],
    one(n, k) { if (n < 1) return null; const q = k(2, 4), num = n * q, a = k(1, num - 1), d = k(1, 4); return { t: `(${a} + ${num - a}) ÷ (${q + d} ${M} ${d})`, v: (a + (num - a)) / (q + d - d) }; } },
  P7: { lv: '5e', label: 'Parenthèses dans des crochets', method: ['Parenthèses dans des crochets', 'On commence par les parenthèses les plus à l\'intérieur, puis les crochets, puis le reste en respectant les priorités.', '2 × [10 − (3 + 4)] + 3 : 3 + 4 = 7, puis 10 − 7 = 3, puis 2 × 3 = 6, enfin 6 + 3 = 9.'],
    one(n, k) { const m = k(2, 3), i = k(1, 3), e = n - m * i; if (e < 1) return null; const c = k(1, 4), d = k(1, 4); return { t: `${m} × [${i + c + d} ${M} (${c} + ${d})] + ${e}`, v: m * (i + c + d - (c + d)) + e }; } },
  P10: { lv: '6e', label: 'Somme, différence, produit, quotient', method: ['Somme, différence, produit, quotient', 'La somme est le résultat d\'une addition, la différence celui d\'une soustraction, le produit celui d\'une multiplication, le quotient celui d\'une division. On calcule d\'abord ce qui est nommé en dernier.', 'Le produit de 3 par la différence de 7 et 4 : 7 − 4 = 3, puis 3 × 3 = 9.'],
    one(n, k) {
      const ms = [2, 3, 4, 5].filter(m => n % m === 0 && n / m >= 1), kind = k(0, 2);
      if (kind === 0 && ms.length) { const m = ms[k(0, ms.length - 1)], i = n / m, c = k(1, 5); return { t: `le produit de ${m} par la différence de ${i + c} et ${c}`, v: m * (i + c - c) }; }
      if (kind === 1 && n >= 5) { const b = k(2, 3), c = k(2, 3), a = n - b * c; if (a >= 1) return { t: `la somme de ${a} et du produit de ${b} par ${c}`, v: a + b * c }; }
      if (n < 1) return null; const b = k(1, 3), c = k(1, 3); return { t: `le quotient de ${n * (b + c)} par la somme de ${b} et ${c}`, v: n * (b + c) / (b + c) };
    } },
  P11: { lv: '5e', label: 'Le programme de calcul', method: ['Le programme de calcul', 'On suit les étapes dans l\'ordre, en repartant chaque fois du dernier résultat.', '« Choisis 3. Ajoute 5. Multiplie par 2. Enlève 4. » : 3 + 5 = 8, puis 8 × 2 = 16, puis 16 − 4 = 12.'],
    one(n, k) { if (n < 0) return null; const s = k(1, 4), a = k(1, 4), m = k(2, 3), e = (s + a) * m - n; if (e < 1 || e > 12) return null; return { t: `le résultat du programme « Choisis ${s}. Ajoute ${a}. Multiplie par ${m}. Enlève ${e}. »`, v: (s + a) * m - e }; } },
  P12: { lv: '5e', label: 'Le programme de calcul à l\'envers', method: ['Le programme de calcul à l\'envers', 'On remonte le programme : on part du résultat et l\'on défait chaque étape, de la dernière à la première, avec l\'opération contraire.', '« Ajoute 5, multiplie par 2, enlève 4 » donne 12 : 12 + 4 = 16, puis 16 ÷ 2 = 8, puis 8 − 5 = 3. Le nombre de départ est 3.'],
    one(n, k) { if (n < 0) return null; const a = k(1, 5), m = k(2, 3), e = k(1, 5), R = (n + a) * m - e; if (R < 1) return null; return { t: `le nombre de départ du programme « Ajoute ${a}. Multiplie par ${m}. Enlève ${e}. », qui affiche ${R} à la fin`, v: (R + e) / m - a }; } },
  P13: { lv: '6e', label: 'Le calcul à trou', method: ['Le calcul à trou', 'On cherche le nombre caché en défaisant les opérations, ou en essayant des nombres.', '3 × ▢ + 2 = 14 : 14 − 2 = 12, et 3 × 4 = 12. Le nombre caché est 4.'],
    one(n, k) { if (n < 1) return null; const m = k(2, 5), a = k(1, 6); return { t: `le nombre caché dans ${m} × ▢ + ${a} = ${m * n + a}`, v: (m * n + a - a) / m }; } },
  P16: { lv: '4e', label: 'Priorités avec des nombres relatifs', method: ['Priorités avec des nombres relatifs', 'Les priorités sont les mêmes ; on applique en plus la règle des signes pour les produits, et soustraire un nombre revient à ajouter son opposé.', '4 − (−3) × 2 : (−3) × 2 = −6, puis 4 − (−6) = 4 + 6 = 10.'],
    one(n, k) {
      const b = k(2, 5), c = k(2, 4);
      if (k(0, 1)) { const a = n - b * c; if (a >= 0) return null; return { t: `${neg(a)} + ${b} × ${c}`, v: a + b * c, w: (a + b) * c, why: `Dans ${neg(a)} + ${b} × ${c}, la multiplication se fait d'abord : ${b} × ${c} = ${b * c}, puis ${neg(a)} + ${b * c} = ${neg(n)}.` }; }
      const A = n - b * c; return { t: `${neg(A)} ${M} (${M}${b}) × ${c}`, v: A - -b * c };
    } },
  P18: { lv: '6e', label: 'Priorités avec des décimaux', method: ['Priorités avec des nombres décimaux', 'On calcule d\'abord les multiplications, puis on ajoute. Multiplier par 0,5, c\'est prendre la moitié.', '0,5 × 8 + 2,5 × 2 : 0,5 × 8 = 4 et 2,5 × 2 = 5, puis 4 + 5 = 9.'],
    one(n, k) { const b = k(1, 2) * 2, a = 2 * (n - 2.5 * b); if (a < 2) return null; return { t: `0,5 × ${a} + 2,5 × ${b}`, v: 0.5 * a + 2.5 * b }; } },
  N1: { lv: '5e', label: 'Le nombre premier', method: ['Le nombre premier', 'Un nombre premier a exactement deux diviseurs : 1 et lui-même. Les premiers : 2, 3, 5, 7, 11, 13, 17…', 'Entre 8 et 12 : 9 = 3 × 3 et 10 = 2 × 5 ne sont pas premiers ; 11 l\'est.'],
    one(n) { const I = { 3: [2, 5], 5: [3, 7], 7: [5, 11], 11: [7, 13], 13: [11, 17] }[n]; if (!I) return null; const found = []; for (let q = I[0] + 1; q < I[1]; q++) if (isPrime(q)) found.push(q); return { t: `le seul nombre premier plus grand que ${I[0]} et plus petit que ${I[1]}`, v: found.length === 1 ? found[0] : NaN }; } },
  N3: { lv: '5e', label: 'Le facteur qui manque', method: ['Le facteur qui manque', 'On divise le nombre par les facteurs déjà connus : ce qui reste est le facteur caché.', '84 = 2 × 2 × 3 × ▢ : 2 × 2 × 3 = 12, et 84 ÷ 12 = 7.'],
    one(n, k) { if (!isPrime(n)) return null; const a = [2, 3, 5][k(0, 2)], b = [2, 3][k(0, 1)]; return { t: `le nombre caché dans ${a * b * n} = ${a} × ${b} × ▢`, v: a * b * n / (a * b) }; } },
  N4: { lv: '6e', label: 'Le nombre de dizaines', method: ['Le nombre de dizaines', 'Le nombre de dizaines d\'un nombre, c\'est combien de paquets de 10 il contient : on enlève le chiffre des unités.', 'Dans 147, il y a 14 dizaines (et 7 unités) : 14 × 10 + 7 = 147.'],
    one(n, k) { if (n < 1) return null; const N = n * 10 + k(1, 9); return { t: `le nombre de dizaines dans ${N}`, v: Math.floor(N / 10) }; } },
  N11: { lv: '4e', label: 'La puissance de 10', method: ['La puissance de 10', 'Multiplier par 10² déplace la virgule de deux rangs vers la droite ; par 10⁻², de deux rangs vers la gauche.', '900 × 10⁻² = 9 ; 0,07 × 10² = 7.'],
    one(n, k) { if (n < 1) return null; const v = k(0, 2); return v === 0 ? { t: `${n * 100} × 10⁻²`, v: n * 100 / 100 } : v === 1 ? { t: `${fr(n / 100)} × 10²`, v: Math.round(n / 100 * 100) } : { t: `${n * 10} × 10⁻¹`, v: n * 10 / 10 }; } },
  N16: { lv: '6e', label: 'La proportionnalité', method: ['La proportionnalité', 'On cherche le prix d\'un kilogramme (on divise), puis on multiplie par la quantité voulue.', '3 kg coûtent 6 € : 1 kg coûte 6 ÷ 3 = 2 €, donc 7 kg coûtent 7 × 2 = 14 €.'],
    one(n, k) { if (n < 1) return null; const us = [2, 3].filter(u => n % u === 0 && n / u >= 2), u = us.length ? us[k(0, us.length - 1)] : 0.5, q = n / u, b = [2, 4, 6].filter(x => x !== q)[k(0, 1)]; return { t: `le prix, en euros, de ${q} kg de pommes, quand ${b} kg coûtent ${u * b} €`, v: u * b / b * q }; } },
  N17: { lv: '6e', label: 'La devinette', method: ['La devinette', 'On écrit tous les nombres possibles, puis on barre ceux qui ne respectent pas chaque condition.', '« Impair, multiple de 3, entre 5 et 11 » : 6, 7, 8, 9, 10 ; impairs : 7 et 9 ; multiple de 3 : 9.'],
    one(n, k) {
      if (n < 2) return null; const d = [3, 5, 7].find(q => n % q === 0), lo = n - (d ? k(2, 4) : 2), hi = n + (d ? k(2, 4) : 2), odd = n % 2;
      const ok = q => q % 2 === odd && (!d || q % d === 0), sol = []; for (let q = lo + 1; q < hi; q++) if (ok(q)) sol.push(q);
      return { t: `le nombre de la devinette « Je suis ${odd ? 'impair' : 'pair'}${d ? `, multiple de ${d}` : ''}, plus grand que ${lo} et plus petit que ${hi}. »`, v: sol.length === 1 ? sol[0] : NaN };
    } },
  T10: { lv: '6e', label: 'La table comme code', method: ['La table de multiplication à l\'envers', 'On cherche dans la table le nombre qui, multiplié par le premier, donne le résultat : c\'est une division.', '7 × ▢ = 63 : dans la table de 7, 7 × 9 = 63. Le nombre caché est 9.'],
    one(n, k) { if (n < 1) return null; const m = k(3, 9); return { t: `le nombre caché dans ${m} × ▢ = ${m * n}`, v: m * n / m }; } },
  A1: { lv: '5e', label: 'La valeur d\'une expression', method: ['La valeur d\'une expression', 'On remplace la lettre par le nombre donné, sans oublier que 3x veut dire 3 × x, puis on calcule en respectant les priorités.', '3x − 2 pour x = 4 : 3 × 4 − 2 = 12 − 2 = 10.'],
    one(n, k) { const a = k(2, 4), v = k(1, 5), b = n - a * v; if (!b || Math.abs(b) > 9) return null; return { t: `la valeur de ${a}x ${b < 0 ? M : '+'} ${Math.abs(b)} pour x = ${v}`, v: a * v + b }; } },
  A3: { lv: '3e', label: 'L\'image par une fonction', method: ['L\'image par une fonction', 'L\'image de 3 par f, notée f(3), se calcule en remplaçant x par 3 dans l\'expression de f.', 'f(x) = 2x + 3 : f(3) = 2 × 3 + 3 = 9.'],
    one(n, k) { const a = k(2, 4), v = k(1, 4), b = n - a * v; if (!b || Math.abs(b) > 9) return null; return { t: `f(${v}), pour la fonction f(x) = ${a}x ${b < 0 ? M : '+'} ${Math.abs(b)}`, v: a * v + b }; } },
  A4: { lv: '3e', label: 'L\'antécédent', method: ['L\'antécédent', 'Chercher l\'antécédent de 11 par f, c\'est chercher le nombre x tel que f(x) = 11 : on résout l\'équation.', 'f(x) = 2x + 3 et f(x) = 11 : 2x = 11 − 3 = 8, donc x = 4.'],
    one(n, k) { const a = k(2, 4), b = k(1, 6); return { t: `le nombre qui a pour image ${neg(a * n + b)} par la fonction f(x) = ${a}x + ${b}`, v: (a * n + b - b) / a }; } },
  A8: { lv: '5e', label: 'Tester une égalité', method: ['Tester une égalité', 'On remplace la lettre par chaque nombre proposé : le bon est celui pour lequel les deux membres sont égaux.', '2x + 1 = 9 avec 3, 4 ou 5 : 2 × 3 + 1 = 7, 2 × 4 + 1 = 9 ✔, 2 × 5 + 1 = 11. C\'est 4.'],
    one(n, k) { if (n < 1) return null; const a = k(2, 3), b = k(1, 5), R = a * n + b, c = [n - 1, n, n + 1], sol = c.filter(x => a * x + b === R); return { t: `le nombre, parmi ${c[0]}, ${c[1]} et ${c[2]}, pour lequel ${a}x + ${b} = ${R}`, v: sol.length === 1 ? sol[0] : NaN }; } },
  A6: { lv: '5e', label: 'La formule du tableur', method: ['La formule du tableur', 'Dans une formule, le nom d\'une cellule (A1) est remplacé par le nombre qu\'elle contient ; * veut dire « multiplié par ». Les priorités sont les mêmes que d\'habitude.', 'A1 contient 4. La formule =A1*2+1 affiche 4 × 2 + 1 = 9.'],
    one(n, k) { const m = k(2, 4), v = k(1, 5), b = n - m * v; if (b < 1 || b > 9) return null; return { t: `le nombre qu'affiche la formule de tableur =A1*${m}+${b} quand la cellule A1 contient ${v}`, v: v * m + b }; } },
  A7: { lv: '5e', label: 'Le script en blocs', method: ['Le script en blocs', 'On suit le script bloc par bloc en notant la valeur de la variable ; une boucle « répéter 3 fois » refait trois fois ce qu\'elle contient.', '« Mettre x à 3. Répéter 3 fois : ajouter 2 à x. » : 3, puis 5, 7, 9. À la fin, x vaut 9.'],
    one(n, k) { const rep = k(2, 4), add = k(1, 3), s0 = n - rep * add; if (s0 < 0) return null; let x = s0; for (let i = 0; i < rep; i++) x += add; return { t: `la valeur de x à la fin du script « Mettre x à ${s0}. Répéter ${rep} fois : ajouter ${add} à x. »`, v: x }; } },
  P4: { lv: '5e', label: 'Deux affiches presque pareilles', method: ['Avec ou sans parenthèses', 'Les parenthèses changent l\'ordre des calculs, donc souvent le résultat : on calcule chaque écriture à part, en respectant ses priorités.', '1 + 2 × 4 = 1 + 8 = 9, alors que (1 + 2) × 4 = 3 × 4 = 12. Le plus petit des deux est 9.'],
    one(n, k) { const b = k(2, 4), c = k(2, 4), a = n - b * c; if (a < 1) return null; return { t: `le plus petit des deux résultats écrits sur les affiches « ${a} + ${b} × ${c} » et « (${a} + ${b}) × ${c} »`, fig: { kind: 'affiches', A: `${a} + ${b} × ${c}`, B: `(${a} + ${b}) × ${c}` }, v: Math.min(a + b * c, (a + b) * c), w: (a + b) * c, why: `${a} + ${b} × ${c} = ${a} + ${b * c} = ${n}, alors que (${a} + ${b}) × ${c} = ${(a + b) * c} : le plus petit est ${n}.` }; } },
  P8: { lv: '5e', label: 'Placer les parenthèses', method: ['Placer les parenthèses', 'On essaie chaque façon de placer les parenthèses, et l\'on calcule : une seule rend l\'égalité vraie.', '2 × 3 + 1 = 8 est faux tel quel (6 + 1 = 7). Avec 2 × (3 + 1) = 2 × 4 = 8, c\'est vrai : entre parenthèses, 3 + 1 = 4.'],
    one(n, k) { if (n < 2) return null; const m = k(2, 4), a = k(1, n - 1), b = n - a, R = m * n; if (m * a + b === R) return null; return { t: `le résultat du calcul qu'il faut mettre entre parenthèses pour que « ${m} × ${a} + ${b} = ${R} » devienne vrai`, fig: { kind: 'cadenas', expr: `${m} × ${a} + ${b} = ${R}` }, v: R / m === a + b ? a + b : NaN }; } },
  P15: { lv: '5e', label: 'Le témoin qui se trompe', method: ['Corriger un calcul', 'On refait le calcul en respectant les priorités : la multiplication avant l\'addition. Calculer de gauche à droite est l\'erreur la plus fréquente.', '« 3 + 2 × 3, ça fait 15 » : non ! 2 × 3 = 6, puis 3 + 6 = 9.'],
    one(n, k) { const b = k(2, 4), c = k(2, 4), a = n - b * c; if (a < 1) return null; return { t: `le bon résultat du calcul d'un passant, qui se trompe en disant « ${a} + ${b} × ${c}, ça fait ${(a + b) * c} »`, v: a + b * c, w: (a + b) * c, why: `Le passant a calculé de gauche à droite. La multiplication se fait d'abord : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${n}.` }; } },
  M12: { lv: '6e', label: 'La recette', method: ['La recette', 'Les quantités sont proportionnelles au nombre de personnes : on cherche la quantité pour une personne (ou pour deux), puis on multiplie.', '6 œufs pour 4 personnes : 3 œufs pour 2 personnes, donc 9 œufs pour 6 personnes.'],
    one(n, k) { if (n < 1) return null; const [e, p] = [[6, 4], [4, 2], [2, 4], [3, 2]][k(0, 3)], q = n * p / e; if (!Number.isInteger(q) || q === p || q < 1) return null; return { t: `le nombre d'œufs qu'il faut pour ${q} personnes, quand la recette en demande ${e} pour ${p} personnes`, v: e / p * q }; } },
  D6: { lv: '6e', label: 'L\'horloge arrêtée (les deux coordonnées)', method: ['L\'horloge arrêtée', 'La petite aiguille donne l\'heure. La grande aiguille pointe un nombre du cadran : chaque nombre vaut 5 minutes (le 4 pour 20 minutes, le 12 pour l\'heure pile).', 'Arrêtée à 9 h 20 : l\'heure est 9, et la grande aiguille pointe le 4, car 20 ÷ 5 = 4. Le point (9 ; 4).'],
    both(x, y) { if (x < 1 || x > 12 || y < 1 || y > 12) return null; const min = y % 12 * 5; return { t: `Regarde l'horloge arrêtée (bouton 🕰️). L'heure qu'elle indique est l'abscisse ; l'ordonnée est le nombre du cadran que pointe la grande aiguille.`, v: [x, min / 5 || 12], fig: { kind: 'horloge', h: x, min } }; } },
  G9: { lv: '5e', label: 'Le croisement de deux trajets (les deux coordonnées)', method: ['Le croisement de deux trajets', 'Sur un trajet où l\'ordonnée ne change pas, tous les points ont cette ordonnée ; sur un trajet où l\'abscisse ne change pas, tous ont cette abscisse. Le croisement a les deux.', 'De (2 ; 9) à (14 ; 9), l\'ordonnée est toujours 9. De (9 ; 2) à (9 ; 14), l\'abscisse est toujours 9. Ils se croisent en (9 ; 9).'],
    both(x, y, k) { const a = x - k(2, 5), b = x + k(2, 5), c = y - k(2, 5), d = y + k(2, 5); return { t: `Le facteur marche tout droit du point (${neg(a)} ; ${neg(y)}) au point (${neg(b)} ; ${neg(y)}). Le livreur va tout droit du point (${neg(x)} ; ${neg(c)}) au point (${neg(x)} ; ${neg(d)}). Le point cherché est celui où leurs trajets se croisent.`, v: a < x && x < b && c < y && y < d ? [x, y] : [NaN, NaN] }; } },
  P14: { lv: '6e', label: 'Le compte est bon', method: ['Le compte est bon', 'On essaie les façons de combiner les plaques avec + et ×, sans oublier que la multiplication passe avant l\'addition, et l\'on garde le plus grand résultat.', 'Avec 2, 3 et 4 : 2 + 3 × 4 = 14, 3 + 2 × 4 = 11, 4 + 2 × 3 = 10. Le plus grand est 14.'],
    one(n, k) { const b = k(2, 5), c = k(b, 6), a = n - b * c; if (a < 1 || a >= b) return null; const best = Math.max(a + b * c, b + a * c, c + a * b); return { t: `le plus grand résultat que l'on peut obtenir avec les plaques ${a}, ${b} et ${c}, utilisées une fois chacune, en calculant « une plaque + le produit des deux autres »`, v: best }; } },
  D13: { lv: '6e', label: 'Le score du match (les deux coordonnées)', method: ['Le score du match', 'On additionne les points de chaque équipe : le total de la première donne l\'abscisse, celui de la seconde l\'ordonnée.', 'Les Bleus marquent 3 paniers à 2 points et 1 à 3 points : 3 × 2 + 3 = 9. Les Rouges, 2 paniers à 2 points : 4. Le point (9 ; 4).'],
    both(x, y, k) { const cut = n => { const t = Math.min(k(0, 2), Math.floor(n / 3)), r = n - 3 * t; return r % 2 ? (t ? [(r + 3) / 2, t - 1] : null) : [r / 2, t]; }, A = cut(x), B = cut(y); if (x < 2 || y < 2 || !A || !B) return null; const say = q => `${q[0]} panier${q[0] > 1 ? 's' : ''} à 2 points et ${q[1]} à 3 points`; return { t: `Au basket, les Bleus ont marqué ${say(A)} ; les Rouges, ${say(B)}. Le score des Bleus est l'abscisse, celui des Rouges l'ordonnée.`, v: [A[0] * 2 + A[1] * 3, B[0] * 2 + B[1] * 3] }; } },
  D1: { lv: '6e', label: 'Quotient et reste (les deux coordonnées)', method: ['Quotient et reste', 'Dans une division euclidienne, le quotient dit combien de fois le diviseur entre dans le nombre ; le reste est ce qui manque, toujours plus petit que le diviseur.', '49 divisé par 5 : 5 × 9 = 45, il reste 4. Quotient 9, reste 4.'],
    both(x, y, k) { if (x < 1 || y < 0 || y > 8) return null; const d = k(Math.max(2, y + 1), 9), N = x * d + y; return { t: `Divise ${N} par ${d} : le quotient est l'abscisse, le reste est l'ordonnée.`, v: [Math.floor(N / d), N % d] }; } },
  D2: { lv: '5e', label: 'La fraction à simplifier (les deux coordonnées)', method: ['Simplifier une fraction', 'On divise le numérateur et le dénominateur par un même nombre, jusqu\'à ce que ce ne soit plus possible.', '18/8 : on divise par 2 en haut et en bas, 9/4. On ne peut plus simplifier.'],
    both(x, y, k) { if (x < 1 || y < 2 || gcd(x, y) !== 1) return null; const m = k(2, 4), g = gcd(m * x, m * y); return { t: `Simplifie le plus possible la fraction ${m * x}/${m * y} : le numérateur est l'abscisse, le dénominateur est l'ordonnée.`, v: [m * x / g, m * y / g] }; } },
  D4: { lv: '6e', label: 'Le nombre décimal coupé en deux (les deux coordonnées)', method: ['Partie entière et dixièmes', 'La partie entière est écrite avant la virgule ; le chiffre des dixièmes est le premier après la virgule.', '9,4 : la partie entière est 9, le chiffre des dixièmes est 4.'],
    both(x, y) { if (x < 0 || y < 0 || y > 9) return null; const N = x + y / 10; return { t: `Regarde le nombre ${x},${y} : sa partie entière est l'abscisse, son chiffre des dixièmes est l'ordonnée.`, v: [Math.floor(N), Math.round(N * 10) % 10] }; } },
  D8: { lv: '5e', label: 'Multiple commun et diviseur commun (les deux coordonnées)', method: ['Multiple commun, diviseur commun', 'Pour le plus petit multiple commun, on écrit les multiples de chaque nombre et l\'on prend le premier qui est dans les deux listes. Pour le plus grand diviseur commun, on écrit les diviseurs de chacun.', 'Multiples de 4 : 4, 8, 12… ; de 6 : 6, 12… : c\'est 12. Diviseurs de 8 : 1, 2, 4, 8 ; de 12 : 1, 2, 3, 4, 6, 12 : c\'est 4.'],
    both(x, y, k) {
      if (y < 1) return null; const ps = []; for (let a = 2; a < x; a++) for (let b = a + 1; b < x; b++) if (lcm(a, b) === x) ps.push([a, b]);
      if (!ps.length) return null; const [a, b] = ps[k(0, ps.length - 1)];
      return { t: `Abscisse : le plus petit multiple commun à ${a} et ${b} (autre que 0). Ordonnée : le plus grand diviseur commun à ${2 * y} et ${3 * y}.`, v: [lcm(a, b), gcd(2 * y, 3 * y)] };
    } },
  /* une figure accompagne l'énoncé : fig = { kind, … } (game/figures.js), montrée par le bouton de la fiche — ici la droite y = mx + p sur [0 ; 12] */
  A9: { lv: '4e', label: 'La lecture d\'un graphique (les deux coordonnées)', method: ['Lire un graphique', 'Pour l\'image d\'un nombre, on part de ce nombre sur l\'axe horizontal, on rejoint la courbe, et on lit la hauteur sur l\'axe vertical. Pour un antécédent, on part de la hauteur sur l\'axe vertical, on rejoint la courbe, et on descend lire le nombre sur l\'axe horizontal.', 'Sur la droite qui passe par (0 ; 2) et (4 ; 4) : l\'image de 4 est 4 ; l\'antécédent de 2 est 0.'],
    both(x, y, k) {
      if (x < 0 || x > 12 || y < 0 || y > 12) return null;
      for (let t = 0; t < 12; t++) {
        const m = [1, -1, 0.5, -0.5][k(0, 3)], a = k(0, 12), p = x - m * a, b = m * y + p;   /* g(a) = x et g(y) = b */
        if (a === y || !Number.isInteger(b) || b < 0 || b > 12 || b === x || p < -4 || p > 16 || 12 * m + p < -4 || 12 * m + p > 16) continue;   /* la droite traverse presque tout le graphique */
        return { t: `Ouvre le graphique (bouton 📈). Abscisse : la hauteur de la droite pour x = ${a} (l'image de ${a}). Ordonnée : la valeur de x pour laquelle la droite est à la hauteur ${b} (l'antécédent de ${b}).`, v: [m * a + p, (b - p) / m], fig: { kind: 'droite', m, p } };
      }
      return null;
    } },
  D14: { lv: '6e', label: 'Le domino oublié (les deux coordonnées)', method: ['Le domino', 'On compte les points de chaque moitié : la moitié de gauche donne l\'abscisse, celle de droite l\'ordonnée.', 'Un domino 6 | 3 : six points à gauche, trois à droite. Le point (6 ; 3).'],
    both(x, y) { if (x < 0 || x > 9 || y < 0 || y > 9) return null; return { t: 'Regarde le domino oublié (bouton 🎲) : les points de la moitié de gauche donnent l\'abscisse, ceux de la moitié de droite l\'ordonnée.', v: [x, y], fig: { kind: 'domino', a: x, b: y } }; } },
  D15: { lv: '6e', label: 'Le tableau d\'affichage (les deux coordonnées)', method: ['Le tableau d\'affichage', 'Le score des locaux, écrit à gauche, donne l\'abscisse ; celui des visiteurs, à droite, donne l\'ordonnée.', 'Le tableau affiche 14 – 9 : le point (14 ; 9).'],
    both(x, y) { if (x < 0 || y < 0) return null; return { t: 'Regarde le tableau d\'affichage (bouton 🏟️) : le score des locaux est l\'abscisse, celui des visiteurs est l\'ordonnée.', v: [x, y], fig: { kind: 'score', a: x, b: y } }; } },
  T1: { lv: '6e', label: 'La table effacée (les deux coordonnées)', method: ['La table effacée', 'Dans une table de multiplication, chaque case est le produit du nombre de sa ligne par celui de sa colonne. Pour retrouver un nombre effacé, on divise.', 'Sur la ligne : 27, 36, 45, sous les colonnes 3, ?, 5. 27 ÷ 3 = 9 : c\'est la ligne du 9. Et 36 ÷ 9 = 4 : la colonne effacée est celle du 4.'],
    both(x, y) { if (x < 2 || y < 2) return null; const cols = [y - 1, y, y + 1], cells = cols.map(c => x * c);
      return { t: 'Regarde la table effacée (bouton ❔) : le nombre effacé au début de la ligne est l\'abscisse, celui effacé en haut de la colonne est l\'ordonnée.', v: [cells[0] / cols[0], cells[1] / (cells[0] / cols[0])], fig: { kind: 'table', cols: [cols[0], null, cols[2]], cells } }; } },
  D12: { lv: '6e', label: 'La date (les deux coordonnées)', method: ['La date', 'Le jour donne l\'abscisse ; pour l\'ordonnée, on compte les mois depuis janvier (1) jusqu\'à décembre (12).', '« Le 14 juillet » : jour 14, et juillet est le 7e mois. Le point (14 ; 7).'],
    both(x, y) { if (x < 1 || x > 28 || y < 1 || y > 12) return null; return { t: `Un mot dit : « Rendez-vous le ${x === 1 ? '1er' : x} ${MOIS[y - 1]}. » Le jour est l'abscisse, le numéro du mois est l'ordonnée.`, v: [x, MOIS.indexOf(MOIS[y - 1]) + 1] }; } }
};

export const CALC_FREQS = [['jamais', 'Jamais', 0], ['parfois', 'Parfois (environ 1 étape sur 5)', 0.2], ['souvent', 'Souvent (environ 1 étape sur 2)', 0.5], ['toujours', 'Dès que possible', 1]];
const ALL = Object.keys(CALCS);

/* le réglage : imposé par la page (calcul=parfois&calculs=P1,P2), sinon celui de l'enseignant, enregistré avec la partie */
export function calcSetting() {
  const s = SAVE.calc || {}, freq = CFG.calcul || s.freq || 'jamais', types = (CFG.calculs || s.types || ALL).filter(id => CALCS[id]);
  return { freq, types, locked: !!CFG.calcul };
}
export function setCalc(freq, types) { SAVE.calc = { freq, types: types.filter(id => CALCS[id]) }; }

const lit = at => `(${neg(at[0])} ; ${neg(at[1])})`;
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const seedOf = () => (S.classe ? 0 : (SAVE.seed || (SAVE.seed = 1 + Math.floor(Math.random() * 1e9))));

/* Une étape peut-elle donner son point par le calcul ? Seulement si son énoncé l'écrit en clair, et pas dans la ville du tutoriel ni pour un message codé. */
/* une étape s'y prête si son énoncé donne le point en clair, et une seule fois : « au point (3 ; 3) : abscisse 3, ordonnée 3 » le redirait en toutes lettres */
export const calcable = (id, st) => id !== 'grid' && !st.code && st.clue.includes(lit(st.at)) && !/abscisse\s+[−+]?\d/i.test(st.clue);

/* Les deux calculs qui donnent le point `at`, pour un niveau et des sortes permises : { text, kinds, wrong ([x, y] de la fausse piste, ou null), why }, ou null.
   Sert aux enquêtes (stepCalc) et aux affaires express (game/express-cases.js). r : le tirage. */
export function calcPair(at, lvl, types, r) {
  const k = (a, b) => a + Math.floor(r() * (b - a + 1)), mine = types.filter(t => CALCS[t] && LV[CALCS[t].lv] <= LV[lvl]).sort(() => r() - 0.5), [x, y] = at;
  const one = (n, list) => { for (const t of list) { if (!CALCS[t].one) continue; for (let n2 = 0; n2 < 6; n2++) { const c = CALCS[t].one(n, k); if (c && c.v === n) return { ...c, kind: t }; } } return null; };
  const both = () => { for (const t of mine) { if (!CALCS[t].both) continue; const c = CALCS[t].both(x, y, k); if (c && c.v[0] === x && c.v[1] === y) return { ...c, kind: t }; } return null; };
  const two = mine.length && CALCS[mine[0]].both ? both() : null, a = two ? null : one(x, mine), b = two ? null : one(y, [...mine.filter(t => !a || t !== a.kind), ...(a ? [a.kind] : [])]);   /* deux sortes différentes, quand c'est possible */
  if (!two && !a && !b) return null;
  const end = t => (/[.»]$/.test(t) ? t : t + '.'), text = two ? two.t : `Abscisse : ${end(a ? a.t : neg(x))} Ordonnée : ${end(b ? b.t : neg(y))}`;
  const w = two ? null : [a && Number.isInteger(a.w) && a.w !== x ? a.w : x, b && Number.isInteger(b.w) && b.w !== y ? b.w : y], bad = w && (w[0] !== x || w[1] !== y);
  return { text, figs: (two ? [two] : [a, b]).filter(c => c && c.fig).map(c => c.fig), kinds: two ? [two.kind] : [a, b].filter(Boolean).map(c => c.kind), wrong: bad ? w : null, why: bad ? [a, b].filter(c => c && c.why && Number.isInteger(c.w)).map(c => c.why).join(' ') : '' };
}

/* Le calcul de l'étape i de la ville id, ou null : { clue (l'énoncé récrit), kinds (les sortes utilisées), wrong ([x, y] de la fausse piste, ou null), why, figs (les figures à regarder : game/figures.js) } */
const memo = new Map();
export function stepCalc(id, i) {
  const st = QUESTS[id].steps[i], set = calcSetting(); if (!st || set.freq === 'jamais' || !calcable(id, st)) return null;
  const key = [id, i, set.freq, set.types.join(), seedOf(), prog(id).round || 0].join('|'); if (memo.has(key)) return memo.get(key);
  const r = mulberry32(hash(key)), p = CALC_FREQS.find(f => f[0] === set.freq)[2];
  let out = null;
  if (r() < p) {
    const c = calcPair(st.at, st.lvl, set.types, r);
    if (c) out = { clue: `${st.clue.split(lit(st.at)).join('(? ; ?)')}\n${c.text}`, kinds: c.kinds, wrong: c.wrong, why: c.why, figs: c.figs };
  }
  memo.set(key, out); return out;
}
/* l'énoncé affiché d'une étape, et son indice : récrits quand son point est à calculer, ou quand on refait l'enquête (game/variantes.js) */
export const stepClue = (id, i) => (stepCalc(id, i) || variante(id, i) || QUESTS[id].steps[i]).clue;
export const stepHint = (id, i) => (variante(id, i) || QUESTS[id].steps[i]).hint;
