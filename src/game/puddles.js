/* Flaques : quand il pleut, des flaques apparaissent sur le sol de la ville (toujours aux mêmes endroits pour une ville donnée).
   Rien dans une maison ni dans une ville en terrasses. */
import { mulberry32 } from '../core/util.js';
import { NAV } from './nav.js';
import { S } from './state.js';
import { W } from './world.js';
import { pushDisc } from '../render/actors.js';

const PUD = { city: '', list: [] };

function build(C) {
  const rnd = mulberry32(C.id.length * 977 + 13), [x0, y0, size] = C.view, out = [];
  for (let t = 0; t < 4000 && out.length < 26; t++) {
    const x = x0 + rnd() * size, y = y0 + rnd() * size, r = 0.16 + rnd() * 0.2;
    if (!C.inside(x, y) || !NAV.free(x, y) || Math.abs(C.zAt(x, y)) > 0.01 || out.some(p => Math.hypot(p.x - x, p.y - y) < 1.1)) continue;
    out.push({ x, y, rx: r, ry: r * (0.55 + rnd() * 0.3), yaw: rnd() * 3.14 });
  }
  return out;
}

export function pushPuddles(I) {
  const C = W.C;
  if ((S.weather !== 'pluie' && S.weather !== 'orage') || C.indoor || C.terraced) return;
  if (PUD.city !== W.id) { PUD.city = W.id; PUD.list = build(C); }
  for (const p of PUD.list) { pushDisc(I, p.x, p.y, 0.006, p.rx, p.ry, p.yaw, [0.3, 0.42, 0.6, 0.42]); pushDisc(I, p.x + 0.03, p.y + 0.02, 0.008, p.rx * 0.55, p.ry * 0.5, p.yaw, [0.75, 0.86, 0.98, 0.35]); }
}
