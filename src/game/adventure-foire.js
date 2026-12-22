/* ---------- chapitres d'aventure de la Fête foraine : tarifs, division euclidienne, proportionnalité, fractions ----------
   Chapitres de type « tasks » (voir adventure.js) : on se rend à un carrefour, on y résout quelques questions, puis on passe au suivant.
   Chaque énoncé est une situation de la fête ; les nombres sont tirés au sort mais tombent toujours juste. */
const pick = (a, rnd) => a[Math.floor(rnd() * a.length)];
const TICKETS = { at: [12, 3], label: '🎟️ Billetterie' }, WHEEL = { at: [6, 9], label: '🎡 Grande Roue' }, CREPES = { at: [12, 12], label: '🥞 Crêperie' }, TENT = { at: [3, 12], label: '🎪 Grand Chapiteau' };

export const FOIRE_CHAPTERS = [
  { id: 'tickets', icon: '🎟️', title: 'Les tickets de la fête', type: 'tasks', city: 'foire',
    intro: "À la Fête foraine, tout se paie en tickets. Va à la Billetterie, au carrefour (12 ; 3), et trouve comment payer le moins cher possible.",
    hint: 'Compare toujours plusieurs façons de payer : à l\'unité, avec un carnet, ou un carnet complété par quelques tickets.',
    make(rnd, api) {
      const p = pick([2, 3], rnd), c5 = 5 * p - 1, c10 = 10 * p - 4, friends = pick([3, 4], rnd), per = 3, queue = pick([38, 43, 50], rnd), seats = 4;
      const table = { caption: 'Tarifs de la Billetterie', head: ['Formule', 'Prix'], rows: [['1 ticket', `${p} €`], ['Carnet de 5 tickets', `${c5} €`], ['Carnet de 10 tickets', `${c10} €`]] }, who = '🎟️ La billettiste', forain = '🎡 Le forain';
      const best7 = Math.min(7 * p, c5 + 2 * p, c10), need = friends * per, left = 10 - need;
      return { steps: [
        { ...TICKETS, act: '🎟️ Lire les tarifs', card: 'Va à la Billetterie, au carrefour (12 ; 3), et lis les tarifs.', pages: () => [
          { who, table, text: 'Combien coûtent 3 tickets achetés à l\'unité, en euros ?', num: { answer: 3 * p, hint: `Un ticket coûte ${p} € : il en faut trois.`, onGood: api.tries } },
          { who, table, text: 'Tu veux 10 tickets. Combien d\'euros économises-tu en prenant le carnet de 10 plutôt que 10 tickets à l\'unité ?', num: { answer: 10 * p - c10, hint: `Calcule le prix de 10 tickets à l'unité, puis enlève le prix du carnet de 10.`, onGood: api.tries } },
          { who, table, text: 'Il te faut exactement 7 tickets. Quel est le plus petit prix possible, en euros ?', num: { answer: best7, hint: 'Essaie trois façons : 7 tickets à l\'unité, un carnet de 5 complété par 2 tickets, ou un carnet de 10.', onGood: api.tries } }] },
        { ...WHEEL, act: '🎡 Monter dans la Grande Roue', card: 'Tes tickets en poche, va à la Grande Roue, au carrefour (6 ; 9).', pages: () => [
          { who: forain, text: `« Un tour de roue, c'est ${per} tickets par personne. » Vous êtes ${friends} amis. Combien de tickets faut-il donner ?`, num: { answer: need, hint: `${friends} personnes, ${per} tickets chacune.`, onGood: api.tries } },
          { who: forain, text: `Vous aviez un carnet de 10 tickets et vous en donnez ${need}. Combien de tickets ${left < 0 ? 'manque-t-il' : 'reste-t-il'} ?`, num: { answer: Math.abs(left), hint: left < 0 ? `Il en faut ${need} et vous en avez 10.` : `10 − ${need}.`, onGood: api.tries } },
          { who: forain, text: `${queue} personnes font la queue. Chaque nacelle a ${seats} places et je ne fais partir que des nacelles pleines. Combien de nacelles pleines puis-je remplir ?`, num: { answer: Math.floor(queue / seats), hint: `Cherche combien de fois ${seats} est contenu dans ${queue} : c'est le quotient de la division euclidienne.`, onGood: api.tries } },
          { who: forain, text: `${queue} personnes, ${Math.floor(queue / seats)} nacelles pleines de ${seats} places. Combien de personnes attendent le tour suivant ?`, num: { answer: queue % seats, hint: `${Math.floor(queue / seats)} × ${seats} = ${Math.floor(queue / seats) * seats} personnes sont montées : c'est le reste de la division.`, onGood: api.tries } }] }] };
    } },

  { id: 'crepes', icon: '🥞', title: 'Des crêpes pour tout le monde', type: 'tasks', city: 'foire',
    intro: "La crêpière attend une foule de gourmands et sa recette est prévue pour 12 crêpes seulement. Va à la Crêperie, au carrefour (12 ; 12), l'aider à adapter les quantités.",
    hint: 'Si on fait 3 fois plus de crêpes, il faut 3 fois plus de chaque ingrédient : c\'est une situation de proportionnalité.',
    make(rnd, api) {
      const k = pick([2, 3, 4], rnd), n = 12 * k, kg = pick([1, 2], rnd), who = '🥞 La crêpière';
      const table = { caption: 'Recette pour 12 crêpes', head: ['Ingrédient', 'Quantité'], rows: [['Farine', '250 g'], ['Œufs', '4'], ['Lait', '50 cL']] };
      return { steps: [
        { ...CREPES, act: '🥞 Adapter la recette', card: 'Va à la Crêperie, au carrefour (12 ; 12), et lis la recette.', pages: () => [
          { who, table, text: `« Il me faut ${n} crêpes ! » Par combien faut-il multiplier toutes les quantités de la recette ?`, num: { answer: k, hint: `Combien de fois 12 dans ${n} ?`, onGood: api.tries } },
          { who, table, text: `Pour ${n} crêpes, combien de grammes de farine faut-il ?`, num: { answer: 250 * k, hint: `${k} fois la quantité de la recette : ${k} × 250 g.`, onGood: api.tries } },
          { who, table, text: `Pour ${n} crêpes, combien d'œufs faut-il ?`, num: { answer: 4 * k, hint: `${k} fois plus d'œufs que dans la recette.`, onGood: api.tries } },
          { who, table, text: `Pour ${n} crêpes, combien de centilitres de lait faut-il ?`, num: { answer: 50 * k, hint: `${k} × 50 cL.`, onGood: api.tries } },
          { who, table, text: `Il reste ${kg} kg de farine dans la réserve, et bien assez d'œufs et de lait. Combien de crêpes peut-on faire au maximum ?`, num: { answer: kg * 48, hint: `${kg} kg = ${kg * 1000} g. Combien de fois 250 g ? Chaque fois, cela fait 12 crêpes.`, onGood: api.tries } }] }] };
    } },

  { id: 'chapiteau', icon: '🎪', title: 'Complet au Chapiteau ?', type: 'tasks', city: 'foire',
    intro: "Le spectacle commence bientôt et le directeur veut connaître sa recette. Va au Grand Chapiteau, au carrefour (3 ; 12), compter les places avec lui.",
    hint: 'Prendre les trois quarts d\'un nombre : on le partage en 4, puis on prend 3 parts.',
    make(rnd, api) {
      const rows = pick([12, 15, 20], rnd), seats = rows * 24, taken = seats * 3 / 4, kids = taken * 2 / 3, adults = taken - kids, who = '🎪 Le directeur du cirque';
      const table = { caption: 'Prix des places', head: ['Spectateur', 'Prix'], rows: [['Enfant', '4 €'], ['Adulte', '7 €']] };
      return { steps: [
        { ...TENT, act: '🎪 Compter les places', card: 'Va au Grand Chapiteau, au carrefour (3 ; 12).', pages: () => [
          { who, text: `« Mes gradins comptent ${rows} rangées de 24 places. » Combien de places y a-t-il en tout ?`, num: { answer: seats, hint: `${rows} × 24 : calcule ${rows} × 20, puis ${rows} × 4, et additionne.`, onGood: api.tries } },
          { who, text: `Il y a ${seats} places et les trois quarts sont occupés. Combien de spectateurs sont assis ?`, num: { answer: taken, hint: `Un quart de ${seats}, c'est ${seats / 4}. Il en faut trois.`, onGood: api.tries } },
          { who, text: `Parmi les ${taken} spectateurs, deux tiers sont des enfants. Combien y a-t-il d'enfants ?`, num: { answer: kids, hint: `Un tiers de ${taken}, c'est ${taken / 3}. Il en faut deux.`, onGood: api.tries } },
          { who, table, text: `Il y a ${kids} enfants et ${adults} adultes. Quelle est la recette du spectacle, en euros ?`, num: { answer: kids * 4 + adults * 7, hint: `${kids} × 4 pour les enfants, ${adults} × 7 pour les adultes, puis additionne.`, onGood: api.tries } }] }] };
    } }
];
