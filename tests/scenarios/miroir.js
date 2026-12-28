/* Exécuté DANS la page. Le monde miroir (cities/miroir.js) : chaque chose du vrai jardin a son reflet, juste en face, et rien d'autre, sauf le champignon de trop ; le détective aussi ;
   les étoiles du miroir se prennent en se plaçant au point symétrique, et l'on n'y est pas mené d'office ; du voleur caché, on ne voit que le reflet ; le billard et le tableau ouvrent leur livre. */
(async () => {
  const G = window.IsoMacro, bad = [], M = 7, $ = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); };
  localStorage.clear(); G.setMode('story'); G.prog('miroir').intro = false; G.loadCity('miroir', { quiet: true, snap: true });
  const { C, player: P } = G.W, { ox, oy } = C.math, va = (x, y) => { P.x = ox + x; P.y = oy + y; P.path = null; run(2); };
  /* les obstacles : ceux de gauche et ceux de droite se répondent */
  const centres = C.col.map(k => [(k.x ?? k.cx) - ox, (k.y ?? k.cy) - oy]), seuls = centres.filter(([x, y]) => Math.abs(x - M) > 0.2 && !centres.some(([u, v]) => Math.hypot(u - (2 * M - x), v - y) < 0.01));
  if (seuls.length !== 1 || Math.hypot(seuls[0][0] - 11, seuls[0][1] - 10) > 0.01) bad.push(`${seuls.length} obstacles sans reflet : ${seuls.map(q => q.map(v => v.toFixed(1)).join(' ; ')).join(' / ')}`);
  /* ce qui est dessiné autour d'un point : le nombre de morceaux animés */
  const autour = (x, y) => { const I = []; G.collectInstances(I, G.curCam(), { W: innerWidth, H: innerHeight }); return I.filter(q => Math.hypot(q.M[12] - ox - x, q.M[13] - oy - y) < 0.3 && q.M[14] > -1).length; };
  va(3.4, 5.4); if (autour(3.4, 5.4) < 8 || autour(2 * M - 3.4, 5.4) !== autour(3.4, 5.4)) bad.push(`le détective a ${autour(3.4, 5.4)} morceaux, son reflet ${autour(2 * M - 3.4, 5.4)}`);
  /* les étoiles */
  for (const g of C.gadgets.filter(q => q.group === 'etoiles')) {
    const x = g.x - ox, y = g.y - oy; if (Math.abs(g.mark[0] - ox - (2 * M - x)) > 0.01) bad.push(`une étoile n'est pas en face de (${x} ; ${y})`);
    va(3, 7); G.useGadget(g); run(30); if (P.path || g.taken) bad.push('toucher une étoile de loin y mène le détective');
    va(3, 7); if (G.gadgetAction() && G.gadgetAction().o === g) bad.push('une étoile se prend de n\'importe où');
    va(x, y); const a = G.gadgetAction(); if (!a || a.o !== g) bad.push(`au point (${x} ; ${y}), le reflet n'atteint pas l'étoile`); else G.doGadget(g); if (G.S.dlg) G.closeDlgForTest();
  }
  if (C.gadgets.some(q => q.group === 'etoiles' && !q.taken)) bad.push('il reste des étoiles');
  /* les livres */
  for (const [id, titre] of [['billard', 'billard'], ['chevalet', 'moitié']]) { const g = C.gadgets.find(q => q.id === id); va(g.x - ox, g.y - oy); G.doGadget(g); for (let k = 0; k < 4 && G.S.dlg; k++) { const b = document.querySelectorAll('#dlgFoot .pbtn'); b[b.length - 1].click(); } if (!$('livresModal').classList.contains('show') || !$('livresTitle').textContent.includes(titre)) bad.push(`« ${g.name} » n'ouvre pas son livre`); $('livresModal').classList.remove('show'); run(40); }
  /* le voleur */
  { const p = G.prog('miroir'), i = G.QUESTS.miroir.steps.length - 1, [x, y] = G.QUESTS.miroir.steps[i].at; p.step = i; G.loadCity('miroir', { quiet: true, snap: true }); G.W.player.x = ox + 4; G.W.player.y = oy + 7; run(4);
    if (!autour(2 * M - x, y)) bad.push('on ne voit pas le reflet du voleur'); if (autour(x, y)) bad.push('on voit le voleur avant de l\'avoir trouvé'); }
  return [{ city: 'miroir', issues: bad }];
})();
