/* Chapitres du mode Aventure (game/adventure.js) : un scénario à côté de la grande enquête, tourné vers le calcul.
   Types de chapitre :
     tuto    : le tutoriel du jeu ;
     table   : retrouver des cases de la table de Pythagoria — make(rnd) → { rounds: [{ v }] } ;
     collect : des objets numérotés posés dans une ville, à ramasser — make(rnd, table) → { items: [{ label, v, u? }], rounds } ;
               une manche : { text, ok(objet, restants) → bon objet ?, why(objet) → explication d'une erreur } ;
               elle se termine quand plus aucun objet restant n'est bon ;
     code    : un digicode à taper au pavé numérique, à un point de la ville — make(rnd) → { text, answer, hint } ;
     soko    : un niveau de l'Entrepôt (game/sokoban-core.js) ;
     shop    : tenir la caisse d'un commerce où l'on entre (game/shop-core.js) — shop : son genre, poi : son nom dans la ville ;
               make(rnd) → { clients } : à la boulangerie { price, pay, tag, say } (monnaie à composer), ailleurs { tag, say, q, answer, hint, done } (prix à taper) ;
     tasks, speed : heures, durées et vitesses (game/adventure-time.js).
   Pour ajouter un chapitre : une entrée ici. Tout est tiré au hasard à partir de rnd : vérifier que chaque réponse est unique. */
import { euros } from '../core/util.js';
import { TIME_CHAPTERS } from './adventure-time.js';
import { coinLabel } from './shop-core.js';

export const TABLES = [2, 3, 5, 6, 9, 10];

