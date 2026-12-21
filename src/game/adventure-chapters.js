/* Chapitres du mode Aventure (game/adventure.js) : un scénario à côté de la grande enquête, tourné vers le calcul.
   Types de chapitre :
     tuto    : le tutoriel du jeu ;
     table   : retrouver des cases de la table de Pythagoria — make(rnd) → { rounds: [{ v }] } ;
     collect : des objets numérotés posés dans une ville, à ramasser — make(rnd, table) → { items: [{ label, v, u? }], rounds } ;
               une manche : { text, ok(objet, restants) → bon objet ?, why(objet) → explication d'une erreur } ;
               elle se termine quand plus aucun objet restant n'est bon ;
     code    : un digicode à taper au pavé numérique, à un point de la ville — make(rnd) → { text, answer, hint } ;
     soko    : un niveau de l'Entrepôt (game/sokoban-core.js).
   Pour ajouter un chapitre : une entrée ici. Tout est tiré au hasard à partir de rnd : vérifier que chaque réponse est unique. */
export const TABLES = [2, 3, 5, 6, 9, 10];

const fr = v => String(v).replace('.', ',').replace('-', '−');   /* écriture française : virgule, vrai signe moins */
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const shuffle = (a, rnd) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const euros = c => `${(c / 100).toFixed(2).replace('.', ',')} €`;
const soko = (level, icon, title, intro, hint) => ({ id: level, icon, title, type: 'soko', city: 'entrepot', level, intro, hint });

