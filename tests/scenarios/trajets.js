/* Exécuté DANS la page. Ce qu'on découvre se voit : à chaque étape, la caméra trouve d'où montrer le point. Un clic mène toujours quelque part : dans chaque ville, le détective va d'objet en objet (ou de bâtiment en bâtiment) au milieu des passants,
   des témoins et des voitures, et arrive à chaque fois. Et chaque témoin se tient pile au point de l'énigme quand ce point est libre. */
(async () => {
  const G = window.IsoMacro, out = [];
  localStorage.clear(); G.setMode('story');
  for (const [id, floor] of G.CITY_ORDER.flatMap(c => G.floorsOf(G.CITY_DEFS[c]).map(f => [c, f]))) {   /* un immeuble : étage par étage */
    G.loadCity(id, { quiet: true, snap: true, floor });
    const P = G.W.player, C = G.W.C, issues = []; let trips = 0;
    G.QUESTS[id].steps.forEach((st, i) => {
      const w = st.who && G.W.npcs.find(n => n.id === st.who.id); if (!w) return;
      const [x, y] = G.toWorld(st.at), d = Math.hypot(w.x - x, w.y - y);
      if (d > 0.02 && /t'attend|se cache|me cache|(ramène|rapporte|apporte)-l[ea] /i.test(st.clue) && !/près/.test(st.clue)) issues.push(`étape ${i + 1} : ${w.name} est à côté du point, l'énoncé doit dire « tout près de »`);
      { const v = G.clearView(w.x, w.y, C.zAt(w.x, w.y), { yaw: G.S.tYaw, pitch: G.S.tPitch }); if (v.seen < 0.8) issues.push(`étape ${i + 1} : ${w.name} reste caché (${Math.round(v.seen * 100)} % visible)`); }
      if (d > 0.02 && G.NAV.free(x, y) && !C.roadAt(x, y) && !G.W.npcs.some(n => n !== w && Math.hypot(n.x - x, n.y - y) < 0.3)) issues.push(`étape ${i + 1} : ${w.name} est à ${d.toFixed(2)} carreau du point`);
    });
    const goals = C.hazards.length ? [] : C.gadgets.length ? C.gadgets.filter(g => !g.plate) : C.pois.filter(p => p.name).slice(0, 8);   /* un lieu à pièges ramène le détective en arrière : lieux.js s'en occupe */
    for (const g of goals) {
      if (!G.NAV.path(P.x, P.y, g.x, g.y)) continue;
      let done = false; trips++; G.walkTo(g.x, g.y, () => { done = true; });
      for (let k = 0; k < 1500 && P.path; k++) G.step(1 / 30);
      if (!done) issues.push(`vers ${g.name} : bloqué en (${P.x.toFixed(2)} ; ${P.y.toFixed(2)})`);
      P.path = null; if (G.S.dlg) G.closeDlgForTest();
    }
    /* le décor du ciel ne disparaît pas d'un coup : il ne change de bord qu'une fois devenu minuscule, et n'est pas découpé au bord de la ville */
    for (const o of (G.W.fauna?.sky || []).filter(s => s.kind !== 'butterfly')) {
      o.x = 18; o.y = 9; o.yaw = 0; let near = 1, x = o.x, y = o.y, back = 0;
      for (let k = 0; k < 2400 && !back; k++) { G.updateFauna(1 / 30); if (Math.hypot(o.x - x, o.y - y) > 1) { back = 1; if (near > 0.05 || o.near > 0.05) issues.push(`${o.kind} disparaît d'un coup (taille ${near.toFixed(2)} puis ${o.near.toFixed(2)})`); } near = o.near; x = o.x; y = o.y; }
      if (!back) issues.push(`${o.kind} ne revient jamais`);
    }
    out.push({ city: floor ? `${id} ${floor}` : id, trips, issues });
  }
  return out;
})()
