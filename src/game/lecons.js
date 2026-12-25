/* ★ Les leçons : une notion, une ou deux minutes, sur la Clairière (game/ile.js). La première fois qu'une étape demande une notion, le jeu propose de s'y entraîner d'abord,
   sur l'île vide, avec de petits nombres ; puis on revient à l'enquête, là où l'on était. On n'applique donc jamais une notion qu'on n'a pas vue plus simplement.
   Une leçon = { name (ce qu'on dit d'elle), rappel (la méthode en une phrase, dite après une erreur), re (ce qui la réclame dans un énoncé) ou need(st), place ('clairiere0' : de −3 à 3),
   axes (ceux qu'on voit au début), montre (les scènes où l'on explique), essais (de quoi tirer un exercice au hasard, du plus facile au plus difficile) }.
   Un tirage rend { text (l'énoncé), goal (le point) ou v (un nombre : l'essai ne porte que sur les abscisses), hint (l'indice), data (ce que dit l'énoncé, dessiné), dessin (true : dessiné dès le début),
   aide (un tracé de plus, avec l'indice), sol (la solution dessinée), why (l'explication) }.
   La règle : ni l'indice, ni data, ni aide ne donnent la réponse (tests/scenarios/lecons.js le vérifie). Qui a besoin de plus voit un exemple, avec d'autres nombres. Qui demande la réponse,
   ou tâtonne, refait un essai avec d'autres nombres : la leçon n'est sue que si chaque sorte d'essai a été réussie seul. Sinon, elle est à revoir (SAVE.revoir). */
import { $ } from '../core/dom.js';
import { setMode } from './express.js';
import { DEPART, leaveDepart, playScenes, putHero } from './ile.js';
import { loadCity } from './loader.js';
import { NAV } from './nav.js';
import { SAVE, saveGame } from './save.js';
import { S } from './state.js';
import { W } from './world.js';
import { openHome, storyCity } from '../ui/hud.js';

/* ---------- le hasard ---------- */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), un = l => l[R(0, l.length - 1)], signe = () => un([-1, 1]);
const cherche = f => { for (let i = 0; i < 2000; i++) { const e = f(); if (e) return e; } throw new Error('leçon : aucun tirage ne convient'); };
const ici = (...pts) => pts.every(p => p.every(c => c >= 0 && c <= 6)), loin = (a, b) => a[0] !== b[0] || a[1] !== b[1];
/* ---------- écrire ---------- */
const N = v => String(v).replace('-', '−'), P = p => `(${N(p[0])} ; ${N(p[1])})`, C = n => `${n} carreau${n > 1 ? 'x' : ''}`, op = (d, u = '') => `${d < 0 ? '−' : '+'} ${Math.abs(d)}${u}`;
const chemin = (dx, dy) => [dx && `${Math.abs(dx)} ${dx > 0 ? 'à droite' : 'à gauche'}`, dy && `${Math.abs(dy)} ${dy > 0 ? 'en haut' : 'en bas'}`].filter(Boolean).join(', ');
const plus = d => (d ? `${Math.abs(d)} de ${d > 0 ? 'plus' : 'moins'}` : 'la même');
/* ---------- dessiner ---------- */
const pt = (p, nom = P(p)) => ['pt', p, nom], seg = (a, b) => ['seg', a, b], tiret = (a, b) => ['seg', a, b, 1], fleche = (a, b) => ['vec', a, b], droite = (a, b) => ['axis', a, b], cercle = (c, r) => ['circ', c, r];
const saut = (a, b, h = 0.55) => fleche([a, h], [b, h]);   /* un déplacement sur l'axe des abscisses, dessiné juste au-dessus */
const sauts = (n, d) => Array.from({ length: n }, (_, i) => saut(i * d, (i + 1) * d));   /* n fois d */
const carre = n => [['poly', [[0, 0], [n, 0], [n, n], [0, n]]]];   /* n × n carreaux */
const barre = (y, p) => [tiret([0, y], [6, y]), seg([0, y], [6 * p / 100, y]), pt([6 * p / 100, y], `${p} %`)];   /* p % d'une barre */
const rang = (...v) => v.map(x => pt([x, 2], N(x)));   /* une série de nombres, rangée au-dessus de l'axe */
const tient = (...v) => v.every(x => x <= 6);

const montre = (text, prims, at, o) => ({ view: 'dessus', text, prims, btn: 'Continuer', enter: () => putHero(...at), ...o });
const ROUGE = { place: 'clairiere', axes: [1, 0] }, ROUGE0 = { place: 'clairiere0', axes: [1, 0, 1, 0] };   /* seulement l'axe des abscisses */
const negatif = p => !!p && p.some(c => c < 0);

