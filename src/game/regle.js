/* La règle : on touche deux points, elle donne leur distance (dessinée par render/overlay.js, dite par la bulle). */
import { fmtFr } from '../core/util.js';
import { SFX } from './audio.js';
import { fmtPt } from './coords.js';
import { fingers, S } from './state.js';
import { syncToggles } from '../ui/hud.js';

export function toggleRuler() { S.ruler = !S.ruler; clearRuler(); syncToggles(); SFX.click(); }
export function clearRuler() { S.rulerA = S.rulerB = null; }
export function rulerText() {
  const A = S.rulerA, B = S.rulerB; if (!A) return `Règle : ${fingers() ? 'touche' : 'clique'} un premier point, puis un second.`;
  if (!B) return `Premier point : ${fmtPt(A.x, A.y)}. Et le second ?`;
  const dx = Math.abs(B.x - A.x) * 100, dy = Math.abs(B.y - A.y) * 100, d = Math.hypot(dx, dy);
  return `De ${fmtPt(A.x, A.y)} à ${fmtPt(B.x, B.y)} : ${fmtFr(d, d % 1 < 0.05 ? 0 : 1)} m, soit ${fmtFr(d / 100, d % 100 < 0.5 ? 0 : 2)} carreaux.`;
}
