/* Chapitres d'aventure chronométrés (game/chrono.js) : un seul lieu, un compte à rebours, des calculs courts qui s'enchaînent.
   Chaque chapitre a son décor : l'Usine (tables de multiplication), la Jungle (additions et compléments), la Station spatiale (soustractions). */
const int = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));

export const CHRONO_CHAPTERS = [
  { id: 'cadence', icon: '⏱', title: 'Cadence à l\'Usine', type: 'tasks', city: 'usine',
    intro: "Les caisses défilent à l'usine : compte vite ! Tu as 60 secondes.",
    hint: 'Ne cherche pas à aller trop vite : une table bien sue vaut mieux que trois réponses au hasard.',
    make(rnd) {
      return { steps: [{ at: [15, 3], label: '⏱ Convoyeur', act: '⏱ Lancer le chrono', card: 'Va en (15 ; 3), et lance le chrono. Avec 8 bonnes réponses, tu as les trois étoiles.',
        chrono: { seconds: 60, goal: 8, make: () => { const a = int(rnd, 3, 9), b = int(rnd, 3, 9); return { text: `${a} caisses de ${b} pièces passent sur le tapis. Combien de pièces ?`, answer: a * b, hint: `${a} × ${b} : pense à ta table de ${Math.max(a, b)}.` }; } } }] };
    } },
  { id: 'lianes', icon: '🌴', title: 'Le pont de lianes', type: 'tasks', city: 'jungle',
    intro: "Noue vite les bonnes lianes pour tenir le pont ! Tu as 60 secondes.",
    hint: 'Pour compléter jusqu\'à 100, va d\'abord à la dizaine suivante, puis jusqu\'à 100.',
    make(rnd) {
      return { steps: [{ at: [-2, 0], label: '⏱ Pont de lianes', act: '⏱ Lancer le chrono', card: 'Va en (−2 ; 0), et lance le chrono. Avec 8 bonnes réponses, tu as les trois étoiles.',
        chrono: { seconds: 60, goal: 8, make: k => {
          if (k % 2) { const a = int(rnd, 12, 88); return { text: `Une liane mesure ${a} cm. Combien de centimètres manque-t-il pour faire 1 m ?`, answer: 100 - a, hint: `1 m = 100 cm. De ${a} à ${Math.ceil(a / 10) * 10}, puis jusqu'à 100.` }; }
          const a = int(rnd, 14, 48), b = int(rnd, 13, 47); return { text: `Tu noues une liane de ${a} cm à une liane de ${b} cm. Quelle longueur obtiens-tu, en centimètres ?`, answer: a + b, hint: `${a} + ${b} : ajoute d'abord les dizaines, puis les unités.` };
        } } }] };
    } },
  { id: 'decollage', icon: '🚀', title: 'Compte à rebours', type: 'tasks', city: 'station',
    intro: "La fusée décolle dans une minute : vérifie vite les réservoirs !",
    hint: 'Pour soustraire, tu peux compter ce qui manque : de 37 à 50, il manque 13.',
    make(rnd) {
      return { steps: [{ at: [15, 6], label: '⏱ Hangar des Fusées', act: '⏱ Lancer le chrono', card: 'Va en (15 ; 6), et lance le chrono. Avec 8 bonnes réponses, tu as les trois étoiles.',
        chrono: { seconds: 60, goal: 8, make: () => { const full = int(rnd, 5, 9) * 10, used = int(rnd, 11, full - 11); return { text: `Le réservoir contient ${full} litres. La fusée en a déjà brûlé ${used}. Combien de litres reste-t-il ?`, answer: full - used, hint: `${full} − ${used} : compte de ${used} jusqu'à ${full}.` }; } } }] };
    } }
];
