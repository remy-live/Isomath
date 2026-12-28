/* Le tangram, une sorte d'énigme des livres (game/puzzles.js) : recouvrir une silhouette avec des pièces que l'on fait glisser et tourner. Mêmes fonctions que les autres sortes, et `glisser`, pour les pièces que l'on déplace au doigt.
   p : { nom, sol, traits, a } — sol : une solution, pièce par pièce, « G 0 0 4 0 2 2 | M … » (la pièce, puis ses sommets, en unités) ; traits : on montre où vont les pièces ; a : la figure est tournée de a fois 45°.
   Les pièces : G, le grand triangle (aire 4) ; M, le moyen (2) ; P, le petit (1) ; C, le carré (2) ; L, le parallélogramme (2). Toute façon de recouvrir la silhouette est acceptée, pas seulement sol.
   st.P : [{ k, col, x, y, r, f }] — x, y : le centre de la pièce, en unités, dans le repère de la silhouette ; r : combien de fois 45° ; f : retournée. Le plateau est sous la silhouette, ou à côté si st.large. */
import { DEFS, plural, pts, svg } from './puzzles-dessin.js';

const U = 27, HUIT = Math.PI / 4, JUSTE = 0.995;   /* combien de points vaut une unité ; à partir de quelle part d'une pièce on la dit à sa place */
const FORMES = { G: [[0, 0], [4, 0], [2, 2]], M: [[0, 0], [2, 0], [0, 2]], P: [[0, 0], [2, 0], [1, 1]], C: [[1, 0], [2, 1], [1, 2], [0, 1]], L: [[0, 0], [2, 0], [3, 1], [1, 1]] };
const COULEURS = { G: ['#e4572e', '#f3a712'], M: ['#2e9e5b'], P: ['#d6409f', '#0ea5b7'], C: ['#3b6fe0'], L: ['#8b5cf6'] };
const NOMS = { G: 'le grand triangle', M: 'le triangle moyen', P: 'un petit triangle', C: 'le carré', L: 'le parallélogramme' };
const aireSignee = P => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2, aire = P => Math.abs(aireSignee(P));
const centre = P => { const n = P.length; return P.reduce((c, p) => [c[0] + p[0] / n, c[1] + p[1] / n], [0, 0]); }, tourne = ([x, y], r) => { const c = Math.cos(r * HUIT), s = Math.sin(r * HUIT); return [x * c - y * s, x * s + y * c]; };
/* les sommets d'une pièce posée */
const sommets = o => { const B = FORMES[o.k], g = centre(B); return B.map(p => { const q = tourne([(p[0] - g[0]) * (o.f ? -1 : 1), p[1] - g[1]], o.r); return [o.x + q[0], o.y + q[1]]; }); };
/* l'aire commune à deux polygones convexes : on rogne A par chaque côté de B */
function commune(A, B) {
  const b = aireSignee(B) < 0 ? [...B].reverse() : B; let P = A;
  for (let i = 0; i < b.length && P.length; i++) {
    const [ax, ay] = b[i], [bx, by] = b[(i + 1) % b.length], d = q => (bx - ax) * (q[1] - ay) - (by - ay) * (q[0] - ax), R = [];
    P.forEach((q, j) => { const s = P[(j + 1) % P.length], u = d(q), v = d(s); if (u >= 0) R.push(q); if (u * v < 0) R.push([q[0] + (s[0] - q[0]) * u / (u - v), q[1] + (s[1] - q[1]) * u / (u - v)]); }); P = R;
  }
  return P.length > 2 ? aire(P) : 0;
}

/* la figure, lue une seule fois : ses pièces (k, V : les sommets), sa boîte, et les points où accrocher un sommet */
const LUES = new WeakMap();
function figure(p) {
  if (LUES.has(p)) return LUES.get(p);
  const brut = p.sol.split('|').map(t => { const [k, ...v] = t.trim().split(/\s+/), n = v.map(Number); return { k, V: n.filter((_, i) => i % 2 === 0).map((x, i) => [x, n[2 * i + 1]]) }; });
  const X = brut.flatMap(q => q.V), tour = q => tourne(q, p.a || 0), T = brut.map(q => ({ k: q.k, V: q.V.map(tour) })), S = T.flatMap(q => q.V), x0 = Math.min(...S.map(q => q[0])), y0 = Math.min(...S.map(q => q[1])), ici = q => [q[0] - x0, q[1] - y0];
  const sol = T.map(q => ({ k: q.k, V: q.V.map(ici) })), dansFigure = q => sol.some(o => commune([[q[0] - 0.05, q[1] - 0.05], [q[0] + 0.05, q[1] - 0.05], [q[0] + 0.05, q[1] + 0.05], [q[0] - 0.05, q[1] + 0.05]], o.V) > 0), ancres = [];
  for (let x = Math.min(...X.map(q => q[0])); x <= Math.max(...X.map(q => q[0])); x++) for (let y = Math.min(...X.map(q => q[1])); y <= Math.max(...X.map(q => q[1])); y++) { const q = ici(tour([x, y])); if (dansFigure(q)) ancres.push(q); }
  const F = { sol, ancres, w: Math.max(...S.map(q => q[0])) - x0, h: Math.max(...S.map(q => q[1])) - y0 }; LUES.set(p, F); return F;
}
const dedans = (F, V) => F.sol.reduce((s, q) => s + commune(V, q.V), 0) >= JUSTE * aire(V);
/* à sa place : toute dans la silhouette, et sur aucune autre */
const aSaPlace = (F, st, i, V = sommets(st.P[i])) => dedans(F, V) && st.P.every((o, j) => j === i || commune(V, sommets(o)) < 0.02);
const places = (F, st) => st.P.filter((_, i) => aSaPlace(F, st, i)).length;
/* lâchée près d'une bonne place, la pièce s'y accroche : un de ses sommets vient sur un point de la figure, ou sur le sommet d'une autre pièce */
function accrocher(F, st, i) {
  const o = st.P[i], V = sommets(o), A = [...F.ancres, ...st.P.flatMap((q, j) => (j === i ? [] : sommets(q)))], C = [];
  for (const v of V) for (const a of A) { const d = Math.hypot(a[0] - v[0], a[1] - v[1]); if (d < 0.75) C.push([d, a[0] - v[0], a[1] - v[1]]); }
  C.sort((a, b) => a[0] - b[0]); const c = C.find(([, dx, dy]) => aSaPlace(F, st, i, V.map(v => [v[0] + dx, v[1] + dy]))) || (C[0] && C[0][0] < 0.3 ? C[0] : null); if (c) { o.x += c[1]; o.y += c[2]; }
}

