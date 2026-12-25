/* Les profils : plusieurs joueurs sur le même appareil, chacun avec sa partie (ses étoiles, ses pièces, ses réglages).
   La liste est gardée à part (localStorage) ; chaque profil a sa propre clé de sauvegarde, lue par game/save.js au chargement de la page.
   Changer de joueur recharge donc la page : c'est la façon sûre de repartir de sa partie à lui, sans rien garder de celle de l'autre.
   Sans profils (réglage `profils=0`, ou pas d'écran d'accueil : jeu intégré dans une autre page), tout se passe comme avant, avec la sauvegarde d'origine. */
import { CFG } from './config.js';

const KEY = 'isomacro2_profils', LEGACY = 'isomacro2_save', DEFAULT_NAMES = ['Joueur 1', 'Détective'];
export const PROFILE_ICONS = ['🦊', '🐼', '🦁', '🐸', '🦉', '🐙', '🦄', '🐯', '🐧', '🐲'];

const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* stockage indisponible : les profils ne durent que le temps de la page */ } };

const P = Object.assign({ cur: null, list: [], picked: false }, get(KEY) || {});
export const profilesOn = () => CFG.profils && CFG.intro;

/* une partie commencée avant les profils devient celle d'un premier joueur, pour ne rien perdre */
const started = save => !!save && Object.values(save.cities || {}).some(c => c.step > 0 || c.intro);
if (profilesOn() && !P.list.length && started(get(LEGACY))) { P.list.push({ id: 'p0', name: DEFAULT_NAMES[0], icon: PROFILE_ICONS[0], key: LEGACY, seen: true }); P.cur = 'p0'; write(); }

export const profiles = () => P.list;
export const curProfile = () => (profilesOn() ? P.list.find(p => p.id === P.cur) || null : null);
/* le prénom du joueur, pour lui parler ; '' tant qu'il n'en a pas donné (le nom posé par défaut n'en est pas un) */
export const playerName = () => { const p = curProfile(); return p && !DEFAULT_NAMES.includes(p.name) ? p.name : ''; };
/* la clé de sauvegarde du joueur en cours ; celle-ci est figée au chargement de la page */
const keyNow = () => { const p = curProfile(); return p ? p.key : LEGACY; };
export const SAVE_KEY = keyNow();

/* le choix vient d'être fait juste avant un rechargement : on ne redemande pas « Qui joue ? » */
export function takePicked() { const v = P.picked; if (v) { P.picked = false; write(); } return v; }

export function createProfile(name, icon) {
  const id = 'p' + Date.now().toString(36), used = P.list.some(p => p.key === LEGACY);
  const p = { id, name: String(name).trim().slice(0, 14) || DEFAULT_NAMES[1], icon: PROFILE_ICONS.includes(icon) ? icon : PROFILE_ICONS[P.list.length % PROFILE_ICONS.length], key: used || started(get(LEGACY)) ? `${LEGACY}_${id}` : LEGACY, seen: false };
  P.list.push(p); write(); return p;
}
export function renameProfile(id, name) { const p = P.list.find(q => q.id === id), n = String(name || '').trim().slice(0, 14); if (p && n) { p.name = n; write(); } }
export function deleteProfile(id) {
  const p = P.list.find(q => q.id === id); if (!p) return;
  try { localStorage.removeItem(p.key); } catch (e) { /* idem */ }
  P.list = P.list.filter(q => q !== p); if (P.cur === id) P.cur = null; write();
}
/* la présentation du jeu a été suivie (ou passée) : ce joueur arrive désormais au menu */
export function profileSeen() { const p = curProfile(); if (p && !p.seen) { p.seen = true; write(); } }

/* Choisit le joueur. Rend true si sa partie est déjà celle qui est chargée ; sinon la page se recharge avec la sienne. */
export function selectProfile(id) {
  P.cur = id; write();
  if (keyNow() === SAVE_KEY) return true;
  P.picked = true; write(); window.location.reload(); return false;
}

/* la partie d'un joueur, lue dans sa sauvegarde ({} s'il n'a pas encore joué) */
export const saveOf = p => get(p.key) || {};
/* les parties des autres joueurs de l'appareil : [{ name, save }] */
export const otherSaves = () => { const me = curProfile(); return profilesOn() ? P.list.filter(p => p !== me).map(p => ({ name: p.name, save: saveOf(p) })) : []; };
