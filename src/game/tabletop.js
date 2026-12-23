/* Les casse-tête se jouent dans le décor, sur une table posée devant le détective : les tours de Hanoï (de vrais disques qui se soulèvent et se posent)
   et les récipients à transvaser (l'eau monte, coule de l'un à l'autre, la fontaine remplit, la bonde vide).
   On joue en touchant, dans la scène, d'où l'on prend puis où l'on pose ; la caméra se rapproche, une barre en bas donne la règle et le compte des coups.
   TABLE.g : la manipulation en cours (null sinon). Le dessin est dans render/actors.js (pushTable), les pastilles dans render/overlay.js. */
import { SFX } from './audio.js';
import { S } from './state.js';
import { W } from './world.js';
import { curCam } from '../ui/input.js';

export const TABLE = { g: null };
const DISC_COLS = ['#dc2626', '#f59e0b', '#16a34a', '#2563eb', '#7c3aed'];
const MOVE = 0.42, POUR = 0.7;   /* durée d'un déplacement de disque, d'un versement (s) */

/* ---------- les deux jeux : état, coup, but ---------- */
const de = nom => (/^[aeéèiouh]/.test(nom) ? `d'${nom}` : `de ${nom}`);
const GAMES = {
  hanoi: {
    /* gm.skin : l'habillage des disques — { nom: ['chapeau', 'chapeaux'], cols (du plus petit au plus grand), forme ('dome' : bombé ; 'glace' : dessus blanc), fem (un nom féminin : la dalle) } */
    start: gm => ({ n: gm.n || 3, pegs: [Array.from({ length: gm.n || 3 }, (_, k) => (gm.n || 3) - k), [], []], skin: { nom: ['disque', 'disques'], cols: DISC_COLS, ...gm.skin } }),
    spots: () => 3,
    /* de a vers b : null si le coup est joué, sinon la raison du refus */
    play(st, a, b) {
      const d = st.pegs[a][st.pegs[a].length - 1], top = st.pegs[b][st.pegs[b].length - 1];
      if (d === undefined) return `Il n'y a pas ${de(st.skin.nom[0])} à prendre ici.`;
      if (top !== undefined && top < d) return st.skin.fem ? `Impossible : une grande ${st.skin.nom[0]} ne se pose jamais sur une plus petite.` : `Impossible : un grand ${st.skin.nom[0]} ne se pose jamais sur un plus petit.`;
      st.pegs[b].push(st.pegs[a].pop()); return null;
    },
    canTake: (st, a) => st.pegs[a].length > 0,
    won: st => st.pegs[2].length === st.n,
    best: st => 2 ** st.n - 1,
    goal: st => `Amène les ${st.n} ${st.skin.nom[1]} sur la tour de droite.`,
    done: (st, moves) => (moves === 2 ** st.n - 1 ? `Bravo, en ${moves} coups : impossible de faire mieux !` : `Réussi en ${moves} coups. On peut y arriver en ${2 ** st.n - 1}.`),
    solve(st) { const out = [], go = (k, a, b, c) => { if (!k) return; go(k - 1, a, c, b); out.push([a, b]); go(k - 1, c, b, a); }; go(st.n, 0, 2, 1); return out; }
  },
  /* les emplacements : 0 la fontaine, 1 et 2 les deux récipients, 3 la bonde */
  jugs: {
    start: gm => ({ cap: [gm.a, gm.b], lv: [0, 0], goal: gm.goal, unit: gm.unit || ['litres', 'L'] }),
    spots: () => 4,
    play(st, a, b) {
      const before = st.lv.join();
      if (a === 0 && (b === 1 || b === 2)) st.lv[b - 1] = st.cap[b - 1];
      else if ((a === 1 || a === 2) && b === 3) st.lv[a - 1] = 0;
      else if ((a === 1 || a === 2) && (b === 1 || b === 2)) { const i = a - 1, t = Math.min(st.lv[i], st.cap[1 - i] - st.lv[1 - i]); st.lv[i] -= t; st.lv[1 - i] += t; }
      else return a === 3 ? 'La bonde sert à vider : choisis d\'abord un récipient.' : 'La fontaine remplit un récipient : choisis-en un.';
      return st.lv.join() === before ? 'Ce geste ne change rien.' : null;
    },
    canTake: (st, a) => a === 0 || ((a === 1 || a === 2) && st.lv[a - 1] > 0),
    won: st => st.lv.includes(st.goal),
    best: () => 0,
    goal: st => `Obtiens exactement ${st.goal} ${st.unit[0]} dans un des deux récipients.`,
    done: (st, moves) => `Exactement ${st.goal} ${st.unit[0]}, en ${moves} coups !`,
    solve(st) {   /* le plus court chemin, par un parcours en largeur des contenus possibles */
      const G = GAMES.jugs, seen = new Map([['0,0', null]]), todo = [[0, 0]], moves = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 2], [2, 1]]; let end = null;
      while (todo.length && !end) { const s = todo.shift(); for (const m of moves) { const t = { ...st, lv: [...s] }; if (G.play(t, m[0], m[1])) continue; const k = t.lv.join(); if (seen.has(k)) continue; seen.set(k, [s.join(), m]); todo.push(t.lv); if (t.lv.includes(st.goal)) { end = k; break; } } }
      const out = []; for (let k = end; k && seen.get(k); k = seen.get(k)[0]) out.unshift(seen.get(k)[1]); return end ? out : null;
    }
  }
};

