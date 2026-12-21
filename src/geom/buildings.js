/* Bâtiments : boutiques à devanture (thèmes) et maisons. */
import { adjustHex } from '../core/util.js';
import { makeGroupPart, makeLocalBuilder } from './primitives.js';

export const SHOP_THEMES = {
  bakery:   { wall:'#fdf1d8', roof:'#c8614a', wood:'#7c2d12', sign:'#b91c1c', signBar:'#fef08a', awA:'#d13448', awB:'#ffffff', interior:'#78350f', shutter:'#9a3412', prop:'bakery' },
  florist:  { wall:'#f4f7f1', roof:'#5a8f85', wood:'#14532d', sign:'#15803d', signBar:'#bbf7d0', awA:'#15803d', awB:'#fefce8', interior:'#1e3a2f', shutter:'#166534', prop:'florist' },
  bookshop: { wall:'#f5efe2', roof:'#3d5166', wood:'#1e3a5f', sign:'#1e3a8a', signBar:'#fde68a', awA:'#1e3a8a', awB:'#f8fafc', interior:'#451a03', shutter:'#334155', prop:'books' },
  cafe:     { wall:'#f8efe0', roof:'#4d6478', wood:'#451a03', sign:'#92400e', signBar:'#fef3c7', awA:'#b91c1c', awB:'#1c2127', interior:'#431407', shutter:'#475569', prop:'cafe' },
  grocery:  { wall:'#faf5e8', roof:'#b86852', wood:'#166534', sign:'#ea580c', signBar:'#fef08a', awA:'#16a34a', awB:'#f8fafc', interior:'#365314', shutter:'#b45309', prop:'fruits' },
  icecream: { wall:'#fff1f2', roof:'#38bdf8', wood:'#be185d', sign:'#db2777', signBar:'#fef08a', awA:'#ec4899', awB:'#ffffff', interior:'#831843', shutter:'#38bdf8', prop:'icecream' },
  surf:     { wall:'#f0f9ff', roof:'#0f766e', wood:'#0e7490', sign:'#0284c7', signBar:'#fef08a', awA:'#06b6d4', awB:'#ffffff', interior:'#164e63', shutter:'#0891b2', prop:'surf' },
  pharmacy: { wall:'#f8fafc', roof:'#475569', wood:'#065f46', sign:'#059669', signBar:'#d1fae5', awA:'#10b981', awB:'#ffffff', interior:'#064e3b', shutter:'#0f766e', prop:'pharmacy' },
  boutique: { wall:'#fdf2f8', roof:'#5e548e', wood:'#581c87', sign:'#7c3aed', signBar:'#fde68a', awA:'#7c3aed', awB:'#fdf2f8', interior:'#3b0764', shutter:'#6d28d9', prop:'boutique' },
  tavern:   { wall:'#fef3c7', roof:'#9a3412', wood:'#451a03', sign:'#78350f', signBar:'#fbbf24', awA:'#92400e', awB:'#fef3c7', interior:'#292524', shutter:'#78350f', prop:'tavern' }
};

