/* Les sortes d'énigmes des livres de la bibliothèque (game/books.js). Chacune sait poser sa question (ask), se dessiner (svg), donner un indice (hint)
   et se résoudre seule : c'est ainsi que les tests vérifient que chaque énigme a bien une solution, et une seule quand il le faut.
   Deux familles : la réponse est un nombre (answer), ou l'on touche le dessin (start, tap, solve ; ce qui se touche porte data-k). Rien ici ne touche à la page.
   Dans l'état d'un dessin : done (résolue), bad (le dernier geste ne va pas), hint (l'indice est demandé : une pièce du dessin clignote). */
import { chessCheck, chessMoveName, chessMoves, chessPlay, isWhite, matesIn, parseFen, squareName } from './chess.js';

const svg = (w, h, body, x = 0, y = 0) => `<svg viewBox="${x} ${y} ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
const pts = P => P.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
/* le décor commun : les dégradés des pièces, des lampes, de l'eau, et le tapis de jeu vert */
const DEFS = `<defs><radialGradient id="gOr" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff6c2"/><stop offset="0.55" stop-color="#f5b82e"/><stop offset="1" stop-color="#b7791f"/></radialGradient><radialGradient id="gArgent" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="0.55" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></radialGradient><radialGradient id="gCuivre" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffdcbd"/><stop offset="0.55" stop-color="#d9783a"/><stop offset="1" stop-color="#8a3b12"/></radialGradient><radialGradient id="gTapis" cx="50%" cy="38%" r="85%"><stop offset="0" stop-color="#2f9e63"/><stop offset="1" stop-color="#125c36"/></radialGradient><radialGradient id="gLampe" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fffbe6"/><stop offset="0.5" stop-color="#fde047"/><stop offset="1" stop-color="#f59e0b"/></radialGradient><linearGradient id="gEau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcfb"/><stop offset="1" stop-color="#2b8fd0"/></linearGradient></defs>`;
const tapis = (w, h) => `<rect width="${w}" height="${h}" rx="16" fill="url(#gTapis)"/><rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="12" fill="none" stroke="#fff" stroke-opacity="0.2" stroke-width="1.5"/>`;

