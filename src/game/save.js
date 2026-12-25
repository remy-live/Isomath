/* Sauvegarde locale (localStorage) de la progression : celle du joueur en cours (game/profiles.js). */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
import { SAVE_KEY } from './profiles.js';

export const SAVE = { cities: {} };

try { const raw = localStorage.getItem(SAVE_KEY); if (raw) Object.assign(SAVE, JSON.parse(raw) || {}); if (!SAVE.cities) SAVE.cities = {}; } catch (e) { /* stockage indisponible : partie en mémoire */ }

export function resetSave() { for (const k of Object.keys(SAVE)) delete SAVE[k]; SAVE.cities = {}; saveGame(); }

export const saveGame = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) { /* idem */ } };

export const prog = id => { const p = SAVE.cities[id] || (SAVE.cities[id] = { step: 0, fails: 0, stars: [], spots: [] }); if (!p.asked) p.asked = []; if (!p.met) p.met = []; if (!p.coins) p.coins = 0; return p; };

/* step : l'étape que l'on joue. back : quand on refait une étape déjà réussie (game/etapes.js), celle où l'enquête attend. redo : combien de fois chaque étape a été refaite. */
export const reached = p => p.back ?? p.step;   /* jusqu'où l'enquête est résolue */
export const stepDone = (p, i) => i < reached(p) && i !== p.step;   /* cette étape est derrière nous (et l'on n'est pas en train de la refaire) */
export const roundOf = (id, i) => (prog(id).round || 0) + ((prog(id).redo || {})[i] || 0);   /* combien de fois cette étape a été refaite, seule ou avec toute l'enquête : ses nombres en dépendent */
export function jumpTo(id, k) { const p = prog(id); delete p.back; p.step = k; p.fails = 0; saveGame(); }   /* le debug saute à une étape */

/* a-t-on déjà résolu cette enquête ? On peut la refaire (game/reprise.js) : elle reste résolue (done), et ses meilleures étoiles restent acquises (best). */
export const isDone = id => !!prog(id).done || reached(prog(id)) >= QUESTS[id].steps.length;
export const replaying = id => !!prog(id).done && reached(prog(id)) < QUESTS[id].steps.length;
/* les étoiles d'une partie sauvegardée, étape par étape : le meilleur de toutes les fois */
export const starsIn = c => Array.from({ length: Math.max((c.stars || []).length, (c.best || []).length) }, (_, i) => Math.max((c.stars || [])[i] || 0, (c.best || [])[i] || 0));
export const starSum = c => starsIn(c).reduce((a, b) => a + b, 0);

/* la dernière vraie ville où l'on était (un lieu à part, la maison ou l'Entrepôt, ne compte pas) */
export const lastCity = () => (CITY_ORDER.includes(SAVE.last) ? SAVE.last : CITY_ORDER[0]);
