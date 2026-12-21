/* Affiches collées dans les villes : colonnes, panneaux, façades.
   Chacune se lit avec le bouton d'action (« Regarder »). Une affiche peut aussi porter le message d'une énigme :
   voir posterMessage() et les affaires express « affiche » (game/express-cases.js) et les quêtes des passants (game/sidequests.js).
   Textes vérifiés : chaque calcul annoncé est exact. */

export const POSTERS = [
  { id: 'cirque', title: 'Cirque des Nombres', bg: '#fde68a', fg: '#b91c1c', ink: '#7c2d12',
    text: "Grand chapiteau ! Trois spectacles par jour : 14 h, 16 h 30 et 19 h. Entre deux spectacles, il s'écoule 2 h 30, soit 150 minutes. Place enfant : 6 €, place adulte : 9 €.",
    ask: { q: "À quelle heure commence le dernier spectacle ?", good: "19 h", wrongs: ["16 h 30", "14 h", "21 h"] } },
  { id: 'chat', title: 'Chat perdu', bg: '#f8fafc', fg: '#1e293b', ink: '#475569',
    text: "Caramel, chat roux, très gourmand. Il pèse 4,5 kg, soit 4 500 g. Récompense : un pot de miel ! Appeler la famille Durand.",
    ask: { q: "Combien pèse Caramel, en grammes ?", good: "4 500 g", wrongs: ["450 g", "45 000 g", "4,5 g"] } },
  { id: 'concert', title: 'Concert au Kiosque', bg: '#1e3a8a', fg: '#facc15', ink: '#bfdbfe',
    text: "Samedi à 20 h : l'orchestre des Quatre Saisons. 4 morceaux de 12 minutes chacun, soit 48 minutes de musique. Entrée libre.",
    ask: { q: "Combien de minutes de musique jouera l'orchestre ?", good: "48 minutes", wrongs: ["12 minutes", "16 minutes", "60 minutes"] } },
  { id: 'vide', title: 'Grand vide-grenier', bg: '#dcfce7', fg: '#15803d', ink: '#166534',
    text: "Dimanche de 8 h à 17 h. L'emplacement de 2 m coûte 5 € : 10 m coûtent donc 25 €. Buvette et crêpes.",
    ask: { q: "Combien coûtent 10 m d'emplacement ?", good: "25 €", wrongs: ["5 €", "50 €", "20 €"] } },
  { id: 'piscine', title: 'Piscine municipale', bg: '#bae6fd', fg: '#0369a1', ink: '#0c4a6e',
    text: "Bassin de 25 m. Quatre longueurs font 100 m. Record du club : 1 km, soit 40 longueurs ! Bonnet obligatoire.",
    ask: { q: "Combien de longueurs faut-il pour nager 100 m ?", good: "4", wrongs: ["25", "10", "2"] } },
  { id: 'echecs', title: "Club d'échecs", bg: '#f5f5f4', fg: '#111827', ink: '#44403c',
    text: "Un échiquier a 8 lignes de 8 cases : 8 × 8 = 64 cases. Tournoi mercredi à 14 h, ouvert à tous les âges.",
    ask: { q: "Combien de cases a un échiquier ?", good: "64", wrongs: ["16", "32", "88"] } },
  { id: 'expo', title: 'Expo : les polyèdres', bg: '#ede9fe', fg: '#6d28d9', ink: '#4c1d95',
    text: "Au musée : le cube (6 faces carrées), le tétraèdre (4 faces triangulaires), l'octaèdre (8 faces). Visite guidée à 15 h.",
    ask: { q: "Combien de faces a l'octaèdre ?", good: "8", wrongs: ["6", "4", "12"] } },
  { id: 'course', title: 'Course des 1 000 pas', bg: '#fee2e2', fg: '#dc2626', ink: '#7f1d1d',
    text: "Départ samedi à 10 h. Un pas mesure environ 60 cm : 1 000 pas font environ 600 m. Médaille pour chaque coureur !",
    ask: { q: "Environ combien de mètres font les 1 000 pas ?", good: "600 m", wrongs: ["1 000 m", "60 m", "6 000 m"] } },
  { id: 'boulange', title: 'Fournée du jour', bg: '#ffedd5', fg: '#c2410c', ink: '#7c2d12',
    text: "Croissant : 1,20 €. Pain au chocolat : 1,30 €. Les deux : 2,50 €. Promotion : 6 croissants pour 6 € au lieu de 7,20 €.",
    ask: { q: "Combien coûtent un croissant et un pain au chocolat ?", good: "2,50 €", wrongs: ["2,40 €", "1,30 €", "2,60 €"] } },
  { id: 'cinema', title: 'Cinéma : Le Rayon Vert', bg: '#111827', fg: '#22c55e', ink: '#d1d5db',
    text: "Séance à 18 h 15, film de 1 h 50 : fin à 20 h 05. Tarif réduit le mercredi.",
    ask: { q: "À quelle heure finit le film ?", good: "20 h 05", wrongs: ["19 h 05", "20 h 15", "19 h 50"] } },
  { id: 'velo', title: 'Fête du vélo', bg: '#ecfccb', fg: '#4d7c0f', ink: '#365314',
    text: "Balade de 12 km à 15 km/h de moyenne : 48 minutes de pédalage. Casque conseillé, goûter offert à l'arrivée.",
    ask: { q: "Combien de minutes dure la balade à vélo ?", good: "48 minutes", wrongs: ["12 minutes", "15 minutes", "60 minutes"] } },
  { id: 'jardin', title: 'Jardins partagés', bg: '#fef9c3', fg: '#a16207', ink: '#713f12',
    text: "Une parcelle carrée de 3 m de côté : 9 m² à cultiver. Il reste 4 parcelles libres. Inscriptions à la mairie.",
    ask: { q: "Quelle est l'aire d'une parcelle ?", good: "9 m²", wrongs: ["6 m²", "12 m²", "3 m²"] } },
  { id: 'bibli', title: 'Nuit de la lecture', bg: '#fce7f3', fg: '#be185d', ink: '#831843',
    text: "Vendredi de 19 h à 23 h : 4 heures d'histoires. Un conteur toutes les 30 minutes, soit 8 conteurs dans la soirée.",
    ask: { q: "Combien de conteurs viendront dans la soirée ?", good: "8", wrongs: ["4", "30", "6"] } },
  { id: 'astro', title: "Soirée d'astronomie", bg: '#0f172a', fg: '#fde047', ink: '#cbd5e1',
    text: "Observation de la Lune à 21 h. La lumière de la Lune met environ 1,3 seconde pour arriver jusqu'à nous.",
    ask: { q: "À quelle heure commence l'observation de la Lune ?", good: "21 h", wrongs: ["20 h", "22 h", "19 h"] } },
  { id: 'marche', title: 'Marché du samedi', bg: '#fef3c7', fg: '#b45309', ink: '#78350f',
    text: "Fruits et légumes de 7 h à 13 h. Pommes : 2,40 € le kilo, donc 1,20 € la livre (500 g).",
    ask: { q: "Combien coûte une livre de pommes (500 g) ?", good: "1,20 €", wrongs: ["2,40 €", "4,80 €", "1,40 €"] } },
  { id: 'detective', title: 'Recrute : détectives', bg: '#e0f2fe', fg: '#1d4ed8', ink: '#1e3a8a',
    text: "L'agence Compas & Loupe recrute ! Qualités demandées : bien lire les coordonnées, l'abscisse d'abord, l'ordonnée ensuite.",
    ask: { q: "Dans des coordonnées, qu'écrit-on en premier ?", good: "L'abscisse", wrongs: ["L'ordonnée", "Le plus grand nombre", "Le plus petit nombre"] } }
];

/* Question posée par un passant sur l'affiche (« ask ») : on la mélange au moment de la poser */
export function posterQuiz(P, why) {
  const opts = [P.ask.good, ...P.ask.wrongs].sort(() => Math.random() - 0.5);
  return { q: P.ask.q, opts, ok: opts.indexOf(P.ask.good), why, single: true };
}

/* Choisit une affiche à partir d'un nombre (stable d'une partie à l'autre) */
export const posterAt = n => POSTERS[Math.abs(Math.floor(n)) % POSTERS.length];