/* ---------- combien de cubes ? h[y][x] : la hauteur de chaque pile ; fill : le côté du grand cube à compléter ---------- */
const cubeSum = h => h.flat().reduce((a, v) => a + v, 0);
const cubes = {
  ask: p => (p.fill ? `Combien de cubes faut-il ajouter pour obtenir un grand cube plein de ${p.fill} sur ${p.fill} sur ${p.fill} ?` : 'Combien de cubes y a-t-il dans cette construction ? Chaque cube est posé sur le sol ou sur un autre cube. Certains sont cachés par les autres, mais il n\'y a aucun trou.'),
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
/* à la lecture, on accepte aussi le 7 à crochet, le 6 et le 9 sans barre, comme sur certaines calculatrices */
const DIGIT = { ...Object.fromEntries(Object.entries(SEG).map(([d, s]) => [s, +d])), abcf: 7, cdefg: 6, abcfg: 9 }, SEGS = [...'abcdefg'];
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
const stick = (L, k, cls) => `<g data-k="${k}" class="${cls}"><line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" class="hit"/><line x1="${L[0] + 1.5}" y1="${L[1] + 2.5}" x2="${L[2] + 1.5}" y2="${L[3] + 2.5}" class="shade"/><line x1="${L[0]}" y1="${L[1]}" x2="${L[2]}" y2="${L[3]}" class="wood"/><circle cx="${L[0]}" cy="${L[1]}" r="4.6" class="head"/><circle cx="${L[0] - 1.3}" cy="${L[1] - 1.5}" r="1.4" class="shine"/></g>`;
const EN_MAIN = 'Allumette en main : touche la place où tu la poses. Sa place de départ est en rose.';
const allumettes = {
  ask: () => 'Déplace une seule allumette pour que l\'égalité devienne vraie. Touche une allumette, puis la place où tu la poses.',
  hint(p) { const k = matchMoves(p.eq)[0][0]; return `L'allumette à prendre est dans ${k === 'op' ? 'le signe +' : ['le premier chiffre', 'le deuxième chiffre', 'le résultat'][+k[0]]}.`; },
  sound: p => !matchTrue(matchRead(matchStart(p.eq))) && matchMoves(p.eq).length > 0,
  start: p => ({ on: matchStart(p.eq), hand: null, moved: false }),
  solve: p => matchMoves(p.eq)[0],
  tap(p, st, k) {
    if (st.moved) Object.assign(st, this.start(p));   /* une seule allumette : après un essai manqué, on repart de l'énoncé */
    if (st.hand === null) { if (st.on.has(k)) { st.hand = k; st.on.delete(k); return EN_MAIN; } return ''; }
    if (st.on.has(k)) return EN_MAIN;
    st.on.add(k); if (k === st.hand) { st.hand = null; return ''; }   /* reposée où elle était */
    st.hand = null; st.moved = true;
    const r = matchRead(st.on);
    if (matchTrue(r)) { st.done = true; return `${matchText(r)} : c'est vrai !`; }
    return r ? `${matchText(r)} : c'est faux. Touche une allumette pour réessayer.` : 'Un des dessins n\'est plus un chiffre. Touche une allumette pour réessayer.';
  },
  svg(p, st) {
    const out = [stick([72, 50, 108, 50], '', 'fix'), stick([182, 42, 218, 42], '', 'fix'), stick([182, 58, 218, 58], '', 'fix')];
    for (const k of SLOTS) out.push(st.on.has(k) ? stick(slotLine(k), k, st.done || st.hand !== null ? 'fix' : 'match') : st.hand !== null ? stick(slotLine(k), k, k === st.hand ? 'slot from' : 'slot') : '');
    return svg(312, 126, `${DEFS}${tapis(312, 126)}<g class="allumettes" transform="translate(12 12)">${out.join('')}</g>`);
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
  /* selon la grille en cours : une forme mal placée d'abord ; sinon une case où une seule forme est possible, s'il y en a une ; sinon la case la plus contrainte */
  hint(p, st) { const g = gridOf(p), n = sideOf(g), s = sudokuSolutions(g, 1)[0], v = st ? st.v : g, at = i => `la case de la ligne ${Math.floor(i / n) + 1}, colonne ${i % n + 1}`, wrong = v.findIndex((a, i) => a && a !== s[i]);
    if (wrong >= 0) return `Regarde ${at(wrong)} : ce n'est pas la bonne forme.`;
    const options = k => { let c = 0; for (let a = 1; a <= n; a++) if (!v.some((b, j) => b === a && sameUnit(n, k, j))) c++; return c; }, i = v.map((a, k) => k).filter(k => !v[k]).sort((a, b) => options(a) - options(b))[0], what = ['', 'le disque', 'le triangle', 'le carré', 'l\'étoile', 'le losange', 'la croix'][s[i]];
    return options(i) === 1 ? `Regarde ${at(i)} : une seule forme y est possible. C'est ${what}.` : `Dans ${at(i)}, il faut ${what}.`; },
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
  hint(p, st) {
    const first = !st || st.left === p.n, pos = first ? parseFen(p.fen) : st.base, keys = first ? solutionOf(mat, p) : null, m = first ? null : queenFirst(matesIn(pos, st.left))[0], from = first ? +keys[0].slice(1) : m.from, under = first ? !!keys[2] && keys[2][0] === 'p' && keys[2][1] !== 'Q' : !!m.promo && m.promo !== 'Q';
    return `${p.n > 1 && first ? 'Le premier coup est joué par' : 'Le mat est donné par'} ${PIECE[pos.b[from].toUpperCase()]} en ${squareName(from)}.${under ? ' Attention : une dame n\'est pas toujours le meilleur choix !' : ''}`;
  },
  sound: p => { const pos = parseFen(p.fen); return pos.b.includes('K') && pos.b.includes('k') && pos.w && !chessCheck(pos, false) && matesIn(pos, p.n).length > 0 && (p.n === 1 || !matesIn(pos, p.n - 1).length); },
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
    st.promo = null; st.sel = moves.some(q => q.from === sq) ? sq : null; const piece = st.pos.b[sq];
    return st.sel !== null || !piece ? '' : isWhite(piece) ? 'Cette pièce ne peut pas bouger pour le moment.' : 'C\'est aux Blancs de jouer.';
  },
  move(st, m) {
    const name = chessMoveName(st.pos, m), q = chessPlay(st.pos, m), rep = chessMoves(q), lost = (r, why) => { st.pos = chessPlay(q, r); st.arrows.push([[r.from, r.to], '#0f172a']); st.fail = true; return why(chessMoveName(q, r)); };
    st.sel = null; st.arrows = [[[m.from, m.to], '#16a34a']];
    if (!rep.length) { st.pos = q; if (chessCheck(q)) { st.done = true; return `${name} : échec et mat !`; } st.fail = true; st.arrows[0][1] = '#dc2626'; return `${name} : pat ! Le roi noir n'est pas en échec, mais plus aucun coup n'est permis aux Noirs. Match nul… Touche l'échiquier pour réessayer.`; }
    st.arrows[0][1] = '#dc2626';
    const takes = L => L.find(r => q.b[r.to]) || L[0];   /* la réponse la plus parlante : une prise, s'il y en a une */
    if (st.left === 1) return lost(takes(rep), r => `${name} ne fait pas mat : les Noirs répondent ${r}. Touche l'échiquier pour réessayer.`);
    const bad = rep.filter(r => !matesIn(chessPlay(q, r), st.left - 1).length);
    if (bad.length) return lost(takes(bad), r => `Après ${name}, les Noirs répondent ${r} et il n'y a plus de mat au coup suivant. Touche l'échiquier pour réessayer.`);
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
    if (st.promo) { const [x] = cell(st.promo.to), x0 = Math.min(Math.max(x - 60, 18), 178); out.push(`<rect x="${x0 - 4}" y="116" width="168" height="48" rx="10" fill="#fff" stroke="#0f172a" stroke-width="2"/>`, ...[...'QRBN'].map((q, i) => `<rect data-k="p${q}" class="cell" x="${x0 + i * 40}" y="120" width="40" height="40" rx="8" fill="#fef9c3"/><g pointer-events="none">${piece(q, x0 + i * 40 + 20, 141)}</g>`)); }   /* sous le pion, sans le cacher */
    return svg(340, 340, `<g class="echecs">${out.join('')}</g>`);
  }
};

/* ---------- les carrés d'allumettes : des cases (cells) d'un quadrillage w × h dessinées en allumettes. On en enlève (remove) ou on en déplace (move) n
   pour qu'il reste exactement goal carrés, de toutes tailles, sans allumette qui traîne ---------- */
const cellEdges = (x, y) => [`h${x}_${y}`, `h${x}_${y + 1}`, `v${x}_${y}`, `v${x + 1}_${y}`];
const sqEdges = (x, y, s) => { const E = []; for (let k = 0; k < s; k++) E.push(`h${x + k}_${y}`, `h${x + k}_${y + s}`, `v${x}_${y + k}`, `v${x + s}_${y + k}`); return E; };
const latEdges = p => { const E = []; for (let y = 0; y <= p.h; y++) for (let x = 0; x <= p.w; x++) { if (x < p.w) E.push(`h${x}_${y}`); if (y < p.h) E.push(`v${x}_${y}`); } return E; };
const carresStart = p => new Set(p.cells.flatMap(c => cellEdges(c[0], c[1])));
/* le nombre de carrés dessinés, ou -1 s'il reste une allumette qui n'est le côté d'aucun carré */
function countSquares(p, on) {
  const used = new Set(); let n = 0;
  for (let s = 1; s <= Math.min(p.w, p.h); s++) for (let y = 0; y + s <= p.h; y++) for (let x = 0; x + s <= p.w; x++) { const E = sqEdges(x, y, s); if (E.every(e => on.has(e))) { n++; E.forEach(e => used.add(e)); } }
  return used.size === on.size ? n : -1;
}
/* f(choix) pour chaque façon de choisir n éléments de L, jusqu'à ce que f rende autre chose que null */
const combos = (L, n, f, from = 0, cur = []) => { if (cur.length === n) return f(cur); for (let i = from; i < L.length; i++) { cur.push(L[i]); const r = combos(L, n, f, i + 1, cur); cur.pop(); if (r) return r; } return null; };
const edgeLine = k => { const [x, y] = k.slice(1).split('_').map(Number), c = 58, m = 24; return k[0] === 'h' ? [x * c + m + 8, y * c + m, (x + 1) * c + m - 8, y * c + m] : [x * c + m, y * c + m + 8, x * c + m, (y + 1) * c + m - 8]; };
const plural = (n, w) => `${n} ${w}${n > 1 ? 's' : ''}`;
/* la solution trouvée garde-t-elle un grand carré ? */
function carresBig(p) { const on = carresStart(p); solutionOf(carres, p).forEach((k, i) => (p.move && i % 2 ? on.add(k) : on.delete(k))); for (let s = 2; s <= Math.min(p.w, p.h); s++) for (let y = 0; y + s <= p.h; y++) for (let x = 0; x + s <= p.w; x++) if (sqEdges(x, y, s).every(e => on.has(e))) return true; return false; }
const carres = {
  ask: p => `${p.remove ? `Enlève ${plural(p.remove, 'allumette')}` : `Déplace ${plural(p.move, 'allumette')}`} pour qu'il reste exactement ${plural(p.goal, 'carré')}. Chaque allumette doit être le côté d'un carré${Math.min(p.w, p.h) > 1 ? ' ; les carrés peuvent être de tailles différentes' : ''}.${p.move ? ' Touche une allumette, puis sa nouvelle place.' : ' Touche une allumette pour l\'enlever.'}`,
  hint: p => `${carresBig(p) ? 'Pense aussi aux grands carrés. ' : ''}Une des allumettes à ${p.remove ? 'enlever' : 'prendre'} clignote.`,
  sound: p => countSquares(p, carresStart(p)) !== p.goal && !!solutionOf(carres, p),
  start: p => ({ on: carresStart(p), orig: carresStart(p), hand: null }),
  solve(p) {
    /* on choisit les carrés qui resteront (peu de choix), pas les allumettes à enlever (des centaines de milliers) */
    const orig = carresStart(p), n = p.remove || p.move, SQ = [];
    for (let s = 1; s <= Math.min(p.w, p.h); s++) for (let y = 0; y + s <= p.h; y++) for (let x = 0; x + s <= p.w; x++) SQ.push(sqEdges(x, y, s));
    return combos(SQ, p.goal, pick => { const U = new Set(pick.flat()); if (countSquares(p, U) !== p.goal) return null;
      const out = [...orig].filter(e => !U.has(e)), add = [...U].filter(e => !orig.has(e)); if (out.length !== n || add.length !== (p.move ? n : 0)) return null;
      return p.remove ? out : out.flatMap((e, i) => [e, add[i]]); });
  },
  tap(p, st, k) {
    const n = p.remove || p.move; st.bad = false;
    if (p.remove) { if (st.on.has(k)) st.on.delete(k); else if (st.orig.has(k)) st.on.add(k); else return ''; }
    else if (st.hand === null) { if (st.on.has(k)) { st.on.delete(k); st.hand = k; return EN_MAIN; } return ''; }
    else { if (st.on.has(k)) return EN_MAIN; st.on.add(k); st.hand = null; }
    const out = [...st.orig].filter(e => !st.on.has(e)).length, verb = p.remove ? 'enlevé' : 'déplacé', c = countSquares(p, st.on);
    if (out < n) return !out ? '' : c === p.goal ? `Il y a bien ${plural(p.goal, 'carré')}, mais il faut en ${p.remove ? 'enlever' : 'déplacer'} exactement ${n}.` : `${plural(out, 'allumette')} sur ${n}.`;
    if (out > n) { st.bad = true; return `Tu en as ${verb} ${out} : il n'en faut que ${n}. Remets-en une à sa place.`; }
    if (c === p.goal) { st.done = true; return `Il reste bien ${plural(p.goal, 'carré')} !`; }
    st.bad = true; return `${c < 0 ? 'Il reste une allumette qui n\'est le côté d\'aucun carré.' : `Cela fait ${plural(c, 'carré')}, pas ${p.goal}.`} Remets une allumette à sa place et essaie autrement.`;
  },
  svg(p, st) {
    const W = p.w * 58 + 48, H = p.h * 58 + 48, clue = st.hint && !st.done ? solutionOf(carres, p).find(k => st.on.has(k) && st.orig.has(k)) : null, out = [];
    for (const k of latEdges(p)) {
      if (st.on.has(k)) out.push(stick(edgeLine(k), k, st.done || (p.move && st.hand !== null) ? 'fix' : k === clue ? 'match clue' : 'match'));
      else if (p.remove ? st.orig.has(k) : st.hand !== null) out.push(stick(edgeLine(k), k, st.orig.has(k) ? 'slot from' : 'slot'));
    }
    return svg(W, H, `${DEFS}${tapis(W, H)}<g class="allumettes">${out.join('')}</g>`);
  }
};

/* ---------- les pièces voyageuses : des pièces posées sur un pavage (lat : 'tri' en quinconce, 'sq' en carré) ; on en déplace `moves`
   pour former le modèle (goal), où que ce soit sur la table. reach : jusqu'où l'on peut poser une pièce autour des autres ---------- */
const NB = { tri: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]], sq: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]] };
const ck = c => c[0] + '_' + c[1], cxy = (p, c) => (p.lat === 'tri' ? [c[0] + c[1] / 2, c[1] * 0.866] : c);
/* où l'on peut poser une pièce : tout contre les autres, et partout où le modèle tiendrait en laissant assez de pièces en place */
function pieceSlots(p) {
  const S = new Map(p.coins.map(c => [ck(c), c])), has = new Set(S.keys());
  for (const c of p.coins) for (const d of NB[p.lat]) { const q = [c[0] + d[0], c[1] + d[1]]; S.set(ck(q), q); }
  for (const c of p.coins) for (const g of p.goal) { const G = p.goal.map(q => [q[0] - g[0] + c[0], q[1] - g[1] + c[1]]); if (G.filter(q => has.has(ck(q))).length >= p.coins.length - p.moves) for (const q of G) S.set(ck(q), q); }
  return S;
}
/* la place du modèle qui laisse le moins de pièces à côté : [combien à côté, les cases du modèle] */
function bestFit(p, at, slots) {
  let best = null;
  for (const o of slots.values()) { const G = p.goal.map(g => ck([g[0] - p.goal[0][0] + o[0], g[1] - p.goal[0][1] + o[1]])); if (!G.every(k => slots.has(k))) continue; const miss = G.filter(k => !at.has(k)).length; if (!best || miss < best[0]) best = [miss, G]; }
  return best;
}
const GOLD = ['gOr', '#7c4a03', '#6b3f06'], SILVER = ['gArgent', '#475569', '#334155'], COPPER = ['gCuivre', '#6b2d0c', '#5a2408'];
const coin = (x, y, r, [g, edge, ink], txt, attrs = '') => `<g ${attrs}><circle cx="${x + r * 0.07}" cy="${y + r * 0.16}" r="${r}" fill="#000" opacity="0.3"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})" stroke="${edge}" stroke-width="1.3"/><circle cx="${x}" cy="${y}" r="${r * 0.76}" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2"/><text x="${x}" y="${y + r * 0.3}" text-anchor="middle" font-size="${r * 0.82}" font-weight="800" fill="${ink}" fill-opacity="0.8" font-family="sans-serif">${txt}</text></g>`;
const pieces = {
  ask: p => `Déplace ${p.moves > 1 ? `${p.moves} pièces` : 'une seule pièce'} pour former ${p.name}, comme sur le modèle. La forme peut se trouver n'importe où sur le tapis. Touche une pièce, puis l'endroit où tu la poses.`,
  hint: () => 'Cherche les pièces qui peuvent rester où elles sont : il y en a beaucoup. Une des pièces à prendre clignote.',
  sound: p => { const f = bestFit(p, new Set(p.coins.map(ck)), pieceSlots(p)); return !!f && f[0] === p.moves && p.goal.length === p.coins.length; },
  start: p => ({ at: new Set(p.coins.map(ck)), hand: null }),
  solve(p) { const at = new Set(p.coins.map(ck)), f = bestFit(p, at, pieceSlots(p)); if (!f || f[0] !== p.moves) return null; const from = [...at].filter(k => !f[1].includes(k)), to = f[1].filter(k => !at.has(k)); return from.flatMap((k, i) => ['c' + k, 'c' + to[i]]); },
  tap(p, st, key) {
    const k = key.slice(1); st.bad = false;
    const held = 'Pièce en main : touche l\'endroit où tu la poses. Sa place de départ est en rose.';
    if (st.hand === null) { if (st.at.has(k)) { st.at.delete(k); st.hand = k; return held; } return ''; }
    if (st.at.has(k)) return held; st.at.add(k); st.hand = null;
    const out = p.coins.filter(c => !st.at.has(ck(c))).length;
    if (out > p.moves) { st.bad = true; return `Tu as déplacé ${out} pièces : il n'en faut que ${p.moves}. Remets-en une à sa place.`; }
    if (bestFit(p, st.at, pieceSlots(p))[0] === 0) { st.done = true; return `Bravo : c'est bien ${p.name} !`; }
    if (out === p.moves) { st.bad = true; return 'Ce n\'est pas encore la forme du modèle. Remets une pièce à sa place et essaie autrement.'; }
    return `${plural(out, 'pièce')} sur ${p.moves}.`;
  },
  svg(p, st) {
    const S = pieceSlots(p), d = 44, r = 19, P = [...S.values()].map(c => cxy(p, c)), x0 = Math.min(...P.map(q => q[0])), y0 = Math.min(...P.map(q => q[1])), ox = 86 - x0 * d + r, oy = 14 - y0 * d + r;
    const W = (Math.max(...P.map(q => q[0])) - x0) * d + 2 * r + 100, H = Math.max((Math.max(...P.map(q => q[1])) - y0) * d + 2 * r + 28, 120), at = c => { const q = cxy(p, c); return [q[0] * d + ox, q[1] * d + oy]; };
    const clue = st.hint && !st.done && st.hand === null ? (solutionOf(pieces, p).find((k, i) => i % 2 === 0 && st.at.has(k.slice(1))) || '').slice(1) : null, out = [];
    const M = p.goal.map(c => cxy(p, c)), mx = Math.min(...M.map(q => q[0])), mw = Math.max(...M.map(q => q[0])) - mx, my = Math.min(...M.map(q => q[1])), s = Math.min(13, 46 / (mw + 1));
    out.push(`<rect x="10" y="10" width="64" height="${H - 20}" rx="10" fill="#fff" fill-opacity="0.14"/><text x="42" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="sans-serif">modèle</text>`, ...M.map(q => `<circle cx="${42 + (q[0] - mx - mw / 2) * s}" cy="${44 + (q[1] - my) * s}" r="${s * 0.44}" fill="#fde68a"/>`));
    if (st.hand !== null) for (const [k, c] of S) if (!st.at.has(k)) { const [x, y] = at(c); out.push(`<circle data-k="c${k}" class="trou${p.coins.some(c => ck(c) === k) ? ' from' : ''}" cx="${x}" cy="${y}" r="${r - 3}"/>`); }
    for (const [k, c] of S) if (st.at.has(k)) { const [x, y] = at(c); out.push(coin(x, y, r, GOLD, '★', `data-k="c${k}" class="piece${st.done || st.hand !== null ? ' fix' : k === clue ? ' clue' : ''}"`)); }
    return svg(W, H, DEFS + tapis(W, H) + out.join(''));
  }
};

