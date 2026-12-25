/* Exécuté DANS la page. Refaire une enquête : 1) les énoncés récrits mènent bien au même point — le calcul est refait ici, à partir du seul texte, sans le générateur ;
   2) on ne perd rien : l'enquête reste résolue, la ville suivante ouverte, les meilleures étoiles et le meilleur temps gardés. */
(async () => {
  const G = window.IsoMacro, out = [], P = { 'la moitié de': 1 / 2, 'le tiers de': 1 / 3, 'le quart de': 1 / 4, 'les trois quarts de': 3 / 4, 'les deux tiers de': 2 / 3, 'le double de': 2, 'le triple de': 3 };
  const js = t => t.replace(/−/g, '-').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/');
  /* la valeur d'une ligne, ou null si ce texte n'est pas de ceux que le jeu récrit ; ctx : le point de départ, x, la fonction */
  const value = (t, axis, ctx) => {
    let m; if ((m = t.match(/^(.+ de) (\d+)$/)) && P[m[1]]) return P[m[1]] * m[2]; if ((m = t.match(/^(\d+) % de (\d+)$/))) return m[1] * m[2] / 100;
    if ((m = t.match(/^l'opposé de ([−\d]+)$/))) return -js(m[1]); if ((m = t.match(/^la solution de (\d+)x ([+−]) (\d+) = ([−\d]+)$/))) return (Number(js(m[4])) - (m[2] === '+' ? 1 : -1) * m[3]) / m[1];
    if (ctx.from && t === 'la même') return ctx.from[axis]; if (ctx.from && (m = t.match(/^(\d+) de (plus|moins)$/))) return ctx.from[axis] + (m[2] === 'plus' ? 1 : -1) * m[1];
    const at = (e, x) => Function(`return ${js(e).replace(/(\d+)x/g, `$1*(${x})`)}`)();
    if (ctx.x !== undefined && /x/.test(t)) return at(t, ctx.x); if (ctx.f && (m = t.match(/^[fgh]\(([−\d]+)\)$/))) return at(ctx.f, js(m[1]));
    return /^[−\d\s,+×÷()]+$/.test(t) ? Function(`return ${js(t)}`)() : null;
  };
  let made = 0, all = 0;
  for (const id of G.CITY_ORDER) {
    const issues = [], said = new Set();
    G.QUESTS[id].steps.forEach((st, i) => { all++;
      for (let round = 1; round <= 8; round++) {
        const v = G.variante(id, i, round); if (!v) break; if (round === 1) made++;
        const goal = st.deliver ? st.deliver.spots[0] : st.at, c = v.clue, bad = w => { if (!said.has(i)) { said.add(i); issues.push(`étape ${i + 1}, reprise ${round} : ${w} « ${c} »`); } }, near = (a, b) => Math.abs(a - b) < 1e-9;
        if (/undefined|NaN|null/.test(c + v.hint)) { bad('texte abîmé'); continue; } if (c.length > 190) bad(`trop long (${c.length})`); if (v.hint.length > 170) bad(`indice trop long (${v.hint.length})`);
        const from = c.match(/Pars [^(]*\(([−\d]+) ; ([−\d]+)\)/), x = c.match(/avec x = ([−\d]+)/), f = c.match(/[fgh]\(x\) = ([^.]+)\./), ctx = { from: from && [Number(js(from[1])), Number(js(from[2]))], x: x ? js(x[1]) : undefined, f: f && f[1] };
        const L = c.match(/Abscisse : (.+?)\.(?: |$)/), O = c.match(/Ordonnée : (.+?)\.(?: |$)/); let known = 0;
        [[L, 0], [O, 1]].forEach(([q, k]) => { if (!q) return; const w = value(q[1], k, ctx); if (w === null || st.clue.includes(q[0].trim())) return; known++; if (!near(w, goal[k])) bad(`${k ? 'ordonnée' : 'abscisse'} ${w} au lieu de ${goal[k]}`); });
        const pts = [...c.matchAll(/\(([−\d]+) ; ([−\d]+)\)/g)].map(q => [Number(js(q[1])), Number(js(q[2]))]);
        if (/milieu/.test(c) && !L) { known++; if (!near((pts[0][0] + pts[1][0]) / 2, goal[0]) || !near((pts[0][1] + pts[1][1]) / 2, goal[1])) bad('ce n\'est pas le milieu'); }
        const d = c.match(/droite d'(abscisse|ordonnée) ([−\d]+)/); if (d && /symétrique/.test(c)) { known++; const a = Number(js(d[2])), k = d[1] === 'abscisse' ? 0 : 1; if (!near(2 * a - pts[0][k], goal[k]) || !near(pts[0][1 - k], goal[1 - k])) bad('ce n\'est pas le symétrique'); }
        if (!known) bad('rien de vérifiable'); if (round > 1 && c === st.clue) bad('énoncé inchangé');
      } });
    out.push({ city: id, issues });
  }
  if (made < all * 0.4) out.push({ city: 'variantes', issues: [`seulement ${made} étapes récrites sur ${all}`] });
  /* refaire : le Hameau, déjà résolu avec 7 étoiles en 100 s */
  const id = 'hameau', n = G.QUESTS[id].steps.length, p = G.prog(id), issues = []; Object.assign(p, { step: n, stars: [3, 1, 3], done: undefined, best: undefined, time: undefined, round: undefined }); G.setMode('story'); G.loadCity(id, { quiet: true });
  if (!G.isDone(id) || G.starSum(p) !== 7) issues.push('une partie d\'avant devrait rester résolue, avec ses 7 étoiles');
  G.replay(id); if (p.step !== 0 || !G.isDone(id) || G.starSum(p) !== 7 || !G.cityUnlocked(G.CITY_ORDER[1])) issues.push('en refaisant l\'enquête, on perd quelque chose');
  const finish = (stars, t) => { p.stars = stars; p.step = n; p.t = t; return G.finishRun(id); };
  let r = finish([1, 3, 1], 100); if (p.time !== 100 || G.starSum(p) !== 9) issues.push(`le meilleur de chaque étape devrait rester : ${G.starSum(p)} étoiles, ${p.time} s`);
  G.replay(id); r = finish([1, 1, 1], 140); if (p.time !== 100 || G.starSum(p) !== 9 || !/Tu gardes tes 9/.test(r.text)) issues.push(`une reprise moins bonne ne doit rien changer (${r.text})`);
  G.replay(id); r = finish([3, 3, 3], 62); if (p.time !== 62 || !/record est battu/.test(r.text)) issues.push(`record battu non signalé (${r.text})`);
  if (G.S.dlg) G.closeDlgForTest(); out.push({ city: 'refaire', issues }); return out;
})()
