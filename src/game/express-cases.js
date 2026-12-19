/* ★ Modèles d'affaires express : des mini-enquêtes générées au hasard, résolues en une à deux minutes.

   Chaque modèle reçoit un contexte X et renvoie une affaire (ou null s'il ne trouve pas de configuration qui tienne dans la ville) :
     X.r()           nombre aléatoire dans [0 ; 1[        X.ri(a, b)  entier entre a et b
     X.pick(t)       un élément du tableau t               X.sgn()     +1 ou −1
     X.K             points praticables et atteignables (repère maths, coordonnées entières)
     X.has(x, y)     le point est-il dans X.K ?            X.inMap(x, y)  le point est-il sur la carte ?
     X.xmin … X.ymax bornes de la carte dans le repère maths

   Une affaire :
     { title, clue, hint, found, proof,
       at: [x, y]                  → il faut aller au point et l'inspecter
       ou quiz: { q, opts, ok, why } → on répond depuis la fiche ; marks : repères dessinés dès le début
       catchAt: [x, y]             → où apparaît le suspect une fois attrapé (par défaut : at)
       check()                     → vérifie, indépendamment du texte, que la réponse respecte l'énoncé (tests)
       diagnose(p)                 → facultatif : explique une erreur typique si l'élève inspecte le point p (repère maths) }
   Tout est en coordonnées du repère maths ; 1 carreau = 100 m. Pas de points cardinaux : abscisse et ordonnée. */
import { fnum } from './questions.js';

const fn = fnum;                                             /* nombre à la française : −3 ; 2,5 */
const P = (x, y) => `(${fn(x)} ; ${fn(y)})`;
const par = v => (v < 0 ? `(${fn(v)})` : fn(v));            /* nombre négatif entre parenthèses après un signe */
const dlt = v => (v > 0 ? '+' : '') + fn(v);                 /* déplacement signé : +3, −2, 0 */
const car = n => `${n} carreau${Math.abs(n) > 1 ? 'x' : ''}`;
const opAbs = (v, n) => `${fn(v)} ${n >= 0 ? '+' : '−'} ${Math.abs(n)}`;   /* « 4 − 3 » */
const hyp = (x, y) => Math.hypot(x, y);
const at = (p, q) => Math.abs(p[0] - q[0]) < 0.5 && Math.abs(p[1] - q[1]) < 0.5;

