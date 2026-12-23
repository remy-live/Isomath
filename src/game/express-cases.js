/* ★ Modèles d'affaires express : des mini-enquêtes générées au hasard, résolues en une à deux minutes.

   Chaque modèle reçoit un contexte X et renvoie une affaire (ou null s'il ne trouve pas de configuration qui tienne dans la ville) :
     X.r()           nombre aléatoire dans [0 ; 1[        X.ri(a, b)  entier entre a et b
     X.pick(t)       un élément du tableau t               X.sgn()     +1 ou −1
     X.K             points praticables et atteignables (repère maths, coordonnées entières)
     X.has(x, y)     le point est-il dans X.K ?            X.inMap(x, y)  le point est-il sur la carte ?
     X.table         { n, stalls } si la ville est une table de Pythagore (sinon null) ; make(X, niveau) reçoit aussi le niveau
     X.posters       affiches que l'on peut aller lire : { title, look, m : [x, y] où on la lit, repère maths }
     X.fete          la fête en cours ({ id, item: { many, the, icon } }), ou null
     X.places        lieux nommés de la ville avec leur adresse : { name, m : [x, y], repère maths }
     X.xmin … X.ymax bornes de la carte dans le repère maths

   Une affaire :
     { title, clue, hint, found, proof,
       at: [x, y]                  → il faut aller au point et l'inspecter
       ou targets: [[x, y]…], need: n  → plusieurs bonnes cases, il faut en trouver n
       ou cats: [...], goalCells, judge  → des chats à poser sur des cases (voir Pythagoria)
       ou quiz: { q, opts, ok, why } → on répond depuis la fiche ; marks : repères dessinés dès le début
       poster, posterMsg           → message griffonné sur une affiche (poster : l'objet à regarder, voir X.posters) : il faut d'abord la lire
       catchAt: [x, y]             → où apparaît le suspect une fois attrapé (par défaut : at)
       check()                     → vérifie, indépendamment du texte, que la réponse respecte l'énoncé (tests)
       diagnose(p)                 → facultatif : explique une erreur typique si l'élève inspecte le point p (repère maths) }
   Tout est en coordonnées du repère maths ; 1 carreau = 100 m. Pas de points cardinaux : abscisse et ordonnée. */
