/* Chapitres « heures, durées, vitesses » et « périmètre, aire » du mode Aventure, à Géomé-Ville (1 carreau = 100 m).
   Deux types de chapitre (voir game/adventure.js) :
     tasks : une suite d'étapes. make(rnd, api) → { clock?, marks? (figure tracée dans la ville et sur le plan), steps: [{ at: [x, y], label, act, card, pages(st) }] }.
             On se rend au point « at » (repère de la ville), l'action ouvre le dialogue pages(st) : questions (quiz, num), tableaux à lire,
             ou boutons qui agissent par l'api : api.tries (à donner comme onGood d'une question « num »), api.oops(msg) (une erreur),
             api.ride([x, y], heure) (on descend du bus à cet arrêt, à cette heure), api.next() (étape suivante).
     speed : poursuite à la vitesse. make(rnd) → { rounds: [{ text, target: [x, y], hint }] } : aller se poster au bon carrefour.
   Les heures sont en minutes depuis minuit (hm les écrit « 14 h 52 »). Tout est tiré au hasard : chaque énoncé doit rester exact. */
import { hm } from '../core/util.js';

const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const pt = p => `(${p[0]} ; ${p[1]})`;
/* quatre réponses mélangées dont une bonne : { opts, ok } */
const mcq = (rnd, good, wrongs) => { const opts = [good, ...wrongs.filter((w, i) => w !== good && wrongs.indexOf(w) === i).slice(0, 3)]; for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; } return { opts, ok: opts.indexOf(good) }; };

/* La ligne 1 : quatre arrêts à des carrefours de la ville, et les minutes écoulées depuis le départ du Musée */
const LINE = [['Musée', [3, 3], 0], ['Mairie', [9, 3], 4], ['Observatoire', [15, 3], 8], ['Gare', [15, 6], 11]];
const MAIRIE = 4, GARE = 11;
/* cinq départs du Musée, espacés irrégulièrement (au moins 13 minutes) : il faut vraiment lire la fiche */
function departures(rnd) { const out = []; let t = 13 * 60 + 38 + Math.floor(rnd() * 10); for (let i = 0; i < 5; i++) { out.push(t); t += pick([13, 16, 18, 21, 24], rnd); } return out; }
const busTable = deps => ({ caption: 'Bus • Ligne 1 • Musée → Gare', head: ['Arrêt', ...deps.map((_, i) => `Bus ${i + 1}`)], rows: LINE.map(([name, , off]) => [name, ...deps.map(d => hm(d + off))]) });
/* une heure entre le passage du bus k − 1 et celui du bus k à la Mairie, à deux minutes au moins de chacun */
const between = (deps, k, rnd) => deps[k - 1] + MAIRIE + 2 + Math.floor(rnd() * (deps[k] - deps[k - 1] - 4));
const STOP = { at: [9, 3], label: '🚏 Arrêt Mairie' }, STATION = { at: [15, 6], label: "🚉 Gare d'Euclide" };

/* marche 6 km/h, vélo 12 km/h, trottinette 18 km/h : 1, 2 ou 3 carreaux (100, 200, 300 m) par minute */
const MODES = [['à pied', 6, 1], ['à vélo', 12, 2], ['en trottinette', 18, 3]];
const perMin = ([, kmh, v]) => `${kmh} km/h, c'est ${kmh} km en 60 minutes, donc ${v * 100} m par minute`;
const km = m => `${String(m / 1000).replace('.', ',')} km`;

