/* Exécuté DANS la page. Visite libre des magasins (game/visit.js), dans chaque ville :
   la porte de chaque commerce nommé est accessible ; on entre, on achète (une pièce la première fois seulement), on ressort devant la porte. */
(async () => {
  const G = window.IsoMacro, out = [];
  G.PASS.instant = true;   /* les portes se passent sans animation : le test n'attend pas les images */
  const solveDlg = () => {
    for (let n = 0; n < 12 && G.S.dlg; n++) {
      const d = G.S.dlg, pg = d.pages[d.i];
      if (pg.num && !d.solved) { document.querySelector('.num-in').value = String(pg.num.answer).replace('.', ','); document.querySelector('.num-ok').click(); }
      else { const bs = [...document.querySelectorAll('#dlgFoot .pbtn')]; bs[bs.length - 1].click(); }
    }
  };
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    const issues = [], shops = G.visitShops().filter(q => G.NAV.free(q.door[0], q.door[1])).map(q => ({ name: q.name, door: q.door }));   /* une porte hors du terrain praticable (quai, pente) ne s'ouvre pas : on l'ignore */
    const go = (x, y) => { const P = G.W.player; P.x = x; P.y = y; P.path = null; G.step(1 / 30); };
    for (const s of shops) {
      const path = G.NAV.path(G.W.C.spawn.x, G.W.C.spawn.y, s.door[0], s.door[1]);
      if (!path || Math.hypot(path[path.length - 1][0] - s.door[0], path[path.length - 1][1] - s.door[1]) > 0.4) issues.push(`${s.name} : porte inaccessible`);
    }
    for (const s of shops.slice(0, 2)) {
      go(s.door[0], s.door[1]);
      const a = G.visitAction();
      if (!a || !a.poi || a.poi.name !== s.name) { issues.push(`${s.name} : pas d'action « Entrer » devant la porte`); continue; }
      if (G.findInteract().kind !== 'visit') continue;   /* l'objectif de l'enquête passe avant la porte quand ils se touchent */
      G.doAction();
      if (G.W.id !== 'boutique' || !G.VISIT.from) { issues.push(`${s.name} : on n'entre pas`); continue; }
      if (G.SIDE.givers.length || G.HUNT.items.length) issues.push(`${s.name} : passants à services ou objets dorés dans le magasin`);
      const coins = () => G.prog(id).coins, c0 = coins(), R = G.SHOP_ROOM;
      for (const want of [1, 0]) {
        const before = coins();
        go(R.counter[0] + 1.2, R.counter[1] - 0.4);
        const b = G.visitAction();
        if (!b || !b.buy) { issues.push(`${s.name} : pas d'achat possible au comptoir`); break; }
        G.doAction(); solveDlg();
        if (coins() - before !== want) issues.push(`${s.name} : ${coins() - before} pièce(s) au lieu de ${want}`);
      }
      go(R.door[0], R.door[1]);
      const l = G.visitAction();
      if (!l || !l.leave) { issues.push(`${s.name} : pas de sortie à la porte`); G.loadCity(id, { quiet: true, snap: true }); continue; }
      G.doAction();
      if (G.W.id !== id || Math.hypot(G.W.player.x - s.door[0], G.W.player.y - s.door[1]) > 0.3 || G.VISIT.from) issues.push(`${s.name} : on ne ressort pas devant la porte`);
      if (coins() !== c0 + 1) issues.push(`${s.name} : pièce perdue en sortant`);
    }
    out.push({ city: id, shops: shops.length, issues });
  }
  return out;
})()
