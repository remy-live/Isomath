/* Un petit moteur d'échecs pour les problèmes de la bibliothèque (game/books.js) : coups permis, échec, mat, pat, et recherche d'un mat forcé en n coups.
   Ni roque ni prise en passant : aucun problème n'en a besoin. Une case = colonne + 8 × rangée (a1 = 0, h8 = 63) ; pièces : KQRBNP blanches, kqrbnp noires.
   Une position = { b : les 64 cases, w : le trait est aux Blancs } ; un coup = { from, to, promo }. */
export function parseFen(fen) {
  const [rows, side = 'w'] = fen.split(' '), b = Array(64).fill(null);
  rows.split('/').forEach((row, i) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) f += +ch; else b[f++ + 8 * (7 - i)] = ch; } });
  return { b, w: side === 'w' };
}
export const isWhite = p => p === p.toUpperCase();
const KNIGHT = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], KING = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]], ROOK = KING.filter(d => !d[0] || !d[1]), BISHOP = KING.filter(d => d[0] && d[1]);
const on = (f, r) => f >= 0 && f < 8 && r >= 0 && r < 8;

/* la case est-elle attaquée par le camp w ? */
function attacked(b, sq, w) {
  const f = sq % 8, r = sq >> 3, is = (ff, rr, set) => { const p = on(ff, rr) && b[ff + 8 * rr]; return !!p && isWhite(p) === w && set.includes(p.toUpperCase()); };
  if (KNIGHT.some(([df, dr]) => is(f + df, r + dr, 'N')) || KING.some(([df, dr]) => is(f + df, r + dr, 'K'))) return true;
  const pr = r + (w ? -1 : 1); if (is(f - 1, pr, 'P') || is(f + 1, pr, 'P')) return true;
  for (const [dirs, set] of [[ROOK, 'RQ'], [BISHOP, 'BQ']]) for (const [df, dr] of dirs) { let ff = f + df, rr = r + dr; while (on(ff, rr) && !b[ff + 8 * rr]) { ff += df; rr += dr; } if (is(ff, rr, set)) return true; }
  return false;
}
/* le roi du camp w (par défaut, celui qui a le trait) est-il en échec ? */
export const chessCheck = (pos, w = pos.w) => { const k = pos.b.indexOf(w ? 'K' : 'k'); return k >= 0 && attacked(pos.b, k, !w); };
export function chessPlay(pos, m) { const b = pos.b.slice(); b[m.to] = m.promo || b[m.from]; b[m.from] = null; return { b, w: !pos.w }; }

export function chessMoves(pos) {
  const { b, w } = pos, out = [], add = (from, to, promo) => out.push({ from, to, promo });
  for (let sq = 0; sq < 64; sq++) {
    const p = b[sq]; if (!p || isWhite(p) !== w) continue;
    const f = sq % 8, r = sq >> 3, t = p.toUpperCase(), free = (ff, rr) => on(ff, rr) && (!b[ff + 8 * rr] || isWhite(b[ff + 8 * rr]) !== w);
    if (t === 'P') {
      const d = w ? 1 : -1, push = to => { if ((to >> 3) === (w ? 7 : 0)) for (const q of 'QRBN') add(sq, to, w ? q : q.toLowerCase()); else add(sq, to); };
      if (on(f, r + d) && !b[f + 8 * (r + d)]) { push(f + 8 * (r + d)); if (r === (w ? 1 : 6) && !b[f + 8 * (r + 2 * d)]) add(sq, f + 8 * (r + 2 * d)); }
      for (const df of [-1, 1]) { const q = on(f + df, r + d) && b[f + df + 8 * (r + d)]; if (q && isWhite(q) !== w) push(f + df + 8 * (r + d)); }
    } else if (t === 'N' || t === 'K') { for (const [df, dr] of t === 'N' ? KNIGHT : KING) if (free(f + df, r + dr)) add(sq, f + df + 8 * (r + dr)); }
    else for (const [df, dr] of [...(t !== 'B' ? ROOK : []), ...(t !== 'R' ? BISHOP : [])]) { let ff = f + df, rr = r + dr; while (free(ff, rr)) { add(sq, ff + 8 * rr); if (b[ff + 8 * rr]) break; ff += df; rr += dr; } }
  }
  return out.filter(m => !chessCheck(chessPlay(pos, m), w));
}

/* les coups du camp au trait qui forcent le mat en n coups au plus (un pat n'est pas un mat) */
export function matesIn(pos, n) {
  return chessMoves(pos).filter(m => { const q = chessPlay(pos, m), rep = chessMoves(q); if (!rep.length) return chessCheck(q); return n > 1 && rep.every(r => matesIn(chessPlay(q, r), n - 1).length); });
}

/* à la française : R roi, D dame, T tour, F fou, C cavalier */
const LETTER = { K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C', P: '' };
export const squareName = sq => 'abcdefgh'[sq % 8] + ((sq >> 3) + 1);
export function chessMoveName(pos, m) { const t = pos.b[m.from].toUpperCase(), x = pos.b[m.to] ? 'x' : ''; return (t === 'P' && x ? 'abcdefgh'[m.from % 8] : LETTER[t]) + x + squareName(m.to) + (m.promo ? '=' + LETTER[m.promo.toUpperCase()] : ''); }
