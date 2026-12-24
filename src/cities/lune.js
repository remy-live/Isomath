/* La base lunaire — sans rues : de la poussière grise, des cratères, les modules de la base, une coupole, la fusée, l'antenne, un rover.
   Repère : l'origine O est le sas de la base ; 1 carreau = 100 m ; coordonnées de −7 à 7 (5e : proportionnalité, nombres relatifs, vitesses, pourcentages).
   Huit manipulations : le rover (un tour des cratères), le grand saut lunaire, la fusée (on monte et on redescend), l'antenne (un cadran d'angles),
   la balance lunaire, la serre, le drapeau, les échantillons à ramasser. Et aussi : la course d'orientation, la poursuite de Cratère le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxShow } from '../world/lieu-fx.js';
import { arcPts, makeLieu, polyAt } from '../world/lieu.js';

const REGOLITHE = '#b8bcc4', CLAIR = '#cfd3da', SOMBRE = '#9aa0aa';
const CRATERES = [[-4.6, 4.2, 1.3], [4.8, 3.6, 1.0], [5.0, -4.6, 1.4], [-5.2, -3.2, 0.9], [0.4, 5.6, 0.7]];
const PISTE = [[2.2, -1.6], [5.6, -1.8], [6.4, 1.2], [3.2, 5.6], [-1.6, 6.2], [-6.2, 2.0], [-6.2, -1.2], [-3.4, -6.0], [1.2, -6.3], [2.2, -1.6]];   /* le tour du rover, entre les cratères */
const FUSEE = [-2.6, 2.6], ANT = [3.2, 1.6];

