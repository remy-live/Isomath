/* Exécuté DANS la page. Fêtes (Noël, Halloween, Pâques) : dans chaque ville, le décor de fête ne bloque aucun point d'enquête,
   rien n'est posé sur une chaussée, et l'affaire express « chasse » donne trois points atteignables. */
(async () => {
  const G = window.IsoMacro, out = [];
  for (const f of ['noel', 'halloween', 'paques']) for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.S.fete = f; G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, C = W.C, issues = [];
    if (!C.noDecor && (!C.fete || C.fete.id !== f)) issues.push('pas de décor de fête');
    /* même règle que le jeu : on doit pouvoir s'approcher à moins du rayon de l'étape (0,55 par défaut) */
    for (const st of G.QUESTS[id].steps) for (const m of [st.at, ...(st.deliver ? st.deliver.spots : [])]) {
      const t = G.toWorld(m), path = G.NAV.path(C.spawn.x, C.spawn.y, t[0], t[1]);
      if (!path || Math.hypot(path[path.length - 1][0] - t[0], path[path.length - 1][1] - t[1]) > (st.r || 0.55) - 0.05) issues.push(`point ${m} bloqué`);
    }
    const onRoad = C.col.filter(k => k.r !== undefined && k.r <= 0.32 && C.roadAt(k.x, k.y) > 0).length;
    if (onRoad) issues.push(`${onRoad} objet(s) rond(s) sur une chaussée`);
    if (C.fete) { const tpl = G.TEMPLATES.find(t => t.id === 'chasse'), X = G.caseContext(), c = tpl.make(X, 2);
      if (!c || c.targets.length !== 3 || !c.targets.every(p => X.has(...p))) issues.push('chasse : points invalides'); }
    out.push({ city: `${f} ${id}`, issues });
  }
  G.S.fete = 'auto';
  return out;
})()
