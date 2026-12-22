/* Exécuté DANS la page. Les lieux (world/lieu.js) et leurs manipulations (game/gadgets.js), pour chaque lieu qui en déclare :
   chaque manipulation s'atteint à pied depuis l'entrée (passages ouverts), se déclenche avec le bouton d'action, pose sa question (qui accepte sa réponse),
   emmène le détective et le repose sur une case libre ; les objets se ramassent, les dalles ouvrent leurs portes ; tout essayé, le lieu donne ses pièces ;
   chaque passage mène à un lieu qui existe et se franchit quand ce lieu est ouvert. */
(async () => {
  const G = window.IsoMacro, out = [];
  G.PASS.instant = true;
  const solveDlg = () => {
    for (let n = 0; n < 12 && G.S.dlg; n++) {
      const d = G.S.dlg, pg = d.pages[d.i];
      if (pg.num && !d.solved) { document.querySelector('.num-in').value = String(pg.num.answer).replace('.', ','); document.querySelector('.num-ok').click(); }
      else { const bs = [...document.querySelectorAll('#dlgFoot .pbtn')]; bs[bs.length - 1].click(); }
    }
  };
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, C = W.C, P = W.player, issues = [];
    if (!C.gadgets.length && !C.passages.length) continue;
    const go = (x, y) => { P.x = x; P.y = y; P.path = null; G.step(1 / 30); };
    const reach = (g, what) => { const p = G.NAV.path(C.spawn.x, C.spawn.y, g.x, g.y); if (!p || Math.hypot(p[p.length - 1][0] - g.x, p[p.length - 1][1] - g.y) > g.r * 0.9) issues.push(`${what} : hors d'atteinte`); };
    const coins0 = G.prog(id).coins;
    /* 1. les dalles à énigmes : une mauvaise dalle n'ouvre rien, la bonne ouvre la porte */
    for (const Z of C.puzzles || []) {
      const plates = C.gadgets.filter(g => g.plate), bad = plates.find(g => !Z.ok(g.value)), good = plates.filter(g => Z.ok(g.value));
      if (good.length !== 1) { issues.push(`énigme « ${Z.rule} » : ${good.length} bonnes dalles`); break; }
      go(bad.x, bad.y); G.doGadget(bad); if (Z.done) issues.push(`énigme « ${Z.rule} » : une mauvaise dalle ouvre`);
      go(good[0].x, good[0].y); const a = G.gadgetAction(); if (!a || a.o !== good[0]) issues.push(`dalle ${good[0].value} : pas d'action`);
      G.doGadget(good[0]); solveDlg(); if (!Z.done || !Z.gate.open) issues.push(`énigme « ${Z.rule} » : la bonne dalle n'ouvre pas`);
    }
    /* 2. les manipulations qui ouvrent une grille, d'abord : le reste doit ensuite être accessible */
    const order = [...C.gadgets.filter(g => g.gate), ...C.gadgets.filter(g => !g.gate && !g.plate)];
    for (const g of order) {
      const what = `${g.name} (${g.id})`;
      reach(g, what);
      go(g.x, g.y);
      const a = G.gadgetAction(); if (!a || a.o !== g) { issues.push(`${what} : pas d'action à son point (${a ? a.o.id : 'rien'})`); continue; }
      if (g.ask && !(Number.isFinite(g.ask.answer) && g.ask.q && g.ask.hint)) issues.push(`${what} : question incomplète`);
      G.doGadget(g); solveDlg();
      if (g.item) { if (!g.taken) issues.push(`${what} : ne se ramasse pas`); continue; }
      if (!(G.prog(id).gad || []).includes(g.group || g.id)) { issues.push(`${what} : pas notée comme essayée`); continue; }
      if (g.gate && !g.gate.open) issues.push(`${what} : la grille reste fermée`);
      if (g.ride) {
        if (G.GAD.ride !== g) { issues.push(`${what} : le trajet ne démarre pas`); continue; }
        let zMax = 0; for (let k = 0; k < (g.ride.dur + 1) * 30 && G.GAD.ride; k++) { G.step(1 / 30); zMax = Math.max(zMax, P.z); }
        if (G.GAD.ride) issues.push(`${what} : le trajet ne finit pas`);
        else if (!G.NAV.free(P.x, P.y) || C.blocked(P.x, P.y) || P.aloft || Math.abs(P.z) > 0.01) issues.push(`${what} : arrivée hors d'une case libre (${P.x.toFixed(2)} ; ${P.y.toFixed(2)} ; z ${P.z.toFixed(2)})`);
        G.GAD.ride = null; W.frozen = false;
      } else { for (let k = 0; k < (g.dur + 0.5) * 30; k++) G.step(1 / 30); if (!g.toggle && g.t >= 0) issues.push(`${what} : l'animation ne s'arrête pas`); }
      if (G.S.dlg) solveDlg();
    }
    const n = C.gadgets.filter(g => !(g.item || g.plate) || g.first).length;
    if (C.gadgets.length && (G.prog(id).gad || []).length !== n) issues.push(`${(G.prog(id).gad || []).length} manipulations notées sur ${n}`);
    if (C.gadgets.length && G.prog(id).coins !== coins0 + 3) issues.push(`tout essayé : ${G.prog(id).coins - coins0} pièce(s) au lieu de 3`);
    /* 3. les passages */
    for (const d of C.passages) {
      if (!G.CITY_ORDER.includes(d.to)) { issues.push(`passage « ${d.name} » : lieu inconnu ${d.to}`); continue; }
      reach({ ...d, r: 0.7 }, `passage « ${d.name} »`);
      G.loadCity(id, { quiet: true, snap: true }); const P2 = G.W.player; P2.x = d.x; P2.y = d.y; G.step(1 / 30);
      const a = G.passageAction(); if (!a || a.o.to !== d.to) { issues.push(`passage « ${d.name} » : pas d'action`); continue; }
      G.S.debug = true; G.doAction(a); G.S.debug = false;   /* barre de debug ouverte : tous les lieux sont débloqués */
      if (G.W.id !== d.to) issues.push(`passage « ${d.name} » : on n'arrive pas à ${d.to}`);
    }
    out.push({ city: id, gadgets: n, passages: C.passages.length, issues });
  }
  return out;
})()
