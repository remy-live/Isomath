/* Entrepôt (façon Sokoban) : niveaux et règles pures, sans affichage — utilisables aussi par les tests.
   Un niveau : map (lignes de haut en bas ; # mur, espace sol, @ départ, minuscule = caisse, majuscule = dalle),
   crates { lettre: nombre écrit sur la caisse }, puis le but :
     goal 'any'     : une caisse sur chaque dalle ;
     goal 'sumprod' : les caisses posées sur les dalles ont pour somme « sum » et pour produit « prod » ;
     goal 'equal'   : pads { lettre: { label: '8 + ? = 15', v: 7 } } — chaque dalle attend la caisse qui complète son égalité.
     goal 'exit'    : pas de caisse à ranger, il faut atteindre la case de sortie (X) ; signs : pancartes [{ c, r, text }].
   Une case « * » double le nombre de la caisse qu'on pousse dessus.
   On ne peut que pousser une caisse, d'une case, si la case suivante est libre.
   par : un nombre de coups qui suffit (trouvé par le solveur) ; il sert aux étoiles du niveau. */
export const SOKO_LEVELS = [
  { id: 'soko1', par: 3, title: 'Première caisse', goal: 'any', crates: { a: 1 },
    map: ['########', '#      #', '# @a  A#', '#      #', '########'] },
  { id: 'soko2', par: 6, title: 'Deux caisses', goal: 'any', crates: { a: 1, b: 2 },
    map: ['########', '#   A  #', '# a    #', '#  b   #', '#@   B #', '#      #', '########'] },
  { id: 'soko3', par: 13, title: 'Le passage étroit', goal: 'any', crates: { a: 1, b: 2 },
    map: ['#########', '#   #   #', '# a   A #', '#   #   #', '#@b #  B#', '#       #', '#########'] },
  { id: 'prod1', par: 7, title: 'Produit 24, somme 10', goal: 'sumprod', prod: 24, sum: 10, crates: { a: 8, b: 6, c: 3, d: 4 },
    map: ['##########', '#        #', '# a b    #', '#      A #', '# c d  B #', '#@       #', '##########'] },
  { id: 'prod2', par: 14, title: 'Produit 36, somme 13', goal: 'sumprod', prod: 36, sum: 13, crates: { a: 9, b: 12, c: 6, d: 4, e: 3 },
    map: ['###########', '#         #', '# a b c   #', '#       A #', '#       B #', '# d e     #', '#@        #', '###########'] },
  { id: 'prod3', par: 15, title: 'Produit 40, somme 13', goal: 'sumprod', prod: 40, sum: 13, crates: { a: 10, b: 5, c: 4, d: 8, e: 20 },
    map: ['###########', '#    #    #', '# a     A #', '# b  #    #', '# c     B #', '# d  #    #', '#@e       #', '###########'] },
  { id: 'egal1', par: 10, title: 'Les égalités à trous', goal: 'equal', crates: { a: 6, b: 7, c: 9, d: 8 },
    pads: { A: { label: '8 + ? = 15', v: 7 }, B: { label: '3 × ? = 27', v: 9 } },
    map: ['##########', '#        #', '# a b    #', '#      A #', '# c d  B #', '#@       #', '##########'] },
  { id: 'egal2', par: 15, title: 'Compléments à 100', goal: 'equal', crates: { a: 45, b: 35, c: 18, d: 42 },
    pads: { A: { label: '65 + ? = 100', v: 35 }, B: { label: '? − 12 = 30', v: 42 } },
    map: ['###########', '#    #    #', '# a     A #', '# b  #    #', '# c     B #', '# d  #    #', '#@        #', '###########'] },
  { id: 'dur1', par: 5, title: 'Dans le bon ordre', goal: 'any', crates: { a: 1, b: 2 },
    map: ['#######', '#A    #', '# ab  #', '#  @ B#', '#######'] },
  { id: 'dur2', par: 8, title: 'Le recoin', goal: 'any', crates: { a: 1, b: 2 },
    map: ['########', '#   #  #', '# a   A#', '## b#  #', '#  @  B#', '########'] },
  { id: 'dur3', par: 8, title: 'Trois caisses', goal: 'any', crates: { a: 1, b: 2, c: 3 },
    map: ['#########', '#A  #   #', '# a   b #', '#  #c#  #', '#   @ CB#', '#########'] },
  { id: 'prod4', par: 9, title: 'Produit 48, somme 14', goal: 'sumprod', prod: 48, sum: 14, crates: { a: 12, b: 6, c: 4, d: 8, e: 3 },
    map: ['##########', '#   #    #', '# a b  A #', '#   #    #', '# c d    #', '#  e#  B #', '#@       #', '##########'] },
  { id: 'double1', par: 14, title: 'La dalle qui double', goal: 'equal', crates: { a: 6, b: 10 },
    pads: { A: { label: '3 × 4 = ?', v: 12 }, B: { label: '? ÷ 2 = 10', v: 20 } },
    map: ['#########', '#       #', '# a *  A#', '#       #', '# b    B#', '#@      #', '#########'] },
  { id: 'maze1', title: 'Le labyrinthe des priorités', goal: 'exit', crates: {},
    ...makeMaze([{ q: '3 + 4 × 2', good: 11, bad: 14, side: 'L' }, { q: '20 − 2 × 5', good: 10, bad: 90, side: 'R' }, { q: '(2 + 3) × 4', good: 20, bad: 14, side: 'R' }, { q: '18 ÷ 3 + 3', good: 9, bad: 3, side: 'L' }]) }
];

