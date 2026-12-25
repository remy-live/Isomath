/* Boîte de dialogue (témoignages, quiz). */
import { $ } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { questionFigure } from './draft.js';
import { hail, paint } from './paint.js';
import { turntable } from './vitrine.js';

export function openDlg(pages, onDone) { S.dlg = { pages, i: 0, onDone, solved: false }; W.frozen = true; W.player.path = null; renderDlg(); SFX.talk(); }

export function closeDlg(silent) { if (!S.dlg) return; const d = S.dlg; S.dlg = null; W.frozen = false; $('dlg').classList.remove('show'); if (!silent && d.onDone) d.onDone(); }

export function renderDlg() {
  const d = S.dlg, pg = d.pages[d.i]; d.solved = !pg.quiz && !pg.num;
  $('dlgWho').textContent = hail(pg.who); $('dlgText').innerHTML = paint(pg.text); $('dlgTale').innerHTML = paint(pg.tale || ''); $('dlgTale').hidden = !pg.tale;   /* tale : ce qu'on vient d'entendre, en petit, au-dessus de la question */
  const fig = pg.quiz ? questionFigure(pg.text) : null;   /* schéma des points cités dans une question */
  $('dlgFig').innerHTML = fig || ''; $('dlgFig').style.display = fig ? '' : 'none';
  if (fig && /distance|vol d'oiseau|parcour/i.test(pg.text)) {   /* indice : le triangle rectangle en pointillés */
    const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = '💡 Indice : le triangle rectangle';
    b.addEventListener('click', () => { $('dlgFig').innerHTML = questionFigure(pg.text, true); if (pg.onHint) pg.onHint(); SFX.click(); });
    $('dlgFig').appendChild(b);
  }
  if (pg.table) { $('dlgFig').style.display = ''; for (const t of [].concat(pg.table)) $('dlgFig').appendChild(tableFigure(t)); }   /* fiches horaires, tarifs : un ou plusieurs tableaux à lire */
  if (pg.model) { $('dlgFig').style.display = ''; $('dlgFig').appendChild(turntable(pg.model, 150)); }   /* un objet gagné, en 3D : il tourne sur lui-même (ui/vitrine.js) */
  if (pg.html) { $('dlgFig').style.display = ''; $('dlgFig').insertAdjacentHTML('beforeend', pg.html); }   /* un message codé, dessiné */
  $('dlg').classList.toggle('wide', !!pg.table);
  const opts = $('dlgOpts'), why = $('dlgWhy'), foot = $('dlgFoot'); opts.innerHTML = ''; opts.classList.remove('mg'); foot.innerHTML = ''; why.className = 'dlg-why'; why.textContent = '';
  const addNext = () => {
    foot.innerHTML = '';
    (pg.buttons || [{ label: d.i < d.pages.length - 1 ? 'Continuer →' : S.calm ? 'Continuer' : 'OK', cls: 'green' }]).forEach(bt => {
      const b = document.createElement('button'); b.className = 'pbtn ' + (bt.cls || ''); b.textContent = bt.label; b.style.padding = '8px 14px';
      b.addEventListener('click', () => { SFX.click(); if (bt.fn) { closeDlg(true); bt.fn(); } else nextDlg(); }); foot.appendChild(b);
    });
    if (why.classList.contains('show')) why.scrollIntoView({ block: 'nearest' });   /* petit écran : l'explication vient sous les yeux */
  };
  if (pg.quiz) {
    pg.quiz.opts.forEach((txt, k) => {
      const b = document.createElement('button'); b.className = 'dlg-opt'; b.textContent = txt;
      b.addEventListener('click', () => {
        if (d.solved) return;
        if (pg.quiz.single) {
          d.solved = true; const good = k === pg.quiz.ok;
          [...opts.children].forEach((x, j) => { x.disabled = true; if (j === pg.quiz.ok) x.classList.add('good'); });
          if (!good) b.classList.add('bad');
          why.className = 'dlg-why show' + (good ? '' : ' warn');
          why.innerHTML = paint((good ? '✔ Bravo ! +1 💰 — ' : '✘ Raté : la bonne réponse était ' + pg.quiz.opts[pg.quiz.ok] + '. ') + pg.quiz.why);
          if (good) SFX.ok(); else SFX.warn();
          if (pg.quiz.onAnswer) pg.quiz.onAnswer(good);
          addNext(); return;
        }
        if (k === pg.quiz.ok) { d.solved = true; b.classList.add('good'); why.className = 'dlg-why show'; why.innerHTML = paint('✔ ' + pg.quiz.why); SFX.ok(); addNext(); }
        else { b.classList.add('bad'); b.disabled = true; S.quizFails++; why.className = 'dlg-why show warn'; why.textContent = 'Pas tout à fait… réfléchis encore, tu peux réessayer.'; SFX.warn(); }
      });
      opts.appendChild(b);
    });
  } else if (pg.num) numPad(pg.num, d, opts, why, foot, addNext);
  else addNext();
  opts.classList.toggle('num', !!pg.num); opts.parentNode.classList.toggle('num', !!pg.num);   /* avec un pavé numérique, l'énigme se lit à côté (voir .dlg-body.num) */
  $('dlg').classList.add('show');
}

