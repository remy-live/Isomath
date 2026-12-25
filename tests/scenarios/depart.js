/* Exécuté DANS la page. Le départ guidé doit se finir sans connaître un seul geste : on presse le gros bouton quand il y en a un, sinon « Montre-moi » ou « Aide-moi »,
   ou l'on touche l'endroit que montre la main. Les axes et le quadrillage n'arrivent que l'un après l'autre. Il mène à la première ville ; « Passer » mène aussi au jeu. */
(async () => {
  const G = window.IsoMacro, D = G.DEPART, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, out = [];
  const texts = [], issues = [];
  G.setMode('depart'); run(5);
  if (!/croissant/.test(el('guideText').textContent)) issues.push('la première phrase du départ ne s\'affiche pas');
  for (const id of ['btnMenu', 'guideZoom', 'miniMap', 'joy']) if (el(id).checkVisibility()) issues.push(`au départ, ${id} ne devrait pas se voir`);
  if (G.W.id !== 'clairiere' || G.W.axes.some(a => a.k) || G.S.showGrid) issues.push('au départ, l\'île devrait être vide : ni axes ni quadrillage');
  let last = -1, tries = 0; const seen = [];
  for (let k = 0; k < 400 && D.on; k++) {
    if (D.i !== last) { last = D.i; tries = 0; } else if (++tries > 30) { issues.push(`scène ${D.i + 1} : bloqué sur « ${el('guideText').textContent} »`); break; }
    run(20); if (!D.on) break; for (const [k, on] of [['x', G.W.axes[0].k > 0], ['y', G.W.axes[1].k > 0], ['grille', G.S.showGrid]]) if (on && !seen.includes(k)) seen.push(k); const txt = el('guideText').textContent; if (!texts.includes(txt)) texts.push(txt);
    if (!el('btnGuide').hidden) el('btnGuide').click(); else if (!el('btnGuideAlt').hidden) { el('btnGuideAlt').click(); if (G.MARKS.ring) G.walkTo(...G.toWorld(G.MARKS.ring)); run(120); } else run(60);
  }
  if (D.on) issues.push('le départ ne se finit pas');
  if (texts.some(t => t.length > 90)) issues.push(`phrase trop longue : « ${texts.find(t => t.length > 90)} »`);
  if (seen.join() !== 'x,y,grille') issues.push(`les axes et le quadrillage n'arrivent pas dans l'ordre : ${seen}`);
  if (!G.SAVE.depart) issues.push('le départ devrait être noté comme fait');
  if (G.W.id !== G.CITY_ORDER[0] || G.EXPRESS.mode !== 'story') issues.push(`après le départ : ${G.W.id}, mode ${G.EXPRESS.mode}`);
  out.push({ city: 'départ', issues });
  /* « Passer », puis en chapitre de l'aventure : fini ou passé, on arrive au chapitre suivant ; choisi depuis la liste, un autre chapitre quitte bien le départ */
  const more = []; delete G.SAVE.depart; G.setMode('depart'); run(5); el('btnGuideSkip').click(); run(5);
  if (D.on || G.EXPRESS.mode !== 'story' || G.W.id !== 'hameau') more.push('« Passer » devrait mener au Hameau');
  G.setMode('aventure'); run(5); if (!D.on) more.push('l\'aventure devrait commencer par le départ'); el('btnGuideSkip').click(); run(5);
  if (D.on || G.ADV.i !== 1 || G.EXPRESS.mode !== 'aventure') more.push('« Passer » devrait mener au deuxième chapitre');
  G.advGoto(0); run(5); G.advGoto(3); run(5); if (D.on || G.EXPRESS.mode !== 'aventure' || G.ADV.i !== 3) more.push('un autre chapitre devrait quitter le départ');
  G.setMode('story'); run(2); out.push({ city: 'passer', issues: more });
  return out;
})()
