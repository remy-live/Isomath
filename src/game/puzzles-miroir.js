/* Deux sortes d'énigmes des livres (game/puzzles.js) où tout est affaire de reflet : le billard, dont la bille rebondit sur les bandes, et la figure à compléter par symétrie.
   Mêmes fonctions que les autres sortes : ask, hint, sound, start, solve, tap, svg. */
/* ---------- le billard : une table de w sur h carreaux ; b, la bille blanche ; t, la rouge ; obs, les billes noires qui gênent ; n, le nombre de bandes à toucher avant la rouge.
   On vise un repère d'une bande (h : en haut, b : en bas, g : à gauche, d : à droite ; puis sa place). Au rebond, la perpendiculaire à la bande est la bissectrice de l'angle. ---------- */
const RAYON = 0.24, U = 46, M = 30;
const repere = (p, k) => { const v = +k.slice(1); return { h: [v, 0], b: [v, p.h], g: [0, v], d: [p.w, v] }[k[0]]; };
const reperes = p => [...Array.from({ length: p.w - 1 }, (_, i) => i + 1).flatMap(v => ['h' + v, 'b' + v]), ...Array.from({ length: p.h - 1 }, (_, i) => i + 1).flatMap(v => ['g' + v, 'd' + v])];
/* à quelle distance du départ la bille, qui va de A vers B, touche-t-elle celle du point C ? (Infinity : elle passe à côté) */
function touche(A, B, C, r) { const l = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / l, uy = (B[1] - A[1]) / l, x = C[0] - A[0], y = C[1] - A[1], s = x * ux + y * uy, d = Math.abs(x * uy - y * ux); return s > 0 && s < l + 1e-6 && d < r ? s : Infinity; }
/* le coup joué vers le repère k : le chemin de la bille, les bandes touchées, et comment cela finit : 'rouge', 'tot' (la rouge avant la bande), 'noire', ou 'rate' */
function coup(p, k) {
  const path = [p.b], murs = []; let A = p.b, B = repere(p, k), mur = k[0];
  for (let n = 0; n <= p.n; n++) {
    const noire = Math.min(Infinity, ...(p.obs || []).map(o => touche(A, B, o, RAYON * 1.5))), rouge = touche(A, B, p.t, RAYON), l = Math.hypot(B[0] - A[0], B[1] - A[1]), fin = Math.min(noire, rouge);
    if (fin < Infinity) { const e = fin - RAYON; path.push([A[0] + (B[0] - A[0]) * e / l, A[1] + (B[1] - A[1]) * e / l]); return { path, murs, fin: noire < rouge ? 'noire' : n < p.n ? 'tot' : 'rouge' }; }
    path.push(B); if (n === p.n) break; murs.push(mur);
    const dx = (B[0] - A[0]) * (mur === 'g' || mur === 'd' ? -1 : 1), dy = (B[1] - A[1]) * (mur === 'h' || mur === 'b' ? -1 : 1);   /* le rebond : une seule des deux directions change de sens */
    const T = [[dx > 0 ? (p.w - B[0]) / dx : dx < 0 ? -B[0] / dx : Infinity, dx > 0 ? 'd' : 'g'], [dy > 0 ? (p.h - B[1]) / dy : dy < 0 ? -B[1] / dy : Infinity, dy > 0 ? 'b' : 'h']].filter(q => q[0] > 1e-9).sort((a, b) => a[0] - b[0])[0];
    A = B; B = [A[0] + dx * T[0], A[1] + dy * T[0]]; mur = T[1];
  }
  return { path, murs, fin: 'rate' };
}
const bonsCoups = p => reperes(p).filter(k => coup(p, k).fin === 'rouge');
const reflet = (p, [x, y], mur) => ({ h: [x, -y], b: [x, 2 * p.h - y], g: [-x, y], d: [2 * p.w - x, y] }[mur]);
const angleDe = (A, B, mur) => Math.round(Math.atan2(Math.abs(mur === 'h' || mur === 'b' ? B[0] - A[0] : B[1] - A[1]), Math.abs(mur === 'h' || mur === 'b' ? B[1] - A[1] : B[0] - A[0])) * 180 / Math.PI);   /* l'angle avec la perpendiculaire à la bande */
const NORMALE = { h: [0, 1], b: [0, -1], g: [1, 0], d: [-1, 0] };
const billard = {
  ask: p => `Touche un repère sur une bande : la bille blanche y va, puis rebondit. Fais-lui toucher la bille rouge après ${p.n > 1 ? 'deux rebonds' : 'un rebond'}. Au rebond, la perpendiculaire à la bande est la bissectrice de l'angle : la bille repart comme elle est arrivée.`,
  hint: p => (p.n > 1 ? 'Le reflet de la rouge dans une bande, puis le reflet de ce reflet dans l\'autre bande : vise ce dernier.' : 'Imagine la bande comme un miroir, et vise le reflet de la bille rouge : son symétrique par rapport à la bande.'),
  sound: p => bonsCoups(p).length === 1,
  start: () => ({ n: 0, jeu: null }),
  solve: p => { const L = bonsCoups(p); return L.length ? [L[0]] : null; },
  tap(p, st, k) {
    const c = coup(p, k); st.n++; st.jeu = c; st.k = k; st.bad = c.fin !== 'rouge';
    const a = c.murs.length ? angleDe(c.path[0], c.path[1], c.murs[0]) : 0, egal = `La bissectrice partage l'angle en deux : ${a}° et ${a}°.`;
    if (c.fin === 'rouge') { st.done = true; return `Touchée, en ${st.n} coup${st.n > 1 ? 's' : ''} ! ${egal}`; }
    return c.fin === 'noire' ? 'La bille noire barre le chemin. Vise un autre repère.' : c.fin === 'tot' ? `Elle touche la rouge trop tôt : il faut d'abord ${p.n > 1 ? 'deux bandes' : 'une bande'}.` : `À côté ! ${egal} Vise un autre repère.`;
  },
  svg(p, st) {
    const X = q => (M + q[0] * U).toFixed(1), Y = q => (M + q[1] * U).toFixed(1), W = p.w * U + 2 * M, H = p.h * U + 2 * M, out = [], sol = st && st.hint && !st.done ? bonsCoups(p)[0] : null, c = st && st.jeu; let x0 = 0, y0 = 0, x1 = W, y1 = H;
    const bille = (q, g, o = '') => `<g ${o}><ellipse cx="${X(q)}" cy="${+Y(q) + 5}" rx="11" ry="6" fill="#000" opacity="0.28"/><circle cx="${X(q)}" cy="${Y(q)}" r="11" fill="url(#${g})"/></g>`, trait = (P, attr) => `<polyline points="${P.map(q => `${X(q)},${Y(q)}`).join(' ')}" fill="none" ${attr}/>`;
    out.push(`<rect width="${W}" height="${H}" rx="20" fill="#7c4a24"/><rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="16" fill="none" stroke="#a8703f" stroke-width="2"/><rect x="${M - 9}" y="${M - 9}" width="${p.w * U + 18}" height="${p.h * U + 18}" rx="7" fill="#0b5134"/><rect x="${M}" y="${M}" width="${p.w * U}" height="${p.h * U}" fill="url(#gFeutre)"/>`);
    for (const [a, b] of [[0, 0], [p.w, 0], [0, p.h], [p.w, p.h]]) out.push(`<circle cx="${X([a, 0])}" cy="${Y([0, b])}" r="12" fill="#0f172a"/>`);
    if (c) for (let i = 0; i < c.murs.length; i++) {   /* à chaque rebond : la bissectrice, et les deux angles égaux */
      const B = c.path[i + 1], n = NORMALE[c.murs[i]], t = [n[1], -n[0]], L = 1.5, a = angleDe(c.path[i], B, c.murs[i]), s = Math.sign((c.path[i][0] - B[0]) * t[0] + (c.path[i][1] - B[1]) * t[1]) || 1, r = 0.62, R = a * Math.PI / 180;
      out.push(trait([B, [B[0] + n[0] * L, B[1] + n[1] * L]], 'stroke="#fde047" stroke-width="3" stroke-dasharray="7 6"'));
      if (a > 4) for (const g of [s, -s]) { const at = (u, d) => [B[0] + (n[0] * Math.cos(u) + t[0] * g * Math.sin(u)) * d, B[1] + (n[1] * Math.cos(u) + t[1] * g * Math.sin(u)) * d], m = R > 1 ? at(R * 0.55, 0.98) : at(R + 0.42, 0.95); out.push(trait(Array.from({ length: 9 }, (_, k) => at(R * k / 8, r)), 'stroke="#fde047" stroke-width="3"'), `<text x="${X(m)}" y="${+Y(m) + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#fef9c3">${a}°</text>`); }
    }
    if (c) out.push(trait(c.path, 'stroke="#fff" stroke-width="3" stroke-opacity="0.75" stroke-linejoin="round"'));
    if (sol) {   /* l'indice : le reflet de la rouge, de l'autre côté de la bande, et la ligne droite qui y mène */
      const murs = coup(p, sol).murs; let q = p.t; for (const m of [...murs].reverse()) q = reflet(p, q, m);
      x0 = Math.min(0, +X(q) - 26); y0 = Math.min(0, +Y(q) - 26); x1 = Math.max(W, +X(q) + 26); y1 = Math.max(H, +Y(q) + 26);
      out.push(trait([p.b, q], 'stroke="#fb923c" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"'), bille(q, 'gRouge', 'opacity="0.55" class="clue"'), `<circle cx="${X(q)}" cy="${Y(q)}" r="16" fill="none" stroke="#fb923c" stroke-width="2.5" stroke-dasharray="4 4"/>`);
    }
    for (const o of p.obs || []) out.push(bille(o, 'gNoire')); out.push(bille(p.t, 'gRouge'));
    out.push(c ? `<g><circle r="11" fill="url(#gBlanche)"/><animateMotion dur="${(0.35 + 0.13 * c.path.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - c.path[i][0], q[1] - c.path[i][1]), 0)).toFixed(2)}s" fill="freeze" path="M${c.path.map(q => `${X(q)} ${Y(q)}`).join('L')}"/></g>` : bille(p.b, 'gBlanche'));
    if (!st || !st.done) for (const k of reperes(p)) { const q = repere(p, k), n = NORMALE[k[0]], z = [q[0] - n[0] * 0.36, q[1] - n[1] * 0.36], on = st && st.k === k; out.push(`<g data-k="${k}" class="cell"><circle cx="${X(z)}" cy="${Y(z)}" r="21" fill="transparent"/><rect x="${+X(z) - 6}" y="${+Y(z) - 6}" width="12" height="12" rx="2" transform="rotate(45 ${X(z)} ${Y(z)})" fill="${on ? '#fb923c' : '#fef3c7'}" stroke="#451a03" stroke-width="1.5"/></g>`); }
    return `<svg viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${(x1 - x0).toFixed(0)} ${(y1 - y0).toFixed(0)}" xmlns="http://www.w3.org/2000/svg" role="img"><defs>${[['gFeutre', '#35a56c', '#17704a', 80], ['gBlanche', '#ffffff', '#b9c2d0', 70], ['gRouge', '#ff9a8a', '#b91c1c', 70], ['gNoire', '#6b7280', '#0b0f19', 70]].map(([id, a, b, r]) => `<radialGradient id="${id}" cx="38%" cy="32%" r="${r}%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`).join('')}</defs>${out.join('')}</svg>`;
  }
};

