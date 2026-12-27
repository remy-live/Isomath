/* Les calculs des portes : un par porte, trois à cinq réponses, une seule juste. On les lit en roulant : ils sont courts, et se font de tête en une ou deux étapes (ni équation, ni calcul littéral).
   Les mauvaises réponses sont d'abord de vraies erreurs d'élèves (l'ordre des opérations, un signe, la case d'à côté dans la table…).
   Une sorte de calcul rend { t : l'énoncé, v : la réponse, faux : [des erreurs probables], dit : l'égalité à retenir, aide : comment on trouve } ; l'aide sert à la révision, à l'arrivée (ui/kart-panel.js). */
const M = '−', fr = n => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', M), par = n => (n < 0 ? `(${fr(n)})` : fr(n)), PUISS = { 2: '²', 3: '³', 4: '⁴' };
const egal = (t, v, aide, ...faux) => ({ t: `${t} = ?`, v, faux, dit: `${t} = ${fr(v)}`, aide });   /* « 7 × 8 = ? » */
const dire = (t, v, aide, ...faux) => ({ t: `${t} ?`, v, faux, dit: `${t} : ${fr(v)}`, aide });   /* « La moitié de 86 ? » */

/* ---------- comment on trouve ---------- */
/* une table : on part d'un produit qu'on connaît déjà */
const TABLES = {
  9: b => `10 × ${b} = ${10 * b}. On enlève ${b} : ${9 * b}.`, 5: b => `10 × ${b} = ${10 * b}. La moitié : ${5 * b}.`, 4: b => `Le double de ${b} : ${2 * b}. Encore le double : ${4 * b}.`, 3: b => `Le double de ${b} : ${2 * b}. Encore ${b} : ${3 * b}.`,
  6: b => `5 × ${b} = ${5 * b}. Encore ${b} : ${6 * b}.`, 8: b => `On double trois fois : ${2 * b}, ${4 * b}, ${8 * b}.`, 7: b => `5 × ${b} = ${5 * b}, et 2 × ${b} = ${2 * b}. En tout : ${7 * b}.`, 2: b => `Le double de ${b} : ${2 * b}.`
};
const table = (a, b) => { const k = [2, 9, 5, 4, 3, 6, 8, 7].find(n => n === a || n === b); return k ? TABLES[k](k === a ? b : a) : `${a} × ${b} = ${a * b}.`; };
const PART = { 50: 'la moitié', 25: 'le quart', 10: 'le dixième' };
function pourcent(p, n) {
  const v = p * n / 100, d = n / 10; if (PART[p]) return `${p} %, c'est ${PART[p]}. ${PART[p][0].toUpperCase() + PART[p].slice(1)} de ${n} : ${fr(v)}.`;
  if (p === 5) return `10 % de ${n} : ${fr(d)}. 5 %, c'est la moitié : ${fr(v)}.`; if (p === 15) return `10 % : ${fr(d)}. 5 % : ${fr(d / 2)}. En tout : ${fr(v)}.`; if (p === 75) return `Le quart de ${n} : ${fr(n / 4)}. Trois quarts : 3 × ${fr(n / 4)} = ${fr(v)}.`;
  return `10 % de ${n} : ${fr(d)}. ${p} %, c'est ${p / 10} fois plus : ${fr(v)}.`;
}
const signes = (a, b) => `${a < 0 && b < 0 ? 'Deux signes − : le résultat est positif.' : 'Un seul signe − : le résultat est négatif.'} ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a * b)}.`;
const fois = (a, e) => `${Array(e).fill(par(a)).join(' × ')} = ${fr(a ** e)}`;

const parTable = r => { const a = r(3, 9), b = r(3, 9); return egal(`${a} × ${b}`, a * b, table(a, b), a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b); };
const partage = r => { const a = r(3, 9), b = r(3, 9); return egal(`${a * b} ÷ ${a}`, b, `Combien de fois ${a} dans ${a * b} ? ${a} × ${b} = ${a * b}.`, b + 1, b - 1, b - 2); };
const parPourcent = L => r => { const p = L[r(0, L.length - 1)], n = r(2, 9) * 20; return dire(`${p} % de ${n}`, n * p / 100, pourcent(p, n), n - p, n / 10, n * p / 100 + 10, n * p / 50); };
const racine = r => { const a = r(3, 12); return egal(`√${a * a}`, a, `Quel nombre, multiplié par lui-même, donne ${a * a} ? ${a} × ${a} = ${a * a}.`, a * a / 2, 2 * a, a + 1); };