/* ---------- la tirelire : exactement n pièces qui font total (en centimes), choisies parmi vals ---------- */
const sous = v => (v >= 100 ? `${(v / 100).toFixed(v % 100 ? 2 : 0).replace('.', ',')} €` : `${v} centime${v > 1 ? 's' : ''}`);
const COIN = { 1: [13, COPPER], 2: [15, COPPER], 5: [17, COPPER], 10: [15.5, GOLD], 20: [17.5, GOLD], 50: [19.5, GOLD], 100: [19, GOLD], 200: [21, SILVER] };   /* 1 € : couronne dorée, cœur argenté ; 2 € : l'inverse */
const euro = (v, x, y, attrs, s = 1) => { const [r, m] = COIN[v]; return `<g ${attrs}>${coin(x, y, r * s, m, v >= 100 ? '' : `${v}c`)}${v >= 100 ? `<circle cx="${x}" cy="${y}" r="${r * s * 0.7}" fill="url(#${v === 100 ? 'gArgent' : 'gOr'})" opacity="0.9"/><text x="${x}" y="${y + r * s * 0.26}" text-anchor="middle" font-size="${r * s * 0.72}" font-weight="800" fill="#3f2a06" font-family="sans-serif">${v / 100}€</text>` : ''}</g>`; };
const monnaie = {
  ask: p => `Mets dans la tirelire exactement ${p.n} pièces qui font ${sous(p.total)} en tout. Touche une pièce pour l'ajouter ; touche-la dans la tirelire pour la reprendre.`,
  hint: p => { const s = solutionOf(monnaie, p).map(k => +k.slice(1)), big = Math.max(...s); return `On peut y arriver avec ${s.filter(v => v === big).length > 1 ? 'plusieurs pièces' : 'une pièce'} de ${sous(big)}.`; },
  sound: p => !!solutionOf(monnaie, p),
  start: () => ({ purse: [] }),
  solve(p) { const V = p.vals.slice().sort((a, b) => b - a), go = (i, left, n, cur) => { if (!left && !n) return cur.slice(); if (i === V.length || n <= 0 || left <= 0 || left > V[i] * n) return null; if (V[i] <= left) { cur.push('t' + V[i]); const r = go(i, left - V[i], n - 1, cur); cur.pop(); if (r) return r; } return go(i + 1, left, n, cur); }; return go(0, p.total, p.n, []); },
  tap(p, st, k) {
    st.bad = false;
    if (k[0] === 't') { if (st.purse.length >= 12) return ''; st.purse.push(+k.slice(1)); } else st.purse.splice(+k.slice(1), 1);
    const sum = st.purse.reduce((a, v) => a + v, 0), n = st.purse.length;
    if (n === p.n && sum === p.total) { st.done = true; return `${p.n} pièces, ${sous(p.total)} : le compte est bon !`; }
    if (n >= p.n) { st.bad = true; return n > p.n ? `Il y a ${n} pièces : il n'en faut que ${p.n}.` : `${n} pièces, mais elles font ${sous(sum)}.`; }
    return '';
  },
  svg(p, st) {
    const W = 340, n = p.vals.length, out = [`<rect x="14" y="88" width="312" height="${st.purse.length > 6 ? 112 : 70}" rx="14" fill="#3b2412" fill-opacity="0.55" stroke="#fde68a" stroke-opacity="0.5" stroke-width="1.5" stroke-dasharray="5 5"/><text x="170" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="sans-serif">🐷 Tirelire : ${st.purse.length} pièce${st.purse.length > 1 ? 's' : ''} sur ${p.n}</text>`];
    p.vals.forEach((v, i) => out.push(euro(v, W / (n + 1) * (i + 1), 38, `data-k="t${v}" class="piece${st.done ? ' fix' : ''}"`)));
    st.purse.forEach((v, i) => out.push(euro(v, 46 + (i % 6) * 50, 123 + Math.floor(i / 6) * 42, `data-k="u${i}" class="piece${st.done ? ' fix' : ''}"`, 0.92)));
    const H = st.purse.length > 6 ? 212 : 170; return svg(W, H, DEFS + tapis(W, H) + out.join(''));
  }
};

