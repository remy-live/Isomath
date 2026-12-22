/* Exécuté DANS la page. Étape « livraison » de chaque grande enquête : les animaux et le destinataire sont accessibles,
   le mauvais animal est refusé (une erreur comptée), le bon termine l'étape. */
(async () => {
  const G = window.IsoMacro, out = [];
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    for (const g of G.W.C.gates) g.open = true;   /* les grilles d'un lieu s'ouvrent par ses manipulations (vérifiées dans lieux.js) */
    G.NAV.build(G.W.C);
    const W = G.W, q = G.QUESTS[id], k = q.steps.findIndex(st => st.deliver), issues = [];
    if (k < 0) { if (!G.CITY_DEFS[id].mini) out.push({ city: id, issues: ['aucune étape de livraison'] }); continue; }   /* les mini-villes n'en ont pas */
    const st = q.steps[k], p = G.prog(id); p.step = k; G.step(1 / 30);
    for (const sp of st.deliver.spots) { const t = G.toWorld(sp), path = G.NAV.path(W.C.spawn.x, W.C.spawn.y, t[0], t[1]); if (!path || Math.hypot(path[path.length - 1][0] - t[0], path[path.length - 1][1] - t[1]) > 0.4) issues.push(`animal en ${sp} inaccessible`); }
    const go = (x, y) => { W.player.x = x; W.player.y = y; W.player.path = null; };
    const n = W.npcs.find(m => m.id === st.who.id); if (!n) { out.push({ city: id, issues: ['destinataire absent'] }); continue; }
    const take = sp => { const t = G.toWorld(sp); go(t[0], t[1]); G.doAction(); };
    take(st.deliver.spots[1]); go(n.x + 0.3, n.y); G.doAction();
    if (p.fails !== 1) issues.push('mauvais animal accepté ou erreur non comptée');
    take(st.deliver.spots[0]); go(n.x + 0.3, n.y); G.doAction();
    const dlg = document.getElementById('dlgWho').textContent;
    if (!G.S.dlg || !dlg.includes(st.who.name)) issues.push('bonne livraison sans effet');
    while (G.S.dlg) { const b = document.querySelector('#dlgFoot .pbtn') || document.querySelector('#dlgOpts .dlg-opt'); if (!b) break; b.click(); }
    if (p.step !== k + 1 && !G.S.dlg) issues.push('étape non terminée');
    out.push({ city: id, issues });
  }
  return out;
})()
