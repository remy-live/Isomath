/* La Boulangerie (aventure, chapitre « monnaie ») : ce que le lieu (cities/boulangerie.js) et les règles (game/adventure.js) ont en commun.
   Le détective est derrière le comptoir. Le tiroir-caisse est étalé dessus : deux billets et six pièces, un par emplacement.
   Il prend ce qu'il veut (Espace devant l'emplacement, ou un clic dessus), le plateau se remplit, puis il le tend au client. */

export const SHOP_COINS = [1000, 500, 200, 100, 50, 20, 10, 5];   /* le tiroir, en centimes */
export const coinLabel = v => (v >= 100 ? `${v / 100} €` : `${v} c`);
/* avec les pièces en euros, prendre toujours la plus grosse possible donne le plus petit nombre de pièces */
export const fewestCoins = v => SHOP_COINS.reduce((n, c) => { const k = Math.floor(v / c); v -= k * c; return n + k; }, 0);

export const BAKERY = {
  W: 9, H: 6,
  counter: [1, 2.6, 8.5, 3.2], top: 0.5,     /* le comptoir : x0, y0, x1, y1 et la hauteur de son plateau */
  rowY: 2.9, standY: 3.6,                    /* la rangée d'emplacements sur le comptoir, et où se tient le détective pour s'en servir */
  giveX: 1.9, binX: 2.62,                    /* le plateau tendu au client, et la corbeille « tout remettre » */
  slotX: i => 3.3 + i * 0.68,                /* l'emplacement de la i-ème pièce du tiroir */
  client: [1.9, 2.15], queue: [[1.9, 1.3], [2.7, 0.8], [3.6, 0.7]]   /* le client servi et la file, côté porte */
};
