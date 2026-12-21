/* La Boulangerie — lieu fermé du mode Aventure (chapitre « monnaie ») : on y entre depuis Géomé-Ville pour tenir la caisse.
   Une seule salle : la porte et les clients côté rue (petites ordonnées), le comptoir en travers, le fournil et les étagères au fond.
   Les murs du fond sont hauts, ceux de devant ne sont qu'une plinthe : la caméra regarde toujours dans la salle. */
import { BAKERY, SHOP_COINS } from '../game/bakery-core.js';
import { makeBoxPart, makeCylPart } from '../geom/primitives.js';
import { colRect, G, newCity } from '../world/kit.js';

const COIN = { 200: ['#e6b93f', '#cfd3da', 0.15], 100: ['#cfd3da', '#e6b93f', 0.135], 50: ['#c99a2a', '#e6b93f', 0.14], 20: ['#c99a2a', '#e6b93f', 0.125], 10: ['#c99a2a', '#e6b93f', 0.11], 5: ['#a8663a', '#cf8752', 0.115] };
const BILL = { 1000: '#e08f86', 500: '#a9b9af' };

export default {
  id: 'boulangerie', place: true,
  label: 'La Boulangerie', icon: '🥖', meta: 'Tiens la caisse', yaw: 0.7, pitch: 0.9, showGrid: false, showAxes: false,
  build() {
    const C = newCity('boulangerie'), { W, H, counter: [cx0, cy0, cx1, cy1], top, rowY } = BAKERY;
    C.indoor = true; C.noDecor = true; C.nWalkers = 0; C.pigeonGroups = 0; C.fixedView = true;
    C.land = [0, W]; C.view = [-0.5, -2, W + 1]; C.clip = [-0.3, -0.3, W + 0.3, H + 0.3];
    C.inside = (x, y) => x >= 0 && x <= W && y >= 0 && y <= H;
    C.zAt = () => 0; C.roadAt = () => 0;
    C.blocked = (x, y) => x < 0.12 || y < 0.12 || x > W - 0.2 || y > H - 0.2;
    const box = (x0, y0, x1, y1, z, h, col, topCol, solid) => { C.parts.push(makeBoxPart(x0, y0, z, x1 - x0, y1 - y0, h, col, topCol || col)); if (solid) colRect(C, (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0); };
    /* sol en damier, paillasson devant la porte */
    G.rect(C, 0, 0, W, H, 0, '#ead9bd');
    for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) if ((c + r) % 2) G.rect(C, c, r, c + 1, r + 1, 0.002, '#dcc7a3');
    G.rect(C, 3.9, 0.12, 5.1, 0.7, 0.004, '#7c2d12'); G.rect(C, 4.0, 0.2, 5.0, 0.62, 0.005, '#b45309');
    /* murs : hauts au fond, plinthe devant ; la vitrine et la porte sont suggérées par des montants */
    box(0, H - 0.14, W, H, 0, 1.5, '#f3e3c8', '#e7d2ad'); box(W - 0.14, 0, W, H, 0, 1.5, '#efdcbd', '#e7d2ad');
    box(0, 0, 0.1, H, 0, 0.14, '#b98a57'); box(0, 0, 3.8, 0.1, 0, 0.14, '#b98a57'); box(5.2, 0, W, 0.1, 0, 0.14, '#b98a57');
    for (const x of [3.8, 5.1]) box(x, 0, x + 0.1, 0.1, 0, 0.9, '#8a5a33');
    /* le comptoir, son plateau, et ce qui est posé dessus : plateau du client, corbeille, puis le tiroir étalé */
    box(cx0, cy0, cx1, cy1, 0, top - 0.04, '#a8703d', '#a8703d', true); box(cx0 - 0.05, cy0 - 0.05, cx1 + 0.05, cy1 + 0.05, top - 0.04, 0.04, '#c98a4f', '#d9a066');
    box(BAKERY.giveX - 0.36, rowY - 0.22, BAKERY.giveX + 0.36, rowY + 0.22, top, 0.025, '#1f2937', '#334155');
    box(BAKERY.binX - 0.13, rowY - 0.13, BAKERY.binX + 0.13, rowY + 0.13, top, 0.1, '#b45309', '#7c2d12');
    SHOP_COINS.forEach((v, i) => {
      const x = BAKERY.slotX(i);
      box(x - 0.27, rowY - 0.2, x + 0.27, rowY + 0.2, top, 0.012, '#f8fafc', '#f1f5f9');   /* le fond du casier */
      if (BILL[v]) for (let k = 0; k < 3; k++) box(x - 0.22, rowY - 0.12, x + 0.22, rowY + 0.12, top + 0.012 + k * 0.012, 0.012, '#64748b', BILL[v]);
      else for (let k = 0; k < 3; k++) C.parts.push(makeCylPart(x, rowY, top + 0.012 + k * 0.022, COIN[v][2], 0.022, 18, COIN[v][0], COIN[v][1]));
    });
    /* au fond : trois étagères de pains et de brioches, le four */
    const loaf = (x, y, z, w, col) => C.parts.push(makeCylPart(x, y, z, w, 0.1, 10, col, '#e7b672'));
    for (const sx of [0.6, 2.9, 5.2]) {
      box(sx, H - 0.6, sx + 2, H - 0.14, 0, 0.5, '#8a5a33', '#a8703d', true);
      for (let l = 0; l < 2; l++) { box(sx, H - 0.56, sx + 2, H - 0.16, 0.8 + l * 0.36, 0.04, '#8a5a33', '#a8703d'); for (let k = 0; k < 4; k++) loaf(sx + 0.3 + k * 0.46, H - 0.36, 0.84 + l * 0.36, 0.15 + ((k + l) % 2) * 0.03, ['#c98a3c', '#b8742a', '#d9a04e'][(k + l) % 3]); }
      for (let k = 0; k < 4; k++) loaf(sx + 0.3 + k * 0.46, H - 0.36, 0.5, 0.17, ['#d9a04e', '#c98a3c'][k % 2]);
    }
    box(7.5, H - 1.3, W - 0.14, H - 0.14, 0, 1.1, '#475569', '#334155', true); box(7.42, H - 1.1, 7.5, H - 0.4, 0.3, 0.5, '#fbbf24', '#f59e0b');   /* le four, et sa vitre éclairée */
    /* côté clients : une table de présentation, des paniers */
    box(6.2, 0.9, 8.2, 1.7, 0, 0.42, '#b98a57', '#d9b98a', true);
    for (let k = 0; k < 3; k++) { box(6.35 + k * 0.62, 1.05, 6.85 + k * 0.62, 1.55, 0.42, 0.1, '#92400e', '#78350f'); loaf(6.6 + k * 0.62, 1.3, 0.5, 0.17, '#d9a04e'); }
    C.spawn = { x: BAKERY.slotX(1), y: BAKERY.standY + 0.3, yaw: -Math.PI / 2 };
    return C;
  },
  quest: { title: 'La Boulangerie', piece: '', intro: '', steps: [] }
};