/* ---------- ouvrir, fermer ---------- */
/* où poser la table : à la place la plus dégagée autour du détective ; ses emplacements s'alignent de gauche à droite à l'écran */
export function openTable(g, onDone) {
  const cam = curCam(), P = W.player, C = W.C, G = GAMES[g.game.kind], p0 = cam.proj(P.x, P.y, P.z), px = cam.proj(P.x + 1, P.y, P.z), py = cam.proj(P.x, P.y + 1, P.z);
  const unit = (a, b) => { const l = Math.hypot(a, b) || 1; return [a / l, b / l]; }, right = unit(px.x - p0.x, py.x - p0.x), down = unit(px.y - p0.y, py.y - p0.y);   /* dans le plan : vers la droite de l'écran, vers le bas de l'écran */
  /* la place la plus dégagée autour du détective : rien de solide sous la table, rien de haut entre elle et la caméra ; de préférence devant lui */
  const free = (x, y) => Math.min(1.2, ...C.col.map(k => Math.hypot(x - k.x, y - k.y) - (k.r !== undefined ? k.r : Math.max(k.hw, k.hd)))), far = 0.86;
  let best = null;
  for (let a = 0; a < 12; a++) {
    const dx = Math.cos(a * 0.5236), dy = Math.sin(a * 0.5236), x = P.x + dx * far, y = P.y + dy * far; if (C.blocked(x, y) || free(x, y) < 0.42) continue;
    const score = free(x, y) + 0.9 * free(x + down[0] * 0.7, y + down[1] * 0.7) + 0.5 * free(x + down[0] * 1.3, y + down[1] * 1.3) + 0.35 * (dx * down[0] + dy * down[1]);
    if (!best || score > best[0]) best = [score, x, y];
  }
  if (!best) { const d = Math.hypot(g.at[0] - P.x, g.at[1] - P.y) || 1; best = [0, P.x + (g.at[0] - P.x) / d * far, P.y + (g.at[1] - P.y) / d * far]; }   /* coincé : vers l'objet, comme on peut */
  Object.assign(TABLE, { g, G, st: G.start(g.game), x: best[1], y: best[2], z: P.z, ux: right[0], uy: right[1], held: null, moves: 0, won: false, msg: '', anim: null, t: 0, pop: 0, onDone,
    cam: { follow: S.follow, zoom: S.tZoom, cx: S.tCx, cy: S.tCy } });
  TABLE.shown = TABLE.st.lv ? [...TABLE.st.lv] : null;
  S.follow = false; S.tCx = TABLE.x; S.tCy = TABLE.y; S.tZoom = Math.max(S.tZoom, 9); P.path = null; W.frozen = true;
  syncBar();
}
export function closeTable() {
  const T = TABLE, done = T.onDone, won = T.won; if (!T.g) return;
  S.follow = T.cam.follow; S.tZoom = T.cam.zoom; S.tCx = T.cam.cx; S.tCy = T.cam.cy; T.g = null; W.frozen = !!S.dlg; syncBar();
  if (done) done(won);
}
export function resetTable() { const T = TABLE; if (!T.g || T.won) return; T.st = T.G.start(T.g.game); T.held = null; T.moves = 0; T.msg = ''; T.anim = null; syncBar(); }

