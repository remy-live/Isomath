/* Le passeport à l'écran : le planisphère (un repère : longitude en abscisse, latitude en ordonnée), les pages à tampons, et le départ en avion (game/passeport.js).
   On touche une ville, sur la carte ou sur sa page ; « Partir » fait voler l'avion jusque-là, puis ouvre le lieu. */
import { $, reducedMotion } from '../core/dom.js';
import { fmtCoord, typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { PASS } from '../game/door.js';
import { TERRES } from '../game/monde.js';
import { AERODROME, distanceKm, MONUMENTS, passeport, tampons } from '../game/passeport.js';
import { saveGame } from '../game/save.js';
import { playMode, started } from './hud.js';

const V = { id: null, vol: null, neuf: null };   /* id : la ville choisie ; vol : l'avion est en l'air ; neuf : le tampon qu'on vient de gagner */
const X = lon => lon + 180, Y = lat => 80 - lat, HAUT = 137;   /* la carte va de 80° de latitude à −57° */
export const passeportOpen = () => $('passeportModal').classList.contains('show');
const ici = () => MONUMENTS.find(p => p.id === passeport().ici) || AERODROME;
/* id : le lieu dont on vient de gagner le tampon */
export function openPasseport(id) { const libres = MONUMENTS.filter(p => p.pret), fait = tampons(); V.id = id || (libres.find(p => !fait.includes(p)) || libres[0]).id; V.vol = null; V.neuf = id || null; render(); $('passeportModal').classList.add('show'); if (id) SFX.tone(150, 0.12, 'square', 0.09, 0.45); }
function fermer() { clearTimeout(V.vol); V.vol = null; $('passeportModal').classList.remove('show'); }

/* le trajet : un arc entre les deux villes, d'autant plus haut qu'elles sont loin */
function arc(a, b) { const [x0, y0, x1, y1] = [X(a[0]), Y(a[1]), X(b[0]), Y(b[1])], d = Math.hypot(x1 - x0, y1 - y0); return `M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(4, Math.min(y0, y1) - d * 0.22)} ${x1} ${y1}`; }
function carte() {
  const p = MONUMENTS.find(q => q.id === V.id), fait = tampons(), de = ici(), trait = de.at !== p.at ? arc(de.at, p.at) : '';
  const grille = [-150, -120, -90, -60, -30, 30, 60, 90, 120, 150].map(l => `<path d="M${X(l)} 0V${HAUT}"/>`).join('') + [60, 30, -30].map(l => `<path d="M0 ${Y(l)}H360"/>`).join('');
  const nombres = [-120, -60, 60, 120].map(l => `<text x="${X(l)}" y="${Y(0) + 7.4}" class="lon">${fmtCoord(l)}</text>`).join('') + [60, 30, -30].map(l => `<text x="178" y="${Y(l) + 2}" class="lat">${fmtCoord(l)}</text>`).join('');
  const pins = MONUMENTS.filter(q => q.pret).map(q => { const [x, y] = [X(q.at[0]), Y(q.at[1])], ok = fait.includes(q); return `<g class="pin${ok ? ' fait' : ''}${q === p ? ' choisi' : ''}" data-ville="${q.id}" style="--e:${q.encre}"><circle cx="${x}" cy="${y}" r="9" class="doigt"/>${q === p ? `<path class="croix" d="M${x} ${y}V${Y(0)}"/><path class="croix y" d="M${x} ${y}H180"/>` : ''}<circle cx="${x}" cy="${y}" r="${q === p ? 3.6 : 2.6}" class="point"/></g>`; }).join('');
  return `<svg viewBox="0 0 360 ${HAUT}" role="img" aria-label="Carte du monde"><rect width="360" height="${HAUT}" class="mer"/><g transform="translate(180 80) scale(1 -1)"><path d="${TERRES}" class="terre"/></g><g class="grille">${grille}</g><path d="M0 ${Y(0)}H360" class="axe x"/><path d="M180 0V${HAUT}" class="axe y"/>${nombres}<text x="182.5" y="${Y(0) + 7.4}" class="zero">0</text>
    ${trait ? `<path d="${trait}" class="route" id="route"/>` : ''}${pins}<circle cx="${X(de.at[0])}" cy="${Y(de.at[1])}" r="1.5" class="moi"/><g id="avion" class="avion"><path d="M6 0L1 -1.1L-1.6 -5.4L-3 -5.4L-1.6 -1.1L-4.4 -0.9L-5.6 -2.6L-6.6 -2.6L-5.8 0L-6.6 2.6L-5.6 2.6L-4.4 0.9L-1.6 1.1L-3 5.4L-1.6 5.4L1 1.1Z"/></g></svg>`;
}
const jour = t => (t ? t.split('-').reverse().join('.') : '');
export const tamponSvg = p => `<svg viewBox="0 0 100 78" class="tampon" style="--e:${p.encre}" aria-hidden="true"><g><rect x="4" y="4" width="92" height="70" rx="9"/><rect x="8" y="8" width="84" height="62" rx="6" class="fin"/><path d="${p.dessin}" transform="translate(30 17)"/><text x="50" y="16.5">${p.ville.toUpperCase()}</text><text x="50" y="67.5" class="date">${jour(passeport().jours[p.id])}</text></g></svg>`;
function pages() {
  const fait = tampons();
  return MONUMENTS.map(p => `<button class="page${p.id === V.id ? ' cur' : ''}${p.id === V.neuf ? ' neuf' : ''}" data-ville="${p.id}" ${p.pret ? '' : 'disabled'}>${fait.includes(p) ? tamponSvg(p) : `<span class="vide">${p.pret ? '?' : ''}</span>`}<b>${p.ville}</b><small>${p.pret ? p.pays : 'Bientôt'}</small></button>`).join('');
}
function render() {
  const p = MONUMENTS.find(q => q.id === V.id), n = tampons().length, km = distanceKm(ici().at, p.at), N = MONUMENTS.length;
  $('passeportTitre').textContent = `${n} tampon${n > 1 ? 's' : ''} sur ${N}`;
  $('passeportBody').innerHTML = `<div class="carte">${carte()}</div>
    <div class="vol"><p><b>${p.ville}, ${p.pays}</b><span>${typo(`Longitude (abscisse) : `)}<i class="g-x">${fmtCoord(p.at[0])}</i> · ${typo('latitude (ordonnée) : ')}<i class="g-y">${fmtCoord(p.at[1])}</i>${km ? ` · vol de ${km.toLocaleString('fr-FR')} km` : ''}</span></p><button class="pbtn green" id="btnPartir">Partir</button></div>
    <div class="pages">${pages()}</div>`;
}
function partir() {
  if (V.vol || !started()) return;
  const id = V.id, route = $('route'), avion = $('avion'), but = () => { const p = passeport(); p.ici = id; saveGame(); fermer(); playMode('story', id); };
  SFX.click(); $('btnPartir').disabled = true;
  if (!route || PASS.instant || reducedMotion()) { V.vol = 1; but(); return; }
  const L = route.getTotalLength(), t0 = performance.now(), D = 1400 + L * 7; avion.classList.add('vole'); SFX.tone(196, 1.2, 'sine', 0.04, 0); SFX.tone(294, 1.4, 'sine', 0.03, 0.3);
  const pas = () => { if (!V.vol) return; const u = Math.min(1, (performance.now() - t0) / D), e = u * u * (3 - 2 * u), a = route.getPointAtLength(L * e), b = route.getPointAtLength(Math.min(L, L * e + 1)), c = route.getPointAtLength(Math.max(0, L * e - 1));
    avion.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI}) scale(${0.9 + 0.7 * Math.sin(Math.PI * e)})`); if (u < 1) requestAnimationFrame(pas); };
  V.vol = setTimeout(but, D + 250); pas();
}
export function bindPasseport() {
  $('passeportBody').addEventListener('click', e => { const t = e.target.closest('[data-ville],#btnPartir'); if (!t || V.vol) return; if (t.id === 'btnPartir') { partir(); return; } if (t.disabled) return; SFX.click(); V.id = t.dataset.ville; V.neuf = null; render(); });
  $('btnClosePasseport').addEventListener('click', () => { SFX.click(); fermer(); });
  $('passeportModal').addEventListener('click', e => { if (e.target === $('passeportModal')) fermer(); });
}
export function passeportKey(e) { if (e.code === 'Escape') fermer(); else if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); partir(); } }
