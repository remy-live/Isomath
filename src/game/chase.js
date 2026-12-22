/* La poursuite (world/lieu.js : L.chase). Un chapardeur fanfaron annonce son trajet : son point de départ, puis ce qu'il ajoute ou retire à son abscisse et à son ordonnée.
   L'élève calcule où il arrivera, y pose une balise lumineuse sur le plan du brouillon, puis lui dit « prêt ». Le chapardeur détale : s'il arrive sur une balise, il est pris.
   Le trajet change à chaque essai ; il ne passe que par des points entiers et des allées libres. */
import { mulberry32 } from '../core/util.js';
import { SFX } from './audio.js';
import { fmtPt } from './coords.js';
import { NAV } from './nav.js';
import { prog, saveGame } from './save.js';
import { emote, W } from './world.js';
import { openDlg } from '../ui/dialog.js';
import { beacons } from '../ui/draft.js';
import { renderProgress } from '../ui/hud.js';

export const CHASE = { run: null };   /* la poursuite en cours : { n (le chapardeur), k (étape), u (avancement), pts } */
const RUN = 2.6, COINS = 3;

export function resetChase() { CHASE.run = null; }

const clearWay = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2); for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; if (!NAV.free(x, y) || W.C.blocked(x, y)) return false; } return true; };

/* Un trajet de `count` déplacements le long des axes, depuis le point de départ du chapardeur : [[dx, dy]…] ou null */
export function chaseMoves(n, rnd, count) {
  for (let tries = 0; tries < 300; tries++) {
    const moves = []; let at = [n.home[0], n.home[1]], axis = rnd() < 0.5 ? 0 : 1, ok = true;
    for (let k = 0; k < count && ok; k++, axis = 1 - axis) {
      const opts = [];
      for (const d of [-5, -4, -3, -2, 2, 3, 4, 5]) { const to = [at[0] + (axis ? 0 : d), at[1] + (axis ? d : 0)]; if (clearWay(at, to)) opts.push(d); }
      if (!opts.length) { ok = false; break; }
      const d = opts[Math.floor(rnd() * opts.length)]; moves.push(axis ? [0, d] : [d, 0]); at = [at[0] + (axis ? 0 : d), at[1] + (axis ? d : 0)];
    }
    if (ok && Math.hypot(at[0] - n.home[0], at[1] - n.home[1]) >= 2) return moves;
  }
  return null;
}

const say = m => (m[0] ? `${m[0] > 0 ? 'j\'ajoute' : 'je retire'} ${Math.abs(m[0])} à mon abscisse` : `${m[1] > 0 ? 'j\'ajoute' : 'je retire'} ${Math.abs(m[1])} à mon ordonnée`);
const endOf = n => n.moves.reduce((p, m) => [p[0] + m[0], p[1] + m[1]], n.home);
const plan = n => `Je pars du point ${fmtPt(...n.home)}. D'abord ${say(n.moves[0])}, puis ${n.moves.slice(1).map(say).join(', puis ')}.`;

/* Parler au chapardeur */
export function chaseTalk(n) {
  const who = '🐾 ' + n.name, p = prog(W.id);
  if (CHASE.run) return;
  if (n.caught) { openDlg([{ who, text: '« Bon, bon… Tu calcules plus vite que je ne cours. Je ne chaparderai plus rien, promis ! »' }]); return; }
  if (!n.moves) {
    n.moves = chaseMoves(n, mulberry32(W.C.id.length * 53 + (n.round = (n.round || 0) + 1) * 131), n.count);
    if (!n.moves) { openDlg([{ who, text: '« Pff, pas la place de courir aujourd\'hui. »' }]); return; }
  }
  const go = { label: 'Prêt : cours !', cls: 'green', fn: () => startRun(n) };
  openDlg([{ who, text: `« ${n.boast} Tu ne m'attraperas jamais ! Et pour te le prouver, je te dis où je vais. ${plan(n)} Pose donc une balise lumineuse là où tu crois que j'arriverai (outil Balise du brouillon), et reviens me dire que tu es prêt ! »${p.chase ? '\n\n(Tu l\'as déjà attrapé une fois : c\'est pour le plaisir.)' : ''}`, buttons: [{ label: 'Je vais calculer' }, go] }]);
}

function startRun(n) {
  const pts = [n.home]; for (const m of n.moves) pts.push([pts[pts.length - 1][0] + m[0], pts[pts.length - 1][1] + m[1]]);
  CHASE.run = { n, pts, k: 0, u: 0 }; n.moving = true; n.sit = false; W.frozen = true; SFX.tone(660, 0.12, 'square', 0.05, 0);
}

function arrive(n) {
  const end = endOf(n), who = '🐾 ' + n.name, p = prog(W.id), hit = beacons().some(b => b.pt[0] === end[0] && b.pt[1] === end[1]);
  const sum = `${fmtPt(...n.home)}, puis ${n.moves.map(m => (m[0] ? `abscisse ${m[0] > 0 ? '+' : '−'} ${Math.abs(m[0])}` : `ordonnée ${m[1] > 0 ? '+' : '−'} ${Math.abs(m[1])}`)).join(', ')} : arrivée en ${fmtPt(...end)}`;
  CHASE.run = null; n.moving = false; n.mv = 0; n.sit = true; W.frozen = false;
  if (hit) {
    const first = !p.chase; n.caught = true; n.yaw0 = n.yaw; p.chase = true; if (first) p.coins += COINS; saveGame(); renderProgress(); SFX.ok(); emote(W.player, 'cheer', 2); emote(n, 'think', 3);
    openDlg([{ who, text: `« Aïe ! Une balise, pile là où j'arrive ! Comment as-tu su ? »\n\n${sum}. Pris la main dans le sac !${first ? ` +${COINS} 🪙` : ''}` }]);
  } else {
    openDlg([{ who, text: `« Raté ! Aucune balise à l'arrivée… »\n\n${sum}. Il retourne à son point de départ et prépare un nouveau trajet.` }], () => { n.x = n.home[0]; n.y = n.home[1]; n.moves = null; });
    SFX.warn();
  }
}

export function tickChase(dt) {
  const R = CHASE.run; if (!R) return;
  const n = R.n, a = R.pts[R.k], b = R.pts[R.k + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  R.u += dt * RUN / len; n.mv = 1; n.run = true; n.phase += dt * 14;
  const u = Math.min(1, R.u); n.x = a[0] + (b[0] - a[0]) * u; n.y = a[1] + (b[1] - a[1]) * u; n.z = W.C.zAt(n.x, n.y); n.yaw = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (R.u >= 1) { R.k++; R.u = 0; if (R.k >= R.pts.length - 1) arrive(n); }
}
