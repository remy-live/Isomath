# Consignes pour les assistants de code

- Lire `README.md` (organisation, conventions, ajout de contenu) avant de modifier le projet.
- Code propre, pas de rustines : corriger la cause, au bon endroit.
- Ne pas écrire les imports à la main : après tout ajout ou déplacement d'une fonction exportée, lancer `npm run imports`.
- Avant de conclure : `npm test` doit être vert (imports, construction, enquêtes résolubles, circulation, collisions du détective).
- Les identifiants de ville (`id`) servent de clés de sauvegarde : ne pas les renommer.
- Textes du jeu en français, adaptés au collège ; vérifier l'exactitude mathématique de chaque énoncé, indice et réponse. Pas de points cardinaux dans les énigmes : on parle d'abscisse et d'ordonnée.
- Tout objet solide ajouté à une ville déclare son emprise au sol (`colRect` / `colCirc`), et rien ne se construit sur une chaussée ou un trottoir.
