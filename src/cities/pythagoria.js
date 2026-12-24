/* Pythagoria — une ville piétonne bâtie sur une table de Pythagore géante.
   Chaque case de la grande place a pour coordonnées (abscisse ; ordonnée) de 1 à 12 et « vaut »
   abscisse × ordonnée : c'est une table de multiplication.
   Repère maths décalé de 3 : la case (1 ; 1) est au point du monde (4 ; 4). Les valeurs peuvent être affichées ou cachées (bouton 🔢). */
import { fmtCoord, GRID } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { G, newCity, PAL, placeHouse, placeShop, PROP } from '../world/kit.js';

const O = 3, N = 12;   /* origine du repère et taille de la table */

export default {
  id: 'pytha',
  label: 'Pythagoria', icon: '✖', meta: 'Case = abscisse × ordonnée', yaw: 0.62, pitch: 0.86, showGrid: false, showAxes: false,
  build() {
    const C = newCity('pytha');
    C.math = { ox: O, oy: O };
    C.noDecor = true;   /* chaque case de la table compte : pas de décor automatique (world/decor.js) */
    C.table = { n: N, stalls: [] };   /* stalls : étals posés sur des cases, avec leur prix (= valeur de la case) */
    /* socle et bords de la carte */
    G.rect(C, 0, 0, GRID, GRID, 0, PAL.base);
    const sk = [[0, 0, GRID, 0], [GRID, 0, GRID, GRID], [GRID, GRID, 0, GRID], [0, GRID, 0, 0]];
    sk.forEach(([ax, ay, bx, by], i) => G.quad(C, [ax, ay, 0], [bx, by, 0], [bx, by, -0.88], [ax, ay, -0.88], i % 2 ? PAL.skirtB : PAL.skirtA));
    /* la grande place : une dalle par case, en damier ; ligne et colonne d'en-tête plus foncées */
    G.rect(C, O - 0.55, O - 0.55, O + N + 0.55, O + N + 0.55, 0.002, PAL.pave);
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const x = O + i, y = O + j, head = i === 0 || j === 0;
      if (i === 0 && j === 0) continue;
      const col = head ? (j === 0 ? '#d13448' : '#1f6feb') : (i + j) % 2 ? '#f8f4ea' : '#ebe4d3';   /* facteurs : abscisses en rouge, ordonnées en bleu */
      G.rect(C, x - 0.43, y - 0.43, x + 0.43, y + 0.43, 0.004, col);
    }
    G.rect(C, O - 0.43, O - 0.43, O + 0.43, O + 0.43, 0.004, '#1f6feb');
    /* bordures de la place */
    for (const [ax, ay, bx, by] of [[O - 0.55, O - 0.55, O + N + 0.55, O - 0.55], [O + N + 0.55, O - 0.55, O + N + 0.55, O + N + 0.55], [O + N + 0.55, O + N + 0.55, O - 0.55, O + N + 0.55], [O - 0.55, O + N + 0.55, O - 0.55, O - 0.55]])
      G.line(C, ax, ay, bx, by, 0.006, '#a8a29e', 0.08);
    /* boutiques et maisons : à gauche (façade vers les abscisses croissantes) et en bas (façade vers les ordonnées croissantes) */
    const left = [['shop', 'bakery', 'Boulangerie des Tables'], ['house', 1], ['shop', 'bookshop', 'Librairie du Calcul'], ['house', 3], ['shop', 'cafe', 'Café des Multiples']];
    const bottom = [['house', 0], ['shop', 'grocery', 'Épicerie Prime'], ['house', 4], ['shop', 'florist', 'Fleurs au Carré'], ['house', 2]];
    left.forEach((b, k) => { const y = 5 + k * 2.5; if (b[0] === 'shop') { placeShop(C, 1.45, y, 1.6, 1.15, -Math.PI / 2, b[1], { roof: k % 2 ? 'mansard' : 'gable' }); C.pois.push({ name: b[2], x: 1.45, y, z: 1.9 }); } else placeHouse(C, 1.45, y, 1.6, 1.15, -Math.PI / 2, b[1]); });
    bottom.forEach((b, k) => { const x = 5 + k * 2.5; if (b[0] === 'shop') { placeShop(C, x, 1.45, 1.6, 1.15, 0, b[1], { roof: k % 2 ? 'gable' : 'mansard' }); C.pois.push({ name: b[2], x, y: 1.45, z: 1.9 }); } else placeHouse(C, x, 1.45, 1.6, 1.15, 0, b[1]); });
    /* parc en haut et à droite : arbres, bancs, lampadaires */
    for (let k = 0; k < 6; k++) {
      const t = 4.2 + k * 2.2;
      PROP.tree(C, 17.1, t, k % 2 ? 'pine' : 'round'); PROP.tree(C, t, 17.1, k % 2 ? 'round' : 'pine');
      if (k % 2 === 0) { PROP.bench(C, 16.35, t + 1.1, Math.PI / 2); PROP.bench(C, t + 1.1, 16.35, 0); }
      else { PROP.lamp(C, 16.3, t + 1.1); PROP.lamp(C, t + 1.1, 16.3); }
    }
    PROP.fountain(C, 16.8, 16.8, 0.5);
    /* sur le plateau : repères et obstacles posés sur des cases (coordonnées de la table) */
    const at = (i, j) => [O + i, O + j];
    PROP.fountain(C, ...at(7, 7), 0.42);
    for (const [i, j] of [[3, 10], [4, 10], [10, 3], [11, 4]]) PROP.tree(C, ...at(i, j), 'round');
    PROP.bench(C, ...at(6, 2), 0); PROP.bench(C, ...at(2, 6), Math.PI / 2);
    PROP.statue(C, ...at(12, 12));
    for (const [i, j] of [[9, 11], [11, 9]]) PROP.lamp(C, ...at(i, j));
    /* étals du marché : chacun affiche son prix, qui est la valeur de sa case */
    const stallCols = [['#d13448', '#fefce8'], ['#16a34a', '#fefce8'], ['#f59e0b', '#fff7ed'], ['#7c3aed', '#faf5ff']];
    [[3, 8], [9, 4], [5, 11], [11, 5], [7, 8], [8, 6]].forEach(([i, j], k) => {
      const [x, y] = at(i, j), c = stallCols[k % stallCols.length];
      PROP.stall(C, x, y, 0, c[0], c[1], k % 2 ? 'flowers' : 'fruits');
      C.table.stalls.push({ i, j, v: i * j });
      C.labels.push({ name: `${i * j} €`, x, y, z: 0.75, axis: true });
    });
    PROP.statue(C, 1.3, 1.3);
    for (const [x, y] of [[O - 0.75, O + N + 0.75], [O + N + 0.75, O - 0.75], [O + N + 0.75, O + N + 0.75]]) PROP.lamp(C, x, y);
    /* passants : sur la place et dans le parc */
    for (let j = 1; j <= N; j += 2) for (let i = 1; i <= N; i += 3) C.wander.push({ x: O + i + 0.5, y: O + j + 0.5 });
    for (let k = 0; k < 6; k++) C.wander.push({ x: 16.2, y: 4 + k * 2.2 }, { x: 4 + k * 2.2, y: 16.2 }, { x: 2.6, y: 4.5 + k * 2 });
    C.nWalkers = 11;
    C.zAt = () => 0; C.blocked = () => false; C.roadAt = () => 0;
    C.spots = [
      { x: 2.4, y: 14.6, z: 0.2, icon: '🔢', title: 'Le boulier du maître', desc: '7 × 7 = 49 : un carré parfait, sur la grande diagonale de la table… là où coule la fontaine.' },
      { x: 16.8, y: 15.4, z: 0.2, icon: '🦆', title: 'Canards comptables', desc: 'Ils nagent par 3… puis par 4. Combien sont-ils ? Un multiple de 12 !' },
      { x: 1.3, y: 2.6, z: 0.2, icon: '🏛️', title: 'Statue de Pythagore', desc: 'Le savant grec a donné son nom à la table de multiplication… et à un célèbre théorème.' }
    ];
    C.spawn = { x: 2.45, y: 2.45, yaw: 0.78 };
    C.noSnow = true;   /* les nombres des cases sont clairs : sous la neige, on ne les lirait plus */
    return C;
  },
  quest: {
    title: 'Le Chat des Tables', piece: 'la boîte à mines',
    intro: "Bienvenue à Pythagoria, la ville bâtie sur une table de Pythagore géante ! Les facteurs sont peints sur les bords : de 1 à 12 en rouge pour l'abscisse, en bleu pour l'ordonnée. Chaque case « vaut » leur produit. Sur la place, les étals affichent leur prix : c'est justement la valeur de leur case. Le Chat des Tables s'y cache avec la boîte à mines du Compas d'Or. Le bouton 🔢 de la fiche affiche ou cache les valeurs des cases.",
    steps: [
      { lvl: '6e', title: 'Première empreinte', at: [3, 4], who: { id: 'maitre', name: 'Le maître d\'école', look: 'maitre', off: [0.55, -0.55] },
        clue: 'Une empreinte de patte sur la case 3 × 4 : abscisse 3, ordonnée 4. Vas-y et inspecte !',
        hint: 'Compte 3 cases le long de l\'axe rouge, puis 4 cases le long de l\'axe bleu. Cette case vaut 3 × 4 = 12.',
        found: "« Le chat est passé par là en récitant : 12, 24, 36… Il comptait de 12 en 12 ! »",
        proof: [['seg', [3, 0], [3, 4], 1], ['seg', [0, 4], [3, 4], 1], ['pt', [3, 4], '3 × 4 = 12']] },
      { lvl: '6e', title: 'Le facteur qui manque', at: [8, 7], who: { id: 'biblio', name: 'La libraire', look: 'biblio', off: [0.55, 0.55] },
        clue: 'Le chat a rejoint la case d\'abscisse 8 qui vaut 56. Quelle est son ordonnée ?',
        hint: '8 × ? = 56 : le facteur qui manque est l\'ordonnée. Récite la table de 8.',
        found: "« Il a traversé en courant ! 8 × 7 = 56, bien vu, détective. »",
        proof: [['seg', [8, 0], [8, 7], 1], ['pt', [8, 7], '8 × 7 = 56']] },
      { lvl: '5e', title: 'Le nombre qui manque', at: [6, 7], who: { id: 'epicier', name: 'L\'épicier', look: 'epicier', off: [-0.55, 0.55] },
        clue: 'Le chat est ensuite allé sur la case d\'abscisse 6 qui vaut 42 dans la table de multiplication.',
        hint: '6 × ? = 42 : le nombre qui manque est 42 ÷ 6.',
        found: "« 6 × 7 = 42 ! Il a posé une caisse de 42 pommes ici… et il est reparti. »",
        quiz: { q: 'Quelle autre case de la table vaut aussi 42 ?', opts: ['(7 ; 6)', '(6 ; 6)', '(8 ; 5)', '(4 ; 10)'], ok: 0, why: '7 × 6 = 42 : on peut échanger l\'abscisse et l\'ordonnée, le produit ne change pas.' },
        proof: [['pt', [6, 7], '6 × 7'], ['pt', [7, 6], '7 × 6']] },
      { lvl: '5e', title: 'Deux indices', at: [4, 9], who: { id: 'glacier', name: 'Le glacier', look: 'glacier', off: [0.55, -0.55] },
        clue: 'Le chat a dormi sur une case : le produit de ses deux coordonnées vaut 36 et leur somme vaut 13. Son abscisse est plus petite que son ordonnée.',
        hint: 'Les produits égaux à 36 : 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Lequel a une somme égale à 13 ?',
        found: "« Une sieste sur la case (4 ; 9) : 4 × 9 = 36 et 4 + 9 = 13. Il est parti vers la grande diagonale… »",
        proof: [['pt', [4, 9], '4 × 9 = 36'], ['pt', [9, 4], '']] },
      { lvl: '5e', title: 'Le chat de la boulangère', at: [9, 7], who: { id: 'livr', name: 'La boulangère', look: 'cheffe', off: [0.5, 0] },
        deliver: { item: { name: 'le chat de la boulangère', kind: 'cat', col: '#d97706', col2: '#fef3c7' }, spots: [[6, 11], [6, 6], [3, 7]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien dormait sur la case de la colonne 6 qui vaut 66. »` },
        clue: "Le chat de la boulangère s'est perdu sur la grande place ! Trois chats se ressemblent : le sien dort sur la case de la colonne 6 (abscisse 6) qui vaut 66. Prends-le (touche Espace) et rapporte-le à la boulangère, en (9 ; 7).",
        hint: "6 × ? = 66 : le facteur qui manque est 66 ÷ 6.",
        found: "« Brioche ! 6 × 11 = 66 : il dormait sur la case (6 ; 11). Merci, détective ! Il a vu le Chat des Tables filer vers la diagonale. »",
        proof: [['pt', [6, 11], 'le bon'], ['pt', [9, 7], '']] },
      { lvl: '5e', title: 'La diagonale des carrés', at: [9, 9], who: { id: 'chat', ...THIEF('Le Chat des Tables', '#f59e0b', '#7c2d12'), off: [0.6, 0.6] },
        clue: 'Dernier indice : le chat se cache sur la diagonale des carrés (abscisse = ordonnée), sur la case qui vaut 81.',
        hint: 'Sur la diagonale, chaque case vaut un nombre multiplié par lui-même : quel nombre fois lui-même donne 81 ?',
        found: "Le Chat des Tables ! « 9 × 9 = 81… Je croyais qu'on ne me trouverait jamais au milieu de tous ces nombres. Voici la boîte à mines du Compas. »",
        quiz: { q: 'Sur la diagonale, combien de cases valent moins de 50 ?', opts: ['7', '6', '8', '5'], ok: 0, why: '1, 4, 9, 16, 25, 36, 49 : les carrés de 1 à 7 sont inférieurs à 50, et 8 × 8 = 64 ne l\'est pas.' },
        proof: [['seg', [1, 1], [12, 12], 1], ['pt', [9, 9], '9 × 9 = 81']] }
    ]
  }
};
