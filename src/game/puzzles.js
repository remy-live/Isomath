/* Les sortes d'énigmes des livres de la bibliothèque (game/books.js). Chacune sait poser sa question (ask), se dessiner (svg), donner un indice (hint)
   et se résoudre seule : c'est ainsi que les tests vérifient que chaque énigme a bien une solution, et une seule quand il le faut.
   Deux familles : la réponse est un nombre (answer), ou l'on touche le dessin (start, tap, solve ; ce qui se touche porte data-k). Rien ici ne touche à la page. */
import { chessCheck, chessMoveName, chessMoves, chessPlay, isWhite, matesIn, parseFen, squareName } from './chess.js';

const svg = (w, h, body, x = 0, y = 0) => `<svg viewBox="${x} ${y} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
const pts = P => P.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');

/* ---------- combien de cubes ? h[y][x] : la hauteur de chaque pile ; fill : le côté du grand cube à compléter ---------- */
const cubeSum = h => h.flat().reduce((a, v) => a + v, 0);
const cubes = {
  ask: p => (p.fill ? `Combien de cubes faut-il ajouter pour obtenir un grand cube plein de ${p.fill} sur ${p.fill} sur ${p.fill} ?` : 'Combien de cubes y a-t-il dans cette construction ? Chaque cube est posé sur le sol ou sur un autre cube, et rien n\'est caché derrière.'),
  answer: p => (p.fill ? p.fill ** 3 - cubeSum(p.h) : cubeSum(p.h)),
  hint: p => `Compte étage par étage : celui du bas a ${p.h.flat().filter(v => v > 0).length} cubes.${p.fill ? ` Un grand cube plein en a ${p.fill} × ${p.fill} × ${p.fill}.` : ''}`,
  /* vers l'œil, les piles ne montent jamais : on voit donc le dessus de chacune, aucun cube ne se devine */
  sound: p => p.h.every((row, y) => row.every((v, x) => (x + 1 >= row.length || v >= row[x + 1]) && (y + 1 >= p.h.length || v >= p.h[y + 1][x]))),
  svg(p) {
    const a = 24, e = 26, P = (x, y, z) => [(x - y) * a, (x + y) * a / 2 - z * e], F = [], all = [];
    const face = (V, col) => { all.push(...V); F.push(`<polygon points="${pts(V)}" fill="${col}"/>`); };
    const cells = p.h.flatMap((row, y) => row.map((n, x) => [x, y, n])).sort((u, v) => u[0] + u[1] - v[0] - v[1]);
    for (const [x, y, n] of cells) for (let z = 0; z < n; z++) {
      face([P(x, y + 1, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x, y + 1, z)], '#f59e0b');
      face([P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x + 1, y + 1, z), P(x + 1, y, z)], '#d97706');
      face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#fde68a');
    }
    const xs = all.map(q => q[0]), ys = all.map(q => q[1]), x0 = Math.min(...xs) - 8, y0 = Math.min(...ys) - 8;
    return svg(Math.max(...xs) - x0 + 8, Math.max(...ys) - y0 + 8, `<g stroke="#7c2d12" stroke-width="1.6" stroke-linejoin="round">${F.join('')}</g>`, x0, y0);
  }
};

/* ---------- les balances : eq = [[plateau gauche, plateau droit], …], chaque plateau porte des formes (c, t, s) et des poids (nombres) ; what : la forme cherchée ---------- */
const SHAPES = { c: ['le disque rouge', '#ef4444'], t: ['le triangle bleu', '#3b82f6'], s: ['le carré vert', '#22c55e'] };
const shape = (k, x, y, r) => (k === 'c' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${SHAPES.c[1]}"/>` : k === 't' ? `<polygon points="${pts([[x, y - r], [x + r, y + r * 0.8], [x - r, y + r * 0.8]])}" fill="${SHAPES.t[1]}"/>` : `<rect x="${x - r * 0.88}" y="${y - r * 0.88}" width="${r * 1.76}" height="${r * 1.76}" rx="2" fill="${SHAPES.s[1]}"/>`);
const balance = {
  ask: p => `${p.eq.length > 1 ? 'Les balances sont' : 'La balance est'} en équilibre. Combien pèse ${SHAPES[p.what][0]} ?`,
  hint: p => (p.eq.length > 1 ? 'Commence par la balance qui ne montre qu\'une seule sorte de forme, ou compare deux balances entre elles.' : 'On peut enlever la même chose des deux côtés : la balance reste en équilibre.'),
  /* tous les poids entiers de 1 à 20 sont essayés : la réponse doit être la seule possible */
  answer(p) {
    const names = [...new Set(p.eq.flat(2).filter(k => typeof k === 'string'))], found = new Set(), v = {};
    const sum = side => side.reduce((a, k) => a + (typeof k === 'string' ? v[k] : k), 0);
    const go = i => { if (i === names.length) { if (p.eq.every(([l, r]) => sum(l) === sum(r))) found.add(v[p.what]); return; } for (let n = 1; n <= 20; n++) { v[names[i]] = n; go(i + 1); } };
    go(0); return found.size === 1 ? [...found][0] : null;
  },
  svg(p) {
    const H = 92, out = [];
    p.eq.forEach(([l, r], i) => {
      const y = i * H + 58;
      out.push(`<polygon points="${pts([[160, y + 4], [146, y + 30], [174, y + 30]])}" fill="#94a3b8"/><rect x="28" y="${y}" width="264" height="6" rx="3" fill="#475569"/>`);
      [l, r].forEach((side, s) => { const n = side.length, w = 27, x0 = (s ? 226 : 94) - (n - 1) * w / 2; side.forEach((k, j) => { const x = x0 + j * w;
        out.push(typeof k === 'string' ? shape(k, x, y - 13, 12) : `<path d="M${x - 12} ${y}v-17q0 -5 5 -5h14q5 0 5 5v17z" fill="#64748b"/><text x="${x}" y="${y - 6}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">${k}</text>`); }); });
    });
    return svg(320, p.eq.length * H + 6, `<g font-family="sans-serif">${out.join('')}</g>`);
  }
};