/* le plateau : où attendent les pièces au début, et la taille du dessin */
const RANGS = [['G', 'G'], ['M', 'C', 'L'], ['P', 'P']], ORDRE = 'GMCLP';   /* ORDRE : le rang d'une pièce ne dépend pas de la forme de l'écran */
function plateau(p, large) {
  const F = figure(p), L = large ? 9 : 10.6, R = F.sol.map(q => q.k), rangs = large ? RANGS : [['G', 'G'], ['M', 'C', 'P', 'P', 'L']], P = [], couleur = {}; let y = 0;
  for (const rang of rangs) {
    const ici = [], reste = [...R]; for (const k of rang) { const i = reste.indexOf(k); if (i >= 0) { ici.push(k); reste.splice(i, 1); } } if (!ici.length) continue;
    const T = ici.map(k => { const X = FORMES[k].map(q => q[0]), Y = FORMES[k].map(q => q[1]); return [Math.max(...X), Math.max(...Y)]; }), l = T.reduce((s, t) => s + t[0], 0), jeu = Math.min(0.9, (L - l) / (ici.length + 1)), h = Math.max(...T.map(t => t[1])); let x = (L - l - jeu * (ici.length - 1)) / 2;
    ici.forEach((k, j) => { const g = centre(FORMES[k]), n = couleur[k] = (couleur[k] ?? -1) + 1; P.push({ k, col: COULEURS[k][n], x: x + g[0], y: y + g[1] + (h - T[j][1]) / 2, r: 0, f: false }); x += T[j][0] + jeu; }); y += h + 0.6;
  }
  P.sort((a, b) => ORDRE.indexOf(a.k) - ORDRE.indexOf(b.k)); const haut = y - 0.6, bouton = R.includes('L') ? 1.5 : 0, bas = haut + bouton;
  const G = large ? { W: F.w + L + 2.6, H: Math.max(F.h, bas) + 1.6, fx: 0.8, px: F.w + 1.8 } : { W: Math.max(L, F.w) + 0.8, H: F.h + bas + 2.6, py: F.h + 1.8 };
  if (large) { G.fy = (G.H - F.h) / 2; G.py = (G.H - bas) / 2; } else { G.fx = (G.W - F.w) / 2; G.fy = 0.8; G.px = (G.W - L) / 2; }
  for (const o of P) { o.x += G.px - G.fx; o.y += G.py - G.fy; }
  return { P, G: { ...G, L, bas, bouton: bouton ? [G.px + L / 2, G.py + haut + 0.95] : null } };
}
/* la prochaine pièce de la solution qui n'est pas encore posée comme il faut */
const manque = (F, st) => F.sol.find(q => !st.P.some(o => o.k === q.k && commune(sommets(o), q.V) >= JUSTE * aire(q.V)));