/* Labyrinthe à carrefours : à chaque carrefour une pancarte pose un calcul, et deux couloirs portent chacun un résultat.
   Le bon couloir (side : 'L' gauche ou 'R' droite) rejoint le carrefour suivant ; l'autre est une impasse (dead). */
function makeMaze(spec) {
  const rows = ['#######', '###@###'], signs = [], dead = [];
  spec.forEach((j, i) => {
    const r = 2 + 4 * i, L = j.side === 'L';
    rows.push('#     #', '# ### #', L ? '#   ###' : '###   #', i === spec.length - 1 ? '###X###' : '### ###');
    signs.push({ c: 3, r, text: `${j.q} = ?` }, { c: 1, r: r + 1, text: String(L ? j.good : j.bad) }, { c: 5, r: r + 1, text: String(L ? j.bad : j.good) });
    dead.push({ c: L ? 5 : 1, r: r + 1 });
  });
  rows.push('#######');
  return { map: rows.reverse(), signs, dead };
}

/* Lecture d'un niveau : cases (c ; r) comptées depuis le coin bas-gauche */
export function parseLevel(L) {
  const H = L.map.length, Wd = Math.max(...L.map.map(r => r.length)), walls = new Set(), doubles = new Set(), crates = [], pads = []; let start = [1, 1], exit = null;
  L.map.forEach((row, t) => {
    const r = H - 1 - t;
    for (let c = 0; c < Wd; c++) {
      const ch = row[c] || '#';
      if (ch === '#') walls.add(c + ',' + r);
      else if (ch === '@') start = [c, r];
      else if (ch === '*') doubles.add(c + ',' + r);
      else if (ch === 'X') exit = [c, r];
      else if (ch >= 'a' && ch <= 'z') crates.push({ k: ch, v: L.crates[ch], c, r });
      else if (ch >= 'A' && ch <= 'Z') pads.push({ k: ch, c, r, ...((L.pads || {})[ch] || {}) });
    }
  });
  return { W: Wd, H, walls, doubles, crates, pads, start, exit };
}

/* Le but est-il atteint ? crates : [{ v, c, r }], pads : [{ c, r, v? }] */
export function sokoWon(L, crates, pads) {
  const on = pads.map(p => crates.find(k => k.c === p.c && k.r === p.r));
  if (on.some(k => !k)) return false;
  if (L.goal === 'sumprod') return on.reduce((a, k) => a + k.v, 0) === L.sum && on.reduce((a, k) => a * k.v, 1) === L.prod;
  if (L.goal === 'equal') return on.every((k, i) => k.v === pads[i].v);
  return true;
}

