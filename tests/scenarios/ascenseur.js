/* Exécuté DANS la page, à la taille d'écran courante. L'ascenseur du Grand Hôtel (game/etages.js, ui/lift-panel.js), comme un joueur s'en sert :
   ses portes sont fermées de loin et s'ouvrent quand on approche ; on touche la cabine, on y entre, le panneau s'affiche, en entier ; un bouton par étage, avec son nom, et les étages négatifs ;
   on appuie : les portes se ferment, la cabine passe chaque étage, puis le détective sort au bon étage. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, A = G.ASC, el = id => document.getElementById(id), issues = [], ok = (c, m) => c || issues.push(m), run = async (n = 3) => { for (let i = 0; i < n; i++) G.step(1 / 30); await new Promise(r => requestAnimationFrame(() => r())); };
  const vu = e => !!e && e.checkVisibility(), entier = e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; }, F = G.CITY_DEFS.hotel.floors, spot = () => G.toWorld(G.liftSpot());
  const toucher = async () => { const [x, y] = spot(), q = G.curCam().proj(x, y, 0.5); G.onTap(q.x, q.y); await run(2); for (let i = 0; i < 400 && W.player.path; i++) await run(5); await run(5); };
  el('homeModal').classList.remove('show'); G.setMode('story'); Object.assign(G.prog('hotel'), { intro: true, step: 1 }); G.loadCity('hotel', { quiet: true, snap: true }); const far = G.toWorld([5, 3]); Object.assign(W.player, { x: far[0], y: far[1], path: null }); await run(60);
  ok(A.door === 0, 'de loin, les portes devraient être fermées'); ok(!vu(el('liftPanel')), 'le panneau est là sans qu\'on soit dans la cabine'); const zoom = S.tZoom;
  let etage = 0;
  for (const n of [-2, 3, -1, 0]) {
    if (n === 3) { [...el('guideActs').children].find(b => /ascenseur/.test(b.textContent)).click(); for (let i = 0; i < 400 && (W.player.path || i < 3); i++) await run(5); await run(5); } else await toucher();   /* par la bulle, ou en touchant la cabine */
    ok(G.inLift(), `étage ${etage} : le détective n'entre pas dans l'ascenseur`); ok(A.door > 0.9, 'les portes ne s\'ouvrent pas'); await run(40);
    const P = el('liftPanel'), bs = [...P.querySelectorAll('button')]; ok(vu(P) && entier(P), 'le panneau ne tient pas dans l\'écran'); ok(bs.map(b => Number(b.dataset.f)).join() === '3,2,1,0,-1,-2', `boutons : ${bs.map(b => b.dataset.f)}`);
    const g = el('guide').getBoundingClientRect(), p = P.getBoundingClientRect(); ok(p.bottom <= g.top + 1 || p.right <= g.left + 1, 'la bulle recouvre le panneau');
    for (const b of bs) { const r = b.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); ok(t && b.contains(t), `le bouton ${b.dataset.f} est caché`); ok(r.height >= 29, `le bouton ${b.dataset.f} est trop petit (${r.height.toFixed(0)} px)`); }
    ok(/Parking/.test(bs[5].textContent) && /−2/.test(bs[5].textContent), 'le parking n\'est pas annoncé à l\'étage −2'); ok(bs.find(b => b.classList.contains('cur')).dataset.f === String(etage), 'l\'étage où l\'on est n\'est pas allumé');
    const c = G.curCam().proj(...spot(), 0.3), q = document.elementFromPoint(c.x, c.y); ok(q && q.id && /^(ov|gl)$/.test(q.id), 'le panneau cache la cabine');
    bs.find(b => Number(b.dataset.f) === n).click(); await run(20); ok(A.ride && A.door < 0.3, 'les portes ne se ferment pas'); const vus = new Set(); for (let i = 0; i < 600 && A.ride; i++) { await run(1); vus.add(P.querySelector('.lift-screen b').textContent); }
    ok(W.floor === n, `arrivé à l'étage ${W.floor} au lieu de ${n}`); ok(vus.size >= Math.abs(n - etage), `l'écran ne montre pas les étages que l'on passe (${[...vus]})`); etage = n;
    for (let i = 0; i < 400 && W.player.path; i++) await run(5); await run(3); ok(!G.inLift() && !vu(P), 'le détective ne sort pas de la cabine'); ok(el('floorChip').textContent.includes(F.names[n]), 'le nom de l\'étage ne s\'affiche pas'); ok(Math.abs(S.tZoom - zoom) < 0.01, 'la vue garde le grossissement de la cabine');
  }
  return [{ city: 'hotel', issues }];
})()
