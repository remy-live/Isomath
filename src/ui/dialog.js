/* Boîte de dialogue (témoignages, quiz). */
import { $ } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { questionFigure } from './draft.js';

export function openDlg(pages, onDone) { S.dlg = { pages, i: 0, onDone, solved: false }; W.frozen = true; W.player.path = null; renderDlg(); SFX.talk(); }

export function closeDlg(silent) { if (!S.dlg) return; const d = S.dlg; S.dlg = null; W.frozen = false; $('dlg').classList.remove('show'); if (!silent && d.onDone) d.onDone(); }

export function renderDlg() {
  const d = S.dlg, pg = d.pages[d.i]; d.solved = !pg.quiz;
  $('dlgWho').textContent = pg.who; $('dlgText').textContent = pg.text;
  const fig = pg.quiz ? questionFigure(pg.text) : null;   /* schéma des points cités dans une question */
  $('dlgFig').innerHTML = fig || ''; $('dlgFig').style.display = fig ? '' : 'none';
  if (fig && /distance|vol d'oiseau|parcour/i.test(pg.text)) {   /* indice : le triangle rectangle en pointillés */
    const b = document.createElement('button'); b.className = 'pbtn'; b.textContent = '💡 Indice : le triangle rectangle';
    b.addEventListener('click', () => { $('dlgFig').innerHTML = questionFigure(pg.text, true); if (pg.onHint) pg.onHint(); SFX.click(); });
    $('dlgFig').appendChild(b);
  }
  const opts = $('dlgOpts'), why = $('dlgWhy'), foot = $('dlgFoot'); opts.innerHTML = ''; foot.innerHTML = ''; why.className = 'dlg-why'; why.textContent = '';
  const addNext = () => {
    foot.innerHTML = '';
    (pg.buttons || [{ label: d.i < d.pages.length - 1 ? 'Continuer →' : 'OK', cls: 'green' }]).forEach(bt => {
      const b = document.createElement('button'); b.className = 'pbtn ' + (bt.cls || ''); b.textContent = bt.label; b.style.padding = '8px 14px';
      b.addEventListener('click', () => { SFX.click(); if (bt.fn) { closeDlg(true); bt.fn(); } else nextDlg(); }); foot.appendChild(b);
    });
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
          why.textContent = (good ? '✔ Bravo ! +1 🪙 — ' : '✘ Raté : la bonne réponse était ' + pg.quiz.opts[pg.quiz.ok] + '. ') + pg.quiz.why;
          if (good) SFX.ok(); else SFX.warn();
          if (pg.quiz.onAnswer) pg.quiz.onAnswer(good);
          addNext(); return;
        }
        if (k === pg.quiz.ok) { d.solved = true; b.classList.add('good'); why.className = 'dlg-why show'; why.textContent = '✔ ' + pg.quiz.why; SFX.ok(); addNext(); }
        else { b.classList.add('bad'); b.disabled = true; S.quizFails++; why.className = 'dlg-why show warn'; why.textContent = 'Pas tout à fait… réfléchis encore, tu peux réessayer.'; SFX.warn(); }
      });
      opts.appendChild(b);
    });
  } else addNext();
  $('dlg').classList.add('show');
}

export function nextDlg() { const d = S.dlg; if (!d || !d.solved) return; if (d.i < d.pages.length - 1) { d.i++; renderDlg(); } else closeDlg(false); }