/* Un tableau à lire dans un dialogue : { caption, head: [...], rows: [[...]] } ; la première colonne nomme les lignes */
function tableFigure(t) {
  const el = document.createElement('table'); el.className = 'dlg-table';
  if (t.caption) el.createCaption().textContent = t.caption;
  const cells = (tr, list, tag) => list.forEach((v, i) => { const c = document.createElement(i ? tag : 'th'); c.textContent = v; if (!i) c.scope = tag === 'th' ? 'col' : 'row'; tr.appendChild(c); });
  cells(el.createTHead().insertRow(), t.head, 'th');
  const body = el.createTBody(); for (const r of t.rows) cells(body.insertRow(), r, 'td');
  return el;
}

/* Réponse au pavé numérique : on tape (clavier ou touches), on valide. Une erreur dit seulement « trop petit » ou « trop grand »,
   puis donne un coup de pouce : la réponse n'est jamais affichée. num : { answer, hint, signed (touche + / −), onGood(nbErreurs) → XP gagnés } ; ou { free(v), max, signed } : un nombre au choix, entre −max et max. */
function numPad(num, d, opts, why, foot, addNext) {
  let tries = 0;
  const inp = document.createElement('input'); inp.className = 'num-in'; inp.type = 'text'; inp.inputMode = 'decimal'; inp.autocomplete = 'off'; inp.setAttribute('aria-label', 'Ta réponse');
  const pad = document.createElement('div'); pad.className = 'num-pad';   /* l'écran, les douze touches, puis Valider (voir .num-pad dans styles.css) */
  const check = () => {
    if (d.solved) return;
    const v = Number(inp.value.replace(',', '.').replace('−', '-').trim());
    if (inp.value.trim() === '' || !Number.isFinite(v)) { why.className = 'dlg-why show warn'; why.textContent = 'Écris un nombre, puis valide.'; return; }
    if (num.free) {   /* un nombre au choix (la machine à nombres) : pas de bonne réponse, on repart avec ce qu'on a écrit */
      if (Math.abs(v) > num.max) { why.className = 'dlg-why show warn'; why.textContent = typo(`Choisis un nombre entre −${num.max} et ${num.max}.`); return; }
      closeDlg(true); num.free(v); return;
    }
    if (Math.abs(v - num.answer) < 1e-9) {
      d.solved = true; inp.disabled = true; pad.querySelectorAll('button').forEach(b => { b.disabled = true; }); pad.classList.add('done'); SFX.ok();
      const xp = num.onGood(tries); why.className = 'dlg-why show'; why.textContent = xp ? `✔ Exact ! +${xp} XP` : '✔ Exact !'; addNext(); return;
    }
    tries++; SFX.warn(); why.className = 'dlg-why show warn';
    why.textContent = typo((v < num.answer ? 'Trop petit.' : 'Trop grand.') + (tries >= 2 && num.hint ? ' Un coup de pouce : ' + num.hint : ' Essaie encore.'));
    inp.select();
  };
  const keys = [];
  for (const k of ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', '⌫']) {
    const b = document.createElement('button'); b.className = 'num-key'; b.textContent = k; b.type = 'button';
    if (k === '⌫') b.setAttribute('aria-label', 'Effacer le dernier chiffre');
    b.addEventListener('click', () => { SFX.click(); inp.value = k === '⌫' ? inp.value.slice(0, -1) : inp.value + k; });
    keys.push(b);
  }
  if (num.signed) {   /* réponse qui peut être négative (étage, solde) : une touche pour changer de signe */
    const sg = document.createElement('button'); sg.className = 'num-key num-sign'; sg.textContent = '+ / −'; sg.type = 'button'; sg.setAttribute('aria-label', 'Changer le signe');
    sg.addEventListener('click', () => { SFX.click(); inp.value = /^[-−]/.test(inp.value) ? inp.value.slice(1) : '−' + inp.value; }); keys.push(sg);
  }
  const ok = document.createElement('button'); ok.className = 'pbtn green num-ok'; ok.textContent = 'Valider'; ok.type = 'button'; ok.addEventListener('click', check);
  inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') { ev.preventDefault(); check(); } });
  pad.append(inp, ...keys, ok);
  opts.append(pad);
  const later = document.createElement('button'); later.className = 'pbtn'; later.textContent = 'Plus tard'; later.style.padding = '8px 14px'; later.addEventListener('click', () => closeDlg(true)); foot.appendChild(later);
  if (!S.touch) setTimeout(() => inp.focus(), 0);   /* au clavier : on tape tout de suite ; au doigt : les touches, sans ouvrir le clavier du téléphone */
}

export function nextDlg() { const d = S.dlg; if (!d || !d.solved) return; if (d.i < d.pages.length - 1) { d.i++; renderDlg(); } else closeDlg(false); }
