# Chantier en cours : les lieux d'IsoMacro

Fichier de suivi (à tenir à jour à chaque lot). Demande de Rémy (22/12/2026) : refaire en **vrais lieux** les 42 lieux choisis sur les maquettes
(site sans rues, ou intérieur fermé), avec **beaucoup de choses à actionner**, une **quête façon Indiana Jones** (le Totem des nombres : épreuves de maths
et de réflexes, sol piégé, flèches), des **gens du lieu**, toute l'ergonomie et tout le graphisme proposés.

## Comment travailler

- Un lieu = un fichier `src/cities/<id>.js` bâti avec `makeLieu` (`src/world/lieu.js`) ; l'ajouter à `src/cities/index.js` ; modèles : `cirque.js` (site), `galeries.js` (intérieur), `totem.js` (pièges).
- Après un ajout : `npm run imports`, `npm run build`, puis les tests ciblés (script `/tmp/one-test.mjs <scénario>.js <id,id>` s'il existe encore, sinon `npm test`).
- Avant de livrer un lot : `CHROME_PATH=/usr/bin/google-chrome npm test` (≈ 15 à 20 min ; ne pas reconstruire `dist/` pendant qu'il tourne), commit, `git -c push.negotiate=true push -q origin main`,
  puis mise à jour de l'artefact du jeu (slug `575f5713-6ded-4870-9a1c-e251e70be6a0`, fichier `dist/isomacro.html` copié en `/home/claude/game/pub/index.html`).
- Chaque lieu : 8 à 11 manipulations (au moins 2 trajets, 1 groupe d'objets à ramasser), 5 à 7 figurants (`L.cast`), une enquête de 5 ou 6 étapes dont une livraison, maths exactes, pas de points cardinaux.
- Identifiants déjà en jeu à garder (clés de sauvegarde) : zoo, parc, foire, plage, montagne, chateau, college, metro, usine. Vérifier les chapitres d'aventure qui citent ces villes (`grep "city: '" src/game/adventure*.js`).

## État des lieux (42 choisis)

Faits (v24 à v27) : `cirque` (campement), `chapiteau`, `jungle`, `temple`, `galeries`. Fait (v28) : `totem` (le sanctuaire du Totem, hors sélection : la quête à pièges). Faits (v29) : `zoo`, `plage`, `chateau`, refaits en sites sans rues (mêmes identifiants). Faits (v31) : `parc`, `montagne`, `metro`, `college` (refaits), `camping`, `musee` (nouveaux).

| à faire — sites en plein air | id | à faire — intérieurs | id |
|---|---|---|---|
| ~~Le zoo~~ fait | zoo | ~~Le métro~~ fait | metro |
| ~~Le parc d'attractions~~ fait | parc | ~~Le musée~~ fait | musee |
| La fête foraine | foire (existe) | ~~La bibliothèque~~ fait | biblio |
| ~~La plage~~ fait | plage | ~~Le supermarché~~ fait | supermarche |
| ~~La station de ski~~ fait | montagne | ~~Le collège~~ fait | college |
| ~~Le château fort~~ fait | chateau | ~~L'hôpital~~ fait | hopital |
| ~~Le camping~~ fait | camping | L'usine | usine (existe) |
| ~~Le stade~~ fait | stade | ~~La piscine~~ fait | piscine |
| ~~L'aéroport~~ fait | aeroport | ~~Le gymnase~~ fait | gymnase |
| ~~La gare~~ fait | gare | ~~Le théâtre~~ fait | theatre |
| ~~La base lunaire~~ fait | lune | ~~Le restaurant~~ fait | restaurant |
| ~~L'île au trésor~~ fait | tresor | ~~Le bateau pirate~~ fait | pirate |
| ~~Le marché~~ fait | marche | ~~Le sous-marin~~ fait | sousmarin |
| ~~Le désert et l'oasis~~ fait | desert | ~~L'aquarium~~ fait | aquarium |
| ~~Les ruines romaines~~ fait | ruines | ~~Le laboratoire~~ fait | labo |
| ~~Le jardin à la française~~ fait | jardin | | |
| ~~Le chantier~~ fait | chantier | | |
| ~~Le vignoble~~ fait | vignoble | | |
| ~~Le volcan~~ fait | volcan | | |
| ~~Le Far West~~ fait | farwest | | |
| ~~Le minigolf~~ fait | minigolf | | |
| ~~Le dépôt de bus~~ fait | depot | | |

## Journal

- v24 : moteur des lieux (`world/lieu.js`), manipulations (`game/gadgets.js`), 5 lieux.
- v25, v26 : nombres des axes peints au sol, plus de faces coplanaires (`npm run coplanar`), ombres adoucies, ombres des animaux, pastilles visibles de près.
- v27 : balises lumineuses posées sur le plan du brouillon.
- v28 : la quête du Totem (`cities/totem.js`, pièges de `game/hazards.js`), canon réglable, postures et caméra des trajets, course d'orientation (`game/course.js`),
  poursuite (`game/chase.js`), gens du lieu (`crowd`), noms de près, flèche vers la balise hors champ, carnet du lieu, souvenirs de lieu, ambiance (sciure, gué, feuilles, lueurs, faisceaux).
  Chaque nouveau lieu peut maintenant recevoir : `crowd`, `dust` ou `leaves`, `L.course` (sites), `L.chase`, un souvenir dans `game/cosmetics.js`, et des pièges s'il s'y prête.
- v29 : zoo (petit train, mirador, volière), plage (plongeoir, pédalo, phare, cerf-volant), château (donjon, chemin de ronde, catapulte réglable, herse et salle du trésor) ;
  chacun avec ses gens, sa course d'orientation, son chapardeur à poursuivre et son souvenir. `L.scatter` marche aussi avec l'origine dans le coin.
- v30 (retours de Rémy) : sanctuaire sans axes ni coordonnées, étapes validées à l'arrivée sur une rune, dalles qui s'illuminent ou se brisent, scènes de pièges (flèche, boule, flammes),
  boule qui remplit le couloir + renfoncement + fosse, engrenages, balance en deux questions, cadran d'angles du coffre, casse-tête dans le dialogue (Hanoï au temple, seaux au zoo).
  Idées de Rémy à placer dans d'autres lieux : d'autres tours de Hanoï (4 disques), d'autres transvasements, d'autres cadrans d'angles et engrenages.
- v31 : parc (grande roue, grand huit, tour de chute, carrousel où l'on monte), station de ski (téléphérique, descente à ski, patinoire), camping (canoë, parcours dans les arbres, hamac, bidons à transvaser),
  métro (portillons, rame qui emmène d'un quai à l'autre), collège (cinq salles, corde, chaise à roulettes, béchers), musée (dinosaure, Hanoï à 4 disques, engrenages, lunette à cadran d'angles).
  `L.cast` refuse une tenue inconnue ; `gearParts` (roues dentées) est dans `world/lieu-fx.js`. Souvenirs (game/cosmetics.js) pas encore faits pour ces six lieux.
- v32 (en cours) : stade (tour de piste, sprint, saut en longueur, podium), aéroport (avion qui décolle et se repose, hélicoptère, tour de contrôle), gare (train d'un quai à l'autre, draisine, locomotive).
  `trajetAt` (world/lieu.js) : un point le long d'un trajet en 3D. Les tests fêtes, livraisons et enquêtes ouvrent les grilles (`C.gates`) avant de vérifier.
- v32 (lot 2) : île au trésor (radeau, boussole à cadran d'angles qui déverrouille le coffre), désert (dromadaire, planche de sable sur la dune, tour de guet, outres), base lunaire (rover, saut, fusée, antenne à cadran).
  Attention : au plus 4 niveaux de sol peint (`zOf`) : sur un site, pas de disque de fond sous un cadran (anneau + graduations seulement).
- v32 (lot 3) : marché (triporteur, balance, caisse, cageots = Hanoï, arrosoirs à transvaser), jardin à la française (barque, tondeuse, jet d'eau, horloge florale, labyrinthe de buis, symétries),
  ruines romaines (char, grue à roue, aqueduc, borne en chiffres romains, corde à treize nœuds, Pythagore). Suite complète verte sur les lots 1 et 2, poussés et mis en ligne.
- v32 (lot 4) : Far West (diligence, wagonnet de la mine, taureau mécanique, coffre à cadran d'angles, pourcentages), volcan (funiculaire du cratère, luge de cendres, geyser, coulée de lave),
  vignoble (tracteur, pressoir, fouloir, mise en bouteilles, bonbonnes à transvaser, fractions). `L.lava(pts, w)` : une coulée infranchissable sauf par un pont, qui garde ses couleurs (l'eau, elle, prend celles du thème).
- v32 (lot 5) : minigolf (force du coup à choisir, bande, moulin, viseur à cadran d'angles, nénuphars), chantier (nacelle de la grue, échafaudage, pelleteuse, toupie, Hanoï à 4 dalles, volumes),
  dépôt de bus (bus n° 12, portique de lavage, pont élévateur, horaires, pneus = Hanoï, bidons à transvaser). Tous les sites de la sélection sont faits, sauf la foire.
- v32 (lot 6) : bibliothèque (échelle roulante, chariot, fichier à cotes décimales, livre secret qui ouvre la réserve), supermarché (caddie, transpalette, balance, promos, pyramide de conserves, expressions littérales),
  hôpital (fauteuil, brancard, radio, moniteur cardiaque, moyenne / médiane / étendue, doseur à transvaser).
- v32 (lot 7) : piscine (ligne d'eau où l'on nage, toboggan en spirale, bain à bulles ; 1 carreau = 2,5 m), gymnase (escalade, trampoline, poutre, corde, navette), théâtre (trappe, rideau, monte-décor, fonctions, Thalès, probabilités).
  Moteur : `L.pool` (bassin rectangulaire), emprise des traits peints (`L.line`) corrigée. Un lieu doit avoir au moins 3 repères (`L.poi`) pour le service « chemin », et un chapardeur a besoin de place sur les deux axes.
- v32 (lots 8 et 9) : restaurant (chariot de desserts, four à pizza, fractions), bateau pirate (vigie, planche, cabestan, canon à charge, barre à cadran, Pythagore), sous-marin (périscope, sas où l'on sort nager, barre de plongée, relatifs),
  aquarium (tunnel de verre, scaphandre, toboggan de glace des manchots, équations), laboratoire (soufflerie, machine à éclairs, puissances de 10). Moteur : `L.deck` (passage au sec que le lieu dessine lui-même).
  Une coque (bateau, sous-marin) : la mer l'entoure en deux nappes, elle ne passe pas dessous (l'eau se dessine par-dessus les sols peints).
- v32 (lot 10) : fête foraine et usine refaites en lieux (repère de 0 à 18, mêmes identifiants, mêmes enquêtes, mêmes adresses pour les chapitres d'aventure) : Grande Roue, manège, autos tamponneuses, tour de chute ;
  grand tapis roulant, chariot élévateur, échelle du silo, engrenages, presse. `L.poi(…, at)`. Toute la sélection est faite.

- v33 : relecture des 60 enquêtes (plus de 120 textes corrigés), affichage contrôlé sur six tailles d'écran, étiquettes qui ne se recouvrent plus, pièces du Compas toutes différentes, livret PDF (`npm run livret`).
- v34 : livraison remise à zéro au chargement d'une ville (les animaux disparaissaient si on rechargeait la ville, et c'était l'échec rare d'`express.js`), piste des autos à l'échelle (30 m × 20 m), dialogues en deux colonnes sur téléphone couché, messages brefs sur la barre du haut, trajets sans saut (testé dans `lieux.js`).
- v35 : un clic sur un objet (et plus seulement sur sa pastille) y mène et l'actionne, de n'importe quel côté (`useGadget`, `gadgetAt`, `gadgetBeside`) ; témoins pile au point de l'énigme quand il est libre ;
  trajets au clic qui n'échouent plus contre un personnage, une voiture arrêtée ou un angle.

- v36 : bouton « Laisser repartir l'animal » (il retourne à son point, comme un animal échangé) ; énoncés « tout près du point » quand le témoin est à côté ; détective et passants contournent une voiture arrêtée et ne restent plus coincés dedans (`pushOutOfVehicles`, `roundVehicle`).

- v37 : ce qui vole (montgolfière, oiseaux) n'est plus découpé au bord de la ville et s'éloigne en rapetissant ; la fiche se signale à chaque nouvel énoncé (`tickCard`).

- v38 : le chien perdu d'un passant attend à son point dès l'arrivée (il n'apparaissait qu'une fois le service accepté), hors des rues et loin des lieux de l'enquête ; croisé avant, son collier dit à qui le ramener.
- Idées à choisir par Rémy : catalogue « Comment trouver une abscisse et une ordonnée » (artefact 20969e63-e8b3-4943-822e-b0d4181afdef, source hors dépôt), dont le réglage « priorités opératoires » en 5e.

- v39 : sacoche et messages codés. Neuf enquêtes ont une étape à code, dans le thème du lieu (chiffres romains aux ruines, mayas au temple, égyptiens au musée, morse à la plage, braille à la bibliothèque, lampions à la foire, encre invisible au laboratoire, rébus au marché, anagrammes au collège). La sacoche se vide à chaque enquête ; les fiches « Méthodes » du Carnet sont gratuites.
- v39 : ce qui roule n'écrase plus personne (`makeWay` / `comeBack` dans `game/gadgets.js`) ; les habitants qui demandent un service et le chien perdu ne s'installent plus sur un trajet (`scanRides`, `onTrack`). Vignoble redessiné : pieds de vigne feuillus avec grappes, piquets et fils, tracteur à roues qui tournent, remorque chargée, caisses, hottes, table des vendangeurs, cyprès.
- Décidé avec Rémy, à faire : réglage « Coordonnées à calculer » (types d'énigmes choisis par le professeur selon le niveau, fréquence jamais / parfois ≈ 1 étape sur 5 / souvent, fiche Méthode pour chaque type) ; puis nouveaux modèles express et famille A (station, laboratoire, usine, collège). Sa sélection est dans le catalogue d'idées.
- v40 : les 23 sites en plein air ont un sol habité. `L.dress` sème du petit mobilier rond et solide dans le thème du lieu (rochers, buissons, souches, troncs, ballots, fûts, pneus, tubes, tourets, cactus, châteaux de sable, bonshommes de neige, massifs de fleurs…) ; `L.details` sème ce sur quoi l'on marche (touffes, fleurs, cailloux, champignons, coquillages, gravats, cratères).
- v41 : train de la gare redessiné (toit bombé, fenêtres, portes, bogies). Réglage « 🧮 Coordonnées à calculer » (menu, Pour l'enseignant ; `game/calc.js`, `ui/calc-panel.js`). Fréquence jamais / parfois (1 sur 5) / souvent (1 sur 2) / dès que possible ; 35 sortes de calculs cochables, chacune à partir de son niveau (priorités, parenthèses, crochets, programmes de calcul, calcul à trou, relatifs, décimaux, quotient et reste, fraction à simplifier, PPCM/PGCD, date, nombre premier, dizaines, puissances de 10, proportionnalité, devinette, table, expression, formule de tableur, script en blocs, fonction, antécédent, égalité à tester, deux affiches, parenthèses à placer, témoin qui se trompe, recette, horloge arrêtée, croisement de deux trajets). Fausse piste expliquée pour les priorités ; fiche Méthode gratuite pour chaque sorte ; imposable par la page (`calcul=`, `calculs=`). Seules les 97 étapes qui donnent leur point en clair sont concernées.
- v42 : bus du dépôt et avions de l'aéroport redessinés (toit bombé, vitres, roues debout ; fuselage rond, ailes en flèche, réacteurs, train d'atterrissage).
- v43 : façades du Far West habillées (fronton à gradins, fenêtres, portes battantes, balustrade, tonneau, lanterne, barre d'attache) ; sortes de calculs « compte est bon » et « score du match » ; modèle d'affaire express `calcul` (le point se calcule, sortes du niveau).
- v44 : une étape « lettres et fonctions » écrite à la main dans quatre enquêtes : station (formule de tableur et script, 5e), collège (expression et égalité à tester, 5e), laboratoire (expression avec relatifs et équation, 4e), usine (image et antécédent, 3e). 337 étapes.
- v45 : animaux arrondis — enclos (`world/rides.js` : chaque boîte devient un galet ou un boudin, pattes cylindriques, yeux), chiens, chats, oiseaux et canards (`MESH.ball`, `MESH.cyl`, `pushBall` dans `render/actors.js` : museau, truffe, oreilles, bouts de pattes), montgolfière ronde. Seize salles meublées par `L.dress({ on: 'tout' })` avec du mobilier d'intérieur (plante, ficus, tabouret, poubelle, fauteuil, lampadaire, ballon, plot, conserves, bonbonne, jarre, bouée, projecteur). Le temple et le sanctuaire du Totem ne sont pas meublés (pièges).
- v46 : meubles redessinés — `L.chair` et `L.desk` (`world/lieu.js`) ; restaurant (nappe qui tombe, assiettes, verres, bouquet, chaises), collège (tables sur pieds, chaises, cahiers), hôpital (lits à roulettes, oreiller, couverture bombée, barreaux) ; camion-citerne de l'aéroport à citerne ronde.
- v47 : neuf allures de personnages essayées (arrondis, pâte à modeler, dessin animé, aplats…) et montrées à Rémy : il préfère les cubes, on ne change rien, les essais sont retirés du code. Objets redessinés : sièges coques de l'hôpital, fauteuils du théâtre, tribune du stade (coques et spectateurs ronds), palettes de fûts de l'usine, étals (fruits ronds, meules, bouquets), terrasses de café (tabourets, verres), palmiers (tronc courbe lisse, noix de coco, palmes qui retombent). Le grand huit passe au-dessus des têtes (`ride.over`) : personne ne s'écarte.
- v47 (suite) : les passants libèrent tout le couloir d'un trajet dès son départ (`clearTrack`), quelle que soit sa vitesse ; pas d'habitant qui demande un service pendant le tutoriel (il prenait parfois la place du passant à qui parler).
- v48 : derniers objets en boîtes arrondis — engins du chantier (chenilles et galets, roues debout, phares, gyrophares, contrepoids), gondoles du supermarché (bouteilles, bocaux, melons sur le dessus), bateaux (cheminée, bouée, bancs et rames de la barque), abribus (poteaux ronds, toit bombé), poubelles de tri rondes. Les bâtiments et les personnages gardent leur style en cubes (choix de Rémy).
- v49 : rayons du supermarché garnis de produits ronds sur trois étagères ; bancs publics à lattes et pieds de fonte ; voitures garées à habitacle arrondi et roues rondes ; cabines des bateaux à toit bombé, bouées des deux bords.
- v50 : les casse-tête se jouent dans le décor (`game/tabletop.js`, `pushTable` dans `render/actors.js`) : un guéridon apparaît devant le détective, la caméra se rapproche. Tours de Hanoï : vrais disques ronds qui se soulèvent, traversent et se posent. Récipients : fontaine, deux bocaux de verre où l'eau monte, bonde, filet d'eau. On touche d'où l'on prend puis où l'on pose (ou touches 1 à 4) ; barre du bas avec le but, les coups, les messages. L'ancienne fenêtre (`ui/minigames.js`) est supprimée. Demandé ensuite par Rémy : des mondes fantaisistes (île volante, royaume des bonbons, cité sous-marine, forêt enchantée — un seul d'abord, très soigné) avec des fonctions : machines à nombres dans le décor, graphique affiché à lire, étapes écrites.
- v51 : premier monde de conte, la forêt enchantée (`cities/foret.js`) : machine à nombres, graphique à lire (`game/graph.js`), grimoire, puits, harpe, fioles (transvasement), chapeaux (Hanoï), pierres de lune ; tenues lutin et fée ; guéridon posé du côté dégagé.
- v52 : trois autres mondes de conte — l'île aux nuages (`nuages.js`, 3e), le royaume des bonbons (`bonbons.js`, 5e), la cité sous les mers (`abysses.js`, 4e) ; la machine à nombres et le panneau du graphique passent dans `world/conte.js` ; `bg` pour un site, `L.pond(…, { fige })` ; un souvenir par monde.
- v53 : Hanoï — on touche la tour elle-même (le disque monte au-dessus du piquet, les tours où l'on peut le poser passent au vert), disques habillés (`game.skin` : chapeaux, étages de gâteau, anneaux) ; machine à nombres : « Un autre nombre » (pavé libre, `choose.free`) ; sorte de calcul A9 « La lecture d'un graphique » avec le bouton « 📈 Graphique » de la fiche ; les animaux (`animAnimals`) s'arrêtent devant le détective et les promeneurs ; un souvenir pour chaque lieu ; le lac figé garde sa couleur sur le plan ; fenêtres des maisons rondes tournées vers la caméra.
- v54 : les pièces d'un casse-tête (`prop()` d'une manipulation) quittent le décor tant que la table est ouverte (15 casse-tête) ; A9 : droites qui traversent tout le graphique, bouton 📈 réduit à son icône.
- v55 : trois mondes de conte de plus — le château des glaces (`glaces.js`, 6e : décimaux, durées, symétrie, graphique en ligne brisée), la planète des robots (`robots.js`, 4e-3e : puissances, calcul littéral, courbe de 0,5x²), le pays des dinosaures (`dinos.js`, 6e-5e : grands nombres, échelles) ; figures à regarder (`game/figures.js`) : horloge arrêtée, domino, tableau d'affichage, table effacée, affiches, cadenas, graphique ; les sept derniers casse-tête quittent le décor quand on joue (`L.atTable`), Hanoï habillés partout (`skin.fem` pour un nom féminin) ; tableaux des dialogues stylés (`dlg-table`) ; une étape qui redit son point en toutes lettres n'est plus transformée en calcul.
- v56 : le nom d'un personnage ne s'affiche plus tant qu'on ne le connaît pas (témoin trouvé, personne à qui l'on a parlé, personne qui propose une épreuve) ; debug : case « vue de l'élève ».
- v57 : remarques des testeurs (bouton 💬, rapport conservé et partageable) ; appli Android (`android/`, fabriquée par GitHub Actions, déposée sur la branche `apk`).
- v58 : tablette — la manette tactile ne recouvre plus le plan ; vue « Dans ses pas » à la manette : zone morte, virage progressif et plus lent, pas de course ; neige : axes, nombres et quadrillage restent lisibles (sortes 1,02 et 1,05 dans `render/gl.js`) ; trois boutons de vue : iso, dessus, dans ses pas.
- v59 : la découverte — au bon point la caméra plonge, ce qui cache le point s'efface, la trace du voleur apparaît (48 étapes ont leur trace, `game/traces.js`) et reste au sol, dessinée aussi dans la fenêtre ; le voleur caché jaillit de sa cachette ; indices parasites dans chaque lieu ; un passant sur lequel on clique s'arrête et attend le détective ; l'eau se calcule en haute précision (vagues en pavés sur tablette, `FS_W` dans `render/gl.js`).
- v60 : relief dans un lieu (`L.relief`, terrasse du château des glaces) ; glaces, robots et dinosaures ont leur propre plan et leurs propres coordonnées ; figures de l'énoncé sur chevalet dans la ville ; interroger un mauvais témoin coûte une étoile ; traces de pattes à Mont-Gradin, Butte-Carrée et Mégapole.
- v61 : profils de joueurs (« Qui joue ? », une partie par joueur) ; présentation du jeu pour un nouveau joueur, puis tutoriel où ce qu'il faut toucher clignote, puis le menu.
- v62 : la maison du détective (salon, jardin, bureau, grenier) : trophée automatique par enquête, vitrine du Compas d'Or, 31 meubles posés par leurs coordonnées, 17 animaux à adopter ; les compagnons quittent la garde-robe ; `makeRingPart` (vrais anneaux : bouées et cratères des lieux n'étaient que des éclats) ; la calculatrice et « Coordonnées à calculer » s'ouvrent de nouveau (deux éléments portaient le même `id`) ; renommer et supprimer un joueur se font dans sa carte, sans fenêtre du navigateur. Le lit et la bibliothèque sont en place dès le début ; quinze livres de casse-tête à manipuler, tous ouverts dès le début (131 énigmes : carrés et égalités d'allumettes, pièces voyageuses, tirelire, pile ou face, d'un seul trait, traversées et grenouilles, lampes, cubes, triangles, échecs avec un petit moteur, balances, pyramides, sudokus), toutes résolues par le test ; étagère en bois et tapis de jeu.
- v63 : passage en revue par quatre agents (code, bibliothèque, maison, nouveau joueur). Corrigé : montants de la tirelire, place de l'escalier gardée, pièce gagnée qui reste ouverte quand on rejoue, cœurs figés, traversée relancée sans fin, indices inexacts, accords des meubles, solveur des carrés (gel d'une seconde), remboursement des compagnons achetés en v61, sauvegarde abîmée, clavier sous les panneaux ; 7 à crochet accepté, pavé numérique toujours à l'écran, allumettes plus faciles à toucher, pièce ou allumette « en main » annoncée, flèche sur la barque, ordre des énigmes. Emojis : seulement ceux d'Android 8 (`tools/emojis.mjs`).
- v64 : suite des retours. Tutoriel et bulles écrits selon l'appareil (`fingers()`, `game/state.js`) ; sur téléphone droit la vue se centre sous la fiche dépliée (`S.cardPush`) ; une erreur en grande enquête est expliquée comme en express (`explainMiss`) et comptée dès qu'elle est faite (sauvegardée) ; un témoin ne se questionne plus par un toucher égaré quand l'étape en cherche un ; pas de neige sur les cases de Pythagoria (`C.noSnow`) ; carnet : résultats d'abord, Compas replié, méthodes à la fin ; questions simples pendant l'entraînement (`QEASY`) ; réglages de l'enseignant repliés dans le menu.
- v65 : manette tactile ralentie : elle ne fait plus courir (poussée à fond, elle déclenchait la course), sa vitesse maximale est de 1,2 carreau par seconde et elle est progressive (`JOY_MAX`, `ui/input.js`). Tutoriel « Un lieu » : on va à l'adresse du lieu, le point de son étiquette (`poiAt`), et la consigne donne ce point. Règle : le premier point se voit dès qu'il est posé (au doigt, rien ne survole le plan).
- v66 : **l'interface simple**, pour tout le jeu (la mère de Rémy s'était perdue dès le début : trop de texte, trop de boutons). Une phrase en bas, « Aide-moi », un gros bouton ; l'interface complète reste dans le menu. Le départ guidé (vu de dessus, puis en relief, tourner, zoomer) remplace la présentation et le tutoriel. Les 379 étapes des enquêtes, les affaires express et les chapitres de l'aventure sont réécrits en phrases courtes, avec les mêmes maths. L'aide accompagne pas à pas ; les outils et la vie des villes arrivent un par un ; menu et accueil allégés. Corrigé au passage : un graphique se relit autant qu'on veut, le sable des plages n'est plus à l'ombre, on va à côté d'un bâtiment au lieu d'être refusé, quitter le départ pour un autre chapitre de l'aventure.
- v67 : la découverte ne perce plus de trou rond dans les maisons : si le point est caché, la caméra se relève ou tourne (30 étapes sur 379 ; `game/sight.js`) ; plus de question à la fin d'une enquête.
- v68 (retours des enfants) : l'énoncé se lit ligne par ligne, l'abscisse en rouge, l'ordonnée en bleu, l'histoire en petit (`ui/paint.js`) ; une erreur fait clignoter la ligne à revoir ; la réplique trouvée passe dans la bulle, sans fenêtre ; le jeu appelle le joueur par son prénom. Le départ se joue sur la Clairière, une île presque vide où les axes poussent l'un après l'autre. Bouton « Plan » (`game/plan.js`). Un véhicule arrêté sur le point visé : le détective s'écarte et attend. On refait une enquête sans rien perdre, avec un chrono, des records et de nouveaux calculs (`game/reprise.js`, `game/variantes.js`). On fouille cadeaux, caisses, poubelles… (`game/fouille.js`). Page de suivi pour les parents (`game/suivi.js`, `ui/suivi-panel.js`). Maison : trophées, meubles et animaux en 3D (`ui/vitrine.js`).
- v69 (les notions d'abord en plus simple) : dix-huit leçons sur la Clairière (`game/lecons.js`), proposées la première fois qu'une étape demande la notion, à revoir depuis l'accueil. Le moteur des scènes de l'île est à part (`game/ile.js`). Sans leçon pour l'instant : aires et volumes, durées, vitesses, PGCD et PPCM, angles, Pythagore, lecture d'un graphique.
- v70 (un immeuble et son ascenseur) : le Grand Hôtel, 68e enquête, six étages de −2 à 3 (`cities/hotel.js`, `game/etages.js`, `world/immeuble.js`, `ui/lift-panel.js`). Un chapardeur qu'un train ou un chariot a fait s'écarter ne perd plus son point de départ (`game/gadgets.js`) ; sept chapardeurs partaient d'un point hors du quadrillage, où aucune balise ne pouvait les attendre.
- v71 : la place de l'Étoile montre ses axes et son quadrillage, prolongés dans le vide autour de l'île ronde (`C.gridOut`) ; les nombres des axes grossissent quand on s'éloigne ; un nom de lieu ne passe plus sous l'étiquette du détective.
- v72 : l'aide ne donne plus la réponse. Leçons : essais tirés au hasard, exemple avec d'autres nombres, essai refait quand la réponse a été montrée ou trouvée en tâtonnant, notion proposée de nouveau quand elle n'est pas acquise. Enquêtes : « On cherche ensemble » (`game/cherche.js`), une coordonnée à la fois. La petite carte où l'on dessine revient dans l'interface simple et entre dans les leçons ; brouillon simplifié, nombres lisibles sur un téléphone, mise en page pour un téléphone couché. Sur la Clairière, on peut se tenir sur les points du bord (`marge`).
- v73 : un écran de chargement au lancement ; l'interface complète ne s'aperçoit plus le temps que le jeu démarre.

## Reste à faire

- Décors : bâtiments et personnages restent en cubes (choix de Rémy).

- Les figures (horloge, domino, affiches…) s'ouvrent depuis la fiche : elles ne sont pas des objets posés dans la ville.
- Vérifier à l'œil, en jouant, les trajets où l'on est emmené (seules des images fixes ont été regardées).