/* ---------- les symétries, les translations : plusieurs essais se ressemblent, à la difficulté près ---------- */
const miroir = (debout, max, o) => cherche(() => {
  const m = R(2, 4), d = R(1, max) * signe(), u = R(1, 5), A = debout ? [m - d, u] : [u, m - d], B = debout ? [m + d, u] : [u, m + d], pied = debout ? [m, u] : [u, m]; if (!ici(A, B)) return null;
  return { text: `${o.dit || ''}Va au symétrique de ${P(A)} par rapport à la droite d'${debout ? 'abscisse' : 'ordonnée'} ${m}.`, goal: B, data: [debout ? droite([m, 0], [m, 6]) : droite([0, m], [6, m]), pt(A)], aide: [tiret(A, pied)], sol: [tiret(A, B)],
    hint: 'Compte les carreaux du point jusqu\'au miroir. Compte autant de l\'autre côté.', why: `${C(Math.abs(d))} jusqu'au miroir, puis encore ${Math.abs(d)} de l'autre côté.`, ...o };
});
const demi = (ok, o) => cherche(() => {
  const O = [R(2, 4), R(2, 4)], d = [R(-3, 3), R(-3, 3)], A = [O[0] - d[0], O[1] - d[1]], B = [O[0] + d[0], O[1] + d[1]]; if (!ici(A, B) || !ok(...d.map(Math.abs))) return null;
  return { text: `Va au symétrique de ${P(A)} par rapport à ${P(O)}.`, goal: B, data: [pt(A), pt(O)], aide: [seg(A, O)], sol: [seg(A, B)],
    hint: 'Compte le chemin du point jusqu\'au centre. Puis refais le même chemin, depuis le centre.', why: `Du point au centre : ${chemin(...d)}. Et encore une fois.`, ...o };
});
const glisse = o => cherche(() => {
  const d = [R(-3, 3), R(-3, 3)], A = [R(0, 6), R(0, 6)], B = [A[0] + d[0], A[1] + d[1]], E = [R(0, 6), R(0, 6)], F = [E[0] + d[0], E[1] + d[1]]; if (!ici(A, B, E, F) || !d[0] || !d[1] || !loin(A, E) || !loin(B, E) || !loin(A, F)) return null;
  return { text: `La translation envoie ${P(A)} sur ${P(B)}. Où envoie-t-elle ${P(E)} ?`, goal: F, data: [fleche(A, B), pt(A), pt(E)], sol: [fleche(E, F)],
    hint: 'Compte le déplacement de la flèche : à droite ou à gauche, puis en haut ou en bas. Fais le même, depuis l\'autre point.', why: `Le déplacement : ${chemin(...d)}. Le même, depuis ${P(E)}.`, ...o };
});
const tour = (deg, dit, hint, why, o) => () => {
  const O = [R(2, 4), R(2, 4)], [dx, dy] = un([[2, 0], [0, 2], [-2, 0], [0, -2]]), a = Math.round(Math.atan2(dy, dx) * 180 / Math.PI), t = (a + deg) * Math.PI / 180, B = [O[0] + Math.round(2 * Math.cos(t)), O[1] + Math.round(2 * Math.sin(t))], A = [O[0] + dx, O[1] + dy];
  return { text: `Pars de ${P(A)}. ${dit.replace('O', P(O))}`, goal: B, data: [cercle(O, 2), pt(O), pt(A)], sol: [['arc', O, 2, a, a + deg]], hint, why, ...o };
};
/* agrandir k fois depuis (0 ; 0) */
const agrandi = (k, ok, o) => cherche(() => {
  const A = [R(0, 3), R(0, 3)], B = A.map(c => k * c); if (!ici(B) || !ok(...A)) return null;
  return { text: `On agrandit ${k} fois depuis (0 ; 0). Où arrive ${P(A)} ?`, goal: B, data: [fleche([0, 0], A), pt(A)], hint: `Multiplie les deux nombres par ${k}. Ou continue la flèche tout droit, ${k} fois plus loin.`, sol: [fleche([0, 0], B)], why: `${A[0]} × ${k} = ${B[0]}, et ${A[1]} × ${k} = ${B[1]}.`, ...o };
});
/* deux nombres g > p, dont on connaît la somme et la différence */
const paire = ({ text, but }) => cherche(() => { const g = R(2, 6), p = R(1, 5), s = g + p, d = g - p; if (d < 1 || d === g || d === p || s === g) return null;
  return { text: text(s, d), ...but(g, p), hint: `Ajoute la somme et la différence : ${s} + ${d}. C'est deux fois le plus grand. L'autre s'en déduit.`, sol: [], why: `${s} + ${d} = ${2 * g}, donc ${g}. Et ${s} − ${g} = ${p}.` }; });
