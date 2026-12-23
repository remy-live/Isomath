/* Les codes des messages secrets d'une enquête (étape « code », game/sacoche.js) : pour chacun, comment il s'écrit (à l'écran, et en toutes lettres
   pour le livret), le papier qui en donne la clé, et la fiche « Méthode » du Carnet. Rien ici ne dépend de la ville en cours.
   Un message est une liste de lignes ; une ligne est une liste de morceaux : un texte reste tel quel, un nombre s'écrit dans le code. */
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const digits = n => String(Math.abs(n)).split('').map(Number);

const ROMAN = [[40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export const toRoman = n => { let s = ''; for (const [v, t] of ROMAN) while (n >= v) { s += t; n -= v; } return s; };

/* morse des chiffres : cinq signaux, « . » court, « - » long */
const MORSE = ['-----', '.----', '..---', '...--', '....-', '.....', '-....', '--...', '---..', '----.'];
export const morseOf = n => digits(n).map(d => MORSE[d]);

/* braille : les points 1 à 6 de chaque chiffre (colonne de gauche 1-2-3, colonne de droite 4-5-6) ; un nombre commence par le signe « nombre » */
const BRAILLE = [[2, 4, 5], [1], [1, 2], [1, 4], [1, 4, 5], [1, 5], [1, 2, 4], [1, 2, 4, 5], [1, 2, 5], [2, 4]], BRAILLE_NUM = [3, 4, 5, 6];
const cell = dots => `<svg class="br" viewBox="0 0 16 24" aria-hidden="true">${[1, 2, 3, 4, 5, 6].map(k => `<circle cx="${k > 3 ? 12 : 4}" cy="${4 + ((k - 1) % 3) * 8}" r="${dots.includes(k) ? 3 : 1}" class="${dots.includes(k) ? 'on' : 'off'}"/>`).join('')}</svg>`;
const brailleChar = dots => String.fromCharCode(0x2800 + dots.reduce((a, k) => a + (1 << (k - 1)), 0));

/* lampions : une couleur par chiffre */
export const LAMPIONS = [['blanc', '#f8fafc'], ['rouge', '#dc2626'], ['orange', '#f97316'], ['jaune', '#facc15'], ['vert', '#16a34a'], ['bleu', '#2563eb'], ['violet', '#7c3aed'], ['rose', '#ec4899'], ['marron', '#92400e'], ['noir', '#111827']];

const maya = n => { const b = Math.floor(n / 5), d = n % 5; return n === 0 ? '<span class="gl maya"><i class="mz">🐚</i></span>' : `<span class="gl maya">${d ? `<i class="md">${'•'.repeat(d)}</i>` : ''}${'<i class="mb"></i>'.repeat(b)}</span>`; };
const plur = (n, one, many) => `${n} ${n > 1 ? many : one}`;
const row = cells => `<div class="code-table">${cells.map(([a, b]) => `<span>${a}<small>${b}</small></span>`).join('')}</div>`;

/* icon : la pastille du support ; verb : ce qu'on y fait ; paper : le nom du papier par défaut ; read : ce que dit le détective en relevant le message ;
   html(n) et plain(n) : un nombre écrit dans le code ; table() : le contenu du papier ; method : la fiche du Carnet */
export const CODES = {
  romains: {
    label: 'Chiffres romains', icon: '🏛️', verb: 'Lire', paper: 'la tablette de cire',
    read: 'Des chiffres romains sont gravés dans la pierre. Tu les recopies.',
    html: n => `<b class="gl rom">${toRoman(n)}</b>`, plain: toRoman,
    table: () => row([['<b class="gl rom">I</b>', '1'], ['<b class="gl rom">V</b>', '5'], ['<b class="gl rom">X</b>', '10']]) + '<p>Un signe placé <b>après</b> un plus grand s\'ajoute : <b class="gl rom">VI</b> = 5 + 1 = 6.<br>Un signe placé <b>avant</b> un plus grand se retranche : <b class="gl rom">IV</b> = 5 − 1 = 4.</p>',
    method: ['Lire des chiffres romains', 'I vaut 1, V vaut 5, X vaut 10. On lit de gauche à droite en ajoutant ; mais un petit signe placé juste avant un plus grand se retranche.', 'XVII = 10 + 5 + 1 + 1 = 17. XIX = 10 + (10 − 1) = 19.']
  },
  mayas: {
    label: 'Nombres mayas', icon: '🗿', verb: 'Lire', paper: "le carnet de l'explorateur",
    read: 'Des points et des barres sont sculptés dans la pierre. Tu les recopies.',
    html: maya, plain: n => `[${n === 0 ? 'un coquillage' : [n >= 5 ? plur(Math.floor(n / 5), 'barre', 'barres') : '', n % 5 ? plur(n % 5, 'point', 'points') : ''].filter(Boolean).join(' et ')}]`,
    table: () => row([[maya(1), '1'], [maya(5), '5'], [maya(0), '0']]) + `<p>On additionne les points et les barres : ${maya(7)} = 5 + 2 = 7.</p>`,
    method: ['Lire un nombre maya', 'Un point vaut 1, une barre vaut 5, le coquillage vaut 0. On additionne tout ce qui est dessiné.', 'Trois barres et deux points : 5 + 5 + 5 + 2 = 17.']
  },
  egypte: {
    label: 'Nombres égyptiens', icon: '📜', verb: 'Lire', paper: 'le cartel de la vitrine',
    read: 'Des anses et des bâtons sont peints sur le papyrus. Tu les recopies.',
    html: n => `<span class="gl egy">${'∩'.repeat(Math.floor(n / 10))}${n >= 10 && n % 10 ? ' ' : ''}${'|'.repeat(n % 10)}</span>`,
    plain: n => `[${[n >= 10 ? plur(Math.floor(n / 10), 'anse', 'anses') : '', n % 10 ? plur(n % 10, 'bâton', 'bâtons') : ''].filter(Boolean).join(' et ')}]`,
    table: () => row([['<span class="gl egy">|</span>', '1'], ['<span class="gl egy">∩</span>', '10']]) + '<p>On additionne tous les signes : <span class="gl egy">∩ |||</span> = 10 + 3 = 13. Il n\'y a pas de signe pour zéro.</p>',
    method: ['Lire un nombre égyptien', 'Un bâton vaut 1, une anse vaut 10. On additionne tous les signes, dans n\'importe quel ordre.', 'Deux anses et six bâtons : 10 + 10 + 6 = 26.']
  },
  morse: {
    label: 'Morse', icon: '🔦', verb: 'Observer', paper: 'la fiche du gardien de phare',
    read: 'La lanterne clignote : des éclats courts et des éclats longs. Tu les notes, chiffre par chiffre.',
    html: n => morseOf(n).map(m => `<span class="gl mor">${[...m].map(c => `<i class="${c === '.' ? 's' : 'l'}"></i>`).join('')}</span>`).join(''),
    plain: n => morseOf(n).map(m => [...m].map(c => c === '.' ? '·' : '−').join('')).join(' '),
    table: () => row(MORSE.map((m, d) => [CODES.morse.html(d), String(d)])) + '<p>Un chiffre = cinq signaux. Un nombre à deux chiffres s\'écrit avec deux groupes de cinq.</p>',
    method: ['Lire des chiffres en morse', 'Chaque chiffre s\'écrit avec cinq signaux, courts ou longs. De 1 à 5 : autant de courts que le chiffre, puis des longs. De 6 à 9 : un long pour 6, deux pour 7, et ainsi de suite, puis des courts. Zéro : cinq longs.', 'Court, court, long, long, long : deux courts, c\'est 2. Long, long, long, court, court : trois longs, c\'est 8.']
  },
  braille: {
    label: 'Braille', icon: '⠿', verb: 'Lire', paper: "l'alphabet braille",
    read: 'Des points en relief sont alignés sur la plaque. Tu les recopies.',
    html: n => `<span class="gl bra">${cell(BRAILLE_NUM)}${digits(n).map(d => cell(BRAILLE[d])).join('')}</span>`,
    plain: n => brailleChar(BRAILLE_NUM) + digits(n).map(d => brailleChar(BRAILLE[d])).join(''),
    table: () => row([[cell(BRAILLE_NUM), 'nombre'], ...BRAILLE.map((b, d) => [cell(b), String(d)]).slice(1), [cell(BRAILLE[0]), '0']]) + '<p>Le premier signe annonce un nombre. Ensuite, chaque case est un chiffre.</p>',
    method: ['Lire un nombre en braille', 'Chaque case contient jusqu\'à six points en relief, sur deux colonnes. Le signe « nombre » ouvre le nombre, puis on lit un chiffre par case, de gauche à droite, avec la table.', 'Signe « nombre », puis les cases de 1 et de 2 : le nombre 12.']
  },
  lampions: {
    label: 'Lampions de couleur', icon: '🏮', verb: 'Observer', paper: 'le programme de la fête',
    read: 'Les lampions de la guirlande ne sont pas rangés au hasard. Tu notes leurs couleurs, dans l\'ordre.',
    html: n => digits(n).map(d => `<span class="gl lam"><i style="background:${LAMPIONS[d][1]}"></i><small>${LAMPIONS[d][0]}</small></span>`).join(''),
    plain: n => digits(n).map(d => LAMPIONS[d][0]).join(' puis '),
    table: () => row(LAMPIONS.map(([name, col], d) => [`<span class="gl lam"><i style="background:${col}"></i><small>${name}</small></span>`, String(d)])) + '<p>Un lampion = un chiffre. Deux lampions côte à côte forment un nombre à deux chiffres.</p>',
    method: ['Lire un code de couleurs', 'Chaque couleur remplace un chiffre : la légende donne la correspondance. On lit les couleurs dans l\'ordre, et deux couleurs qui se suivent forment un nombre à deux chiffres.', 'Si rouge vaut 1 et vert vaut 4, « rouge puis vert » se lit 14.']
  },
  encre: {
    label: 'Encre invisible', icon: '✉️', verb: 'Lire', paper: 'la lampe du laboratoire', tool: '🔦',
    read: 'Sous la lampe, des lignes apparaissent sur la feuille. Tu les recopies.',
    blank: 'La feuille paraît blanche. Pourtant, quelqu\'un a écrit dessus : il faudrait une lampe spéciale pour faire apparaître l\'encre.',
    html: n => `<b>${n < 0 ? '−' + -n : n}</b>`, plain: n => (n < 0 ? '−' + -n : String(n)),
    table: () => '<p>🔦 Cette lampe fait apparaître l\'encre invisible. Garde-la sur toi, puis va relire la feuille blanche.</p>',
    method: ['Un message à l\'encre invisible', 'La feuille ne se lit qu\'avec la lampe : trouve-la d\'abord. Le message donne ensuite un calcul pour chaque coordonnée : fais-les l\'un après l\'autre, dans l\'ordre des priorités.', 'Sans parenthèses, la multiplication passe avant l\'addition : 2 + 3 × 4 = 2 + 12 = 14.']
  },
  mots: {
    label: 'Jeu de lettres', icon: '🔤', verb: 'Lire',
    read: 'Quelqu\'un a griffonné sur l\'affiche. Tu recopies ce qui est écrit.',
    html: n => `<b>${n}</b>`, plain: String,
    method: ['Anagramme et rébus', 'Une anagramme mélange les lettres d\'un mot : remets-les dans l\'ordre pour retrouver un nombre écrit en lettres. Un rébus se lit à voix haute : chaque dessin ou chaque lettre donne un son.', 'NIQC cache CINQ. Le dessin d\'un verre de vin se lit « vin » : VINGT.']
  }
};

const piece = (kind, p, how) => typeof p === 'number' ? CODES[kind][how](p) : how === 'html' ? esc(p) : p;
/* le message tel qu'on le voit, tel qu'on l'écrit dans le livret, et décodé */
export const codeHtml = (kind, msg) => msg.map(line => `<div class="code-line">${[].concat(line).map(p => piece(kind, p, 'html')).join('')}</div>`).join('');
export const codePlain = (kind, msg) => msg.map(line => [].concat(line).map(p => piece(kind, p, 'plain')).join('')).join(' / ');
export const codeClear = msg => msg.map(line => [].concat(line).map(p => typeof p === 'number' ? (p < 0 ? '−' + -p : String(p)) : p).join('')).join(' / ');
