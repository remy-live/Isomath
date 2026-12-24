/* Sauvegarde locale (localStorage) de la progression : celle du joueur en cours (game/profiles.js). */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
import { SAVE_KEY } from './profiles.js';

export const SAVE = { cities: {} };

try { const raw = localStorage.getItem(SAVE_KEY); if (raw) Object.assign(SAVE, JSON.parse(raw) || {}); if (!SAVE.cities) SAVE.cities = {}; } catch (e) { /* stockage indisponible : partie en mémoire */ }

export function resetSave() { for (const k of Object.keys(SAVE)) delete SAVE[k]; SAVE.cities = {}; saveGame(); }

export const saveGame = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { /* idem */ } };

export const prog = id => { const p = SAVE.cities[id] || (SAVE.cities[id] = { step: 0, fails: 0, stars: [], spots: [] }); if (!p.asked) p.asked = []; if (!p.met) p.met = []; if (!p.coins) p.coins = 0; return p; };

export const isDone = id => prog(id).step >= QUESTS[id].steps.length;

/* la dernière vraie ville où l'on était (un lieu à part, la maison ou l'Entrepôt, ne compte pas) */
export const lastCity = () => (CITY_ORDER.includes(SAVE.last) ? SAVE.last : CITY_ORDER[0]);
