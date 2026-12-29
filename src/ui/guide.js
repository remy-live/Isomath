/* La bulle : une seule phrase, en bas de l'écran, et un seul gros bouton. Ce qu'elle dit vient de game/bulle.js, ou de game/ile.js pendant le départ et les leçons.
   Une main animée montre le geste à faire. Les messages éphémères (ui/toast.js) y passent aussi : il n'y a qu'un endroit à lire.
   Les couleurs des axes, l'énoncé ligne par ligne et le prénom du joueur : ui/paint.js. */
import { $, ecranH, ecranL, escHtml } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { S } from '../game/state.js';
import { liftWidth } from './lift-panel.js';
import { paint, paintClue, paintTalk } from './paint.js';

const GUIDE = { fn: null, alt: null, acts: [], step: null, hand: null, key: '', push: 0, side: 0, note: '', tone: '', axis: null, left: 0 };

/* text : la phrase, ou l'énoncé (clue : il se lit ligne par ligne) ; tale : l'histoire, en petit, au-dessus (un message l'efface) ; recall : l'énoncé rappelé en petit, au même endroit (rien ne l'efface) ; btn / fn : le gros bouton ; alt / altFn : le bouton discret, à sa gauche ;
   aid : un coup de pouce, dessous ; step : un nombre à régler avec − et +, puis à valider { axis ('x', 'y' ou 'z', sa couleur), v (ce qu'on affiche), move(±1), ok } ; acts : les petits boutons { label, fn } du moment (un outil, « Annuler »…) ; sub : une ligne plus petite ; dots : [étape, nombre d'étapes, combien sont validées] : avec ce dernier nombre, les étapes validées sont cochées, et l'on peut toucher la ligne pour les revoir ; ok : la bulle passe au vert (« Bravo ! »).
   Un message en cours (guideNote) prend la place de la phrase ; mais un énoncé ne s'efface jamais : le message s'écrit dessous, et si c'est une erreur de coordonnées, la ligne à revoir clignote. */
export function guideSay({ text, clue = false, tale = '', recall = '', aid = '', btn = '', fn = null, alt = '', altFn = null, acts = [], step = null, sub = '', dots = null, ok = false }) {
  const under = GUIDE.note && (clue || GUIDE.axis !== null) ? GUIDE.note : '', miss = GUIDE.axis !== null ? under : '';
  if (GUIDE.note) { if (!under) { text = GUIDE.note; clue = false; } ok = ok || GUIDE.tone === 'ok'; sub = tale = ''; }
  const key = [text, clue, tale, recall, under, miss, aid, btn, alt, ok, sub, dots, step && step.axis + step.v, ...acts.map(a => a.label)].join('|'); Object.assign(GUIDE, { fn, alt: altFn, acts, step });
  if (key === GUIDE.key) return;
  const T = $('guideText'), fresh = T.dataset.txt !== text; GUIDE.key = key; T.dataset.txt = text;
  T.innerHTML = clue ? paintClue(text) : paint(text); T.classList.toggle('long', text.length > (under || aid ? 90 : 130)); T.classList.toggle('words', !T.querySelector('.g-lx, .g-ly'));   /* words : pas de ligne à faire clignoter, seulement des mots */
  T.classList.toggle('miss-x', !!miss && GUIDE.axis.includes('x')); T.classList.toggle('miss-y', !!miss && GUIDE.axis.includes('y')); T.classList.toggle('miss-z', !!miss && GUIDE.axis.includes('z'));
  for (const [id, txt] of [['guideTale', recall || tale], ['guideMiss', under || aid]]) { $(id).innerHTML = paintTalk(txt); $(id).hidden = !txt; }
  $('guideSub').textContent = typo(sub); $('guideSub').hidden = !sub;
  const D = $('guideDots'), list = !!dots && dots[2] !== undefined; D.classList.toggle('list', list); D.disabled = !list; D.hidden = !dots;
  D.innerHTML = dots ? Array.from({ length: dots[1] }, (_, i) => { const c = i === dots[0] ? 'cur' : i < (dots[2] ?? dots[0]) ? 'done' : ''; return `<i class="${c}">${!list ? '' : c === 'done' ? '✓' : i + 1}</i>`; }).join('') : '';
  if (step) { $('guideStepVal').textContent = step.v; $('guideStep').dataset.axis = step.axis; } $('guideStep').hidden = !step;
  $('guideActs').innerHTML = acts.map((a, i) => `<button data-i="${i}">${escHtml(a.label)}</button>`).join(''); $('guideActs').hidden = !acts.length;
  for (const [id, label] of [['btnGuide', btn], ['btnGuideAlt', alt]]) { $(id).textContent = label; $(id).hidden = !label; }
  $('guideRow').hidden = !btn && !alt;
  const g = $('guide'); g.classList.toggle('ok', ok); g.classList.add('show');
  if (fresh) { g.classList.remove('pop'); void g.offsetWidth; g.classList.add('pop'); }   /* relire la largeur fait repartir l'animation */
}