const tangram = {
  ask: p => `Recouvre la silhouette : c'est ${p.nom}. Fais glisser les pièces ; touche une pièce pour la tourner. Elles servent toutes.`,
  hint: (p, st) => { const q = st && manque(figure(p), st); return q ? `Le contour qui clignote montre où va ${NOMS[q.k]}.` : 'Commence par les deux grands triangles : ce sont eux qui ont le moins de places possibles.'; },
  reponse: p => `les ${p.sol.split('|').length} pièces recouvrent toute la silhouette (${p.nom})`,
  sound: p => { const F = figure(p), V = F.sol.map(q => q.V); return F.sol.every(q => Math.abs(aire(q.V) - aire(FORMES[q.k])) < 1e-6) && V.every((a, i) => V.every((b, j) => i >= j || commune(a, b) < 1e-6)); },
  start(p, o = {}) { const { P, G } = plateau(p, o.large); return { P, G, sel: -1, n: 0 }; },
  /* les gestes : « t3 », toucher la pièce 3 ; « d3:x:y », la lâcher en (x ; y) ; « f », retourner le parallélogramme */
  glisser: (st, i, dx, dy) => { const o = st.P[i]; return `d${i}:${o.x + dx / U}:${o.y + dy / U}`; },
  tap(p, st, key) {
    const F = figure(p); let i = parseInt(key.slice(1), 10); st.bad = false; st.n++;
    if (key === 'f') { i = st.P.findIndex(o => o.k === 'L'); st.P[i].f = !st.P[i].f; } else if (key[0] === 't') st.P[i].r = (st.P[i].r + 1) % 8;
    else { const [, x, y] = key.split(':').map(Number); Object.assign(st.P[i], { x: Math.max(-st.G.fx + 0.4, Math.min(st.G.W - st.G.fx - 0.4, x)), y: Math.max(-st.G.fy + 0.4, Math.min(st.G.H - st.G.fy - 0.4, y)) }); }
    const o = st.P.splice(i, 1)[0]; st.P.push(o); st.sel = st.P.length - 1;   /* la pièce touchée passe devant les autres */
    if (F.sol.some(q => commune(sommets(o), q.V) > 0.1)) accrocher(F, st, st.sel);
    const n = places(F, st), N = st.P.length; if (n === N) { st.done = true; return `Bravo : c'est ${p.nom} !`; }
    if (F.sol.some(q => commune(sommets(o), q.V) > 0.1) && !aSaPlace(F, st, st.sel)) return dedans(F, sommets(o)) ? 'Deux pièces se chevauchent.' : 'La pièce dépasse de la silhouette.';
    return n ? `${plural(n, 'pièce')} sur ${N} à l'intérieur.` : '';
  },
  /* la solution, en gestes d'un joueur : chaque pièce est tournée, retournée s'il le faut, puis posée */
  solve(p) {
    const F = figure(p), st = tangram.start(p), G = []; const jouer = k => { G.push(k); tangram.tap(p, st, k); };
    for (const q of F.sol) {
      const [x, y] = centre(q.V), libre = () => st.P.findIndex(o => o.k === q.k && !F.sol.some(s => s.k === q.k && commune(sommets(o), s.V) >= JUSTE * aire(s.V))), va = o => commune(sommets({ ...o, x, y }), q.V) >= JUSTE * aire(q.V); let i = libre();
      for (let f = 0; f < 2 && !va(st.P[i]); f++) { if (f) { jouer('f'); i = libre(); } for (let r = 0; r < 8 && !va(st.P[i]); r++) { jouer(`t${i}`); i = libre(); } }
      jouer(`d${i}:${x}:${y}`);
    }
    return st.done ? G : null;
  },
  svg(p, st) {
    const F = figure(p), s = st || tangram.start(p), G = s.G, P = q => pts(q.map(v => [(v[0] + G.fx) * U, (v[1] + G.fy) * U])), out = [], b = G.bouton, clue = s.hint && !s.done ? manque(F, s) : null;
    out.push(`<rect width="${(G.W * U).toFixed(0)}" height="${(G.H * U).toFixed(0)}" rx="16" fill="#e8d6b3"/><rect x="${((G.px - 0.1) * U).toFixed(0)}" y="${((G.py - 0.4) * U).toFixed(0)}" width="${((G.L + 0.2) * U).toFixed(0)}" height="${((G.bas + 0.8) * U).toFixed(0)}" rx="14" fill="#c9a876" opacity="0.55"/>`);
    for (const q of F.sol) out.push(`<polygon points="${P(q.V)}" fill="#4a3724" stroke="#4a3724" stroke-width="1.4" stroke-linejoin="round"/>`);
    if (p.traits) for (const q of F.sol) out.push(`<polygon points="${P(q.V)}" fill="none" stroke="#d9c19a" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="5 4"/>`);
    if (b && !s.done) out.push(`<g data-k="f" class="cell"><rect x="${b[0] * U - 66}" y="${b[1] * U - 15}" width="132" height="30" rx="15" fill="${COULEURS.L[0]}"/><text x="${b[0] * U}" y="${b[1] * U + 5}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="800" fill="#fff">Retourner</text></g>`);
    s.P.forEach((o, i) => { const V = P(sommets(o)); out.push(`<g data-k="t${i}" class="glisse${i === s.sel && !s.done ? ' sel' : ''}"><polygon points="${V}" fill="transparent" stroke="transparent" stroke-width="16" stroke-linejoin="round"/><polygon points="${V}" fill="${o.col}" stroke="#fff8e7" stroke-width="2.2" stroke-linejoin="round"/></g>`); });
    if (clue) out.push(`<polygon points="${P(clue.V)}" fill="none" stroke="#fde047" stroke-width="5" stroke-linejoin="round" class="clue fix"/>`);
    return svg((G.W * U).toFixed(0), (G.H * U).toFixed(0), DEFS + out.join(''));
  }
};

export const TANGRAMS = { tangram };
