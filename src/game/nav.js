/* Navigation : grille de passage (obstacles, chaussées) et recherche de chemin A*. */
import { clamp, lerp } from '../core/util.js';
import { colDist } from '../world/kit.js';

export const NAV = {
  N: 0, cs: 1 / 8, cost: null, g: null, par: null, st: null,   /* cs : huit cases par carreau ; N : le nombre de cases d'un côté */
  build(C) {
    const cs = this.cs, N = this.N = Math.round(C.size / cs), m = cs * 0.45, cost = this.cost = new Float32Array(N * N), M = 0.135, near = v => clamp(Math.floor(v / cs), 0, N - 1);
    this.g = new Float32Array(N * N); this.par = new Int32Array(N * N); this.st = new Uint8Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = (i + 0.5) * cs, y = (j + 0.5) * cs;
      let c = (C.blocked(x, y) || !C.inside(x, y) || [[-m, -m], [m, -m], [-m, m], [m, m]].some(([a, b]) => C.blocked(x + a, y + b))) ? 0 : 1;   /* une case dont un coin est dans l'eau ou un mur n'est pas praticable */
      if (c) { const r = C.roadAt(x, y); c = r === 1 ? 9 : r === 2 ? 1.2 : (C.softAt ? C.softAt(x, y) : 1); }
      cost[j * N + i] = c;
    }
    for (const k of C.col) {   /* chaque obstacle ferme les cases autour de lui */
      const R = (k.r ?? Math.hypot(k.hw, k.hd)) + M, x0 = k.cx ?? k.x, y0 = k.cy ?? k.y;
      for (let j = near(y0 - R); j <= near(y0 + R); j++) for (let i = near(x0 - R); i <= near(x0 + R); i++) if (cost[j * N + i] > 0 && colDist(k, (i + 0.5) * cs, (j + 0.5) * cs) < M) cost[j * N + i] = 0;
    }
  },
  cell(x, y) { const N = this.N; return clamp(Math.floor(y / this.cs), 0, N - 1) * N + clamp(Math.floor(x / this.cs), 0, N - 1); },
  pos(c) { const N = this.N; return [((c % N) + 0.5) * this.cs, (Math.floor(c / N) + 0.5) * this.cs]; },
  free(x, y) { const L = this.N * this.cs; return x > 0 && y > 0 && x < L && y < L && this.cost[this.cell(x, y)] > 0; },
  nearest(c, maxR = 14) {
    const N = this.N, cost = this.cost; if (cost[c] > 0) return c;
    const ci = c % N, cj = Math.floor(c / N); let best = -1, bd = 1e9;
    for (let r = 1; r <= maxR && best < 0; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
      if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
      const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i >= N || j >= N) continue;
      if (cost[j * N + i] > 0) { const d = di * di + dj * dj; if (d < bd) { bd = d; best = j * N + i; } }
    }
    return best;
  },
  /* Cases que l'on peut atteindre à pied depuis (x, y) */
  reachable(x, y) {
    const N = this.N, cost = this.cost, seen = new Uint8Array(N * N), s = this.nearest(this.cell(x, y));
    if (s < 0) return seen;
    const q = new Int32Array(N * N); let h = 0, t = 0; q[t++] = s; seen[s] = 1;
    while (h < t) {
      const c = q[h++], ci = c % N, cj = Math.floor(c / N);
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i >= N || j >= N) continue;
        const n = j * N + i; if (!seen[n] && cost[n] > 0) { seen[n] = 1; q[t++] = n; }
      }
    }
    return seen;
  },
  los(a, b, maxCost = 3) {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 0.05);
    for (let k = 1; k < n; k++) { const t = k / n, c = this.cost[this.cell(lerp(a[0], b[0], t), lerp(a[1], b[1], t))]; if (!(c > 0) || c > maxCost) return false; }
    return true;
  },
  /* Le même chemin, en passant au large des gens arrêtés : leurs cases coûtent très cher le temps du calcul */
  pathAmong(people, sx, sy, tx, ty) {
    const N = this.N, cs = this.cs, cost = this.cost, old = new Map(), R = 0.2;
    for (const o of people) for (let j = Math.floor((o.y - R) / cs); j <= (o.y + R) / cs; j++) for (let i = Math.floor((o.x - R) / cs); i <= (o.x + R) / cs; i++) {
      if (i < 0 || j < 0 || i >= N || j >= N) continue;
      const c = j * N + i; if (cost[c] > 0 && !old.has(c) && Math.hypot((i + 0.5) * cs - o.x, (j + 0.5) * cs - o.y) < R) { old.set(c, cost[c]); cost[c] = 40; }
    }
    const way = this.path(sx, sy, tx, ty);
    for (const [c, v] of old) cost[c] = v;
    return way;
  },
  path(sx, sy, tx, ty) {
    const N = this.N, cost = this.cost, g = this.g, par = this.par, st = this.st;
    const s = this.nearest(this.cell(sx, sy)), t = this.nearest(this.cell(tx, ty));
    if (s < 0 || t < 0) return null;
    g.fill(Infinity); st.fill(0);
    const ti = t % N, tj = Math.floor(t / N);
    const H = c => { const dx = Math.abs((c % N) - ti), dy = Math.abs(Math.floor(c / N) - tj); return Math.max(dx, dy) + 0.4142 * Math.min(dx, dy); };
    const hi = [], hf = [];
    const push = (c, f) => { let i = hi.length; hi.push(c); hf.push(f); while (i > 0) { const p = (i - 1) >> 1; if (hf[p] <= f) break; hi[i] = hi[p]; hf[i] = hf[p]; i = p; } hi[i] = c; hf[i] = f; };
    const pop = () => {
      const top = hi[0], lc = hi.pop(), lf = hf.pop(), n = hi.length;
      if (n) { let i = 0; for (;;) { let k = i * 2 + 1; if (k >= n) break; if (k + 1 < n && hf[k + 1] < hf[k]) k++; if (hf[k] >= lf) break; hi[i] = hi[k]; hf[i] = hf[k]; i = k; } hi[i] = lc; hf[i] = lf; }
      return top;
    };
    g[s] = 0; par[s] = -1; push(s, H(s));
    let found = false;
    while (hi.length) {
      const c = pop(); if (st[c]) continue; st[c] = 1;
      if (c === t) { found = true; break; }
      const ci = c % N, cj = Math.floor(c / N);
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const i = ci + di, j = cj + dj; if (i < 0 || j < 0 || i >= N || j >= N) continue;
        const n = j * N + i, cn = cost[n]; if (!(cn > 0) || st[n]) continue;
        if (di && dj && (!(cost[cj * N + i] > 0) || !(cost[j * N + ci] > 0))) continue;
        const ng = g[c] + (di && dj ? 1.4142 : 1) * cn;
        if (ng < g[n]) { g[n] = ng; par[n] = c; push(n, ng + H(n)); }
      }
    }
    if (!found) return null;
    const raw = []; for (let c = t; c >= 0; c = par[c]) raw.push(this.pos(c)); raw.reverse();
    if (Math.hypot(tx - raw[raw.length - 1][0], ty - raw[raw.length - 1][1]) < 0.2 && this.free(tx, ty)) raw[raw.length - 1] = [tx, ty];
    const out = [raw[0]]; let i = 0;
    while (i < raw.length - 1) { let j = Math.min(raw.length - 1, i + 48); while (j > i + 1 && !this.los(raw[i], raw[j])) j--; out.push(raw[j]); i = j; }
    return out;
  }
};