/* Un message éphémère, à la place de la phrase le temps de le lire ; '' : on l'efface.
   axis : c'est une erreur de coordonnées, sur 'x', 'y', 'xy', ou 'z' (l'étage) ; l'énoncé reste alors affiché, et la ligne à revoir clignote. */
export function guideNote(msg, tone = '', axis = null) { Object.assign(GUIDE, { note: msg, tone, axis, left: msg ? Math.min(9, 2.2 + msg.length * 0.05) : 0 }); }
export const guideNoting = () => !!GUIDE.note;
export function tickNote(dt) { if (GUIDE.left > 0 && (GUIDE.left -= dt) <= 0) GUIDE.note = ''; }
/* ce que la bulle dit en ce moment : le plan n'écrit que les noms de lieux dont elle parle (render/overlay.js) */
export const guideTells = name => ($('guideText').dataset.txt || '').toLowerCase().includes(name.toLowerCase());

export function guideHide() { GUIDE.key = ''; GUIDE.fn = GUIDE.alt = null; GUIDE.acts = []; $('guide').classList.remove('show'); guideHand(null); }
export const guidePress = () => { if (GUIDE.fn) GUIDE.fn(); };

/* La main : 'tap' (elle touche at : un point du monde, ou un bouton de la page), 'swipe' (elle glisse), 'pinch' (deux doigts qui s'écartent) ; null : cachée */
export function guideHand(kind, at = null) { GUIDE.hand = kind && { kind, at }; $('guideHand').className = 'guide-hand' + (kind ? ' show ' + kind : ''); }

/* La vue se centre dans la place que laisse la bulle : au-dessus d'elle, ou à sa gauche sur un téléphone couché. Rend { w, h } : cette place. */
export function guideRoom() {
  const w = ecranL(), h = ecranH(), on = $('guide').classList.contains('show') && !S.dlg, b = on ? $('guide').getBoundingClientRect() : null;
  const lift = liftWidth() / 2;   /* le panneau de l'ascenseur, à gauche */
  if (b && h < 560 && w > h) { GUIDE.side = b.left / 2 - w / 2 + lift; GUIDE.push = h * 0.5 - h * 0.52; return { w: b.left, h }; }
  const low = b ? b.top : h; GUIDE.side = lift; GUIDE.push = 24 + (low - 24) / 2 - h * 0.52; return { w, h: low - 24 };
}

/* À chaque image : la main suit son point quand la vue bouge */
export function tickGuide(cam, dt) {
  $('guide').classList.toggle('off', !!S.dlg);   /* un dialogue prend la place de la bulle */
  const room = $('guide').classList.contains('show') || S.sidePush ? guideRoom() : null;
  const e = Math.min(1, dt * 6); S.sidePush += ((room ? GUIDE.side : 0) - S.sidePush) * e; S.push += (guidePush() - S.push) * e;   /* la vue se centre dans la place que laisse la bulle (ui/input.js, curCam) */
  if (room) { const b = $('guide').getBoundingClientRect(), v = b.height && b.left < 140 ? `${Math.round(ecranH() - b.top)}px` : '0px'; if (GUIDE.high !== v) { GUIDE.high = v; document.documentElement.style.setProperty('--bulle', v); } }   /* ce que la bulle occupe en bas à gauche : la manette se pose au-dessus */
  const m = GUIDE.hand; if (!m) return;
  const b = m.at instanceof window.Element && m.at.getBoundingClientRect(), q = b ? { x: b.left + b.width / 2, y: b.top + b.height * 0.82 } : m.at ? cam.proj(m.at[0], m.at[1], 0) : { x: cam.ox, y: cam.oy };
  $('guideHand').style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px)`;
}
const guidePush = () => ($('guide').classList.contains('show') && !S.dlg ? GUIDE.push : 0);

/* − et + : un appui change le nombre d'un pas, un appui long le fait défiler */
function bindStep(id, d) {
  const b = $(id); let timer = 0, held = false; const stop = () => { clearTimeout(timer); timer = 0; }, move = () => { if (GUIDE.step) { GUIDE.step.move(d); SFX.click(); } };
  b.addEventListener('pointerdown', () => { held = true; stop(); move(); const again = () => { move(); timer = setTimeout(again, 130); }; timer = setTimeout(again, 450); });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, stop);
  b.addEventListener('click', () => { if (!held) move(); held = false; });   /* au clavier */
}

export function bindGuide() {
  bindStep('btnStepLess', -1); bindStep('btnStepMore', 1); $('btnStepOk').addEventListener('click', () => { if (GUIDE.step) GUIDE.step.ok(); });
  $('btnGuide').addEventListener('click', guidePress);
  $('btnGuideAlt').addEventListener('click', () => { if (GUIDE.alt) GUIDE.alt(); });
  $('guideActs').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) GUIDE.acts[Number(b.dataset.i)].fn(); });
}
