/* Exécuté DANS la page. Crayon, erreurs expliquées, compétences et grades, garde-robe. */
(async () => {
  const G = window.IsoMacro, issues = [];
  localStorage.clear(); G.loadCity('grid', { quiet: true, snap: true });
  /* brouillon : un tracé reste jusqu'à l'énigme suivante ; schéma des questions */
  G.DRAFT.strokes.push({ col: '#000', w: 3, pts: [[1, 1], [5, 5]] }); G.openDraft(); G.closeDraft();
  if (G.DRAFT.strokes.length !== 1) issues.push('brouillon : tracé perdu à la fermeture');
  { /* balises lumineuses : trois au plus, posées sur le point entier tout proche ; toucher une balise la reprend ; elles restent à la fermeture du brouillon */
    const n0 = G.DRAFT.strokes.length;
    G.placeBeacon([3.1, 5.9]); G.placeBeacon([9, 9]); G.placeBeacon([12, 3]); G.placeBeacon([15, 15]);
    if (G.beacons().length !== 3) issues.push(`balises : ${G.beacons().length} posées au lieu de 3 au plus`);
    if (G.beacons()[0].pt[0] !== 3 || G.beacons()[0].pt[1] !== 6) issues.push('balise : pas posée sur le point entier voisin');
    if (new Set(G.beacons().map(b => b.beacon)).size !== 3) issues.push('balises : numéros en double');
    G.openDraft(); G.closeDraft(); if (G.beacons().length !== 3) issues.push('balises : perdues à la fermeture du brouillon');
    G.placeBeacon([9, 9]); if (G.beacons().length !== 2) issues.push('balise : la toucher ne la reprend pas');
    G.placeBeacon([15, 15]); if (G.beacons().length !== 3 || G.beacons().find(b => b.pt[0] === 15).beacon !== 2) issues.push('balise : le numéro libéré n\'est pas repris');
    for (const b of G.beacons()) G.placeBeacon(b.pt);
    if (G.beacons().length || G.DRAFT.strokes.length !== n0) issues.push('balises : il en reste après les avoir toutes reprises');
  }
  { /* annuler / rétablir : un trait tracé à la souris sur le brouillon, puis Annuler, Rétablir, Tout effacer, Annuler */
    G.openDraft();
    const cv = document.getElementById('draftCv'), r = cv.getBoundingClientRect(), n0 = G.DRAFT.strokes.length;
    const ev = (type, fx, fy) => cv.dispatchEvent(new PointerEvent(type, { clientX: r.left + r.width * fx, clientY: r.top + r.height * fy, pointerId: 1, bubbles: true }));
    cv.setPointerCapture = () => {}; ev('pointerdown', 0.3, 0.3); ev('pointermove', 0.5, 0.5); ev('pointermove', 0.6, 0.4); ev('pointerup', 0.6, 0.4);
    const undo = document.getElementById('btnDraftUndo'), redo = document.getElementById('btnDraftRedo');
    if (G.DRAFT.strokes.length !== n0 + 1) issues.push('brouillon : trait non enregistré');
    undo.click(); if (G.DRAFT.strokes.length !== n0) issues.push('brouillon : Annuler ne retire pas le trait');
    redo.click(); if (G.DRAFT.strokes.length !== n0 + 1) issues.push('brouillon : Rétablir ne remet pas le trait');
    document.getElementById('btnDraftClear').click(); if (G.DRAFT.strokes.length) issues.push('brouillon : Tout effacer sans effet');
    undo.click(); if (G.DRAFT.strokes.length !== n0 + 1) issues.push('brouillon : Tout effacer ne s\'annule pas');
    if (redo.disabled) issues.push('brouillon : Rétablir grisé alors qu\'il reste un pas à rétablir');
    document.getElementById('btnDraftClear').click();
    /* point : il s'aimante sur un nœud du quadrillage, prend un nom et s'inscrit dans « Mes points » */
    const [x0, y0, size] = G.W.C.view, at = (x, y) => [(x - x0) / size, 1 - (y - y0) / size];
    const tap = (x, y) => { const f = at(x, y); ev('pointerdown', ...f); ev('pointerup', ...f); };
    const drag = (a, b) => { const fa = at(...a), fb = at(...b); ev('pointerdown', ...fa); for (let i = 1; i <= 8; i++) ev('pointermove', fa[0] + (fb[0] - fa[0]) * i / 8, fa[1] + (fb[1] - fa[1]) * i / 8); ev('pointerup', ...fb); };
    const tool = k => document.querySelector(`#draftTools [data-tool="${k}"]`).click(), kit = k => document.querySelector(`#draftTools [data-kit="${k}"]`).click();
    const cx = Math.round(x0 + size / 2), cy = Math.round(y0 + size / 2), last = () => G.DRAFT.strokes[G.DRAFT.strokes.length - 1];
    tool('point'); tap(cx + 0.2, cy - 0.15);
    if (!last() || !last().pt || last().pt[0] !== cx || last().pt[1] !== cy) issues.push('brouillon : le point ne s\'aimante pas sur le quadrillage');
    if (document.querySelectorAll('#draftPts .draft-pt').length !== 1) issues.push('brouillon : le point n\'apparaît pas dans « Mes points »');
    if (!document.getElementById('draftGoalClue').textContent) issues.push('brouillon : l\'objectif n\'est pas rappelé à côté du plan');
    /* règle : le stylo posé près de son bord trace droit, le long du bord */
    tool('pen'); kit('ruler');
    const R = { ...G.TROUSSE.ruler }; if (!R.on) issues.push('trousse : la règle ne sort pas');
    drag([R.x + 0.5, R.y + 0.15], [R.x + 3.02, R.y + 0.3]);
    { const t = last(); if (!t.pts || t.pts.length !== 2 || Math.abs(t.pts[0][1] - R.y) > 1e-6 || Math.abs(t.pts[1][1] - R.y) > 1e-6 || Math.abs(t.pts[1][0] - (R.x + 3)) > 1e-6) issues.push('trousse : le trait ne suit pas le bord de la règle'); }
    /* stylo actif : il garde son curseur sur la règle et trace contre le bord, même posé sur le corps de la règle */
    ev('pointermove', ...at(R.x + 1, R.y - 0.3)); if (!cv.style.cursor.includes('svg')) issues.push('trousse : le stylo devient une main en approchant de la règle (' + cv.style.cursor + ')');
    { const n0 = G.DRAFT.strokes.length; drag([R.x + 4, R.y - 0.2], [R.x + 6, R.y - 0.25]);
      if (G.DRAFT.strokes.length !== n0 + 1 || Math.abs(last().pts[1][1] - R.y) > 1e-6 || G.TROUSSE.ruler.x !== R.x) issues.push('trousse : impossible de tracer contre la règle, stylo posé sur elle'); }
    ev('pointermove', ...at(R.x + 1, R.y - 0.8)); if (cv.style.cursor !== 'grab') issues.push('trousse : stylo actif, loin des graduations, la règle devrait se prendre (' + cv.style.cursor + ')');
    /* aucun outil : la main prend la règle ; pendant le geste elle suit le doigt sans palier, l'aimant n'agit qu'au lâcher */
    tool('pen'); if (G.DRAFT.tool !== null) issues.push('brouillon : le stylo ne se désactive pas en recliquant');
    ev('pointermove', 0.9, 0.05); if (cv.style.cursor !== 'default') issues.push('brouillon : curseur d\'outil alors qu\'aucun outil n\'est actif');
    ev('pointermove', ...at(R.x + 1, R.y - 0.4)); if (cv.style.cursor !== 'grab') issues.push('trousse : pas de curseur main sur la règle (' + cv.style.cursor + ')');
    ev('pointerdown', ...at(R.x + 1, R.y - 0.4)); ev('pointermove', ...at(R.x + 1.37, R.y - 0.4));
    if (Math.abs(G.TROUSSE.ruler.x - (R.x + 0.37)) > 1e-6) issues.push('trousse : la règle avance par paliers pendant le geste');
    if (cv.style.cursor !== 'grabbing') issues.push('trousse : pas de curseur main fermée pendant le déplacement');
    ev('pointermove', ...at(R.x + 1, R.y - 0.4)); ev('pointerup', ...at(R.x + 1, R.y - 0.4));
    drag([R.x + 1, R.y - 0.4], [R.x + 2, R.y + 2.6]);   /* prise par le corps : la règle se déplace et son zéro s'aimante au lâcher */
    if (G.TROUSSE.ruler.x !== R.x + 1 || G.TROUSSE.ruler.y !== R.y + 3) issues.push('trousse : la règle ne se déplace pas');
    kit('ruler'); if (G.TROUSSE.ruler.on) issues.push('trousse : la règle ne se range pas');
    /* zoom : la molette agrandit autour du curseur, la main fait glisser le plan, « Tout voir » revient au plan entier */
    { const f = at(cx, cy); cv.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, clientX: r.left + r.width * f[0], clientY: r.top + r.height * f[1], bubbles: true, cancelable: true }));
      const V = G.DRAFT.view; if (!V || V[2] >= size) issues.push('brouillon : la molette ne zoome pas');
      else { ev('pointerdown', 0.5, 0.5); ev('pointermove', 0.4, 0.5); ev('pointerup', 0.4, 0.5); if (!(G.DRAFT.view[0] > V[0])) issues.push('brouillon : le plan zoomé ne glisse pas sous la main'); }
      { tool('pen'); const V1 = G.DRAFT.view, n0 = G.DRAFT.strokes.length, rc = (type, fx) => cv.dispatchEvent(new PointerEvent(type, { clientX: r.left + r.width * fx, clientY: r.top + r.height * 0.5, pointerId: 1, button: 2, bubbles: true }));
        rc('pointerdown', 0.5); rc('pointermove', 0.55); rc('pointerup', 0.55); tool('pen');   /* vers la droite : le plan revient */
        if (!G.DRAFT.view || !(G.DRAFT.view[0] < V1[0]) || G.DRAFT.strokes.length !== n0) issues.push('brouillon : le clic droit ne fait pas glisser le plan quand le stylo est actif'); }
      document.getElementById('btnDraftZoomFit').click(); if (G.DRAFT.view) issues.push('brouillon : « Tout voir » ne rétablit pas le plan entier'); }
    tool('pen');
    /* compas : un quart de tour en tenant le crayon trace un arc dont tous les points sont à un rayon du centre */
    kit('compass');
    { const K = G.TROUSSE.compass, n0 = G.DRAFT.strokes.length, f0 = at(K.x + K.r, K.y + 0.5);
      ev('pointerdown', ...f0); for (let i = 1; i <= 12; i++) { const t = i / 12 * Math.PI / 2; ev('pointermove', ...at(K.x + (K.r + 0.3) * Math.cos(t + 0.1), K.y + (K.r + 0.3) * Math.sin(t + 0.1))); } ev('pointerup', ...f0);
      const arc = G.DRAFT.strokes.length === n0 + 1 ? last() : null;
      if (!arc || arc.pts.length < 8 || arc.pts.some(q => Math.abs(Math.hypot(q[0] - K.x, q[1] - K.y) - K.r) > 1e-6)) issues.push('trousse : le compas ne trace pas un arc de cercle');
      kit('compass'); }
    /* rapporteur : verrouillé, toucher son bord pose une marque à la graduation visée */
    kit('prot');
    { const T = G.TROUSSE.prot, k = 1024 / size; tap(T.x, T.y + 48 / k);
      if (!T.locked) issues.push('trousse : le cadenas du rapporteur ne verrouille pas');
      const d = 190 / k, a = 50 * Math.PI / 180; tap(T.x + d * Math.cos(a), T.y + d * Math.sin(a));
      if (!last().mark || last().mark !== '50°') issues.push('trousse : marque du rapporteur attendue à 50°, obtenu ' + (last().mark || 'rien'));
      kit('prot'); }
    document.getElementById('btnDraftClear').click();
    G.closeDraft();
  }
  G.setMode('express'); if (G.DRAFT.strokes.length) issues.push('brouillon : pas effacé à la nouvelle affaire'); G.setMode('story');
  const fig = G.questionFigure('Quelle distance sépare A(9 ; 2) de B(8 ; 6) ?');
  if (!fig || (fig.match(/<circle/g) || []).length !== 2) issues.push('schéma : points de la question non dessinés');
  /* calculatrice */
  for (const [e, v] of [['3² + 4²', 25], ['√(9 + 16)', 5], ['7 ÷ 2', 3.5], ['2 × (3 − 5)', -4], ['1,5 × 4', 6]]) { let r; try { r = G.evaluate(e); } catch (err) { r = err.message; } if (r !== v) issues.push(`calculatrice : ${e} = ${r}`); }
  try { G.evaluate('5 ÷ 0'); issues.push('calculatrice : division par zéro acceptée'); } catch (err) { /* attendu */ }
  /* erreurs expliquées */
  const c = { at: [3, 7] };
  if (!/inversé/.test(G.explainMiss(c, [7, 3]).text)) issues.push('erreur : inversion abscisse/ordonnée non détectée');
  if (!/abscisse est la bonne/.test(G.explainMiss(c, [3, 5]).text)) issues.push('erreur : abscisse juste non signalée');
  if (!/entre deux points/.test(G.explainMiss(c, [3.5, 5.5]).text)) issues.push('erreur : position hors quadrillage non signalée');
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
  G.SAVE.pets = { home: ['filou'], walk: 'filou', names: {} }; G.dressPlayer(); for (let i = 0; i < 30; i++) G.step(1 / 30);
  if (!G.W.pets.some(p => p.ofPlayer)) issues.push('le compagnon ne suit pas le détective');
  /* chats de Pythagoria : refus d'une case hors de sa table, accord trop grand, puis bonne solution */
  G.loadCity('pytha', { quiet: true, snap: true }); G.setMode('express');
  const X = G.caseContext(); let cc; for (let k = 0; k < 400 && (!cc || cc.id !== 'chatsMultiples' || cc.cats.length !== 2); k++) cc = G.makeCase(X, 2);
  if (cc && cc.id === 'chatsMultiples') {
    G.EXPRESS.cur = null; G.setMode('express'); G.EXPRESS.cur = cc; G.EXPRESS.running = true; G.EXPRESS.found = []; G.EXPRESS.errs = 0;
    G.spawnCatsForTest(cc);
    const go = g => { const t = G.toWorld(g); G.W.player.x = t[0]; G.W.player.y = t[1]; G.doAction(); };
    const n0 = Number(cc.cats[0].label), bad = [1, 1]; for (let v = 1; v <= 12; v++) if (v % n0) { bad[0] = v; break; }
    go(bad); if (G.EXPRESS.cats[0].at) issues.push('chats : un chat a accepté une case hors de sa table');
    go(cc.goalCells[0]); go(cc.goalCells[1]);
    if (G.EXPRESS.running) issues.push('chats : la bonne solution ne résout pas l\'affaire');
  } else issues.push('chats : affaire introuvable');
  G.setMode('story');
  /* vue « Dans ses pas » : fermée sans réserve, gagnée avec 3 étoiles, qui se vide en l'utilisant */
  G.closeDlgForTest(); const rv = G.povReserve(); rv.sec = 0; rv.seen = false; G.setPov(false);
  G.togglePas(true); if (G.POV.on) issues.push('dans ses pas : ouverte sans réserve');
  if (G.earnPov(2)) issues.push('dans ses pas : gagnée avec 2 étoiles');
  const won = G.earnPov(3); if (!won || !won.first || rv.sec !== 120) issues.push('dans ses pas : 3 étoiles ne rapportent pas 2 minutes');
  if (G.earnPov(3).first) issues.push('dans ses pas : annonce de déblocage répétée');
  rv.sec = 0.5; G.togglePas(true); if (!G.POV.on) issues.push('dans ses pas : refusée malgré la réserve');
  for (let i = 0; i < 30; i++) G.step(1 / 30);
  if (G.POV.on || rv.sec !== 0) issues.push('dans ses pas : la réserve ne se vide pas');
  rv.sec = 9999; G.earnPov(3); if (rv.sec > 600) issues.push('dans ses pas : réserve non plafonnée');
  /* question d'un objet : pavé numérique, la réponse n'est jamais affichée, XP une seule fois par sorte d'objet */
  { G.closeDlgForTest(); const o = G.W.C.looks.find(l => l.ask && l.k === 'lamp'), P = G.W.player, xp0 = G.SAVE.xp || 0;
    if (!o) issues.push('objet : aucun lampadaire à question');
    else {
      const ask = () => { P.x = o.x + 0.12; P.y = o.y; P.path = null; G.S.dlg = null; G.doAction(G.LOOK_FOR_TEST(o)); };
      ask(); document.querySelector('#dlgFoot .pbtn').click();
      const inp = document.querySelector('.num-in'), ok = document.querySelector('.num-ok'), why = () => document.getElementById('dlgWhy').textContent;
      if (!inp) issues.push('objet : pas de pavé numérique');
      else {
        inp.value = String(o.ask.answer + 5); ok.click();
        if (!/Trop grand/.test(why()) || why().includes(String(o.ask.answer))) issues.push('objet : correction fausse ou qui donne la réponse');
        inp.value = String(o.ask.answer); ok.click();
        if ((G.SAVE.xp || 0) - xp0 !== 3) issues.push(`objet : ${(G.SAVE.xp || 0) - xp0} XP au lieu de 3 après une erreur`);
        G.closeDlgForTest(); ask(); document.querySelector('#dlgFoot .pbtn')?.click();
        if (document.querySelector('.num-in') && G.S.dlg) issues.push('objet : question reposée');
        G.closeDlgForTest();
      }
    } }
  /* villes ouvertes une à une, accueil */
  const [c0, c1, c2] = G.CITY_ORDER;
  for (const id of G.CITY_ORDER) Object.assign(G.prog(id), { step: 0, intro: true });
  if (!G.cityUnlocked(c0) || G.cityUnlocked(c1)) issues.push('villes : ouverture initiale');
  G.prog(c0).step = G.QUESTS[c0].steps.length;
  if (!G.cityUnlocked(c1) || G.cityUnlocked(c2)) issues.push('villes : la suivante ne s\'ouvre pas');
  G.openHome(); const chips = [...document.querySelectorAll('#cityRow .city-chip')];
  if (chips.length !== G.CITY_ORDER.length || !chips[2].disabled || chips[1].disabled) issues.push('accueil : frise des villes');
  chips[1].click();
  if (G.W.id !== c1 || G.EXPRESS.mode !== 'story' || document.getElementById('homeModal').classList.contains('show')) issues.push('accueil : la frise ne lance pas la ville');
  G.closeDlgForTest(); G.openHome(); document.querySelector('.mode-card[data-mode="express"] .pbtn').click();
  if (G.EXPRESS.mode !== 'express' || !G.EXPRESS.running) issues.push('accueil : la carte « Affaire express » ne lance pas d\'affaire');
  G.setMode('story');
  { /* la découverte : au bon point la caméra plonge, la trace apparaît et reste, le détective recule d'un pas ; puis la vue revient */
    const run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, drawn = () => { const I = []; G.pushTraces(I); return I.length; };
    for (const id of G.CITY_ORDER) { const d = G.CITY_DEFS[id]; if (!d.showAxes && id !== 'pytha' && id !== 'totem') issues.push(`${id} : les énoncés donnent des coordonnées, mais on ne voit pas les axes`); }   /* Pythagoria a sa table, le Totem ses runes */
    for (const id of G.CITY_ORDER) G.QUESTS[id].steps.forEach((st, i) => { if (st.trace && !G.traceKnown(st.trace)) issues.push(`trace inconnue : ${id}, étape ${i + 1} (« ${st.trace} »)`); if (st.trace && st.who) issues.push(`${id}, étape ${i + 1} : une trace et un témoin au même point`); });
    const id = 'hameau', p = G.prog(id); p.intro = true; p.step = 1; G.loadCity(id, { quiet: true, snap: true }); G.closeDlgForTest();
    const st = G.QUESTS[id].steps[1], t = G.toWorld(st.at), P = G.W.player, cat = G.W.npcs.find(n => n.cat);
    const n0 = drawn();   /* les indices parasites, eux, sont là dès l'arrivée ; la trace de l'étape, non */
    if (!G.W.C.decoys.length || !n0) issues.push('indices parasites : aucun dans le Hameau');
    if (!cat || !cat.hidden) issues.push('voleur : il devrait rester caché tant qu\'on ne l\'a pas trouvé');
    P.x = t[0]; P.y = t[1]; P.path = null; run(3); G.doAction();
    if (!G.S.dlg || !G.REV.cur) issues.push('découverte : pas de fenêtre ou pas de plongée au bon point');
    else {
      if (!(G.S.tZoom > 3.2) || G.S.follow) issues.push('découverte : la caméra ne plonge pas sur le point');
      if (!document.querySelector('#dlgFig .dlg-trace')) issues.push('découverte : la trace n\'est pas dessinée dans la fenêtre');
      run(40);
      if (drawn() <= n0) issues.push('découverte : la trace n\'apparaît pas');
      if (Math.hypot(P.x - t[0], P.y - t[1]) < 0.15) issues.push('découverte : le détective reste debout sur la trace');
      if (document.getElementById('btnRecenter').classList.contains('show')) issues.push('découverte : le bouton Recentrer ne doit pas s\'afficher');
      while (G.S.dlg) G.doAction();
      run(40);
      if (G.REV.cur || !G.S.follow || Math.abs(G.S.tZoom - 3) > 0.01) issues.push('découverte : la vue ne revient pas après la fenêtre');
      if (p.step !== 2 || drawn() <= n0) issues.push('trace : elle devrait rester au sol une fois trouvée');
    }
    const c = G.toWorld(G.QUESTS[id].steps[2].at); P.x = c[0]; P.y = c[1] - 0.3; P.path = null; run(3); G.doAction(); run(60);
    if (!cat || cat.hidden) issues.push('voleur : il ne sort pas de sa cachette quand on le trouve');
    G.closeDlgForTest(); run(5);
    if (G.REV.cur) issues.push('découverte : elle continue après une fenêtre fermée');
    p.step = 0; p.stars = [];
  }
  { /* interroger le témoin d'une étape à venir quand on en cherche un autre : il ne dit rien, garde son nom, et l'essai compte une fois */
    const id = 'village', p = G.prog(id); p.intro = true; p.step = 0; p.fails = 0; p.met = []; G.loadCity(id, { quiet: true, snap: true }); G.closeDlgForTest();
    const q = G.QUESTS[id], cur = q.steps[0], later = G.W.npcs.find(n => n.step > 0 && !n.hidden && !n.cat), P = G.W.player;
    if (cur.who && later) {
      const talk = () => { P.x = later.x + 0.45; P.y = later.y; P.path = null; for (let i = 0; i < 3; i++) G.step(1 / 30); G.doAction(); const d = G.S.dlg; G.closeDlgForTest(); return d; };
      const d = talk();
      if (!d || !/Mauvais témoin/.test(d.pages[0].who) || p.fails !== 1) issues.push(`mauvais témoin : devrait compter une erreur (${p.fails}) sans donner son nom`);
      if (p.met.length) issues.push('mauvais témoin : son nom ne doit pas être révélé');
      talk(); if (p.fails !== 1) issues.push('mauvais témoin : le même ne compte qu\'une fois par étape');
    } else issues.push('mauvais témoin : pas de cas à tester dans le Village');
    p.fails = 0; p.step = 0;
  }
  { /* héler un passant : il s'arrête et attend, le détective le rejoint, la conversation commence */
    G.loadCity('grid', { quiet: true, snap: true }); G.closeDlgForTest();
    const run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, P = G.W.player;
    const w = G.W.walkers.slice().sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[0];
    G.hailWalker(w); let n = 0; while (!G.S.dlg && n++ < 1500) run(1);
    if (!G.S.dlg || !/passant/i.test(G.S.dlg.pages[0].who)) issues.push('passant hélé : la conversation ne commence pas');
    else if (Math.hypot(w.x - P.x, w.y - P.y) > 0.7 || w.path) issues.push('passant hélé : il ne s\'est pas arrêté près du détective');
    G.closeDlgForTest(); run(5);
    const w2 = G.W.walkers.find(o => o !== w); G.hailWalker(w2); run(10); G.onTap(5, 5); if (G.W.hailed) issues.push('passant hélé : un clic ailleurs devrait le laisser repartir');
    P.path = null;
  }
  return [{ city: 'progression', issues }];
})()