/* ---------- les pyramides de nombres : chaque brique vaut la somme des deux briques qui la portent. rows : du bas vers le haut ; null : brique vide, '?' : la brique cherchée ---------- */
const pyramide = {
  ask: () => 'Chaque brique vaut la somme des deux briques sur lesquelles elle est posée. Quel nombre va dans la brique jaune ?',
  hint: p => (p.rows[0].every(v => typeof v === 'number') ? 'Remplis les briques vides, de bas en haut.' : 'Parfois on descend : une brique du bas, c\'est celle du dessus moins sa voisine. S\'il manque trop de nombres, essaie une valeur et vérifie.'),
  /* toutes les valeurs de 0 à 40 sont essayées pour les briques inconnues du bas : la réponse doit être la seule possible */
  answer(p) {
    const base = p.rows[0], free = base.map((v, i) => (typeof v === 'number' ? -1 : i)).filter(i => i >= 0), found = new Set(), b = base.slice();
    const test = () => { let row = b; for (let r = 0; r < p.rows.length; r++) { for (let i = 0; i < row.length; i++) { const g = p.rows[r][i]; if (typeof g === 'number' && g !== row[i]) return; } if (r + 1 < p.rows.length) row = row.slice(1).map((v, i) => v + row[i]); }
      row = b; for (let r = 0; r < p.rows.length; r++) { const i = p.rows[r].indexOf('?'); if (i >= 0) found.add(row[i]); row = row.slice(1).map((v, k) => v + row[k]); } };
    const go = k => { if (k === free.length) { test(); return; } for (let n = 0; n <= 40; n++) { b[free[k]] = n; go(k + 1); } };
    go(0); return found.size === 1 ? [...found][0] : null;
  },
  svg(p) {
    const w = 60, h = 36, R = p.rows.length, n = p.rows[0].length, out = [];
    p.rows.forEach((row, r) => row.forEach((v, i) => { const x = r * w / 2 + i * w + 3, y = (R - 1 - r) * h + 3;
      out.push(`<rect x="${x}" y="${y}" width="${w - 3}" height="${h - 3}" rx="5" fill="${v === '?' ? '#fde047' : v === null ? '#fff' : '#fed7aa'}" stroke="#9a3412" stroke-width="1.6"/><text x="${x + w / 2 - 1.5}" y="${y + h / 2 + 4.5}" text-anchor="middle" font-size="17" font-weight="800" fill="#431407">${v === null ? '' : v}</text>`); }));
    return svg(n * w + 6, R * h + 6, `<g font-family="sans-serif">${out.join('')}</g>`);
  }
};

