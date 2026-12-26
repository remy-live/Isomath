# Consignes pour les assistants de code

- Lire `README.md` (organisation, conventions, ajout de contenu) avant de modifier le projet.
- Code propre, pas de rustines : corriger la cause, au bon endroit.
- Ne pas écrire les imports à la main : après tout ajout ou déplacement d'une fonction exportée, lancer `npm run imports`.
- Avant de conclure : `npm test` doit être vert (imports, faces coplanaires, construction, enquêtes résolubles, circulation, collisions du détective).
- Les identifiants de ville (`id`) servent de clés de sauvegarde : ne pas les renommer.
- La taille du jeu se demande à `ecranL()`, `ecranH()` et, dans les styles, à `var(--jw)`, `var(--jh)` : jamais `innerWidth` ni `100vw` (la zone de debug prend une partie de la fenêtre).
- Textes du jeu en français, adaptés au collège ; vérifier l'exactitude mathématique de chaque énoncé, indice et réponse. Pas de points cardinaux dans les énigmes : on parle d'abscisse et d'ordonnée.
- Tout objet solide ajouté à une ville déclare son emprise au sol (`colRect` / `colCirc`), et rien ne se construit sur une chaussée ou un trottoir.
- Un lieu (cirque, jungle, galerie, temple…) n'est pas une ville : pas de `gridCity`, ni rues ni voitures. Il se construit avec `makeLieu` (`world/lieu.js`), en site sans rues ou en intérieur fermé, avec beaucoup de manipulations (`L.gadget`, `game/gadgets.js`) ; chaque manipulation donne un point libre où se tenir, et `tests/scenarios/lieux.js` doit rester vert.
- Deux faces de couleurs différentes ne sont jamais dans le même plan au même endroit (elles clignotent) : `npm run coplanar` le vérifie pour les dessus horizontaux ; pour un anneau, des morceaux jointifs (`makeArcBlockPart`), pas des boîtes tournées.
