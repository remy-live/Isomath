/* Casse-tête joués dans la fenêtre de dialogue (page `game` d'un dialogue, voir ui/dialog.js) : les tours de Hanoï et les seaux à transvaser.
   mountGame(game, box, onWin) dessine le jeu dans `box` et appelle onWin(coups) quand il est résolu. game.autoSolve() le résout coup par coup (tests). */
import { SFX } from '../game/audio.js';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

/* ---------- Tours de Hanoï : n disques à amener du premier piquet au dernier, un seul à la fois, jamais un grand sur un petit ---------- */
function hanoi(game, box, onWin) {
  const n = game.n || 3, best = 2 ** n - 1, COLS = ['#dc2626', '#f59e0b', '#16a34a', '#2563eb', '#7c3aed'];
  let pegs, held, moves, won;
  const wrap = el('div', 'mg-hanoi'), info = el('div', 'mg-info'), msg = el('div', 'mg-msg');
  const draw = () => {
    wrap.innerHTML = '';
    pegs.forEach((peg, i) => {
      const b = el('button', 'mg-peg' + (held === i ? ' held' : '')); b.type = 'button'; b.setAttribute('aria-label', `Piquet ${i + 1}`);
      b.appendChild(el('i', 'mg-rod'));
      peg.forEach((d, k) => { const s = el('span', 'mg-disc' + (held === i && k === peg.length - 1 ? ' up' : '')); s.style.width = `${30 + d * 62 / n}%`; s.style.background = COLS[(d - 1) % COLS.length]; s.textContent = d; b.appendChild(s); });
      b.addEventListener('click', () => tap(i)); wrap.appendChild(b);
    });
    info.textContent = `Coups : ${moves} • le minimum possible est ${best}`;
  };
  const move = (a, b) => {
    const d = pegs[a][pegs[a].length - 1], top = pegs[b][pegs[b].length - 1];
    if (d === undefined) return false;
    if (top !== undefined && top < d) { msg.textContent = 'Impossible : un grand disque ne se pose jamais sur un plus petit.'; SFX.warn(); return false; }
    pegs[b].push(pegs[a].pop()); moves++; msg.textContent = ''; SFX.click();
    if (pegs[2].length === n && !won) { won = true; msg.textContent = moves === best ? `Bravo, en ${best} coups : impossible de faire mieux !` : `Réussi en ${moves} coups. On peut y arriver en ${best}.`; onWin(moves); }
    return true;
  };
  const tap = i => { if (won) return; if (held === null) { if (pegs[i].length) held = i; } else { if (i !== held) move(held, i); held = null; } draw(); };
  const reset = () => { pegs = [Array.from({ length: n }, (_, k) => n - k), [], []]; held = null; moves = 0; won = false; msg.textContent = ''; draw(); };
  const again = el('button', 'pbtn', '↺ Recommencer'); again.type = 'button'; again.addEventListener('click', () => { if (!won) reset(); });
  box.append(info, wrap, msg, again); reset();
  game.autoSolve = () => { reset(); const go = (k, a, b, c) => { if (!k) return; go(k - 1, a, c, b); move(a, b); go(k - 1, c, b, a); }; go(n, 0, 2, 1); draw(); return won && moves === best; };
}

/* ---------- Les seaux : deux récipients sans graduation (a et b litres), une fontaine ; il faut obtenir exactement `goal` litres dans l'un des deux ---------- */
function jugs(game, box, onWin) {
  const cap = [game.a, game.b], goal = game.goal, names = game.names || ['le grand seau', 'le petit seau'], [mots, u] = game.unit || ['litres', 'L'];   /* unit : l'unité en toutes lettres et son symbole */
  let lv, moves, won;
  const wrap = el('div', 'mg-jugs'), info = el('div', 'mg-info'), msg = el('div', 'mg-msg'), btns = el('div', 'mg-btns');
  const draw = () => {
    wrap.innerHTML = '';
    cap.forEach((c, i) => {
      const j = el('div', 'mg-jug'); j.style.height = `${40 + c * 14}px`;
      const w = el('i', 'mg-water'); w.style.height = `${lv[i] / c * 100}%`; j.appendChild(w); j.appendChild(el('b', '', `${lv[i]} ${u}`));
      const col = el('div', 'mg-jugcol'); col.append(j, el('span', '', game.names ? names[i] : `${names[i]} (${c} ${u})`)); wrap.appendChild(col);
    });
    info.textContent = `But : exactement ${goal} ${mots} dans un des deux récipients • coups : ${moves}`;
  };
  const OPS = [['Remplir', i => { lv[i] = cap[i]; }], ['Vider', i => { lv[i] = 0; }], ['Verser dans l\'autre', i => { const t = Math.min(lv[i], cap[1 - i] - lv[1 - i]); lv[i] -= t; lv[1 - i] += t; }]];
  const act = (op, i) => {
    if (won) return; const before = lv.join();
    OPS[op][1](i); if (lv.join() === before) { msg.textContent = 'Ce geste ne change rien.'; return; }
    moves++; msg.textContent = ''; SFX.click();
    if (lv.includes(goal)) { won = true; msg.textContent = `Exactement ${goal} ${mots}, en ${moves} coups !`; onWin(moves); }
    draw();
  };
  const reset = () => { lv = [0, 0]; moves = 0; won = false; msg.textContent = ''; draw(); };
  cap.forEach((c, i) => { const row = el('div', 'mg-row'); row.appendChild(el('span', '', `${names[i][0].toUpperCase()}${names[i].slice(1)} :`)); OPS.forEach(([label], op) => { const b = el('button', 'pbtn', label); b.type = 'button'; b.addEventListener('click', () => act(op, i)); row.appendChild(b); }); btns.appendChild(row); });
  const again = el('button', 'pbtn', '↺ Tout vider'); again.type = 'button'; again.addEventListener('click', () => { if (!won) reset(); });
  box.append(info, wrap, btns, msg, again); reset();
  /* le plus court chemin, par un parcours en largeur des états (contenu de chaque récipient) */
  game.autoSolve = () => {
    reset(); const seen = new Map([['0,0', null]]), todo = [[0, 0]]; let end = null;
    while (todo.length && !end) {
      const s = todo.shift();
      for (let op = 0; op < 3 && !end; op++) for (let i = 0; i < 2 && !end; i++) { lv = [...s]; OPS[op][1](i); const k = lv.join(); if (seen.has(k)) continue; seen.set(k, [s.join(), op, i]); todo.push([...lv]); if (lv.includes(goal)) end = k; }
    }
    if (!end) { reset(); return false; }
    const path = []; for (let k = end; seen.get(k); k = seen.get(k)[0]) path.unshift(seen.get(k));
    reset(); for (const [, op, i] of path) act(op, i);
    return won;
  };
}

const GAMES = { hanoi, jugs };

export function mountGame(game, box, onWin) { box.classList.add('mg'); GAMES[game.kind](game, box, onWin); }
