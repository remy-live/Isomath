/* La bulle du guide : une seule phrase, en bas de l'écran, et un seul gros bouton. Elle remplace toute l'interface pendant le départ
   (game/depart.js) et dans l'interface simple (game/simple.js). Une main animée montre le geste à faire.
   Les messages éphémères (ui/toast.js) y passent aussi : il n'y a qu'un endroit à lire.
   Les couleurs des axes, l'énoncé ligne par ligne et le prénom du joueur : ui/paint.js. */
import { $, escHtml } from '../core/dom.js';
import { typo } from '../core/util.js';
import { S } from '../game/state.js';
import { paint, paintClue } from './paint.js';

const GUIDE = { fn: null, alt: null, acts: [], hand: null, key: '', push: 0, side: 0, note: '', tone: '', axis: null, left: 0 };

/* text : la phrase, ou l'énoncé (clue : il se lit ligne par ligne) ; tale : l'histoire, en petit, au-dessus ; btn / fn : le gros bouton ; alt / altFn : le bouton discret, à sa gauche ;
   aid : un coup de pouce, dessous ; acts : les petits boutons { label, fn } du moment (un outil, « Annuler »…) ; sub : une ligne plus petite ; dots : [étape, nombre d'étapes] ; ok : la bulle passe au vert (« Bravo ! »).
   Un message en cours (guideNote) prend la place de la phrase ; une erreur s'écrit dessous, et la ligne à revoir clignote. */
export function guideSay({ text, clue = false, tale = '', aid = '', btn = '', fn = null, alt = '', altFn = null, acts = [], sub = '', dots = null, ok = false }) {
  const miss = GUIDE.note && GUIDE.axis !== null ? GUIDE.note : '';
  if (GUIDE.note && !miss) { text = GUIDE.note; clue = false; ok = ok || GUIDE.tone === 'ok'; sub = tale = ''; }
  if (miss) tale = sub = '';
  const key = [text, clue, tale, miss, aid, btn, alt, ok, sub, dots, ...acts.map(a => a.label)].join('|'); Object.assign(GUIDE, { fn, alt: altFn, acts });
  if (key === GUIDE.key) return;
  const T = $('guideText'), fresh = T.dataset.txt !== text; GUIDE.key = key; T.dataset.txt = text;
  T.innerHTML = clue ? paintClue(text) : paint(text); T.classList.toggle('long', text.length > 130); T.classList.toggle('words', !T.querySelector('.g-lx, .g-ly'));   /* words : pas de ligne à faire clignoter, seulement des mots */
  T.classList.toggle('miss-x', !!miss && GUIDE.axis.includes('x')); T.classList.toggle('miss-y', !!miss && GUIDE.axis.includes('y')); T.classList.toggle('miss-z', !!miss && GUIDE.axis.includes('z'));
  for (const [id, txt] of [['guideTale', tale], ['guideMiss', miss || aid]]) { $(id).innerHTML = paint(txt); $(id).hidden = !txt; }
  $('guideSub').textContent = typo(sub); $('guideSub').hidden = !sub;
  $('guideDots').innerHTML = dots ? Array.from({ length: dots[1] }, (_, i) => `<i class="${i < dots[0] ? 'done' : i === dots[0] ? 'cur' : ''}"></i>`).join('') : ''; $('guideDots').hidden = !dots;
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
  const w = window.innerWidth, h = window.innerHeight, on = $('guide').classList.contains('show') && !S.dlg, b = on ? $('guide').getBoundingClientRect() : null;
  if (b && h < 560 && w > h) { GUIDE.side = b.left / 2 - w / 2; GUIDE.push = h * 0.5 - h * 0.52; return { w: b.left, h }; }
  const low = b ? b.top : h; GUIDE.side = 0; GUIDE.push = 24 + (low - 24) / 2 - h * 0.52; return { w, h: low - 24 };
}

/* À chaque image : la main suit son point quand la vue bouge */
export function tickGuide(cam, dt) {
  $('guide').classList.toggle('off', !!S.dlg);   /* un dialogue prend la place de la bulle */
  const room = $('guide').classList.contains('show') || S.sidePush ? guideRoom() : null;
  S.sidePush = (S.sidePush || 0) + ((room ? GUIDE.side : 0) - (S.sidePush || 0)) * Math.min(1, dt * 6);
  const m = GUIDE.hand; if (!m) return;
  const b = m.at instanceof window.Element && m.at.getBoundingClientRect(), q = b ? { x: b.left + b.width / 2, y: b.top + b.height * 0.82 } : m.at ? cam.proj(m.at[0], m.at[1], 0) : { x: cam.ox, y: cam.oy };
  $('guideHand').style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px)`;
}
export const guidePush = () => ($('guide').classList.contains('show') && !S.dlg ? GUIDE.push : 0);

export function bindGuide() {
  $('btnGuide').addEventListener('click', guidePress);
  $('btnGuideAlt').addEventListener('click', () => { if (GUIDE.alt) GUIDE.alt(); });
  $('guideActs').addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) GUIDE.acts[Number(b.dataset.i)].fn(); });
}