/* ---------- les allumettes : eq = '6+4=4', trois chiffres en bâtons. On déplace UNE allumette pour que l'égalité devienne vraie ---------- */
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
const DIGIT = Object.fromEntries(Object.entries(SEG).map(([d, s]) => [s, +d])), SEGS = [...'abcdefg'];
const LINE = { a: [6, 2, 38, 2], g: [6, 42, 38, 42], d: [6, 82, 38, 82], f: [2, 6, 2, 38], b: [42, 6, 42, 38], e: [2, 46, 2, 78], c: [42, 46, 42, 78] }, DX = [12, 122, 232];
const SLOTS = [0, 1, 2].flatMap(i => SEGS.map(s => i + s)).concat('op');   /* les places d'une allumette : sept par chiffre, et la barre verticale du signe + */
const slotLine = k => (k === 'op' ? [90, 32, 90, 68] : LINE[k[1]].map((v, j) => v + (j % 2 ? 8 : DX[+k[0]])));
const matchStart = eq => { const on = new Set(); [eq[0], eq[2], eq[4]].forEach((d, i) => { for (const s of SEG[d]) on.add(i + s); }); if (eq[1] === '+') on.add('op'); return on; };
const matchRead = on => { const d = [0, 1, 2].map(i => DIGIT[SEGS.filter(s => on.has(i + s)).join('')]); return d.includes(undefined) ? null : { d, plus: on.has('op') }; };
const matchTrue = r => !!r && (r.plus ? r.d[0] + r.d[1] : r.d[0] - r.d[1]) === r.d[2];
const matchText = r => `${r.d[0]} ${r.plus ? '+' : '−'} ${r.d[1]} = ${r.d[2]}`;
/* tous les déplacements d'une seule allumette qui rendent l'égalité vraie : [d'où, vers où] */
export function matchMoves(eq) {
  const on = matchStart(eq), out = [];
  for (const from of on) for (const to of SLOTS) { if (on.has(to)) continue; const t = new Set(on); t.delete(from); t.add(to); if (matchTrue(matchRead(t))) out.push([from, to]); }
  return out;
}
const stick = (L, k, cls) => `<g data-k="${k}" class="${cls}"><line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" class="hit"/><line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" class="wood"/><circle cx="${L[0]}" cy="${L[1]}" r="4.4" class="head"/></g>`;
const allumettes = {
  ask: () => 'Déplace une seule allumette pour que l\'égalité devienne vraie. Touche une allumette, puis la place où tu la poses.',
  hint(p) { const k = matchMoves(p.eq)[0][0]; return `L'allumette à prendre est dans ${k === 'op' ? 'le signe +' : ['le premier chiffre', 'le deuxième chiffre', 'le résultat'][+k[0]]}.`; },
  sound: p => !matchTrue(matchRead(matchStart(p.eq))) && matchMoves(p.eq).length > 0,
  start: p => ({ on: matchStart(p.eq), hand: null, moved: false }),
  solve: p => matchMoves(p.eq)[0],
  tap(p, st, k) {
    if (st.moved) Object.assign(st, this.start(p));   /* une seule allumette : après un essai manqué, on repart de l'énoncé */
    if (st.hand === null) { if (st.on.has(k)) { st.hand = k; st.on.delete(k); } return ''; }
    if (st.on.has(k)) return '';
    st.on.add(k); if (k === st.hand) { st.hand = null; return ''; }   /* reposée où elle était */
    st.hand = null; st.moved = true;
    const r = matchRead(st.on);
    if (matchTrue(r)) { st.done = true; return `${matchText(r)} : c'est vrai !`; }
    return r ? `${matchText(r)} : c'est faux. Touche une allumette pour réessayer.` : 'Un des dessins n\'est plus un chiffre. Touche une allumette pour réessayer.';
  },
  svg(p, st) {
    const out = [stick([72, 50, 108, 50], '', 'fix'), stick([182, 42, 218, 42], '', 'fix'), stick([182, 58, 218, 58], '', 'fix')];
    for (const k of SLOTS) out.push(st.on.has(k) ? stick(slotLine(k), k, st.done || st.hand !== null ? 'fix' : 'match') : st.hand !== null ? stick(slotLine(k), k, k === st.hand ? 'slot from' : 'slot') : '');
    return svg(288, 102, `<g class="allumettes">${out.join('')}</g>`);
  }
};