const SORTES = {
  tables: [parTable, r => { const a = r(3, 9), b = r(3, 9); return egal(`${a} × ${b}`, a * b, table(a, b), a * (b + 1), a * (b - 1), a * b + 2, a * b - 2); }, partage],
  '6e': [
    r => { const a = r(12, 98) / 10 + (r(0, 1) ? 0 : 0.05), k = r(0, 1) ? 10 : 100; return egal(`${fr(a)} × ${k}`, a * k, k === 10 ? 'Dix fois plus grand : les unités deviennent des dizaines.' : 'Cent fois plus grand : les unités deviennent des centaines.', a * k * 10, a * k / 10, a + k); },
    r => { const a = r(13, 97); return egal(`${a} ÷ 10`, a / 10, 'Dix fois plus petit : les dizaines deviennent des unités, et les unités des dixièmes.', a * 10, a / 100, a - 10); },
    r => { const a = r(12, 88), d = Math.ceil(a / 10) * 10; return egal(`100 ${M} ${a}`, 100 - a, d === a ? `10 dizaines moins ${a / 10} dizaines.` : `De ${a} à ${d} : ${d - a}. De ${d} à 100 : ${100 - d}. En tout : ${100 - a}.`, 110 - a, 90 - a, 100 - a + 1); },
    r => { const a = r(17, 49), u = a % 10; return dire(`Le double de ${a}`, 2 * a, u ? `Le double de ${a - u} : ${2 * (a - u)}. Le double de ${u} : ${2 * u}. En tout : ${2 * a}.` : `${a} + ${a} = ${2 * a}.`, 2 * a - 10, 2 * a + 2, a + 2); },
    r => { const a = r(16, 49), n = 2 * a, g = Math.floor(n / 20) * 20, q = n - g; return dire(`La moitié de ${n}`, a, q ? `La moitié de ${g} : ${g / 2}. La moitié de ${q} : ${q / 2}. En tout : ${a}.` : `${a} + ${a} = ${n}.`, a - 5, a + 10, a + 1); },
    r => { const a = r(3, 15); return dire(`Le quart de ${4 * a}`, a, `La moitié de la moitié. La moitié de ${4 * a} : ${2 * a}. La moitié de ${2 * a} : ${a}.`, 2 * a, a + 1, 4 * a - 4); },
    r => { const e = r(3, 9), b = r(1, 5) * 2; return egal(`${b} × ${e},5`, b * e + b / 2, `${b} × ${e} = ${b * e}. ${b} fois 0,5, c'est la moitié de ${b} : ${b / 2}. En tout : ${b * e + b / 2}.`, b + e + 0.5, b * e, b * e + 5, b * e + b); },
    r => { const h = r(1, 3), m = r(1, 5) * 10, v = h * 60 + m; return { t: `${h} h ${m} = ? min`, v, faux: [h * 100 + m, v + 10, v - 2 * m], dit: `${h} h ${m} = ${v} min`, aide: `1 h, c'est 60 min. ${h > 1 ? `${h} h : ${h * 60} min. ` : ''}Et ${m} : ${v} min.` }; },
    r => { const a = r(18, 69), b = r(14, 29), d = b - b % 10; return egal(`${a} + ${b}`, a + b, b % 10 ? `${a} + ${d} = ${a + d}. Encore ${b % 10} : ${a + b}.` : `On ajoute ${d / 10} dizaines : ${a + b}.`, a + b - 10, a + b + 1, a + b + 10); },
    r => { const a = r(6, 9), b = r(6, 9); return egal(`${a} × ${b}`, a * b, table(a, b), a * (b + 1), a * (b - 1), (a + 1) * b); }],
  '5e': [
    r => { const a = r(2, 9), b = r(2, 9), c = r(3, 6); return egal(`${a} + ${b} × ${c}`, a + b * c, `La multiplication d'abord : ${b} × ${c} = ${b * c}. Puis ${a} + ${b * c} = ${a + b * c}.`, (a + b) * c, a + b + c, a * b + c); },
    r => { const c = r(2, 5), q = r(2, 6), a = r(q + 2, 20); return egal(`${a} ${M} ${q * c} ÷ ${c}`, a - q, `La division d'abord : ${q * c} ÷ ${c} = ${q}. Puis ${a} ${M} ${q} = ${a - q}.`, (a - q * c) / c, a + q, q); },
    r => { const a = r(2, 6), b = r(2, 6), c = r(3, 7); return egal(`(${a} + ${b}) × ${c}`, (a + b) * c, `Les parenthèses d'abord : ${a} + ${b} = ${a + b}. Puis ${a + b} × ${c} = ${(a + b) * c}.`, a + b * c, a * c + b, a + b + c); },
    r => { const a = r(2, 12), b = r(1, 12); return egal(`${M}${a} + ${b}`, b - a, `On part de ${M}${a}, et l'on monte de ${b} : on arrive à ${fr(b - a)}.`, -a - b, a - b || 2 * a, a + b); },
    r => { const a = r(1, 8), b = a + r(1, 8); return egal(`${a} ${M} ${b}`, a - b, `On part de ${a}, et l'on descend de ${b}. On passe sous 0 : ${fr(a - b)}.`, b - a, -a - b, a + b); },
    r => { const a = r(1, 9), b = r(1, 9); return egal(`${M}${a} ${M} ${b}`, -a - b, `On part de ${M}${a}, et l'on descend encore de ${b} : ${fr(-a - b)}.`, b - a || a + b, a - b || a + b, a + b); },
    r => { const a = r(1, 9), b = r(1, 9); return egal(`${a} ${M} (${M}${b})`, a + b, `Soustraire ${M}${b}, c'est ajouter ${b} : ${a} + ${b} = ${a + b}.`, a - b || -a - b, -a - b, b - a || 2 * a); },
    parPourcent([10, 20, 25, 50]),
    r => { const [a, b] = [[3, 4], [2, 3], [2, 5], [3, 5]][r(0, 3)], n = r(2, 9); return dire(`${a}/${b} de ${n * b}`, a * n, `On partage en ${b} : ${n * b} ÷ ${b} = ${n}. On en prend ${a} : ${a} × ${n} = ${a * n}.`, n, (a + 1) * n, (b - a) * n); }],
  '4e': [
    r => { const a = r(2, 9), b = r(2, 9); return egal(`(${M}${a}) × ${b}`, -a * b, signes(-a, b), a * b, b - a || -a - b, -a - b); },
    r => { const a = r(2, 9), b = r(2, 9); return egal(`(${M}${a}) × (${M}${b})`, a * b, signes(-a, -b), -a * b, -a - b, a + b); },
    r => { const a = r(2, 9), b = r(2, 9); return egal(`(${M}${a * b}) ÷ ${a}`, -b, `Un seul signe ${M} : le résultat est négatif. ${a * b} ÷ ${a} = ${b}.`, b, -a * b + a, -b - 1); },
    r => { const a = r(2, 6), b = r(2, 6), c = r(1, 9); return egal(`${M}${a} × ${b} + ${c}`, c - a * b, `La multiplication d'abord : ${M}${a} × ${b} = ${M}${a * b}. Puis ${M}${a * b} + ${c} = ${fr(c - a * b)}.`, a * b + c, -a * (b + c), -a * b - c); },
    r => { const a = r(3, 12); return egal(`${a}²`, a * a, `${a} au carré : ${fois(a, 2)}.`, 2 * a, a * a + a, a + 2); },
    r => { const a = r(2, 5), e = a === 2 ? r(3, 4) : 3; return egal(`${a}${PUISS[e]}`, a ** e, `${fois(a, e)}.`, a * e, a + e, a ** (e - 1)); },
    r => { const e = r(2, 3); return egal(`10${PUISS[e]}`, 10 ** e, `Un 1 suivi de ${e} zéros.`, 10 * e, 10 ** (e - 1), 10 + e); },
    r => { const a = r(3, 18) * 2; return egal(`0,5 × ${a}`, a / 2, `0,5, c'est la moitié. La moitié de ${a} : ${a / 2}.`, 5 * a, a / 2 + 1, 2 * a, a / 20); },
    racine, parPourcent([5, 15, 20, 30])],
  '3e': [
    r => { const a = r(3, 9); return egal(`(${M}${a})²`, a * a, `${fois(-a, 2)}. Deux signes ${M} : c'est positif.`, -a * a, -2 * a, 2 * a); },
    r => { const a = r(3, 9); return egal(`${M}${a}²`, -a * a, `Le carré d'abord : ${a}² = ${a * a}. Puis le signe ${M} : ${M}${a * a}.`, a * a, -2 * a, 2 * a); },
    r => { const a = r(2, 5), e = a === 2 ? r(3, 4) : 3; return egal(`(${M}${a})${PUISS[e]}`, (-a) ** e, `${fois(-a, e)}. ${e === 4 ? `Quatre signes ${M} : positif.` : `Trois signes ${M} : négatif.`}`, -((-a) ** e), -a * e, a * e); },
    r => { const e = r(1, 2); return egal(`10⁻${['¹', '²'][e - 1]}`, 10 ** -e, `C'est 1 ÷ 10${e === 2 ? '², donc 1 ÷ 100' : ''} = ${fr(10 ** -e)}.`, -(10 ** e), -10 * e, 10 ** e); },
    r => { const a = r(2, 9), e = r(2, 3); return egal(`${a} × 10${PUISS[e]}`, a * 10 ** e, `10${PUISS[e]} = ${10 ** e}. Et ${a} × ${10 ** e} = ${a * 10 ** e}.`, a * 10 * e, a * 10 ** (e - 1), a * 10 ** e + 10); },
    r => { const a = r(12, 98); return egal(`${a} × 10⁻¹`, a / 10, `10⁻¹ = 0,1. Multiplier par 0,1, c'est diviser par 10 : ${fr(a / 10)}.`, a * 10, a / 100, -10 * a); },
    r => { const [a, b, c] = [[3, 4, 5], [6, 8, 10], [5, 12, 13]][r(0, 2)]; return egal(`√(${a * a} + ${b * b})`, c, `L'addition d'abord : ${a * a} + ${b * b} = ${c * c}. Et √${c * c} = ${c}.`, a + b, c * c, c + 1); },
    r => { const a = r(3, 9), b = r(2, a - 1); return egal(`${a}² ${M} ${b}²`, a * a - b * b, `${a}² = ${a * a}, et ${b}² = ${b * b}. ${a * a} ${M} ${b * b} = ${a * a - b * b}.`, (a - b) ** 2, 2 * (a - b), a * a + b * b); },
    racine, parPourcent([5, 15, 30, 75])]
};

