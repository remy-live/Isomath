/* Exécuté DANS la page. Fêtes (Noël, Halloween, Pâques) : dans chaque ville, le décor de fête ne bloque aucun point d'enquête,
   rien n'est posé sur une chaussée, l'affaire express « chasse » donne trois points atteignables, la chasse aux objets dorés se termine,
   et les portes des bâtiments mènent à une épreuve complète. */
(async () => {
  const G = window.IsoMacro, out = [];
  G.S.debug = true;   /* la chasse est là d'emblée, même dans les premières villes (C.life) */
  for (const f of ['noel', 'halloween', 'paques']) for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.S.fete = f; G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    for (const g of G.W.C.gates) { g.open = true; delete g.etape; }   /* les grilles d'un lieu s'ouvrent par ses manipulations (vérifiées dans lieux.js) */
    G.NAV.build(G.W.C);
    const W = G.W, C = W.C, issues = [];
    if (!C.noDecor && (!C.fete || C.fete.id !== f)) issues.push('pas de décor de fête');
    /* même règle que le jeu : on doit pouvoir s'approcher à moins du rayon de l'étape (0,55 par défaut) */
    for (const st of G.QUESTS[id].steps) for (const m of [st.at, ...(st.deliver ? st.deliver.spots : [])]) {
      const t = G.toWorld(m), path = G.NAV.path(C.spawn.x, C.spawn.y, t[0], t[1]);
      if (!path || Math.hypot(path[path.length - 1][0] - t[0], path[path.length - 1][1] - t[1]) > (st.r || 0.55) - 0.05) issues.push(`point ${m} bloqué`);
    }
    const onRoad = C.col.filter(k => k.r !== undefined && k.r <= 0.32 && C.roadAt(k.x, k.y) > 0).length;   /* objets dorés compris */
    if (onRoad) issues.push(`${onRoad} objet(s) rond(s) sur une chaussée`);
    if (C.fete && !C.mini) { const tpl = G.TEMPLATES.find(t => t.id === 'chasse'), X = G.caseContext(), c = tpl.make(X, 2);
      if (!c || c.targets.length !== 3 || !c.targets.every(p => X.has(...p))) issues.push('chasse : points invalides'); }
    /* chasse de fête : six objets dorés atteignables ; les ramasser tous rapporte 5 pièces, une seule fois (pas dans une mini-ville) */
    if (C.fete && !C.mini) {
      const H = G.HUNT, p = G.prog(id), c0 = p.coins;
      if (H.items.length < 3) issues.push(`chasse : ${H.items.length} objet(s) doré(s)`);
      for (const it of H.items) {
        /* l'objet est solide : on doit pouvoir arriver juste à côté, pas dessus */
        const path = G.NAV.path(C.spawn.x, C.spawn.y, it.x, it.y), end = path && path[path.length - 1];
        if (!end || Math.hypot(end[0] - it.x, end[1] - it.y) > 0.52) { issues.push('chasse : objet inaccessible'); continue; }
        if (C.roadAt(it.x, it.y) > 0) issues.push('chasse : objet sur une chaussée');
        W.player.x = end[0]; W.player.y = end[1]; W.player.path = null;
        const a = G.huntAction(); if (!a || a.o !== it) issues.push('chasse : objet impossible à ramasser'); else { G.doAction(); if (!it.found) issues.push(`chasse : le bouton fait autre chose (${G.S.dlg ? document.getElementById('dlgWho').textContent : 'rien'})`); G.closeDlgForTest(); }
      }
      G.closeDlgForTest();
      if (p.coins - c0 !== 5 || H.items.some(it => !it.found)) issues.push(`chasse : récompense ${p.coins - c0} au lieu de 5`);
      G.loadCity(id, { quiet: true, snap: true }); if (G.HUNT.items.some(it => !it.found)) issues.push('chasse : oubliée au rechargement');
    }
    /* portes : accessibles, et l'épreuve de trois questions va jusqu'au bout */
    for (const d of G.W.C.doors || []) {
      const C2 = G.W.C, path = G.NAV.path(C2.spawn.x, C2.spawn.y, d.x, d.y);
      if (!path || Math.hypot(path[path.length - 1][0] - d.x, path[path.length - 1][1] - d.y) > 0.4) { issues.push(`porte « ${d.name} » inaccessible`); continue; }
      G.W.player.x = d.x; G.W.player.y = d.y; G.W.player.path = null;
      if (G.doorAction()?.o !== d) { issues.push(`porte « ${d.name} » sans action`); continue; }
      G.doAction(); let asked = 0;
      for (let k = 0; k < 12 && G.S.dlg; k++) { const o = document.querySelector('#dlgOpts .dlg-opt:not(:disabled)'); if (o) { o.click(); asked++; } const b = document.querySelector('#dlgFoot .pbtn'); if (b) b.click(); }
      if (asked !== 3 || G.S.dlg) issues.push(`porte « ${d.name} » : ${asked} question(s), épreuve non terminée`);
    }
    out.push({ city: `${f} ${id}`, issues });
  }
  G.S.fete = 'auto';
  G.S.debug = false; return out;
})()
