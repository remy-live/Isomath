/* Le sanctuaire du Totem — la quête façon Indiana Jones : au fond du temple perdu, cinq épreuves gardent le Totem des nombres.
   Un parcours en spirale, vu sans plafond : le sol piégé (maths : multiples de 3), le couloir des flèches (réflexes : le rythme des salves),
   la boule de pierre (réflexes : courir), la balance des idoles (maths : une équation), le socle du Totem (maths : conversions).
   Les pièges ne ferment rien (game/hazards.js) : touché, on repart du dernier point de reprise. Repère : origine dans le coin, 1 carreau = 2 m, de 0 à 16.
   Lieu « mini » : ni passants, ni services, ni livraison — on n'est pas là pour flâner. */
import { M4 } from '../core/math3d.js';
import { THIEF } from '../game/characters.js';
import { fireworks } from '../game/investigation.js';
import { makeBoxPart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

/* les salles : [x0, y0, x1, y1, couleur du sol] — on ne marche que dedans */
const SALLES = [[0, 0, 4.5, 6, '#b9a98a'], [4.5, 0.5, 10.5, 5.5, '#14110d'], [10.5, 0, 16, 6, '#b9a98a'], [13, 6, 15, 12, '#a8977a'], [12, 12, 16, 16, '#b9a98a'],
  [3, 13, 12, 15, '#9c8c70'], [3, 11.5, 4.5, 13, '#b9a98a'], [0.5, 6.5, 6, 11.5, '#c2b28f'], [6, 6.5, 12.5, 12.5, '#c9b57f']];
/* les murs : [x0, y0, x1, y1] ; les trous entre deux morceaux sont les passages */
const MURS = [[0, 0, 16, 0], [0, 0, 0, 6], [16, 0, 16, 6], [0, 6, 13, 6], [15, 6, 16, 6], [4.5, 0, 4.5, 0.5], [4.5, 5.5, 4.5, 6], [10.5, 0, 10.5, 0.5], [10.5, 5.5, 10.5, 6], [4.5, 0.5, 10.5, 0.5], [4.5, 5.5, 10.5, 5.5],
  [13, 6, 13, 12], [15, 6, 15, 12], [12, 12, 13, 12], [15, 12, 16, 12], [16, 12, 16, 16], [12, 16, 16, 16], [12, 12, 12, 13], [12, 15, 12, 16],
  [3, 15, 12, 15], [4.5, 13, 12, 13], [3, 11.5, 3, 15], [4.5, 11.5, 4.5, 13],
  [0.5, 11.5, 3, 11.5], [4.5, 11.5, 6, 11.5], [0.5, 6.5, 0.5, 11.5], [0.5, 6.5, 12.5, 6.5], [6, 6.5, 6, 8.4], [6, 9.6, 6, 11.5], [6, 12.5, 12.5, 12.5], [12.5, 6.5, 12.5, 12.5], [6, 11.5, 6, 12.5]];
/* le dallage : les nombres rangée par rangée, ordonnée 5 d'abord, abscisses de 5 à 10. Un seul chemin de multiples de 3 le traverse. */
const DALLAGE = [[16, 25, 44, 35, 52, 13], [22, 9, 33, 21, 32, 41], [14, 45, 28, 48, 37, 20], [27, 12, 23, 15, 43, 31], [19, 34, 26, 39, 6, 54]];
const MUR = { h: 0.6, t: 0.2, col: '#a8977a', top: '#8f8168' };

export default {
  id: 'totem', mini: true,
  label: 'Le sanctuaire du Totem', icon: '🗿', meta: '1 carreau = 2 m • cinq épreuves', yaw: 0.7, pitch: 0.9, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('totem', { half: 8, origin: 'coin', salle: true, bg: '#12140f', seed: 353, walkers: 0,
      shape: (x, y) => SALLES.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && y >= y0 && y <= y1) });
    const X = L.X, Y = L.Y, etat = { balance: false, totem: false };
    for (const [x0, y0, x1, y1, col] of SALLES) L.rect(x0, y0, x1, y1, col);
    for (const [x0, y0, x1, y1] of MURS) L.wall(x0, y0, x1, y1, MUR);
    L.poi("L'entrée", 2, 3, 0.8, "L'entrée du sanctuaire : une salle nue, une stèle, deux torches."); L.poi('Le sol piégé', 7.5, 3, 0.6, 'Le sol piégé : trente dalles numérotées au-dessus d\'une fosse.');
    L.poi('Le couloir des flèches', 14, 9, 0.8, 'Le couloir des flèches : quatre rangées de trous dans les murs.'); L.poi('Le couloir de la boule', 7.5, 14, 1.2, 'Le grand couloir : une boule de pierre attend sur sa corniche.');
    L.poi('La salle de la balance', 3, 9, 0.8, 'La salle de la balance des idoles.'); L.poi('La salle du Totem', 9.5, 9.5, 1.4, 'La salle du Totem des nombres, au cœur du sanctuaire.');
    /* ---------- épreuve 1 : le sol piégé (seuls les multiples de 3 tiennent) ---------- */
    L.trapFloor({ cells: DALLAGE.flatMap((row, j) => row.map((n, i) => [5 + i, 5 - j, n])), ok: n => n % 3 === 0,
      msg: n => `La dalle ${n} cède sous ton pied ! ${n} n'est pas un multiple de 3 : la somme de ses chiffres, ${String(n).split('').join(' + ')} = ${String(n).split('').reduce((a, c) => a + Number(c), 0)}, ne l'est pas non plus.` });
    L.checkpoint(2, 3, 1.2); L.checkpoint(12, 3, 1.3);
    /* ---------- épreuve 2 : le couloir des flèches (quatre rangées, décalées dans le temps) ---------- */
    [[7.2, 0], [8.6, 1.3], [10.0, 0.65], [11.3, 1.95]].forEach(([y, phase], k) => L.arrows(k % 2 ? 15 : 13, y, k % 2 ? 13 : 15, { period: 2.6, phase }));
    L.checkpoint(14, 14, 1.3);
    /* ---------- épreuve 3 : la boule de pierre, perchée au-dessus de l'entrée du grand couloir ---------- */
    L.box(11.3, 14, 1.2, 1.9, 0.1, '#8f8168', { z: 1.5, top: '#a8977a', ghost: true }); for (const y of [13.15, 14.85]) L.box(11.3, y, 0.2, 0.2, 1.5, '#8f8168', { ghost: true });
    L.boulder({ from: [11.3, 14], to: [3.95, 14], r: 0.85, speed: 2.3, perch: 1.6, zone: [4.5, 13, 9.9, 15], safe: [3.75, 12.3] });
    L.checkpoint(3.75, 11.2, 1.0);
    /* ---------- épreuve 4 : la balance des idoles ; des flammes barrent la porte tant qu'elle n'est pas résolue ---------- */
    const feu = { toggle: true, on: true, t: -1, dur: 1 };   /* les flammes de la porte : allumées jusqu'à ce que la balance soit résolue */
    for (const y of [8.6, 9.0, 9.4]) fxFlames(L, feu, 6, y, 0, 2, 0.07, 0.5);
    L.guard(5.7, 8.4, 6.3, 9.6, () => etat.balance, 'Les flammes de la porte te repoussent ! Elles ne s\'éteindront que si tu donnes à la balance le poids d\'une idole.');
    L.box(3, 9.4, 1.7, 0.5, 0.12, '#8f8168', { top: '#a8977a' }); L.cyl(3, 9.4, 0.05, 0.7, '#facc15', { z: 0.12, ghost: true }); L.box(3, 9.4, 1.5, 0.06, 0.05, '#facc15', { z: 0.8, ghost: true });
    for (const s of [-1, 1]) { L.rod([3 + s * 0.7, 9.4, 0.82], [3 + s * 0.7, 9.4, 0.5], 0.008, '#a16207'); L.cyl(3 + s * 0.7, 9.4, 0.3, 0.03, '#facc15', { z: 0.47, ghost: true, n: 14 }); }
    for (let k = 0; k < 3; k++) { L.box(2.14 + k * 0.16, 9.4, 0.1, 0.1, 0.16, '#d97706', { z: 0.5, ghost: true }); L.dome(2.14 + k * 0.16, 9.4, 0.05, 0.06, '#f59e0b', { z: 0.66, ghost: true }); }
    L.box(2.3, 9.62, 0.1, 0.1, 0.08, '#475569', { z: 0.5, ghost: true }); L.box(3.7, 9.4, 0.3, 0.3, 0.22, '#475569', { z: 0.5, top: '#64748b', ghost: true });
    L.gadget({ id: 'balance', x: 3, y: 8.6, at: [3, 9.4, 1.3], r: 0.6, name: 'La balance des idoles', verb: 'Peser', icon: '⚖️', dur: 2,
      text: "Une grande balance dorée, en équilibre. Sur le plateau de gauche : 3 idoles identiques et un poids de 2 kg. Sur le plateau de droite : un bloc de 17 kg. Une inscription : « Dis-moi le poids d'une idole, et le feu s'éteindra. »",
      ask: { q: 'Combien pèse une idole, en kilogrammes ?', answer: 5, hint: 'Retire 2 kg de chaque côté : les 3 idoles pèsent 15 kg ensemble.' },
      fire: () => { etat.balance = true; feu.on = false; }, again: '3 × 5 + 2 = 17 : la balance est juste, et les flammes de la porte sont éteintes.' });
    L.checkpoint(7.2, 9, 0.9);
    /* ---------- épreuve 5 : le Totem des nombres sur son socle ; la sortie secrète ne laisse passer que celui qui le porte ---------- */
    L.cyl(9.5, 9.5, 0.45, 0.4, '#8f8168', { top: '#facc15', n: 14 });
    const totem = L.gadget({ id: 'totem', x: 9.5, y: 8.65, at: [9.5, 9.5, 1.9], r: 0.6, name: 'Le Totem des nombres', verb: 'Prendre', icon: '🗿', dur: 2.5, bonus: 5,
      text: "Le Totem des nombres ! Quatre visages peints, un par opération : +, −, ×, ÷. Il pèse 3,6 kg. Pour le prendre sans déclencher le dernier piège, il faut poser à sa place exactement le même poids, en sacs de sable de 400 g.",
      ask: { q: 'Combien de sacs de sable faut-il poser sur le socle ?', answer: 9, hint: '3,6 kg = 3 600 g. Combien de fois 400 g dans 3 600 g ?' },
      fire: () => { if (!etat.totem) { etat.totem = true; fireworks(); } },
      again: 'Neuf sacs de 400 g : 3 600 g, le poids exact du Totem. Le socle n\'a pas bougé.' });
    ['#dc2626', '#facc15', '#16a34a', '#2563eb'].forEach((col, k) => L.anim([makeBoxPart(-0.14, -0.14, 0, 0.28, 0.28, 0.24, col, '#78350f'), makeBoxPart(-0.09, -0.15, 0.1, 0.06, 0.012, 0.06, '#f8fafc', '#f8fafc'), makeBoxPart(0.03, -0.15, 0.1, 0.06, 0.012, 0.06, '#f8fafc', '#f8fafc')],
      t => (etat.totem ? M4.S(0) : M4.mul(M4.T(X(9.5), Y(9.5), 0.4 + k * 0.24 + 0.02 * Math.sin(t * 2)), M4.RZ(Math.sin(t * 0.5) * 0.15)))));
    for (let k = 0; k < 9; k++) L.anim([makeDomePart(0, 0, 0, 0.09, 0.07, 0.08, 6, 3, '#d6b98c', { closeBottom: true })], () => (etat.totem ? M4.T(X(9.5 + ((k % 3) - 1) * 0.2), Y(9.5 + (Math.floor(k / 3) - 1) * 0.16), 0.4) : M4.S(0)));
    fxSpray(L, totem, 9.5, 9.5, 0.8, 16, ['#facc15', '#fde047', '#fef3c7'], 0.9, 0.7, { rate: 1.2, size: 0.04 });
    L.guard(10.3, 6.6, 11.9, 7.6, () => etat.totem, 'Des fléchettes jaillissent du mur ! La porte secrète ne laisse sortir que celui qui porte le Totem.');
    L.box(11.6, 6.6, 0.9, 0.12, 0.5, '#57534e', { top: '#facc15', ghost: true });
    L.passage(11.5, 7.1, 'La sortie secrète', 'temple');
    /* ---------- ce qu'on actionne ou qu'on regarde en chemin ---------- */
    L.box(1.0, 4.9, 0.5, 0.2, 0.6, '#78716c', { top: '#a8a29e' });
    L.gadget({ id: 'stele', x: 1.0, y: 4.3, at: [1.0, 4.9, 1.0], r: 0.5, name: 'La stèle du sanctuaire', verb: 'Lire', icon: '📜', dur: 0.5,
      text: "« Voyageur, cinq épreuves gardent le Totem des nombres. Le sol ne porte que les multiples de 3. Les flèches partent en cadence. La boule ne pardonne pas à qui marche. La balance veut le poids d'une idole. Et le socle ne lâche le Totem que contre son poids de sable. »" });
    const torches = L.gadget({ id: 'torches', x: 3.6, y: 0.9, at: [4.0, 0.5, 1.0], r: 0.55, name: 'Les torches', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: 'Six torches jalonnent le sanctuaire. Chacune brûle 40 minutes ; on les allume toutes en même temps.',
      ask: { q: 'Au bout de combien de minutes fera-t-il noir ?', answer: 40, hint: 'Elles brûlent toutes en même temps : pas plus longtemps qu\'une seule.' }, again: 'Les six torches s\'allument ou s\'éteignent ensemble.' });
    for (const [x, y] of [[4.0, 0.5], [0.5, 5.5], [11, 5.5], [15.5, 0.5], [15.5, 15.5], [1, 11]]) { L.cyl(x, y, 0.06, 0.6, '#57534e'); fxFlames(L, torches, x, y, 0.62, 3, 0.03, 0.24); }
    L.box(14.6, 15.2, 0.7, 0.45, 0.32, '#78350f', { top: '#92400e' });
    const coffre = L.gadget({ id: 'coffre', x: 14.6, y: 14.55, at: [14.6, 15.2, 0.85], r: 0.55, name: 'Le coffre des explorateurs', verb: 'Ouvrir', icon: '💰', dur: 3,
      text: 'Un coffre oublié par une expédition. Sur le couvercle : « 3 sacs de 12 pièces d\'or, et 14 pièces en vrac. »',
      ask: { q: 'Combien de pièces d\'or y a-t-il dans le coffre ?', answer: 50, hint: '3 × 12, puis ajoute les 14 pièces en vrac.' }, again: 'Cinquante pièces d\'or : elles brillent, puis le couvercle retombe.' });
    fxSpray(L, coffre, 14.6, 15.2, 0.34, 12, ['#facc15', '#fde047'], 0.5, 0.5, { rate: 1.3, size: 0.03 });
    L.put([makeBoxPart(-0.3, -0.05, 0, 0.6, 0.1, 0.05, '#e7e5e4', '#f5f5f4'), makeDomePart(0.36, 0, 0, 0.08, 0.08, 0.09, 6, 3, '#f5f5f4', { closeBottom: true }), makeBoxPart(-0.1, -0.2, 0, 0.05, 0.4, 0.04, '#e7e5e4', '#f5f5f4')], 12.2, 0.9, 0.6);
    L.look(12.2, 1.4, 0.5, 'Un squelette', "Le squelette d'un explorateur malchanceux, près de son carnet. Dernière ligne : « J'ai compté 206 os dans mon corps. Il m'en reste 206, c'est toujours ça. »",
      { q: 'Un humain a 206 os, dont 27 dans chaque main. Combien d\'os y a-t-il hors des deux mains ?', answer: 152, hint: 'Les deux mains : 2 × 27 = 54 os. Enlève-les de 206.' });
    /* cinq idoles d'or à ramasser, dans les endroits les plus risqués */
    [[14, 7.9], [14, 9.3], [14, 10.65], [8, 14], [1.2, 7.3]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'idole' + i, group: 'idoles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? "Les idoles d'or" : "Une idole d'or", verb: 'Ramasser', icon: '🏺',
        done: "Les cinq idoles d'or ! Chacune pèse 5 kg : tu portes 25 kg de trésor… et tu cours quand même." });
      fxItem(L, q, [makeBoxPart(-0.05, -0.05, 0, 0.1, 0.1, 0.13, '#d97706', '#f59e0b'), makeDomePart(0, 0, 0.13, 0.05, 0.05, 0.06, 6, 3, '#facc15', { closeBottom: true })]);
    });
    fxMove(L, coffre, [makeBoxPart(-0.35, -0.22, 0, 0.7, 0.45, 0.05, '#78350f', '#b45309', { includeBottom: true })], 14.6, 15.42, 0.32, u => M4.RX(-Math.sin(u * Math.PI) * 1.1));
    fxShow(L, coffre, [makeCylPart(0, 0, 0, 0.06, 0.02, 10, '#facc15', '#fef3c7', { closeBottom: true })], 14.6, 15.2, 0.36, u => M4.T(0, 0, Math.sin(u * Math.PI) * 0.3));
    L.cast(3.4, 4.6, 'Un explorateur prudent', 'archeologue', "« Je n'ose pas traverser. Retiens ceci : un nombre est multiple de 3 quand la somme de ses chiffres est un multiple de 3. 45 → 4 + 5 = 9 : celui-là tient ! »");
    L.cast(13.2, 14.4, 'Une aventurière essoufflée', 'exploratrice', "« La boule roule à 2,3 carreaux par seconde. En marchant, tu n'en fais que 1,6 : cours, et jette-toi dans le renfoncement au bout du couloir ! »");
    L.passage(0.7, 1.2, 'Le temple perdu', 'temple');
    L.spawn(1.6, 2.2, 0.4);
    return C;
  },
  quest: {
    title: 'Le Totem des nombres', piece: 'la charnière dorée',
    intro: "Derrière la statue du jaguar, un passage secret : le sanctuaire du Totem des nombres ! Cinq épreuves le gardent, parfois de calcul, parfois de réflexes. Un piège qui te prend ne t'arrête pas : tu repars du dernier point de reprise. Ici, 1 carreau = 2 m et l'origine du repère est dans le coin du sanctuaire.",
    steps: [
      { lvl: '6e', title: 'Le seuil du sanctuaire', at: [2, 3], who: { id: 'gardientotem', name: 'Le vieux gardien', look: 'chaman', off: [-0.6, 0.45] },
        clue: "Le vieux gardien du sanctuaire t'attend au point (2 ; 3).",
        hint: "Abscisse 2, ordonnée 3 : tout près de l'entrée.",
        found: "« Cinq épreuves gardent le Totem. La première est devant toi : un dallage au-dessus d'une fosse. Ne pose le pied que sur les multiples de 3 ! Si un piège te prend, tu repartiras du dernier point de reprise. »" },
      { lvl: '6e', title: 'Le sol piégé', at: [12, 3],
        clue: "Traverse le dallage au-dessus de la fosse : seules les dalles dont le nombre est un multiple de 3 tiennent. Rejoins le point (12 ; 3), de l'autre côté.",
        hint: "Un nombre est multiple de 3 quand la somme de ses chiffres est un multiple de 3 : 27 → 2 + 7 = 9, oui ; 25 → 2 + 5 = 7, non. Avance d'une dalle à la fois, sans couper les coins.",
        found: "Traversé ! Onze dalles, onze multiples de 3, de 27 jusqu'à 54. Devant toi, un couloir dont les murs sont percés de trous…",
        quiz: { q: 'Lequel de ces nombres est un multiple de 3 ?', opts: ['51', '52', '53', '55'], ok: 0, why: '5 + 1 = 6, un multiple de 3 : 51 = 3 × 17.' },
        proof: [['pt', [5, 2], 'entrée'], ['pt', [10, 1], 'sortie'], ['pt', [12, 3], '']] },
      { lvl: '6e', title: 'Le couloir des flèches', at: [14, 14],
        clue: "Quatre rangées de flèches barrent le couloir. Chacune tire toutes les 2,6 secondes : le trou rougeoie, puis la salve part. Passe juste après une salve, rangée après rangée, et rejoins le point (14 ; 14).",
        hint: "Entre deux rangées, tu es à l'abri : arrête-toi, regarde la rangée suivante faire un cycle complet, et passe dès que la salve est finie.",
        found: "Pas une égratignure ! Quatre rangées, quatre fois le bon moment. Le grand couloir s'ouvre devant toi, et là-haut, sur sa corniche, une boule de pierre.",
        quiz: { q: 'Une rangée tire une salve toutes les 2,6 secondes. Combien de salves tire-t-elle en 26 secondes ?', opts: ['10', '26', '100', '6'], ok: 0, why: '26 ÷ 2,6 = 10 : dix salves.' },
        proof: [['seg', [14, 6], [14, 12], 1], ['pt', [14, 14], '']] },
      { lvl: '5e', title: 'La boule de pierre', at: [4, 11],
        clue: "Dans le grand couloir, la boule tombe derrière toi et roule à 2,3 carreaux par seconde. En marchant, tu n'en fais que 1,6 : il faut courir (touche Maj, ou un clic loin devant) et te jeter dans le renfoncement, tout au bout. Rejoins ensuite le point (4 ; 11).",
        hint: "En courant, tu fais 2,8 carreaux par seconde : plus que la boule. Ne t'arrête pas avant le bout du couloir ; le renfoncement s'ouvre du côté des ordonnées plus petites.",
        found: "La boule s'écrase contre le mur, juste derrière toi. 2,8 carreaux par seconde contre 2,3 : tu gagnais un demi-carreau à chaque seconde !",
        quiz: { q: 'La boule roule à 2,3 carreaux par seconde. Quelle distance parcourt-elle en 3 secondes ?', opts: ['6,9 carreaux', '5,3 carreaux', '23 carreaux', '0,77 carreau'], ok: 0, why: '3 × 2,3 = 6,9 carreaux.' },
        proof: [['vec', [11, 14], [4, 14]], ['pt', [4, 11], '']] },
      { lvl: '5e', title: 'La balance des idoles', at: [7, 9],
        clue: "Des flammes barrent la porte de la salle du Totem. Elles s'éteignent quand on dit à la balance le poids d'une idole : actionne la balance, puis franchis la porte jusqu'au point (7 ; 9).",
        hint: "Sur la balance : 3 idoles et 2 kg d'un côté, 17 kg de l'autre. Retire 2 kg de chaque côté, puis partage en 3.",
        found: "Les flammes sont éteintes : 3 idoles + 2 kg = 17 kg, donc 3 idoles = 15 kg, et une idole pèse 5 kg. Le Totem est là, sur son socle !",
        proof: [['pt', [3, 9], 'balance'], ['pt', [7, 9], '']] },
      { lvl: '6e', title: 'Le Totem des nombres', at: [11, 7], who: { id: 'chattotem', ...THIEF('Le Chat des Ruines', '#78716c', '#44403c'), off: [0.3, 0.75] },
        clue: "Prends le Totem des nombres : il faut poser à sa place le bon nombre de sacs de sable. Puis sors par la porte secrète, au point (11 ; 7). Elle ne laisse passer que celui qui porte le Totem.",
        hint: "Le Totem pèse 3,6 kg, soit 3 600 g, et chaque sac de sable pèse 400 g.",
        found: "Le Totem des nombres est à toi ! Le Chat des Ruines, qui te suivait depuis le temple, en lâche de dépit la charnière dorée du Compas d'Or. La porte secrète s'ouvre sur le temple perdu.",
        proof: [['pt', [9.5, 9.5], 'Totem'], ['pt', [11, 7], 'sortie']] }
    ]
  }
};
