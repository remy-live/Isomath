/* L'Entrepôt — lieu fermé du mode Aventure : des caisses à pousser sur des dalles (game/sokoban.js).
   Ce n'est pas une ville de la grande enquête : il est reconstruit à chaque niveau, à partir du plan du niveau (game/sokoban-core.js). */
import { parseLevel } from '../game/sokoban-core.js';
import { SOKO } from '../game/sokoban.js';
import { makeBoxPart, makeCylPart } from '../geom/primitives.js';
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
    /* le stock, rangé sur les murs : cartons et bidons partout ; les hauts rayonnages seulement au fond (grandes abscisses, grandes ordonnées)
       pour ne jamais cacher les caisses à pousser */
    const box = (x, y, z, w, d, h, col, top) => C.parts.push(makeBoxPart(x - w / 2, y - d / 2, z, w, d, h, col, top || col));
    const stock = (c, r) => {
      const x = c + 0.5, y = r + 0.5, z = 0.55, h = (c * 7 + r * 13 + P.W) % 6, far = c === P.W - 1 || r === P.H - 1, edge = far || c === 0 || r === 0;
      if (far && h < 4) {   /* rayonnage : deux montants, trois tablettes, des cartons de couleur */
        const alongX = r === P.H - 1;
        for (const s of [-0.42, 0.42]) box(x + (alongX ? s : 0), y + (alongX ? 0 : s), z, 0.06, 0.06, 0.9, '#f97316');
        for (let l = 0; l < 3; l++) {
          box(x, y, z + 0.02 + l * 0.3, alongX ? 0.96 : 0.5, alongX ? 0.5 : 0.96, 0.03, '#94a3b8', '#cbd5e1');
          for (const s of [-0.26, 0.04, 0.3]) if ((c + r + l + Math.round(s * 10)) % 3) box(x + (alongX ? s : 0), y + (alongX ? 0 : s), z + 0.05 + l * 0.3, 0.2, 0.2, 0.18, ['#d6a35c', '#c2853a', '#2563eb', '#16a34a'][(c + r * 2 + l) % 4], '#e7c48f');
        }
      } else if (edge && h === 4) C.parts.push(makeCylPart(x - 0.15, y, z, 0.17, 0.34, 10, '#2563eb', '#1d4ed8'), makeCylPart(x + 0.2, y + 0.1, z, 0.17, 0.34, 10, '#dc2626', '#b91c1c'));
      else if (h === 5 || (!edge && h < 2)) { box(x - 0.1, y, z, 0.5, 0.5, 0.26, '#d6a35c', '#e7c48f'); box(x + 0.05, y + 0.05, z + 0.26, 0.34, 0.34, 0.2, '#c2853a', '#e7c48f'); }
    };
    for (let c = 0; c < P.W; c++) for (let r = 0; r < P.H; r++) {
      if (P.walls.has(c + ',' + r)) { C.parts.push(makeBoxPart(c, r, 0, 1, 1, 0.55, (c + r) % 2 ? '#64748b' : '#5b6b80', '#94a3b8')); colRect(C, c + 0.5, r + 0.5, 1, 1); stock(c, r); }
      else if ((c + r) % 2) G.rect(C, c, r, c + 1, r + 1, 0.002, '#cfccc4');
    }
    /* dalles : un cadre jaune et noir, comme au sol d'un entrepôt */
    for (const p of P.pads) { G.rect(C, p.c + 0.06, p.r + 0.06, p.c + 0.94, p.r + 0.94, 0.004, '#1f2937'); G.rect(C, p.c + 0.14, p.r + 0.14, p.c + 0.86, p.r + 0.86, 0.005, '#facc15'); G.rect(C, p.c + 0.24, p.r + 0.24, p.c + 0.76, p.r + 0.76, 0.006, '#fde68a'); }
    for (const d of P.doubles) { const [c, r] = d.split(',').map(Number); G.rect(C, c + 0.08, r + 0.08, c + 0.92, r + 0.92, 0.004, '#5b21b6'); G.rect(C, c + 0.16, r + 0.16, c + 0.84, r + 0.84, 0.005, '#c4b5fd'); }   /* dalle « × 2 » */
    if (P.exit) { G.rect(C, P.exit[0] + 0.06, P.exit[1] + 0.06, P.exit[0] + 0.94, P.exit[1] + 0.94, 0.004, '#166534'); G.rect(C, P.exit[0] + 0.14, P.exit[1] + 0.14, P.exit[0] + 0.86, P.exit[1] + 0.86, 0.005, '#86efac'); }
    C.spawn = { x: P.start[0] + 0.5, y: P.start[1] + 0.5, yaw: 0 };
    return C;
  },
  quest: { title: "L'Entrepôt", piece: '', intro: '', steps: [] }
};
