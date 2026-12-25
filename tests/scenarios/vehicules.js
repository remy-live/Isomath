/* Exécuté DANS la page. Un véhicule est arrêté pile sur le point où le joueur envoie le détective : le détective doit se mettre à l'abri, le laisser partir,
   puis arriver à son point sans que le joueur ait à retoucher l'écran, et sans tourner autour du véhicule.
   Les autres véhicules ne roulent pas : posé d'un coup au milieu d'eux, celui-ci bloquerait le carrefour, ce qui n'arrive jamais dans la circulation (quests-traffic.js). */
(async () => {
  const G = window.IsoMacro, W = G.W, out = [], run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }; G.setMode('story');
  for (const id of G.CITY_ORDER) {
    const p = G.prog(id); p.intro = true; G.loadCity(id, { quiet: true, snap: true }); if (!W.vehicles.length) continue;
    const issues = [], C = W.C; let n = 0, slow = 0, far = 0;
    for (const st of G.QUESTS[id].steps.filter(q => q.at)) {
      const t = G.toWorld(st.at); if (!C.roadAt(t[0], t[1])) continue;
      let hit = null;   /* un véhicule, et l'endroit de son trajet où il couvre le point */
      for (const v of W.vehicles) { const s0 = v.s; for (let s = 0; s < v.path.len && !hit; s += 0.1) { v.s = s; G.placeVehicle(v); if (G.colDist(G.vehicleBox(v), t[0], t[1]) < 0.06) hit = { v, s }; } v.s = s0; G.placeVehicle(v); if (hit) break; }
      if (!hit) continue;
      const P = W.player, spot = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4].flatMap(k => [0, 1, 2, 3, 4, 5, 6, 7].map(a => [t[0] + Math.cos(a * Math.PI / 4) * k * 0.5, t[1] + Math.sin(a * Math.PI / 4) * k * 0.5])).find(q => Math.hypot(q[0] - t[0], q[1] - t[1]) > 0.9 && G.NAV.free(q[0], q[1]) && !C.roadAt(q[0], q[1]) && G.NAV.path(q[0], q[1], t[0], t[1]));
      if (!spot) continue;
      const tous = W.vehicles; W.vehicles = [hit.v]; hit.v.s = hit.s; hit.v.cur = 0; G.placeVehicle(hit.v); Object.assign(P, { x: spot[0], y: spot[1], path: null, yield: null }); let there = false, walked = 0, sec = 0;
      G.walkTo(t[0], t[1], () => { there = true; });
      for (; sec < 30 && !there; sec += 1 / 30) { const x = P.x, y = P.y; hit.v.cur = sec < 1.5 ? 0 : hit.v.cur; if (sec < 1.5) { hit.v.s = hit.s; G.placeVehicle(hit.v); } run(1); walked += Math.hypot(P.x - x, P.y - y); if (G.S.dlg) G.closeDlgForTest(); }
      W.vehicles = tous; n++; slow = Math.max(slow, sec); far = Math.max(far, walked); const d = Math.hypot(P.x - t[0], P.y - t[1]);
      if (!there || d > 0.4) issues.push(`« ${st.title} » : pas arrivé en ${sec.toFixed(0)} s (à ${d.toFixed(2)})`); else if (walked > 9) issues.push(`« ${st.title} » : ${walked.toFixed(1)} carreaux parcourus, il tourne en rond`);
    }
    if (n) out.push({ city: id, issues, essais: n, lent: slow.toFixed(1), marche: far.toFixed(1) });
  }
  return out;
})()
