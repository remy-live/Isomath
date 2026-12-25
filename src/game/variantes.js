/* Quand on refait une enquête (game/reprise.js), les lieux sont les mêmes, mais on y arrive par d'autres calculs : sinon, on n'aurait plus qu'à se souvenir des nombres.
   On ne réécrit que ce que l'on sait refaire à coup sûr, dans la même famille et au même niveau : une ligne « Abscisse : … », un départ (« Pars du point… »), un point donné en clair,
   un milieu, un symétrique. Le reste (une durée, un graphique, un message codé) garde son énoncé.
   Chaque fabrique part du nombre à trouver : son calcul tombe juste par construction, et tests/scenarios/variantes.js le refait de son côté. */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
import { hashStr, mulberry32 } from '../core/util.js';
import { prog } from './save.js';
import { sentences } from '../ui/paint.js';

const M = '−', fr = n => String(Math.round(n * 1000) / 1000).replace('.', ',').replace('-', M), par = n => (n < 0 ? `(${fr(n)})` : fr(n)), pt = (x, y) => `(${fr(x)} ; ${fr(y)})`;
const NUM = '([−-]?\\d+(?:,\\d+)?)', PT = `\\(${NUM} ; ${NUM}\\)`, val = s => Number(s.replace('−', '-').replace(',', '.'));

/* ---------- les fabriques : du nombre v à un calcul t et à son coup de pouce h ; null quand v ne s'y prête pas ---------- */
const F = {
  somme(v, k) {
    if (v < 0) return F.relatif(v, k);
    if (v >= 3 && k(0, 1)) { const a = k(1, v - 1); return { t: `${a} + ${v - a}`, h: `pars de ${a} et ajoute ${v - a}.` }; }
    const b = k(2, 9); return { t: `${v + b} ${M} ${b}`, h: `pars de ${v + b} et enlève ${b}.` };
  },
  relatif(v, k) {
    const kind = k(0, 2);
    if (kind === 0) { const a = Math.abs(v) + k(1, 6); return { t: `${M}${a} + ${v + a}`, h: `pars de ${M}${a} et monte de ${v + a}.` }; }
    if (kind === 1) { const b = Math.max(v, 0) + k(1, 6), a = v - b; return { t: `${fr(a)} ${M} (${M}${b})`, h: `soustraire ${M}${b}, c'est ajouter ${b}.` }; }
    const a = k(0, 5), b = a - v; return b > 0 ? { t: `${a} ${M} ${b}`, h: `pars de ${a} et descends de ${b}.` } : null;
  },
  oppose: v => (v ? { t: `l'opposé de ${fr(-v)}`, h: 'le même nombre, avec l\'autre signe.' } : null),
  produit(v, k) {
    const ds = [2, 3, 4, 5].filter(d => v % d === 0 && v / d > 1); if (v > 0 && ds.length && k(0, 2)) { const d = ds[k(0, ds.length - 1)]; return { t: `${d} × ${v / d}`, h: `c'est dans la table de ${d}.` }; }
    if (v <= 0) return null; const d = k(2, 6); return { t: `${v * d} ÷ ${d}`, h: `combien de fois ${d} dans ${v * d} ?` };
  },
  decimal(v, k) { if (v <= 0) return null; const L = [[0.5, 2 * v], ...(v % 3 === 0 ? [[1.5, v * 2 / 3]] : []), ...(v % 5 === 0 ? [[2.5, v * 2 / 5]] : [])].filter(q => Number.isInteger(q[1])), [a, b] = L[k(0, L.length - 1)]; return { t: `${fr(a)} × ${b}`, h: a === 0.5 ? `la moitié de ${b}.` : `${fr(a * 2)} × ${b}, puis la moitié.` }; },
  priorite(v, k) { const b = k(2, 4), c = k(2, 4), a = v - b * c; return a > 0 ? { t: `${a} + ${b} × ${c}`, h: 'la multiplication d\'abord.' } : null; },
  part(v, k) {
    if (v <= 0) return null;
    const L = [['la moitié de', 2 * v, 'partage en 2.'], ['le tiers de', 3 * v, 'partage en 3.'], ['le quart de', 4 * v, 'partage en 4.'], ...(v % 3 === 0 ? [['les trois quarts de', v / 3 * 4, 'partage en 4, et prends-en 3.']] : []), ...(v % 2 === 0 ? [['les deux tiers de', v / 2 * 3, 'partage en 3, et prends-en 2.'], ['le double de', v / 2, 'multiplie par 2.']] : [])];
    const [t, n, h] = L[k(0, L.length - 1)]; return { t: `${t} ${n}`, h };
  },
  pourcent(v, k) { if (v <= 0) return null; const L = [[50, 2 * v, 'la moitié'], [25, 4 * v, 'le quart'], [10, 10 * v, 'le dixième'], [20, 5 * v, 'le cinquième'], ...(v % 3 === 0 ? [[75, v / 3 * 4, 'les trois quarts']] : [])], [p, n, h] = L[k(0, L.length - 1)]; return { t: `${p} % de ${n}`, h: `${p} %, c'est ${h}.` }; },
  equation(v, k) { const a = k(2, 5), b = k(1, 9) * (k(0, 1) ? 1 : -1); return { t: `la solution de ${a}x ${b < 0 ? M : '+'} ${Math.abs(b)} = ${fr(a * v + b)}`, h: `${b < 0 ? 'ajoute' : 'enlève'} ${Math.abs(b)} des deux côtés, puis divise par ${a}.` }; }
};