import { calcPair, CALCS } from './calc.js';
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

  { id: 'affiche', tier: [1, 2], make(X, tier) {
    if (!X.posters.length) return null;
    const A = X.pick(X.posters), near = P(Math.round(A.m[0]), Math.round(A.m[1]));
    return tries(20, () => {
      const [a, b] = X.pick(X.K);
      if (Math.hypot(a - A.m[0], b - A.m[1]) < 3) return null;   /* le rendez-vous n'est pas à côté de l'affiche */
      const base = { title: "Le message de l'affiche", at: [a, b], poster: A.look,
        clue: `Le suspect a griffonné un message au crayon sur l'affiche « ${A.title} », près du point ${near}. Va la lire (bouton d'action devant l'affiche), puis rends-toi où elle l'indique.` };
      if (tier === 1) return { ...base, posterMsg: `Rendez-vous au point ${P(a, b)}.`,
        hint: `Approche-toi de l'affiche « ${A.title} » (près de ${near}) et appuie sur Espace pour la lire. Le message donne l'abscisse, puis l'ordonnée.`,
        found: `Le message disait ${P(a, b)} : abscisse ${fn(a)}, ordonnée ${fn(b)}.`,
        proof: [['pt', [Math.round(A.m[0]), Math.round(A.m[1])], 'affiche'], ['pt', [a, b], P(a, b)]], check: () => true };
      const dx = X.ri(1, 4) * X.sgn(), dy = X.ri(1, 4) * X.sgn(), E = [a - dx, b - dy], F = [a + dx, b + dy];
      if (!X.inMap(...E) || !X.inMap(...F)) return null;
      return { ...base, posterMsg: `Rendez-vous au milieu du segment qui relie ${P(...E)} et ${P(...F)}.`,
        hint: `Lis d'abord l'affiche « ${A.title} » (près de ${near}). Le milieu a pour abscisse la moyenne des abscisses, et pour ordonnée la moyenne des ordonnées.`,
        found: `Milieu : ((${fn(E[0])} + ${par(F[0])}) ÷ 2 ; (${fn(E[1])} + ${par(F[1])}) ÷ 2) = ${P(a, b)}.`,
        proof: [['seg', E, F], ['pt', E, ''], ['pt', F, ''], ['pt', [a, b], 'milieu']],
        check: () => (E[0] + F[0]) / 2 === a && (E[1] + F[1]) / 2 === b };
    });
  } },

  { id: 'chasse', tier: [1, 2], make(X, tier) {
    if (!X.fete) return null;   /* seulement pendant une fête : chasse aux cadeaux, aux citrouilles ou aux œufs */
    const it = X.fete.item;
    return tries(20, () => {
      const T = []; for (let k = 0; k < 40 && T.length < 3; k++) { const p = X.pick(X.K); if (T.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) >= 3)) T.push(p); }
      if (T.length < 3) return null;
      /* 6e : les coordonnées sont données ; 5e : chaque coordonnée est une petite opération à calculer */
      const op = v => { const d = X.ri(1, 4); return X.r() < 0.5 ? `${fn(v - d)} + ${d}` : `${fn(v + d)} − ${d}`; };
      const shown = tier === 1 ? T.map(p => P(...p)) : T.map(p => `(${op(p[0])} ; ${op(p[1])})`);
      return { title: `La chasse aux ${it.many}`, targets: T, need: 3,
        clue: `${it.icon} Le suspect a caché trois ${it.many} en ville pour brouiller les pistes. Ils sont aux points ${shown[0]}, ${shown[1]} et ${shown[2]}. Va inspecter chaque point !`,
        hint: tier === 1 ? "Pour chaque point : l'abscisse d'abord (axe rouge), l'ordonnée ensuite (axe bleu). Commence par le plus proche de toi." : "Calcule d'abord chaque coordonnée, puis repère le point : abscisse sur l'axe rouge, ordonnée sur l'axe bleu.",
        found: `Les trois ${it.many} étaient en ${T.map(p => P(...p)).join(', ')}.`,
        proof: T.map(p => ['pt', p, it.icon]), check: () => T.length === 3 };
    });
  } },

  { id: 'carreaux', tier: [1], make(X) {
    /* deux lieux sur la même droite (même abscisse ou même ordonnée), sinon deux points praticables */
    const pairs = [];
    for (const p of X.places) for (const q of X.places) if (p !== q && p.name < q.name && (p.m[0] === q.m[0] || p.m[1] === q.m[1]) && (p.m[0] !== q.m[0] || p.m[1] !== q.m[1])) pairs.push([p.name, p.m, q.name, q.m]);
    return tries(20, () => {
      let A, B, nA, nB;
      if (pairs.length && X.r() < 0.7) [nA, A, nB, B] = X.pick(pairs);
      else { A = X.pick(X.K); const vert = X.r() < 0.5, d = X.ri(2, 8) * X.sgn(); B = vert ? [A[0], A[1] + d] : [A[0] + d, A[1]]; if (!X.has(...B)) return null; nA = 'le point ' + P(...A); nB = 'le point ' + P(...B); }
      const same = A[0] === B[0] ? 'abscisse' : 'ordonnée', other = same === 'abscisse' ? 1 : 0, n = Math.abs(B[other] - A[other]), good = `${n * 100} m`;
      const name = (nm, m) => nm.startsWith('le point') ? nm : `${nm} ${P(...m)}`;
      const quiz = { q: `Quelle distance le suspect a-t-il parcourue ?`, ...qcm(X, good, [`${n} m`, `${(n + 1) * 100} m`, `${(n - 1) * 100} m`, `${n * 10} m`, `${n * 1000} m`]),
        why: `Les deux points ont la même ${same} ; l'autre coordonnée passe de ${fn(A[other])} à ${fn(B[other])} : ${car(n)}, soit ${n} × 100 m = ${good}.` };
      return { title: 'Course en ligne droite', quiz, catchAt: B, marks: [['seg', A, B, 1], ['pt', A, ''], ['pt', B, '']],
        clue: `Le suspect a couru en ligne droite de ${name(nA, A)} jusqu'à ${name(nB, B)}. Rappel : 1 carreau = 100 m. Quelle distance a-t-il parcourue ? Bouton « Répondre ».`,
        hint: `Les deux points ont la même ${same}. Compte les carreaux entre ${fn(A[other])} et ${fn(B[other])}, puis multiplie par 100 m.`,
        found: quiz.why, proof: [['seg', A, B], ['pt', A, ''], ['pt', B, '']],
        check: () => quiz.opts[quiz.ok] === `${Math.abs(B[other] - A[other]) * 100} m` && A[1 - other] === B[1 - other] };
    });
  } },

  { id: 'quelLieu', tier: [1], make(X) {
    if (X.places.length < 4) return null;
    const T = X.pick(X.places), good = T.name, others = X.places.filter(p => p.name !== good).map(p => p.name);
    const sw = X.places.find(p => p.m[0] === T.m[1] && p.m[1] === T.m[0] && p.name !== good);   /* le lieu aux coordonnées inversées : piège classique */
    const quiz = { q: `Quel lieu se trouve au point ${P(...T.m)} ?`, ...qcm(X, good, [...(sw ? [sw.name] : []), ...others.sort(() => X.r() - 0.5)]),
      why: `Au point ${P(...T.m)} : abscisse ${fn(T.m[0])} (axe rouge), ordonnée ${fn(T.m[1])} (axe bleu). C'est ${good}.` };
    return { title: 'La planque', quiz, catchAt: T.m,
      clue: `Un indic a noté où se cache le suspect : au point ${P(...T.m)}. Quel lieu est-ce ? Regarde le plan, puis bouton « Répondre ».`,
      hint: `Cherche ${fn(T.m[0])} sur l'axe rouge des abscisses et ${fn(T.m[1])} sur l'axe bleu des ordonnées. Attention à ne pas les inverser !`,
      found: quiz.why, proof: [['seg', [T.m[0], 0], T.m, 1], ['seg', [0, T.m[1]], T.m, 1], ['pt', T.m, good]],
      check: () => quiz.opts[quiz.ok] === T.name };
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
        hintMarks: [['seg', A, F, 1], ['pt', F, 'angle droit']],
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
        hintMarks: [['seg', A, [B[0], A[1]], 1], ['seg', [B[0], A[1]], B, 1]],
        check: () => quiz.opts[quiz.ok] === m(hyp(B[0] - A[0], B[1] - A[1])) };
    });
  } },

  /* ---------- angles : à mesurer ou à construire avec le rapporteur du brouillon ---------- */
  { id: 'angleMesure', tier: [1, 2], make(X, tier) {
    return tries(40, () => {
      const [u, v] = X.pick(tier === 1 ? [[1, 1], [-1, 1], [0, 1], [1, -1], [-1, -1]] : [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, 3], [3, 1], [-1, 1]]), n = X.ri(2, tier === 1 ? 4 : 2);
      const O = [X.ri(X.xmin + 2, X.xmax - 2), X.ri(X.ymin + 2, X.ymax - 2)], A = [O[0] + X.ri(3, 5), O[1]], B = [O[0] + u * n, O[1] + v * n];
      if (!X.inMap(...O) || !X.inMap(...A) || !X.inMap(...B)) return null;
      const deg = Math.round(Math.acos(u / hyp(u, v)) * 180 / Math.PI), d = x => `${x}°`;
      const quiz = { q: 'Quelle est la mesure de l\'angle AOB, au degré près ? Sers-toi du rapporteur du brouillon.',
        ...qcm(X, d(deg), [d(180 - deg), d(deg + 20), d(Math.abs(deg - 25)), d(90), d(deg + 40)]),
        why: `Centre du rapporteur sur O, zéro sur la demi-droite [OA) : la demi-droite [OB) passe par la graduation ${deg}°. L'angle est ${deg < 90 ? 'aigu' : deg === 90 ? 'droit' : 'obtus'}${deg === 90 ? '' : ` : ce n'est donc pas ${180 - deg}°, qu'on lit sur l'autre sens de graduation`}.` };
      const fig = [['seg', O, A], ['seg', O, B], ['pt', O, 'O'], ['pt', A, 'A'], ['pt', B, 'B']];
      return { title: 'L\'angle du virage', quiz, catchAt: X.has(...B) ? B : null, marks: fig,
        clue: 'Le suspect venait de A, il a tourné au point O et il est reparti vers B. Les trois points sont sur le plan : mesure l\'angle AOB. Bouton « Répondre ».',
        hint: 'Ouvre le brouillon et sors le rapporteur : pose son centre sur O, tourne-le pour mettre le zéro sur la demi-droite [OA), puis lis la graduation où passe [OB).',
        found: quiz.why, proof: fig,
        check: () => { let t = Math.abs(Math.atan2(B[1] - O[1], B[0] - O[0]) - Math.atan2(A[1] - O[1], A[0] - O[0])) * 180 / Math.PI; if (t > 180) t = 360 - t; return quiz.opts[quiz.ok] === d(Math.round(t)); } };
    });
  } },

  { id: 'angleConstruit', tier: [2, 3], make(X) {
    return tries(40, () => {
      const O = X.pick(X.K), ang = X.pick([45, 135]), s = X.sgn(), n = X.ri(2, 5);
      const A = [O[0] + 4, O[1]], T = [O[0] + (ang === 45 ? n : -n), O[1] + s * n];
      if (!X.inMap(...A) || !X.has(...T)) return null;
      const side = s > 0 ? 'croissantes' : 'décroissantes';
      return { title: 'Virage au rapporteur', at: T, marks: [['pt', O, 'O'], ['pt', A, 'A']],
        clue: `Le suspect est parti du point O${P(...O)}. Sa route est une demi-droite d'origine O qui fait un angle de ${ang}° avec la demi-droite [OA), où A${P(...A)}. Il est allé du côté des ordonnées ${side} et se cache au point d'abscisse ${fn(T[0])}.`,
        hint: 'Dans le brouillon : centre le rapporteur sur O avec le zéro sur [OA), verrouille-le et marque la graduation. Trace ensuite la demi-droite à la règle, jusqu\'à la bonne abscisse.',
        found: `Avec un angle de ${ang}°, la demi-droite suit les diagonales des carreaux : un carreau en ordonnée pour chaque carreau en abscisse. De O : ${dlt(T[0] - O[0])} en abscisse et ${dlt(T[1] - O[1])} en ordonnée, soit ${P(...T)}.`,
        proof: [['seg', O, A, 1], ['seg', O, T], ['pt', O, 'O'], ['pt', A, 'A'], ['pt', T, 'cachette']],
        check: () => Math.abs(Math.abs(Math.atan2(T[1] - O[1], T[0] - O[0])) * 180 / Math.PI - ang) < 1e-9 && Math.sign(T[1] - O[1]) === s && A[1] === O[1] && A[0] > O[0],
        diagnose: p => (at(p, [T[0], 2 * O[1] - T[1]]) ? `Bon angle, mais du mauvais côté de [OA) : le suspect est allé du côté des ordonnées ${side}.` : at(p, [2 * O[0] - T[0], T[1]]) ? `Tu as lu l'autre sens de graduation : ${180 - ang}° au lieu de ${ang}°. Le zéro doit être sur [OA).` : null) };
    });
  } },

  /* ---------- livraisons : retrouver le bon animal parmi plusieurs, l'apporter à quelqu'un (voir delivery.js) ---------- */
  /* ---------- le point se calcule : les sortes de game/calc.js, celles du niveau de préférence ---------- */
  { id: 'calcul', tier: [1, 2, 3], make(X, tier) {
    const lvl = ['6e', '5e', '4e'][tier - 1], mine = Object.keys(CALCS).filter(t => CALCS[t].lv === lvl);
    return tries(12, () => {
      const [a, b] = X.pick(X.K), c = calcPair([a, b], lvl, mine, X.r); if (!c || c.kinds.length < (CALCS[c.kinds[0]].both ? 1 : 2)) return null;
      const fiches = [...new Set(c.kinds)].map(t => CALCS[t].method);
      return { title: 'Le point à calculer', at: [a, b],
        clue: `Le suspect a laissé un mot. ${c.text}`,
        hint: fiches.map(f => `${f[0]} : ${f[1]}`).join(' '),
        found: `${c.why ? c.why + ' ' : ''}Abscisse ${fn(a)}, ordonnée ${fn(b)} : c'est le point ${P(a, b)}. ${fiches.map(f => `Exemple : ${f[2]}`).join(' ')}`,
        proof: [['seg', [a, 0], [a, b], 1], ['seg', [0, b], [a, b], 1], ['pt', [a, b], P(a, b)]],
        check: () => true };
    });
  } },
  { id: 'livraison', tier: [1, 2, 3], make(X, tier) { return makeDelivery(X, tier); } },
  { id: 'livraisonTable', table: true, tier: [1, 2, 3], make(X, tier) { return makeDelivery(X, tier); } }
];

