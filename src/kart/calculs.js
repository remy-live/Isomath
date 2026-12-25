/* Les calculs des portes : un par porte, trois réponses, une seule juste. Les deux autres sont de vraies erreurs d'élèves (l'ordre des opérations, un signe, la case d'à côté dans la table…).
   Une sorte de calcul rend { t : l'énoncé, v : la réponse, faux : [des erreurs probables], dit : l'égalité à retenir }. */
const M = '−', fr = n => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', M), PUISS = { 2: '²', 3: '³', 4: '⁴' };
const egal = (t, v, ...faux) => ({ t: `${t} = ?`, v, faux, dit: `${t} = ${fr(v)}` });   /* « 7 × 8 = ? » */
const dire = (t, v, ...faux) => ({ t, v, faux, dit: `${t.slice(0, -2)} : ${fr(v)}` });   /* « La moitié de 86 ? » */
const trou = (g, d, v, ...faux) => ({ t: `${g}?${d}`, v, faux, dit: `${g}${fr(v)}${d}` });   /* « 7 × ? = 56 » */

const SORTES = {
  tables: [
    r => { const a = r(3, 9), b = r(3, 9); return egal(`${a} × ${b}`, a * b, a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b); },
    r => { const a = r(3, 9), b = r(3, 9); return egal(`${a} × ${b}`, a * b, a * (b + 1), a * (b - 1), a * b + 2, a * b - 2); },
    r => { const a = r(3, 9), b = r(3, 9); return trou(`${a} × `, ` = ${a * b}`, b, b + 1, b - 1, b + 2); },
    r => { const a = r(3, 9), b = r(3, 9); return egal(`${a * b} ÷ ${a}`, b, b + 1, b - 1, b - 2); }],
  '6e': [
    r => { const a = r(12, 98) / 10 + (r(0, 1) ? 0 : 0.05), k = r(0, 1) ? 10 : 100; return egal(`${fr(a)} × ${k}`, a * k, a * k * 10, a * k / 10, a + k); },
    r => { const a = r(13, 97); return egal(`${a} ÷ 10`, a / 10, a * 10, a / 100, a - 10); },
    r => { const a = r(12, 88); return egal(`100 ${M} ${a}`, 100 - a, 110 - a, 90 - a, 100 - a + 1); },
    r => { const a = r(17, 49); return dire(`Le double de ${a} ?`, 2 * a, 2 * a - 10, 2 * a + 2, a + 2); },
    r => { const a = r(16, 49); return dire(`La moitié de ${2 * a} ?`, a, a - 5, a + 10, a + 1); },
    r => { const a = r(3, 15); return dire(`Le quart de ${4 * a} ?`, a, 2 * a, a + 1, 4 * a - 4); },
    r => { const a = r(3, 9) + 0.5, b = r(1, 5) * 2; return egal(`${b} × ${fr(a)}`, a * b, a + b, Math.floor(a) * b, a * b + 5); },
    r => { const h = r(1, 3), m = r(1, 5) * 10; return { t: `${h} h ${m} min = ? min`, v: h * 60 + m, faux: [h * 100 + m, h * 60 + m + 10, h * 60 - m], dit: `${h} h ${m} min = ${h * 60 + m} min` }; },
    r => { const a = r(18, 69), b = r(14, 29); return egal(`${a} + ${b}`, a + b, a + b - 10, a + b + 1, a + b + 10); },
    r => { const a = r(6, 9), b = r(6, 9); return egal(`${a} × ${b}`, a * b, a * (b + 1), a * (b - 1), (a + 1) * b); }],
  '5e': [
    r => { const a = r(2, 9), b = r(2, 9), c = r(3, 6); return egal(`${a} + ${b} × ${c}`, a + b * c, (a + b) * c, a + b + c, a * b + c); },
    r => { const c = r(2, 5), q = r(2, 6), a = r(q + 2, 20); return egal(`${a} ${M} ${q * c} ÷ ${c}`, a - q, (a - q * c) / c, a + q, q); },
    r => { const a = r(2, 6), b = r(2, 6), c = r(3, 7); return egal(`(${a} + ${b}) × ${c}`, (a + b) * c, a + b * c, a * c + b, a + b + c); },
    r => { const a = r(2, 12), b = r(1, 12); return egal(`${M}${a} + ${b}`, b - a, -a - b, a - b || 2 * a, a + b); },
    r => { const a = r(1, 8), b = a + r(1, 8); return egal(`${a} ${M} ${b}`, a - b, b - a, -a - b, a + b); },
    r => { const a = r(1, 9), b = r(1, 9); return egal(`${M}${a} ${M} ${b}`, -a - b, b - a || a + b, a - b || a + b, a + b); },
    r => { const a = r(1, 9), b = r(1, 9); return egal(`${a} ${M} (${M}${b})`, a + b, a - b || -a - b, -a - b, b - a || 2 * a); },
    r => { const p = [10, 20, 25, 50][r(0, 3)], n = r(2, 9) * 20; return dire(`${p} % de ${n} ?`, n * p / 100, n / p, n - p, n * p / 100 * 2); },
    r => { const [a, b] = [[3, 4], [2, 3], [2, 5], [3, 5]][r(0, 3)], n = r(2, 9); return dire(`${a}/${b} de ${n * b} ?`, a * n, n, (a + 1) * n, (b - a) * n); }],
  '4e': [
    r => { const a = r(2, 9), b = r(2, 9); return egal(`(${M}${a}) × ${b}`, -a * b, a * b, b - a || -a - b, -a - b); },
    r => { const a = r(2, 9), b = r(2, 9); return egal(`(${M}${a}) × (${M}${b})`, a * b, -a * b, -a - b, a + b); },
    r => { const a = r(2, 9), b = r(2, 9); return egal(`(${M}${a * b}) ÷ ${a}`, -b, b, -a * b + a, -b - 1); },
    r => { const a = r(3, 12); return egal(`${a}²`, a * a, 2 * a, a * a + a, a + 2); },
    r => { const a = r(2, 5), e = a === 2 ? r(3, 4) : 3; return egal(`${a}${PUISS[e]}`, a ** e, a * e, a + e, a ** (e - 1)); },
    r => { const e = r(2, 3); return egal(`10${PUISS[e]}`, 10 ** e, 10 * e, 10 ** (e - 1), 10 + e); },
    r => { const a = r(2, 6), x = r(2, 9), b = r(1, 9); return dire(`${a}x + ${b}, avec x = ${x} ?`, a * x + b, a * 10 + x + b, a * (x + b), a + x + b); },
    r => { const a = r(2, 9), x = r(2, 9); return trouve(`${a}x = ${a * x}`, x, a * x - a, a * x * a, x + a); },
    r => { const x = -r(1, 9), a = r(1, 9) - x; return trouve(`x + ${a} = ${fr(x + a)}`, x, -x, x + 2 * a, x - 1); },
    r => { const a = r(3, 12); return egal(`√${a * a}`, a, a * a / 2, 2 * a, a + 1); },
    r => { const p = [5, 15, 20, 30][r(0, 3)], n = r(2, 9) * 20; return dire(`${p} % de ${n} ?`, n * p / 100, n - p, n / 10, n * p / 100 + p); }],
  '3e': [
    r => { const a = r(2, 6), b = r(1, 9), x = r(2, 8); return dire(`f(x) = ${a}x ${M} ${b}. f(${x}) ?`, a * x - b, a * (x - b), a * x + b, a + x - b); },
    r => { const a = r(3, 9); return dire(`x², avec x = ${M}${a} ?`, a * a, -a * a, -2 * a, 2 * a); },
    r => { const a = r(2, 6), x = r(2, 9), b = r(1, 9); return trouve(`${a}x + ${b} = ${a * x + b}`, x, a * x, x + b, a * x + b - a); },
    r => { const a = r(1, 5), x = r(1, 5); return dire(`(x + ${a})², avec x = ${x} ?`, (x + a) ** 2, x * x + a * a, 2 * (x + a), x * x + a); },
    r => { const g = r(2, 9), [a, b] = [[2, 3], [3, 4], [3, 5], [4, 5]][r(0, 3)]; return dire(`PGCD de ${g * a} et ${g * b} ?`, g, g * a * b, 1, 2 * g, a); },
    r => { const p = [10, 20, 25, 50][r(0, 3)], n = r(2, 9) * 20; return dire(`${n} €, moins ${p} %. Prix en euros ?`, n - n * p / 100, n - p, n * p / 100, n + n * p / 100); },
    r => { const a = r(2, 9), b = r(1, 9); return trouve(`(x ${M} ${a})(x + ${b}) = 0, x positif`, a, b, -a, a + b); },
    r => { const e = r(1, 2); return egal(`10⁻${['¹', '²'][e - 1]}`, 10 ** -e, -(10 ** e), -10 * e, 10 ** e); },
    r => { const a = r(2, 5), e = a === 2 ? r(3, 4) : 3; return egal(`(${M}${a})${PUISS[e]}`, (-a) ** e, -((-a) ** e), -a * e, a * e); },
    r => { const a = r(2, 12); return egal(`√${a * a}`, a, a * a / 2, 2 * a, a + 1); },
    r => { const a = r(2, 6), b = r(2, 5), x = r(2, 5); return dire(`${a}x² + ${b}, avec x = ${x} ?`, a * x * x + b, (a * x) ** 2 + b, a * 2 * x + b, a * (x * x + b)); }]
};
function trouve(t, v, ...faux) { return { t: `${t}. x = ?`, v, faux, dit: `${t} : x = ${fr(v)}` }; }