/* ---------- le sudoku des formes : g = les cases ligne après ligne, 0 pour une case vide ; 4 × 4 (carrés de 2 × 2) ou 6 × 6 (blocs de 2 lignes × 3 colonnes) ---------- */
const SYM = ['', '#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#0d9488'];
function sym(v, x, y, r) {
  const f = `fill="${SYM[v]}"`;
  if (v === 1) return `<circle cx="${x}" cy="${y}" r="${r}" ${f}/>`;
  if (v === 2) return `<polygon points="${pts([[x, y - r], [x + r, y + r * 0.8], [x - r, y + r * 0.8]])}" ${f}/>`;
  if (v === 3) return `<rect x="${x - r * 0.85}" y="${y - r * 0.85}" width="${r * 1.7}" height="${r * 1.7}" rx="2" ${f}/>`;
  if (v === 4) return `<polygon points="${pts(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * 0.48 : r * 1.12; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; }))}" ${f}/>`;
  if (v === 5) return `<polygon points="${pts([[x, y - r * 1.1], [x + r * 0.85, y], [x, y + r * 1.1], [x - r * 0.85, y]])}" ${f}/>`;
  return `<path d="M${x - r * 0.33} ${y - r}h${r * 0.66}v${r * 0.67}h${r * 0.67}v${r * 0.66}h${-r * 0.67}v${r * 0.67}h${-r * 0.66}v${-r * 0.67}h${-r * 0.67}v${-r * 0.66}h${r * 0.67}z" ${f}/>`;
}
const gridOf = p => [...p.g].map(Number), sideOf = v => Math.round(Math.sqrt(v.length)), boxOf = (n, i) => Math.floor(Math.floor(i / n) / 2) * 10 + Math.floor((i % n) / (n / 2));
const sameUnit = (n, i, j) => Math.floor(i / n) === Math.floor(j / n) || i % n === j % n || boxOf(n, i) === boxOf(n, j);
/* les cases en faute : la même forme deux fois dans une ligne, une colonne ou un bloc */
const clashes = v => { const n = sideOf(v); return v.map((a, i) => a > 0 && v.some((b, j) => j !== i && a === b && sameUnit(n, i, j))); };
/* toutes les grilles complètes possibles (on s'arrête à max) */
export function sudokuSolutions(g, max = 2) {
  const v = g.slice(), n = sideOf(v), out = [];
  const go = () => { const i = v.indexOf(0); if (i < 0) { out.push(v.slice()); return; } for (let a = 1; a <= n && out.length < max; a++) { if (v.some((b, j) => b === a && sameUnit(n, i, j))) continue; v[i] = a; go(); v[i] = 0; } };
  go(); return out;
}
const sudoku = {
  ask: p => { const n = sideOf(gridOf(p)); return `Chaque ligne, chaque colonne et chaque bloc entouré d'un trait épais contient les ${n} formes, une fois chacune. Touche une case vide pour changer sa forme.`; },
  hint(p) { const g = gridOf(p), n = sideOf(g), s = sudokuSolutions(g, 1)[0], i = g.map((v, k) => [k, g.filter((b, j) => b && sameUnit(n, k, j)).length]).filter(q => !g[q[0]]).sort((a, b) => b[1] - a[1])[0][0];
    return `Regarde la case de la ligne ${Math.floor(i / n) + 1}, colonne ${i % n + 1} : une seule forme y est possible. C'est ${['', 'le disque', 'le triangle', 'le carré', 'l\'étoile', 'le losange', 'la croix'][s[i]]}.`; },
  sound: p => !clashes(gridOf(p)).includes(true) && sudokuSolutions(gridOf(p)).length === 1,
  start: p => ({ v: gridOf(p) }),
  solve(p) { const g = gridOf(p), s = sudokuSolutions(g, 1)[0]; return g.flatMap((v, i) => (v ? [] : Array(s[i]).fill('c' + i))); },
  tap(p, st, k) {
    const i = +k.slice(1), n = sideOf(st.v); if (p.g[i] !== '0' || st.done) return '';
    st.v[i] = (st.v[i] + 1) % (n + 1);
    if (!st.v.includes(0)) { if (!clashes(st.v).includes(true)) { st.done = true; return 'La grille est complète, et tout est juste !'; } return 'La grille est pleine, mais des formes se répètent : elles sont entourées de rouge.'; }
    return '';
  },
  svg(p, st) {
    const n = sideOf(st.v), c = n === 4 ? 58 : 44, bad = clashes(st.v), out = [];
    st.v.forEach((v, i) => { const x = (i % n) * c + 4, y = Math.floor(i / n) * c + 4, given = p.g[i] !== '0';
      out.push(`<rect ${given ? '' : `data-k="c${i}" class="cell"`} x="${x}" y="${y}" width="${c}" height="${c}" fill="${given ? '#e2e8f0' : '#fff'}" stroke="#94a3b8" stroke-width="1"/>${v ? `<g pointer-events="none">${sym(v, x + c / 2, y + c / 2, c * 0.27)}</g>` : ''}${bad[i] ? `<rect x="${x + 3}" y="${y + 3}" width="${c - 6}" height="${c - 6}" rx="6" fill="none" stroke="#dc2626" stroke-width="3" pointer-events="none"/>` : ''}`); });
    for (let k = 0; k <= n; k += 2) out.push(`<line x1="4" x2="${n * c + 4}" y1="${k * c + 4}" y2="${k * c + 4}" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>`);
    for (let k = 0; k <= n; k += n / 2) out.push(`<line y1="4" y2="${n * c + 4}" x1="${k * c + 4}" x2="${k * c + 4}" stroke="#0f172a" stroke-width="3.2" stroke-linecap="round"/>`);
    return svg(n * c + 8, n * c + 8, out.join(''));
  }
};