/* Cherche une solution : recherche guidée (A* pondéré) sur les poussées ; l'estimation est la distance qui sépare les caisses utiles
   de leurs dalles, pour la meilleure façon de les attribuer. Renvoie la liste des poussées [{ i: caisse, dc, dr }], ou null. */
export function solveSoko(L, maxStates = 200000) {
  const P = parseLevel(L), Wd = P.W, id = (c, r) => c + r * Wd, wall = (c, r) => c < 0 || r < 0 || c >= Wd || r >= P.H || P.walls.has(c + ',' + r);
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]], n = P.crates.length;
  /* toutes les attributions « une caisse par dalle » qui satisfont le but */
  const plans = [];
  (function pick(k, used) {
    if (k === P.pads.length) { if (sokoWon(L, used.map((i, j) => ({ v: P.crates[i].v, c: P.pads[j].c, r: P.pads[j].r })), P.pads)) plans.push(used.slice()); return; }
    for (let i = 0; i < n; i++) if (!used.includes(i)) { used.push(i); pick(k + 1, used); used.pop(); }
  })(0, []);
  if (!plans.length && !P.doubles.size) return null;
  const xy = p => [p % Wd, (p - p % Wd) / Wd], twice = P.doubles.size > 0;
  /* avec une dalle « × 2 », les nombres changent en route : on ne peut plus estimer la distance, on cherche sans guide */
  const heur = (pos, vals) => (twice ? (sokoWon(L, pos.map((p, i) => ({ v: vals[i], c: xy(p)[0], r: xy(p)[1] })), P.pads) ? 0 : 1)
    : Math.min(...plans.map(pl => pl.reduce((a, i, j) => a + Math.abs(xy(pos[i])[0] - P.pads[j].c) + Math.abs(xy(pos[i])[1] - P.pads[j].r), 0))));
  const reach = (pos, from) => {   /* cases que le détective atteint sans pousser */
    const occ = new Set(pos), seen = new Set([from]), todo = [from];
    while (todo.length) { const p = todo.pop(), c = p % Wd, r = (p - c) / Wd; for (const [dc, dr] of DIRS) { const q = id(c + dc, r + dr); if (!wall(c + dc, r + dr) && !occ.has(q) && !seen.has(q)) { seen.add(q); todo.push(q); } } }
    return seen;
  };
  const key = (pos, region, vals) => pos.join(',') + '|' + Math.min(...region) + '|' + vals.join(',');
  const start = { pos: P.crates.map(k => id(k.c, k.r)), vals: P.crates.map(k => k.v), pl: id(...P.start), prev: null, mv: null, g: 0 };
  const seen = new Set([key(start.pos, reach(start.pos, start.pl), start.vals)]), buckets = [];
  const put = s => { const f = s.g + 3 * heur(s.pos, s.vals); (buckets[f] || (buckets[f] = [])).push(s); };
  put(start);
  while (seen.size < maxStates) {
    const b = buckets.find(q => q && q.length); if (!b) return null;
    const s = b.pop();
    if (heur(s.pos, s.vals) === 0) { const out = []; for (let m = s; m.mv; m = m.prev) out.unshift(m.mv); return out; }
    const region = reach(s.pos, s.pl);
    s.pos.forEach((p, i) => {
      const c = p % Wd, r = (p - c) / Wd;
      for (const [dc, dr] of DIRS) {
        if (wall(c + dc, r + dr) || s.pos.includes(id(c + dc, r + dr)) || !region.has(id(c - dc, r - dr))) continue;
        const pos = s.pos.slice(), vals = s.vals.slice(); pos[i] = id(c + dc, r + dr); if (P.doubles.has((c + dc) + ',' + (r + dr))) vals[i] *= 2;
        const k = key(pos, reach(pos, p), vals); if (seen.has(k)) continue;
        seen.add(k); put({ pos, vals, pl: p, prev: s, mv: { i, dc, dr }, g: s.g + 1 });
      }
    });
  }
  return null;
}