export const CHAPTERS = [
  { id: 'tuto', icon: '🎓', title: 'Le tutoriel', type: 'tuto',
    intro: "Avant de partir à l'aventure, apprends à te déplacer, à tourner la caméra et à inspecter. Le tutoriel te guide pas à pas.", hint: '' },

  { id: 'table', icon: '✖️', title: 'La place des tables', type: 'table', city: 'pytha',
    intro: "Sur cette place, chaque case vaut le produit de son abscisse par son ordonnée. Je te donne un nombre : trouve une case qui vaut ce nombre, place-toi dessus et vérifie.",
    hint: 'Cherche deux nombres dont le produit est le nombre demandé : le premier est l\'abscisse de la case, le second son ordonnée.',
    make(rnd) { return { rounds: shuffle([12, 18, 20, 24, 30, 36], rnd).slice(0, 3).map(v => ({ v })) }; } },

  { id: 'multiples', icon: '🎁', title: 'Les cadeaux multiples', type: 'collect', city: 'village', tables: true,
    intro: "Des cadeaux numérotés sont éparpillés dans le village. Ramasse seulement ceux dont le nombre est un multiple de la table choisie. Attention : chaque mauvais cadeau compte comme une erreur !",
    hint: 'Un multiple de 3, c\'est un nombre de la table de 3 : 3, 6, 9, 12… On peut aussi diviser : si le reste est nul, c\'est un multiple.',
    make(rnd, T) {
      const good = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10], rnd).slice(0, 6).map(k => k * T), bad = [];
      while (bad.length < 6) { const v = 2 + Math.floor(rnd() * (10 * T - 2)); if (v % T && !bad.includes(v)) bad.push(v); }
      return { items: shuffle([...good, ...bad], rnd).map(v => ({ label: String(v), v })),
        rounds: [{ text: `Ramasse tous les cadeaux dont le nombre est un multiple de ${T}.`, ok: it => it.v % T === 0,
          why: it => `${it.v} n'est pas un multiple de ${T} : ${it.v} = ${T} × ${Math.floor(it.v / T)} + ${it.v % T}.` }] };
    } },

  { id: 'compl10', icon: '🔟', title: 'Les compléments à 10', type: 'collect', city: 'village',
    intro: "Tu portes un nombre. Trouve le cadeau qui le complète pour faire 10, puis recommence avec un nouveau nombre. Cinq paires à former !",
    hint: 'Le complément à 10 de 7, c\'est ce qu\'il faut ajouter à 7 pour obtenir 10 : 10 − 7.',
    make(rnd) {
      const as = shuffle([1, 2, 3, 4, 6, 7, 8, 9], rnd).slice(0, 5);
      return { items: shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rnd).map(v => ({ label: String(v), v })),
        rounds: as.map(a => ({ text: `Tu portes le ${a}. Ramasse son complément à 10.`, ok: it => it.v === 10 - a, why: it => `${a} + ${it.v} = ${a + it.v} : ce n'est pas 10.` })) };
    } },

  { id: 'compl100', icon: '💯', title: 'Les compléments à 100', type: 'collect', city: 'grid',
    intro: "Même jeu, mais jusqu'à 100. Tu portes un nombre : ramasse le cadeau qui le complète pour faire 100.",
    hint: 'Complète d\'abord jusqu\'à la dizaine suivante, puis jusqu\'à 100. Pour 35 : 5 pour aller à 40, puis 60 pour aller à 100.',
    make(rnd) {
      const as = shuffle([35, 60, 72, 15, 48, 81, 26], rnd).slice(0, 5), vals = new Set(as.map(a => 100 - a));
      for (const a of as) { vals.add(110 - a); if (vals.size >= 10) break; }   /* pièges : l'erreur d'une dizaine */
      return { items: shuffle([...vals], rnd).map(v => ({ label: String(v), v })),
        rounds: as.map(a => ({ text: `Tu portes le ${a}. Ramasse son complément à 100.`, ok: it => it.v === 100 - a, why: it => `${a} + ${it.v} = ${a + it.v} : ce n'est pas 100.` })) };
    } },

  soko('soko1', '📦', "L'Entrepôt : première caisse", "Bienvenue à l'Entrepôt ! Place-toi contre la caisse et appuie sur le bouton d'action pour la pousser d'une case. Amène-la sur la dalle jaune. On ne peut que pousser, jamais tirer : en cas d'erreur, utilise « Annuler le coup ».", 'Pour pousser la caisse vers la dalle, place-toi de l\'autre côté de la caisse.'),
  soko('soko2', '📦', "L'Entrepôt : deux caisses", 'Deux caisses, deux dalles : amène une caisse sur chaque dalle.', 'Pour faire tourner une caisse, contourne-la : pousse-la d\'abord dans un sens, puis place-toi sur un autre côté.'),
  soko('soko3', '📦', "L'Entrepôt : le passage étroit", "Un mur coupe l'entrepôt en deux : les caisses doivent passer par les ouvertures.", 'Aligne d\'abord la caisse avec l\'ouverture, puis pousse-la tout droit.'),

  soko('prod1', '🧮', 'Les caisses : produit 24, somme 10', "Quatre caisses numérotées, deux dalles. Pose sur les dalles les deux caisses dont le produit est 24 et dont la somme est 10. Attention : plusieurs paires ont pour produit 24, une seule a aussi pour somme 10.", 'Cherche toutes les paires dont le produit est 24, puis calcule la somme de chacune.'),
  soko('prod2', '🧮', 'Les caisses : produit 36, somme 13', 'Cinq caisses cette fois. Pose sur les dalles les deux caisses dont le produit est 36 et dont la somme est 13.', 'Les paires de produit 36 parmi ces caisses : calcule leur somme, une seule fait 13.'),
  soko('prod3', '🧮', 'Les caisses : produit 40, somme 13', 'Pose sur les dalles les deux caisses dont le produit est 40 et dont la somme est 13. Les caisses doivent passer par les ouvertures du mur.', 'Deux nombres de produit 40 : 4 et 10, 5 et 8, 2 et 20… Lesquels ont pour somme 13 ?'),

  soko('egal1', '⚖️', 'Les égalités à trous', "Chaque dalle porte une égalité où il manque un nombre. Pousse sur chaque dalle la caisse qui la rend vraie.", 'Pour 8 + ? = 15, cherche ce qu\'il faut ajouter à 8. Pour 3 × ? = 27, cherche dans la table de 3.'),
  soko('egal2', '⚖️', 'Les égalités jusqu\'à 100', 'Encore des égalités à trous, avec de plus grands nombres.', 'Pour ? − 12 = 30, le nombre cherché est plus grand que 30 : c\'est 30 + 12.'),

  { id: 'monnaie', icon: '🪙', title: 'Rendre la monnaie', type: 'collect', city: 'grid',
    intro: "À la boulangerie, chaque client paie avec un billet de 10 €. Ramasse la bourse qui contient exactement la monnaie à rendre.",
    hint: 'La monnaie à rendre, c\'est 10 € moins le prix. Complète d\'abord jusqu\'à l\'euro suivant, puis jusqu\'à 10 €.',
    make(rnd) {
      const prices = shuffle([640, 375, 820, 150, 590], rnd).slice(0, 4), vals = new Set(prices.map(p => 1000 - p));
      for (const p of prices) vals.add(1100 - p);   /* piège : un euro de trop (la retenue oubliée) */
      return { items: shuffle([...vals], rnd).map(v => ({ label: euros(v), v })),
        rounds: prices.map(p => ({ text: `Le client achète pour ${euros(p)} et paie avec un billet de 10 €. Ramasse la monnaie à lui rendre.`, ok: it => it.v === 1000 - p,
          why: it => `${euros(p)} + ${euros(it.v)} = ${euros(p + it.v)} : cela ne fait pas 10 €.` })) };
    } },

  { id: 'digicode', icon: '🔢', title: 'Le digicode du Manoir', type: 'code', city: 'manoir', at: [2, 2],
    intro: "La porte du Manoir a un digicode à trois chiffres. Chaque calcul donne un chiffre du code, dans l'ordre. Va devant la porte, au point (2 ; 2), et tape le code.",
    hint: 'Calcule chaque chiffre séparément, puis écris les trois chiffres à la suite, sans espace.',
    make(rnd) {
      const [p, q] = pick([[2, 2], [2, 3], [2, 4], [3, 3]], rnd), d2 = 1 + Math.floor(rnd() * 9), k = 4 + Math.floor(rnd() * 9), d3 = 2 + Math.floor(rnd() * 8), m = 3 + Math.floor(rnd() * 6);
      return { text: `Premier chiffre : ${p} × ${q}. Deuxième chiffre : ${d2 + k} − ${k}. Troisième chiffre : ${d3 * m} ÷ ${m}. Quel est le code ?`, answer: p * q * 100 + d2 * 10 + d3,
        hint: `Le premier chiffre est ${p} × ${q}. Écris ensuite les deux autres à la suite.` };
    } },

  { id: 'bus', icon: '🚌', title: 'Les deux lignes de bus', type: 'collect', city: 'mega',
    intro: "À Mégapole, les arrêts sont numérotés. Deux lignes de bus ne s'arrêtent pas aux mêmes arrêts. Ramasse les bornes des arrêts où les deux lignes s'arrêtent toutes les deux.",
    hint: 'Un arrêt commun est à la fois un multiple du premier nombre et un multiple du second.',
    make(rnd) {
      const [a, b, m] = pick([[2, 3, 6], [3, 4, 12], [2, 5, 10], [4, 6, 12]], rnd), vals = [m, 2 * m, 3 * m];
      for (const v of shuffle([1, 2, 3, 4, 5, 7, 8, 9, 10, 11], rnd)) { if (vals.length >= 11) break; for (const w of [v * a, v * b]) if (w % m && !vals.includes(w) && vals.length < 11) vals.push(w); }
      return { items: shuffle(vals, rnd).map(v => ({ label: String(v), v })),
        rounds: [{ text: `La ligne ${a} s'arrête aux arrêts multiples de ${a}, la ligne ${b} aux arrêts multiples de ${b}. Ramasse les bornes où les deux lignes s'arrêtent.`, ok: it => it.v % a === 0 && it.v % b === 0,
          why: it => (it.v % a ? `${it.v} n'est pas un multiple de ${a} : la ligne ${a} ne s'y arrête pas.` : `${it.v} n'est pas un multiple de ${b} : la ligne ${b} ne s'y arrête pas.`) }] };
    } },

  { id: 'biblio', icon: '📚', title: 'Ranger la bibliothèque', type: 'collect', city: 'manoir',
    intro: "Les livres du Manoir sont éparpillés dans les pièces et le jardin. Chacun porte une cote : un nombre décimal. Ramasse-les dans l'ordre croissant, de la plus petite cote à la plus grande.",
    hint: 'Compare d\'abord les unités, puis les dixièmes, puis les centièmes. 4,5 c\'est 4,50 : c\'est plus que 4,45.',
    make(rnd) {
      const n = 2 + Math.floor(rnd() * 7), vals = [n + 0.09, n + 0.4, n + 0.405, n + 0.45, n + 0.5, n + 0.9].map(v => Math.round(v * 1000) / 1000);
      return { items: shuffle(vals, rnd).map(v => ({ label: fr(v), v })),
        rounds: [{ text: 'Ramasse les livres dans l\'ordre croissant de leurs cotes : de la plus petite à la plus grande.', ok: (it, left) => it.v === Math.min(...left.map(q => q.v)),
          why: it => `${fr(it.v)} n'est pas la plus petite cote qui reste. Compare les dixièmes, puis les centièmes.` }] };
    } },

  { id: 'recette', icon: '🥚', title: 'La recette', type: 'collect', city: 'manoir',
    intro: "La cuisinière adapte ses recettes au nombre d'invités. Pour chaque recette, ramasse le panier qui contient la bonne quantité.",
    hint: 'Cherche d\'abord la quantité pour 1 ou 2 personnes, puis multiplie.',
    make(rnd) {
      const R = [
        { t: 'Pour 4 personnes, il faut 6 œufs. Combien en faut-il pour 6 personnes ?', v: 9, u: 'œufs', bad: [8, 12], w: 'Pour 2 personnes : 3 œufs. Pour 6 personnes : 3 fois plus.' },
        { t: 'Pour 4 personnes, il faut 200 g de farine. Combien en faut-il pour 10 personnes ?', v: 500, u: 'g', bad: [206, 800], w: 'Pour 1 personne : 200 ÷ 4 = 50 g. Pour 10 personnes : 10 fois plus.' },
        { t: 'Pour 6 personnes, il faut 3 pommes. Combien en faut-il pour 4 personnes ?', v: 2, u: 'pommes', bad: [1, 5], w: 'Il faut une pomme pour 2 personnes.' }
      ];
      return { items: shuffle(R.flatMap(r => [r.v, ...r.bad].map(v => ({ label: `${v} ${r.u}`, v, u: r.u }))), rnd),
        rounds: R.map(r => ({ text: r.t + ' Ramasse le bon panier.', ok: it => it.u === r.u && it.v === r.v, why: () => `Ce n'est pas la bonne quantité. ${r.w}` })) };
    } },

  { id: 'ascenseur', icon: '🛗', title: "L'ascenseur de la Butte", type: 'collect', city: 'butte',
    intro: "La Butte a des étages au-dessus du sol… et des sous-sols, numérotés avec des nombres négatifs. À chaque trajet de l'ascenseur, ramasse le badge de l'étage où il arrive.",
    hint: 'Monter, c\'est ajouter ; descendre, c\'est soustraire. De l\'étage 2, descendre de 5 : 2 − 5 = −3.',
    make(rnd) {
      let s = pick([1, 2, 3], rnd); const rounds = [], used = new Set();
      for (const d of shuffle([-5, 7, -6, -3], rnd)) {
        let e = s + d; if (e < -5 || e > 5 || used.has(e) || e === s) e = s - d;
        if (e < -5 || e > 5 || used.has(e)) continue;
        const from = s, to = e, n = Math.abs(to - from);
        rounds.push({ text: `L'ascenseur est à l'étage ${fr(from)}. Il ${to > from ? 'monte' : 'descend'} de ${n} étage${n > 1 ? 's' : ''}. Ramasse le badge de l'étage d'arrivée.`, ok: it => it.v === to,
          why: it => `${fr(from)} ${to > from ? '+' : '−'} ${n} ne fait pas ${fr(it.v)}. Compte les étages un par un en passant par 0.` });
        used.add(e); s = e;
      }
      return { items: shuffle([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], rnd).map(v => ({ label: fr(v), v })), rounds };
    } }
];
