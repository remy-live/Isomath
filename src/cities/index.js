/* Registre des villes.
   Pour ajouter une ville : copier _modele.js dans ce dossier, le remplir, puis l'ajouter à CITIES.
   L'ordre de CITIES est l'ordre des boutons et l'ordre de l'enquête. */
import grid from './geome-ville.js';
import radial from './etoile.js';
import coastal from './port-courbe.js';
import medieval from './vieux-bourg.js';
import zero from './ile-zero.js';
import rives from './deux-rives.js';

export const CITIES = [grid, radial, coastal, medieval, zero, rives];
export const CITY_ORDER = CITIES.map(c => c.id);
export const CITY_DEFS = Object.fromEntries(CITIES.map(c => [c.id, c]));
export const QUESTS = Object.fromEntries(CITIES.map(c => [c.id, c.quest]));
