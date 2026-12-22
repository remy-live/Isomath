/* Les boutiques du mode Aventure (chapitres de type « shop ») : ce que la salle (cities/boutique.js) et les règles (game/adventure.js) ont en commun.
   On entre par la porte du commerce, dans la ville ; la même salle sert à tous, décorée selon SHOP_PLACE.kind.
   Le détective est derrière le comptoir, les clients font la file côté porte.
   Boulangerie : le tiroir-caisse est étalé sur le comptoir (deux billets, six pièces), on compose la monnaie pièce par pièce.
   Autres commerces : une caisse enregistreuse, où l'on tape le prix à encaisser. */

export const SHOP_COINS = [1000, 500, 200, 100, 50, 20, 10, 5];   /* le tiroir, en centimes */
export const coinLabel = v => (v >= 100 ? `${v / 100} €` : `${v} c`);
/* avec les pièces en euros, prendre toujours la plus grosse possible donne le plus petit nombre de pièces */
export const fewestCoins = v => SHOP_COINS.reduce((n, c) => { const k = Math.floor(v / c); v -= k * c; return n + k; }, 0);

export const SHOP_KINDS = { bakery: 'La Boulangerie', grocery: "L'Épicerie", bookshop: 'La Librairie', post: 'La Poste', pharmacy: 'La Pharmacie', florist: 'Le Fleuriste', bank: 'La Banque',
  cafe: 'Le Café', icecream: 'Le Glacier', surf: 'La Boutique de Plage', boutique: 'La Boutique', tavern: "L'Auberge", garage: 'Le Garage', toys: 'Le Magasin de Jouets', sport: 'Le Magasin de Sport' };
/* le commerce que la salle représente : fixé juste avant de la charger. name : son enseigne (visite libre), sinon le nom du type */
export const SHOP_PLACE = { kind: 'bakery', name: '' };

export const SHOP_ROOM = {
  W: 9, H: 6,
  counter: [1, 2.6, 8.5, 3.2], top: 0.5,     /* le comptoir : x0, y0, x1, y1 et la hauteur de son plateau */
  rowY: 2.9, standY: 3.6,                    /* la rangée d'objets sur le comptoir, et où se tient le détective pour s'en servir */
  giveX: 1.9, binX: 2.62,                    /* boulangerie : le plateau tendu au client, et la corbeille « tout remettre » */
  slotX: i => 3.3 + i * 0.68,                /* boulangerie : le casier de la i-ème pièce du tiroir */
  tillX: 3.4,                                /* autres commerces : la caisse enregistreuse */
  door: [4.5, 0.45],                         /* la porte, côté rue : on sort en s'y plaçant */
  client: [1.9, 2.15], queue: [[1.9, 1.3], [2.7, 0.85], [3.4, 1.5]]   /* le client servi et la file */
};
