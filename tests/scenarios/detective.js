/* Exécuté DANS la page. Le détective est piloté au hasard au clavier (et posé régulièrement devant un véhicule) :
   il ne doit jamais se retrouver dans un mur, dans l'eau ni dans un véhicule. */
(async () => {
  const G = window.IsoMacro, out = [];
  const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code }));
  const codes = ['KeyW', 'KeyA', 'KeyS', 'KeyD'];
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, C = W.C, P = W.player; let inVeh = 0, inCol = 0, inWater = 0, dist = 0, stuck = 0, held = [], lx = P.x, ly = P.y, maxZ = 0, segMove = 0;
    for (let k = 0; k < 90 * 30; k++) {
      if (k % 40 === 0) { if (k && segMove < 0.05) stuck++; segMove = 0; held.forEach(c => key('keyup', c)); held = [codes[Math.floor(Math.random() * 4)]]; if (Math.random() < 0.5) held.push(codes[Math.floor(Math.random() * 4)]); if (Math.random() < 0.4) held.push('ShiftLeft'); held.forEach(c => key('keydown', c)); }
      G.step(1 / 30);
      if (G.S.dlg) G.closeDlgForTest();   /* un lieu à épreuves valide une étape en arrivant sur place : on referme, on continue à marcher */
      const d = Math.hypot(P.x - lx, P.y - ly); dist += d; segMove += d; lx = P.x; ly = P.y;
      for (const c of C.col) if (G.colDist(c, P.x, P.y) < 0.03) { inCol++; break; }
      if (C.blocked(P.x, P.y) || !C.inside(P.x, P.y)) inWater++;
      for (const v of W.vehicles) { const k = { cx: v.x, cy: v.y, hw: v.spec.half, hd: v.spec.two ? 0.1 : 0.21, c: Math.cos(v.yaw), s: Math.sin(v.yaw) }; if (G.colDist(k, P.x, P.y) < 0.0) { inVeh++; break; } }
      if (k % 200 === 100 && W.vehicles.length) { const v = W.vehicles[Math.floor(Math.random() * W.vehicles.length)]; const fx = Math.cos(v.yaw), fy = Math.sin(v.yaw); const tx = v.x + fx * 0.9, ty = v.y + fy * 0.9, clear = W.vehicles.every(o => G.colDist({ cx: o.x, cy: o.y, hw: o.spec.half, hd: o.spec.two ? 0.1 : 0.21, c: Math.cos(o.yaw), s: Math.sin(o.yaw) }, tx, ty) > 0.15);
        if (clear && G.NAV.free(tx, ty) && !C.blocked(tx, ty)) { P.x = v.x + fx * 0.9; P.y = v.y + fy * 0.9; lx = P.x; ly = P.y; } }
      maxZ = Math.max(maxZ, Math.abs(P.z));
      if (k % 900 === 0) await new Promise(r => setTimeout(r, 0));
    }
    held.forEach(c => key('keyup', c));
    out.push({ city: id, inVehicle: inVeh, dist: dist.toFixed(0), insideObstacle: inCol, inWater, blockedSegments: stuck, end: [P.x.toFixed(1), P.y.toFixed(1)] });
  }
  return out;
})()