export default {
  id: 'lune',
  label: 'La base lunaire', icon: '🌙', meta: '1 carreau = 100 m • origine au sas de la base', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('lune', { half: 7, ground: REGOLITHE, seed: 523, walkers: 5, dust: '#d7dbe2', crowd: ['cosmonaute', 'commandante', 'cosmonaute', 'ingenieure', 'astronome'] });
    const X = L.X, Y = L.Y;
    /* ---------- le sol : les cratères, la piste du rover, la dalle de la base ---------- */
    for (const [x, y, r] of CRATERES) { L.disc(x, y, r, SOMBRE, 24); L.ring(x, y, r, r + 0.14, CLAIR, 24); L.solidCirc(x, y, r * 0.8); L.poi('Un cratère', x, y, 0.3, `Un cratère de ${Math.round(r * 200)} m de diamètre.`); }
    L.path(PISTE, 0.5, CLAIR); L.rect(-1.8, -1.6, 1.8, 1.6, '#d9dde3');
    /* ---------- la base : le sas (l'origine), deux modules, la coupole, les panneaux solaires ---------- */
    L.lm('sas', 0, 0.3, 0, 'Le sas', { s: 1.0, at: [0, 0], text: "Le sas de la base : l'origine du repère." });
    L.lm('module', -1.6, 1.3, 0, 'Le module de vie', { s: 1.0, at: [-2, 1], text: 'Le module de vie : six couchettes et une cuisine.' }); L.lm('module', 1.6, 1.3, 0, 'Le laboratoire', { s: 1.0, at: [2, 1], text: 'Le laboratoire : on y pèse et on y trie les roches.' });
    L.lm('coupole', 0, 2.6, 0, 'La coupole', { s: 1.1, at: [0, 3], text: 'La coupole d\'observation : la Terre y tient dans un hublot.' });
    L.lm('panneaux', 4.6, 0.1, 0.3, 'Les panneaux solaires', { s: 1.2, at: [5, 0], text: 'Les panneaux solaires : 12 panneaux de 300 watts chacun.' });
    /* ---------- le rover : un tour des cratères ---------- */
    const roule = () => (GAD.ride === rover ? Math.min(1, Math.max(0, (rover.t / rover.ride.dur - 0.08) / 0.84)) : 0);
    const rover = L.gadget({ id: 'rover', x: PISTE[0][0], y: PISTE[0][1] - 0.85, at: [PISTE[0][0], PISTE[0][1], 0.9], r: 0.5, name: 'Le rover', verb: 'Monter dans', icon: '🚙', dur: 16,
      text: "Le rover lunaire. Sa piste fait le tour des cratères : 3,6 km. Il roule à 12 km/h.",
      ask: { q: 'Combien de minutes dure le tour ?', answer: 18, hint: '12 km en 60 minutes : 1 km en 5 minutes. Pour 3,6 km : 3,6 × 5.' },
      ride: { dur: 16, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(PISTE, roule()); return [X(q[0]), Y(q[1] - 0.85 * (1 - on)), 0.2 * on, u < 0.08 ? 1.57 : u > 0.92 ? -1.57 : q[2]]; } },
      landed: 'Le tour des cratères : 3,6 km en 18 minutes.' });
    L.anim([makeBoxPart(-0.3, -0.18, 0.1, 0.6, 0.36, 0.1, '#e5e7eb', '#f8fafc', { includeBottom: true }), makeBoxPart(0.05, -0.16, 0.2, 0.2, 0.32, 0.14, '#fbbf24', '#fde68a', { includeBottom: true }), makeRodPart([-0.25, 0, 0.2], [-0.25, 0, 0.5], 0.01, '#475569'),
      ...[-0.22, 0, 0.22].flatMap(x => [-0.22, 0.22].map(y => makeCylPart(x, y, 0.02, 0.09, 0.05, 8, '#374151', '#1f2937')))], () => { const q = polyAt(PISTE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    /* ---------- le grand saut : sur la Lune, on saute six fois plus haut ---------- */
    L.rect(-3.9, -1.5, -2.3, -0.9, '#e5e7eb'); L.line(-3.9, -1.2, -2.3, -1.2, '#dc2626', 0.05);
    L.gadget({ id: 'saut', x: -4.2, y: -1.2, at: [-3.1, -1.2, 0.9], r: 0.5, name: 'Le sautoir lunaire', verb: 'Sauter sur', icon: '🌝', dur: 5,
      text: "Le sautoir des astronautes. Sur la Lune, tout pèse six fois moins que sur Terre : on y saute six fois plus haut. Sur Terre, tu sautes à 40 cm.",
      ask: { q: 'À quelle hauteur sautes-tu sur la Lune, en centimètres ?', answer: 240, hint: 'Six fois plus haut : 6 × 40.' },
      ride: { dur: 5, ease: false, pose: 'cheer', pts: [[-4.2, -1.2, 0], [-3.9, -1.2, 0], ...arcPts([-3.9, -1.2, 0], [-2.3, -1.2, 0], 1.4, 14), [-1.9, -1.2, 0]] }, landed: 'Deux mètres quarante de haut, et un atterrissage tout en douceur.' });
    /* ---------- la fusée : un petit bond à la verticale ---------- */
    L.lm('fusee', FUSEE[0], FUSEE[1], 0, 'La fusée', { s: 1.2, at: [-3, 3], text: 'La fusée de retour : 22 m de haut, prête à décoller.' });
    const monteZ = u => 3.2 * Math.min(1, Math.max(0, (u - 0.2) / 0.3), Math.max(0, (0.85 - u) / 0.3)) ** 1.5;
    const fusee = L.gadget({ id: 'fusee', x: FUSEE[0] + 1.1, y: FUSEE[1], at: [FUSEE[0], FUSEE[1], 2.6], r: 0.5, name: 'La fusée', verb: 'Essayer le moteur de', icon: '🚀', dur: 10,
      text: "La fusée de retour. Pour quitter la Lune, il faut atteindre 2,4 km par seconde. Pour quitter la Terre, il faudrait 11,2 km par seconde.",
      ask: { q: 'De combien de mètres par seconde la vitesse à atteindre est-elle plus petite sur la Lune ?', answer: 8800, hint: '11,2 − 2,4 = 8,8 km par seconde, à convertir en mètres.' },
      ride: { dur: 10, ease: false, at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12); return [X(FUSEE[0] + 1.1 * (1 - on)), Y(FUSEE[1]), on * (1.0 + monteZ(u)), Math.PI]; } },
      sfx: [[60, 3, 'sawtooth', 0.08, 1.8], [50, 3, 'sawtooth', 0.06, 5]], landed: 'Un bond de 300 m et retour : le moteur est bon pour le grand voyage.' });
    fxFlames(L, fusee, FUSEE[0], FUSEE[1], 0.02, 5, 0.12, 0.6);
    /* ---------- l'antenne : il faut la pointer vers la Terre ---------- */
    const SUITE = [150, -60, 45], FIN = 135;
    L.ring(ANT[0], ANT[1], 0.78, 0.88, '#2563eb', 28);   /* pas de fond sous le cadran : au plus quatre niveaux de sol peint */
    for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r0 = k % 2 ? 0.7 : 0.6; L.line(ANT[0] + Math.cos(a) * r0, ANT[1] + Math.sin(a) * r0, ANT[0] + Math.cos(a) * 0.77, ANT[1] + Math.sin(a) * 0.77, '#1e293b', k % 2 ? 0.02 : 0.04); }
    C.floorText = C.floorText || []; for (const deg of [0, 90, 180, 270]) C.floorText.push({ x: X(ANT[0] + Math.cos(deg * TAU / 360) * 1.2), y: Y(ANT[1] + Math.sin(deg * TAU / 360) * 1.2), txt: String(deg), col: '#1e3a8a' });
    const antenne = L.gadget({ id: 'antenne', x: ANT[0], y: ANT[1] - 1.2, at: [ANT[0], ANT[1], 1.3], r: 0.55, name: "L'antenne", verb: 'Orienter', icon: '📡', dur: 6,
      text: "L'antenne de la base pivote sur un socle gradué en degrés ; elle pointe vers 0. Rappel du manuel : le sens direct est le sens inverse des aiguilles d'une montre ; le sens indirect, celui des aiguilles.",
      ask: [{ q: 'Tourne l\'antenne de 150° dans le sens direct, puis de 60° dans le sens indirect. Vers quelle graduation pointe-t-elle ?', answer: 90, hint: 'Sens direct : on ajoute. Sens indirect : on retire. 150 − 60.' },
        { q: 'Encore 45° dans le sens direct : vers quelle graduation pointe-t-elle ?', answer: FIN, hint: '90 + 45.' }],
      fire: () => { antenne.ok = true; }, sfx: [[1200, 0.1, 'sine', 0.05, 5.5], [1500, 0.1, 'sine', 0.05, 5.7], [1800, 0.2, 'sine', 0.05, 5.9]], again: 'Bip, bip… La Terre répond : 135°, c\'était la bonne direction.' });
    const cap = () => { if (antenne.t < 0) return antenne.ok ? FIN : 0; let a = 0, u = Math.min(1, antenne.t / 5.5) * SUITE.length; for (const d of SUITE) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a; };
    L.anim([makeCylPart(0, 0, 0.02, 0.1, 0.6, 8, '#64748b', '#94a3b8'), makeCylPart(0.18, 0, 0.56, 0.36, 0.05, 14, '#f8fafc', '#e2e8f0', { closeBottom: true }), makeRodPart([0, 0, 0.6], [0.5, 0, 0.7], 0.015, '#dc2626')], () => M4.mul(M4.T(X(ANT[0]), Y(ANT[1]), 0), M4.RZ(cap() * TAU / 360), M4.T(0.1, 0, 0.5), M4.RY(0.9), M4.T(-0.1, 0, -0.5)));
    /* ---------- la balance lunaire, la serre, le drapeau ---------- */
    L.box(3.4, -4.2, 0.5, 0.5, 0.2, '#94a3b8', { top: '#e2e8f0' });
    const balance = L.gadget({ id: 'balance', x: 3.4, y: -3.5, at: [3.4, -4.2, 0.9], r: 0.5, name: 'La balance lunaire', verb: 'Monter sur', icon: '⚖️', dur: 2,
      text: "Une balance à ressort. Sur la Lune, elle affiche six fois moins que sur Terre. Une astronaute et son scaphandre pèsent 150 kg sur Terre.",
      ask: { q: 'Qu\'affiche la balance sur la Lune, en kilogrammes ?', answer: 25, hint: 'Six fois moins : 150 ÷ 6.' }, again: 'Vingt-cinq « kilos » : léger comme une plume, ici.' });
    fxMove(L, balance, [makeBoxPart(-0.2, -0.2, 0, 0.4, 0.4, 0.04, '#f59e0b', '#fde68a', { includeBottom: true })], 3.4, -4.2, 0.2, u => M4.T(0, 0, -0.05 * Math.sin(u * Math.PI)));
    L.lm('serres', 0.2, -4.6, 0, 'La serre', { s: 1.0, at: [0, -5], text: 'La serre lunaire : salades, radis et tomates sous lampes.' });
    L.gadget({ id: 'serre', x: 0.2, y: -3.65, at: [0.2, -4.6, 1.5], r: 0.5, name: 'La serre', verb: 'Arroser', icon: '🌱', dur: 2,
      text: "La serre de la base. Elle a 8 bacs de 15 salades. Aujourd'hui, 20 % des salades sont bonnes à cueillir.",
      ask: { q: 'Combien de salades peut-on cueillir ?', answer: 24, hint: '8 × 15 = 120 salades. 20 %, c\'est un cinquième.' }, again: 'Pschitt : chaque goutte d\'eau est comptée, sur la Lune.' });
    L.cyl(-1.4, -3.4, 0.02, 0.9, '#e5e7eb', { ghost: true });
    const drapeau = L.gadget({ id: 'drapeau', x: -1.4, y: -2.8, at: [-1.4, -3.4, 1.3], r: 0.45, name: 'Le drapeau', verb: 'Déployer', icon: '🚩', toggle: true, dur: 1,
      text: "Le mât du drapeau de la base. Ici, pas de vent : une tringle tient le drapeau déployé. Le jour lunaire dure 14 jours terrestres, la nuit aussi.",
      ask: { q: 'Combien d\'heures dure un jour lunaire (sans la nuit) ?', answer: 336, hint: '14 jours de 24 heures : 14 × 24 = 280 + 56.' }, again: 'Le drapeau se déploie ou se replie le long du mât.' });
    fxShow(L, drapeau, [makeBoxPart(0.02, -0.01, 0, 0.42, 0.02, 0.26, '#2563eb', '#f8fafc', { includeBottom: true })], -1.4, -3.4, 0.6, u => M4.S(Math.max(0.05, u), 1, 1));
    /* ---------- cinq échantillons de roche ---------- */
    [[-6.2, 5.8], [6.2, 5.6], [3.6, -5.6], [-2.2, -5.2], [-3.6, 0.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'roche' + i, group: 'roches', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les échantillons de roche' : 'Un échantillon de roche', verb: 'Ramasser', icon: '🌑',
        done: 'Cinq échantillons de 600 g sur Terre : 3 kg de Lune à rapporter… qui ne pèsent ici que 500 g !' });
      fxItem(L, q, [makeBoxPart(-0.06, -0.05, 0, 0.12, 0.1, 0.08, '#6b7280', '#9ca3af', { includeBottom: true })]);
    });
    /* ---------- l'équipage ---------- */
    L.cast(1.2, -1.2, 'Un ingénieur', 'ingenieure', "« Douze panneaux de 300 watts : 3 600 watts quand le Soleil brille. Et il brille 14 jours de suite ! »");
    L.cast(-1.2, -1.3, 'Une astronome', 'astronome', "« La Terre est à 384 000 km. Un signal radio fait le trajet en 1,3 seconde : quand je dis bonjour, on m'entend 1,3 seconde plus tard. »");
    L.cast(4.4, 1.8, 'Un cosmonaute', 'cosmonaute', "« Au soleil : 120 °C. À l'ombre : −170 °C. L'écart ? 290 degrés. Mieux vaut garder son scaphandre. »");
    L.spot(0, 0, 1.0, '🌍', 'Le sas', "Le sas est l'origine du repère, le point (0 ; 0). Par le hublot, la Terre : un rond bleu grand comme le pouce.");
    L.course(1.0, -2.4, 'La commandante', 'commandante');
    L.chase(-4, 1, 'Cratère le chapardeur', { col: '#e5e7eb', col2: '#475569', boast: 'J\'ai rongé le fromage du petit-déjeuner. Tout le fromage.' });
    L.spawn(0, -1.0);
    L.dress({ mix: [['rocher', 1, '#9ea3ac', '#7d828b']], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['cratere', 2, ['#a3a8b1']], ['caillou', 4, ['#8b9099', '#9ea3ac']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Alerte sur la Lune', piece: 'la vis sans fin',
    intro: "Bienvenue sur la base lunaire ! Pas de rues : de la poussière, des cratères, quelques modules. L'origine du repère est le sas de la base, 1 carreau = 100 m, et les coordonnées vont de −7 à 7. La vis sans fin du Compas d'Or, emportée pour une expérience, a disparu du laboratoire. Interroge l'équipage, et essaie tout : rover, fusée, grand saut !",
    steps: [
      { lvl: '5e', title: 'La commandante', at: [0, -2], who: { id: 'commandante', name: 'La commandante de bord', look: 'commandante', off: [-0.55, 0.3] },
        clue: "La commandante t'attend devant le sas, au point (0 ; −2).",
        hint: "Abscisse 0, ordonnée −2 : deux carreaux devant le sas, du côté des ordonnées négatives.",
        found: "« La vis sans fin a disparu du laboratoire ! Le pilote du rover a vu des traces de pattes dans la poussière. Son abscisse : −2 + 6. Son ordonnée : 1 − 3. »" },
      { lvl: '5e', title: 'Le pilote du rover', at: [4, -2], who: { id: 'piloterover', name: 'Le pilote du rover', look: 'cosmonaute', off: [0.5, 0.4] },
        clue: "Le pilote du rover. Son abscisse : −2 + 6. Son ordonnée : 1 − 3.",
        hint: "−2 + 6 = 4 et 1 − 3 = −2 : le point (4 ; −2).",
        found: "« Des traces de pattes, sur la Lune ! Elles allaient vers la serre. La botaniste se tient au symétrique de ma place, (4 ; −2), par rapport à l'axe des ordonnées. »",
        quiz: { q: 'Un objet pèse 90 kg sur Terre. Sur la Lune, où tout pèse six fois moins, la balance affiche…', opts: ['15 kg', '540 kg', '84 kg', '9 kg'], ok: 0, why: '90 ÷ 6 = 15.' },
        proof: [['pt', [4, -2], '(4 ; −2)']] },
      { lvl: '5e', title: 'La botaniste', at: [-4, -2], who: { id: 'botanistelune', name: 'La botaniste', look: 'botaniste', off: [-0.5, 0.4] },
        clue: "La botaniste est au symétrique du point (4 ; −2) par rapport à l'axe des ordonnées.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« On a grignoté mes radis ! Et le chat de l'astronome a disparu en même temps… Elle est au point (2 ; 4). »",
        proof: [['axis', [0, -7], [0, 7]], ['seg', [4, -2], [-4, -2], 1], ['pt', [4, -2], ''], ['pt', [-4, -2], 'symétrique']] },
      { lvl: '5e', title: "Le chat de l'astronome", at: [2, 4], who: { id: 'livr', name: "L'astronome", look: 'astronome', off: [0.5, 0.4] },
        deliver: { item: { name: "le chat de l'astronome", kind: 'cat', col: '#f8fafc', col2: '#94a3b8' }, spots: [[-2, -4], [-2, 4], [2, -4]],
          wrong: p => `« Ce n'est pas Spoutnik ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (2 ; 4), par rapport à l'origine. »` },
        clue: "L'astronome est au point (2 ; 4). Son chat est au symétrique du point (2 ; 4) par rapport à l'origine O, le sas. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. Le point (−2 ; −4).",
        found: "« Spoutnik ! » Il était en (−2 ; −4), de l'autre côté du sas. « Il a de la poussière de Lune sur les moustaches. Le voleur : abscisse, la température, en degrés, s'il fait −9 °C et qu'elle monte de 3 degrés ; ordonnée : −2 + 5. »",
        proof: [['seg', [2, 4], [-2, -4], 1], ['pt', [0, 0], 'O'], ['pt', [2, 4], ''], ['pt', [-2, -4], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [-6, 3], who: { id: 'sourisapollo', ...THIEF('La Souris Apollo', '#d1d5db', '#f472b6'), off: [0.3, -0.55] },
        clue: "Le voleur. Son abscisse : la température, en degrés, s'il fait −9 °C et qu'elle monte de 3 degrés. Son ordonnée : −2 + 5.",
        hint: "−9 + 3 = −6 et −2 + 5 = 3 : le point (−6 ; 3), au bord du grand cratère.",
        found: "La Souris Apollo, dans un scaphandre trop grand ! « Couic… −6 et 3. La Lune est en fromage, il me fallait une vis pour l'ouvrir. Tiens. »",
        proof: [['pt', [-6, 3], '(−6 ; 3)']] }
    ]
  }
};