/* Destinataires possibles et leurs animaux (look : apparence, voir characters.js) */
const OWNERS = [
  { name: 'la fleuriste', look: 'fleuriste', pet: 'cat', col: '#f8fafc', col2: '#f59e0b' }, { name: 'le facteur', look: 'gardien', pet: 'dog', col: '#b45309', col2: '#78350f' },
  { name: 'la fromagère', look: 'fromagere', pet: 'cat', col: '#f59e0b', col2: '#fde68a' }, { name: 'le pêcheur', look: 'pecheur', pet: 'cat', col: '#94a3b8', col2: '#475569' },
  { name: 'le glacier', look: 'glacier', pet: 'dog', col: '#e5e7eb', col2: '#78350f' }, { name: 'la jardinière', look: 'jardiniere', pet: 'cat', col: '#1f2937', col2: '#f8fafc' }
];

function makeDelivery(X, tier) {
  return tries(30, () => {
    const T = X.pick(X.K), R = X.pick(X.K), dTR = Math.hypot(T[0] - R[0], T[1] - R[1]);
    if (dTR < 3 || dTR > 9) return null;
    const far = (p, qs, m) => qs.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= m);
    const decoys = [];
    for (let k = 0; k < 40 && decoys.length < (tier === 1 ? 2 : 3); k++) { const p = X.pick(X.K); if (far(p, [T, R, ...decoys], 2) && Math.hypot(p[0] - T[0], p[1] - T[1]) <= 6) decoys.push(p); }
    if (decoys.length < 2) return null;
    const o = X.pick(OWNERS), animal = o.pet === 'cat' ? 'chat' : 'chien', item = { name: `le ${animal} ${o.name.startsWith('la ') ? 'de ' + o.name : 'du ' + o.name.slice(3)}`, kind: o.pet, col: o.col, col2: o.col2 };
    /* où est le bon animal : dit avec des maths, plus ou moins directement selon le niveau */
    let where, rel, ok, hint, found;
    if (X.table) {
      const [a, b] = T, v = a * b;
      if (a < 1 || b < 1 || a > X.table.n || b > X.table.n) return null;
      if (tier === 1) { where = `sur la case ${a} × ${b}`; hint = `Colonne ${a}, ligne ${b}.`; found = `La case ${a} × ${b} est en (${a} ; ${b}).`; ok = () => true; }
      else { where = `sur la case de la colonne ${a} qui vaut ${v}`; hint = `${a} × ? = ${v} : le facteur qui manque est ${v} ÷ ${a}.`; found = `${a} × ${b} = ${v} : il était sur la case (${a} ; ${b}).`; ok = () => a * b === v; }
      rel = where;
    } else if (tier === 1) {
      where = `en ${P(...T)}`; hint = 'Lis les coordonnées : l\'abscisse d\'abord, sur l\'axe rouge.'; found = `Il était bien en ${P(...T)}.`; ok = () => true; rel = where;
    } else if (tier === 2) {
      const v = [X.ri(1, 3) * X.sgn(), X.ri(1, 3) * X.sgn()], A = [T[0] - v[0], T[1] - v[1]], B = [T[0] + v[0], T[1] + v[1]];
      if (!X.inMap(...A) || !X.inMap(...B)) return null;
      where = `au milieu du segment qui relie ${P(...A)} et ${P(...B)}`; hint = 'Le milieu a pour abscisse la moyenne des abscisses, et pour ordonnée la moyenne des ordonnées.';
      found = `(${fn(A[0])} + ${par(B[0])}) ÷ 2 = ${fn(T[0])} et (${fn(A[1])} + ${par(B[1])}) ÷ 2 = ${fn(T[1])} : il était en ${P(...T)}.`; ok = () => (A[0] + B[0]) / 2 === T[0] && (A[1] + B[1]) / 2 === T[1]; rel = where;
    } else {
      const v = [X.ri(-3, 3), X.ri(-3, 3)]; if (!v[0] && !v[1]) return null;
      const Cc = [T[0] + v[0], T[1] + v[1]], A = [T[0] + 2 * v[0], T[1] + 2 * v[1]];
      if (!X.inMap(...A) || !X.inMap(...Cc)) return null;
      where = `au symétrique du point ${P(...A)} par rapport au point ${P(...Cc)}`; hint = 'Le centre de symétrie est le milieu du segment qui relie le point à son symétrique.';
      found = `${P(...Cc)} est le milieu de ${P(...A)} et ${P(...T)} : il était en ${P(...T)}.`; ok = () => (A[0] + T[0]) / 2 === Cc[0] && (A[1] + T[1]) / 2 === Cc[1]; rel = where;
    }
    const spots = [T, ...decoys];
    return { title: `${item.name[3].toUpperCase()}${item.name.slice(4)} perdu`,   /* « Chat de la fleuriste perdu » */
      deliver: { item, spots, to: { name: o.name, look: o.look, at: R }, wrong: p => `« Ce n'est pas le mien ! Celui-là était en ${P(p[0], p[1])}. Le mien est ${rel}. »` },
      clue: `${item.name[0].toUpperCase() + item.name.slice(1)} s'est perdu ! ${spots.length} animaux se ressemblent : le bon est ${where}. Prends-le (touche Espace) et apporte-le à ${o.name}, qui attend en ${P(...R)}.`,
      hint, found: `${found} ${o.name[0].toUpperCase() + o.name.slice(1)} te remercie !`,
      proof: [['pt', T, 'le bon'], ['pt', R, '']],
      check: () => ok() && decoys.every(d => d[0] !== T[0] || d[1] !== T[1]) };
  });
}

