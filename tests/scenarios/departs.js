/* Exécuté DANS la page. Les étapes « Pars du point… » (game/mouvement.js) : d'abord on va au point de départ, et le mouvement n'est donné qu'une fois arrivé.
   Chaque étape de ce genre, dans tout le jeu : le premier temps ne dit rien du mouvement ; le départ peut être atteint à pied, et il est reconnu ; le second temps donne tout l'énoncé, et le départ reste marqué ; au bon point, l'étape se valide. */
(async () => {
  const G = window.IsoMacro, { W, S, BULLE } = G, el = id => document.getElementById(id), out = [], run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, plat = t => t.replace(/[\u00a0\u202f]/g, ' '), txt = id => (el(id).hidden ? '' : plat(el(id).textContent));
  document.head.insertAdjacentHTML('beforeend', '<style>*{animation:none!important;transition:none!important}</style>');
  el('homeModal').classList.remove('show'); G.setMode('story'); G.SAVE.lecons = Object.keys(G.LECONS); G.SAVE.seen = ['regle', 'brouillon', 'calculatrice', 'etage', 'pas', 'passants', 'services', 'chasse'];
  const poser = (x, y) => Object.assign(W.player, { x, y, path: null }), M = /Pars d[^(]*\(([−\d,]+) ; ([−\d,]+)\)\. (.+)$/, nb = t => Number(t.replace('−', '-').replace(',', '.'));
  for (const id of G.CITY_ORDER) for (const [i, st] of G.QUESTS[id].steps.entries()) {
    if (!/\bpars d/i.test(st.clue)) continue; const bad = [], m = st.clue.match(M); if (!m) { out.push({ city: `${id} ${i + 1}`, issues: [`« ${st.clue} » n'est pas coupé en deux`] }); continue; }
    const p = G.prog(id), but = [nb(m[1]), nb(m[2])]; p.intro = true; p.step = i; G.loadCity(id, { quiet: true, snap: true, floor: st.floor }); G.resetBulle();
    /* loin du départ : là où l'on arrive dans la ville, ou un peu plus loin */
    const [x, y] = G.toWorld(but); if (Math.hypot(W.player.x - x, W.player.y - y) < 1.5) { const c = G.NAV.nearest(G.NAV.cell(x + 2.2, y - 1), 40); poser(...G.NAV.pos(c)); } run(14);
    const mots = plat(m[3]).split(/(?<=\.) /).filter(t => t.length > 6); if (!/^Va d'abord /.test(txt('guideText')) || !txt('guideText').includes(`(${m[1]} ; ${m[2]})`)) bad.push(`premier temps : « ${txt('guideText')} »`); if (mots.some(t => txt('guideText').includes(t))) bad.push('le mouvement est donné trop tôt');
    /* « Aide-moi » mène au départ ; se croire arrivé ne coûte rien */
    const rates = p.fails; el('btnGuideAlt').click(); run(3); if (G.MARKS.red === null || Math.abs(G.MARKS.red - but[0]) > 0.01) bad.push('« Aide-moi » ne montre pas le départ'); G.resetBulle(); run(2); { const c = G.NAV.nearest(G.NAV.cell(W.player.x + 0.8, W.player.y + 0.6), 40); poser(...G.NAV.pos(c)); run(2); if (!el('btnGuide').hidden && Math.hypot(W.player.x - x, W.player.y - y) > 1) { el('btnGuide').click(); run(1); if (!txt('guideMiss') && !txt('guideText')) bad.push('rien n\'est dit à qui se trompe de départ'); } } if (p.fails !== rates) bad.push('se tromper de départ compte comme une erreur');
    for (let n = 0; n < 6 && /^Va d'abord/.test(txt('guideText')); n++) { G.walkTo(x, y); for (let k = 0; k < 900 && W.player.path; k++) run(1); run(14); }   /* plusieurs essais : une voiture peut l'arrêter en route */
     if (/^Va d'abord/.test(txt('guideText'))) { bad.push(`arrivé à pied au départ (à ${Math.hypot(W.player.x - x, W.player.y - y).toFixed(2)}), rien ne se passe`); out.push({ city: `${id} ${i + 1}`, issues: bad }); continue; }
    if (mots.some(t => !txt('guideText').includes(t)) || !txt('guideText').includes(`(${m[1]} ; ${m[2]})`)) bad.push(`second temps : « ${txt('guideText')} » au lieu de « ${mots.join(' ')} »`); if (!S.proof || !S.proof.prims.some(q => q[0] === 'pt' && q[1][0] === but[0] && q[1][1] === but[1])) bad.push('le départ n\'est pas marqué au sol');
    /* on s'éloigne : l'énoncé reste ; au but, on peut conclure */
    { const c = G.NAV.nearest(G.NAV.cell(x + 1.6, y + 0.4), 40); poser(...G.NAV.pos(c)); run(20); if (mots.some(t => !txt('guideText').includes(t))) bad.push('en s\'éloignant, le mouvement disparaît'); }
    const t = G.toWorld(st.at); { const c = G.NAV.nearest(G.NAV.cell(...t), 40); poser(...(G.NAV.free(...t) ? t : G.NAV.pos(c))); } run(8); if (G.findInteract().kind !== 'solve') bad.push(`au bon point, on ne peut pas conclure (${G.findInteract().kind})`); if (BULLE.led) bad.push('l\'aide pour aller au départ coûte une étoile');
    out.push({ city: `${id} ${i + 1}`, issues: bad });
  }
  if (out.length < 15) out.push({ city: 'nombre', issues: [`${out.length} étapes seulement`] }); return out;
})()
