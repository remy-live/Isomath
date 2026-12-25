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
    const st = q.steps[k], p = G.prog(id); p.step = k; G.goFloor(G.spotsAt(st).floor ?? 0, false); G.step(1 / 30);
    for (const sp of st.deliver.spots) { const t = G.toWorld(sp), path = G.NAV.path(W.C.spawn.x, W.C.spawn.y, t[0], t[1]); if (!path || Math.hypot(path[path.length - 1][0] - t[0], path[path.length - 1][1] - t[1]) > 0.4) issues.push(`animal en ${sp} inaccessible`); }
    const go = (x, y) => { W.player.x = x; W.player.y = y; W.player.path = null; };
    const home = G.spotsAt(st).floor ?? 0, bring = () => { if (G.goFloor(st.floor ?? 0, false)) G.step(1 / 30); const n = W.npcs.find(m => m.id === st.who.id); if (!n) { issues.push('destinataire absent'); return; } go(n.x + 0.3, n.y); G.doAction(); if (G.goFloor(p.step === k ? home : st.floor ?? 0, false)) G.step(1 / 30); };   /* l'animal prend l'ascenseur avec nous */
    const take = sp => { const t = G.toWorld(sp); go(t[0], t[1]); G.doAction(); };
    /* relâché ou échangé, un animal rentre pile à son point, et l'on peut le reprendre */
    const at = i => { const it = G.DELIV.items[i], t = G.toWorld(it.spot); return Math.hypot(it.pet.x - t[0], it.pet.y - t[1]); }, wait = () => { for (let i = 0; i < 900 && G.DELIV.items.some(it => it.home); i++) G.step(1 / 30); };
    take(st.deliver.spots[1]); go(W.C.spawn.x, W.C.spawn.y); for (let i = 0; i < 40; i++) G.step(1 / 30);
    if (at(1) < 0.3) issues.push("l'animal ne suit pas"); G.releaseDelivery(); wait();
    if (G.DELIV.carried || at(1) > 0.01) issues.push(`animal relâché : arrêté à ${at(1).toFixed(2)} carreau de sa place`);
    take(st.deliver.spots[1]); if (!G.DELIV.carried) issues.push('animal relâché : impossible à reprendre');
    take(st.deliver.spots[2]); wait(); if (at(1) > 0.01) issues.push("animal échangé : il n'est pas rentré à sa place"); G.releaseDelivery(); wait();
    take(st.deliver.spots[1]); bring();
    if (p.fails !== 1) issues.push('mauvais animal accepté ou erreur non comptée');
    take(st.deliver.spots[0]); bring();
    /* une question, posée par le destinataire ; sinon l'étape est finie tout de suite, et sa réplique se lit dans la bulle */
    if (st.quiz ? !G.S.dlg || !document.getElementById('dlgWho').textContent.includes(st.who.name) : p.step !== k + 1) issues.push('bonne livraison sans effet');
    while (G.S.dlg) { const b = document.querySelector('#dlgFoot .pbtn') || document.querySelector('#dlgOpts .dlg-opt'); if (!b) break; b.click(); }
    if (p.step !== k + 1 && !G.S.dlg) issues.push('étape non terminée');
    out.push({ city: id, issues });
  }
  return out;
})()
