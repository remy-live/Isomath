/* La maison à l'écran (game/maison.js) : sa fiche, son panneau (meubles, animaux, trophées) et la barre où l'on écrit les coordonnées d'un meuble à poser. */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { $, escHtml } from '../core/dom.js';
import { BASE_SCALE, typo } from '../core/util.js';
import { adoptPet, ANIMALS, leavePet, MAX_PETS, petHow, petMet, petName, petSave, renamePet, walkPet } from '../game/animals.js';
import { SFX } from '../game/audio.js';
import { coinsLeft } from '../game/cosmetics.js';
import { furnitureOf } from '../game/furniture.js';
import { atMaison, CAM_KEYS, canStore, forSale, goMaison, maisonAllowed, maisonSave, newRooms, nextRoom, patPet, placeName, putFurniture, rebuildMaison, solvedCount, stockOf, storeFurniture, turnFurniture, whyNot } from '../game/maison.js';
import { setPlan } from '../game/plan.js';
import { curProfile } from '../game/profiles.js';
import { isDone, saveGame } from '../game/save.js';
import { S } from '../game/state.js';
import { TROPHIES } from '../game/trophies.js';
import { emote, W } from '../game/world.js';
import { makeCamera } from '../render/gl.js';
import { closeDlg, openDlg } from './dialog.js';
import { playMode, renderProgress, updateCard } from './hud.js';
import { PITCH_MAX, setPov } from './input.js';
import { bindLivres, openLivres } from './livres-panel.js';
import { toast } from './toast.js';
import { fillModels, turntable } from './vitrine.js';

const s = n => (n > 1 ? 's' : '');

/* ---------- entrer ---------- */
export function enterMaison() {
  const was = atMaison(); closeDlg(true); $('homeModal').classList.remove('show'); document.body.classList.add('started'); goMaison();
  const m = maisonSave(), rooms = newRooms(), p = curProfile();
  if (!m.intro) {
    m.intro = true; saveGame();
    openDlg([{ who: `🏡 Bienvenue chez toi${p ? ', ' + p.name : ''} !`, text: 'C\'est ta maison de détective. Chaque enquête résolue y pose un trophée, et ajoute un morceau au Compas d\'Or sous sa cloche.' },
      { who: '📚 Ton lit et ta bibliothèque', text: 'Ils sont déjà là. Les livres de la bibliothèque sont pleins de casse-tête à manipuler : allumettes, pièces, grenouilles, échecs… Chaque énigme résolue rapporte une pièce.' },
      { who: '🛋️ À toi de la meubler', text: 'Le sol est quadrillé, comme en ville. Pour poser un meuble, tu donnes ses coordonnées : l\'abscisse, puis l\'ordonnée.\nUn tapis et un fauteuil te sont offerts. Les autres meubles s\'achètent avec tes pièces.' },
      { who: '🐾 Et des animaux', text: `Des animaux rencontrés pendant tes enquêtes voudront vivre ici : ${MAX_PETS} au plus. L'un d'eux peut t'accompagner en ville.`, buttons: [{ label: 'Plus tard', cls: '', fn: () => {} }, { label: '🛋️ Poser un meuble →', cls: 'green', fn: () => openMaison('meubles') }] }]);
  } else if (rooms.length) openDlg([{ who: '🔨 La maison a grandi !', text: `Tes enquêtes portent leurs fruits : ${rooms.length > 1 ? `${rooms.slice(0, -1).map(r => r.name).join(', ')} et ${rooms[rooms.length - 1].name} sont ouverts` : `${rooms[0].name} est ouvert`}. Va voir !` }]);
  else if (!was && m.fresh.length) toast(m.fresh.length > 1 ? `🏆 ${m.fresh.length} nouveaux trophées sur l'étagère !` : `🏆 Nouveau trophée : ${TROPHIES[m.fresh[0]][0]} !`, 'ok');
}

export function updateMaisonCard() {
  const p = curProfile(), n = nextRoom(), k = solvedCount(), left = n ? n.need - k : 0;
  $('caseDots').style.display = 'none'; $('caseHint').classList.remove('show'); $('btnCaseHint').style.display = 'none';
  for (const id of ['btnAnswer', 'btnReveal', 'btnNextCase']) $(id).classList.remove('show');
  $('caseLvl').textContent = '🏡'; $('caseChapter').textContent = 'Chez moi'; $('caseTitle').textContent = p ? `La maison de ${p.name}` : 'Ma maison';
  $('caseClue').textContent = typo(n ? `Encore ${left} enquête${s(left)} à résoudre pour ouvrir ${n.name}.` : 'Ta maison est complète : salon, jardin, bureau et grenier.');
  $('caseMeta').textContent = `${coinsLeft()} 💰 • ${k}/${CITY_ORDER.length} trophées • ${petSave().home.length}/${MAX_PETS} animaux`;
  $('maisonActs').classList.add('show');
}

