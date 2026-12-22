/* La boutique — lieu fermé du mode Aventure (chapitres « shop ») : on y entre par la porte d'un commerce de la ville pour tenir la caisse.
   Une seule salle, la même pour tous les commerces, décorée selon SHOP_PLACE.kind (boulangerie, épicerie, librairie) :
   la porte et les clients côté rue (petites ordonnées), le comptoir en travers, les rayons au fond.
   Les murs du fond sont hauts, ceux de devant ne sont qu'une plinthe : la caméra regarde toujours dans la salle. */
import { SHOP_COINS, SHOP_KINDS, SHOP_PLACE, SHOP_ROOM } from '../game/shop-core.js';
import { makeBoxPart, makeCylPart } from '../geom/primitives.js';
import { colRect, G, newCity } from '../world/kit.js';

const COIN = { 200: ['#e6b93f', '#cfd3da', 0.15], 100: ['#cfd3da', '#e6b93f', 0.135], 50: ['#c99a2a', '#e6b93f', 0.14], 20: ['#c99a2a', '#e6b93f', 0.125], 10: ['#c99a2a', '#e6b93f', 0.11], 5: ['#a8663a', '#cf8752', 0.115] };
const BILL = { 1000: '#e08f86', 500: '#a9b9af' };
const LOOK = {
  bakery: { floor: ['#ead9bd', '#dcc7a3'], wall: '#f3e3c8', wood: '#a8703d', topc: '#d9a066' },
  grocery: { floor: ['#e3ecd9', '#cfdcc0'], wall: '#eef3e2', wood: '#7a8f55', topc: '#a3b97a' },
  bookshop: { floor: ['#e2dccf', '#cfc6b3'], wall: '#e9e1d2', wood: '#6b4a34', topc: '#9a7455' },
  post: { floor: ['#f3ead0', '#e6d9b3'], wall: '#fdf3c7', wood: '#ca8a04', topc: '#eab308' },
  pharmacy: { floor: ['#e8f3ee', '#d3e7dd'], wall: '#f1f8f4', wood: '#15803d', topc: '#86efac' },
  florist: { floor: ['#f3e6ec', '#e8d3de'], wall: '#fbf0f5', wood: '#9d5c7a', topc: '#d8a3bd' },
  bank: { floor: ['#dfe5ee', '#c9d2e0'], wall: '#e8edf5', wood: '#334155', topc: '#64748b' },
  cafe: { floor: ['#e9dccb', '#d8c5ab'], wall: '#f4e9d8', wood: '#7c2d12', topc: '#b45309' },
  icecream: { floor: ['#fdeef4', '#f9d5e3'], wall: '#fff5f9', wood: '#db2777', topc: '#f9a8d4' },
  surf: { floor: ['#e0f2fe', '#bae6fd'], wall: '#f0f9ff', wood: '#0e7490', topc: '#67e8f9' },
  boutique: { floor: ['#ede9fe', '#ddd6fe'], wall: '#f5f3ff', wood: '#6d28d9', topc: '#c4b5fd' },
  tavern: { floor: ['#d6c3a5', '#c2ab88'], wall: '#e7d7bd', wood: '#5b3a1e', topc: '#8a5a33' },
  garage: { floor: ['#d1d5db', '#b8bec7'], wall: '#e5e7eb', wood: '#b91c1c', topc: '#475569' },
  toys: { floor: ['#fef9c3', '#fde68a'], wall: '#fffbeb', wood: '#2563eb', topc: '#f97316' },
  sport: { floor: ['#dcfce7', '#bbf7d0'], wall: '#f0fdf4', wood: '#166534', topc: '#4ade80' } };

