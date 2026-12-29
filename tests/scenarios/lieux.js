/* Exécuté DANS la page. Les lieux (world/lieu.js) et leurs manipulations (game/gadgets.js), pour chaque lieu qui en déclare :
   chaque manipulation s'atteint à pied depuis l'entrée (passages ouverts), se déclenche avec le bouton d'action, pose sa question (qui accepte sa réponse),
   emmène le détective et le repose sur une case libre ; les objets se ramassent, les dalles ouvrent leurs portes ; tout essayé, le lieu donne ses pièces ;
   chaque passage mène à un lieu qui existe et se franchit quand ce lieu est ouvert. */
(async () => {
  const G = window.IsoMacro, out = [];
  G.PASS.instant = true;
  const solveDlg = () => { for (let pass = 0; pass < 3; pass++) {
    for (let n = 0; n < 12 && G.S.dlg; n++) {
      const d = G.S.dlg, pg = d.pages[d.i];
      if (pg.num && !d.solved) { document.querySelector('.num-in').value = String(pg.num.answer).replace('.', ','); document.querySelector('.num-ok').click(); }
      else { const bs = [...document.querySelectorAll('#dlgFoot .pbtn')]; bs[bs.length - 1].click(); }
    }
    /* le casse-tête se joue sur la table : on le résout, puis on la quitte */
    if (!G.TABLE.g) break; if (!G.solveTable()) { issues.push('casse-tête : pas de solution'); G.closeTable(); return; } G.closeTable(); }
  };
  for (const [id, floor, last] of G.CITY_ORDER.flatMap(c => G.floorsOf(G.CITY_DEFS[c]).map((f, i, all) => [c, f, i === all.length - 1]))) {   /* un immeuble : étage par étage */
    /* les portes qu'une étape ouvre (game/serrures.js) sont vérifiées dans quests-traffic.js : ici, elles sont ouvertes */
    const charger = () => { G.loadCity(id, { quiet: true, snap: true, floor }); for (const g of G.W.C.gates) if (g.etape !== undefined) { g.open = true; delete g.etape; } G.NAV.build(G.W.C); };
    localStorage.clear(); G.setMode('story'); charger();
    const avant = [...(G.prog(id).gad || [])], tried0 = avant.length, W = G.W, C = W.C, P = W.player, issues = [];
    let sides = 0;
    if (!C.gadgets.length && !C.passages.length) continue;
    const go = (x, y) => { P.x = x; P.y = y; P.path = null; G.step(1 / 30); };
    const reach = (g, what) => { const p = G.NAV.path(C.spawn.x, C.spawn.y, g.x, g.y); if (!p || Math.hypot(p[p.length - 1][0] - g.x, p[p.length - 1][1] - g.y) > g.r * 0.9) issues.push(`${what} : hors d'atteinte`); };
    const coins0 = G.prog(id).coins;
    /* 1. les dalles à énigmes : une mauvaise dalle n'ouvre rien, la bonne ouvre la porte */
    for (const Z of C.puzzles || []) {
      const plates = C.gadgets.filter(g => g.plate), bad = plates.find(g => !Z.ok(g.value)), good = plates.filter(g => Z.ok(g.value));
      if (good.length !== 1) { issues.push(`énigme « ${Z.rule} » : ${good.length} bonnes dalles`); break; }
      go(bad.x, bad.y); G.doGadget(bad); if (Z.done) issues.push(`énigme « ${Z.rule} » : une mauvaise dalle ouvre`);
      go(good[0].x, good[0].y); const a = G.gadgetAction(); if (!a || a.o !== good[0]) issues.push(`dalle ${good[0].value} : pas d'action`);
      G.doGadget(good[0]); solveDlg(); if (!Z.done || !Z.gate.open) issues.push(`énigme « ${Z.rule} » : la bonne dalle n'ouvre pas`);
    }
    /* 2. les manipulations qui ouvrent une grille, d'abord : le reste doit ensuite être accessible */
    const order = [...C.gadgets.filter(g => g.gate), ...C.gadgets.filter(g => !g.gate && !g.plate)];
    for (const g of order) {
      const what = `${g.name} (${g.id})`;
      reach(g, what);
      go(g.x, g.y);
      const a = G.gadgetAction(); if (!a || a.o !== g) { issues.push(`${what} : pas d'action à son point (${a ? a.o.id : 'rien'})`); continue; }
      for (const q of [].concat(g.ask || [])) if (!(Number.isFinite(q.answer) && q.q && q.hint)) issues.push(`${what} : question incomplète`);
      if (g.lock && g.lock()) {   /* verrouillée tant qu'un piège est en cours (la boule) : on attend à l'abri qu'il soit passé */
        const h = C.hazards.find(q => q.kind === 'boulder');
        if (!h) { if (!g.later) { g.later = true; order.push(g); } else issues.push(`${what} : reste verrouillée`); continue; }   /* verrouillée par une autre manipulation : on y revient à la fin */
        for (let k = 0; k < 900 && g.lock(); k++) { P.x = h.safe[0]; P.y = h.safe[1]; G.step(1 / 30); }
        if (g.lock()) { issues.push(`${what} : reste verrouillée`); continue; }
        go(g.x, g.y);
      }
      /* un clic au pied de l'objet le désigne ; abordé par n'importe quel côté proche, il s'actionne : on en fait le tour */
      { const cam = G.curCam(), q = cam.proj(g.mark[0], g.mark[1], g.mark[2] * 0.4), hit = G.gadgetAt(q.x, q.y, cam); if (!hit) issues.push(`${what} : un clic sur l'objet ne fait rien`);
        let far = null, fd = g.r + 0.1;
        for (let k = 0; k < 24 && !g.item; k++) for (const r of [0.5, 0.8, 1.1, 1.4]) { const a = k / 24 * Math.PI * 2, x = g.mark[0] + r * Math.cos(a), y = g.mark[1] + r * Math.sin(a), d = Math.hypot(x - g.x, y - g.y); if (d <= fd || !G.NAV.free(x, y) || C.blocked(x, y)) continue; P.x = x; P.y = y; const b = G.gadgetBeside(); if (b && b.o === g) { far = [x, y]; fd = d; } }
        if (far) {
          P.x = far[0]; P.y = far[1]; P.path = null; G.useGadget(g); for (let k = 0; k < 400 && P.path; k++) G.step(1 / 30);
          if (!G.S.dlg) issues.push(`${what} : abordée de l'autre côté, elle ne s'actionne pas`); G.closeDlgForTest(); sides++;
          if (G.GAD.ride || g.t >= 0) { G.GAD.ride = null; W.frozen = false; P.aloft = false; P.z = 0; g.t = -1; }
        }
        go(g.x, g.y); }
      G.doGadget(g); solveDlg(); if (G.GOLF.on) G.arreterGolf();   /* la partie de golf a son propre scénario (golf.js) */
      if (g.item) { if (!g.taken) issues.push(`${what} : ne se ramasse pas`); continue; }
      if (!(G.prog(id).gad || []).includes(g.group || g.id)) { issues.push(`${what} : pas notée comme essayée`); continue; }
      if (g.gate && !g.gate.open) issues.push(`${what} : la grille reste fermée`);
      if (g.ride) {
        if (G.GAD.ride !== g) { issues.push(`${what} : le trajet ne démarre pas`); continue; }
        if (g.ride.at) {   /* d'une image à l'autre, le détective ne saute pas d'un endroit à un autre */
          const n = Math.round(g.ride.dur * 60); let jump = 0;
          for (let k = 1, p = g.ride.at(0); k <= n; k++) { const q = g.ride.at(k / n); jump = Math.max(jump, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])); p = q; }
          if (!(jump < 0.2)) issues.push(`${what} : saut de ${jump.toFixed(2)} carreau pendant le trajet`);
        }
        /* ce qui roule au sol n'écrase personne : témoins, habitants et animaux font un pas de côté */
        let zMax = 0, hit = null, prev = [P.x, P.y];
        for (let k = 0; k < (g.ride.dur + 1) * 30 && G.GAD.ride; k++) {
          G.step(1 / 30); zMax = Math.max(zMax, P.z);
          const moving = Math.hypot(P.x - prev[0], P.y - prev[1]) > 0.02; prev = [P.x, P.y];
          const onFoot = k < 20 || g.ride.over || g.ride.pose === 'fly' || g.ride.pose === 'hang' || (g.ride.walk && g.ride.walk(g.t / g.ride.dur) > 0);   /* au départ, ou quand il marche, nage ou se suspend lui-même, il ne roule sur personne */
          if (moving && !onFoot && P.z - C.zAt(P.x, P.y) < 0.6) for (const o of [...W.npcs, ...G.SIDE.givers, ...W.pets, ...W.walkers]) if (!o.hidden && Math.hypot(o.x - P.x, o.y - P.y) < 0.28) hit = o.name || 'un passant';
        }
        if (hit) issues.push(`${what} : le trajet passe sur ${hit}`);
        if (G.GAD.ride) issues.push(`${what} : le trajet ne finit pas`);
        else if (!G.NAV.free(P.x, P.y) || C.blocked(P.x, P.y) || P.aloft || Math.abs(P.z - C.zAt(P.x, P.y)) > 0.01) issues.push(`${what} : arrivée hors d'une case libre (${P.x.toFixed(2)} ; ${P.y.toFixed(2)} ; z ${P.z.toFixed(2)})`);
        G.GAD.ride = null; W.frozen = false;
      } else { for (let k = 0; k < (g.dur + 0.5) * 30; k++) G.step(1 / 30); if (!g.toggle && g.t >= 0) issues.push(`${what} : l'animation ne s'arrête pas`); }
      if (G.S.dlg) solveDlg();
      /* un réglage à choisir (le canon) : à chaque donnée, un seul bon réglage, et tous les réglages ramènent le détective sur une case libre */
      for (let turn = 0; g.choose && turn < 6; turn++) {
        g.choose.setup(); const opts = g.choose.opts();
        if (opts.filter(o => o.good).length !== 1) issues.push(`${what} : ${opts.filter(o => o.good).length} bons réglages (${g.choose.text()})`);
        for (const o of opts) {
          go(g.x, g.y); G.fireGadget(g, o.value); for (let k = 0; k < ((g.ride ? g.ride.dur : g.dur) + 1) * 30 && (G.GAD.ride || g.t >= 0); k++) G.step(1 / 30);
          if (G.GAD.ride || g.t >= 0 || !G.NAV.free(P.x, P.y) || C.blocked(P.x, P.y) || P.aloft || Math.abs(P.z - C.zAt(P.x, P.y)) > 0.01) issues.push(`${what} : réglage ${o.label}, arrivée hors d'une case libre (${P.x.toFixed(2)} ; ${P.y.toFixed(2)})`);
        }
      }
    }
    const n = C.gadgets.filter(g => (!(g.item || g.plate) || g.first) && !avant.includes(g.group || g.id)).length;   /* une même manipulation à deux étages (la plaque d'un monument) ne compte qu'une fois */
    const tried = (G.prog(id).gad || []).length - tried0; if (C.gadgets.length && tried !== n) issues.push(`${tried} manipulations notées sur ${n}`);
    if (last && G.W.floors && tried0 + n !== G.W.floors.tries) issues.push(`floors.tries annonce ${G.W.floors.tries} manipulations, il y en a ${tried0 + n}`);
    const due = (last ? 3 : 0) + C.gadgets.reduce((s, g) => s + (g.bonus || 0), 0);
    if (C.gadgets.length && G.prog(id).coins !== coins0 + due) issues.push(`tout essayé : ${G.prog(id).coins - coins0} pièce(s) au lieu de ${due}`);
    /* 2 bis. les pièges. Tout est essayé : plus aucun passage gardé ne mord. */
    const traps = () => G.prog(id).traps || 0, fresh = () => { charger(); return G.W.player; };
    const stay = (Q, x, y, sec) => { for (let k = 0; k < sec * 30; k++) { if (!G.HAZ.fall) { Q.x = x; Q.y = y; } G.step(1 / 30); } };
    const guards = C.hazards.filter(h => h.kind === 'guard'), mid = z => [(z[0] + z[2]) / 2, (z[1] + z[3]) / 2];
    for (const h of guards) { const n0 = traps(); stay(P, ...mid(h.zone), 0.3); if (traps() !== n0) issues.push('passage gardé : il mord encore, tout essayé'); }
    for (let i = 0; i < guards.length; i++) { const Q = fresh(), n0 = traps(); stay(Q, ...mid(G.W.C.hazards.filter(h => h.kind === 'guard')[i].zone), 0.3); if (traps() !== n0 + 1) issues.push('passage gardé : il laisse passer sans rien demander'); }
    /* les flèches : sur la ligne, on est touché avant la fin d'une période ; à un demi-carreau de la ligne, jamais */
    for (const h of C.hazards.filter(q => q.kind === 'arrows')) {
      const [x0, y, x1] = h.line; let Q = fresh(), n0 = traps(); stay(Q, (x0 + x1) / 2, y, h.period); if (traps() === n0) issues.push('flèches : la ligne ne touche pas');
      Q = fresh(); n0 = traps(); stay(Q, (x0 + x1) / 2, y + 0.5, h.period); if (traps() !== n0) issues.push('flèches : touché à côté de la ligne');
    }
    /* la boule : qui s'arrête dans le couloir est rattrapé, qui marche aussi ; qui court jusqu'au renfoncement est sauf */
    const along = (Q, path, v, sec) => { let i = 0; for (let k = 0; k < sec * 30 && !G.HAZ.fall; k++) { let d = v / 30; while (i < path.length && d > 0) { const dx = path[i][0] - Q.x, dy = path[i][1] - Q.y, l = Math.hypot(dx, dy); if (l <= d) { Q.x = path[i][0]; Q.y = path[i][1]; d -= l; i++; } else { Q.x += dx / l * d; Q.y += dy / l * d; d = 0; } } G.step(1 / 30); } };
    for (let i = 0; i < C.hazards.length; i++) if (C.hazards[i].kind === 'boulder') {
      const h = C.hazards[i], z = h.zone, sx = Math.min(z[2] - 0.05, Math.max(z[0] + 0.05, h.from[0])), sy = Math.min(z[3] - 0.05, Math.max(z[1] + 0.05, h.from[1]));
      let Q = fresh(), n0 = traps(); stay(Q, sx, sy, h.time + 1); if (traps() === n0) issues.push('boule : elle ne rattrape pas qui reste sur place');
      for (const [v, caught] of [[G.SPEED.walk, 1], [G.SPEED.run, 0]]) {
        Q = fresh(); n0 = traps(); Q.x = sx; Q.y = sy; const path = G.NAV.path(sx, sy, h.safe[0], h.safe[1]);
        if (!path) { issues.push('boule : renfoncement hors d\'atteinte'); break; }
        along(Q, path, v, h.time + 3); if (traps() - n0 !== caught) issues.push(caught ? 'boule : on lui échappe en marchant' : 'boule : on ne lui échappe pas en courant');
      }
    }
    /* le sol piégé : un sol piégé se traverse par un chemin de bonnes dalles voisines, une mauvaise dalle fait tomber et l'on repart du point de reprise */
    for (const F of C.trapFloors || []) {
      const good = F.cells.filter(c => F.ok(c[2])), x0 = Math.min(...F.cells.map(c => c[0])), x1 = Math.max(...F.cells.map(c => c[0])), seen = new Set(), todo = good.filter(c => c[0] === x0);
      while (todo.length) { const c = todo.pop(), k = c[0] + ',' + c[1]; if (seen.has(k)) continue; seen.add(k); for (const d of good) if (Math.abs(d[0] - c[0]) + Math.abs(d[1] - c[1]) === 1) todo.push(d); }
      if (!good.some(c => c[0] === x1 && seen.has(c[0] + ',' + c[1]))) issues.push('sol piégé : aucun chemin de bonnes dalles ne le traverse');
      const bad = F.cells.find(c => !F.ok(c[2])), t0 = G.prog(id).traps || 0, P3 = G.W.player;
      G.loadCity(id, { quiet: true, snap: true }); const P4 = G.W.player; P4.x = bad[0]; P4.y = bad[1]; for (let k = 0; k < 60; k++) G.step(1 / 30);
      if ((G.prog(id).traps || 0) !== t0 + 1) issues.push('sol piégé : une mauvaise dalle ne fait pas tomber');
      if (Math.hypot(P4.x - G.W.C.spawn.x, P4.y - G.W.C.spawn.y) > 0.5 || P4.aloft || G.W.frozen) issues.push('sol piégé : on ne repart pas du point de reprise');
      G.loadCity(id, { quiet: true, snap: true }); const P5 = G.W.player; for (const c of good) { P5.x = c[0]; P5.y = c[1]; G.step(1 / 30); }
      if ((G.prog(id).traps || 0) !== t0 + 1) issues.push('sol piégé : une bonne dalle fait tomber');
    }
    /* 3. les passages */
    /* 2 ter. la course d'orientation : trois points entiers, libres, que l'on peut atteindre ; chaque calcul donne bien la coordonnée ; les trouver finit la course */
    const calc = s => Function('return ' + s.replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/'))();
    if (C.course) {
      reach({ x: C.course.x, y: C.course.y, r: 1 }, 'moniteur de la course');
      fresh();
      for (let round = 0; round < 5; round++) {
        const Q = G.W.player, c0 = G.prog(id).coins;
        if (!G.startCourse()) { issues.push(`course ${round} : pas trois balises possibles`); break; }
        for (const l of G.COURSE.legs) {
          if (!Number.isInteger(l.x) || !Number.isInteger(l.y) || !G.NAV.free(l.x, l.y)) issues.push(`course ${round} : balise mal placée (${l.x} ; ${l.y})`);
          if (calc(l.cx) !== l.mx || calc(l.cy) !== l.my) issues.push(`course ${round} : calcul faux (${l.cx} ou ${l.cy} pour (${l.mx} ; ${l.my}))`);
          const p = G.NAV.path(G.W.C.spawn.x, G.W.C.spawn.y, l.x, l.y); if (!p) issues.push(`course ${round} : balise hors d'atteinte`);
          Q.x = l.x; Q.y = l.y; G.step(1 / 30);
        }
        if (G.COURSE.on) issues.push(`course ${round} : elle ne finit pas`);
        if (G.S.dlg) solveDlg();
        if (G.prog(id).coins !== c0 + (round ? 0 : 2)) issues.push(`course ${round} : ${G.prog(id).coins - c0} pièce(s)`);
      }
    }
    /* la poursuite : le trajet annoncé passe par des allées libres ; sans balise à l'arrivée le chapardeur s'échappe, avec une balise il est pris */
    for (const n0 of G.W.npcs.filter(q => q.home)) {
      fresh(); const n = G.W.npcs.find(q => q.id === n0.id), Q = G.W.player, c0 = G.prog(id).coins; reach({ x: n.x, y: n.y, r: 1 }, `chapardeur ${n.name}`);
      if (!Number.isInteger(n.home[0]) || !Number.isInteger(n.home[1])) issues.push(`chapardeur ${n.name} : départ hors d'un point entier (aucune balise ne pourrait l'attendre)`);
      const run = () => { solveDlg(); for (let k = 0; k < 900 && G.CHASE.run; k++) G.step(1 / 30); };
      for (let round = 0; round < 4; round++) {
        G.chaseTalk(n); if (!n.moves) { issues.push(`poursuite ${round} : pas de trajet`); break; }
        const end = n.moves.reduce((p, m) => [p[0] + m[0], p[1] + m[1]], n.home);
        if (!G.NAV.free(end[0], end[1]) || n.moves.length !== n.count) issues.push(`poursuite ${round} : trajet invalide`);
        run(); if (G.CHASE.run) { issues.push(`poursuite ${round} : la course ne finit pas`); break; }
        if (Math.hypot(n.x - end[0], n.y - end[1]) > 0.01 || n.caught) issues.push(`poursuite ${round} : arrivée inattendue`);
        solveDlg(); if (n.x !== n.home[0] || n.y !== n.home[1] || n.moves) issues.push(`poursuite ${round} : il ne retourne pas au départ`);
      }
      G.chaseTalk(n);
      if (!n.moves) issues.push('poursuite : pas de trajet possible depuis son point de départ');
      else {
        const end = n.moves.reduce((p, m) => [p[0] + m[0], p[1] + m[1]], n.home);
        G.placeBeacon(end); run(); if (!n.caught || G.prog(id).coins !== c0 + 3) issues.push('poursuite : une balise à l\'arrivée ne l\'attrape pas');
        solveDlg(); G.placeBeacon(end); if (G.W.frozen) issues.push('poursuite : le détective reste figé');
      }
    }
    G.loadCity(id, { quiet: true, snap: true, floor });   /* une ville neuve (les essais de pièges ont changé la précédente), toutes grilles ouvertes : leurs énigmes sont vérifiées plus haut */
    for (const g of G.W.C.gates) { g.open = true; delete g.etape; }
    G.NAV.build(G.W.C);
    for (const d of C.passages) if (G.CITY_ORDER.includes(d.to)) reach({ ...d, r: 0.7 }, `passage « ${d.name} »`); else issues.push(`passage « ${d.name} » : lieu inconnu ${d.to}`);
    for (const d of C.passages.filter(q => G.CITY_ORDER.includes(q.to))) {
      G.loadCity(id, { quiet: true, snap: true }); const P2 = G.W.player; P2.x = d.x; P2.y = d.y; G.step(1 / 30);
      const a = G.passageAction(); if (!a || a.o.to !== d.to) { issues.push(`passage « ${d.name} » : pas d'action`); continue; }
      G.S.debug = true; G.doAction(a); G.S.debug = false;   /* barre de debug ouverte : tous les lieux sont débloqués */
      if (G.W.id !== d.to) issues.push(`passage « ${d.name} » : on n'arrive pas à ${d.to}`);
      if (G.S.dlg) G.closeDlgForTest();   /* l'introduction du lieu d'arrivée */
    }
    /* personne ne se tient là où roule une manipulation (le tracteur des vendanges) : ni un habitant qui demande un service, ni son chien, ni le poteau d'un message codé */
    { G.loadCity(id, { quiet: true, snap: true }); const W2 = G.W;
      for (const f of G.SAC.finds) if (f.sign && G.onTrack(f.x, f.y, 0.45)) issues.push(`${f.name} est planté sur le trajet d'une manipulation`);
      for (const g of [...G.SIDE.givers, ...(G.SIDE.dog ? [G.SIDE.dog] : [])]) if (G.onTrack(g.x, g.y, 0.45)) issues.push(`${g.name || 'le chien perdu'} attend sur le trajet d'une manipulation`); }
    out.push({ city: floor ? `${id} ${floor}` : id, gadgets: n, sides, passages: C.passages.length, issues });
  }
  return out;
})()