/* ---------- le panneau ---------- */
let tab = 'meubles', shown = null;   /* shown : le trophée regardé de près */
export function openMaison(t) { tab = t || tab; renderMaison(); $('maisonModal').classList.add('show'); }
const closeMaison = () => $('maisonModal').classList.remove('show');
export const maisonOpen = () => $('maisonModal').classList.contains('show');
/* au clavier : Échap referme le panneau ; pendant la sieste, rien */
export const sleeping = () => document.body.classList.contains('sleeping');
export function maisonKey(e) { if (e.key === 'Escape') closeMaison(); }

const PANES = {
  meubles() {
    const c = coinsLeft();
    return `<p class="maison-note">Choisis un meuble, puis donne ses coordonnées. Les pièces 💰 se gagnent en répondant aux passants et en essayant tout dans les villes.</p><div class="maison-grid">${forSale().map(f => {
      const n = stockOf(f.id), full = f.max && !n && (maisonSave().own[f.id] || 0) >= f.max, ok = !full, dear = !n && c < f.price;
      return `<button class="maison-item${n > 0 ? ' have' : dear ? ' cher' : ''}" data-put="${f.id}"${ok ? '' : ' disabled'}><canvas data-model="meuble:${f.id}" data-size="76"></canvas><b>${f.label}</b><small>${n > 0 ? `à poser${n > 1 ? ' : ' + n : ''}` : full ? 'déjà posé' : f.price ? `${f.price} 💰` : 'cadeau !'}${f.where === 'out' ? ' • jardin' : ''}</small></button>`;
    }).join('')}</div>`;
  },
  animaux() {
    const p = petSave(), full = p.home.length >= MAX_PETS;
    const rank = a => (p.home.includes(a.id) ? 0 : petMet(a) ? 1 : 2);
    const room = MAX_PETS - p.home.length;
    return `<p class="maison-note">${full ? `Ta maison est pleine : ${MAX_PETS} animaux. Pour en adopter un autre, l'un d'eux peut retourner au refuge. Il y est très bien, et tu pourras le reprendre.` : `Il y a de la place pour ${room > 1 ? `${room} animaux` : 'un animal'}. On les rencontre en résolvant des enquêtes.`}</p>${ANIMALS.slice().sort((a, b) => rank(a) - rank(b)).map(a => {
      const home = p.home.includes(a.id), met = petMet(a);
      return `<div class="pet-row${home ? ' home' : met ? '' : ' off'}">${home ? `<div data-pet="${a.id}"></div>` : met ? `<canvas data-model="animal:${a.id}" data-size="76"></canvas>` : '<i>❔</i>'}<span>${home ? `<label class="pet-name">✏️ <input data-name="${a.id}" maxlength="14" autocomplete="off" aria-label="Son nom" value="${escHtml(petName(a.id))}"></label>` : `<b>${met ? escHtml(petName(a.id)) : '???'}</b>`}${met ? a.met : petHow(a)}</span>
        <span class="pet-btns">${home ? `<button class="pbtn${p.walk === a.id ? ' green' : ''}" data-walk="${a.id}" aria-pressed="${p.walk === a.id}">${p.walk === a.id ? '✔ M\'accompagne' : 'M\'accompagner'}</button><button class="pbtn" data-leave="${a.id}">Au refuge</button>` : met ? `<button class="pbtn green" data-adopt="${a.id}"${full ? ' disabled style="opacity:.5"' : ''}>Adopter</button>` : ''}</span></div>`;
    }).join('')}`;
  },
  trophees() {
    const k = solvedCount();
    if (!shown || !isDone(shown)) shown = CITY_ORDER.filter(isDone).pop() || null;
    return `${shown ? `<div class="trophy-view"><span id="trophyView"></span><span><b>${TROPHIES[shown][0]}</b><small>${CITY_DEFS[shown].label} : ${QUESTS[shown].piece} du Compas d'Or</small><small>Fais-le tourner avec ton doigt.</small></span></div>` : ''}
      <p class="maison-note">${k} trophée${s(k)} sur ${CITY_ORDER.length}. Chaque enquête résolue en pose un sur l'étagère, et ajoute un morceau au Compas d'Or.</p>
      <div class="maison-grid">${CITY_ORDER.filter(isDone).map(id => `<button class="maison-item have${id === shown ? ' on' : ''}" data-trophy="${id}"><canvas data-model="trophee:${id}" data-size="76"></canvas><b>${TROPHIES[id][0]}</b></button>`).join('')}</div>
      <details class="method"><summary>Ceux qu'il te reste à gagner : ${CITY_ORDER.length - k}</summary><div class="pieces">${CITY_ORDER.filter(id => !isDone(id)).map(id => `<span class="piece">○ ${CITY_DEFS[id].label}</span>`).join('')}</div></details>`;
  }
};

