/* Les livres d'énigmes de la bibliothèque du détective (meuble « Bibliothèque » de sa maison, game/maison.js) : des casse-tête qui n'ont rien à voir
   avec les enquêtes, à manipuler tout de suite — allumettes, pièces de monnaie, grands classiques, échecs. Tous sont ouverts dès l'emménagement.
   Un livre = une liste d'énigmes d'une sorte (kind, game/puzzles.js), de la plus simple à la plus corsée ; une énigme peut avoir sa propre sorte (livre mêlé).
   Une énigme résolue rapporte une pièce la première fois ; un livre terminé, trois de plus. Rien n'est écrit ici « à la main » sans être vérifié :
   tests/scenarios/maison.js résout chaque énigme avec le solveur de sa sorte.
   Pour ajouter un livre : { id, cat, icon, col, title, kind, puzzles } ; after : une phrase dite après la solution.
   La sauvegarde retient les énigmes résolues par leur rang : on n'ajoute une énigme qu'à la FIN d'un livre, et on n'en retire pas. */
import { TAU } from '../core/util.js';
import { SAVE, saveGame } from './save.js';

const grid = (w, h) => Array.from({ length: w * h }, (_, i) => [i % w, Math.floor(i / w)]);
/* des pièces en triangle, pointe en haut ou pointe en bas (pavage en quinconce de game/puzzles.js) */
const up = n => Array.from({ length: n }, (_, j) => Array.from({ length: j + 1 }, (__, i) => [i - j, j])).flat(), down = n => Array.from({ length: n }, (_, j) => Array.from({ length: n - j }, (__, i) => [i, j])).flat();
const ring = n => Array.from({ length: n }, (_, i) => [2 + 2 * Math.sin(i * TAU / n), 2 - 2 * Math.cos(i * TAU / n)]);
/* un grand triangle, et les traits qu'on y ajoute */
const TRI = (...more) => ({ segs: [[0, 4, 4, 4], [0, 4, 2, 0], [4, 4, 2, 0], ...more] });
const PETITES = [50, 20, 10, 5, 2, 1], CARRE = [[0, 0, 4, 0], [4, 0, 4, 4], [4, 4, 0, 4], [0, 4, 0, 0]];
const fens = (n, list) => list.map(q => (typeof q === 'string' ? { fen: q + ' w', n } : { fen: q[0] + ' w', n, after: q[1] }));