/* ---------- les emplacements, dans la scène ---------- */
/* i-ème emplacement : sa position au sol de la table, et la hauteur de sa pastille */
export function spotOf(i) {
  const T = TABLE, n = T.G.spots(), w = n === 3 ? 0.4 : 0.34, o = (i - (n - 1) / 2) * w;
  return { x: T.x + T.ux * o * SC, y: T.y + T.uy * o * SC, z: T.z + TOP * SC, i };
}
export const TOP = 0.3, SC = 0.74;   /* la hauteur du plateau ; l'échelle de tout ce qui est sur la table */
const ICONS = { hanoi: ['A', 'B', 'C'], jugs: ['⛲', '', '', '🕳️'] };
/* les pastilles à toucher : { x, y, z, text, sel, dim } */
export function tableTargets() {
  const T = TABLE; if (!T.g || T.pop < 1) return [];
  return Array.from({ length: T.G.spots() }, (_, i) => {
    const s = spotOf(i), jug = T.st.lv && (i === 1 || i === 2);
    return { ...s, tower: !!T.st.pegs, z: s.z + SC * (T.st.pegs ? -0.13 : jug ? 0.08 + jugH(i - 1) + 0.12 : i === 0 ? 0.6 : 0.2), text: jug ? `${fmt(T.st.lv[i - 1])} ${T.st.unit[1]}` : ICONS[T.g.game.kind][i], wide: jug, sel: T.held === i, dim: T.won || (T.held === null && !T.G.canTake(T.st, i)) };
  });
}
const fmt = v => String(Math.round(v * 100) / 100).replace('.', ',');
/* la hauteur d'un récipient, proportionnelle à sa contenance */
export function jugH(i) { const c = TABLE.st.cap; return 0.42 * c[i] / Math.max(c[0], c[1]); }
export function tableAt(sx, sy, cam) {
  /* une tour se touche sur toute sa hauteur, du plateau au disque soulevé : on clique la tour, pas une pastille */
  let best = null, bd = 34;
  for (const t of tableTargets()) for (const dz of t.tower ? [0, 0.13, 0.26, 0.39, 0.52, 0.65] : [0, -0.2, -0.4]) { const q = cam.proj(t.x, t.y, t.z + dz * (t.tower ? SC : 1)), d = Math.hypot(sx - q.x, sy - q.y) - (t.tower ? 22 : 0); if (d < bd) { bd = d; best = t; } }
  return best;
}