/* ---------- pile ou face : s = les pièces ('F' : côté étoile, 'P' : l'autre). Toucher une pièce la retourne, avec ses deux voisines ---------- */
const flip3 = (v, i) => { for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < v.length) v[j] = v[j] === 'F' ? 'P' : 'F'; };
const pileface = {
  ask: () => 'Toutes les pièces doivent montrer leur étoile. Quand tu touches une pièce, elle se retourne, et ses voisines de gauche et de droite aussi.',
  hint: p => `C'est possible en ${plural(solutionOf(pileface, p).length, 'coup')}. L'ordre des coups ne change rien, et toucher deux fois la même pièce ne sert à rien.`,
  sound: p => p.s.includes('P') && !!solutionOf(pileface, p),
  start: p => ({ v: [...p.s], n: 0 }),
  solve(p) { const n = p.s.length; let best = null; for (let m = 1; m < 1 << n; m++) { const v = [...p.s], keys = []; for (let i = 0; i < n; i++) if (m >> i & 1) { flip3(v, i); keys.push('f' + i); } if (!v.includes('P') && (!best || keys.length < best.length)) best = keys; } return best; },
  tap(p, st, k) { flip3(st.v, +k.slice(1)); st.n++; if (!st.v.includes('P')) { st.done = true; return `Toutes les étoiles sont visibles, en ${plural(st.n, 'coup')} !`; } return `${plural(st.n, 'coup')}.`; },
  svg(p, st) { const n = st.v.length, d = Math.min(54, 300 / n), W = n * d + 40, H = 96; return svg(W, H, DEFS + tapis(W, H) + st.v.map((c, i) => coin(20 + d / 2 + i * d, 48, d * 0.42, c === 'F' ? GOLD : SILVER, c === 'F' ? '★' : '', `data-k="f${i}" class="piece${st.done ? ' fix' : ''}"`)).join('')); }
};

