/* Questions générées au hasard : chaque passant n'en pose qu'une seule (pas de récompenses à répétition) */
export const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export const fnum = x => { const r = Math.round(x * 100) / 100; return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ','); };

export function mkQ(q, ok, wrongs, why, unit = '') {
  const vals = [ok];
  for (const w of wrongs) if (Number.isFinite(w) && !vals.some(v => Math.abs(v - w) < 1e-9)) vals.push(w);
  for (let d = 1; vals.length < 4; d++) for (const w of [ok + d, ok - d]) if (vals.length < 4 && !vals.some(v => Math.abs(v - w) < 1e-9)) vals.push(w);
  const sel = vals.slice(0, 4);
  for (let i = sel.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [sel[i], sel[j]] = [sel[j], sel[i]]; }
  return { q, opts: sel.map(v => fnum(v) + unit), ok: sel.findIndex(v => Math.abs(v - ok) < 1e-9), why, single: true };
}

export const QGEN = [
  () => { const a = rint(6, 12), b = rint(4, 9); return mkQ(`Je révise mes tables : combien font ${a} × ${b} ?`, a * b, [a * b + a, a * b - b, (a + 1) * b], `${a} × ${b} = ${a * b}.`); },
  () => { const L = rint(6, 15), l = rint(2, L - 2); return mkQ(`Mon jardin est un rectangle de ${L} m sur ${l} m. Quelle longueur de clôture faut-il pour en faire le tour ?`, 2 * (L + l), [L * l, L + l, 2 * L + l], `Périmètre = 2 × (${L} + ${l}) = ${2 * (L + l)} m.`, ' m'); },
  () => { const L = rint(4, 12), l = rint(2, 9); return mkQ(`Je veux carreler une pièce rectangulaire de ${L} m sur ${l} m. Quelle est son aire ?`, L * l, [2 * (L + l), L + l, L * l + l], `Aire = ${L} × ${l} = ${L * l} m².`, ' m²'); },
  () => { const p = [10, 20, 25, 50][rint(0, 3)], N = rint(2, 12) * 20; return mkQ(`Ce manteau coûte ${N} €. Il est soldé à −${p} %. De combien baisse son prix ?`, N * p / 100, [N - N * p / 100, p, N / p], `${p} % de ${N} = ${N} × ${p} ÷ 100 = ${fnum(N * p / 100)} €.`, ' €'); },
  () => { const d = rint(3, 5), n = rint(1, d - 1), N = d * rint(3, 10); return mkQ(`J'avais ${N} billes et j'en ai donné les ${n}/${d}. Combien en ai-je donné ?`, N * n / d, [N / d, N - N * n / d, N * d / n], `${N} ÷ ${d} = ${N / d}, puis × ${n} = ${N * n / d}.`); },
  () => { const a = rint(3, 12), b = rint(2, 14); return mkQ(`Ce matin il faisait −${a} °C. La température a monté de ${b} °C. Quelle température fait-il ?`, b - a, [a + b, -(a + b), a - b], `−${a} + ${b} = ${fnum(b - a)} °C.`, ' °C'); },
  () => { const a = rint(30, 80), b = rint(20, 160 - a); return mkQ(`Mon cerf-volant est un triangle. Deux de ses angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`, 180 - a - b, [360 - a - b, a + b, 90 - Math.min(a, b)], `La somme des angles d'un triangle vaut 180° : 180 − ${a} − ${b} = ${180 - a - b}°.`, '°'); },
  () => { const u = rint(8, 15) / 10, k = rint(2, 4), m = rint(5, 9); return mkQ(`${k} croissants coûtent ${fnum(k * u)} €. Combien coûtent ${m} croissants ?`, m * u, [k * u + m - k, (m - k) * u, m * u + u], `Un croissant coûte ${fnum(k * u)} ÷ ${k} = ${fnum(u)} €, donc ${m} croissants : ${fnum(m * u)} €.`, ' €'); },
  () => { const km = rint(12, 95) / 10; return mkQ(`Je cours ${fnum(km)} km chaque matin. Combien de mètres est-ce ?`, km * 1000, [km * 100, km * 10, km * 10000], `1 km = 1 000 m, donc ${fnum(km)} km = ${fnum(km * 1000)} m.`, ' m'); },
  () => { const t = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]][rint(0, 4)]; return mkQ(`Mon échelle part à ${t[0]} m du mur et touche le mur à ${t[1]} m de haut. Quelle est sa longueur ?`, t[2], [t[0] + t[1], t[1] + 1, t[2] + 2], `Pythagore : ${t[0]}² + ${t[1]}² = ${t[0] * t[0] + t[1] * t[1]} = ${t[2]}², donc ${t[2]} m.`, ' m'); },
  () => { const a = rint(2, 9), b = rint(2, 9), c = rint(2, 9); return mkQ(`Combien font ${a} + ${b} × ${c} ? Attention aux priorités !`, a + b * c, [(a + b) * c, a * b + c, a + b + c], `On multiplie d'abord : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`); },
  () => { const m = rint(9, 15), x = rint(-3, 3), y = rint(-3, 3), n = [m + x, m + y, m - x - y]; return mkQ(`Mes trois notes : ${n.join(', ')}. Quelle est ma moyenne ?`, m, [m + 1, n[0], m - 1], `(${n.join(' + ')}) ÷ 3 = ${m * 3} ÷ 3 = ${m}.`); },
  () => { const h = rint(8, 16), mn = rint(2, 11) * 5, d = rint(4, 9) * 5, tot = h * 60 + mn + d; return mkQ(`Mon film commence à ${h} h ${String(mn).padStart(2, '0')} et dure ${d} min. Combien de minutes après ${h} h finit-il ?`, (tot - h * 60), [mn + d + 40, mn + d - 10, d], `${mn} + ${d} = ${mn + d} minutes après ${h} h, soit ${Math.floor(tot / 60)} h ${String(tot % 60).padStart(2, '0')}.`, ' min'); }
];

/* les plus simples : tables, périmètre, aire, horaire */
export const QEASY = [0, 1, 2, 12].map(i => QGEN[i]);
export const ASK_INTROS = ['« Excuse-moi, détective ! Tu es fort en maths ? »', '« Ah, un détective ! Aide-moi, je bloque sur un calcul… »', '« Dis, toi qui résous des énigmes… »', '« Une petite question, si tu as une minute ! »'];

export const CHATS = ['« Belle journée pour une enquête ! »', '« On dit que le voleur avait une longue queue… bizarre, non ? »', '« Tu as essayé la règle ? Elle mesure les distances à vol d\'oiseau. »', '« Je me suis perdu… heureusement que les rues ont des coordonnées ! »', '« Bonne chance pour ton enquête, détective ! »'];