export const NIVEAUX = [['tables', 'Tables'], ['6e', '6e'], ['5e', '5e'], ['4e', '4e'], ['3e', '3e']];
const court = v => fr(v).length <= 5;

/* Les mauvaises réponses d'un calcul, n au plus : les erreurs probables d'abord, puis des nombres voisins. Aucune ne s'écrit comme la bonne, ni comme une autre. */
function erreurs(q, faux, n) {
  const enfant = q.niveau === 'tables' || q.niveau === '6e', vu = new Set([fr(q.v)]), L = [], u = Number.isInteger(q.v) ? 1 : 0.1;
  for (const v of [...faux, q.v + u, q.v + 10 * u, q.v - u, q.v + 2 * u, q.v - 10 * u, q.v + 20 * u, q.v - 2 * u, q.v + 3 * u]) if (L.length < n && Number.isFinite(v) && court(v) && (!enfant || v > 0) && !vu.has(fr(v))) { vu.add(fr(v)); L.push(v); }
  return L;
}
/* un calcul et ses n réponses, dans un ordre tiré au hasard : celui des files, de gauche à droite ; ok : la place de la bonne */
export function melanger(q, rnd, n = q.choix.length) {
  const L = [q.v, ...erreurs(q, q.faux || [], n - 1)].map((v, i) => [rnd(), fr(v), i === 0]).sort((a, b) => a[0] - b[0]); return { ...q, choix: L.map(c => c[1]), ok: L.findIndex(c => c[2]) };
}
/* Un calcul du niveau demandé ; deja : les énoncés déjà posés dans la course ; revoir : des calculs ratés, à reposer (une fois sur deux, tant qu'il en reste) ; n : combien de réponses */
export function tirerCalcul(niveau, rnd, deja = new Set(), revoir = [], n = 4) {
  const r = (a, b) => a + Math.floor(rnd() * (b - a + 1)), L = SORTES[niveau] || SORTES.tables, encore = revoir.filter(q => !deja.has(q.t)); if (encore.length && rnd() < 0.5) { const q = encore[r(0, encore.length - 1)]; deja.add(q.t); return melanger(q, rnd, n); }
  for (let k = 0; ; k++) { const q = L[r(0, L.length - 1)](r); if (!court(q.v) || (deja.has(q.t) && k < 60)) continue; deja.add(q.t); return melanger({ ...q, niveau }, rnd, n); }
}