/* ---------- Pythagoria : la table de Pythagore (cases de 1 à 12, valeur = abscisse × ordonnée) ----------
   Ces modèles portent table: true et ne servent que dans une ville qui a une table (X.table).
   Une affaire peut avoir plusieurs bonnes cases : targets (toutes celles qui conviennent) et need (combien en trouver).
   Une affaire « chats » (cats) se joue autrement : le détective pose chaque chat sur une case (touche Espace),
   le chat refuse une case qu'il n'aime pas (accepts), et judge(placés) dit si l'affaire est résolue. */
const cellsWith = (X, v) => { const out = []; for (let y = 1; y <= X.table.n; y++) for (let x = 1; x <= X.table.n; x++) if (x * y === v) out.push([x, y]); return out; };
const cellTxt = c => `${c[0]} × ${c[1]}`;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
/* explication d'une case inspectée par erreur */
const tableDiag = (X, v) => p => {
  const [x, y] = p, n = X.table.n;
  if (x < 1 || y < 1 || x > n || y > n) return `Tu es en dehors de la table : les cases vont de 1 à ${n}, en abscisse comme en ordonnée.`;
  return `Cette case vaut ${x} × ${y} = ${x * y}${v !== undefined ? `, pas ${v}` : ''}.`;
};
const CAT_COLS = [['#f59e0b', '#7c2d12'], ['#64748b', '#f8fafc'], ['#1f2937', '#f8fafc'], ['#f8fafc', '#94a3b8']];