/* ---------- d'un seul trait : pts = les points, edges = les traits [a, b]. On repasse sur tous les traits, une seule fois chacun, sans lever le crayon ---------- */
const edgeAt = (p, a, b, used) => p.edges.findIndex((e, i) => !used.has(i) && ((e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)));
/* les points où arrive un nombre impair de traits */
const oddNodes = p => p.pts.map((_, i) => i).filter(i => p.edges.filter(e => e[0] === i || e[1] === i).length % 2);
const trait = {
  ask: () => 'Repasse sur tous les traits du dessin sans lever le crayon, et sans passer deux fois sur le même trait. Touche le point de départ, puis les points suivants, l\'un après l\'autre.',
  hint: p => (oddNodes(p).length ? 'Compte les traits qui arrivent à chaque point. Là où ce nombre est impair, on ne peut que partir ou arriver : il faut donc partir d\'un de ces points. L\'un d\'eux clignote.' : 'Compte les traits qui arrivent à chaque point : ici, ce nombre est pair partout. Tu peux donc partir d\'où tu veux, et tu reviendras à ton point de départ.'),
  sound: p => !!solutionOf(trait, p),
  start: () => ({ at: null, used: new Set(), path: [] }),
  solve(p) {
    const used = new Set(), go = (a, path) => { if (used.size === p.edges.length) return path.slice(); for (let i = 0; i < p.edges.length; i++) { const e = p.edges[i]; if (used.has(i) || (e[0] !== a && e[1] !== a)) continue; const b = e[0] === a ? e[1] : e[0]; used.add(i); path.push('n' + b); const r = go(b, path); if (r) return r; path.pop(); used.delete(i); } return null; };
    for (let s = 0; s < p.pts.length; s++) { const r = go(s, ['n' + s]); if (r) return r; } return null;
  },
  tap(p, st, k) {
    const b = +k.slice(1); st.bad = false;
    if (st.stuck) Object.assign(st, { at: null, used: new Set(), path: [], stuck: false });
    if (st.at === null) { st.at = b; st.path = [b]; return ''; }
    const i = edgeAt(p, st.at, b, st.used); if (i < 0) { st.bad = true; return b === st.at ? '' : 'Aucun trait libre ne relie ces deux points.'; }
    st.used.add(i); st.at = b; st.path.push(b);
    if (st.used.size === p.edges.length) { st.done = true; return 'Tout le dessin d\'un seul trait, sans lever le crayon !'; }
    if (!p.edges.some((e, j) => !st.used.has(j) && (e[0] === b || e[1] === b))) { st.bad = st.stuck = true; return `Bloqué : il reste ${plural(p.edges.length - st.used.size, 'trait')}, mais aucun ne part d'ici. Touche un point pour recommencer.`; }
    return `${plural(st.used.size, 'trait')} sur ${p.edges.length}.`;
  },
  svg(p, st) {
    const s = 62, m = 30, X = q => q[0] * s + m, Y = q => q[1] * s + m, W = Math.max(...p.pts.map(X)) + m, H = Math.max(...p.pts.map(Y)) + m, clue = st.hint && st.at === null && oddNodes(p).length ? +solutionOf(trait, p)[0].slice(1) : -1;
    return svg(W, H, `<rect width="${W}" height="${H}" rx="14" fill="#fffdf5"/>${p.edges.map((e, i) => `<line x1="${X(p.pts[e[0]])}" y1="${Y(p.pts[e[0]])}" x2="${X(p.pts[e[1]])}" y2="${Y(p.pts[e[1]])}" stroke="${st.used.has(i) ? '#f97316' : '#cbd5e1'}" stroke-width="${st.used.has(i) ? 8 : 6}" stroke-linecap="round"/>`).join('')}${p.pts.map((q, i) => `<g data-k="n${i}" class="cell${i === clue ? ' clue' : ''}"><circle cx="${X(q)}" cy="${Y(q)}" r="21" fill="transparent"/><circle cx="${X(q)}" cy="${Y(q)}" r="${i === st.at ? 13 : 10}" fill="${i === st.at ? '#f97316' : i === clue ? '#fde047' : '#fff'}" stroke="#0f172a" stroke-width="2.6"/></g>`).join('')}`);
  }
};

