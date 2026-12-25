/* ★ Quêtes des passants : dans chaque ville, quelques habitants (marqués « ! ») demandent un petit service.
   Trois sortes, toutes faciles (6e) :
   - chien : son chien s'est sauvé ; on va le chercher au point indiqué (Espace pour le prendre), puis on le ramène ;
   - affiche : il a oublié ses lunettes ; on va lire une affiche, puis on revient répondre à sa question ;
   - chemin : il cherche un lieu ; on lui donne ses coordonnées.
   Récompense : des pièces 💰. Une quête réussie ne se refait pas (sauvegardée par ville dans prog(id).side). */
import { QUESTS } from '../cities/index.js';
import { fmtCoord, mulberry32 } from '../core/util.js';
import { crowdLook, randomLook } from './characters.js';
import { toMath, toWorld } from './coords.js';
import { EXPRESS } from './express.js';
import { onTrack } from './gadgets.js';
import { NAV } from './nav.js';
import { posterQuiz } from './posters.js';
import { prog, saveGame } from './save.js';
import { W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { renderProgress, updateSideLine } from '../ui/hud.js';
import { toast } from '../ui/toast.js';

const P = m => `(${fmtCoord(m[0])} ; ${fmtCoord(m[1])})`;

const DOGS = [{ name: 'Médor', col: '#b45309', col2: '#92400e' }, { name: 'Biscotte', col: '#f5f5f4', col2: '#d6d3d1', breed: 'small' }, { name: 'Saucisse', col: '#78350f', col2: '#451a03', breed: 'long' }, { name: 'Réglisse', col: '#1f2937', col2: '#111827' }];

const NAMES = ['Mme Lili', 'M. Bernard', 'Mme Fatou', 'M. Hugo', 'Mme Rosa', 'M. Ahmed', 'Mme Jeanne', 'M. Paulo'];

export const SIDE = { givers: [], dog: null, active: null };

/* Où l'on peut poser un giver, un chien : point praticable proche d'un point entier atteignable */
function spotNear(m) { const t = toWorld(m); if (NAV.free(t[0], t[1])) return t; const c = NAV.nearest(NAV.cell(t[0], t[1])); return c >= 0 ? NAV.pos(c) : null; }

/* X : contexte des affaires express (points atteignables, affiches, lieux), voir express.js caseContext */
export function spawnSideQuests(C, X) {
  SIDE.givers = []; SIDE.dog = null; SIDE.active = null;
  if (C.mini || C.life < 4 || W.floor) return;   /* dans un immeuble, ceux qui ont besoin d'aide attendent dans le hall */   /* C.life : l'interface simple n'apporte les services qu'après quelques villes (game/simple.js) */
  const rnd = mulberry32(C.id.length * 71 + 3), done = prog(W.id).side || [], taken = [];
  const papers = QUESTS[C.id].steps.flatMap(st => (st.code ? [st.code.sign.at, ...(st.code.paper ? [st.code.paper.at] : [])] : [])).map(toWorld);   /* les messages codés et leurs papiers : on n'attend pas devant */
  const pickK = minFrom => { for (let t = 0; t < 60; t++) { const k = X.K[Math.floor(rnd() * X.K.length)]; if (minFrom.every(m => Math.hypot(m[0] - k[0], m[1] - k[1]) > 4)) return k; } return null; };
  const spot = () => { for (let t = 0; t < 60; t++) { const w = C.wander[Math.floor(rnd() * C.wander.length)]; if (w && taken.every(q => Math.hypot(q[0] - w.x, q[1] - w.y) > 3) && Math.hypot(C.spawn.x - w.x, C.spawn.y - w.y) > 1 && !onTrack(w.x, w.y) && [...C.npcs, ...(C.doors || []), ...papers.map(q => ({ x: q[0], y: q[1] }))].every(n => Math.hypot(n.x - w.x, n.y - w.y) > 1.3))   /* ni à portée de voix d'un témoin de l'enquête, ni devant une porte */ { taken.push([w.x, w.y]); return [w.x, w.y]; } } return null; };
  const add = (kind, extra) => {
    const at = spot(); if (!at) return;
    if (typeof extra === 'function') { extra = extra(at); if (!extra) return; }
    const k = C.crowd ? crowdLook(C.crowd, SIDE.givers.length * 3 + 5, rnd) : randomLook(SIDE.givers.length * 3 + 5, rnd);
    SIDE.givers.push({ kind: 'side', quest: kind, id: kind, name: NAMES[Math.floor(rnd() * NAMES.length)], x: at[0], y: at[1], z: C.zAt(at[0], at[1]), yaw: rnd() * 6.28, yaw0: 0,
      look: k.look, sc: k.sc * 1.15, role: k.role === 'kid' ? 'plain' : k.role, seed: rnd() * 10, phase: 0, mv: 0, done: done.includes(kind), ...extra });
  };
  /* le chien perdu : à un point entier libre, ni sur une chaussée, ni là où l'enquête se joue (étape, animal à ramener, témoin, manipulation) */
  const busy = [...QUESTS[C.id].steps.flatMap(st => [st.at, ...(st.deliver ? st.deliver.spots : []), ...(st.code ? [st.code.sign.at, ...(st.code.paper ? [st.code.paper.at] : [])] : [])]).map(toWorld), ...[...C.npcs, ...W.npcs].map(n => [n.x, n.y]), ...C.gadgets.flatMap(q => [[q.x, q.y], q.mark])];
  const quiet = r => X.K.filter(k => { const t = toWorld(k); return NAV.free(t[0], t[1]) && !C.roadAt(t[0], t[1]) && !onTrack(t[0], t[1]) && busy.every(b => Math.hypot(b[0] - t[0], b[1] - t[1]) > r); });
  const calm = [1, 0.75].map(quiet).find(l => l.length) || [];   /* dans un petit lieu très rempli, on se contente d'un peu moins de place */
  if (X.K.length) add('chien', at => {   /* et à bonne distance de son maître : il faut aller le chercher */
    const far = calm.filter(k => { const t = toWorld(k); return Math.hypot(t[0] - at[0], t[1] - at[1]) > 3; }), pool = far.length ? far : calm, k = pool.length ? pool[Math.floor(rnd() * pool.length)] : pickK([]);
    return k && { dog: DOGS[Math.floor(rnd() * DOGS.length)], dogAt: k };
  });
  if (X.posters.length) add('affiche', { poster: X.posters[Math.floor(rnd() * X.posters.length)] });
  if (X.places.length >= 3) add('chemin', { place: X.places[Math.floor(rnd() * X.places.length)] });
  for (const g of SIDE.givers) g.yaw0 = g.yaw;
  /* le chien perdu attend à son point dès l'arrivée dans la ville : qui passe par là avant d'avoir parlé à son maître le voit déjà */
  const g = SIDE.givers.find(q => q.quest === 'chien' && !q.done), t = g && spotNear(g.dogAt);
  if (t) { SIDE.dog = { kind: 'dog', ...g.dog, x: t[0], y: t[1], z: C.zAt(t[0], t[1]), yaw: rnd() * 6.28, sit: true, sc: 0.9, mv: 0, phase: 0, seed: 4, carried: false, side: true, owner: g }; W.pets.push(SIDE.dog); }
  updateSideLine();
}

/* Texte de la ligne « Service » sous l'objectif (ou null) */
export function sideLineText() {
  const g = SIDE.active; if (!g) return null;
  const at = 'près de ' + P(toMath(g.x, g.y).map(Math.round));   /* l'habitant attend au coin d'une rue */
  if (g.quest === 'chien') return SIDE.dog && SIDE.dog.carried ? `🤝 Service : ramène ${g.dog.name} à ${g.name}, ${at}.` : `🤝 Service : retrouve ${g.dog.name} au point ${P(g.dogAt)}, puis ramène-le à ${g.name}, ${at}.`;
  if (g.quest === 'affiche') return `🤝 Service : lis l'affiche « ${g.poster.title} » (près de ${P(g.poster.m.map(Math.round))}), puis reviens voir ${g.name}, ${at}.`;
  return null;
}

const reward = (g, n) => {
  const p = prog(W.id); p.coins += n; (p.side || (p.side = [])).push(g.quest); g.done = true; saveGame(); renderProgress();
  SIDE.active = null; updateSideLine();
};

/* Parler à un habitant qui a un service à demander */
export function talkGiver(g) {
  const Pl = W.player; Pl.yaw = Math.atan2(g.y - Pl.y, g.x - Pl.x); g.talking = true;
  const close = () => { g.talking = false; };   /* aussi appelé par les boutons : un bouton qui agit ferme le dialogue sans le signaler */
  if (g.done) { openDlg([{ who: '💬 ' + g.name, text: '« Encore merci pour tout à l\'heure, détective ! »' }], close); return; }
  if (g.quest === 'chien') {
    if (SIDE.active === g) { openDlg([{ who: '🐶 ' + g.name, text: `« Tu n'as pas encore trouvé ${g.dog.name} ? On l'a vu au point ${P(g.dogAt)}. »` }], close); return; }
    openDlg([{ who: '🐶 ' + g.name, text: `« Mon chien ${g.dog.name} s'est sauvé ! Quelqu'un l'a vu au point ${P(g.dogAt)} : abscisse ${fmtCoord(g.dogAt[0])}, ordonnée ${fmtCoord(g.dogAt[1])}. Tu veux bien me le ramener ? »`,
      buttons: [{ label: 'Pas maintenant', cls: '' }, { label: "D'accord !", cls: 'green', fn: () => { close(); acceptDog(g); } }] }], close);
    return;
  }
  if (g.quest === 'affiche') {
    const A = g.poster.look.poster, near = P(g.poster.m.map(Math.round));
    if (SIDE.active !== g) {
      openDlg([{ who: '👓 ' + g.name, text: `« J'ai oublié mes lunettes à la maison… L'affiche « ${A.title} » est collée près du point ${near}. Tu veux bien aller la lire pour moi ? J'aimerais savoir : ${A.ask.q.charAt(0).toLowerCase() + A.ask.q.slice(1)} »`,
        buttons: [{ label: 'Pas maintenant', cls: '' }, { label: "J'y vais !", cls: 'green', fn: () => { close(); SIDE.active = g; updateSideLine(); } }] }], close);
      return;
    }
    const Q = posterQuiz(A, `C'est écrit sur l'affiche « ${A.title} ».`);
    Q.onAnswer = good => { if (good) reward(g, 1); else toast(`Relis l'affiche « ${A.title} », près de ${near}, puis reviens.`, 'warn'); };
    openDlg([{ who: '👓 ' + g.name, text: `« Alors, tu as lu l'affiche ? ${A.ask.q} »`, quiz: Q }], close);
    return;
  }
  /* chemin : la réponse se lit sur le plan */
  const m = g.place.m, good = P(m), wrongs = [P([m[1], m[0]]), P([m[0] + 1, m[1]]), P([m[0], m[1] - 1]), P([m[0] - 1, m[1] + 1])].filter(w => w !== good);
  const opts = [good, ...wrongs.filter((w, i) => wrongs.indexOf(w) === i).slice(0, 3)].sort(() => Math.random() - 0.5);
  const Q = { q: `Quelles sont les coordonnées : ${g.place.name} ?`, opts, ok: opts.indexOf(good), single: true,
    why: `On cherche le lieu sur le plan, puis on lit l'abscisse (axe rouge) et l'ordonnée (axe bleu) : ${good}.`, onAnswer: ok => { if (ok) reward(g, 1); } };
  openDlg([{ who: '🗺 ' + g.name, text: `« Excusez-moi, je suis perdu… Je cherche ${g.place.name}. Pouvez-vous me donner ses coordonnées ? »`, quiz: Q }], close);
}

function acceptDog(g) { SIDE.active = g; updateSideLine(); }

/* Action possible ici pour une quête de passant (ou null) : prendre le chien, le rendre */
export function sideAction() {
  const d = SIDE.dog, Pl = W.player; if (!d || SIDE.active !== d.owner) return null;
  const g = d.owner;
  if (!d.carried && Math.hypot(d.x - Pl.x, d.y - Pl.y) < 0.6) return { kind: 'sidePick', label: `🐶 Prendre ${d.name}` };
  if (d.carried && Math.hypot(g.x - Pl.x, g.y - Pl.y) < 0.8) return { kind: 'sideGive', label: `🤝 Rendre ${d.name} à ${g.name}` };
  return null;
}

/* Le chien perdu, croisé avant d'avoir parlé à son maître : son collier dit à qui le ramener. Seulement en enquête, et après tout le reste
   (objectif, objet de la chasse, manipulation) : ce chien ne doit jamais masquer une autre action. */
export function strayDogAction() {
  const d = SIDE.dog, Pl = W.player;
  return d && !d.carried && SIDE.active !== d.owner && EXPRESS.mode === 'story' && Math.hypot(d.x - Pl.x, d.y - Pl.y) < 0.6 ? { kind: 'sidePick', label: '🐶 Un chien perdu : regarder son collier' } : null;
}

export function doSideAction(a) {
  const d = SIDE.dog, g = d.owner;
  if (a.kind === 'sidePick') {
    const known = SIDE.active === g, at = P(toMath(g.x, g.y).map(Math.round));
    SIDE.active = g; d.carried = true; d.sit = false; updateSideLine();
    toast(known ? `${d.name} te suit ! Ramène-le à ${g.name}.` : `Sur son collier : « ${d.name}. Mon maître : ${g.name}, près de ${at}. » Il te suit !`, 'ok'); return;
  }
  W.pets.splice(W.pets.indexOf(d), 1); SIDE.dog = null;
  reward(g, 2);
  openDlg([{ who: '🐶 ' + g.name, text: `« ${d.name} ! Merci, détective ! Voici 2 pièces pour ta peine. » (+2 💰)` }]);
}

/* Le chien suit le détective ; les habitants se tournent vers lui quand il approche */
export function updateSide(dt) {
  const d = SIDE.dog, Pl = W.player;
  if (d && d.carried) {
    const tx = Pl.x - Math.cos(Pl.yaw) * 0.22 + Math.cos(Pl.yaw - 1.57) * 0.12, ty = Pl.y - Math.sin(Pl.yaw) * 0.22 + Math.sin(Pl.yaw - 1.57) * 0.12;
    const dx = tx - d.x, dy = ty - d.y, dd = Math.hypot(dx, dy);
    if (dd > 3) { d.x = tx; d.y = ty; } else if (dd > 0.02) { const st = Math.min(dd, dt * (1.2 + dd * 3)); d.x += dx / dd * st; d.y += dy / dd * st; d.yaw = Math.atan2(dy, dx); d.phase += st * 40; }
    d.mv += ((dd > 0.04 ? 1 : 0) - d.mv) * Math.min(1, dt * 10); d.z = W.C.zAt(d.x, d.y);
  }
  for (const g of SIDE.givers) {
    const dist = Math.hypot(Pl.x - g.x, Pl.y - g.y), want = dist < 1.6 ? Math.atan2(Pl.y - g.y, Pl.x - g.x) : g.yaw0;
    g.yaw += (((want - g.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) * Math.min(1, dt * 5);
    g.anim = g.talking ? 'talk' : !g.done && dist < 3 && dist > 0.9 && SIDE.active !== g ? 'wave' : '';
  }
}
