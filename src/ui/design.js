/* Panneau Design : ambiance, tenue, inclinaison. */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { OUTFITS } from '../game/characters.js';
import { SAVE, saveGame } from '../game/save.js';
import { S } from '../game/state.js';
import { THEMES } from '../game/themes.js';
import { W } from '../game/world.js';
import { GLR } from '../render/gl.js';
import { buildShadows } from '../render/shadows.js';

export function applyDesign() {
  const T = THEMES[S.theme]; S.mode = T.mode;
  if (W.player) W.player.look = OUTFITS[S.outfit].look;
  if (W.C && W.shadowSun !== T.sun) { GLR.free(W.shadow); W.shadow = GLR.shadowMesh(buildShadows(W.C, T.sun)); W.shadowSun = T.sun; }
  document.querySelectorAll('#themeBtns .pbtn').forEach((b, i) => b.classList.toggle('blue', i === S.theme));
  document.querySelectorAll('#outfitBtns .pbtn').forEach((b, i) => b.classList.toggle('blue', i === S.outfit));
  document.body.classList.toggle('dark', !!T.night);
  GLR.setLite(S.lite);
  document.querySelectorAll('#qualityBtns .pbtn').forEach(b => b.classList.toggle('blue', (b.dataset.lite === '1') === !!S.lite));
  SAVE.design = { theme: S.theme, outfit: S.outfit, lite: !!S.lite }; saveGame();
}

export function buildDesignPanel() {
  const tb = $('themeBtns'), ob = $('outfitBtns');
  THEMES.forEach((t, i) => { const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = t.label; b.addEventListener('click', () => { S.theme = i; applyDesign(); SFX.click(); }); tb.appendChild(b); });
  document.querySelectorAll('#qualityBtns .pbtn').forEach(b => b.addEventListener('click', () => { S.lite = b.dataset.lite === '1'; applyDesign(); SFX.click(); }));
  OUTFITS.forEach((o, i) => { const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = o.label; b.addEventListener('click', () => { S.outfit = i; applyDesign(); SFX.click(); }); ob.appendChild(b); });
}
