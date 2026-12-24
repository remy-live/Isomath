/* Panneau Design : ambiance, tenue, inclinaison. */
import { CITY_DEFS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { OUTFITS } from '../game/characters.js';
import { CFG } from '../game/config.js';
import { coinsLeft, currentGrade, dressLook, ITEMS, itemState, SLOTS, useItem } from '../game/cosmetics.js';
import { currentFete, FETES } from '../game/fetes.js';
import { loadCity } from '../game/loader.js';
import { outdoorPet } from '../game/maison.js';
import { SAVE, saveGame } from '../game/save.js';
import { GRADES } from '../game/skills.js';
import { S } from '../game/state.js';
import { THEMES } from '../game/themes.js';
import { W } from '../game/world.js';
import { GLR } from '../render/gl.js';
import { buildShadows } from '../render/shadows.js';
import { WEATHERS } from '../render/weather.js';
import { renderProgress } from './hud.js';
import { toast } from './toast.js';

/* Quand la fête change (date, choix de l'élève, réglage imposé), on met son ambiance et sa météo ; à la fin de la fête, on revient au jour
   et au beau temps. Une seule fois par changement : l'élève peut ensuite choisir une autre ambiance. L'enseignant garde la main (theme, meteo). */
export function applyFete() {
  const f = currentFete(), id = f ? f.id : 'aucune';
  if (S.feteApplied === id) return;
  const wasFete = THEMES[S.theme] && FETES.some(x => x.id === THEMES[S.theme].id);
  if (!CFG.theme && (f || wasFete)) S.theme = Math.max(0, THEMES.findIndex(t => t.id === (f ? f.id : 'jour')));
  if (!CFG.meteo && (f || FETES.some(x => x.weather === S.weather))) S.weather = f ? f.weather : 'beau';
  S.feteApplied = id;
}

export function applyDesign() {
  const T = THEMES[S.theme]; S.mode = T.mode;
  dressPlayer();
  if (W.C && W.shadowSun !== T.sun) { GLR.free(W.shadow); W.shadow = GLR.shadowMesh(buildShadows(W.C, T.sun)); W.shadowSun = T.sun; }
  document.querySelectorAll('#themeBtns .pbtn').forEach((b, i) => b.classList.toggle('blue', i === S.theme));
  document.querySelectorAll('#outfitBtns .pbtn').forEach((b, i) => b.classList.toggle('blue', i === S.outfit));
  document.body.classList.toggle('dark', !!T.night);
  GLR.setLite(S.lite);
  document.querySelectorAll('#weatherBtns .pbtn').forEach((b, i) => b.classList.toggle('blue', WEATHERS[i].id === (S.weather || 'beau')));
  document.querySelectorAll('#qualityBtns .pbtn').forEach(b => b.classList.toggle('blue', (b.dataset.lite === '1') === !!S.lite));
  document.querySelectorAll('#feteBtns .pbtn').forEach((b, i) => b.classList.toggle('blue', FETES[i].id === (S.fete || 'auto')));
  SAVE.design = { theme: S.theme, outfit: S.outfit, lite: !!S.lite, weather: S.weather || 'beau', fete: S.fete || 'auto', feteApplied: S.feteApplied }; saveGame();
}

/* Le détective porte sa tenue de base et les objets de la garde-robe ; son compagnon le suit */
export function dressPlayer() {
  const P = W.player; if (!P) return;
  P.look = dressLook(OUTFITS[S.outfit].look);
  W.pets = W.pets.filter(d => !d.ofPlayer);
  const pet = outdoorPet();   /* celui qui sort avec lui (game/animals.js) ; à la maison, il est avec les autres */
  if (pet) { P.pet = { ...pet, ofPlayer: true, x: P.x - 0.2, y: P.y, z: P.z, yaw: P.yaw, phase: 0, mv: 0, seed: 7, sc: 0.9 }; W.pets.push(P.pet); } else P.pet = null;
}

export function renderWardrobe() {
  const box = $('wardrobe'); box.innerHTML = '';
  $('wardCoins').textContent = `${coinsLeft()} 🪙 • ${GRADES[currentGrade()].icon} ${GRADES[currentGrade()].label}`;
  for (const [slot, name] of SLOTS) {
    const lbl = document.createElement('div'); lbl.className = 'ward-slot'; lbl.textContent = name; box.appendChild(lbl);
    const grid = document.createElement('div'); grid.className = 'ward-grid'; box.appendChild(grid);
    for (const it of ITEMS.filter(i => i.slot === slot)) {
      const st = itemState(it), b = document.createElement('button'), tag = document.createElement('small');
      b.className = 'ward-item ' + st; b.textContent = it.label;
      tag.textContent = st === 'worn' ? 'porté' : st === 'owned' ? 'à toi' : st === 'locked' ? (it.lieu ? '🔒 ' + CITY_DEFS[it.lieu].label : '🔒 ' + GRADES[it.grade].label) : it.price + ' 🪙';
      b.appendChild(tag);
      b.addEventListener('click', () => { const msg = useItem(it.id); toast(msg, st === 'locked' || st === 'expensive' ? 'warn' : 'ok'); SFX.click(); dressPlayer(); renderWardrobe(); renderProgress(); });
      grid.appendChild(b);
    }
  }
}

export function buildDesignPanel() {
  const tb = $('themeBtns'), ob = $('outfitBtns');
  THEMES.forEach((t, i) => { const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = t.label; b.addEventListener('click', () => { S.theme = i; applyDesign(); SFX.click(); }); tb.appendChild(b); });
  document.querySelectorAll('#qualityBtns .pbtn').forEach(b => b.addEventListener('click', () => { S.lite = b.dataset.lite === '1'; applyDesign(); SFX.click(); }));
  /* changer de fête reconstruit la ville (le décor fait partie de la géométrie) */
  FETES.forEach(f => { const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = f.label; b.addEventListener('click', () => { S.fete = f.id; applyFete(); applyDesign(); SFX.click(); loadCity(W.id); }); $('feteBtns').appendChild(b); });
  WEATHERS.forEach(w => { const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = w.label; b.addEventListener('click', () => { S.weather = w.id; applyDesign(); SFX.click(); }); $('weatherBtns').appendChild(b); });
  OUTFITS.forEach((o, i) => { const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = o.label; b.addEventListener('click', () => { S.outfit = i; applyDesign(); SFX.click(); }); ob.appendChild(b); });
}
