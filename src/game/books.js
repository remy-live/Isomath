/* Les livres d'énigmes de la bibliothèque du détective (meuble « Bibliothèque » de sa maison, game/maison.js). Un livre = une sorte d'énigme (game/puzzles.js)
   et une liste d'énigmes, de la plus simple à la plus corsée. Les premiers sont là dès l'emménagement, les autres arrivent avec les enquêtes résolues (need).
   Une énigme résolue rapporte une pièce la première fois ; un livre terminé, trois de plus. Rien n'est écrit ici « à la main » sans être vérifié :
   tests/scenarios/maison.js résout chaque énigme avec le solveur de sa sorte.
   Pour ajouter un livre : { id, cat, icon, col, title, kind, need, puzzles } ; after : une phrase dite après la solution (le nom d'un mat célèbre, par exemple). */
import { solvedCount } from './maison.js';
import { SAVE, saveGame } from './save.js';
import { S } from './state.js';

const fens = (n, list) => list.map(q => (typeof q === 'string' ? { fen: q + ' w', n } : { fen: q[0] + ' w', n, after: q[1] }));

export const BOOKS = [
  { id: 'mat1', cat: '♟️ Échecs', icon: '♟️', col: '#7c3aed', title: 'Mat en un coup', kind: 'mat', need: 0, puzzles: fens(1, [
    ['6k1/5ppp/8/8/8/8/8/R3K3', 'Le roi est enfermé derrière ses propres pions : c\'est le mat du couloir.'],
    ['7k/R7/1R6/8/8/8/8/4K3', 'Deux tours qui montent l\'une après l\'autre : c\'est le mat de l\'escalier.'],
    '4k3/8/4K3/8/8/8/8/7R',
    ['7k/8/5KQ1/8/8/8/8/8', 'La dame se colle au roi, protégée par son propre roi : c\'est le baiser de la mort.'],
    '6k1/5ppp/8/8/8/2B5/8/4K1Q1',
    ['7k/5K1p/6P1/8/8/8/8/8', 'Même un pion peut faire mat !'],
    ['7k/5P2/6K1/8/8/8/8/8', 'Un pion qui arrive au bout se change en dame ou en tour : ici, les deux font mat.'],
    ['7k/8/5N2/8/8/8/8/4K1R1', 'Tour et cavalier dans le coin : c\'est le mat des Arabes, connu depuis plus de mille ans.'],
    '6k1/5p1p/5PpQ/8/8/8/8/6K1',
    '5rk1/5pp1/8/6NQ/8/8/8/6K1',
    ['3rkr2/8/8/8/8/1Q6/8/4K3', 'Les deux tours noires gênent leur roi comme des épaulettes : c\'est le mat des épaulettes.'],
    ['7k/5B2/7K/8/8/8/3B4/8', 'Deux fous et un roi suffisent pour faire mat.'],
    ['6rk/6pp/8/6N1/8/8/8/4K3', 'Le roi étouffe au milieu de ses pièces : c\'est le mat à l\'étouffée, que seul un cavalier peut donner.']]) },
  { id: 'mat2', cat: '♟️ Échecs', icon: '♚', col: '#4c1d95', title: 'Mat en deux coups', kind: 'mat', need: 4, puzzles: fens(2, [
    '7k/8/8/8/8/8/R7/1R2K3',
    ['7k/8/5K2/8/8/8/8/R7', 'Le roi blanc se place d\'abord en face du roi noir : cela s\'appelle prendre l\'opposition.'],
    'r2r2k1/5ppp/8/8/8/8/3R4/3R2K1',
    ['5r1k/4N1pp/8/R7/8/3Q4/8/6K1', 'Donner sa dame pour faire mat : c\'est un sacrifice. Ce mat s\'appelle le mat d\'Anastasie.'],
    ['5r1k/6pp/7N/8/2Q5/8/8/6K1', 'La dame se sacrifie pour que le roi s\'étouffe : c\'est le « legs de Philidor », un des plus beaux mats qui soient.'],
    ['8/5P1k/5K2/8/8/8/8/8', 'Avec une dame, le roi noir n\'aurait plus eu aucun coup sans être en échec : pat, match nul ! La tour, elle, lui laisse une case… pour mieux le mater.']]) },
  { id: 'cubes', cat: '👀 Observation', icon: '🧊', col: '#d97706', title: 'Combien de cubes ?', kind: 'cubes', need: 0, puzzles: [
    { h: [[2, 1], [1, 1]] }, { h: [[3, 2, 1]] }, { h: [[2, 2, 1], [2, 1, 1], [1, 1, 0]] }, { h: [[3, 2, 1], [2, 1, 1], [1, 1, 1]] }, { h: [[2, 2], [2, 1]], fill: 2 },
    { h: [[3, 3, 1], [3, 2, 1], [1, 1, 1]] }, { h: [[4, 3, 2, 1], [3, 2, 1, 1], [2, 1, 1, 0], [1, 1, 0, 0]] }, { h: [[3, 3, 2], [3, 2, 1], [2, 1, 1]], fill: 3 },
    { h: [[4, 4, 2, 2], [4, 3, 2, 1], [2, 2, 1, 1], [2, 1, 1, 1]] }, { h: [[4, 4, 4, 3], [4, 4, 3, 2], [4, 3, 2, 1], [3, 2, 1, 1]], fill: 4 }] },
  { id: 'allumettes', cat: '👀 Observation', icon: '🔥', col: '#dc2626', title: 'Les allumettes', kind: 'allumettes', need: 0, puzzles: ['1+1=3', '9+3=3', '7+2=6', '6-2=3', '7-9=7', '8+0=9', '2-1=9', '3+5=4', '5+8=1', '8+7=1'].map(eq => ({ eq })) },
  { id: 'balances', cat: '🔢 Nombres', icon: '⚖️', col: '#0d9488', title: 'Les balances', kind: 'balance', need: 1, puzzles: [
    { what: 'c', eq: [[['c', 'c'], [10]]] }, { what: 't', eq: [[['t', 3], [10]]] }, { what: 'c', eq: [[['c', 'c', 'c'], [12]]] }, { what: 's', eq: [[['s', 's', 4], [14]]] },
    { what: 't', eq: [[['c', 'c'], [8]], [['c', 't'], [10]]] }, { what: 't', eq: [[['c', 'c'], [8]], [['t', 't'], ['c', 'c', 'c']]] }, { what: 's', eq: [[['s'], ['c', 'c']], [['s', 'c'], [9]]] },
    { what: 't', eq: [[['c', 'c', 't'], [11]], [['c', 't', 't'], [13]]] }, { what: 's', eq: [[['s', 's'], ['t', 5]], [['t', 't'], ['s', 2]]] }, { what: 't', eq: [[['c', 't'], [7]], [['t', 's'], [9]], [['c', 's'], [8]]] }] },
  { id: 'pyramides', cat: '🔢 Nombres', icon: '🧱', col: '#c2410c', title: 'Les pyramides de nombres', kind: 'pyramide', need: 2, puzzles: [
    [[3, 5], ['?']], [[4, 2, 7], [null, null], ['?']], [[5, '?'], [12]], [[2, 6, '?'], [null, 9], [null]], [[1, '?', 4], [null, null], [13]], [[2, 3, 1, 4], [null, null, null], [null, null], ['?']],
    [[3, 5, '?'], [8, null], [20]], [['?', 6, 2], [null, 8], [21]], [[1, 2, '?', 3], [null, null, null], [null, null], [22]], [[null, 3, 2, null], [7, null, 6], [null, null], ['?']]].map(rows => ({ rows })) },
  { id: 'sudoku', cat: '🧩 Grilles', icon: '🔷', col: '#2563eb', title: 'Le sudoku des formes', kind: 'sudoku', need: 3, puzzles: ['0401310413000200', '0021123000003010', '1200401020040000', '2004000103001000', '0200400030200004', '0000001401023000',
    '040000600435062054005003050000234060', '000200200061040006002104020043500000'].map(g => ({ g })) }
];

/* done : pour chaque livre, les numéros des énigmes résolues ; coins : les pièces qu'elles ont rapportées (comptées par coinsEarned, game/cosmetics.js) */
export function bookSave() { const b = SAVE.livres || (SAVE.livres = {}); b.done ??= {}; b.coins ??= 0; return b; }
export const bookDone = b => bookSave().done[b.id] || [];
export const bookOpen = b => !!S.debug || solvedCount() >= b.need;
/* l'énigme i du livre est résolue : rend les pièces gagnées (0 si elle l'était déjà) */
export function puzzleSolved(b, i) {
  const s = bookSave(), d = s.done[b.id] || (s.done[b.id] = []); if (d.includes(i)) return 0;
  d.push(i); const gain = d.length === b.puzzles.length ? 4 : 1; s.coins += gain; saveGame(); return gain;
}
