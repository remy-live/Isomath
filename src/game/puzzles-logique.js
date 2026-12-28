/* Deux sortes d'énigmes des livres (game/puzzles.js) où l'on raisonne à partir d'indices écrits : le logigramme et le cadenas à code. Mêmes fonctions que les autres sortes.
   Un indice est [phrase, condition] : la condition est calculée, donc le solveur vérifie qu'il n'y a qu'une solution, et qu'aucun indice n'est de trop. */
import { plural, svg } from './puzzles-dessin.js';

const liste = (p, rates = []) => `<ol class="indices">${p.indices.map(([t], i) => `<li${rates.includes(i) ? ' class="rate"' : ''}>${t}</li>`).join('')}</ol>`;

/* ---------- le logigramme : gens, des prénoms ; cats, { sorte: [autant de valeurs que de gens] } (icones, { valeur: emoji }) ; la condition reçoit q :
   q('Léa', 'âge') rend la valeur de Léa, q.qui('la guitare') rend le prénom de qui l'a. unite : { sorte: 'ans' } ----------
   st.m[c][v][g] : la case (sorte c, valeur v, personne g) : 0 vide, 1 croix, 2 coche. */
const perms = n => (n ? perms(n - 1).flatMap(P => Array.from({ length: n }, (_, i) => [...P.slice(0, i), n - 1, ...P.slice(i)])) : [[]]);
const mondes = p => { const S = perms(p.gens.length); return Object.keys(p.cats).reduce((L, _) => L.flatMap(a => S.map(s => [...a, s])), [[]]); };   /* un monde : pour chaque sorte, la valeur (son rang) de chaque personne */
const lire = (p, a) => { const C = Object.keys(p.cats), q = (g, c) => p.cats[c][a[C.indexOf(c)][p.gens.indexOf(g)]]; q.qui = v => { const c = C.findIndex(k => p.cats[k].includes(v)); return p.gens[a[c].indexOf(p.cats[C[c]].indexOf(v))]; }; return q; };
const respecte = (p, a, i) => p.indices[i][1](lire(p, a));
const MONDES = new WeakMap(), possibles = p => { if (!MONDES.has(p)) MONDES.set(p, mondes(p).map(a => ({ a, ok: p.indices.map((_, i) => respecte(p, a, i)) }))); return MONDES.get(p); };
const solutions = p => possibles(p).filter(w => w.ok.every(Boolean)).map(w => w.a);
/* ce qu'une case montre : ce qu'on y a mis, ou une petite croix toute seule quand sa ligne ou sa colonne a déjà sa coche */
const montree = (st, c, v, g) => st.m[c][v][g] || (st.m[c][v].includes(2) || st.m[c].some(l => l[g] === 2) ? 3 : 0);
const casesDe = p => Object.values(p.cats).flatMap((V, c) => V.flatMap((_, v) => p.gens.map((__, g) => [c, v, g])));
/* l'aide : une case fausse s'il y en a une ; sinon une case que l'on peut remplir, avec le moins d'indices possible */
function aide(p, st) {
  const [S] = solutions(p), juste = ([c, v, g]) => (S[c][g] === v ? 2 : 1), cases = casesDe(p), faux = cases.find(k => st.m[k[0]][k[1]][k[2]] && st.m[k[0]][k[1]][k[2]] !== juste(k));
  if (faux) return { cas: faux, faux: true };
  const su = cases.filter(k => montree(st, ...k)), vides = cases.filter(k => !montree(st, ...k)), W = possibles(p).filter(w => su.every(k => (w.a[k[0]][k[2]] === k[1]) === (juste(k) === 2)));
  const cherche = L => { const R = W.filter(w => L.every(i => w.ok[i])); return vides.filter(([c, v, g]) => R.every(w => (w.a[c][g] === v) === (R[0].a[c][g] === v))).sort((a, b) => juste(b) - juste(a))[0]; }, I = p.indices.map((_, i) => i);
  for (const i of [null, ...I]) { const k = cherche(i === null ? [] : [i]); if (k) return { cas: k, avec: i === null ? [] : [i], mark: juste(k) }; }
  for (const i of I) for (const j of I) if (i < j) { const k = cherche([i, j]); if (k) return { cas: k, avec: [i, j], mark: juste(k) }; }
  const k = cherche(I); return k ? { cas: k, avec: I, mark: juste(k) } : null;
}
const CHEVEUX = ['#7c4a24', '#1f2937', '#e0a83a', '#b4532a'], HABITS = ['#e4572e', '#3b6fe0', '#2e9e5b', '#8b5cf6'];
const tete = (x, y, i) => `<rect x="${x - 13}" y="${y + 11}" width="26" height="9" rx="4" fill="${HABITS[i]}"/><rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="5" fill="#f6cfa6"/><path d="M${x - 12} ${y - 2}v-7q0-5 5-5h14q5 0 5 5v7h-3v-4h-18v4z" fill="${CHEVEUX[i]}"/><circle cx="${x - 4.5}" cy="${y + 2}" r="1.8" fill="#1f2937"/><circle cx="${x + 4.5}" cy="${y + 2}" r="1.8" fill="#1f2937"/><path d="M${x - 3.5} ${y + 6.5}q3.5 2.6 7 0" fill="none" stroke="#9a3412" stroke-width="1.5" stroke-linecap="round"/>`;
const nomDe = (p, c, v) => { const k = Object.keys(p.cats)[c], t = p.cats[k][v]; return `${t}${p.unite && p.unite[k] ? ` ${p.unite[k]}` : ''}`; };
const conclusion = (p, a) => p.gens.map((nom, j) => `${nom} : ${a.map((l, k) => nomDe(p, k, l[j])).join(', ')}`).join(' ; ') + '.';
const logigramme = {
  ask: (p, st) => `${p.histoire} Dans la grille, touche une case : une fois pour une croix (non), deux fois pour une coche (oui).${liste(p, st && st.rates)}`,
  hint: (p, st) => { const h = st && aide(p, st); if (!h) return 'Une coche met des croix sur toute sa ligne et toute sa colonne.'; if (h.faux) return 'La case qui clignote est fausse. Relis les indices, puis corrige-la.';
    const oui = h.mark === 2 ? 'une coche' : 'une croix'; return h.avec.length === p.indices.length ? `En réunissant tous les indices, la case qui clignote reçoit ${oui}.` : h.avec.length ? `Relis ${h.avec.length > 1 ? `les indices ${h.avec.map(i => i + 1).join(' et ')}` : `l'indice ${h.avec[0] + 1}`} : la case qui clignote reçoit ${oui}.` : `Regarde ce que tu as déjà trouvé : la case qui clignote reçoit ${oui}.`; },
  reponse: p => conclusion(p, solutions(p)[0]),
  /* une seule solution, et aucun indice inutile */
  sound: p => Object.values(p.cats).every(V => V.length === p.gens.length) && solutions(p).length === 1 && p.indices.every((_, i) => possibles(p).filter(w => w.ok.every((v, j) => v || j === i)).length > 1),
  start: p => ({ m: Object.values(p.cats).map(V => V.map(() => p.gens.map(() => 0))), rates: [] }),
  solve: p => { const [S] = solutions(p); return S ? S.flatMap((l, c) => l.flatMap((v, g) => [`c${c}.${v}.${g}`, `c${c}.${v}.${g}`])) : null; },
  tap(p, st, key) {
    const [c, v, g] = key.slice(1).split('.').map(Number), M = st.m[c]; st.bad = false; st.rates = [];
    if (M[v][g] === 1) { M[v].forEach((x, j) => { if (x === 2) M[v][j] = 0; }); M.forEach(l => { if (l[g] === 2) l[g] = 0; }); }   /* une nouvelle coche remplace celle de sa ligne et celle de sa colonne */
    M[v][g] = (M[v][g] + 1) % 3;
    const n = st.m.flat(2).filter(x => x === 2).length, N = p.gens.length * st.m.length; if (n < N) return n ? `${plural(n, 'coche')} sur ${N}.` : '';
    const a = st.m.map(L => p.gens.map((_, j) => L.findIndex(l => l[j] === 2))); st.rates = p.indices.map((_, i) => i).filter(i => !respecte(p, a, i));
    if (!st.rates.length) { st.done = true; return conclusion(p, a); }
    st.bad = true; return `L'indice ${st.rates[0] + 1} n'est pas respecté : relis-le.`;
  },
  svg(p, st) {
    const s = st || logigramme.start(p), C = Object.keys(p.cats), n = p.gens.length, L = 128, d = n > 3 ? 50 : 60, h = 37, T = 62, saut = 9, W = L + n * d + 8, H = T + C.length * (n * h + saut) + 2, h1 = s.hint && !s.done ? aide(p, s) : null, out = [];
    p.gens.forEach((nom, g) => { const x = L + g * d + d / 2; out.push(tete(x, 21, g), `<text x="${x}" y="56" text-anchor="middle" font-size="13" font-weight="800" fill="#1f2937">${nom}</text>`); });
    C.forEach((k, c) => { const y0 = T + c * (n * h + saut); p.cats[k].forEach((val, v) => {
      const y = y0 + v * h, ic = p.icones && p.icones[val]; out.push(`<rect x="4" y="${y + 1.5}" width="${L - 8}" height="${h - 3}" rx="7" fill="${c % 2 ? '#e0ecff' : '#ffeccc'}"/>${ic ? `<text x="20" y="${y + h / 2 + 6}" text-anchor="middle" font-size="17">${ic}</text>` : ''}<text x="${ic ? 35 : 13}" y="${y + h / 2 + 4.5}" font-size="13" font-weight="700" fill="#1f2937">${nomDe(p, c, v).replace(/^(le |la |les |l'|un |une )/, '')}</text>`);
      for (let g = 0; g < n; g++) {
        const x = L + g * d, m = montree(s, c, v, g), cx = x + d / 2, cy = y + h / 2, on = h1 && h1.cas[0] === c && h1.cas[1] === v && h1.cas[2] === g;
        out.push(`<g data-k="c${c}.${v}.${g}" class="cell"><rect x="${x + 1.5}" y="${y + 1.5}" width="${d - 3}" height="${h - 3}" rx="7" fill="${m === 2 ? '#bbf7d0' : '#fff'}" stroke="${on ? '#f97316' : '#94a3b8'}" stroke-width="${on ? 4 : 1.3}"${on ? ' class="clue"' : ''}/>${m === 2 ? `<path d="M${cx - 9} ${cy + 1}l6 7l12 -15" fill="none" stroke="#15803d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>` : m ? `<path d="M${cx - 6} ${cy - 6}l12 12m0 -12l-12 12" stroke="${m === 1 ? '#dc2626' : '#cbd5e1'}" stroke-width="${m === 1 ? 3.6 : 2.6}" stroke-linecap="round"/>` : ''}</g>`);
      } }); });
    return svg(W, H, `<g font-family="sans-serif">${out.join('')}</g>`);
  }
};

/* ---------- le cadenas à code : n molettes de 0 à 9 ; la condition d'un indice reçoit les chiffres, puis le nombre entier. essai(code, bien, mal) écrit l'indice d'un code essayé. ---------- */
const EN_LETTRES = ['aucun', 'un', 'deux', 'trois'];
export function essai(code, bien, mal) {
  const C = [...code].map(Number), dit = (n, quoi) => `${EN_LETTRES[n]} chiffre${n > 1 ? 's' : ''} ${n > 1 ? 'sont justes' : 'est juste'} ${quoi}`;
  const t = !bien && !mal ? 'aucun chiffre n\'est dans le code' : [bien ? dit(bien, 'et bien placé'.replace('placé', bien > 1 ? 'placés' : 'placé')) : '', mal ? (bien ? `${EN_LETTRES[mal]} autre${mal > 1 ? 's sont justes mais mal placés' : ' est juste mais mal placé'}` : dit(mal, `mais mal placé${mal > 1 ? 's' : ''}`)) : ''].filter(Boolean).join(', ');
  return [`<b class="code">${[...code].join(' ')}</b> ${t}.`, (...X) => { const D = X.slice(0, C.length), b = C.filter((v, i) => D[i] === v).length; return b === bien && C.filter(v => D.includes(v)).length - b === mal; }, !bien && !mal ? C : null];
}
const chiffres = (v, n) => String(v).padStart(n, '0').split('').map(Number), va = (p, v, i) => { const D = chiffres(v, p.n); return p.indices[i][1](...D, v); };
const CODES = new WeakMap(), codes = p => { if (!CODES.has(p)) CODES.set(p, Array.from({ length: 10 ** p.n }, (_, v) => p.indices.map((__, i) => va(p, v, i)))); return CODES.get(p); };
const ouvre = p => codes(p).map((ok, v) => (ok.every(Boolean) ? v : -1)).filter(v => v >= 0);
const cadenas = {
  ask: (p, st) => `Trouve le code à ${p.n} chiffres. Tourne les molettes, puis touche « Ouvrir ».${liste(p, st && st.rates)}`,
  hint(p, st) {
    const non = p.indices.findIndex(q => q[2]), C = chiffres(ouvre(p)[0], p.n), i = st ? C.findIndex((v, k) => v !== st.d[k]) : -1;
    if (st && st.n < 2) return non >= 0 ? `Commence par l'indice ${non + 1} : il élimine ${p.indices[non][2].join(', ').replace(/, (\d)$/, ' et $1')}.` : 'Cherche l\'indice qui laisse le moins de possibilités, et commence par lui.';
    return i < 0 ? 'Le code est le bon : touche « Ouvrir ».' : `La molette qui clignote doit montrer ${C[i]}.`;   /* après deux codes refusés, un chiffre à la fois */
  },
  reponse: p => chiffres(ouvre(p)[0], p.n).join(' '),
  sound: p => ouvre(p).length === 1 && p.indices.every((_, i) => codes(p).filter(ok => ok.every((v, j) => v || j === i)).length > 1),
  start: p => ({ d: Array(p.n).fill(0), n: 0, rates: [] }),
  solve: p => { const [v] = ouvre(p); return v === undefined ? null : [...chiffres(v, p.n).flatMap((c, i) => Array(c).fill(`h${i}`)), 'o']; },
  tap(p, st, k) {
    const i = +k.slice(1); st.bad = false; st.rates = [];
    if (k !== 'o') { st.d[i] = (st.d[i] + (k[0] === 'h' ? 1 : 9)) % 10; return ''; }
    const v = +st.d.join(''); st.rates = p.indices.map((_, j) => j).filter(j => !va(p, v, j)); st.n++; if (!st.rates.length) { st.done = true; return `Clac ! Le cadenas s'ouvre avec ${st.d.join(' ')}.`; }
    st.bad = true; return `${st.d.join(' ')} ne va pas avec l'indice ${st.rates[0] + 1}.`;
  },
  svg(p, st) {
    const s = st || cadenas.start(p), w = 66, W = p.n * w + 56, y0 = s.done ? 78 : 92, H = 330, out = [], C = s.hint && !s.done && s.n >= 2 ? chiffres(ouvre(p)[0], p.n) : null, clig = C ? C.findIndex((v, i) => v !== s.d[i]) : -1, m = W / 2;
    out.push(`<path d="M${m - 46} ${y0 + 14}v-32a46 46 0 0 1 92 0v${s.done ? 6 : 32}" fill="none" stroke="#94a3b8" stroke-width="17"/><path d="M${m - 46} ${y0 + 14}v-32a46 46 0 0 1 92 0v${s.done ? 6 : 32}" fill="none" stroke="#e2e8f0" stroke-width="5" transform="translate(-3 -2)"/><rect x="8" y="${y0}" width="${W - 16}" height="172" rx="24" fill="#d99a1c"/><rect x="8" y="${y0}" width="${W - 16}" height="164" rx="24" fill="#f5b82e"/><rect x="18" y="${y0 + 38}" width="${W - 36}" height="82" rx="14" fill="#7c4a03"/>`);
    for (let i = 0; i < p.n; i++) { const x = 28 + i * w, y = y0 + 42, on = i === clig;
      out.push(`<rect x="${x + 3}" y="${y}" width="${w - 6}" height="74" rx="9" fill="url(#gMolette)" stroke="${on ? '#f97316' : '#451a03'}" stroke-width="${on ? 5 : 1.5}"${on ? ' class="clue"' : ''}/><text x="${x + w / 2}" y="${y + 52}" text-anchor="middle" font-size="42" font-weight="800" fill="#1f2937">${s.d[i]}</text>`);
      if (!s.done) for (const [k, yy, sens] of [['h', y0 + 21, -1], ['b', y0 + 138, 1]]) out.push(`<g data-k="${k}${i}" class="cell"><rect x="${x}" y="${yy - 20}" width="${w}" height="40" fill="transparent"/><path d="M${x + w / 2 - 14} ${yy - 7 * sens}l14 ${14 * sens}l14 ${-14 * sens}z" fill="#7c4a03" stroke="#7c4a03" stroke-width="4" stroke-linejoin="round"/></g>`); }
    if (!s.done) out.push(`<g data-k="o" class="cell"><rect x="${m - 70}" y="${H - 48}" width="140" height="42" rx="21" fill="#15803d"/><text x="${m}" y="${H - 21}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">Ouvrir</text></g>`);
    return svg(W, H, `<defs><linearGradient id="gMolette" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8bfca"/><stop offset="0.3" stop-color="#fff"/><stop offset="0.7" stop-color="#fff"/><stop offset="1" stop-color="#aab2bf"/></linearGradient></defs><g font-family="sans-serif">${out.join('')}</g>`);
  }
};

export const LOGIQUES = { logigramme, cadenas };