/* ---------- la figure à compléter : m, les lignes de la moitié donnée ('#' : un carreau colorié) ; axe : 'v' (l'autre moitié est à droite), 'h' (elle est dessous) ou 'c' (à droite, après un demi-tour autour du centre) ; nom, col ---------- */
const taille = p => { const w = p.m[0].length, h = p.m.length; return p.axe === 'h' ? [w, 2 * h] : [2 * w, h]; };
const imageDe = (p, [x, y]) => { const [w, h] = taille(p); return p.axe === 'v' ? [w - 1 - x, y] : p.axe === 'h' ? [x, h - 1 - y] : [w - 1 - x, h - 1 - y]; };
const donnes = p => p.m.flatMap((l, y) => [...l].map((c, x) => [c, x, y])).filter(q => q[0] === '#').map(q => [q[1], q[2]]);
const libre = (p, x, y) => (p.axe === 'h' ? y >= p.m.length : x >= p.m[0].length);
const cible = p => new Set(donnes(p).map(c => imageDe(p, c).join('_')));
const symetrie = {
  ask: p => (p.axe === 'c' ? 'La figure a fait un demi-tour autour du point rouge. Touche les carreaux pour dessiner la moitié qui manque.' : 'Le trait rouge est un miroir. Touche les carreaux pour dessiner le reflet de la figure.'),
  hint: p => (p.axe === 'c' ? 'Un carreau et son image sont à la même distance du point rouge, chacun de son côté. Un carreau à changer clignote.' : 'Un carreau et son reflet sont à la même distance du trait rouge, face à face. Un carreau à changer clignote.'),
  sound: p => p.m.every(l => l.length === p.m[0].length) && donnes(p).length > 0,
  start: () => ({ on: new Set() }),
  solve: p => [...cible(p)].map(k => 's' + k),
  tap(p, st, key) {
    const k = key.slice(1), but = cible(p); if (!st.on.delete(k)) st.on.add(k); const n = [...but].filter(q => st.on.has(q)).length; st.bad = false;
    if (n === but.size && st.on.size === n) { st.done = true; return `Oui : c'est ${p.nom} !`; }
    if (st.on.size >= but.size) { st.bad = true; return 'Il y a au moins un carreau mal placé. Compare les distances au trait rouge.'.replace('trait rouge', p.axe === 'c' ? 'point rouge' : 'trait rouge'); }
    return `${st.on.size} carreau${st.on.size > 1 ? 'x' : ''} sur ${but.size}.`;
  },
  svg(p, st) {
    const [w, h] = taille(p), d = 40, m = 14, W = w * d + 2 * m, H = h * d + 2 * m, but = cible(p), out = [], clue = st && st.hint && !st.done ? [...but].find(k => !st.on.has(k)) || [...st.on].find(k => !but.has(k)) : null;
    const plein = new Set(donnes(p).map(c => c.join('_')));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = `${x}_${y}`, l = libre(p, x, y), on = l ? st && st.on.has(k) : plein.has(k); out.push(`<rect x="${m + x * d + 1}" y="${m + y * d + 1}" width="${d - 2}" height="${d - 2}" rx="5" fill="${on ? p.col : l ? '#ffffff' : '#eef2f7'}" stroke="${on ? 'rgba(0,0,0,0.22)' : '#cbd5e1'}" stroke-width="1.5"${l && !(st && st.done) ? ` data-k="s${k}" class="cell${k === clue ? ' clue' : ''}"` : ''}${k === clue ? ' style="stroke:#f97316;stroke-width:4"' : ''}/>`); }
    out.push(p.axe === 'v' ? `<line x1="${W / 2}" y1="2" x2="${W / 2}" y2="${H - 2}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>` : p.axe === 'h' ? `<line x1="2" y1="${H / 2}" x2="${W - 2}" y2="${H / 2}" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>` : `<circle cx="${W / 2}" cy="${H / 2}" r="8" fill="#dc2626" stroke="#fff" stroke-width="2.5"/>`);
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="${W}" height="${H}" rx="12" fill="#f8fafc"/>${out.join('')}</svg>`;
  }
};

export const MIROIRS = { billard, symetrie };
