# IsoMacro — Enquêtes à Géomé-Ville

Jeu d'enquête mathématique en 3D isométrique pour le collège, prévu pour **AtoutMath**.
On incarne un détective qui parcourt quinze mondes pour retrouver les morceaux du Compas d'Or. La première, **🏡 Petit-Repère**, est un village d'initiation : six étapes très simples (lire des coordonnées, un déplacement, une affiche à lire, une livraison, un milieu sur une même rue). Chaque indice est un problème de géométrie : repérage, symétries, milieu, Pythagore, angles, relatifs, translations.

Un nouveau joueur commence par **le départ guidé** (deux minutes, voir « L'interface »). Ensuite, l'accueil propose de continuer la grande enquête ; les autres façons de jouer et le choix d'une ville sont repliés dessous :
- **📁 Grande enquête** : quinze chapitres écrits à la main, un par ville. Les villes s'ouvrent une à une : la suivante quand on a fini la précédente (frise des villes sur l'accueil).
- **⚡ Affaires express** : une énigme générée au hasard, résolue en une à deux minutes, avec chrono, étoiles et un suspect à attraper pour son carnet. Le niveau (6e, 5e, 4e) s'adapte aux réussites, ou se choisit sur l'accueil.
- **📅 Défi du jour** : cinq affaires, les mêmes pour toute la classe le même jour (ville et énigmes tirées à partir de la date) : on compare les temps.

**✖ Pythagoria**, la septième ville, est bâtie sur une table de multiplication géante (table de Pythagore). Les facteurs sont peints en grand sur les bords (de 1 à 12, en rouge pour l'abscisse, en bleu pour l'ordonnée) et chaque case vaut leur produit. Sur la place : une fontaine, des arbres, des bancs, une statue, et des étals qui affichent leur prix, qui est la valeur de leur case. Sous les pieds du détective s'affiche seulement le calcul de la case (« 6 × 7 »), jamais le résultat : c'est à l'élève de calculer. Inspecter une mauvaise case dit ce qu'elle vaut et coûte une étoile. L'enseignant peut afficher toutes les valeurs avec le réglage `valeurs=1`.
Ses énigmes : une case qui vaut 24 (plusieurs bonnes réponses), le facteur qui manque, produit et somme des facteurs, la diagonale des carrés, « l'ordonnée est le double de l'abscisse », toutes les cases qui valent 36, **le chat qui miaule** la valeur de sa case (toutes les cachettes, on l'entend quand on s'approche), **l'étal** (une case qui vaut le prix de l'étal, dans une colonne donnée), **les chats difficiles** (le chat du 4 ne s'assoit que sur un multiple de 4… il faut poser tous les chats sur des cases de même valeur, la plus petite possible : le plus petit multiple commun, sans le nommer) et **sur la même ligne** (le chat du 24 et le chat du 36 veulent dormir sur la même ligne, la plus haute : le plus grand diviseur commun). Les chats suivent le détective et se posent avec la touche Espace ; un chat refuse une case qui n'est pas dans sa table, et le jeu explique pourquoi. Trois compétences : tables, facteur qui manque, multiples et diviseurs communs.

**L'écran de jeu** : une seule interface, pour tout le monde et dans tous les modes (voir « L'interface »). En bas, une phrase, « Aide-moi » et un gros bouton ; en haut à gauche, la petite carte où l'on dessine ; à droite, le bouton **Plan**, l'œil **« Dans ses pas »** quand on l'a gagné, le zoom, et le **☰ Menu**. Le menu porte tout le reste : étoiles, grade et heure, l'étape et son niveau, la ville et son échelle, accueil, maison, **Carnet**, ambiance et tenue ; **Outils** (règle, calculatrice, brouillon) ; **La vue** (tourner de 45°, recentrer, axes, quadrillage, noms, coordonnées) ; **Réglages** (manette à l'écran, chronomètre des affaires, remarque, aide et touches) ; **Parents et enseignants** (suivi, mode classe, coordonnées à calculer, résultats). On glisse pour faire tourner la ville, molette ou deux doigts pour zoomer.

**👁 Vue « Dans ses pas »** (la caméra dans le dos du détective) : c'est une récompense. Chaque objectif réussi avec 3 étoiles (étape d'enquête, affaire express ou du défi) rapporte 2 minutes de cette vue, jusqu'à 10 minutes en réserve. La réserve se vide quand on l'utilise (pas pendant les dialogues) ; le bouton rond en forme d'œil apparaît la première fois qu'on en gagne, et affiche le temps qui reste ; la manette vient avec cette vue, et l'on retrouve ensuite la ville comme on l'avait laissée. Elle est gratuite quand l'enseignant l'impose (`vue=derriere`) et tant que la zone de debug est ouverte (le debug a la priorité). La ville vue de dessus, c'est le bouton Plan (`game/plan.js`) ; `vue=2d` l'impose.

**⛰ Mont-Gradin** est bâtie sur **trois terrasses** (altitudes 0 m, 12 m et 24 m) reliées par cinq **escaliers** ; pas de voitures. Le quadrillage suit chaque niveau. Quatre bâtiments y ont une **porte 🚪** : on « entre » avec le bouton d'action pour une **épreuve** de trois questions tirées au hasard sur le thème du lieu (Bibliothèque : décimaux et fractions ; Horlogerie : heures et angles ; Atelier du géomètre : périmètre, aire, angles ; Salle du Trésor : priorités, relatifs, facteur manquant). Une étoile par bonne réponse, le meilleur score est gardé, chaque nouvelle étoile rapporte une pièce. C'est un écran d'épreuve : on ne se promène pas à l'intérieur. Pour en ajouter : `C.doors` dans une ville et une entrée dans `game/trials.js`.

**🏁 Le Grand Prix des nombres** (mode `kart`, une carte de l'accueil) : une course de karts à part des villes, dix circuits en deux coupes, cinq concurrents ; à chaque porte, un calcul et trois à cinq réponses : on passe par la bonne. **Le garage**, trois circuits à part, ne repose que les calculs ratés. **La poursuite** : à la fin de l'enquête du train de nuit, le voleur s'enfuit en kart, et on le rattrape. Voir « Le Grand Prix ».

**🧮 L'aventure des nombres** (mode `aventure`, à côté de la grande enquête) : un scénario de calcul, d'abord en 19 chapitres (`game/adventure-chapters.js`).
1. le départ guidé ; 2. retrouver des cases de la table de Pythagoria ; 3. **cadeaux multiples** (table 2, 3, 5, 6, 9 ou 10, choisie au début du chapitre ou imposée par le réglage `table`) ; 4-5. **compléments à 10 puis à 100** ;
6-8. **l'Entrepôt**, un lieu fermé façon Sokoban : on pousse les caisses sur les dalles (bouton d'action, « Annuler le coup », « Recommencer ») ; 9-11. **caisses somme et produit** (poser les deux caisses de produit 24 et de somme 10 : 6 et 4, pas 8 et 3) ; 12-13. **égalités à trous** ;
14. **la caisse de la boulangerie** : on va jusqu'à la porte de la Boulangerie de Géomé-Ville, on entre (lieu fermé en 3D `cities/boutique.js`, disposition et pièces dans `game/shop-core.js`), on passe derrière le comptoir. Le tiroir est étalé sur le comptoir : on prend billets et pièces un par un (Espace devant le casier, ou clic dessus), le plateau se remplit, puis on le rend au client. Le total posé n'est pas affiché, une monnaie fausse compte une erreur, et l'objectif affiché est de rendre avec le moins de pièces et de billets possible (sinon, une étoile de moins). On peut ressortir par la porte et revenir : le chapitre continue ; 15. le digicode du Manoir (pavé numérique) ; 16. les arrêts communs à deux lignes de bus ; 17. ranger des cotes décimales dans l'ordre croissant ; 18. la recette (proportionnalité) ; 19. l'ascenseur de la Butte (nombres relatifs).
Les objets à ramasser portent leur nombre et sont solides ; une erreur est expliquée sans donner la réponse. Étoiles : 3 sans erreur, 2 jusqu'à deux erreurs, 1 au-delà ; chaque étoile gagnée rapporte 10 XP. La progression est dans `SAVE.adv`. Les niveaux de l'Entrepôt sont décrits par un plan en texte (`game/sokoban-core.js`) et un solveur vérifie dans les tests que chacun a une solution.

Chapitres ajoutés ensuite (30 en tout) : quatre niveaux d'Entrepôt plus difficiles, où les étoiles dépendent du nombre de coups (`par` du niveau, trouvé par le solveur) ; les parts de tarte (fractions) ; clôture et goudron (périmètre et aire) ; l'heure exacte (durées) ; le pont de l'Île Tortue (des planches décimales dont la somme fait exactement 4,5 m : manche « total à atteindre », `sum`) ; les priorités de calcul ; **les trois suspects** (type `suspects` : chacun annonce par un calcul le point où il se tient, on accuse celui dont le calcul tombe ailleurs) ; **la poursuite finale** (type `chase` : le voleur crie son déplacement, on va se poster au point d'arrivée).

Puis (33 chapitres) : **la dalle « × 2 »** de l'Entrepôt (case `*` : elle double le nombre de la caisse poussée dessus) ; **le labyrinthe des priorités** (but `exit`, plan fabriqué par `makeMaze` : à chaque carrefour un calcul, le bon résultat mène plus loin, l'autre à une impasse qui compte une erreur) ; **le point mystère** (type `mystery` : des questions fermées qui coupent en deux ce qui reste possible, puis on annonce le point) ; les fractions sont maintenant des tartes dessinées (`pie: [parts colorées, parts]`) ; la poursuite est chronométrée (une étoile de moins au-delà de 2 min 30).

**Décor vivant** : flaques sous la pluie (`game/puddles.js`) ; le toit du Manoir, visible du jardin, s'efface en fondu quand on entre (`C.draw`, ce qu'une ville dessine elle-même à chaque image) ; en « Journée qui passe », les halos des lampadaires s'allument à la nuit.

**Rendu** (`render/gl.js`) : les **ombres portées** passent par une carte d'ombre, une « carte des hauteurs vue du soleil » refaite quand la ville ou le soleil change ; elles tombent sur le sol, les murs, les toits et les personnages (l'ancienne ombre plaquée au sol ne sert plus qu'au rendu encre ; rien en affichage léger). Le **vent** fait osciller les feuillages (pièces marquées `sway`, faces et contours ensemble ; coupé à l'intérieur et quand les arbres portent les décorations d'une fête, plus fort par temps d'orage). Les **vitrines** montrent une étagère garnie et le commerçant derrière son comptoir.