const milieu = (ok, o) => cherche(() => {
  const A = [R(0, 6), R(0, 6)], B = [R(0, 6), R(0, 6)], dx = Math.abs(A[0] - B[0]), dy = Math.abs(A[1] - B[1]), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (dx % 2 || dy % 2 || !ok(dx, dy)) return null;
  return { text: `Va au milieu de ${P(A)} et ${P(B)}.`, goal: M, data: [pt(A), pt(B)], aide: [seg(A, B)], sol: [seg(A, B)], ...(dx && dy
    ? { hint: 'Cherche le milieu des deux abscisses, puis celui des deux ordonnées.', why: `Entre ${A[0]} et ${B[0]}, le milieu est ${M[0]}. Entre ${A[1]} et ${B[1]}, c'est ${M[1]}.` }
    : { hint: 'Compte les carreaux entre les deux points. Le milieu est à la moitié du chemin.', why: `Il y a ${C(dx + dy)} entre les deux. La moitié, c'est ${(dx + dy) / 2}.` }), ...o };
});
const pas = (h, v, o) => cherche(() => {
  const A = [R(0, 6), R(0, 6)], d = [h ? R(2, 4) * signe() : 0, v ? R(2, 4) * signe() : 0], B = [A[0] + d[0], A[1] + d[1]]; if (!ici(B)) return null; const M = [B[0], A[1]];
  return { text: `Pars du point ${P(A)}. Abscisse : ${plus(d[0])}. Ordonnée : ${plus(d[1])}.`, goal: B, data: [pt(A)], sol: h && v ? [fleche(A, M), fleche(M, B)] : [fleche(A, B)],
    hint: h && v ? 'Bouge d\'abord de gauche à droite, puis de bas en haut.' : h ? '« De plus » en abscisse : vers la droite. « De moins » : vers la gauche.' : '« De plus » en ordonnée : vers le haut. « De moins » : vers le bas.',
    why: h && v ? `${A[0]} ${op(d[0])} = ${B[0]}, et ${A[1]} ${op(d[1])} = ${B[1]}.` : h ? `${A[0]} ${op(d[0])} = ${B[0]}, et l'ordonnée reste ${A[1]}.` : `L'abscisse reste ${A[0]}, et ${A[1]} ${op(d[1])} = ${B[1]}.`, ...o };
});
const opposé = l => () => { const a = un(l); return { text: `Va à l'abscisse qui est l'opposé de ${N(a)}.`, v: -a, data: [pt([a, 0], N(a))], hint: 'Le même nombre, de l\'autre côté de 0.', sol: [tiret([a, 0], [-a, 0])], why: `L'opposé de ${N(a)}, c'est ${N(-a)}.` }; };
/* a + d, sur l'axe de −3 à 3 */
const somme = (ok, o) => cherche(() => { const a = R(-3, 3), d = R(-5, 5), v = a + d; if (!a || !d || Math.abs(v) > 3 || !ok(a, d, v)) return null;
  return { text: `Va à l'abscisse ${N(a)} ${op(d)}.`, v, data: [pt([a, 0], N(a))], hint: `Pars de ${N(a)}. ${d > 0 ? 'Ajouter, c\'est avancer vers la droite.' : 'Enlever, c\'est reculer vers la gauche.'}`, sol: [saut(a, v)], why: `${N(a)} ${op(d)} = ${N(v)}.`, ...o }; });
/* une part de n : a/b de n */
const part = (nom, a, b, max, hint) => { const v1 = R(a === 1 ? 2 : 1, Math.floor(max / a)), n = v1 * b, v = v1 * a; return { text: `Va à l'abscisse : ${nom} de ${n}.`, v, data: tient(n) ? [seg([0, 0.55], [n, 0.55])] : [], hint: hint(n), sol: tient(n) ? [...sauts(a, v1), tiret([v, 0.55], [n, 0.55])] : [], n, v1 }; };
const pourcent = (p, b, nom) => () => { const v = R(1, 6), n = v * b; return { text: `Va à l'abscisse : ${p} % de ${n}.`, v, hint: `${p} %, c'est ${nom}.`, data: tient(n) ? [seg([0, 0.55], [n, 0.55])] : [], sol: tient(n) ? sauts(b, v) : [], why: `${nom[0].toUpperCase() + nom.slice(1)} de ${n}, c'est ${v}.` }; };
/* ax + b, pour x = p */
const affine = ok => cherche(() => { const a = R(2, 4), b = R(-6, 4), p = R(1, 4), v = a * p + b; return v < 0 || v > 6 || !ok(b, a * p) ? null : { a, b, p, v, f: `${a}x${b ? ` ${op(b)}` : ''}`, calc: `${a} × ${p}${b ? ` ${op(b)}` : ''} = ${v}`, sol: tient(a * p) ? [...sauts(a, p), ...(b ? [saut(a * p, v, b < 0 ? 1.1 : 0.55)] : [])] : [] }; });
const avecX = ok => () => { const e = affine(ok); return { text: `Ici, x = ${e.p}. Va à l'abscisse ${e.f}.`, v: e.v, hint: `${e.a}x, c'est ${e.a} × x. Remplace x par ${e.p}${e.b ? `, puis ${e.b > 0 ? 'ajoute' : 'enlève'} ${Math.abs(e.b)}` : ''}.`, sol: e.sol, why: `${e.calc}.` }; };
const image = ok => () => { const e = affine(ok); return { text: `f(x) = ${e.f}. Va à l'abscisse f(${e.p}).`, v: e.v, hint: `Mets ${e.p} dans la machine, à la place de x.`, sol: e.sol, why: `f(${e.p}) = ${e.calc}. C'est l'image de ${e.p}.` }; };
const melange = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(q => q[1]), liste = l => l.map(N).join(' ; ');
const FACE = [['tout en haut', 0, 1], ['tout en bas', 0, -1], ['tout à droite', 1, 0], ['tout à gauche', -1, 0]], VERS = { '0,1': 'vers le haut', '0,-1': 'vers le bas', '1,0': 'vers la droite', '-1,0': 'vers la gauche' };

