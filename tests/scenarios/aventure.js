/* Exécuté DANS la page. Mode Aventure : chaque chapitre est mis en place puis joué jusqu'au bout avec les vrais gestes
   (ramasser, vérifier une case, taper le code, pousser les caisses en suivant la solution du solveur). */
(async () => {
  const G = window.IsoMacro, out = [];
  localStorage.clear();
  const place = (x, y) => { const P = G.W.player; P.x = x; P.y = y; P.path = null; };
  const act = () => { const a = G.findInteract(); if (a && a.kind === 'adv') G.doAction(); return a && a.kind === 'adv' ? a : null; };
  /* répond juste à toutes les pages du dialogue ouvert : bonne option d'un quiz, bonne valeur au pavé, bouton marqué « good » */
  const solveDlg = () => {
    for (let n = 0; n < 16 && G.S.dlg; n++) {
      const d = G.S.dlg, pg = d.pages[d.i];
      if (pg.quiz && !d.solved) document.querySelectorAll('#dlgOpts .dlg-opt')[pg.quiz.ok].click();
      else if (pg.num && !d.solved) { document.querySelector('.num-in').value = String(pg.num.answer).replace('.', ','); document.querySelector('.num-ok').click(); }
      else { const bs = [...document.querySelectorAll('#dlgFoot .pbtn')], k = (pg.buttons || []).findIndex(b => b.good); (k >= 0 ? bs[k] : bs[bs.length - 1]).click(); }
    }
  };
  G.PASS.instant = true;   /* les portes se passent sans animation : le test n'attend pas les images */
  { const ids = G.CHAPTERS.map(c => c.id), dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) out.push({ city: 'chapitres', issues: [`identifiants en double (clés de sauvegarde) : ${dup.join(', ')}`] }); }
  for (let i = 0; i < G.CHAPTERS.length; i++) {
    const ch = G.CHAPTERS[i], issues = [];
    if (ch.type === 'depart') { out.push({ city: ch.id, issues }); continue; }   /* le départ guidé a son propre scénario (depart.js) */
    G.advGoto(i); G.closeDlgForTest();
    const st = G.ADV.st, W = G.W, C = W.C;
    if (!st) { out.push({ city: ch.id, issues: ['chapitre non mis en place'] }); continue; }
    if (W.id !== ch.city) issues.push(`ville ${W.id} au lieu de ${ch.city}`);
    if (ch.type === 'collect') {
      if (st.items.length < st.wanted) issues.push(`seulement ${st.items.length} objet(s) posés sur ${st.wanted}`);
      if (new Set(st.items.map(it => it.label)).size !== st.items.length) issues.push('deux objets portent la même étiquette');
      for (const it of st.items) {
        const path = G.NAV.path(C.spawn.x, C.spawn.y, it.x, it.y), end = path && path[path.length - 1];
        if (!end || Math.hypot(end[0] - it.x, end[1] - it.y) > 0.55) issues.push(`objet ${it.label} inaccessible`);
        if (C.roadAt(it.x, it.y) > 0) issues.push(`objet ${it.label} sur une chaussée`);
      }
      /* une erreur volontaire : elle doit être comptée, et l'objet doit rester */
      const rest0 = st.items.filter(it => !it.taken), r0 = st.rounds[st.round], wrong = r0.sum ? null : rest0.find(it => !r0.ok(it, rest0));
      if (wrong) { place(wrong.x + 0.3, wrong.y); act(); if (st.errors !== 1 || wrong.taken) issues.push('mauvais objet accepté ou erreur non comptée'); }
      for (let n = 0; n < 60 && !st.done; n++) {
        const rest = st.items.filter(it => !it.taken), r = st.rounds[st.round]; let good;
        if (r.sum) {   /* total à atteindre : le premier sous-ensemble des objets restants qui fait exactement le compte */
          const need = r.sum - (st.total || 0), pickSet = (k, left) => { if (left === 0) return []; for (let j = k; j < rest.length; j++) if (rest[j].v <= left) { const sub = pickSet(j + 1, left - rest[j].v); if (sub) return [rest[j], ...sub]; } return null; };
          good = (pickSet(0, need) || [])[0];
        } else good = rest.find(it => r.ok(it, rest));
        if (!good) { issues.push('manche sans bon objet'); break; }
        place(good.x + 0.3, good.y); const a = act();
        if (!a || a.item !== good) { issues.push(`objet ${good.label} impossible à ramasser`); break; }
      }
    } else if (ch.type === 'suspects') {
      if (st.people.length !== 3 || st.people.filter(p => p.liar).length !== 1) issues.push('il faut trois suspects dont un seul menteur');
      const click = label => [...document.querySelectorAll('#dlgFoot button')].find(b => b.textContent.includes(label))?.click();
      const honest = st.people.find(p => !p.liar), liar = st.people.find(p => p.liar);
      place(honest.x + 0.4, honest.y); if (!act()) issues.push('suspect impossible à interroger'); click('je l\'accuse');
      if (st.done || st.errors !== 1) issues.push('accuser un innocent doit compter une erreur');
      G.closeDlgForTest(); place(liar.x + 0.4, liar.y); act(); click('je l\'accuse');
    } else if (ch.type === 'mystery') {
      const click = part => { const b = [...document.querySelectorAll('#dlgFoot button')].find(q => q.textContent.includes(part)); if (b) b.click(); return !!b; };
      if (ch.duo) {   /* à deux : le premier joueur cache le trésor sur le point où il se tient */
        if (st.pt) issues.push('point déjà choisi avant que le joueur ne le cache');
        const hide = G.toWorld([5, 4]); place(hide[0], hide[1]); const a0 = act(); G.closeDlgForTest();
        if (!a0 || !st.pt || st.pt[0] !== 5 || st.pt[1] !== 4) issues.push('trésor non caché au point choisi');
        if (Math.hypot(W.player.x - C.spawn.x, W.player.y - C.spawn.y) > 0.01) issues.push('le détective ne revient pas au départ');
      }
      for (let n = 0; n < 30; n++) { act(); if (!click('>')) break; }
      if (st.X[0] !== st.pt[0] || st.X[1] !== st.pt[0] || st.Y[0] !== st.pt[1] || st.Y[1] !== st.pt[1]) issues.push('les réponses ne mènent pas au point caché');
      G.closeDlgForTest(); const t = G.toWorld(st.pt); place(t[0], t[1]); act(); click('Il est ici');
    } else if (ch.type === 'chase') {
      if (st.route.length !== 5) issues.push(`poursuite de ${st.route.length - 1} course(s) au lieu de 4`);
      place(st.route[0].x, st.route[0].y); act(); if (st.errors !== 1) issues.push('se poster au mauvais point doit compter une erreur');
      for (let n = 0; n < 6 && !st.done; n++) { const t = st.route[st.k + 1]; place(t.x, t.y); if (!act()) { issues.push('impossible de se poster'); break; } }
    } else if (ch.type === 'table') {
      for (let n = 0; n < 10 && !st.done; n++) {
        const v = st.rounds[st.round].v, T = C.table; let cell = null;
        for (let a = 2; a <= T.n && !cell; a++) if (v % a === 0 && v / a <= T.n && v / a >= 1) cell = [a, v / a];
        if (!cell) { issues.push(`aucune case ne vaut ${v}`); break; }
        const t = G.toWorld(cell); place(t[0], t[1]); if (!act()) { issues.push('case impossible à vérifier'); break; }
      }
    } else if (ch.type === 'shop') {
      const door = st.door, path = door && G.NAV.path(C.spawn.x, C.spawn.y, door[0], door[1]), end = path && path[path.length - 1];
      if (!end || Math.hypot(end[0] - door[0], end[1] - door[1]) > 0.5) issues.push(`porte de « ${ch.poi} » inaccessible`);
      if (door) place(door[0], door[1]);
      if (!door || !act() || G.W.id !== 'boutique' || !G.ADV.st.inside) issues.push('boutique : impossible d\'entrer par la porte');
      else {
        G.closeDlgForTest();
        const B = G.SHOP_ROOM, at = x => place(x, B.standY);
        if (G.ADV.st.people.length !== G.ADV.st.clients.length) issues.push('boutique : la file des clients est incomplète');
        if (!G.NAV.path(B.door[0], B.door[1] + 0.4, B.slotX(0), B.standY)) issues.push('boutique : on ne peut pas passer derrière le comptoir');
        /* sortir puis rentrer : le chapitre continue où il en était */
        place(B.door[0], B.door[1]); act(); if (G.W.id !== ch.city || G.ADV.st.inside) issues.push('boutique : la porte ne fait pas sortir');
        if (G.S.dlg) issues.push('boutique : la consigne est redonnée en sortant');
        act(); G.closeDlgForTest(); if (G.W.id !== 'boutique') issues.push('boutique : impossible de rentrer');
        const s2 = G.ADV.st;
        if (ch.shop === 'bakery') {
          const take = v => { at(B.slotX(G.SHOP_COINS.indexOf(v))); return act(); };
          at(B.giveX); { const a0 = act(); if (a0) issues.push('boulangerie : on peut rendre un plateau vide'); }
          take(5); at(B.giveX); act();   /* 5 centimes ne sont jamais la bonne monnaie : une erreur, le même client reste */
          if (s2.errors !== 1 || s2.k !== 0) issues.push('boulangerie : une monnaie fausse devrait compter une erreur');
          at(B.binX); act(); if (s2.tray.length) issues.push('boulangerie : la corbeille ne vide pas le plateau');
          { const cam = G.curCam(), q = cam.proj(B.slotX(2), B.rowY, B.top + 0.05), tp = G.advTap(q.x, q.y, cam); if (!tp || Math.abs(tp.x - B.slotX(2)) > 1e-6) issues.push('boulangerie : le clic sur une pièce ne mène pas à elle'); }
          for (let n = 0; n < 6 && !s2.done; n++) {
            const c = s2.clients[s2.k]; let due = c.pay - c.price;
            for (const v of G.SHOP_COINS) while (due >= v) { if (!take(v)) { issues.push('boulangerie : pièce impossible à prendre'); break; } due -= v; }
            if (due) issues.push('boulangerie : monnaie impossible à composer avec le tiroir');
            at(B.giveX); act();
          }
          if (s2.extra) issues.push('boulangerie : le minimum de pièces n\'est pas reconnu');
        } else {
          for (let n = 0; n < 6 && !s2.done; n++) {
            const c = s2.clients[s2.k]; if (Math.abs(Math.round(c.answer * 100) - c.answer * 100) > 1e-6) issues.push(`boutique : prix ${c.answer} avec plus de deux décimales`);
            at(B.tillX); if (!act()) { issues.push('boutique : caisse inutilisable'); break; }
            solveDlg();
          }
        }
        if (!s2.done) issues.push('boutique : le chapitre ne se termine pas après le dernier client');
        for (let k = 0; k < 4 && G.S.dlg; k++) document.querySelector('#dlgFoot .pbtn')?.click();
      }
    } else if (ch.type === 'lift') {
      place(st.door[0], st.door[1]);
      if (!act() || G.W.id !== 'tour' || !G.ADV.st.inside) issues.push('tour : impossible d\'entrer');
      else {
        G.closeDlgForTest();
        const L = G.LIFT, s2 = G.ADV.st, cab = [(L.cab[0] + L.cab[2]) / 2, (L.cab[1] + L.cab[3]) / 2], zOf = n => (n - L.min) * L.H;
        if (!G.NAV.path(G.W.C.spawn.x, G.W.C.spawn.y, cab[0], cab[1])) issues.push('tour : la cabine est inaccessible depuis le hall');
        for (const r of s2.rounds) if (!Number.isInteger(r.target) || r.target < L.min || r.target > L.max) issues.push(`tour : l'étage ${r.target} n'existe pas`);
        if (s2.rounds.some((r, i) => r.target === (i ? s2.rounds[i - 1].target : 0))) issues.push('tour : un trajet ne change pas d\'étage');
        if (!s2.rounds.some(r => r.target < 0)) issues.push('tour : aucun étage négatif');
        place(cab[0], cab[1]);
        for (let n = 0; n < 8 && !s2.done; n++) {
          L.z = zOf(L.floor);   /* la cabine est arrivée */
          if (!act()) { issues.push('tour : panneau inutilisable'); break; }
          if (!document.querySelector('.num-sign')) issues.push('tour : pas de touche + / − sur le pavé');
          const want = s2.rounds[s2.round].target; solveDlg(); if (!s2.done && L.floor !== want) issues.push('tour : la cabine ne part pas vers le bon étage');
          if (n === 0 && !s2.done) {   /* arrivé à l'étage : on sort sur le palier, à la hauteur de la cabine, et l'escalier ramène dehors */
            L.z = zOf(L.floor); place(L.stairs[0], L.stairs[1]); const out = G.advAction();
            if (!out || !out.leave) issues.push('tour : pas de sortie par l\'escalier du palier');
            if (Math.abs(G.W.C.zAt(L.stairs[0], L.stairs[1]) - L.z) > 0.01) issues.push('tour : palier à la mauvaise hauteur');
            L.z = zOf(L.floor) - 0.3; if (!G.W.C.blocked(L.cab[0], cab[1])) issues.push('tour : la cabine en marche reste ouverte sur le palier'); L.z = zOf(L.floor);
            place(cab[0], cab[1]);
          }
        }
        if (!s2.done) issues.push('tour : chapitre non terminé');
        for (let k = 0; k < 4 && G.S.dlg; k++) document.querySelector('#dlgFoot .pbtn')?.click();
      }
    } else if (ch.type === 'tasks') {
      if (st.clock !== undefined && !Number.isInteger(st.clock)) issues.push('heure de départ non entière');
      for (let n = 0; n < 6 && !st.done; n++) {
        if (st.steps[st.i].chrono) {   /* épreuve chronométrée : on répond juste jusqu'à l'objectif, puis le temps s'écoule */
          const t = st.steps[st.i], c = t.chrono; place(t.x, t.y); if (!act() || !G.CHRONO.cur) { issues.push('chrono impossible à lancer'); break; }
          for (let k = 0; k < c.goal && G.S.dlg; k++) {
            const pg = G.S.dlg.pages[0]; if (!(pg.num && Number.isFinite(pg.num.answer))) { issues.push('chrono : question sans réponse'); break; }
            document.querySelector('.num-in').value = String(pg.num.answer).replace('.', ','); document.querySelector('.num-ok').click();
            const bs = [...document.querySelectorAll('#dlgFoot .pbtn')]; bs[bs.length - 1].click();
          }
          if (!G.CHRONO.cur || G.CHRONO.cur.good !== c.goal) issues.push('chrono : bonnes réponses non comptées');
          if (G.CHRONO.cur) G.CHRONO.cur.end = 0; G.step(1 / 30); solveDlg(); continue;
        }
        const t = st.steps[st.i], pages = t.pages(st);
        for (const pg of pages) {
          if (pg.quiz && (new Set(pg.quiz.opts).size !== pg.quiz.opts.length || pg.quiz.opts.length < 3 || pg.quiz.ok < 0)) issues.push(`quiz mal formé : ${pg.text.slice(0, 40)}`);
          if (pg.num && !(Number.isInteger(pg.num.answer) && pg.num.answer > 0)) issues.push(`réponse ${pg.num.answer} : un entier positif est attendu`);
          if (pg.buttons && pg.buttons.filter(b => b.good).length !== 1) issues.push('choix : il faut exactement une bonne réponse');
        }
        place(t.x, t.y); if (!act()) { issues.push('étape impossible à lancer'); break; }
        solveDlg();
      }
      if (!st.done) issues.push('chapitre à étapes non terminé');
      for (let k = 0; k < 4 && G.S.dlg; k++) document.querySelector('#dlgFoot .pbtn')?.click();
    } else if (ch.type === 'speed') {
      { const r = st.rounds[0], w = G.toWorld([r.target[0] === 3 ? 6 : 3, r.target[1]]); place(w[0], w[1]); act(); if (st.errors !== 1 || st.round !== 0) issues.push('vitesse : se poster au mauvais carrefour doit compter une erreur'); }
      for (let n = 0; n < 4 && !st.done; n++) {
        const r = st.rounds[st.round], w = G.toWorld(r.target), path = G.NAV.path(C.spawn.x, C.spawn.y, w[0], w[1]), end = path && path[path.length - 1];
        if (!end || Math.hypot(end[0] - w[0], end[1] - w[1]) > 0.4) issues.push(`carrefour (${r.target}) inaccessible`);
        place(w[0], w[1]); if (!act()) { issues.push('impossible de se poster'); break; }
      }
      if (!st.done) issues.push('poursuite non terminée');
      for (let k = 0; k < 4 && G.S.dlg; k++) document.querySelector('#dlgFoot .pbtn')?.click();
    } else if (ch.type === 'code') {
      const t = G.toWorld(ch.at); place(t[0], t[1]);
      if (!act()) issues.push('digicode introuvable');
      else {
        const inp = document.querySelector('.num-in'), ok = document.querySelector('.num-ok');
        if (!inp) issues.push('pas de pavé numérique');
        else { inp.value = String(st.answer + 1); ok.click(); if (document.getElementById('dlgWhy').textContent.includes(String(st.answer))) issues.push('la correction donne le code'); inp.value = String(st.answer); ok.click(); }
        for (let k = 0; k < 4 && G.S.dlg && !st.done; k++) document.querySelector('#dlgFoot .pbtn')?.click();
      }
    } else if (ch.type === 'soko') {
      const L = G.SOKO.def, maze = L.goal === 'exit', sol = maze ? [] : G.solveSoko(L);
      if (L.id !== ch.level) issues.push('mauvais niveau chargé');
      if (maze) {   /* labyrinthe : la sortie est atteignable, une impasse compte une erreur, la sortie valide le chapitre */
        const ex = G.SOKO.exit, path = G.NAV.path(C.spawn.x, C.spawn.y, ex[0] + 0.5, ex[1] + 0.5), end = path && path[path.length - 1];
        if (!end || Math.hypot(end[0] - ex[0] - 0.5, end[1] - ex[1] - 0.5) > 0.4) issues.push('sortie inaccessible');
        const d = G.SOKO.dead[0]; place(d.c + 0.5, d.r + 0.5); G.tickAdv(); G.tickAdv(); if (st.errors !== 1) issues.push('impasse : erreur non comptée (ou comptée deux fois)');
        place(ex[0] + 0.5, ex[1] + 0.5); if (!act()) issues.push('sortie sans action');
      }
      if (!sol) issues.push('niveau sans solution');
      else for (const mv of sol) {
        const k = G.SOKO.crates[mv.i]; place(k.c + 0.5 - mv.dc * 0.75, k.r + 0.5 - mv.dr * 0.75);
        const a = act();
        if (!a || !a.push || a.push.k !== k || a.push.dc !== mv.dc || a.push.dr !== mv.dr || !a.push.free) { issues.push('poussée impossible'); break; }
      }
      if (sol && sol.length > 1 && i === G.CHAPTERS.findIndex(c => c.type === 'soko')) { /* annuler un coup, sur le premier niveau rejoué */
        G.advGoto(i); G.closeDlgForTest(); const k = G.SOKO.crates[sol[0].i], c0 = k.c, r0 = k.r;
        place(k.c + 0.5 - sol[0].dc * 0.75, k.r + 0.5 - sol[0].dr * 0.75); act(); G.advUndo();
        const k2 = G.SOKO.crates[sol[0].i]; if (k2.c !== c0 || k2.r !== r0 || G.SOKO.moves !== 0) issues.push('Annuler le coup ne remet pas la caisse');
      }
    }
    if (!(G.advSave().done[ch.id] >= 1)) issues.push('chapitre non validé');
    G.closeDlgForTest();
    out.push({ city: ch.id, issues });
  }
  /* quitter l'aventure depuis l'Entrepôt ramène dans une ville de la grande enquête */
  const issues = [];
  G.advGoto(G.CHAPTERS.findIndex(c => c.type === 'soko')); G.closeDlgForTest(); G.setMode('story');
  if (!G.CITY_ORDER.includes(G.W.id)) issues.push(`resté dans ${G.W.id} après avoir quitté l'aventure`);
  if (G.findInteract().kind === 'adv') issues.push("action d'aventure encore proposée en grande enquête");
  out.push({ city: 'sortie', issues });
  return out;
})()
