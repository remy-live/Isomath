/* Exécuté DANS la page. Vue derrière le détective : on avance et on tourne aux flèches ;
   la caméra doit rester derrière lui, jamais dans un bâtiment, et le détective doit rester à l'écran. */
(async () => {
  const G = window.IsoMacro, out = [];
  const key = (type, code) => window.dispatchEvent(new KeyboardEvent(type, { code }));
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.loadCity(id, { quiet: true, snap: true }); G.povReserve().sec = 3600; G.setPov(true);   /* une heure de réserve : la vue se gagne (game/reward.js) */
    const W = G.W, C = W.C, P = W.player; let dist = 0, lx = P.x, ly = P.y, camInWall = 0, offScreen = 0, bad = 0, held = [];
    for (let k = 0; k < 60 * 30; k++) {
      if (k % 45 === 0) { held.forEach(c => key('keyup', c)); held = ['ArrowUp']; const r = Math.random(); if (r < 0.3) held.push('ArrowLeft'); else if (r < 0.6) held.push('ArrowRight'); else if (r < 0.7) held = ['ArrowDown']; held.forEach(c => key('keydown', c)); }
      G.step(1 / 30);
      if (G.S.dlg) G.closeDlgForTest();   /* un lieu à épreuves valide une étape en arrivant sur place */
      dist += Math.hypot(P.x - lx, P.y - ly); lx = P.x; ly = P.y;
      const cam = G.povCamera(900, 600), e = cam.eye;
      if (!e.every(Number.isFinite) || !G.POV.on) { bad++; continue; }
      if (k > 30) {
        for (const c of C.col) if ((c.r ?? Math.min(c.hw, c.hd)) >= 0.28 && G.colDist(c, e[0], e[1]) < 0 && e[2] < 1.2) { camInWall++; break; }
        const p = cam.proj(P.x, P.y, P.z + 0.3);
        if (p.behind || p.x < 0 || p.x > 900 || p.y < 0 || p.y > 600) offScreen++;
      }
      if (k % 600 === 0) await new Promise(r => setTimeout(r, 0));
    }
    held.forEach(c => key('keyup', c)); G.setPov(false);
    out.push({ city: id, dist: dist.toFixed(0), camInWall, offScreen, bad });
  }
  return out;
})()