export const TIME_CHAPTERS = [
  { id: 'horaires', icon: '🚏', title: 'La fiche horaire', type: 'tasks', city: 'grid',
    intro: "Un détective ne rate jamais son bus. Va à l'arrêt de la Mairie, au carrefour (9 ; 3), et apprends à lire la fiche horaire de la ligne 1.",
    hint: 'Une colonne = un bus, une ligne = un arrêt. Cherche la ligne de ton arrêt, puis le premier horaire qui vient après l\'heure qu\'il est.',
    make(rnd, api) {
      const deps = departures(rnd), k = 2, now = between(deps, k, rnd), next = deps[k] + MAIRIE, table = busTable(deps), who = '🚏 Arrêt Mairie';
      const q1 = mcq(rnd, hm(next), [hm(deps[k - 1] + MAIRIE), hm(deps[k + 1] + MAIRIE), hm(deps[k]), hm(deps[k] + GARE)]);
      return { clock: now, steps: [{ ...STOP, act: '🚏 Lire la fiche horaire', card: `Il est ${hm(now)}. Va à l'arrêt de bus de la Mairie, au carrefour (9 ; 3), et lis la fiche horaire.`, pages: () => [
        { who, table, text: `Il est ${hm(now)} et tu es à l'arrêt Mairie. À quelle heure passe le prochain bus pour la Gare ?`,
          quiz: { ...q1, why: `Sur la ligne « Mairie », le premier horaire après ${hm(now)} est ${hm(next)} : le bus de ${hm(deps[k - 1] + MAIRIE)} est déjà passé.` } },
        { who, table, text: `Il est ${hm(now)}. Combien de minutes vas-tu attendre le bus de ${hm(next)} ?`, num: { answer: next - now, hint: `Compte de ${hm(now)} à ${hm(next)}${Math.floor(now / 60) !== Math.floor(next / 60) ? ' : va d\'abord jusqu\'à l\'heure pile' : ''}.`, onGood: api.tries } },
        { who, table, text: `Ce bus part de la Mairie à ${hm(next)}. Lis sur la fiche son heure d'arrivée à la Gare : combien de minutes dure le trajet ?`, num: { answer: GARE - MAIRIE, hint: 'Reste dans la même colonne, descends à la ligne « Gare », puis calcule la différence.', onGood: api.tries } }] }] };
    } },

  { id: 'busgare', icon: '🚌', title: 'Rendez-vous à la Gare', type: 'tasks', city: 'grid',
    intro: "La commissaire te donne rendez-vous à la Gare. Trop loin pour y aller à pied à temps : va à l'arrêt de la Mairie, au carrefour (9 ; 3), et prends le bon bus.",
    hint: 'Deux conditions : le bus ne doit pas être déjà passé à la Mairie, et il doit arriver à la Gare avant l\'heure du rendez-vous.',
    make(rnd, api) {
      const deps = departures(rnd), k = 2, now = between(deps, k, rnd), rdv = deps[k] + GARE + 3 + Math.floor(rnd() * 4), table = busTable(deps);
      const board = i => {
        const dep = deps[i] + MAIRIE, arr = deps[i] + GARE;
        if (dep < now) { api.oops(`Le bus ${i + 1} est passé à la Mairie à ${hm(dep)} : il est déjà ${hm(now)}.`); return; }
        if (arr > rdv) { api.oops(`Le bus ${i + 1} arrive à la Gare à ${hm(arr)} : trop tard pour le rendez-vous de ${hm(rdv)}.`); return; }
        api.ride(STATION.at, arr, `Monté à ${hm(dep)}, descendu à la Gare à ${hm(arr)} : ${rdv - arr} minutes d'avance sur le rendez-vous de ${hm(rdv)}.`); api.next();
      };
      return { clock: now, steps: [
        { ...STOP, act: '🚏 Choisir un bus', card: `Il est ${hm(now)}. Rendez-vous à la Gare à ${hm(rdv)} : va à l'arrêt de la Mairie, au carrefour (9 ; 3), et choisis ton bus sur la fiche horaire.`,
          pages: () => [{ who: '🚏 Arrêt Mairie', table, text: `Il est ${hm(now)}. Tu dois être à la Gare avant ${hm(rdv)}. Dans quel bus montes-tu ?`, buttons: deps.map((_, i) => ({ label: `Bus ${i + 1}`, good: i === k, fn: () => board(i) })) }] },
        { ...STATION, act: '🤝 Retrouver la commissaire', card: 'Tu es descendu du bus à la Gare. La commissaire t\'attend tout près du carrefour (15 ; 6).',
          pages: () => [{ who: '👮 La commissaire', text: '« Pile à l\'heure, détective ! On voit que tu sais lire une fiche horaire. »' }] }] };
    } },

  { id: 'correspondance', icon: '🚆', title: 'La correspondance', type: 'tasks', city: 'grid',
    intro: "Demain, tu pars enquêter à Port-Courbe : le bus jusqu'à la Gare, puis le train. Va à la Gare, au carrefour (15 ; 6), préparer ton voyage avec les deux fiches horaires.",
    hint: 'Un train ne t\'attend pas : il faut être sur le quai avant son départ. Pour une durée qui change d\'heure, complète jusqu\'à l\'heure pile, puis ajoute le reste.',
    make(rnd, api) {
      const deps = departures(rnd), dep = deps[1] + MAIRIE, arr = deps[1] + GARE, quai = arr + 5, t2 = arr + 9 + Math.floor(rnd() * 6), dur = pick([48, 52, 55, 65], rnd);
      const trains = [arr - 21, arr + 2, t2, t2 + 30], who = "🚉 Gare d'Euclide";
      const table = [busTable(deps), { caption: 'Trains • Géomé-Ville → Port-Courbe', head: ['Train', 'Départ de la Gare', 'Arrivée à Port-Courbe'], rows: trains.map((t, i) => [`TER ${i + 1}`, hm(t), hm(t + dur)]) }];
      const q1 = mcq(rnd, `TER 3 (${hm(t2)})`, [`TER 1 (${hm(trains[0])})`, `TER 2 (${hm(trains[1])})`, `TER 4 (${hm(trains[3])})`]);
      return { steps: [{ ...STATION, act: '🚉 Lire les fiches horaires', card: "Va à la Gare, au carrefour (15 ; 6), et prépare ton voyage vers Port-Courbe.", pages: () => [
        { who, table, text: `Tu prendras le bus qui part de la Mairie à ${hm(dep)}. À la Gare, il faut 5 minutes pour rejoindre le quai. Quel est le premier train que tu peux prendre ?`,
          quiz: { ...q1, why: `Le bus arrive à la Gare à ${hm(arr)}. Cinq minutes plus tard, à ${hm(quai)}, tu es sur le quai : le train de ${hm(trains[1])} est déjà parti, tu prends celui de ${hm(t2)}.` } },
        { who, table, text: `Tu es sur le quai à ${hm(quai)}. Combien de minutes attends-tu le train de ${hm(t2)} ?`, num: { answer: t2 - quai, hint: `Compte de ${hm(quai)} à ${hm(t2)}.`, onGood: api.tries } },
        { who, table, text: `Ce train arrive à Port-Courbe à ${hm(t2 + dur)}. Combien de minutes dure tout le voyage, depuis le départ du bus à la Mairie (${hm(dep)}) ?`,
          num: { answer: t2 + dur - dep, hint: `De ${hm(dep)} à ${hm(t2 + dur)} : complète jusqu'à l'heure pile suivante, compte les heures entières en minutes, puis ajoute le reste.`, onGood: api.tries } }] }] };
    } },

  { id: 'vitesse', icon: '⏱️', title: 'Plus vite que le voleur', type: 'speed', city: 'grid',
    intro: "Le voleur s'enfuit de carrefour en carrefour, toujours à la même vitesse sur chaque course. Calcule où il sera, et va l'y attendre. Trois courses !",
    hint: 'Trouve d\'abord la distance parcourue en une minute, puis multiplie par le nombre de minutes. Un carreau mesure 100 m.',
    make(rnd) {
      const xs = [3, 6, 9, 12, 15], ys = [3, 6, 12, 15], rounds = []; let A = [3, 3], t = 14 * 60 + 2 + Math.floor(rnd() * 8);
      for (let r = 0; r < 3; r++) {
        const alongX = r % 2 === 0, list = alongX ? xs : ys, from = A[alongX ? 0 : 1], to = pick(list.filter(v => v !== from), rnd), d = Math.abs(to - from);
        const mode = pick(MODES.filter(m => d % m[2] === 0), rnd), dt = d / mode[2], B = alongX ? [to, A[1]] : [A[0], to];
        rounds.push({ target: B, hint: `${perMin(mode)} : ${mode[2]} carreau${mode[2] > 1 ? 'x' : ''} par minute.`,
          text: `Le voleur quitte le carrefour ${pt(A)} à ${hm(t)}. Il suit la rue ${alongX ? `d'ordonnée ${A[1]}` : `d'abscisse ${A[0]}`}, vers les ${alongX ? 'abscisses' : 'ordonnées'} ${to > from ? 'croissantes' : 'décroissantes'}, ${mode[0]} : ${mode[1]} km/h. Où sera-t-il à ${hm(t + dt)} ? Va l'attendre à ce carrefour (1 carreau = 100 m).` });
        A = B; t += dt + 1;
      }
      return { rounds };
    } },

  { id: 'alibi', icon: '🕰️', title: "L'alibi impossible", type: 'tasks', city: 'grid',
    intro: "Trois suspects racontent leur trajet du matin. L'un d'eux annonce un temps impossible à la vitesse qu'il donne. Va à la Mairie, au carrefour (9 ; 3), lire leurs déclarations.",
    hint: 'Pour chacun : calcule la distance parcourue en une minute à sa vitesse, puis le temps qu\'il faut pour son trajet. Compare avec ce qu\'il annonce.',
    make(rnd, api) {
      const names = ['Ada', 'Léon', 'Zoé'], liar = Math.floor(rnd() * 3), who = '🕰️ Les déclarations';
      const dists = [[900, 1200, 1500], [1800, 2400, 3000], [2700, 3600, 4500]];
      const sus = names.map((name, i) => {
        const mode = MODES[(i + Math.floor(rnd() * 3)) % 3], d = pick(dists[mode[2] - 1], rnd), need = d / (mode[2] * 100), dep = 9 * 60 + 5 + Math.floor(rnd() * 40), told = need - (i === liar ? pick([4, 5, 6], rnd) : 0);
        return { name, mode, d, need, told, say: `${name} : « Je suis parti${name === 'Léon' ? '' : 'e'} à ${hm(dep)}, ${mode[0]} (${mode[1]} km/h). J'ai parcouru ${km(d)} et je suis arrivé${name === 'Léon' ? '' : 'e'} à ${hm(dep + told)}. »` };
      });
      const L = sus[liar], text = sus.map(s => s.say).join('\n');
      return { steps: [{ at: [9, 3], label: '🏛️ Mairie', act: '🕰️ Lire les déclarations', card: 'Va à la Mairie, au carrefour (9 ; 3), lire les trois déclarations.', pages: () => [
        { who, text: `${text}\nUn seul de ces trajets est impossible. Qui ment ?`, quiz: { opts: names, ok: liar, why: `${L.name} annonce ${L.told} minutes pour ${km(L.d)} ${L.mode[0]}. Or ${perMin(L.mode)} : il faut ${L.need} minutes. Les deux autres trajets tombent juste.` } },
        { who, text: `${L.say}\nCombien de minutes faut-il au minimum pour parcourir ${km(L.d)} ${L.mode[0]}, à ${L.mode[1]} km/h ?`, num: { answer: L.need, hint: `${perMin(L.mode)}.`, onGood: api.tries } }] }] };
    } },

  { id: 'chefgare', icon: '🚉', title: 'Le chef de gare', type: 'tasks', city: 'grid',
    intro: "Panne de signalisation à la Gare d'Euclide : des trains sont en retard et les voyageurs s'inquiètent. Va aider le chef de gare, au carrefour (15 ; 6).",
    hint: 'Ajoute le retard à l\'heure prévue : si les minutes dépassent 60, cela fait une heure de plus. Fais de même pour la durée du trajet.',
    make(rnd, api) {
      const dep = 15 * 60 + 40 + Math.floor(rnd() * 15), late = pick([25, 35], rnd), dur = pick([95, 105, 110], rnd), real = dep + late, arr = real + dur, rdv = dep + dur + pick([10, 15], rnd), who = '🚉 Le chef de gare';
      const others = [['Vieux-Bourg', dep - 28, 0], ['Île-Zéro', dep - 12, 10], ['Deux-Rives', dep + 17, 0]];
      const rows = [...others.slice(0, 2), ['Port-Courbe', dep, late], others[2]].map(([to, t, l]) => [to, hm(t), l ? `${l} min` : "à l'heure"]);
      const table = { caption: "Départs • Gare d'Euclide", head: ['Destination', 'Départ prévu', 'Retard'], rows };
      const q1 = mcq(rnd, hm(real), [hm(real + 10), hm(real - 10), hm(real + 60)]), q2 = mcq(rnd, hm(arr), [hm(arr - late), hm(arr + 10), hm(arr - 60)]);
      return { steps: [{ ...STATION, act: '🚉 Aider le chef de gare', card: "Va à la Gare d'Euclide, au carrefour (15 ; 6), aider le chef de gare.", pages: () => [
        { who, table, text: '« Le tableau des départs affiche les retards. À quelle heure le train pour Port-Courbe partira-t-il réellement ? »',
          quiz: { ...q1, why: `${hm(dep)} plus ${late} minutes : ${dep % 60} + ${late} = ${dep % 60 + late} minutes, soit une heure et ${(dep % 60 + late) % 60} minutes. Le train part à ${hm(real)}.` } },
        { who, table, text: `« Il part donc à ${hm(real)}, et le trajet dure ${hm(dur)}. À quelle heure arrivera-t-il à Port-Courbe ? »`,
          quiz: { ...q2, why: `${hm(real)} plus ${hm(dur)} : ${hm(arr)}. Attention à bien partir de l'heure réelle du départ, retard compris.` } },
        { who, table, text: `« Une voyageuse avait rendez-vous à Port-Courbe à ${hm(rdv)}. Le train arrive à ${hm(arr)}. Avec combien de minutes de retard arrivera-t-elle ? »`,
          num: { answer: arr - rdv, hint: `Compte de ${hm(rdv)} à ${hm(arr)}.`, onGood: api.tries } }] }] };
    } },

  /* ---------- périmètre et aire, pour de vrai : mesurer un terrain, puis acheter ce qu'il faut ---------- */
  { id: 'jardin', icon: '🌱', title: 'Le jardin à clôturer', type: 'tasks', city: 'grid',
    intro: "La mairie veut transformer un terrain en jardin : une clôture tout autour, du gazon partout. Va à la Mairie, au carrefour (9 ; 3), étudier le plan. Le terrain est tracé dans la ville et sur ton plan.",
    hint: 'Le périmètre, c\'est le tour du terrain : 2 × (longueur + largeur). L\'aire, c\'est ce qu\'il y a dedans : longueur × largeur. Un carreau mesure 100 m.',
    make(rnd, api) {
      const a = pick([3, 4, 5], rnd), b = pick([1, 2], rnd), x0 = pick([4, 5, 10], rnd), y0 = pick([12, 13], rnd);
      const A = [x0, y0], B = [x0 + a, y0], Cc = [x0 + a, y0 + b], D = [x0, y0 + b], L = a * 100, l = b * 100, P = 2 * (L + l), S = L * l, rolls = P / 50, bags = S / 5000;
      const plan = `Le terrain est le rectangle ABCD : A${pt(A)}, B${pt(B)}, C${pt(Cc)}, D${pt(D)}. Un carreau mesure 100 m.`, who = '🏛️ Le plan du terrain', shop = '🛒 Au Marché Couvert';
      return { marks: [['seg', A, B], ['seg', B, Cc], ['seg', Cc, D], ['seg', D, A], ['pt', A, 'A'], ['pt', B, 'B'], ['pt', Cc, 'C'], ['pt', D, 'D']], steps: [
        { at: [9, 3], label: '🏛️ Mairie', act: '📐 Étudier le plan du terrain', card: `Va à la Mairie, au carrefour (9 ; 3). ${plan}`, pages: () => [
          { who, text: `${plan}\nQuelle est la longueur du côté [AB], en mètres ?`, num: { answer: L, hint: `De A à B, l'abscisse passe de ${A[0]} à ${B[0]} : compte les carreaux, puis multiplie par 100 m.`, onGood: api.tries } },
          { who, text: `${plan}\nLe terrain mesure ${L} m sur ${l} m. Quelle longueur de clôture faut-il pour en faire le tour, en mètres ?`, num: { answer: P, hint: 'Le tour du rectangle : deux longueurs et deux largeurs.', onGood: api.tries } },
          { who, text: `${plan}\nLe terrain mesure ${L} m sur ${l} m. Quelle surface de gazon faut-il semer, en mètres carrés ?`, num: { answer: S, hint: `L'aire d'un rectangle : longueur × largeur, ici ${L} × ${l}.`, onGood: api.tries } }] },
        { at: [6, 15], label: '🛒 Marché Couvert', act: '🛒 Acheter le matériel', card: `Il faut ${P} m de clôture et ${S} m² de gazon. Va les acheter au Marché Couvert, au carrefour (6 ; 15).`, pages: () => [
          { who: shop, text: `« Le grillage se vend en rouleaux de 50 m. » Il t'en faut ${P} m. Combien de rouleaux achètes-tu ?`, num: { answer: rolls, hint: `Combien de fois 50 m dans ${P} m ?`, onGood: api.tries } },
          { who: shop, text: `« Un sac de graines de gazon couvre 5 000 m². » Tu dois semer ${S} m². Combien de sacs achètes-tu ?`, num: { answer: bags, hint: `Combien de fois 5 000 m² dans ${S} m² ?`, onGood: api.tries } },
          { who: shop, text: `« Le rouleau est à 40 €, le sac à 30 €. » Tu prends ${rolls} rouleaux et ${bags} sacs. Combien paies-tu en tout, en euros ?`, num: { answer: rolls * 40 + bags * 30, hint: `${rolls} × 40 pour le grillage, ${bags} × 30 pour le gazon, puis additionne.`, onGood: api.tries } }] }] };
    } }
];