const fr = v => String(v).replace('.', ',').replace('-', '−');   /* écriture française : virgule, vrai signe moins */
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const shuffle = (a, rnd) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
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
        rounds: as.map(a => ({ carry: a, text: `Tu portes le ${a}. Ramasse son complément à 10.`, ok: it => it.v === 10 - a, why: it => `${a} + ${it.v} = ${a + it.v} : ce n'est pas 10.` })) };
    } },

  { id: 'compl100', icon: '💯', title: 'Les compléments à 100', type: 'collect', city: 'grid',
    intro: "Même jeu, mais jusqu'à 100. Tu portes un nombre : ramasse le cadeau qui le complète pour faire 100.",
    hint: 'Complète d\'abord jusqu\'à la dizaine suivante, puis jusqu\'à 100. Pour 35 : 5 pour aller à 40, puis 60 pour aller à 100.',
    make(rnd) {
      const as = shuffle([35, 60, 72, 15, 48, 81, 26], rnd).slice(0, 5), vals = new Set(as.map(a => 100 - a));
      for (const a of as) { vals.add(110 - a); if (vals.size >= 10) break; }   /* pièges : l'erreur d'une dizaine */
      return { items: shuffle([...vals], rnd).map(v => ({ label: String(v), v })),
        rounds: as.map(a => ({ carry: a, text: `Tu portes le ${a}. Ramasse son complément à 100.`, ok: it => it.v === 100 - a, why: it => `${a} + ${it.v} = ${a + it.v} : ce n'est pas 100.` })) };
    } },

  soko('soko1', '📦', "L'Entrepôt : première caisse", "Bienvenue à l'Entrepôt ! Place-toi contre la caisse et appuie sur le bouton d'action pour la pousser d'une case. Amène-la sur la dalle jaune. On ne peut que pousser, jamais tirer : en cas d'erreur, utilise « Annuler le coup ».", 'Pour pousser la caisse vers la dalle, place-toi de l\'autre côté de la caisse.'),
  soko('soko2', '📦', "L'Entrepôt : deux caisses", 'Deux caisses, deux dalles : amène une caisse sur chaque dalle.', 'Pour faire tourner une caisse, contourne-la : pousse-la d\'abord dans un sens, puis place-toi sur un autre côté.'),
  soko('soko3', '📦', "L'Entrepôt : le passage étroit", "Un mur coupe l'entrepôt en deux : les caisses doivent passer par les ouvertures.", 'Aligne d\'abord la caisse avec l\'ouverture, puis pousse-la tout droit.'),

  soko('prod1', '🧮', 'Les caisses : produit 24, somme 10', "Quatre caisses numérotées, deux dalles. Pose sur les dalles les deux caisses dont le produit est 24 et dont la somme est 10. Attention : plusieurs paires ont pour produit 24, une seule a aussi pour somme 10.", 'Cherche toutes les paires dont le produit est 24, puis calcule la somme de chacune.'),
  soko('prod2', '🧮', 'Les caisses : produit 36, somme 13', 'Cinq caisses cette fois. Pose sur les dalles les deux caisses dont le produit est 36 et dont la somme est 13.', 'Les paires de produit 36 parmi ces caisses : calcule leur somme, une seule fait 13.'),
  soko('prod3', '🧮', 'Les caisses : produit 40, somme 13', 'Pose sur les dalles les deux caisses dont le produit est 40 et dont la somme est 13. Les caisses doivent passer par les ouvertures du mur.', 'Deux nombres de produit 40 : 4 et 10, 5 et 8, 2 et 20… Lesquels ont pour somme 13 ?'),

  soko('egal1', '⚖️', 'Les égalités à trous', "Chaque dalle porte une égalité où il manque un nombre. Pousse sur chaque dalle la caisse qui la rend vraie.", 'Pour 8 + ? = 15, cherche ce qu\'il faut ajouter à 8. Pour 3 × ? = 27, cherche dans la table de 3.'),
  soko('egal2', '⚖️', 'Les égalités jusqu\'à 100', 'Encore des égalités à trous, avec de plus grands nombres.', 'Pour ? − 12 = 30, le nombre cherché est plus grand que 30 : c\'est 30 + 12.'),

  soko('dur1', '🏗️', "L'Entrepôt : dans le bon ordre", "Les niveaux se corsent : ici, l'ordre dans lequel tu pousses les caisses compte. Essaie de réussir en peu de coups.", 'Commence par la caisse qui gêne l\'autre.'),
  soko('dur2', '🏗️', "L'Entrepôt : le recoin", 'Une caisse est coincée dans un recoin. Trouve par quel côté la sortir.', 'Une caisse contre un mur ne peut plus s\'en éloigner : garde-la au milieu des couloirs.'),
  soko('dur3', '🏗️', "L'Entrepôt : trois caisses", 'Trois caisses, trois dalles, et peu de place pour tourner.', 'Remplis d\'abord la dalle du fond, sinon une caisse te barrera le chemin.'),
  soko('prod4', '🧮', 'Les caisses : produit 48, somme 14', 'Pose sur les dalles les deux caisses dont le produit est 48 et dont la somme est 14. Les murs compliquent les trajets.', 'Les paires de produit 48 : 4 et 12, 6 et 8, 3 et 16… Laquelle a pour somme 14 ?'),

  { id: 'monnaie', icon: '🥖', title: 'À la caisse de la boulangerie', type: 'shop', shop: 'bakery', city: 'grid', poi: 'Boulangerie',
    intro: "La boulangère a besoin d'aide à la caisse ! Va jusqu'à la porte de la Boulangerie, près du carrefour (3 ; 6), et entre.",
    inside: "Te voilà dans la boutique. Passe derrière le comptoir : chaque client annonce le prix et ce qu'il donne. Prends sa monnaie dans le tiroir étalé sur le comptoir (place-toi devant une pièce et appuie sur Espace, ou clique dessus), puis va au plateau noir et rends-la. Pour les trois étoiles : la monnaie juste, avec le moins de pièces et de billets possible.",
    hint: 'La monnaie à rendre, c\'est ce que le client a donné moins le prix. Complète d\'abord jusqu\'à l\'euro suivant, puis jusqu\'à la somme donnée.',
    make(rnd) {
      const baskets = [['une baguette et un croissant', 230], ['deux pains au chocolat et un pain complet', 375], ['un pain de campagne et une tarte aux pommes', 640],
        ['un gâteau d\'anniversaire', 820], ['six chouquettes et une brioche', 590], ['trois croissants', 345]];
      /* un petit achat se paie parfois avec un billet de 5 €, le dernier client n'a qu'un billet de 20 € */
      return { clients: shuffle(baskets, rnd).slice(0, 4).map(([txt, price], i) => { const pay = i === 3 ? 2000 : price < 500 && rnd() < 0.5 ? 500 : 1000; return { price, pay, tag: `${euros(price)} • donne ${coinLabel(pay)}`, say: `« Bonjour ! Je prends ${txt}. Cela fait ${euros(price)}. Voici ${coinLabel(pay)}. »` }; }) };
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
    } },

  { id: 'fractions', icon: '🥧', title: 'Les parts de tarte', type: 'collect', city: 'village',
    intro: "À la boulangerie, chaque tarte est coupée en parts égales, et une partie est colorée en orange. Le client annonce une fraction : ramasse la tarte dont la partie orange vaut cette fraction. Attention, deux sixièmes, c'est aussi un tiers !",
    hint: 'Compte les parts égales (le nombre du bas), puis les parts orange (le nombre du haut). Deux parts sur six, c\'est une part sur trois.',
    make(rnd) {
      const R = [['un quart', 1 / 4], ['trois quarts', 3 / 4], ['un tiers', 1 / 3], ['la moitié', 1 / 2], ['cinq sixièmes', 5 / 6]];
      return { items: shuffle([[1, 4], [3, 4], [2, 6], [4, 8], [1, 8], [2, 3], [5, 6], [1, 6]], rnd).map(([n, d]) => ({ label: `tarte ${n}/${d}`, btn: 'cette tarte', pie: [n, d], v: n / d })),
        rounds: shuffle(R, rnd).map(([t, val]) => ({ text: `Le client veut ${t} de la tarte. Ramasse la tarte dont la partie orange vaut ${t}.`, ok: it => Math.abs(it.v - val) < 1e-9,
          why: () => `La partie orange de cette tarte ne vaut pas ${t}. Compte les parts égales, puis les parts orange.` })) };
    } },

  { id: 'parking', icon: '🅿️', title: 'Clôture et goudron', type: 'collect', city: 'mega',
    intro: "On refait les parkings de Mégapole. Pour chaque chantier, ramasse le panneau qui porte la bonne mesure : une longueur pour la clôture, une aire pour le goudron.",
    hint: 'Le périmètre est le tour du parking, en mètres. L\'aire est sa surface, en mètres carrés : longueur × largeur.',
    make(rnd) {
      const R = [['Un parking rectangulaire mesure 6 m sur 4 m. Quelle longueur de clôture faut-il pour en faire le tour ?', '20 m', 'Le tour : 6 + 4 + 6 + 4.'], ['Le même parking de 6 m sur 4 m : quelle surface de goudron faut-il ?', '24 m²', 'Une surface se mesure en mètres carrés : 6 × 4.'],
        ['Un parking carré a 7 m de côté. Quelle longueur de clôture faut-il ?', '28 m', 'Quatre côtés égaux : 4 × 7.'], ['Le même parking carré de 7 m de côté : quelle surface de goudron ?', '49 m²', 'Aire du carré : côté × côté.']];
      return { items: shuffle(['20 m', '24 m²', '28 m', '49 m²', '10 m', '24 m', '14 m', '28 m²'], rnd).map(v => ({ label: v, v })),
        rounds: R.map(([t, ans, w]) => ({ text: t + ' Ramasse le bon panneau.', ok: it => it.v === ans, why: () => `Ce n'est pas la bonne mesure. ${w}` })) };
    } },

  { id: 'horloge', icon: '🕰️', title: "L'heure exacte", type: 'collect', city: 'gradin',
    intro: "L'horloger de Mont-Gradin a mélangé ses étiquettes. Pour chaque question d'horaire ou de durée, ramasse la bonne étiquette.",
    hint: 'Il y a 60 minutes dans une heure : quand les minutes dépassent 60, on ajoute une heure et on enlève 60 minutes.',
    make(rnd) {
      const R = [['Le train part à 14 h 35 et le trajet dure 50 min. À quelle heure arrive-t-il ?', '15 h 25', '35 + 50 = 85 min, soit 1 h 25 min.'], ['Le film commence à 20 h 45 et dure 1 h 30 min. À quelle heure finit-il ?', '22 h 15', '45 + 30 = 75 min, soit 1 h 15 min.'],
        ['Il est 9 h 50. La récréation sonne à 10 h 05. Dans combien de temps ?', '15 min', 'De 9 h 50 à 10 h : 10 min. Puis encore 5 min.']];
      return { items: shuffle(['15 h 25', '22 h 15', '15 min', '14 h 85', '21 h 75', '55 min', '15 h 15'], rnd).map(v => ({ label: v, v })),
        rounds: shuffle(R, rnd).map(([t, ans, w]) => ({ text: t + ' Ramasse la bonne étiquette.', ok: it => it.v === ans, why: () => `Ce n'est pas ça. ${w}` })) };
    } },

  { id: 'pont', icon: '🌉', title: "Le pont de l'Île Tortue", type: 'collect', city: 'tortue',
    intro: "Il faut construire un pont de 4,5 m exactement. Ramasse des planches dont les longueurs, mises bout à bout, font 4,5 m : ni plus, ni moins. Si tu es bloqué, recommence.",
    hint: 'Additionne les longueurs au fur et à mesure. 2,25 + 1,5 = 3,75 : que manque-t-il pour 4,5 ?',
    make(rnd) {
      return { items: shuffle([225, 150, 75, 130, 90, 270, 190], rnd).map(v => ({ label: `${fr(v / 100)} m`, v })),
        rounds: [{ text: 'Ramasse des planches pour construire un pont de 4,5 m exactement.', sum: 450, unit: v => `${fr(v / 100)} m` }] };
    } },

  { id: 'priorites', icon: '🧠', title: 'Les priorités de calcul', type: 'collect', city: 'village',
    intro: "Cinq calculs où il faut respecter les priorités : la multiplication et la division d'abord, les parenthèses avant tout. Ramasse à chaque fois le bon résultat… et méfie-toi du piège.",
    hint: 'Sans parenthèses, on calcule d\'abord les multiplications et les divisions, puis les additions et les soustractions.',
    make(rnd) {
      const R = [['3 + 4 × 2', 11], ['20 − 2 × 5', 10], ['(3 + 4) × 2', 14], ['18 ÷ 3 + 3', 9], ['2 × 3 + 4 × 5', 26]];
      return { items: shuffle([11, 14, 10, 90, 9, 3, 26, 50], rnd).map(v => ({ label: String(v), v })),
        rounds: R.map(([e, ans]) => ({ text: `Calcule ${e}, puis ramasse le résultat.`, ok: it => it.v === ans, why: it => `${e} ne vaut pas ${it.v} : dans quel ordre as-tu fait les opérations ?` })) };
    } },

  soko('double1', '✖️', "L'Entrepôt : la dalle qui double", "Nouvelle dalle, violette : « × 2 ». Une caisse poussée dessus voit son nombre doubler. Fais passer chaque caisse par la dalle violette, puis range-la sur la dalle jaune dont elle rend l'égalité vraie.", 'La caisse 6 doit devenir 12 : fais-la passer une seule fois sur la dalle violette.'),
  soko('maze1', '🧭', 'Le labyrinthe des priorités', "À chaque carrefour, une pancarte pose un calcul, et chaque couloir porte un résultat. Le bon résultat mène au carrefour suivant, l'autre à une impasse. Trouve la sortie sans te tromper !", 'Sans parenthèses, la multiplication et la division passent avant l\'addition et la soustraction.'),

  { id: 'mystere', icon: '❓', title: 'Le point mystère', type: 'mystery', city: 'village',
    intro: "Un trésor est caché sur un point du quadrillage. Avec le bouton d'action, pose des questions fermées (« l'abscisse est-elle supérieure à 9 ? ») : chaque réponse élimine la moitié des points. Quand tu sais où il est, va te placer dessus et annonce-le. À deux, l'un peut lire les réponses et l'autre chercher.",
    hint: 'Chaque question coupe en deux ce qui reste possible : cinq questions suffisent pour l\'abscisse, cinq pour l\'ordonnée.' },

  { id: 'duo', icon: '👥', title: 'Cache-cache à deux', type: 'mystery', duo: true, city: 'village',
    intro: "Un jeu pour deux. Le premier joueur cache le trésor sur un point du quadrillage, sans que l'autre regarde. Le deuxième joueur le retrouve en posant des questions fermées, puis va se placer dessus. Ensuite, on échange les rôles avec « Recommencer ».",
    hint: 'Chaque question coupe en deux ce qui reste possible : dix questions suffisent toujours.' },

  { id: 'suspects', icon: '🕵️', title: 'Les trois suspects', type: 'suspects', city: 'village',
    intro: "Trois suspects jurent qu'ils n'ont pas bougé. Chacun te dit, par un calcul, à quel point il se trouve. Va les interroger, calcule le point qu'ils annoncent et compare avec l'endroit où ils se tiennent vraiment : celui dont le calcul ne tombe pas juste est le voleur. Accuse-le !",
    hint: 'Lis sur le quadrillage le point où le suspect se tient. Puis fais son calcul : si tu ne trouves pas le même point, il ment.' },

  { id: 'poursuite', icon: '🏃', title: 'La poursuite finale', type: 'chase', city: 'grid',
    intro: "Le voleur s'enfuit dans Géomé-Ville ! Avant chaque course, il crie son déplacement. Calcule le point où il va arriver, va t'y poster et attends-le. Au quatrième coup, tu l'attrapes. Fais vite : au-delà de 2 min 30, tu perds une étoile.",
    hint: 'Ajoute le premier nombre à son abscisse et le second à son ordonnée. « −2 » veut dire qu\'on enlève 2.' },

  /* ---------- autres boutiques : on entre, on passe derrière le comptoir, on tape à la caisse le prix à encaisser ---------- */
  { id: 'epicerie', icon: '🍎', title: "Au kilo, à l'épicerie", type: 'shop', shop: 'grocery', city: 'grid', poi: 'Épicerie',
    intro: "L'épicier est parti livrer : tiens sa caisse ! Va jusqu'à la porte de l'Épicerie, près du carrefour (12 ; 3), et entre.",
    inside: "Te voilà dans l'épicerie. Passe derrière le comptoir : chaque client demande une quantité de fruits ou de légumes vendus au kilo. Va à la caisse (Espace ou clic) et tape le prix à payer.",
    hint: 'Le prix est proportionnel à la masse : prix d\'un kilo × nombre de kilos. Pour 0,5 kg, c\'est la moitié du prix d\'un kilo.',
    make(rnd) {
      const goods = [['de pommes', 240], ['de tomates', 320], ['de clémentines', 280], ['de carottes', 160], ['de raisin', 360]], masses = [0.5, 1.5, 2, 2.5, 0.25, 3];
      return { clients: shuffle(goods, rnd).slice(0, 4).map(([what, cents], i) => {
        const m = shuffle(masses, rnd)[0], ans = Math.round(cents * m) / 100, M = fr(m);
        return { tag: `${M} kg • ${euros(cents)} le kg`, say: `« Bonjour ! Je voudrais ${M} kg ${what}, à ${euros(cents)} le kilo. »`, q: 'Combien doit-il payer, en euros ?', answer: ans,
          hint: `1 kg coûte ${euros(cents)}. Pour ${M} kg : ${fr(cents / 100)} × ${M}.`, done: `${M} kg à ${euros(cents)} le kilo : ${euros(Math.round(cents * m))}.`, n: i };
      }) };
    } },

  { id: 'librairie', icon: '📚', title: 'Les soldes de la librairie', type: 'shop', shop: 'bookshop', city: 'grid', poi: 'Librairie',
    intro: "C'est la semaine des soldes à la Librairie et la libraire est débordée. Va jusqu'à la porte de la Librairie, près du carrefour (6 ; 3), et entre.",
    inside: "Te voilà dans la librairie. Passe derrière le comptoir : chaque client apporte un livre soldé. Va à la caisse (Espace ou clic) et tape le prix à payer, remise déduite.",
    hint: 'Calcule d\'abord la remise : 10 %, c\'est un dixième du prix ; 25 %, un quart ; 50 %, la moitié. Puis retire-la du prix.',
    make(rnd) {
      const books = [['un atlas', 30], ['un roman policier', 12], ['une bande dessinée', 15], ['un livre de recettes', 20], ['un dictionnaire', 40], ['un album', 8]], pcts = [10, 20, 25, 50];
      return { clients: shuffle(books, rnd).slice(0, 4).map(([what, price], i) => {
        const p = pcts[(i + Math.floor(rnd() * 4)) % 4], off = price * p / 100, ans = price - off;
        return { tag: `${price} € • −${p} %`, say: `« Bonjour ! Je prends ${what} à ${price} €. L'étiquette dit : −${p} %. »`, q: 'Quel prix dois-tu encaisser, en euros ?', answer: ans,
          hint: `La remise vaut ${p} % de ${price} € : ${price} × ${p} ÷ 100. Retire-la ensuite de ${price} €.`, done: `${p} % de ${price} € = ${fr(off)} € de remise : il reste ${fr(ans)} €.` };
      }) };
    } },

  ...TIME_CHAPTERS
];
