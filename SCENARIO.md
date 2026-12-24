# IsoMacro — scénario complet

_Fichier généré par `npm run scenario` à partir du code : ne pas le modifier à la main._

Coordonnées dans le repère de chaque ville (abscisse ; ordonnée). L'échelle de chaque ville est donnée avec elle.

## 🌱 Le Hameau — « Premiers pas »

Identifiant : `hameau` • pièce à retrouver : la première vis • 1 carreau = 100 m • Chemins : 3 et 3

> Bienvenue au Hameau, détective ! Deux chemins, quatre terrains : c'est tout petit, parfait pour apprendre. Chaque point a deux nombres : son abscisse (sur l'axe rouge) et son ordonnée (sur l'axe bleu).

### Étape 1 — Le croisement (6e)

- **Énoncé** : La boulangère t'attend au croisement des deux chemins : le point (3 ; 3). Abscisse 3, ordonnée 3.
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La boulangère).
- **Indice** : Avance tout droit : tu es déjà sur le chemin d'abscisse 3. Arrête-toi quand l'ordonnée vaut 3.
- **Ce qu'on apprend** : « Bonjour ! Quelqu'un a pris ma recette secrète. Il est parti sur ce chemin : même ordonnée que moi, mais son abscisse vaut 5. »

### Étape 2 — L'abscisse change (6e)

- **Énoncé** : Le voleur a gardé la même ordonnée que le croisement (3 ; 3), mais son abscisse vaut 5. Va à ce point.
- **Réponse** : aller en **(5 ; 3)** et inspecter.
- **Indice** : L'ordonnée reste 3 : tu restes sur le même chemin. L'abscisse 5 se lit sur l'axe rouge.
- **Ce qu'on apprend** : De la farine par terre ! Tu es au point (5 ; 3) : abscisse 5, ordonnée 3.

### Étape 3 — L'ordonnée change (6e)

- **Énoncé** : Les traces de farine repartent vers l'autre chemin. Le voleur se cache au point d'abscisse 3 et d'ordonnée 5.
- **Réponse** : aller en **(3 ; 5)** et inspecter (témoin : Le Chaton Farine).
- **Indice** : Reviens au croisement (3 ; 3), puis prends le chemin d'abscisse 3 jusqu'à l'ordonnée 5.
- **Ce qu'on apprend** : Le Chaton Farine ! « Miaou… Je voulais juste un croissant. Tiens, ta recette, et une vis du Compas d'Or en prime. »

## 🍀 Les Quatre-Chemins — « Le Bouquet envolé »

Identifiant : `chemins` • pièce à retrouver : la deuxième vis • 1 carreau = 100 m • Chemins : 3 et 6

> Aux Quatre-Chemins, il y a quatre croisements. Attention à l'ordre : dans (3 ; 6), le premier nombre est l'abscisse, le second est l'ordonnée. (6 ; 3), ce n'est pas le même point !

### Étape 1 — La fleuriste (6e)

- **Énoncé** : La fleuriste t'attend au croisement (3 ; 6) : abscisse 3, ordonnée 6.
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : La fleuriste).
- **Indice** : L'abscisse d'abord : reste sur le chemin d'abscisse 3. Puis avance jusqu'à l'ordonnée 6.
- **Ce qu'on apprend** : « Mon plus beau bouquet a disparu ! Le voleur s'est trompé de croisement : il cherchait (3 ; 6), il est allé en (6 ; 3). »

### Étape 2 — Dans l'autre sens (6e)

- **Énoncé** : Le voleur a inversé les deux nombres : il est allé au point (6 ; 3). Abscisse 6, ordonnée 3.
- **Réponse** : aller en **(6 ; 3)** et inspecter.
- **Indice** : Cette fois l'abscisse vaut 6 (axe rouge) et l'ordonnée vaut 3 (axe bleu) : c'est le croisement de l'Épicerie.
- **Ce qu'on apprend** : Un pétale devant l'Épicerie ! (6 ; 3) et (3 ; 6) sont bien deux points différents.
- **Question** : Dans le point (6 ; 3), quel nombre est l'ordonnée ? → **3** (Le second nombre est l'ordonnée : ici, 3. Le premier, 6, est l'abscisse.)

### Étape 3 — Deux carreaux plus loin (6e)

- **Énoncé** : Depuis (6 ; 3), le voleur a continué sur le même chemin : son abscisse a augmenté de 2, son ordonnée n'a pas changé.
- **Réponse** : aller en **(8 ; 3)** et inspecter.
- **Indice** : 6 + 2 pour l'abscisse ; l'ordonnée reste 3.
- **Ce qu'on apprend** : Encore un pétale ! 6 + 2 = 8 : tu es au point (8 ; 3).

### Étape 4 — Le dernier croisement (6e)

- **Énoncé** : Le voleur se cache au seul croisement que tu n'as pas encore vu de près : son abscisse et son ordonnée valent toutes les deux 6.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le Chat Pétale).
- **Indice** : Les quatre croisements sont (3 ; 3), (3 ; 6), (6 ; 3) et (6 ; 6).
- **Ce qu'on apprend** : Le Chat Pétale ! « Miaou… C'était pour offrir. Tiens, le bouquet, et une vis du Compas d'Or. »

## 🏡 Petit-Repère — « L'Étui disparu »

Identifiant : `village` • pièce à retrouver : l'étui • 1 carreau = 100 m • Rues : 4, 9 et 14

> Bienvenue à Petit-Repère, détective stagiaire ! Une affaire toute simple : l'étui du Compas d'Or a disparu de l'école. Pour retrouver le voleur, il suffit de bien lire les coordonnées : l'abscisse d'abord, l'ordonnée ensuite.

### Étape 1 — La maîtresse (6e)

- **Énoncé** : La maîtresse t'attend tout près du carrefour de coordonnées (4 ; 4) : abscisse 4, ordonnée 4. Va la voir !
- **Réponse** : aller en **(4 ; 4)** et inspecter (témoin : La maîtresse).
- **Indice** : L'abscisse se lit sur l'axe rouge, l'ordonnée sur l'axe bleu. Ici, les deux valent 4.
- **Ce qu'on apprend** : « L'étui était sur mon bureau ce matin ! J'ai vu une ombre filer vers la Mairie : au point d'abscisse 9 et d'ordonnée 4. »

### Étape 2 — Devant la Mairie (6e)

- **Énoncé** : Le voleur a filé vers le point d'abscisse 9 et d'ordonnée 4. Va inspecter ce point.
- **Réponse** : aller en **(9 ; 4)** et inspecter.
- **Indice** : Depuis (4 ; 4), l'ordonnée ne change pas : reste sur la même rue et avance jusqu'à l'abscisse 9.
- **Ce qu'on apprend** : Des traces de pattes devant la Mairie ! Abscisse 9, ordonnée 4 : c'est bien le point (9 ; 4).
- **Question** : Dans (9 ; 4), quel nombre est l'abscisse ? → **9** (On écrit toujours l'abscisse en premier : dans (9 ; 4), l'abscisse est 9 et l'ordonnée est 4.)

### Étape 3 — Les traces de pattes (6e)

- **Énoncé** : Les traces partent du point (9 ; 4) : l'abscisse augmente de 5, puis l'ordonnée augmente de 5. Où mènent-elles ?
- **Réponse** : aller en **(14 ; 9)** et inspecter (témoin : L'épicière).
- **Indice** : Abscisse : 9 + 5. Ordonnée : 4 + 5.
- **Ce qu'on apprend** : « Un chat masqué est passé devant mon épicerie ! » 9 + 5 = 14 et 4 + 5 = 9 : les traces mènent en (14 ; 9).

### Étape 4 — Le message de l'affiche (6e)

- **Énoncé** : L'épicière : « Il a griffonné quelque chose sur l'affiche « Chat perdu », dans le square, près du point (6 ; 10). » Va lire l'affiche (bouton d'action), puis rends-toi où elle l'indique.
- **Réponse** : aller en **(4 ; 14)** et inspecter (témoin : La boulangère).
- **Indice** : Place-toi devant le panneau d'affichage du square et appuie sur Espace. Le message donne une abscisse, puis une ordonnée.
- **Ce qu'on apprend** : « Oui, il est venu ici ! Il m'a pris un croissant et il a filé. » Le message disait (4 ; 14) : abscisse 4, ordonnée 14.

### Étape 5 — Le chien du maire (6e)

- **Énoncé** : Le chien du maire a suivi le voleur, puis il s'est perdu. Trois chiens se ressemblent : le sien attend au point d'abscisse 14 et d'ordonnée 4. Attention à ne pas inverser ! Prends-le (Espace) et ramène-le au maire, tout près du point (9 ; 4).
- **Livraison** : le chien du maire. Bon animal en **(14 ; 4)** ; leurres en (4 ; 14), (14 ; 14).
- **Destinataire** : Le maire, en (9 ; 4).
- **Indice** : Abscisse 14 sur l'axe rouge, ordonnée 4 sur l'axe bleu : c'est (14 ; 4), pas (4 ; 14).
- **Ce qu'on apprend** : « Filou ! Merci, détective. Il était bien en (14 ; 4) : l'abscisse d'abord. Mon chien a flairé le voleur : il se cache sur la rue d'ordonnée 14. »

### Étape 6 — Au milieu de la rue (6e)

- **Énoncé** : Le voleur se cache sur la rue d'ordonnée 14, tout près du point situé exactement au milieu entre la Boulangerie (4 ; 14) et le carrefour (14 ; 14).
- **Réponse** : aller en **(9 ; 14)** et inspecter (témoin : Le Chat Zigzag).
- **Indice** : Les deux points ont la même ordonnée, 14. Pour l'abscisse du milieu : (4 + 14) ÷ 2.
- **Ce qu'on apprend** : Le Chat Zigzag ! « Miaou… bien joué. Je rends l'étui. Mais le Compas d'Or, lui, est au Musée de Géomé-Ville… et mes amis y sont déjà ! »

## ▦ Géomé-Ville — « Le Vol du Compas d'Or »

Identifiant : `grid` • pièce à retrouver : la branche gauche • 1 carreau = 100 m • Canal : y = 9

> Cette nuit, le Compas d'Or a disparu du Musée des Sciences de Géomé-Ville ! Le voleur l'a démonté en plusieurs morceaux. Retrouve sa piste : chaque indice est un problème de géométrie.

### Étape 1 — Le témoin du Musée (6e)

- **Énoncé** : Commence par interroger le gardien : il t'attend devant le Musée des Sciences, tout près du carrefour de coordonnées (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le gardien du Musée).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe X rouge, l'ordonnée (2e nombre) sur l'axe Y bleu.
- **Ce qu'on apprend** : « Le voleur portait un masque… et une longue queue ! Il a tourné à angle droit pour prendre la rue x = 3, en direction du canal, et il a couru exactement 600 m. »

### Étape 2 — Tout droit vers le canal (6e)

- **Énoncé** : Depuis le carrefour du Musée (3 ; 3), le voleur a couru 600 m en ligne droite sur la rue x = 3, en direction du canal (son ordonnée augmente). Rappel : 1 carreau = 100 m. Où s'est-il arrêté ?
- **Réponse** : aller en **(3 ; 9)** et inspecter.
- **Indice** : Sur la rue x = 3, l'abscisse reste 3. 600 m = 6 carreaux, donc l'ordonnée augmente de 6.
- **Ce qu'on apprend** : Des miettes de croissant sur le Pont de Pierre ! (3 ; 3) → ordonnée + 6 → (3 ; 9).
- **Question** : Le voleur est passé de la rue y = 3 à la rue x = 3 : ces deux rues sont perpendiculaires. Quel angle forment-elles ? → **90°** (Deux droites perpendiculaires forment un angle droit : 90°.)

### Étape 3 — Le reflet dans le canal (5e)

- **Énoncé** : Les miettes viennent de la Boulangerie (3 ; 6). Un mot griffonné : « Rendez-vous au symétrique de la Boulangerie par rapport au canal. » L'axe du canal est la droite y = 9.
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : La jardinière des Serres).
- **Indice** : La Boulangerie est à 3 carreaux de l'axe. Son symétrique est à 3 carreaux de l'autre côté, sur la même perpendiculaire à l'axe.
- **Ce qu'on apprend** : « Oui, il est passé devant mes Serres ! » (3 ; 6) et (3 ; 12) sont à la même distance de l'axe y = 9 : ils sont symétriques.

### Étape 4 — À mi-chemin (5e)

- **Énoncé** : La jardinière : « Il avait rendez-vous exactement au milieu du segment qui relie l'Observatoire (15 ; 3) à la Tour de l'Horloge (9 ; 15). »
- **Réponse** : aller en **(12 ; 9)** et inspecter.
- **Indice** : Milieu : on fait la moyenne des abscisses (15 + 9) ÷ 2, puis la moyenne des ordonnées (3 + 15) ÷ 2.
- **Ce qu'on apprend** : Un ticket de bus tombé sur le Pont à Haubans ! ((15 + 9) ÷ 2 ; (3 + 15) ÷ 2) = (12 ; 9).

### Étape 5 — Demi-tour autour du Grand Pont (5e)

- **Énoncé** : Au dos du ticket : « Je file au symétrique du Marché Couvert (6 ; 15) par rapport au Grand Pont d'Euclide (9 ; 9). »
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : L'épicier).
- **Indice** : Le centre (9 ; 9) est le milieu. De (6 ; 15) à (9 ; 9) : +3 en abscisse, −6 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : « Il m'a acheté du lait… pour un chat ? » (6 ; 15) → (9 ; 9) → (12 ; 3) : deux fois le même déplacement, c'est une symétrie centrale.

### Étape 6 — Le chat de la fleuriste (6e)

- **Énoncé** : Le chat de la fleuriste s'est sauvé ! Trois chats identiques traînent dans le quartier : le sien dort au milieu du segment qui relie (4 ; 14) et (10 ; 16). Trouve-le (touche Espace pour le prendre) et apporte-le à la fleuriste, qui t'attend tout près du point (14 ; 12).
- **Livraison** : le chat de la fleuriste. Bon animal en **(7 ; 15)** ; leurres en (6 ; 11), (9 ; 11).
- **Destinataire** : La fleuriste, en (14 ; 12).
- **Indice** : Le milieu a pour abscisse (4 + 10) ÷ 2 et pour ordonnée (14 + 16) ÷ 2.
- **Ce qu'on apprend** : « Mon Pompon ! Il était bien en (7 ; 15) : (4 + 10) ÷ 2 = 7 et (14 + 16) ÷ 2 = 15. Merci, détective… Ce matin, il a vu filer quelqu'un avec un objet doré. »

### Étape 7 — Deux cercles, une cachette (6e)

- **Énoncé** : L'épicier : « Il se cache tout près d'un carrefour. Ce carrefour est à 300 m de la Tour de l'Horloge (9 ; 15) ET à 300 m du Kiosque (12 ; 12), et son ordonnée est inférieure à 15. » (distances à vol d'oiseau)
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Chat Pi).
- **Indice** : Les points à 300 m d'un lieu forment un cercle de rayon 3 carreaux. Les deux cercles se coupent en deux points : un seul a une ordonnée inférieure à 15.
- **Ce qu'on apprend** : Le Chat Pi ! « Miaou… d'accord, je rends ce morceau. Mais mes complices ont emporté les autres dans les villes voisines ! »

## ◎ Place de l'Étoile — « La Ronde du Renard »

Identifiant : `radial` • pièce à retrouver : la branche droite • Anneaux : 300 m et 600 m • 6 avenues

> Le Renard Radian tourne en rond sur la Place de l'Étoile. Ici tout est affaire d'angles : six avenues régulières partent de l'Obélisque O (9 ; 9), et deux anneaux l'entourent (rayons 300 m et 600 m).

### Étape 1 — Au centre de tout (6e)

- **Énoncé** : Rends-toi au centre de symétrie de la place : le pied de l'Obélisque, là où se rejoindraient les six avenues.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le serveur du café).
- **Indice** : C'est la place ronde surélevée, au milieu de la carte : le point O (9 ; 9).
- **Ce qu'on apprend** : « Je l'ai vu ! Il est entré sur le PETIT anneau par le carrefour (12 ; 9), puis il est ressorti au point symétrique par rapport à l'Obélisque. »

### Étape 2 — Juste en face (5e)

- **Énoncé** : Trouve le symétrique du point (12 ; 9) par rapport au centre O (9 ; 9).
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : La fleuriste).
- **Indice** : O doit être le milieu. De (12 ; 9) à O, l'abscisse diminue de 3 : diminue-la encore de 3.
- **Ce qu'on apprend** : « Il a traversé toute la place en ligne droite ! » (12 ; 9) et (6 ; 9) sont diamétralement opposés : un demi-tour, soit 180°.

### Étape 3 — Cent vingt degrés (5e)

- **Énoncé** : La fleuriste : « Il a rejoint le GRAND anneau au point (3 ; 9). Puis il a tourné de 120° autour de l'Obélisque, dans le sens des aiguilles d'une montre, sans quitter le grand anneau. »
- **Réponse** : aller en **(12 ; 14.2)** et inspecter (témoin : Le kiosquier).
- **Indice** : Un tour complet = 360°, partagé en 6 par les avenues. 120°, c'est donc deux avenues plus loin. Pars de (3 ; 9) et tourne dans le sens des aiguilles d'une montre : l'ordonnée commence par augmenter.
- **Ce qu'on apprend** : « Deux avenues plus loin, c'est bien ici : l'avenue repérée 60° ! »
- **Question** : Les 6 avenues sont régulièrement espacées. Quel angle y a-t-il entre deux avenues voisines ? → **60°** (360° ÷ 6 = 60°.)

### Étape 4 — Triangle équilatéral (5e)

- **Énoncé** : Le kiosquier : « Il parlait d'un triangle équilatéral. Ses sommets : l'Obélisque O, le point E (15 ; 9) du grand anneau… et sa prochaine étape, dont l'ordonnée est inférieure à 9. »
- **Réponse** : aller en **(12 ; 3.8)** et inspecter.
- **Indice** : OE = 600 m. Dans un triangle équilatéral, les trois côtés sont égaux et les angles mesurent 60° : cherche sur le grand anneau, une avenue plus loin que E, du côté où l'ordonnée est inférieure à 9.
- **Ce qu'on apprend** : Une empreinte de patte ! O, E et ce point forment bien un triangle équilatéral de côté 600 m.

### Étape 5 — Le chien du kiosquier (6e)

- **Énoncé** : Le chien du kiosquier a fugué ! Trois chiens se ressemblent sur la place : le sien est au milieu du segment qui relie (4 ; 4) et (10 ; 8). Prends-le (touche Espace) et ramène-le au kiosquier, en (3 ; 12).
- **Livraison** : le chien du kiosquier. Bon animal en **(7 ; 6)** ; leurres en (4 ; 2), (6 ; 2).
- **Destinataire** : Le kiosquier, en (3 ; 12).
- **Indice** : Le milieu a pour abscisse (4 + 10) ÷ 2 et pour ordonnée (4 + 8) ÷ 2.
- **Ce qu'on apprend** : « Médor ! Il était en (7 ; 6), au milieu de (4 ; 4) et (10 ; 8). Merci ! Il aboyait après un drôle de passant qui tournait autour de la place. »

### Étape 6 — Un quart de tour (6e)

- **Énoncé** : Près de l'empreinte, un message : « Rendez-vous sur le PETIT anneau (rayon 300 m). Pars du carrefour (12 ; 9) et fais un quart de tour dans le sens inverse des aiguilles d'une montre. »
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Renard Radian).
- **Indice** : Un quart de tour = 90°. En partant de (12 ; 9) dans le sens inverse des aiguilles d'une montre, on arrive sur l'avenue verticale, 3 carreaux au-dessus du centre (même abscisse que O, ordonnée + 3).
- **Ce qu'on apprend** : Le Renard Radian ! « Bien joué, détective… je tournais en rond de toute façon. Voici mon morceau. »
- **Question** : Quelle longueur de petit anneau a-t-il parcourue ? (périmètre d'un cercle = 2 × π × rayon) → **≈ 471 m** (Périmètre ≈ 2 × 3,14 × 300 = 1 884 m. Un quart de tour : 1 884 ÷ 4 = 471 m.)

## ≈ Port-Courbe — « Le Secret de la Baie »

Identifiant : `coastal` • pièce à retrouver : la vis centrale • 1 carreau = 100 m • Jetée : x = 12

> Une barque suspecte a accosté cette nuit à Port-Courbe. Ici les rues sont courbes, mais le quadrillage reste ton meilleur allié… avec le théorème de Pythagore et l'outil Règle.

### Étape 1 — Au bout de la jetée (6e)

- **Énoncé** : La jetée est le segment d'extrémités (12 ; 7) et (12 ; 2). Va jusqu'à son extrémité qui a la plus petite ordonnée, au pied du phare.
- **Réponse** : aller en **(12 ; 2)** et inspecter (témoin : Le gardien du phare).
- **Indice** : Compare les ordonnées des deux extrémités : 7 et 2. La plus petite est 2.
- **Ce qu'on apprend** : « Une barque a déposé quelqu'un ici, puis elle est repartie vers la bouée rouge, là-bas, au point (8 ; 5). »
- **Question** : À vol d'oiseau, quelle distance sépare le phare (12 ; 2) de la bouée rouge (8 ; 5) ? → **500 m** (Écarts : 4 et 3. Pythagore : 4² + 3² = 16 + 9 = 25 = 5². Donc 5 carreaux = 500 m.)

### Étape 2 — Un kilomètre tout rond (4e)

- **Énoncé** : Le gardien du phare : « Il a caché son sac sur la plage, à exactement 1 km du phare (12 ; 2), à l'endroit où l'abscisse vaut 4. »
- **Réponse** : aller en **(4 ; 8)** et inspecter.
- **Indice** : 1 km = 10 carreaux. Écart d'abscisse : 12 − 4 = 8. Cherche l'écart d'ordonnée d tel que 8² + d² = 10².
- **Ce qu'on apprend** : Le sac est là, sous un parasol ! 8² + 6² = 64 + 36 = 100 = 10² : le point (4 ; 8) est bien à 1 km du phare.

### Étape 3 — Le ticket du glacier (6e)

- **Énoncé** : Dans le sac, un ticket du Glacier des Vagues. Sa boutique donne sur la corniche, tout près du point (6 ; 10). Va l'interroger.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le glacier).
- **Indice** : Abscisse 6, ordonnée 10 : c'est sur la route de la corniche, devant l'auvent rose.
- **Ce qu'on apprend** : « Un drôle de client pressé ! Il voulait savoir combien mesure la corniche… »
- **Question** : Sur le plan, la corniche mesure environ 20 carreaux (1 carreau = 100 m). Quelle est sa longueur réelle ? → **2 km** (20 × 100 m = 2 000 m = 2 km.)

### Étape 4 — Le chat du marin (5e)

- **Énoncé** : Le chat du marin a quitté le bateau ! Trois chats noir et blanc se ressemblent sur le port : le sien dort au milieu du segment qui relie (5 ; 10) et (11 ; 14). Prends-le (touche Espace) et rapporte-le au marin, en (14 ; 15).
- **Livraison** : le chat du marin. Bon animal en **(8 ; 12)** ; leurres en (6 ; 8), (9 ; 8).
- **Destinataire** : Le marin, en (14 ; 15).
- **Indice** : Abscisse du milieu : (5 + 11) ÷ 2. Ordonnée : (10 + 14) ÷ 2.
- **Ce qu'on apprend** : « Moussaillon ! (5 + 11) ÷ 2 = 8 et (10 + 14) ÷ 2 = 12 : il était bien en (8 ; 12). Merci ! Il a des traces de peinture dorée sur les moustaches… »

### Étape 5 — À égale distance (6e)

- **Énoncé** : Le glacier : « Il a rendez-vous tout près du point de la corniche situé à égale distance de la Villa Mimosa (7 ; 13) et de la Villa Azur (13 ; 13). »
- **Réponse** : aller en **(10 ; 8.3)** et inspecter (témoin : La Loutre Hypoténuse).
- **Indice** : Les points à égale distance de deux points forment la médiatrice du segment. Ici, c'est la droite x = 10 : cherche où elle coupe la corniche.
- **Ce qu'on apprend** : La Loutre Hypoténuse ! « Flûte, la médiatrice m'a trahie… Tiens, voilà la vis du Compas. »
- **Question** : La médiatrice du segment [Mimosa – Azur] le coupe en son milieu. Quel angle forme-t-elle avec ce segment ? → **90°** (La médiatrice est perpendiculaire au segment : 90°.)

## ♜ Vieux-Bourg — « L'Ombre des Remparts »

Identifiant : `medieval` • pièce à retrouver : la pointe sèche • 1 carreau = 100 m • Deux ponts : x = 5 et x = 12

> Une ombre furtive a franchi la porte du Vieux-Bourg. Les vieilles pierres gardent des secrets… que seuls Pythagore et les symétries peuvent percer.

### Étape 1 — Entre les deux tours (6e)

- **Énoncé** : Le veilleur a vu l'ombre s'arrêter à égale distance de la tour T1 (3 ; 2) et de la tour T2 (15 ; 2), sur la ligne d'ordonnée 5.
- **Réponse** : aller en **(9 ; 5)** et inspecter (témoin : La fromagère).
- **Indice** : À égale distance de T1 et de T2 : sur la médiatrice de [T1T2], c'est-à-dire la droite x = 9.
- **Ce qu'on apprend** : « À la fontaine, oui ! Puis elle a marché 400 m en faisant diminuer son abscisse, et ensuite 300 m en faisant augmenter son ordonnée. »

### Étape 2 — Le raccourci de Pythagore (4e)

- **Énoncé** : Depuis la fontaine (9 ; 5) : 400 m en faisant diminuer l'abscisse, puis 300 m en faisant augmenter l'ordonnée. Où arrive-t-on ?
- **Réponse** : aller en **(5 ; 8)** et inspecter.
- **Indice** : 400 m = 4 carreaux : l'abscisse diminue de 4. 300 m = 3 carreaux : l'ordonnée augmente de 3.
- **Ce qu'on apprend** : Au pied du Pont des Marchands ! Une inscription est gravée dans la pierre…
- **Question** : À vol d'oiseau, quelle distance sépare la fontaine (9 ; 5) du point (5 ; 8) ? → **500 m** (4² + 3² = 25 = 5² : 500 m à vol d'oiseau (et non 700 m en suivant les deux côtés).)

### Étape 3 — Symétrie du Vieux Chêne (5e)

- **Énoncé** : L'inscription : « Je me cache tout près du symétrique de la tour T2 (15 ; 2) par rapport au Vieux Chêne C (9 ; 8). »
- **Réponse** : aller en **(3 ; 14)** et inspecter (témoin : Le meunier).
- **Indice** : De T2 à C : −6 en abscisse, +6 en ordonnée. Refais exactement le même déplacement à partir de C.
- **Ce qu'on apprend** : « Une ombre ? Elle a filé vers la Chapelle. » T2 (15 ; 2) → C (9 ; 8) → (3 ; 14) : C est bien le milieu.
- **Question** : « Les ailes de mon moulin font 12 tours par minute. » Combien de tours en 2 min 30 s ? → **30** (2 min 30 s = 2,5 min, et 2,5 × 12 = 30 tours (proportionnalité).)

### Étape 4 — Le chat de la fromagère (5e)

- **Énoncé** : Le chat de la fromagère a disparu ! Trois chats roux se ressemblent dans le bourg : le sien dort au milieu du segment qui relie (9 ; 15) et (13 ; 17). Prends-le (touche Espace) et rapporte-le à la fromagère, en (4 ; 14).
- **Livraison** : le chat de la fromagère. Bon animal en **(11 ; 16)** ; leurres en (11 ; 11), (8 ; 12).
- **Destinataire** : La fromagère, en (4 ; 14).
- **Indice** : Abscisse du milieu : (9 + 13) ÷ 2. Ordonnée : (15 + 17) ÷ 2.
- **Ce qu'on apprend** : « Camembert ! Il était en (11 ; 16) : (9 + 13) ÷ 2 = 11 et (15 + 17) ÷ 2 = 16. Merci, détective ! Il a griffé un voleur qui passait par les remparts. »

### Étape 5 — Cinq cents mètres de la Chapelle (4e)

- **Énoncé** : Le meunier : « Elle se cache de ce côté-ci de la rivière, à exactement 500 m de la porte de la Chapelle (9 ; 12), sur la droite x = 13, avec une ordonnée supérieure à 12. »
- **Réponse** : aller en **(13 ; 15)** et inspecter (témoin : La Fouine Médiatrice).
- **Indice** : Écart d'abscisse : 13 − 9 = 4. Il faut un écart d'ordonnée d tel que 4² + d² = 5². Deux points possibles : garde celui dont l'ordonnée dépasse 12.
- **Ce qu'on apprend** : La Fouine Médiatrice ! « Quatre, trois, cinq… encore ce triangle ! Prends la pointe du Compas, détective. »

## ✛ Île Zéro — « Le Raton des Relatifs »

Identifiant : `zero` • pièce à retrouver : la mine de crayon • Origine O au centre • abscisses et ordonnées relatives

> Sur l'Île Zéro, l'origine O (0 ; 0) est en plein centre, à la Borne Zéro. À gauche de l'axe des ordonnées, les abscisses sont négatives ; sous l'axe des abscisses, les ordonnées sont négatives. Le Raton Relatif adore brouiller les signes !

### Étape 1 — Abscisse négative (5e)

- **Énoncé** : Rends-toi au carrefour de la Bibliothèque : abscisse −3, ordonnée 3.
- **Réponse** : aller en **(−3 ; 3)** et inspecter (témoin : La bibliothécaire).
- **Indice** : Pars de la Borne Zéro : l'abscisse −3 est à 3 carreaux du côté des abscisses négatives, l'ordonnée 3 à 3 carreaux du côté des ordonnées positives.
- **Ce qu'on apprend** : « Il a consulté un livre sur les symétries, puis il est parti vers le symétrique de ce carrefour par rapport à l'axe des ordonnées. »

### Étape 2 — Miroir sur l'axe des ordonnées (5e)

- **Énoncé** : Trouve le symétrique du point (−3 ; 3) par rapport à l'axe des ordonnées (la promenade verticale).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le maître d'école).
- **Indice** : L'ordonnée ne change pas ; l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Je l'ai vu ! Il est reparti vers le symétrique de ce carrefour par rapport à l'axe des abscisses. »

### Étape 3 — Miroir sur l'axe des abscisses (5e)

- **Énoncé** : Trouve le symétrique du point (3 ; 3) par rapport à l'axe des abscisses (la promenade horizontale).
- **Réponse** : aller en **(3 ; −3)** et inspecter.
- **Indice** : Cette fois l'abscisse ne change pas ; l'ordonnée devient son opposé.
- **Ce qu'on apprend** : Un papier froissé devant le Théâtre : « J'ajoute −9 à mon abscisse et +6 à mon ordonnée. »

### Étape 4 — Additionner des relatifs (5e)

- **Énoncé** : Le voleur était au point (3 ; −3). Il ajoute −9 à son abscisse et +6 à son ordonnée. Près de quel point est-il maintenant ?
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : L'arbitre du Stade).
- **Indice** : 3 + (−9) = −6 et (−3) + 6 = 3.
- **Ce qu'on apprend** : « Il vient de filer vers le point dont les deux coordonnées sont les opposées de celles d'ici ! »
- **Question** : Sur la rue y = 3, quelle distance sépare les points (−6 ; 3) et (6 ; 3) ? → **1 200 m** (6 − (−6) = 12 carreaux, soit 1 200 m.)

### Étape 5 — Le chat du pêcheur (5e)

- **Énoncé** : Le chat du pêcheur s'est enfui ! Trois chats gris se ressemblent sur l'île : le sien est au symétrique du point (−4 ; 0) par rapport à l'origine du repère. Prends-le (touche Espace) et rapporte-le au pêcheur, tout près du point (−3 ; 0).
- **Livraison** : le chat du pêcheur. Bon animal en **(4 ; 0)** ; leurres en (3 ; −4), (6 ; −4).
- **Destinataire** : Le pêcheur, en (−3 ; 0).
- **Indice** : Le symétrique par rapport à l'origine a les coordonnées opposées : l'opposé de −4 est 4, l'opposé de 0 est 0.
- **Ce qu'on apprend** : « Sardine ! Le symétrique de (−4 ; 0) par rapport à l'origine est (4 ; 0) : c'est là qu'il dormait. Merci ! Il a vu une barque filer vers l'autre rive. »

### Étape 6 — Les opposés (5e)

- **Énoncé** : Trouve le point dont l'abscisse et l'ordonnée sont les opposées de celles de (−6 ; 3).
- **Réponse** : aller en **(6 ; −3)** et inspecter (témoin : Le Raton Relatif).
- **Indice** : L'opposé de −6 est 6 ; l'opposé de 3 est −3. C'est aussi le symétrique par rapport à l'origine O.
- **Ce qu'on apprend** : Le Raton Relatif ! « Moins par moins… je m'y perds moi-même. Voilà la mine du Compas ! »

## ⇄ Les Deux-Rives — « L'Hermine aux Vecteurs »

Identifiant : `rives` • pièce à retrouver : la molette • 1 carreau = 100 m • Fleuve : x = 9

> Nouvelle piste : aux Deux-Rives, l'Hermine Vecteur ne se déplace que par translations. Même direction, même sens, même longueur… à toi de glisser comme elle !

### Étape 1 — La même translation (4e)

- **Énoncé** : La translation qui envoie le point A (3 ; 3) sur le point B (6 ; 9) a emporté l'Hermine depuis la Gare (12 ; 3). Où a-t-elle atterri ?
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : Le chef de chantier).
- **Indice** : De A à B : +3 en abscisse et +6 en ordonnée. Applique exactement le même déplacement au point (12 ; 3).
- **Ce qu'on apprend** : « Une hermine blanche ? Elle a bondi par ici, oui ! »
- **Question** : Quelle est, à vol d'oiseau, la longueur du déplacement de A (3 ; 3) à B (6 ; 9) ? → **≈ 671 m** (3² + 6² = 9 + 36 = 45, et √45 ≈ 6,71 carreaux, soit environ 671 m.)

### Étape 2 — Le quatrième sommet (5e)

- **Énoncé** : Le chef de chantier : « Elle a dit : mon prochain arrêt est le point D tel que ABCD soit un parallélogramme, avec A (3 ; 3), B (12 ; 3) et C (15 ; 12). »
- **Réponse** : aller en **(6 ; 12)** et inspecter.
- **Indice** : Dans un parallélogramme ABCD, on va de B à C comme on va de A à D. De B à C : +3 et +9.
- **Ce qu'on apprend** : Des traces de pattes blanches ! D (6 ; 12) : les côtés opposés [AB] et [DC] sont parallèles et de même longueur.

### Étape 3 — Sur un pont (4e)

- **Énoncé** : Un message : « Je t'attends sur un pont, à exactement 500 m de D (6 ; 12), avec une ordonnée supérieure à 12. »
- **Réponse** : aller en **(10 ; 15)** et inspecter.
- **Indice** : Triplet 3-4-5 : un écart de 4 en abscisse et de 3 en ordonnée donne exactement 5 carreaux. Les ponts sont dans le prolongement des rues horizontales.
- **Ce qu'on apprend** : Une touffe de poils blancs sur la Passerelle ! 4² + 3² = 5² : (10 ; 15) est bien à 500 m de D.

### Étape 4 — Le chien du meunier (5e)

- **Énoncé** : Le chien du meunier s'est sauvé près du fleuve ! Trois chiens se ressemblent : le sien est au milieu du segment qui relie (4 ; 7) et (10 ; 11). Prends-le (touche Espace) et ramène-le au meunier, tout près du point (3 ; 3).
- **Livraison** : le chien du meunier. Bon animal en **(7 ; 9)** ; leurres en (6 ; 5), (3 ; 6).
- **Destinataire** : Le meunier, en (3 ; 3).
- **Indice** : Abscisse du milieu : (4 + 10) ÷ 2. Ordonnée : (7 + 11) ÷ 2.
- **Ce qu'on apprend** : « Farine ! (4 + 10) ÷ 2 = 7 et (7 + 11) ÷ 2 = 9 : il était en (7 ; 9). Merci ! Il a reniflé une piste qui mène au bout du chemin… »

### Étape 5 — Le dernier bond (4e)

- **Énoncé** : « Dernier bond : une translation qui enlève 4 à mon abscisse et 6 à mon ordonnée. » Elle partait du point (10 ; 15), et elle se cache tout près de son point d'arrivée.
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : L'Hermine Vecteur).
- **Indice** : 10 − 4 = … et 15 − 6 = …
- **Ce qu'on apprend** : L'Hermine Vecteur ! « Tu m'as suivie à la trace… Tiens, voilà la molette du Compas d'Or ! »
- **Question** : Quelle translation ramènerait l'Hermine à son point de départ (10 ; 15) ? → **+4 en abscisse, +6 en ordonnée** (La translation « retour » a la même direction et la même longueur, mais le sens contraire.)

## ✖ Pythagoria — « Le Chat des Tables »

Identifiant : `pytha` • pièce à retrouver : la boîte à mines • Case = abscisse × ordonnée

> Bienvenue à Pythagoria, la ville bâtie sur une table de Pythagore géante ! Les facteurs sont peints sur les bords : de 1 à 12 en rouge pour l'abscisse, en bleu pour l'ordonnée. Chaque case « vaut » leur produit. Sur la place, les étals affichent leur prix : c'est justement la valeur de leur case. Le Chat des Tables s'y cache avec la boîte à mines du Compas d'Or. Le bouton 🔢 de la fiche affiche ou cache les valeurs des cases.

### Étape 1 — Première empreinte (6e)

- **Énoncé** : Une empreinte de patte sur la case 3 × 4 : abscisse 3, ordonnée 4. Vas-y et inspecte !
- **Réponse** : aller en **(3 ; 4)** et inspecter (témoin : Le maître d'école).
- **Indice** : Compte 3 cases le long de l'axe rouge, puis 4 cases le long de l'axe bleu. Cette case vaut 3 × 4 = 12.
- **Ce qu'on apprend** : « Le chat est passé par là en récitant : 12, 24, 36… Il comptait de 12 en 12 ! »

### Étape 2 — Le facteur qui manque (6e)

- **Énoncé** : Le chat a rejoint la case d'abscisse 8 qui vaut 56. Quelle est son ordonnée ?
- **Réponse** : aller en **(8 ; 7)** et inspecter (témoin : La libraire).
- **Indice** : 8 × ? = 56 : le facteur qui manque est l'ordonnée. Récite la table de 8.
- **Ce qu'on apprend** : « Il a traversé en courant ! 8 × 7 = 56, bien vu, détective. »

### Étape 3 — Le nombre qui manque (5e)

- **Énoncé** : Le chat est ensuite allé sur la case d'abscisse 6 qui vaut 42 dans la table de multiplication.
- **Réponse** : aller en **(6 ; 7)** et inspecter (témoin : L'épicier).
- **Indice** : 6 × ? = 42 : le nombre qui manque est 42 ÷ 6.
- **Ce qu'on apprend** : « 6 × 7 = 42 ! Il a posé une caisse de 42 pommes ici… et il est reparti. »
- **Question** : Quelle autre case de la table vaut aussi 42 ? → **(7 ; 6)** (7 × 6 = 42 : on peut échanger l'abscisse et l'ordonnée, le produit ne change pas.)

### Étape 4 — Deux indices (5e)

- **Énoncé** : Le chat a dormi sur une case : le produit de ses deux coordonnées vaut 36 et leur somme vaut 13. Son abscisse est plus petite que son ordonnée.
- **Réponse** : aller en **(4 ; 9)** et inspecter (témoin : Le glacier).
- **Indice** : Les produits égaux à 36 : 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Lequel a une somme égale à 13 ?
- **Ce qu'on apprend** : « Une sieste sur la case (4 ; 9) : 4 × 9 = 36 et 4 + 9 = 13. Il est parti vers la grande diagonale… »

### Étape 5 — Le chat de la boulangère (5e)

- **Énoncé** : Le chat de la boulangère s'est perdu sur la grande place ! Trois chats se ressemblent : le sien dort sur la case de la colonne 6 (abscisse 6) qui vaut 66. Prends-le (touche Espace) et rapporte-le à la boulangère, en (9 ; 7).
- **Livraison** : le chat de la boulangère. Bon animal en **(6 ; 11)** ; leurres en (6 ; 6), (3 ; 7).
- **Destinataire** : La boulangère, en (9 ; 7).
- **Indice** : 6 × ? = 66 : le facteur qui manque est 66 ÷ 6.
- **Ce qu'on apprend** : « Brioche ! 6 × 11 = 66 : il dormait sur la case (6 ; 11). Merci, détective ! Il a vu le Chat des Tables filer vers la diagonale. »

### Étape 6 — La diagonale des carrés (5e)

- **Énoncé** : Dernier indice : le chat se cache sur la diagonale des carrés (abscisse = ordonnée), sur la case qui vaut 81.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le Chat des Tables).
- **Indice** : Sur la diagonale, chaque case vaut un nombre multiplié par lui-même : quel nombre fois lui-même donne 81 ?
- **Ce qu'on apprend** : Le Chat des Tables ! « 9 × 9 = 81… Je croyais qu'on ne me trouverait jamais au milieu de tous ces nombres. Voici la boîte à mines du Compas. »
- **Question** : Sur la diagonale, combien de cases valent moins de 50 ? → **7** (1, 4, 9, 16, 25, 36, 49 : les carrés de 1 à 7 sont inférieurs à 50, et 8 × 8 = 64 ne l'est pas.)

## 🏠 Le Manoir — « Le Collier du Manoir »

Identifiant : `manoir` • pièce à retrouver : l'anneau • 1 carreau = 2 m • 6 pièces

> Te voilà devant le Manoir. Ici, 1 carreau = 2 m, et le quadrillage continue à l'intérieur : chaque pièce a ses points. Le collier de Madame a disparu… Entre par la porte et mène l'enquête de pièce en pièce !

### Étape 1 — Le majordome (6e)

- **Énoncé** : Entre dans le manoir par la porte, puis rejoins le majordome dans l'entrée, au point (2 ; 5).
- **Réponse** : aller en **(2 ; 5)** et inspecter (témoin : Le majordome).
- **Indice** : La porte est sur le chemin d'abscisse 2. Avance tout droit jusqu'à l'ordonnée 5.
- **Ce qu'on apprend** : « Détective, enfin ! Le collier de Madame a disparu. La cuisinière a vu quelque chose : elle est dans la cuisine, à la même ordonnée que moi, mais à l'abscisse 10. »

### Étape 2 — La cuisinière (6e)

- **Énoncé** : La cuisinière est dans la cuisine : même ordonnée que le majordome (2 ; 5), mais son abscisse vaut 10.
- **Réponse** : aller en **(10 ; 5)** et inspecter (témoin : La cuisinière).
- **Indice** : Garde l'ordonnée 5 : traverse le salon tout droit, les deux portes sont sur ton chemin.
- **Ce qu'on apprend** : « J'ai entendu un tiroir grincer dans le bureau ! » Tu es au point (10 ; 5).
- **Question** : De (2 ; 5) à (10 ; 5), tu as parcouru 8 carreaux. Rappel : 1 carreau = 2 m. Quelle distance, en mètres ? → **16 m** (8 × 2 m = 16 m.)

### Étape 3 — Le tiroir du bureau (5e)

- **Énoncé** : Le bruit venait du bureau. Depuis la cuisinière (10 ; 5), fais ce déplacement : abscisse −4, ordonnée +3.
- **Réponse** : aller en **(6 ; 8)** et inspecter.
- **Indice** : Abscisse : 10 − 4. Ordonnée : 5 + 3. Pour entrer dans le bureau, passe par le salon.
- **Ce qu'on apprend** : Te voilà dans le bureau : 10 − 4 = 6 et 5 + 3 = 8, le point (6 ; 8). Un tiroir est ouvert… et il y a des traces de pattes !

### Étape 4 — Le chat de Madame (5e)

- **Énoncé** : Madame est dans la chambre, au point (2 ; 9). Sa chatte Minette a tout vu, mais elle s'est cachée : elle est au symétrique du point (2 ; 9) par rapport à la droite d'abscisse 6. Trois chats blancs se promènent : prends le bon (Espace) et ramène-le à Madame.
- **Livraison** : le chat de Madame. Bon animal en **(10 ; 9)** ; leurres en (8 ; 9), (11 ; 9).
- **Destinataire** : Madame de Géomé, en (2 ; 9).
- **Indice** : (2 ; 9) est à 4 carreaux de la droite d'abscisse 6. Son symétrique est à 4 carreaux de l'autre côté, avec la même ordonnée.
- **Ce qu'on apprend** : « Minette ! » Elle était bien dans la salle de bain, en (10 ; 9) : 6 + 4 = 10. « Regardez, elle fixe le salon… »

### Étape 5 — Sous le tapis (5e)

- **Énoncé** : Minette regarde un point du salon : le milieu du segment qui relie le tiroir du bureau (6 ; 8) et le point (8 ; 4).
- **Réponse** : aller en **(7 ; 6)** et inspecter.
- **Indice** : Milieu : (6 + 8) ÷ 2 pour l'abscisse, (8 + 4) ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : Un mot est caché sous le tapis ! ((6 + 8) ÷ 2 ; (8 + 4) ÷ 2) = (7 ; 6).
- **Question** : Le salon est un rectangle de 8 m sur 9 m. Quelle est son aire ? → **72 m²** (Aire d'un rectangle : 8 × 9 = 72 m². (34 m, c'est son périmètre.))

### Étape 6 — La cachette (5e)

- **Énoncé** : Le mot dit : « Mon abscisse est le triple de 3. Mon ordonnée dépasse mon abscisse de 2. » Trouve la cachette.
- **Réponse** : aller en **(9 ; 11)** et inspecter (témoin : Le Chat Baignoire).
- **Indice** : Abscisse : 3 × 3. Ordonnée : cette abscisse + 2. Dans quelle pièce est ce point ?
- **Ce qu'on apprend** : Le Chat Baignoire, caché derrière le panier à linge ! « Miaou… 3 × 3 = 9 et 9 + 2 = 11. Bien joué. Voilà le collier, et l'anneau du Compas d'Or. »

## 🐢 Île Tortue — « Le Trésor de l'Île Tortue »

Identifiant : `tortue` • pièce à retrouver : la pointe de rechange • 1 carreau = 100 m • Chemins : 5 et 13

> Bienvenue sur l'Île Tortue ! Ici, pas de voitures : quatre chemins de sable, un phare, quelques maisons… et un voleur qui croyait être tranquille. Un morceau du Compas d'Or est caché sur l'île.

### Étape 1 — Le pêcheur (6e)

- **Énoncé** : Le pêcheur répare ses filets au croisement des chemins, au point (5 ; 5).
- **Réponse** : aller en **(5 ; 5)** et inspecter (témoin : Le pêcheur).
- **Indice** : Abscisse 5 sur l'axe rouge, ordonnée 5 sur l'axe bleu.
- **Ce qu'on apprend** : « J'ai vu quelqu'un filer sur le chemin ! Son ordonnée n'a pas changé, mais son abscisse a augmenté de 8. »

### Étape 2 — Sur le chemin du bas (6e)

- **Énoncé** : Depuis (5 ; 5), le voleur a suivi le chemin : son ordonnée n'a pas changé, son abscisse a augmenté de 8. Où est-il arrivé ?
- **Réponse** : aller en **(13 ; 5)** et inspecter.
- **Indice** : 5 + 8 pour l'abscisse ; l'ordonnée reste 5.
- **Ce qu'on apprend** : Des empreintes dans le sable ! 5 + 8 = 13 : le point (13 ; 5).
- **Question** : Il a parcouru 8 carreaux. Rappel : 1 carreau = 100 m. Quelle distance, en mètres ? → **800 m** (8 × 100 m = 800 m.)

### Étape 3 — Le reflet du phare (5e)

- **Énoncé** : Les empreintes mènent au symétrique du point (13 ; 5) par rapport à la droite d'ordonnée 9.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : La gardienne du phare).
- **Indice** : (13 ; 5) est à 4 carreaux de la droite d'ordonnée 9. Son symétrique est à 4 carreaux de l'autre côté, avec la même abscisse.
- **Ce qu'on apprend** : « Il est passé au pied de mon phare ! » 9 + 4 = 13 : le point (13 ; 13). « Et mon chien l'a suivi… il n'est pas revenu. »

### Étape 4 — Le chien de la gardienne (5e)

- **Énoncé** : Trois chiens blancs se promènent sur l'île. Celui de la gardienne attend au milieu du segment qui relie (5 ; 13) et (13 ; 13). Va le chercher (Espace) et ramène-le à la gardienne, qui est descendue en (13 ; 9).
- **Livraison** : le chien de la gardienne. Bon animal en **(9 ; 13)** ; leurres en (5 ; 13), (13 ; 5).
- **Destinataire** : La gardienne du phare, en (13 ; 9).
- **Indice** : Les deux points ont la même ordonnée, 13. L'abscisse du milieu : (5 + 13) ÷ 2.
- **Ce qu'on apprend** : « Écume ! Te voilà ! » Il était bien en (9 ; 13) : (5 + 13) ÷ 2 = 9. « Il a flairé le voleur : de l'autre côté de l'île ! »

### Étape 5 — De l'autre côté de l'île (5e)

- **Énoncé** : Le voleur est passé au symétrique du point (13 ; 9) par rapport au centre de l'île, le point (9 ; 9).
- **Réponse** : aller en **(5 ; 9)** et inspecter.
- **Indice** : De (13 ; 9) à (9 ; 9) : −4 en abscisse, l'ordonnée ne change pas. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : Une pelle plantée dans le sable ! (13 ; 9) → (9 ; 9) → (5 ; 9) : deux fois le même déplacement.

### Étape 6 — À égale distance (5e)

- **Énoncé** : Le trésor est enterré sur le chemin d'ordonnée 5, à égale distance de la Cabane de plage (5 ; 5) et du point (13 ; 5).
- **Réponse** : aller en **(9 ; 5)** et inspecter (témoin : Le Chat Corsaire).
- **Indice** : À égale distance de deux points d'un même chemin : c'est leur milieu. (5 + 13) ÷ 2.
- **Ce qu'on apprend** : Le Chat Corsaire ! « Miaou… Mon île déserte n'était pas assez déserte. Tiens, la pointe de rechange du Compas. »

## ⛰ Mont-Gradin — « Les Marches du Trésor »

Identifiant : `gradin` • pièce à retrouver : la vis du pivot • 1 carreau = 100 m • 3 terrasses : 0 m, 12 m, 24 m

> Mont-Gradin est bâtie sur trois terrasses : celle du bas (altitude 0 m), celle du milieu (12 m) et celle du haut (24 m). Des escaliers de 60 marches les relient. Un morceau du Compas d'Or est caché ici… Et dans cette ville, certains bâtiments ont une porte 🚪 : entre, une épreuve t'attend !

### Étape 1 — La marchande du bas (6e)

- **Énoncé** : Commence par la terrasse du bas : la marchande t'attend au point (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La marchande).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu. Tu es déjà sur la bonne terrasse.
- **Ce qu'on apprend** : « Le voleur est monté par l'escalier ! Il allait vers la Bibliothèque : elle est au milieu du segment qui relie ma place (3 ; 3) au point (15 ; 15). »

### Étape 2 — Au milieu de la ville (5e)

- **Énoncé** : La Bibliothèque est devant le milieu du segment qui relie (3 ; 3) et (15 ; 15). Va à ce milieu : il faudra monter un escalier.
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : Milieu : (3 + 15) ÷ 2 pour l'abscisse, (3 + 15) ÷ 2 pour l'ordonnée. Les escaliers vers la terrasse du milieu sont aux abscisses 3, 9 et 15.
- **Ce qu'on apprend** : Te voilà devant la Bibliothèque, sur la terrasse du milieu : ((3 + 15) ÷ 2 ; (3 + 15) ÷ 2) = (9 ; 9). Sur les pavés, des traces de pattes.
- **Question** : Tu viens de monter un escalier de 60 marches de 20 cm chacune. De combien de mètres es-tu monté ? → **12 m** (60 × 20 cm = 1 200 cm, soit 12 m.)

### Étape 3 — L'horloger (6e)

- **Énoncé** : Sur la même terrasse : l'horloger est au point qui a la même ordonnée que (9 ; 9), et une abscisse plus grande de 5.
- **Réponse** : aller en **(14 ; 9)** et inspecter (témoin : L'horloger).
- **Indice** : L'ordonnée reste 9. L'abscisse : 9 + 5.
- **Ce qu'on apprend** : « Il est passé devant ma boutique en courant ! Il a fait peur au chat de la bibliothécaire, qui s'est sauvé tout en haut. » 9 + 5 = 14 : le point (14 ; 9).

### Étape 4 — Le chat de la bibliothécaire (5e)

- **Énoncé** : Trois chats identiques se promènent sur la terrasse du haut. Celui de la bibliothécaire est au symétrique du point (12 ; 15) par rapport à la droite d'abscisse 9. Monte le chercher (Espace pour le prendre) et ramène-le à la bibliothécaire, en (9 ; 9).
- **Livraison** : le chat de la bibliothécaire. Bon animal en **(6 ; 15)** ; leurres en (12 ; 15), (3 ; 15).
- **Destinataire** : La bibliothécaire, en (9 ; 9).
- **Indice** : Le point (12 ; 15) est à 3 carreaux de la droite d'abscisse 9. Son symétrique est à 3 carreaux de l'autre côté, avec la même ordonnée. Les escaliers vers le haut sont aux abscisses 6 et 12.
- **Ce qu'on apprend** : « Mon Gribouille ! Il était bien en (6 ; 15) : 9 − 3 = 6, et l'ordonnée ne change pas. Merci ! J'ai vu le voleur redescendre tout en bas. »

### Étape 5 — Tout en bas (5e)

- **Énoncé** : Le voleur est redescendu sur la terrasse du bas : il s'est arrêté au symétrique du point (3 ; 15) par rapport au centre de la ville, (9 ; 9).
- **Réponse** : aller en **(15 ; 3)** et inspecter.
- **Indice** : De (3 ; 15) à (9 ; 9) : +6 en abscisse, −6 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : Une vis dorée est tombée ici ! (3 ; 15) → (9 ; 9) → (15 ; 3) : deux fois le même déplacement.
- **Question** : Le voleur est passé de la terrasse du haut (24 m) à celle du bas (0 m). De combien son altitude a-t-elle changé ? → **−24 m** (Il descend : 0 − 24 = −24 m.)

### Étape 6 — Entre deux escaliers (5e)

- **Énoncé** : Fausse piste ! Le voleur est remonté tout en haut. Il se cache sur la droite d'ordonnée 14, à la même distance des deux escaliers du haut, dont les pieds sont en (6 ; 11) et (12 ; 11).
- **Réponse** : aller en **(9 ; 14)** et inspecter (témoin : Le Chat Perché).
- **Indice** : À la même distance de deux points de même ordonnée : son abscisse est au milieu, (6 + 12) ÷ 2.
- **Ce qu'on apprend** : Le Chat Perché ! « Miaou… Trois terrasses, cinq escaliers, et tu m'as quand même trouvé. Tiens, voilà la vis du pivot du Compas. »

## 🔺 Butte-Carrée — « Le Sommet des Trois Carrés »

Identifiant : `butte` • pièce à retrouver : la bague striée • 1 carreau = 100 m • 3 étages : 0 m, 12 m, 24 m

> Butte-Carrée est une pyramide de trois carrés : le rez-de-chaussée (altitude 0 m), le premier étage (12 m) et le sommet (24 m). Tout y est symétrique… ce qui devrait t'aider. Un morceau du Compas d'Or est caché ici, et l'Observatoire a une porte 🚪 : entre, une épreuve t'attend !

### Étape 1 — Le guide (6e)

- **Énoncé** : Le guide de la Butte t'attend au rez-de-chaussée, au point (2 ; 2).
- **Réponse** : aller en **(2 ; 2)** et inspecter (témoin : Le guide).
- **Indice** : Abscisse 2 sur l'axe rouge, ordonnée 2 sur l'axe bleu : tout près de toi.
- **Ce qu'on apprend** : « Ici, tout est symétrique ! Le voleur le sait : il a couru jusqu'au symétrique de ce point par rapport à la droite d'abscisse 9, celle du grand escalier. »

### Étape 2 — De l'autre côté de l'escalier (5e)

- **Énoncé** : Le voleur a couru jusqu'au symétrique du point (2 ; 2) par rapport à la droite d'abscisse 9.
- **Réponse** : aller en **(16 ; 2)** et inspecter.
- **Indice** : (2 ; 2) est à 7 carreaux de la droite d'abscisse 9. Son symétrique est à 7 carreaux de l'autre côté, avec la même ordonnée.
- **Ce qu'on apprend** : Une trace de craie ! 9 + 7 = 16 : le point (16 ; 2).
- **Question** : Le premier étage est un carré de 10 carreaux de côté. Rappel : 1 carreau = 100 m. Quel est son périmètre ? → **4 000 m** (Un côté : 10 × 100 m = 1 000 m. Périmètre : 4 × 1 000 m = 4 000 m.)

### Étape 3 — Au premier étage (5e)

- **Énoncé** : Depuis (16 ; 2), le voleur a fait ce déplacement : abscisse −4, ordonnée +10. Il faudra monter un escalier.
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : La jardinière).
- **Indice** : Abscisse : 16 − 4. Ordonnée : 2 + 10. Les escaliers vers le premier étage sont au milieu de chaque côté.
- **Ce qu'on apprend** : « Il est passé par ici ! » 16 − 4 = 12 et 2 + 10 = 12 : le point (12 ; 12). « Il a fait peur au chat du jardinier, qui s'est sauvé. »

### Étape 4 — Le chat du jardinier (5e)

- **Énoncé** : Trois chats gris se promènent au premier étage. Celui du jardinier est au symétrique du point (6 ; 12) par rapport au centre de la ville, (9 ; 9). Va le chercher (Espace) et ramène-le au jardinier, en (6 ; 12).
- **Livraison** : le chat du jardinier. Bon animal en **(12 ; 6)** ; leurres en (6 ; 6), (13 ; 9).
- **Destinataire** : Le jardinier, en (6 ; 12).
- **Indice** : De (6 ; 12) à (9 ; 9) : +3 en abscisse, −3 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : « Nuage ! » Il était bien en (12 ; 6) : 9 + 3 = 12 et 9 − 3 = 6. « Le voleur ? Il est monté tout en haut. »

### Étape 5 — Au sommet (5e)

- **Énoncé** : Le voleur s'est arrêté au point situé à égale distance des quatre coins du premier étage : (4 ; 4), (14 ; 4), (14 ; 14) et (4 ; 14).
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : C'est le centre du carré : le milieu d'une diagonale. (4 + 14) ÷ 2 pour l'abscisse comme pour l'ordonnée.
- **Ce qu'on apprend** : Te voilà au sommet, devant l'Observatoire : (4 + 14) ÷ 2 = 9, le point (9 ; 9). Mais le voleur est déjà reparti : il ne reste que des traces de pattes…
- **Question** : Tu es au sommet, à l'altitude 24 m. Le voleur a une cachette dans une cave, à l'altitude −6 m. Quel est l'écart d'altitude ? → **30 m** (24 − (−6) = 24 + 6 = 30 m.)

### Étape 6 — Tout en bas (5e)

- **Énoncé** : Il est redescendu au rez-de-chaussée ! Il se cache au symétrique du point (16 ; 2) par rapport au centre de la ville, (9 ; 9).
- **Réponse** : aller en **(2 ; 16)** et inspecter (témoin : Le Chat Sommet).
- **Indice** : De (16 ; 2) à (9 ; 9) : −7 en abscisse, +7 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : Le Chat Sommet ! « Miaou… Trois carrés, six escaliers, et tu m'as retrouvé. » 9 − 7 = 2 et 9 + 7 = 16. « Tiens, la bague striée du Compas. »

## 🏙 Mégapole — « Course dans la Mégapole »

Identifiant : `mega` • pièce à retrouver : l'écrou • 1 carreau = 100 m • Avenues : 3, 6, 9, 12, 15

> Mégapole : vingt-cinq carrefours, des tours de verre, des bus, des taxis… Le voleur pense qu'on ne le retrouvera jamais dans une ville aussi grande. Mais une grande ville, c'est d'abord un grand quadrillage !

### Étape 1 — À la Gare Centrale (6e)

- **Énoncé** : Le chef de gare t'attend devant la Gare Centrale, tout près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le chef de gare).
- **Indice** : Abscisse 3, ordonnée 3 : le carrefour est tout près de ton point de départ.
- **Ce qu'on apprend** : « Il a sauté dans un taxi ! J'ai entendu : gardez la même ordonnée, et multipliez l'abscisse par 5. »

### Étape 2 — En taxi (6e)

- **Énoncé** : Depuis (3 ; 3), le taxi a gardé la même ordonnée et l'abscisse a été multipliée par 5. Où le voleur est-il descendu ?
- **Réponse** : aller en **(15 ; 3)** et inspecter.
- **Indice** : 3 × 5 pour l'abscisse ; l'ordonnée reste 3.
- **Ce qu'on apprend** : Un ticket de taxi par terre ! 3 × 5 = 15 : le carrefour (15 ; 3).
- **Question** : Le taxi a roulé 1 200 m en 4 minutes. Combien de mètres par minute ? → **300 m** (1 200 ÷ 4 = 300 m par minute.)

### Étape 3 — Le cœur de la ville (5e)

- **Énoncé** : Sur le ticket : « Rendez-vous au milieu du segment qui relie (15 ; 3) et (3 ; 15). »
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : L'agente de circulation).
- **Indice** : Milieu : (15 + 3) ÷ 2 pour l'abscisse, (3 + 15) ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : « Oui, il a traversé mon carrefour ! » ((15 + 3) ÷ 2 ; (3 + 15) ÷ 2) = (9 ; 9). « Il a bousculé le chien du gardien du parking, qui s'est sauvé. »

### Étape 4 — Le chien du gardien (5e)

- **Énoncé** : Trois chiens noirs traînent dans la ville. Celui du gardien est au symétrique de la Tour Pi (6 ; 12) par rapport au centre de la ville (9 ; 9). Va le chercher (Espace) et ramène-le au gardien, devant le Parking du Centre, tout près du point (9 ; 12).
- **Livraison** : le chien du gardien. Bon animal en **(12 ; 6)** ; leurres en (6 ; 6), (15 ; 15).
- **Destinataire** : Le gardien du parking, en (9 ; 12).
- **Indice** : De (6 ; 12) à (9 ; 9) : +3 en abscisse, −3 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : « Réglisse ! Merci ! » Il était bien en (12 ; 6) : 9 + 3 = 12 et 9 − 3 = 6. « Le voleur ? Il est parti vers le Théâtre. »

### Étape 5 — Vers le Théâtre (5e)

- **Énoncé** : Depuis le carrefour (12 ; 6), le voleur a fait ce déplacement : abscisse −6, ordonnée +9. Où est-il arrivé ?
- **Réponse** : aller en **(6 ; 15)** et inspecter.
- **Indice** : Abscisse : 12 − 6. Ordonnée : 6 + 9.
- **Ce qu'on apprend** : Te voilà devant le Théâtre : 12 − 6 = 6 et 6 + 9 = 15, le carrefour (6 ; 15). Par terre, des traces de pattes ; sur l'affiche, un mot griffonné…

### Étape 6 — Le carrefour secret (5e)

- **Énoncé** : Le mot : « Je me cache tout près du carrefour dont l'abscisse et l'ordonnée sont égales, et ont pour somme 24. »
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : Le Chat Gratte-Ciel).
- **Indice** : Deux nombres égaux dont la somme est 24 : chacun vaut 24 ÷ 2.
- **Ce qu'on apprend** : Le Chat Gratte-Ciel ! « Miaou… Vingt-cinq carrefours, et tu as trouvé le bon. 12 + 12 = 24. Voilà l'écrou du Compas. »

## 🎡 La Fête foraine — « Panique à la Fête foraine »

Identifiant : `foire` • pièce à retrouver : le ressort • 1 carreau = 10 m • origine dans le coin du champ de foire

> La Fête foraine bat son plein… et le Chat Sigma en profite pour filer avec le ressort du Compas d'Or ! Ici, chaque indice est un calcul de tous les jours : des prix, des durées, des pourcentages. Le résultat te donne chaque fois les coordonnées du lieu suivant.

### Étape 1 — La billettiste (6e)

- **Énoncé** : Commence par la Billetterie : la billettiste t'attend au point (12 ; 3).
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : La billettiste).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un chat masqué ? Oui ! Il a pris 3 tickets à 2 € et 1 ticket à 6 €. Il est parti vers l'attraction dont l'abscisse est le prix total, en euros, et dont l'ordonnée est 9. »

### Étape 2 — Le prix des tickets (6e)

- **Énoncé** : Le voleur a acheté 3 tickets à 2 € et 1 ticket à 6 €. Le prix total, en euros, est l'abscisse du lieu où il est allé ; l'ordonnée est 9.
- **Réponse** : aller en **(12 ; 9)** et inspecter.
- **Indice** : 3 tickets à 2 € : 3 × 2. Ajoute ensuite le ticket à 6 €.
- **Ce qu'on apprend** : Un ticket déchiré au pied du Kiosque à Musique ! 3 × 2 + 6 = 12 : il était bien en (12 ; 9).
- **Question** : Dans le calcul 6 + 3 × 2, quelle opération fait-on en premier ? → **3 × 2** (La multiplication est prioritaire sur l'addition : 6 + 3 × 2 = 6 + 6 = 12 (et non 9 × 2 = 18).)

### Étape 3 — Quatre tours de roue (5e)

- **Énoncé** : Un musicien du Kiosque : « Il est monté sur une attraction qui fait un tour en 90 secondes, et il a fait 4 tours. La durée de son voyage, en minutes, est l'abscisse de cette attraction. L'ordonnée est toujours 9. »
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : Le forain de la Grande Roue).
- **Indice** : 4 tours de 90 secondes : 4 × 90 secondes. Puis convertis : 60 secondes font une minute.
- **Ce qu'on apprend** : « Quatre tours, oui ! » 4 × 90 = 360 secondes, et 360 ÷ 60 = 6 minutes : la Grande Roue est en (6 ; 9). « En descendant, il a demandé où trouver de la barbe à papa. »

### Étape 4 — Un quart, un dixième (5e)

- **Énoncé** : Le forain : « Le stand de barbe à papa ? Son abscisse est 25 % de 60, et son ordonnée est le dixième de 60. »
- **Réponse** : aller en **(15 ; 6)** et inspecter (témoin : La marchande de barbe à papa).
- **Indice** : 25 %, c'est un quart : 60 ÷ 4. Le dixième de 60 : 60 ÷ 10.
- **Ce qu'on apprend** : « Il m'a pris la plus grosse ! » 25 % de 60 = 15 et 60 ÷ 10 = 6 : le stand est en (15 ; 6). « Il voulait ensuite essayer les autos tamponneuses. »
- **Question** : Prendre 25 % d'un nombre, c'est le diviser par… → **4** (25 % = 25/100 = 1/4 : on prend le quart, donc on divise par 4.)

### Étape 5 — La piste des autos (5e)

- **Énoncé** : La marchande : « La piste des autos tamponneuses est un rectangle de 20 m de large, et sa bordure mesure 100 m de tour. Sa longueur, en dizaines de mètres, est l'abscisse de l'Arène ; son aire, en centaines de m², est son ordonnée. »
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : Le clown).
- **Indice** : Le tour, c'est deux longueurs et deux largeurs. Enlève les deux largeurs de 100 m, puis partage en deux. Ensuite, aire = longueur × largeur.
- **Ce qu'on apprend** : « Hou hou ! Il vient de sortir de la piste ! » (100 − 40) ÷ 2 = 30 m de long, et 30 × 20 = 600 m² : l'Arène est en (3 ; 6). « Il court au spectacle du Grand Chapiteau… Mais attends : la gaufrière a besoin de toi ! »

### Étape 6 — Le chien de la gaufrière (6e)

- **Énoncé** : Aide la gaufrière : son chien blanc s'est sauvé dans la foule. Il est au point dont l'abscisse est la moitié de 12 et l'ordonnée le double de 6. Trois chiens blancs se ressemblent : prends le bon (Espace) et ramène-le au Gaufrier, en (9 ; 6).
- **Livraison** : le chien de la gaufrière. Bon animal en **(6 ; 12)** ; leurres en (12 ; 6), (6 ; 6).
- **Destinataire** : La gaufrière, en (9 ; 6).
- **Indice** : La moitié de 12 : 12 ÷ 2. Le double de 6 : 2 × 6. Attention à l'ordre : l'abscisse d'abord.
- **Ce qu'on apprend** : « Mon Caramel ! Merci, détective ! » La moitié de 12 est 6, le double de 6 est 12 : il était en (6 ; 12). « Regarde la guirlande du bal, au point (10 ; 10) : quelqu'un a changé les lampions de place ! »

### Étape 7 — La guirlande du bal (6e)

- **Énoncé** : Sur la guirlande du bal, au point (10 ; 10), les lampions ont été changés de place : leurs couleurs forment un code. Le programme de la fête donne le chiffre de chaque couleur : il traîne au point (13 ; 2). Ramasse-le, observe la guirlande, puis va au point que donnent les couleurs.
- **Message codé** (lampions de couleur, à lire en (10 ; 10), papier en (13 ; 2)) : Abscisse : rouge puis vert / Ordonnée : rouge puis orange → Abscisse : 14 / Ordonnée : 12
- **Réponse** : aller en **(14 ; 12)** et inspecter.
- **Indice** : Ouvre ta sacoche : chaque couleur vaut un chiffre. Les deux premiers lampions forment l'abscisse, les deux suivants l'ordonnée : deux nombres à deux chiffres.
- **Ce qu'on apprend** : Rouge puis vert : 1 et 4, le nombre 14. Rouge puis orange : 1 et 2, le nombre 12. Le point (14 ; 12) ! Un ruban du chapiteau traîne là. Le clown te rattrape : « File vite au spectacle, il a déjà commencé ! »
- **Question** : Avec ce code, quel nombre forment un lampion orange puis un lampion blanc ? → **20** (Orange vaut 2 et blanc vaut 0 : les deux chiffres forment 20.)

### Étape 8 — La fin du spectacle (6e)

- **Énoncé** : Le clown : « Le spectacle a commencé à 10 h 45 et il dure 1 h 18. À l'heure où il finit, le nombre d'heures est l'ordonnée du Chapiteau et le nombre de minutes est son abscisse. »
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : Le Chat Sigma).
- **Indice** : 10 h 45 + 1 h = 11 h 45. Ajoute encore 18 minutes : 45 + 18 dépasse 60, cela fait une heure de plus.
- **Ce qu'on apprend** : Le Chat Sigma, coincé à la sortie ! 10 h 45 + 1 h 18 = 12 h 03 : (3 ; 12). « Miaou… tenez, votre ressort. Mais le reste du compas est déjà loin ! »

### Manipulations

- 🍭 **La barbe à papa** (faire tourner) : Combien de barbes à papa peut-elle faire avec ce sac ? → **50** (1,5 kg = 1 500 g, et 1 500 ÷ 30 = 50.)
- 🎡 **La Grande Roue** (monter dans) : Combien de tours fait-elle en un quart d'heure ? → **10** (Un quart d'heure, c'est 15 minutes, soit 900 secondes. 900 ÷ 90.)
- 🎠 **Le Manège** (monter sur) : Combien d'enfants peut-il faire tourner, au plus, en une heure ? → **240** (En une heure : 60 ÷ 3 = 20 tours de 12 enfants.)
- 🚗 **Les autos tamponneuses** (conduire) : Si elles se partagent la piste, combien de mètres carrés cela fait-il pour chacune ? → **150** (L'aire de la piste : 30 × 20 = 600 m². Partage-la en 4.)
- 🎢 **La Tour de Chute** (s'attacher à) : Quelle est la vitesse moyenne de la nacelle pendant la chute, en mètres par seconde ? → **15** (45 m en 3 s : 45 ÷ 3.)
- 🦆 **La pêche aux canards** (pêcher à) : Quel pourcentage des canards fait gagner le gros lot ? → **25** (5 sur 20, c'est 1 sur 4 : un quart.)
- 🥫 **Le chamboule-tout** (lancer la balle au) : Combien de boîtes sont tombées ? → **7** (10 % de 10 boîtes, c'est 1 boîte. 70 %, c'est 7 boîtes.)
- 🎶 **L'orgue de Barbarie** (tourner la manivelle de) : Pendant combien de minutes a-t-il joué ? → **15** (2 fois 2 min 30, c'est 5 minutes. Et 6 fois, c'est 3 fois plus.)
- 🎈 **Les ballons envolés** (rattraper) : 5 objets à ramasser. Cinq ballons à 1,50 € rendus au marchand : 7,50 € de sauvés.
- 🏃 **Course d'orientation** (Le garde champêtre) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Praline la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏫 Le Collège Thalès — « Le casier forcé du Collège Thalès »

Identifiant : `college` • pièce à retrouver : la mine • 1 carreau = 4 m • origine dans le coin du bâtiment

> Bienvenue au Collège Thalès, vu sans plafond : un grand couloir et cinq salles. L'origine du repère est dans le coin du bâtiment, et 1 carreau = 4 m. Ce matin, le casier 12 a été forcé : la mine du Compas d'Or n'y est plus. Mène l'enquête de salle en salle, et essaie tout : le tableau, la corde du gymnase, la chaise à roulettes !

### Étape 1 — La principale (6e)

- **Énoncé** : La principale du collège t'attend dans l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La principale).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Le casier 12 a été forcé pendant la récréation ! Le professeur de maths a tout vu depuis sa salle. Son abscisse : le chiffre des dixièmes de 7,26. Son ordonnée : le chiffre des unités de 14,9. »

### Étape 2 — Le professeur de maths (6e)

- **Énoncé** : Le professeur de maths, dans sa salle. Son abscisse : le chiffre des dixièmes de 7,26. Son ordonnée : le chiffre des unités de 14,9.
- **Réponse** : aller en **(2 ; 4)** et inspecter (témoin : Le professeur de maths).
- **Indice** : Dans 7,26 : 7 unités, 2 dixièmes, 6 centièmes. Dans 14,9 : 1 dizaine, 4 unités, 9 dixièmes. Le point (2 ; 4).
- **Ce qu'on apprend** : « Une queue rousse a filé dans le couloir, vers le CDI ! La documentaliste y est. Son abscisse : 0,3 × 10. Son ordonnée : 1,1 × 10. »
- **Question** : Dans le nombre 38,507, quel est le chiffre des centièmes ? → **0** (38,507 : 5 dixièmes, 0 centième, 7 millièmes.)

### Étape 3 — La documentaliste (6e)

- **Énoncé** : La documentaliste, au CDI. Son abscisse : 0,3 × 10. Son ordonnée : 1,1 × 10.
- **Réponse** : aller en **(3 ; 11)** et inspecter (témoin : La documentaliste).
- **Indice** : Multiplier par 10 décale la virgule d'un rang vers la droite : 0,3 × 10 = 3 et 1,1 × 10 = 11.
- **Ce qu'on apprend** : « Chut… Il a renversé le globe, puis il est reparti vers la cantine. Le cuisinier a perdu son chat dans la course. Va voir le cuisinier, au point (11 ; 3). »

### Étape 4 — Le chat du cuisinier (6e)

- **Énoncé** : Le cuisinier est au point (11 ; 3), à la cantine. Son chat a filé : son abscisse vaut 2,5 × 4, son ordonnée 5,5 × 2. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du cuisinier. Bon animal en **(10 ; 11)** ; leurres en (10 ; 5), (7 ; 11).
- **Destinataire** : Le cuisinier, en (11 ; 3).
- **Indice** : 2,5 × 4 = 10 (quatre fois deux et demi). 5,5 × 2 = 11. Le point (10 ; 11), dans le gymnase.
- **Ce qu'on apprend** : « Ratatouille ! » Il était en (10 ; 11), au gymnase. « Il sent le renard… et il gratte sous le panneau d'affichage du couloir, au point (7 ; 5). »

### Étape 5 — Le panneau d'affichage (6e)

- **Énoncé** : Sur le panneau d'affichage du couloir, au point (7 ; 5), deux mots ont été griffonnés. Ce sont des anagrammes : remets leurs lettres dans l'ordre pour lire deux nombres, puis va à ce point.
- **Message codé** (jeu de lettres, à lire en (7 ; 5)) : Abscisse : ZONE / Ordonnée : STEP → Abscisse : ZONE / Ordonnée : STEP
- **Réponse** : aller en **(11 ; 7)** et inspecter.
- **Indice** : Chaque mot cache un nombre écrit en lettres, avec exactement les mêmes lettres. ZONE : un nombre entre dix et douze. STEP : un nombre entre six et huit.
- **Ce qu'on apprend** : ZONE, c'est ONZE. STEP, c'est SEPT. Le point (11 ; 7) ! Une touffe de poils roux, et un mot : « La suite est au tableau : abscisse, la valeur de 3x − 6 pour x = 4 ; ordonnée, le nombre, parmi 8, 9 et 10, pour lequel 2x + 1 = 19. »
- **Question** : Quel nombre se cache dans l'anagramme « ZEDOU » ? → **12** (Z, E, D, O, U : ce sont les lettres de DOUZE.)

### Étape 6 — Écrit au tableau (5e)

- **Énoncé** : Deux lignes sont écrites au tableau. Abscisse : la valeur de 3x − 6 pour x = 4. Ordonnée : le nombre, parmi 8, 9 et 10, pour lequel 2x + 1 = 19.
- **Réponse** : aller en **(6 ; 9)** et inspecter.
- **Indice** : 3x veut dire 3 × x : remplace x par 4. Pour l'ordonnée, essaie 8, puis 9, puis 10 à la place de x.
- **Ce qu'on apprend** : 3 × 4 − 6 = 12 − 6 = 6. Et 2 × 9 + 1 = 19 : c'est 9. Le point (6 ; 9) ! Sur le sol, à la craie : « Cherche du côté des sciences : abscisse 4,5 × 2, ordonnée 2,4 × 5. »
- **Question** : Combien vaut 5x − 3 pour x = 2 ? → **7** (5x veut dire 5 × x : 5 × 2 − 3 = 10 − 3 = 7 (et non 52 − 3).)

### Étape 7 — Le voleur (6e)

- **Énoncé** : Le voleur se cache dans une salle : son abscisse vaut 4,5 × 2, son ordonnée 2,4 × 5.
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Renard Epsilon).
- **Indice** : 4,5 × 2 = 9 et 2,4 × 5 = 12 : le point (9 ; 12), dans la salle de sciences.
- **Ce qu'on apprend** : Le Renard Epsilon, tapi au bout de la paillasse ! « Glap… 9 et 12, bien calculé. Je voulais écrire mes devoirs avec une mine en or. Tiens, la voilà. »

### Manipulations

- 🔐 **Le casier 12** (composer le code de) : Quel est le code du cadenas ? → **457** (Dans 4,57 : 4 unités, 5 dixièmes, 7 centièmes.)
- 🔔 **La sonnerie** (déclencher) : Combien de minutes dure la matinée ? → **235** (4 × 55 = 220 minutes de cours, plus 15 minutes de récréation.)
- 💺 **La chaise à roulettes** (s'élancer sur) : Combien de secondes met-elle pour parcourir ces 30 m ? → **12** (30 ÷ 2,5 : en 2 secondes elle fait 5 m, donc 30 m en 12 secondes.)
- 📐 **Le tableau** (résoudre le calcul du) : Quel est le bon résultat de 3 + 4 × 5 ? → **23** (La multiplication est prioritaire : 4 × 5 d'abord, puis on ajoute 3.)
- 📽️ **Le vidéoprojecteur** (allumer) : À 5 m du tableau, quelle est la largeur de l'image, en centimètres ? → **300** (À 1 m : 60 cm de large. À 5 m : 5 fois plus.)
- 🍽️ **La rampe des plateaux** (prendre un plateau à) : Combien de menus différents peut-on composer ? → **24** (Pour chaque entrée, 2 plats possibles ; pour chaque couple, 4 desserts : 3 × 2 × 4.)
- 🌍 **Le globe terrestre** (faire tourner) : De combien de degrés tourne-t-elle en une heure ? → **15** (360° à partager en 24 heures.)
- ⚗️ **Les éprouvettes** (mesurer avec) : casse-tête (obtenir 3 dL avec le bécher de 7 dL et le bécher de 5 dL)
- 🧗 **La corde à grimper** (grimper à) : À cette allure, combien de centimètres le champion monte-t-il en 4 secondes ? → **250** (En 8 secondes : 500 cm. En 4 secondes, la moitié.)
- 🖍️ **Les craies tombées** (ramasser) : 5 objets à ramasser. Cinq craies : une boîte en contient 12. Il t'en manque sept pour qu'elle soit pleine.
- 🐾 **Poursuite** (Buvard le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏖️ Sable-d'Or — « Marée haute à Sable-d'Or »

Identifiant : `plage` • pièce à retrouver : la vis • 1 carreau = 10 m • la mer au-delà de l'ordonnée 11,5

> Bienvenue à Sable-d'Or ! Ici, pas de rues : du sable, la mer, un ponton, un phare. L'origine du repère est dans le coin de la plage, 1 carreau = 10 m, et la mer commence vers l'ordonnée 11,5. La vis du Compas d'Or a disparu pendant la marée haute… Interroge les gens de la plage, et essaie tout : plongeoir, pédalo, cerf-volant !

### Étape 1 — Le maître-nageur (6e)

- **Énoncé** : Le maître-nageur t'attend sur le sable, en face de l'entrée : au point (8 ; 3).
- **Réponse** : aller en **(8 ; 3)** et inspecter (témoin : Le maître-nageur).
- **Indice** : Abscisse 8, ordonnée 3 : avance tout droit depuis la promenade.
- **Ce qu'on apprend** : « À marée haute, quelqu'un a filé avec une vis dorée ! Le patron de la paillote l'a vu. Son abscisse : 1,5 × 2. Son ordonnée : 2,5 × 2. »

### Étape 2 — Le patron de la paillote (6e)

- **Énoncé** : Le patron de la paillote : son abscisse est 1,5 × 2, son ordonnée est 2,5 × 2.
- **Réponse** : aller en **(3 ; 5)** et inspecter (témoin : Le patron de la paillote).
- **Indice** : 1,5 × 2 = 3 et 2,5 × 2 = 5 : le point (3 ; 5), juste derrière la paillote.
- **Ce qu'on apprend** : « Une ombre à pinces, oui ! Elle a renversé le chariot de glaces. La marchande est furieuse. Son abscisse : le prix, en euros, de 8 sorbets à 1,50 €. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour 3 glaces à 2 €. »

### Étape 3 — La marchande de glaces (6e)

- **Énoncé** : La marchande de glaces. Son abscisse : le prix, en euros, de 8 sorbets à 1,50 €. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour 3 glaces à 2 €.
- **Réponse** : aller en **(12 ; 4)** et inspecter (témoin : La marchande de glaces).
- **Indice** : 8 × 1,50 € = 12 €. Et 3 × 2 € = 6 € : sur 10 €, on rend 4 €.
- **Ce qu'on apprend** : « 12 € et 4 € : tu sais compter, toi ! Mon voleur a couru vers le phare, et le chien du pêcheur l'a poursuivi. Le pêcheur est au point (13 ; 9). »
- **Question** : Trois beignets à 1,80 € pièce. Combien paie-t-on ? → **5,40 €** (3 × 1,80 = 3 × 1 + 3 × 0,80 = 3 + 2,40 = 5,40 €.)

### Étape 4 — Le chien du pêcheur (6e)

- **Énoncé** : Le pêcheur est au point (13 ; 9). Son chien Sardine a poursuivi le voleur, puis il s'est arrêté : il a la même ordonnée que le pêcheur, et son abscisse vaut celle du pêcheur moins 9. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du pêcheur. Bon animal en **(4 ; 9)** ; leurres en (9 ; 4), (4 ; 7).
- **Destinataire** : Le pêcheur, en (13 ; 9).
- **Indice** : Même ordonnée : 9. Abscisse : 13 − 9 = 4. Le point (4 ; 9).
- **Ce qu'on apprend** : « Sardine ! » Il était en (4 ; 9), du côté des parasols. « Il regarde la mer… La monitrice de voile a tout vu depuis l'eau. Son abscisse : la vitesse, en mètres par seconde, d'un voilier qui fait 300 m en 50 s. Son ordonnée : 2,5 × 4. »

### Étape 5 — La monitrice de voile (5e)

- **Énoncé** : La monitrice de voile. Son abscisse : la vitesse, en mètres par seconde, d'un voilier qui parcourt 300 m en 50 s. Son ordonnée : 2,5 × 4.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : La monitrice de voile).
- **Indice** : Vitesse = distance ÷ durée : 300 ÷ 50 = 6 m/s. Et 2,5 × 4 = 10.
- **Ce qu'on apprend** : « 6 mètres par seconde, un bon vent ! J'ai vu un crabe géant filer vers le bout de la plage. Et depuis, la lanterne du ponton, au point (8 ; 11), clignote bizarrement… »
- **Question** : Un voilier avance à 6 m/s. Quelle distance parcourt-il en 1 minute ? → **360 m** (1 minute = 60 secondes, et 60 × 6 = 360 m.)

### Étape 6 — La lanterne du ponton (5e)

- **Énoncé** : La lanterne du ponton, au point (8 ; 11), clignote un message en morse : des éclats courts et des éclats longs. La fiche du gardien de phare donne le code des chiffres : elle s'est envolée jusqu'au point (14 ; 1). Ramasse-la, observe la lanterne, puis va au point que donne le message.
- **Message codé** (morse, à lire en (8 ; 11), papier en (14 ; 1)) : Abscisse : ·−−−− ·−−−− / Ordonnée : ····· → Abscisse : 11 / Ordonnée : 5
- **Réponse** : aller en **(11 ; 5)** et inspecter.
- **Indice** : Ouvre ta sacoche : chaque chiffre s'écrit avec cinq signaux. L'abscisse a deux groupes de cinq signaux : c'est un nombre à deux chiffres.
- **Ce qu'on apprend** : Court, long, long, long, long : 1. Deux fois de suite : 11. Puis cinq courts : 5. Le point (11 ; 5) ! Des traces de pinces dans le sable, et un mot coincé sous un galet : « Mon abscisse : l'aire, en m², d'un rectangle de 7 m sur 2 m. Mon ordonnée : le périmètre, en mètres, d'un carré de 1,75 m de côté. »
- **Question** : En morse, quel chiffre s'écrit « long, long, court, court, court » ? → **7** (Les chiffres de 6 à 9 commencent par des longs : un long pour 6, deux longs pour 7.)

### Étape 7 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : l'aire, en m², d'un rectangle de 7 m sur 2 m. Son ordonnée : le périmètre, en mètres, d'un carré de 1,75 m de côté.
- **Réponse** : aller en **(14 ; 7)** et inspecter (témoin : Le Crabe Delta).
- **Indice** : Aire du rectangle : 7 × 2 = 14 m². Périmètre du carré : 4 × 1,75 = 7 m.
- **Ce qu'on apprend** : Le Crabe Delta, caché derrière un transat ! « Clac, clac… 7 × 2 = 14 et 4 × 1,75 = 7 : le point (14 ; 7). Je la trouvais jolie, cette vis. Tiens. »

### Manipulations

- 🏊 **Le plongeoir** (plonger du) : Du plongeoir au point le plus bas, combien de centimètres descend-il ? → **450** (3 m = 300 cm au-dessus de l'eau, plus 150 cm sous la surface.)
- 🚤 **Le pédalo** (embarquer sur) : Combien coûte une heure de pédalo, en euros ? → **16** (Une heure, c'est 4 quarts d'heure.)
- 🚩 **Le drapeau de baignade** (hisser) : Combien d'heures de surveillance cela fait-il ? → **8** (De 10 h à 18 h 30, il y a 8 h 30 min. Retire la demi-heure de pause.)
- 💡 **Le phare** (allumer) : Combien d'éclats lance-t-il en 1 minute ? → **12** (Une minute, c'est 60 secondes : combien de fois 5 secondes ?)
- 🏰 **Le château de sable** (bâtir ou raser) : Combien de seaux de sable faut-il en tout ? → **20** (4 × 3 seaux pour les tours, plus 8 pour les murs.)
- 🏐 **Le filet de beach-volley** (servir par-dessus) : Combien de points manque-t-il à l'équipe qui mène pour gagner le set ? → **4** (Elle a 17 points et doit en avoir 21.)
- 🎏 **Le cerf-volant** (lâcher) : Combien de mètres de fil faut-il dérouler ? → **20** (Un tiers de 30 m, c'est 10 m. Deux tiers, c'est le double.)
- 🍦 **Le chariot de glaces** (commander au) : Combien coûtent 4 cornets de deux boules, en euros ? → **14** (4 × 3,50 € : calcule 4 × 3 €, puis 4 × 0,50 €.)
- 🚿 **La douche de plage** (se rincer sous) : Combien de litres coulent en 20 secondes ? → **3** (20 secondes, c'est le tiers d'une minute : le tiers de 9 litres.)
- 🐚 **Les coquillages** (ramasser) : 5 objets à ramasser. Cinq coquillages ! En spirale, en éventail, en cône : la géométrie de la mer.
- 🏃 **Course d'orientation** (La monitrice du club de plage) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Pince-mi le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏔️ Col-des-Cimes — « Avalanche de calculs au Col-des-Cimes »

Identifiant : `montagne` • pièce à retrouver : la molette dorée • 1 carreau = 50 m • origine dans le coin de la station

> Bienvenue au Col-des-Cimes ! Pas de rues ici : de la neige, trois chalets, un téléphérique et le Pic du Compas. L'origine du repère est dans le coin de la station, et 1 carreau = 50 m. La molette dorée du Compas d'Or a disparu pendant la tempête… Interroge les gens de la station, et essaie tout : téléphérique, skis, patinoire !

### Étape 1 — Le pisteur (5e)

- **Énoncé** : Le pisteur t'attend sur le front de neige, au point (8 ; 2).
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : Le pisteur).
- **Indice** : Abscisse 8, ordonnée 2 : avance tout droit depuis l'entrée de la station.
- **Ce qu'on apprend** : « Pendant la tempête, on a forcé mon chalet : la molette dorée a disparu. La monitrice a vu des traces. Son abscisse : l'écart, en degrés, entre −4 °C et 6 °C. Son ordonnée : 2 × 5. »

### Étape 2 — La monitrice de ski (5e)

- **Énoncé** : La monitrice de ski. Son abscisse : l'écart, en degrés, entre −4 °C et 6 °C. Son ordonnée : 2 × 5.
- **Réponse** : aller en **(10 ; 10)** et inspecter (témoin : La monitrice de ski).
- **Indice** : De −4 à 0, il y a 4 degrés ; de 0 à 6, encore 6 : l'écart est 10. Et 2 × 5 = 10.
- **Ce qu'on apprend** : « Des traces de sabots, pas de chaussures ! Elles filaient vers le refuge. Le berger y est. Son abscisse : la température finale, en degrés : il faisait −2 °C, puis elle a monté de 5 degrés. Son ordonnée : −1 + 9. »
- **Question** : Il fait −7 °C à l'aube et 2 °C à midi. De combien de degrés la température a-t-elle monté ? → **9** (De −7 à 0 : 7 degrés. De 0 à 2 : 2 degrés. En tout, 9 degrés.)

### Étape 3 — Le berger (5e)

- **Énoncé** : Le berger. Son abscisse : la température finale, en degrés : il faisait −2 °C, puis elle a monté de 5 degrés. Son ordonnée : −1 + 9.
- **Réponse** : aller en **(3 ; 8)** et inspecter (témoin : Le berger).
- **Indice** : −2 + 5 = 3. Et −1 + 9 = 8 : le point (3 ; 8), près du cor des Alpes.
- **Ce qu'on apprend** : « −2 + 5 = 3 et −1 + 9 = 8 : te voilà. Mon troupeau a eu peur d'un bouquetin. La skieuse du front de neige a perdu son chien dans la panique : elle est au point (9 ; 5). »

### Étape 4 — Le chien de la skieuse (5e)

- **Énoncé** : La skieuse est au point (9 ; 5). Son chien a la même abscisse qu'elle, et son ordonnée vaut 5 − (−2). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la skieuse. Bon animal en **(9 ; 7)** ; leurres en (9 ; 3), (7 ; 5).
- **Destinataire** : La skieuse, en (9 ; 5).
- **Indice** : Soustraire −2, c'est ajouter 2 : 5 − (−2) = 5 + 2 = 7. Le point (9 ; 7).
- **Ce qu'on apprend** : « Tartiflette ! » Elle était en (9 ; 7) : soustraire −2, c'est ajouter 2. « Elle aboie vers la piste… La patronne du canon à neige a tout vu. Son abscisse : −6 + 20. Son ordonnée : −3 − (−11). »

### Étape 5 — La nivocultrice (5e)

- **Énoncé** : La nivocultrice, près de son canon à neige. Son abscisse : −6 + 20. Son ordonnée : −3 − (−11).
- **Réponse** : aller en **(14 ; 8)** et inspecter (témoin : La nivocultrice).
- **Indice** : −6 + 20 = 14. Et −3 − (−11) = −3 + 11 = 8 : le point (14 ; 8).
- **Ce qu'on apprend** : « 14 et 8, exact ! Un bouquetin à lunettes a traversé ma neige fraîche. Il se cache là où l'abscisse et l'ordonnée valent toutes les deux l'écart entre 3 °C et −12 °C. »
- **Question** : Combien vaut −5 − (−8) ? → **3** (Soustraire −8, c'est ajouter 8 : −5 + 8 = 3.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur se cache là où l'abscisse et l'ordonnée valent toutes les deux l'écart, en degrés, entre 3 °C et −12 °C.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Bouquetin Oméga).
- **Indice** : De −12 à 0 : 12 degrés. De 0 à 3 : 3 degrés. L'écart est 15 : le point (15 ; 15), derrière le Pic.
- **Ce qu'on apprend** : Le Bouquetin Oméga, tapi derrière le Pic ! « Bêêê… 3 − (−12) = 15. Je voulais régler la météo. Tiens, ta molette. »

### Manipulations

- 🚡 **Le téléphérique** (monter dans) : Combien de secondes dure la montée ? → **200** (Dénivelé : 2 200 − 1 200 = 1 000 m. Combien de fois 5 m dans 1 000 m ?)
- ⛷️ **La piste du Pic** (chausser les skis pour) : Combien de secondes ce skieur met-il pour descendre les 4 km ? → **400** (4 km = 4 000 m. À 10 m par seconde : 4 000 ÷ 10.)
- ⛸️ **La patinoire** (patiner sur) : Quelle est l'aire de la glace, en mètres carrés ? → **1800** (Aire d'un rectangle : longueur × largeur, soit 60 × 30.)
- ⛄ **Le bonhomme de neige** (bâtir) : Quelle est la hauteur du bonhomme, en centimètres ? → **140** (Les trois diamètres : 80 cm, 40 cm, 20 cm. Additionne-les.)
- ❄️ **Le canon à neige** (mettre en route) : Combien de mètres cubes de neige a-t-il fabriqués ? → **300** (Deux fois plus de neige que d'eau.)
- 🌡️ **Le thermomètre de la station** (lire) : Quel est l'écart de température entre le village et le sommet, en degrés ? → **12** (De −9 à 0 il y a 9 degrés, puis de 0 à 3 encore 3 degrés.)
- ☕ **Le comptoir à chocolat chaud** (commander au) : Combien coûtent 2 chocolats chauds avec chantilly, en centimes ? → **620** (Un chocolat avec chantilly : 2,50 + 0,60 = 3,10 €. Double, puis convertis en centimes.)
- 📯 **Le cor des Alpes** (souffler dans) : Au bout de combien de secondes entend-on l'écho ? → **4** (Le son fait l'aller et le retour : 2 × 680 m = 1 360 m, à 340 m par seconde.)
- 🧤 **Les moufles perdues** (ramasser) : 5 objets à ramasser. Cinq moufles… Cela fait deux paires, et une moufle toute seule : 5 = 2 × 2 + 1.
- 🏃 **Course d'orientation** (Le pisteur-secouriste) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Flocon le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏰 Château-Fort — « Le voleur du Château-Fort »

Identifiant : `chateau` • pièce à retrouver : la charnière • 1 carreau = 10 m • origine au puits de la cour

> Voici Château-Fort ! Des douves, un pont, une muraille carrée, quatre tours et un donjon. L'origine du repère est le puits, au centre de la cour, et 1 carreau = 10 m : les coordonnées vont de −8 à 8. La charnière du Compas d'Or a disparu de la salle du trésor… Passe le pont, interroge les gens du château, et essaie tout : catapulte, donjon, chemin de ronde !

### Étape 1 — Le garde du pont (5e)

- **Énoncé** : Le garde du pont t'attend devant les douves, au point (−2 ; −7).
- **Réponse** : aller en **(−2 ; −7)** et inspecter (témoin : Le garde du pont).
- **Indice** : Abscisse −2, ordonnée −7 : tout près de l'entrée, du côté des abscisses négatives.
- **Ce qu'on apprend** : « Halte ! Ah, c'est toi, détective. On a volé la charnière dorée du trésor. Passe le pont : le palefrenier a vu quelqu'un rôder. Son abscisse est l'opposé de −4, son ordonnée vaut −6 + 4. »

### Étape 2 — Le palefrenier (5e)

- **Énoncé** : Le palefrenier, dans la cour : son abscisse est l'opposé de −4, son ordonnée vaut −6 + 4.
- **Réponse** : aller en **(4 ; −2)** et inspecter (témoin : Le palefrenier).
- **Indice** : L'opposé de −4 est 4. Et −6 + 4 = −2 : on avance de 4 en partant de −6.
- **Ce qu'on apprend** : « Une ombre a sauté par-dessus les bottes de foin, puis a filé chez le forgeron. Il est au symétrique de ma place, (4 ; −2), par rapport à l'axe des ordonnées. »

### Étape 3 — Le forgeron (5e)

- **Énoncé** : Le forgeron est au symétrique du point (4 ; −2) par rapport à l'axe des ordonnées.
- **Réponse** : aller en **(−4 ; −2)** et inspecter (témoin : Le forgeron).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Mon marteau a disparu une minute, et je l'ai retrouvé… avec des poils de chat dessus ! Le moine cherche justement le sien. Il est au point (−3 ; 3). »
- **Question** : Quel est le symétrique du point (−5 ; 2) par rapport à l'axe des abscisses ? → **(−5 ; −2)** (Par rapport à l'axe des abscisses, l'abscisse ne change pas et l'ordonnée devient son opposé.)

### Étape 4 — Le chat du moine (5e)

- **Énoncé** : Le moine est au point (−3 ; 3). Son chat Psautier a suivi le voleur : il est au symétrique du point (−3 ; 3) par rapport à l'origine O, le puits. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du moine. Bon animal en **(3 ; −3)** ; leurres en (3 ; 3), (−3 ; −3).
- **Destinataire** : Le moine, en (−3 ; 3).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.
- **Ce qu'on apprend** : « Psautier ! » Il était en (3 ; −3), de l'autre côté du puits. « Il miaule vers le donjon… Va voir la tavernière : son abscisse vaut −3 + 5, son ordonnée est la distance entre −1 et 3 sur un axe. »

### Étape 5 — La tavernière (5e)

- **Énoncé** : La tavernière : son abscisse vaut −3 + 5, son ordonnée est la distance entre les nombres −1 et 3 sur un axe gradué.
- **Réponse** : aller en **(2 ; 4)** et inspecter (témoin : La tavernière).
- **Indice** : −3 + 5 = 2. De −1 à 3, on compte 4 graduations : la distance est 3 − (−1) = 4.
- **Ce qu'on apprend** : « De −1 à 3, il y a 4 : tu ne t'es pas fait avoir ! J'ai vu un chat à blason se glisser près de la porte. Son abscisse : −7 + 5. Son ordonnée : 3 − 7. »
- **Question** : Quelle est la distance entre −6 et 2 sur un axe gradué ? → **8** (De −6 à 0 il y a 6, de 0 à 2 il y a 2 : 6 + 2 = 8. Une distance est toujours positive.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur se cache là où l'abscisse vaut −7 + 5 et l'ordonnée 3 − 7.
- **Réponse** : aller en **(−2 ; −4)** et inspecter (témoin : Le Chat Blason).
- **Indice** : −7 + 5 = −2 et 3 − 7 = −4 : le point (−2 ; −4), près de la porte.
- **Ce qu'on apprend** : Le Chat Blason, tapi derrière la forge ! « Miaou… −7 + 5 = −2 et 3 − 7 = −4. Tu comptes bien, pour un deux-pattes. Voilà la charnière. »

### Manipulations

- 💧 **Le puits** (descendre le seau dans) : En combien de secondes le seau touche-t-il l'eau ? → **8** (Combien de fois 3 m dans 24 m ?)
- 🏰 **L'escalier du donjon** (monter) : Quelle est la hauteur du donjon, en mètres ? → **30** (150 × 20 cm = 3 000 cm. Convertis en mètres.)
- 🛡️ **Le chemin de ronde** (monter sur) : Quelle distance un garde parcourt-il en faisant tout le tour du chemin de ronde, en mètres ? → **400** (Le périmètre d'un carré : 4 fois le côté.)
- 🔨 **Le soufflet de la forge** (actionner) : Combien de fers doit-il forger ? → **60** (15 × 4 : calcule 10 × 4, puis 5 × 4.)
- 🎯 **La quintaine** (frapper) : À ce rythme, combien de tours ferait-il en 10 secondes ? → **15** (10 secondes, c'est 5 fois 2 secondes : 5 × 3 tours.)
- 🏹 **La cible des archers** (tirer sur) : Combien de points font ces trois flèches ? → **21** (9 + 7 + 5.)
- ☄️ **La catapulte** (charger) : un réglage à choisir, différent à chaque essai. Aujourd'hui, chaque sac de contrepoids ajoute 10 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **4 sacs** Aujourd'hui, chaque sac de contrepoids ajoute 8 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **5 sacs** Aujourd'hui, chaque sac de contrepoids ajoute 20 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **2 sacs** Aujourd'hui, chaque sac de contrepoids ajoute 5 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **8 sacs**
- ⛓️ **Le treuil de la herse** (tourner) : Combien de tours de manivelle faut-il ? → **12** (1,80 m = 180 cm. Combien de fois 15 cm dans 180 cm ?)
- 💰 **Le coffre du trésor** (ouvrir) : Combien d'écus reviennent au seigneur ? → **100** (Un quart de 240 : 60. Un tiers de 240 : 80. Retire-les de 240.)
- 💰 **Les écus perdus** (ramasser) : 5 objets à ramasser. Cinq écus retrouvés ! Avec les 240 du coffre, cela ferait 245… mais ceux-là étaient déjà comptés.
- 🏃 **Course d'orientation** (Le héraut du château) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Hermine la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🔧 Le Grand Garage — « Sabotage au Grand Garage »

Identifiant : `garage` • pièce à retrouver : l'écrou papillon • 1 carreau = 100 m • Rues : 3, 6, 9, 12, 15

> Au Grand Garage, quelqu'un a démonté le pont élévateur pour y voler l'écrou papillon du Compas d'Or ! Le Chat Cambouis laisse des traces de pattes noires partout. Consommation, réductions, tours de roue : chaque calcul te donne les coordonnées du lieu suivant.

### Étape 1 — La mécanicienne (6e)

- **Énoncé** : Commence par le Grand Garage : la mécanicienne t'attend tout près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La mécanicienne).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Il est parti avec une vieille voiture qui consomme 6 litres pour 100 km, et il voulait rouler 200 km. Le nombre de litres qu'il lui faut est l'abscisse de l'endroit où il est allé ; son ordonnée est 3. »

### Étape 2 — Le plein pour 200 km (6e)

- **Énoncé** : La voiture consomme 6 litres pour 100 km. Le nombre de litres nécessaires pour 200 km est l'abscisse du lieu ; son ordonnée est 3.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : Le pompiste).
- **Indice** : 200 km, c'est 2 fois 100 km : il faut 2 fois plus de carburant.
- **Ce qu'on apprend** : « Douze litres tout rond ! » 2 × 6 = 12 : la Station-Service est en (12 ; 3). « Sa voiture était noire de cambouis. Le lavage coûte 12 € : avec mon bon de −50 %, on obtient l'abscisse de l'endroit où il est allé ; avec un bon de −25 %, son ordonnée. »

### Étape 3 — Les bons de réduction (5e)

- **Énoncé** : Le lavage coûte 12 €. Son prix avec 50 % de réduction, en euros, est l'abscisse du lieu ; son prix avec 25 % de réduction est son ordonnée.
- **Réponse** : aller en **(6 ; 9)** et inspecter.
- **Indice** : 50 % de 12, c'est la moitié : on enlève 6. 25 % de 12, c'est le quart : on enlève 3.
- **Ce qu'on apprend** : De la mousse et des traces de pattes à la Station de Lavage ! 12 − 6 = 6 € et 12 − 3 = 9 € : (6 ; 9). Sur le sol, une étiquette : « Roue neuve : 2 m de tour. » Et, au feutre : « Nombre de tours pour avancer de 30 m = mon abscisse. Mon ordonnée ne change pas. »
- **Question** : Une réduction de 25 % sur 12 €, c'est une économie de… → **3 €** (25 % = 1/4, et le quart de 12 € est 3 €. Le nouveau prix est donc 12 − 3 = 9 €.)

### Étape 4 — Les tours de roue (6e)

- **Énoncé** : Une roue avance de 2 m à chaque tour. Le nombre de tours qu'elle fait pour avancer de 30 m est l'abscisse du lieu suivant ; son ordonnée est 9, comme celle de la Station de Lavage.
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : Le vendeur de pièces).
- **Indice** : Combien de fois 2 m dans 30 m ?
- **Ce qu'on apprend** : « Il cherchait des boulons ! » 30 ÷ 2 = 15 tours : Pièces Auto est en (15 ; 9). « Il doit changer 3 roues, et chaque roue tient par 4 boulons. Le nombre de roues est l'abscisse de l'endroit où il est parti ; le nombre de boulons est son ordonnée. »

### Étape 5 — Les roues et les boulons (6e)

- **Énoncé** : Le voleur change 3 roues, et chaque roue tient par 4 boulons. Le nombre de roues est l'abscisse du lieu ; le nombre de boulons est son ordonnée.
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : Le monteur de pneus).
- **Indice** : 3 roues, 4 boulons chacune : 3 × 4.
- **Ce qu'on apprend** : « Ses trois roues sont montées ! » 3 × 4 = 12 boulons : Pneus Express est en (3 ; 12). « Il est reparti à 90 km/h, pile. La distance qu'il parcourt en 10 minutes, en kilomètres, est l'abscisse du carrefour tout près de sa cachette, et aussi son ordonnée. » Mais le gardien de la casse t'appelle : il a besoin de toi !

### Étape 6 — Le chien de la casse (6e)

- **Énoncé** : Avant de poursuivre le voleur, aide le gardien de la Casse Auto : son chien de garde s'est sauvé. Trois chiens noirs traînent dans le quartier ; le sien est au carrefour d'abscisse 2 × 7 + 1 et d'ordonnée 24 ÷ 2. Va le chercher (Espace) et ramène-le devant la Casse Auto, tout près du point (9 ; 15).
- **Livraison** : le chien du gardien. Bon animal en **(15 ; 12)** ; leurres en (12 ; 15), (12 ; 12).
- **Destinataire** : Le gardien de la casse, en (9 ; 15).
- **Indice** : 2 × 7 + 1 : la multiplication d'abord. 24 ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : « Boulon ! Au pied ! » 2 × 7 + 1 = 15 et 24 ÷ 2 = 12 : il était en (15 ; 12). « Merci ! Ton voleur roulait à 90 km/h : à toi de calculer où il est. »

### Étape 7 — Dix minutes à 90 km/h (5e)

- **Énoncé** : Le voleur roule à 90 km/h, à vitesse constante. La distance qu'il parcourt en 10 minutes, en kilomètres, est l'abscisse du carrefour tout près de sa cachette, et aussi son ordonnée.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Chat Cambouis).
- **Indice** : En 60 minutes, il parcourt 90 km. 10 minutes, c'est 6 fois moins.
- **Ce qu'on apprend** : Le Chat Cambouis, coincé au Contrôle Technique ! 90 ÷ 6 = 15 km : (15 ; 15). « Miaou… contrôle raté. Tenez, votre écrou papillon. Il est bien serré, au moins ! »

## 🛍️ La galerie marchande — « Soldes mouvementés à la galerie »

Identifiant : `galeries` • pièce à retrouver : le crayon • 1 carreau = 5 m • origine à la fontaine de l'atrium

> Bienvenue dans la galerie marchande ! Deux allées se croisent à la fontaine de l'atrium : c'est l'origine du repère, et 1 carreau = 5 m. Une boutique dans chaque coin… et un voleur, le Chat des Soldes, qui a filé avec le crayon du Compas d'Or. Entre dans les boutiques, et essaie tout : escalator, piano, train électrique !

### Étape 1 — L'hôtesse d'accueil (5e)

- **Énoncé** : L'hôtesse d'accueil est dans l'allée d'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : L'hôtesse d'accueil).
- **Indice** : Abscisse 0 : reste sur l'axe des ordonnées, celui qui passe par la fontaine. Arrête-toi à la graduation −5.
- **Ce qu'on apprend** : « Un chat a traversé toute la galerie avec un crayon doré dans la gueule ! La libraire l'a vu passer : elle est dans sa boutique, au point (−4 ; 3). »

### Étape 2 — La libraire (5e)

- **Énoncé** : La libraire est dans sa boutique, au point (−4 ; 3) : abscisse négative, ordonnée positive.
- **Réponse** : aller en **(−4 ; 3)** et inspecter (témoin : La libraire).
- **Indice** : Depuis la fontaine : 4 carreaux du côté des abscisses négatives, puis 3 carreaux du côté des ordonnées positives. Entre par une porte vitrée.
- **Ce qu'on apprend** : « Il a sauté par-dessus mes livres ! Puis il a filé au magasin de sport : le vendeur est au symétrique de ma place, (−4 ; 3), par rapport à l'origine. »

### Étape 3 — Le vendeur de sport (5e)

- **Énoncé** : Le vendeur de sport est au symétrique du point (−4 ; 3) par rapport à l'origine O, le centre de la fontaine.
- **Réponse** : aller en **(4 ; −3)** et inspecter (témoin : Le vendeur de sport).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.
- **Ce qu'on apprend** : « Il s'est caché derrière les ballons, puis il est reparti ! Le chien de la confiseuse lui a couru après. » Tu es au point (4 ; −3) : l'opposé de −4 et l'opposé de 3.
- **Question** : Ici, tout est soldé à −25 %. Un ballon coûtait 20 €. Quel est son nouveau prix ? → **15 €** (25 % de 20 €, c'est le quart : 5 €. Nouveau prix : 20 − 5 = 15 €.)

### Étape 4 — Le chien de la confiseuse (5e)

- **Énoncé** : La patronne de la confiserie est au point (−3 ; −4). Son chien Caramel a couru après le voleur : il est au symétrique du point (−3 ; −4) par rapport à l'axe des ordonnées. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la confiseuse. Bon animal en **(3 ; −4)** ; leurres en (3 ; 4), (−3 ; 4).
- **Destinataire** : La patronne de la confiserie, en (−3 ; −4).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Caramel ! » Il était en (3 ; −4), au magasin de sport, une étiquette déchirée coincée dans son collier. « Il aboie vers les jouets : le voleur doit y être ! »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Une étiquette déchirée : « Mon abscisse : le prix, en euros, d'un jouet de 16 € soldé à −75 %. Mon ordonnée : la moitié de 8. »
- **Réponse** : aller en **(4 ; 4)** et inspecter (témoin : Le Chat des Soldes).
- **Indice** : −75 % : on enlève les trois quarts, il reste le quart du prix. Le quart de 16 € est 4 €. Et la moitié de 8 est 4.
- **Ce qu'on apprend** : Le Chat des Soldes, caché près du train électrique ! « Miaou… Il reste le quart de 16 €, soit 4 €, et la moitié de 8 fait 4 : le point (4 ; 4). Voilà le crayon. »

### Manipulations

- ⛲ **La fontaine aux pièces** (lancer une pièce) : Combien de centimes y a-t-il au fond de la fontaine ? → **100** (20 pièces de 5 centimes.)
- 🔼 **L'escalator** (monter) : En combien de secondes une marche va-t-elle du bas jusqu'en haut ? → **15** (30 marches, 2 marches chaque seconde.)
- 📸 **Le photomaton** (se faire photographier) : Combien coûtent 12 photos, en euros ? → **15** (12 photos, c'est 3 fois 4 photos.)
- 🥤 **Le distributeur de boissons** (acheter une boisson) : Combien de centimes la machine te rend-elle ? → **40** (2 € = 200 centimes, 1,60 € = 160 centimes.)
- 🎠 **Le cheval à pièces** (monter dessus) : Combien de minutes se balance-t-il pour 5 € ? → **10** (5 fois 2 minutes.)
- 🎹 **Le piano en libre-service** (jouer) : Combien de touches noires a-t-il ? → **36** (Enlève les 52 touches blanches des 88 touches.)
- 📚 **L'échelle de la librairie** (grimper) : Combien de livres porte ce rayonnage ? → **210** (6 × 35 : calcule 6 × 30, puis 6 × 5.)
- 🚂 **Le train électrique** (mettre en marche) : Combien de tours fait-il en 1 minute ? → **10** (Une minute, c'est 60 secondes : combien de fois 6 secondes ?)
- 🍬 **La machine à bonbons** (tourner la poignée) : Combien de bonbons rouges contient-elle ? → **12** (Un cinquième de 60 : partage 60 en 5 parts égales.)
- 🏀 **Le panier de basket** (tirer) : Combien de points rapportent 7 tirs réussis ? → **21** (7 fois 3 points.)
- 🛒 **Les paniers oubliés** (ranger) : 5 objets à ramasser. Les cinq paniers sont rangés ! Chacun contenait 4 articles oubliés : 20 articles retournent en rayon.
- 🐾 **Poursuite** (Caddie le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🦁 Le Zoo de Géomé — « Évasion au Zoo de Géomé »

Identifiant : `zoo` • pièce à retrouver : la rondelle • 1 carreau = 20 m • origine dans le coin du zoo

> Bienvenue au Zoo de Géomé ! Pas de rues ici : des allées de gravier, quatre enclos, une volière, et un petit train. L'origine du repère est dans le coin du zoo, et 1 carreau = 20 m. Cette nuit, quelqu'un a ouvert une cage… et la rondelle du Compas d'Or a disparu. Interroge les soigneurs, et essaie tout ce qui s'actionne !

### Étape 1 — La soigneuse (6e)

- **Énoncé** : La soigneuse t'attend dans la grande allée, juste après le portail : au point (8 ; 2).
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : La soigneuse).
- **Indice** : Abscisse 8, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Détective ! La cage du fennec était ouverte ce matin, et il manque une rondelle dorée à la serrure. Le soigneur des éléphants a entendu du bruit : son abscisse est 2 × 3, son ordonnée 20 ÷ 2. »

### Étape 2 — Le soigneur des éléphants (6e)

- **Énoncé** : Le soigneur des éléphants : son abscisse est 2 × 3, son ordonnée est 20 ÷ 2.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le soigneur des éléphants).
- **Indice** : 2 × 3 = 6 et 20 ÷ 2 = 10 : le point (6 ; 10), au coin de l'enclos des éléphants.
- **Ce qu'on apprend** : « Vers minuit, les éléphants ont barri : quelqu'un courait vers les manchots. La vétérinaire y était. Elle se tient au milieu du segment qui joint les points (8 ; 2) et (12 ; 6). »
- **Question** : L'enclos des éléphants est un rectangle de 100 m sur 92 m. Quel est son périmètre ? → **384 m** (2 × (100 + 92) = 2 × 192 = 384 m.)

### Étape 3 — La vétérinaire (6e)

- **Énoncé** : La vétérinaire est au milieu du segment qui joint les points (8 ; 2) et (12 ; 6).
- **Réponse** : aller en **(10 ; 4)** et inspecter (témoin : La vétérinaire).
- **Indice** : Le milieu : à mi-chemin en abscisse (entre 8 et 12, c'est 10) et à mi-chemin en ordonnée (entre 2 et 6, c'est 4).
- **Ce qu'on apprend** : « Le milieu de (8 ; 2) et (12 ; 6), c'est bien (10 ; 4). J'ai vu une ombre rayée filer vers la gare du petit train. Une fermière, venue livrer du foin, y cherche justement son chien ! Elle est au point (5 ; 3). »

### Étape 4 — Le chien de la fermière (6e)

- **Énoncé** : La fermière est au point (5 ; 3). Son chien Domino a suivi le voleur : il a la même abscisse qu'elle, et une ordonnée trois fois plus grande. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la fermière. Bon animal en **(5 ; 9)** ; leurres en (9 ; 5), (3 ; 9).
- **Destinataire** : La fermière, en (5 ; 3).
- **Indice** : Même abscisse : 5. Ordonnée : 3 × 3 = 9. Le point (5 ; 9), dans l'allée qui longe les éléphants.
- **Ce qu'on apprend** : « Domino ! » Il était en (5 ; 9). « Il grogne vers la nurserie… Va voir le photographe : il a tout pris en photo. Son abscisse est le nombre de dizaines de 137, son ordonnée le chiffre des unités de 49. »

### Étape 5 — Le photographe (6e)

- **Énoncé** : Le photographe : son abscisse est le nombre de dizaines de 137, son ordonnée est le chiffre des unités de 49.
- **Réponse** : aller en **(13 ; 9)** et inspecter (témoin : Le photographe).
- **Indice** : Dans 137, il y a 13 dizaines (130) et 7 unités. Le chiffre des unités de 49 est 9.
- **Ce qu'on apprend** : « 13 dizaines dans 137, et 9 unités dans 49 : (13 ; 9). Regarde ma photo : un chat rayé, une rondelle dans la gueule ! Il s'est caché là où l'abscisse vaut 2 × 7 et l'ordonnée la moitié de 6. »
- **Question** : Quel est le nombre de dizaines de 205 ? → **20** (205 = 20 dizaines et 5 unités. Le chiffre des dizaines est 0, mais le nombre de dizaines est 20.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur se cache là où l'abscisse vaut 2 × 7 et l'ordonnée la moitié de 6.
- **Réponse** : aller en **(14 ; 3)** et inspecter (témoin : Le Chat Rayure).
- **Indice** : 2 × 7 = 14, et la moitié de 6 est 3 : le point (14 ; 3), devant la nurserie.
- **Ce qu'on apprend** : Le Chat Rayure, tapi devant la nurserie ! « Miaou… 2 × 7 = 14 et la moitié de 6, c'est 3. Je voulais juste voir le lionceau. Tiens, ta rondelle. »

### Manipulations

- 🎟️ **Le guichet** (prendre un billet) : Combien cette famille paie-t-elle en tout, en euros ? → **36** (2 × 9 € pour les adultes, 3 × 6 € pour les enfants, puis additionne.)
- 🚂 **Le petit train** (monter dans) : Combien de mètres mesure le circuit (le périmètre du rectangle) ? → **384** (Périmètre d'un rectangle : 2 × (60 + 132).)
- 🚿 **La douche des éléphants** (ouvrir le robinet de) : Combien de litres un éléphant boit-il en une semaine ? → **1050** (7 jours : 7 × 150. Calcule 7 × 100, puis 7 × 50.)
- 🌿 **La mangeoire des girafes** (hisser) : Combien de centimètres manque-t-il au girafon pour atteindre la mangeoire à 5 m ? → **300** (5 m − 2 m = 3 m, à convertir en centimètres.)
- 🔭 **Le mirador des lions** (grimper sur) : Combien de barreaux faut-il monter pour arriver à 4 m ? → **16** (4 m = 400 cm. Combien de fois 25 cm dans 400 cm ?)
- 🐟 **Le seau de poissons** (lancer) : Combien de poissons faut-il pour un repas ? → **108** (36 × 3 : calcule 30 × 3, puis 6 × 3.)
- 🐦 **La trappe de la volière** (ouvrir) : Combien de perroquets rouges y a-t-il ? → **6** (Un quart de 24 : partage 24 en 4 parts égales.)
- ⚖️ **La balance de la nurserie** (peser le lionceau sur) : Combien pèsera-t-il dans 4 semaines, en kilogrammes ? → **5** (4 × 500 g = 2 000 g, soit 2 kg de plus que ses 3 kg.)
- 🍼 **Le biberon de l'éléphanteau** (préparer) : casse-tête (obtenir 4 L avec le seau de 5 L et le seau de 3 L)
- 🔭 **La longue-vue** (regarder dans) : Combien de centimètres mesure-t-il en vrai ? → **5** (Il paraît 8 fois plus grand : divise 40 par 8.)
- 🔥 **Le brasero du goûter** (allumer) : Combien de brochettes peut-on faire avec un paquet ? → **6** (Combien de fois 5 dans 30 ?)
- 🕊️ **Les plumes de perroquet** (ramasser) : 5 objets à ramasser. Cinq plumes : deux rouges, deux bleues, une jaune. Deux cinquièmes de rouges, deux cinquièmes de bleues, un cinquième de jaune.
- 🏃 **Course d'orientation** (L'animatrice du zoo) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Pistache la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🎪 Le campement du cirque — « Le numéro disparu du Cirque Pythagore »

Identifiant : `cirque` • pièce à retrouver : la vis de réglage • 1 carreau = 10 m • origine devant le chapiteau

> Le cirque Pythagore a planté son chapiteau dans le pré. Ici, pas de rues : des allées de sciure, des roulottes, une ménagerie. L'origine du repère est juste devant l'entrée du chapiteau, et 1 carreau = 10 m : les coordonnées vont de −7 à 7. Ce soir, grande première… mais deux vis de réglage ont disparu : celle du trapèze et celle du Compas d'Or ! Mène l'enquête, et essaie tout ce qui porte une pastille orange : canon, trapèze, cloche…

### Étape 1 — Monsieur Loyal (5e)

- **Énoncé** : Passe le portail et remonte l'allée de sciure. Monsieur Loyal t'attend au point (0 ; −5) : abscisse 0, ordonnée −5.
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Monsieur Loyal).
- **Indice** : Les points d'abscisse 0 sont sur l'axe des ordonnées : l'allée le suit. Avance jusqu'à la graduation −5.
- **Ce qu'on apprend** : « Détective, enfin ! La vis de réglage du trapèze a disparu : sans elle, pas de spectacle. La dompteuse a vu une ombre filer. Tu la trouveras au symétrique du point (3 ; −3) par rapport à l'axe des ordonnées. »

### Étape 2 — La dompteuse (5e)

- **Énoncé** : La dompteuse est au symétrique du point (3 ; −3) par rapport à l'axe des ordonnées.
- **Réponse** : aller en **(−3 ; −3)** et inspecter (témoin : La dompteuse).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « L'ombre a couru vers les cages ! » L'opposé de 3 est −3 : tu es au point (−3 ; −3). « Depuis ici, fais ce déplacement : abscisse −2, ordonnée +3. »
- **Question** : Quelle distance sépare les points (3 ; −3) et (−3 ; −3) ? Rappel : 1 carreau = 10 m. → **60 m** (De −3 à 3, il y a 6 carreaux : 6 × 10 m = 60 m.)

### Étape 3 — Devant les cages (5e)

- **Énoncé** : Depuis la dompteuse (−3 ; −3), fais ce déplacement : abscisse −2, ordonnée +3.
- **Réponse** : aller en **(−5 ; 0)** et inspecter.
- **Indice** : Abscisse : −3 − 2. Ordonnée : −3 + 3.
- **Ce qu'on apprend** : −3 − 2 = −5 et −3 + 3 = 0 : te voilà au point (−5 ; 0), sur l'axe des abscisses, devant les cages. Des poils de chat dans la sciure… et le caniche savant du clown a disparu, lui aussi !

### Étape 4 — Le caniche savant (5e)

- **Énoncé** : Le clown Zéro attend au point (−4 ; 2). Son caniche Virgule s'est sauvé : il est au symétrique du point (−3 ; −4) par rapport à l'origine du repère. Trois caniches blancs se ressemblent : prends le bon (Espace) et ramène-le au clown.
- **Livraison** : le caniche savant. Bon animal en **(3 ; 4)** ; leurres en (3 ; −4), (−3 ; 4).
- **Destinataire** : Le clown Zéro, en (−4 ; 2).
- **Indice** : Symétrie par rapport à l'origine : on prend l'opposé de l'abscisse et l'opposé de l'ordonnée.
- **Ce qu'on apprend** : « Virgule ! » Il était bien en (3 ; 4), derrière le chapiteau. « Il a flairé le voleur : il tire sur sa laisse vers les allées… »

### Étape 5 — La piste des coussinets (5e)

- **Énoncé** : Le caniche Virgule suit la piste du voleur. Il s'arrête au milieu du segment qui joint les points (6 ; −4) et (0 ; −2).
- **Réponse** : aller en **(3 ; −3)** et inspecter.
- **Indice** : Milieu : (6 + 0) ÷ 2 pour l'abscisse, (−4 + (−2)) ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : ((6 + 0) ÷ 2 ; (−4 − 2) ÷ 2) = (3 ; −3). Dans la sciure, un billet griffonné !
- **Question** : Combien vaut (−4) + (−2) ? → **−6** (On ajoute deux nombres négatifs : −4 − 2 = −6. Et −6 ÷ 2 = −3, l'ordonnée du milieu.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le billet dit : « Mon abscisse est l'opposé de −4. Mon ordonnée est le résultat de 4 − 3. » Trouve la cachette.
- **Réponse** : aller en **(4 ; 1)** et inspecter (témoin : Le Chat Funambule).
- **Indice** : L'opposé de −4 est 4. Et 4 − 3 = 1.
- **Ce qu'on apprend** : Le Chat Funambule, tapi près du groupe électrogène ! « Miaou… L'opposé de −4, c'est 4, et 4 − 3 = 1 : le point (4 ; 1). Tiens, ta vis… et la vis de réglage du Compas d'Or. » Le spectacle peut commencer : le Grand Chapiteau est ouvert !

### Manipulations

- 🎟 **La caisse** (prendre un billet) : Combien paient 2 adultes et 3 enfants, en euros ? → **45** (2 × 12 pour les adultes, 3 × 7 pour les enfants, puis ajoute.)
- 🐘 **L'éléphant** (nourrir) : Combien de bottes de foin mange-t-il par jour ? → **6** (Combien de fois 25 kg dans 150 kg ?)
- 🤸 **Le trapèze** (monter) : Combien d'allers-retours le trapèze fait-il en 1 minute ? → **15** (Une minute, c'est 60 secondes : combien de fois 4 secondes ?)
- 🏋 **L'haltère de l'hercule** (soulever) : Combien pèse l'haltère en tout, en kilogrammes ? → **90** (Quatre disques de 20 kg, plus la barre de 10 kg.)
- 💥 **Le canon** (entrer dans le canon) : un réglage à choisir, différent à chaque essai. Poudre du jour : le vol durera 2 secondes. Le filet est à 30 m. À quelle vitesse régler le canon ? → **15 m/s** Poudre du jour : le vol durera 1,5 seconde. Le filet est à 30 m. À quelle vitesse régler le canon ? → **20 m/s** Poudre du jour : le vol durera 2,5 secondes. Le filet est à 30 m. À quelle vitesse régler le canon ? → **12 m/s** Poudre du jour : le vol durera 3 secondes. Le filet est à 30 m. À quelle vitesse régler le canon ? → **10 m/s**
- 🎯 **Le chamboule-tout** (lancer la balle) : Combien de boîtes y a-t-il en tout ? → **10** (Ajoute les quatre étages : 4 + 3 + 2 + 1.)
- 🎶 **L'orgue de barbarie** (tourner la manivelle)
- 🔔 **La cloche de la parade** (sonner) : Combien de coups de cloche en tout pendant le spectacle ? → **24** (8 numéros, 3 coups chacun.)
- 🎈 **Les ballons** (lâcher) : Combien de ballons sont rouges ? → **4** (Le tiers de 12 : partage 12 en 3 parts égales.)
- 💡 **Le groupe électrogène** (basculer le levier) : Combien de lampions s'allument quand on bascule le levier ? → **36** (4 guirlandes de 9 lampions.)
- 🎳 **Les quilles du jongleur** (ramasser) : 5 objets à ramasser. Tu as retrouvé les 5 quilles ! Le jongleur reprend son numéro : il fait 2 lancers par seconde. En 30 secondes, cela fait 60 lancers.
- 🏃 **Course d'orientation** (Le moniteur d'orientation) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Chipie la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🤹 Sous le chapiteau — « La grande première »

Identifiant : `chapiteau` • pièce à retrouver : l'écrou doré • 1 carreau = 2 m • origine au centre de la piste

> Te voilà sous le Grand Chapiteau. La salle est ronde ; l'origine O du repère est le centre de la piste, et 1 carreau = 2 m. Pendant la répétition, l'écrou doré du grand trapèze a disparu… et c'est une pièce du Compas d'Or ! Interroge les artistes, et profites-en pour tout essayer : le fil, le trampoline, les projecteurs, la grosse caisse !

### Étape 1 — L'ouvreuse (5e)

- **Énoncé** : L'ouvreuse t'attend dans l'allée d'entrée, au point (0 ; −4).
- **Réponse** : aller en **(0 ; −4)** et inspecter (témoin : L'ouvreuse).
- **Indice** : Abscisse 0 : reste sur l'axe des ordonnées. Avance jusqu'à la graduation −4.
- **Ce qu'on apprend** : « Bonsoir, détective ! L'écrou doré du grand trapèze a disparu pendant la répétition. Va voir le régisseur : il est au bord de la piste. La piste est un cercle de centre O et de rayon 3 carreaux ; lui se tient sur l'axe des abscisses, du côté des abscisses négatives. »

### Étape 2 — Le régisseur (5e)

- **Énoncé** : Le régisseur est au bord de la piste, un cercle de centre O (0 ; 0) et de rayon 3 carreaux. Il est sur l'axe des abscisses, et son abscisse est négative.
- **Réponse** : aller en **(−3 ; 0)** et inspecter (témoin : Le régisseur).
- **Indice** : Sur l'axe des abscisses, l'ordonnée vaut 0. À 3 carreaux de O, du côté négatif : l'abscisse vaut −3.
- **Ce qu'on apprend** : « L'écuyère a tout vu ! Elle est sur le cercle de la piste, elle aussi : diamétralement opposée au point (0 ; −3). »
- **Question** : La piste a un rayon de 3 carreaux, et 1 carreau = 2 m. Quel est son diamètre ? → **12 m** (Rayon : 3 × 2 m = 6 m. Diamètre : 2 × 6 m = 12 m.)

### Étape 3 — L'écuyère (5e)

- **Énoncé** : L'écuyère est sur le bord de la piste, diamétralement opposée au point (0 ; −3) : le centre O est le milieu des deux points.
- **Réponse** : aller en **(0 ; 3)** et inspecter (témoin : L'écuyère).
- **Indice** : C'est le symétrique de (0 ; −3) par rapport à O : on prend l'opposé de chaque coordonnée.
- **Ce qu'on apprend** : « J'ai vu un chat gris traverser la piste ! La chatte du magicien le suivait de près. Demande-lui : il est près du rideau. »

### Étape 4 — La chatte du magicien (5e)

- **Énoncé** : Le magicien attend au point (−1 ; 4). Sa chatte Abscisse se cache sur la piste, au milieu du segment qui joint les points (−3 ; 0) et (1 ; −2). Trois chats se ressemblent : prends le bon (Espace) et ramène-le au magicien.
- **Livraison** : la chatte du magicien. Bon animal en **(−1 ; −1)** ; leurres en (1 ; 1), (−2 ; −1).
- **Destinataire** : Le magicien, en (−1 ; 4).
- **Indice** : Milieu : (−3 + 1) ÷ 2 pour l'abscisse, (0 + (−2)) ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : « Abscisse ! » Elle était en (−1 ; −1) : (−3 + 1) ÷ 2 = −1 et (0 − 2) ÷ 2 = −1. « Regarde : elle fixe un coin de la salle… et il y a un mot dans son collier. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le mot dit : « Je suis à 2 carreaux de l'axe des ordonnées et à 3 carreaux de l'axe des abscisses. Mon abscisse est positive, mon ordonnée est négative. »
- **Réponse** : aller en **(2 ; −3)** et inspecter (témoin : Le Chat Jongleur).
- **Indice** : À 2 carreaux de l'axe des ordonnées : l'abscisse vaut 2 ou −2. À 3 carreaux de l'axe des abscisses : l'ordonnée vaut 3 ou −3. Choisis les bons signes.
- **Ce qu'on apprend** : Le Chat Jongleur, au pied d'un mât ! « Miaou… Abscisse 2, ordonnée −3 : le point (2 ; −3). Bien joué. Voilà l'écrou doré. » Musique : le spectacle peut commencer !

### Manipulations

- 🤸 **Le fil du funambule** (traverser) : Combien de pas faut-il pour traverser le fil ? → **22** (50 cm, c'est la moitié d'un mètre : 2 pas par mètre.)
- 🤸 **Le trampoline** (sauter) : À quelle hauteur monte le 4e rebond, en centimètres ? → **200** (Double à chaque rebond : 25, puis 50, puis…)
- 🔥 **Le cerceau de feu** (allumer) : Quel est le diamètre du cerceau, en centimètres ? → **120** (Le diamètre est le double du rayon.)
- 🔵 **La boule d'équilibre** (pousser) : Combien de tours fait la boule pour traverser la piste ? → **4** (Combien de fois 3 m dans 12 m ?)
- 🔦 **La régie des projecteurs** (allumer) : Combien de tours de piste un rond de lumière fait-il en 1 minute ? → **5** (Une minute, c'est 60 secondes : combien de fois 12 secondes ?)
- 🥁 **La grosse caisse** (frapper) : Combien de coups frappe-t-il pendant un roulement de 1 minute ? → **120** (2 coups chaque seconde, pendant 60 secondes.)
- 🎤 **Le micro de Monsieur Loyal** (annoncer) : Combien de minutes dure le spectacle en tout ? → **63** (8 numéros de 6 minutes, puis ajoute l'entracte.)
- 🎭 **Le rideau des coulisses** (tirer la corde) : Combien d'anneaux dorés faut-il pour les 3 rideaux ? → **24** (3 rideaux, 2 pans par rideau, 4 anneaux par pan.)
- 🎩 **La malle du magicien** (ouvrir) : Combien de cartes reste-t-il dans le jeu ? → **39** (Le quart de 52, c'est 52 ÷ 4. Enlève-le de 52.)
- 🔴 **Les nez rouges des clowns** (ramasser) : 6 objets à ramasser. Tu as retrouvé les 6 nez rouges ! Les clowns sont 3 : cela fait 2 nez chacun, un sur le nez et un de rechange.

## 🎢 Géoland — « Panne générale à Géoland »

Identifiant : `parc` • pièce à retrouver : le curseur • 1 carreau = 20 m • origine à la fontaine de la place

> Bienvenue à Géoland ! Pas de rues ici : des allées, une place, et des attractions où l'on monte vraiment. L'origine du repère est la fontaine de la place, 1 carreau = 20 m, et les coordonnées vont de −8 à 8. Ce matin, panne générale : quelqu'un a volé le curseur du Compas d'Or, qui réglait toutes les machines. Interroge les forains… et essaie tout !

### Étape 1 — Le technicien (5e)

- **Énoncé** : Le technicien du parc t'attend dans la grande allée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le technicien).
- **Indice** : Abscisse 0 : reste sur l'axe des ordonnées, celui qui passe par la fontaine. Arrête-toi à la graduation −5.
- **Ce qu'on apprend** : « Tout est tombé en panne d'un coup ! Le curseur de réglage a disparu. L'opératrice de la grande roue a vu quelqu'un grimper. Son abscisse vaut −2 − 3, son ordonnée −4 + 6. »

### Étape 2 — L'opératrice de la grande roue (5e)

- **Énoncé** : L'opératrice de la grande roue : son abscisse vaut −2 − 3, son ordonnée vaut −4 + 6.
- **Réponse** : aller en **(−5 ; 2)** et inspecter (témoin : L'opératrice de la grande roue).
- **Indice** : −2 − 3 = −5 (on recule encore de 3) et −4 + 6 = 2 : le point (−5 ; 2).
- **Ce qu'on apprend** : « Une silhouette a sauté de nacelle en nacelle, puis a couru vers le carrousel. Le forain est au symétrique du point (2 ; −4) par rapport à l'axe des ordonnées. »

### Étape 3 — Le forain du carrousel (5e)

- **Énoncé** : Le forain du carrousel est au symétrique du point (2 ; −4) par rapport à l'axe des ordonnées.
- **Réponse** : aller en **(−2 ; −4)** et inspecter (témoin : Le forain du carrousel).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Il a tourné trois fois sur mon plus beau cheval, sans ticket ! Puis il a filé. La mascotte du parc a perdu son chien dans la bousculade : elle est au point (3 ; 1). »
- **Question** : Le carrousel fait un tour en 20 secondes. De quel angle tourne-t-il en 5 secondes ? → **90°** (5 secondes, c'est le quart de 20 secondes : un quart de tour, soit 360° ÷ 4 = 90°.)

### Étape 4 — Le chien de la mascotte (5e)

- **Énoncé** : La mascotte est au point (3 ; 1). Son chien a suivi le voleur : il est au symétrique du point (3 ; 1) par rapport à l'origine O, la fontaine. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la mascotte. Bon animal en **(−3 ; −1)** ; leurres en (3 ; −1), (−3 ; 1).
- **Destinataire** : La mascotte de Géoland, en (3 ; 1).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.
- **Ce qu'on apprend** : « Nougat ! » Il était en (−3 ; −1), de l'autre côté de la fontaine. « Il renifle vers la barbe à papa. La vendeuse est au milieu du segment qui joint (−2 ; −6) et (6 ; 2). »

### Étape 5 — La vendeuse de barbe à papa (5e)

- **Énoncé** : La vendeuse de barbe à papa est au milieu du segment qui joint les points (−2 ; −6) et (6 ; 2).
- **Réponse** : aller en **(2 ; −2)** et inspecter (témoin : La vendeuse de barbe à papa).
- **Indice** : Le milieu : à mi-chemin entre −2 et 6 pour l'abscisse (c'est 2), à mi-chemin entre −6 et 2 pour l'ordonnée (c'est −2).
- **Ce qu'on apprend** : « Entre −2 et 6, le milieu est 2 ; entre −6 et 2, c'est −2 : bien joué. Un chat tout collant de sucre vient de passer ! Son abscisse : la distance entre −2 et 4 sur un axe. Son ordonnée : −3 + 4. »
- **Question** : Quel est le milieu du segment qui joint (−4 ; 1) et (2 ; 5) ? → **(−1 ; 3)** (Abscisse : (−4 + 2) ÷ 2 = −1. Ordonnée : (1 + 5) ÷ 2 = 3.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : la distance entre les nombres −2 et 4 sur un axe gradué. Son ordonnée : −3 + 4.
- **Réponse** : aller en **(6 ; 1)** et inspecter (témoin : Le Chat Looping).
- **Indice** : De −2 à 4, on compte 6 graduations. Et −3 + 4 = 1 : le point (6 ; 1).
- **Ce qu'on apprend** : Le Chat Looping, caché au pied du grand huit ! « Miaou… 6 et 1, c'est ça. Je voulais faire tourner le grand huit à l'envers. Tiens, ton curseur. »

### Manipulations

- 🎟️ **La billetterie** (acheter des tickets à) : Combien d'euros économise-t-on en prenant un carnet plutôt que 10 tickets à l'unité ? → **5** (10 tickets à l'unité : 10 × 2,50 € = 25 €. Compare avec les 20 € du carnet.)
- 🎡 **La grande roue** (monter dans) : Quel angle, en degrés, sépare deux nacelles voisines ? → **45** (Un tour complet fait 360°, partagé en 8 parts égales.)
- 🎢 **Le grand huit** (monter dans) : Quelle est sa vitesse moyenne, en mètres par seconde ? → **8** (Deux tours : 2 × 240 m = 480 m, en 60 secondes. Divise la distance par la durée.)
- 🗼 **La tour de chute** (s'attacher dans) : Combien de fois la descente est-elle plus rapide que la montée ? → **5** (Même distance, mais 15 secondes pour monter et 3 secondes pour descendre : 15 ÷ 3.)
- 🎠 **Le carrousel** (monter sur) : Combien de tours fait-on avec un ticket ? → **9** (3 minutes = 180 secondes. Combien de fois 20 secondes ?)
- ☕ **Les tasses** (lancer) : Combien de tours une tasse fait-elle sur elle-même en une minute ? → **18** (6 tours de plateau par minute, et 3 tours de tasse à chaque fois.)
- 🍭 **La barbe à papa** (faire tourner) : Combien de grammes de sucre y a-t-il dans une barbe à papa ? → **25** (1 kg = 1 000 g, à partager en 40 parts égales.)
- 🦆 **La pêche aux canards** (pêcher) : Quel pourcentage des canards est gagnant ? → **25** (5 sur 20, c'est un quart. Un quart, c'est combien pour cent ?)
- 🎫 **Les tickets envolés** (ramasser) : 5 objets à ramasser. Cinq tickets retrouvés : à 2,50 € pièce, cela fait 12,50 € de tours de manège !
- 🏃 **Course d'orientation** (L'animateur de Géoland) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Guimauve la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ⛺ Le camping des Trois-Sapins — « Nuit agitée au camping »

Identifiant : `camping` • pièce à retrouver : la bague de serrage • 1 carreau = 10 m • origine dans le coin du camping

> Bienvenue au camping des Trois-Sapins ! Pas de rues : des allées de terre, des tentes, un lac, un parcours dans les arbres. L'origine du repère est dans le coin du camping, et 1 carreau = 10 m. Cette nuit, quelqu'un a fouillé les tentes… et la bague de serrage du Compas d'Or a disparu. Interroge les campeurs, et essaie tout : canoë, hamac, feu de camp !

### Étape 1 — Le gérant (6e)

- **Énoncé** : Le gérant du camping t'attend dans l'allée d'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le gérant du camping).
- **Indice** : Abscisse 7, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Cette nuit, on a ouvert toutes les glacières ! Et la bague dorée du compas de l'accueil a disparu. La monitrice du parcours dans les arbres a vu une ombre. Son abscisse : le quart de 12. Son ordonnée : la moitié de 14. »

### Étape 2 — La monitrice des arbres (6e)

- **Énoncé** : La monitrice du parcours dans les arbres. Son abscisse : le quart de 12. Son ordonnée : la moitié de 14.
- **Réponse** : aller en **(3 ; 7)** et inspecter (témoin : La monitrice du parcours).
- **Indice** : Le quart de 12 : 12 ÷ 4 = 3. La moitié de 14 : 7. Le point (3 ; 7), entre les deux grands arbres.
- **Ce qu'on apprend** : « Du haut de ma plate-forme, j'ai vu quelqu'un filer vers le lac avec un sac de chamallows. Le pêcheur y était. Son abscisse : les deux tiers de 12. Son ordonnée : les trois quarts de 12. »
- **Question** : Combien valent les trois cinquièmes de 20 ? → **12** (Un cinquième de 20, c'est 4. Trois cinquièmes : 3 × 4 = 12.)

### Étape 3 — Le pêcheur du lac (6e)

- **Énoncé** : Le pêcheur du lac. Son abscisse : les deux tiers de 12. Son ordonnée : les trois quarts de 12.
- **Réponse** : aller en **(8 ; 9)** et inspecter (témoin : Le pêcheur).
- **Indice** : Un tiers de 12, c'est 4 : deux tiers font 8. Un quart de 12, c'est 3 : trois quarts font 9.
- **Ce qu'on apprend** : « Deux tiers de 12, trois quarts de 12 : (8 ; 9). Bien vu ! Il a fait peur à mes truites, puis il a traversé le pré. Une campeuse cherche son chien depuis : elle est au point (11 ; 4). »

### Étape 4 — Le chien de la campeuse (6e)

- **Énoncé** : La campeuse est au point (11 ; 4). Son chien a la même ordonnée qu'elle, et son abscisse est le tiers de 15. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la campeuse. Bon animal en **(5 ; 4)** ; leurres en (3 ; 4), (4 ; 5).
- **Destinataire** : La campeuse, en (11 ; 4).
- **Indice** : Le tiers de 15 : 15 ÷ 3 = 5. Même ordonnée : 4. Le point (5 ; 4).
- **Ce qu'on apprend** : « Guimauve ! » Il était en (5 ; 4). « Il a du sucre plein les moustaches… Le voleur est passé par ici ! Son abscisse : le nombre de minutes dans un cinquième d'heure. Son ordonnée : le nombre d'heures entre 21 h et 10 h le lendemain matin. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : le nombre de minutes dans un cinquième d'heure. Son ordonnée : le nombre d'heures entre 21 h et 10 h le lendemain matin.
- **Réponse** : aller en **(12 ; 13)** et inspecter (témoin : Le Raton Pi).
- **Indice** : Une heure, c'est 60 minutes : un cinquième fait 12 minutes. De 21 h à minuit : 3 heures, puis 10 heures jusqu'à 10 h : 13 heures.
- **Ce qu'on apprend** : Le Raton Pi, caché derrière le lac, la tête dans un sac de chamallows ! « Mmmf… 12 et 13, tu m'as eu. Tiens, ta bague : elle ne se mange même pas. »

### Manipulations

- ⛺ **La tente à monter** (monter ou démonter) : Combien de pièces faut-il assembler en tout (brins et sardines) ? → **36** (4 × 6 brins = 24, plus les 12 sardines.)
- 🔥 **Le feu de camp** (allumer) : Combien de minutes dure la veillée ? → **90** (De 20 h 45 à 21 h : 15 minutes. De 21 h à 22 h 15 : 75 minutes.)
- 🎸 **La guitare** (jouer de) : Combien de mesures compte la chanson ? → **48** (Un couplet et son refrain : 8 + 4 = 12 mesures. Quatre fois de suite.)
- 🛶 **Le canoë** (embarquer dans) : Combien de minutes dure le tour du lac ? → **3** (Combien de fois 50 m dans 150 m ?)
- 🌲 **Le parcours dans les arbres** (grimper au) : Combien de pas faut-il pour traverser le pont de singe ? → **80** (32 m = 3 200 cm. Combien de fois 40 cm ?)
- 😴 **Le hamac** (s'allonger dans) : Combien d'allers-retours fait-il en une minute ? → **20** (Une minute, c'est 60 secondes : combien de fois 3 secondes ?)
- 🚰 **Les bidons du point d'eau** (remplir) : casse-tête (obtenir 6 L avec le bidon de 9 L et le bidon de 4 L)
- 🍢 **Le barbecue** (retourner les brochettes sur) : Combien de grammes de viande faut-il pour 10 personnes ? → **1500** (600 g pour 4 personnes : 150 g par personne. Multiplie par 10.)
- 📍 **Les sardines égarées** (ramasser) : 5 objets à ramasser. Cinq sardines ! Il en fallait douze pour la tente : il en manquait donc bien cinq douzièmes.
- 🏃 **Course d'orientation** (L'animateur du camping) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Chamallow le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏟️ Le stade des Records — « Faux départ au stade »

Identifiant : `stade` • pièce à retrouver : la vis de blocage • 1 carreau = 10 m • origine dans le coin du stade

> Bienvenue au stade des Records ! Pas de rues : une piste de 400 m, un terrain, une tribune. L'origine du repère est dans le coin du stade, et 1 carreau = 10 m. Juste avant la finale, la vis de blocage du Compas d'Or, qui servait à tracer le rond central, a disparu. Interroge les sportifs, et essaie tout : tour de piste, saut en longueur, podium !

### Étape 1 — L'entraîneuse (6e)

- **Énoncé** : L'entraîneuse t'attend dans l'allée d'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : L'entraîneuse).
- **Indice** : Abscisse 7, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Sans la vis du compas, impossible de retracer le rond central ! Le lanceur de poids a vu quelqu'un filer. Son abscisse : 100 ÷ 50. Son ordonnée : le nombre de tours de 400 m qu'il faut pour courir 2 km. »

### Étape 2 — Le lanceur de poids (6e)

- **Énoncé** : Le lanceur de poids. Son abscisse : 100 ÷ 50. Son ordonnée : le nombre de tours de piste de 400 m dans 2 km.
- **Réponse** : aller en **(2 ; 5)** et inspecter (témoin : Le lanceur de poids).
- **Indice** : 100 ÷ 50 = 2. Et 2 km = 2 000 m : 2 000 ÷ 400 = 5 tours. Le point (2 ; 5).
- **Ce qu'on apprend** : « Quelqu'un a traversé le terrain en courant, à quatre pattes ! L'arbitre était au rond central : c'est le milieu du segment qui joint les deux buts, (4,8 ; 7) et (9,2 ; 7). »
- **Question** : Combien de tours de piste de 400 m faut-il courir pour faire 3 km ? → **7,5** (3 km = 3 000 m, et 3 000 ÷ 400 = 7,5 tours.)

### Étape 3 — L'arbitre (6e)

- **Énoncé** : L'arbitre est au rond central : le milieu du segment qui joint les deux buts, (4,8 ; 7) et (9,2 ; 7).
- **Réponse** : aller en **(7 ; 7)** et inspecter (témoin : L'arbitre).
- **Indice** : Même ordonnée, 7. Pour l'abscisse : à mi-chemin entre 4,8 et 9,2, c'est (4,8 + 9,2) ÷ 2 = 7.
- **Ce qu'on apprend** : « (4,8 + 9,2) ÷ 2 = 7 : te voilà au centre. Le fuyard a filé vers le virage ! La soigneuse cherche son chien depuis : elle est au point (12 ; 9). »

### Étape 4 — Le chien de la soigneuse (6e)

- **Énoncé** : La soigneuse est au point (12 ; 9). Son chien a la même ordonnée qu'elle, et son abscisse est celle de la soigneuse divisée par 6. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la soigneuse. Bon animal en **(2 ; 9)** ; leurres en (4 ; 9), (2 ; 3).
- **Destinataire** : La soigneuse, en (12 ; 9).
- **Indice** : 12 ÷ 6 = 2, même ordonnée 9 : le point (2 ; 9), de l'autre côté de la piste.
- **Ce qu'on apprend** : « Chrono ! » Il était en (2 ; 9). « Il tire vers le podium… Le voleur y est sûrement. Son abscisse : la longueur de 3 tours de piste, en centaines de mètres. Son ordonnée : le nombre de marches d'un podium. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : la longueur de 3 tours de piste de 400 m, comptée en centaines de mètres. Son ordonnée : le nombre de marches d'un podium.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : Le Lièvre Chrono).
- **Indice** : 3 × 400 m = 1 200 m, soit 12 centaines de mètres. Un podium a 3 marches. Le point (12 ; 3).
- **Ce qu'on apprend** : Le Lièvre Chrono, caché non loin du podium ! « Zut… 12 et 3. Je voulais visser ma médaille au mur. Tiens, ta vis. »

### Manipulations

- 📟 **Le tableau d'affichage** (lire) : Quelle est la moyenne de ses trois sauts, en centimètres ? → **450** (Additionne : 420 + 450 + 480 = 1 350 cm. Divise par 3.)
- 🏃 **Le tour de piste** (courir) : En 1 minute 20, quelle est ta vitesse, en mètres par seconde ? → **5** (1 min 20 s = 80 secondes. 400 ÷ 80.)
- ⚡ **La ligne droite** (sprinter sur) : À cette vitesse, combien de secondes faudrait-il pour 100 m ? → **16** (100 m, c'est deux fois 50 m : deux fois plus de temps.)
- 🤸 **Le sautoir en longueur** (sauter au) : Combien de centimètres te manque-t-il pour égaler le record ? → **25** (4,10 m = 410 cm et 3,85 m = 385 cm.)
- 🥇 **Le podium** (monter sur) : Combien de points cela fait-il en tout ? → **27** (12 + 9 + 6.)
- ⚽ **Le point de penalty** (tirer depuis) : Quel pourcentage de ses penalties a-t-il marqué ? → **75** (15 sur 20, c'est trois quarts. Trois quarts, c'est combien pour cent ?)
- 🥤 **La buvette** (commander à) : Combien coûtent 2 gourdes et 5 barres, en euros ? → **7** (2 × 1,50 = 3 €, et 5 × 0,80 = 4 €.)
- 🏅 **Les médailles perdues** (ramasser) : 5 objets à ramasser. Cinq médailles : deux d'or, deux d'argent, une de bronze. Deux cinquièmes sont en or.
- 🏃 **Course d'orientation** (L'entraîneur) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Crampon le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🚉 La gare de Géomé — « Le train de 11 h 05 »

Identifiant : `gare` • pièce à retrouver : la vis moletée • 1 carreau = 10 m • origine dans le coin de la gare

> Bienvenue à la gare de Géomé ! Pas de rues : un parvis, trois quais, deux voies qu'on ne traverse que sur les passages de planches. L'origine du repère est dans le coin de la gare, et 1 carreau = 10 m. La vis moletée du Compas d'Or devait partir par le train de 11 h 05… et le colis est vide. Interroge les cheminots, et essaie tout : le train, la draisine, le sifflet !

### Étape 1 — Le chef de gare (6e)

- **Énoncé** : Le chef de gare t'attend sur le parvis, au point (8 ; 1).
- **Réponse** : aller en **(8 ; 1)** et inspecter (témoin : Le chef de gare).
- **Indice** : Abscisse 8, ordonnée 1 : juste devant toi.
- **Ce qu'on apprend** : « Le colis du train de 11 h 05 a été ouvert sur le quai ! La contrôleuse du quai 2 a vu quelqu'un. Son abscisse : le nombre d'heures entre 9 h 30 et 13 h 30. Son ordonnée : le nombre de minutes entre 10 h 55 et 11 h 03. »

### Étape 2 — La contrôleuse (6e)

- **Énoncé** : La contrôleuse, sur le quai 2 (traverse par un passage de planches). Son abscisse : le nombre d'heures entre 9 h 30 et 13 h 30. Son ordonnée : le nombre de minutes entre 10 h 55 et 11 h 03.
- **Réponse** : aller en **(4 ; 8)** et inspecter (témoin : La contrôleuse).
- **Indice** : De 9 h 30 à 13 h 30 : 4 heures. De 10 h 55 à 11 h : 5 minutes, puis 3 : 8 minutes. Le point (4 ; 8).
- **Ce qu'on apprend** : « Il a traversé la voie 2 en trois bonds, vers le dépôt ! Le mécanicien de la locomotive y est. Son abscisse : le nombre de quarts d'heure dans 3 heures. Son ordonnée : le nombre de minutes dans 660 secondes. »
- **Question** : Un train part à 14 h 48 et arrive à 16 h 12. Combien de temps dure le trajet ? → **1 h 24 min** (De 14 h 48 à 15 h : 12 minutes. De 15 h à 16 h 12 : 1 h 12 min. En tout : 1 h 24 min.)

### Étape 3 — Le mécanicien (6e)

- **Énoncé** : Le mécanicien, sur le quai 3. Son abscisse : le nombre de quarts d'heure dans 3 heures. Son ordonnée : le nombre de minutes dans 660 secondes.
- **Réponse** : aller en **(12 ; 11)** et inspecter (témoin : Le mécanicien).
- **Indice** : 3 heures = 180 minutes, soit 12 quarts d'heure. 660 ÷ 60 = 11 minutes. Le point (12 ; 11).
- **Ce qu'on apprend** : « Douze quarts d'heure, onze minutes : te voilà ! Il a fait peur au chien d'un voyageur, qui s'est sauvé. Le voyageur attend au point (13 ; 5). »

### Étape 4 — Le chien du voyageur (6e)

- **Énoncé** : Le voyageur est au point (13 ; 5), sur le quai 1. Pour trouver son chien, enlève 8 à l'abscisse du voyageur et ajoute 3 à son ordonnée. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du voyageur. Bon animal en **(5 ; 8)** ; leurres en (5 ; 5), (13 ; 8).
- **Destinataire** : Le voyageur, en (13 ; 5).
- **Indice** : 13 − 8 = 5 et 5 + 3 = 8 : le point (5 ; 8), sur le quai 2.
- **Ce qu'on apprend** : « Wagon ! » Il était en (5 ; 8). « Il regarde le bout du dépôt… Le voleur : abscisse, le nombre d'heures dans 120 minutes ; ordonnée, l'heure qu'il est 45 minutes après 12 h 15. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : le nombre d'heures dans 120 minutes. Son ordonnée : l'heure qu'il est 45 minutes après 12 h 15.
- **Réponse** : aller en **(2 ; 13)** et inspecter (témoin : Le Chat Tender).
- **Indice** : 120 minutes = 2 heures. 12 h 15 + 45 min = 13 h. Le point (2 ; 13), au bout du dépôt.
- **Ce qu'on apprend** : Le Chat Tender, roulé en boule derrière les wagons ! « Miaou… 2 et 13. J'allais rater mon train. Tiens, ta vis moletée. »

### Manipulations

- 🕰️ **L'horloge de la gare** (lire) : Dans combien de minutes part-il ? → **18** (De 10 h 47 à 11 h : 13 minutes. Puis 5 minutes encore.)
- 🚆 **Le tableau des départs** (lire) : Combien de minutes dure le trajet de l'express ? → **135** (De 11 h 05 à 13 h 05 : 2 heures, soit 120 minutes. Puis 15 minutes.) : L'omnibus arrive à 14 h combien ? (donne les minutes) → **10** (Son trajet dure 135 + 45 = 180 minutes, soit 3 heures : 11 h 10 + 3 h.)
- 🎫 **Le composteur** (composter son billet au) : Combien coûte un aller-retour avec la carte jeune, en centimes ? → **1240** (Moitié prix : 6,20 € l'aller. Deux trajets : 12,40 €, soit 1 240 centimes.)
- 🚃 **Le train de la voie 1** (monter dans) : Combien de minutes dure le trajet jusqu'à la prochaine gare ? → **20** (90 km en 60 minutes : 30 km, c'est le tiers, donc le tiers de 60 minutes.)
- 🚂 **La locomotive à vapeur** (tirer le sifflet de) : Combien de kilomètres peut-elle parcourir avec une chaudière pleine ? → **60** (9 000 ÷ 150 : combien de fois 150 dans 900 ? Six. Donc 60.)
- 🛤️ **La draisine** (pomper sur) : Combien de coups de levier faut-il pour parcourir 60 m ? → **40** (60 ÷ 1,5 : avec 2 coups on fait 3 m, donc 20 fois plus pour 60 m.)
- 🔀 **Le levier d'aiguillage** (basculer) : Combien de trains par heure continuent tout droit ? → **9** (Un quart de 12, c'est 3 trains déviés. Les autres continuent.)
- 💧 **Le château d'eau** (ouvrir la vanne du) : Combien de locomotives peut-il remplir entièrement avec une cuve pleine ? → **3** (3 × 9 000 = 27 000 litres. Pour une quatrième, il ne resterait que 3 000 litres.)
- 🎟️ **Les billets perdus** (ramasser) : 5 objets à ramasser. Cinq billets à 12,40 € : 62 € de voyages retrouvés sur les quais !
- 🏃 **Course d'orientation** (Le chef de gare) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Ballast le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ✈️ L'aéroport de Géomé — « Embarquement immédiat »

Identifiant : `aeroport` • pièce à retrouver : la branche brisée • 1 carreau = 50 m • origine dans le coin de l'aéroport

> Bienvenue à l'aéroport de Géomé ! Pas de rues : une aérogare, une tour de contrôle, un héliport, et la grande piste. L'origine du repère est dans le coin de l'aéroport, et 1 carreau = 50 m. Un morceau du Compas d'Or voyageait en soute… et il a disparu à l'arrivée. Interroge le personnel, et essaie tout : l'avion décolle vraiment !

### Étape 1 — L'agent d'escale (5e)

- **Énoncé** : L'agent d'escale t'attend sur le parvis de l'aérogare, au point (8 ; 1).
- **Réponse** : aller en **(8 ; 1)** et inspecter (témoin : L'agent d'escale).
- **Indice** : Abscisse 8, ordonnée 1 : à deux pas de l'entrée.
- **Ce qu'on apprend** : « Une valise a été ouverte en soute : il y manque une branche de compas en or ! Le contrôleur de la tour a tout vu. Son abscisse : 10 % de 20. Son ordonnée : le quart de 20. »

### Étape 2 — Le contrôleur de la tour (5e)

- **Énoncé** : Le contrôleur, au pied de sa tour. Son abscisse : 10 % de 20. Son ordonnée : le quart de 20.
- **Réponse** : aller en **(2 ; 5)** et inspecter (témoin : Le contrôleur de la tour).
- **Indice** : 10 % de 20 : un dixième, soit 2. Le quart de 20 est 5. Le point (2 ; 5).
- **Ce qu'on apprend** : « De là-haut, j'ai vu une ombre courir vers l'aire de stationnement. La mécanicienne y travaille. Son abscisse : la vitesse, en mètres par seconde, d'un chariot qui fait 90 m en 10 s. Son ordonnée : 2,25 × 4. »
- **Question** : Combien valent 15 % de 60 ? → **9** (10 % de 60, c'est 6 ; 5 %, c'est 3 ; en tout 9.)

### Étape 3 — La mécanicienne (5e)

- **Énoncé** : La mécanicienne. Son abscisse : la vitesse, en mètres par seconde, d'un chariot qui parcourt 90 m en 10 s. Son ordonnée : 2,25 × 4.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : La mécanicienne).
- **Indice** : 90 ÷ 10 = 9 m/s. Et 2,25 × 4 = 9. Le point (9 ; 9), sur l'aire de stationnement.
- **Ce qu'on apprend** : « Neuf et neuf ! Le fuyard a traversé le tarmac, et le chien du douanier lui a couru après. Le douanier est au point (13 ; 6). »

### Étape 4 — Le chien du douanier (5e)

- **Énoncé** : Le douanier est au point (13 ; 6). Son chien a poursuivi le voleur : son abscisse vaut 13 − 8, son ordonnée 6 − (−4). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du douanier. Bon animal en **(5 ; 10)** ; leurres en (10 ; 5), (5 ; 6).
- **Destinataire** : Le douanier, en (13 ; 6).
- **Indice** : 13 − 8 = 5. Soustraire −4, c'est ajouter 4 : 6 + 4 = 10. Le point (5 ; 10).
- **Ce qu'on apprend** : « Radar ! » Il était en (5 ; 10), tout près de la piste. « Il aboie vers la manche à air… Le voleur : abscisse, 70 % de 20 ; ordonnée, la température, en degrés, s'il fait −3 °C et qu'elle monte de 14 degrés. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : 70 % de 20. Son ordonnée : la température, en degrés, s'il fait −3 °C et qu'elle monte de 14 degrés.
- **Réponse** : aller en **(14 ; 11)** et inspecter (témoin : La Pie Long-Courrier).
- **Indice** : 10 % de 20, c'est 2 : 70 % font 14. Et −3 + 14 = 11. Le point (14 ; 11), au pied de la manche à air.
- **Ce qu'on apprend** : La Pie Long-Courrier, perchée sous la manche à air ! « Crôa… 14 et 11. Tout ce qui brille finit dans mon nid. Tiens, ta branche. »

### Manipulations

- 🛫 **Le panneau des départs** (lire) : À l'heure d'ici, l'avion se pose à 17 h combien ? (donne les minutes) → **15** (14 h 35 + 2 h = 16 h 35, puis 40 minutes : 25 minutes pour arriver à 17 h, et il en reste 15.) : Et à l'heure de Lisbonne, il se pose à quelle heure ? (donne l'heure, sans les minutes) → **16** (Une heure de moins qu'ici : 17 h 15 devient 16 h 15.)
- 🗼 **L'ascenseur de la tour** (prendre) : Combien de secondes dure la montée ? → **16** (40 ÷ 2,5 : en 2 secondes on monte de 5 m, donc 40 m en 16 secondes.)
- 🛩️ **L'avion-école** (embarquer dans) : Combien de mètres de piste lui faut-il pour décoller ? → **500** (Un tiers de 750 m, c'est 250 m. Deux tiers, le double.)
- 🚁 **L'hélicoptère** (monter dans) : Combien de tours fait le rotor pendant qu'il monte de 100 m ? → **150** (100 m à 4 m par seconde : 25 secondes. Et 25 × 6 tours.)
- 💼 **Le tapis à bagages** (mettre en route) : Combien de valises rouges y a-t-il ? → **6** (10 % de 120, c'est 12. Et 5 %, c'est la moitié.)
- 🎏 **La manche à air** (observer) : Quelle est la vitesse du vent, en km/h environ ? → **30** (3 bandes × 5 nœuds = 15 nœuds, et chaque nœud vaut 2 km/h.)
- ⛽ **Le camion-citerne** (brancher le tuyau du) : Combien de minutes dure le plein ? → **3** (Combien de fois 80 litres dans 240 litres ?)
- 💼 **Les valises égarées** (ramasser) : 5 objets à ramasser. Cinq valises de 18 kg chacune : 90 kg de bagages rendus à leurs propriétaires !
- 🏃 **Course d'orientation** (Le chef d'escale) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Kérosène le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏝️ L'île au trésor — « Le secret de l'île »

Identifiant : `tresor` • pièce à retrouver : la pointe d'or • 1 carreau = 20 m • origine au grand rocher

> Te voilà sur l'île au trésor ! Du sable, des cocotiers, la mer tout autour. L'origine du repère est le grand rocher du milieu de l'île, 1 carreau = 20 m, et les coordonnées vont de −8 à 8. La pointe d'or du Compas d'Or a été cachée ici par des pirates… Interroge les naufragés, fais parler la boussole, et creuse au bon endroit !

### Étape 1 — La naufragée (5e)

- **Énoncé** : La naufragée t'attend au bout du ponton, au point (0 ; −4).
- **Réponse** : aller en **(0 ; −4)** et inspecter (témoin : La naufragée).
- **Indice** : Abscisse 0 : reste sur l'axe des ordonnées. Arrête-toi à la graduation −4.
- **Ce qu'on apprend** : « Enfin quelqu'un ! Des pirates ont caché une pointe en or sur cette île. Le vieux pirate sait où. Son abscisse est l'opposé de 4, son ordonnée vaut −3 + 5. »

### Étape 2 — Le vieux pirate (5e)

- **Énoncé** : Le vieux pirate. Son abscisse : l'opposé de 4. Son ordonnée : −3 + 5.
- **Réponse** : aller en **(−4 ; 2)** et inspecter (témoin : Le vieux pirate).
- **Indice** : L'opposé de 4 est −4. Et −3 + 5 = 2 : le point (−4 ; 2).
- **Ce qu'on apprend** : « Hé hé… La carte, c'est la cartographe qui l'a. Elle campe au symétrique de ma place, (−4 ; 2), par rapport à l'axe des ordonnées. »

### Étape 3 — La cartographe (5e)

- **Énoncé** : La cartographe est au symétrique du point (−4 ; 2) par rapport à l'axe des ordonnées.
- **Réponse** : aller en **(4 ; 2)** et inspecter (témoin : La cartographe).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Ma carte s'est envolée, et le chien du mousse a couru après ! Le mousse est au point (−3 ; −3). »
- **Question** : Quelle est la distance entre les points (−4 ; 2) et (4 ; 2), en carreaux ? → **8** (Ils ont la même ordonnée ; de −4 à 4, on compte 8 graduations.)

### Étape 4 — Le chien du mousse (5e)

- **Énoncé** : Le mousse est au point (−3 ; −3). Son chien est au symétrique du point (−3 ; −3) par rapport à l'origine O, le grand rocher. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du mousse. Bon animal en **(3 ; 3)** ; leurres en (−3 ; 3), (3 ; −3).
- **Destinataire** : Le mousse, en (−3 ; −3).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. Le point (3 ; 3).
- **Ce qu'on apprend** : « Biscuit ! » Il était en (3 ; 3), de l'autre côté du grand rocher, la carte dans la gueule. Dessus : « Le gardien du trésor : abscisse −5 + 7, ordonnée 2 − 5. »

### Étape 5 — Le gardien du trésor (5e)

- **Énoncé** : Le gardien du trésor. Son abscisse : −5 + 7. Son ordonnée : 2 − 5.
- **Réponse** : aller en **(2 ; −3)** et inspecter (témoin : Le Chat Flibuste).
- **Indice** : −5 + 7 = 2 et 2 − 5 = −3 : le point (2 ; −3).
- **Ce qu'on apprend** : Le Chat Flibuste, un bandeau sur l'œil ! « Miaou, moussaillon… 2 et −3. La pointe d'or est à toi. Mais le coffre, lui, il faut encore le trouver : demande à la boussole ! »

### Manipulations

- 🚣 **Le radeau** (embarquer sur) : Combien de secondes dure le tour de l'île ? → **400** (800 ÷ 2 = 400 secondes, soit 6 minutes 40.)
- 🗺️ **La boussole des pirates** (tourner la flèche de) : Tourne la flèche de 90° dans le sens direct, puis de 30° dans le sens indirect. Sur quelle graduation est-elle ? → **60** (Sens direct : on ajoute. Sens indirect : on retire. 90 − 30.) : Puis encore 120° dans le sens direct : sur quelle graduation s'arrête-t-elle ? → **180** (60 + 120.)
- ⛏️ **La croix rouge** (creuser sous) : Combien de doublons contient le coffre ? → **180** (3 × 40 = 120 et 5 × 12 = 60.)
- 🥥 **Le cocotier** (secouer) : Combien de noix faut-il pour remplir une gourde de 2 litres ? → **8** (2 litres = 2 000 mL. Combien de fois 250 mL ?)
- 🔭 **La longue-vue** (regarder dans) : Quelle est sa vitesse, en mètres par seconde ? → **5** (Une minute, c'est 60 secondes : 300 ÷ 60.)
- 🔥 **Le feu de détresse** (allumer) : Pendant combien d'heures entières peut-il brûler ? → **7** (7 × 6 = 42 bûches. Pour une huitième heure, il n'en resterait que 3.)
- 🍾 **La bouteille à la mer** (déboucher) : Quel jour d'avril la bouteille a-t-elle été jetée ? → **6** (Du 12 au 31 mars : 19 jours. Il en reste 6 à compter en avril.)
- 💰 **Les doublons égarés** (ramasser) : 5 objets à ramasser. Cinq doublons de 7 g d'or chacun : 35 g d'or dans ta poche !
- 🏃 **Course d'orientation** (La capitaine) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Vendredi le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏜️ Le désert et l'oasis — « La soif de l'or »

Identifiant : `desert` • pièce à retrouver : la goupille d'argent • 1 carreau = 100 m • origine dans le coin de la carte

> Bienvenue dans le désert ! Pas de rues : des pistes de sable, des dunes, une oasis. L'origine du repère est dans le coin de la carte, et 1 carreau = 100 m. Une caravane transportait la goupille d'argent du Compas d'Or… et elle est arrivée sans. Interroge les caravaniers, et essaie tout : dromadaire, tour de guet, planche de sable !

### Étape 1 — Le chef de caravane (6e)

- **Énoncé** : Le chef de caravane t'attend sur la piste, au point (8 ; 2).
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : Le chef de caravane).
- **Indice** : Abscisse 8, ordonnée 2 : avance tout droit sur la piste.
- **Ce qu'on apprend** : « La goupille d'argent était dans mon coffret : envolée pendant la halte ! La puisatière a vu des traces. Son abscisse : le nombre de centaines dans 600. Son ordonnée : le nombre de dizaines dans 50. »

### Étape 2 — La puisatière (6e)

- **Énoncé** : La puisatière. Son abscisse : le nombre de centaines dans 600. Son ordonnée : le nombre de dizaines dans 50.
- **Réponse** : aller en **(6 ; 5)** et inspecter (témoin : La puisatière).
- **Indice** : 600 = 6 centaines. 50 = 5 dizaines. Le point (6 ; 5), près du puits.
- **Ce qu'on apprend** : « De toutes petites traces de pattes, et une ombre à grandes oreilles ! Elles filaient vers la tour de guet. Le guetteur : son abscisse est le quart de 48, son ordonnée la moitié de 18. »
- **Question** : Combien y a-t-il de dizaines dans 1 250 ? → **125** (1 250 = 125 × 10 : il y a 125 dizaines (et le chiffre des dizaines est 5).)

### Étape 3 — Le guetteur (6e)

- **Énoncé** : Le guetteur. Son abscisse : le quart de 48. Son ordonnée : la moitié de 18.
- **Réponse** : aller en **(12 ; 9)** et inspecter (témoin : Le guetteur).
- **Indice** : 48 ÷ 4 = 12 et 18 ÷ 2 = 9 : le point (12 ; 9), au pied de la tour.
- **Ce qu'on apprend** : « Du haut de ma tour, j'ai vu une boule de poils blonds traverser le campement. La nomade y cherche son chien : elle est au point (3 ; 12). »

### Étape 4 — Le chien de la nomade (6e)

- **Énoncé** : La nomade est au point (3 ; 12). Son chien a la même ordonnée qu'elle, et une abscisse triple de la sienne. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la nomade. Bon animal en **(9 ; 12)** ; leurres en (3 ; 4), (9 ; 4).
- **Destinataire** : La nomade, en (3 ; 12).
- **Indice** : Abscisse triple : 3 × 3 = 9. Même ordonnée : 12. Le point (9 ; 12).
- **Ce qu'on apprend** : « Sloughi ! » Il était en (9 ; 12), derrière l'oasis. « Il gratte le sable vers la grande dune… Le voleur : abscisse, les trois quarts de 20 ; ordonnée, les deux tiers de 15. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : les trois quarts de 20. Son ordonnée : les deux tiers de 15.
- **Réponse** : aller en **(15 ; 10)** et inspecter (témoin : Le Fennec Zéro).
- **Indice** : Un quart de 20, c'est 5 : trois quarts font 15. Un tiers de 15, c'est 5 : deux tiers font 10. Le point (15 ; 10).
- **Ce qu'on apprend** : Le Fennec Zéro, enfoui dans le sable jusqu'aux oreilles ! « Kaï… 15 et 10. Elle brillait trop pour rester dans un coffret. Tiens, ta goupille. »

### Manipulations

- 🐪 **Le dromadaire** (monter sur) : Combien de jours de marche faut-il pour l'atteindre ? → **7** (Combien de fois 30 km dans 210 km ?)
- 💧 **Le puits** (tirer l'eau du) : Combien de seaux faut-il au moins tirer pour lui donner ses 100 litres ? → **13** (12 seaux : 96 litres, pas assez. Il en faut un treizième.)
- 💧 **Les outres** (remplir) : casse-tête (obtenir 4 L avec l'outre de 8 L et l'outre de 5 L)
- 🏯 **La tour de guet** (monter à) : Combien de marches faut-il monter ? → **68** (17 m = 1 700 cm. Quatre marches par mètre : 17 × 4.)
- 🏄 **La planche de sable** (grimper avec) : Combien de secondes dure la montée ? → **260** (130 ÷ 0,5 : monter d'un demi-mètre par seconde, c'est 2 secondes par mètre.)
- ☀️ **Le cadran solaire** (lire l'heure sur) : De combien de degrés l'ombre tourne-t-elle entre 9 h et 13 h ? → **60** (De 9 h à 13 h : 4 heures, à 15° par heure.)
- 🌫️ **Le mirage** (regarder) : De combien de degrés la température baisse-t-elle entre midi et la nuit ? → **38** (45 − 7.)
- 🌹 **Les roses des sables** (ramasser) : 5 objets à ramasser. Cinq roses des sables : des cristaux en forme de pétales, que le désert met des milliers d'années à faire.
- 🏃 **Course d'orientation** (Le guide du désert) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Simoun le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🌙 La base lunaire — « Alerte sur la Lune »

Identifiant : `lune` • pièce à retrouver : la vis sans fin • 1 carreau = 100 m • origine au sas de la base

> Bienvenue sur la base lunaire ! Pas de rues : de la poussière, des cratères, quelques modules. L'origine du repère est le sas de la base, 1 carreau = 100 m, et les coordonnées vont de −7 à 7. La vis sans fin du Compas d'Or, emportée pour une expérience, a disparu du laboratoire. Interroge l'équipage, et essaie tout : rover, fusée, grand saut !

### Étape 1 — La commandante (5e)

- **Énoncé** : La commandante t'attend devant le sas, au point (0 ; −2).
- **Réponse** : aller en **(0 ; −2)** et inspecter (témoin : La commandante de bord).
- **Indice** : Abscisse 0, ordonnée −2 : deux carreaux devant le sas, du côté des ordonnées négatives.
- **Ce qu'on apprend** : « La vis sans fin a disparu du laboratoire ! Le pilote du rover a vu des traces de pattes dans la poussière. Son abscisse : −2 + 6. Son ordonnée : 1 − 3. »

### Étape 2 — Le pilote du rover (5e)

- **Énoncé** : Le pilote du rover. Son abscisse : −2 + 6. Son ordonnée : 1 − 3.
- **Réponse** : aller en **(4 ; −2)** et inspecter (témoin : Le pilote du rover).
- **Indice** : −2 + 6 = 4 et 1 − 3 = −2 : le point (4 ; −2).
- **Ce qu'on apprend** : « Des traces de pattes, sur la Lune ! Elles allaient vers la serre. La botaniste se tient au symétrique de ma place, (4 ; −2), par rapport à l'axe des ordonnées. »
- **Question** : Un objet pèse 90 kg sur Terre. Sur la Lune, où tout pèse six fois moins, la balance affiche… → **15 kg** (90 ÷ 6 = 15.)

### Étape 3 — La botaniste (5e)

- **Énoncé** : La botaniste est au symétrique du point (4 ; −2) par rapport à l'axe des ordonnées.
- **Réponse** : aller en **(−4 ; −2)** et inspecter (témoin : La botaniste).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « On a grignoté mes radis ! Et le chat de l'astronome a disparu en même temps… Elle est au point (2 ; 4). »

### Étape 4 — Le chat de l'astronome (5e)

- **Énoncé** : L'astronome est au point (2 ; 4). Son chat est au symétrique du point (2 ; 4) par rapport à l'origine O, le sas. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de l'astronome. Bon animal en **(−2 ; −4)** ; leurres en (−2 ; 4), (2 ; −4).
- **Destinataire** : L'astronome, en (2 ; 4).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. Le point (−2 ; −4).
- **Ce qu'on apprend** : « Spoutnik ! » Il était en (−2 ; −4), de l'autre côté du sas. « Il a de la poussière de Lune sur les moustaches. Le voleur : abscisse, la température, en degrés, s'il fait −9 °C et qu'elle monte de 3 degrés ; ordonnée : −2 + 5. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : la température, en degrés, s'il fait −9 °C et qu'elle monte de 3 degrés. Son ordonnée : −2 + 5.
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : La Souris Apollo).
- **Indice** : −9 + 3 = −6 et −2 + 5 = 3 : le point (−6 ; 3), au bord du grand cratère.
- **Ce qu'on apprend** : La Souris Apollo, dans un scaphandre trop grand ! « Couic… −6 et 3. La Lune est en fromage, il me fallait une vis pour l'ouvrir. Tiens. »

### Manipulations

- 🚙 **Le rover** (monter dans) : Combien de minutes dure le tour ? → **18** (12 km en 60 minutes : 1 km en 5 minutes. Pour 3,6 km : 3,6 × 5.)
- 🌝 **Le sautoir lunaire** (sauter sur) : À quelle hauteur sautes-tu sur la Lune, en centimètres ? → **240** (Six fois plus haut : 6 × 40.)
- 🚀 **La fusée** (essayer le moteur de) : De combien de mètres par seconde la vitesse à atteindre est-elle plus petite sur la Lune ? → **8800** (11,2 − 2,4 = 8,8 km par seconde, à convertir en mètres.)
- 📡 **L'antenne** (orienter) : Tourne l'antenne de 150° dans le sens direct, puis de 60° dans le sens indirect. Vers quelle graduation pointe-t-elle ? → **90** (Sens direct : on ajoute. Sens indirect : on retire. 150 − 60.) : Encore 45° dans le sens direct : vers quelle graduation pointe-t-elle ? → **135** (90 + 45.)
- ⚖️ **La balance lunaire** (monter sur) : Qu'affiche la balance sur la Lune, en kilogrammes ? → **25** (Six fois moins : 150 ÷ 6.)
- 🌱 **La serre** (arroser) : Combien de salades peut-on cueillir ? → **24** (8 × 15 = 120 salades. 20 %, c'est un cinquième.)
- 🚩 **Le drapeau** (déployer) : Combien d'heures dure un jour lunaire (sans la nuit) ? → **336** (14 jours de 24 heures : 14 × 24 = 280 + 56.)
- 🌑 **Les échantillons de roche** (ramasser) : 5 objets à ramasser. Cinq échantillons de 600 g sur Terre : 3 kg de Lune à rapporter… qui ne pèsent ici que 500 g !
- 🏃 **Course d'orientation** (La commandante) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Cratère le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🛒 Le marché de Géomé — « La rondelle du marché »

Identifiant : `marche` • pièce à retrouver : la rondelle de cuivre • 1 carreau = 5 m • origine dans le coin de la place

> Bienvenue au marché de Géomé ! Pas de rues : une grande place pavée, une halle, des étals. L'origine du repère est dans le coin de la place, et 1 carreau = 5 m. Ce matin, la rondelle de cuivre du Compas d'Or, que le placier gardait dans sa sacoche, a disparu. Interroge les marchands, et essaie tout : balance, triporteur, cageots !

### Étape 1 — Le placier (6e)

- **Énoncé** : Le placier du marché t'attend à l'entrée de la place, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le placier).
- **Indice** : Abscisse 7, ordonnée 2 : tout près de l'entrée.
- **Ce qu'on apprend** : « Ma sacoche a été fouillée pendant que j'installais les étals ! La maraîchère a vu une ombre. Son abscisse : le prix, en euros, de 2 kg de pommes à 1,50 € le kilo. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour un achat de 5 €. »

### Étape 2 — La maraîchère (6e)

- **Énoncé** : La maraîchère. Son abscisse : le prix, en euros, de 2 kg de pommes à 1,50 € le kilo. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour un achat de 5 €.
- **Réponse** : aller en **(3 ; 5)** et inspecter (témoin : La maraîchère).
- **Indice** : 2 × 1,50 € = 3 €. Et 10 − 5 = 5 €. Le point (3 ; 5).
- **Ce qu'on apprend** : « Une ombre à plumes, qui sautillait ! Elle a filé vers la halle. Le fromager : son abscisse vaut 5,50 × 2, son ordonnée 2,40 + 2,60. »
- **Question** : Des poires à 3,20 € le kilo. Combien coûtent 500 g ? → **1,60 €** (500 g, c'est un demi-kilo : la moitié de 3,20 €, soit 1,60 €.)

### Étape 3 — Le fromager (6e)

- **Énoncé** : Le fromager. Son abscisse : 5,50 × 2. Son ordonnée : 2,40 + 2,60.
- **Réponse** : aller en **(11 ; 5)** et inspecter (témoin : Le fromager).
- **Indice** : 5,50 × 2 = 11. Et 2,40 + 2,60 = 5. Le point (11 ; 5).
- **Ce qu'on apprend** : « Elle a volé un bout de comté au passage ! Et le chien de la fleuriste lui a couru après. La fleuriste est au point (4 ; 12). »

### Étape 4 — Le chien de la fleuriste (6e)

- **Énoncé** : La fleuriste est au point (4 ; 12). Son chien a la même ordonnée qu'elle. L'abscisse du chien vaut celle de la fleuriste multipliée par 2,5. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la fleuriste. Bon animal en **(10 ; 12)** ; leurres en (8 ; 10), (10 ; 9).
- **Destinataire** : La fleuriste, en (4 ; 12).
- **Indice** : 4 × 2,5 = 10 (deux fois 4, plus la moitié de 4). Même ordonnée : 12. Le point (10 ; 12).
- **Ce qu'on apprend** : « Pissenlit ! » Il était en (10 ; 12), près des cageots. « Il grogne devant l'ardoise du marchand d'œufs, au point (5 ; 11)… Quelqu'un a écrit dessus à la craie ! »

### Étape 5 — L'ardoise du marchand d'œufs (6e)

- **Énoncé** : Sur l'ardoise du marchand d'œufs, au point (5 ; 11), quelqu'un a laissé un rébus à la craie. Lis-le à voix haute pour trouver deux nombres, puis va à ce point.
- **Message codé** (jeu de lettres, à lire en (5 ; 11)) : Abscisse : N + 🥚 / Ordonnée : une demi-douzaine d'œufs → Abscisse : N + 🥚 / Ordonnée : une demi-douzaine d'œufs
- **Réponse** : aller en **(9 ; 6)** et inspecter.
- **Indice** : Un rébus se lit avec les sons : la lettre N, puis un œuf… dis-le vite ! Et une douzaine, c'est 12 : combien pour la moitié ?
- **Ce qu'on apprend** : « N » puis « œuf » : NEUF. Une demi-douzaine : 12 ÷ 2 = 6. Le point (9 ; 6) ! Une plume noire et blanche, et un bout de papier : « Le voleur : abscisse, le nombre de pièces de 50 centimes qu'il faut pour faire 6 € ; ordonnée, le nombre de billets de 5 € qu'il faut pour faire 15 €. »
- **Question** : Le marchand range ses œufs par douzaines. Combien d'œufs dans 3 douzaines et demie ? → **42** (3 × 12 = 36, et une demi-douzaine, c'est 6 : 36 + 6 = 42.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : le nombre de pièces de 50 centimes qu'il faut pour faire 6 €. Son ordonnée : le nombre de billets de 5 € qu'il faut pour faire 15 €.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : La Pie Monnaie).
- **Indice** : Deux pièces de 50 centimes font 1 € : il en faut 12 pour 6 €. Et 15 ÷ 5 = 3 billets. Le point (12 ; 3).
- **Ce qu'on apprend** : La Pie Monnaie, perchée sur un cageot ! « Crôa… 12 pièces, 3 billets. Tout ce qui est rond et qui brille est à moi ! Bon… tiens, ta rondelle. »

### Manipulations

- ⚖️ **La balance du maraîcher** (peser sur) : Combien paie-t-elle, en euros ? → **6** (2 kg : 4,80 €. Un demi-kilo : 1,20 €. Additionne.)
- 💶 **La caisse** (rendre la monnaie à) : Combien de centimes faut-il lui rendre ? → **635** (De 13,65 à 14 : 35 centimes. De 14 à 20 : 6 €. En tout 6,35 €.)
- 🧀 **La meule de fromage** (couper) : Combien de kilogrammes de fromage reste-t-il ? → **25** (Un huitième de 40 kg, c'est 5 kg. Trois huitièmes : 15 kg de vendus.)
- 🚲 **Le triporteur** (enfourcher) : Combien de secondes dure un tour de halle ? → **24** (Périmètre du carré : 4 × 24 = 96 m. À 4 m par seconde : 96 ÷ 4.)
- 📦 **Les cageots** (empiler) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- 🚿 **Les arrosoirs** (remplir) : casse-tête (obtenir 5 L avec l'arrosoir de 7 L et l'arrosoir de 4 L)
- 🔔 **La cloche du marché** (sonner) : Combien de minutes le marché reste-t-il ouvert ? → **345** (De 7 h 30 à 13 h 30 : 6 heures, soit 360 minutes. Retire 15 minutes.)
- 🍎 **Les fruits tombés** (ramasser) : 5 objets à ramasser. Cinq pommes de 200 g : un kilo tout juste, soit 2,40 € de fruits sauvés.
- 🏃 **Course d'orientation** (Le garde champêtre) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Radis le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🌷 Le jardin à la française — « Symétrie au jardin »

Identifiant : `jardin` • pièce à retrouver : le té de traçage • 1 carreau = 10 m • origine au centre du bassin

> Bienvenue dans le jardin à la française ! Pas de rues : des allées de gravier, un bassin, un grand canal. Les parterres, les statues et les arbres sont symétriques par rapport à la grande allée. L'origine du repère est le centre du bassin, 1 carreau = 10 m, et les coordonnées vont de −8 à 8. Le té de traçage du Compas d'Or, qui a servi à dessiner le jardin, a disparu. Interroge les jardiniers, et essaie tout !

### Étape 1 — Le jardinier en chef (5e)

- **Énoncé** : Le jardinier en chef t'attend dans la grande allée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le jardinier en chef).
- **Indice** : Abscisse 0 : reste sur l'axe des ordonnées, celui de la grande allée. Arrête-toi à la graduation −5.
- **Ce qu'on apprend** : « Sans le té de traçage, impossible de replanter droit ! La fontainière a vu quelqu'un près du bassin. Son abscisse est l'opposé de 3, son ordonnée vaut −1 + 2. »

### Étape 2 — La fontainière (5e)

- **Énoncé** : La fontainière. Son abscisse : l'opposé de 3. Son ordonnée : −1 + 2.
- **Réponse** : aller en **(−3 ; 1)** et inspecter (témoin : La fontainière).
- **Indice** : L'opposé de 3 est −3. Et −1 + 2 = 1 : le point (−3 ; 1).
- **Ce qu'on apprend** : « Un oiseau énorme, qui faisait la roue ! Il est passé de l'autre côté de l'allée. Le sculpteur y travaille : il est au symétrique de ma place, (−3 ; 1), par rapport à l'axe des ordonnées. »

### Étape 3 — Le sculpteur (5e)

- **Énoncé** : Le sculpteur est au symétrique du point (−3 ; 1) par rapport à l'axe des ordonnées (la grande allée).
- **Réponse** : aller en **(3 ; 1)** et inspecter (témoin : Le sculpteur).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Il a failli renverser ma statue ! La bouquetière a perdu son chien dans la bousculade : elle est au point (−2 ; −6). »
- **Question** : Quel est le symétrique du point (−2 ; −6) par rapport à l'axe des abscisses ? → **(−2 ; 6)** (Par rapport à l'axe des abscisses, l'abscisse ne change pas et l'ordonnée devient son opposé.)

### Étape 4 — Le chien de la bouquetière (5e)

- **Énoncé** : La bouquetière est au point (−2 ; −6). Son chien est au symétrique du point (−2 ; −6) par rapport à l'origine O, le centre du bassin. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la bouquetière. Bon animal en **(2 ; 6)** ; leurres en (2 ; −6), (−2 ; 6).
- **Destinataire** : La bouquetière, en (−2 ; −6).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. Le point (2 ; 6).
- **Ce qu'on apprend** : « Pétale ! » Il était en (2 ; 6), au bord du grand canal. « Il regarde de l'autre côté de la grande allée… Le voleur : abscisse, −1 + 5 ; ordonnée, −2 − 4. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : −1 + 5. Son ordonnée : −2 − 4.
- **Réponse** : aller en **(4 ; −6)** et inspecter (témoin : Le Paon Symétrie).
- **Indice** : −1 + 5 = 4 et −2 − 4 = −6 : le point (4 ; −6).
- **Ce qu'on apprend** : Le Paon Symétrie, la queue en éventail ! « Léon… 4 et −6. Je voulais vérifier que mes plumes sont bien symétriques. Elles le sont. Tiens, ton té. »

### Manipulations

- ⛲ **Le jet d'eau** (ouvrir la vanne de) : À quelle hauteur montent les petits jets, en mètres ? → **4** (Le tiers de 12 m : 12 ÷ 3.)
- 💦 **L'arrosage des parterres** (mettre en route) : Quelle est l'aire d'un parterre, en mètres carrés ? → **2024** (46 × 44 : calcule 46 × 40 = 1 840, puis 46 × 4 = 184.)
- 🚜 **La tondeuse** (conduire) : Quel est le périmètre de cette pelouse, en mètres ? → **104** (2 × (34 + 18).)
- 🚣 **La barque du grand canal** (embarquer dans) : Combien de secondes faut-il pour le parcourir d'un bout à l'autre ? → **60** (42 ÷ 0,7 : c'est 420 ÷ 7.)
- 🕰️ **L'horloge florale** (remonter) : De combien de degrés la grande aiguille tourne-t-elle en 1 minute ? → **6** (360° à partager en 60 minutes.) : Et en 25 minutes ? → **150** (25 × 6°.)
- 🗿 **La statue et son double** (comparer) : À combien de mètres l'une de l'autre les deux statues se trouvent-elles ? → **68** (Chacune est à 34 m de l'axe, de part et d'autre : 34 + 34.)
- 🎺 **Le kiosque à musique** (jouer au) : Quel est le périmètre du kiosque, en mètres ? → **20** (8 côtés de 2,5 m : 8 × 2,5.)
- 🌹 **Les roses du labyrinthe** (cueillir) : 5 objets à ramasser. Cinq roses cueillies dans le labyrinthe : un carré de 40 m de côté, 1 600 m² de buis taillé.
- 🏃 **Course d'orientation** (Le chef jardinier) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Buis le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏛️ Les ruines romaines — « Le fil à plomb des bâtisseurs »

Identifiant : `ruines` • pièce à retrouver : le fil à plomb • 1 carreau = 4 m • origine dans le coin du site

> Bienvenue sur le site des ruines romaines ! Pas de rues : une voie pavée, un arc, un forum, un temple. L'origine du repère est dans le coin du site, et 1 carreau = 4 m. Le fil à plomb du Compas d'Or, exposé près de l'arc, a disparu pendant la nuit. Interroge les fouilleurs, et essaie tout : le char, la grue, la corde à treize nœuds !

### Étape 1 — L'archéologue (4e)

- **Énoncé** : L'archéologue t'attend sur la voie pavée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : L'archéologue).
- **Indice** : Abscisse 7, ordonnée 2 : sur la voie, avant l'arc.
- **Ce qu'on apprend** : « Le fil à plomb a disparu de sa vitrine ! La guide a vu passer quelqu'un sur le forum. Son abscisse est la racine carrée de 16, son ordonnée est 2 au cube. »

### Étape 2 — La guide (4e)

- **Énoncé** : La guide. Son abscisse : la racine carrée de 16. Son ordonnée : 2³.
- **Réponse** : aller en **(4 ; 8)** et inspecter (témoin : La guide).
- **Indice** : 4 × 4 = 16, donc √16 = 4. Et 2³ = 2 × 2 × 2 = 8. Le point (4 ; 8).
- **Ce qu'on apprend** : « Un oiseau bleu, très fier, qui marchait comme un empereur ! Il est parti du côté de l'amphithéâtre. Le tailleur de pierre l'a vu : son abscisse est la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 5 et 12 ; son ordonnée vaut 3² − 2². »

### Étape 3 — Le tailleur de pierre (4e)

- **Énoncé** : Le tailleur de pierre. Son abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 5 et 12. Son ordonnée : 3² − 2².
- **Réponse** : aller en **(13 ; 5)** et inspecter (témoin : Le tailleur de pierre).
- **Indice** : 5² + 12² = 25 + 144 = 169 = 13² : l'hypoténuse mesure 13. Et 9 − 4 = 5. Le point (13 ; 5).
- **Ce qu'on apprend** : « Il a picoré dans ma boîte à outils, puis il a filé vers le temple. Et le chat de la mosaïste a détalé ! Elle est au point (10 ; 11). »
- **Question** : Un triangle a des côtés de 6 cm, 8 cm et 10 cm. Est-il rectangle ? → **Oui, car 6² + 8² = 10²** (36 + 64 = 100, et 10² = 100 : d'après la réciproque du théorème de Pythagore, le triangle est rectangle.)

### Étape 4 — Le chat de la mosaïste (4e)

- **Énoncé** : La mosaïste est au point (10 ; 11). Son chat s'est sauvé en ligne droite : son abscisse a diminué de 3, son ordonnée de 4. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de la mosaïste. Bon animal en **(7 ; 7)** ; leurres en (6 ; 8), (13 ; 7).
- **Destinataire** : La mosaïste, en (10 ; 11).
- **Indice** : 10 − 3 = 7 et 11 − 4 = 7 : le point (7 ; 7), au milieu du forum.
- **Ce qu'on apprend** : « Tesselle ! » Il était en (7 ; 7), à 5 carreaux d'ici en ligne droite : 3² + 4² = 25 = 5². « Il regarde vers le temple… Quelqu'un a gravé quelque chose sur la stèle, au point (11 ; 12) ! »

### Étape 5 — La stèle du temple (4e)

- **Énoncé** : Le voleur a gravé un message sur la stèle du temple, au point (11 ; 12) : deux calculs en chiffres romains. Une tablette de cire d'écolier donne la valeur de ces chiffres : elle traîne au point (4 ; 11). Ramasse-la, lis la stèle, puis va au point que donnent les calculs.
- **Message codé** (chiffres romains, à lire en (11 ; 12), papier en (4 ; 11)) : Abscisse : XXVII ÷ III / Ordonnée : XIV − V → Abscisse : 27 ÷ 3 / Ordonnée : 14 − 5
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : Ouvre ta sacoche : la tablette dit que I vaut 1, V vaut 5 et X vaut 10. Un petit signe placé avant un plus grand se retranche : XIV, c'est 10 + (5 − 1). Traduis chaque nombre, puis calcule.
- **Ce qu'on apprend** : XXVII ÷ III, c'est 27 ÷ 3 = 9. XIV − V, c'est 14 − 5 = 9. Le point (9 ; 9) ! Une plume bleue est restée là, avec quelques mots tracés dans la poussière : « Mon abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8. Mon ordonnée : le nombre XIII. »
- **Question** : Comment écrit-on 19 en chiffres romains ? → **XIX** (19 = 10 + 9, et 9 s'écrit IX (10 − 1) : XIX.)

### Étape 6 — Le voleur (4e)

- **Énoncé** : Le voleur. Son abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8. Son ordonnée : le nombre XIII.
- **Réponse** : aller en **(10 ; 13)** et inspecter (témoin : Le Geai César).
- **Indice** : 6² + 8² = 36 + 64 = 100 = 10² : l'hypoténuse mesure 10. Et XIII, c'est 10 + 3 = 13. Le point (10 ; 13).
- **Ce qu'on apprend** : Le Geai César, drapé dans un bout de toge ! « Veni, vidi… et je me suis fait prendre. Je voulais vérifier que mes colonnes étaient bien droites. Tiens, ton fil à plomb. »

### Manipulations

- 💧 **La vanne de l'aqueduc** (ouvrir) : De combien de mètres descend-il en tout ? → **12** (48 × 25 cm = 1 200 cm. Convertis en mètres.)
- 🐎 **Le char** (monter sur) : Quelle distance parcourt-on en sept tours, en mètres ? → **280** (7 × 40.)
- 🏟️ **L'arène** (saluer le public de) : Combien de spectateurs peuvent s'asseoir en tout ? → **180** (48, puis 60, puis 72 places.)
- 🗿 **La borne milliaire** (déchiffrer) : La borne indique « XLII ». Écris ce nombre en chiffres. → **42** (XL, c'est 50 − 10 = 40. Puis II : 2.) : Sur la borne suivante : « CXLIV ». → **144** (C = 100, XL = 40, IV = 5 − 1 = 4.)
- ☀️ **Le cadran solaire** (lire) : De combien de degrés le Soleil semble-t-il avancer en une heure ? → **15** (360° à partager en 24 heures.) : Et en 4 heures ? → **60** (4 × 15°.)
- 🔶 **La mosaïque** (compter les tesselles de) : Combien de tesselles y a-t-il en tout ? → **1728** (36 × 50 = 1 800 ; retire 36 × 2 = 72.)
- 📐 **La corde à treize nœuds** (tendre) : Vérifie avec Pythagore : combien vaut 3² + 4² ? → **25** (9 + 16. Et 5² = 25 : le triangle est bien rectangle.) : Avec une grande corde, les côtés de l'angle droit mesurent 9 m et 12 m. Combien mesure le troisième côté, en mètres ? → **15** (9² + 12² = 81 + 144 = 225, et 225 = 15².)
- 🏗️ **La grue à roue** (faire tourner) : Le bloc de pierre pèse 600 kg. C'est comme si on en soulevait combien, en kilogrammes ? → **120** (600 ÷ 5.)
- 🏺 **Les tessons d'amphore** (ramasser) : 5 objets à ramasser. Cinq tessons : recollés, ils forment une amphore de 26 litres, soit 26 000 cm³.
- 🏃 **Course d'orientation** (Le chef de fouilles) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Tesson le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🤠 La ville du Far West — « La chaîne d'arpenteur »

Identifiant : `farwest` • pièce à retrouver : la chaîne d'arpenteur • 1 carreau = 5 m • origine dans le coin

> Bienvenue dans la ville du Far West ! Une seule rue de terre battue, pas une voiture : des chevaux, une diligence, une mine d'or. L'origine du repère est dans le coin, et 1 carreau = 5 m. La chaîne d'arpenteur du Compas d'Or, qui a servi à mesurer les terrains des pionniers, a disparu du bureau du shérif. Interroge les habitants, et essaie tout : diligence, wagonnet, taureau mécanique !

### Étape 1 — Le shérif (5e)

- **Énoncé** : Le shérif t'attend au milieu de la grand-rue, au point (8 ; 7).
- **Réponse** : aller en **(8 ; 7)** et inspecter (témoin : Le shérif).
- **Indice** : Abscisse 8, ordonnée 7 : devant son bureau, la maison à façade bleue.
- **Ce qu'on apprend** : « On a fouillé mon bureau ! La patronne du saloon a tout vu. Son abscisse vaut 25 % de 12, son ordonnée vaut 50 % de 16. »

### Étape 2 — La patronne du saloon (5e)

- **Énoncé** : La patronne du saloon. Son abscisse : 25 % de 12. Son ordonnée : 50 % de 16.
- **Réponse** : aller en **(3 ; 8)** et inspecter (témoin : La patronne du saloon).
- **Indice** : 25 %, c'est le quart : 12 ÷ 4 = 3. 50 %, c'est la moitié : 16 ÷ 2 = 8. Le point (3 ; 8).
- **Ce qu'on apprend** : « Une bête au poil jaune, qui ricanait ! Elle a filé vers la forge. Le forgeron : son abscisse vaut 10 % de 60, son ordonnée vaut 75 % de 8. »

### Étape 3 — Le forgeron (5e)

- **Énoncé** : Le forgeron. Son abscisse : 10 % de 60. Son ordonnée : 75 % de 8.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le forgeron).
- **Indice** : 10 %, c'est le dixième : 60 ÷ 10 = 6. 75 %, c'est les trois quarts : 8 ÷ 4 × 3 = 6. Le point (6 ; 6).
- **Ce qu'on apprend** : « Elle m'a chipé un fer à cheval, puis elle a fait peur au chien du cow-boy ! Le cow-boy est au point (8 ; 4). »
- **Question** : Une selle coûte 80 dollars. Le sellier accorde une réduction de 25 %. Quel est le nouveau prix ? → **60 dollars** (25 % de 80, c'est le quart : 20 dollars de réduction. 80 − 20 = 60.)

### Étape 4 — Le chien du cow-boy (5e)

- **Énoncé** : Le cow-boy est au point (8 ; 4). L'abscisse de son chien vaut 150 % de l'abscisse du cow-boy, et l'ordonnée de son chien, 50 % de l'ordonnée du cow-boy. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du cow-boy. Bon animal en **(12 ; 2)** ; leurres en (4 ; 2), (12 ; 6).
- **Destinataire** : Le cow-boy, en (8 ; 4).
- **Indice** : 150 % de 8 : 8 plus la moitié de 8, soit 12. 50 % de 4 : la moitié, 2. Le point (12 ; 2).
- **Ce qu'on apprend** : « Lasso ! » Il était en (12 ; 2). « Il grogne vers l'arrière des maisons… Le voleur : abscisse, 20 % de 50 ; ordonnée, 10 % de 110. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : 20 % de 50. Son ordonnée : 10 % de 110.
- **Réponse** : aller en **(10 ; 11)** et inspecter (témoin : Le Coyote Pourcent).
- **Indice** : 20 %, c'est le cinquième : 50 ÷ 5 = 10. 10 % de 110 : 11. Le point (10 ; 11).
- **Ce qu'on apprend** : Le Coyote Pourcent, enroulé dans la chaîne ! « Hi hi hi… Je voulais mesurer mon territoire : il a augmenté de 100 %. De zéro. Tiens, ta chaîne. »

### Manipulations

- 🐴 **La diligence** (monter dans) : Combien de minutes dure le voyage ? → **150** (12 km en 60 minutes, donc 6 km en 30 minutes. Et 30 km, c'est 5 fois 6 km.)
- ⛏️ **Le wagonnet** (grimper dans) : Combien de kilogrammes d'or y a-t-il dans le wagonnet ? → **5** (1 % de 250 kg, c'est 2,5 kg. 2 %, c'est le double.)
- 🥘 **La batée** (laver le sable à) : À ce rythme, combien de grammes trouve-t-il en 10 heures ? → **15** (6 g en 4 h, donc 1,5 g par heure.)
- 🔐 **Le coffre-fort de la banque** (tourner le cadran de) : Tourne de 40° dans le sens direct, puis de 15° dans le sens indirect. Sur quelle graduation est l'aiguille ? → **25** (Sens direct : on ajoute. Sens indirect : on retire. 40 − 15.) : Puis de 75° dans le sens direct : sur quelle graduation s'arrête-t-elle ? → **100** (25 + 75.)
- 🎹 **Le piano du saloon** (jouer du) : Combien de places sont occupées ? → **26** (10 % de 40, c'est 4. 65 %, c'est 6 fois 4, plus la moitié de 4.)
- 📜 **L'avis de recherche** (lire) : À combien de dollars s'élève la nouvelle récompense ? → **600** (20 % de 500, c'est 100. On les ajoute.)
- 🐂 **Le taureau mécanique** (chevaucher) : Quel pourcentage du record cela représente-t-il ? → **40** (8 sur 20, c'est 4 sur 10, donc 40 sur 100.)
- 🚰 **La pompe de l'abreuvoir** (actionner) : Combien de minutes faut-il pour le remplir ? → **12** (90 litres, c'est 6 fois 15 litres : 6 fois 2 minutes.)
- 📡 **Le télégraphe** (envoyer un message par) : Combien de cents coûte un message de 14 mots ? → **21** (14 mots, c'est 7 fois 2 mots : 7 fois 3 cents.)
- ✨ **Les pépites** (ramasser) : 5 objets à ramasser. Cinq pépites de 12 g : 60 g d'or. À 20 dollars les 30 g, cela fait 40 dollars.
- 🏃 **Course d'orientation** (La cavalière du Pony Express) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Billy le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🌋 Le volcan — « Le niveau à bulle »

Identifiant : `volcan` • pièce à retrouver : le niveau à bulle • 1 carreau = 100 m • origine au pied du cône

> Bienvenue au pied du volcan ! Pas de rues : de la cendre, un cône fumant, une coulée de lave que l'on traverse sur un pont de basalte. L'origine du repère est au pied du cône, 1 carreau = 100 m, et les coordonnées vont de −7 à 7. Le niveau à bulle du Compas d'Or, que les volcanologues utilisaient pour surveiller les pentes, a disparu. Interroge l'équipe, et essaie tout : funiculaire, luge de cendres, geyser !

### Étape 1 — La volcanologue (4e)

- **Énoncé** : La volcanologue t'attend à l'entrée du site, au point (−2 ; −6).
- **Réponse** : aller en **(−2 ; −6)** et inspecter (témoin : La volcanologue).
- **Indice** : Abscisse −2, ordonnée −6 : tout près de l'entrée, du côté des abscisses négatives.
- **Ce qu'on apprend** : « Le niveau à bulle a disparu de la station ! Le guide a croisé quelqu'un près du funiculaire. Son abscisse : (−2) × 3. Son ordonnée : (−8) ÷ (−4). »

### Étape 2 — Le guide (4e)

- **Énoncé** : Le guide. Son abscisse : (−2) × 3. Son ordonnée : (−8) ÷ (−4).
- **Réponse** : aller en **(−6 ; 2)** et inspecter (témoin : Le guide).
- **Indice** : Un négatif fois un positif : négatif, −6. Un négatif divisé par un négatif : positif, 2. Le point (−6 ; 2).
- **Ce qu'on apprend** : « Une bestiole rouge et jaune, qui n'avait pas peur de la chaleur ! Elle est partie vers la coulée. La sismologue : son abscisse vaut 10² ÷ 20, son ordonnée vaut (−2)³ ÷ 2. »

### Étape 3 — La sismologue (4e)

- **Énoncé** : La sismologue. Son abscisse : 10² ÷ 20. Son ordonnée : (−2)³ ÷ 2.
- **Réponse** : aller en **(5 ; −4)** et inspecter (témoin : La sismologue).
- **Indice** : 10² = 100, et 100 ÷ 20 = 5. (−2)³ = −8, et −8 ÷ 2 = −4. Le point (5 ; −4).
- **Ce qu'on apprend** : « Elle a traversé la lave à la nage ! Et le chien du géologue s'est sauvé. Le géologue est au point (−4 ; −4). »
- **Question** : Quelle est l'écriture scientifique de 45 000 ? → **4,5 × 10⁴** (En écriture scientifique, le premier facteur est compris entre 1 et 10 (10 exclu) : 45 000 = 4,5 × 10 000 = 4,5 × 10⁴.)

### Étape 4 — Le chien du géologue (4e)

- **Énoncé** : Le géologue est au point (−4 ; −4). L'abscisse de son chien est le produit de −4 par −1,5 ; son ordonnée, le produit de −4 par −1. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du géologue. Bon animal en **(6 ; 4)** ; leurres en (−6 ; 4), (−6 ; −4).
- **Destinataire** : Le géologue, en (−4 ; −4).
- **Indice** : Le produit de deux nombres négatifs est positif : (−4) × (−1,5) = 6 et (−4) × (−1) = 4. Le point (6 ; 4), de l'autre côté de la coulée.
- **Ce qu'on apprend** : « Basalte ! » Il était en (6 ; 4), près des sources chaudes. « Il regarde vers le bas de la pente… Le voleur : abscisse, 10⁻¹ × 30 ; ordonnée, (−3)² − 15. »

### Étape 5 — Le voleur (4e)

- **Énoncé** : Le voleur. Son abscisse : 10⁻¹ × 30. Son ordonnée : (−3)² − 15.
- **Réponse** : aller en **(3 ; −6)** et inspecter (témoin : La Salamandre Magma).
- **Indice** : 10⁻¹ = 0,1 et 0,1 × 30 = 3. (−3)² = 9 et 9 − 15 = −6. Le point (3 ; −6).
- **Ce qu'on apprend** : La Salamandre Magma, lovée sur une pierre tiède ! « Sss… Je voulais savoir si mon lit de lave était bien horizontal. Il penche. Tiens, ton niveau. »

### Manipulations

- 🚠 **Le funiculaire du cratère** (monter dans) : De combien de mètres s'élève-t-il chaque minute ? → **25** (300 ÷ 12.)
- 🛷 **La luge de cendres** (dévaler la pente sur) : Quelle est alors leur vitesse moyenne, en kilomètres par heure ? → **54** (450 m en 30 s : 15 m par seconde. Multiplie par 3,6.)
- ⛲ **Le geyser** (attendre le jet du) : Combien de fois jaillira-t-il dans les 6 heures qui viennent ? → **9** (6 heures, c'est 360 minutes. 360 ÷ 40.)
- ♨️ **Les sources chaudes** (tremper la main dans) : Combien de litres cela fait-il ? → **2500** (1 m³, c'est 1 000 litres.)
- 📈 **Le sismographe** (lire) : Un séisme de magnitude 5 a des secousses combien de fois plus amples qu'un séisme de magnitude 3 ? → **100** (Deux degrés de plus : 10 × 10 = 10².)
- 🌡️ **La sonde thermique** (relever) : Quel est l'écart entre ces deux températures, en degrés ? → **1105** (1 100 − (−5) : soustraire −5, c'est ajouter 5.)
- 📋 **Le panneau de la coulée** (lire) : Combien de camions faudrait-il pour emporter toute cette lave ? (Écris le nombre en entier.) → **300000** (3 × 10⁶ ÷ 10 = 3 × 10⁵.)
- 🚨 **La sirène d'alerte** (tester) : À quelle distance d'ici se trouve le village, en mètres ? → **1700** (340 × 5.)
- 🗿 **Les bombes volcaniques** (ramasser) : 5 objets à ramasser. Cinq bombes volcaniques de 2,4 kg chacune : 12 kg de roche pour le laboratoire.
- 🏃 **Course d'orientation** (La cheffe de station) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Scorie le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🍇 Le vignoble — « Le mètre du vigneron »

Identifiant : `vignoble` • pièce à retrouver : le mètre pliant • 1 carreau = 10 m • origine dans le coin du domaine

> Bienvenue au vignoble, en pleines vendanges ! Pas de rues : deux chemins de terre, des rangs de vigne, un mas, un chai. L'origine du repère est dans le coin du domaine, et 1 carreau = 10 m. Le mètre pliant du Compas d'Or, qui servait à espacer les pieds de vigne, a disparu. Interroge les vendangeurs, et essaie tout : tracteur, pressoir, fouloir !

### Étape 1 — La vigneronne (6e)

- **Énoncé** : La vigneronne t'attend sur le chemin, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La vigneronne).
- **Indice** : Abscisse 7, ordonnée 2 : sur le chemin qui monte vers les vignes.
- **Ce qu'on apprend** : « Mon mètre pliant a disparu de l'atelier ! Le tractoriste a vu passer quelqu'un. Son abscisse est le quart de 16, son ordonnée est le tiers de 21. »

### Étape 2 — Le tractoriste (6e)

- **Énoncé** : Le tractoriste. Son abscisse : le quart de 16. Son ordonnée : le tiers de 21.
- **Réponse** : aller en **(4 ; 7)** et inspecter (témoin : Le tractoriste).
- **Indice** : 16 ÷ 4 = 4 et 21 ÷ 3 = 7. Le point (4 ; 7).
- **Ce qu'on apprend** : « Une bête rousse, qui lorgnait les grappes trop hautes pour elle ! Elle est partie vers le chai. La caviste : son abscisse vaut les trois quarts de 16, son ordonnée les deux tiers de 9. »

### Étape 3 — La caviste (6e)

- **Énoncé** : La caviste. Son abscisse : les trois quarts de 16. Son ordonnée : les deux tiers de 9.
- **Réponse** : aller en **(12 ; 6)** et inspecter (témoin : La caviste).
- **Indice** : Un quart de 16, c'est 4 ; trois quarts : 12. Un tiers de 9, c'est 3 ; deux tiers : 6. Le point (12 ; 6).
- **Ce qu'on apprend** : « Elle a renversé un seau, et le chien du vendangeur lui a couru après ! Le vendangeur est dans les Coteaux, au point (2 ; 10). »
- **Question** : Un seau de 20 litres est rempli aux trois quarts. Combien de litres contient-il ? → **15 litres** (Un quart de 20 litres, c'est 5 litres. Trois quarts : 3 × 5 = 15 litres.)

### Étape 4 — Le chien du vendangeur (6e)

- **Énoncé** : Le vendangeur est au point (2 ; 10). L'abscisse de son chien vaut 5 fois celle du vendangeur ; l'ordonnée de son chien vaut les six cinquièmes de celle du vendangeur. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du vendangeur. Bon animal en **(10 ; 12)** ; leurres en (10 ; 8), (5 ; 12).
- **Destinataire** : Le vendangeur, en (2 ; 10).
- **Indice** : 5 × 2 = 10. Un cinquième de 10, c'est 2 ; six cinquièmes : 12. Le point (10 ; 12), dans la parcelle du Clos.
- **Ce qu'on apprend** : « Chasselas ! » Il était en (10 ; 12). « Il renifle vers la mise en bouteilles… Le voleur : abscisse, 26 demis ; ordonnée, 10 cinquièmes. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : 26 demis. Son ordonnée : 10 cinquièmes.
- **Réponse** : aller en **(13 ; 2)** et inspecter (témoin : Le Renard Grappillon).
- **Indice** : 26 demis : 26 ÷ 2 = 13. 10 cinquièmes : 10 ÷ 5 = 2. Le point (13 ; 2).
- **Ce qu'on apprend** : Le Renard Grappillon, le museau violet ! « Ces raisins étaient trop verts, de toute façon… Je voulais mesurer la hauteur des grappes. Trop hautes d'un demi-mètre. Tiens, ton mètre. »

### Manipulations

- 🚰 **Le robinet de la cuve** (ouvrir) : Combien de litres la cuve contient-elle ? → **1200** (12 × 100.)
- 🍇 **Le pressoir** (tourner la vis du) : Combien de litres de jus obtient-on avec 250 kg de raisin ? → **175** (200 kg donnent 140 L, et 50 kg donnent 35 L.)
- 👣 **Le fouloir** (sauter dans) : Combien de kilogrammes de raisin contient-il ? → **150** (Un quart de 200 kg, c'est 50 kg. Trois quarts : 3 × 50.)
- 🍾 **La mise en bouteilles** (lancer) : Combien de bouteilles remplit-on avec un tonneau ? → **300** (Avec 3 litres, on remplit 4 bouteilles. Et 225 litres, c'est 75 fois 3 litres.)
- 🎃 **L'épouvantail** (agiter) : Combien d'étourneaux restent dans la vigne ? → **20** (Un tiers de 60, c'est 20. Deux tiers s'envolent : il reste un tiers.)
- 🧗 **L'échelle du pigeonnier** (grimper à) : À quelle hauteur est le dernier barreau, en mètres ? (Le premier est à 25 cm du sol.) → **6** (24 × 25 cm = 600 cm.)
- 🍾 **Les bonbonnes** (transvaser) : casse-tête (obtenir 6 L avec la bonbonne de 8 L et le broc de 5 L)
- 🚜 **Le tracteur** (conduire) : Quelle masse de raisin transporte-t-elle, en kilogrammes ? → **180** (12 × 15 : 10 caisses pèsent 150 kg, 2 caisses 30 kg.)
- 🍇 **Les grappes oubliées** (cueillir) : 5 objets à ramasser. Cinq grappes de 300 g : un kilo et demi de raisin. De quoi faire un litre de jus, à peu près.
- 🏃 **Course d'orientation** (Le chef de culture) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Pépin le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ⛳ Le minigolf — « Le rapporteur du parcours »

Identifiant : `minigolf` • pièce à retrouver : le rapporteur de bronze • 1 carreau = 2 m • origine dans le coin du parcours

> Bienvenue au minigolf ! Pas de rues : des tapis de feutre vert, un moulin, une mare. L'origine du repère est dans le coin du parcours, et 1 carreau = 2 m. Le rapporteur de bronze du Compas d'Or, qui servait à régler le viseur du trou n° 4, a disparu. Interroge les joueurs, et essaie tout : les trous, la voiturette, les nénuphars !

### Étape 1 — La monitrice (6e)

- **Énoncé** : La monitrice t'attend à l'entrée du parcours, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La monitrice).
- **Indice** : Abscisse 7, ordonnée 2 : sur l'allée de l'entrée.
- **Ce qu'on apprend** : « Le rapporteur de bronze a disparu ! Le jardinier a vu quelqu'un. Son abscisse : la mesure d'un angle droit, divisée par 10. Son ordonnée : la mesure d'un angle plat, divisée par 60. »

### Étape 2 — Le jardinier (6e)

- **Énoncé** : Le jardinier. Son abscisse : la mesure d'un angle droit, en degrés, divisée par 10. Son ordonnée : la mesure d'un angle plat, divisée par 60.
- **Réponse** : aller en **(9 ; 3)** et inspecter (témoin : Le jardinier).
- **Indice** : Un angle droit mesure 90° : 90 ÷ 10 = 9. Un angle plat mesure 180° : 180 ÷ 60 = 3. Le point (9 ; 3).
- **Ce qu'on apprend** : « Un oiseau rose, perché sur une patte ! Il est parti vers le moulin. La meunière : son abscisse est le nombre d'angles droits dans un tour complet ; son ordonnée, le double de 45, divisé par 10. »

### Étape 3 — La meunière (6e)

- **Énoncé** : La meunière. Son abscisse : le nombre d'angles droits dans un tour complet. Son ordonnée : le double de 45, divisé par 10.
- **Réponse** : aller en **(4 ; 9)** et inspecter (témoin : La meunière).
- **Indice** : Un tour complet, 360°, contient 4 angles droits. Le double de 45 est 90, et 90 ÷ 10 = 9. Le point (4 ; 9).
- **Ce qu'on apprend** : « Il a failli se prendre une aile du moulin ! Et le chien du joueur s'est sauvé. Le joueur est au point (12 ; 10). »
- **Question** : Un angle mesure 124°. Comment s'appelle-t-il ? → **Un angle obtus** (Un angle obtus mesure entre 90° et 180° : c'est le cas de 124°.)

### Étape 4 — Le chien du joueur (6e)

- **Énoncé** : Le joueur est au point (12 ; 10). Son chien est exactement au milieu du segment qui va de (12 ; 10) au drapeau du trou n° 1, en (2 ; 6). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du joueur. Bon animal en **(7 ; 8)** ; leurres en (10 ; 4), (5 ; 3).
- **Destinataire** : Le joueur, en (12 ; 10).
- **Indice** : Entre les abscisses 2 et 12, le milieu est 7. Entre les ordonnées 6 et 10, le milieu est 8. Le point (7 ; 8).
- **Ce qu'on apprend** : « Putter ! » Il était en (7 ; 8), à mi-chemin du trou n° 1. « Il regarde vers le coin du parcours… Le voleur : abscisse, ce qu'il manque à 167° pour faire un angle plat ; ordonnée, ce qu'il manque à 77° pour faire un angle droit. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : ce qu'il manque à 167° pour faire un angle plat. Son ordonnée : ce qu'il manque à 77° pour faire un angle droit.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : Le Flamant Angle).
- **Indice** : 180 − 167 = 13 et 90 − 77 = 13. Le point (13 ; 13).
- **Ce qu'on apprend** : Le Flamant Angle, sur une seule patte ! « Je voulais mesurer l'angle de mon genou. Il plie à l'envers, figure-toi. Tiens, ton rapporteur. »

### Manipulations

- ⛳ **Le trou n° 1** (jouer) : un réglage à choisir, différent à chaque essai. Aujourd'hui, chaque cran de force fait rouler la balle de 1,5 m. Le trou est à 6 m. Combien de crans choisir ? → **4 crans** Aujourd'hui, chaque cran de force fait rouler la balle de 2 m. Le trou est à 6 m. Combien de crans choisir ? → **3 crans** Aujourd'hui, chaque cran de force fait rouler la balle de 1,2 m. Le trou est à 6 m. Combien de crans choisir ? → **5 crans** Aujourd'hui, chaque cran de force fait rouler la balle de 0,75 m. Le trou est à 6 m. Combien de crans choisir ? → **8 crans**
- 📐 **Le trou n° 2** (jouer par la bande) : La balle arrive en faisant un angle de 45° avec la bande, et repart avec le même angle. Quel angle forment le trajet d'arrivée et le trajet de départ ? → **90** (Les trois angles autour du point de rebond font un angle plat : 180 − 45 − 45.) : Et si elle arrivait en faisant un angle de 35° avec la bande ? → **110** (180 − 35 − 35.)
- 🌀 **Le moulin du trou n° 3** (observer) : Quel angle forment deux ailes voisines, en degrés ? → **90** (Un tour complet, 360°, partagé en 4 angles égaux.) : Le moulin fait un tour complet en 8 secondes. De combien de degrés tourne-t-il chaque seconde ? → **45** (360 ÷ 8.)
- 🗺️ **Le viseur du trou n° 4** (régler) : Tourne la flèche de 60° dans le sens direct, puis de 15° dans le sens indirect. Sur quelle graduation est-elle ? → **45** (Sens direct : on ajoute. Sens indirect : on retire. 60 − 15.) : Puis encore un angle droit dans le sens direct : sur quelle graduation s'arrête-t-elle ? → **135** (Un angle droit mesure 90°. 45 + 90.)
- 🐸 **Les nénuphars** (traverser sur) : Quelle est la largeur de la mare, en mètres ? → **4** (5 × 80 cm = 400 cm.)
- 🚙 **La voiturette** (conduire) : Combien de secondes dure un tour ? → **30** (60 ÷ 2.)
- 📋 **Le tableau des scores** (lire) : Combien de coups Zoé a-t-elle joués en tout ? → **19** (2 + 4 + 3 + 5 + 3 + 2.) : Combien de coups au-dessus du par cela fait-il ? → **1** (19 − 18.)
- 🎟️ **La caisse du minigolf** (payer à) : Combien paie-t-elle, en euros ? → **18** (4 × 4 € = 16 €, et 4 × 0,50 € = 2 €.)
- ⚪ **Les balles perdues** (ramasser) : 5 objets à ramasser. Cinq balles de 46 g rendues à la cabane : 230 g de golf dans les poches.
- 🏃 **Course d'orientation** (Le starter) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Birdie le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏗️ Le chantier — « L'équerre du chantier »

Identifiant : `chantier` • pièce à retrouver : l'équerre de maçon • 1 carreau = 5 m • origine dans le coin du terrain

> Bienvenue sur le chantier ! Pas de rues : de la terre, des engins, un immeuble qui pousse. L'origine du repère est dans le coin du terrain, et 1 carreau = 5 m. L'équerre de maçon du Compas d'Or, qui servait à tracer les angles de l'immeuble, a disparu du bureau de chantier. Interroge les ouvriers, et essaie tout : la nacelle de la grue, la pelleteuse, les dalles !

### Étape 1 — La cheffe de chantier (5e)

- **Énoncé** : La cheffe de chantier t'attend à l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La cheffe de chantier).
- **Indice** : Abscisse 7, ordonnée 2 : entre les plots orange.
- **Ce qu'on apprend** : « L'équerre de maçon a disparu ! Le grutier voit tout de là-haut. Son abscisse est le périmètre d'un carré de 3 m de côté ; son ordonnée, l'aire de ce même carré. »

### Étape 2 — Le grutier (5e)

- **Énoncé** : Le grutier. Son abscisse : le périmètre, en mètres, d'un carré de 3 m de côté. Son ordonnée : l'aire, en mètres carrés, de ce même carré.
- **Réponse** : aller en **(12 ; 9)** et inspecter (témoin : Le grutier).
- **Indice** : Périmètre : 4 × 3 = 12 m. Aire : 3 × 3 = 9 m². Le point (12 ; 9).
- **Ce qu'on apprend** : « Une petite bête masquée, qui a filé derrière l'immeuble ! Le maçon y travaille. Son abscisse est le volume, en mètres cubes, d'un cube de 2 m d'arête ; son ordonnée, l'aire d'un triangle de base 6 m et de hauteur 4 m. »

### Étape 3 — Le maçon (5e)

- **Énoncé** : Le maçon. Son abscisse : le volume, en mètres cubes, d'un cube de 2 m d'arête. Son ordonnée : l'aire, en mètres carrés, d'un triangle de base 6 m et de hauteur 4 m.
- **Réponse** : aller en **(8 ; 12)** et inspecter (témoin : Le maçon).
- **Indice** : Volume du cube : 2 × 2 × 2 = 8 m³. Aire du triangle : 6 × 4 ÷ 2 = 12 m². Le point (8 ; 12).
- **Ce qu'on apprend** : « Elle a renversé mon seau de mortier ! Et le chien de l'électricien a pris peur. L'électricien est au point (4 ; 3). »
- **Question** : Quel est le volume d'un pavé droit de 5 m de long, 2 m de large et 3 m de haut ? → **30 m³** (Volume = longueur × largeur × hauteur = 5 × 2 × 3 = 30 m³.)

### Étape 4 — Le chien de l'électricien (5e)

- **Énoncé** : L'électricien est au point (4 ; 3). Il te montre son plan : « Tout y est deux fois plus petit qu'en vrai. L'abscisse et l'ordonnée de mon chien sont le double des miennes. » Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de l'électricien. Bon animal en **(8 ; 6)** ; leurres en (6 ; 5), (8 ; 3).
- **Destinataire** : L'électricien, en (4 ; 3).
- **Indice** : Le double de 4 est 8, le double de 3 est 6. Le point (8 ; 6).
- **Ce qu'on apprend** : « Fusible ! » Il était en (8 ; 6), devant l'échafaudage. « Il regarde vers la fouille… Le voleur : abscisse, le volume en mètres cubes d'un pavé de 1 m sur 1 m sur 2 m ; ordonnée, l'aire d'un rectangle de 8 m sur 1,5 m. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : le volume, en mètres cubes, d'un pavé droit de 1 m sur 1 m sur 2 m. Son ordonnée : l'aire, en mètres carrés, d'un rectangle de 8 m sur 1,5 m.
- **Réponse** : aller en **(2 ; 12)** et inspecter (témoin : Le Raton Pavé).
- **Indice** : 1 × 1 × 2 = 2 m³. Et 8 × 1,5 = 12 m². Le point (2 ; 12), au fond de la fouille.
- **Ce qu'on apprend** : Le Raton Pavé, au fond de la fouille ! « Je voulais vérifier que mon terrier avait des coins bien droits. Il est rond. Tiens, ton équerre. »

### Manipulations

- 📐 **Le plan de l'architecte** (lire) : Sur le plan, la façade mesure 20 cm. Combien mesure-t-elle en vrai, en mètres ? → **20** (20 cm × 100 = 2 000 cm.) : Une pièce mesure 4 m de long en vrai. Combien mesure-t-elle sur le plan, en centimètres ? → **4** (4 m = 400 cm, et 400 ÷ 100 = 4.)
- 🧗 **L'échafaudage** (grimper sur) : À quelle hauteur sera le quatrième plancher, en mètres ? → **10** (4 × 2,5.)
- 🏗️ **La nacelle de la grue** (monter dans) : Combien de parpaings peut-elle soulever d'un coup, au maximum ? → **125** (2,5 t = 2 500 kg, et 2 500 ÷ 20 = 125.)
- 🚜 **La pelleteuse** (manœuvrer) : Quel est le volume de la fouille, en mètres cubes ? → **168** (14 × 8 = 112, et 112 × 1,5 = 168.) : Combien de coups de godet faut-il pour la creuser ? → **336** (Deux coups de godet enlèvent 1 m³ : 168 × 2.)
- 🚛 **Le camion toupie** (faire tourner) : Quel volume de béton faut-il, en mètres cubes ? → **60** (20 × 15 = 300 m², et 300 × 0,2 = 60.)
- 🏗️ **Le mur de briques** (mesurer) : Quelle est l'aire du mur, en mètres carrés ? → **10** (5 × 2.) : Combien de briques lui faut-il ? → **500** (10 × 50.)
- 🚚 **Le camion-benne** (lever la benne du) : Combien de kilogrammes cela fait-il ? → **3500** (1 tonne, c'est 1 000 kg.)
- 🎲 **Les dalles de béton** (déplacer) : casse-tête (tours de Hanoï à 4 disques, 15 coups au moins)
- ⛑️ **Les casques oubliés** (ramasser) : 5 objets à ramasser. Cinq casques de 350 g rapportés au bureau : 1,75 kg de sécurité.
- 🏃 **Course d'orientation** (Le conducteur de travaux) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Boulon le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🚌 Le dépôt de bus — « L'horloge du dépôt »

Identifiant : `depot` • pièce à retrouver : l'aiguille des minutes • 1 carreau = 5 m • origine dans le coin de la cour

> Bienvenue au dépôt de bus ! Pas de rues ici : une grande cour, des bus rangés, un atelier. L'origine du repère est dans le coin de la cour, et 1 carreau = 5 m. L'aiguille des minutes du Compas d'Or, qui donnait l'heure exacte à tout le réseau, a disparu du poste de commande. Interroge l'équipe, et essaie tout : le bus n° 12, le portique de lavage, le pont élévateur !

### Étape 1 — Le chef de dépôt (6e)

- **Énoncé** : Le chef de dépôt t'attend à l'entrée de la cour, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le chef de dépôt).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la barrière.
- **Ce qu'on apprend** : « Sans l'aiguille des minutes, tous les bus sont en retard ! La conductrice a vu quelqu'un. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre d'heures de 9 h à 17 h. »

### Étape 2 — La conductrice (6e)

- **Énoncé** : La conductrice. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre d'heures de 9 h à 17 h.
- **Réponse** : aller en **(3 ; 8)** et inspecter (témoin : La conductrice).
- **Indice** : Un quart d'heure, c'est 15 minutes : 45 ÷ 15 = 3. De 9 h à 17 h : 17 − 9 = 8 heures. Le point (3 ; 8).
- **Ce qu'on apprend** : « Un oiseau qui criait coucou, coucou, sans arrêt ! Il a volé vers l'atelier. La mécanicienne : son abscisse, c'est 480 minutes converties en heures ; son ordonnée, 600 secondes converties en minutes. »

### Étape 3 — La mécanicienne (6e)

- **Énoncé** : La mécanicienne. Son abscisse : 480 minutes, converties en heures. Son ordonnée : 600 secondes, converties en minutes.
- **Réponse** : aller en **(8 ; 10)** et inspecter (témoin : La mécanicienne).
- **Indice** : 480 ÷ 60 = 8 heures. 600 ÷ 60 = 10 minutes. Le point (8 ; 10).
- **Ce qu'on apprend** : « Il s'est posé sur mon pont élévateur, puis il a filé. Le chien du contrôleur lui a aboyé dessus ! Le contrôleur est au point (6 ; 6). »
- **Question** : Un bus part à 14 h 50 et roule 25 minutes. À quelle heure arrive-t-il ? → **15 h 15** (De 14 h 50 à 15 h, il y a 10 minutes. Il reste 15 minutes : 15 h 15. (Une heure ne compte que 60 minutes !))

### Étape 4 — Le chien du contrôleur (6e)

- **Énoncé** : Le contrôleur est au point (6 ; 6). L'abscisse de son chien est le plus petit nombre, autre que 0, qui soit à la fois multiple de 4 et multiple de 6. Son ordonnée est le plus grand nombre qui divise à la fois 18 et 27. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du contrôleur. Bon animal en **(12 ; 9)** ; leurres en (2 ; 9), (12 ; 3).
- **Destinataire** : Le contrôleur, en (6 ; 6).
- **Indice** : Multiples de 4 : 4, 8, 12… Multiples de 6 : 6, 12… Le premier en commun est 12. Diviseurs de 18 : 1, 2, 3, 6, 9, 18 ; de 27 : 1, 3, 9, 27. Le plus grand en commun est 9. Le point (12 ; 9).
- **Ce qu'on apprend** : « Terminus ! » Il était en (12 ; 9). « Il regarde derrière le portique de lavage… Le voleur : abscisse, le nombre de minutes de 7 h 52 à 8 h 05 ; ordonnée, 720 secondes converties en minutes. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Son abscisse : le nombre de minutes de 7 h 52 à 8 h 05. Son ordonnée : 720 secondes, converties en minutes.
- **Réponse** : aller en **(13 ; 12)** et inspecter (témoin : Le Coucou Retard).
- **Indice** : De 7 h 52 à 8 h : 8 minutes ; puis 5 minutes : 13 en tout. Et 720 ÷ 60 = 12. Le point (13 ; 12).
- **Ce qu'on apprend** : Le Coucou Retard, l'aiguille dans le bec ! « Coucou… Je sonne toujours en retard, alors j'ai voulu emprunter une aiguille plus rapide. Elle va à la même vitesse. Tiens. »

### Manipulations

- 🚌 **Le bus n° 12** (monter dans) : Combien de kilomètres parcourra-t-il sur sa ligne aujourd'hui ? → **200** (Un aller et retour : 25 km. Et 8 × 25 = 200.)
- 🔢 **La girouette du bus bleu** (lire) : Combien de minutes dure le trajet ? → **35** (De 7 h 48 à 8 h : 12 minutes. Puis 23 minutes de plus.)
- 🕗 **Le tableau des horaires** (consulter) : Dans combien de minutes les deux lignes partiront-elles de nouveau ensemble ? → **36** (Cherche le premier nombre qui est à la fois dans la table de 12 et dans celle de 18 : 12, 24, 36… et 18, 36…) : Combien de bus de la ligne A partent de 8 h à 9 h, ces deux départs compris ? → **6** (8 h, 8 h 12, 8 h 24, 8 h 36, 8 h 48 et 9 h.)
- 🔧 **Le pont élévateur** (monter sur) : Combien d'heures faudra-t-il en tout ? → **4** (6 × 40 = 240 minutes, et 240 ÷ 60 = 4.)
- 🚿 **Le portique de lavage** (passer sous) : Combien de minutes faudra-t-il en tout ? → **90** (Deux bus : 9 minutes. Vingt bus : dix fois plus.)
- ⛽ **La pompe** (faire le plein à) : Combien de minutes faut-il pour remplir un réservoir vide ? → **6** (240 ÷ 40.)
- ⭕ **Les pneus** (empiler) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- 🛢️ **Les bidons d'huile** (transvaser) : casse-tête (obtenir 6 L avec le bidon de 9 L et le bidon de 4 L)
- 🎫 **Les tickets perdus** (ramasser) : 5 objets à ramasser. Cinq tickets à 1,60 € : 8 € de trajets retrouvés.
- 🏃 **Course d'orientation** (La régulatrice) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Klaxon le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 📚 La bibliothèque — « La règle graduée »

Identifiant : `biblio` • pièce à retrouver : la réglette des dixièmes • 1 carreau = 2 m • origine dans le coin du bâtiment

> Bienvenue à la bibliothèque ! Un hall, des rayonnages, une salle de lecture… et, dit-on, une réserve secrète. L'origine du repère est dans le coin du bâtiment, et 1 carreau = 2 m. La réglette des dixièmes du Compas d'Or, exposée dans une vitrine, a disparu. Interroge les lecteurs — à voix basse — et essaie tout : l'échelle roulante, le chariot, le fichier !

### Étape 1 — La bibliothécaire (6e)

- **Énoncé** : La bibliothécaire t'attend dans le hall, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La bibliothécaire).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Chut… La réglette des dixièmes a disparu ! Un lecteur a vu quelque chose. Son abscisse est le chiffre des dixièmes de 28,35 ; son ordonnée, le chiffre des unités de 47,2. »

### Étape 2 — Le lecteur (6e)

- **Énoncé** : Le lecteur. Son abscisse : le chiffre des dixièmes de 28,35. Son ordonnée : le chiffre des unités de 47,2.
- **Réponse** : aller en **(3 ; 7)** et inspecter (témoin : Le lecteur).
- **Indice** : Dans 28,35, le chiffre juste après la virgule est celui des dixièmes : 3. Dans 47,2, le chiffre des unités est 7. Le point (3 ; 7).
- **Ce qu'on apprend** : « Une toute petite bête grise, qui grignotait une virgule ! Elle a trotté vers la salle de lecture. L'étudiante : son abscisse vaut 0,2 × 10 ; son ordonnée, 1,2 × 10. »

### Étape 3 — L'étudiante (6e)

- **Énoncé** : L'étudiante. Son abscisse : 0,2 × 10. Son ordonnée : 1,2 × 10.
- **Réponse** : aller en **(2 ; 12)** et inspecter (témoin : L'étudiante).
- **Indice** : Multiplier par 10 décale la virgule d'un rang : 0,2 × 10 = 2 et 1,2 × 10 = 12. Le point (2 ; 12).
- **Ce qu'on apprend** : « Elle a disparu derrière une étagère, je t'assure ! Et le chat du conteur s'est lancé à sa poursuite. Le conteur est dans le hall, au point (11 ; 3). »
- **Question** : Quel est le plus grand de ces nombres ? → **3,7** (Ils ont tous 3 unités. On compare les dixièmes : 7 dixièmes, c'est plus que 6 ou 0 dixième. Le nombre de chiffres ne compte pas !)

### Étape 4 — Le chat du conteur (6e)

- **Énoncé** : Le conteur est au point (11 ; 3). L'abscisse de son chat vaut 4,6 + 6,4 ; son ordonnée, 9,5 − 1,5. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du conteur. Bon animal en **(11 ; 8)** ; leurres en (11 ; 7), (10 ; 8).
- **Destinataire** : Le conteur, en (11 ; 3).
- **Indice** : 4,6 + 6,4 : 6 dixièmes et 4 dixièmes font une unité, donc 11. 9,5 − 1,5 = 8. Le point (11 ; 8), entre deux rayonnages.
- **Ce qu'on apprend** : « Grimoire ! » Il était en (11 ; 8). « Il fixe la plaque en braille de la salle de lecture, au point (9 ; 9)… Quelqu'un y a collé des points en plus ! »

### Étape 5 — La plaque en braille (6e)

- **Énoncé** : Sur la plaque en braille de la salle de lecture, au point (9 ; 9), quelqu'un a ajouté deux nombres en points. L'alphabet braille de la bibliothèque permet de les lire : il est posé au point (5 ; 1). Ramasse-le, lis la plaque, puis va au point que donnent les deux nombres.
- **Message codé** (braille, à lire en (9 ; 9), papier en (5 ; 1)) : Abscisse : ⠼⠙ / Ordonnée : ⠼⠁⠁ → Abscisse : 4 / Ordonnée : 11
- **Réponse** : aller en **(4 ; 11)** et inspecter.
- **Indice** : Ouvre ta sacoche : le premier signe de chaque nombre veut seulement dire « nombre ». Ensuite, chaque case est un chiffre. L'ordonnée a deux cases : c'est un nombre à deux chiffres.
- **Ce qu'on apprend** : Le premier nombre est 4. Le second s'écrit avec deux fois le chiffre 1 : c'est 11. Le point (4 ; 11) ! Des miettes de papier, et un mot à moitié rongé : « Le voleur est dans la réserve : abscisse, 1,2 × 10 ; ordonnée, 120 ÷ 10. Mais pour y entrer, il faut trouver le livre secret ! »
- **Question** : Une case de braille a deux colonnes de trois points. Combien de points au maximum dans une case ? → **6** (Deux colonnes de trois points : 2 × 3 = 6.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur se cache dans la réserve. Son abscisse : 1,2 × 10. Son ordonnée : 120 ÷ 10. Pour entrer, tire le livre secret, dans la salle de lecture.
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : La Souris Virgule).
- **Indice** : 1,2 × 10 = 12 et 120 ÷ 10 = 12 : le point (12 ; 12). L'étagère qui ferme la réserve est sur le mur de la salle de lecture, vers (9 ; 12).
- **Ce qu'on apprend** : La Souris Virgule, assise sur un dictionnaire ! « Couic… Je déplace les virgules la nuit : 3,5 devient 35, c'est plus copieux. Bon, tiens, ta réglette. »

### Manipulations

- 📅 **Le tampon dateur** (tamponner avec) : Quel jour d'avril faut-il le rendre ? → **2** (Du 12 au 31 mars : 19 jours. Il en reste 2 à compter en avril.)
- 🗂️ **Le fichier à tiroirs** (ranger une fiche dans) : un réglage à choisir, différent à chaque essai. Ce livre porte la cote 512,38. Dans quel tiroir ranger sa fiche ? → **Tiroir « de 512,3 à 512,5 »** Ce livre porte la cote 7,09. Dans quel tiroir ranger sa fiche ? → **Tiroir « de 7 à 7,1 »** Ce livre porte la cote 94,6. Dans quel tiroir ranger sa fiche ? → **Tiroir « de 94,5 à 95 »** Ce livre porte la cote 30,205. Dans quel tiroir ranger sa fiche ? → **Tiroir « de 30,2 à 30,21 »**
- 🖨️ **La photocopieuse** (lancer) : Combien paie-t-elle, en centimes ? → **180** (10 copies : 1,50 €. 2 copies : 0,30 €. En tout 1,80 €.)
- 🧗 **L'échelle roulante** (grimper sur) : Combien de dixièmes y a-t-il, en tout, dans 4,7 ? → **47** (Une unité, c'est 10 dixièmes. 4 unités : 40 dixièmes, et encore 7.)
- 🛒 **Le chariot de livres** (pousser) : Quelle masse de livres porte-t-il, en kilogrammes ? → **9** (10 livres pèsent 4,5 kg ; 20 livres, le double.)
- 💡 **La lampe de lecture** (allumer) : Combien de minutes reste-t-elle ouverte chaque jour ? → **510** (De 9 h 30 à 18 h : 8 heures et demie. 8 × 60 + 30.)
- 🌍 **Le globe** (faire tourner) : Quelle distance sépare les deux villes, en kilomètres ? → **3200** (8 × 400.)
- 📕 **Le livre secret** (tirer) : Combien de centièmes y a-t-il, en tout, dans ce nombre ? → **407** (4 unités, c'est 400 centièmes. Et encore 7 : le nombre s'écrit 4,07.)
- 🔖 **Les marque-pages** (ramasser) : 5 objets à ramasser. Cinq marque-pages de 2,4 g : 12 g de papier, et cinq lecteurs qui retrouveront leur page.
- 🐾 **Poursuite** (Signet le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🛒 Le supermarché — « La balance du magasin »

Identifiant : `supermarche` • pièce à retrouver : le poids étalon • 1 carreau = 4 m • origine au milieu du magasin

> Bienvenue au supermarché ! Des caisses, cinq gondoles, une boulangerie qui sent bon. L'origine du repère est au milieu du magasin, 1 carreau = 4 m, et les coordonnées vont de −7 à 7. Le poids étalon du Compas d'Or, qui servait à vérifier toutes les balances, a disparu du bureau du directeur. Interroge le personnel, et essaie tout : le caddie, la balance, la pyramide de conserves !

### Étape 1 — Le directeur (4e)

- **Énoncé** : Le directeur du magasin t'attend à l'entrée, au point (2 ; −5).
- **Réponse** : aller en **(2 ; −5)** et inspecter (témoin : Le directeur).
- **Indice** : Abscisse 2, ordonnée −5 : juste après les portes.
- **Ce qu'on apprend** : « Le poids étalon a disparu ! La caissière a vu passer quelqu'un. Pour la trouver, prends x = 3 : son abscisse vaut 2x − 10, son ordonnée x − 6. »

### Étape 2 — La caissière (4e)

- **Énoncé** : La caissière. Pour x = 3 : son abscisse vaut 2x − 10, son ordonnée vaut x − 6.
- **Réponse** : aller en **(−4 ; −3)** et inspecter (témoin : La caissière).
- **Indice** : On remplace x par 3 : 2 × 3 − 10 = −4 et 3 − 6 = −3. Le point (−4 ; −3).
- **Ce qu'on apprend** : « Un petit animal aux joues toutes gonflées ! Il a filé vers la boulangerie. Le boulanger : pour x = −2, son abscisse vaut 3 − x, son ordonnée x² + 1. »

### Étape 3 — Le boulanger (4e)

- **Énoncé** : Le boulanger. Pour x = −2 : son abscisse vaut 3 − x, son ordonnée vaut x² + 1.
- **Réponse** : aller en **(5 ; 5)** et inspecter (témoin : Le boulanger).
- **Indice** : 3 − (−2) = 3 + 2 = 5. Et (−2)² + 1 = 4 + 1 = 5. Le point (5 ; 5).
- **Ce qu'on apprend** : « Il m'a chipé un croissant, puis il a traversé tout le magasin. Le chat de la poissonnière l'a pris en chasse ! Elle est au point (−5 ; 1). »
- **Question** : Un pull coûte 40 €. Son prix augmente de 25 %. Quel est le nouveau prix ? → **50 €** (25 % de 40 €, c'est le quart : 10 €. 40 + 10 = 50 €. (On peut aussi calculer 40 × 1,25.))

### Étape 4 — Le chat de la poissonnière (4e)

- **Énoncé** : La poissonnière est au point (−5 ; 1). Pour x = 4, l'abscisse de son chat vaut 2x − 6 et son ordonnée vaut 3 − x. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de la poissonnière. Bon animal en **(2 ; −1)** ; leurres en (2 ; 1), (−2 ; −1).
- **Destinataire** : La poissonnière, en (−5 ; 1).
- **Indice** : 2 × 4 − 6 = 2 et 3 − 4 = −1. Le point (2 ; −1), entre deux gondoles.
- **Ce qu'on apprend** : « Sardine ! » Il était en (2 ; −1). « Il miaule vers la réserve… Le voleur : pour x = −3, son abscisse vaut 2x et son ordonnée x² − 3. »

### Étape 5 — Le voleur (4e)

- **Énoncé** : Le voleur se cache dans la réserve. Pour x = −3 : son abscisse vaut 2x, son ordonnée vaut x² − 3.
- **Réponse** : aller en **(−6 ; 6)** et inspecter (témoin : Le Hamster Promo).
- **Indice** : 2 × (−3) = −6. Et (−3)² − 3 = 9 − 3 = 6. Le point (−6 ; 6).
- **Ce qu'on apprend** : Le Hamster Promo, les joues pleines de graines ! « Mmpf… Che voulais pecher mes provichions. Moins vingt pour chent chur les noichettes ! Tiens, ton poids. »

### Manipulations

- 📃 **La caisse** (scanner à) : Quel est le total du ticket, en euros ? → **16** (3 × 2,50 = 7,50 et 2 × 4,25 = 8,50.)
- 🛒 **Le caddie** (grimper dans) : Combien vaut ce prix, en euros, pour x = 6 ? → **15** (On remplace x par 6 : 2 × 6 + 3.)
- ⚖️ **La balance** (peser sur) : Quel prix l'étiquette affiche-t-elle, en centimes ? → **450** (750 g, c'est les trois quarts d'un kilo : les trois quarts de 6 €, soit 4,50 €.)
- 🥫 **La pyramide de conserves** (compter les boîtes de) : Combien de boîtes y a-t-il en tout ? → **30** (4² + 3² + 2² + 1² = 16 + 9 + 4 + 1.)
- 🏷️ **La promo « −20 % »** (lire) : Quel est son nouveau prix, en euros ? → **36** (10 % de 45 €, c'est 4,50 €. 20 %, c'est 9 €. On les retire.)
- 🎁 **L'offre « 3 pour 2 »** (lire) : Combien paie-t-on pour les 3 paquets, en centimes ? → **480** (On ne paie que 2 paquets : 2 × 2,40 €.) : À combien revient alors chaque paquet, en centimes ? → **160** (4,80 € partagés en 3.)
- ❄️ **Le congélateur** (lire le thermomètre de) : Quel est l'écart entre ces deux températures, en degrés ? → **22** (4 − (−18) = 4 + 18.)
- 🥖 **Le four de la boulangerie** (allumer) : Combien de baguettes cuit-il en 3 heures ? → **432** (3 heures, c'est 9 fois 20 minutes : 9 fournées de 48 baguettes.)
- 📦 **Le transpalette** (monter sur) : Quelle masse porte-t-il, en kilogrammes ? → **600** (4 cartons pèsent 50 kg. Et 48, c'est 12 fois 4.)
- 💰 **Les jetons de caddie** (ramasser) : 5 objets à ramasser. Cinq jetons rendus à l'accueil : cinq caddies de plus pour les clients.
- 🐾 **Poursuite** (Ticket le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏥 L'hôpital des Chiffres — « Le pied à coulisse du docteur »

Identifiant : `hopital` • pièce à retrouver : le pied à coulisse • 1 carreau = 3 m • origine au milieu du bâtiment

> Bienvenue à l'hôpital des Chiffres ! Un accueil, un grand couloir à la ligne verte, quatre salles. L'origine du repère est au milieu du bâtiment, 1 carreau = 3 m, et les coordonnées vont de −7 à 7. Le pied à coulisse du Compas d'Or, qui servait à mesurer les plâtres au millimètre, a disparu. Interroge les soignants, et essaie tout : le fauteuil, le brancard, la radio !

### Étape 1 — L'infirmière d'accueil (3e)

- **Énoncé** : L'infirmière d'accueil t'attend dans le hall, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : L'infirmière d'accueil).
- **Indice** : Abscisse 0, ordonnée −5 : tout droit en entrant.
- **Ce qu'on apprend** : « Le pied à coulisse a disparu ! Le radiologue a vu passer une ombre. Son abscisse est la moyenne de −6, −4 et −2 ; son ordonnée, la médiane de la série −3 ; 0 ; 1 ; 4 ; 9. »

### Étape 2 — Le radiologue (3e)

- **Énoncé** : Le radiologue. Son abscisse : la moyenne de −6, −4 et −2. Son ordonnée : la médiane de la série −3 ; 0 ; 1 ; 4 ; 9.
- **Réponse** : aller en **(−4 ; 1)** et inspecter (témoin : Le radiologue).
- **Indice** : Moyenne : (−6 − 4 − 2) ÷ 3 = −12 ÷ 3 = −4. Médiane : la valeur du milieu de la série rangée, la troisième : 1. Le point (−4 ; 1).
- **Ce qu'on apprend** : « Un oiseau blanc, très distingué, qui boitait un peu ! Il est allé vers la pharmacie. La pharmacienne : son abscisse est l'opposé de l'étendue de la série 4 ; 6 ; 9. Son ordonnée, la médiane de 2 ; 5 ; 11. »

### Étape 3 — La pharmacienne (3e)

- **Énoncé** : La pharmacienne. Son abscisse : l'opposé de l'étendue de la série 4 ; 6 ; 9. Son ordonnée : la médiane de la série 2 ; 5 ; 11.
- **Réponse** : aller en **(−5 ; 5)** et inspecter (témoin : La pharmacienne).
- **Indice** : Étendue : 9 − 4 = 5, dont l'opposé est −5. Médiane de trois valeurs rangées : celle du milieu, 5. Le point (−5 ; 5).
- **Ce qu'on apprend** : « Il voulait une attelle pour sa patte ! Puis il est reparti, et le chien d'assistance de la pédiatre l'a suivi. La pédiatre est au point (5 ; 4). »
- **Question** : Les notes d'Inès : 8 ; 11 ; 12 ; 13 ; 16. Quelle est sa moyenne ? → **12** (8 + 11 + 12 + 13 + 16 = 60, et 60 ÷ 5 = 12. Ici, la médiane vaut 12 aussi.)

### Étape 4 — Le chien d'assistance (3e)

- **Énoncé** : La pédiatre est au point (5 ; 4). L'abscisse de son chien est la moyenne de la série 1 ; 2 ; 9. Son ordonnée est la médiane de la série −5 ; −2 ; 4. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien d'assistance de la pédiatre. Bon animal en **(4 ; −2)** ; leurres en (2 ; −2), (4 ; −1).
- **Destinataire** : La pédiatre, en (5 ; 4).
- **Indice** : Moyenne : (1 + 2 + 9) ÷ 3 = 4. Médiane : la valeur du milieu, −2. Le point (4 ; −2), dans la salle de soins.
- **Ce qu'on apprend** : « Stétho ! » Il était en (4 ; −2). « Il tire vers l'accueil… Le voleur : abscisse, la moyenne de 4 ; 5 ; 9 ; ordonnée, l'opposé de l'étendue de la série 2 ; 5 ; 8. »

### Étape 5 — Le voleur (3e)

- **Énoncé** : Le voleur. Son abscisse : la moyenne de la série 4 ; 5 ; 9. Son ordonnée : l'opposé de l'étendue de la série 2 ; 5 ; 8.
- **Réponse** : aller en **(6 ; −6)** et inspecter (témoin : Le Héron Médian).
- **Indice** : Moyenne : 18 ÷ 3 = 6. Étendue : 8 − 2 = 6, dont l'opposé est −6. Le point (6 ; −6).
- **Ce qu'on apprend** : Le Héron Médian, perché sur une patte ! « Je voulais mesurer mes deux pattes : l'une me semblait plus courte. Elles sont égales. C'est moi qui penche. Tiens, ton pied à coulisse. »

### Manipulations

- 📊 **Le tableau des attentes** (lire) : Quelle est la médiane de cette série ? → **12** (La série est rangée : la médiane est la valeur du milieu, la troisième des cinq.) : Quelle est sa moyenne ? → **18** (5 + 8 + 12 + 20 + 45 = 90, à partager en 5.) : Et son étendue ? → **40** (La plus grande valeur moins la plus petite : 45 − 5.)
- ♿ **Le fauteuil roulant** (s'asseoir dans) : Combien de secondes lui faut-il pour faire ce trajet ? → **30** (45 ÷ 1,5 : c'est 450 ÷ 15.)
- 🛏️ **Le brancard** (s'allonger sur) : Avec le brancard, combien de personnes au plus peuvent monter dans l'ascenseur ? → **8** (630 − 30 = 600 kg pour les personnes, et 600 ÷ 75 = 8.)
- 📷 **L'appareil de radio** (faire une radio avec) : Quelle est sa longueur réelle, en centimètres ? → **24** (On divise par 1,5 : 36 ÷ 1,5 = 24. (Vérifie : 24 × 1,5 = 36.))
- 💓 **Le moniteur cardiaque** (écouter) : Combien de battements cela fait-il par minute ? → **72** (Une minute, c'est 4 fois 15 secondes : 4 × 18.)
- 💧 **La perfusion** (régler) : En combien de minutes la poche sera-t-elle vide ? → **100** (500 mL, c'est 500 × 20 = 10 000 gouttes. À 100 gouttes par minute : 10 000 ÷ 100.)
- ⚗️ **Le doseur de sirop** (doser avec) : casse-tête (obtenir 5 mL avec le gobelet de 7 mL et le gobelet de 3 mL)
- 👶 **Le pèse-bébé** (lire) : Quelle est leur masse moyenne, en grammes ? → **3500** (3 200 + 3 400 + 3 500 + 3 900 = 14 000, à partager en 4.)
- 💊 **Les pansements** (ramasser) : 5 objets à ramasser. Cinq boîtes de 24 pansements : 120 pansements rendus à la pharmacie.
- 🐾 **Poursuite** (Sparadrap le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏊 La piscine — « Le décamètre du bassin »

Identifiant : `piscine` • pièce à retrouver : le décamètre à ruban • 1 carreau = 2,5 m • origine dans le coin du bâtiment

> Bienvenue à la piscine ! Un grand bassin de 25 m, un toboggan, un bain à bulles. L'origine du repère est dans le coin du bâtiment, et attention : 1 carreau = 2,5 m. Le décamètre à ruban du Compas d'Or, qui a servi à mesurer le bassin au centimètre près, a disparu. Interroge les nageurs, et essaie tout : la ligne d'eau, le toboggan, la chaise du maître-nageur !

### Étape 1 — Le maître-nageur (6e)

- **Énoncé** : Le maître-nageur t'attend à l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le maître-nageur).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte, avant le panneau du bassin.
- **Ce qu'on apprend** : « Mon décamètre a disparu ! La monitrice d'aquagym a vu quelqu'un. Ici, 1 carreau vaut 2,5 m : elle est à 2,5 m de l'axe des ordonnées et à 20 m de l'axe des abscisses. »

### Étape 2 — La monitrice d'aquagym (6e)

- **Énoncé** : La monitrice d'aquagym est à 2,5 m de l'axe des ordonnées et à 20 m de l'axe des abscisses. Rappel : 1 carreau = 2,5 m.
- **Réponse** : aller en **(1 ; 8)** et inspecter (témoin : La monitrice d'aquagym).
- **Indice** : 2,5 m, c'est 1 carreau : abscisse 1. 20 m, c'est 20 ÷ 2,5 = 8 carreaux : ordonnée 8. Le point (1 ; 8).
- **Ce qu'on apprend** : « Une bête à moustaches, qui nageait sur le dos ! Elle est sortie de l'autre côté. Le plongeur : son abscisse correspond à 30 m, son ordonnée à 10 m. »

### Étape 3 — Le plongeur (6e)

- **Énoncé** : Le plongeur. Son abscisse correspond à 30 m ; son ordonnée, à 10 m. Rappel : 1 carreau = 2,5 m.
- **Réponse** : aller en **(12 ; 4)** et inspecter (témoin : Le plongeur).
- **Indice** : 30 ÷ 2,5 = 12 (car 12 × 2,5 = 30) et 10 ÷ 2,5 = 4. Le point (12 ; 4).
- **Ce qu'on apprend** : « Elle m'a éclaboussé, puis elle a filé vers le toboggan. Le chien de la sauveteuse s'est jeté à l'eau derrière elle ! La sauveteuse est au point (3 ; 12). »
- **Question** : Combien de longueurs de 25 m faut-il nager pour parcourir 1 km ? → **40** (1 km = 1 000 m, et 1 000 ÷ 25 = 40 : quatre longueurs font 100 m, donc quarante font 1 000 m.)

### Étape 4 — Le chien de la sauveteuse (6e)

- **Énoncé** : La sauveteuse est au point (3 ; 12). Son chien est à 22,5 m de l'axe des ordonnées et à 27,5 m de l'axe des abscisses. Rappel : 1 carreau = 2,5 m. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la sauveteuse. Bon animal en **(9 ; 11)** ; leurres en (9 ; 12), (11 ; 11).
- **Destinataire** : La sauveteuse, en (3 ; 12).
- **Indice** : 22,5 ÷ 2,5 = 9 (car 9 × 2,5 = 22,5) et 27,5 ÷ 2,5 = 11. Le point (9 ; 11).
- **Ce qu'on apprend** : « Palme ! » Il était en (9 ; 11), tout trempé. « Il aboie vers le coin… Le voleur est à 32,5 m de chacun des deux axes. »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur est à 32,5 m de l'axe des ordonnées et à 32,5 m de l'axe des abscisses. Rappel : 1 carreau = 2,5 m.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : La Loutre Décimètre).
- **Indice** : 32,5 ÷ 2,5 = 13 (car 13 × 2,5 = 32,5). Le point (13 ; 13).
- **Ce qu'on apprend** : La Loutre Décimètre, enroulée dans le ruban ! « Je voulais mesurer ma plus longue glissade. Dix-huit mètres ! Tiens, ton décamètre… il est un peu mouillé. »

### Manipulations

- 🏊 **La ligne d'eau n° 1** (nager dans) : Quelle distance cela fait-il, en mètres ? → **200** (8 × 25 : 4 longueurs font 100 m.)
- 🎢 **Le toboggan** (dévaler) : Combien de secondes dure la descente ? → **6** (18 ÷ 3.)
- 💺 **La chaise du maître-nageur** (grimper sur) : Quelle distance parcourt-on en faisant le tour du bassin, en mètres ? → **70** (Le périmètre du rectangle : 2 × (25 + 10).)
- 💦 **Le bain à bulles** (mettre en route) : Quel volume d'eau contient-il, en mètres cubes ? → **2** (2 × 2 × 0,5.) : Combien de litres cela fait-il ? → **2000** (1 m³, c'est 1 000 litres.)
- 🚿 **Les douches** (ouvrir) : Combien de litres consomme une douche de 5 minutes ? → **60** (12 × 5.)
- 📋 **Le panneau du bassin** (lire) : Quel est son volume, en mètres cubes ? → **500** (25 × 10 = 250, et 250 × 2 = 500.) : Combien de litres d'eau contient-il ? → **500000** (1 m³ = 1 000 L : on multiplie par 1 000.)
- ⏱️ **Le chronomètre mural** (regarder) : Combien de secondes a-t-elle mis en tout pour ses 200 m ? → **185** (1 min 12 s = 72 s et 1 min 53 s = 113 s.)
- 🔑 **Les casiers** (chercher dans) : Dans quelle rangée se trouve ton casier ? → **4** (3 × 12 = 36 et 4 × 12 = 48 : la rangée 4 va du casier 37 au casier 48.)
- ⭕ **Les anneaux lestés** (ramasser) : 5 objets à ramasser. Cinq anneaux de 250 g : 1,25 kg à remettre au fond du bassin pour le prochain cours.
- 🐾 **Poursuite** (Bouchon le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🤸 Le gymnase — « Le sifflet du gymnase »

Identifiant : `gymnase` • pièce à retrouver : le sifflet du Compas • 1 carreau = 3 m • origine au centre du terrain

> Bienvenue au gymnase ! Un terrain, un mur d'escalade, un trampoline, une poutre. L'origine du repère est au centre du rond central, 1 carreau = 3 m, et les coordonnées vont de −7 à 7. Le sifflet du Compas d'Or, qui donnait le départ de toutes les courses, a disparu du bureau des professeurs. Interroge les sportifs, et essaie tout : grimpe, saute, cours !

### Étape 1 — Le professeur d'EPS (5e)

- **Énoncé** : Le professeur d'EPS t'attend à l'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le professeur d'EPS).
- **Indice** : Abscisse 0, ordonnée −5 : sur l'axe des ordonnées, tout près de la porte.
- **Ce qu'on apprend** : « Mon sifflet a disparu ! La gymnaste a vu quelqu'un bondir. Son abscisse vaut −3 + (−2) ; son ordonnée, 7 − 4. »

### Étape 2 — La gymnaste (5e)

- **Énoncé** : La gymnaste. Son abscisse : −3 + (−2). Son ordonnée : 7 − 4.
- **Réponse** : aller en **(−5 ; 3)** et inspecter (témoin : La gymnaste).
- **Indice** : Deux nombres négatifs : on ajoute leurs distances à zéro, et le résultat est négatif : −5. Et 7 − 4 = 3. Le point (−5 ; 3).
- **Ce qu'on apprend** : « Une grande bête qui sautait à pieds joints, plus haut que le trampoline ! Elle est partie vers le mur d'escalade. Le grimpeur : son abscisse vaut les deux tiers de 9 ; son ordonnée, −1 − 1. »

### Étape 3 — Le grimpeur (5e)

- **Énoncé** : Le grimpeur. Son abscisse : les deux tiers de 9. Son ordonnée : −1 − 1.
- **Réponse** : aller en **(6 ; −2)** et inspecter (témoin : Le grimpeur).
- **Indice** : Un tiers de 9, c'est 3 ; deux tiers, c'est 6. Et −1 − 1 = −2. Le point (6 ; −2).
- **Ce qu'on apprend** : « Elle a sauté par-dessus mon tapis ! Et le chat du gardien l'a suivie. Le gardien est au point (−6 ; −6). »
- **Question** : Combien vaut −4 − 3 ? → **−7** (Soustraire 3, c'est ajouter son opposé : −4 + (−3) = −7. On descend encore de 3 sur la droite graduée.)

### Étape 4 — Le chat du gardien (5e)

- **Énoncé** : Le gardien est au point (−6 ; −6). L'abscisse de son chat est l'opposé de −6, diminué de 1. Son ordonnée vaut les trois quarts de 8. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du gardien. Bon animal en **(5 ; 6)** ; leurres en (−5 ; 6), (5 ; −6).
- **Destinataire** : Le gardien, en (−6 ; −6).
- **Indice** : L'opposé de −6 est 6, et 6 − 1 = 5. Un quart de 8, c'est 2 ; trois quarts, c'est 6. Le point (5 ; 6).
- **Ce qu'on apprend** : « Chrono ! » Il était en (5 ; 6), au pied de la poutre. « Il fixe le coin des espaliers… Le voleur : abscisse, (−2) − 4 ; ordonnée, 3 − (−3). »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : (−2) − 4. Son ordonnée : 3 − (−3).
- **Réponse** : aller en **(−6 ; 6)** et inspecter (témoin : Le Kangourou Relatif).
- **Indice** : (−2) − 4 = −6. Soustraire −3, c'est ajouter 3 : 3 + 3 = 6. Le point (−6 ; 6).
- **Ce qu'on apprend** : Le Kangourou Relatif, le sifflet dans la poche ! « Je voulais siffler le départ de mes sauts. Un bond en avant, +3 ; un bond en arrière, −3 : je n'avance pas. Tiens, ton sifflet. »

### Manipulations

- 🏀 **Le panier de basket** (tirer au) : Combien de paniers dois-tu marquer, au moins ? → **15** (Les trois quarts de 20 : un quart, c'est 5 ; trois quarts, c'est 15.)
- 🔢 **Le tableau de score** (lire) : Combien de points ont les Bleus ? → **39** (12 × 2 = 24 et 5 × 3 = 15.) : De combien de points les Rouges mènent-ils ? → **6** (45 − 39.)
- 🧗 **Le mur d'escalade** (grimper sur) : À quelle hauteur s'arrête la voie jaune, en mètres ? → **6** (Un tiers de 9 m, c'est 3 m. Deux tiers : 6 m.)
- 🤸 **Le trampoline** (sauter sur) : À ce rythme, combien de sauts fait-il en 2 minutes ? → **60** (2 minutes, c'est 120 secondes : 4 fois 30 secondes.)
- 🤸 **La poutre** (traverser) : Combien de pas faut-il pour la traverser ? → **20** (5 m = 500 cm, et 500 ÷ 25 = 20.)
- 🧗 **La corde à grimper** (grimper à) : Combien de nœuds compte-t-elle ? → **8** (6 m = 600 cm, et 600 ÷ 75 = 8.)
- 🏃 **La course navette** (courir) : Quelle distance court-on pendant le test, en mètres ? → **600** (10 × 60.)
- 🏸 **Les volants perdus** (ramasser) : 5 objets à ramasser. Cinq volants de 5 g : 25 g de plumes, de quoi finir le match de badminton.
- 🐾 **Poursuite** (Dribble le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🎭 Le théâtre — « Le compas de la décoratrice »

Identifiant : `theatre` • pièce à retrouver : le compas à pointes sèches • 1 carreau = 2 m • origine au milieu de la salle

> Bienvenue au théâtre ! Un foyer, une salle aux fauteuils rouges, une scène et des coulisses pleines de secrets. L'origine du repère est au milieu de la salle, 1 carreau = 2 m, et les coordonnées vont de −7 à 7. Le compas à pointes sèches du Compas d'Or, qui servait à tracer les décors, a disparu de l'atelier. Interroge la troupe, et essaie tout : la trappe, le rideau, le monte-décor !

### Étape 1 — L'ouvreuse (3e)

- **Énoncé** : L'ouvreuse t'attend dans le foyer, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : L'ouvreuse).
- **Indice** : Abscisse 0, ordonnée −5 : tout droit en entrant.
- **Ce qu'on apprend** : « Le compas de la décoratrice a disparu ! Le régisseur a vu une ombre. Prends la fonction f : x ↦ 3x − 9. Son abscisse est l'image de 1 par f ; son ordonnée, l'image de 4. »

### Étape 2 — Le régisseur (3e)

- **Énoncé** : Le régisseur. Avec la fonction f : x ↦ 3x − 9, son abscisse est f(1) et son ordonnée est f(4).
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : Le régisseur).
- **Indice** : f(1) = 3 × 1 − 9 = −6 et f(4) = 3 × 4 − 9 = 3. Le point (−6 ; 3), dans la coulisse.
- **Ce qu'on apprend** : « Un oiseau qui répétait toutes mes consignes ! Il a traversé la scène. La costumière : avec g : x ↦ x² − 3, son abscisse est g(3) et son ordonnée g(−3). »

### Étape 3 — La costumière (3e)

- **Énoncé** : La costumière. Avec la fonction g : x ↦ x² − 3, son abscisse est g(3) et son ordonnée est g(−3).
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : La costumière).
- **Indice** : g(3) = 9 − 3 = 6. Et g(−3) = (−3)² − 3 = 9 − 3 = 6 aussi : deux nombres opposés ont le même carré. Le point (6 ; 6).
- **Ce qu'on apprend** : « Il m'a pris une plume de chapeau, puis il s'est envolé. Le chien du metteur en scène a bondi derrière lui ! Le metteur en scène est dans l'allée, au point (0 ; −2). »
- **Question** : Pour la fonction h : x ↦ 2x + 1, quel est l'antécédent de 7 ? → **3** (On cherche x tel que 2x + 1 = 7 : 2x = 6, donc x = 3. (15 est l'image de 7, pas son antécédent.))

### Étape 4 — Le chien du metteur en scène (3e)

- **Énoncé** : Le metteur en scène est au point (0 ; −2). Avec la fonction h : x ↦ −2x + 1, l'abscisse de son chien est h(3) et son ordonnée est h(−2). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du metteur en scène. Bon animal en **(−5 ; 5)** ; leurres en (5 ; 5), (−5 ; −3).
- **Destinataire** : Le metteur en scène, en (0 ; −2).
- **Indice** : h(3) = −2 × 3 + 1 = −5. Et h(−2) = −2 × (−2) + 1 = 4 + 1 = 5. Le point (−5 ; 5), dans la coulisse.
- **Ce qu'on apprend** : « Cabot ! » Il était en (−5 ; 5). « Il grogne vers l'arrière-scène… Le voleur : avec k : x ↦ 2x + 1, son abscisse est l'antécédent de 1, et son ordonnée l'image de 2,5. »

### Étape 5 — Le voleur (3e)

- **Énoncé** : Le voleur. Avec la fonction k : x ↦ 2x + 1, son abscisse est l'antécédent de 1, et son ordonnée est l'image de 2,5.
- **Réponse** : aller en **(0 ; 6)** et inspecter (témoin : Le Perroquet Image).
- **Indice** : Antécédent de 1 : 2x + 1 = 1, donc x = 0. Image de 2,5 : 2 × 2,5 + 1 = 6. Le point (0 ; 6).
- **Ce qu'on apprend** : Le Perroquet Image, caché derrière les décors ! « Image, image ! Antécédent, antécédent ! Je répète tout, mais je mélange les deux. Coco voulait tracer des ronds. Tiens, ton compas. »

### Manipulations

- 💺 **Les fauteuils** (compter) : Combien de fauteuils compte la rangée 8 ? → **24** (De la rangée 1 à la rangée 8, on ajoute 7 fois 2 fauteuils : 10 + 14.) : Combien de fauteuils y a-t-il en tout dans les 8 premières rangées ? → **136** (Associe les rangées deux à deux : 10 + 24, 12 + 22… Cela fait 4 fois 34.)
- 🎟️ **La billetterie** (demander à) : Quelle est l'image de 150 par f, c'est-à-dire la recette pour 150 places, en euros ? → **1800** (f(150) = 12 × 150.) : Quel est l'antécédent de 2 400 par f, c'est-à-dire le nombre de places à vendre pour une recette de 2 400 € ? → **200** (On cherche x tel que 12x = 2 400 : x = 2 400 ÷ 12.)
- 🔦 **Le projecteur** (allumer) : Quel est le diamètre du disque de lumière sur la scène, en mètres ? → **6** (C'est une situation de Thalès : 12 m, c'est 4 fois 3 m, donc le diamètre est 4 fois plus grand.)
- 🎹 **Le piano de la fosse** (jouer du) : Écris cette fraction sous forme irréductible : 9 sur combien ? → **22** (36 et 88 sont tous les deux divisibles par 4 : 36 ÷ 4 = 9 et 88 ÷ 4 = 22.)
- 🎭 **Le rideau** (tirer la corde du) : Combien de minutes s'écoulent entre le lever et le baisser du rideau ? → **135** (3 × 35 = 105 et 2 × 15 = 30.)
- 🕳️ **La trappe de la scène** (descendre par) : La première trappe est au point (−2 ; 3,5). Quelle est l'abscisse de la seconde ? → **2** (Par rapport à l'axe des ordonnées, l'abscisse devient son opposé et l'ordonnée ne change pas.)
- 🎩 **Le chapeau des rôles** (tirer un papier dans) : Quelle est la probabilité de tirer « pirate », en pourcentage ? → **40** (2 chances sur 5 : 2/5 = 4/10 = 40/100.)
- 🧗 **Le monte-décor** (monter sur) : Le décor du château pèse 120 kg. C'est comme si le machiniste en soulevait combien, en kilogrammes ? → **30** (120 ÷ 4.)
- 🎭 **Les masques** (ramasser) : 5 objets à ramasser. Cinq masques retrouvés : deux qui rient, trois qui pleurent. Probabilité d'en tirer un qui rit : 2 sur 5.
- 🐾 **Poursuite** (Tirade le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🍽️ Le restaurant — « Le verre doseur de la cheffe »

Identifiant : `restaurant` • pièce à retrouver : le verre doseur • 1 carreau = 1,5 m • origine dans le coin du bâtiment

> Bienvenue au restaurant ! Une salle aux nappes blanches, une cuisine qui fume, une chambre froide. L'origine du repère est dans le coin du bâtiment, et 1 carreau = 1,5 m. Le verre doseur du Compas d'Or, gradué au millilitre, a disparu de la cuisine. Interroge l'équipe, et essaie tout : le chariot de desserts, le four à pizza, les fourneaux !

### Étape 1 — La cheffe (5e)

- **Énoncé** : La cheffe t'attend à l'entrée de la salle, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La cheffe).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Mon verre doseur a disparu ! Le serveur a vu passer quelqu'un. Son abscisse vaut 1/2 + 5/2 ; son ordonnée, les 7/4 de 4. »

### Étape 2 — Le serveur (5e)

- **Énoncé** : Le serveur. Son abscisse : 1/2 + 5/2. Son ordonnée : les 7/4 de 4.
- **Réponse** : aller en **(3 ; 7)** et inspecter (témoin : Le serveur).
- **Indice** : Même dénominateur : 1/2 + 5/2 = 6/2 = 3. Un quart de 4, c'est 1 ; sept quarts, c'est 7. Le point (3 ; 7).
- **Ce qu'on apprend** : « Un animal masqué, qui lavait tout ce qu'il touchait ! Il a filé en cuisine. Le pâtissier : son abscisse vaut 7/3 + 17/3 ; son ordonnée, les 2/5 de 30. »

### Étape 3 — Le pâtissier (5e)

- **Énoncé** : Le pâtissier. Son abscisse : 7/3 + 17/3. Son ordonnée : les 2/5 de 30.
- **Réponse** : aller en **(8 ; 12)** et inspecter (témoin : Le pâtissier).
- **Indice** : 7/3 + 17/3 = 24/3 = 8. Un cinquième de 30, c'est 6 ; deux cinquièmes, c'est 12. Le point (8 ; 12).
- **Ce qu'on apprend** : « Il a trempé mes macarons dans l'eau ! Puis il est reparti en salle, et le chat de la sommelière l'a suivi. Elle est au point (12 ; 4). »
- **Question** : Combien vaut 1/4 + 1/2 ? → **3/4** (On met au même dénominateur : 1/2 = 2/4, donc 1/4 + 2/4 = 3/4. On n'additionne jamais les dénominateurs !)

### Étape 4 — Le chat de la sommelière (5e)

- **Énoncé** : La sommelière est au point (12 ; 4). L'abscisse de son chat vaut les 3/2 de 4 ; son ordonnée, 1/3 + 2/3 + 5. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de la sommelière. Bon animal en **(6 ; 6)** ; leurres en (6 ; 5), (8 ; 6).
- **Destinataire** : La sommelière, en (12 ; 4).
- **Indice** : La moitié de 4, c'est 2 ; trois moitiés, c'est 6. Et 1/3 + 2/3 = 1, donc 1 + 5 = 6. Le point (6 ; 6).
- **Ce qu'on apprend** : « Bouchon ! » Il était en (6 ; 6), entre deux tables. « Il frissonne en regardant la chambre froide… Le voleur : abscisse, 26/2 ; ordonnée, 39/3. »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur se cache dans la chambre froide. Son abscisse : 26/2. Son ordonnée : 39/3.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : Le Raton Fraction).
- **Indice** : 26 ÷ 2 = 13 et 39 ÷ 3 = 13. Le point (13 ; 13).
- **Ce qu'on apprend** : Le Raton Fraction, qui grelotte entre deux caisses ! « Je v-voulais doser l'eau de mon b-bain : trois quarts de chaude, un quart de f-froide. Tiens, ton v-verre. »

### Manipulations

- 📃 **L'addition** (calculer) : Quel est le montant du pourboire, en centimes ? → **640** (10 %, c'est le dixième : 64 € ÷ 10 = 6,40 €.) : Combien la table paie-t-elle en tout, en centimes ? → **7040** (64 € + 6,40 € = 70,40 €.)
- 🍰 **Le chariot de desserts** (pousser) : Combien de parts restera-t-il ? → **2** (Le quart de 12 parts, c'est 3 parts. 12 − 7 − 3.)
- 🛎️ **Le passe-plat** (sonner au) : Quel est le prix des quatre menus, en euros ? → **58** (4 × 14 = 56, et 4 × 0,50 = 2.)
- 🍳 **Les fourneaux** (allumer) : Combien de grammes de riz faut-il ? → **750** (Pour 2 personnes : 150 g. Pour 10 personnes : 5 fois plus.)
- 🍕 **Le four à pizza** (enfourner dans) : Combien de parts faut-il lui servir ? → **6** (Un quart de 8 parts, c'est 2 parts. Trois quarts : 6 parts.)
- 💦 **La plonge** (faire la vaisselle à) : Combien de paniers faut-il passer ? → **8** (120 ÷ 15 : 15 × 8 = 120.)
- ⏳ **Le sablier** (retourner) : À combien de minutes après 13 h l'œuf sera-t-il prêt ? → **3** (De 12 h 53 à 13 h : 7 minutes. Il en reste 3.)
- 🌡️ **Le thermomètre de la chambre froide** (lire) : Quel est l'écart de température entre la cuisine et la chambre froide, en degrés ? → **39** (21 − (−18) = 21 + 18.)
- 🥄 **Les petites cuillères** (ramasser) : 5 objets à ramasser. Cinq petites cuillères de 5 mL : de quoi doser 25 mL de vanille pour la crème.
- 🐾 **Poursuite** (Mirliton le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ☠️ Le bateau pirate — « Le compas de marine »

Identifiant : `pirate` • pièce à retrouver : le compas de marine • 1 carreau = 2 m • origine au milieu du pont

> Bienvenue à bord du bateau pirate ! Un pont de bois, deux mâts, la mer tout autour : pas question de passer par-dessus bord, sauf par la planche. L'origine du repère est au milieu du pont, 1 carreau = 2 m. Le compas de marine du Compas d'Or, qui servait à tracer les routes sur la carte, a disparu de la cabine. Interroge l'équipage, et essaie tout : la vigie, le cabestan, le canon !

### Étape 1 — Le capitaine (4e)

- **Énoncé** : Le capitaine t'attend sur la dunette, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le capitaine).
- **Indice** : Abscisse 0, ordonnée −5 : à l'arrière du navire.
- **Ce qu'on apprend** : « Mille sabords ! Mon compas a disparu ! Le maître canonnier a vu une ombre. Son abscisse : l'opposé de la racine carrée de 4. Son ordonnée : 2² − 5. »

### Étape 2 — Le maître canonnier (4e)

- **Énoncé** : Le maître canonnier. Son abscisse : l'opposé de √4. Son ordonnée : 2² − 5.
- **Réponse** : aller en **(−2 ; −1)** et inspecter (témoin : Le maître canonnier).
- **Indice** : √4 = 2, dont l'opposé est −2. Et 2² − 5 = 4 − 5 = −1. Le point (−2 ; −1).
- **Ce qu'on apprend** : « Une bestiole qui marchait de travers, en claquant des pinces ! Elle a filé vers l'avant. La vigie est descendue de son mât : son abscisse est la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8, divisée par 5 ; son ordonnée, √9. »

### Étape 3 — La vigie (4e)

- **Énoncé** : La vigie. Son abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8, divisée par 5. Son ordonnée : √9.
- **Réponse** : aller en **(2 ; 3)** et inspecter (témoin : La vigie).
- **Indice** : 6² + 8² = 36 + 64 = 100 = 10² : l'hypoténuse mesure 10, et 10 ÷ 5 = 2. √9 = 3. Le point (2 ; 3).
- **Ce qu'on apprend** : « Je l'ai vue d'en haut : elle a pincé la queue du chat du coq, qui a détalé ! Le coq — le cuisinier du bord — est au point (−2 ; −4). »
- **Question** : Un triangle a des côtés de 5 cm, 12 cm et 13 cm. Est-il rectangle ? → **Oui, car 5² + 12² = 13²** (25 + 144 = 169, et 13² = 169 : d'après la réciproque du théorème de Pythagore, le triangle est rectangle.)

### Étape 4 — Le chat du coq (4e)

- **Énoncé** : Le coq est au point (−2 ; −4). L'abscisse de son chat vaut 10⁰ ; son ordonnée, 2³ − 3. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du coq. Bon animal en **(1 ; 5)** ; leurres en (0 ; 5), (1 ; 3).
- **Destinataire** : Le coq, en (−2 ; −4).
- **Indice** : Tout nombre non nul à la puissance 0 vaut 1 : 10⁰ = 1. Et 2³ − 3 = 8 − 3 = 5. Le point (1 ; 5), à la proue.
- **Ce qu'on apprend** : « Biscuit ! » Il était en (1 ; 5), près du mât de misaine. « Il crache vers la pointe du navire… Le voleur : abscisse, 5 − √25 ; ordonnée, √36. »

### Étape 5 — Le voleur (4e)

- **Énoncé** : Le voleur. Son abscisse : 5 − √25. Son ordonnée : √36.
- **Réponse** : aller en **(0 ; 6)** et inspecter (témoin : Le Crabe Hypoténuse).
- **Indice** : √25 = 5, donc 5 − 5 = 0. Et √36 = 6. Le point (0 ; 6), tout à l'avant.
- **Ce qu'on apprend** : Le Crabe Hypoténuse, le compas entre les pinces ! « Clac, clac… Je marche toujours de côté : je voulais mesurer la diagonale, pour changer. Tiens, ton compas. »

### Manipulations

- 🔭 **La vigie** (grimper à) : Quelle est la longueur du hauban, en mètres ? → **13** (Le mât, le pont et le hauban forment un triangle rectangle : 12² + 5² = 144 + 25 = 169 = 13².)
- ⚓ **Le cabestan** (pousser) : Combien de tours faut-il pour la remonter ? → **12** (18 ÷ 1,5 : c'est 180 ÷ 15.)
- 🦈 **La planche** (s'avancer sur) : Combien de secondes mets-tu pour arriver au bout ? → **6** (3 ÷ 0,5 : il faut 2 secondes par mètre.)
- 💥 **Le canon de tribord** (charger) : un réglage à choisir, différent à chaque essai. Aujourd'hui, la poudre est ordinaire : chaque mesure donne 40 m de portée. Le rocher est à 200 m. Combien de mesures ? → **5 mesures** Aujourd'hui, la poudre est bien sèche : chaque mesure donne 50 m de portée. Le rocher est à 200 m. Combien de mesures ? → **4 mesures** Aujourd'hui, la poudre est humide : chaque mesure donne 25 m de portée. Le rocher est à 200 m. Combien de mesures ? → **8 mesures** Aujourd'hui, la poudre est ordinaire : chaque mesure donne 40 m de portée. Le rocher est à 200 m. Combien de mesures ? → **5 mesures**
- ☸️ **La barre** (tourner) : Tourne de 50° dans le sens direct, puis de 20° dans le sens indirect. Sur quelle graduation est l'aiguille ? → **30** (Sens direct : on ajoute. Sens indirect : on retire. 50 − 20.) : Puis encore un angle droit dans le sens direct : sur quelle graduation s'arrête-t-elle ? → **120** (30 + 90.)
- 💰 **Le coffre du butin** (partager) : Combien de pièces chaque pirate reçoit-il ? → **28** (12 × 28 = 336, et 12 × 29 = 348 : trop.) : Combien de pièces reste-t-il pour le perroquet ? → **11** (347 − 336.)
- 🗺️ **La carte au trésor** (étudier) : Combien de lieues le perroquet parcourt-il, à vol d'oiseau ? → **5** (Les deux trajets forment un angle droit : 3² + 4² = 9 + 16 = 25 = 5².) : Sur une autre carte : 8 lieues, puis 15 lieues à angle droit. Et à vol d'oiseau ? → **17** (8² + 15² = 64 + 225 = 289, et 289 = 17².)
- 🔔 **La cloche du bord** (piquer) : Combien de coups pique-t-on à la fin du quart ? → **8** (4 heures, c'est 8 demi-heures.)
- 💰 **Les doublons** (ramasser) : 5 objets à ramasser. Cinq doublons de 27 g : 135 g d'or. Avec les 347 du coffre, le butin compte 352 pièces : 29 chacun, et 4 pour le perroquet.
- 🐾 **Poursuite** (Mousse le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏊 Le sous-marin — « Le profondimètre »

Identifiant : `sousmarin` • pièce à retrouver : l'aiguille des profondeurs • 1 carreau = 3 m • origine au milieu du poste de commandement

> Bienvenue à bord du sous-marin ! Un long tube d'acier : le sas à l'avant, le poste de commandement, le carré, les machines à l'arrière. L'origine du repère est au milieu du poste de commandement, 1 carreau = 3 m. Ici, on compte les profondeurs en nombres négatifs. L'aiguille des profondeurs du Compas d'Or a disparu du tableau de bord. Interroge l'équipage, et essaie tout : le périscope, le sas, la barre de plongée !

### Étape 1 — La commandante (5e)

- **Énoncé** : La commandante t'attend au poste de commandement, au point (1 ; −1).
- **Réponse** : aller en **(1 ; −1)** et inspecter (témoin : La commandante).
- **Indice** : Abscisse 1, ordonnée −1 : un pas vers les abscisses positives, un pas vers les ordonnées négatives.
- **Ce qu'on apprend** : « L'aiguille des profondeurs a disparu : nous naviguons à l'aveugle ! Le sonariste a entendu un drôle de bruit. Son abscisse vaut (−3) + (−1) ; son ordonnée, 5 − 7. »

### Étape 2 — Le sonariste (5e)

- **Énoncé** : Le sonariste. Son abscisse : (−3) + (−1). Son ordonnée : 5 − 7.
- **Réponse** : aller en **(−4 ; −2)** et inspecter (témoin : Le sonariste).
- **Indice** : (−3) + (−1) = −4. Et 5 − 7 = −2 : on retire plus que ce qu'on a. Le point (−4 ; −2), à l'avant.
- **Ce qu'on apprend** : « Flop, flop, flop : huit bras qui se déplaçaient le long de la coque ! Ça allait vers l'arrière. La mécanicienne : son abscisse vaut −2 − (−7) ; son ordonnée, −3 + 4. »

### Étape 3 — La mécanicienne (5e)

- **Énoncé** : La mécanicienne. Son abscisse : −2 − (−7). Son ordonnée : −3 + 4.
- **Réponse** : aller en **(5 ; 1)** et inspecter (témoin : La mécanicienne).
- **Indice** : Soustraire −7, c'est ajouter 7 : −2 + 7 = 5. Et −3 + 4 = 1. Le point (5 ; 1), dans la salle des machines.
- **Ce qu'on apprend** : « Il a collé une ventouse sur mon tableau de bord ! Puis il est reparti vers l'avant, et le chat du cuisinier l'a suivi. Le cuisinier est au point (−2 ; 1). »
- **Question** : Un plongeur est à −12 m. Il descend encore de 9 m. À quelle profondeur est-il ? → **−21 m** (Descendre de 9 m, c'est ajouter −9 : −12 + (−9) = −21. Il est à 21 m sous la surface.)

### Étape 4 — Le chat du cuisinier (5e)

- **Énoncé** : Le cuisinier est au point (−2 ; 1). L'abscisse de son chat est l'opposé de −2, augmenté de 1. Son ordonnée vaut 1 − 3. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du cuisinier. Bon animal en **(3 ; −2)** ; leurres en (−3 ; −2), (3 ; 0).
- **Destinataire** : Le cuisinier, en (−2 ; 1).
- **Indice** : L'opposé de −2 est 2, et 2 + 1 = 3. Puis 1 − 3 = −2. Le point (3 ; −2), dans le carré.
- **Ce qu'on apprend** : « Sardine ! » Il était en (3 ; −2), dans le carré. « Il feule vers le sas… Le voleur : abscisse, −10 + 4 ; ordonnée, −5 − (−5). »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : −10 + 4. Son ordonnée : −5 − (−5).
- **Réponse** : aller en **(−6 ; 0)** et inspecter (témoin : Le Poulpe Négatif).
- **Indice** : −10 + 4 = −6. Soustraire −5, c'est ajouter 5 : −5 + 5 = 0. Le point (−6 ; 0), tout à l'avant.
- **Ce qu'on apprend** : Le Poulpe Négatif, une ventouse collée à la coque ! « Blub… Chez moi, tout est négatif : −200 m, −1 °C. Je voulais savoir si zéro existait vraiment. Tiens, ton aiguille. »

### Manipulations

- 🔭 **Le périscope** (hisser) : À combien de mètres sous la surface se trouve encore sa lentille ? → **3** (−14 + 11 = −3 : elle est encore 3 m sous l'eau. Il faut remonter un peu !)
- 📡 **Le sonar** (écouter) : À quelle distance se trouve le rocher, en mètres ? → **3000** (En 4 s, le son parcourt 6 000 m… mais c'est un aller et un retour.)
- 🎚️ **La barre de plongée** (manœuvrer) : un réglage à choisir, différent à chaque essai. Profondeur actuelle : −40 m. Ordre de la commandante : atteindre −100 m. Chaque cran fait descendre de 15 m. Combien de crans ? → **4 crans** Profondeur actuelle : −20 m. Ordre de la commandante : atteindre −110 m. Chaque cran fait descendre de 30 m. Combien de crans ? → **3 crans** Profondeur actuelle : −150 m. Ordre de la commandante : atteindre −60 m. Chaque cran fait remonter de 18 m. Combien de crans ? → **5 crans** Profondeur actuelle : −75 m. Ordre de la commandante : atteindre −15 m. Chaque cran fait remonter de 12 m. Combien de crans ? → **5 crans**
- 🏊 **Le sas de plongée** (sortir par) : Quelle est la pression, en bars, à 60 m de profondeur ? → **7** (60 m, c'est 6 fois 10 m : 6 bars de plus que le bar de la surface.)
- 🛏️ **Les couchettes** (s'allonger sur) : Combien de couchettes suffisent ? → **12** (La moitié de 24.)
- ⚙️ **Le moteur** (lancer) : À quelle distance se trouve la base, en kilomètres ? → **70** (3 h : 60 km. Une demi-heure : 10 km.)
- 🐟 **Le hublot** (regarder par) : Combien de sardines restent devant le hublot ? → **160** (Un tiers de 240, c'est 80. Il en reste les deux tiers.)
- 🔦 **Les lampes frontales** (ramasser) : 5 objets à ramasser. Cinq lampes de 8 heures d'autonomie : 40 heures de lumière pour les plongeurs.
- 🐾 **Poursuite** (Bulle le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🐠 L'aquarium — « La sonde des profondeurs »

Identifiant : `aquarium` • pièce à retrouver : le fil de sonde • 1 carreau = 3 m • origine au milieu du hall

> Bienvenue à l'aquarium ! Des requins dans un cylindre de verre, un tunnel sous le grand bassin, une banquise à manchots. L'origine du repère est au milieu du hall, 1 carreau = 3 m, et les coordonnées vont de −7 à 7. Le fil de sonde du Compas d'Or, qui servait à mesurer la profondeur des bassins, a disparu. Interroge les soigneurs, et essaie tout : le scaphandre, le toboggan de glace, le repas des requins !

### Étape 1 — La soigneuse (3e)

- **Énoncé** : La soigneuse t'attend dans le hall, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La soigneuse).
- **Indice** : Abscisse 0, ordonnée −5 : tout droit en entrant.
- **Ce qu'on apprend** : « Le fil de sonde a disparu ! Le plongeur a vu quelque chose derrière la vitre. Son abscisse est la solution de l'équation 2x + 10 = 0 ; son ordonnée, celle de 3x − 6 = 0. »

### Étape 2 — Le plongeur (3e)

- **Énoncé** : Le plongeur. Son abscisse : la solution de l'équation 2x + 10 = 0. Son ordonnée : la solution de 3x − 6 = 0.
- **Réponse** : aller en **(−5 ; 2)** et inspecter (témoin : Le plongeur).
- **Indice** : 2x + 10 = 0 donne 2x = −10, donc x = −5. 3x − 6 = 0 donne 3x = 6, donc x = 2. Le point (−5 ; 2).
- **Ce qu'on apprend** : « Une bête ronde, toute gonflée, pleine de piquants ! Elle a filé vers les méduses. La biologiste : son abscisse est la solution de 4x − 3 = 2x + 9 ; son ordonnée, celle de x ÷ 2 = −1. »

### Étape 3 — La biologiste (3e)

- **Énoncé** : La biologiste. Son abscisse : la solution de l'équation 4x − 3 = 2x + 9. Son ordonnée : la solution de x ÷ 2 = −1.
- **Réponse** : aller en **(6 ; −2)** et inspecter (témoin : La biologiste).
- **Indice** : 4x − 3 = 2x + 9 : on retire 2x de chaque côté, 2x − 3 = 9, puis 2x = 12, x = 6. Et x ÷ 2 = −1 donne x = −2. Le point (6 ; −2).
- **Ce qu'on apprend** : « Il s'est dégonflé d'un coup en me voyant ! Le chien du gardien a aboyé. Le gardien est au point (−6 ; −5). »
- **Question** : Quelle est la solution de l'équation 5x + 2 = 3x − 8 ? → **x = −5** (On retire 3x de chaque côté : 2x + 2 = −8. On retire 2 : 2x = −10. Donc x = −5.)

### Étape 4 — Le chien du gardien (3e)

- **Énoncé** : Le gardien est au point (−6 ; −5). L'abscisse de son chien est la solution de l'équation 2x − 7 = 5. Son ordonnée est la solution de 2(x − 1) = 6. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du gardien. Bon animal en **(6 ; 4)** ; leurres en (−6 ; 4), (6 ; −4).
- **Destinataire** : Le gardien, en (−6 ; −5).
- **Indice** : 2x − 7 = 5 donne 2x = 12, x = 6. Et 2(x − 1) = 6 donne x − 1 = 3, x = 4. Le point (6 ; 4), au bout du tunnel.
- **Ce qu'on apprend** : « Mérou ! » Il était en (6 ; 4). « Il regarde dans le tunnel… Le voleur : abscisse, la solution de 7x = 0 ; ordonnée, la solution de 3x − 15 = 0. »

### Étape 5 — Le voleur (3e)

- **Énoncé** : Le voleur. Son abscisse : la solution de l'équation 7x = 0. Son ordonnée : la solution de 3x − 15 = 0.
- **Réponse** : aller en **(0 ; 5)** et inspecter (témoin : Le Poisson-Globe Inconnu).
- **Indice** : 7x = 0 n'a qu'une solution : x = 0. Et 3x − 15 = 0 donne 3x = 15, x = 5. Le point (0 ; 5), au milieu du tunnel de verre.
- **Ce qu'on apprend** : Le Poisson-Globe Inconnu, coincé dans le tunnel ! « Pfff… Je cherchais x. On me demande toujours de le trouver, alors je l'ai cherché partout, jusqu'au fond du bassin. Tiens, ton fil. »

### Manipulations

- 🦈 **Le repas des requins** (donner) : Combien de kilogrammes de poisson lui faut-il aujourd'hui ? → **3** (1 % de 150 kg, c'est 1,5 kg. 2 %, c'est le double.)
- 🏊 **Le scaphandre** (plonger avec) : Combien d'heures peut-il rester sous l'eau ? → **2** (2 400 ÷ 20 = 120 minutes.)
- 🐧 **Le toboggan de glace** (glisser sur) : Quelle est cette vitesse, en mètres par seconde ? → **10** (36 km en 1 h, c'est 36 000 m en 3 600 s.)
- 🐙 **Les méduses** (éclairer) : Combien de grammes de matière autre que l'eau contient-elle ? → **100** (Il reste 5 % : 5 % de 2 000 g.)
- ⭐ **Le bassin tactile** (plonger la main dans) : Quelle est la probabilité de toucher une étoile de mer, en pourcentage ? → **60** (12 chances sur 20 : 12/20 = 6/10 = 60/100.)
- 🐋 **La maquette de la baleine** (examiner) : Par combien faut-il multiplier l'aire de la peau de la maquette pour obtenir celle de la vraie baleine ? → **100** (Quand les longueurs sont multipliées par k, les aires le sont par k² : 10².) : Et par combien faut-il multiplier le volume de la maquette ? → **1000** (Les volumes sont multipliés par k³ : 10³.)
- 💦 **La pompe de filtration** (lancer) : Quel est le volume du grand bassin, en mètres cubes ? → **504** (30 × 8,4 = 252, et 252 × 2 = 504.) : En combien d'heures toute l'eau est-elle filtrée une fois ? → **4** (504 ÷ 126 : 126 × 4 = 504.)
- 🌊 **La borne des abysses** (lire) : Combien de kilomètres cela fait-il ? → **11** (1,1 × 10⁴ = 11 000 m, et 1 km = 1 000 m.) : La lumière du soleil ne descend pas plus bas que 10³ m. Combien de kilomètres de nuit complète reste-t-il jusqu'au fond ? → **10** (10³ m = 1 km. Et 11 − 1 = 10.)
- 🐚 **Les coquillages** (ramasser) : 5 objets à ramasser. Cinq coquillages pour le bassin tactile : avec eux, 25 choses à toucher, et la probabilité de tomber sur une étoile passe à 12 sur 25, soit 48 %.
- 🐾 **Poursuite** (Bigorneau le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🔬 Le laboratoire — « La loupe du laboratoire »

Identifiant : `labo` • pièce à retrouver : la loupe graduée • 1 carreau = 2 m • origine au milieu du laboratoire

> Bienvenue au laboratoire ! Des paillasses, une soufflerie, une salle blanche, une machine à éclairs. L'origine du repère est au milieu du laboratoire, 1 carreau = 2 m, et les coordonnées vont de −7 à 7. La loupe graduée du Compas d'Or, qui mesurait les plus petits détails, a disparu. Interroge les chercheurs, et essaie tout : la soufflerie, le microscope, la centrifugeuse !

### Étape 1 — La directrice du laboratoire (4e)

- **Énoncé** : La directrice du laboratoire t'attend à l'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La directrice du laboratoire).
- **Indice** : Abscisse 0, ordonnée −5 : tout droit en entrant.
- **Ce qu'on apprend** : « La loupe graduée a disparu ! Le chimiste a vu passer une petite forme blanche. Son abscisse vaut 10⁻¹ × (−40) ; son ordonnée, 10² × 0,03. »

### Étape 2 — Le chimiste (4e)

- **Énoncé** : Le chimiste. Son abscisse : 10⁻¹ × (−40). Son ordonnée : 10² × 0,03.
- **Réponse** : aller en **(−4 ; 3)** et inspecter (témoin : Le chimiste).
- **Indice** : 10⁻¹ = 0,1 : 0,1 × (−40) = −4. Et 10² = 100 : 100 × 0,03 = 3. Le point (−4 ; 3).
- **Ce qu'on apprend** : « Une souris en blouse, je te jure ! Elle a trotté vers le banc laser. La physicienne : son abscisse vaut 5 × 10⁰ ; son ordonnée, −10³ ÷ 500. »

### Étape 3 — La physicienne (4e)

- **Énoncé** : La physicienne. Son abscisse : 5 × 10⁰. Son ordonnée : −10³ ÷ 500.
- **Réponse** : aller en **(5 ; −2)** et inspecter (témoin : La physicienne).
- **Indice** : 10⁰ = 1, donc 5 × 1 = 5. Et 10³ = 1 000 : −1 000 ÷ 500 = −2. Le point (5 ; −2).
- **Ce qu'on apprend** : « Elle a grimpé sur mon laser, puis elle a détalé. Le chat de la laborantine l'a prise en chasse ! La laborantine est au point (−5 ; −3). »
- **Question** : Quelle est l'écriture scientifique de 0,0042 ? → **4,2 × 10⁻³** (On déplace la virgule de 3 rangs vers la droite pour obtenir 4,2 (un seul chiffre non nul avant la virgule) : 0,0042 = 4,2 × 10⁻³.)

### Étape 4 — Le chat de la laborantine (4e)

- **Énoncé** : La laborantine est au point (−5 ; −3). L'abscisse de son chat vaut 2,5 × 10⁻¹ × 16 ; son ordonnée, 6 × 10⁻¹ × 10. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de la laborantine. Bon animal en **(4 ; 6)** ; leurres en (−4 ; 6), (6 ; 4).
- **Destinataire** : La laborantine, en (−5 ; −3).
- **Indice** : 2,5 × 10⁻¹ = 0,25, le quart : le quart de 16 est 4. Et 6 × 10⁻¹ = 0,6 : 0,6 × 10 = 6. Le point (4 ; 6), dans la salle blanche.
- **Ce qu'on apprend** : « Proton ! » Il était en (4 ; 6), dans la salle blanche. « Il renifle une feuille blanche, épinglée au point (0 ; 3)… Elle sent le citron ! »

### Étape 5 — La feuille blanche (4e)

- **Énoncé** : Une feuille blanche est épinglée au point (0 ; 3). Elle sent le citron : c'est de l'encre invisible ! La lampe du laboratoire la fait apparaître : elle est posée au point (3 ; −4). Ramasse-la, relis la feuille, puis va au point que donnent les deux calculs.
- **Message codé** (encre invisible, à lire en (0 ; 3), papier en (3 ; −4)) : Abscisse : 3 − 2 × 3 / Ordonnée : −1 + (−3) × (−2) → Abscisse : 3 − 2 × 3 / Ordonnée : −1 + (−3) × (−2)
- **Réponse** : aller en **(−3 ; 5)** et inspecter.
- **Indice** : Avec la lampe dans ta sacoche, la feuille se lit. Dans chaque calcul, fais d'abord la multiplication, même si elle est écrite à la fin. Attention aux signes : le produit de deux nombres négatifs est positif.
- **Ce qu'on apprend** : 3 − 2 × 3 = 3 − 6 = −3, et −1 + (−3) × (−2) = −1 + 6 = 5 : le point (−3 ; 5). Des miettes de fromage… et une dernière ligne apparaît sous la lampe : « La suite : abscisse, la valeur de 2x + 7 pour x = −2 ; ordonnée, le nombre x tel que 2x + 9 = 3. »
- **Question** : Combien vaut 4 − 2 × (−3) ? → **10** (La multiplication d'abord : 2 × (−3) = −6. Puis 4 − (−6) = 4 + 6 = 10.)

### Étape 6 — La dernière ligne (4e)

- **Énoncé** : La dernière ligne de la feuille. Abscisse : la valeur de 2x + 7 pour x = −2. Ordonnée : le nombre x tel que 2x + 9 = 3.
- **Réponse** : aller en **(3 ; −3)** et inspecter.
- **Indice** : Pour l'abscisse, remplace x par −2 : 2 × (−2) + 7. Pour l'ordonnée, enlève 9 des deux côtés, puis divise par 2.
- **Ce qu'on apprend** : 2 × (−2) + 7 = −4 + 7 = 3. Et 2x + 9 = 3 donne 2x = −6, donc x = −3 : le point (3 ; −3). Des miettes de fromage, et une étiquette grignotée : « Le voleur : abscisse, −6 × 10⁰ ; ordonnée, 6 × 10⁵ ÷ 10⁵. »
- **Question** : Quelle est la solution de l'équation 3x + 5 = −4 ? → **−3** (3x = −4 − 5 = −9, donc x = −9 ÷ 3 = −3. On vérifie : 3 × (−3) + 5 = −4.)

### Étape 7 — Le voleur (4e)

- **Énoncé** : Le voleur. Son abscisse : −6 × 10⁰. Son ordonnée : 6 × 10⁵ ÷ 10⁵.
- **Réponse** : aller en **(−6 ; 6)** et inspecter (témoin : La Souris Puissance).
- **Indice** : 10⁰ = 1 : −6 × 1 = −6. Et 10⁵ ÷ 10⁵ = 1 : il reste 6. Le point (−6 ; 6).
- **Ce qu'on apprend** : La Souris Puissance, la loupe sur l'épaule ! « Couic… Vue à la loupe, je mesure 10 fois plus. Avec dix loupes, 10¹⁰ fois ? Non ? Dommage. Tiens, ta loupe. »

### Manipulations

- 🔬 **Le microscope** (regarder dans) : Quelle longueur semble-t-elle avoir dans l'oculaire, en millimètres ? → **8** (0,02 × 400 : c'est 2 × 4.)
- ⚗️ **Les éprouvettes** (doser avec) : casse-tête (obtenir 3 mL avec l'éprouvette de 5 mL et l'éprouvette de 4 mL)
- 🌀 **La centrifugeuse** (lancer) : Combien de tours fait-elle chaque seconde ? → **100** (6 000 ÷ 60.)
- ❄️ **Le congélateur à échantillons** (ouvrir) : De combien de degrés sa température baisse-t-elle ? → **100** (20 − (−80) = 20 + 80.)
- 💻 **L'ordinateur** (lire) : Combien de bactéries y aura-t-il dans 20 minutes ? (Écris le nombre en entier.) → **640000** (3,2 × 10⁵ = 320 000, et le double de 320 000…) : En écriture scientifique, ce nombre s'écrit 6,4 × 10ⁿ. Combien vaut n ? → **5** (640 000 = 6,4 × 100 000.)
- 🔴 **Le banc laser** (allumer) : Quel angle forment le rayon qui arrive et le rayon qui repart ? → **60** (30° d'un côté de la perpendiculaire, 30° de l'autre.) : Et quel angle le rayon qui arrive fait-il avec le miroir lui-même ? → **60** (La perpendiculaire fait 90° avec le miroir : 90 − 30.)
- ⚡ **La machine à éclairs** (poser la main sur) : En écriture scientifique, 200 000 s'écrit 2 × 10ⁿ. Combien vaut n ? → **5** (200 000 = 2 × 100 000, et 100 000 = 10⁵.)
- 🌬️ **La soufflerie** (entrer dans) : Quelle est cette vitesse, en mètres par seconde ? → **50** (180 km en 1 h, c'est 180 000 m en 3 600 s. Ou bien : 180 ÷ 3,6.)
- 👓 **Les lunettes de protection** (ramasser) : 5 objets à ramasser. Cinq paires de lunettes rangées : au laboratoire, on protège ses yeux avant toute expérience.
- 🐾 **Poursuite** (Pipette le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🚇 Le Métro — « Le fantôme du Métro »

Identifiant : `metro` • pièce à retrouver : la goupille • 1 carreau = 5 m • origine dans le coin de la station

> Te voilà dans la station de métro, vue sans plafond : un hall, des portillons, deux quais séparés par les voies, une passerelle. L'origine du repère est dans le coin de la station, et 1 carreau = 5 m. On raconte qu'un fantôme hante les quais… et la goupille du Compas d'Or a disparu. Valide ton ticket, et essaie tout : la rame t'emmène vraiment !

### Étape 1 — Le chef de station (6e)

- **Énoncé** : Le chef de station t'attend dans le hall, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le chef de station).
- **Indice** : Abscisse 7, ordonnée 2 : tout près de l'entrée.
- **Ce qu'on apprend** : « Un fantôme, dans MA station ! Il a démonté la goupille dorée de l'horloge. La guichetière l'a entendu. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre de demi-heures dans 1 h 30. »

### Étape 2 — La guichetière (6e)

- **Énoncé** : La guichetière. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre de demi-heures dans 1 h 30.
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La guichetière).
- **Indice** : 45 ÷ 15 = 3 quarts d'heure. 1 h 30 = 90 minutes, soit 3 demi-heures. Le point (3 ; 3).
- **Ce qu'on apprend** : « Des pas feutrés, puis un miaulement ! Il a sauté les portillons. Valide ton ticket et va voir le musicien du quai 1. Son abscisse : le nombre de minutes entre 8 h 52 et 9 h 03. Son ordonnée : le nombre de secondes dans un dixième de minute. »

### Étape 3 — Le musicien (6e)

- **Énoncé** : L'accordéoniste du quai 1 (passe les portillons). Son abscisse : le nombre de minutes entre 8 h 52 et 9 h 03. Son ordonnée : le nombre de secondes dans un dixième de minute.
- **Réponse** : aller en **(11 ; 6)** et inspecter (témoin : L'accordéoniste).
- **Indice** : De 8 h 52 à 9 h : 8 minutes, puis 3 minutes : 11. Un dixième de 60 secondes : 6.
- **Ce qu'on apprend** : « 11 minutes et 6 secondes, juste la durée de ma plus longue valse ! Le fantôme a pris la passerelle. Une voyageuse du quai 2 a perdu son chien quand il est passé : elle est au point (5 ; 11). »
- **Question** : Une rame passe toutes les 4 minutes. Combien de rames passent en une heure ? → **15** (60 minutes ÷ 4 minutes = 15 rames.)

### Étape 4 — Le chien de la voyageuse (6e)

- **Énoncé** : La voyageuse est au point (5 ; 11), sur le quai 2. Son chien a la même ordonnée qu'elle, et une abscisse double de la sienne. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la voyageuse. Bon animal en **(10 ; 11)** ; leurres en (10 ; 6), (5 ; 6).
- **Destinataire** : La voyageuse, en (5 ; 11).
- **Indice** : Même ordonnée : 11 (il est sur le même quai). Abscisse double : 2 × 5 = 10. Le point (10 ; 11).
- **Ce qu'on apprend** : « Navigo ! » Il était en (10 ; 11). « Il grogne vers le fond du quai… Le fantôme se cache là où l'abscisse est le nombre de rames en un quart d'heure, s'il en passe une toutes les 5 minutes, et l'ordonnée le nombre de minutes dans 780 secondes. »

### Étape 5 — Le fantôme (6e)

- **Énoncé** : Le fantôme. Son abscisse : le nombre de rames qui passent en un quart d'heure, à raison d'une toutes les 5 minutes. Son ordonnée : le nombre de minutes dans 780 secondes.
- **Réponse** : aller en **(3 ; 13)** et inspecter (témoin : Le Chat Tunnel).
- **Indice** : 15 ÷ 5 = 3 rames. 780 ÷ 60 = 13 minutes. Le point (3 ; 13), dans le local technique.
- **Ce qu'on apprend** : Le « fantôme » : le Chat Tunnel, sous un vieux drap, dans le local technique ! « Miaou… 3 rames, 13 minutes. Hou hou ? Non ? Bon. Tiens, ta goupille. »

### Manipulations

- 🎫 **Le distributeur de tickets** (acheter un ticket au) : Avec un carnet, combien de centimes coûte chaque ticket ? → **160** (16 € = 1 600 centimes, à partager en 10.)
- 🚪 **Les portillons** (valider son ticket aux) : Combien de voyageurs passent en 10 minutes ? → **900** (3 portillons × 30 voyageurs = 90 par minute, pendant 10 minutes.)
- 🕓 **L'horloge du quai** (lire) : La deuxième rame arrivera après 9 h. Combien de minutes après 9 h ? → **3** (8 h 52 + 4 min = 8 h 56. Puis 7 minutes de plus : 9 h 03.)
- 🎵 **L'accordéon du musicien** (écouter) : Combien de mesures compte le morceau ? → **60** (2 minutes × 90 temps = 180 temps, groupés par 3.)
- 💼 **La consigne à bagages** (ouvrir un casier de) : Quel est le code du casier ? → **450** (7 minutes = 420 secondes, et une demi-minute = 30 secondes.)
- 🚇 **La rame** (monter dans) : Combien de secondes dure le trajet jusqu'à la station suivante ? → **90** (Combien de fois 10 m dans 900 m ?)
- 🎫 **Les tickets tombés** (ramasser) : 5 objets à ramasser. Cinq tickets à 1,90 € : 9,50 € retrouvés par terre !
- 🐾 **Poursuite** (Strapontin le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🏛️ Le musée des Mesures — « Nuit blanche au musée »

Identifiant : `musee` • pièce à retrouver : le rapporteur doré • 1 carreau = 3 m • origine au centre du musée

> Bienvenue au musée des Mesures, vu sans plafond : un grand hall et quatre salles. L'origine du repère est au centre du musée, et 1 carreau = 3 m : les coordonnées vont de −7 à 7. Cette nuit, le rapporteur doré du Compas d'Or a disparu de sa vitrine. Interroge les gardiens et les visiteurs, et touche à tout : ici, c'est permis !

### Étape 1 — La gardienne (5e)

- **Énoncé** : La gardienne de nuit t'attend dans le hall, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La gardienne de nuit).
- **Indice** : Abscisse 0 : reste sur l'axe des ordonnées. Arrête-toi à la graduation −5.
- **Ce qu'on apprend** : « La vitrine du rapporteur doré était ouverte ce matin ! Le guide de la galerie des tableaux a entendu du bruit. Son abscisse est l'opposé de 5, son ordonnée vaut 1 − 3. »

### Étape 2 — Le guide de la galerie (5e)

- **Énoncé** : Le guide de la galerie des tableaux. Son abscisse : l'opposé de 5. Son ordonnée : 1 − 3.
- **Réponse** : aller en **(−5 ; −2)** et inspecter (témoin : Le guide de la galerie).
- **Indice** : L'opposé de 5 est −5. Et 1 − 3 = −2 : le point (−5 ; −2).
- **Ce qu'on apprend** : « Des pas sur le marbre, puis plus rien. La conservatrice, dans la salle des machines, se tient au symétrique de ma place, (−5 ; −2), par rapport à l'axe des ordonnées. »

### Étape 3 — La conservatrice (5e)

- **Énoncé** : La conservatrice est au symétrique du point (−5 ; −2) par rapport à l'axe des ordonnées.
- **Réponse** : aller en **(5 ; −2)** et inspecter (témoin : La conservatrice).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Quelqu'un a touché à mes engrenages : il y a des poils dessus ! L'égyptologue a perdu son chat cette nuit, justement. Va voir l'égyptologue au point (−5 ; 5). »
- **Question** : Une maquette est à l'échelle 1/50. Un mur de 4 m y mesure… → **8 cm** (4 m = 400 cm, et 400 ÷ 50 = 8 cm.)

### Étape 4 — Le chat de l'égyptologue (5e)

- **Énoncé** : L'égyptologue est au point (−5 ; 5). Son chat Ramsès est au symétrique du point (−5 ; 5) par rapport à l'origine O, le centre du musée. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de l'égyptologue. Bon animal en **(5 ; −5)** ; leurres en (5 ; 5), (−5 ; −5).
- **Destinataire** : L'égyptologue, en (−5 ; 5).
- **Indice** : Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.
- **Ce qu'on apprend** : « Ramsès ! » Il était en (5 ; −5), dans la salle des machines. « Il renifle le papyrus de la vitrine, au point (−3 ; 3)… Quelqu'un a peint des signes dessus cette nuit ! »

### Étape 5 — Le papyrus (5e)

- **Énoncé** : Sur le papyrus de la vitrine, au point (−3 ; 3), quelqu'un a peint deux soustractions avec des signes égyptiens. Le cartel qui explique ces signes s'est décroché : il est au point (2 ; −4). Ramasse-le, lis le papyrus, puis va au point que donnent les calculs.
- **Message codé** (nombres égyptiens, à lire en (−3 ; 3), papier en (2 ; −4)) : Abscisse : [1 anse et 2 bâtons] − [1 anse et 6 bâtons] / Ordonnée : [1 anse et 4 bâtons] − [1 anse et 5 bâtons] → Abscisse : 12 − 16 / Ordonnée : 14 − 15
- **Réponse** : aller en **(−4 ; −1)** et inspecter.
- **Indice** : Ouvre ta sacoche : sur le cartel, un bâton vaut 1 et une anse vaut 10. Traduis les quatre nombres. Attention : dans chaque soustraction, on enlève plus que ce qu'on a, le résultat est négatif.
- **Ce qu'on apprend** : 12 − 16 = −4 et 14 − 15 = −1 : le point (−4 ; −1). Des traces de pattes vernies partent de là… Elles mènent à la salle du ciel. Le voleur y est : abscisse, 20 % de 20 ; ordonnée, 25 % de 20.
- **Question** : Sur un papyrus : 3 anses et 2 bâtons. Quel nombre est-ce ? → **32** (3 anses valent 30 et 2 bâtons valent 2 : 30 + 2 = 32.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur est dans la salle du ciel. Son abscisse : 20 % de 20. Son ordonnée : 25 % de 20.
- **Réponse** : aller en **(4 ; 5)** et inspecter (témoin : Le Chat Vernis).
- **Indice** : 20 % de 20 : un cinquième de 20, soit 4. 25 % de 20 : un quart de 20, soit 5. Le point (4 ; 5).
- **Ce qu'on apprend** : Le Chat Vernis, sous les planètes ! « Miaou… 4 et 5. Je voulais mesurer l'angle entre deux étoiles. Tiens, ton rapporteur. »

### Manipulations

- 🦕 **Le squelette du diplodocus** (grimper voir) : Quelle est la longueur de la maquette, en centimètres ? → **60** (24 m = 2 400 cm. À l'échelle 1/40, on divise par 40.)
- 🗼 **Le jeu des quatre disques** (jouer au) : casse-tête (tours de Hanoï à 4 disques, 15 coups au moins)
- 🖼️ **Le tableau penché** (redresser) : Combien de coups de pouce faut-il pour le remettre droit ? → **4** (Combien de fois 3° dans 12° ?)
- 👀 **Le grand miroir** (se regarder dans) : Tu te tiens à 120 cm du miroir. À combien de centimètres de toi ton reflet semble-t-il être ? → **240** (120 cm jusqu'au miroir, et encore 120 cm derrière.)
- ⚙️ **Les engrenages** (tourner la manivelle de) : Quand la grande roue fait 5 tours, combien de tours fait la petite ? → **15** (À chaque tour de la grande, 36 dents passent : la petite, qui n'en a que 12, fait 3 tours.)
- 🕰️ **Le pendule** (lancer) : Combien d'allers-retours fait-il en 2 minutes ? → **15** (2 minutes = 120 secondes. Combien de fois 8 secondes ?)
- 🔺 **La maquette de la pyramide** (mesurer) : Quelle distance parcourt-on en faisant le tour de la vraie pyramide, en mètres ? → **920** (Le périmètre d'un carré : 4 fois le côté.)
- ⚱️ **Le sarcophage** (soulever le couvercle du) : Quel âge avait-il, en années, quand on l'a découvert ? → **3180** (3 300 − 120.)
- 🔭 **La lunette astronomique** (orienter) : Tourne la lunette de 120° dans le sens direct, puis de 45° dans le sens indirect. Vers quelle graduation pointe-t-elle ? → **75** (Sens direct : on ajoute. Sens indirect : on retire. 120 − 45.) : Encore 15° dans le sens direct : vers quelle graduation pointe-t-elle maintenant ? → **90** (75 + 15.)
- 💰 **Les pièces antiques** (ramasser) : 5 objets à ramasser. Cinq pièces antiques : chacune pèse 8 g d'argent. 40 g remis en vitrine !
- 🐾 **Poursuite** (Vernis la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🌴 La jungle — « Le trésor de la jungle »

Identifiant : `jungle` • pièce à retrouver : le miroir de visée • 1 carreau = 50 m • origine au cœur de la forêt

> Bienvenue dans la jungle ! Pas de rues ici : une rivière, des sentiers de terre, un pont de lianes. L'origine du repère est au cœur de la forêt et 1 carreau = 50 m : les coordonnées vont de −8 à 8. Le Chat Liane a volé le miroir de visée du Compas d'Or… Suis les sentiers, et essaie tout ce qui porte une pastille orange : pirogue, tyrolienne, liane !

### Étape 1 — L'exploratrice (5e)

- **Énoncé** : Suis le sentier depuis l'entrée de la forêt. L'exploratrice t'attend au point (−5 ; −4).
- **Réponse** : aller en **(−5 ; −4)** et inspecter (témoin : L'exploratrice).
- **Indice** : Abscisse −5, ordonnée −4 : les deux nombres sont négatifs.
- **Ce qu'on apprend** : « Te voilà ! Le Chat Liane a volé le miroir de visée. Rejoins le campement : son abscisse vaut 0, et son ordonnée est la mienne augmentée de 1. »

### Étape 2 — Le campement (5e)

- **Énoncé** : Le campement est au point d'abscisse 0. Son ordonnée : celle de l'exploratrice, −4, augmentée de 1.
- **Réponse** : aller en **(0 ; −3)** et inspecter (témoin : Le chef d'expédition).
- **Indice** : −4 + 1 = −3. L'abscisse 0 : c'est un point de l'axe des ordonnées.
- **Ce qu'on apprend** : « −4 + 1 = −3 : tu es en (0 ; −3). Le voleur a traversé la rivière au gué. Depuis ici, fais ce déplacement : abscisse +3, ordonnée +2. »
- **Question** : Sur notre carte, 1 carreau représente 50 m. Quelle distance représentent 6 carreaux ? → **300 m** (6 × 50 m = 300 m.)

### Étape 3 — Le gué (5e)

- **Énoncé** : Depuis le campement (0 ; −3), fais ce déplacement : abscisse +3, ordonnée +2.
- **Réponse** : aller en **(3 ; −1)** et inspecter.
- **Indice** : Abscisse : 0 + 3. Ordonnée : −3 + 2.
- **Ce qu'on apprend** : 0 + 3 = 3 et −3 + 2 = −1 : te voilà au point (3 ; −1), devant le gué. Des empreintes de pattes sur les pierres… Sur l'autre rive, le chaman agite les bras.

### Étape 4 — Le chat du chaman (5e)

- **Énoncé** : Le chaman est sur l'autre rive, au point (−3 ; 4). Son chat Jaguar a eu peur du voleur : il s'est réfugié au symétrique du point (−3 ; 4) par rapport à l'origine O. Trois chats roux se ressemblent : prends le bon (Espace) et ramène-le au chaman, par le gué ou le pont.
- **Livraison** : le chat du chaman. Bon animal en **(3 ; −4)** ; leurres en (−3 ; −4), (4 ; −3).
- **Destinataire** : Le chaman, en (−3 ; 4).
- **Indice** : Symétrie par rapport à l'origine : l'abscisse −3 devient 3, l'ordonnée 4 devient −4.
- **Ce qu'on apprend** : « Jaguar ! » Il était bien en (3 ; −4), de l'autre côté de la rivière. « Le voleur est passé devant le temple. Cherche au milieu… »

### Étape 5 — Devant le temple (5e)

- **Énoncé** : Le chaman a vu le voleur s'arrêter au milieu du segment qui joint les points (−1 ; 5) et (7 ; 1).
- **Réponse** : aller en **(3 ; 3)** et inspecter.
- **Indice** : Milieu : (−1 + 7) ÷ 2 pour l'abscisse, (5 + 1) ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : ((−1 + 7) ÷ 2 ; (5 + 1) ÷ 2) = (3 ; 3). Sur le sentier du temple, une feuille de bananier couverte de griffures : un message !
- **Question** : Combien vaut −1 + 7 ? → **6** (De −1, on avance de 7 : on passe par 0 et on arrive à 6. Puis 6 ÷ 2 = 3, l'abscisse du milieu.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le message dit : « Mon abscisse est le résultat de −2 − 3. Mon ordonnée est l'opposé de −4. » Trouve la cachette.
- **Réponse** : aller en **(−5 ; 4)** et inspecter (témoin : Le Chat Liane).
- **Indice** : −2 − 3 = −5. L'opposé de −4 est 4.
- **Ce qu'on apprend** : Le Chat Liane, perché sur une racine près de la cascade ! « Miaou… −2 − 3 = −5, et l'opposé de −4, c'est 4. Voilà le miroir de visée. » L'exploratrice dégage les racines : la porte du temple perdu est ouverte !

### Manipulations

- 🗿 **La dalle gravée** (déchiffrer) : Quel nombre faut-il graver dans la dernière case ? → **32** (Double le dernier nombre connu : 16 × 2.)
- 🔥 **Le feu de camp** (allumer) : Combien de bûches faut-il pour toute la nuit ? → **24** (3 bûches chaque heure, pendant 8 heures.)
- 🔧 **Le coffre de l'exploratrice** (ouvrir) : Quel est le code du cadenas ? → **49** (Récite la table de 7 : 35, 42, … et arrête-toi avant 50.)
- 🥁 **Le tam-tam** (frapper) : Combien de coups frappe-t-on en tout ? → **15** (5 séries de 3 coups.)
- 🧗 **La tyrolienne** (s'élancer) : Combien de secondes dure la descente ? → **50** (Chaque seconde, on avance de 8 m. Combien de fois 8 m dans 400 m ?)
- 🐊 **Les crocodiles** (lancer un poisson) : Combien de dents a-t-il en bas ? → **32** (Enlève les 34 dents du haut des 66 dents.)
- 🌿 **La liane** (se balancer) : Quelle distance parcourt-on en 1 seconde, en mètres ? → **20** (Partage 120 m en 6 parts égales.)
- 🛶 **La pirogue** (embarquer) : À cette allure, quelle distance remonte-t-on en 1 heure, en mètres ? → **3600** (Une heure, c'est 12 fois 5 minutes : 12 fois 300 m.)
- 🌈 **La cascade** (regarder à travers les gouttes) : Quelle est la hauteur d'un palier, en mètres ? → **8** (Partage 24 m en 3 parts égales.)
- 🍌 **Les régimes de bananes** (cueillir) : 4 objets à ramasser. Quatre régimes de 12 bananes : 48 bananes pour les 3 singes de la clairière. Cela fait 16 bananes chacun, sans dispute !
- 🏃 **Course d'orientation** (La monitrice d'orientation) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Ouistiti le chapardeur) : 4 déplacements annoncés, une balise à poser au point d'arrivée

## 🏛️ Le temple perdu — « Les dalles du temple perdu »

Identifiant : `temple` • pièce à retrouver : la clé de serrage • 1 carreau = 2 m • dalles aux points entiers

> La porte du temple s'est refermée derrière toi. La salle est carrée ; l'origine du repère est dans son coin, et 1 carreau = 2 m. Au sol, 25 dalles portent chacune un nombre : elles ouvrent les portes de pierre… et elles vont te servir à suivre la piste du Chat des Ruines, qui a filé avec la clé de serrage du Compas d'Or.

### Étape 1 — L'archéologue (6e)

- **Énoncé** : L'archéologue t'attend juste après la porte, au point (6 ; 1).
- **Réponse** : aller en **(6 ; 1)** et inspecter (témoin : L'archéologue).
- **Indice** : Abscisse 6, ordonnée 1 : tout près de l'entrée, dans l'allée centrale.
- **Ce qu'on apprend** : « Regarde ce dallage : chaque dalle porte un nombre. Le Chat des Ruines a sauté de dalle en dalle… Mon assistant est debout sur la dalle qui porte le nombre 5 × 5. »

### Étape 2 — L'assistant (6e)

- **Énoncé** : L'assistant est debout sur la dalle qui porte le nombre 5 × 5. Trouve cette dalle sur le dallage.
- **Réponse** : aller en **(5 ; 3)** et inspecter (témoin : L'assistant).
- **Indice** : 5 × 5 = 25. Cherche la dalle 25, puis lis ses coordonnées sur les deux axes.
- **Ce qu'on apprend** : « 5 × 5 = 25, et la dalle 25 est au point (5 ; 3). Le chat a ensuite bondi au symétrique de la dalle (4 ; 2) par rapport au centre du dallage, la dalle (6 ; 4). »
- **Question** : La dalle 25 est au point (5 ; 3). Quel nombre porte la dalle du point (7 ; 3) ? → **15** (On garde l'ordonnée 3 et on avance de deux dalles : 25, 32, 15. La dalle (7 ; 3) porte le nombre 15.)

### Étape 3 — À l'autre bout du dallage (5e)

- **Énoncé** : Le chat a bondi au symétrique de la dalle (4 ; 2) par rapport au centre du dallage, la dalle (6 ; 4).
- **Réponse** : aller en **(8 ; 6)** et inspecter.
- **Indice** : De (4 ; 2) à (6 ; 4), on avance de 2 en abscisse et de 2 en ordonnée. Refais le même déplacement à partir de (6 ; 4).
- **Ce qu'on apprend** : 6 + 2 = 8 et 4 + 2 = 6 : la dalle (8 ; 6), qui porte le nombre 16. Des traces de pattes mènent vers le sanctuaire…

### Étape 4 — La chatte de la gardienne (6e)

- **Énoncé** : La gardienne attend devant la porte du sanctuaire, au point (6 ; 7). Sa chatte Pyramide dort sur la dalle dont le nombre est le triple de 15. Trois chats gris se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : la chatte de la gardienne. Bon animal en **(7 ; 5)** ; leurres en (4 ; 5), (7 ; 2).
- **Destinataire** : La gardienne du temple, en (6 ; 7).
- **Indice** : Le triple de 15 : 3 × 15 = 45. Cherche la dalle 45.
- **Ce qu'on apprend** : « Pyramide ! » Elle dormait sur la dalle 45, au point (7 ; 5). « Elle a vu le voleur gratter la pierre sculptée, au point (9 ; 4), puis filer… »

### Étape 5 — La pierre sculptée (6e)

- **Énoncé** : Le voleur a gratté un message sur la pierre sculptée, au point (9 ; 4) : deux calculs écrits avec des points et des barres, comme les Mayas. Le carnet de l'explorateur explique ces signes : il est tombé au point (4 ; 1). Ramasse-le, lis la pierre, puis va au point que donnent les calculs.
- **Message codé** (nombres mayas, à lire en (9 ; 4), papier en (4 ; 1)) : Abscisse : [2 barres et 2 points] − [1 barre et 3 points] / Ordonnée : [2 barres et 4 points] ÷ [2 points] → Abscisse : 12 − 8 / Ordonnée : 14 ÷ 2
- **Réponse** : aller en **(4 ; 7)** et inspecter.
- **Indice** : Ouvre ta sacoche : dans le carnet, un point vaut 1 et une barre vaut 5. Deux barres et deux points, c'est 5 + 5 + 2. Traduis chaque nombre, puis calcule.
- **Ce qu'on apprend** : 12 − 8 = 4 et 14 ÷ 2 = 7 : le point (4 ; 7). Sur cette dalle, une griffure toute fraîche…
- **Question** : Chez les Mayas, que vaut un nombre écrit avec 3 barres et 4 points ? → **19** (3 barres valent 3 × 5 = 15, et 4 points valent 4 : 15 + 4 = 19.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Une griffure sur une dalle : « Mon abscisse : 81 ÷ 9. Mon ordonnée : 56 ÷ 8. » Trouve la cachette.
- **Réponse** : aller en **(9 ; 7)** et inspecter (témoin : Le Chat des Ruines).
- **Indice** : 81 ÷ 9 = 9, car 9 × 9 = 81. Et 56 ÷ 8 = 7, car 7 × 8 = 56.
- **Ce qu'on apprend** : Le Chat des Ruines, derrière la colonne ! « Miaou… 81 ÷ 9 = 9 et 56 ÷ 8 = 7 : le point (9 ; 7). Voilà la clé de serrage. » Il te reste les trois portes de pierre à ouvrir : lis la stèle !

### Manipulations

- 📜 **La stèle** (lire)
- 🔥 **Les torches** (allumer) : Pendant combien d'heures a-t-on de la lumière ? → **3** (4 × 45 minutes = 180 minutes. Combien d'heures ?)
- 🔔 **Le gong** (frapper) : On frappe 5 coups, chacun quand le précédent s'est tu. Pendant combien de secondes le gong résonne-t-il ? → **60** (5 coups de 12 secondes.)
- 🌞 **Le calendrier de pierre** (faire tourner) : Combien de jours compte cette année ? → **360** (18 × 20 : calcule 18 × 2, puis multiplie par 10.)
- 🏺 **Le bassin sacré** (verser les jarres) : Combien de litres d'eau y aura-t-il dans le bassin quand les 3 jarres seront versées ? → **45** (3 jarres de 15 litres.)
- 💎 **Le coffre du trésor** (ouvrir) : Combien de perles d'or y a-t-il dans le coffre ? → **300** (12 × 25 : 4 fois 25 font 100.)
- 🗿 **Le levier** (tirer) : En combien de secondes la boule atteint-elle la porte ? → **4** (Combien de fois 4 m dans 16 m ?)
- 💚 **Les pierres de jade** (ramasser) : 5 objets à ramasser. Les cinq pierres de jade ! Chacune pèse 120 g : cela fait 600 g de jade dans ton sac.
- 🗼 **Les disques du soleil** (déplacer) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- 🗿 **Dalles** : marche sur le seul multiple de 7 → dalle **28**
- 🗿 **Dalles** : marche sur le nombre qui continue la suite 3, 6, 12, 24, … → dalle **48**
- 🗿 **Dalles** : marche sur le plus petit nombre qui est à la fois multiple de 4 et multiple de 6 → dalle **12**

## 🗿 Le sanctuaire du Totem — « Le Totem des nombres »

Identifiant : `totem` • pièce à retrouver : la charnière dorée • six épreuves • ici, pas de coordonnées : suis les runes dorées

> Derrière une tenture de lianes, un passage secret : le sanctuaire du Totem des nombres ! Six épreuves le gardent, parfois de calcul, parfois de réflexes. Ici, pas de coordonnées : avance d'épreuve en épreuve, jusqu'à la rune dorée qui termine chacune. Un piège qui te prend ne t'arrête pas : tu repars du dernier point de reprise.

### Étape 1 — Le seuil du sanctuaire (6e)

- **Énoncé** : Le vieux gardien du sanctuaire t'attend juste devant toi, près de la stèle.
- **Réponse** : aller en **(2 ; 3)** et inspecter (témoin : Le vieux gardien).
- **Indice** : Avance de quelques pas dans la salle d'entrée : il est à côté de la stèle.
- **Ce qu'on apprend** : « Six épreuves gardent le Totem. La première est devant toi : un dallage au-dessus d'une fosse. Ne pose le pied que sur les multiples de 3 : une bonne dalle s'illumine, une mauvaise se brise ! »

### Étape 2 — Le sol piégé (6e)

- **Énoncé** : Traverse le dallage au-dessus de la fosse : seules les dalles dont le nombre est un multiple de 3 tiennent. Une bonne dalle s'illumine sous ton pied. Rejoins la rune dorée, de l'autre côté.
- **Réponse** : aller en **(12 ; 3)** et inspecter.
- **Indice** : Un nombre est multiple de 3 quand la somme de ses chiffres est un multiple de 3 : 27 → 2 + 7 = 9, oui ; 25 → 2 + 5 = 7, non. Avance d'une dalle à la fois, sans couper les coins.
- **Ce qu'on apprend** : Traversé ! Onze dalles, onze multiples de 3, de 27 jusqu'à 54. Devant toi, un couloir dont les murs sont percés de trous…
- **Question** : Lequel de ces nombres est un multiple de 3 ? → **51** (5 + 1 = 6, un multiple de 3 : 51 = 3 × 17.)

### Étape 3 — Le couloir des flèches (6e)

- **Énoncé** : Quatre rangées de flèches barrent le couloir. Chacune tire toutes les 2,6 secondes : le trou rougeoie, puis la salve part. Passe juste après une salve, rangée après rangée, jusqu'à la rune dorée de la salle suivante.
- **Réponse** : aller en **(14 ; 14)** et inspecter.
- **Indice** : Entre deux rangées, tu es à l'abri : arrête-toi, regarde la rangée suivante faire un cycle complet, et passe dès que la salve est finie.
- **Ce qu'on apprend** : Pas une égratignure ! Quatre rangées, quatre fois le bon moment. Le grand couloir s'ouvre devant toi, et là-haut, sur sa corniche, une boule de pierre.
- **Question** : Une rangée tire une salve toutes les 2,6 secondes. Combien de salves tire-t-elle en 26 secondes ? → **10** (26 ÷ 2,6 = 10 : dix salves.)

### Étape 4 — La boule et les engrenages (5e)

- **Énoncé** : Dans le grand couloir, la boule roule derrière toi et remplit tout le passage. Cours te plaquer dans le renfoncement du mur, à mi-chemin, et laisse-la passer. Tourne ensuite la manivelle des engrenages pour lever la grille, et rejoins la rune dorée.
- **Réponse** : aller en **(4 ; 12)** et inspecter.
- **Indice** : Pour courir : touche Maj, ou touche le sol loin devant toi. Le renfoncement est du côté opposé à la salle du Totem, au milieu du couloir. Pour les engrenages : la petite roue a 8 dents, la grande 24 ; il faut 3 tours de petite roue pour 1 tour de grande.
- **Ce qu'on apprend** : La boule a disparu dans la fosse, la grille est levée : 6 tours de manivelle pour 2 tours de grande roue. Devant toi, une balance dorée… et une porte de pierre.
- **Question** : Une roue de 10 dents entraîne une roue de 40 dents. Quand la petite fait 8 tours, combien de tours fait la grande ? → **2** (8 tours de 10 dents : 80 dents passent. 80 ÷ 40 = 2 tours de la grande roue.)

### Étape 5 — La balance des idoles (5e)

- **Énoncé** : Une porte de pierre ferme la salle du Totem. Elle descend quand on donne à la balance le poids d'une idole : 3 idoles et 2 kg d'un côté, 17 kg de l'autre. Résous l'énigme de la balance, puis franchis la porte jusqu'à la rune dorée.
- **Réponse** : aller en **(7 ; 9)** et inspecter.
- **Indice** : Retire 2 kg de chaque côté : il reste 3 idoles pour 15 kg. Partage en 3.
- **Ce qu'on apprend** : La porte de pierre est descendue : 3 idoles + 2 kg = 17 kg, donc 3 idoles = 15 kg, et une idole pèse 5 kg. Le coffre du Totem est là, devant son grand cadran !

### Étape 6 — Le coffre du Totem (5e)

- **Énoncé** : Ouvre le coffre du Totem : amène la flèche du cadran sur la bonne graduation (sens direct : sens inverse des aiguilles d'une montre ; sens indirect : sens des aiguilles). Une porte secrète s'ouvrira alors dans un angle de la salle : c'est la sortie.
- **Réponse** : aller en **(11.6 ; 7.2)** et inspecter (témoin : Le Chat des Ruines).
- **Indice** : Sens direct : la graduation augmente. Sens indirect : elle diminue. 70 − 30 = 40, puis 40 + 80 = 120.
- **Ce qu'on apprend** : Le Totem des nombres est à toi ! Le Chat des Ruines, qui te suivait depuis le temple, en lâche de dépit la charnière dorée du Compas d'Or. La porte secrète s'ouvre sur le temple perdu.

### Manipulations

- ⚙️ **Les engrenages de la grille** (tourner la manivelle de) : La petite roue fait 1 tour : elle pousse 8 dents. Combien de tours de la petite roue faut-il pour que la grande (24 dents) fasse 1 tour complet ? → **3** (Combien de fois 8 dents dans 24 dents ?) : La grille est levée quand la grande roue a fait 2 tours complets. Combien de tours de manivelle faut-il donner ? → **6** (3 tours de manivelle pour 1 tour de la grande roue : il en faut le double.)
- ⚖️ **La balance des idoles** (résoudre) : On retire 2 kg de chaque plateau : la balance reste en équilibre. Combien de kilogrammes reste-t-il sur le plateau de droite ? → **15** (17 kg, moins les 2 kg que l'on retire.) : À gauche, il ne reste que les 3 idoles : elles pèsent donc 15 kg ensemble. Combien pèse une idole, en kilogrammes ? → **5** (Partage 15 kg en 3 parts égales.)
- 🗿 **Le coffre du Totem** (tourner le cadran du) : La flèche est sur 0. Tourne-la de 70° dans le sens direct, puis de 30° dans le sens indirect. Sur quelle graduation est-elle ? → **40** (Sens direct : la graduation augmente. Sens indirect : elle diminue. 70 − 30.) : Depuis la graduation 40, tourne encore de 80° dans le sens direct. Sur quelle graduation la flèche s'arrête-t-elle ? → **120** (Sens direct : on ajoute. 40 + 80.)
- 📜 **La stèle du sanctuaire** (lire)
- 🔥 **Les torches** (allumer) : Au bout de combien de minutes fera-t-il noir ? → **40** (Elles brûlent toutes en même temps : pas plus longtemps qu'une seule.)
- 🏺 **Les idoles d'or** (ramasser) : 5 objets à ramasser. Les cinq idoles d'or ! Chacune pèse 5 kg : tu portes 25 kg de trésor… et tu cours quand même.
- 🕳️ **Sol piégé** : les dalles qui tiennent portent 6, 9, 12, 15, 21, 27, 33, 39, 45, 48, 54
- ⚠️ **Pièges** : 6 (sol piégé, flèches, boule, passages gardés) ; 4 points de reprise

## 🏭 L'Usine à Maths — « Sabotage à l'Usine à Maths »

Identifiant : `usine` • pièce à retrouver : le boulon • 1 carreau = 10 m • origine dans le coin de la cour

> À l'Usine à Maths, une machine vient de s'arrêter : le Chat Rouage a dévissé le boulon du Compas d'Or, qui tenait tout l'engrenage ! Cadences, boîtes, engrenages : chaque calcul te donne les coordonnées de l'atelier suivant.

### Étape 1 — La cheffe d'atelier (6e)

- **Énoncé** : Commence par le Portail de l'Usine : la cheffe d'atelier t'attend au point (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La cheffe d'atelier).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un chat sur ma chaîne ! Elle produit 3 pièces par minute, et il est resté dessus 5 minutes. Le nombre de pièces fabriquées pendant ce temps est l'abscisse du tapis où il est descendu ; son ordonnée est 3. »

### Étape 2 — Trois pièces par minute (6e)

- **Énoncé** : La chaîne produit 3 pièces par minute. Le nombre de pièces fabriquées en 5 minutes est l'abscisse du lieu ; son ordonnée est 3.
- **Réponse** : aller en **(15 ; 3)** et inspecter (témoin : L'ouvrier du convoyeur).
- **Indice** : 3 pièces chaque minute, pendant 5 minutes.
- **Ce qu'on apprend** : « Il a sauté dans une caisse ! » 3 × 5 = 15 pièces : le Convoyeur est en (15 ; 3). « Ici, on range les pièces par boîtes de 12. Avec 108 pièces, le nombre de boîtes pleines est l'abscisse de l'endroit où la caisse est partie, et aussi son ordonnée. »

### Étape 3 — Par boîtes de 12 (6e)

- **Énoncé** : On range 108 pièces par boîtes de 12. Le nombre de boîtes pleines est l'abscisse du lieu suivant, et aussi son ordonnée.
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : 12 × 10 = 120, c'est trop. Essaie 12 × 9.
- **Ce qu'on apprend** : Une caisse ouverte dans l'Entrepôt, pleine de poils ! 108 ÷ 12 = 9 boîtes : (9 ; 9). Un bon de contrôle traîne : « Sur 200 pièces, 3 % ont un défaut. » Au dos : « Le nombre de pièces à défaut est mon abscisse. Le double est mon ordonnée. »

### Étape 4 — Trois pour cent (5e)

- **Énoncé** : Sur 200 pièces, 3 % ont un défaut. Le nombre de pièces à défaut est l'abscisse du lieu suivant ; le double est son ordonnée.
- **Réponse** : aller en **(6 ; 12)** et inspecter (témoin : L'ingénieure du laboratoire).
- **Indice** : 3 % de 100, c'est 3. 200, c'est deux fois 100.
- **Ce qu'on apprend** : « Il a renversé mes éprouvettes ! » 3 % de 200 = 6 pièces, et 2 × 6 = 12 : le Laboratoire est en (6 ; 12). « Regardez cet engrenage : la grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse de la salle où il est allé. Quand la grande en fait 5, c'est son ordonnée. »
- **Question** : Sur 200 pièces, combien n'ont aucun défaut ? → **194** (6 pièces ont un défaut : 200 − 6 = 194. Cela fait 97 % des pièces.)

### Étape 5 — L'engrenage (5e)

- **Énoncé** : La grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse du lieu ; quand la grande fait 5 tours, le nombre de tours de la petite est son ordonnée.
- **Réponse** : aller en **(3 ; 15)** et inspecter (témoin : Le mécanicien).
- **Indice** : À chaque tour, la grande roue fait défiler 60 dents : combien de fois les 20 dents de la petite ?
- **Ce qu'on apprend** : « Il a dévissé le boulon de cette machine ! » 60 ÷ 20 = 3 tours, et 5 × 3 = 15 : la Salle des Machines est en (3 ; 15). « Une cuve de 1 200 litres se vide dans des bidons de 100 litres ; l'usine tourne de 6 h à 21 h. » Mais le cuisinier de la Cantine t'appelle : il a besoin de toi !

### Étape 6 — Le chien de la cantine (6e)

- **Énoncé** : Avant de vider cette cuve, aide le cuisinier : son chien a suivi un camion. Trois chiens bruns traînent dans l'usine ; le sien est au point dont l'abscisse est 150 ÷ 10 et dont l'ordonnée est la moitié de 18. Va le chercher (Espace) et ramène-le devant la Cantine, en (12 ; 6).
- **Livraison** : le chien du cuisinier. Bon animal en **(15 ; 9)** ; leurres en (9 ; 15), (15 ; 12).
- **Destinataire** : Le cuisinier de la Cantine, en (12 ; 6).
- **Indice** : 150 ÷ 10 pour l'abscisse, 18 ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : « Écrou ! À la niche ! » 150 ÷ 10 = 15 et 18 ÷ 2 = 9 : il était en (15 ; 9). « Merci ! Et ton saboteur ? Il a touché au pupitre de réglage : la fonction f(x) = 3x − 4 y est affichée. L'image de 4 est l'abscisse de sa prochaine trace ; l'antécédent de 32 est son ordonnée. »

### Étape 7 — Le pupitre de réglage (3e)

- **Énoncé** : Le pupitre de réglage affiche la fonction f(x) = 3x − 4. L'image de 4 par f est l'abscisse du point à inspecter ; l'antécédent de 32 par f est son ordonnée.
- **Réponse** : aller en **(8 ; 12)** et inspecter.
- **Indice** : L'image de 4 : remplace x par 4. L'antécédent de 32 : cherche x tel que 3x − 4 = 32.
- **Ce qu'on apprend** : f(4) = 3 × 4 − 4 = 8. Et 3x − 4 = 32 donne 3x = 36, donc x = 12 : le point (8 ; 12). Une étiquette tachée d'huile : « Pense à la cuve et aux horaires de l'usine. »
- **Question** : Pour f(x) = 2x + 5, quel est l'antécédent de 17 ? → **6** (2x + 5 = 17 donne 2x = 12, donc x = 6. (39, c'est l'image de 17.))

### Étape 8 — La cuve et les horaires (6e)

- **Énoncé** : Une cuve de 1 200 litres remplit des bidons de 100 litres : le nombre de bidons est l'abscisse de la cachette. L'usine tourne de 6 h à 21 h : le nombre d'heures de marche est son ordonnée.
- **Réponse** : aller en **(12 ; 15)** et inspecter (témoin : Le Chat Rouage).
- **Indice** : Combien de fois 100 dans 1 200 ? Puis 21 − 6.
- **Ce qu'on apprend** : Le Chat Rouage, coincé entre deux Cuves ! 1 200 ÷ 100 = 12 bidons et 21 − 6 = 15 heures : (12 ; 15). « Miaou… quelle mécanique ! Tenez, votre boulon. Resserrez-le bien. »

### Manipulations

- 🕕 **La pointeuse** (pointer à) : Combien d'heures de travail lui sont comptées ? → **7** (De 6 h 45 à 14 h 15 : 7 h 30. On retire la demi-heure de pause.)
- 📦 **Le grand tapis roulant** (monter sur) : Combien de secondes dure le voyage ? → **116** (58 ÷ 0,5 : il faut 2 secondes par mètre.)
- 🤖 **Le robot soudeur** (lancer) : Combien de pièces soude-t-il en une heure ? → **300** (5 pièces par minute (60 ÷ 12), pendant 60 minutes.)
- ⚙️ **Les engrenages** (tourner la manivelle de) : Quand la grande roue fait 1 tour, combien de tours fait la petite ? → **3** (Un tour de la grande fait défiler 45 dents : 45 ÷ 15.) : Et quand la grande fait 4 tours ? → **12** (4 tours de la grande : 4 × 3.)
- 🔨 **La presse** (faire frapper) : Combien de pièces emboutit-elle en une heure ? → **2400** (40 × 60.) : Combien de ces pièces seront à refaire ? → **48** (1 % de 2 400, c'est 24. 2 %, c'est le double.)
- 🚜 **Le chariot élévateur** (conduire) : Combien de palettes entières peut-il porter d'un coup ? → **2** (2 t = 2 000 kg. Deux palettes : 1 600 kg. Trois palettes : 2 400 kg, c'est trop.)
- 🚰 **La vanne des Cuves** (ouvrir) : En combien de minutes la cuve est-elle vide ? → **15** (1 200 ÷ 80 : c'est 120 ÷ 8.)
- 🧗 **L'échelle du silo** (grimper à) : Pendant combien de jours le silo suffit-il ? → **18** (45 ÷ 2,5 : c'est 450 ÷ 25.)
- 🔩 **Les boulons perdus** (ramasser) : 5 objets à ramasser. Cinq boulons de 40 g : 200 g d'acier rendus à l'atelier.
- 🏃 **Course d'orientation** (Le chef de la sécurité) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Rivet le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🛰️ La Station Kepler — « Alerte sur la Station Kepler »

Identifiant : `station` • pièce à retrouver : la lentille • 1 carreau = 100 m • Coursives : 3, 6, 9, 12, 15

> Alerte rouge sur la Station Kepler : le Chat Comète flotte de module en module avec la lentille du Compas d'Or ! Orbites, pesanteur, compte à rebours : chaque calcul te donne les coordonnées du module suivant.

### Étape 1 — La commandante (6e)

- **Énoncé** : Commence par le Sas d'Entrée : la commandante t'attend tout près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La commandante).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un passager clandestin ! Cela fait 9 heures qu'il est à bord. La station fait le tour de la Terre en 90 minutes : le nombre de tours qu'il a faits est l'abscisse du module où il se cache, et aussi son ordonnée. »

### Étape 2 — Neuf heures en orbite (5e)

- **Énoncé** : La station fait un tour de la Terre en 90 minutes. Le nombre de tours faits en 9 heures est l'abscisse du module, et aussi son ordonnée.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le cosmonaute).
- **Indice** : 9 heures = 9 × 60 = 540 minutes. Combien de fois 90 minutes ?
- **Ce qu'on apprend** : « Il a mangé ma purée en tube ! » 540 ÷ 90 = 6 tours : le Module de Vie est en (6 ; 6). « Il a pris un scaphandre de 90 kg. Sur la Lune, tout pèse 6 fois moins : ce que pèserait le scaphandre là-bas, en kilogrammes, est l'abscisse de l'endroit où il est parti. Son ordonnée ne change pas. »

### Étape 3 — Six fois moins lourd (6e)

- **Énoncé** : Sur la Lune, tout pèse 6 fois moins. Un scaphandre de 90 kg y pèserait un nombre de kilogrammes égal à l'abscisse du lieu suivant ; son ordonnée est la même que celle du Module de Vie, qui est au point (6 ; 6).
- **Réponse** : aller en **(15 ; 6)** et inspecter.
- **Indice** : 6 fois moins : on divise par 6.
- **Ce qu'on apprend** : Des traces de pattes sur le pas de tir du Hangar des Fusées ! 90 ÷ 6 = 15 kg : (15 ; 6). L'écran affiche : « Décollage à 14 h 57. Il est 14 h 45. » Et un mot : « Les minutes qui restent : mon abscisse et mon ordonnée. »

### Étape 4 — Compte à rebours (6e)

- **Énoncé** : Le décollage est à 14 h 57 et il est 14 h 45. Le nombre de minutes qui restent est l'abscisse du lieu suivant, et aussi son ordonnée.
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : L'astronome).
- **Indice** : De 14 h 45 à 14 h 57 : 57 − 45.
- **Ce qu'on apprend** : « Il a mis des poils sur mon télescope ! » 57 − 45 = 12 minutes : la Coupole est en (12 ; 12). « Il parlait de salades. La serre compte 12 plants : un quart sont des salades, c'est l'abscisse de la serre. Tout le reste, ce sont des tomates : c'est son ordonnée. »

### Étape 5 — Les plants de la serre (6e)

- **Énoncé** : La serre compte 12 plants. Un quart sont des salades : ce nombre est l'abscisse de la serre. Le reste, ce sont des tomates : leur nombre est son ordonnée.
- **Réponse** : aller en **(3 ; 9)** et inspecter (témoin : La botaniste).
- **Indice** : Un quart de 12 : 12 ÷ 4. Le reste : 12 moins ce nombre.
- **Ce qu'on apprend** : « Il a croqué une tomate de l'espace ! » 12 ÷ 4 = 3 salades et 12 − 3 = 9 tomates : la Serre est en (3 ; 9). « La coursive de sa cachette mesure 135 m, faite de modules de 15 m mis bout à bout. » Mais le Laboratoire t'appelle à l'interphone : on a besoin de toi !

### Étape 6 — Le chien-robot (6e)

- **Énoncé** : Aide la scientifique : son chien-robot s'est échappé. Il y en a trois dans les coursives ; le sien est au carrefour d'abscisse 1,5 × 10 et d'ordonnée 120 ÷ 10. Va le chercher (Espace) et ramène-le devant le Laboratoire, tout près du point (12 ; 3).
- **Livraison** : le chien-robot du laboratoire. Bon animal en **(15 ; 12)** ; leurres en (12 ; 15), (15 ; 15).
- **Destinataire** : La scientifique, en (12 ; 3).
- **Indice** : Multiplier par 10 décale la virgule d'un rang : 1,5 × 10 = 15. Diviser 120 par 10 : on enlève le zéro.
- **Ce qu'on apprend** : « Bip ! Retour à la base, Pixel. » 1,5 × 10 = 15 et 120 ÷ 10 = 12 : il était en (15 ; 12). « Merci ! Et le clandestin ? Il a pianoté sur l'ordinateur de bord : l'écran affiche encore une formule de tableur et un petit script. »

### Étape 7 — L'écran de l'ordinateur de bord (5e)

- **Énoncé** : L'ordinateur de bord affiche deux lignes. Abscisse : le nombre qu'affiche la formule de tableur =A1*2+1 quand la cellule A1 contient 8. Ordonnée : la valeur de x à la fin du script « Mettre x à 7. Répéter 3 fois : enlever 2 à x. »
- **Réponse** : aller en **(17 ; 1)** et inspecter.
- **Indice** : Dans la formule, remplace A1 par 8 ; l'étoile veut dire « multiplié par ». Pour le script, note la valeur de x après chaque tour de boucle.
- **Ce qu'on apprend** : 8 × 2 + 1 = 17. Et x vaut 7, puis 5, 3 et 1 : le point (17 ; 1). Une empreinte de patte sur le clavier, et un mot : « Comptez les modules de la coursive. »
- **Question** : La cellule A1 contient 5. Qu'affiche la formule =A1*3-4 ? → **11** (On remplace A1 par 5 : 5 × 3 − 4 = 15 − 4 = 11.)

### Étape 8 — Les modules bout à bout (6e)

- **Énoncé** : La coursive qui mène à la cachette mesure 135 m ; elle est faite de modules de 15 m mis bout à bout. Le nombre de modules est l'abscisse du carrefour tout près de la cachette ; la longueur d'un module, en mètres, est son ordonnée.
- **Réponse** : aller en **(9 ; 15)** et inspecter (témoin : Le Chat Comète).
- **Indice** : Combien de fois 15 dans 135 ? Essaie 15 × 9.
- **Ce qu'on apprend** : Le Chat Comète, accroché à la Grande Antenne ! 135 ÷ 15 = 9 modules de 15 m : (9 ; 15). « Miaou… Houston, j'ai un problème. Tenez, votre lentille. »

## 🍄 La forêt enchantée — « La baguette de la fée Ondine »

Identifiant : `foret` • pièce à retrouver : la baguette • 1 carreau = 2 m • origine dans le coin de la clairière

> Bienvenue dans la forêt enchantée ! Ici, pas de rues : des sentiers de mousse, des maisons-champignons, un grand chêne habité. L'origine du repère est dans le coin de la clairière, et 1 carreau = 2 m. Tout y marche avec des fonctions : essaie la machine à nombres du meunier !

### Étape 1 — La fée Ondine (4e)

- **Énoncé** : La fée Ondine t'attend près de la mare, tout près du point (5 ; 9).
- **Réponse** : aller en **(5 ; 9)** et inspecter (témoin : La fée Ondine).
- **Indice** : Abscisse 5, ordonnée 9 : à droite de la mare aux nénuphars.
- **Ce qu'on apprend** : « Ma baguette a disparu ! Va voir le lutin meunier : sa machine applique la fonction f(x) = 2x + 1. Son abscisse est f(3), son ordonnée est f(1). »

### Étape 2 — Le lutin meunier (3e)

- **Énoncé** : Le lutin meunier. Sa machine applique f(x) = 2x + 1 : son abscisse est f(3), son ordonnée est f(1).
- **Réponse** : aller en **(7 ; 3)** et inspecter (témoin : Le lutin meunier).
- **Indice** : f(3) = 2 × 3 + 1 = 7 et f(1) = 2 × 1 + 1 = 3. Les défis du meunier, à la machine, t'entraînent à ce calcul.
- **Ce qu'on apprend** : « Quelqu'un a utilisé ma machine cette nuit ! Il y a versé un nombre, et il en est sorti 11. Ce nombre-là est l'abscisse de sa prochaine trace. Son ordonnée est l'image de 4,5. »
- **Question** : Par f(x) = 2x + 1, quel est l'antécédent de 11 ? → **5** (2x + 1 = 11 donne 2x = 10, donc x = 5. (23, c'est l'image de 11.))

### Étape 3 — Des paillettes dans la mousse (3e)

- **Énoncé** : Une trace à inspecter. Son abscisse : l'antécédent de 11 par f(x) = 2x + 1. Son ordonnée : l'image de 4,5 par f.
- **Réponse** : aller en **(5 ; 10)** et inspecter.
- **Indice** : 2x + 1 = 11 donne x = 5. Et f(4,5) = 2 × 4,5 + 1 = 10. Les défis de la machine à nombres font retrouver ces deux résultats.
- **Ce qu'on apprend** : Des paillettes d'or dans la mousse, et un mot : « Lis le grand graphique des fées : l'image de 2 par g est mon abscisse, l'antécédent de 4 est mon ordonnée. — Maître Hibou »

### Étape 4 — Maître Hibou (3e)

- **Énoncé** : Maître Hibou. Sur le grand graphique des fées : l'image de 2 par g est son abscisse, l'antécédent de 4 par g est son ordonnée.
- **Réponse** : aller en **(10 ; 8)** et inspecter (témoin : Maître Hibou).
- **Indice** : Va lire le grand graphique. Image de 2 : on part de 2 en bas, on monte jusqu'à la droite, on lit 10. Antécédent de 4 : on part de la hauteur 4, on rejoint la droite, on descend lire 8.
- **Ce qu'on apprend** : « Hou, hou ! J'ai vu filer un farfadet, la baguette sous le bras. La brodeuse sait où il se cache. Son abscisse à elle : la solution de 2x + 1 = 17. Son ordonnée : l'image de 2 par f(x) = 2x + 1. »
- **Question** : Sur un graphique, comment lit-on l'image de 2 ? → **On part de 2 sur l'axe horizontal, on rejoint la courbe, on lit la hauteur** (L'image se lit sur l'axe vertical : on part du nombre sur l'axe horizontal. Partir de l'axe vertical, c'est chercher un antécédent.)

### Étape 5 — Le chat de la brodeuse (3e)

- **Énoncé** : La brodeuse : son abscisse est la solution de 2x + 1 = 17, son ordonnée est l'image de 2 par f(x) = 2x + 1. Elle a perdu son chat : il est au point dont l'abscisse est l'image de 6 par f, et l'ordonnée l'antécédent de 15 par f. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat de la brodeuse. Bon animal en **(13 ; 7)** ; leurres en (13 ; 8), (13 ; 5).
- **Destinataire** : La brodeuse, en (8 ; 5).
- **Indice** : La brodeuse : 2x = 16, donc x = 8 ; f(2) = 5. Elle est en (8 ; 5). Son chat : f(6) = 2 × 6 + 1 = 13 ; et 2x + 1 = 15 donne 2x = 14, x = 7. Il est en (13 ; 7).
- **Ce qu'on apprend** : « Pelote ! » Il était en (13 ; 7). « Merci ! Le farfadet se cache là où 3x − 4 = 2x + 8 pour l'abscisse ; son ordonnée est l'image de 6 par la fonction k(x) = x² − 30. »

### Étape 6 — Le voleur (3e)

- **Énoncé** : Le voleur. Son abscisse : la solution de 3x − 4 = 2x + 8. Son ordonnée : l'image de 6 par k(x) = x² − 30.
- **Réponse** : aller en **(12 ; 6)** et inspecter (témoin : Le Farfadet Filou).
- **Indice** : 3x − 4 = 2x + 8 : on enlève 2x des deux côtés, x − 4 = 8, donc x = 12. Et k(6) = 6² − 30 = 36 − 30 = 6.
- **Ce qu'on apprend** : Le Farfadet Filou, la baguette à la main ! « Je voulais juste transformer mes 3 noisettes en 7, comme la machine… Mais la baguette ne sait faire que des étincelles. Tiens, reprends-la. »

### Manipulations

- ⚙️ **La machine à nombres** (verser un nombre dans) : un réglage à choisir, différent à chaque essai. Le meunier : « Je veux qu'il sorte 7. » Quel nombre verses-tu dans l'entonnoir ? → **3** Le meunier : « Je veux qu'il sorte 11. » Quel nombre verses-tu dans l'entonnoir ? → **5** Le meunier : « Je veux qu'il sorte 17. » Quel nombre verses-tu dans l'entonnoir ? → **8** Le meunier : « Je veux qu'il sorte 3. » Quel nombre verses-tu dans l'entonnoir ? → **1**
- 📈 **Le grand graphique** (lire) : Sur le graphique, quelle est l'image de 2 par g ? → **10** (Pars de 2 sur l'axe horizontal, monte jusqu'à la droite rouge, et lis la hauteur sur l'axe vertical.) : Et quel nombre a pour image 4 ? (C'est l'antécédent de 4.) → **8** (Pars de 4 sur l'axe vertical, va jusqu'à la droite rouge, et descends lire le nombre sur l'axe horizontal.)
- 📖 **Le grimoire** (lire) : Quel nombre manque dans le tableau ? → **14** (D'une colonne à la suivante, x augmente de 1 et h(x) augmente de 3 : h(x) = 3x + 2.)
- 💰 **Le puits aux vœux** (jeter une pièce dans) : On y jette 7 pièces. Combien en rend-il ? → **49** (7² = 7 × 7.) : Il a rendu 81 pièces. Combien en avait-on jeté ? → **9** (Quel nombre positif, multiplié par lui-même, donne 81 ?)
- 🎶 **La harpe des lucioles** (pincer) : Combien de lucioles sur la corde numéro 10 ? → **39** (4 × 10 − 1.)
- ⚗️ **Les fioles de rosée** (transvaser) : casse-tête (obtenir 4 gt avec la fiole de 5 gouttes et la fiole de 3 gouttes)
- 🍄 **Les chapeaux de champignon** (empiler) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- 🌙 **Les pierres de lune** (ramasser) : 5 objets à ramasser. Cinq pierres de lune. Chacune vaut le double de la précédente : 1, 2, 4, 8, 16 écus… 31 écus en tout.
- 🏃 **Course d'orientation** (La fée messagère) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Farfadet le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ☁️ L'île aux nuages — « La couronne du roi des vents »

Identifiant : `nuages` • pièce à retrouver : la couronne • 1 carreau = 2 m • origine dans le coin de l'île

> Bienvenue sur l'île aux nuages, à 3 000 m d'altitude ! On y fabrique le vent, la pluie et les arcs-en-ciel. L'origine du repère est dans le coin de l'île, et 1 carreau = 2 m. Ici, tout marche avec des fonctions linéaires et affines : essaie la machine à vent !

### Étape 1 — Le roi des vents (3e)

- **Énoncé** : Le roi des vents t'attend sur la grande allée, au point (7 ; 4).
- **Réponse** : aller en **(7 ; 4)** et inspecter (témoin : Le roi des vents).
- **Indice** : Abscisse 7, ordonnée 4 : sur l'allée blanche qui monte vers la fontaine.
- **Ce qu'on apprend** : « Une bourrasque a emporté ma couronne ! Va voir la meunière. La machine à vent applique f(x) = 3x − 2 : son abscisse est f(2), son ordonnée est f(4). »

### Étape 2 — La meunière (3e)

- **Énoncé** : La meunière. La machine à vent applique f(x) = 3x − 2 : son abscisse est f(2), son ordonnée est f(4).
- **Réponse** : aller en **(4 ; 10)** et inspecter (témoin : La meunière).
- **Indice** : f(2) = 3 × 2 − 2 = 4 et f(4) = 3 × 4 − 2 = 10. Les défis de la machine à vent t'entraînent à ce calcul.
- **Ce qu'on apprend** : « J'ai vu une plume tomber ! Son abscisse est l'antécédent de 13 par f. Son ordonnée est l'image de 6 par la fonction du moulin, m(x) = 1,5x. »
- **Question** : Par f(x) = 3x − 2, quel est l'antécédent de 13 ? → **5** (3x − 2 = 13 donne 3x = 15, donc x = 5. (37, c'est l'image de 13.))

### Étape 3 — Une plume sur le pré (3e)

- **Énoncé** : Une trace à inspecter. Son abscisse : l'antécédent de 13 par f(x) = 3x − 2. Son ordonnée : l'image de 6 par m(x) = 1,5x.
- **Réponse** : aller en **(5 ; 9)** et inspecter.
- **Indice** : 3x − 2 = 13 donne 3x = 15, x = 5. Et m(6) = 1,5 × 6 = 9.
- **Ce qu'on apprend** : Une plume de la couronne, et un mot : « Lis le graphique du météorologue : l'image de 12 par g est mon abscisse, l'antécédent de 3 est mon ordonnée. — L'astronome »

### Étape 4 — L'astronome (3e)

- **Énoncé** : L'astronome. Sur le graphique du météorologue : l'image de 12 par g est son abscisse, l'antécédent de 3 par g est son ordonnée.
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : L'astronome).
- **Indice** : Va lire le graphique. Image de 12 : on part de 12 en bas, on monte jusqu'à la droite, on lit 8. Antécédent de 3 : on part de la hauteur 3, on rejoint la droite, on descend lire 2.
- **Ce qu'on apprend** : « Dans ma lunette, j'ai vu un voleur courir sous l'arc-en-ciel. Le berger l'a croisé. Son abscisse à lui : la solution de 5x − 7 = 3x + 17. Son ordonnée : l'image de 4 par f(x) = 3x − 2. »
- **Question** : g(x) = 0,5x + 2. Que vaut g(0) ? → **2** (g(0) = 0,5 × 0 + 2 = 2 : c'est la hauteur où la droite coupe l'axe vertical.)

### Étape 5 — Le chien du berger (3e)

- **Énoncé** : Le berger des nuages : abscisse, la solution de 5x − 7 = 3x + 17 ; ordonnée, f(4) avec f(x) = 3x − 2. Son chien : abscisse, l'antécédent de 4 par f ; ordonnée, m(4) avec m(x) = 1,5x. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du berger. Bon animal en **(2 ; 6)** ; leurres en (2 ; 8), (3 ; 6).
- **Destinataire** : Le berger des nuages, en (12 ; 10).
- **Indice** : Le berger : 5x − 3x = 17 + 7, donc 2x = 24, x = 12 ; f(4) = 10. Il est en (12 ; 10). Son chien : 3x − 2 = 4 donne 3x = 6, x = 2 ; m(4) = 1,5 × 4 = 6. Il est en (2 ; 6).
- **Ce qu'on apprend** : « Cumulus ! » Il était en (2 ; 6). « Le voleur s'est caché près de la fontaine. Son abscisse : la solution de 2(x − 3) = x + 4. Son ordonnée : l'image de −1 par k(x) = x² + 6. »

### Étape 6 — Le voleur (3e)

- **Énoncé** : Le voleur. Son abscisse : la solution de 2(x − 3) = x + 4. Son ordonnée : l'image de −1 par k(x) = x² + 6.
- **Réponse** : aller en **(10 ; 7)** et inspecter (témoin : Bourrasque le Filou).
- **Indice** : 2(x − 3) = 2x − 6. Donc 2x − 6 = x + 4 : on enlève x des deux côtés, x − 6 = 4, x = 10. Et k(−1) = (−1)² + 6 = 1 + 6 = 7.
- **Ce qu'on apprend** : Bourrasque le Filou, la couronne sur la tête ! « Je voulais juste savoir ce que ça fait, d'être roi des vents… Elle est trop grande pour moi : elle me tombe sur le nez. Tiens, la voilà. »

### Manipulations

- 🌬️ **Le moulin à vent** (faire tourner) : Combien de sacs en 6 heures ? → **9** (1,5 × 6.) : Combien d'heures faut-il pour 12 sacs ? → **8** (1,5 × x = 12 : on divise 12 par 1,5.)
- 🌡️ **La tour des vents** (consulter) : Quelle température fait-il à l'étage 7 ? → **6** (20 − 2 × 7 = 20 − 14.) : À quel étage fait-il 0 degré ? → **10** (20 − 2x = 0 : il faut que 2x = 20.)
- 🌀 **La machine à vent** (verser un nombre dans) : un réglage à choisir, différent à chaque essai. L'allumeur d'étoiles : « Je veux qu'il sorte 4. » Quel nombre verses-tu dans l'entonnoir ? → **2** L'allumeur d'étoiles : « Je veux qu'il sorte 13. » Quel nombre verses-tu dans l'entonnoir ? → **5** L'allumeur d'étoiles : « Je veux qu'il sorte 10. » Quel nombre verses-tu dans l'entonnoir ? → **4** L'allumeur d'étoiles : « Je veux qu'il sorte −2. » Quel nombre verses-tu dans l'entonnoir ? → **0**
- 📈 **Le graphique du météorologue** (lire) : Sur le graphique, quelle est l'image de 8 par g ? → **6** (Pars de 8 sur l'axe horizontal, monte jusqu'à la droite bleue, et lis la hauteur sur l'axe vertical.) : Quel est l'antécédent de 7 par g ? → **10** (Pars de 7 sur l'axe vertical, va jusqu'à la droite bleue, et descends lire le nombre sur l'axe horizontal.) : La droite coupe l'axe vertical à quelle hauteur ? (C'est g(0).) → **2** (Regarde le point de la droite qui est sur l'axe vertical.)
- 🔢 **L'ardoise du météorologue** (lire) : Quel nombre manque dans le tableau ? → **20** (On passe de la première ligne à la seconde en multipliant par 2,5 : p(x) = 2,5x.)
- 🚿 **Les arrosoirs de pluie** (transvaser) : casse-tête (obtenir 5 L avec l'arrosoir de 7 L et l'arrosoir de 4 L)
- 🌈 **Les anneaux d'arc-en-ciel** (empiler) : casse-tête (tours de Hanoï à 4 disques, 15 coups au moins)
- 🕊️ **Les plumes d'or** (ramasser) : 5 objets à ramasser. Cinq plumes d'or. L'oiseau-tonnerre en perd 3 par jour : en x jours, 3x plumes. Une fonction linéaire de plus !
- 🏃 **Course d'orientation** (La fée messagère) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Zéphyr le courant d'air) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🍭 Le royaume des bonbons — « La recette secrète de la reine Praline »

Identifiant : `bonbons` • pièce à retrouver : la recette • 1 carreau = 2 m • origine dans le coin du royaume

> Bienvenue au royaume des bonbons ! Sucettes géantes, lac de chocolat, château en pain d'épices… L'origine du repère est dans le coin du royaume, et 1 carreau = 2 m. La machine à bonbons suit un programme de calcul : « ajoute 3, puis multiplie par 2 ». Essaie-la !

### Étape 1 — La reine Praline (5e)

- **Énoncé** : La reine Praline t'attend sur l'allée de biscuit, au point (7 ; 3).
- **Réponse** : aller en **(7 ; 3)** et inspecter (témoin : La reine Praline).
- **Indice** : Abscisse 7, ordonnée 3 : sur l'allée claire, là où elle se sépare.
- **Ce qu'on apprend** : « On a volé la recette de mes pralines ! Va voir le confiseur. La machine à bonbons ajoute 3, puis multiplie par 2 : mets-y 2 pour trouver son abscisse, mets-y 0 pour son ordonnée. »

### Étape 2 — Le confiseur (5e)

- **Énoncé** : Le confiseur. La machine à bonbons ajoute 3, puis multiplie par 2. Son abscisse : ce qui sort quand on met 2. Son ordonnée : ce qui sort quand on met 0.
- **Réponse** : aller en **(10 ; 6)** et inspecter (témoin : Le confiseur).
- **Indice** : Avec 2 : (2 + 3) × 2 = 5 × 2 = 10. Avec 0 : (0 + 3) × 2 = 6. Attention : on ajoute d'abord, on multiplie ensuite.
- **Ce qu'on apprend** : « Le voleur a utilisé ma machine : il en est sorti 16. Le nombre qu'il y avait mis est l'abscisse de sa trace. Son ordonnée : les trois quarts de 16. »
- **Question** : La machine ajoute 3, puis multiplie par 2. Il sort 16. Quel nombre avait-on mis ? → **5** (On remonte le programme : 16 ÷ 2 = 8, puis 8 − 3 = 5. Vérification : (5 + 3) × 2 = 16.)

### Étape 3 — Des miettes de praline (5e)

- **Énoncé** : Une trace à inspecter. Son abscisse : le nombre à mettre dans la machine (ajoute 3, puis multiplie par 2) pour qu'il sorte 16. Son ordonnée : les trois quarts de 16.
- **Réponse** : aller en **(5 ; 12)** et inspecter.
- **Indice** : On remonte la machine : 16 ÷ 2 = 8, puis 8 − 3 = 5. Un quart de 16, c'est 4 ; trois quarts : 12.
- **Ce qu'on apprend** : Des miettes de praline, et un papier collant : « Lis le graphique des prix : le prix de 6 sucettes est mon abscisse ; le nombre de sucettes qu'on a pour 3 écus est mon ordonnée. — La marchande »

### Étape 4 — La marchande de sucettes (5e)

- **Énoncé** : La marchande de sucettes. Sur le graphique des prix : le prix de 6 sucettes est son abscisse ; le nombre de sucettes pour 3 écus est son ordonnée.
- **Réponse** : aller en **(9 ; 2)** et inspecter (témoin : La marchande de sucettes).
- **Indice** : Va lire le graphique des prix. Pour 6 sucettes : on part de 6 en bas, on monte jusqu'à la droite, on lit 9. Pour 3 écus : on part de la hauteur 3, on rejoint la droite, on descend lire 2.
- **Ce qu'on apprend** : « J'ai vu passer un gourmand masqué, les poches pleines de papiers. Le pâtissier l'a suivi des yeux. Son abscisse : 25 % de 48. Son ordonnée : les deux tiers de 12. »
- **Question** : Pourquoi peut-on dire que le prix est proportionnel au nombre de sucettes ? → **Les points sont alignés avec l'origine du repère** (Une situation de proportionnalité se reconnaît à des points alignés avec l'origine. Une droite qui monte sans passer par l'origine ne suffit pas.)

### Étape 5 — Le chat du pâtissier (5e)

- **Énoncé** : Le pâtissier : son abscisse vaut 25 % de 48, son ordonnée les deux tiers de 12. Il a perdu son chat : son abscisse vaut 10 % de 20, son ordonnée vaut 4,5 × 2. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chat du pâtissier. Bon animal en **(2 ; 9)** ; leurres en (5 ; 9), (2 ; 5).
- **Destinataire** : Le pâtissier, en (12 ; 8).
- **Indice** : Le pâtissier : 25 %, c'est un quart, 48 ÷ 4 = 12 ; un tiers de 12, c'est 4, deux tiers : 8. Il est en (12 ; 8). Son chat : 10 % de 20, c'est 20 ÷ 10 = 2 ; 4,5 × 2 = 9. Il est en (2 ; 9).
- **Ce qu'on apprend** : « Caramel ! » Il était en (2 ; 9). « Le gourmand masqué se cache près du lac de chocolat. Son abscisse : 7 × 8 − 50. Son ordonnée : le nombre à mettre dans la machine pour qu'il sorte 26. »

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : 7 × 8 − 50. Son ordonnée : le nombre à mettre dans la machine (ajoute 3, puis multiplie par 2) pour qu'il sorte 26.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le Gourmand Masqué).
- **Indice** : 7 × 8 − 50 = 56 − 50 = 6. On remonte la machine : 26 ÷ 2 = 13, puis 13 − 3 = 10.
- **Ce qu'on apprend** : Le Gourmand Masqué, du chocolat jusqu'aux oreilles ! « Je voulais doubler la recette pour en avoir deux fois plus… mais j'ai doublé seulement le sucre. C'était immangeable. Tiens, reprends-la. »

### Manipulations

- 🍬 **La machine à bonbons** (mettre un nombre dans) : un réglage à choisir, différent à chaque essai. Le confiseur : « Je veux qu'il sorte 10. » Quel nombre verses-tu dans l'entonnoir ? → **2** Le confiseur : « Je veux qu'il sorte 6. » Quel nombre verses-tu dans l'entonnoir ? → **0** Le confiseur : « Je veux qu'il sorte 16. » Quel nombre verses-tu dans l'entonnoir ? → **5** Le confiseur : « Je veux qu'il sorte 20. » Quel nombre verses-tu dans l'entonnoir ? → **7**
- 📈 **Le graphique des prix** (lire) : Sur le graphique, combien coûtent 4 sucettes (en écus) ? → **6** (Pars de 4 sur l'axe horizontal, monte jusqu'à la droite rose, et lis le prix sur l'axe vertical.) : Combien de sucettes a-t-on pour 9 écus ? → **6** (Pars de 9 sur l'axe vertical, va jusqu'à la droite rose, et descends lire le nombre de sucettes.) : Quel est le prix d'une seule sucette, en écus ? (Sers-toi du prix de 2 sucettes.) → **1.5** (2 sucettes coûtent 3 écus : une seule coûte la moitié.)
- 📖 **Le livre de recettes** (lire) : Combien d'œufs faut-il pour 40 meringues ? → **10** (Pour 8 meringues il faut 2 œufs : on divise par 4. Ou bien : 40 meringues, c'est 16 + 24.)
- ⚖️ **Le pèse-bonbons** (peser sur) : Un quart des 60 bonbons sont à la fraise. Combien cela fait-il ? → **15** (Un quart : on divise par 4.) : 20 % des 60 bonbons sont au citron. Combien cela fait-il ? → **12** (10 % de 60, c'est 6. 20 %, c'est le double.) : Les deux tiers des 60 bonbons sont enrobés de sucre. Combien cela fait-il ? → **40** (Un tiers de 60, c'est 20. Deux tiers : 2 × 20.)
- 🍋 **La fontaine de limonade** (remplir un verre à) : Combien de centilitres dans un seul verre ? → **15** (45 ÷ 3.) : Combien de centilitres pour 7 verres ? → **105** (7 × 15.)
- 🍯 **Les pots de sirop** (transvaser) : casse-tête (obtenir 2 L avec le pot de 8 L et le pot de 5 L)
- 🎂 **Le gâteau à étages** (déplacer) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- ✨ **Les dragées dorées** (ramasser) : 5 objets à ramasser. Cinq dragées dorées. À 3 écus les 2 dragées, les cinq valent 7,5 écus : c'est encore de la proportionnalité.
- 🏃 **Course d'orientation** (Le petit mitron) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Croque-Noisette) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🐚 La cité sous les mers — « Le trident du roi Triton »

Identifiant : `abysses` • pièce à retrouver : le trident • 1 carreau = 2 m • origine dans le coin de la cité

> Bienvenue dans la cité sous les mers, à 40 m sous la surface ! Maisons-bulles, coraux, colonnes englouties… L'origine du repère est dans le coin de la cité, et 1 carreau = 2 m. Ici, on compte avec des nombres négatifs : essaie la machine à bulles !

### Étape 1 — Le roi Triton (4e)

- **Énoncé** : Le roi Triton t'attend sur l'allée de coquillages, au point (7 ; 4).
- **Réponse** : aller en **(7 ; 4)** et inspecter (témoin : Le roi Triton).
- **Indice** : Abscisse 7, ordonnée 4 : là où l'allée se sépare.
- **Ce qu'on apprend** : « Mon trident a disparu ! Va voir la gardienne des bulles. Sa machine applique f(x) = −2x + 8 : son abscisse est f(−1), son ordonnée est f(1). »

### Étape 2 — La gardienne des bulles (4e)

- **Énoncé** : La gardienne des bulles. Sa machine applique f(x) = −2x + 8 : son abscisse est f(−1), son ordonnée est f(1).
- **Réponse** : aller en **(10 ; 6)** et inspecter (témoin : La gardienne des bulles).
- **Indice** : f(−1) = −2 × (−1) + 8 = 2 + 8 = 10. f(1) = −2 × 1 + 8 = −2 + 8 = 6. Attention au produit de deux négatifs !
- **Ce qu'on apprend** : « Quelqu'un a fait tourner ma machine cette nuit : il n'en est sorti aucune bulle, zéro ! Le nombre qu'il a versé est l'abscisse de sa trace. Son ordonnée est l'image de −2. »
- **Question** : Par f(x) = −2x + 8, quel nombre a pour image 0 ? → **4** (−2x + 8 = 0 donne −2x = −8, donc x = 4. (8, c'est l'image de 0.))

### Étape 3 — Des écailles dans le sable (4e)

- **Énoncé** : Une trace à inspecter. Son abscisse : le nombre dont l'image par f(x) = −2x + 8 est 0. Son ordonnée : l'image de −2 par f.
- **Réponse** : aller en **(4 ; 12)** et inspecter.
- **Indice** : −2x + 8 = 0 : il faut que 2x = 8, donc x = 4. Et f(−2) = −2 × (−2) + 8 = 4 + 8 = 12.
- **Ce qu'on apprend** : Des écailles brillantes, et un galet gravé : « Lis le graphique des plongeurs : l'image de 4 par g est mon abscisse, l'antécédent de 9 est mon ordonnée. — Le scaphandrier »

### Étape 4 — Le scaphandrier (4e)

- **Énoncé** : Le scaphandrier. Sur le graphique des plongeurs : l'image de 4 par g est son abscisse, l'antécédent de 9 par g est son ordonnée.
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : Le scaphandrier).
- **Indice** : Va lire le graphique. Image de 4 : on part de 4 en bas, on monte jusqu'à la droite, on lit 8. Antécédent de 9 : on part de la hauteur 9, on rejoint la droite, on descend lire 2.
- **Ce qu'on apprend** : « Par mon hublot, j'ai vu une ombre filer entre les coraux. La dresseuse l'a vue aussi. Son abscisse : −5 + 17. Son ordonnée : −3 × (−3) − 2. »
- **Question** : Combien vaut −3 × (−3) − 2 ? → **7** (Le produit de deux négatifs est positif : −3 × (−3) = 9. Puis 9 − 2 = 7.)

### Étape 5 — Le poisson-chat de la dresseuse (4e)

- **Énoncé** : La dresseuse : abscisse, −5 + 17 ; ordonnée, −3 × (−3) − 2. Son poisson-chat s'est sauvé : abscisse, la solution de 3x + 2 = 11 ; ordonnée, l'image de −0,5 par f(x) = −2x + 8. Trois se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le poisson-chat de la dresseuse. Bon animal en **(3 ; 9)** ; leurres en (3 ; 7), (5 ; 9).
- **Destinataire** : La dresseuse, en (12 ; 7).
- **Indice** : La dresseuse : −5 + 17 = 12 ; −3 × (−3) − 2 = 9 − 2 = 7. Elle est en (12 ; 7). Son poisson-chat : 3x = 9, x = 3 ; f(−0,5) = −2 × (−0,5) + 8 = 1 + 8 = 9. Il est en (3 ; 9).
- **Ce qu'on apprend** : « Moustache ! » Il était en (3 ; 9). « L'ombre se cache derrière le graphique. Son abscisse : l'image de 3 par k(x) = x² − 3. Son ordonnée : la solution de 2x − 9 = x + 1. »

### Étape 6 — Le voleur (4e)

- **Énoncé** : Le voleur. Son abscisse : l'image de 3 par k(x) = x² − 3. Son ordonnée : la solution de 2x − 9 = x + 1.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : La Murène Masquée).
- **Indice** : k(3) = 3² − 3 = 9 − 3 = 6. Pour l'équation : on enlève x des deux côtés, x − 9 = 1, donc x = 10.
- **Ce qu'on apprend** : La Murène Masquée, le trident entre les dents ! « Ve voulais vuste me curer les dents avec… » Elle le lâche. « Pardon. Il est trop lourd, de toute façon : il me faisait couler. »

### Manipulations

- 💦 **La machine à bulles** (verser un nombre dans) : un réglage à choisir, différent à chaque essai. La gardienne des bulles : « Je veux qu'il sorte 6. » Quel nombre verses-tu dans l'entonnoir ? → **1** La gardienne des bulles : « Je veux qu'il sorte 10. » Quel nombre verses-tu dans l'entonnoir ? → **−1** La gardienne des bulles : « Je veux qu'il sorte 0. » Quel nombre verses-tu dans l'entonnoir ? → **4** La gardienne des bulles : « Je veux qu'il sorte −2. » Quel nombre verses-tu dans l'entonnoir ? → **5**
- 📈 **Le graphique des plongeurs** (lire) : Sur le graphique, quelle est l'image de 4 par g ? → **8** (Pars de 4 sur l'axe horizontal, monte jusqu'à la droite verte, et lis la hauteur sur l'axe vertical.) : Quel est l'antécédent de 6 par g ? → **8** (Pars de 6 sur l'axe vertical, va jusqu'à la droite verte, et descends lire le nombre sur l'axe horizontal.) : Quand x augmente de 2, de combien g(x) diminue-t-il ? → **1** (Compare g(0) = 10 et g(2) = 9.)
- 🗿 **La stèle gravée** (déchiffrer) : Quel nombre manque dans le tableau ? → **-9** (Chaque nombre de la seconde ligne est celui du dessus multiplié par −3 : h(x) = −3x.)
- 🗺️ **Le profondimètre** (lire) : Un plongeur part de la cité (−40 m) et monte de 15 m. À quelle altitude est-il ? → **-25** (−40 + 15 : on se rapproche de 0.) : De −25 m, il redescend de 30 m. Quelle est son altitude ? → **-55** (−25 − 30 : on s'éloigne encore de 0.) : La fosse est à −120 m. Combien de mètres sous la cité (−40 m) se trouve-t-elle ? → **80** (L'écart entre −40 et −120 : −40 − (−120).)
- 🎶 **L'orgue de coquillages** (jouer de) : Quelle note joue le tuyau numéro 3 ? → **-1** (2 × 3 − 7 = 6 − 7.) : Quel tuyau joue la note 9 ? → **8** (2n − 7 = 9 : il faut que 2n = 16.)
- 🏊 **Les bonbonnes d'air** (transvaser) : casse-tête (obtenir 4 L avec la bonbonne de 7 L et la bonbonne de 5 L)
- 🐚 **Les anneaux de corail** (empiler) : casse-tête (tours de Hanoï à 4 disques, 15 coups au moins)
- ⚪ **Les perles** (ramasser) : 5 objets à ramasser. Cinq perles. La première vaut −2 (elle est fêlée), puis chacune vaut 3 de plus : −2, 1, 4, 7, 10… 20 écus en tout.
- 🏃 **Course d'orientation** (La petite messagère) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Bernard le crabe pressé) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ❄️ Le château des glaces — « Le sceptre de la reine des neiges »

Identifiant : `glaces` • pièce à retrouver : le sceptre • 1 carreau = 2 m • origine dans le coin de la banquise

> Bienvenue au château des glaces, sous l'aurore boréale ! Igloos, patinoire, manchots… Le château se dresse sur une terrasse de glace : on y monte par les escaliers. L'origine du repère est dans le coin de la banquise, et 1 carreau = 2 m. La machine à flocons suit un programme de calcul : « prends la moitié, puis ajoute 1,5 ». Essaie-la !

### Étape 1 — La reine des neiges (6e)

- **Énoncé** : La reine des neiges t'attend sur le sentier damé, au point (7 ; 3).
- **Réponse** : aller en **(7 ; 3)** et inspecter (témoin : La reine des neiges).
- **Indice** : Abscisse 7, ordonnée 3 : sur le sentier qui monte tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Mon sceptre a disparu pendant la veillée ! Va voir le pêcheur. La machine à flocons prend la moitié, puis ajoute 1,5 : mets-y 7 pour trouver son abscisse, mets-y 5 pour son ordonnée. »

### Étape 2 — Le pêcheur (6e)

- **Énoncé** : Le pêcheur. La machine à flocons prend la moitié, puis ajoute 1,5. Son abscisse : ce qui sort quand on met 7. Son ordonnée : ce qui sort quand on met 5.
- **Réponse** : aller en **(5 ; 4)** et inspecter (témoin : Le pêcheur).
- **Indice** : Avec 7 : la moitié est 3,5, et 3,5 + 1,5 = 5. Avec 5 : la moitié est 2,5, et 2,5 + 1,5 = 4.
- **Ce qu'on apprend** : « Quelqu'un s'est servi de ma machine : il en est sorti 2,5. Le nombre qu'il y avait mis est l'abscisse de sa trace. Son ordonnée : 0,1 × 100. »
- **Question** : La machine prend la moitié, puis ajoute 1,5. Il sort 2,5. Quel nombre avait-on mis ? → **2** (On remonte le programme : 2,5 − 1,5 = 1, puis le double de 1 est 2. Vérification : 2 ÷ 2 + 1,5 = 2,5.)

### Étape 3 — Des traces dans la neige (6e)

- **Énoncé** : Une trace à inspecter. Son abscisse : le nombre à mettre dans la machine (la moitié, puis ajoute 1,5) pour qu'il sorte 2,5. Son ordonnée : 0,1 × 100.
- **Réponse** : aller en **(2 ; 10)** et inspecter.
- **Indice** : On remonte la machine : 2,5 − 1,5 = 1, et le double de 1 est 2. Puis 0,1 × 100 = 10 : la virgule se décale de deux rangs.
- **Ce qu'on apprend** : Des traces de pattes, et un glaçon gravé : « Lis le graphique des températures : la température à 5 h est mon abscisse, celle à 6 h est mon ordonnée. Je suis là-haut, sur la terrasse. — Le gardien »

### Étape 4 — Le gardien du château (6e)

- **Énoncé** : Le gardien du château, sur la terrasse. Sur le graphique des températures : la température à 5 h est son abscisse, la température à 6 h est son ordonnée.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le gardien du château).
- **Indice** : Va lire le graphique. À 5 h : on part de 5 en bas, on monte jusqu'à la ligne, on lit 9. À 6 h, la ligne est restée à la même hauteur : 9 aussi. Puis monte par un escalier.
- **Ce qu'on apprend** : « Du haut de ma terrasse, j'ai vu filer une ombre blanche. La patineuse l'a croisée, en bas. Son abscisse : 4,5 + 6,5. Son ordonnée : l'abscisse du reflet du point d'abscisse 4 dans un miroir dressé sur la droite d'abscisse 5. »
- **Question** : Un point d'abscisse 4 se reflète dans un miroir dressé sur la droite d'abscisse 5. Quelle est l'abscisse du reflet ? → **6** (Le point est à 1 carreau du miroir (5 − 4). Son reflet est à 1 carreau de l'autre côté : 5 + 1 = 6.)

### Étape 5 — Le chien de traîneau (6e)

- **Énoncé** : La patineuse : abscisse, 4,5 + 6,5 ; ordonnée, l'abscisse du reflet du point d'abscisse 4 dans un miroir dressé sur la droite d'abscisse 5. Son chien : abscisse, le nombre d'heures dans 240 minutes ; ordonnée, 0,7 × 10. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de traîneau. Bon animal en **(4 ; 7)** ; leurres en (2 ; 7), (4 ; 9).
- **Destinataire** : La patineuse, en (11 ; 6).
- **Indice** : La patineuse : 4,5 + 6,5 = 11 ; le reflet est en 5 + 1 = 6. Elle est en (11 ; 6). Son chien : 240 minutes, c'est 4 fois 60 minutes, donc 4 heures ; 0,7 × 10 = 7. Il est en (4 ; 7).
- **Ce qu'on apprend** : « Flocon ! » Il était en (4 ; 7). « L'ombre blanche se cache derrière le château, sur la terrasse. Son abscisse : 6,4 + 6,6. Son ordonnée : le nombre de minutes entre 8 h 55 et 9 h 05. »

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur, sur la terrasse du château. Son abscisse : 6,4 + 6,6. Son ordonnée : le nombre de minutes entre 8 h 55 et 9 h 05.
- **Réponse** : aller en **(13 ; 10)** et inspecter (témoin : Le Yéti Frileux).
- **Indice** : 6,4 + 6,6 = 13 : 4 dixièmes et 6 dixièmes font une unité, et 6 + 6 + 1 = 13. De 8 h 55 à 9 h, 5 minutes ; de 9 h à 9 h 05, encore 5 : 10 minutes.
- **Ce qu'on apprend** : Le Yéti Frileux, le sceptre serré contre lui ! « Je croyais qu'il réchauffait… Il fait encore plus froid quand on le tient ! Reprends-le, et dis à la reine que je voulais juste une écharpe. »

### Manipulations

- ❄️ **La machine à flocons** (verser un nombre dans) : un réglage à choisir, différent à chaque essai. Le pêcheur : « Je veux qu'il sorte 3. » Quel nombre verses-tu dans l'entonnoir ? → **3** Le pêcheur : « Je veux qu'il sorte 4. » Quel nombre verses-tu dans l'entonnoir ? → **5** Le pêcheur : « Je veux qu'il sorte 6. » Quel nombre verses-tu dans l'entonnoir ? → **9** Le pêcheur : « Je veux qu'il sorte 2. » Quel nombre verses-tu dans l'entonnoir ? → **1**
- 📈 **Le graphique des températures** (lire) : Sur le graphique, quelle température fait-il à 4 h (en degrés) ? → **8** (Pars de 4 sur l'axe horizontal, monte jusqu'à la ligne bleue, et lis la hauteur sur l'axe vertical.) : Quelle est la température la plus haute de la matinée ? → **9** (Cherche le point le plus haut de la ligne, puis lis sa hauteur.) : À quelle heure la température atteint-elle 9 degrés pour la première fois ? → **5** (Pars de 9 sur l'axe vertical, va jusqu'à la ligne, et descends lire l'heure.)
- ⛸️ **Les tarifs de la patinoire** (lire) : Combien coûtent 10 tours de piste (en écus) ? → **25** (Un tour coûte 2,5 écus. Pour 10 tours : 2,5 × 10, la virgule se décale d'un rang.)
- ⏳ **Le sablier de glace** (retourner) : La veillée dure 1 h 45 min. Combien de minutes cela fait-il ? → **105** (60 + 45.) : Le conte dure 150 minutes : c'est 2 heures et combien de minutes ? → **30** (2 heures, c'est 120 minutes. Il reste 150 − 120.) : La pêche commence à 8 h 50 et finit à 9 h 20. Combien de minutes dure-t-elle ? → **30** (De 8 h 50 à 9 h : 10 minutes. Puis encore 20 minutes.)
- 👀 **Le miroir de glace** (se regarder dans) : Un flocon est au point d'abscisse 3. Quelle est l'abscisse de son reflet ? → **7** (Le flocon est à 2 carreaux du miroir. Son reflet aussi, de l'autre côté : 5 + 2.) : Un manchot voit son reflet au point d'abscisse 9. Quelle est son abscisse à lui ? → **1** (Le reflet est à 4 carreaux du miroir : le manchot aussi, de l'autre côté. 5 − 4.)
- 💧 **Les seaux d'eau glacée** (transvaser) : casse-tête (obtenir 1 L avec le seau de 5 L et le seau de 3 L)
- ❄️ **Les blocs de l'igloo** (empiler) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- ❄️ **Les flocons de cristal** (ramasser) : 5 objets à ramasser. Cinq flocons de cristal de 0,4 g chacun : 5 × 0,4 = 2 g tout juste.
- 🏃 **Course d'orientation** (La petite patineuse) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Glaçon le renard blanc) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🤖 La planète des robots — « La puce du robot-chef »

Identifiant : `robots` • pièce à retrouver : la puce • 1 carreau = 2 m • origine dans le coin de la base

> Bienvenue sur la planète des robots ! Usine à coupole, fusée, capsules, deux pistes qui se croisent… L'origine du repère est dans le coin de la base, et 1 carreau = 2 m. Ici, on compte en puissances et l'on parle avec des lettres : essaie la machine à boulons, f(x) = 3(x + 2) !

### Étape 1 — Le robot-chef (4e)

- **Énoncé** : Le robot-chef t'attend au croisement des deux pistes claires, au point (7 ; 5).
- **Réponse** : aller en **(7 ; 5)** et inspecter (témoin : Le robot-chef).
- **Indice** : Abscisse 7, ordonnée 5 : là où les pistes se croisent.
- **Ce qu'on apprend** : « Bip… Ma puce mémoire a disparu. Je ne sais plus compter ! Va voir l'ingénieure. Son abscisse : 10⁴ ÷ 10³. Son ordonnée : le nombre x pour lequel f(x) = 21, avec f(x) = 3(x + 2). »

### Étape 2 — L'ingénieure (4e)

- **Énoncé** : L'ingénieure. Son abscisse : 10⁴ ÷ 10³. Son ordonnée : le nombre x pour lequel f(x) = 21, avec la machine à boulons f(x) = 3(x + 2).
- **Réponse** : aller en **(10 ; 5)** et inspecter (témoin : L'ingénieure).
- **Indice** : 10⁴ ÷ 10³ = 10 000 ÷ 1 000 = 10. Pour f(x) = 21, on remonte la machine : 21 ÷ 3 = 7, puis 7 − 2 = 5.
- **Ce qu'on apprend** : « Le voleur a laissé une trace d'huile. Son abscisse : f(−1). Son ordonnée : f(2), avec f(x) = 3(x + 2). »
- **Question** : Quelle expression est égale à 3(x + 2) pour tous les nombres x ? → **3x + 6** (On distribue : 3 × x + 3 × 2 = 3x + 6. Oublier de multiplier le 2 par 3 donne 3x + 2, qui est faux.)

### Étape 3 — Une flaque d'huile (4e)

- **Énoncé** : Une trace à inspecter. Son abscisse : f(−1). Son ordonnée : f(2), avec f(x) = 3(x + 2).
- **Réponse** : aller en **(3 ; 12)** et inspecter.
- **Indice** : f(−1) = 3 × (−1 + 2) = 3 × 1 = 3. Et f(2) = 3 × (2 + 2) = 3 × 4 = 12.
- **Ce qu'on apprend** : Une flaque d'huile, et un boulon gravé : « Lis le graphique du saut : l'image de 2 par p est mon abscisse ; l'image de 4 par p est mon ordonnée. — Le mécano »

### Étape 4 — Le mécano (3e)

- **Énoncé** : Le mécano. Sur le graphique du saut : l'image de 2 par p est son abscisse ; l'image de 4 par p est son ordonnée.
- **Réponse** : aller en **(2 ; 8)** et inspecter (témoin : Le mécano).
- **Indice** : Va lire le graphique. Image de 2 : on part de 2 en bas, on monte jusqu'à la courbe, on lit 2. Image de 4 : on part de 4, on monte, on lit 8.
- **Ce qu'on apprend** : « J'ai vu un petit robot filer avec la puce. L'opératrice l'a suivi sur ses écrans. Son abscisse : la valeur de 5x − 4 pour x = 3. Son ordonnée : 2³ + 2. »
- **Question** : Combien vaut 2³ ? → **8** (2³ = 2 × 2 × 2 = 8. (6, c'est 2 × 3 : l'exposant ne se multiplie pas.))

### Étape 5 — Le robot-chien de l'opératrice (4e)

- **Énoncé** : L'opératrice : abscisse, la valeur de 5x − 4 pour x = 3 ; ordonnée, 2³ + 2. Son robot-chien : abscisse, la solution de 4x − 5 = 15 ; ordonnée, 2² − 1. Trois se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le robot-chien de l'opératrice. Bon animal en **(5 ; 3)** ; leurres en (3 ; 5), (5 ; 7).
- **Destinataire** : L'opératrice, en (11 ; 10).
- **Indice** : L'opératrice : 5 × 3 − 4 = 11 ; 2³ + 2 = 8 + 2 = 10. Elle est en (11 ; 10). Son robot-chien : 4x = 20, donc x = 5 ; 2² − 1 = 4 − 1 = 3. Il est en (5 ; 3).
- **Ce qu'on apprend** : « Octet ! » Il était en (5 ; 3). « Le voleur se cache derrière l'usine. Son abscisse : la valeur de x² − 3x − 1 pour x = 5. Son ordonnée : 2⁴ − 3. »

### Étape 6 — Le voleur (3e)

- **Énoncé** : Le voleur. Son abscisse : la valeur de x² − 3x − 1 pour x = 5. Son ordonnée : 2⁴ − 3.
- **Réponse** : aller en **(9 ; 13)** et inspecter (témoin : Court-Circuit).
- **Indice** : 5² − 3 × 5 − 1 = 25 − 15 − 1 = 9. Et 2⁴ − 3 = 16 − 3 = 13.
- **Ce qu'on apprend** : Court-Circuit, la puce collée sur le front ! « Je voulais devenir aussi malin que le chef… Mais avec sa puce, je sais seulement compter jusqu'à 2¹⁰, et ça ne sert à rien pour danser. Reprends-la. »

### Manipulations

- 🔩 **La machine à boulons** (verser un nombre dans) : un réglage à choisir, différent à chaque essai. L'ingénieure : « Je veux qu'il sorte 12. » Quel nombre verses-tu dans l'entonnoir ? → **2** L'ingénieure : « Je veux qu'il sorte 6. » Quel nombre verses-tu dans l'entonnoir ? → **0** L'ingénieure : « Je veux qu'il sorte 21. » Quel nombre verses-tu dans l'entonnoir ? → **5** L'ingénieure : « Je veux qu'il sorte 0. » Quel nombre verses-tu dans l'entonnoir ? → **−2**
- 📈 **Le graphique du saut** (lire) : Sur le graphique, quelle est l'image de 4 par p ? → **8** (Pars de 4 sur l'axe horizontal, monte jusqu'à la courbe, et lis la hauteur sur l'axe vertical.) : Quel nombre positif a pour image 2 ? → **2** (Pars de 2 sur l'axe vertical, va jusqu'à la courbe, et descends lire le nombre sur l'axe horizontal.) : p(x) = 0,5x². Calcule p(6), qui sort du graphique. → **18** (6² = 36, et la moitié de 36 est 18.)
- 🖥️ **L'écran de l'usine** (lire) : Combien de robots le jour 5 ? → **32** (On double à chaque jour : 16 × 2. C'est 2⁵ = 2 × 2 × 2 × 2 × 2.) : Quel jour l'usine fabrique-t-elle 128 robots ? → **7** (32, puis 64, puis 128 : compte les jours.)
- ⚡ **Le compteur d'énergie** (relever) : La fusée consomme 10⁴ unités. Écris ce nombre. → **10000** (10 × 10 × 10 × 10 : un 1 suivi de quatre zéros.) : L'usine consomme 5 × 10² unités. Combien cela fait-il ? → **500** (10² = 100, et 5 × 100.) : Combien vaut 10⁵ ÷ 10³ ? → **100** (100 000 ÷ 1 000. On peut aussi soustraire les exposants : 5 − 3 = 2, donc 10².)
- 🤖 **Le robot calculateur** (interroger) : Pour x = 4, combien vaut 2(x + 5) ? → **18** (D'abord la parenthèse : 4 + 5 = 9. Puis 2 × 9.) : Pour x = 2, combien vaut 3x + 4x ? → **14** (3x + 4x = 7x. Pour x = 2 : 7 × 2.) : Pour x = 3, combien vaut x² − 2x ? → **3** (3² = 9 et 2 × 3 = 6. Puis 9 − 6.)
- 🛢️ **Les bidons d'huile** (transvaser) : casse-tête (obtenir 4 L avec le bidon de 6 L et le bidon de 5 L)
- ⚙️ **Les engrenages** (empiler) : casse-tête (tours de Hanoï à 4 disques, 15 coups au moins)
- 🔩 **Les boulons d'or** (ramasser) : 5 objets à ramasser. Cinq boulons d'or. Le premier vaut 3 écus, et chacun vaut 3 fois le précédent : 3, 9, 27, 81, 243. Le dernier vaut 3⁵ écus.
- 🏃 **Course d'orientation** (Le robot coursier) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Bip-Bip le robot farceur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🦕 Le pays des dinosaures — « L'œuf doré du maiasaura »

Identifiant : `dinos` • pièce à retrouver : l'œuf doré • 1 carreau = 2 m • origine dans le coin de la vallée

> Bienvenue au pays des dinosaures ! Un volcan qui fume, un diplodocus qui broute, des nids pleins d'œufs… L'origine du repère est dans le coin de la vallée, et 1 carreau = 2 m. Ici, on compte en milliers et en millions : essaie la machine à compter les siècles !

### Étape 1 — L'archéologue (6e)

- **Énoncé** : L'archéologue t'attend au début de la piste de terre, au point (2 ; 2).
- **Réponse** : aller en **(2 ; 2)** et inspecter (témoin : L'archéologue).
- **Indice** : Abscisse 2, ordonnée 2 : tout près de l'entrée de la vallée.
- **Ce qu'on apprend** : « L'œuf doré a disparu du nid ! Va voir la botaniste. Son abscisse : le nombre de milliers dans 11 400. Son ordonnée : le chiffre des centaines de 23 468. »

### Étape 2 — La botaniste (6e)

- **Énoncé** : La botaniste. Son abscisse : le nombre de milliers dans 11 400. Son ordonnée : le chiffre des centaines de 23 468.
- **Réponse** : aller en **(11 ; 4)** et inspecter (témoin : La botaniste).
- **Indice** : 11 400, c'est 11 milliers et 400 unités : 11. Dans 23 468, le chiffre des centaines est 4 (celui des milliers est 3).
- **Ce qu'on apprend** : « Le voleur a laissé une empreinte. Sur ma carte, 1 cm représente 3 m : son abscisse est la longueur, en centimètres, d'un dinosaure de 15 m. Son ordonnée : 8 000 ÷ 1 000. »
- **Question** : Dans 11 400, quel est le nombre de milliers ? → **11** (11 400 = 11 milliers + 400. Le chiffre des milliers est 1, mais le nombre de milliers est 11.)

### Étape 3 — Une empreinte à trois doigts (6e)

- **Énoncé** : Une trace à inspecter. À l'échelle « 1 cm pour 3 m », son abscisse est la longueur, en centimètres, d'un dinosaure de 15 m. Son ordonnée : 8 000 ÷ 1 000.
- **Réponse** : aller en **(5 ; 8)** et inspecter.
- **Indice** : 15 m, c'est 5 fois 3 m : 5 cm sur la carte. Et 8 000 ÷ 1 000 = 8 : on enlève trois zéros.
- **Ce qu'on apprend** : Une empreinte à trois doigts, et un bout d'écorce gravé : « Lis le graphique de croissance : la taille à 3 mois est mon abscisse ; l'âge où le bébé mesure 10 dm est mon ordonnée. — Le guide »

### Étape 4 — Le guide (5e)

- **Énoncé** : Le guide. Sur le graphique de croissance : la taille du bébé à 3 mois est son abscisse ; l'âge où il mesure 10 dm est son ordonnée.
- **Réponse** : aller en **(6 ; 5)** et inspecter (témoin : Le guide).
- **Indice** : Va lire le graphique. À 3 mois : on part de 3 en bas, on monte jusqu'à la droite, on lit 6. Pour 10 dm : on part de la hauteur 10, on rejoint la droite, on descend lire 5.
- **Ce qu'on apprend** : « J'ai vu une ombre filer vers la mare, un œuf sous le bras. La chamane l'a aperçue. Son abscisse : 800 ÷ 100. Son ordonnée : le nombre de centaines dans 1 100. »
- **Question** : Combien vaut 800 ÷ 100 ? → **8** (Diviser par 100, c'est faire reculer chaque chiffre de deux rangs : 800 ÷ 100 = 8.)

### Étape 5 — Le bébé tricératops (6e)

- **Énoncé** : La chamane : abscisse, 800 ÷ 100 ; ordonnée, le nombre de centaines dans 1 100. Son bébé tricératops : abscisse, le nombre de millions dans 9 000 000 ; ordonnée, le nombre de centaines dans 50 dizaines. Trois se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le bébé tricératops. Bon animal en **(9 ; 5)** ; leurres en (11 ; 7), (3 ; 9).
- **Destinataire** : La chamane, en (8 ; 11).
- **Indice** : La chamane : 800 ÷ 100 = 8 ; 1 100, c'est 11 centaines. Elle est en (8 ; 11). Son tricératops : 9 000 000, c'est 9 millions ; 50 dizaines font 500, soit 5 centaines. Il est en (9 ; 5).
- **Ce qu'on apprend** : « Tricot ! » Il était en (9 ; 5). « L'ombre se cache au bord de la mare. À l'échelle « 1 cm pour 2 m », son abscisse est la longueur, en centimètres, d'un diplodocus de 26 m. Son ordonnée : le nombre de dizaines dans 110. »

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur. À l'échelle « 1 cm pour 2 m », son abscisse est la longueur, en centimètres, d'un diplodocus de 26 m. Son ordonnée : le nombre de dizaines dans 110.
- **Réponse** : aller en **(13 ; 11)** et inspecter (témoin : L'Oviraptor Masqué).
- **Indice** : 26 m, c'est 13 fois 2 m : 13 cm sur la carte. Et 110, c'est 11 dizaines.
- **Ce qu'on apprend** : L'Oviraptor Masqué, l'œuf doré dans les bras ! « Mon nom veut dire voleur d'œufs, alors j'ai cru que c'était mon métier… Mais celui-ci est en or : impossible de le couver. Reprends-le. »

### Manipulations

- 🦕 **La machine à compter les siècles** (verser un nombre dans) : un réglage à choisir, différent à chaque essai. L'archéologue : « Je veux qu'il sorte 4 000. » Quel nombre verses-tu dans l'entonnoir ? → **4** L'archéologue : « Je veux qu'il sorte 12 000. » Quel nombre verses-tu dans l'entonnoir ? → **12** L'archéologue : « Je veux qu'il sorte 4 500. » Quel nombre verses-tu dans l'entonnoir ? → **4,5** L'archéologue : « Je veux qu'il sorte 300. » Quel nombre verses-tu dans l'entonnoir ? → **0,3**
- 📈 **Le graphique de croissance** (lire) : Sur le graphique, quelle est la taille du bébé à 4 mois (en dm) ? → **8** (Pars de 4 sur l'axe horizontal, monte jusqu'à la droite verte, et lis la taille sur l'axe vertical.) : À quel âge (en mois) mesure-t-il 4 dm ? → **2** (Pars de 4 sur l'axe vertical, va jusqu'à la droite verte, et descends lire l'âge.) : De combien de décimètres grandit-il chaque mois ? → **2** (À 1 mois il mesure 2 dm, à 2 mois 4 dm, à 3 mois 6 dm…)
- 📒 **Le carnet des nids** (lire) : Combien d'œufs dans 5 nids ? → **60** (Un nid contient 12 œufs. Cinq nids : 5 × 12, ou bien les œufs de 2 nids plus ceux de 3 nids.)
- 📏 **La frise du temps** (lire) : Dans 66 000 000, combien y a-t-il de millions ? → **66** (Un million s'écrit 1 000 000 : on enlève les six derniers zéros.) : Pendant combien de millions d'années les dinosaures ont-ils vécu ? → **164** (230 millions − 66 millions.) : Dans le nombre 230 000 000, quel est le chiffre des dizaines de millions ? → **3** (Les classes : 230 millions, 000 mille, 000 unités. Dans 230, le chiffre des dizaines est 3.)
- 🦖 **Le squelette à l'échelle** (mesurer) : La maquette mesure 3 cm de long. Quelle est la vraie longueur du tyrannosaure, en mètres ? → **12** (1 cm pour 4 m : 3 cm, c'est 3 × 4.) : Un diplodocus de 28 m : combien de centimètres sur une maquette à la même échelle ? → **7** (28 ÷ 4.)
- 🥥 **Les calebasses** (transvaser) : casse-tête (obtenir 2 L avec la calebasse de 4 L et la calebasse de 3 L)
- 🦕 **Les vertèbres** (empiler) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- 🦖 **Les dents de dinosaure** (ramasser) : 5 objets à ramasser. Cinq dents de tyrannosaure de 15 cm chacune : 75 cm en tout, soit 7,5 dm.
- 🏃 **Course d'orientation** (La jeune paléontologue) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Compso le petit dinosaure) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## ⚡ Affaires express : modèles

Chaque affaire est générée au hasard à partir d'un modèle (src/game/express-cases.js). Le défi du jour utilise les mêmes modèles, tirés à partir de la date.

| Modèle | Niveaux | Ville | Compétence |
|---|---|---|---|
| `reperage` | 6e | toutes sauf Pythagoria | Se repérer dans un plan |
| `lecture` | 6e | toutes sauf Pythagoria | Se repérer dans un plan |
| `trajet` | 6e | toutes sauf Pythagoria | Calculer un déplacement |
| `affiche` | 6e, 5e | toutes sauf Pythagoria | Se repérer dans un plan |
| `chasse` | 6e, 5e | toutes sauf Pythagoria | Se repérer dans un plan |
| `carreaux` | 6e | toutes sauf Pythagoria | Calculer un déplacement |
| `quelLieu` | 6e | toutes sauf Pythagoria | Se repérer dans un plan |
| `symAxe` | 6e, 5e | toutes sauf Pythagoria | Symétrique par rapport à une droite |
| `milieuDroit` | 6e | toutes sauf Pythagoria | Milieu d'un segment |
| `milieu` | 5e, 4e | toutes sauf Pythagoria | Milieu d'un segment |
| `symCentre` | 5e, 4e | toutes sauf Pythagoria | Symétrique par rapport à un point |
| `relatifs` | 5e | toutes sauf Pythagoria | Additionner des nombres relatifs |
| `mediatrice` | 5e, 4e | toutes sauf Pythagoria | Médiatrice : à égale distance |
| `intrus` | 5e, 4e | toutes sauf Pythagoria | Vérifier des affirmations |
| `pythagore` | 4e | toutes sauf Pythagoria | Théorème de Pythagore |
| `translation` | 4e | toutes sauf Pythagoria | Translation |
| `distance` | 4e | toutes sauf Pythagoria | Théorème de Pythagore |
| `angleMesure` | 6e, 5e | toutes sauf Pythagoria | Mesurer et construire un angle |
| `angleConstruit` | 5e, 4e | toutes sauf Pythagoria | Mesurer et construire un angle |
| `calcul` | 6e, 5e, 4e | toutes sauf Pythagoria | — |
| `livraison` | 6e, 5e, 4e | toutes sauf Pythagoria | — |
| `livraisonTable` | 6e, 5e, 4e | Pythagoria | — |
| `produitCase` | 6e | Pythagoria | Tables de multiplication |
| `carres` | 6e, 5e | Pythagoria | Tables de multiplication |
| `miaou` | 6e, 5e | Pythagoria | Tables de multiplication |
| `abscProduit` | 5e | Pythagoria | Trouver le facteur qui manque |
| `etal` | 5e | Pythagoria | Trouver le facteur qui manque |
| `deuxConditions` | 5e, 4e | Pythagoria | Trouver le facteur qui manque |
| `toutesCases` | 5e, 4e | Pythagoria | Tables de multiplication |
| `doubleProduit` | 4e | Pythagoria | Trouver le facteur qui manque |
| `chatsMultiples` | 6e, 5e, 4e | Pythagoria | Multiples et diviseurs communs |
| `chatsLigne` | 4e | Pythagoria | Multiples et diviseurs communs |

## 🎖️ Compétences

- **Se repérer dans un plan** (6e) : `reperage`, `lecture`, `quelLieu`, `affiche`, `chasse`
- **Calculer un déplacement** (6e) : `trajet`, `carreaux`
- **Symétrique par rapport à une droite** (6e) : `symAxe`
- **Mesurer et construire un angle** (6e) : `angleMesure`, `angleConstruit`
- **Milieu d'un segment** (6e) : `milieuDroit`, `milieu`
- **Additionner des nombres relatifs** (5e) : `relatifs`
- **Symétrique par rapport à un point** (5e) : `symCentre`
- **Médiatrice : à égale distance** (5e) : `mediatrice`
- **Vérifier des affirmations** (5e) : `intrus`
- **Théorème de Pythagore** (4e) : `pythagore`, `distance`
- **Translation** (4e) : `translation`
- **Tables de multiplication** (6e) : `produitCase`, `carres`, `toutesCases`, `miaou`
- **Trouver le facteur qui manque** (5e) : `abscProduit`, `deuxConditions`, `doubleProduit`, `etal`
- **Multiples et diviseurs communs** (5e) : `chatsMultiples`, `chatsLigne`