/* ---------- les grenouilles : a vertes à gauche, b orange à droite, un nénuphar libre entre elles ; elles doivent échanger leurs places ---------- */
const frogMove = (v, i) => { const d = v[i] === 'G' ? 1 : v[i] === 'B' ? -1 : 0; if (!d) return -1; if (v[i + d] === '_') return i + d; return v[i + d] && v[i + 2 * d] === '_' ? i + 2 * d : -1; };
const frog = (x, y, col, dark, dir) => `<g transform="translate(${x} ${y}) scale(${dir} 1)" pointer-events="none"><ellipse cx="-10" cy="10" rx="8" ry="4.5" fill="${dark}"/><ellipse cx="9" cy="11" rx="6.5" ry="3.8" fill="${dark}"/><ellipse cy="3" rx="15" ry="11" fill="${col}"/><circle cx="7.5" cy="-7.5" r="6.2" fill="${col}"/><circle cx="-3" cy="-7.5" r="6.2" fill="${col}"/><circle cx="8.3" cy="-8" r="3.6" fill="#fff"/><circle cx="-2.2" cy="-8" r="3.6" fill="#fff"/><circle cx="9.5" cy="-8" r="1.8" fill="#0f172a"/><circle cx="-1" cy="-8" r="1.8" fill="#0f172a"/><path d="M2 4q5 4.5 10 0" fill="none" stroke="${dark}" stroke-width="1.6" stroke-linecap="round"/></g>`;
const grenouilles = {
  ask: () => 'Les grenouilles vertes veulent aller à droite, les orange à gauche. Une grenouille avance sur le nénuphar libre juste devant elle, ou saute par-dessus une seule grenouille. Aucune ne recule. Touche une grenouille pour la faire bouger.',
  hint: p => `C'est possible en ${solutionOf(grenouilles, p).length} mouvements. Évite de coller deux grenouilles de la même couleur l'une derrière l'autre : elles se bloquent.`,
  sound: p => !!solutionOf(grenouilles, p),
  start: p => ({ v: [...'G'.repeat(p.a) + '_' + 'B'.repeat(p.b)], n: 0 }),
  solve(p) {
    const s0 = 'G'.repeat(p.a) + '_' + 'B'.repeat(p.b), goal = 'B'.repeat(p.b) + '_' + 'G'.repeat(p.a), seen = new Map([[s0, null]]), todo = [s0];
    while (todo.length) { const s = todo.shift(); if (s === goal) { const keys = []; for (let c = s; seen.get(c); c = seen.get(c)[0]) keys.unshift('g' + seen.get(c)[1]); return keys; }
      for (let i = 0; i < s.length; i++) { const j = frogMove([...s], i); if (j < 0) continue; const v = [...s]; v[j] = v[i]; v[i] = '_'; const t = v.join(''); if (!seen.has(t)) { seen.set(t, [s, i]); todo.push(t); } } }
    return null;
  },
  tap(p, st, k) {
    const i = +k.slice(1), j = frogMove(st.v, i); st.bad = false;
    if (j < 0) { st.bad = true; return st.v[i] === '_' ? '' : 'Cette grenouille ne peut ni avancer ni sauter.'; }
    st.v[j] = st.v[i]; st.v[i] = '_'; st.n++;
    if (st.v.join('') === 'B'.repeat(p.b) + '_' + 'G'.repeat(p.a)) { st.done = true; return `Les grenouilles ont échangé leurs places en ${st.n} mouvements !`; }
    if (st.v.every((_, q) => frogMove(st.v, q) < 0)) { st.bad = true; return 'Plus aucune grenouille ne peut bouger. Touche « Recommencer ».'; }
    return `${plural(st.n, 'mouvement')}.`;
  },
  svg(p, st) {
    const n = st.v.length, d = 50, W = n * d + 28, H = 112;
    return svg(W, H, `${DEFS}<rect width="${W}" height="${H}" rx="16" fill="url(#gEau)"/><path d="M18 24q8 -6 16 0t16 0M${W - 70} 96q8 -6 16 0t16 0M${W / 2 - 20} 18q8 -6 16 0t16 0" fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2" stroke-linecap="round"/>${st.v.map((c, i) => { const x = 14 + d / 2 + i * d;
      return `<g data-k="g${i}" class="cell"><rect x="${x - d / 2}" y="14" width="${d}" height="90" fill="transparent"/><ellipse cx="${x}" cy="74" rx="21" ry="12" fill="#166534"/><path d="M${x} 70L${x + 21} 62A21 12 0 1 0 ${x + 21} 78Z" fill="#4ade80" stroke="#15803d" stroke-width="1.5" transform="rotate(${i * 67} ${x} 70)" opacity="0"/><ellipse cx="${x}" cy="70" rx="21" ry="12" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/><path d="M${x} 70l15 -9" stroke="#15803d" stroke-width="1.5"/>${c === 'G' ? frog(x, 58, '#22c55e', '#15803d', 1) : c === 'B' ? frog(x, 58, '#fb923c', '#c2410c', -1) : ''}</g>`; }).join('')}`);
  }
};