/* Options d'un QCM : la bonne réponse et des distracteurs distincts, mélangés avec le hasard du contexte */
function qcm(X, good, wrongs) {
  const opts = [good];
  for (const w of wrongs) if (!opts.includes(w) && opts.length < 4) opts.push(w);
  for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(X.r() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
  return { opts, ok: opts.indexOf(good) };
}

/* Cherche une configuration : f() renvoie une affaire ou null, on réessaie quelques fois */
const tries = (n, f) => { for (let i = 0; i < n; i++) { const c = f(); if (c) return c; } return null; };

const WITNESSES = ['La boulangère', 'Le facteur', 'La fleuriste', 'Le marchand de glaces', 'La gardienne du parc', 'Le chauffeur de bus', 'La pharmacienne', 'Le pêcheur', 'La libraire', 'Le jardinier'];

export const TEMPLATES = [
  /* ---------- 6e ---------- */
  { id: 'reperage', tier: [1], make(X) {
    const [a, b] = X.pick(X.K);
    return { title: 'Au bon endroit', at: [a, b],
      clue: `Le suspect se cache au point d'abscisse ${fn(a)} et d'ordonnée ${fn(b)}. Vas-y et inspecte !`,
      hint: `Repère ${fn(a)} sur l'axe des abscisses (rouge) et ${fn(b)} sur l'axe des ordonnées (bleu) : le suspect est là où les deux repères se croisent.`,
      found: `Abscisse ${fn(a)}, ordonnée ${fn(b)} : c'est le point ${P(a, b)}.`,
      proof: [['seg', [a, 0], [a, b], 1], ['seg', [0, b], [a, b], 1], ['pt', [a, b], P(a, b)]],
      check: () => true };
  } },

  { id: 'lecture', tier: [1], make(X) {
    const [a, b] = X.pick(X.K), good = P(a, b);
    const quiz = { q: 'Quelles sont les coordonnées du point marqué « ? » sur le plan ?', ...qcm(X, good, [P(b, a), P(a + 1, b), P(a, b - 1), P(-a, b), P(a - 1, b + 1)]),
      why: `On lit d'abord l'abscisse (${fn(a)}, sur l'axe rouge), puis l'ordonnée (${fn(b)}, sur l'axe bleu) : ${good}.` };
    return { title: 'Le point mystère', quiz, catchAt: [a, b], marks: [['pt', [a, b], '?']],
      clue: 'Un indic a repéré le suspect au point marqué « ? » sur le plan. Donne ses coordonnées pour qu\'on l\'arrête : bouton « Répondre ».',
      hint: 'L\'abscisse se lit sur l\'axe rouge, l\'ordonnée sur l\'axe bleu. On écrit toujours l\'abscisse en premier.',
      found: quiz.why, proof: [['seg', [a, 0], [a, b], 1], ['seg', [0, b], [a, b], 1], ['pt', [a, b], good]],
      check: () => quiz.opts[quiz.ok] === P(a, b) };
  } },

  { id: 'trajet', tier: [1], make(X) {
    const [a, b] = X.pick(X.K);
    return tries(20, () => {
      const dx = X.ri(1, 5) * X.sgn(), dy = X.ri(1, 5) * X.sgn(), sx = a - dx, sy = b - dy;
      if (!X.inMap(sx, sy)) return null;
      const verb = v => (v > 0 ? 'augmenté' : 'diminué');
      return { title: 'Filature', at: [a, b],
        clue: `Le suspect est parti du point ${P(sx, sy)}. Son abscisse a ${verb(dx)} de ${Math.abs(dx)}, puis son ordonnée a ${verb(dy)} de ${Math.abs(dy)}. Où s'est-il arrêté ?`,
        hint: `Calcule séparément : abscisse ${opAbs(sx, dx)}, ordonnée ${opAbs(sy, dy)}.`,
        found: `Abscisse : ${opAbs(sx, dx)} = ${fn(a)}. Ordonnée : ${opAbs(sy, dy)} = ${fn(b)}. Il s'est arrêté en ${P(a, b)}.`,
        proof: [['vec', [sx, sy], [a, sy]], ['vec', [a, sy], [a, b]], ['pt', [sx, sy], 'départ'], ['pt', [a, b], 'arrivée']],
        check: () => sx + dx === a && sy + dy === b,
        diagnose: p => (at(p, [sx - dx, b]) || at(p, [a, sy - dy]) || at(p, [sx - dx, sy - dy]) ? 'Tu es allé dans le mauvais sens : quand une coordonnée augmente, on va vers les nombres plus grands ; quand elle diminue, vers les plus petits.' : at(p, [sx, sy]) ? 'Tu es au point de départ : il reste à faire les deux déplacements.' : null) };
    });
  } },

  { id: 'symAxe', tier: [1, 2], make(X) {
    const [a, b] = X.pick(X.K), vert = X.r() < 0.5;
    return tries(20, () => {
      const d = X.ri(1, 5) * X.sgn(), m = (vert ? a : b) + d, A = vert ? [a + 2 * d, b] : [a, b + 2 * d];
      if (!X.inMap(...A)) return null;
      const line = vert ? `la droite d'abscisse ${fn(m)}` : `la droite d'ordonnée ${fn(m)}`;
      return { title: 'Reflet trompeur', at: [a, b],
        clue: `Le suspect se cache au symétrique du point A${P(...A)} par rapport à ${line}.`,
        hint: `Le symétrique est à la même distance de la droite que A, mais de l'autre côté. A est à ${car(Math.abs(d))} de la droite.`,
        found: `A est à ${car(Math.abs(d))} de ${line} ; son symétrique aussi, de l'autre côté : ${P(a, b)}.`,
        proof: [vert ? ['axis', [m, X.ymin], [m, X.ymax]] : ['axis', [X.xmin, m], [X.xmax, m]], ['seg', A, [a, b], 1], ['pt', A, 'A'], ['pt', [a, b], 'symétrique']],
        check: () => (vert ? (A[0] + a) / 2 === m && A[1] === b : (A[1] + b) / 2 === m && A[0] === a),
        diagnose: p => (at(p, A) ? 'Tu es sur A lui-même : son symétrique est de l\'autre côté de la droite.' : (vert ? Math.abs(p[0] - m) < 0.5 : Math.abs(p[1] - m) < 0.5) ? 'Tu es sur la droite : le symétrique est de l\'autre côté, aussi loin de la droite que A.' : null) };
    });
  } },

  { id: 'milieuDroit', tier: [1], make(X) {
    const [a, b] = X.pick(X.K);
    return tries(20, () => {
      const n = X.ri(1, 6) * X.sgn(), v = X.r() < 0.5 ? [n, 0] : [0, n], A = [a - v[0], b - v[1]], B = [a + v[0], b + v[1]];
      if (!X.inMap(...A) || !X.inMap(...B)) return null;
      return { title: 'À mi-chemin', at: [a, b],
        clue: `Deux témoins ont vu passer le suspect, en A${P(...A)} puis en B${P(...B)}. Il s'est caché exactement au milieu du segment [AB].`,
        hint: `Compte les carreaux entre A et B, puis divise par 2 : le milieu est à mi-chemin.`,
        found: `Entre A et B, il y a ${car(2 * Math.abs(n))} ; le milieu est à ${car(Math.abs(n))} de chacun : ${P(a, b)}.`,
        proof: [['seg', A, B], ['pt', A, 'A'], ['pt', B, 'B'], ['pt', [a, b], 'milieu']],
        check: () => (A[0] + B[0]) / 2 === a && (A[1] + B[1]) / 2 === b,
        diagnose: p => (at(p, A) || at(p, B) ? 'Tu es sur une extrémité du segment : le milieu est à mi-chemin entre A et B.' : null) };
    });
  } },

  /* ---------- 5e ---------- */
  { id: 'milieu', tier: [2, 3], make(X) {
    const [a, b] = X.pick(X.K);
    return tries(20, () => {
      const v = [X.ri(1, 5) * X.sgn(), X.ri(1, 5) * X.sgn()], A = [a - v[0], b - v[1]], B = [a + v[0], b + v[1]];
      if (!X.inMap(...A) || !X.inMap(...B)) return null;
      return { title: 'Le point du milieu', at: [a, b],
        clue: `Deux caméras ont filmé le suspect en A${P(...A)} et en B${P(...B)}. Il s'est caché au milieu du segment [AB].`,
        hint: 'Le milieu a pour abscisse la moyenne des abscisses de A et B, et pour ordonnée la moyenne de leurs ordonnées.',
        found: `Abscisse : (${fn(A[0])} + ${par(B[0])}) ÷ 2 = ${fn(a)}. Ordonnée : (${fn(A[1])} + ${par(B[1])}) ÷ 2 = ${fn(b)}. Le milieu est ${P(a, b)}.`,
        proof: [['seg', A, B], ['pt', A, 'A'], ['pt', B, 'B'], ['pt', [a, b], 'milieu']],
        check: () => (A[0] + B[0]) / 2 === a && (A[1] + B[1]) / 2 === b,
        diagnose: p => (at(p, A) || at(p, B) ? 'Tu es sur une extrémité du segment : le milieu est à mi-chemin entre A et B.' : null) };
    });
  } },

  { id: 'symCentre', tier: [2, 3], make(X) {
    const [a, b] = X.pick(X.K);
    return tries(20, () => {
      const v = [X.ri(-4, 4), X.ri(-4, 4)]; if (!v[0] && !v[1]) return null;
      const Cc = [a + v[0], b + v[1]], A = [a + 2 * v[0], b + 2 * v[1]];
      if (!X.inMap(...A) || !X.inMap(...Cc)) return null;
      return { title: 'Demi-tour', at: [a, b],
        clue: `Le suspect se cache au symétrique du point A${P(...A)} par rapport au point C${P(...Cc)}.`,
        hint: 'C est le milieu du segment qui relie A à la cachette : va de A jusqu\'à C, puis continue encore autant dans la même direction.',
        found: `De A à C : ${dlt(-v[0])} en abscisse et ${dlt(-v[1])} en ordonnée. On recommence depuis C : ${P(a, b)}.`,
        proof: [['seg', A, [a, b]], ['pt', A, 'A'], ['pt', Cc, 'C'], ['pt', [a, b], 'symétrique']],
        check: () => (A[0] + a) / 2 === Cc[0] && (A[1] + b) / 2 === Cc[1],
        diagnose: p => (at(p, Cc) ? 'Tu es sur le centre C : continue, le symétrique est aussi loin de C que A, mais de l\'autre côté.' : at(p, A) ? 'Tu es sur A : son symétrique est de l\'autre côté de C.' : null) };
    });
  } },

  { id: 'relatifs', tier: [2], make(X) {
    const [a, b] = X.pick(X.K);
    return tries(30, () => {
      const dx = X.ri(-6, 6), dy = X.ri(-6, 6), sx = a - dx, sy = b - dy;
      if ((dx >= 0 && dy >= 0) || !dx || !dy || !X.inMap(sx, sy)) return null;
      return { title: 'Calcul de piste', at: [a, b],
        clue: `Le suspect est parti du point ${P(sx, sy)}. On ajoute ${fn(dx)} à son abscisse et ${fn(dy)} à son ordonnée. Où se cache-t-il ?`,
        hint: `Ajouter un nombre négatif revient à soustraire sa distance à zéro. Calcule ${fn(sx)} + ${par(dx)}, puis ${fn(sy)} + ${par(dy)}.`,
        found: `${fn(sx)} + ${par(dx)} = ${fn(a)} et ${fn(sy)} + ${par(dy)} = ${fn(b)} : il se cache en ${P(a, b)}.`,
        proof: [['vec', [sx, sy], [a, b]], ['pt', [sx, sy], 'départ'], ['pt', [a, b], 'cachette']],
        check: () => sx + dx === a && sy + dy === b,
        diagnose: p => (at(p, [sx - dx, b]) || at(p, [a, sy - dy]) || at(p, [sx - dx, sy - dy]) ? `Attention au signe : ajouter un nombre négatif fait diminuer la coordonnée (par exemple ${fn(sx)} + ${par(dx)} = ${fn(sx + dx)}).` : null) };
    });
  } },

  { id: 'mediatrice', tier: [2, 3], make(X) {
    const [a, b] = X.pick(X.K), hor = X.r() < 0.5;   /* hor : A et B ont la même ordonnée */
    return tries(20, () => {
      const d = X.ri(1, 5), e = X.ri(1, 5) * X.sgn();
      const A = hor ? [a - d, b + e] : [a + e, b - d], B = hor ? [a + d, b + e] : [a + e, b + d];
      if (!X.inMap(...A) || !X.inMap(...B)) return null;
      const line = hor ? `la droite d'ordonnée ${fn(b)}` : `la droite d'abscisse ${fn(a)}`, med = hor ? `la droite d'abscisse ${fn(a)}` : `la droite d'ordonnée ${fn(b)}`;
      return { title: 'À égale distance', at: [a, b],
        clue: `Le suspect est sur ${line}, à égale distance de A${P(...A)} et de B${P(...B)}.`,
        hint: `Les points à égale distance de A et de B forment la médiatrice de [AB] : elle est perpendiculaire à [AB] et passe par son milieu.`,
        found: `A et B ont la même ${hor ? 'ordonnée' : 'abscisse'} : la médiatrice de [AB] est ${med}. Elle coupe ${line} en ${P(a, b)}.`,
        proof: [['seg', A, B, 1], hor ? ['axis', [a, X.ymin], [a, X.ymax]] : ['axis', [X.xmin, b], [X.xmax, b]], ['seg', A, [a, b]], ['seg', B, [a, b]], ['pt', A, 'A'], ['pt', B, 'B'], ['pt', [a, b], 'cachette']],
        check: () => hyp(A[0] - a, A[1] - b) === hyp(B[0] - a, B[1] - b) && (hor ? A[1] === B[1] : A[0] === B[0]),
        diagnose: p => (at(p, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]) ? `Tu es au milieu de [AB] : c'est bien sur la médiatrice, mais le suspect est aussi sur ${line}. Suis la médiatrice jusqu'à elle.` : null) };
    });
  } },

  { id: 'intrus', tier: [2, 3], make(X) {
    const [a, b] = X.pick(X.K), del = () => X.ri(1, 3) * X.sgn();
    /* chaque témoignage : un texte vrai ou faux, la propriété réellement testée, et l'explication s'il est faux */
    const kinds = [
      lie => { const v = lie ? a + del() : a; return { txt: `Il se tenait sur la droite d'abscisse ${fn(v)}.`, holds: (x) => x === v, why: `Le suspect a pour abscisse ${fn(a)}, pas ${fn(v)}.` }; },
      lie => { const v = lie ? b + del() : b; return { txt: `Son ordonnée était ${fn(v)}.`, holds: (x, y) => y === v, why: `Le suspect a pour ordonnée ${fn(b)}, pas ${fn(v)}.` }; },
      lie => { const s = lie ? del() : 0, w = [X.ri(1, 3), X.ri(1, 3)], A = [a + s - w[0], b - w[1]], B = [a + s + w[0], b + w[1]];
        if (!X.inMap(...A) || !X.inMap(...B)) return null;
        return { txt: `Il était au milieu du segment d'extrémités ${P(...A)} et ${P(...B)}.`, holds: (x, y) => (A[0] + B[0]) / 2 === x && (A[1] + B[1]) / 2 === y,
          why: `Le milieu de ces deux points est ${P((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)}, pas ${P(a, b)}.` }; },
      lie => { const n = X.ri(2, 5), Q = [a + n * X.sgn(), b], said = lie ? n + X.pick([1, -1]) : n;
        if (!X.inMap(...Q)) return null;
        return { txt: `Il était à ${car(said)} du point ${P(...Q)}, sur la même ordonnée.`, holds: (x, y) => y === Q[1] && Math.abs(x - Q[0]) === said,
          why: `Entre ${P(...Q)} et ${P(a, b)}, il y a ${car(n)}, pas ${said}.` }; },
      lie => { if ((!a && !b) || X.xmin >= 0) return null;   /* seulement dans une ville où l'origine est au milieu du plan */ const s = lie ? del() : 0, A = [-a + s, -b];
        return { txt: `Il était au symétrique du point ${P(...A)} par rapport à l'origine du repère.`, holds: (x, y) => x === -A[0] && y === -A[1],
          why: `Le symétrique de ${P(...A)} par rapport à l'origine est ${P(-A[0], -A[1])}, pas ${P(a, b)}.` }; }
    ];
    return tries(10, () => {
      const order = kinds.map((k, i) => [X.r(), i]).sort((u, v) => u[0] - v[0]).slice(0, 3).map(u => u[1]), liar = X.ri(0, 2);
      const said = order.map((k, i) => kinds[k](i === liar)); if (said.some(s => !s)) return null;   /* configuration hors carte : on retire au sort */
      const names = WITNESSES.map(n => [X.r(), n]).sort((u, v) => u[0] - v[0]).slice(0, 3).map(u => u[1]);
      const q = `Le suspect a été arrêté au point ${P(a, b)}. Trois témoins l'avaient décrit, mais l'un d'eux s'est trompé.\n` +
        said.map((s, i) => `• ${names[i]} : « ${s.txt} »`).join('\n') + '\nQui s\'est trompé ?';
      const w = said[liar].why, quiz = { q, opts: names.slice(), ok: liar, why: `${names[liar]} s'est trompé(e) : ${w.charAt(0).toLowerCase() + w.slice(1)}` };
      return { title: 'Le faux témoin', quiz, catchAt: [a, b], marks: [['pt', [a, b], 'arrêté ici']],
        clue: `Le suspect a été arrêté au point ${P(a, b)}… mais l'un des trois témoins s'est trompé dans sa description. Lequel ? Bouton « Répondre ».`,
        hint: 'Vérifie chaque témoignage avec les coordonnées du point d\'arrestation : deux sont justes, un seul est faux.',
        found: quiz.why, proof: [['pt', [a, b], P(a, b)]],
        check: () => said.every((s, i) => s.holds(a, b) === (i !== liar)) };
    });
  } },

  /* ---------- 4e ---------- */
  { id: 'pythagore', tier: [3], make(X) {
    const [a, b] = X.pick(X.K), hor = X.r() < 0.5;   /* hor : le suspect est sur une droite d'ordonnée fixe */
    return tries(30, () => {
      const [u, v, d] = X.pick([[4, 3, 5], [3, 4, 5], [8, 6, 10], [6, 8, 10]]), su = X.sgn(), sv = X.sgn();
      const A = hor ? [a - su * u, b + sv * v] : [a + sv * v, b - su * u], F = hor ? [A[0], b] : [a, A[1]];
      if (!X.inMap(...A)) return null;
      const line = hor ? `la droite d'ordonnée ${fn(b)}` : `la droite d'abscisse ${fn(a)}`, coord = hor ? 'abscisse' : 'ordonnée';
      return { title: 'À vol d\'oiseau', at: [a, b],
        clue: `Le suspect est sur ${line}, à ${d * 100} m à vol d'oiseau du point A${P(...A)}. Son ${coord} est plus ${su > 0 ? 'grande' : 'petite'} que celle de A. (1 carreau = 100 m)`,
        hint: `Trace le triangle rectangle : de A, rejoins ${line} en ${car(v)}. L'hypoténuse mesure ${car(d)} : le théorème de Pythagore donne le troisième côté.`,
        found: `${d}² = ${v}² + c², donc c² = ${d * d} − ${v * v} = ${u * u} et c = ${u}. Le suspect est à ${car(u)} du pied de la perpendiculaire : ${P(a, b)}.`,
        proof: [['seg', A, [a, b]], ['seg', A, F, 1], ['seg', F, [a, b], 1], ['pt', A, 'A'], ['pt', [a, b], `${d * 100} m`]],
        check: () => hyp(A[0] - a, A[1] - b) === d && (hor ? Math.sign(a - A[0]) === su : Math.sign(b - A[1]) === su),
        diagnose: p => (at(p, F) ? 'Tu es au pied de la perpendiculaire : il reste le troisième côté du triangle, à calculer avec Pythagore.' : at(p, hor ? [2 * A[0] - a, b] : [a, 2 * A[1] - b]) ? `Bonne distance, mauvais côté : relis si l'${coord} doit être plus grande ou plus petite que celle de A.` : null) };
    });
  } },

  { id: 'translation', tier: [3], make(X) {
    const [a, b] = X.pick(X.K);
    return tries(40, () => {
      const v = [X.ri(-5, 5), X.ri(-5, 5)]; if (Math.abs(v[0]) + Math.abs(v[1]) < 2) return null;
      const Cc = [a - v[0], b - v[1]], A = [X.ri(X.xmin + 1, X.xmax - 1), X.ri(X.ymin + 1, X.ymax - 1)], B = [A[0] + v[0], A[1] + v[1]];
      if (!X.inMap(...Cc) || !X.inMap(...A) || !X.inMap(...B) || hyp(A[0] - Cc[0], A[1] - Cc[1]) < 2) return null;
      return { title: 'Même trajet', at: [a, b],
        clue: `La translation qui transforme A${P(...A)} en B${P(...B)} transforme le point C${P(...Cc)} en la cachette du suspect.`,
        hint: 'Compte le déplacement de A vers B (en abscisse, puis en ordonnée) et fais exactement le même depuis C.',
        found: `De A à B : ${dlt(v[0])} en abscisse, ${dlt(v[1])} en ordonnée. Depuis C : ${fn(Cc[0])} + ${par(v[0])} = ${fn(a)} et ${fn(Cc[1])} + ${par(v[1])} = ${fn(b)}, soit ${P(a, b)}.`,
        proof: [['vec', A, B], ['vec', Cc, [a, b]], ['pt', A, 'A'], ['pt', B, 'B'], ['pt', Cc, 'C'], ['pt', [a, b], 'cachette']],
        check: () => a - Cc[0] === B[0] - A[0] && b - Cc[1] === B[1] - A[1],
        diagnose: p => (at(p, [Cc[0] - v[0], Cc[1] - v[1]]) ? 'Tu as fait le déplacement à l\'envers : on va dans le sens de A vers B, pas de B vers A.' : at(p, B) ? 'Tu es sur B : applique maintenant le même déplacement à partir de C.' : at(p, Cc) ? 'Tu es sur C : il reste à faire le déplacement de A vers B depuis ce point.' : null) };
    });
  } },

  { id: 'distance', tier: [3], make(X) {
    return tries(40, () => {
      const [u, v, d] = X.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
      const A = [X.ri(X.xmin + 1, X.xmax - 1), X.ri(X.ymin + 1, X.ymax - 1)], B = [A[0] + u * X.sgn(), A[1] + v * X.sgn()];
      if (!X.inMap(...A) || !X.inMap(...B)) return null;
      const m = n => `${n * 100} m`, quiz = { q: `Quelle distance le suspect a-t-il parcourue en ligne droite de A${P(...A)} à B${P(...B)} ? (1 carreau = 100 m)`,
        ...qcm(X, m(d), [m(u + v), m(d + 1), m(d - 1), m(Math.max(u, v) + 1)]),
        why: `Le triangle rectangle a des côtés de ${car(u)} et ${car(v)}. Pythagore : AB² = ${u}² + ${v}² = ${u * u + v * v} = ${d}², donc AB = ${car(d)}, soit ${m(d)}.` };
      return { title: 'La course du voleur', quiz, catchAt: X.has(...B) ? B : null, marks: [['seg', A, B, 1], ['pt', A, 'A'], ['pt', B, 'B']],
        clue: `Le suspect a filé en ligne droite de A${P(...A)} à B${P(...B)}. Quelle distance a-t-il parcourue ? Bouton « Répondre ».`,
        hint: 'Complète le segment [AB] en triangle rectangle avec une ligne horizontale et une verticale, puis utilise le théorème de Pythagore.',
        found: quiz.why, proof: [['seg', A, B], ['seg', A, [B[0], A[1]], 1], ['seg', [B[0], A[1]], B, 1], ['pt', A, 'A'], ['pt', B, 'B']],
        check: () => quiz.opts[quiz.ok] === m(hyp(B[0] - A[0], B[1] - A[1])) };
    });
  } }
];

export const TIER_LVL = ['', '6e', '5e', '4e'];

/* Une affaire du niveau demandé ; « avoid » évite de reproposer deux fois de suite le même modèle */
export function makeCase(X, tier, avoid = null) {
  const pool = TEMPLATES.filter(t => t.tier.includes(tier) && t.id !== avoid);
  for (let i = 0; i < 60; i++) {
    const tpl = X.pick(pool), c = tpl.make(X);
    if (c && (!c.at || X.has(...c.at))) return { ...c, id: tpl.id, tier, lvl: TIER_LVL[tier] };
  }
  const c = TEMPLATES[0].make(X); return { ...c, id: TEMPLATES[0].id, tier, lvl: TIER_LVL[tier] };
}
