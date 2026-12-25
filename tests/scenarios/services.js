/* Exécuté DANS la page. Quêtes des passants (game/sidequests.js), dans chaque ville :
   le chien se retrouve au point annoncé et se rend à son maître ; la question sur l'affiche a sa réponse sur l'affiche ;
   la question du chemin donne les bonnes coordonnées ; les pièces sont versées une seule fois. */
(async () => {
  const G = window.IsoMacro, out = [];
  const click = sel => { const b = document.querySelector(sel); if (b) b.click(); return !!b; };
  const closeAll = () => { for (let i = 0; i < 6 && G.S.dlg; i++) if (!click('#dlgFoot .pbtn')) break; G.closeDlgForTest(); };
  G.S.debug = true;   /* tout est là d'emblée, même dans les premières villes, où le jeu n'apporte les services que plus tard (C.life) */
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, P = W.player, issues = [], p = G.prog(id), go = (x, y) => { P.x = x; P.y = y; P.path = null; G.step(1 / 30); };
    const giv = G.SIDE.givers;
    if (W.C.mini) { if (giv.length) issues.push('services dans une mini-ville'); out.push({ city: id, issues }); continue; }
    if (giv.length < (W.C.table || W.floors ? 1 : 2)) issues.push(`seulement ${giv.length} service(s)`);
    for (const g of giv) {
      const path = G.NAV.path(W.C.spawn.x, W.C.spawn.y, g.x, g.y);
      if (!path || Math.hypot(path[path.length - 1][0] - g.x, path[path.length - 1][1] - g.y) > 0.4) issues.push(`${g.quest} : habitant inaccessible`);
    }
    /* le chien perdu est à son point dès l'arrivée, avant qu'on ait parlé à son maître */
    { const g = giv.find(q => q.quest === 'chien'), d = G.SIDE.dog, t = g && G.toWorld(g.dogAt); if (g && (!d || Math.hypot(d.x - t[0], d.y - t[1]) > 0.05)) issues.push(`chien absent de son point à l'arrivée${d ? ' (à ' + Math.hypot(d.x - t[0], d.y - t[1]).toFixed(2) + ' carreau)' : ''}`); }
    /* trouvé avant d'avoir parlé à son maître : on peut déjà le prendre, et son collier lance le service */
    { const d = G.SIDE.dog; if (d) { go(d.x + 0.2, d.y); const a = G.findInteract(); if (a.kind === 'sidePick') { G.doAction(); if (!d.carried || G.SIDE.active !== d.owner) issues.push('chien trouvé seul : il ne suit pas'); d.carried = false; d.sit = true; const t = G.toWorld(d.owner.dogAt); d.x = t[0]; d.y = t[1]; G.SIDE.active = null; } } }
    const coins0 = p.coins;
    for (const g of giv) {
      go(g.x + 0.35, g.y); G.doAction();
      if (g.quest === 'chien') {
        click('#dlgFoot .pbtn.green'); closeAll();
        const d = G.SIDE.dog, t = G.toWorld(g.dogAt);
        if (!d || Math.hypot(d.x - t[0], d.y - t[1]) > 0.5) { issues.push('chien absent du point annoncé'); continue; }
        go(d.x + 0.2, d.y); if (G.sideAction()?.kind !== 'sidePick') issues.push('impossible de prendre le chien'); G.doAction();
        go(g.x + 0.35, g.y); for (let i = 0; i < 20; i++) G.step(1 / 30);
        if (G.sideAction()?.kind !== 'sideGive') issues.push('impossible de rendre le chien'); G.doAction(); closeAll();
      } else if (g.quest === 'affiche') {
        click('#dlgFoot .pbtn.green'); closeAll();
        const A = g.poster.look.poster; if (!A.text.includes(A.ask.good.replace("L'abscisse", 'abscisse'))) issues.push(`affiche « ${A.title} » : réponse absente du texte`);
        go(g.x + 0.35, g.y); G.doAction();
        const opts = [...document.querySelectorAll('#dlgOpts .dlg-opt')], good = opts.find(o => o.textContent === A.ask.good);
        if (!good) issues.push('affiche : bonne réponse absente du QCM'); else good.click(); closeAll();
      } else {
        const want = `(${G.fmtCoordForTest(g.place.m[0])} ; ${G.fmtCoordForTest(g.place.m[1])})`;
        const opts = [...document.querySelectorAll('#dlgOpts .dlg-opt')], good = opts.find(o => o.textContent === want);
        if (!good) issues.push('chemin : bonne réponse absente'); else good.click(); closeAll();
      }
      if (!g.done) issues.push(`${g.quest} : service non terminé`);
    }
    const gain = giv.reduce((a, g) => a + (g.quest === 'chien' ? 2 : 1), 0);
    if (p.coins - coins0 !== gain) issues.push(`pièces : ${p.coins - coins0} au lieu de ${gain}`);
    G.loadCity(id, { quiet: true, snap: true });
    if (G.SIDE.givers.some(g => !g.done)) issues.push('services oubliés au rechargement');
    if (G.SIDE.dog) issues.push('chien encore là une fois rendu');
    out.push({ city: id, issues });
  }
  G.S.debug = false; return out;
})()