/* ---------- la traversée : le passeur emmène au plus cap passagers ; bad = [i, j, ce qui arrive] : ces deux-là ne restent pas seuls sur une rive ---------- */
const traversee = {
  ask: p => `Fais passer tout le monde sur l'autre rive. Le passeur n'emmène ${p.cap > 1 ? `que ${p.cap} passagers` : 'qu\'un passager'} à la fois. Mais sans lui, ${p.rule} Touche un passager pour qu'il monte ou descende, puis la flèche de la barque.`,
  hint: () => 'Demande-toi qui peut rester seul avec qui. Et rien n\'interdit de ramener un passager au retour !',
  sound: p => !!solutionOf(traversee, p),
  start: p => ({ side: p.items.map(() => 0), boat: 0, n: 0 }),
  solve(p) {
    const n = p.items.length, full = (1 << n) - 1, safe = m => !p.bad.some(([i, j]) => (m >> i & 1) && (m >> j & 1)), seen = new Map([['0_0', null]]), todo = [[0, 0]];
    while (todo.length) { const [right, boat] = todo.shift(), key = right + '_' + boat;
      if (right === full) { const steps = []; for (let c = key; seen.get(c); c = seen.get(c)[0]) steps.unshift(seen.get(c)[1]); return steps.flat(); }
      const here = boat ? right : full & ~right;
      for (let s = 0; s <= full; s++) { if ((s & here) !== s) continue; const L = []; for (let i = 0; i < n; i++) if (s >> i & 1) L.push('i' + i); if (L.length > p.cap || !safe(here & ~s)) continue;
        const r2 = boat ? right & ~s : right | s, k2 = r2 + '_' + (1 - boat); if (!seen.has(k2)) { seen.set(k2, [key, [...L, 'b', ...L]]); todo.push([r2, 1 - boat]); } } }
    return null;
  },
  tap(p, st, k) {
    if (st.fail) { Object.assign(st, this.start(p), { fail: false, bad: false }); return ''; }
    st.bad = false;
    if (k === 'b') { const left = st.side.map((s, i) => (s === st.boat ? i : -1)).filter(i => i >= 0), drama = p.bad.find(([i, j]) => left.includes(i) && left.includes(j)); st.boat = 1 - st.boat; st.n++;
      if (drama) { st.bad = st.fail = true; return `${drama[2]} Touche le dessin pour recommencer.`; } return `${plural(st.n, 'traversée')}.`; }
    const i = +k.slice(1);
    if (st.side[i] === 2) st.side[i] = st.boat; else if (st.side[i] !== st.boat) { st.bad = true; return 'La barque est sur l\'autre rive.'; }
    else if (st.side.filter(s => s === 2).length >= p.cap) { st.bad = true; return 'La barque est pleine.'; } else st.side[i] = 2;
    if (st.side.every(s => s === 1)) { st.done = true; return `Tout le monde est passé, en ${plural(st.n, 'traversée')} !`; }
    return '';
  },
  svg(p, st) {
    const W = 340, H = 204, bx = st.boat ? 214 : 126, dir = st.boat ? -1 : 1, out = [`<rect width="${W}" height="${H}" rx="16" fill="url(#gEau)"/><path d="M0 16Q0 0 16 0H78Q98 60 84 110T92 ${H}H16Q0 ${H} 0 ${H - 16}Z" fill="#86c66b"/><path d="M${W} 16Q${W} 0 ${W - 16} 0H262Q244 70 258 120T250 ${H}H${W - 16}Q${W} ${H} ${W} ${H - 16}Z" fill="#86c66b"/><path d="M120 40q8 -6 16 0t16 0M186 172q8 -6 16 0t16 0M150 104q8 -6 16 0t16 0" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>`];
    let seat = 0; const item = (i, x, y) => `<g data-k="i${i}" class="cell"><circle cx="${x}" cy="${y}" r="19" fill="#fff" fill-opacity="0.72" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="25">${p.items[i][0]}</text></g>`;
    out.push(`<g data-k="b" class="cell"><rect x="${bx - 60}" y="130" width="120" height="44" fill="transparent"/><path d="M${bx - 56} 136h112l-13 26h-86z" fill="#8a5a33" stroke="#5b3a1e" stroke-width="2" stroke-linejoin="round"/><path d="M${bx - 50} 142h100" stroke="#c98f45" stroke-width="3" stroke-linecap="round"/><path d="M${bx - 13 * dir} 152h${17 * dir}v-5l${9 * dir} 6.5l${-9 * dir} 6.5v-5h${-17 * dir}z" fill="#fff"/><text x="${bx - 36}" y="134" text-anchor="middle" font-size="27">🤠</text></g>`);
    p.items.forEach((it, i) => { const s = st.side[i]; out.push(s === 2 ? item(i, bx + 2 + 40 * seat++, 112) : item(i, s ? 298 : 42, 30 + i * 46)); });
    if (st.fail) out.push(`<rect data-k="b" class="cell" width="${W}" height="${H}" fill="transparent"/>`);   /* après un drame, tout le dessin sert à recommencer */
    return svg(W, H, DEFS + out.join(''));
  }
};