/* À quelle famille appartient ce calcul ? null : on ne sait pas le refaire */
function family(t) {
  if (/^[−-]?\d+$/.test(t)) return 'nombre';
  if (/^l'opposé de [−-]?\d+$/.test(t)) return 'oppose';
  if (/^la solution de \d+x [+−] \d+ = [−-]?\d+$/.test(t)) return 'equation';
  if (/^(la moitié|le double|le triple|le tiers|le quart|les trois quarts|les deux tiers|le dixième|les \d\/\d) de \d+$/.test(t)) return 'part';
  if (/^\d+ % de \d+$/.test(t)) return 'pourcent';
  if (/^\d+ \+ \d+ × \d+$|^\d+ × \d+ \+ \d+$/.test(t)) return 'priorite';
  if (/^\d+ [×÷] \d+$/.test(t)) return 'produit';
  if (/^\d+(,\d+)? × \d+(,\d+)?$/.test(t)) return 'decimal';
  if (/^\d+ [+−] \d+$/.test(t)) return 'somme';
  if (/^[−-]?\d+ [+−] (\d+|\([−-]\d+\))$/.test(t)) return 'relatif';
  return null;
}
/* un point donné en clair devient un calcul du niveau de la ville : des additions d'abord, puis des produits et des parts */
const easy = (id, v) => (v < 0 ? ['relatif'] : CITY_ORDER.indexOf(id) < 5 ? ['somme'] : ['somme', 'produit', 'part']);
function make(names, v, k) { for (let n = 0; n < 12; n++) { const c = F[names[k(0, names.length - 1)]](v, k); if (c) return c; } return null; }

/* l'énoncé et l'indice de l'étape, refaits ; null si l'étape garde les siens */
function build(id, i, k) {
  const st = QUESTS[id].steps[i], goal = st.deliver ? st.deliver.spots[0] : st.at, clue = st.clue; if (!goal || st.code || st.see || st.poster || st.quiz && /[×÷+=%]|\(/.test(st.quiz.q) || /[×÷=%]|\d \+/.test(st.found)) return null;   /* la réplique reprend le calcul d'origine : on n'y touche pas */
  const [x, y] = goal; if (x % 1 || y % 1) return null;
  const list = sentences(clue), ia = list.findIndex(s => /^Abscisse :/.test(s)), io = list.findIndex(s => /^Ordonnée :/.test(s)), out = (c, h) => ({ clue: c, hint: h });
  if (ia >= 0 && io >= 0) {
    const text = j => list[j].replace(/^(Abscisse|Ordonnée) : /, '').replace(/\.$/, ''), A = text(ia), B = text(io), REL = /^\d+ de (plus|moins)$|^ajoute [−-]?\d+$|^la même$/, from = list.findIndex(s => /^Pars /.test(s));
    if (from >= 0 && REL.test(A) && REL.test(B) && A + B !== 'la mêmela même') {   /* un autre départ, qui mène au même point */
      const neg = CITY_ORDER.indexOf(id) >= CITY_ORDER.indexOf('zero') && (x < 0 || y < 0), jump = v => { for (let n = 0; n < 20; n++) { const d = k(1, 8) * (k(0, 1) ? 1 : -1); if (neg || v - d >= 0) return d; } return v || 1; }, dx = A === 'la même' ? 0 : jump(x), dy = B === 'la même' ? 0 : jump(y), say = d => (d ? `${Math.abs(d)} de ${d > 0 ? 'plus' : 'moins'}` : 'la même'), sum = (v, d) => (d ? `${par(v - d)} ${d > 0 ? '+' : M} ${Math.abs(d)}.` : `elle reste ${fr(v)}.`);
      const L = [...list]; L[from] = `Pars du point ${pt(x - dx, y - dy)}.`; L[ia] = `Abscisse : ${say(dx)}.`; L[io] = `Ordonnée : ${say(dy)}.`;
      return out(L.join(' '), `Abscisse : ${sum(x, dx)} Ordonnée : ${sum(y, dy)}`);
    }
    const lettre = clue.match(/Calcule avec x = ([−-]?\d+)\./), fonction = clue.match(/On donne ([fgh])\(x\) = [−-]?\d*x( [+−] \d+)?\./), affine = (a, b) => `${a}x${b ? ` ${b < 0 ? M : '+'} ${Math.abs(b)}` : ''}`;
    if (lettre && [A, B].every(t => /^\d*x( [+−] \d+)?$/.test(t))) {   /* une autre valeur de x, d'autres expressions */
      const n = (val(lettre[1]) < 0 ? -1 : 1) * k(2, 5), a = k(2, 4), b = k(2, 4), L = [...list]; L[ia] = `Abscisse : ${affine(a, x - a * n)}.`; L[io] = `Ordonnée : ${affine(b, y - b * n)}.`;
      return out(L.join(' ').replace(lettre[0], () => `Calcule avec x = ${fr(n)}.`), `Remplace x par ${fr(n)} : ${a} × ${par(n)}, puis ${b} × ${par(n)}.`);
    }
    if (fonction && [A, B].every(t => new RegExp(`^${fonction[1]}\\([−-]?\\d+\\)$`).test(t))) {   /* une autre fonction affine, deux autres images */
      for (let n = 0; n < 60; n++) { const a = k(2, 4), p = k(-3, 5), b = x - a * p, q = (y - b) / a; if (q % 1 || Math.abs(q) > 9 || q === p || Math.abs(b) > 20) continue;
        const f = fonction[1], L = [...list]; L[ia] = `Abscisse : ${f}(${fr(p)}).`; L[io] = `Ordonnée : ${f}(${fr(q)}).`;
        return out(L.join(' ').replace(fonction[0], () => `On donne ${f}(x) = ${affine(a, b)}.`), `Remplace x par ${fr(p)} : ${a} × ${par(p)}… Puis par ${fr(q)} : ${a} × ${par(q)}…`); }
      return null;
    }
    const L = [...list], H = [];
    for (const [j, t, v, name] of [[ia, A, x, 'Abscisse'], [io, B, y, 'Ordonnée']]) {
      const f = family(t), c = f && make(f === 'nombre' ? easy(id, v) : f === 'oppose' ? ['oppose', 'relatif'] : f === 'produit' && v <= 0 ? ['relatif'] : [f], v, k); if (!c) continue;
      L[j] = `${name} : ${c.t}.`; H.push(`${name} : ${c.h}`);
    }
    return H.length ? out(L.join(' '), [...sentences(st.hint).filter(s => /étage/i.test(s)), ...H].join(' ')) : null;
  }
  const lit = pt(x, y), hits = clue.split(lit).length - 1, pts = clue.match(new RegExp(PT, 'g')) || [];
  const mid = clue.match(new RegExp(`milieu (?:du segment qui relie|de) ${PT} et ${PT}`));
  if (mid) {
    const land = Math.max(...mid.slice(1).map(q => Math.abs(val(q))), 6), negs = mid.slice(1).some(q => val(q) < 0);
    for (let n = 0; n < 40; n++) { const dx = k(-5, 5), dy = k(-5, 5), P = [x - dx, y - dy, x + dx, y + dy]; if ((!dx && !dy) || P.some(q => Math.abs(q) > land + 3 || (!negs && q < 0)) || (P[0] === val(mid[1]) && P[1] === val(mid[2]))) continue;
      return out(clue.replace(new RegExp(`${PT} et ${PT}`), () => `${pt(P[0], P[1])} et ${pt(P[2], P[3])}`), `Abscisse du milieu : (${fr(P[0])} + ${par(P[2])}) ÷ 2. Ordonnée : (${fr(P[1])} + ${par(P[3])}) ÷ 2.`); }
    return null;
  }
  const sym = clue.match(new RegExp(`symétrique de ${PT} par rapport à la droite d'(abscisse|ordonnée) ${NUM}`));
  if (sym) {
    const ab = sym[3] === 'abscisse', v = ab ? x : y, d = k(1, 4) * (k(0, 1) || v < 5 ? 1 : -1), axis = v + d, p = ab ? pt(v + 2 * d, y) : pt(x, v + 2 * d); if (v + 2 * d < 0) return null;
    return out(clue.replace(sym[0], () => `symétrique de ${p} par rapport à la droite d'${sym[3]} ${axis}`), `${p} est à ${Math.abs(d)} carreau${Math.abs(d) > 1 ? 'x' : ''} de cette droite. Va à la même distance, de l'autre côté.`);
  }
  if (hits === 1 && pts.length === (st.deliver ? 2 : 1) && !/symétrique|milieu|carreaux|distance|cercle|triangle|tour|Depuis|abscisse|ordonnée/i.test(clue)) {   /* le point est écrit en clair : il se calcule */
    const a = make(easy(id, x), x, k), b = make(easy(id, y), y, k); if (!a || !b) return null;
    const j = list.findIndex(s => s.includes(lit)), L = [...list]; L[j] = L[j].replace(lit, () => '(? ; ?)'); L.splice(j + 1, 0, `Abscisse : ${a.t}.`, `Ordonnée : ${b.t}.`);
    return out(L.join(' '), `Abscisse : ${a.h} Ordonnée : ${b.h}`);
  }
  return null;
}

const memo = new Map();
export function variante(id, i, round = prog(id).round || 0) {
  if (!round) return null; const key = [id, i, round].join('|');
  if (!memo.has(key)) {
    const r = mulberry32(hashStr('variante-' + key)), k = (a, b) => a + Math.floor(r() * (b - a + 1)); let v = null;
    for (let n = 0; n < 8 && (!v || v.clue === QUESTS[id].steps[i].clue); n++) v = build(id, i, k);   /* le hasard a pu redonner l'énoncé d'origine */
    memo.set(key, v && v.clue !== QUESTS[id].steps[i].clue ? v : null);
  }
  return memo.get(key);
}