export function makeShopBuilding(cx, cy, z0, w, d, ang, themeKey, opts = {}) {
  const th = SHOP_THEMES[themeKey] || SHOP_THEMES.bakery;
  const floors = opts.floors ?? 2;
  const wallH = floors === 1 ? 0.86 : 1.38;
  const roofKind = opts.roofKind || 'gable';
  const b = makeLocalBuilder(cx, cy, z0, ang), chimneys = [];
  const x0 = -w * 0.5, y0 = -d * 0.5, yf = d * 0.5;

  b.box(x0 - 0.04, y0, 0, w + 0.08, d, 0.09, '#d6d3d1', '#cbd5e1');
  b.box(x0 - 0.06, yf, 0, w + 0.12, 0.44, 0.045, '#e7e5e4', '#f1f5f9', { includeBottom: true });

  b.box(x0, y0, 0.09, w, d, 0.56, th.wall, th.wall);
  if (floors >= 2) {
    b.box(x0 - 0.03, y0 - 0.03, 0.65, w + 0.06, d + 0.06, 0.048, '#e7e5e4', '#d6d3d1', { includeBottom: true });
    b.box(x0, y0, 0.698, w, d, wallH - 0.698, th.wall, th.roof);
  } else {
    b.box(x0 - 0.02, y0 - 0.02, 0.65, w + 0.04, d + 0.04, wallH - 0.65, th.wall, th.roof);
  }

  const fw = w * 0.88, fx0 = -fw * 0.5;
  /* devanture et porte posées sur la dalle du trottoir (dessus à 0,045) */
  b.box(fx0 - 0.025, yf + 0.005, 0.045, fw + 0.05, 0.048, 0.575, th.wood, th.wood, { includeBottom: true });
  const winW = fw * 0.62, doorW = fw * 0.28;
  const winX = fx0 + 0.02, doorX = fx0 + fw - doorW - 0.02;
  b.box(winX, yf + 0.034, 0.16, winW, 0.022, 0.31, th.interior, th.interior, { includeBottom: true });

  /* l'intérieur vu par la vitrine : une étagère garnie au fond, et le commerçant derrière son comptoir */
  b.box(winX + 0.02, yf + 0.04, 0.325, winW - 0.04, 0.02, 0.012, th.wood, th.wood, { includeBottom: true });
  for (let i = 0; i < 4; i++) b.box(winX + 0.04 + i * (winW - 0.1) / 4, yf + 0.04, 0.337, 0.06, 0.02, 0.07, ['#fde68a', '#fca5a5', '#93c5fd', '#86efac'][(i + Math.round(cx * 3 + cy)) % 4 < 0 ? 0 : Math.abs(i + Math.round(cx * 3 + cy)) % 4], '#ffffff', { includeBottom: true });
  if (winW > 0.42) {
    const kx = winX + winW - 0.1;
    b.box(kx - 0.02, yf + 0.047, 0.16, 0.12, 0.022, 0.07, th.wood, th.wood, { includeBottom: true });           /* comptoir */
    b.box(kx, yf + 0.045, 0.23, 0.08, 0.02, 0.1, '#f8fafc', '#f8fafc', { includeBottom: true });                 /* buste */
    b.box(kx + 0.015, yf + 0.045, 0.33, 0.05, 0.022, 0.055, '#f6d5b0', '#4a3222', { includeBottom: true });       /* tête */
  }
  const dispCols = th.prop === 'bakery' ? ['#f59e0b','#d97706','#fde68a'] :
                   th.prop === 'florist' ? ['#ec4899','#facc15','#22c55e'] :
                   th.prop === 'books' ? ['#3b82f6','#ef4444','#10b981'] :
                   th.prop === 'icecream' ? ['#f472b6','#fde047','#38bdf8'] :
                   ['#f59e0b','#ef4444','#38bdf8'];
  for (let i = 0; i < 3; i++) {
    b.box(winX + 0.05 + i * (winW - 0.14) / 3, yf + 0.045, 0.18, 0.10, 0.022, 0.11, dispCols[i], dispCols[i], { includeBottom: true });
  }
  b.box(winX - 0.006, yf + 0.058, 0.16, winW + 0.012, 0.012, 0.32, '#bae6fd', '#e0f2fe', { alpha: 0.55, includeBottom: true });
  b.box(winX - 0.01, yf + 0.042, 0.07, winW + 0.02, 0.032, 0.09, adjustHex(th.wood, 1.15), th.wood, { includeBottom: true });
  b.box(doorX, yf + 0.038, 0.045, doorW, 0.030, 0.445, th.wood, th.wood, { includeBottom: true });
  b.box(doorX + 0.03, yf + 0.062, 0.21, doorW - 0.06, 0.012, 0.22, '#fef08a', '#bae6fd', { alpha: 0.72, includeBottom: true });
  b.box(doorX + 0.025, yf + 0.072, 0.22, 0.024, 0.02, 0.05, '#d4af37', '#fef08a', { includeBottom: true });
  b.box(fx0 - 0.04, yf + 0.040, 0.52, fw + 0.08, 0.048, 0.125, th.sign, adjustHex(th.sign, 0.85), { includeBottom: true });
  b.box(fx0 - 0.01, yf + 0.082, 0.555, fw + 0.02, 0.016, 0.045, th.signBar, th.signBar, { includeBottom: true });
  b.box(x0 + w - 0.02, yf + 0.06, 0.58, 0.02, 0.22, 0.02, '#1e293b', '#1e293b', { includeBottom: true });
  if (th.prop === 'pharmacy') {
    b.box(x0 + w - 0.025, yf + 0.16, 0.56, 0.03, 0.18, 0.06, '#10b981', '#34d399', { includeBottom: true });
    b.box(x0 + w - 0.025, yf + 0.22, 0.50, 0.03, 0.06, 0.18, '#10b981', '#34d399', { includeBottom: true });
  } else {
    b.box(x0 + w - 0.025, yf + 0.16, 0.48, 0.028, 0.18, 0.16, th.sign, th.signBar, { includeBottom: true });
  }
  b.awningStriped(fx0 - 0.03, yf + 0.048, 0.52, fw + 0.06, 0.30, 0.12, 6, th.awA, th.awB);

  if (th.prop === 'fruits' || th.prop === 'bakery') {
    b.box(winX + 0.04, yf + 0.14, 0.045, 0.48, 0.22, 0.14, '#92400e', '#b45309', { includeBottom: true });
    const fc = th.prop === 'fruits' ? ['#f97316','#22c55e','#ef4444'] : ['#eab308','#d97706','#facc15'];
    for (let i = 0; i < 3; i++) b.box(winX + 0.06 + i * 0.15, yf + 0.16, 0.185, 0.12, 0.16, 0.06, fc[i], fc[i], { includeBottom: true });
  } else if (th.prop === 'florist') {
    b.box(winX, yf + 0.15, 0.045, 0.56, 0.22, 0.11, '#b45309', '#57534e', { includeBottom: true });
    ['#ec4899','#facc15','#8b5cf6','#ef4444'].forEach((c, i) => {
      b.dome(winX + 0.08 + i * 0.13, yf + 0.26, 0.155, 0.065, 0.065, 0.095, 7, 3, c, { closeBottom: true });
    });
  } else if (th.prop === 'books') {
    b.box(winX + 0.04, yf + 0.15, 0.045, 0.44, 0.20, 0.15, '#78350f', '#92400e', { includeBottom: true });
    ['#1d4ed8','#dc2626','#eab308','#15803d'].forEach((c, i) => {
      b.box(winX + 0.07 + i * 0.095, yf + 0.18, 0.195, 0.065, 0.14, 0.06, c, c, { includeBottom: true });
    });
  } else if (th.prop === 'icecream') {
    b.cyl(fx0 - 0.08, yf + 0.26, 0.045, 0.08, 0.05, 8, '#cbd5e1', '#94a3b8');
    b.cone(fx0 - 0.08, yf + 0.26, 0.095, 0.09, 0.28, 8, '#d97706', { closeBottom: true });
    b.dome(fx0 - 0.08, yf + 0.26, 0.36, 0.10, 0.10, 0.11, 8, 4, '#f472b6', { closeBottom: true });
    b.dome(fx0 - 0.08, yf + 0.26, 0.44, 0.075, 0.075, 0.08, 8, 3, '#fef08a', { closeBottom: true });
  } else if (th.prop === 'surf') {
    ['#06b6d4','#f97316','#facc15'].forEach((c, i) => {
      b.box(winX + 0.06 + i * 0.14, yf + 0.18, 0.045, 0.09, 0.035, 0.48, c, '#ffffff', { includeBottom: true });
    });
  } else if (th.prop === 'cafe' || th.prop === 'tavern') {
    b.cyl(winX + 0.18, yf + 0.28, 0.045, 0.025, 0.19, 6, '#1e293b', '#334155');
    b.cyl(winX + 0.18, yf + 0.28, 0.235, 0.13, 0.025, 10, '#f8fafc', '#ffffff');
    b.box(winX + 0.02, yf + 0.22, 0.045, 0.10, 0.10, 0.13, '#92400e', '#b45309');
    b.box(winX + 0.28, yf + 0.22, 0.045, 0.10, 0.10, 0.13, '#92400e', '#b45309');
  }

  if (floors >= 2) {
    if (w >= 1.45) {
      b.frontBalcony(0, yf, 0.698, Math.min(w * 0.56, 0.88), 0.22, th.shutter);
      if (w >= 1.75) {
        b.frontWin(-w * 0.33, yf, 0.82, 0.22, 0.26, th.shutter, false);
        b.frontWin( w * 0.33, yf, 0.82, 0.22, 0.26, th.shutter, false);
      }
    } else {
      b.frontWin(0, yf, 0.82, 0.28, 0.28, th.shutter, true);
    }
  }

  /* côtés et arrière : des fenêtres à l'étage, une petite au rez-de-chaussée */
  for (const s of [-1, 1]) {
    if (floors >= 2) b.sideWin(s * w * 0.5, s, d * 0.08, 0.84, 0.2, 0.26);
    b.sideWin(s * w * 0.5, s, -d * 0.2, 0.24, 0.18, 0.2);
  }
  if (floors >= 2) { b.backWin(-w * 0.24, y0, 0.84, 0.2, 0.26); b.backWin(w * 0.24, y0, 0.84, 0.2, 0.26); }

  let chZ = wallH + 0.28;
  if (roofKind === 'mansard') {
    const ins = 0.14, z1 = wallH + 0.36;
    b.pushPoly([
      { verts: [[x0,y0,wallH],[x0+w,y0,wallH],[x0+w-ins,y0+ins,z1],[x0+ins,y0+ins,z1]], color: '#64748b' },
      { verts: [[x0+w,y0,wallH],[x0+w,y0+d,wallH],[x0+w-ins,y0+d-ins,z1],[x0+w-ins,y0+ins,z1]], color: '#475569' },
      { verts: [[x0+w,y0+d,wallH],[x0,y0+d,wallH],[x0+ins,y0+d-ins,z1],[x0+w-ins,y0+d-ins,z1]], color: '#64748b' },
      { verts: [[x0,y0+d,wallH],[x0,y0,wallH],[x0+ins,y0+ins,z1],[x0+ins,y0+d-ins,z1]], color: '#475569' },
      { verts: [[x0+ins,y0+ins,z1],[x0+w-ins,y0+ins,z1],[x0+w-ins,y0+d-ins,z1],[x0+ins,y0+d-ins,z1]], color: '#94a3b8' }
    ], { center: [0, 0, (wallH + z1) * 0.5] });
    chZ = z1 + 0.26;
    b.box(-w * 0.28, -d * 0.18, z1 - 0.02, 0.18, 0.18, 0.28, '#c87158', '#a8a29e');
    b.cyl(-w * 0.28 + 0.09, -d * 0.18 + 0.09, z1 + 0.26, 0.05, 0.06, 6, '#b45309', '#334155');
  } else if (roofKind === 'flat') {
    b.box(x0 - 0.02, y0 - 0.02, wallH, w + 0.04, 0.06, 0.10, '#e7e5e4', '#f5f5f4');
    b.box(x0 - 0.02, y0 + d - 0.04, wallH, w + 0.04, 0.06, 0.10, '#e7e5e4', '#f5f5f4');
    b.box(x0 - 0.02, y0 + 0.04, wallH, 0.06, d - 0.08, 0.10, '#e7e5e4', '#f5f5f4');
    b.box(x0 + w - 0.04, y0 + 0.04, wallH, 0.06, d - 0.08, 0.10, '#e7e5e4', '#f5f5f4');
    b.box(-w * 0.26, -d * 0.18, wallH, 0.18, 0.18, 0.28, '#c87158', '#a8a29e');
  } else {
    const rTop = b.gable(x0, y0, wallH, w, d, 0.44, 0.08, 0.05, th.roof, th.wall);
    const cxL = -w * 0.28, cyL = -d * 0.22;
    const rz = rTop(cyL);
    b.box(cxL, cyL, rz - 0.08, 0.18, 0.18, 0.34, '#c87158', '#a8a29e');
    b.cyl(cxL + 0.09, cyL + 0.09, rz + 0.26, 0.05, 0.06, 6, '#b45309', '#334155');
    chZ = rz + 0.33;
  }
  if (opts.smoke !== false) {
    const sp = b.T(-w * 0.19, -d * 0.13, chZ);
    chimneys.push({ x: sp[0], y: sp[1], z: sp[2] });
  }
  const g = makeGroupPart(b.parts, { tag: 'shop_' + themeKey });
  g.chimneys = chimneys;
  return g;
}