export const NIVEAUX = [['tables', 'Tables'], ['6e', '6e'], ['5e', '5e'], ['4e', '4e'], ['3e', '3e']];
const court = v => fr(v).length <= 5;

/* Un calcul du niveau demandé ; deja : les énoncés déjà posés dans la course. choix : trois réponses, dans l'ordre des files (gauche, milieu, droite) ; ok : la file de la bonne. */
export function tirerCalcul(niveau, rnd, deja = new Set()) {
  const r = (a, b) => a + Math.floor(rnd() * (b - a + 1)), L = SORTES[niveau] || SORTES.tables;
  for (let k = 0; ; k++) {
    const q = L[r(0, L.length - 1)](r); if (!court(q.v) || (deja.has(q.t) && k < 60)) continue;
    const enfant = niveau === 'tables' || niveau === '6e', bon = v => Number.isFinite(v) && court(v) && fr(v) !== fr(q.v) && (!enfant || v > 0);
    const faux = []; for (const v of [...q.faux, q.v + 1, q.v + 10, q.v + 2, q.v - 1]) if (faux.length < 2 && bon(v) && !faux.some(f => fr(f) === fr(v))) faux.push(v);
    const ok = r(0, 2), autres = r(0, 1) ? faux : faux.slice().reverse(), choix = [0, 1, 2].map(i => fr(i === ok ? q.v : autres.shift()));
    deja.add(q.t); return { t: q.t, dit: q.dit, v: q.v, choix, ok };
  }
}
