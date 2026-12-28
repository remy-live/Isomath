/* Exécuté DANS la page (window.IsoMacro). Pour chaque ville :
   1) chaque étape d'enquête est atteignable, son témoin bien placé, et elle se résout ;
   2) 150 s de simulation : circulation, priorité aux piétons, passants qui ne traversent rien. */
(async () => {
  const G = window.IsoMacro, out = [];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  for (const id of G.CITY_ORDER) {
    localStorage.clear();
    G.loadCity(id, { quiet: true, snap: true });
    for (const g of G.W.C.gates) if (g.etape === undefined) g.open = true;   /* une porte à étape (game/serrures.js) s'ouvre toute seule en jouant */   /* les grilles d'un lieu s'ouvrent par ses manipulations (vérifiées dans lieux.js) : ici, on vérifie l'enquête, grilles ouvertes */
    G.NAV.build(G.W.C);
    const W = G.W, C = W.C, q = G.QUESTS[id], rep = { city: id, tris: Math.round(W.mesh.tris), cols: C.col.length, walkers: W.walkers.length, wander: C.wander.length, issues: [] };
    // 1. quest targets reachable & standable (étage par étage dans un immeuble)
    for (const f of G.floorsOf(G.CITY_DEFS[id])) { G.goFloor(f, false); q.steps.forEach((st, i) => {
      if (!G.onFloor(st)) return; const C = W.C; if (C.gates.some(g => g.etape !== undefined)) { G.prog(id).step = i; G.step(1 / 30); }   /* l'étape i n'a que les portes ouvertes par les précédentes */
      const t = [st.at[0] + C.math.ox, st.at[1] + C.math.oy], r = st.r || 0.55;
      let best = 1e9; for (let a = 0; a < 24; a++) for (const rr of [0, r * 0.4, r * 0.8]) { const x = t[0] + Math.cos(a / 24 * 6.283) * rr, y = t[1] + Math.sin(a / 24 * 6.283) * rr; if (G.NAV.free(x, y)) best = Math.min(best, rr); }
      if (best > r) rep.issues.push(`step ${i}: aucune case libre à moins de r de la cible`);
      const p = G.NAV.path(C.spawn.x, C.spawn.y, t[0], t[1]);
      if (!p) rep.issues.push(`step ${i}: pas de chemin`);
      else { const e = p[p.length - 1], d = Math.hypot(e[0] - t[0], e[1] - t[1]); if (d > r) rep.issues.push(`step ${i}: chemin finit à ${d.toFixed(2)} de la cible (r=${r})`); }
      if (st.who) { const n = W.npcs.find(k => k.id === st.who.id); const d = Math.hypot(n.x - t[0], n.y - t[1]); if (d > Math.max(1.6, r + 0.2)) rep.issues.push(`step ${i}: témoin à ${d.toFixed(2)}`); if (!G.NAV.free(n.x, n.y)) rep.issues.push(`step ${i}: témoin dans un obstacle`); }
    }); }
    G.prog(id).step = 0; G.goFloor(0, false); G.step(1 / 30);
    // 2. simulation 150 s
    const s0 = W.vehicles.map(v => v.s), prog = W.vehicles.map(() => 0), maxStop = W.vehicles.map(() => 0), stopT = W.vehicles.map(() => 0);
    let hits = 0, inCol = 0, inWater = 0, walkMoved = W.walkers.map(() => 0), vv = 0;
    const last = W.walkers.map(w => [w.x, w.y]);
    for (let k = 0; k < 150 * 30; k++) {
      const before = W.vehicles.map(v => v.s);
      G.step(1 / 30);
      W.vehicles.forEach((v, i) => { let d = v.s - before[i]; if (d < 0) d += v.path.len; prog[i] += d; if (d < 0.002) { stopT[i] += 1 / 30; maxStop[i] = Math.max(maxStop[i], stopT[i]); } else stopT[i] = 0; });
      if (k % 3 === 0) {
        for (const w of W.walkers) {
          for (const v of W.vehicles) if (Math.hypot(w.x - v.x, w.y - v.y) < 0.2) hits++;
          for (const c of C.col) if (G.colDist(c, w.x, w.y) < -0.03) { inCol++; break; }
          if (C.blocked(w.x, w.y)) inWater++;
        }
        for (let a = 0; a < W.vehicles.length; a++) for (let b = a + 1; b < W.vehicles.length; b++) { const A = W.vehicles[a], B = W.vehicles[b]; if (Math.hypot(A.x - B.x, A.y - B.y) < 0.3) vv++; }
      }
      W.walkers.forEach((w, i) => { walkMoved[i] += Math.hypot(w.x - last[i][0], w.y - last[i][1]); last[i] = [w.x, w.y]; });
      if (k % 900 === 0) await sleep(0);
    }
    rep.vehMinProg = W.vehicles.length ? Math.min(...prog).toFixed(1) : '-'; rep.vehMaxStop = W.vehicles.length ? Math.max(...maxStop).toFixed(1) : '-';
    rep.pedCarHits = hits; rep.carCarOverlap = vv; rep.walkerInObstacle = inCol; rep.walkerInWater = inWater; rep.walkMin = Math.min(...walkMoved).toFixed(1);
    // 3. play the quest
    for (let i = 0; i < q.steps.length; i++) {
      G.step(1 / 30); G.goFloor((q.steps[i].deliver ? G.spotsAt(q.steps[i]) : q.steps[i]).floor ?? 0, false);
      const st = q.steps[i], t = [st.at[0] + C.math.ox, st.at[1] + C.math.oy], P = W.player;
      // wrong try first on step 0
      if (st.deliver) {   /* livraison : prendre le bon animal puis le donner au témoin */
        G.step(1 / 30); const a0 = G.toWorld(st.deliver.spots[0]); P.x = a0[0]; P.y = a0[1]; P.path = null; G.doAction(); if (G.goFloor(st.floor ?? 0, false)) G.step(1 / 30);   /* l'animal prend l'ascenseur avec nous */
        const n = W.npcs.find(k => k.id === st.who.id); W.player.x = n.x + 0.3; W.player.y = n.y; G.doAction();
      } else { const p = G.NAV.path(P.x, P.y, t[0], t[1]); const e = p[p.length - 1]; P.x = e[0]; P.y = e[1]; P.path = null; G.doAction();
        for (let k = 0; k < 480 && !G.S.dlg && !document.getElementById('livresModal').classList.contains('show') && G.prog(id).step === i; k++) G.step(1 / 30);   /* le détective rejoint d'abord le témoin sur son trottoir, et laisse passer les véhicules */
        const wn = st.who && W.npcs.find(q => q.id === st.who.id); if (G.S.dlg && wn && !wn.cat && Math.hypot(wn.x - P.x, wn.y - P.y) > 1.15) rep.issues.push(`step ${i}: témoin interrogé de loin`); }
      if (!G.S.dlg && !document.getElementById('livresModal').classList.contains('show') && G.prog(id).step === i) { rep.issues.push(`step ${i}: rien ne se passe à la bonne place (d=${Math.hypot(P.x - t[0], P.y - t[1]).toFixed(2)})`); break; }
      if (document.getElementById('livresModal').classList.contains('show')) G.resoudreEnigme();   /* une étape à énigme */
      let guard = 0;
      while (G.S.dlg && guard++ < 10) {
        /* la question de l'étape reçoit sa bonne réponse */
        const pg = G.S.dlg.pages[G.S.dlg.i], good = pg.quiz && [...document.querySelectorAll('#dlgOpts .dlg-opt')][pg.quiz.ok]; if (good) good.click();
        const b = document.querySelector('#dlgFoot button'); if (b) b.click(); else break;
      }
      if (i === q.steps.length - 1) { const b = document.querySelector('#dlgFoot button'); if (b) b.click(); }
      if (G.prog(id).step !== i + 1) { rep.issues.push(`step ${i}: progression = ${G.prog(id).step}`); break; }
    }
    rep.done = G.prog(id).step === q.steps.length; rep.stars = G.prog(id).stars.join('');
    out.push(rep);
  }
  return out;
})()