export function makeClassicHouse(cx, cy, w, d, wallH, roofKind, roofCol, wallCol, shutterCol, ang = 0) {
  const b = makeLocalBuilder(cx, cy, 0, ang), chimneys = [];
  const x0 = -w * 0.5, y0 = -d * 0.5;
  b.box(x0 - 0.03, y0 - 0.03, 0, w + 0.06, d + 0.06, 0.14, '#cbd5e1', '#e2e8f0');
  b.box(x0, y0, 0.14, w, d, 0.54, wallCol, wallCol);
  b.box(x0 - 0.025, y0 - 0.025, 0.68, w + 0.05, d + 0.05, 0.045, '#e7e5e4', '#d6d3d1');
  b.box(x0, y0, 0.725, w, d, wallH - 0.725, wallCol, roofCol);
  b.frontBalcony(0, y0 + d, 0.725, Math.min(w * 0.62, 0.88), 0.20, shutterCol);
  b.frontWin(-w * 0.26, y0 + d, 0.26, 0.22, 0.26, shutterCol, true);
  b.box(w * 0.12, y0 + d + 0.008, 0.14, 0.22, 0.02, 0.42, '#78350f', '#92400e');
  /* encadrement de la porte, poignée, perron de deux marches (la plus haute au niveau du seuil) ; fenêtres sur les côtés et à l'arrière */
  b.box(w * 0.12 - 0.02, y0 + d + 0.004, 0.14, 0.26, 0.016, 0.45, '#e7e5e4', '#f5f5f4');
  b.box(w * 0.12 + 0.17, y0 + d + 0.028, 0.33, 0.022, 0.014, 0.022, '#d4af37', '#d4af37', { includeBottom: true });
  b.box(w * 0.12 - 0.03, y0 + d + 0.03, 0, 0.28, 0.08, 0.14, '#d6d3d1', '#e7e5e4');
  b.box(w * 0.12 - 0.03, y0 + d + 0.11, 0, 0.28, 0.07, 0.07, '#cbd5e1', '#e2e8f0');
  for (const s of [-1, 1]) { b.sideWin(s * w * 0.5, s, 0, 0.26, 0.2, 0.26); if (wallH > 1.1) b.sideWin(s * w * 0.5, s, 0, 0.8, 0.2, Math.min(0.24, wallH - 0.88)); }
  b.backWin(0, y0, 0.26, 0.24, 0.26); if (wallH > 1.1) b.backWin(0, y0, 0.8, 0.24, Math.min(0.24, wallH - 0.88));
  if (roofKind === 'gable') {
    const rt = b.gable(x0, y0, wallH, w, d, 0.44, 0.08, 0.05, roofCol, wallCol);
    const rz = rt(-d * 0.22);
    b.box(-w * 0.26, -d * 0.22, rz - 0.08, 0.16, 0.16, 0.34, '#c87158', '#a8a29e');
    const sp = b.T(-w * 0.18, -d * 0.14, rz + 0.28);
    chimneys.push({ x: sp[0], y: sp[1], z: sp[2] });
  } else {
    const ins = 0.14, z1 = wallH + 0.34;
    b.pushPoly([
      { verts: [[x0,y0,wallH],[x0+w,y0,wallH],[x0+w-ins,y0+ins,z1],[x0+ins,y0+ins,z1]], color: adjustHex(roofCol, 1.04) },
      { verts: [[x0+w,y0,wallH],[x0+w,y0+d,wallH],[x0+w-ins,y0+d-ins,z1],[x0+w-ins,y0+ins,z1]], color: adjustHex(roofCol, 0.86) },
      { verts: [[x0+w,y0+d,wallH],[x0,y0+d,wallH],[x0+ins,y0+d-ins,z1],[x0+w-ins,y0+d-ins,z1]], color: roofCol },
      { verts: [[x0,y0+d,wallH],[x0,y0,wallH],[x0+ins,y0+ins,z1],[x0+ins,y0+d-ins,z1]], color: adjustHex(roofCol, 0.88) },
      { verts: [[x0+ins,y0+ins,z1],[x0+w-ins,y0+ins,z1],[x0+w-ins,y0+d-ins,z1],[x0+ins,y0+d-ins,z1]], color: adjustHex(roofCol, 1.12) }
    ], { center: [0, 0, (wallH + z1) * 0.5] });
    b.box(-w * 0.25, -d * 0.18, z1 - 0.02, 0.16, 0.16, 0.26, '#c87158', '#a8a29e');
    const sp = b.T(-w * 0.17, -d * 0.10, z1 + 0.25);
    chimneys.push({ x: sp[0], y: sp[1], z: sp[2] });
  }
  const g = makeGroupPart(b.parts);
  g.chimneys = chimneys;
  return g;
}
