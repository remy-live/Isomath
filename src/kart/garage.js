/* Le garage : des circuits à part (garage: true, kart/circuits.js), sans adversaires ni chrono, où ne tombent que les calculs ratés en course.
   Le kart part en panne : il fume, il boite, sa peinture est ternie. Une bonne réponse répare, et le calcul quitte la liste. Une mauvaise ouvre l'explication, et le même calcul revient deux portes plus loin : on ne sort que le kart réparé. */
import { SAVE } from '../game/save.js';
import { melanger, tirerCalcul } from './calculs.js';

const AU_PLUS = 8;   /* une séance répare au plus huit calculs : les autres attendent la suivante */
export const enPanne = () => (SAVE.kart && SAVE.kart.arevoir) || [];
/* une séance ; niveau : pour les essais, quand rien n'est en panne, quatre calculs de ce niveau */
export function ouvrirSeance(rnd, niveau) {
  const L = [...enPanne()]; if (!L.length) { const deja = new Set(); for (let i = 0; i < 4; i++) L.push(tirerCalcul(niveau, rnd, deja)); }
  const file = L.slice(0, AU_PLUS).map(q => [rnd(), q]).sort((a, b) => a[0] - b[0]).map(q => q[1]); return { file, total: file.length, faits: 0, repares: [], essais: 0 };
}
export const aReparer = (G, rnd, n) => (G.file.length ? melanger(G.file[0], rnd, n) : null);
/* la réponse au calcul du moment ; rend le calcul à expliquer, s'il était faux */
export function reparer(G, bon) { const c = G.file.shift(); G.essais++; if (bon) { G.faits++; G.repares.push(c); return null; } G.file.splice(Math.min(2, G.file.length), 0, c); return c; }
export const usure = G => (G ? 1 - G.faits / G.total : 0);   /* 1 : en panne ; 0 : comme neuf */