**Boutiques, horaires, vitesse, périmètre et aire, ascenseur** (48 chapitres en tout) :
- **Boutiques** (type `shop`) : les commerces nommés de Géomé-Ville ont une porte (`door` dans leur point d'intérêt, posée par `placeShop`). La même salle sert à tous, décorée selon le commerce. Après la boulangerie : **l'Épicerie** (prix au kilo : proportionnalité) et **la Librairie** (soldes : pourcentages), où l'on tape à la caisse le prix à encaisser. Pour en ajouter un : un genre dans `SHOP_KINDS` et `LOOK` (`cities/boutique.js`), un chapitre `shop` avec le nom du commerce (`poi`).
- Quatre autres commerces sur le même modèle : **La Poste** (tarifs des lettres à lire dans un tableau), **la Pharmacie** (mL, L, g, mg, quantités sur plusieurs jours), **le Fleuriste** (prix d'un bouquet : priorités de calcul), **la Banque** (solde négatif après un paiement, dépôt, intérêts en pourcentage, billets, change). Le pavé numérique a une touche **+ / −** quand la réponse peut être négative (`num.signed`).
- **La Tour** (type `lift`, `cities/tour.js`, `game/lift-core.js`) : on entre dans la Tour de l'Horloge, vue en coupe de l'étage −3 à l'étage 6. On monte dans la cabine, on tape l'étage où aller (monter, descendre sous zéro, étage opposé) : la cabine s'y rend pour de vrai, la caméra la suit (`S.cz`).
- **Heures et durées** (type `tasks`, `game/adventure-time.js`) : **la fiche horaire** (lire la ligne de bus 1, attente, durée du trajet), **rendez-vous à la Gare** (choisir le bon bus sur la fiche : on monte, on descend à la Gare à l'heure d'arrivée), **la correspondance** (bus puis train, deux fiches), **le chef de gare** (retards, heure réelle d'arrivée). Les fiches sont de vrais tableaux dans le dialogue (`table` sur une page de dialogue).
- **Vitesse** : **plus vite que le voleur** (type `speed` : à pied, à vélo ou en trottinette, calculer où il sera et aller s'y poster) et **l'alibi impossible** (trois trajets, un temps impossible à la vitesse annoncée).
- **Périmètre et aire** : **le jardin à clôturer** (le terrain est tracé dans la ville et sur le plan : longueur, périmètre, aire, puis achat des rouleaux de grillage et des sacs de gazon au Marché Couvert).

**Une ville qui vit** : une horloge en tête du menu (une minute de jeu toutes les 2,5 s, de 8 h à 20 h ; l'heure du scénario quand un chapitre en impose une), et dans les vraies villes un vol d'oiseaux en V, une montgolfière qui dérive avec son ombre, des papillons autour des lieux de promenade (`game/fauna.js`, `pushSky`). L'emprise des commerces va jusqu'au bord de l'auvent : on ne s'encastre plus dessous.

**Cache-cache à deux** (chapitre `duo`, 34 chapitres en tout) : le premier joueur cache lui-même le trésor sur un point, le second le retrouve avec des questions fermées.

**Petites animations** : le détective lève les bras quand il réussit et se gratte la tête sur une erreur (`emote` dans `game/world.js`) ; feu d'artifice et passants qui applaudissent à la fin d'une enquête ; empreintes dans la neige (`game/footprints.js`) ; ambiance « 🌗 Journée qui passe » (le jour, le coucher de soleil, la nuit, en cinq minutes : `cycleTheme` dans `game/themes.js`) ; l'Entrepôt est garni de rayonnages, de cartons et de bidons.

**Bilan de fin d'enquête** : à la fin de chaque ville, une page récapitule les étapes (point et étoiles) : « Le bilan », dans la bulle d'une enquête résolue.

**Mini-villes** : la grande enquête commence par deux tout petits îlots, **🌱 Le Hameau** (6 carreaux de côté, deux chemins, 3 étapes) et **🍀 Les Quatre-Chemins** (9 carreaux, quatre chemins, 4 étapes), avant Petit-Repère. Une mini-ville se déclare avec `mini: true` et `land: [a, b]` dans `gridCity` (avec `island: true`) : la terre n'occupe que ce carré, les axes s'y arrêtent et la mini-carte se cadre dessus (`C.land`, `C.view`). Ni services des passants, ni chasse de fête, ni étape de livraison : trop peu de place.

**🏠 Le Manoir** : on se repère dans une maison. Un jardin, puis six pièces vues sans toit (Entrée, Salon, Cuisine, Chambre, Bureau, Salle de bain), 1 carreau = 2 m. Les cloisons passent entre deux graduations, donc aucun point entier n'est dans un mur ; les portes font un carreau. Les meubles sont de vrais obstacles et plusieurs posent une question (aire du lit, livres de la bibliothèque, écart de température du réfrigérateur…). `C.indoor` coupe la neige et la météo à l'intérieur.

**🔺 Butte-Carrée** est la deuxième ville en hauteur : une pyramide de trois carrés emboîtés (0 m, 12 m, 24 m), six escaliers dans les quatre directions, un Observatoire où l'on entre (épreuve `observatoire`). Les deux villes partagent `world/terraces.js` (escaliers dans n'importe quel sens, parapets, maisons posées en hauteur).

**🐢 Île Tortue** est une île presque déserte : quatre chemins de sable sans voitures, cinq bâtiments dont un phare, des bois, la plage. **🏙 Mégapole** est la très grande ville : vingt-cinq carrefours, des gratte-ciel, douze véhicules et deux **parkings** (nouveau type de parcelle `parking` : places marquées au sol, voitures garées qui sont de vrais obstacles).

**Objets qui posent une question** (`ASKS` dans `world/kit.js`) : la description d'un objet dit toujours ce qu'on voit vraiment (trois vélos dessinés = « trois vélos »). Certains objets posent ensuite une question de calcul sur ce qu'ils montrent (roues des vélos, places libres du parking, boules du sapin…). On répond avec un petit **pavé numérique** ; une réponse fausse dit seulement « Trop petit » ou « Trop grand », puis donne une piste après deux erreurs, jamais la réponse. Une bonne réponse rapporte des **XP** (5 du premier coup, 3 au deuxième essai, 1 ensuite), affichés en tête du menu à côté des étoiles ; chaque type d'objet ne pose sa question qu'une fois par ville. Tous les objets sont solides, y compris ceux de la chasse de fête.

**La vie des villes** :
- **Visages et vêtements** : blanc de l'œil et pupille qui suit le regard, sourcils, nez, oreilles, bouche qui s'ouvre quand le personnage parle, joues roses des enfants ; boutons, fermeture éclair ou poches, ceinture. Un personnage à l'arrêt tourne la tête vers le détective qui s'approche.
- **Passants** variés (coiffures, lunettes, barbes, écharpes, jupes, personnes âgées avec canne, touristes, joggeurs, enfants) et animés : vrai cycle de marche (bassin, genoux, chevilles, épaules), course, respiration, pauses (téléphone, montre, étirement), conversations à deux. Les véhicules piquent du nez au freinage.
- **Animaux** : chiens de plusieurs races, pigeons qui s'envolent quand on approche, canes et canetons en file sur l'eau, mouettes au bord de la mer, chats qui font la sieste.
- **Décor** posé automatiquement dans les espaces libres (`world/decor.js`) : colonnes d'affiches, panneaux, vélos garés, bacs à fleurs, boîtes aux lettres. Les maisons des villes quadrillées sont de tailles variées, un peu tournées, plus ou moins en retrait, avec haies et affiches ; le lot `vieux` pose de petites maisons de travers autour d'une ruelle en biais.
- **Rendu** : fenêtres sur les quatre faces des bâtiments (allumées le soir, à Noël et à Halloween), encadrements de porte, bordures de trottoir, herbe nuancée et fleurie, ombre de contact au pied des bâtiments, reflets du ciel sur l'eau et écume le long des quais, arbres de quatre silhouettes et de tailles variées.
- **Tout se regarde** : arbres, sapins, lampadaires, bornes, haies, et tous les objets des fêtes (cadeaux, bonshommes de neige, citrouilles, œufs, chalets, guirlandes) ont un petit texte, souvent avec un calcul. Nouveaux objets : horloge de rue, panneau indicateur, puits, balançoire, toboggan, tonneaux et caisses.
- **Chasse de fête** (`game/hunt.js`) : pendant une fête, six objets dorés (cadeaux, citrouilles magiques, œufs) sont cachés dans chaque ville. Une ligne sous l'objectif dit combien il en reste et à combien de carreaux se trouve le plus proche, à vol d'oiseau : un « chaud ou froid » avec des distances. Les six trouvés : 5 pièces.
- **Affiches** (`game/posters.js`) : 16 affiches à lire (cirque, chat perdu, concert…), chacune avec un petit calcul exact. Une affiche peut porter un message griffonné qui sert d'indice (étape `poster` d'une enquête, affaire express « affiche »).
- **Services des passants** (`game/sidequests.js`) : dans chaque ville, des habitants marqués « ! » demandent un service facile : retrouver un chien à des coordonnées et le ramener, aller lire une affiche pour répondre à une question, donner les coordonnées d'un lieu. Récompense : des pièces.
- **Fêtes** (`game/fetes.js`, Menu → Ambiance → Fête) : **Noël, Halloween, Pâques**. « Selon la date » choisit tout seul (Noël du 1er décembre au 6 janvier, Halloween du 15 octobre au 2 novembre, Pâques autour du dimanche de Pâques). Une fête change toute la ville : son **ambiance** (soir de Noël enneigé, nuit d'Halloween orange et violette, matin de Pâques ; fenêtres allumées), sa **météo** (neige, feuilles au vent, pétales), ses **arbres** (sapins enneigés, arbres nus et roux, arbres en fleurs), toutes les **façades décorées** (guirlandes, fanions, couronnes, toiles d'araignée), des guirlandes en travers des rues, des objets dans les terrains et devant les boutiques, un passant sur trois costumé, et une **zone de fête** dans le square ou la place la plus proche du départ (indiquée par un message à l'arrivée et une icône sur la mini-carte). L'ambiance et la météo de la fête sont mises une fois, quand la fête commence ; l'élève peut ensuite en changer. S'y ajoute l'affaire express « chasse » (trois cadeaux, citrouilles ou œufs à retrouver).

Pour apprendre et rester motivé :
- **Mini-carte et brouillon** : le plan vu de dessus dans un coin (quadrillage, axes nommés « abscisses » et « ordonnées », bâtiments, repères de l'énigme, le détective, un jeton blanc fléché qui bat, avec ses projections en pointillé sur les deux axes : à l'élève de lire les graduations). Un clic (ou la touche C) l'agrandit en brouillon, en trois colonnes : les outils, le plan, et à droite l'objectif, l'indice (le même que dans la bulle) et la liste « Mes points ». Outils : **Point** (nommé A, B, C…, coordonnées affichées, projections et valeurs sur les axes), stylo, gomme, deux épaisseurs, cinq couleurs, annuler / rétablir (Ctrl+Z, Ctrl+Y), tout effacer. Les tracés restent sur la mini-carte et s'effacent à l'énigme suivante. Le brouillon ne coûte aucune étoile. Les nombres des graduations sont peints au sol dans la scène (`render/plates.js`) : on les lit aussi en vue « Dans ses pas ».
- **Trousse de géométrie** (`ui/instruments.js`) : règle, équerre, compas et rapporteur se posent sur le plan et se manipulent à la main (glisser, poignées violettes pour tourner). La règle est graduée en carreaux et n'affiche aucune mesure. On l'allonge ou on la raccourcit en tirant la poignée ↔ de son bout ; l'équerre s'agrandit en tirant celle du milieu de son grand côté (`stretch`). Les poignées restent dans le plan, même quand l'instrument en sort (`room`). Sur un petit écran, tous les instruments sont dessinés plus grands (`trousseK`). Le stylo posé près du bord de la règle ou de l'équerre trace droit ; l'équerre se cale sur la règle ou sur un trait, coulisse, et code l'angle droit de la perpendiculaire tracée. Le compas, le rapporteur et l'équerre reprennent ceux de GéoMaster : pastille d'ouverture et tracé en tenant le crayon pour le compas ; verrou, sens des nombres, double graduation et marque au bord pour le rapporteur. Pendant le geste l'instrument suit le doigt sans palier (le plan agrandi se redessine à chaque image) ; l'aimant n'agit qu'au lâcher. Le curseur dit ce qu'on tient : main sur ce qui se déplace, flèche tournante sur les poignées, stylo, croix ou gomme selon l'outil. Les outils Point, Stylo et Gomme sont à bascule : aucun outil actif, il reste la main. Avec un outil actif, un instrument ne se prend plus près de ses bords gradués (on y trace, on y pose un point) ; partout ailleurs sur lui, la main revient et on peut le déplacer. **Zoom** du plan agrandi : molette, deux doigts ou boutons − / ＋ / « Tout voir » (jusqu'à 6 fois) ; pour déplacer le plan zoomé : la main (aucun outil actif), deux doigts, ou le clic droit avec un outil actif. Le bouton **Aimant** accroche points et instruments aux points posés, aux repères de l'énigme et au quadrillage. Deux affaires express s'en servent : `angleMesure` (mesurer un angle) et `angleConstruit` (construire une demi-droite à 45° ou 135°).
- **Schémas dans les questions** : quand une question cite des points, un petit schéma les place sur un quadrillage. Pour une distance, le bouton « Indice » y trace en pointillés le triangle rectangle et la longueur de ses côtés (en affaire express, c'est compté comme un indice).
- **🧮 Calculatrice** (touche K) : + − × ÷, parenthèses, carré, racine carrée. L'enseignant peut la retirer (`calculatrice=0`).
- **Livraisons** : retrouver le bon animal parmi plusieurs qui se ressemblent (le bon est désigné par un calcul : milieu, symétrique, case de la table…) et l'apporter à son propriétaire, avec la touche Espace. Une étape de livraison dans chaque grande enquête, et des livraisons générées dans les affaires express. Un mauvais animal est refusé avec une explication, et coûte une étoile.
- **Erreurs expliquées** : quand on inspecte au mauvais endroit, le jeu dit ce qui cloche (abscisse et ordonnée inversées, bonne abscisse mais mauvaise ordonnée, déplacement à l'envers, centre de symétrie au lieu du symétrique…).
- **Compétences et grades** : chaque affaire express travaille une compétence (repérage, milieu, symétries, médiatrice, relatifs, Pythagore, translation…). Elle est maîtrisée après 3 réussites à au moins 2 ★. Le grade (Stagiaire → Grand détective) monte avec les compétences maîtrisées ; le carnet affiche la carte des compétences.
- **Météo** (Menu, « Ambiance ») : beau temps, pluie, neige, brouillard, orage avec éclairs, vent qui emporte des feuilles.
- **Garde-robe** (Menu, « Ambiance, tenue, garde-robe ») : chapeaux, manteaux, accessoires et un compagnon qui suit le détective, achetés avec les pièces 💰 (une par question de passant réussie, une par étoile en affaire express). Certains objets sont réservés à un grade.

Pour la classe : **🏫 Mode classe** (dans le Menu) agrandit la bulle pour le vidéoprojecteur et ajoute « Révéler » (le détective va à la solution, le tracé s'affiche). Dans le carnet, l'élève saisit son prénom et peut **copier ou télécharger ses résultats** (fichier CSV pour un tableur). Dans l'ambiance, l'affichage **Léger** soulage les ordinateurs lents.

Auteur : Rémy DEVODDERE

## Démarrer

```bash
npm install          # une seule fois
npm run dev          # http://localhost:5173 — on modifie src/, on recharge la page
npm run build        # dist/isomacro.html : le jeu en UN SEUL fichier, à déposer dans AtoutMath
npm test             # vérifie les imports, construit, puis joue les tests automatiques
node tests/run.mjs kart zone   # seulement ces scénarios, une fois le jeu construit (le nom donné dans tests/run.mjs)
```

`index.html` ne s'ouvre pas en double-cliquant (les modules JavaScript ont besoin d'un serveur) : passer par `npm run dev`.
Le fichier construit `dist/isomacro.html`, lui, s'ouvre partout, même hors ligne.

Pour les tests, il faut un Chromium : `npx playwright install chromium` (une fois), ou indiquer le sien avec `CHROME_PATH=/chemin/vers/chrome npm test`.

## Intégration dans AtoutMath : imposer des réglages

On peut imposer la vue, la ville, le mode… et empêcher l'élève de les changer. Par l'adresse :

```
isomacro.html?vue=2d&verrou=vue                      plan 2D, l'élève ne peut pas en sortir
isomacro.html?vue=iso&verrou=vue,ville&ville=zero    isométrique, Île Zéro uniquement
isomacro.html?mode=express&niveau=5e&intro=0         affaires express de 5e, sans écran d'accueil
isomacro.html?mode=defi&verrou=tout&classe=1         défi du jour au vidéoprojecteur, tout verrouillé
```

ou par un objet défini **avant** le script du jeu : `window.ISOMACRO_CONFIG = { vue: '2d', verrou: ['vue', 'ville'], ville: 'grid' }`.

| clé | valeurs |
|---|---|
| `vue` | `2d` (plan vu de dessus), `iso` (isométrique), `derriere` (caméra dans le dos du détective, gratuite dans ce cas) |
| `verrou` | `vue`, `ville`, `mode`, `design`, ou `tout` : les boutons correspondants disparaissent |
| `mode` | `depart` (le départ guidé ; `tuto` marche encore), `enquete`, `express`, `defi`, `aventure`, `kart` (avec `circuit` : `plage`, `montagne`, `ville`, `volcan` ou `neopolis`) |
| `ville` | `hameau`, `chemins`, `village`, `grid`, `radial`, `coastal`, `medieval`, `zero`, `rives`, `pytha`, `manoir`, `tortue`, `gradin`, `butte`, `mega`, `foire`, `college`, `plage`, `montagne`, `chateau`, `garage`, `galeries`, `zoo`, `cirque`, `parc`, `metro`, `jungle`, `usine`, `station`, et les lieux `chapiteau`, `temple` |
| `niveau` | `6e`, `5e`, `4e`, `auto` (affaires express) |
| `theme` | `jour`, `pastel`, `encre`, `soir`, `nuit`, `hiver`, `automne`, `ancien`, `noel`, `halloween`, `paques` |
| `leger`, `classe` | `1` : affichage léger, mode classe |
| `intro` | `0` : pas d'écran d'accueil « Comment veux-tu jouer ? » |
| `fete` | `noel`, `halloween`, `paques`, `aucune` : impose la fête (sinon : selon la date, ou le choix de l'élève) |
| `meteo` | `beau`, `pluie`, `neige`, `brouillard`, `orage`, `vent`, `petales` |
| `valeurs` | `1` : valeurs des cases de Pythagoria affichées (sinon, seulement le calcul sous le détective) |
| `calculatrice` | `0` : pas de calculatrice |
| `debug` | `1` : ouvre la zone de debug |
| `table` | `2`, `3`, `5`, `6`, `9` ou `10` : table imposée pour les cadeaux multiples (mode Aventure) |

Tout est lu dans `src/game/config.js`.

## Débogage

- **Zone de debug** : `?debug=1` dans l'adresse, Ctrl+Maj+D, ou cinq appuis sur le numéro de version, en bas de « Aide et touches » (pour l'appli, qui n'a pas d'adresse). Un panneau à côté du jeu : passer d'un monde à l'autre, chercher un monde ou un circuit, lire l'enquête et ses réponses, regarder chaque objet et chaque personnage en 3D, essayer le Grand Prix, se poser n'importe où sur le plan, lancer n'importe quel mode, et emporter l'enquête (ou les 69) en PDF. Voir « La zone de debug ».
- **Scénario** : `SCENARIO.md` donne toutes les étapes de toutes les villes avec leurs réponses, la liste des modèles d'affaires express et les compétences. Il est généré depuis le code par `npm run scenario` (et à chaque `npm test`). Avec `verrou=ville`, le défi du jour se joue dans la ville imposée.

## Organisation du code

Aucune bibliothèque : du JavaScript en modules (`import`/`export`), un moteur WebGL maison et un calque 2D.

```
index.html            la page (bulle, menu, dialogues, panneaux)
src/
  main.js             point d'entrée : démarrage et boucle de jeu
  styles.css
  cities/             ★ LES VILLES ET LEURS ENQUÊTES — un fichier par ville
    index.js          registre (ordre des villes)
    _modele.js        modèle commenté pour créer une ville
  game/               règles du jeu
    investigation.js  étapes, témoins, objets à regarder, passants, bouton d'action
    express-cases.js  ★ modèles d'affaires express (une énigme générée au hasard par modèle)
    express.js        affaires express et défi du jour : chrono, étoiles, niveau, export
    suspects.js       ★ les chats voleurs à attraper dans les affaires express
    objectif.js       ce qu'il y a à faire en ce moment (énoncé, indice, boutons), en données : la seule source
    bulle.js          l'interface : la phrase du moment, l'aide, le gros bouton, les nouveautés une par une ; cherche.js : « On cherche ensemble » ; regle.js : la règle
    etages.js         les étages d'un immeuble et son ascenseur
    survol.js         l'arrivée dans un très grand monde, vu d'abord en entier
    ile.js            la Clairière : jouer une suite de scènes sur l'île vide
    depart.js         ★ le départ guidé : ses treize scènes ; lecons.js : ★ les leçons, une par notion
    plan.js           le bouton Plan ; fouille.js : ★ ce qu'on ouvre dans le décor, et ce qu'il y a dedans
    reprise.js        refaire une enquête : chrono, records ; variantes.js : les calculs qui changent à chaque reprise ; suivi.js : ce qui est réussi, ce qui bloque
    reveal.js         la découverte : la caméra plonge sur ce qu'on trouve ; sight.js : un point se voit-il, et d'où le voir ?
    skills.js         ★ compétences et grades
    cosmetics.js      ★ garde-robe : objets, prix, grades requis
    delivery.js       livraisons (prendre, échanger, donner)
    config.js         réglages imposés par la page d'accueil (AtoutMath)
    questions.js      ★ questions des passants (générées au hasard)
    places.js         ★ ce que l'on voit en regardant un monument
    characters.js     ★ apparences : passants, témoins, voleurs, tenues du détective
    themes.js         ★ ambiances (jour, nuit, hiver…)
    world.js          simulation : détective, passants, véhicules, bateaux
    pov.js            vue derrière le détective (caméra en perspective qui le suit)
    hunt.js           chasse de fête (objets dorés) ; trials.js : épreuves des bâtiments où l'on entre
    posters.js        affiches à lire ; sidequests.js : services des passants ; fauna.js : animaux en liberté ; fetes.js : Noël, Halloween, Pâques
    reward.js         la vue « Dans ses pas » comme récompense : réserve de minutes gagnées avec 3 étoiles
    nav.js            grille de passage et chemins (A*)
    loader.js         chargement d'une ville
    save.js state.js audio.js coords.js
  kart/               le Grand Prix : circuits.js ★ (les circuits des deux coupes, de la poursuite et du garage), poursuite.js (le voleur qui s'enfuit), calculs.js ★ (les calculs des portes, par niveau), portes.js (où se posent les portes, leurs files), garage.js (réparer ses calculs ratés), decors.js, decors-legendes.js, decors-garage.js, decors-rail.js et decor-commun.js, et le moteur de la course
  world/              construire une ville (decor.js : décor automatique ; fetes-decor.js : décor des fêtes)
    kit.js            sols, obstacles, mobilier (PROP), objets à regarder
    grid-city.js      générateur de ville quadrillée (îlots, trottoirs, canal, ponts)
    landmarks.js      monuments (musée, gare, mairie, phare…)
    lieu.js           ★ un LIEU (site sans rues ou intérieur fermé), posé à la main : makeLieu et sa trousse L
    immeuble.js       l'extérieur d'un immeuble à étages : façades, rue, socle ; cabine.js : la cabine meublée et ses portes
    lieu-fx.js        petites animations des manipulations (jaillissement, flammes, objets à ramasser…)
    paths.js transpose.js
  geom/               formes 3D : primitives, bâtiments, mobilier, carrosseries
  render/             WebGL (gl.js), ombres, personnages et véhicules, calque 2D
  ui/                 la bulle (guide.js), le menu, l'accueil et le carnet (hud.js), dialogues, panneau Design, commandes, mini-carte et brouillon (draft.js), calculatrice (calc.js)
  debug/              la zone de debug : zone.js (le panneau), enquete.js, galerie.js, plan.js, prix.js, jouer.js (ses onglets), objets.js, catalogue.js et vues3d.js (ce que montre la galerie), recherche.js, tableau.js (le tableau de test), seance.js (les photos des mondes)
  pdf/                écrire un PDF : pdf.js (le fichier), livret.js (la mise en page), police.js (Inter, fabriquée par tools/police.py)
tools/                serveur de dev, construction, générateur d'imports
tests/                tests automatiques (Playwright)
```

Les fichiers marqués ★ sont ceux qu'on modifie le plus souvent : ce sont surtout des données.

### Conventions

- **Unités** : 1 unité = 1 carreau = 100 m. La carte va de 0 à 18 en x et en y ; z est la hauteur (sol = 0, eau = −0,52).
- **Repère maths** : les coordonnées des énigmes sont celles du monde, sauf si la ville décale l'origine (`C.math = { ox, oy }`, voir `ile-zero.js`).
- **Rues** : chaussée de ±0,50 autour de l'axe de la rue, trottoir jusqu'à 0,76. Rien ne doit être construit sur une chaussée ni un trottoir.
- **Obstacles** : tout objet solide déclare son emprise au sol (`colRect`, `colCirc` dans `world/kit.js`) ; la navigation et les collisions s'en servent. Les fonctions `PROP.*` et `placeShop`/`placeHouse`/`placeLM` le font déjà.
- **Imports** : on ne les écrit pas à la main. Après avoir ajouté ou déplacé une fonction exportée, lancer `npm run imports` : chaque module reçoit les imports dont il a besoin. `npm run check` signale un nom inconnu ou exporté deux fois.
- Le code et les commentaires sont en français.

## Ajouter du contenu

**Une ville** : copier `src/cities/_modele.js` (tout y est commenté), le remplir, l'ajouter à `CITIES` dans `src/cities/index.js`, puis `npm test`. Le test vérifie que chaque étape est atteignable à pied et se résout.

**Une étape d'enquête** : ajouter un objet dans `quest.steps` de la ville — `at` (le point à trouver), `clue`, `hint`, `found`, et si besoin `who` (témoin), `quiz`, `proof` (tracé de la solution). Voir le modèle.

**Une question de passant** : ajouter une fonction à `QGEN` dans `game/questions.js`. Elle tire des nombres au hasard et renvoie `mkQ(énoncé, bonneRéponse, [mauvaisesRéponses…], explication, unité)`.

**Un objet à regarder** : `addLook(C, 'clé', x, y, rayon)` dans la construction de la ville ; les textes sont dans `LOOK_TXT` (`world/kit.js`) et `POI_DESC` (`game/places.js`) pour les monuments.

**Un modèle d'affaire express** : ajouter un objet à `TEMPLATES` dans `game/express-cases.js` (le haut du fichier décrit tout). Il tire ses nombres avec le hasard du contexte `X` (jamais `Math.random`, sinon le défi du jour ne serait plus le même pour tous), choisit la cachette dans `X.K` (points praticables et atteignables) et fournit `check()`, qui vérifie la réponse indépendamment du texte : `npm test` génère des centaines d'affaires par ville et refuse toute réponse fausse ou cachette inaccessible.

**Un suspect** : une ligne dans `SUSPECTS` (`game/suspects.js`).

**Une énigme de table** (Pythagoria) : un modèle avec `table: true` dans `express-cases.js`. Il peut donner plusieurs bonnes cases (`targets`) et le nombre à trouver (`need`).

**Une compétence** : une ligne dans `SKILLS` (`game/skills.js`) qui liste les modèles d'affaires qui la travaillent. **Un objet de garde-robe** : une ligne dans `ITEMS` (`game/cosmetics.js`) : emplacement, prix, grade éventuel, champs d'apparence.

**Une erreur expliquée** : dans un modèle d'affaire, `diagnose(p)` reçoit le point inspecté et renvoie une explication si c'est une erreur typique (sinon `null` : le jeu compare alors abscisse et ordonnée).

**Une ambiance** : un objet de plus dans `THEMES` (`game/themes.js`). **Une tenue** : dans `OUTFITS` (`game/characters.js`).

## Comment ça marche, en bref

- **Rendu** (`render/gl.js`) : toute la ville fixe est un seul maillage construit au chargement ; personnages et véhicules sont redessinés à chaque image à partir de maillages partagés. Un tampon de profondeur gère les recouvrements (pas de tri à la main), puis viennent les ombres, l'eau animée (shader), les contours et les vitres translucides.
- **Ambiances** : couleurs, neige, automne, nuit (fenêtres et phares allumés) et sépia sont calculées dans le shader à partir de la nature de chaque face (chaussée, trottoir, vitre…).
- **Navigation** (`game/nav.js`) : une grille de 144 × 144 cases marque les zones praticables ; traverser une chaussée hors passage piéton coûte cher, donc les passants et le détective en clic-pour-aller empruntent les passages.
- **Circulation** (`game/world.js`) : conduite à droite, arrêt devant les piétons, priorité au plus proche aux croisements. Les personnes ne se traversent pas et sont repoussées hors des véhicules.
- **Vue derrière le détective** (`game/pov.js`, touche V ou bouton « Dans ses pas », réserve dans `game/reward.js`) : caméra en perspective placée dans le dos du détective ; ↑ ↓ avancent et reculent, ← → tournent, glisser oriente la vue, la molette règle la distance. Devant un bâtiment, la caméra se rapproche puis monte au-dessus du détective, sans jamais entrer dans le mur (vérifié par `tests/scenarios/pov.js`).
- **Affaires express** (`game/express.js`) : l'objectif de temps dépend du trajet réel jusqu'à la cachette ; 3 ★ sans erreur ni indice dans le temps, 2 ★ avec une seule erreur ou jusqu'au double du temps. En niveau automatique, trois affaires à 3 ★ font monter d'un niveau, deux à 1 ★ font redescendre.
- **Sauvegarde** : `localStorage` (progression, étoiles, pièces, questions déjà posées, design choisi, affaires express, suspects, défis du jour, journal des résultats).

## Débogage

Dans la console du navigateur, `IsoMacro` donne accès à l'état (`IsoMacro.W`, `IsoMacro.S`), à `loadCity('radial')`, `walkTo(x, y)`, etc.

## Nouvelles villes (v19)

| id | Ville | Décors propres | Enquête |
|---|---|---|---|
| `foire` | La Fête foraine | Grande Roue et manège animés (`C.anim`), chapiteau | prix, durées, pourcentages, aire, heures |
| `college` | Le Collège Thalès | collège, gymnase, terrain de sport | débit, moyenne, horaires, fractions, prix |
| `plage` | Sable-d'Or (île de sable) | parasols, paillote, poste de secours | marée, monnaie, écart de températures, vitesse, volume |
| `montagne` | Col-des-Cimes | chalets, pics enneigés, patinoire, téléphérique animé | vitesse, nombres relatifs, durées, fractions, périmètre |
| `chateau` | Château-Fort | donjon, tours rondes, remparts, écuries, forge, lice | fractions, masses, côté d'un carré, durées |
| `garage` | Le Grand Garage | ateliers, station-service, lavage, casse | consommation, réductions, tours de roue, vitesse |
| `galeries` | Les Galeries Fibonacci | Grande Galerie sous verrière, douze magasins | fractions d'une somme, monnaie, soldes, lots |
| `zoo` | Le Zoo de Géomé | enclos où les animaux tournent, volière, banquise | rations, tailles, durées, fractions, périmètre |
| `cirque` | Le Cirque Pythagore | chapiteau, piste aux chevaux, trapèze, canon, roulottes | division, cadence, partage de 360°, prix unitaire |
| `parc` | Géoland | Grand Huit, tour de chute, bateau pirate, tasses, Grande Roue | conversions, vitesse, files d'attente, pourcentages |
| `metro` | Le Métro (sous terre) | stations, guichets, piliers, rames, tunnels | fréquences, durées, tickets, nombres relatifs, vitesse |
| `jungle` | La Jungle des Nombres | temple, cascades, totems, palmeraies, bêtes, tunnel | échelle, débit, division, priorités |
| `usine` | L'Usine à Maths | ateliers, tapis roulants, grues, robot, cuves, silos | cadence, lots, pourcentages, engrenages |
| `station` | La Station Kepler (ciel noir) | modules, coupoles, panneaux, antennes, fusée, satellites | orbites, division, compte à rebours, fractions |

Chaque enquête a sept étapes, dont une livraison. Les repères sont dans `world/landmarks.js`, les personnages dans `LOOKS` (`game/characters.js`).
Trois chapitres d'aventure se jouent à la Fête foraine (`game/adventure-foire.js`) : `tickets`, `crepes`, `chapiteau`.

## Passer une porte (aventure)

`passDoor(load, { door, face })` dans `game/door.js` (état `PASS`) : le battant pivote, le détective avance, un rond noir (`#iris`) se referme sur lui,
le lieu est chargé, puis le rond se rouvre et la consigne s'affiche. `placeShop` renvoie `face` (orientation de la devanture), recopiée dans le POI.
Sans animation si le système demande de réduire les animations, ou si `PASS.instant` est vrai (tests).

## Visite libre des magasins (`game/visit.js`)

En Grande enquête, devant la porte d'un commerce nommé d'une ville quadrillée (POI avec `door` et `theme`), l'action devient « Entrer ».
La salle est celle de l'aventure (`cities/boutique.js`), décorée selon le type (`SHOP_PLACE.kind`, quinze types dans `LOOK`), avec l'enseigne dans `SHOP_PLACE.name`.
Le type vient de l'enseigne (`BY_NAME`) ou, à défaut, du thème de la devanture. Au comptoir : un achat tiré au sort dans `CATALOG`
(prix à payer, puis monnaie rendue ; du change à la banque). Le premier achat réussi de chaque magasin rapporte une pièce (`prog(ville).shops`).
On ressort devant la porte ; changer de mode fait d'abord ressortir (`leaveVisit`). Les personnes à qui parler et l'objectif de l'enquête passent avant la porte.
Test : `tests/scenarios/magasins.js`.

## Ce qui bouge (`world/rides.js`)

Manèges, attractions, machines et animaux sont des pièces animées (`C.anim`) posées sur un repère fixe : `animWheel`, `animCarousel`, `animPirateShip`,
`animDropTower`, `animCups`, `animCoaster`, `animTrapeze`, `animConveyor`, `animCrane`, `animRobot`, `animDish`, `animOrbit`,
et `animAnimals(C, poi, espèce, n, options)` (lion, tigre, éléphant, girafe, singe, manchot, cheval, crocodile, perroquet).

## Collines, tunnels, palmeraies (`world/grid-city.js`)

Terrains `hill H` / `hill V` : une crête traverse l'îlot. Deux crêtes voisines de même sens se rejoignent par-dessus la rue (`linkHills`) : c'est un tunnel,
sans rien au sol (chaussée et trottoirs libres, mobilier écarté par `C.keepClear`). Couleurs : `pal.hill`, `pal.hillTop`, `pal.tunnel` ; `pal.bare` = sans verdure.
Terrain `palms` : palmeraie. `C.bg` (lieu `indoor`) impose la couleur du fond (espace, souterrain).

## Témoins et figurants

- Le témoin d'une étape attend au coin de son carrefour ; s'il s'agit du coin caché par un immeuble sous l'angle de départ, il passe au coin d'en face (`game/loader.js`).
- Le détective le rejoint avant de lui parler (`reachWitness` / `tickMeet`, `game/investigation.js`) ; le témoin de l'étape en cours lui fait signe.
- `game/extras.js` : des figurants aux carrefours (un par carrefour à témoin, quelques autres ailleurs), dans les villes d'au moins 12 carrefours. Ils ne révèlent rien de l'enquête.

## Épreuves chronométrées (`game/chrono.js`)

Une étape de chapitre « tasks » peut porter `chrono: { seconds, goal, make(k) → { text, answer, hint } }` : compte à rebours sur l'horloge réelle,
les questions s'enchaînent toutes seules. Objectif atteint : trois étoiles. Chapitres : `cadence` (Usine), `lianes` (Jungle), `decollage` (Station).

## Véhicules (`vehicleSpec`, `render/actors.js`)

Types : `car`, `taxi`, `police`, `sport`, `van`, `icecream`, `ambulance`, `bus`, `truck`, `firetruck`, `metro`, `bike`, `scooter`.

## La zone de debug (`src/debug/`, v80)

Un panneau pour l'enseignant et les essais, **à côté** du jeu et jamais dessus. Tout le jeu tient dans `#jeu` (`index.html`) : quand la zone s'ouvre, ce cadre se serre (`body.zone-cote`, ou `body.zone-barre` sous 900 px de large, où la zone n'est qu'une barre en bas, que l'on déplie).
Pour connaître la taille du jeu, le code demande `ecranL()` et `ecranH()` (`core/dom.js`), et les styles `var(--jw)` et `var(--jh)` : jamais `innerWidth`, `100vw` ni `100dvh`.

- **Sa taille** : « Normale », « Grande » (62 % de la fenêtre) ou « Tout l'écran » ; on peut aussi tirer son bord gauche. Elle laisse toujours 360 px au jeu. Ses styles suivent sa largeur, et non celle de la fenêtre (`@container`).
- **En haut, le monde** : précédent, suivant (aussi Page préc. et Page suiv.), et son nom, qui ouvre la recherche (`recherche.js`) : par nom, titre, numéro, niveau, notion, étape ou objet. Les objets s'indexent peu à peu, un monde à la fois. Après les mondes viennent les cinq circuits du Grand Prix : `escales()` (`outils.js`) donne la liste complète, `'circuit:plage'` désigne un circuit.
- **Enquête** (`enquete.js`) : chaque étape avec son énoncé, sa réponse, son aide, ce qu'on y découvre, sa question ; « Jouer l'étape », « Aller au point », « Valider », et les leçons qu'elle demande. « Montrer les réponses » les cache d'un coup.
- **Objets 3D** (`galerie.js`) : une vignette par chose, et celle que l'on choisit en grand, qui tourne au doigt, avec ses textes, ses questions et leurs réponses. « Ce monde » (`objets.js`) : ce qui est dans le monde chargé, rangé par sorte (manipulations, personnages, animaux, passants, lieux, à regarder, traces au sol, à fouiller, affiches, magasins, véhicules…) ; choisir une vignette y mène aussi le détective. « Tout le jeu » (`catalogue.js`) : les personnages, tenues, animaux, chats voleurs, bolides, véhicules, objets de rue, mobilier, meubles et trophées ; un nouveau personnage ou un nouvel objet y apparaît de lui-même.
- **Isoler un objet du décor** (`vues3d.js`, `modeleObjet`) : le décor est une suite de morceaux qui ne disent pas à quel objet ils sont. On part du morceau posé au point de l'objet, on ajoute ceux qui le touchent, sauf ceux qui portent le point d'un autre objet. Un objet qui apparaît mal dans la galerie est donc souvent mal repéré (`mark` d'une manipulation, point d'un lieu).
- **Grand Prix** (`prix.js`) : chaque circuit avec « Partir », « Dernier tour » (au garage, « Erreur ») et « Arrivée », et des calculs tirés comme aux portes de la course. Pendant une course, cet onglet prend la place de ceux qui parlent du monde.
- **Plan** (`plan.js`) : un clic pose le détective ; les étapes portent leur numéro. Dessous, les étages, la caméra, « traverser les murs ».
- **Jouer** et **Réglages** (`jouer.js`) : tous les modes, un modèle d'affaire, un chapitre, une leçon, le tableau de test ; l'ambiance, la vue de l'élève, les gains.
- Un onglet est une fonction qui remplit le panneau ; `ZONE.rendre()` le redessine, et il l'est tout seul quand le monde, l'étage ou l'étape change. Une action qui montre quelque chose dans le jeu finit par `ZONE.montrerJeu()` : sur un petit écran, elle replie la zone.
- **La fiche d'une enquête** (`game/fiche.js`, `ficheDe(ville)`) : la seule source de l'onglet Enquête, du texte copié et des PDF.

## Les PDF (`src/pdf/`, v79)

Le jeu les fabrique lui-même, sans serveur ni bibliothèque : « PDF de cette enquête » (l'histoire, puis les réponses avec le plan numéroté) ou « Livret PDF : tous les mondes » (couverture, sommaire, les 69 enquêtes, les réponses en annexe). `npm run livret -- fichier.pdf [monde…]` demande la même chose au jeu, sans l'ouvrir à la main.

- `pdf.js` écrit le fichier (texte, aplats, images, liens, sommaire) ; `livret.js` met en page, par blocs qui savent leur hauteur. Un signe nouveau dans les textes s'ajoute à `SIGNES` (`tools/police.py`) ; le test `zone.js` le réclame.
- `debug/seance.js` passe dans les mondes, prend la photo et le plan (de jour, sans fête), puis revient exactement où l'on était. Pendant ce temps, `S.photo` arrête le jeu.
- `core/fichiers.js` donne le fichier : par l'appli Android (`IsoApp.save`, qui demande où l'enregistrer), par la plateforme dans un artefact Claude, sinon par un lien.

## Compléments (v22)

- **Boutiques** : `placeShop` inscrit chaque boutique dans `C.shops` (porte, façade, thème). On entre donc dans toutes les boutiques de toutes les villes,
  nommées ou non ; l'enseigne est le lieu nommé à cette adresse, sinon le nom du type (`visitShops`, `game/visit.js`).
- **Trajet en bus** (`TASK_API.ride`, `game/adventure.js`) : le bus roule de l'arrêt au terminus, le détective à bord, la caméra suit ; `api.next()` attend l'arrivée.
- **La Tour** : les paliers sont praticables à l'étage où la cabine est arrêtée (`C.zAt`, `C.blocked` dynamiques) ; la porte de chaque palier (`LIFT.stairs`) ramène dehors.
  Le hall n'est relié à la cabine qu'au niveau 0 ; revenu en cours de chapitre, on se retrouve dans la cabine.
- **Circulation** : un véhicule s'arrête pour le détective même s'il est hors chaussée, dès qu'il va le toucher (`game/world.js`).
- **Figurants** : aussi dans les grands lieux couverts (Métro, Station).

## Compléments (v23)

- **Graduations au sol** (`render/overlay.js`) : chaque nombre est peint sur une plaque posée contre l'axe, côté ville, dans le plan du sol
  (transformation affine du sol vers l'écran) ; rouge pour les abscisses, bleu pour les ordonnées, « O » à l'origine. Les plaques s'élargissent pour « 12 » ou « −3 » :
  le même affichage sert aux villes dont l'origine est au centre (`C.math`, ex. Île Zéro).
- **Petit plan** (`ui/draft.js`) : axes épais, flèches et une graduation sur trois, redessinés à la taille de la miniature.
- **Animaux** (`world/rides.js`) : quadrupèdes articulés (pattes en diagonale, tête qui hoche, corps qui se soulève), allure irrégulière ; manchot qui se dandine,
  crocodile qui ondule, singe qui bondit, perroquet qui bat des ailes.
- **Véhicules** : vélo redessiné (cadre, guidon, cycliste casqué), `trottinette`, scooter à part. Le bandeau du camion ne partage plus de face avec la caisse (scintillement).
- **Ombres** (`render/gl.js`) : marge plus grande sur les faces rasantes, faces tournées à l'opposé du soleil d'un seul ton (plus de zébrures sur les feuillages ronds).
- **Oiseaux** : ce qui vole est testé à l'écran à sa hauteur réelle (`onAir`), plus par son ombre au sol.

## Les lieux (v24) : des sites sans rues et des intérieurs, pleins de choses à actionner

Un **lieu** n'est pas une ville : ni rues, ni voitures, ni îlots. C'est un **site en plein air** (allées, clôtures, rivière, sentiers) ou un **intérieur fermé**
vu sans plafond, dessiné comme le vrai lieu. Cinq lieux sont refaits ainsi :

| lieu | identifiant | forme | repère |
|---|---|---|---|
| 🎪 Le campement du cirque | `cirque` | site : chapiteau au milieu du pré, 7 roulottes en demi-cercle, ménagerie, canon, caisse | origine devant le chapiteau, 1 carreau = 10 m, de −7 à 7 |
| 🤹 Sous le chapiteau | `chapiteau` | salle ronde : piste, gradins, mâts, fil, coulisses | origine au centre de la piste, 1 carreau = 2 m |
| 🌴 La jungle | `jungle` | site : rivière, pont de lianes, gué, sentiers, temple, cabane | origine au cœur de la forêt, 1 carreau = 50 m, de −8 à 8 |
| 🛕 Le temple perdu | `temple` | salle : dallage de 25 dalles numérotées, alcôves, sanctuaire | origine dans le coin, 1 carreau = 2 m, de 0 à 12 |
| 🛍️ La galerie marchande | `galeries` | intérieur : deux allées en croix, fontaine, 4 boutiques ouvertes, escalators | origine à la fontaine, 1 carreau = 5 m, de −7 à 7 |

- **Construire un lieu** (`world/lieu.js`) : `const { C, L } = makeLieu(id, { half, origin: 'centre' | 'coin', salle, ground, bg, shape, walkers })`.
  Tout se donne **dans le repère de l'énigme** (les coordonnées que lit l'élève), avec la trousse `L` : sols peints (`rect`, `disc`, `ring`, `path`),
  eau (`pond`, `river`, traversée par `bridge` ou `ford`), volumes (`box`, `cyl`, `cone`, `dome`, `rod`, `put`), monuments (`lm`), mobilier (`prop`),
  murs coupés à mi-hauteur (`wall`, `arcWall`), clôtures (`fence`), grilles (`gate`), semis d'arbres (`scatter`), objets à regarder (`look`),
  repères (`poi`), figurants qui ont leur phrase (`cast`), animaux (`animals`), pièces animées (`anim`), passages (`passage`).
  L'origine au centre donne des **nombres relatifs** ; les plaques peintes au sol suivent, et ne s'écrivent pas sur un bâtiment qui couvre l'axe.
  Le plan (mini-carte, brouillon) montre l'eau, les ponts, les allées et le contour du lieu (`C.planAt`).
- **Manipulations** (`game/gadgets.js`, `L.gadget`) : tout objet à pastille orange s'actionne avec le bouton d'action (ou d'un clic sur l'objet ou sa pastille). On peut l'aborder de n'importe quel côté : le détective va de lui-même se placer au bon endroit (`useGadget`).
  La première fois, on lit ce que c'est ; s'il pose une question (`ask`), il faut y répondre au pavé numérique pour qu'il se déclenche (XP : 5, 3 ou 1).
  Sortes : animation (`dur`), interrupteur (`toggle`), **trajet** (`ride` : le détective est emmené — canon, trapèze, tyrolienne, pirogue, escalator, trampoline…),
  objets à ramasser (`item`, `group`), **grille** qu'elle ouvre (`gate`), **dalles à énigmes** (`plate`, `C.puzzles` : on marche sur la dalle qui répond à la règle).
  Ligne « 🖐 À essayer ici : n/N » sous l'objectif ; tout essayé : 3 pièces. L'état est dans `prog(ville).gad`. Les animations sont dans `world/lieu-fx.js`.
- **Passages** (`L.passage`) : une porte mène d'un lieu à un autre (du campement au chapiteau, de la jungle au temple), avec la transition des portes ;
  elle s'ouvre quand le lieu d'arrivée est débloqué (enquête précédente finie).
- **Debug** : le sélecteur « Aller tout de suite à… » liste aussi les manipulations du lieu. `SCENARIO.md` donne chaque manipulation avec sa question et sa réponse.
- **Tests** : `tests/scenarios/lieux.js` actionne chaque manipulation (atteinte à pied, clic sur l'objet, abordée de tous les côtés, question, trajet qui finit sur une case libre, objets, dalles, pièces, passages).
- Les autres mondes déjà en jeu (zoo, parc, foire, plage, montagne, château, métro, usine, collège…) sont encore des villes quadrillées : ils restent à refaire sur ce modèle.

## Compléments (v25)

- **Nombres des axes peints dans la scène** (`render/plates.js`) : chaque plaque est un petit maillage (liseré, fond, chiffres tracés au trait), posé au sol
  et tourné d'un quart de tour pour se lire de gauche à droite. Un personnage, un objet ou un bâtiment qui se tient dessus la cache, les ombres tombent dessus,
  et on la lit en vue « Dans ses pas ». Les nombres des dalles du temple (`C.floorText`) passent par le même chemin. Une petite graduation coupe chaque axe à chaque point entier.
- **Plus de faces qui clignotent** : deux faces de couleurs différentes ne doivent jamais être dans le même plan au même endroit.
  Les sols peints d'un lieu prennent tout seuls un niveau de plus que ceux qu'ils recouvrent (`zOf`, `world/lieu.js` : quatre niveaux de 1,6 mm) ;
  gradins, banquettes de piste et murs ronds sont faits de morceaux d'anneau jointifs (`makeArcBlockPart`, `L.arcBlock`) au lieu de boîtes tournées qui se chevauchaient ;
  une porte qui coulisse dans un mur est un peu plus étroite et plus basse que lui.
- `tools/coplanar.mjs` (lancé par `npm test`, ou `npm run coplanar`) cherche dans toutes les villes les dessus coplanaires de couleurs différentes qui se recouvrent.
  Il en a trouvé trois anciens, corrigés : les taches claires et sombres des pelouses (toutes les villes quadrillées), le rond central du terrain de sport, l'escalier du temple.
- **Animaux et décor** (`world/rides.js`, `animAnimals`) : `round: true` fait suivre un cercle exact (une piste où rien n'est frôlé), `jump: [angle, hauteur, demi-largeur]`
  fait sauter la bête à cet endroit : sous le chapiteau, les chevaux sautent à travers le cerceau au lieu de le traverser, et la boule d'équilibre est à l'intérieur de leur cercle.
  Chaque animal a son ombre au sol (une tache sombre qui le suit, plus petite pendant un saut ; sous l'oiseau pour ceux qui volent).
- **Ombres adoucies** (`render/gl.js`) : chaque point lit seize cases de la carte d'ombre (la moyenne d'un carré de trois cases qui glisse) :
  le bord d'une ombre est un dégradé, sans escalier ni pointillé sous un fil ou un objet fin.
- **Plaques des axes** (suite) : liseré, fond et chiffres sont dans un seul plan et dessinés avec les faces translucides, dans l'ordre (sans écriture de profondeur) :
  plus de clignotement en vue rapprochée. La plaque se pose juste après la graduation, à côté de l'axe, jamais dessus (son écart suit le quart de tour qu'elle a pris).
- **Pastilles orange** : elles n'apparaissent qu'à moins de 2,6 carreaux de l'objet (`MARK_R`, `game/gadgets.js`) ; toutes visibles quand la zone de debug est ouverte.

## Balises lumineuses (v27)

Comme les repères de la carte dans « Breath of the Wild » : une fois son calcul fait au brouillon, l'élève choisit l'outil **Balise** et touche un point du plan.
Une colonne de lumière s'élève alors à cet endroit dans la ville, visible de loin et en vue « Dans ses pas », avec son numéro au pied. Il n'a plus qu'à s'y rendre.
- **Trois balises au plus** (`BEACON_MAX`, `ui/draft.js`), une couleur chacune (ambre, cyan, magenta). Toucher une balise posée la reprend ; la gomme et Annuler marchent aussi.
- La balise se pose pile sur le point entier tout proche ; ses coordonnées s'affichent dans la colonne de droite du brouillon, sous « Mes points ».
- C'est un point du brouillon comme un autre (`{ pt, beacon }` dans `DRAFT.strokes`) : elle ne coûte aucune étoile, reste sur la mini-carte, et s'efface à l'énigme suivante.
- Dessin : `pushBeacons` (`render/actors.js`), une colonne carrée translucide, un cœur plus vif, un anneau qui bat au sol.

## La quête du Totem, les pièges et les épreuves des lieux (v28)

**Le sanctuaire du Totem** (`cities/totem.js`, après le temple perdu, par un passage au fond du temple) : une quête façon Indiana Jones, cinq épreuves en spirale.
Le sol piégé (seules tiennent les dalles multiples de 3), le couloir des flèches (quatre rangées qui tirent en cadence), la boule de pierre (il faut courir),
la balance des idoles (3 idoles + 2 kg = 17 kg), le socle du Totem (3,6 kg en sacs de 400 g). C'est un lieu « mini » : ni passants, ni services, ni livraison.

- **Pièges** (`game/hazards.js`, outils de `world/lieu.js`) : `L.trapFloor({ cells, ok, msg })`, `L.arrows(x0, y, x1, { period, phase })`, `L.boulder({ from, to, r, speed, zone, safe, perch })`,
  `L.guard(x0, y0, x1, y1, off, msg)` (zone mortelle tant que `off()` est faux), `L.checkpoint(x, y, r)`. Un piège ne ferme rien dans la grille de déplacement :
  il dit seulement s'il touche le détective (`hit`). Touché, le détective tombe et repart du dernier point de reprise ; `prog(id).traps` compte les chutes.
- **Réglage à choisir** (`choose` d'une manipulation) : le canon du cirque se règle. La poudre du jour fixe la durée du vol, l'élève choisit la vitesse qui fait 30 m ;
  trop lent ou trop fort, il manque le filet (et le calcul s'affiche). `ride.pose` donne la posture du trajet (`hang` : suspendu au trapèze, à la tyrolienne, à la liane ; `fly` : en boulet de canon),
  et la caméra accompagne en hauteur le détective emmené dans les airs.
- **Course d'orientation** (`game/course.js`, `L.course(x, y, nom)`) : le moniteur donne trois balises, chacune par deux calculs (abscisse, ordonnée ; avec des relatifs si le repère est centré).
  L'élève calcule, pose s'il veut ses balises lumineuses, court ; chrono, étoiles, record (`prog(id).course`), 2 💰 la première fois. Les points changent à chaque course.
- **Poursuite** (`game/chase.js`, `L.chase(x, y, nom, { count, boast })`) : un chat chapardeur annonce son trajet (« j'ajoute 3 à mon abscisse, puis je retire 5 à mon ordonnée… »).
  On l'attend avec une balise lumineuse au point d'arrivée : s'il arrive dessus, il est pris (3 💰 la première fois) ; sinon il repart avec un nouveau trajet.
- **Gens du lieu** (`crowd` de `makeLieu`, `crowdLook` dans `game/characters.js`) : les promeneurs portent des tenues du lieu (forains, clowns, exploratrices, clients…) au lieu des passants de ville.
- **Ergonomie** : dans un lieu, les noms n'apparaissent qu'à moins de 4,5 carreaux (`LABEL_R`) ; une balise hors de l'écran est signalée par une flèche au bord, avec sa distance en carreaux ;
  le carnet s'ouvre sur le **carnet du lieu** (ce qu'on a essayé porte son nom, le reste est « ??? » ; un clic sur la ligne « À essayer ici » l'ouvre).
- **Souvenirs** (`game/cosmetics.js`, objets `lieu`) : tout essayer dans un lieu offre un objet à porter (nez de clown, haut-de-forme, chapeau d'exploratrice, torche, sac des Galeries, couronne du Totem).
- **Ambiance** (`game/ambiance.js`) : sciure soulevée par les pas (`dust`), éclaboussures dans un gué, feuilles qui tombent (`leaves`), lueur des flammes (`L.glow`, posée par `fxFlames`),
  faisceaux des projecteurs sous le chapiteau (cônes penchés, `M4.lean`).
- **Tests** (`tests/scenarios/lieux.js`) : chemin de bonnes dalles, chute et reprise, flèches (touché sur la ligne, pas à côté), boule (rattrape qui marche, pas qui court), passages gardés,
  réglages du canon (un seul bon, tous ramènent sur une case libre), course (points libres et calculs exacts), poursuite (trajet libre, prise avec balise, fuite sans).

## Zoo, plage, château : trois sites de plus (v29)

`cities/zoo.js`, `cities/plage.js` et `cities/chateau.js` ne sont plus des villes quadrillées mais des lieux (`makeLieu`), avec les mêmes identifiants (les sauvegardes restent valables).
- **Le zoo** (origine dans le coin, 1 carreau = 20 m) : quatre enclos clôturés, la volière, le petit train qui fait le tour de la place (on monte dans le premier wagon), le mirador des lions.
- **La plage** (origine dans le coin, 1 carreau = 10 m) : la mer au-delà de l'ordonnée 11,5, le ponton et son plongeoir, le pédalo, le phare dont le faisceau tourne, le château de sable, le cerf-volant.
- **Le château** (origine au puits, relatifs) : douves, pont, muraille et tours, donjon où l'on monte, chemin de ronde, catapulte réglable (`choose` sans trajet), salle du trésor fermée par une herse.
- Chacun a ses gens (`crowd`), sa course d'orientation, son chapardeur à poursuivre et son souvenir. Un chapardeur part toujours d'un point entier (vérifié par `tests/scenarios/lieux.js`).

## Le sanctuaire revu, casse-tête (v30)

- **Le sanctuaire du Totem** n'utilise plus de coordonnées : ni axes ni quadrillage (`showAxes: false`, `showGrid: false`, `coords: false` dans `makeLieu`), une rune dorée marque la fin de chaque épreuve
  et l'étape se valide dès qu'on y arrive (`autoSteps`, `tickAutoSteps` dans `game/investigation.js`) : l'objectif ne reste plus en retard sur le joueur.
- **Sol piégé** : une bonne dalle s'illumine sous le pied et reste allumée (le chemin trouvé se voit), une mauvaise se brise en quatre morceaux qui tombent, son nombre s'efface.
- **Scènes de pièges** (`SCENES`, `game/hazards.js`, champ `fx` du piège) : `fall` (chute dans la poussière), `arrow` (projeté en arrière, sur le dos, des étoiles), `crush` (aplati par la boule), `burn`.
  Le personnage sait basculer (`tilt`) et s'aplatir (`squash`) dans `pushPerson`.
- **La boule** remplit le couloir (`band`) : courir ne suffit plus, le bout est fermé par une grille. Seul abri, le renfoncement ; la boule finit dans la fosse (`boulder` rend `{ rolling, done }`).
- **Engrenages** (8 et 24 dents, deux questions à la suite : `ask` accepte un tableau) : la manivelle lève la grille ; `lock()` empêche d'actionner une manipulation tant que la boule roule.
- **Balance** : deux questions (on retire 2 kg de chaque plateau, puis on partage en 3), des étiquettes sur les plateaux, une porte de pierre qui descend.
- **Cadran du coffre** : un cadran gradué peint au sol, une flèche qui tourne ; sens direct (inverse des aiguilles d'une montre) et sens indirect, 70 − 30 + 80 = 120.
  Ouvrir le coffre fait sortir le Totem et ouvre la sortie secrète. Les grilles (`C.gates`) sont de vraies portes : les tests d'enquête les ouvrent d'abord.
- **Casse-tête** (option `game` d'une manipulation) : tours de Hanoï (`{ kind: 'hanoi', n }`) et récipients à transvaser (`{ kind: 'jugs', a, b, goal }`), joués sur une table dans le décor — voir « Les casse-tête sur la table ».

## Tous les lieux de la sélection (v31, v32)

Les quarante-deux lieux choisis sont maintenant de vrais lieux (`makeLieu`), sans rues ni voitures : sites (parc, station de ski, camping, stade, aéroport, gare, île au trésor, désert,
base lunaire, marché, jardin à la française, ruines romaines, Far West, volcan, vignoble, minigolf, chantier, dépôt de bus, fête foraine, usine) et intérieurs (métro, collège, musée,
bibliothèque, supermarché, hôpital, piscine, gymnase, théâtre, restaurant, bateau pirate, sous-marin, aquarium, laboratoire). La fête foraine et l'usine ont gardé leur identifiant, leur repère
(de 0 à 18, `half: 9`) et leur enquête : les chapitres d'aventure qui s'y déroulent n'ont pas changé d'adresse.

Recette d'un lieu (voir n'importe quel fichier récent de `cities/`, par exemple `marche.js` pour un site, `biblio.js` pour un intérieur) :

- huit manipulations environ (`L.gadget`), dont deux ou trois où l'on est emmené (`ride`), un groupe d'objets à ramasser (`item`, `group`), et selon le thème un réglage à choisir (`choose`),
  un cadran d'angles, des engrenages (`gearParts`), des tours de Hanoï ou un transvasement (`game`) ;
- une enquête de cinq étapes dont une livraison, trois figurants (`L.cast`), une foule assortie (`crowd`), un chapardeur (`L.chase`) et, sur un site, une course d'orientation (`L.course`) ;
- au moins trois repères nommés (`L.poi`, `L.lm`) : le service « chemin » des passants en a besoin ; `L.poi(…, at)` donne à un stand l'adresse du point où l'on se tient devant lui ;
- un chapardeur a besoin de place le long des deux axes depuis son point de départ (au moins deux carreaux libres dans chaque direction) ;
- les véhicules et machines que l'on enfourche déclarent leur emprise au repos (`L.solidCirc`, `L.solidRect`).

Outils ajoutés à `world/lieu.js` : `L.lava(pts, w)` (une coulée que l'on ne franchit que par un pont, et qui garde ses couleurs), `L.pool(x0, y0, x1, y1)` (un bassin rectangulaire),
`L.deck(x, y, len, wid, ang)` (un passage au sec que le lieu dessine lui-même : tunnel de verre, quai). L'eau se dessine par-dessus les sols peints : autour d'une coque (bateau, sous-marin),
la mer est faite de deux nappes qui l'entourent, elle ne passe pas dessous ; une passerelle au-dessus de l'eau est un volume mince (`L.box`), pas un sol peint.
Au plus quatre niveaux de sol peint se superposent (`zOf`) ; l'emprise d'un trait (`L.line`) compte sa largeur.

## Lisible sur tous les écrans, livret PDF (v33)

- `tests/scenarios/affichage.js` joue chaque enquête, indice ouvert puis fermé, et contrôle chaque ligne de texte et chaque bouton : dans l'écran, ni coupé, ni recouvert ; il vérifie aussi que l'énoncé et
  l'indice changent à chaque étape. `npm test` le lance pour toutes les villes sur un téléphone debout et pour un échantillon sur quatre autres tailles ; `AFFICHAGE=tout npm test` : toutes les villes partout.
- Mise en page (fin de `styles.css`) : téléphone debout (moins de 700 px de large), téléphone couché (moins de 560 px de haut), tablette (moins de 1 100 px). La fiche et les dialogues défilent sous leur dernière ligne.
- Étiquettes de la scène (`render/overlay.js`) : on les demande avec `label(clé, texte, x, y, style, priorité)`, elles se placent à la fin sans se recouvrir ; les pastilles réservent leur place avec `mark`.
- `typo()` (`core/util.js`) pose les espaces insécables des textes affichés (ponctuation, coordonnées, unités).
- Le livret PDF : voir « Les PDF ».
- Transvasements : `unit: ['millilitres', 'mL']` quand ce ne sont pas des litres.

## Laisser repartir un animal (v36)

- Quand un animal suit le détective, un bouton « Laisser repartir l'animal » (touche L) le renvoie à pied à son point (`releaseDelivery`, `game/delivery.js`). Un animal échangé rentre aussi chez lui : ses coordonnées restent vraies.

## Cliquer mène toujours quelque part (v35)

- Un témoin se tient pile au point de l'énigme (`game/loader.js`) quand ce point est libre ; son décalage `off` ne sert que si le point est pris (chaussée d'un carrefour, monument, autre témoin). L'énoncé dit alors « tout près du point », jamais « au point » (vérifié par `trajets.js`).
- `walkTo` passe au large des gens arrêtés (`NAV.pathAmong`). En chemin (`game/world.js`), le détective contourne les gens et les voitures arrêtées, et recalcule son trajet s'il n'avance plus.
- `tests/scenarios/trajets.js` : dans chaque ville, le détective arrive à chaque destination cliquée ; chaque témoin est au bon point.

## La sacoche et les messages codés (v39)

- Une étape d'enquête peut porter un message codé : champ `code: { kind, msg, sign: { at, name, read? }, paper: { at, name? } }`. `kind` est une entrée de `CODES` (`game/codes.js` : `romains`, `mayas`, `egypte`, `morse`, `braille`, `lampions`, `encre`, `mots`) ; `msg` est une liste de lignes, chaque ligne une liste de morceaux : un nombre est écrit dans le code, une chaîne est recopiée telle quelle. Le message décodé doit donner le `at` de l'étape (`tests/scenarios/sacoche.js` le vérifie).
- `sign` est le support du message (stèle, lanterne, guirlande, ardoise…), `paper` le papier qui donne la clé (ou la lampe pour l'encre invisible) : deux points libres, hors des trajets des manipulations. Le papier ramassé et le message recopié vont dans la sacoche (`game/sacoche.js`, `ui/bag.js`, touche B), qui se vide à chaque enquête.
- Chaque code a sa fiche dans « 📖 Méthodes », en tête du Carnet ; le bouton « La méthode » de la bulle l'ouvre, sans rien coûter.
- Choisir un code dans le thème du lieu. Pour ajouter un code : une entrée de `CODES` (`html`, `plain` pour le livret, `table`, `method`).

## Ce qui roule n'écrase personne (v39)

- Au chargement d'un lieu, `scanRides` (`game/gadgets.js`) joue chaque trajet à blanc et relève par où il passe près du sol (`GAD.tracks`) ; `onTrack(x, y)` sert à ne rien y installer : ni habitant qui demande un service, ni chien perdu, ni point de promenade, ni support de message codé.
- Pendant un trajet, `makeWay` fait faire un pas de côté à ceux qui sont devant (témoins, habitants, animaux, passants) ; `comeBack` ramène à leur place ceux qui en ont une. `tests/scenarios/lieux.js` vérifie qu'aucun trajet ne passe sur quelqu'un.

## Un sol habité : `L.dress` et `L.details` (v40)

À appeler tout à la fin d'un site en plein air, après `L.spawn`, dans cet ordre :

- `L.dress({ mix, n })` sème `n` objets ronds et solides (`MEUBLES` dans `world/lieu.js` : `rocher`, `buisson`, `souche`, `tronc`, `ballot`, `futs`, `pneus`, `tas`, `tubes`, `touret`, `chateau`, `bonhomme`, `cactus`, `fougere`, `termitiere`, `massif` ; pour les salles : `plante`, `ficus`, `tabouret`, `poubelle`, `fauteuil`, `lampadaire`, `ballon`, `plot`, `conserves`, `bonbonne`, `jarre`, `bouee`, `projecteur`, avec `on: 'tout'` puisque tout le sol y est peint). Chacun se pose au milieu d'un carreau de sol nu, donc jamais sur un point entier, et loin des manipulations, des trajets, des personnages et des autres objets. `mix` : `[[sorte, poids, ...couleurs], …]`.
- `L.details({ mix, step })` sème les petits détails sur lesquels on marche (`DETAILS` : `touffe`, `fleur`, `caillou`, `champignon`, `coquillage`, `brindille`, `gravats`, `herbier`, `cratere`), sur le sol nu seulement. `mix` : `[[sorte ou null, poids, [couleurs]], …]` ; `null` laisse des vides.
- Les deux ont leur propre tirage : ajouter ou retirer un semis ne déplace rien d'autre dans le lieu. `on: [couleurs]` permet de semer aussi sur un sol peint de ces couleurs.

## Coordonnées à calculer (v41)

- Réglage de l'enseignant (menu → « 🧮 Coordonnées à calculer », enregistré avec la partie) ou imposé par la page : `?calcul=parfois&calculs=P1,P2,D1` (`game/config.js`).
- `game/calc.js` : `CALCS` décrit chaque sorte — `lv` (niveau à partir duquel elle sert), `label`, `method` (fiche du Carnet), et `one(n, k)` pour une coordonnée ou `both(x, y, k)` pour les deux. Une sorte fabrique son calcul avec des nombres tirés, **puis le refait dans le sens de l'élève** (`v`) : `stepCalc` ne garde que ce qui redonne le bon point. `w` et `why` décrivent la fausse piste (calcul fait de gauche à droite).
- Ne sont concernées que les étapes dont l'énoncé écrit le point en clair (`calcable`) : `(x ; y)` devient `(? ; ?)`, suivi des deux calculs. Le tirage dépend de l'élève (`SAVE.seed`) ; en mode classe, tout le monde a le même.
- Ajouter une sorte : une entrée de `CALCS` ; `tests/scenarios/calc.js` vérifie qu'elle tombe juste pour tous les nombres qu'elle accepte et qu'elle sert dans des enquêtes.

## Les casse-tête sur la table (v50)

- Une manipulation avec `game: { kind: 'hanoi', n }` ou `{ kind: 'jugs', a, b, goal, unit? }` ouvre le casse-tête dans le décor : `openTable` (`game/tabletop.js`) pose un guéridon devant le détective, `pushTable` (`render/actors.js`) le dessine chaque image, `render/overlay.js` affiche une pastille par emplacement.
- `GAMES` décrit chaque jeu sans rien dessiner : `start`, `play(st, a, b)` (null si le coup est joué, sinon la raison du refus), `canTake`, `won`, `goal`, `done`, `solve` (la solution la plus courte, pour les tests : `solveTable`). Ajouter un casse-tête : une entrée de `GAMES`, son dessin dans `pushTable`.

## Les mondes de conte (v51, v52)

- Un monde de conte est un lieu comme les autres (`makeLieu`), au décor inventé et tout en rondeurs. Sept mondes, chacun avec son niveau et son enquête (les trois derniers — `glaces.js` 6e, `robots.js` 4e-3e, `dinos.js` 6e-5e — reprennent le plan de `abysses.js` : mêmes emplacements, autres décors, autres maths) :
  **la forêt enchantée** (`cities/foret.js`, 4e-3e, fonctions), **l'île aux nuages** (`cities/nuages.js`, 3e, fonctions linéaires et affines),
  **le royaume des bonbons** (`cities/bonbons.js`, 5e, programmes de calcul, proportionnalité, fractions et pourcentages), **la cité sous les mers** (`cities/abysses.js`, 4e, nombres relatifs et fonctions ; une salle sans murs, pour qu'il n'y pleuve pas).
- Ce qu'ils partagent est dans `world/conte.js` : `machineANombres(C, L, o)` (le tonneau à entonnoir et ses rouages ; manipulation `choose` : quelqu'un demande une sortie, on choisit le nombre à verser, la machine écrit le calcul — `o.f`, `o.calc`, `o.undo`, `o.voeux`, `o.cols`),
  `panneauGraphique(C, L, o)` (la courbe de `o.f` tracée sur une planche dans le lieu, et la même figure dans le dialogue : `graphSvg` de `game/graph.js`, passée par `html` dans une page `ask`), `porteEtFenetres` (la façade d'une maison ronde, tournée vers la caméra) et `nbFr` (un nombre écrit à la française).
- Une page `ask` accepte `html` (une figure à lire au-dessus de la question). La figure doit tenir sans défilement sur un téléphone (`tests/scenarios/affichage.js`) : `graphSvg` fait 220 px de côté.
- Chaque enquête demande une image, un antécédent, une lecture graphique, une équation, et finit par un animal à ramener puis le voleur : la machine et le graphique du lieu servent à trouver les coordonnées.
- `makeLieu` : `bg` vaut aussi pour un site (le ciel autour de l'île aux nuages) ; `L.pond(x, y, rx, ry, col, { fige: true })` : un lac qui n'est pas de l'eau (le chocolat) garde sa couleur, sans vagues.
- Chaque monde a son souvenir (`game/cosmetics.js`), gagné quand on y a tout essayé.
- `openTable` pose le guéridon du côté le plus dégagé autour du détective (douze directions essayées, préférence pour le côté de la caméra).
- Hanoï (`game/tabletop.js`) : on touche la tour elle-même, sur toute sa hauteur (`tableAt`) ; le disque touché monte au-dessus du piquet (`TABLE.lift`), les tours où il peut se poser passent au vert. `game.skin = { nom: ['chapeau', 'chapeaux'], cols, forme }` habille les disques (`'dome'` : bombés ; `'glace'` : dessus blanc) et les textes.
- Une manipulation `choose` peut proposer un nombre libre : `choose.free` (la question posée) ajoute le bouton « Un autre nombre », qui ouvre le pavé numérique (`num: { free(v), max, signed }` dans `ui/dialog.js`) ; la machine à nombres s'en sert.
- Coordonnées à calculer : la sorte A9 « La lecture d'un graphique » donne les deux coordonnées par une droite à lire ; `stepCalc(...).fig = { m, p }` fait apparaître le bouton « Le dessin » de la bulle (`openFigure`, `ui/bag.js`).
- `animAnimals` (`world/rides.js`) : chaque animal a son horloge, qui s'arrête tant que le détective ou un promeneur est juste devant lui.
- Figures à regarder (`game/figures.js`) : une sorte de calcul peut rendre `fig: { kind, … }` (`droite`, `horloge`, `domino`, `score`, `table`, `affiches`, `cadenas`) ; `stepCalc(...).figs` les rassemble, « Le dessin », dans la bulle, les montre : `openFigure` ouvre une page par figure. Ajouter une figure : une entrée de `FIGS` (icône, titre, phrase, dessin de 220 px au plus).
- Les pièces d'un casse-tête quittent le décor pendant qu'on joue : `prop()` dans la manipulation (pièces fixes), ou `L.atTable(g)` dans la fonction d'une pièce animée.
- Un tableau dans un dialogue : `<table class="dlg-table">`.
- Noms des personnages (`knownNpc`, `game/investigation.js`) : l'étiquette d'un personnage ne donne son nom que s'il est connu — témoin déjà trouvé, personne à qui l'on a parlé (`prog(id).met`), ou personne qui propose une épreuve. Un inconnu n'a que la bulle 💬 quand on est à portée. La zone de debug montre tout, sauf si l'on coche « vue de l'élève » (onglet Vue ; `seeAll()` dans `game/state.js`).

## Remarques des testeurs et appli Android (v57)

- Le bouton 💬 de la barre du haut ouvre « Ta remarque » (`ui/remarks-panel.js`) : on écrit, la remarque est enregistrée avec l'endroit où l'on est (lieu, étape, position, mode — `remarkContext`, `game/remarks.js`). Le rapport est gardé à part de la partie (clé `isomacro-remarques`) et s'envoie en texte : feuille de partage dans l'appli Android (`window.IsoApp.share`), partage du navigateur, sinon presse-papiers.
- `android/` : l'appli Android est une WebView qui joue `dist/isomacro.html` hors ligne (`fr.remy.isomacro`). `android/build.sh` la fabrique avec les outils du SDK (aapt2, d8, zipalign, apksigner), sans Gradle ; la clé de signature est dans le dépôt pour que chaque version s'installe par-dessus la précédente.
- `.github/workflows/apk.yml` : à chaque poussée sur `main`, GitHub fabrique l'APK et le dépose sur la branche `apk` (`IsoMacro.apk`).
- `VERSION` (`game/remarks.js`) : le nom de version, écrit en tête du rapport et dans l'APK.
- Points de vue : trois boutons, « Vue iso » (`btnVille`), « Vue de dessus » (`btnDessus`, `set2D`) et « Dans ses pas » (`btnPas`). À la manette tactile, la vue « Dans ses pas » tourne moins vite (`STICK_DEAD`, `STICK_TURN` dans `game/pov.js`).
- Sous la neige, les marques du repère ne sont pas recouvertes : faces de sorte 1,02 (axes, graduations, nombres peints) et 1,05 (quadrillage, tracé plus fort).

## La découverte, les traces et les indices parasites (v59)

- **La découverte** (`game/reveal.js`) : quand on trouve le bon point, la caméra plonge dessus (`startReveal`), la vue remonte pour que le point se lise au-dessus de la fenêtre, et si une maison le cache, la caméra se relève ou tourne juste ce qu'il faut (`clearView`, `game/sight.js` : des rayons vers l'œil, à travers les vraies faces du décor). Rien n'est jamais découpé dans le décor. Tout revient quand la fenêtre se ferme. Vue « Dans ses pas » ou salle cadrée en entier : la caméra ne bouge pas. Le tracé de la preuve attend la fin de la découverte.
- **Les traces** (`game/traces.js`) : une étape sans témoin nomme ce que le voleur a laissé (`trace: 'farine'`, `'mousse+pattes'`, `'plume:#1d4ed8'`). Rien n'est visible avant : en vue isométrique tout se voit de loin, et une trace posée d'avance se trouverait sans calculer. Elle apparaît pendant la découverte, le détective recule d'un pas pour ne pas la cacher, puis elle reste au sol. Elle tient dans un quart de carreau ; une piste d'empreintes part vers le point de l'étape suivante. La même liste de formes sert à la peindre au sol et à la dessiner, agrandie, dans la fenêtre de l'indice (`traceSvg`). Pour une nouvelle sorte : une entrée dans `KINDS`.
- **Le voleur caché** (`who.cat`) reste invisible jusqu'à ce qu'on le trouve ; il jaillit alors de sa cachette (`n.shown`, `pushPop` dans `render/actors.js`). Le suspect d'une affaire express aussi.
- **Les indices parasites** (`plantDecoys`) : deux à quatre petites choses par terre dans chaque lieu (ticket délavé, plume, miettes…), visibles dès l'arrivée, toujours aux mêmes endroits, loin des points des étapes et des axes. On peut les regarder : cela ne coûte rien et n'apprend rien. Pour en ajouter : une entrée dans `DECOYS`.
- **Héler un passant** : un clic sur un passant l'arrête (`W.hailed`, `hailWalker` et `tickHail` dans `game/investigation.js`) ; il finit de traverser s'il est sur la chaussée, se tourne vers le détective et l'attend ; la conversation commence à l'arrivée. Un clic ailleurs, le clavier ou la manette le laissent repartir.

## Relief dans un lieu, figures sur chevalet, mauvais témoin (v60)

- **`L.relief`** (`world/lieu.js`) : des terrasses rectangulaires reliées par des escaliers (`world/terraces.js`). Le lieu se bâtit à plat, comme les autres ; `const poser = L.relief({ terrasses, stairs, H, col, wall })` se place avant `L.dress` et `L.details` (qui évitent les bords et les marches), et `poser()` tout à la fin soulève ce qui se trouve sur une terrasse : objets, sols peints, repères, pastilles. Ce qui bouge (`L.anim`, `L.animals`, les effets de `lieu-fx.js`) n'est pas soulevé : on lui donne sa hauteur, étage × `H`, ou `L.sol(x, y)` ; les objets à ramasser (`fxItem`) la prennent tout seuls. On peut aussi appeler `L.relief` au tout début, pour connaître les hauteurs en construisant. Les axes et leurs nombres suivent les terrasses (`zAxe`, `world/kit.js`). Un sentier ne doit pas enjamber un bord : on le coupe à l'escalier. Exemple : la terrasse du château des glaces.
- Glaces, robots et dinosaures ont chacun leur plan et leurs coordonnées (ils reprenaient ceux des abysses).
- **Figures sur chevalet** (`game/figprops.js`) : avec le réglage « Coordonnées à calculer », la figure d'un énoncé (horloge, domino, affiches…) est aussi dressée près de l'endroit où l'on a reçu l'indice ; on va la regarder. « Le dessin », dans la bulle, reste.
- **Mauvais témoin** (`doAction`, `game/investigation.js`) : quand l'étape demande de trouver un témoin, s'adresser à celui d'une étape à venir compte comme une erreur (une fois par personne et par étape) ; il ne dit rien et garde son nom.

## Profils et présentation du jeu (v61)

- **Profils** (`game/profiles.js`, écran `ui/profiles-panel.js`) : plusieurs joueurs sur le même appareil. La liste est gardée sous `isomacro2_profils` ; chaque profil a sa clé de sauvegarde, que `game/save.js` lit au chargement de la page : changer de joueur recharge donc la page. Une partie commencée avant les profils devient celle de « Joueur 1 ». « Qui joue ? » s'ouvre au lancement (sauf s'il n'y a qu'un joueur qui connaît déjà le jeu) et depuis l'accueil. Les remarques portent le prénom du joueur. `profils=0` (ou `intro=0`) : pas de profils, comme avant ; les tests tournent ainsi, sauf le bloc « profils » de `tests/run.mjs`.
- Un nouveau joueur commence par le départ guidé (`game/depart.js`) ; on peut le passer.

## La maison du détective (v62)

- **Un lieu à part** (`cities/maison.js`, dans `PLACES`) : pas d'enquête, une maison par joueur puisqu'elle vit dans sa sauvegarde (`SAVE.maison`, `SAVE.pets`). On y entre par l'accueil, le menu ou la fin d'une enquête (`enterMaison`, `ui/maison-panel.js`) ; « Enquêter » ramène dans la ville d'où l'on venait (`lastCity`, `game/save.js`), et un autre mode que la grande enquête en fait sortir (`leaveMaison`).
- **Elle grandit** (`ROOMS`, `game/maison.js`) : le salon, puis le jardin (2 enquêtes ou grade 1), le bureau (6 ou grade 2), le grenier (12 ou grade 3). Une pièce fermée est un chantier : quatre piquets et un panneau.
- **Trophées** (`game/trophies.js`) : un petit objet par enquête, posé tout seul sur l'étagère ; un trophée neuf brille jusqu'à la visite suivante. Les morceaux du Compas d'Or se rassemblent sous sa cloche, ce qui manque est un fil gris. **Une nouvelle ville doit avoir son entrée dans `TROPHIES`** (le test le vérifie) ; l'étagère a 68 places.
- **Meubles** (`game/furniture.js`) : `{ id, icon, label, price, where, r, make, txt }`, payés en pièces au moment où on les pose, puis déplacés, tournés et rangés gratuitement. On les pose **en écrivant leurs coordonnées** (`startPlacing`) : un anneau et le meuble translucide montrent le point (`render/ghost.js`), les nombres des axes grossissent. `whyNot(id, x, y)` donne la raison d'un refus ; après chaque pose la maison est rebâtie, et la pose est annulée si une pièce, l'étagère ou la vitrine n'est plus accessible (`allReachable`).
- **Animaux** (`game/animals.js`) : 17, qu'on rencontre en résolvant une enquête ou en montant en grade, jamais achetés ; trois au plus à la maison (`MAX_PETS`), les autres au refuge ; un seul accompagne le détective (`companion`). Ils n'ont ni faim ni besoin. Les petites bêtes viennent de `world/rides.js` (`smallPetParts`).
- `npm run coplanar -- maison` bâtit aussi la maison complète, avec tous ses meubles ; `tests/scenarios/maison.js` y emménage, la meuble et repart.
- **Le lit et la bibliothèque** sont là dès l'emménagement et ne se rangent pas quand ils sont les derniers (`keep`, `canStore`). Au lit, on dort ; à la bibliothèque, on lit.
- **Livres d'énigmes** (`game/books.js`, écran `ui/livres-panel.js`) : des casse-tête sans rapport avec les enquêtes, à manipuler tout de suite. Vingt livres, tous ouverts dès le début : détective (tangram, logigrammes, cadenas à code), allumettes (carrés à défaire, égalités à réparer), pièces (pièces voyageuses, tirelire, pile ou face), grands classiques (d'un seul trait, la rivière et les grenouilles, les lampes), observation (cubes, triangles), échecs (mat en un coup, en deux coups), nombres (balances, pyramides), grilles (sudoku des formes), reflets (billard, symétrie). Une énigme rapporte 1 pièce la première fois, un livre terminé 3 de plus (`SAVE.livres`, comptées par `coinsEarned`).
- **Sortes d'énigmes** (`game/puzzles.js`) : chacune a `ask`, `svg`, `hint`, puis `answer` (la réponse est un nombre) ou `start` / `tap` / `solve` (on touche le dessin, dont les parties portent `data-k`). Une énigme d'un livre peut avoir sa propre sorte (`kind`), d'où les livres mêlés. Chaque sorte se résout seule (`solutionOf`) : le test joue la solution de chaque énigme et vérifie qu'elle est bien posée (`sound`). L'indice fait clignoter une pièce du dessin (`st.hint`). Le décor (tapis vert, pièces dorées, eau) vient de `DEFS` et `tapis`.
- **Le tangram** (`game/puzzles-tangram.js`) : une silhouette est donnée par une solution, pièce par pièce (`sol`, des sommets en unités, sur une trame de carrés coupés par leurs diagonales) ; `traits` montre où vont les pièces, `a` tourne la figure de 45° à la fois. Toute façon de recouvrir la silhouette est acceptée : on compare des aires. Les pièces glissent au doigt (`glisser`, et la classe `glisse` dans le dessin) ; lâchées près d'un point de la figure, elles s'y accrochent.
- **Le logigramme et le cadenas** (`game/puzzles-logique.js`) : chaque indice est une phrase et une condition que le jeu calcule. `sound` vérifie qu'il n'y a qu'une solution et qu'aucun indice n'est de trop. L'aide du logigramme cherche la case que l'on peut remplir avec le moins d'indices, et dit lesquels relire ; une grille fausse nomme l'indice qui n'est pas respecté.
- **Une énigme dans une enquête** : une étape qui porte `enigme: { kind, q, apres }` ouvre l'énigme au point trouvé (`openEnigme`, `ui/livres-panel.js`) ; l'étape est résolue quand elle l'est. `enonceDe` et `reponseDe` (`game/puzzles.js`) l'écrivent en texte pour la fiche, le livret et SCENARIO.md : une sorte sans réponse chiffrée a donc aussi `reponse`.
- **Échecs** (`game/chess.js`) : coups permis, échec, mat, pat, recherche d'un mat forcé (`matesIn`), sans roque ni prise en passant. Tout coup qui mate est accepté ; un coup qui ne mate pas montre la réponse des Noirs ; un pion qui arrive au bout demande en quelle pièce il se change. Pour ajouter un problème : sa position (FEN) dans `BOOKS`, c'est le moteur qui le vérifie.
- **Emojis** : seulement ceux d'Android 8 (2017), car une tablette ne reçoit ses emojis qu'avec son système et un emoji inconnu s'affiche en carré vide. `npm run emojis` (lancé par `npm test`) refuse tout emoji plus récent et tout assemblage (la pièce jaune, la chaise, l'échelle, le fermier…) : en choisir un plus ancien.

## L'interface

C'est l'idée de tout le jeu, dans tous les modes : **une phrase, « Aide-moi », un gros bouton**. Il n'y en a qu'une (depuis la v74) : l'ancienne interface, avec sa fiche et ses barres, est supprimée, et tout ce qu'elle savait faire est dans la bulle ou dans le menu (`tests/scenarios/interface.js` le vérifie).

- **Au lancement**, la page porte la classe `loading` : seul l'écran de chargement (`.splash`, `index.html`) se voit, jusqu'à ce que `boot()` ait mis en place le jeu.
- **La bulle** (`ui/guide.js`) est le seul endroit à lire : la phrase du moment, les messages éphémères (`toast` y passe), l'indice, l'accompagnement.
- **La mise en forme des phrases** (`ui/paint.js`, bulle et dialogues) : les nombres et les mots « abscisse », « ordonnée », « axe rouge »… prennent la couleur de leur axe ; un énoncé s'affiche une phrase par ligne, « Abscisse : … » sur fond rouge, « Ordonnée : … » sur fond bleu, l'histoire en petit ; « détective » devient le prénom du joueur (« Bravo, détective ! » : écrire toujours cette adresse avec une virgule devant).
- **L'énoncé ne s'efface jamais** tant qu'il y a quelque chose à trouver : l'indice, l'accompagnement, une question de « On cherche ensemble », un message éphémère s'écrivent dessous, sur fond jaune (`aid`, `ui/guide.js`). Seules une leçon ou une nouveauté, qui attendent une réponse, prennent sa place.
- **Un déplacement a deux temps** (`game/mouvement.js`) : « Pars du point (9 ; 4). Abscisse : 5 de plus… » s'écrit d'un bloc dans l'étape, mais la bulle dit d'abord « Va d'abord au point (9 ; 4). » ; arrivé, le départ est marqué au sol et le mouvement s'affiche. De même dans les leçons. Commencer l'énoncé par « Pars de… (x ; y). », puis une phrase.
- **Une livraison a deux temps** (`carrying`, `game/objectif.js`) : trouver l'animal, puis l'apporter. Dès qu'un animal suit le détective, la phrase devient « Apporte-le au jardinier, en (6 ; 12). », et l'énoncé reste au-dessus, en petit (`recall`), pour vérifier que c'est le bon. Si le point est à calculer, l'énoncé reste en grand.
- **Une erreur** (`MISSES`, `game/express.js`) ne remplace pas l'énoncé : elle s'écrit dessous, et la ligne à revoir clignote.
- **La réplique** d'une étape sans question se lit en petit au-dessus de l'indice suivant (`tellTale`) ; pas de fenêtre à fermer.
- **Le bouton Plan** (`game/plan.js`) : vue de dessus, axes droits, cadrée sur le détective et les deux axes ; un second appui rend la vue d'avant. En plan, glisser déplace la vue sans la tourner.
- **`goal()`** (`game/objectif.js`) dit ce qu'il y a à faire, dans tous les modes : énoncé, indice, gros bouton, petits boutons (« Le dessin », « La méthode », « La sacoche », « Révéler »…), ligne en petit. C'est la seule source, pour la bulle comme pour le brouillon : une nouvelle sorte de jeu y ajoute son objectif, rien d'autre. Le gros bouton ne montre que ce qui fait avancer (`forward`, `useful`) ; le reste (regarder un objet, répondre à un passant, un outil) est un petit bouton.
- **L'aide en deux temps** : « Aide-moi » montre l'indice et dessine ce que dit l'énoncé ; puis on accompagne. Si le point est écrit dans l'énoncé, on apprend à le lire : la ligne rouge, puis la bleue (`lead`, `render/guide-marks.js`). Après 45 secondes ou deux erreurs, le jeu propose son aide de lui-même.
- **L'aide ne donne pas la réponse** (`game/cherche.js`, « On cherche ensemble ») : dès qu'il faut calculer ou raisonner (`toFind(énoncé, point, étage)`), le jeu pose une question à la fois — l'étage, l'abscisse, l'ordonnée. Le joueur règle la ligne avec − et +, et valide ; seules les données de l'énoncé sont dessinées (`donnees`). Une erreur rappelle la méthode et propose de s'entraîner ; après trois erreurs, « Voir la réponse ». Ce chemin-là coûte une étoile et met la notion à revoir (`SAVE.revoir`) : le jeu la propose de nouveau à l'étape suivante.
- **La petite carte où l'on dessine** (`#miniMap`, `ui/draft.js`) est en haut à gauche dès qu'il y a un point à trouver, dans une ville comme dans une leçon ; elle s'efface dans l'ascenseur. On la touche : cinq outils (point, stylo, gomme, règle, compas), « Plus » pour les autres.
- **Étoiles** : une erreur ne coûte rien ; se faire donner le point (`ledThere`) coûte une étoile ; le trouver avec l'aide n'en coûte pas. En affaire express : 3 étoiles du premier coup, 2 après une erreur ou un indice, 1 accompagné ; le temps ne compte que si l'on a demandé le chronomètre (Menu, Réglages : `SAVE.chrono`).
- **Rien n'arrive d'un coup** : la vie de la ville s'ajoute ville après ville (`lifeOf`, `C.life` : passants et chasse de fête à la quatrième, services à la cinquième, curiosités à la sixième) ; la vue « Dans ses pas » s'annonce au premier gain, à partir de la troisième ville ; un outil s'annonce la première fois qu'une étape s'en sert (`tool: 'regle' | 'brouillon' | 'calculatrice'`) et a son petit bouton pendant cette étape.
- **Le graphique d'une étape** : `see: 'graphique'` (le nom du gadget). Son nom s'affiche au-dessus de lui, l'aide y mène d'abord, et le gros bouton l'ouvre avec la question de l'étape.
- **Le départ** (`game/depart.js`) se joue sur la Clairière (`cities/clairiere.js`), une île presque vide : on marche ; l'axe des abscisses pousse, puis l'axe des ordonnées, puis le quadrillage (`W.axes[i].k`) ; l'île se relève en 3D et une maison sort de terre ; on tourne, on zoome, on touche Plan, on finit seul. Il se joue en plein jour, sans fête ni neige (`S.plain`), puis mène à la première ville. Qui reste bloqué 14 secondes voit « Montre-moi ».
- **Écrire un énoncé** : une ou deux phrases courtes. L'énoncé donne les deux calculs sous la forme exacte « Abscisse : … Ordonnée : … », pour un déplacement « Pars du point (9 ; 4). Abscisse : 5 de plus. Ordonnée : la même. » ; l'indice donne la méthode, jamais le résultat (« L'opposé : le même nombre, de l'autre côté de 0 », pas « c'est 4 ») ; la réplique (`found`) réagit et mène à la suite, sans refaire le calcul. Un énoncé qui dépasse 135 caractères est trop long.
- **Les leçons** (`game/lecons.js`) : personne n'applique une notion sans l'avoir vue plus simplement. La première fois qu'une étape en demande une (`lessonFor(st)`, d'après l'énoncé), la bulle propose de s'entraîner : une minute sur la Clairière, de petits nombres et un dessin, puis on revient à l'enquête, au même endroit. « Je sais déjà » la passe. Chaque essai est tiré au hasard et se réussit seul : « Aide-moi » donne la méthode, « Un exemple » en montre un autre résolu, « Voir la réponse » l'explique, puis l'essai se refait avec d'autres nombres ; trouver après trois erreurs ne compte pas non plus. Au bout de trois tirages, la leçon s'arrête là et sera à revoir. On les retrouve toutes à l'accueil, « S'entraîner ».
- **Écrire une leçon** : une entrée de `LECONS` — on montre (`montre`), puis deux à quatre sortes d'essais (`essais`), du dessin complet à l'énoncé seul. Une sorte d'essai est une fonction qui tire un exercice : `{ text, goal ou v, hint, data, aide, sol, why }` (détail en tête du fichier). `re` (ou `need`) dit ce qui la réclame dans un énoncé. Ni l'indice, ni `data`, ni `aide` ne donnent la réponse.
- **Tests** : `lecons.js` (150 tirages de chaque essai, la réponse recalculée à partir du texte, l'aide qui ne la donne pas ; l'élève qui sait, celui qui ne sait pas), `chercher.js` (aucune étape ne se laisse donner ; les étoiles ; la petite carte et le brouillon), `depart.js` (le départ se finit sans connaître un geste), `novice.js` (un joueur qui ne comprend rien finit toutes les enquêtes et les affaires express en suivant l'aide), `bulle.js` (la bulle tient toujours dans l'écran), `decor.js` (fouiller, Plan, erreurs). `interface.js` atteint au doigt chaque outil, chaque vue, chaque réglage et le debug. `run.mjs` fait commencer les scénarios par un joueur qui connaît déjà les notions et les outils (sauf `neuf`).

## Refaire, fouiller, suivre (v68)

- **Les étapes** (`ui/etapes-panel.js`, `game/etapes.js`) : en haut de la bulle, une pastille par étape, cochée quand elle est validée. On touche la ligne (ou l'étape en cours, dans le menu) : la liste s'ouvre, avec les étoiles ; une étape validée se déplie (son énoncé, ce qu'on y a appris) et peut se refaire. L'enquête attend alors où elle en était : `prog(id).step` est l'étape que l'on joue, `prog(id).back` celle où l'on reviendra. Pour savoir jusqu'où l'enquête est résolue, passer par `reached(p)` ; pour savoir si une étape est derrière nous, par `stepDone(p, i)` (`game/save.js`). `tests/scenarios/etapes.js`.
- **Refaire une enquête** (`game/reprise.js`) : depuis la bulle d'une ville résolue. Rien ne se perd : `prog(id)` garde `done` (résolue), `best` (les meilleures étoiles, étape par étape) et `time` (le record). `isDone(id)` reste vrai pendant une reprise, `replaying(id)` dit qu'elle est en cours ; pour compter des étoiles, passer par `starSum`. Le chrono s'arrête dès qu'une fenêtre est ouverte, et ne se voit que pendant une reprise.
- **Les calculs changent** (`game/variantes.js`) : les lieux restent les mêmes, l'énoncé est refait dans la même famille de calculs quand on sait le faire à coup sûr (un peu moins de la moitié des étapes) ; les autres gardent le leur. Une réplique (`found`) qui reprend le calcul d'origine empêche la variante. `tests/scenarios/variantes.js` refait chaque calcul à partir du texte.
- **Fouiller le décor** (`game/fouille.js`) : `BOXES` liste les sortes d'objets qui s'ouvrent et leurs surprises ; trois pièces par ville, toujours aux mêmes endroits. `plantBoxes` pose des caisses là où il manque de quoi fouiller. Un cadeau ou une caisse se pose avec `addGift` (couvercle animé).
- **Suivi** (`game/suivi.js`, page `ui/suivi-panel.js`, Menu puis « Parents et enseignants », ou l'écran « Qui joue ? ») : par notion (`NOTIONS`, reconnue dans l'énoncé), les énigmes réussies du premier coup, les erreurs, l'aide ; les sortes d'erreurs ; le temps de jeu ; les records de la maison. Tout reste dans la sauvegarde de l'appareil.
- **Objets en 3D dans l'interface** (`ui/vitrine.js`) : `<canvas data-model="trophee:hameau">` puis `fillModels(panneau)` pour une vignette ; `turntable(quoi, taille)` pour un objet qui tourne ; `vignette(taille, modele)` pour une toile isolée, dessinée à son tour. Un modèle est `{ parts }` ou `{ box: [rayon, hauteur], insts(t) }`.
- **Un véhicule arrêté sur le point visé** (`giveWay`, `game/world.js`) : le détective se met à l'abri, le laisse partir, puis va à son point (`tests/scenarios/vehicules.js`).

## Un immeuble à étages (v70)

Le Grand Hôtel (`cities/hotel.js`) a six étages, de −2 à 3, et un ascenseur. On y repère un point avec trois nombres : l'étage, l'abscisse, l'ordonnée.

- **Déclarer des étages** : la définition du lieu porte `floors` (`min`, `max`, `H` la hauteur d'un étage, `cab` la cabine, `names`, `tries` le nombre de manipulations tous étages réunis, et les pièces de l'extérieur : `facade(n)`, `ground()`, `base()`). `build(n)` construit l'étage `n`, avec `makeLieu`. L'étage d'une étape est `floor` (0 par défaut) ; celui des animaux d'une livraison, `deliver.floor` : un animal prend l'ascenseur avec le détective.
- **Un seul étage vit à la fois** (`game/etages.js`), `W.floor`, toujours à la hauteur 0 du monde. `goFloor(n)` recharge le lieu à l'étage voulu (`loadCity(id, { floor, stay: true })` : la caméra et l'enquête ne bougent pas), puis joue le trajet : la cabine part de la hauteur de l'étage quitté, et l'on voit passer chaque palier. `goFloor(n, false)` y va tout de suite (tests, debug). `onFloor(étape)` dit si elle se joue ici.
- **Ce qui se voit** : sous l'étage courant, les façades des autres ; à l'arrière, la rue ; le long de la gaine, l'axe des étages et ses numéros.
- **Prendre l'ascenseur** : la cabine (`world/cabine.js`) est meublée et tenue par Gaston, le liftier ; ses portes de verre s'ouvrent quand on approche (`ASC.door`). On la touche, ou l'on touche « Prendre l'ascenseur » dans la bulle : le détective y entre (`enterLift`), la vue se rapproche et le panneau (`ui/lift-panel.js`) s'affiche : un gros bouton par étage, son numéro et son nom, l'axe des étages avec la cabine qui s'y déplace, un trait au niveau de la rue. On appuie : les portes se ferment, l'écran compte les étages, puis le détective sort de lui-même. `tests/scenarios/ascenseur.js` le fait au doigt, sur un petit téléphone droit et sur un téléphone couché.
- **Énoncés** : « Étage : −1 + 3. Abscisse : 8. Ordonnée : 6. » La ligne de l'étage est verte (`ui/paint.js`). Bon point au mauvais étage : le jeu le dit (`MISSES.etage`, `game/express.js`), et l'aide mène d'abord à l'ascenseur (`game/simple.js`).
- **Tests** : `floorsOf(définition)` donne les étages d'un lieu ; les scénarios et `npm run coplanar` les parcourent tous.

## Un très grand monde (v75)

Néopolis, 2326 (`cities/neopolis.js`) : une ville ronde qui flotte au-dessus des nuages, large de 33 carreaux, l'origine en son centre. C'est la dernière enquête (translation, symétrie centrale, agrandissement, quart de tour, carrés et racines).

- **La taille d'un monde** : `C.size`, le côté de sa carte en carreaux (18 par défaut, `GRID`). On la donne à la construction : `makeLieu({ size: 40, … })` ou `newCity(id, size)`. Grille des chemins, ombres, vue de dessus, petite carte, zoom le plus large et décor s'y adaptent : ne jamais écrire 18 en dur.
- **L'arrivée** (`survol: true` dans la définition, `game/survol.js`) : le monde se voit en entier derrière l'introduction, puis la vue descend en tournant jusqu'au détective ; elle se dépêche dès qu'il marche.
- **La nuit** : la « nature » d'une face (`face.kind`, `render/gl.js`) fait briller une vitre (3, lumière chaude) ou un néon (4, il garde sa couleur). Un lieu dont le ciel est clair (`bg`) prend le ciel de la nuit quand elle tombe.
- **Ses leçons** : agrandir depuis un point, le triangle rectangle, la somme et la différence.

## Le Grand Prix (v83)

Une course de karts en trois tours, à six. À chaque porte, un calcul et quatre passages de couleur (trois ou cinq, au choix : `SAVE.kart.reponses`) : la bonne réponse donne un turbo (trois de suite, un super turbo), une mauvaise fait tourner sur soi-même et montre l'égalité juste. Tant que `KART.on` est vrai, `main.js` fait vivre et dessine la course à la place de la ville ; en sortant, la ville est là où on l'a laissée.

- **Un circuit** (`kart/circuits.js`) est une fiche : `points` (la ligne du milieu, `[x, y, hauteur]`, dans un carré de 64), `w` (la demi-largeur), puis, en parts du tour, `turbos` (part, côté), `sauts` (tremplins) et `pieces` (part, côté, combien) ; le ciel, la `brume`, les couleurs de la piste et la musique. `kart/piste.js` en tire une courbe fermée régulière, et ouvre les virages trop serrés pour la largeur : tout se repère par l'avancée `s` et l'écart `d` (positif à gauche). Garder au moins 6,5 carreaux entre deux morceaux de piste, ou 2,6 de hauteur pour un pont. Un tremplin se met là où la piste reste droite sur une dizaine de carreaux.
- **Les coupes** (`COUPES`) : dans chacune, le premier circuit est ouvert, les autres s'ouvrent l'un après l'autre.
- **Les portes** (`kart/portes.js`) se placent toutes seules (`placerPortes`) : une toutes les 4 à 5 secondes à la vitesse choisie (`VITESSES`), plutôt en ligne droite, jamais sur la grille ni sous un saut. Les turbos s'écartent d'une porte, et les pièces qui mèneraient vers une réponse disparaissent. Comme elles dépendent de la vitesse et du nombre de réponses, `chargerCircuit` rebâtit le circuit au départ quand ces réglages ont changé.
- **Son décor** (`kart/decors.js`, `kart/decors-legendes.js`, `kart/decors-garage.js`) : `relief` (la hauteur du sol loin de la piste), `teinte`, et `monter(A)` qui pose des objets avec `A.semer`, `A.poser`, `A.plaquer` (à plat sur la route) et des animations avec `A.anims`. Ce que les circuits partagent est dans `kart/decor-commun.js` (tribunes, tunnels, nappes de lumière…) et `kart/bords.js` : traces de pneus, chevrons des virages, touffes, public qui saute au passage des karts, montgolfières, et des **pancartes** qui rappellent des égalités, d'abord celles des calculs ratés (au garage, au contraire, jamais ceux que l'on répare). `A.lueurs` reçoit les halos : `[x, y, z, rayon, r, v, b, force]`. Rester sous 150 000 triangles par circuit.
- **Le contact avec la route** : `piste.surface(s, d)` rend exactement la hauteur dessinée (chaussée, vibreur, bas-côté, tremplin). `asseoir` (`kart/conduite.js`) en tire la hauteur, la pente et le dévers du kart, d'après ses quatre roues ; `kart/bolides.js` dessine les roues dans ce plan, et la caisse, qui bouge un peu, au-dessus. Une ombre douce sous la caisse la colle au sol. On ne quitte la route qu'au bout d'un tremplin, dans le prolongement de la rampe (`elan`, `dureeVol`). Le test mesure l'écart entre chaque roue et la route pendant toutes les courses.
- **Les ombres** : le décor porte ombre par la carte des villes ; ce qui roule, par une seconde carte, petite et refaite à chaque image autour du joueur (`o.proche` donné à `frameCourse`). Ce qui est translucide se peint du plus loin au plus près (`duFond`, `kart/scene.js`).
- **Les calculs** (`kart/calculs.js`), par niveau : Tables, 6e, 5e, 4e, 3e. On les lit en roulant : 18 signes au plus, une ou deux étapes de tête, ni équation ni calcul littéral. Chaque sorte rend l'énoncé, la réponse, de vraies erreurs d'élèves et l'explication (`aide`). Le test refait chaque calcul de son côté : un énoncé d'une forme nouvelle s'ajoute aussi à `verifie` (`tests/scenarios/kart.js`).
- **La révision** (`ui/kart-revision.js`) : après une course avec des erreurs, on ne repart qu'après avoir refait chaque calcul raté (six au plus), sans chronomètre, avec l'explication. Un calcul raté reste dans `SAVE.kart.arevoir` et revient aux courses suivantes, jusqu'à ce qu'il soit juste à une porte.
- **Conduire** (`kart/conduite.js`) : le kart avance seul, on ne fait que tourner. Au doigt, on glisse et le kart suit (`mener`) ; un appui bref d'un côté, ou sur une réponse, change de file ; au clavier, les flèches. La réponse vers laquelle on roule est entourée. Avec l'aide à la conduite, le kart suit la route ; sans elle, glisser tourne le volant. Les concurrents se trompent aussi (`juste`, `kart/bolides.js`) ; ils attendent un peu qui est loin derrière, et rattrapent un peu qui est loin devant.
- **Le garage** (`kart/garage.js`, circuits marqués `garage: true`) : le joueur y est seul, sans tours ni chrono, à la vitesse tranquille. La séance (`KART.garage`) prend au plus huit calculs de `SAVE.kart.arevoir`, tous niveaux mêlés, et une seule porte pose une question, la prochaine. Juste : le calcul quitte la liste et le kart se répare (`usure`, de 1 à 0 : fumée, peinture ternie, caisse qui boite). Faux : la course s'arrête sur l'explication (`KART.lecon`), et le calcul revient deux portes plus loin. La séance finit quand tout est réparé. Le garage est fermé quand la liste est vide ; le bilan d'une course y mène s'il reste des calculs.
- **La poursuite** (`kart/poursuite.js`, circuit `rail`, marqué `poursuite` : l'enquête où elle a lieu) : un seul adversaire, le voleur, qui a de l'avance (`AVANCE`) et jette des peaux de banane ; ni tours ni podium. Une bonne réponse donne un turbo, donc rapproche. On ne peut pas perdre : loin devant, il attend (`LOIN`), et au bout d'une minute il se fatigue. Une étape qui porte `poursuite: 'rail'`, la dernière, propose de le rattraper ou de le laisser filer (`laPoursuite`, `game/investigation.js`) ; prise, abandonnée ou refusée, l'enquête se conclut (`openPoursuite(circuit, voleur, suite)`, `ui/kart-panel.js`). Le circuit s'ouvre ensuite dans le menu du Grand Prix.
- **Le rendu de la course** (`render/gl-course.js`, ses shaders dans `render/shaders-course.js`) est à part de celui des villes, avec les mêmes maillages et les mêmes ombres (`GLR.coulisses`). Sans contours, il ajoute : des normales lissées (`lisser`, `render/gl.js`), une matière de route par circuit (`piste.matiere`, une de `MATIERES` ; `deborde` et `poudre` : ce qui s'étale sur ses bords), un grain au sol (`sol` : grain, relief, strates, paillettes ; un quatrième nombre négatif fait luire la lave), un ciel peint pixel par pixel (soleil ou lune, nuages, étoiles, nébuleuse : `astre`, `nuages`, `nuaC`, `voile`…), une eau qui reflète ce ciel, des caustiques sous la mer, du vernis (`vernis` d'une instance, ou nature de face 7), des bouffées de fumée et des halos. Une petite face de nature 5 reçoit son halo toute seule (`lampes`, `kart/batir.js`). Si l'appareil peine, `mesurer` (`kart/scene.js`) baisse la finesse de l'image par petits pas.
- **La brume** (`o.brume` donné à `frameCourse`) fond le lointain dans le ciel. Nature de face 5 (`face.kind`) : une lumière que la brume ne cache pas.
- **Ce qui est gardé** (`SAVE.kart`) : les réglages, et par circuit la meilleure place, le meilleur temps à chaque vitesse, les étoiles ; `arevoir`, les calculs à revoir (vingt-quatre au plus) ; `garage`, le nombre de séances et de calculs réparés. Dans une coupe, un circuit s'ouvre quand on a fini une course sur le précédent. La page Suivi donne le nombre de calculs justes.
- **Essayer** : tableau de test, « Le Grand Prix » (départ, dernier tour, arrivée de chaque circuit) ; dans la zone de debug, « Voir la révision » et, pour le garage, « Erreur » (l'explication). `KART.auto` (vrai ou faux) fait conduire les tests, en répondant juste ou faux.

## Le monde miroir (v84)

`cities/miroir.js` : un jardin coupé par une glace dressée sur la droite d'abscisse 7. À gauche, le vrai jardin ; à droite, son reflet. On y travaille la symétrie axiale (6e) sans jamais la nommer d'abord : ce qui n'existe que dans le miroir, c'est le reflet du détective qui l'atteint, donc on se place au point symétrique.

- **Fabriquer le reflet** : `L.miroir(x, teinte)` (`world/lieu.js`), appelé quand la moitié réelle est finie, double tout ce qui est posé (morceaux, obstacles, pièces animées), à l'envers et dans une autre teinte (`tourneTeinte`, `core/util.js`). Ce que l'on pose ensuite n'a pas de reflet : la porte, les étoiles, le champignon de trop. Les sols peints et l'eau se font à la main, des deux côtés. Les caisses que le chargement ajoute ont aussi le leur (`C.refleter`).
- **Ce qui vit** (le détective, les gens, les animaux, l'animal qu'on ramène) se reflète à chaque image (`reflets`, `render/actors.js`), dès que `C.miroir` donne la place de la glace. Une instance marquée `reflet: 'seul'` ne se voit que dans le miroir : c'est ainsi qu'Otto se trahit, avant d'être trouvé (`reflet: true` sur l'étape).
- **La caméra** vise la glace, entre le détective et son reflet : on voit toujours les deux (`main.js`).
- **Les étoiles** : des objets à ramasser dont la pastille (`at`) est dans le miroir et la place (`x`, `y`) devant. `loin` dit alors ce qu'il faut faire, au lieu d'y mener le détective.
- **`diagnose(p)`** sur une étape de la grande enquête explique une erreur attendue (ici : se rendre soi-même là où doit être le reflet).
- **Deux livres de la bibliothèque** s'ouvrent aussi d'un objet du jardin (`livre` sur une manipulation) : **le billard**, où la bissectrice de l'angle se dessine à chaque rebond et où l'indice montre le reflet de la bille à viser, et **la moitié qui manque**, une figure à compléter par symétrie (`game/puzzles-miroir.js`). Chaque table de billard n'a qu'une bonne réponse (`sound`).
- **Test** : `tests/scenarios/miroir.js` (chaque obstacle a son reflet, les étoiles se prennent d'en face, Otto ne se voit que dans la glace).

## Le train de nuit (v86)

`cities/traindenuit.js` : cinq voitures et une locomotive, une droite graduée de −15 à 11, origine au milieu de la voiture-restaurant. On y travaille les abscisses négatives, le milieu, l'opposé et les durées (le tableau des horaires, `see`). Le train ne bouge pas : la campagne défile, en morceaux de 20 carreaux qui reviennent ; la manette du mécanicien change la vitesse. Un lieu bien plus long que large donne `C.landY` : l'axe des ordonnées, ses nombres et ce qu'on y fouille s'arrêtent là (`axeY(C)`, `world/kit.js`).

## La salle d'évasion (v87)

`cities/evasion.js` : quatre pièces, une par quart du repère, origine au milieu. On y est enfermé, et chaque énigme ouvre la porte suivante : un tangram, un logigramme, des lampes, un cadenas, une balance. Une grille (`L.gate`) qui porte `etape` est fermée tant que l'étape de ce rang n'est pas résolue (`game/serrures.js`) : rien n'est sauvegardé en plus, l'état se lit dans la progression. `quests-traffic.js` vérifie que chaque étape s'atteint avec les seules portes ouvertes par les précédentes.

## Invente ton enquête (v88)

Le joueur devient l'auteur (`game/invente.js`, `ui/invente-panel.js` ; une carte de l'accueil et une ligne du menu). Il choisit un monde et l'objet volé, puis se promène : la bulle dit où il est, et son gros bouton cache un indice à cet endroit. Trois petites questions suivent : qui attend là, comment dire l'abscisse et l'ordonnée, que raconte le témoin. Le voleur vient en dernier.

- **Dire un nombre** : le nombre seul, une idée du jeu (« le double de 4 », `idees`), ou un calcul inventé au clavier. `valeurDe` le calcule : un énoncé ne peut pas être faux.
- **Y jouer** : `versQuete` en fait une vraie enquête, et `entrerPerso` un vrai lieu, sous le nom `perso` (`place: true`, donc hors de la grande enquête). Tout le reste du jeu marche comme d'habitude ; elle ne rapporte ni pièce ni trophée. `ATELIER.mode` : `edit` ou `joue`.
- **Les mondes** (`MONDES_PERSO`) : sans étages ni grilles, avec leurs axes. Le test joue une enquête au hasard dans chacun.
- **L'envoyer** : toute l'enquête tient dans un code (`enCode`, `deCode`), donc dans une adresse (`?enquete=…`) et dans un code QR (`core/qr.js`). Un code reçu est vérifié morceau par morceau : pas de balise, pas de calcul faux, pas de monde inconnu. Les autres joueurs de l'appareil la trouvent sous « Dans la famille ».

## Le golf (v89)

`cities/golf.js` est un lieu comme les autres (enquête, manipulations) où l'on joue en plus une vraie partie. Le monde donne `C.golf = { trous: [{ de, a, par, vent }], eau, sable, foret }` dans le repère de l'énigme (1 carreau = 10 m) : les mêmes nombres peignent le sol et disent où tombe la balle.

- **Un coup** (`game/golf.js`) : un angle et une distance. L'angle se lit sur le rapporteur posé autour de la balle (`render/golf-marks.js`), vu de dessus pour qu'il soit juste ; le vent ajoute ou retire des mètres. Eau ou hors du parcours : +1 et on rejoue du même endroit ; sable : 60 m au plus ; arbres : 80 m au plus. Au bout de par + 4 coups, on passe au trou suivant.
- **Le score** (`ui/golf-panel.js`) : après chaque trou, « 2 coups, pour un par 3. Quel est ton score ? » ; à la fin, la carte et le total des cinq nombres relatifs. Le record est le plus petit total (`SAVE.golf`).
- **La vue** (`cadrer`) garde la place du rapporteur autour de la balle et celle de l'étiquette autour du drapeau, à côté de la barre. `tests/scenarios/golf.js` le vérifie pour chaque trou, joue une partie entière, et prouve que chaque trou peut se finir sous le par.

## Les lieux emblématiques (v84)

De vrais monuments, dont on se sert des vrais nombres pour calculer le reste. Une **plaque** (`world/monument.js`, `plaque(C, L, { rows, source… })`) les donne dans un tableau ; une étape qui en a besoin porte `see: 'plaque'` : la bulle propose de la lire, et la montre à côté de l'énoncé. Les nombres viennent d'une source officielle, écrite sous le tableau.

- **La Tour Eiffel** (`cities/eiffel.js`) : un lieu à étages. En bas, le Champ-de-Mars et la Tour entière, à l'échelle (1 carreau = 50 m) ; puis ses trois étages, avec Paris dessous. `floors.plein` donne la hauteur des étages de la Tour vue d'en bas, pour l'axe vert. La plaque est à chaque étage et ne compte que pour une manipulation.
- **New York** (`cities/newyork.js`, v85) : une maquette du port et de Manhattan. Les rues forment un quadrillage : une adresse (5e Avenue, 34e Rue) vaut des coordonnées, et leurs noms s'écrivent sur la chaussée quand l'énoncé en parle (`C.labels`). 1 carreau = 2 rues. Le port n'est pas à l'échelle, et c'est dit. L'île est un trou dans l'eau (`L.pool(…, iles)`) ; le ferry est une grille qui s'ouvre.
- **La pyramide de Khéops** (`cities/kheops.js`, v85) : quatre étages, de −1 à 2, origine au milieu. `chambre(n, salles, pierre, sol)` creuse une salle dans la masse de pierre. La chambre de la Reine est à 1 carreau par coudée. Le mur gravé (`see: 'hiero'`) fait lire la numération égyptienne (`hieroglyphes`).
- **Le Taj Mahal** (`cities/taj.js`, v90) : une symétrie parfaite. Le grand axe du jardin est celui des ordonnées ; le milieu, l'opposé, la symétrie, et une mosaïque à finir. Origine au milieu.
- **Londres** (`cities/londres.js`, v90) : l'horloge de Big Ben : les angles des aiguilles, les tours, les durées. La grande roue tourne, le Tower Bridge se lève. Les monuments sont à la même échelle (1 carreau = 40 m), leurs distances sont raccourcies, et c'est dit. Origine dans le coin.
- **La Grande Muraille** (`cities/muraille.js`, v90) : en relief ; on monte sur le mur et l'on marche de tour en tour. Le boulier (`see: 'boulier'`) et le code des fumées (`see: 'fumees'`) se lisent à côté de l'énoncé. Elle n'est pas à l'échelle, et c'est dit.
- **Venise** (`cities/venise.js`, v90) : les nombres relatifs, avec la marée d'une journée (`MAREE`, `see: 'maree'`) : la même table trace la courbe et donne les réponses. On ne passe l'eau que par les ponts, qui montent et redescendent (`pont`, `C.zAt`). L'échelle des marées met la place Saint-Marc sous l'eau.
- **Le Machu Picchu** (`cities/machu.js`, v90) : en relief, quatre niveaux de terrasses. Les nombres décimaux, la proportionnalité, et le quipu (`see: 'quipu'`), la cordelette à nœuds des Incas : des unités, des dizaines, et rien pour zéro.
- **Des morceaux d'architecture** communs (`world/monument.js`) : `baie`, `medaillon`, `bulbe`, `kiosque`, `prisme`, `octogone`.
- **Écrire un énoncé** : « Abscisse : total de Léa. Ordonnée : total de Tom. » Un groupe de mots court, sans verbe, une donnée par ligne, tant qu'il ne peut se lire que d'une façon ; s'il faut une unité ou une précision, elle s'y écrit (« Abscisse : hauteur de l'eau à 12 h, divisée par 10 »). `paintClue` et `paintTalk` (`ui/paint.js`) mettent chaque ligne sur sa carte, rouge, bleue ou verte, dans la bulle, les dialogues, la petite carte et la liste des étapes ; la ponctuation de liaison reste dans le texte sans se voir (`.g-muet`). `typo` (`core/util.js`) empêche de couper « 5 000 m » en bout de ligne.

## Le passeport (v85)

`game/passeport.js` (les huit lieux, leurs coordonnées sur le globe, les tampons), `ui/passeport-panel.js` (l'écran), `game/monde.js` (le contour des terres, Natural Earth, domaine public). Le planisphère est un repère : la longitude en abscisse, la latitude en ordonnée. Résoudre l'enquête d'un monument donne son tampon, daté ; `chapterDone` ouvre alors le passeport. Les monuments s'ouvrent dès qu'on a commencé à jouer, sans attendre leur tour (`cityUnlocked`). Les huit lieux existent depuis la v90 ; un lieu ajouté à la liste avant que sa ville existe affiche « Bientôt ». Test : `tests/scenarios/passeport.js`.