/* ---------- les lampes : g = la grille carrée ('1' allumée). Toucher une lampe la change, et ses voisines du haut, du bas, de gauche et de droite ---------- */
const lampTap = (v, i) => { const n = Math.round(Math.sqrt(v.length)), x = i % n, y = Math.floor(i / n); for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < n && b < n) v[b * n + a] ^= 1; } };
const lampes = {
  ask: () => 'Allume toutes les lampes. Quand tu touches une lampe, elle change : allumée, elle s\'éteint ; éteinte, elle s\'allume. Ses voisines du haut, du bas, de gauche et de droite changent aussi.',
  hint: p => `C'est possible en ${plural(solutionOf(lampes, p).length, 'coup')}. L'ordre des coups ne change rien, et toucher deux fois la même lampe ne sert à rien.`,
  sound: p => p.g.includes('0') && !!solutionOf(lampes, p),
  start: p => ({ v: [...p.g].map(Number), n: 0 }),
  solve(p) { const n = p.g.length; let best = null; for (let m = 1; m < 1 << n; m++) { const v = [...p.g].map(Number), keys = []; for (let i = 0; i < n; i++) if (m >> i & 1) { lampTap(v, i); keys.push('l' + i); } if (!v.includes(0) && (!best || keys.length < best.length)) best = keys; } return best; },
  tap(p, st, k) { lampTap(st.v, +k.slice(1)); st.n++; if (!st.v.includes(0)) { st.done = true; return `Tout est allumé, en ${plural(st.n, 'coup')} !`; } return `${plural(st.n, 'coup')}.`; },
  svg(p, st) { const n = Math.round(Math.sqrt(st.v.length)), d = 66, W = n * d + 28;
    return svg(W, W, `${DEFS}<rect width="${W}" height="${W}" rx="18" fill="#172033"/>${st.v.map((on, i) => { const x = 14 + d / 2 + (i % n) * d, y = 14 + d / 2 + Math.floor(i / n) * d;
      return `<g data-k="l${i}" class="cell"><rect x="${x - d / 2}" y="${y - d / 2}" width="${d}" height="${d}" fill="transparent"/>${on ? `<circle cx="${x}" cy="${y}" r="31" fill="#fde047" opacity="0.22"/>` : ''}<circle cx="${x}" cy="${y}" r="23" fill="${on ? 'url(#gLampe)' : '#3b4a63'}" stroke="${on ? '#fef9c3' : '#263247'}" stroke-width="2.5"/>${on ? `<circle cx="${x - 7}" cy="${y - 8}" r="5" fill="#fff" opacity="0.7"/>` : ''}</g>`; }).join('')}`); }
};

/* ---------- combien de triangles ? segs = les traits [x1, y1, x2, y2], chacun d'un seul tenant. Le compte est fait par le calcul : trois points
   reliés deux à deux par un trait, et non alignés ---------- */
function countTriangles(p) {
  const S = p.segs, P = [], eps = 1e-6, add = (x, y) => { if (!P.some(q => Math.hypot(q[0] - x, q[1] - y) < 1e-4)) P.push([x, y]); };
  for (const s of S) { add(s[0], s[1]); add(s[2], s[3]); }
  for (let a = 0; a < S.length; a++) for (let b = a + 1; b < S.length; b++) { const [x1, y1, x2, y2] = S[a], [x3, y3, x4, y4] = S[b], d = (x2 - x1) * (y4 - y3) - (y2 - y1) * (x4 - x3); if (Math.abs(d) < eps) continue;
    const t = ((x3 - x1) * (y4 - y3) - (y3 - y1) * (x4 - x3)) / d, u = ((x3 - x1) * (y2 - y1) - (y3 - y1) * (x2 - x1)) / d; if (t > -eps && t < 1 + eps && u > -eps && u < 1 + eps) add(x1 + t * (x2 - x1), y1 + t * (y2 - y1)); }
  const on = (q, s) => Math.abs((s[2] - s[0]) * (q[1] - s[1]) - (s[3] - s[1]) * (q[0] - s[0])) < 1e-4 && q[0] > Math.min(s[0], s[2]) - 1e-4 && q[0] < Math.max(s[0], s[2]) + 1e-4 && q[1] > Math.min(s[1], s[3]) - 1e-4 && q[1] < Math.max(s[1], s[3]) + 1e-4;
  const L = S.map(s => P.map(q => on(q, s))), linked = (i, j) => L.some(l => l[i] && l[j]); let n = 0;
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { if (!linked(i, j)) continue; for (let k = j + 1; k < P.length; k++) if (linked(i, k) && linked(j, k) && Math.abs((P[j][0] - P[i][0]) * (P[k][1] - P[i][1]) - (P[j][1] - P[i][1]) * (P[k][0] - P[i][0])) > 1e-4) n++; }
  return n;
}
const triangles = {
  ask: () => 'Combien de triangles vois-tu dans cette figure ? Il y en a de toutes les tailles, et certains sont faits de plusieurs morceaux.',
  hint: () => 'Compte d\'abord les plus petits, puis ceux faits de deux morceaux, puis de trois… sans en oublier, et sans en compter un deux fois.',
  answer: countTriangles,
  svg(p) { const s = 62, m = 16, W = Math.max(...p.segs.flatMap(q => [q[0], q[2]])) * s + 2 * m, H = Math.max(...p.segs.flatMap(q => [q[1], q[3]])) * s + 2 * m;
    return svg(W, H, `<rect width="${W}" height="${H}" rx="14" fill="#fffdf5"/><g stroke="#1e3a8a" stroke-width="3.4" stroke-linecap="round">${p.segs.map(q => `<line x1="${q[0] * s + m}" y1="${q[1] * s + m}" x2="${q[2] * s + m}" y2="${q[3] * s + m}"/>`).join('')}</g>`); }
};

/* la solution d'une énigme qu'on touche, calculée une seule fois */
const SOLVED = new Map();
export function solutionOf(K, q) { if (!SOLVED.has(q)) SOLVED.set(q, K.solve(q)); return SOLVED.get(q); }

export const PUZZLES = { cubes, balance, pyramide, allumettes, sudoku, mat, carres, pieces, monnaie, pileface, trait, grenouilles, traversee, lampes, triangles };
