/* Le passeport du détective : les lieux emblématiques du monde (world/monument.js), dans l'ordre des pages, et leurs tampons.
   On y va en avion depuis le passeport (ui/passeport-panel.js), dès que la grande enquête est commencée ; résoudre l'enquête d'un lieu donne son tampon.
   at : [longitude, latitude], au degré près ; encre : la couleur du tampon ; dessin : ce qu'on y voit, dans un carré de 40 (du trait, sans remplissage). */
import { CITY_DEFS } from '../cities/index.js';
import { isDone, SAVE, saveGame } from './save.js';

export const AERODROME = { ville: 'Géomé-Ville', at: [3, 47] };
const PAGES = [
  { id: 'eiffel', ville: 'Paris', pays: 'France', at: [2, 49], encre: '#1d4ed8', dessin: 'M20 3L20 8M20 8C19 20 15 29 9 37M20 8C21 20 25 29 31 37M16 23H24M13 30H27M15 37C16 32 24 32 25 37' },
  { id: 'newyork', ville: 'New York', pays: 'États-Unis', at: [-74, 41], encre: '#0f766e', dessin: 'M15 37H25L24 27H16ZM17 27L18 14H22L23 27M18 14C18 10 22 10 22 14M17 11L15 8M20 10V6M23 11L25 8M22 15L28 7M28 7V3M26 7H30M18 17L14 20' },
  { id: 'kheops', ville: 'Le Caire', pays: 'Égypte', at: [31, 30], encre: '#b45309', dessin: 'M3 35L18 9L33 35ZM18 9L23 35M24 20L29 12L38 28L33 35M3 35H38M32 6A3 3 0 1 1 31.9 6' },
  { id: 'taj', ville: 'Agra', pays: 'Inde', at: [78, 27], encre: '#be185d', dessin: 'M5 36H35M11 36V24H29V36M14 24C11 16 18 14 20 8C22 14 29 16 26 24M20 8V4M17 36V30C17 27 23 27 23 30V36M6 36V14M34 36V14M4 14H8M32 14H36M6 14V11M34 14V11' },
  { id: 'londres', ville: 'Londres', pays: 'Royaume-Uni', at: [0, 51], encre: '#b91c1c', dessin: 'M14 37V12H26V37M13 12H27L20 3ZM20 17A3.6 3.6 0 1 1 19.9 17M20 20.6V18.4M20 20.6L22 21.6M14 27H26M17 31V37M20 31V37M23 31V37' },
  { id: 'muraille', ville: 'Pékin', pays: 'Chine', at: [117, 40], encre: '#a21caf', dessin: 'M2 34C10 34 12 24 18 24C25 24 27 31 38 22M2 29C10 29 11 19 18 19C25 19 27 26 38 17M13 25V11H23V24M13 11V8H15.5V11M17 11V8H19.5V11M20.5 11V8H23V11M17 19V15H19V19' },
  { id: 'venise', ville: 'Venise', pays: 'Italie', at: [12, 45], encre: '#0369a1', dessin: 'M3 24C8 32 30 32 37 20L35 18M3 24L2 19M9 30C14 34 28 34 33 27M14 30V16M12 16A2 2 0 1 1 16 16M14 19L28 33M4 37C8 34 12 40 16 37C20 34 24 40 28 37C32 34 35 39 38 37' },
  { id: 'machu', ville: 'Cuzco', pays: 'Pérou', at: [-73, -13], encre: '#15803d', dessin: 'M2 36L13 14L17 20L24 5L32 22L38 36ZM8 36V31H16V36M16 36V28H24V36M24 36V31H32V36M22 9L24 12L26 9' }
];
/* tous les lieux du passeport ; pret : on peut déjà y aller */
export const MONUMENTS = PAGES.map(p => ({ ...p, get pret() { return !!CITY_DEFS[p.id]; } }));
export const estMonument = id => MONUMENTS.some(p => p.id === id);
export function passeport() { const p = SAVE.passeport || (SAVE.passeport = {}); p.jours ??= {}; p.ici ??= ''; return p; }
export const tampons = () => MONUMENTS.filter(p => p.pret && isDone(p.id));
/* l'enquête d'un monument est finie : son tampon, daté du jour (la première fois seulement). Rend vrai si c'est un nouveau tampon. */
export function tamponner(id) {
  const p = passeport(); if (!estMonument(id) || p.jours[id]) return false;
  p.jours[id] = new Date().toISOString().slice(0, 10); saveGame(); return true;
}
/* la distance à vol d'oiseau entre deux points du globe, en km, arrondie à la centaine */
export function distanceKm([a, b], [c, d]) { const r = Math.PI / 180, h = Math.sin((d - b) * r / 2) ** 2 + Math.cos(b * r) * Math.cos(d * r) * Math.sin((c - a) * r / 2) ** 2; return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) / 100) * 100; }
