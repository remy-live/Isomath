/* Exécuté DANS la page. Crayon, erreurs expliquées, compétences et grades, garde-robe. */
(async () => {
  const G = window.IsoMacro, issues = [];
  localStorage.clear(); G.loadCity('grid', { quiet: true, snap: true });
  /* crayon : point, segment, gomme */
  const w = m => { const t = G.toWorld(m); return { x: t[0] + 0.1, y: t[1] - 0.1 }; };
  G.SKETCH.tool = 'pt'; G.sketchTap(w([3, 4]));
  G.SKETCH.tool = 'seg'; G.sketchTap(w([1, 1])); G.sketchTap(w([5, 1]));
  if (G.SKETCH.items.length !== 2 || G.SKETCH.items[0].a.join() !== '3,4') issues.push('crayon : tracés mal enregistrés');
  G.SKETCH.tool = 'erase'; G.sketchTap(w([3, 1]));
  if (G.SKETCH.items.length !== 1) issues.push('crayon : la gomme n\'efface pas le segment');
  /* erreurs expliquées */
  const c = { at: [3, 7] };
  if (!/inversé/.test(G.explainMiss(c, [7, 3]))) issues.push('erreur : inversion abscisse/ordonnée non détectée');
  if (!/abscisse est la bonne/.test(G.explainMiss(c, [3, 5]))) issues.push('erreur : abscisse juste non signalée');
  if (!/entre deux points/.test(G.explainMiss(c, [3.5, 5.5]))) issues.push('erreur : position hors quadrillage non signalée');
  /* compétences et grade */
  G.setMode('express'); const e = G.exSave(); let r;
  for (let i = 0; i < 3; i++) r = G.recordSkill(e.skills, 'milieu', 3);
  if (!r.mastered || !r.promoted || G.currentGrade() !== 1) issues.push('compétence maîtrisée ou promotion absente');
  if (G.recordSkill(e.skills, 'trajet', 1).count !== 0) issues.push('une affaire à 1 ★ ne doit pas faire progresser');
  /* garde-robe */
  e.coins = 20; const before = JSON.stringify(G.W.player.look);
  const m1 = G.useItem('cap'); G.dressPlayer();
  if (!/acheté/.test(m1) || G.coinsLeft() !== 16) issues.push('achat : ' + m1 + ' / reste ' + G.coinsLeft());
  if (JSON.stringify(G.W.player.look) === before) issues.push('apparence inchangée après achat');
  if (!/Réservé/.test(G.useItem('chief'))) issues.push('objet réservé à un grade achetable trop tôt');
  G.useItem('dog'); G.dressPlayer(); for (let i = 0; i < 30; i++) G.step(1 / 30);
  if (!G.W.pets.some(p => p.ofPlayer)) issues.push('le compagnon ne suit pas le détective');
  G.setMode('story');
  return [{ city: 'progression', issues }];
})()