TEMPLATES.push(
  { id: 'produitCase', table: true, tier: [1], make(X) {
    return tries(30, () => {
      const p = X.ri(2, 10) * X.ri(2, 10), T = cellsWith(X, p); if (T.length < 2) return null;
      return { title: 'Un produit', targets: T, need: 1,
        clue: `Le suspect se cache sur une case qui vaut ${p}. Plusieurs cases conviennent : une seule suffit !`,
        hint: `Cherche deux facteurs de 1 à 12 dont le produit fait ${p} : pense à tes tables.`,
        found: `Les cases qui valent ${p} : ${T.map(cellTxt).join(', ')}.`,
        proof: T.map(c => ['pt', c, String(p)]), diagnose: tableDiag(X, p),
        check: () => T.every(([x, y]) => x * y === p) && T.length >= 2 };
    });
  } },

  { id: 'carres', table: true, tier: [1, 2], make(X) {
    const q = X.ri(2, 12);
    return { title: 'La diagonale', at: [q, q],
      clue: `Sur la diagonale des carrés (abscisse = ordonnée), trouve la case qui vaut ${q * q}.`,
      hint: `Sur la diagonale, chaque case vaut un nombre multiplié par lui-même : quel nombre fois lui-même donne ${q * q} ?`,
      found: `${q} × ${q} = ${q * q} : c'est la case (${q} ; ${q}).`,
      proof: [['seg', [1, 1], [12, 12], 1], ['pt', [q, q], `${q} × ${q} = ${q * q}`]], diagnose: tableDiag(X, q * q),
      check: () => q >= 1 && q <= X.table.n };
  } },

  { id: 'miaou', table: true, tier: [1, 2], make(X) {
    return tries(40, () => {
      const v = X.ri(2, 12) * X.ri(2, 12), T = cellsWith(X, v); if (T.length < 2 || T.length > 4) return null;
      return { title: 'Le chat miaule', targets: T, need: T.length, meow: true,
        clue: `« Miaou… ${v} ! » Le chat miaule la valeur de sa case. ${T.length} cases valent ${v} : il saute de l'une à l'autre, inspecte-les toutes pour le coincer. On l'entend quand on s'approche.`,
        hint: `Cherche toutes les façons d'écrire ${v} comme produit de deux facteurs de 1 à 12 (pense à échanger les deux facteurs).`,
        found: `${v} = ${T.filter(([x, y]) => x <= y).map(cellTxt).join(' = ')} : les cachettes étaient ${T.map(([x, y]) => `(${x} ; ${y})`).join(', ')}.`,
        proof: T.map(c => ['pt', c, String(v)]), diagnose: tableDiag(X, v),
        check: () => T.every(([x, y]) => x * y === v) && T.length === cellsWith(X, v).length };
    });
  } },

  { id: 'abscProduit', table: true, tier: [2], make(X) {
    const a = X.ri(2, 12), b = X.ri(2, 12), p = a * b, byX = X.r() < 0.5;
    return { title: 'Le facteur qui manque', at: [a, b],
      clue: byX ? `Le suspect est sur la case d'abscisse ${a} qui vaut ${p}.` : `Le suspect est sur la case d'ordonnée ${b} qui vaut ${p}.`,
      hint: byX ? `${a} × ? = ${p} : le facteur qui manque est ${p} ÷ ${a}.` : `? × ${b} = ${p} : le facteur qui manque est ${p} ÷ ${b}.`,
      found: `${a} × ${b} = ${p}, donc ${byX ? `l'ordonnée vaut ${p} ÷ ${a} = ${b}` : `l'abscisse vaut ${p} ÷ ${b} = ${a}`} : case (${a} ; ${b}).`,
      proof: [byX ? ['seg', [a, 0], [a, b], 1] : ['seg', [0, b], [a, b], 1], ['pt', [a, b], `${a} × ${b} = ${p}`]], diagnose: tableDiag(X, p),
      check: () => a * b === p };
  } },

  { id: 'etal', table: true, tier: [2], make(X) {
    const stalls = X.table.stalls || []; if (!stalls.length) return null;
    return tries(30, () => {
      const st = X.pick(stalls), v = st.v, cols = [];
      for (let c = 1; c <= X.table.n; c++) if (v % c === 0 && v / c <= X.table.n && c !== st.i && X.has(c, v / c)) cols.push(c);
      if (!cols.length) return null;
      const c = X.pick(cols), r = v / c;
      return { title: 'Au prix de l\'étal', at: [c, r], marks: [['pt', [st.i, st.j], '?']],
        clue: `L'étal marqué « ? » vend tout ${v} €. Le chat s'est caché sur une case qui vaut autant, dans la colonne d'abscisse ${c}.`,
        hint: `Le prix de l'étal est la valeur de sa case. ${c} × ? = ${v} : le facteur qui manque est ${v} ÷ ${c}.`,
        found: `L'étal vaut ${st.i} × ${st.j} = ${v}. Dans la colonne ${c} : ${c} × ${r} = ${v}, donc la case (${c} ; ${r}).`,
        proof: [['pt', [st.i, st.j], `${v} €`], ['seg', [c, 0], [c, r], 1], ['pt', [c, r], `${c} × ${r} = ${v}`]], diagnose: tableDiag(X, v),
        check: () => c * r === v && st.i * st.j === v };
    });
  } },

  { id: 'deuxConditions', table: true, tier: [2, 3], make(X) {
    return tries(30, () => {
      const x = X.ri(1, 12), y = X.ri(1, 12); if (x === y) return null;
      const p = x * y, s = x + y, smaller = x < y;
      const sols = cellsWith(X, p).filter(([u, v]) => u + v === s && (u < v) === smaller);
      if (sols.length !== 1) return null;
      return { title: 'Deux indices', at: [x, y],
        clue: `Le suspect est sur une case qui vaut ${p}, et la somme de ses deux facteurs fait ${s}. Son abscisse est plus ${smaller ? 'petite' : 'grande'} que son ordonnée.`,
        hint: `Liste les cases qui valent ${p} (${cellsWith(X, p).filter(([u, v]) => u <= v).map(cellTxt).join(', ')}), puis garde celle dont les facteurs font ${s} ensemble.`,
        found: `${x} × ${y} = ${p} et ${x} + ${y} = ${s} : c'est la case (${x} ; ${y}).`,
        proof: [['pt', [x, y], `${x} × ${y} = ${p}`], ['pt', [y, x], '']], diagnose: tableDiag(X, p),
        check: () => x * y === p && x + y === s && (x < y) === smaller && sols.length === 1 };
    });
  } },

  { id: 'toutesCases', table: true, tier: [2, 3], make(X) {
    return tries(30, () => {
      const p = X.pick([12, 16, 18, 20, 24, 30, 36, 40, 48, 60, 72]), T = cellsWith(X, p);
      if (T.length < 3 || T.length > 6) return null;
      return { title: 'Toutes les cases', targets: T, need: T.length,
        clue: `Affaire spéciale : le suspect a laissé un indice sur CHAQUE case qui vaut ${p}. Trouve-les toutes : il y en a ${T.length}.`,
        hint: `Cherche les diviseurs de ${p} jusqu'à 12 : chaque diviseur d donne la case (d ; ${p} ÷ d).`,
        found: `Les ${T.length} cases qui valent ${p} : ${T.map(cellTxt).join(', ')}.`,
        proof: T.map(c => ['pt', c, String(p)]), diagnose: tableDiag(X, p),
        check: () => T.every(([x, y]) => x * y === p) && T.length === cellsWith(X, p).length };
    });
  } },

  { id: 'doubleProduit', table: true, tier: [3], make(X) {
    const x = X.ri(1, 6), y = 2 * x, p = x * y;
    return { title: 'Le double', at: [x, y],
      clue: `L'ordonnée de cette case est le double de son abscisse, et la case vaut ${p}.`,
      hint: `Si l'abscisse vaut x, la case vaut x × 2x = 2 × x × x. Donc x × x = ${p} ÷ 2 = ${p / 2}.`,
      found: `x × x = ${p / 2}, donc x = ${x} et l'ordonnée vaut ${y} : ${x} × ${y} = ${p}. Case (${x} ; ${y}).`,
      proof: [['pt', [x, y], `${x} × ${y} = ${p}`]], diagnose: tableDiag(X, p),
      check: () => y === 2 * x && x * y === p };
  } },

  /* Les chats qui aiment un nombre : chacun ne s'assoit que sur un multiple de son nombre.
     Il faut les poser tous sur des cases de même valeur, la plus petite possible (le plus petit multiple commun, sans le nommer). */
  { id: 'chatsMultiples', table: true, tier: [1, 2, 3], make(X, tier) {
    const sets = { 1: [[2, 4], [3, 6], [2, 6], [4, 8], [3, 9], [5, 10]], 2: [[4, 6], [3, 4], [6, 8], [4, 10], [6, 9], [2, 3], [3, 5], [8, 12], [2, 5]], 3: [[3, 4, 6], [2, 3, 4], [4, 6, 8], [3, 6, 9], [2, 3, 5]] };
    return tries(20, () => {
      const ns = X.pick(sets[tier] || sets[2]), L = ns.reduce((m, k) => m * k / gcd(m, k));
      const T = cellsWith(X, L).filter(p => X.has(...p)); if (T.length < ns.length) return null;
      const names = ns.slice(0, -1).map(k => 'du ' + k).join(', ') + ' et du ' + ns[ns.length - 1];   /* « du 3, du 4 et du 6 » */
      const cats = ns.map((k, i) => ({ label: String(k), name: `le chat du ${k}`, col: CAT_COLS[i][0], col2: CAT_COLS[i][1], accepts: v => v % k === 0,
        refuse: v => `Le chat du ${k} ne veut pas s'asseoir sur ${v} : ${v} n'est pas dans la table de ${k}.` }));
      return { title: 'Les chats difficiles', cats, goalCells: T.slice(0, ns.length),
        clue: `Les chats ${names} te suivent. Chacun n'aime que les cases de SA table (le chat du ${ns[0]} : ${ns[0]}, ${ns[0] * 2}, ${ns[0] * 3}…). Pose-les tous (touche Espace) sur des cases qui ont la même valeur, la plus petite possible. Un chat par case !`,
        hint: `Écris le début de la table de chaque chat (${ns.map(k => `${k}, ${k * 2}, ${k * 3}…`).join(' / ')}) et cherche le premier nombre qui est dans toutes.`,
        found: `Le plus petit nombre que tous les chats aiment est ${L} (${ns.map(k => `${L} = ${k} × ${L / k}`).join(', ')}). Ils dorment sur des cases qui valent ${L}.`,
        proof: T.map(c => ['pt', c, String(L)]),
        judge: placed => {
          const vals = placed.map(p => p.v);
          if (new Set(vals).size > 1) return { msg: `Ils ne sont pas tous sur le même nombre (${vals.join(', ')}). Reprends-en un et déplace-le.`, error: true };
          if (vals[0] !== L) return { msg: `Ils sont tous d'accord sur ${vals[0]}… mais il existe un nombre plus petit que tous aiment. Reprends-les et cherche encore.`, error: true };
          return { done: true };
        },
        check: () => ns.every(k => L % k === 0) && ![...Array(L - 1)].some((_, k) => ns.every(c => (k + 1) % c === 0)) && T.length >= ns.length };
    });
  } },

  /* Deux chats qui portent chacun un nombre : ils veulent dormir sur la même ligne, la plus haute possible
     (le plus grand diviseur commun, sans le nommer). Chacun ne s'assoit que sur la case qui porte exactement son nombre. */
  { id: 'chatsLigne', table: true, tier: [3], make(X) {
    return tries(20, () => {
      const [a, b] = X.pick([[24, 36], [18, 30], [20, 30], [16, 40], [21, 35], [27, 45], [12, 18], [30, 45], [28, 42], [36, 60], [40, 60], [32, 48]]);
      const y = gcd(a, b); if (a / y > X.table.n || b / y > X.table.n || y > X.table.n) return null;
      const T = [[a / y, y], [b / y, y]]; if (!T.every(p => X.has(...p))) return null;
      const cats = [a, b].map((k, i) => ({ label: String(k), name: `le chat du ${k}`, col: CAT_COLS[i][0], col2: CAT_COLS[i][1], accepts: v => v === k,
        refuse: v => `Le chat du ${k} ne s'assoit que sur une case qui vaut exactement ${k}, pas ${v}.` }));
      return { title: 'Sur la même ligne', cats, goalCells: T,
        clue: `Le chat du ${a} et le chat du ${b} veulent dormir sur la MÊME ligne (même ordonnée), la plus haute possible. Chacun ne s'assoit que sur une case qui vaut exactement son nombre. Pose-les (touche Espace).`,
        hint: `Sur la ligne d'ordonnée y, les cases valent y, 2y, 3y… : ${a} et ${b} doivent être tous les deux dans la table de y. Cherche le plus grand y possible.`,
        found: `Le plus grand nombre qui divise à la fois ${a} et ${b} est ${y} : sur la ligne ${y}, ${a / y} × ${y} = ${a} et ${b / y} × ${y} = ${b}.`,
        proof: [['seg', [0, y], [12, y], 1], ...T.map(c => ['pt', c, String(c[0] * c[1])])],
        judge: placed => {
          if (placed[0].j !== placed[1].j) return { msg: `Ils ne sont pas sur la même ligne (ordonnées ${placed[0].j} et ${placed[1].j}). Reprends-en un.`, error: true };
          if (placed[0].j !== y) return { msg: `Ils sont bien sur la même ligne, la ligne ${placed[0].j}… mais une ligne plus haute leur convient aussi. Cherche encore.`, error: true };
          return { done: true };
        },
        check: () => a % y === 0 && b % y === 0 && ![...Array(X.table.n - y)].some((_, k) => { const z = y + k + 1; return a % z === 0 && b % z === 0 && a / z <= X.table.n && b / z <= X.table.n; }) };
    });
  } }
);

export const TIER_LVL = ['', '6e', '5e', '4e'];

/* Une affaire du niveau demandé ; « avoid » évite de reproposer deux fois de suite le même modèle */
export function makeCase(X, tier, avoid = null) {
  const forCity = t => !!t.table === !!X.table;
  const pool = TEMPLATES.filter(t => forCity(t) && t.tier.includes(tier) && t.id !== avoid);
  const ok = c => c && (c.at ? X.has(...c.at) : c.deliver ? [...c.deliver.spots, c.deliver.to.at].every(p => X.has(...p)) : c.cats ? c.goalCells.length === c.cats.length : !c.targets || (c.targets.length >= c.need && c.targets.every(p => X.has(...p))));
  for (let i = 0; i < 60; i++) {
    const tpl = X.pick(pool), c = tpl.make(X, tier);
    if (ok(c)) return { ...c, id: tpl.id, tier, lvl: TIER_LVL[tier] };
  }
  const tpl = TEMPLATES.find(t => forCity(t) && t.tier.includes(1)), c = tpl.make(X, 1);
  return { ...c, id: tpl.id, tier, lvl: TIER_LVL[tier] };
}