export const LECONS = {
  relatifs: { name: 'les nombres négatifs', rappel: 'À gauche de 0, et sous 0, les nombres ont un signe −.', need: st => negatif(st.at) || negatif([st.floor || 0]) || (st.deliver && negatif(st.deliver.spots[0])), place: 'clairiere0', axes: [1, 1, 0, 0], grid: false,
    montre: [montre('Tu connais la droite et le haut. Mais de l\'autre côté de 0, qu\'y a-t-il ?', null, [1, 1])],
    essais: [
      () => { const v = -R(1, 3); return { grow: [2], text: `À gauche de 0, on compte −1, −2, −3. Va jusqu'à l'abscisse ${N(v)} !`, v, hint: 'Pars de 0, et compte vers la gauche.', sol: [saut(0, v)], why: `${N(v)}, c'est ${-v} à gauche de 0.` }; },
      () => { const v = -R(1, 3); return { grow: [3], text: `Sous 0, c'est pareil : −1, −2, −3. Va jusqu'à l'ordonnée ${N(v)} !`, goal: [0, v], only: 1, hint: 'Pars de 0, et compte vers le bas.', sol: [fleche([0.55, 0], [0.55, v])], why: `${N(v)}, c'est ${-v} en dessous de 0.` }; },
      () => { const s = signe(), p = [R(1, 3) * s, -R(1, 3) * s]; return { grid: true, text: `Les deux ensemble : va au point ${P(p)}.`, goal: p, hint: 'Le premier nombre : de gauche à droite. Le second : de bas en haut.', sol: [tiret([p[0], 0], p), tiret([0, p[1]], p)], why: `Depuis O : ${chemin(...p)}.` }; },
      () => { const p = [-R(1, 3), R(1, 3) * signe()]; return { grid: true, text: `Le chat se cache. Abscisse : ${N(p[0])}. Ordonnée : ${N(p[1])}.`, goal: p, hint: 'L\'abscisse : de gauche à droite. L\'ordonnée : de bas en haut.', sol: [tiret([p[0], 0], p), tiret([0, p[1]], p)], why: `Depuis O : ${chemin(...p)}.` }; }
    ] },
  pas: { name: 'se déplacer', rappel: 'De plus : vers la droite, ou vers le haut. De moins : vers la gauche, ou vers le bas.', re: /Pars d.*(de plus|de moins)/,
    montre: [montre('3 de plus en abscisse : on avance de 3 vers la droite.', [pt([1, 2]), fleche([1, 2], [4, 2])], [1, 4])],
    essais: [() => pas(1, 0, { dessin: true }), () => pas(0, 1, { dessin: true }), () => pas(1, 1)] },
  milieu: { name: 'le milieu', rappel: 'Le milieu est aussi loin d\'un point que de l\'autre.', re: /milieu (?:du segment|de \(|de la rue, entre)|O est au milieu/,
    montre: [montre('Le milieu est juste entre les deux points : aussi loin de l\'un que de l\'autre.', [seg([1, 3], [5, 3]), pt([1, 3]), pt([5, 3]), pt([3, 3], 'le milieu')], [3, 1])],
    essais: [() => milieu((x, y) => !y && x > 2, { dessin: true }), () => milieu((x, y) => !x && y > 2, { dessin: true }), () => milieu((x, y) => x && y && x + y > 4, { dessin: true }), () => milieu((x, y) => x && y && x !== y)] },
  miroir: { name: 'le symétrique par rapport à une droite', rappel: 'Le symétrique est en face, à la même distance du miroir.', re: /symétrique.*(droite|canal|axe|allée)/,
    montre: [montre('La droite d\'abscisse 3 est un miroir. Le symétrique est en face, à la même distance.', [droite([3, 0], [3, 6]), tiret([1, 4], [5, 4]), pt([1, 4]), pt([5, 4], 'le symétrique')], [5, 1])],
    essais: [() => miroir(true, 2, { dessin: true }), () => miroir(false, 2, { dit: 'Le miroir est couché. ', dessin: true }), () => miroir(un([true, false]), 3, {})] },
  demitour: { name: 'le symétrique par rapport à un point', rappel: 'Le centre est juste entre le point et son symétrique.', re: /symétrique/,
    montre: [montre('Par rapport à un point : on va jusqu\'à lui, et l\'on continue tout droit, autant.', [seg([1, 2], [5, 4]), pt([1, 2]), pt([3, 3], 'le centre'), pt([5, 4], 'le symétrique')], [3, 1])],
    essais: [() => demi((x, y) => !x !== !y, { dessin: true }), () => demi((x, y) => x && x === y, { dessin: true }), () => demi((x, y) => x && y && x !== y)] },
  distance: { name: 'à la même distance', rappel: 'Compte les carreaux depuis le point, ou trace le cercle au compas sur la carte.', re: /à \d+ carreaux(?! de l'axe)|même distance/,
    montre: [montre('Tous les points de ce cercle sont à 2 carreaux de (3 ; 3).', [cercle([3, 3], 2), pt([3, 3])], [3, 0])],
    essais: [
      () => { const A = [R(2, 4), R(2, 4)], [dit, dx, dy] = un(FACE); return { text: `Va à 2 carreaux de ${P(A)}, ${dit} du cercle.`, goal: [A[0] + 2 * dx, A[1] + 2 * dy], data: [cercle(A, 2), pt(A)], dessin: true, hint: `Pars de ${P(A)}, et compte 2 carreaux.`, sol: [seg(A, [A[0] + 2 * dx, A[1] + 2 * dy])], why: `2 carreaux ${VERS[[dx, dy]]}.` }; },
      () => cherche(() => { const A = [R(0, 6), R(0, 6)], r = R(2, 4), [, dx, dy] = un(FACE), B = [A[0] + r * dx, A[1] + r * dy], sens = dx + dy > 0 ? 'plus grande' : 'plus petite'; if (!ici(B)) return null;
        return { text: `Va à ${r} carreaux de ${P(A)}. ${dx ? `Ordonnée : ${A[1]}. Abscisse : ${sens} que ${A[0]}.` : `Abscisse : ${A[0]}. Ordonnée : ${sens} que ${A[1]}.`}`, goal: B, data: [pt(A)], dessin: true, hint: `Reste sur la même ligne que le point, et compte ${r} carreaux. Plus grande, ou plus petite ? Choisis ton côté.`, sol: [cercle(A, r), seg(A, B)], why: `${r} carreaux ${VERS[[dx, dy]]}.` }; }),
      () => cherche(() => { const r = R(2, 3), A = [R(0, 6), R(0, 6)], B = [A[0] + r * signe(), A[1] + r * signe()], I = [B[0], A[1]], J = [A[0], B[1]]; if (!ici(B)) return null; const [bas, haut] = I[1] < J[1] ? [I, J] : [J, I], G = un([bas, haut]);
        return { text: `À ${r} carreaux de ${P(A)} ET à ${r} carreaux de ${P(B)}. Ordonnée : ${G === haut ? `plus grande que ${bas[1]}` : `plus petite que ${haut[1]}`}.`, goal: G, data: [pt(A), pt(B)], dessin: true, aide: [cercle(A, r)], hint: 'Touche la petite carte, et trace les deux cercles au compas. Ils se coupent en deux points : lequel choisir ?', sol: [cercle(A, r), cercle(B, r)], why: 'C\'est là que les deux cercles se coupent.' }; })
    ] },
  tour: { name: 'tourner autour d\'un point', rappel: 'On reste sur le même cercle.', re: /quart de tour|tourné de/,
    montre: [montre('Tourner autour d\'un point, c\'est rester sur le même cercle.', [cercle([3, 3], 2), ['arc', [3, 3], 2, 0, 90], pt([3, 3]), pt([5, 3]), pt([3, 5])], [3, 0])],
    essais: [tour(180, 'Fais un demi-tour autour de O.', 'Un demi-tour, c\'est la moitié du cercle.', 'Un demi-tour : on arrive juste en face.', { dessin: true }),
      tour(-90, 'Fais un quart de tour autour de O, dans le sens des aiguilles d\'une montre.', 'Un quart de tour, c\'est un quart du cercle. Les aiguilles vont de 12 à 3, puis à 6.', 'Un quart du cercle, comme la grande aiguille en 15 minutes.', { dessin: true }),
      tour(90, 'Fais un quart de tour autour de O, dans le sens inverse des aiguilles d\'une montre.', 'Le sens inverse : comme une aiguille qui recule, de 12 à 9, puis à 6.', 'Un quart du cercle, en reculant.', {})] },
  agrandir: { name: 'agrandir depuis un point', rappel: 'Agrandir 2 fois depuis (0 ; 0) : on multiplie les deux nombres par 2.', re: /agrandit|homothétie/,
    montre: [montre('Agrandir 2 fois depuis (0 ; 0) : on va tout droit, 2 fois plus loin.', [fleche([0, 0], [2, 1]), tiret([2, 1], [4, 2]), pt([2, 1]), pt([4, 2], '2 fois plus loin')], [5, 0])],
    essais: [() => agrandi(2, (x, y) => !x !== !y, { dessin: true }), () => agrandi(2, (x, y) => x && y, { dessin: true }), () => agrandi(3, (x, y) => x && y),
      () => cherche(() => { const B = [R(0, 3), R(0, 3)], A = B.map(c => 2 * c); return !B[0] || !B[1] ? null : { text: `On réduit de moitié depuis (0 ; 0). Où arrive ${P(A)} ?`, goal: B, data: [tiret([0, 0], A), pt(A)], hint: 'De moitié : on divise les deux nombres par 2.', sol: [fleche([0, 0], B)], why: `${A[0]} ÷ 2 = ${B[0]}, et ${A[1]} ÷ 2 = ${B[1]}.` }; })] },
  glisse: { name: 'la translation', rappel: 'Tout le monde fait le même déplacement.', re: /translation|parallélogramme/,
    montre: [montre('Une translation : tout le monde fait le même déplacement.', [fleche([1, 1], [3, 2]), fleche([1, 4], [3, 5]), pt([1, 1], 'A'), pt([3, 2], 'B')], [5, 1])],
    essais: [() => glisse({ dessin: true }), () => glisse(),
      () => cherche(() => { const A = [R(0, 6), R(0, 6)], B = [R(0, 6), R(0, 6)], E = [R(0, 6), R(0, 6)], D = [A[0] + E[0] - B[0], A[1] + E[1] - B[1]], u = [B[0] - A[0], B[1] - A[1]], v = [E[0] - B[0], E[1] - B[1]]; if (!ici(D) || Math.abs(u[0] * v[1] - u[1] * v[0]) < 4 || Math.max(...v.map(Math.abs)) > 4) return null;
        return { text: `ABCD est un parallélogramme : A ${P(A)}, B ${P(B)}, C ${P(E)}. Va au point D.`, goal: D, data: [pt(A, 'A'), pt(B, 'B'), pt(E, 'C')], dessin: true, aide: [fleche(B, E)], hint: 'On va de A à D comme on va de B à C. Compte le déplacement de la flèche.', sol: [fleche(B, E), fleche(A, D)], why: `De B à C : ${chemin(...v)}. Le même, depuis A.` }; })] },
  oppose: { name: 'l\'opposé d\'un nombre', rappel: 'Le même nombre, de l\'autre côté de 0.', re: /l'opposé/, ...ROUGE0,
    montre: [montre('L\'opposé : le même nombre, de l\'autre côté de 0. L\'opposé de 3, c\'est −3.', [pt([3, 0], '3'), pt([-3, 0], '−3'), tiret([-3, 0], [3, 0])], [0, 1])],
    essais: [opposé([1, 2, 3]), opposé([-1, -2, -3]), opposé([-3, -2, -1, 1, 2, 3])] },
  somme: { name: 'calculer avec des nombres négatifs', rappel: 'Ajouter : vers la droite. Enlever : vers la gauche.', need: st => /: [−-]\d+ [+−] \(?|[+−] \([−-]\d/.test(st.clue), ...ROUGE0,
    montre: [montre('−3 + 5 : on part de −3, et l\'on avance de 5.', [pt([-3, 0], '−3'), saut(-3, 2)], [0, 2])],
    essais: [() => somme((a, d, v) => a < 0 && d > 0 && v > 0, { dessin: true }), () => somme((a, d, v) => a > 0 && d < 0 && v < 0, { dessin: true }), () => somme((a, d) => a < 0 && d < 0),
      () => cherche(() => { const a = R(-2, 2), d = R(1, 4), v = a + d; return !a || v > 3 ? null : { text: `Enlever ${N(-d)}, c'est ajouter ${d}. Va à l'abscisse ${N(a)} − (${N(-d)}).`, v, data: [pt([a, 0], N(a))], hint: `Écris « + ${d} » à la place de « − (${N(-d)}) ».`, sol: [saut(a, v)], why: `${N(a)} − (${N(-d)}) = ${N(a)} + ${d} = ${N(v)}.` }; })] },
  parts: { name: 'la moitié, le tiers, le quart', rappel: 'On partage en parts égales, puis on compte les parts.', re: /\bla moitié de|\ble tiers de|\ble quart de|trois quarts de|deux tiers de/, ...ROUGE,
    montre: [montre('La moitié de 6 : on partage 6 en deux parts égales. C\'est 3.', [...sauts(2, 3), pt([3, 0], '3')], [3, 2])],
    essais: [() => { const e = part('la moitié', 1, 2, 6, n => `Partage ${n} en 2 parts égales. Garde une part.`); return { ...e, why: `La moitié de ${e.n}, c'est ${e.v}.` }; },
      () => { const [nom, b] = un([['le quart', 4], ['le tiers', 3]]), e = part(nom, 1, b, 6, n => `Partage ${n} en ${b} parts égales. Garde une part.`); return { ...e, why: `${nom[0].toUpperCase() + nom.slice(1)} de ${e.n}, c'est ${e.v}.` }; },
      () => { const [nom, a, b, une] = un([['les deux tiers', 2, 3, 'Un tiers'], ['les trois quarts', 3, 4, 'Un quart']]), e = part(nom, a, b, 6, n => `${une} d'abord : partage ${n} en ${b}. Puis prends ${a === 2 ? 'deux' : 'trois'} parts.`); return { ...e, why: `${une}, c'est ${e.v1}. ${a === 2 ? 'Deux' : 'Trois'} parts, cela fait ${e.v}.` }; }] },
  pourcents: { name: 'les pourcentages', rappel: '50 %, c\'est la moitié. 25 %, le quart. 10 %, le dixième.', re: /\d %/, ...ROUGE,
    montre: [montre('50 %, c\'est la moitié. 25 %, c\'est le quart. 10 %, c\'est le dixième.', [...barre(5, 50), ...barre(3.5, 25), ...barre(2, 10)], [5, 1])],
    essais: [pourcent(50, 2, 'la moitié'), pourcent(25, 4, 'le quart'), pourcent(10, 10, 'le dixième')] },
  lettre: { name: 'calculer avec x', rappel: 'Remplace x par sa valeur, puis calcule.', re: /avec x =|pour x =/, ...ROUGE,
    montre: [montre('La lettre x remplace un nombre. Si x = 2, alors 3x, c\'est 3 × 2 = 6.', sauts(3, 2), [3, 2])],
    essais: [avecX(b => !b), avecX(b => b > 0), avecX(b => b < 0)] },
  fonction: { name: 'les fonctions', rappel: 'Remplace x par le nombre qui entre dans la machine.', re: /[fghk]\(x\) =/, ...ROUGE,
    montre: [montre('f est une machine. f(x) = 2x + 1 : elle multiplie par 2, puis ajoute 1.', null, [3, 2])],
    essais: [image(b => b > 0), image(b => b < 0),
      () => cherche(() => { const a = R(2, 4), b = R(-4, 5), v = R(1, 6), c = a * v + b; return !b || c < 1 || c === v ? null : { text: `f(x) = ${a}x ${op(b)}. Quel nombre donne ${c} ? Va à cette abscisse.`, v, hint: `Fais le chemin à l'envers : ${b > 0 ? 'enlève' : 'ajoute'} ${Math.abs(b)}, puis partage en ${a}.`, sol: [], why: `f(${v}) = ${c} : ${v} est l'antécédent de ${c}.` }; })] },
  equation: { name: 'résoudre une équation', rappel: 'Cherche le nombre qui, mis à la place de x, rend l\'égalité vraie.', re: /solution de|nombre x (tel que|pour lequel)/, ...ROUGE,
    montre: [montre('2x + 1 = 5 : on enlève 1, il reste 2x = 4. On partage en 2 : x = 2.', [...sauts(2, 2), saut(4, 5)], [3, 2])],
    essais: [() => { const v = R(1, 6), b = R(2, 9); return { text: `Va à l'abscisse : la solution de x + ${b} = ${v + b}.`, v, hint: `Quel nombre, plus ${b}, donne ${v + b} ?`, sol: [], why: `${v} + ${b} = ${v + b}.` }; },
      () => { const v = R(1, 6), a = R(2, 5); return { text: `Va à l'abscisse : la solution de ${a}x = ${a * v}.`, v, hint: `${a} fois quel nombre donne ${a * v} ?`, sol: tient(a * v) ? sauts(a, v) : [], why: `${a} × ${v} = ${a * v}.` }; },
      () => cherche(() => { const v = R(1, 6), a = R(2, 5), b = R(-6, 6), c = a * v + b; return !b || c < 1 ? null : { text: `Va à l'abscisse : la solution de ${a}x ${op(b)} = ${c}.`, v, hint: `${b > 0 ? 'Enlève' : 'Ajoute'} ${Math.abs(b)} des deux côtés. Il reste ${a}x : partage en ${a}.`, sol: [], why: `${a} × ${v} ${op(b)} = ${c}.` }; })] },
  puissance: { name: 'les puissances', rappel: '3², c\'est 3 × 3. 2³, c\'est 2 × 2 × 2.', re: /\d[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]|\)[²³]|au cube|au carré/, ...ROUGE,
    montre: [montre('3², c\'est 3 × 3 : un carré de 9 carreaux. Et 2³, c\'est 2 × 2 × 2.', carre(3), [5, 2])],
    essais: [() => { const n = R(2, 4), v = cherche(() => { const q = R(1, 6); return q !== n * n && q !== n && q; }), b = v - n * n; return { text: `Va à l'abscisse ${n}² ${op(b)}.`, v, hint: `${n}², c'est ${n} × ${n}. Puis ${b > 0 ? 'ajoute' : 'enlève'} ${Math.abs(b)}.`, sol: carre(n), why: `${n} × ${n} ${op(b)} = ${v}.` }; },
      () => { const v = un([1, 3, 4, 5, 6]), b = v - 8; return { text: `Va à l'abscisse 2³ ${op(b)}.`, v, hint: `2³, c'est 2 × 2 × 2. Puis enlève ${-b}.`, sol: [], why: `2 × 2 × 2 = 8, et 8 ${op(b)} = ${v}.` }; },
      () => { const v = R(1, 6); return { text: `Multiplier par 10⁻¹, c'est diviser par 10. Va à l'abscisse 10⁻¹ × ${10 * v}.`, v, hint: `Partage ${10 * v} en 10 parts égales.`, sol: [], why: `${10 * v} ÷ 10 = ${v}.` }; }] },
  racine: { name: 'la racine carrée', rappel: '√9 = 3, car 3 × 3 = 9.', re: /√|racine carrée/, ...ROUGE,
    montre: [montre('Ce carré a 9 carreaux. Son côté mesure 3, car 3 × 3 = 9. On écrit √9 = 3.', carre(3), [5, 2])],
    essais: [() => { const v = R(2, 6); return { text: `Va à l'abscisse √${v * v}.`, v, hint: `Quel nombre, multiplié par lui-même, donne ${v * v} ?`, sol: carre(v), why: `${v} × ${v} = ${v * v}.` }; },
      () => cherche(() => { const n = R(2, 9), v = R(1, 6), b = v - n; return !b ? null : { text: `Va à l'abscisse √${n * n} ${op(b)}.`, v, hint: `Cherche d'abord √${n * n}. Puis ${b > 0 ? 'ajoute' : 'enlève'} ${Math.abs(b)}.`, sol: [], why: `√${n * n} = ${n}, et ${n} ${op(b)} = ${v}.` }; })] },
  pythagore: { name: 'le triangle rectangle', rappel: 'Les carrés des deux petits côtés font ensemble le carré du grand.', re: /triangle rectangle|hypoténuse|carreaux exactement/, ...ROUGE,
    montre: [montre('Un angle droit. 3² + 4² = 9 + 16 = 25, et 25 = 5². Le grand côté mesure 5.', [['poly', [[0, 0], [4, 0], [4, 3]]], pt([4, 0], 'l\'angle droit')], [5, 2])],
    essais: [
      () => { const [a, b] = un([[1, 1], [1, 2], [2, 1]]); return { text: `Angle droit. Petits côtés : ${a} et ${b}. Va à l'abscisse : le CARRÉ du grand côté.`, v: a * a + b * b, hint: `Ajoute les carrés : ${a} × ${a}, et ${b} × ${b}.`, sol: [['poly', [[0, 0], [a, 0], [a, b]]]], why: `${a * a} + ${b * b} = ${a * a + b * b}.` }; },
      () => { const [g, a, b] = un([[5, 4, 3], [5, 3, 4], [10, 8, 6], [13, 12, 5]]); return { text: `Angle droit. Grand côté : ${g}. Un petit côté : ${a}. Va à l'abscisse : l'autre petit côté.`, v: b, hint: `Son carré, c'est ${g * g} − ${a * a}. Quel nombre, multiplié par lui-même, donne cela ?`, sol: [], why: `${g * g} − ${a * a} = ${b * b}, et ${b} × ${b} = ${b * b}.` }; }] },
  sommediff: { name: 'la somme et la différence', rappel: 'Somme plus différence : cela fait deux fois le plus grand.', re: /[Ll]eur somme est.*différence est/,
    montre: [montre('5 et 2 : leur somme est 7, leur différence est 3. Et 7 + 3 = 10 : deux fois le plus grand !', [pt([5, 0], '5'), pt([2, 0], '2')], [3, 2])],
    essais: [() => paire({ text: (s, d) => `Deux nombres. Leur somme est ${s}, leur différence est ${d}. Va à l'abscisse : le plus grand.`, but: g => ({ v: g }) }), () => paire({ text: (s, d) => `Deux nombres. Leur somme est ${s}, leur différence est ${d}. Va à l'abscisse : le plus petit.`, but: (g, p) => ({ v: p }) }),
      () => paire({ text: (s, d) => `Leur somme est ${s}, leur différence est ${d}. Abscisse : le plus grand. Ordonnée : l'autre.`, but: (g, p) => ({ goal: [g, p] }) })] },
  moyenne: { name: 'moyenne, médiane, étendue', rappel: 'Moyenne : on additionne, puis on partage. Médiane : au milieu, une fois rangés.', re: /moyenne|médiane|étendue/, ...ROUGE,
    montre: [montre('Moyenne de 2 et 6 : on additionne, 2 + 6 = 8, puis on partage en 2. C\'est 4.', [seg([2, 2], [6, 2]), ...rang(2, 6), pt([4, 2], 'la moyenne')], [3, 4])],
    essais: [() => cherche(() => { const l = [R(1, 9), R(1, 9), R(1, 9)], s = l[0] + l[1] + l[2], v = s / 3; return v % 1 || v > 6 || l.includes(v) ? null : { text: `Va à l'abscisse : la moyenne de ${liste(l)}.`, v, hint: 'Ajoute les trois nombres, puis partage en 3.', sol: [], why: `${l.join(' + ')} = ${s}, et ${s} ÷ 3 = ${v}.` }; }),
      () => cherche(() => { const l = melange([R(1, 9), R(1, 9), R(1, 9)]), t = [...l].sort((a, b) => a - b); return new Set(l).size < 3 || t[1] > 6 || l[1] === t[1] ? null : { text: `La médiane est au milieu, une fois les nombres rangés. Va à la médiane de ${liste(l)}.`, v: t[1], hint: 'Range-les du plus petit au plus grand. Prends celui du milieu.', sol: [], why: `Rangés : ${liste(t)}. Au milieu : ${t[1]}.` }; }),
      () => cherche(() => { const l = melange([R(1, 9), R(1, 9), R(1, 9)]), a = Math.max(...l), b = Math.min(...l), v = a - b; return new Set(l).size < 3 || v > 6 || l.includes(v) ? null : { text: `L'étendue : le plus grand moins le plus petit. Va à l'étendue de ${liste(l)}.`, v, hint: 'Cherche le plus grand, puis le plus petit, et fais la différence.', sol: [], why: `${a} − ${b} = ${v}.` }; })] }
};

/* ---------- quand la proposer ---------- */
/* l'ordre dans lequel on les cherche : quand une étape en demande plusieurs, la plus simple d'abord */
const ORDRE = Object.keys(LECONS);
const seen = () => SAVE.lecons || (SAVE.lecons = []);
/* les notions que demande une étape */
export const notionsOf = st => ORDRE.filter(id => { const L = LECONS[id]; return !st.code && (L.need ? L.need(st) : L.re.test(st.clue)) && !(id === 'demitour' && LECONS.miroir.re.test(st.clue)); });
/* la leçon à proposer avant cette étape, ou null */
export const lessonFor = st => notionsOf(st).find(id => !seen().includes(id)) || null;
export const lessonDone = id => { if (!seen().includes(id)) seen().push(id); saveGame(); };
/* Pas encore sûr de lui : le jeu proposera de revoir cette notion à l'étape suivante. SAVE.revoir : notion → l'étape où elle a posé problème. */
const again = () => SAVE.revoir || (SAVE.revoir = {});
export const lessonAgain = (ids, key) => { for (const id of ids) again()[id] = key; saveGame(); };
export const lessonForget = id => { delete again()[id]; saveGame(); };
export const lessonToReview = key => ORDRE.find(id => again()[id] !== undefined && again()[id] !== key) || null;

/* Jouer une leçon, puis revenir d'où l'on vient : même ville, même étage, même endroit. key : l'étape en cours ; home : choisie depuis l'accueil, on y revient, la liste ouverte */
export function startLesson(id, { key = '', home = false } = {}) {
  const L = LECONS[id], Q = W.player, back = { city: W.id, floor: W.floor, x: Q.x, y: Q.y, yaw: Q.yaw };
  const fin = montre(() => (DEPART.missed ? 'Ce n\'est pas encore sûr : on y reviendra. Bravo d\'avoir essayé !' : home ? 'Tu sais faire ! Bravo, détective !' : 'Tu sais faire ! On retourne à l\'enquête.'), null, [3, 3], { btn: home ? 'Terminé' : 'C\'est parti', enter: null });
  playScenes([...L.montre, ...L.essais.map(faire => ({ view: 'dessus', walk: true, me: true, clue: true, try: true, rappel: L.rappel, faire })), fin], { place: L.place, axes: L.axes, grid: L.grid, end: skipped => {
    if (DEPART.missed && !skipped) lessonAgain([id], key); else lessonForget(id);
    lessonDone(id); leaveDepart(); setMode('story');
    if (home) { loadCity(storyCity(), { quiet: true, snap: true }); openHome(); $('homeLecons').open = true; return; }
    loadCity(back.city, { quiet: true, snap: true, floor: back.floor });
    if (NAV.free(back.x, back.y)) { Object.assign(W.player, { x: back.x, y: back.y, yaw: back.yaw }); S.cx = S.tCx = back.x; S.cy = S.tCy = back.y; }
  } });
}