export function renderMaison() {
  const body = $('maisonBody'); body.innerHTML = PANES[tab](); $('maisonCoins').textContent = `${coinsLeft()} 💰`;
  document.querySelectorAll('#maisonTabs .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  const on = (attr, f) => body.querySelectorAll(`[data-${attr}]`).forEach(b => b.addEventListener('click', () => { SFX.click(); f(b.dataset[attr]); }));
  const redo = () => { rebuildMaison(); renderMaison(); updateCard(); };
  on('put', id => { const f = furnitureOf(id), miss = stockOf(id) > 0 ? 0 : f.price - coinsLeft(); if (miss > 0) { SFX.warn(); toast(`Il te manque ${miss} 💰 pour : ${f.label}.`, 'warn'); return; } closeMaison(); startPlacing(id); });
  on('adopt', id => { if (adoptPet(id)) { SFX.ok(); toast(`${petName(id)} s'installe chez toi !`, 'ok'); redo(); } });
  on('leave', id => { leavePet(id); toast(`${petName(id)} retourne au refuge. Tu peux le reprendre quand tu veux.`); redo(); });
  on('walk', id => { walkPet(id); toast(petSave().walk === id ? `${petName(id)} t'accompagnera en ville.` : `${petName(id)} reste à la maison.`, 'ok'); renderMaison(); });
  on('trophy', id => { shown = id; renderMaison(); body.parentNode.scrollTop = body.scrollTop = 0; });
  /* les objets, en 3D (ui/vitrine.js) : des vignettes ; les animaux de la maison et le trophée choisi tournent */
  fillModels(body); if ($('trophyView')) $('trophyView').appendChild(turntable(`trophee:${shown}`, 150));
  body.querySelectorAll('[data-pet]').forEach(e => e.appendChild(turntable(`animal:${e.dataset.pet}`, 76)));
  body.querySelectorAll('[data-name]').forEach(i => i.addEventListener('change', () => renamePet(i.dataset.name, i.value)));
}

/* ---------- poser un meuble par ses coordonnées ---------- */
/* v : les deux nombres écrits ; f : la case où l'on écrit ; r : les quarts de tour ; top : vu de dessus ; cam : la caméra d'avant */
export const PLACING = { id: null, move: null, v: ['', ''], f: 0, r: 0, top: false, cam: null };
const point = () => (PLACING.v[0] !== '' && PLACING.v[1] !== '' ? PLACING.v.map(Number) : null);
/* le point écrit et ce qu'il vaut, pour le fantôme (render/ghost.js) */
export const placingGhost = () => { const p = PLACING.id && point(); return p ? { id: PLACING.id, x: p[0], y: p[1], r: PLACING.r, ok: !whyNot(PLACING.id, p[0], p[1], PLACING.move) } : null; };

/* sur un téléphone, droit ou couché, on pose vu de dessus : les nombres des axes y sont les plus grands */
const smallScreen = () => Math.min(window.innerWidth, window.innerHeight) < 600;
export function startPlacing(id, move = null) {
  setPov(false); setPlan(false);   /* poser un meuble a sa propre vue */
  PLACING.cam = PLACING.cam || Object.fromEntries(CAM_KEYS.map(k => [k, S[k]]));
  Object.assign(PLACING, { id, move, v: ['', ''], f: 0, r: move ? move.r || 0 : 0, top: smallScreen() }); W.frozen = true; W.player.path = null;
  document.body.classList.add('placing'); $('placeBar').classList.add('show');
  renderPlacing(); fitView();
}
/* Toute la maison dans la place que laisse la barre, avec les axes et le quadrillage : c'est là qu'on lit les coordonnées. Sur un téléphone tenu droit, on la voit d'abord de dessus : les nombres y sont plus grands. */
function fitView() {
  const def = CITY_DEFS[W.id], w = window.innerWidth, h = window.innerHeight, bar = $('placeBar').getBoundingClientRect(), side = bar.left > w * 0.4, aw = side ? bar.left : w, ah = side ? h : bar.top;
  S.showGrid = S.showAxes = true; S.follow = false; S.is2D = PLACING.top; S.tYaw = PLACING.top ? 0 : def.yaw; S.tPitch = PLACING.top ? PITCH_MAX : def.pitch;
  S.tZoom = PLACING.top ? Math.min(aw / 15.6, ah / 15.4) / BASE_SCALE : Math.min(aw / 20.6, ah / 16.4) / BASE_SCALE;
  const mid = (W.C.land[0] + W.C.land[1]) / 2, cam = makeCamera(S.tYaw, S.tPitch, mid, mid, 0, BASE_SCALE * S.tZoom, w / 2, h * 0.52, w, h), c = cam.unproj(w - aw / 2, h * 1.04 - ah / 2, 0);   /* le point à viser pour que le milieu du terrain tombe au milieu de la place libre */
  S.tCx = c.x; S.tCy = c.y;
}
function stopPlacing() {
  const { cx, cy, zoom, yaw, pitch } = S; Object.assign(S, PLACING.cam, { cx, cy, zoom, yaw, pitch }); PLACING.cam = null; PLACING.id = PLACING.move = null; W.frozen = !!S.dlg;   /* la caméra revient en douceur */
  document.body.classList.remove('placing'); $('placeBar').classList.remove('show');
  updateCard(); renderProgress();
}

function renderPlacing(err) {
  const f = furnitureOf(PLACING.id), p = point(), no = p ? whyNot(PLACING.id, p[0], p[1], PLACING.move) : '';
  $('placeName').textContent = `${f.icon} ${f.label}${PLACING.move || stockOf(PLACING.id) > 0 || !f.price ? '' : ` (${f.price} 💰)`}`;
  ['placeX', 'placeY'].forEach((id, i) => { $(id).textContent = PLACING.v[i] || '?'; $(id).classList.toggle('on', PLACING.f === i); });
  const m = $('placeMsg'); m.className = err || no ? 'bad' : p ? 'good' : '';
  m.textContent = typo(err || no || (p ? 'C\'est le point de l\'anneau vert.' : PLACING.f ? 'Écris l\'ordonnée : c\'est le nombre de l\'axe bleu.' : 'Écris l\'abscisse : c\'est le nombre de l\'axe rouge. Puis « ; ».'));
  $('btnPlaceOk').disabled = !p || !!no; $('btnPlaceOk').style.opacity = !p || no ? 0.5 : 1; $('btnPlaceTurn').style.display = f.r ? '' : 'none'; $('btnPlaceView').textContent = PLACING.top ? '◆ Vue iso' : '▦ Dessus';
}

function typeKey(k) {
  const v = PLACING.v, i = PLACING.f;
  if (k === '⌫') { if (v[i]) v[i] = v[i].slice(0, -1); else if (i) PLACING.f = 0; }
  else if (k === ';') PLACING.f = 1;
  else if (v[i].length < 2) v[i] = v[i] === '0' ? k : v[i] + k;
  SFX.click(); renderPlacing();
}
export function placingKey(e) {
  if (/^[0-9]$/.test(e.key)) typeKey(e.key); else if (e.key === 'Backspace') typeKey('⌫'); else if ([';', ',', 'Tab', ' '].includes(e.key)) { e.preventDefault(); typeKey(';'); }
  else if (e.key === 'Enter') { e.preventDefault(); drop(); } else if (e.key === 'Escape') stopPlacing(); else if (e.code === 'KeyR') { PLACING.r = (PLACING.r + 1) % 4; renderPlacing(); }
}
/* un doigt sur le sol : on rappelle la règle du jeu */
export function placingTap() { renderPlacing('Ici, on ne pose pas au doigt : écris les coordonnées du point.'); }

function drop() {
  const p = point(); if (!p) return;
  const id = PLACING.id, no = putFurniture(id, p[0], p[1], PLACING.r, PLACING.move);
  if (no) { SFX.warn(); renderPlacing(no); return; }
  stopPlacing(); SFX.ok(); toast(`${furnitureOf(id).label} : en place au point (${p[0]} ; ${p[1]}).`, 'ok');
}

/* ---------- ce qu'on fait d'un meuble, d'un animal, d'une vitrine ---------- */
export function doMaison(t) {
  const P = W.player; P.yaw = Math.atan2(t.y - P.y, t.x - P.x);
  if (t.what === 'pet') { toast(patPet(t.o), 'ok'); return; }
  if (t.what === 'trophees') { SFX.click(); openMaison('trophees'); return; }
  if (t.what === 'compas') {
    const k = solvedCount(), n = CITY_ORDER.length, last = CITY_ORDER.filter(isDone).pop();
    openDlg([{ who: '📐 Le Compas d\'Or', text: k === n ? 'Il est complet, et il brille ! Tous ses morceaux sont là.' : k ? `Tu as retrouvé ${k} morceau${k > 1 ? 'x' : ''} sur ${n} : il en manque ${n - k}. Le dernier retrouvé : ${QUESTS[last].piece}.` : `La cloche est vide : seul un fil gris dessine sa forme. Il faut retrouver ${n} morceaux, un par enquête.` }]); return;
  }
  if (furnitureOf(t.o.id).books) { SFX.click(); openLivres(t.o); return; }
  furnitureDlg(t.o);
}
/* un meuble posé : ce qu'il raconte, et ce qu'on peut en faire */
export function furnitureDlg(p) {
  const f = furnitureOf(p.id);
  if (f.notes) for (const [q, d, at] of f.notes) SFX.tone(q, d, p.id === 'batterie' ? 'square' : 'triangle', 0.06, at);
  openDlg([{ who: `${f.icon} ${f.label} — ${placeName(p)}`, text: f.txt, buttons: [
    ...(canStore(p) ? [{ label: '📦 Ranger', cls: '', fn: () => { storeFurniture(p); toast(`${f.label} : c'est rangé, à retrouver dans les meubles à poser.`); } }] : []),
    ...(f.r ? [{ label: '⟳ Tourner', cls: '', fn: () => { turnFurniture(p); furnitureDlg(p); } }] : []),   /* la fiche revient : on tourne autant de fois qu'on veut */
    { label: '📍 Déplacer', cls: '', fn: () => startPlacing(p.id, p) }, f.bed ? { label: '💤 Dormir', cls: 'green', fn: sleep } : { label: 'OK', cls: 'green' }] }]);
}
/* une petite sieste : l'écran s'éteint un instant */
function sleep() {
  document.body.classList.add('sleeping'); W.frozen = true; SFX.tone(392, 0.5, 'sine', 0.04); SFX.tone(330, 0.7, 'sine', 0.04, 0.5);
  setTimeout(() => { document.body.classList.remove('sleeping'); W.frozen = !!S.dlg || !!PLACING.id; emote(W.player, 'cheer', 0.9); toast('Bien dormi ! Tu te réveilles en pleine forme.', 'ok'); }, 2400);
}

export function bindMaison() {
  for (const id of ['btnMaison', 'btnMaisonMenu']) $(id).addEventListener('click', () => { SFX.click(); document.querySelectorAll('.pop-panel.show').forEach(e => e.classList.remove('show')); enterMaison(); });
  $('btnMaisonMenu').style.display = maisonAllowed() ? '' : 'none';
  document.querySelectorAll('#maisonActs [data-tab]').forEach(b => b.addEventListener('click', () => { SFX.click(); openMaison(b.dataset.tab); }));
  document.querySelectorAll('#maisonTabs [data-tab]').forEach(b => b.addEventListener('click', () => { SFX.click(); openMaison(b.dataset.tab); }));
  $('btnQuitMaison').addEventListener('click', () => { SFX.click(); playMode('story'); });
  bindLivres();
  $('btnCloseMaison').addEventListener('click', closeMaison);
  $('maisonModal').addEventListener('click', e => { if (e.target === $('maisonModal')) closeMaison(); });
  for (const k of ['1', '2', '3', '4', '5', ';', '6', '7', '8', '9', '0', '⌫']) { const b = document.createElement('button'); b.className = 'num-key'; b.type = 'button'; b.textContent = k; if (k === '⌫') b.setAttribute('aria-label', 'Effacer'); b.addEventListener('click', () => typeKey(k)); $('placeKeys').appendChild(b); }
  $('placeX').addEventListener('click', () => { PLACING.f = 0; PLACING.v[0] = ''; renderPlacing(); }); $('placeY').addEventListener('click', () => { PLACING.f = 1; PLACING.v[1] = ''; renderPlacing(); });
  $('btnPlaceNo').addEventListener('click', () => { SFX.click(); stopPlacing(); }); $('btnPlaceOk').addEventListener('click', drop);
  $('btnPlaceView').addEventListener('click', () => { SFX.click(); PLACING.top = !PLACING.top; renderPlacing(); fitView(); });
  window.addEventListener('resize', () => { if (PLACING.id) { PLACING.top = smallScreen(); renderPlacing(); fitView(); } });   /* on tourne le téléphone en pleine pose */
  $('btnPlaceTurn').addEventListener('click', () => { SFX.click(); PLACING.r = (PLACING.r + 1) % 4; renderPlacing(); });
}
