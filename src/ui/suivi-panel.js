/* La page du parent (ou de l'enseignant) : pour chaque joueur de l'appareil, ce qui va bien, ce qui bloque, et les records de la maison.
   Les chiffres viennent de game/suivi.js, comptés pendant le jeu ; rien ne sort de l'appareil. */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { $, escHtml } from '../core/dom.js';
import { SFX } from '../game/audio.js';
import { curProfile, profiles, saveOf } from '../game/profiles.js';
import { fmtTime } from '../game/reprise.js';
import { reached, SAVE, starSum } from '../game/save.js';
import { NOTIONS } from '../game/suivi.js';

const ERRORS = {
  etage: 'Oublie de changer d\'étage', autre: 'Cherche au mauvais étage', inverse: 'Échange l\'abscisse et l\'ordonnée', signe: 'Oublie ou change un signe −', ordonnee: 'Trouve l\'abscisse, mais se trompe d\'ordonnée', abscisse: 'Trouve l\'ordonnée, mais se trompe d\'abscisse',
  entre: 'S\'arrête entre deux points du quadrillage', loin: 'Se trompe sur les deux nombres, ou fouille au hasard'
};
const s = n => (n > 1 ? 's' : '');
const duree = sec => { const m = Math.round(sec / 60), h = Math.floor(m / 60); return h ? `${h} h ${String(m % 60).padStart(2, '0')} de jeu` : `${m} min de jeu`; };
const solved = save => CITY_ORDER.filter(id => { const c = (save.cities || {})[id]; return c && (c.done || reached(c) >= QUESTS[id].steps.length); }).length;

/* Le bilan d'un joueur. Une notion « va bien » quand au moins sept énigmes sur dix sont réussies du premier coup, sans aide ; elle est « à retravailler » sous une sur deux. */
export function bilan(save) {
  const S = save.suivi || {}, th = S.th || {}, rows = NOTIONS.filter(t => th[t.id]).map(t => ({ ...th[t.id], label: t.label, k: th[t.id].ok / th[t.id].n }));
  return { rows, good: rows.filter(r => r.n >= 3 && r.k >= 0.7).map(r => r.label), hard: rows.filter(r => r.n >= 2 && r.k < 0.5).sort((a, b) => a.k - b.k).map(r => r.label),
    errs: Object.entries(S.miss || {}).filter(([k]) => ERRORS[k]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([k, n]) => `${ERRORS[k]} (${n} fois)`), sec: S.sec || 0, since: S.since };
}

function card(p) {
  const b = bilan(p.save), list = (title, items, none) => `<div class="suivi-bloc"><b>${title}</b>${items.length ? `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>` : `<p>${none}</p>`}</div>`;
  const stars = Object.values(p.save.cities || {}).reduce((a, c) => a + starSum(c), 0), n = solved(p.save), few = 'Pas encore assez d\'énigmes pour le dire.';
  return `<section class="suivi-card"><h3>${p.icon ? p.icon + ' ' : ''}${escHtml(p.name)}</h3><p class="suivi-nb">${n} enquête${s(n)} résolue${s(n)} • ${stars} ★ • ${duree(b.sec)}</p>
    <div class="suivi-blocs">${list('Ce qui va bien', b.good, few)}${list('À retravailler', b.hard, b.rows.length ? 'Rien pour l\'instant.' : few)}${list('Ses erreurs les plus fréquentes', b.errs, 'Aucune erreur notée.')}</div>
    ${b.hard.length ? '<p class="suivi-note">Pour l\'aider : accueil, puis « S\'entraîner ». Chaque notion s\'y revoit en une minute.</p>' : ''}
    ${b.rows.length ? `<details class="method"><summary>Le détail, notion par notion</summary>${b.rows.map(r => `<div class="skill-row"><span>${r.label}</span><span class="skill-bar"><i style="width:${Math.round(r.k * 100)}%"></i></span><span>${r.ok}/${r.n}</span></div>`).join('')}<p class="suivi-note">Réussies du premier coup, sans se faire accompagner.</p></details>` : ''}
    ${p.save.kart && p.save.kart.courses ? `<p class="suivi-note">Grand Prix : ${p.save.kart.courses} course${s(p.save.kart.courses)}, ${p.save.kart.justes} calcul${s(p.save.kart.justes)} juste${s(p.save.kart.justes)} sur ${p.save.kart.poses}.</p>` : ''}
    ${b.since ? `<p class="suivi-note">Compté depuis le ${b.since.split('-').reverse().join('/')}.</p>` : ''}</section>`;
}

/* les records de la maison : le meilleur temps de chacun, pour les enquêtes finies avec le chrono */
function records(list) {
  const rows = CITY_ORDER.map(id => ({ id, t: list.map(p => ({ name: p.name, time: ((p.save.cities || {})[id] || {}).time })).filter(q => q.time).sort((a, b) => a.time - b.time) })).filter(r => r.t.length);
  return rows.length ? `<section class="suivi-card"><h3>Les records de la maison</h3>${rows.map(r => `<div class="suivi-rec"><span>${CITY_DEFS[r.id].label}</span><span>${r.t.map((q, i) => `${i ? '' : '🏅 '}${escHtml(q.name)} : ${fmtTime(q.time)}`).join(' • ')}</span></div>`).join('')}</section>` : '';
}

/* les joueurs de l'appareil ; sans profils, la partie en cours */
export function openSuivi() {
  const me = curProfile(), list = profiles().length && me ? profiles().map(p => ({ name: p.name, icon: p.icon, save: p === me ? SAVE : saveOf(p) })) : [{ name: 'La partie en cours', icon: '', save: SAVE }];
  $('suiviBody').innerHTML = `<p class="suivi-note">Cette page est pour les parents et les enseignants. Tout reste sur cet appareil.</p>${list.map(card).join('')}${records(list)}`;
  $('suiviModal').classList.add('show');
}
export function bindSuivi(before) { const go = () => { SFX.click(); before(); openSuivi(); }; for (const id of ['btnSuivi', 'btnSuiviProfil']) $(id).addEventListener('click', go); $('btnCloseSuivi').addEventListener('click', () => $('suiviModal').classList.remove('show')); }