/* ---------- jouer ---------- */
/* toucher un emplacement : le premier choisit d'où l'on prend, le second où l'on pose */
export function tableTap(i) {
  const T = TABLE; if (!T.g || T.won || T.anim) return;
  if (T.held === null) { if (T.G.canTake(T.st, i)) { T.held = i; T.lift = 0; T.msg = ''; SFX.click(); } else { T.msg = T.st.pegs ? `Il n'y a pas ${de(T.st.skin.nom[0])} à prendre ici.` : i === 3 ? 'La bonde sert à vider : choisis d\'abord un récipient.' : 'Ce récipient est vide.'; } syncBar(); return; }
  const a = T.held; T.held = null; if (a === i) { syncBar(); return; }
  play(a, i, true, T.lift);   /* déjà soulevé : il part d'en haut */
}
function play(a, b, animate, lifted = 0) {
  const T = TABLE, disc = T.st.pegs ? T.st.pegs[a][T.st.pegs[a].length - 1] : 0, from = T.st.pegs ? T.st.pegs[a].length - 1 : 0, why = T.G.play(T.st, a, b);
  if (why) { T.msg = why; SFX.warn(); syncBar(); return false; }
  T.moves++; T.msg = ''; SFX.click();
  if (animate) T.anim = { a, b, disc, from, t: T.st.pegs ? 0.3 * lifted : 0, dur: T.st.pegs ? MOVE : POUR };
  if (T.G.won(T.st)) { T.won = true; T.msg = T.G.done(T.st, T.moves); SFX.ok(); }
  syncBar(); return true;
}
/* résoudre d'un coup (tests) : rend vrai si le casse-tête a une solution et qu'elle est la plus courte connue */
export function solveTable() {
  const T = TABLE; if (!T.g) return false; resetTable();
  const path = T.G.solve(T.st); if (!path) return false;
  for (const [a, b] of path) if (!play(a, b, false)) return false;
  if (T.shown) T.shown = [...T.st.lv];
  return T.won && (!T.G.best(T.st) || T.moves === T.G.best(T.st));
}

export function tickTable(dt) {
  const T = TABLE; if (!T.g) return;
  T.t += dt; T.pop = Math.min(1, T.pop + dt * 3.5); W.frozen = true;   /* le monde attend pendant qu'on réfléchit */
  if (T.anim) { T.anim.t += dt / T.anim.dur; if (T.anim.t >= 1) T.anim = null; }
  if (T.held !== null) T.lift = Math.min(1, (T.lift || 0) + dt * 6);   /* le disque touché monte au-dessus de son piquet */
  if (T.shown) for (let i = 0; i < 2; i++) T.shown[i] += (T.st.lv[i] - T.shown[i]) * Math.min(1, dt * 5);   /* l'eau monte et descend sans à-coup */
}

/* ---------- la barre du bas ---------- */
function syncBar() {
  const T = TABLE, bar = document.getElementById('tableBar'); if (!bar) return;
  bar.classList.toggle('show', !!T.g); document.body.classList.toggle('at-table', !!T.g); if (!T.g) return;
  document.getElementById('tableGoal').textContent = T.G.goal(T.st);
  document.getElementById('tableInfo').textContent = `Coups : ${T.moves}${T.G.best(T.st) ? ` • minimum possible : ${T.G.best(T.st)}` : ''}`;
  const how = T.st.pegs ? `Touche une tour pour soulever ${T.st.skin.fem ? 'sa' : 'son'} ${T.st.skin.nom[0]} du dessus, puis la tour où ${T.st.skin.fem ? 'la' : 'le'} poser.` : 'Touche d\'où vient l\'eau (la fontaine ou un récipient), puis où elle va (un récipient ou la bonde).';
  const m = document.getElementById('tableMsg'); m.textContent = T.msg || (T.held !== null ? (T.st.pegs ? `${T.st.skin.nom[0][0].toUpperCase()}${T.st.skin.nom[0].slice(1)} ${T.st.skin.fem ? 'soulevée : touche la tour où la poser (ou la même pour la reposer)' : 'soulevé : touche la tour où le poser (ou la même pour le reposer)'}.` : 'Et maintenant, où va l\'eau ?') : how); m.classList.toggle('warn', !!T.msg && !T.won); m.classList.toggle('ok', T.won);
  document.getElementById('btnTableReset').style.display = T.won ? 'none' : ''; document.getElementById('btnTableQuit').textContent = T.won ? '✔ Continuer' : '✕ Plus tard';
}
