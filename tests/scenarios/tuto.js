/* Exécuté DANS la page. Le tutoriel : chaque étape doit se valider quand on fait ce qu'elle demande. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, T = G.TUTO, run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); };
  localStorage.clear(); G.setMode('tuto');
  const done = [], issues = [], tp = (x, y) => { W.player.x = x; W.player.y = y; W.player.path = null; };
  for (let k = 0; k < G.TUTO_STEPS.length + 2 && G.EXPRESS.mode === 'tuto' && T.i < G.TUTO_STEPS.length; k++) {
    const st = G.TUTO_STEPS[T.i], c = T.ctx, i0 = T.i, w = G.toWorld(c.T);
    if (st.title === 'Se déplacer') tp(W.player.x + (G.NAV.free(W.player.x + 1.5, W.player.y) ? 1.5 : -1.5), W.player.y);
    else if (st.title === "L'abscisse") tp(w[0], W.player.y);
    else if (st.title === "L'ordonnée") tp(w[0], w[1]);
    else if (st.title === 'Un point') { tp(w[0], w[1]); G.doAction(); }
    else if (st.title === 'Un lieu') tp(c.poiAt[0], c.poiAt[1]);   /* à l'adresse écrite sur l'étiquette */
    else if (st.title === 'Un passant') { const wk = W.walkers[0]; tp(wk.x + 0.3, wk.y); G.doAction(); document.querySelector('#dlgFoot .pbtn, #dlgOpts .dlg-opt')?.click(); document.querySelector('#dlgFoot .pbtn')?.click(); }
    else if (st.title === 'La règle') { S.rulerA = { x: 2, y: 2 }; S.rulerB = { x: 5, y: 6 }; }
    else if (st.title === 'Le point de vue') S.tYaw += 1;
    else if (st.title === 'Le carnet') { document.getElementById('btnBook').click(); document.getElementById('btnCloseBook').click(); }
    while (S.dlg) document.querySelector('#dlgFoot .pbtn')?.click() || G.S.dlg && (G.S.dlg = null);
    run(45);
    if (T.i === i0) issues.push(`étape « ${st.title} » non validée`); else done.push(st.title);
  }
  const end = /Tutoriel terminé/.test(document.getElementById('dlgWho').textContent);
  return [{ city: 'tuto', steps: done.length, end, issues }];
})()