export const BOOKS = [
  { id: 'carres', cat: '🔥 Allumettes', icon: '🔥', col: '#c2410c', title: 'Les carrés d\'allumettes', kind: 'carres', puzzles: [
    { w: 3, h: 1, cells: grid(3, 1), remove: 2, goal: 2 }, { w: 2, h: 2, cells: grid(2, 2), remove: 2, goal: 3 }, { w: 2, h: 2, cells: grid(2, 2), remove: 2, goal: 2 }, { w: 2, h: 2, cells: grid(2, 2), remove: 4, goal: 2 },
    { w: 2, h: 2, cells: [[0, 0], [1, 0], [0, 1]], move: 2, goal: 2 }, { w: 3, h: 2, cells: grid(3, 2), remove: 3, goal: 4 }, { w: 3, h: 3, cells: grid(3, 3), remove: 4, goal: 5 },
    { w: 3, h: 2, cells: [[0, 0], [1, 0], [2, 0], [1, 1]], move: 2, goal: 3 }, { w: 3, h: 2, cells: grid(2, 2), move: 3, goal: 3 }, { w: 3, h: 3, cells: grid(3, 3), remove: 6, goal: 3 }] },
  { id: 'allumettes', cat: '🔥 Allumettes', icon: '🔢', col: '#dc2626', title: 'Les égalités d\'allumettes', kind: 'allumettes', puzzles: ['1+1=3', '9+3=3', '7+2=6', '6-2=3', '7-9=7', '8+0=9', '2-1=9', '3+5=4', '5+8=1', '8+7=1'].map(eq => ({ eq })) },
  { id: 'pieces', cat: '💰 Pièces', icon: '💰', col: '#b45309', title: 'Les pièces voyageuses', kind: 'pieces', puzzles: [
    { lat: 'tri', coins: up(2), goal: down(2), moves: 1, name: 'un triangle qui pointe vers le bas' }, { lat: 'sq', coins: [0, 1, 2, 3, 4].map(i => [i, 0]), goal: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], moves: 2, name: 'une croix' },
    { lat: 'tri', coins: up(3), goal: down(3), moves: 2, name: 'un triangle qui pointe vers le bas' }, { lat: 'tri', coins: up(3), goal: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]], moves: 2, name: 'un anneau, vide au milieu' },
    { lat: 'tri', coins: [0, 1, 2, 3, 4, 5].map(i => [i, 0]), goal: up(3), moves: 3, name: 'un triangle qui pointe vers le haut' }, { lat: 'tri', coins: up(4), goal: down(4), moves: 3, name: 'un triangle qui pointe vers le bas' }] },
  { id: 'tirelire', cat: '💰 Pièces', icon: '🐷', col: '#be185d', title: 'La tirelire', kind: 'monnaie', puzzles: [[20, 3, PETITES], [50, 4, PETITES], [100, 5, PETITES], [38, 5, PETITES], [63, 5, PETITES], [70, 5, [50, 20, 5]], [100, 6, PETITES], [87, 6, PETITES], [99, 6, PETITES], [200, 7, [100, 50, 20, 10, 5]]].map(([total, n, vals]) => ({ total, n, vals })) },
  { id: 'pileface', cat: '💰 Pièces', icon: '⭐', col: '#a16207', title: 'Pile ou face', kind: 'pileface', puzzles: ['PPP', 'PPFF', 'FPPPF', 'PFFP', 'PPFPP', 'FPFFPF', 'PFFFFP', 'PFPFPFP'].map(s => ({ s })) },
  { id: 'trait', cat: '💡 Grands classiques', icon: '✏️', col: '#0369a1', title: 'D\'un seul trait', kind: 'trait', puzzles: [
    { pts: [[0, 0], [2, 0], [2, 2], [0, 2]], edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]] }, { pts: [[0, 0], [0, 2], [1.5, 1], [3, 0], [3, 2]], edges: [[0, 1], [1, 2], [2, 0], [2, 3], [3, 4], [4, 2]] },
    { pts: [[0, 3], [2, 3], [2, 1], [0, 1], [1, 0]], edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3], [3, 4], [4, 2]], after: 'C\'est la célèbre « maison » : on ne peut la dessiner qu\'en partant d\'un des deux coins du bas.' },
    { pts: [[1.5, 0], [0, 1.2], [3, 1.2], [1.5, 3], [1.5, 4]], edges: [[0, 1], [1, 3], [3, 2], [2, 0], [0, 3], [3, 4]] }, { pts: [[0, 0], [2, 0], [4, 0], [0, 2], [2, 2], [4, 2]], edges: [[0, 1], [1, 2], [3, 4], [4, 5], [0, 3], [1, 4], [2, 5], [0, 4], [1, 5]] },
    { pts: ring(5), edges: [0, 1, 2, 3, 4].flatMap(i => [[i, (i + 1) % 5], [i, (i + 2) % 5]]), after: 'Ici, tous les points ont un nombre pair de traits : on peut partir de n\'importe où, et on revient à son point de départ.' },
    { pts: ring(6), edges: [0, 1, 2, 3, 4, 5].flatMap(i => [[i, (i + 1) % 6], [i, (i + 2) % 6]]) }] },
  { id: 'riviere', cat: '💡 Grands classiques', icon: '🐸', col: '#15803d', title: 'La rivière et les grenouilles', kind: 'grenouilles', puzzles: [
    { a: 1, b: 1 }, { kind: 'traversee', cap: 2, items: [['🐶', 'le chien'], ['🐱', 'le chat'], ['🐭', 'la souris'], ['🧀', 'le fromage']], bad: [[0, 1, 'Le chien a chassé le chat !'], [1, 2, 'Le chat a croqué la souris !'], [2, 3, 'La souris a grignoté le fromage !']], rule: 'le chien chasserait le chat, le chat croquerait la souris, et la souris grignoterait le fromage.' },
    { a: 2, b: 1 }, { kind: 'traversee', cap: 1, items: [['🐺', 'le loup'], ['🐐', 'la chèvre'], ['🥦', 'le chou']], bad: [[0, 1, 'Le loup a mangé la chèvre !'], [1, 2, 'La chèvre a mangé le chou !']], rule: 'le loup mangerait la chèvre, et la chèvre mangerait le chou.', after: 'Cette énigme a plus de mille ans : on la trouve déjà dans un recueil d\'Alcuin, un savant de la cour de Charlemagne.' },
    { a: 2, b: 2 }, { a: 3, b: 2 }, { a: 3, b: 3 }] },
  { id: 'lampes', cat: '💡 Grands classiques', icon: '💡', col: '#334155', title: 'Les lampes', kind: 'lampes', puzzles: ['101000101', '0110', '010111010', '101010101', '110100000', '111101111', '000000000', '011100100'].map(g => ({ g })) },
  { id: 'triangles', cat: '👀 Observation', icon: '🔺', col: '#1d4ed8', title: 'Combien de triangles ?', kind: 'triangles', puzzles: [
    TRI([2, 0, 2, 4]), TRI([2, 0, 1, 4], [2, 0, 3, 4]), TRI([0, 4, 3, 2], [4, 4, 1, 2]), { segs: [...CARRE, [0, 0, 4, 4], [4, 0, 0, 4]] }, TRI([2, 0, 1, 4], [2, 0, 3, 4], [1, 2, 3, 2]), TRI([0, 4, 3, 2], [4, 4, 1, 2], [2, 0, 2, 4]),
    { segs: [...CARRE, [0, 0, 4, 4], [4, 0, 0, 4], [2, 0, 2, 4], [0, 2, 4, 2]] }, { segs: ring(5).flatMap((q, i, P) => [[...q, ...P[(i + 1) % 5]], [...q, ...P[(i + 2) % 5]]]), after: 'L\'étoile dans son pentagone cache 35 triangles : c\'est un grand classique !' }] },
  { id: 'mat1', cat: '🏁 Échecs', icon: '👑', col: '#7c3aed', title: 'Mat en un coup', kind: 'mat', puzzles: fens(1, [
    ['6k1/5ppp/8/8/8/8/8/R3K3', 'Le roi est enfermé derrière ses propres pions : c\'est le mat du couloir.'],
    ['7k/R7/1R6/8/8/8/8/4K3', 'Deux tours qui montent l\'une après l\'autre : c\'est le mat de l\'escalier.'],
    '4k3/8/4K3/8/8/8/8/7R',
    ['7k/8/5KQ1/8/8/8/8/8', 'La dame se colle au roi, protégée par son propre roi : c\'est le baiser de la mort.'],
    '6k1/5ppp/8/8/8/2B5/8/4K1Q1',
    ['7k/5K1p/6P1/8/8/8/8/8', 'Même un pion peut faire mat !'],
    ['7k/5P2/6K1/8/8/8/8/8', 'Un pion qui arrive au bout se change en dame, en tour, en fou ou en cavalier. Ici, la dame et la tour font mat.'],
    ['7k/8/5N2/8/8/8/8/4K1R1', 'Tour et cavalier dans le coin : c\'est le mat des Arabes, connu depuis plus de mille ans.'],
    '6k1/5p1p/5PpQ/8/8/8/8/6K1',
    '5rk1/5pp1/8/6NQ/8/8/8/6K1',
    ['3rkr2/8/8/8/8/1Q6/8/4K3', 'Les deux tours noires gênent leur roi comme des épaulettes : c\'est le mat des épaulettes.'],
    ['7k/5B2/7K/8/8/8/3B4/8', 'Deux fous et un roi suffisent pour faire mat.'],
    ['6rk/6pp/8/6N1/8/8/8/4K3', 'Le roi étouffe au milieu de ses pièces : c\'est le mat à l\'étouffée, que seul un cavalier peut donner.']]) },
  { id: 'mat2', cat: '🏁 Échecs', icon: '🏰', col: '#4c1d95', title: 'Mat en deux coups', kind: 'mat', puzzles: fens(2, [
    '7k/8/8/8/8/8/R7/1R2K3',
    ['7k/8/5K2/8/8/8/8/R7', 'Roi et tour contre roi seul : le roi blanc enferme le roi noir dans son coin, et la tour vient donner le mat.'],
    'r2r2k1/5ppp/8/8/8/8/3R4/3R2K1',
    ['5r1k/4N1pp/8/R7/8/3Q4/8/6K1', 'Donner sa dame pour faire mat : c\'est un sacrifice. Ce mat s\'appelle le mat d\'Anastasie.'],
    ['5r1k/6pp/7N/8/2Q5/8/8/6K1', 'La dame se sacrifie pour que le roi s\'étouffe : c\'est le « legs de Philidor », un des plus beaux mats qui soient.'],
    ['8/5P1k/5K2/8/8/8/8/8', 'Avec une dame, le roi noir n\'aurait plus eu aucun coup sans être en échec : pat, match nul ! La tour, elle, lui laisse une case… pour mieux le mater.']]) },
  { id: 'cubes', cat: '👀 Observation', icon: '❄️', col: '#d97706', title: 'Combien de cubes ?', kind: 'cubes', puzzles: [
    { h: [[2, 1], [1, 1]] }, { h: [[3, 2, 1]] }, { h: [[2, 2], [2, 1]], fill: 2 }, { h: [[2, 2, 1], [2, 1, 1], [1, 1, 0]] }, { h: [[3, 2, 1], [2, 1, 1], [1, 1, 1]] },
    { h: [[3, 3, 1], [3, 2, 1], [1, 1, 1]] }, { h: [[4, 3, 2, 1], [3, 2, 1, 1], [2, 1, 1, 0], [1, 1, 0, 0]] }, { h: [[3, 3, 2], [3, 2, 1], [2, 1, 1]], fill: 3 },
    { h: [[4, 4, 2, 2], [4, 3, 2, 1], [2, 2, 1, 1], [2, 1, 1, 1]] }, { h: [[4, 4, 4, 3], [4, 4, 3, 2], [4, 3, 2, 1], [3, 2, 1, 1]], fill: 4 }] },
  { id: 'balances', cat: '🔢 Nombres', icon: '⚖️', col: '#0d9488', title: 'Les balances', kind: 'balance', puzzles: [
    { what: 'c', eq: [[['c', 'c'], [10]]] }, { what: 't', eq: [[['t', 3], [10]]] }, { what: 'c', eq: [[['c', 'c', 'c'], [12]]] }, { what: 's', eq: [[['s', 's', 4], [14]]] },
    { what: 't', eq: [[['c', 'c'], [8]], [['c', 't'], [10]]] }, { what: 't', eq: [[['c', 'c'], [8]], [['t', 't'], ['c', 'c', 'c']]] }, { what: 's', eq: [[['s'], ['c', 'c']], [['s', 'c'], [9]]] },
    { what: 't', eq: [[['c', 'c', 't'], [11]], [['c', 't', 't'], [13]]] }, { what: 's', eq: [[['s', 's'], ['t', 5]], [['t', 't'], ['s', 2]]] }, { what: 't', eq: [[['c', 't'], [7]], [['t', 's'], [9]], [['c', 's'], [8]]] }] },
  { id: 'pyramides', cat: '🔢 Nombres', icon: '➕', col: '#c2410c', title: 'Les pyramides de nombres', kind: 'pyramide', puzzles: [
    [[3, 5], ['?']], [[4, 2, 7], [null, null], ['?']], [[5, '?'], [12]], [[2, 6, '?'], [null, 9], [null]], [[1, '?', 4], [null, null], [13]], [[2, 3, 1, 4], [null, null, null], [null, null], ['?']],
    [[3, 5, '?'], [8, null], [20]], [['?', 6, 2], [null, 8], [21]], [[1, 2, '?', 3], [null, null, null], [null, null], [22]], [[null, 3, 2, null], [7, null, 6], [null, null], ['?']]].map(rows => ({ rows })) },
  { id: 'sudoku', cat: '🔳 Grilles', icon: '🔷', col: '#2563eb', title: 'Le sudoku des formes', kind: 'sudoku', puzzles: ['0401310413000200', '0021123000003010', '1200401020040000', '2004000103001000', '0200400030200004', '0000001401023000',
    '040000600435062054005003050000234060', '000200200061040006002104020043500000'].map(g => ({ g })) },
  { id: 'billard', cat: '🎱 Reflets', icon: '🎱', col: '#17704a', title: 'Le billard', kind: 'billard', puzzles: [
    [[2, 2], [5, 1], [], 1], [[3, 3], [6, 2], [], 1], [[1, 2], [7, 1], [[2, 2]], 1], [[7, 3], [1, 2], [[4, 2], [5, 3]], 1], [[7, 2], [2, 2], [[6, 3], [3, 1]], 1], [[1, 2], [7, 1], [[3, 2], [1, 1], [4, 3]], 1],
    [[1, 1], [6, 2], [], 2], [[7, 2], [3, 1], [[5, 1]], 2], [[1, 3], [7, 2], [[7, 1]], 2], [[7, 3], [1, 2], [[1, 1], [2, 2]], 2]].map(([b, t, obs, n]) => ({ w: 8, h: 4, b, t, obs, n })) },
  { id: 'symetrie', cat: '🎱 Reflets', icon: '🦋', col: '#7c3aed', title: 'La moitié qui manque', kind: 'symetrie', puzzles: [
    { axe: 'v', nom: 'un sapin', col: '#16a34a', m: ['...#', '..##', '.###', '..##', '.###', '####', '...#'] }, { axe: 'v', nom: 'un cœur', col: '#e11d48', m: ['.##.', '####', '####', '.###', '..##', '...#'] },
    { axe: 'h', nom: 'un poisson', col: '#f97316', m: ['...###..', '#.#####.', '###.####'] }, { axe: 'v', nom: 'une fusée', col: '#2563eb', m: ['...#', '..##', '..#.', '..##', '.###', '####', '#..#'] },
    { axe: 'h', nom: 'un sablier', col: '#b45309', m: ['#######', '.#...#.', '..###..'] }, { axe: 'v', nom: 'un papillon', col: '#9333ea', m: ['##...', '###.#', '#.###', '.####', '###.#', '##..#'] },
    { axe: 'v', nom: 'un robot', col: '#0e7490', m: ['.###', '.#.#', '.###', '...#', '####', '#.##', '..#.'] }, { axe: 'c', nom: 'la lettre Z', col: '#dc2626', m: ['###', '...', '..#', '.#.', '###'] },
    { axe: 'c', nom: 'la lettre N', col: '#1d4ed8', m: ['#..', '##.', '#.#', '#..', '#..'] }, { axe: 'c', nom: 'un moulin à vent', col: '#db2777', m: ['##.', '.##', '..#', '###', '...', '...'] }] }
];

/* done : pour chaque livre, les numéros des énigmes résolues ; coins : les pièces qu'elles ont rapportées (comptées par coinsEarned, game/cosmetics.js) */
export function bookSave() { const b = SAVE.livres || (SAVE.livres = {}); b.done ??= {}; b.coins ??= 0; return b; }
export const bookDone = b => bookSave().done[b.id] || [];
/* la sorte de l'énigme i d'un livre */
export const kindOf = (b, i) => b.puzzles[i].kind || b.kind;
/* l'énigme i du livre est résolue : rend les pièces gagnées (0 si elle l'était déjà) */
export function puzzleSolved(b, i) {
  const s = bookSave(), d = s.done[b.id] || (s.done[b.id] = []); if (d.includes(i)) return 0;
  d.push(i); const gain = d.length === b.puzzles.length ? 4 : 1; s.coins += gain; saveGame(); return gain;
}
