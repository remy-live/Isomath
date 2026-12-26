/* La révision, à l'arrivée du Grand Prix : chaque calcul raté est reposé, sans chronomètre. Juste, on dit comment on trouve et l'on passe au suivant ; faux, on explique, et le calcul revient à la fin.
   On ne sort de la révision que lorsque chaque calcul a été réussi une fois : comme l'explication vient d'être lue, personne ne reste bloqué. */
import { $ } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { melanger } from '../kart/calculs.js';
import { paint } from './paint.js';

const AU_PLUS = 6;   /* on révise au plus six calculs : les autres reviendront aux courses suivantes (kart/grand-prix.js, arevoir) */
export const aReviser = rates => rates.slice(-AU_PLUS);

/* boite : où écrire ; rates : les calculs ; fini() : quand tout est réussi */
export function reviser(boite, rates, fini) {
  const file = aReviser(rates).map(q => ({ q })), total = file.length;
  const poser = () => {
    if (!file.length) { fini(total); return; }
    const o = file[0], q = melanger(o.q, Math.random), faits = total - file.length;
    boite.innerHTML = `<header><h2>${o.rate ? 'On réessaie' : 'On révise'}</h2><span class="k-points" aria-label="${faits} sur ${total}">${Array.from({ length: total }, (_, i) => `<i class="${i < faits ? 'ok' : i === faits ? 'ici' : ''}"></i>`).join('')}</span></header>
      <div class="k-corps"><p class="k-question">${paint(typo(q.t))}</p><div class="k-reponses">${q.choix.map((c, i) => `<button data-i="${i}">${c}</button>`).join('')}</div><p class="k-aide" id="kAide" aria-live="polite"></p></div>
      <footer><button class="pbtn green k-go" id="kSuite" hidden></button></footer>`;
    boite.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
      const bon = Number(b.dataset.i) === q.ok; boite.querySelectorAll('[data-i]').forEach((x, i) => { x.disabled = true; x.classList.toggle('bon', i === q.ok); x.classList.toggle('faux', x === b && !bon); });
      const A = $('kAide'), S = $('kSuite'); A.className = `k-aide ${bon ? 'ok' : 'non'}`; A.innerHTML = `<b>${bon ? 'Oui !' : paint(typo(q.dit))}</b> ${paint(typo(q.aide))}`;
      file.shift(); if (bon) SFX.ok(); else { SFX.warn(); o.rate = true; file.push(o); }
      S.textContent = bon ? (file.length ? 'Suivant' : 'Terminer') : 'J\'ai compris'; S.hidden = false; S.addEventListener('click', () => { SFX.click(); poser(); }); S.scrollIntoView({ block: 'nearest' });
    }));
  };
  poser();
}
