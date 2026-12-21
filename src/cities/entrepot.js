/* L'Entrepôt — lieu fermé du mode Aventure : des caisses à pousser sur des dalles (game/sokoban.js).
   Ce n'est pas une ville de la grande enquête : il est reconstruit à chaque niveau, à partir du plan du niveau (game/sokoban-core.js). */
import { parseLevel } from '../game/sokoban-core.js';
import { SOKO } from '../game/sokoban.js';
import { makeBoxPart } from '../geom/primitives.js';
import { colRect, G, newCity } from '../world/kit.js';

export default {
  id: 'entrepot', place: true,
  label: "L'Entrepôt", icon: '📦', meta: 'Pousse les caisses sur les dalles', yaw: 0.7, pitch: 0.95, showGrid: true, showAxes: false,
  build() {
    const C = newCity('entrepot'), P = parseLevel(SOKO.def), N = Math.max(P.W, P.H);
    C.indoor = true; C.noDecor = true; C.nWalkers = 0; C.pigeonGroups = 0; C.fixedView = true;   /* la caméra ne suit pas le détective : on voit toujours tout le niveau */
    C.land = [0, N]; C.view = [-0.5, -0.5, N + 1]; C.clip = [-0.3, -0.3, P.W + 0.3, P.H + 0.3];
    C.inside = (x, y) => x >= 0 && x <= P.W && y >= 0 && y <= P.H;
    C.zAt = () => 0; C.roadAt = () => 0;
    C.blocked = (x, y) => x < 0.04 || y < 0.04 || x > P.W - 0.04 || y > P.H - 0.04;
    G.rect(C, 0, 0, P.W, P.H, 0, '#d9d6cf');
    for (let c = 0; c < P.W; c++) for (let r = 0; r < P.H; r++) {
      if (P.walls.has(c + ',' + r)) { C.parts.push(makeBoxPart(c, r, 0, 1, 1, 0.55, (c + r) % 2 ? '#64748b' : '#5b6b80', '#94a3b8')); colRect(C, c + 0.5, r + 0.5, 1, 1); }
      else if ((c + r) % 2) G.rect(C, c, r, c + 1, r + 1, 0.002, '#cfccc4');
    }
    /* dalles : un cadre jaune et noir, comme au sol d'un entrepôt */
    for (const p of P.pads) { G.rect(C, p.c + 0.06, p.r + 0.06, p.c + 0.94, p.r + 0.94, 0.004, '#1f2937'); G.rect(C, p.c + 0.14, p.r + 0.14, p.c + 0.86, p.r + 0.86, 0.005, '#facc15'); G.rect(C, p.c + 0.24, p.r + 0.24, p.c + 0.76, p.r + 0.76, 0.006, '#fde68a'); }
    C.spawn = { x: P.start[0] + 0.5, y: P.start[1] + 0.5, yaw: 0 };
    return C;
  },
  quest: { title: "L'Entrepôt", piece: '', intro: '', steps: [] }
};