/* ---------- les échecs : fen = la position, n = le mat est à faire en n coups. Les Blancs jouent, vus d'en bas ---------- */
const PIECE = { K: 'le roi', Q: 'la dame', R: 'la tour', B: 'le fou', N: 'le cavalier', P: 'le pion' };
const BASE = '<path d="M-12 15.5h24v-4.5h-24z"/>';
const DRAW = {
  P: `${BASE}<path d="M-7.5 11L-3.5 -2H3.5L7.5 11z"/><circle cy="-7" r="6"/>`,
  R: `${BASE}<path d="M-8.5 11L-7 -6H7L8.5 11z"/><path d="M-10.5 -6V-15H-6V-11.5H-2.2V-15H2.2V-11.5H6V-15H10.5V-6z"/>`,
  B: `${BASE}<path d="M-7.5 11L-3 -2H3L7.5 11z"/><ellipse cy="-7.5" rx="6" ry="8"/><circle cy="-17" r="2.2"/><path d="M-0.5 -12L3.2 -7" class="cut"/>`,
  N: `${BASE}<path d="M-8.5 11L-4.5 1L-10.5 2L-12.5 -3L-3.5 -13L-2.5 -18L2 -13.5Q10 -9 9.5 11z"/><circle cx="-3.5" cy="-7.5" r="1.3" class="eye"/>`,
  Q: `${BASE}<path d="M-9 11L-12 -8L-6.5 -1.5L-3.6 -12L0 -1.5L3.6 -12L6.5 -1.5L12 -8L9 11z"/><circle cx="-12" cy="-10" r="2.2"/><circle cx="-3.6" cy="-14" r="2.2"/><circle cx="3.6" cy="-14" r="2.2"/><circle cx="12" cy="-10" r="2.2"/>`,
  K: `${BASE}<path d="M-9 11L-10.5 -4Q0 -12 10.5 -4L9 11z"/><path d="M-1.6 -19h3.2v3h3v3.2h-3v5h-3.2v-5h-3v-3.2h3z"/>`
};
const cell = sq => [18 + (sq % 8) * 40, (7 - (sq >> 3)) * 40];
const piece = (p, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" class="${isWhite(p) ? 'wp' : 'bp'}">${DRAW[p.toUpperCase()]}</g>`;
const arrow = ([a, b], col) => { const [x1, y1] = cell(a), [x2, y2] = cell(b); return `<line x1="${x1 + 20}" y1="${y1 + 20}" x2="${x2 + 20}" y2="${y2 + 20}" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="0.6" pointer-events="none"/><circle cx="${x2 + 20}" cy="${y2 + 20}" r="7" fill="${col}" opacity="0.7" pointer-events="none"/>`; };
const queenFirst = L => L.filter(m => !m.promo || m.promo === 'Q').concat(L.filter(m => m.promo && m.promo !== 'Q'));
const mat = {
  ask: p => (p.n > 1 ? `Les Blancs jouent et font mat en ${p.n} coups, quoi que répondent les Noirs. Touche une pièce blanche, puis la case où elle va.` : 'Les Blancs jouent et font échec et mat en un coup. Touche une pièce blanche, puis la case où elle va.'),
  hint(p) { const pos = parseFen(p.fen), m = queenFirst(matesIn(pos, p.n))[0]; return `${p.n > 1 ? 'Le premier coup est joué par' : 'Le mat est donné par'} ${PIECE[pos.b[m.from].toUpperCase()]} en ${squareName(m.from)}.${m.promo && m.promo !== 'Q' ? ' Attention : une dame n\'est pas toujours le meilleur choix !' : ''}`; },
  sound: p => { const pos = parseFen(p.fen); return pos.w && !chessCheck(pos, false) && matesIn(pos, p.n).length > 0 && (p.n === 1 || !matesIn(pos, p.n - 1).length); },
  start(p) { const pos = parseFen(p.fen); return { pos, base: pos, left: p.n, sel: null, promo: null, arrows: [], fail: false }; },
  /* les cases à toucher, dans l'ordre, pour résoudre le problème (les Noirs répondent comme dans tap) */
  solve(p) {
    const st = this.start(p), keys = [];
    for (let k = 0; k < p.n && !st.done; k++) { const m = queenFirst(matesIn(st.pos, st.left))[0]; if (!m) return null; for (const key of ['s' + m.from, 's' + m.to, ...(m.promo ? ['p' + m.promo] : [])]) { keys.push(key); this.tap(p, st, key); } }
    return st.done ? keys : null;
  },
  tap(p, st, k) {
    if (st.done) return '';
    if (st.fail) Object.assign(st, { pos: st.base, fail: false, arrows: [], sel: null, promo: null });   /* après un essai manqué, on reprend avant ce coup */
    const moves = chessMoves(st.pos);
    if (k[0] === 'p') { const m = st.promo && moves.find(q => q.from === st.promo.from && q.to === st.promo.to && q.promo === k[1]); st.promo = null; return m ? this.move(st, m) : ''; }
    const sq = +k.slice(1), to = st.sel !== null ? moves.filter(q => q.from === st.sel && q.to === sq) : [];
    if (to.length > 1) { st.promo = to[0]; st.sel = null; return 'Ton pion arrive au bout : en quelle pièce le changes-tu ?'; }
    if (to.length) return this.move(st, to[0]);
    st.promo = null; st.sel = moves.some(q => q.from === sq) ? sq : null; return '';
  },
  move(st, m) {
    const name = chessMoveName(st.pos, m), q = chessPlay(st.pos, m), rep = chessMoves(q), lost = (r, why) => { st.pos = chessPlay(q, r); st.arrows.push([[r.from, r.to], '#0f172a']); st.fail = true; return why(chessMoveName(q, r)); };
    st.sel = null; st.arrows = [[[m.from, m.to], '#16a34a']];
    if (!rep.length) { st.pos = q; if (chessCheck(q)) { st.done = true; return `${name} : échec et mat !`; } st.fail = true; return `${name} : pat ! Le roi noir n'est pas en échec, mais plus aucun coup n'est permis aux Noirs. Match nul… Touche l'échiquier pour réessayer.`; }
    st.arrows[0][1] = '#dc2626';
    if (st.left === 1) return lost(rep[0], r => `${name} ne fait pas mat : les Noirs répondent ${r}. Touche l'échiquier pour réessayer.`);
    const bad = rep.find(r => !matesIn(chessPlay(q, r), st.left - 1).length);
    if (bad) return lost(bad, r => `Après ${name}, les Noirs répondent ${r} et il n'y a plus de mat au coup suivant. Touche l'échiquier pour réessayer.`);
    const r = rep[0]; st.pos = st.base = chessPlay(q, r); st.left--; st.arrows = [[[m.from, m.to], '#16a34a'], [[r.from, r.to], '#0f172a']];
    return `Bien joué : ${name} ! Les Noirs répondent ${chessMoveName(q, r)}. À toi : mat en ${st.left > 1 ? st.left + ' coups' : 'un coup'}.`;
  },
  svg(p, st) {
    const out = [], moves = st.fail || st.done ? [] : chessMoves(st.pos), goals = st.sel !== null ? moves.filter(m => m.from === st.sel).map(m => m.to) : [];
    for (let sq = 0; sq < 64; sq++) { const [x, y] = cell(sq), dark = (sq + (sq >> 3)) % 2 === 0;
      out.push(`<rect data-k="s${sq}" x="${x}" y="${y}" width="40" height="40" fill="${sq === st.sel ? '#facc15' : dark ? '#b58863' : '#f0d9b5'}"/>`); }
    for (let i = 0; i < 8; i++) out.push(`<text x="${38 + i * 40}" y="334" text-anchor="middle" class="coord">${'abcdefgh'[i]}</text><text x="8" y="${305 - i * 40}" text-anchor="middle" class="coord">${i + 1}</text>`);
    for (const a of st.arrows) out.push(arrow(...a));
    st.pos.b.forEach((q, sq) => { if (q) { const [x, y] = cell(sq); out.push(`<g pointer-events="none">${piece(q, x + 20, y + 21)}</g>`); } });
    for (const sq of goals) { const [x, y] = cell(sq); out.push(st.pos.b[sq] ? `<circle cx="${x + 20}" cy="${y + 20}" r="17" fill="none" stroke="#16a34a" stroke-width="3.5" pointer-events="none"/>` : `<circle cx="${x + 20}" cy="${y + 20}" r="6.5" fill="#16a34a" opacity="0.75" pointer-events="none"/>`); }
    if (st.promo) { const [x] = cell(st.promo.to), x0 = Math.min(Math.max(x - 60, 18), 178); out.push(`<rect x="${x0 - 4}" y="36" width="168" height="48" rx="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>`, ...[...'QRBN'].map((q, i) => `<rect data-k="p${q}" class="cell" x="${x0 + i * 40}" y="40" width="40" height="40" rx="8" fill="#fef9c3"/><g pointer-events="none">${piece(q, x0 + i * 40 + 20, 61)}</g>`)); }
    return svg(340, 340, `<g class="echecs">${out.join('')}</g>`);
  }
};

export const PUZZLES = { cubes, balance, pyramide, allumettes, sudoku, mat };
