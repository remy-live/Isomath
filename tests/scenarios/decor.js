/* Exécuté DANS la page. 1) Fouiller le décor : chaque cadeau, caisse ou poubelle s'atteint, s'ouvre une seule fois, et le reste après un rechargement ; trois pièces au plus par ville.
   2) Le bouton Plan : axes droits, détective et origine à l'écran, puis la même vue qu'avant. 3) Une erreur garde l'énoncé affiché et montre la coordonnée à revoir. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, out = [], near = (a, b) => Math.abs(a - b) < 0.02;
  G.SAVE.seen = ['etage', 'regle', 'brouillon', 'calculatrice', 'pas', 'passants', 'services', 'chasse']; G.SAVE.lecons = Object.keys(G.LECONS); G.setMode('story');
  for (const id of G.CITY_ORDER) {
    const issues = [], p = G.prog(id); Object.assign(p, { intro: true, opened: [], coins: 0 }); G.loadCity(id, { quiet: true, snap: true }); const P = W.player, seen = G.NAV.reachable(P.x, P.y), list = G.boxes(); let n = 0;
    for (const l of list) {
      const spot = [0.6, 0.8, 0.95].flatMap(k => [0, 1, 2, 3, 4, 5, 6, 7].map(a => [l.x + Math.cos(a * Math.PI / 4) * l.r * k, l.y + Math.sin(a * Math.PI / 4) * l.r * k])).find(q => G.NAV.free(q[0], q[1]) && seen[G.NAV.cell(q[0], q[1])]);
      if (!spot) { if (l.k === 'caisse' || l.k === 'gift') issues.push(`${l.k} hors d'atteinte`); continue; }
      Object.assign(P, { x: spot[0], y: spot[1], path: null }); const a = G.boxAction(); if (!a) { issues.push(`${l.k} : rien à ouvrir à côté`); continue; }
      G.openBox(a.o); n++; if (G.canOpen(a.o)) issues.push(`${a.o.k} s'ouvre deux fois`);
    }
    if (p.coins > 3) issues.push(`${p.coins} pièces dans le décor`); G.loadCity(id, { quiet: true, snap: true }); if (G.boxes().filter(l => !G.canOpen(l)).length < p.opened.length) issues.push('ce qu\'on a ouvert se referme');
    /* le plan, depuis un point de l'enquête */
    const C = W.C; if (!C.fixedView) {
      const t = G.toWorld(G.QUESTS[id].steps[0].at), c0 = G.NAV.nearest(G.NAV.cell(t[0], t[1])); if (c0 >= 0) [W.player.x, W.player.y] = G.NAV.pos(c0); run(30); S.tYaw += 1.3; run(40);
      const was = [S.tYaw, S.tPitch, S.tZoom]; el('btnPlan').click(); run(80); G.render(1);   /* la vue se centre à côté de la bulle pendant le dessin (ui/guide.js) */
      const cam = G.curCam(), q = cam.proj(W.player.x, W.player.y, 0), o = cam.proj(C.math.ox, C.math.oy, 0), b = el('guide').getBoundingClientRect(), side = innerHeight < 560 && innerWidth > innerHeight, low = side ? innerHeight : b.top, wide = side ? b.left : innerWidth;
      if (!near(Math.sin(S.yaw), 0) || Math.cos(S.yaw) < 0.99 || S.pitch < 1.5) issues.push('plan : les axes ne sont pas droits');
      for (const [w, z] of [['le détective', q], ...(C.coords === false ? [] : [['l\'origine', o]])]) if (z.x < 0 || z.x > wide || z.y < 0 || z.y > low) issues.push(`plan : ${w} n'est pas à l'écran (${z.x.toFixed(0)} ; ${z.y.toFixed(0)})`);
      el('btnPlan').click(); run(5); if (![S.tYaw, S.tPitch, S.tZoom].every((v, i) => near(Math.sin(v), Math.sin(was[i])))) issues.push('plan : la vue d\'avant n\'est pas rendue');
    }
    out.push({ city: id, issues, ouverts: n });
  }
  /* une erreur : au Hameau, on cherche (3 ; 3) et l'on est en (3 ; 5) */
  const issues = [], p = G.prog('hameau'); Object.assign(p, { step: 0, done: false, stars: [] }); G.loadCity('hameau', { quiet: true, snap: true }); run(5); const t = G.toWorld([3, 5]); Object.assign(W.player, { x: t[0], y: t[1], path: null }); G.SAVE.suivi = undefined; run(3);
  el('btnGuide').click(); run(3); const T = el('guideText');
  if (!/boulangère/.test(T.textContent)) issues.push('l\'énoncé devrait rester affiché'); if (el('guideMiss').hidden || !/ordonnée/.test(el('guideMiss').textContent)) issues.push(`message d'erreur : « ${el('guideMiss').textContent} »`);
  if (!T.classList.contains('miss-y') || T.classList.contains('miss-x')) issues.push('c\'est l\'ordonnée qui devrait clignoter'); if (((G.SAVE.suivi || {}).miss || {}).ordonnee !== 1) issues.push('l\'erreur devrait être notée dans le suivi');
  run(300); if (!el('guideMiss').hidden) issues.push('le message d\'erreur ne s\'efface pas');
  out.push({ city: 'erreur', issues }); return out;
})()
