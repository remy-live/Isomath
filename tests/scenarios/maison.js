/* Exécuté DANS la page. La maison du détective (game/maison.js) : chaque enquête a son trophée ; la maison grandit ; le lit et la bibliothèque y sont déjà ; chaque énigme de chaque livre a sa solution, que son dessin accepte ; un meuble se pose en écrivant ses coordonnées,
   se déplace, se range, et ne se pose ni dans un mur, ni sur un autre, ni en travers du passage ; toutes les places permises laissent la maison praticable ;
   trois animaux au plus, un seul en ville ; on quitte la maison pour jouer, et la dernière ville n'est pas oubliée. */
(async () => {
  const G = window.IsoMacro, $ = id => document.getElementById(id), out = [];
  let issues = []; const ok = (t, msg) => { if (!t) issues.push(msg); }, end = name => { out.push({ city: name, issues }); issues = []; };
  const steps = (n = 1) => { for (let i = 0; i < n; i++) G.step(1 / 30); }, solve = n => G.CITY_ORDER.forEach((id, i) => { G.prog(id).step = i < n ? G.QUESTS[id].steps.length : 0; });
  const type = s => { for (const k of s) G.placingKey({ key: k, preventDefault() {} }); }, talk = () => { if (G.S.dlg) G.closeDlgForTest(); };
  const go = (x, y) => { const [ox, oy] = [G.W.C.math.ox, G.W.C.math.oy], P = G.W.player; P.x = ox + x; P.y = oy + y; P.path = null; steps(2); };
  const reach = (x, y) => { const { ox, oy } = G.W.C.math, S = G.W.C.spawn, p = G.NAV.path(S.x, S.y, ox + x, oy + y), e = p && p[p.length - 1]; return !!e && Math.hypot(e[0] - ox - x, e[1] - oy - y) < 0.75; };
  const visible = id => $(id).checkVisibility();

  /* 1. les listes sont complètes */
  for (const id of G.CITY_ORDER) ok(G.TROPHIES[id] && G.trophyParts(id).length, `${id} : pas de trophée`);
  ok(new Set(G.FURNITURE.map(f => f.id)).size === G.FURNITURE.length && G.FURNITURE.every(f => f.label && f.txt && f.icon && (f.rug || f.make().length)), 'un meuble est incomplet');
  ok(G.ANIMALS.every(a => a.met && (a.from ? G.CITY_ORDER.includes(a.from) : a.grade)), 'un animal ne se rencontre nulle part');
  end('catalogue');

  /* 1 bis. les livres : chaque énigme est saine, a une réponse, et son dessin l'accepte */
  for (const b of G.BOOKS) { b.puzzles.forEach((q, i) => { const K = G.PUZZLES[q.kind || b.kind], name = `${b.title}, énigme ${i + 1}`;
    try {
      if (K.sound && !K.sound(q)) issues.push(`${name} : mal posée`);
      if (!K.ask(q) || !K.hint(q) || !/^<svg/.test(K.svg(q, K.start ? K.start(q) : null))) issues.push(`${name} : question, indice ou dessin manquant`);
      if (K.answer) { const v = K.answer(q); ok(Number.isInteger(v) && v >= 0 && v < 1000, `${name} : pas de réponse unique (${v})`); }
      else { const st = K.start(q), keys = K.solve(q); ok(keys && keys.length, `${name} : pas de solution`); for (const k of keys || []) K.tap(q, st, k); ok(st.done, `${name} : la solution n'est pas acceptée`); }
    } catch (e) { issues.push(`${name} : ${e.message}`); } }); }
  ok(G.CITY_ORDER.length <= 68, 'l\'étagère des trophées n\'a que 68 places') ; ok( new Set(G.BOOKS.map(b => b.id)).size === G.BOOKS.length, 'deux livres portent le même nom');
  /* ce que les solveurs ne jouent pas : un essai manqué puis une reprise, une autre solution valable, les messages, le moteur d'échecs */
  { const Z = G.PUZZLES, tr = G.BOOKS.find(b => b.id === 'riviere').puzzles[1], st = Z.traversee.start(tr);
    Z.traversee.tap(tr, st, 'b'); ok(st.fail, 'partir à vide devrait laisser le loup avec la chèvre'); ok(Z.traversee.tap(tr, st, 'b') === '' && !st.fail && st.boat === 0, 'après un drame, le premier toucher doit seulement tout remettre en place');
    const ti = { total: 200, n: 7, vals: [100, 50, 20, 10, 5] }, s2 = Z.monnaie.start(ti); let msg = ''; for (const v of [100, 50, 20, 20, 5, 5, 5]) msg = Z.monnaie.tap(ti, s2, 't' + v); ok(/2,05 €/.test(msg), `montant mal écrit : ${msg}`);
    const alt = { total: 100, n: 5, vals: [50, 20, 10, 5, 2, 1] }, s3 = Z.monnaie.start(alt); for (let i = 0; i < 5; i++) Z.monnaie.tap(alt, s3, 't20'); ok(s3.done, 'cinq pièces de 20 centimes font bien 1 €');
    const pos = f => G.parseFen(f), names = p => G.chessMoves(p).length;
    ok(names(pos('4r2k/8/8/8/8/8/4R3/4K3 w')) === 10, 'une tour clouée ne bouge que sur sa colonne'); ok(names(pos('7k/5Q2/6K1/8/8/8/8/8 b')) === 0 && !G.chessCheck(pos('7k/5Q2/6K1/8/8/8/8/8 b')), 'pat non reconnu');
    ok(G.chessMoves(pos('1r5k/P7/8/8/8/8/8/K7 w')).filter(m => m.promo).length === 8, 'un pion doit pouvoir se changer en quatre pièces, en avançant ou en prenant'); ok(!G.chessCheck(pos('8/8/8/8/8/8/n7/7k w')), 'sans roi, pas d\'échec'); }
  end('livres');

  /* 2. un nouveau joueur arrive chez lui */
  localStorage.clear(); solve(0); G.setMode('story'); G.loadCity('grid', { quiet: true, snap: true }); talk();
  const last = G.SAVE.last; G.enterMaison(); ok(G.W.id === 'maison' && G.SAVE.last === last, 'la maison efface la dernière ville'); ok(G.S.dlg, 'pas d\'accueil la première fois'); talk();
  steps(2); ok([...$('guideActs').children].map(b => b.textContent).join() === 'Meubles,Animaux,Trophées,Enquêter' && !visible('btnGuideAlt'), 'la bulle de la maison n\'est pas la bonne');
  ok(!['jardin', 'bureau', 'grenier'].some(G.roomOpen), 'des pièces sont déjà ouvertes');
  for (const [x, y, why] of [[1, 7, 'mur'], [2, 9, 'vitrine'], [9, 3, 'jardin'], [10, 7, 'bureau'], [0, 0, 'dehors'], [13, 13, 'dehors']]) ok(G.whyNot('fauteuil', x, y), `fauteuil accepté en (${x} ; ${y}) : ${why}`);
  const put = G.maisonSave().put, n0 = put.length;
  ok(['lit', 'bibliotheque'].every(id => put.some(q => q.id === id)), 'il manque le lit ou la bibliothèque à l\'emménagement');
  G.startPlacing('fauteuil'); steps(1); ok(visible('placeBar') && !visible('guide'), 'la barre de pose ne s\'affiche pas seule'); type('4;8'); steps(3);
  ok($('placeX').textContent === '4' && $('placeY').textContent === '8' && !$('btnPlaceOk').disabled, 'les coordonnées écrites ne sont pas prises'); $('btnPlaceOk').click(); steps(2);
  const fa = put[n0]; ok(put.length === n0 + 1 && fa.x === 4 && fa.y === 8 && !visible('placeBar') && !G.W.frozen, 'le fauteuil n\'est pas posé en (4 ; 8)');
  ok(G.whyNot('table', 4, 8) && !G.whyNot('tapis', 4, 8), 'un tapis doit pouvoir aller sous un meuble, un meuble non');
  ok(G.putFurniture('piano', 6, 7, 0) && put.length === n0 + 1, 'un piano sans argent');
  G.startPlacing('fauteuil', fa); type('5'); type(';7'); G.placingKey({ key: 'Enter', preventDefault() {} }); ok(put.length === n0 + 1 && fa.x === 5 && fa.y === 7, 'le fauteuil ne se déplace pas');
  go(5, 7.55); let a = G.findInteract(); ok(a.kind === 'maison' && a.what === 'meuble', `rien à faire devant le fauteuil (${a.kind})`); G.doMaison(a); ok(G.S.dlg, 'le fauteuil ne dit rien'); document.querySelector('#dlgFoot .pbtn').click(); ok(G.maisonSave().put.length === n0, 'le fauteuil ne se range pas'); talk();
  /* le lit : on y dort, on ne le range pas ; la bibliothèque : on y lit */
  go(2.6, 6.45); a = G.findInteract(); ok(a.what === 'meuble' && a.o.id === 'lit', `pas de lit (${a.what})`); if (a.o) G.doMaison(a); ok(G.S.dlg && ![...document.querySelectorAll('#dlgFoot .pbtn')].some(b => /Ranger/.test(b.textContent)), 'le dernier lit se range'); talk();
  go(6.45, 6.35); a = G.findInteract(); ok(a.what === 'meuble' && a.o.id === 'bibliotheque', `pas de bibliothèque (${a.what})`); if (a.o) G.doMaison(a); ok(visible('livresModal'), 'les livres ne s\'ouvrent pas');
  { const c0 = G.coinsLeft(), b = G.BOOKS.find(q => q.id === 'cubes'); document.querySelector('[data-book="cubes"]').click(); const press = k => document.querySelector(`#livresBody [data-key="${k}"]`).click();
    press('9'); press('OK'); ok(G.coinsLeft() === c0 && !G.bookSave().done.cubes, 'une réponse fausse est acceptée'); for (const k of String(G.PUZZLES.cubes.answer(b.puzzles[0]))) press(k); press('OK'); ok(G.coinsLeft() === c0 + 1, 'une énigme résolue ne rapporte pas sa pièce');
    document.querySelector('[data-go="0"]').click(); for (const k of String(G.PUZZLES.cubes.answer(b.puzzles[0]))) press(k); press('OK'); ok(G.coinsLeft() === c0 + 1, 'une énigme rapporte deux fois'); $('btnLivresBack').click();
    document.querySelector('[data-book="mat1"]').click(); for (const k of G.PUZZLES.mat.solve(G.BOOKS.find(q => q.id === 'mat1').puzzles[0])) document.querySelector(`#livresBody [data-k="${k}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); ok(G.bookSave().done.mat1 && G.coinsLeft() === c0 + 2, 'le mat joué sur l\'échiquier n\'est pas compté'); $('btnCloseLivres').click(); }
  go(5.5, 9.1); a = G.findInteract(); ok(a.what === 'trophees', `pas d'étagère (${a.what})`); G.doMaison(a); ok(visible('maisonModal'), 'le panneau des trophées ne s\'ouvre pas'); $('btnCloseMaison').click();
  go(2.6, 8.6); a = G.findInteract(); ok(a.what === 'compas', `pas de vitrine (${a.what})`); if (a.what) G.doMaison(a); talk();
  end('emménager');

  /* 3. elle grandit, et reste praticable avec tous ses meubles */
  for (const [n, room] of [[2, 'jardin'], [6, 'bureau'], [12, 'grenier']]) { solve(n - 1); ok(!G.roomOpen(room), `${room} ouvert trop tôt`); solve(n); ok(G.roomOpen(room), `${room} fermé après ${n} enquêtes`); G.enterMaison(); G.loadCity('maison', { quiet: true, snap: true }); talk(); ok(reach(4.5, 3) && reach(5.5, 9), `après ${n} enquêtes, on ne circule plus`); }
  ok(/escalier/.test(G.whyNot('piano', 12, 9)), 'la place de l\'escalier doit être gardée dès que le bureau existe');
  solve(1); ok(G.roomOpen('grenier') && G.roomOpen('jardin'), 'une pièce gagnée doit rester ouverte quand on rejoue une enquête');
  solve(G.CITY_ORDER.length); G.CITY_ORDER.forEach(id => { G.prog(id).coins = 40; }); G.loadCity('maison', { quiet: true, snap: true });
  { const c0 = G.coinsLeft(); ok(!G.putFurniture('plante', 3, 8, 0) && G.coinsLeft() < c0, 'une plante posée doit être payée'); const c1 = G.coinsLeft(), q = G.maisonSave().put.find(p => p.id === 'plante'); ok(!G.putFurniture('plante', 6, 8, 0, q) && G.coinsLeft() === c1, 'déplacer un meuble doit être gratuit'); G.maisonSave().put = G.maisonSave().put.filter(p => p !== q); ok(!G.putFurniture('plante', 3, 8, 0) && G.coinsLeft() === c1, 'reposer un meuble rangé doit être gratuit'); }
  G.maisonSave().put.push({ id: 'meuble-disparu', x: 3, y: 7, r: 0 }); G.petSave().home.push('animal-disparu'); G.petSave().walk = 'animal-disparu'; G.loadCity('maison', { quiet: true, snap: true }); steps(3); ok(G.maisonTargets().length > 0 && G.W.id === 'maison' && G.petSave().walk === null, 'un identifiant inconnu dans la sauvegarde casse la maison');
  for (const [x, y, name] of [[7, 3, 'jardin'], [10.5, 7.5, 'bureau'], [10.5, 11.5, 'grenier']]) ok(reach(x, y), `${name} hors d'atteinte`);
  let blocked = 0; for (const [x, y] of [[4, 6], [5, 6], [3, 6], [6, 6]]) if (/passage/.test(G.putFurniture('bibliotheque', x, y, 0))) blocked++;
  ok(reach(4.5, 3) && reach(5.5, 9), 'des meubles barrent la porte'); G.maisonSave().put = [];
  for (const f of G.FURNITURE) { let done = false; for (let y = 1; y < 14 && !done; y++) for (let x = 1; x < 14 && !done; x += 1) if ((f.rug || (x + y) % 2) && !G.whyNot(f.id, x, y)) done = !G.putFurniture(f.id, x, y, 1); ok(done, `${f.label} : aucune place`); }
  for (const p of G.maisonSave().put) ok(reach(p.x, p.y), `${p.id} en (${p.x} ; ${p.y}) : hors d'atteinte`);
  end('meubler');

  /* 4. les animaux */
  const pets = G.petSave(); pets.home = []; pets.walk = null; const [p1, p2, p3, p4] = G.ANIMALS.filter(G.petMet).map(q => q.id);
  ok(G.adoptPet(p1) && G.adoptPet(p2) && G.adoptPet(p3) && !G.adoptPet(p4), 'on doit pouvoir adopter trois animaux, pas quatre'); G.walkPet(p2); G.loadCity('maison', { quiet: true, snap: true });
  ok(G.W.pets.filter(d => d.petId).length === 3 && !G.W.player.pet, 'à la maison, les trois animaux sont chez eux et aucun ne suit'); steps(900);
  for (const d of G.W.pets) ok(d.x > 0 && G.NAV.free(d.x, d.y), `${d.petId} est dans un obstacle`);
  { const d = G.W.pets[0], n = G.W.C.math; go(d.x - n.ox, d.y - n.oy + 0.2); const t = G.maisonTargets().find(q => q.o === d); G.doMaison(t); steps(3); ok((G.W.hearts || []).length > 0, 'pas de cœurs quand on caresse un animal'); G.loadCity('hameau', { quiet: true, snap: true }); steps(90); ok(!(G.W.hearts || []).length, 'les cœurs restent à l\'écran après la sortie'); G.loadCity('maison', { quiet: true, snap: true }); }
  G.leavePet(p1); ok(G.petSave().home.length === 2 && G.adoptPet(p4), 'après un départ au refuge, une place se libère');
  for (const an of G.ANIMALS) { G.petSave().home = [an.id]; G.petSave().walk = an.id; G.loadCity('hameau', { quiet: true, snap: true }); steps(4); ok(G.W.player.pet && G.W.player.pet.kind === an.kind, `${an.name} n'accompagne pas le détective`); }
  end('animaux');

  /* 5. on repart jouer */
  G.goMaison(); ok(G.W.id === 'maison', 'on ne revient pas à la maison'); steps(1); [...$('guideActs').children].find(b => b.textContent === 'Enquêter').click(); talk(); steps(2); ok(G.CITY_ORDER.includes(G.W.id) && !/maison/i.test($('guideText').textContent), 'le bouton Enquêter ne ramène pas en ville');
  for (const m of ['express', 'aventure', 'depart']) { G.setMode('story'); G.goMaison(); G.setMode(m); talk(); steps(2); ok(G.W.id !== 'maison', `le mode ${m} se joue dans la maison`); }
  G.setMode('story'); end('repartir');
  localStorage.clear(); return out;
})()