export default {
  id: 'boutique', place: true,
  label: 'La boutique', icon: '🛍️', meta: 'Tiens la caisse', yaw: 0.7, pitch: 0.9, showGrid: false, showAxes: false,
  build() {
    const kind = SHOP_PLACE.kind, L = LOOK[kind], C = newCity('boutique'), { W, H, counter: [cx0, cy0, cx1, cy1], top, rowY } = SHOP_ROOM;
    C.label = SHOP_PLACE.name || SHOP_KINDS[kind];
    C.indoor = true; C.noDecor = true; C.nWalkers = 0; C.pigeonGroups = 0; C.fixedView = true;
    C.land = [0, W]; C.view = [-0.5, -2, W + 1]; C.clip = [-0.3, -0.3, W + 0.3, H + 0.3];
    C.inside = (x, y) => x >= 0 && x <= W && y >= 0 && y <= H;
    C.zAt = () => 0; C.roadAt = () => 0;
    C.blocked = (x, y) => x < 0.12 || y < 0.12 || x > W - 0.2 || y > H - 0.2;
    const box = (x0, y0, x1, y1, z, h, col, topCol, solid) => { C.parts.push(makeBoxPart(x0, y0, z, x1 - x0, y1 - y0, h, col, topCol || col)); if (solid) colRect(C, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0); };
    const cyl = (x, y, z, r, h, col, topCol) => C.parts.push(makeCylPart(x, y, z, r, h, 12, col, topCol || col));
    /* sol en damier */
    G.rect(C, 0, 0, W, H, 0, L.floor[0]);
    for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) if ((c + r) % 2) G.rect(C, c, r, c + 1, r + 1, 0.002, L.floor[1]);
    /* murs : hauts au fond, plinthe devant. La porte : deux montants, un linteau, le battant ouvert vers la rue, un paillasson */
    box(0, H - 0.14, W, H, 0, 1.5, L.wall, '#e7d2ad'); box(W - 0.14, 0, W, H, 0, 1.5, L.wall, '#e7d2ad');
    box(0, 0, 0.1, H, 0, 0.14, '#b98a57'); box(0, 0, 3.8, 0.1, 0, 0.14, '#b98a57'); box(5.2, 0, W, 0.1, 0, 0.14, '#b98a57');
    for (const x of [3.8, 5.1]) box(x, 0, x + 0.1, 0.1, 0, 1.05, '#6b4a34');
    box(3.8, 0, 5.2, 0.1, 1.05, 0.1, '#6b4a34'); box(3.72, -0.72, 3.8, 0.02, 0, 1.0, '#8a5a33', '#a8703d');
    G.rect(C, 3.9, 0.12, 5.1, 0.78, 0.004, '#7c2d12'); G.rect(C, 4.0, 0.2, 5.0, 0.7, 0.005, '#b45309');
    /* la marchandise du commerce : un article posé en (x, y, z), k fait varier les couleurs */
    const goods = (x, y, z, k) => {
      if (kind === 'bakery') cyl(x, y, z, 0.15 + (k % 2) * 0.03, 0.1, ['#c98a3c', '#b8742a', '#d9a04e'][k % 3], '#e7b672');
      else if (kind === 'grocery') { box(x - 0.19, y - 0.17, x + 0.19, y + 0.17, z, 0.07, '#92400e', '#78350f'); for (const [dx, dy] of [[-0.09, -0.07], [0.09, -0.07], [0, 0.07]]) cyl(x + dx, y + dy, z + 0.07, 0.07, 0.09, ['#dc2626', '#f59e0b', '#16a34a', '#f97316'][k % 4]); }
      else if (kind === 'bookshop') for (let b = 0; b < 5; b++) box(x - 0.2 + b * 0.08, y - 0.14, x - 0.14 + b * 0.08, y + 0.14, z, 0.2 + ((b + k) % 3) * 0.03, ['#1d4ed8', '#b91c1c', '#15803d', '#b45309', '#7c3aed'][(b + k) % 5], '#f8fafc');
      else if (kind === 'post') { box(x - 0.18, y - 0.15, x + 0.18, y + 0.15, z, 0.16 + (k % 3) * 0.05, '#b98a57', '#d6b98c'); box(x - 0.03, y - 0.15, x + 0.03, y + 0.15, z + 0.16 + (k % 3) * 0.05, 0.004, '#fde68a', '#fde68a'); }   /* colis */
      else if (kind === 'pharmacy') for (let b = 0; b < 3; b++) { if ((b + k) % 2) cyl(x - 0.13 + b * 0.13, y, z, 0.05, 0.16, ['#92400e', '#1d4ed8'][b % 2], '#f8fafc'); else box(x - 0.18 + b * 0.13, y - 0.1, x - 0.08 + b * 0.13, y + 0.1, z, 0.14, '#f8fafc', ['#16a34a', '#dc2626', '#2563eb'][(b + k) % 3]); }   /* flacons et boîtes */
      else if (kind === 'florist') { cyl(x, y, z, 0.12, 0.12, '#b45309', '#78350f'); cyl(x, y, z + 0.12, 0.16, 0.1, '#15803d', '#16a34a'); for (const [dx, dy] of [[-0.07, 0], [0.07, 0.03], [0, -0.07]]) cyl(x + dx, y + dy, z + 0.22, 0.05, 0.05, ['#e11d48', '#f59e0b', '#a855f7', '#f472b6'][k % 4]); }   /* pots de fleurs */
      else if (kind === 'cafe') { cyl(x, y, z, 0.14, 0.015, '#f8fafc'); cyl(x, y, z + 0.015, 0.07, 0.1, ['#f8fafc', '#fde68a', '#fecaca'][k % 3], '#78350f'); }   /* tasses sur leur soucoupe */
      else if (kind === 'icecream') { cyl(x, y, z, 0.13, 0.12, '#e2e8f0', ['#fbcfe8', '#fef3c7', '#bbf7d0', '#7c2d12'][k % 4]); cyl(x, y, z + 0.12, 0.09, 0.07, ['#f472b6', '#fde047', '#86efac', '#92400e'][k % 4]); }   /* bacs de glace */
      else if (kind === 'surf') { box(x - 0.2, y - 0.05, x + 0.2, y + 0.05, z, 0.32, ['#06b6d4', '#f97316', '#facc15', '#ec4899'][k % 4], '#f8fafc'); cyl(x, y - 0.14, z, 0.09, 0.06, ['#dc2626', '#2563eb'][k % 2], '#f8fafc'); }   /* planches et bouées */
      else if (kind === 'boutique') for (let b = 0; b < 3; b++) box(x - 0.18, y - 0.14, x + 0.18, y + 0.14, z + b * 0.05, 0.05, ['#2563eb', '#dc2626', '#16a34a', '#facc15', '#7c3aed'][(b + k) % 5]);   /* piles de vêtements pliés */
      else if (kind === 'tavern') { cyl(x, y, z, 0.15, 0.24, '#92400e', '#78350f'); cyl(x, y, z + 0.08, 0.155, 0.03, '#334155'); }   /* tonneaux cerclés */
      else if (kind === 'garage') { if (k % 2) { cyl(x, y, z, 0.16, 0.1, '#1f2937', '#111827'); cyl(x, y, z + 0.1, 0.07, 0.005, '#cbd5e1'); } else { box(x - 0.14, y - 0.1, x + 0.14, y + 0.1, z, 0.22, ['#dc2626', '#2563eb', '#facc15'][k % 3], '#1f2937'); } }   /* pneus et bidons */
      else if (kind === 'toys') { box(x - 0.16, y - 0.12, x + 0.16, y + 0.12, z, 0.16, ['#dc2626', '#2563eb', '#16a34a', '#f97316'][k % 4], '#fde047'); cyl(x, y, z + 0.16, 0.07, 0.07, ['#fde047', '#ec4899', '#38bdf8'][k % 3]); }   /* boîtes de jeux et balles */
      else if (kind === 'sport') { cyl(x - 0.08, y, z, 0.1, 0.2, ['#f97316', '#f8fafc', '#facc15'][k % 3]); box(x + 0.04, y - 0.12, x + 0.2, y + 0.12, z, 0.1, ['#2563eb', '#dc2626'][k % 2], '#f8fafc'); }   /* ballons et boîtes de chaussures */
      else { box(x - 0.2, y - 0.16, x + 0.2, y + 0.16, z, 0.24, '#475569', '#64748b'); cyl(x, y - 0.17, z + 0.08, 0.05, 0.03, '#eab308'); }   /* coffres */
    };
    /* le comptoir et son plateau */
    box(cx0, cy0, cx1, cy1, 0, top - 0.04, L.wood, L.wood, true); box(cx0 - 0.05, cy0 - 0.05, cx1 + 0.05, cy1 + 0.05, top - 0.04, 0.04, L.topc, L.topc);
    if (kind === 'bakery') {   /* le plateau du client, la corbeille, puis le tiroir étalé : un casier par valeur */
      box(SHOP_ROOM.giveX - 0.36, rowY - 0.22, SHOP_ROOM.giveX + 0.36, rowY + 0.22, top, 0.025, '#1f2937', '#334155');
      box(SHOP_ROOM.binX - 0.13, rowY - 0.13, SHOP_ROOM.binX + 0.13, rowY + 0.13, top, 0.1, '#b45309', '#7c2d12');
      SHOP_COINS.forEach((v, i) => {
        const x = SHOP_ROOM.slotX(i);
        box(x - 0.27, rowY - 0.2, x + 0.27, rowY + 0.2, top, 0.012, '#f8fafc', '#f1f5f9');
        if (BILL[v]) for (let k = 0; k < 3; k++) box(x - 0.22, rowY - 0.12, x + 0.22, rowY + 0.12, top + 0.012 + k * 0.012, 0.012, '#64748b', BILL[v]);
        else for (let k = 0; k < 3; k++) C.parts.push(makeCylPart(x, rowY, top + 0.012 + k * 0.022, COIN[v][2], 0.022, 18, COIN[v][0], COIN[v][1]));
      });
    } else {   /* la caisse enregistreuse : un socle, un écran incliné, un tiroir entrouvert */
      const x = SHOP_ROOM.tillX;
      box(x - 0.3, rowY - 0.22, x + 0.3, rowY + 0.22, top, 0.16, '#334155', '#475569'); box(x - 0.22, rowY + 0.02, x + 0.22, rowY + 0.2, top + 0.16, 0.2, '#1f2937', '#0f172a');
      box(x - 0.18, rowY + 0.0, x + 0.18, rowY + 0.03, top + 0.2, 0.13, '#86efac', '#bbf7d0'); box(x - 0.26, rowY - 0.36, x + 0.26, rowY - 0.2, top + 0.02, 0.06, '#64748b', '#94a3b8');
      if (kind === 'grocery') { const s = x + 1.3; box(s - 0.24, rowY - 0.2, s + 0.24, rowY + 0.2, top, 0.1, '#e2e8f0', '#f8fafc'); cyl(s, rowY, top + 0.1, 0.2, 0.03, '#94a3b8', '#cbd5e1'); for (const [dx, dy] of [[-0.06, 0], [0.07, 0.04], [0, -0.07]]) cyl(s + dx, rowY + dy, top + 0.13, 0.065, 0.1, '#dc2626', '#ef4444'); }   /* la balance et ses pommes */
      else if (kind === 'bookshop') for (let k = 0; k < 4; k++) box(x + 1.0 + k * 0.03, rowY - 0.16, x + 1.5 + k * 0.03, rowY + 0.16, top + k * 0.05, 0.05, ['#1d4ed8', '#b91c1c', '#15803d', '#7c3aed'][k], '#f8fafc');   /* une pile de livres */
      else if (kind === 'post') { const s = x + 1.3; box(s - 0.26, rowY - 0.2, s + 0.26, rowY + 0.2, top, 0.08, '#e2e8f0', '#f8fafc'); box(s - 0.16, rowY - 0.12, s + 0.16, rowY + 0.12, top + 0.08, 0.14, '#b98a57', '#d6b98c'); }   /* le pèse-lettre et son colis */
      else goods(x + 1.3, rowY, top, 1);
    }
    /* au fond : trois meubles à deux tablettes */
    for (const sx of [0.6, 2.9, 5.2]) {
      box(sx, H - 0.6, sx + 2, H - 0.14, 0, 0.5, '#8a5a33', '#a8703d', true);
      for (let l = 0; l < 2; l++) { box(sx, H - 0.56, sx + 2, H - 0.16, 0.8 + l * 0.36, 0.04, '#8a5a33', '#a8703d'); for (let k = 0; k < 4; k++) goods(sx + 0.3 + k * 0.46, H - 0.36, 0.84 + l * 0.36, k + l); }
      for (let k = 0; k < 4; k++) goods(sx + 0.3 + k * 0.46, H - 0.36, 0.5, k + 1);
    }
    if (kind === 'bakery') { box(7.5, H - 1.3, W - 0.14, H - 0.14, 0, 1.1, '#475569', '#334155', true); box(7.42, H - 1.1, 7.5, H - 0.4, 0.3, 0.5, '#fbbf24', '#f59e0b'); }   /* le four, et sa vitre éclairée */
    else { box(7.5, H - 1.3, W - 0.14, H - 0.14, 0, 0.5, '#8a5a33', '#a8703d', true); for (let k = 0; k < 2; k++) goods(7.85 + k * 0.5, H - 0.7, 0.5, k + 2); }
    /* côté clients : une table de présentation */
    box(6.2, 0.9, 8.2, 1.7, 0, 0.42, '#b98a57', '#d9b98a', true);
    for (let k = 0; k < 3; k++) goods(6.6 + k * 0.62, 1.3, 0.42, k);
    C.spawn = { x: SHOP_ROOM.door[0], y: SHOP_ROOM.door[1] + 0.4, yaw: Math.PI / 2 };
    return C;
  },
  quest: { title: 'La boutique', piece: '', intro: '', steps: [] }
};
