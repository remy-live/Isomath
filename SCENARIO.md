# IsoMacro — scénario complet

_Fichier généré par `npm run scenario` à partir du code : ne pas le modifier à la main._

Coordonnées dans le repère de chaque ville (abscisse ; ordonnée), 1 carreau = 100 m.

## 🌱 Le Hameau — « Premiers pas »

Identifiant : `hameau` • pièce à retrouver : la première vis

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

Identifiant : `chemins` • pièce à retrouver : la deuxième vis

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

Identifiant : `village` • pièce à retrouver : l'étui

> Bienvenue à Petit-Repère, détective stagiaire ! Première affaire, toute simple : l'étui du Compas d'Or a disparu de l'école. Pour retrouver le voleur, il suffit de bien lire les coordonnées : l'abscisse d'abord, l'ordonnée ensuite.

### Étape 1 — La maîtresse (6e)

- **Énoncé** : La maîtresse t'attend au carrefour de coordonnées (4 ; 4) : abscisse 4, ordonnée 4. Va la voir !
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

- **Énoncé** : Le chien du maire a suivi le voleur, puis il s'est perdu. Trois chiens se ressemblent : le sien attend au point d'abscisse 14 et d'ordonnée 4. Attention à ne pas inverser ! Prends-le (Espace) et ramène-le au maire, en (9 ; 4).
- **Livraison** : le chien du maire. Bon animal en **(14 ; 4)** ; leurres en (4 ; 14), (14 ; 14).
- **Destinataire** : Le maire, en (9 ; 4).
- **Indice** : Abscisse 14 sur l'axe rouge, ordonnée 4 sur l'axe bleu : c'est (14 ; 4), pas (4 ; 14).
- **Ce qu'on apprend** : « Filou ! Merci, détective. Il était bien en (14 ; 4) : l'abscisse d'abord. Mon chien a flairé le voleur : il se cache sur la rue d'ordonnée 14. »

### Étape 6 — Au milieu de la rue (6e)

- **Énoncé** : Le voleur se cache sur la rue d'ordonnée 14, exactement au milieu entre la Boulangerie (4 ; 14) et le carrefour (14 ; 14).
- **Réponse** : aller en **(9 ; 14)** et inspecter (témoin : Le Chat Zigzag).
- **Indice** : Les deux points ont la même ordonnée, 14. Pour l'abscisse du milieu : (4 + 14) ÷ 2.
- **Ce qu'on apprend** : Le Chat Zigzag ! « Miaou… bien joué. Je rends l'étui. Mais le Compas d'Or, lui, est déjà loin : mes amis l'ont emporté à Géomé-Ville ! »

## ▦ Géomé-Ville — « Le Vol du Compas d'Or »

Identifiant : `grid` • pièce à retrouver : la branche gauche

> Cette nuit, le Compas d'Or a disparu du Musée des Sciences de Géomé-Ville ! Le voleur l'a démonté en plusieurs morceaux. Retrouve sa piste : chaque indice est un problème de géométrie.

### Étape 1 — Le témoin du Musée (6e)

- **Énoncé** : Commence par interroger le gardien : il t'attend au carrefour du Musée des Sciences, au point de coordonnées (3 ; 3).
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

- **Énoncé** : Le chat de la fleuriste s'est sauvé ! Trois chats identiques traînent dans le quartier : le sien dort au milieu du segment qui relie (4 ; 14) et (10 ; 16). Trouve-le (touche Espace pour le prendre) et apporte-le à la fleuriste, qui t'attend en (14 ; 12).
- **Livraison** : le chat de la fleuriste. Bon animal en **(7 ; 15)** ; leurres en (6 ; 11), (9 ; 11).
- **Destinataire** : La fleuriste, en (14 ; 12).
- **Indice** : Le milieu a pour abscisse (4 + 10) ÷ 2 et pour ordonnée (14 + 16) ÷ 2.
- **Ce qu'on apprend** : « Mon Pompon ! Il était bien en (7 ; 15) : (4 + 10) ÷ 2 = 7 et (14 + 16) ÷ 2 = 15. Merci, détective… Ce matin, il a vu filer quelqu'un avec un objet doré. »

### Étape 7 — Deux cercles, une cachette (6e)

- **Énoncé** : L'épicier : « Il se cache à 300 m de la Tour de l'Horloge (9 ; 15) ET à 300 m du Kiosque (12 ; 12), à un carrefour dont l'ordonnée est inférieure à 15. » (distances à vol d'oiseau)
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Chat Pi).
- **Indice** : Les points à 300 m d'un lieu forment un cercle de rayon 3 carreaux. Les deux cercles se coupent en deux points : un seul a une ordonnée inférieure à 15.
- **Ce qu'on apprend** : Le Chat Pi ! « Miaou… d'accord, je rends ce morceau. Mais mes complices ont emporté les autres dans les villes voisines ! »

## ◎ Place de l'Étoile — « La Ronde du Renard »

Identifiant : `radial` • pièce à retrouver : la branche droite

> Le Renard Radian tourne en rond sur la Place de l'Étoile. Ici tout est affaire d'angles : six avenues régulières partent de l'Obélisque O (9 ; 9), et deux anneaux l'entourent (rayons 300 m et 600 m).

### Étape 1 — Au centre de tout (6e)

- **Énoncé** : Rends-toi au centre de symétrie de la place : le pied de l'Obélisque, là où se rejoindraient les six avenues.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le serveur du café).
- **Indice** : C'est la place ronde surélevée, au milieu de la carte : le point O (9 ; 9).
- **Ce qu'on apprend** : « Je l'ai vu ! Il est entré sur le PETIT anneau par le carrefour Est, au point (12 ; 9), puis il est ressorti au point symétrique par rapport à l'Obélisque. »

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

- **Énoncé** : Le kiosquier : « Il parlait d'un triangle équilatéral. Ses sommets : l'Obélisque O, le carrefour Est du grand anneau E (15 ; 9)… et sa prochaine étape, dont l'ordonnée est inférieure à 9. »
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

- **Énoncé** : Près de l'empreinte, un message : « Rendez-vous sur le PETIT anneau (rayon 300 m). Pars du carrefour Est (12 ; 9) et fais un quart de tour dans le sens inverse des aiguilles d'une montre. »
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Renard Radian).
- **Indice** : Un quart de tour = 90°. En partant de l'Est dans le sens inverse des aiguilles d'une montre, on arrive sur l'avenue verticale, 3 carreaux au-dessus du centre (même abscisse que O, ordonnée + 3).
- **Ce qu'on apprend** : Le Renard Radian ! « Bien joué, détective… je tournais en rond de toute façon. Voici mon morceau. »
- **Question** : Quelle longueur de petit anneau a-t-il parcourue ? (périmètre d'un cercle = 2 × π × rayon) → **≈ 471 m** (Périmètre ≈ 2 × 3,14 × 300 ≈ 1 885 m. Un quart de tour : 1 885 ÷ 4 ≈ 471 m.)

## ≈ Port-Courbe — « Le Secret de la Baie »

Identifiant : `coastal` • pièce à retrouver : la vis centrale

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

- **Énoncé** : Dans le sac, un ticket du Glacier des Vagues. Sa boutique donne sur la corniche, au point (6 ; 10). Va l'interroger.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le glacier).
- **Indice** : Abscisse 6, ordonnée 10 : c'est sur la route de la corniche, devant l'auvent rose.
- **Ce qu'on apprend** : « Un drôle de client pressé ! Il voulait savoir combien mesure la corniche… »
- **Question** : Sur le plan, la corniche mesure environ 19 carreaux (1 carreau = 100 m). Quelle est sa longueur réelle ? → **1,9 km** (19 × 100 m = 1 900 m = 1,9 km.)

### Étape 4 — Le chat du marin (5e)

- **Énoncé** : Le chat du marin a quitté le bateau ! Trois chats noir et blanc se ressemblent sur le port : le sien dort au milieu du segment qui relie (5 ; 10) et (11 ; 14). Prends-le (touche Espace) et rapporte-le au marin, en (14 ; 15).
- **Livraison** : le chat du marin. Bon animal en **(8 ; 12)** ; leurres en (6 ; 8), (9 ; 8).
- **Destinataire** : Le marin, en (14 ; 15).
- **Indice** : Abscisse du milieu : (5 + 11) ÷ 2. Ordonnée : (10 + 14) ÷ 2.
- **Ce qu'on apprend** : « Moussaillon ! (5 + 11) ÷ 2 = 8 et (10 + 14) ÷ 2 = 12 : il était bien en (8 ; 12). Merci ! Il a des traces de peinture dorée sur les moustaches… »

### Étape 5 — À égale distance (6e)

- **Énoncé** : Le glacier : « Il a rendez-vous sur la corniche, à égale distance de la Villa Mimosa (7 ; 13) et de la Villa Azur (13 ; 13). »
- **Réponse** : aller en **(10 ; 8.3)** et inspecter (témoin : La Loutre Hypoténuse).
- **Indice** : Les points à égale distance de deux points forment la médiatrice du segment. Ici, c'est la droite x = 10 : cherche où elle coupe la corniche.
- **Ce qu'on apprend** : La Loutre Hypoténuse ! « Flûte, la médiatrice m'a trahie… Tiens, voilà la vis du Compas. »
- **Question** : La médiatrice du segment [Mimosa – Azur] le coupe en son milieu. Quel angle forme-t-elle avec ce segment ? → **90°** (La médiatrice est perpendiculaire au segment : 90°.)

## ♜ Vieux-Bourg — « L'Ombre des Remparts »

Identifiant : `medieval` • pièce à retrouver : la pointe sèche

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

- **Énoncé** : L'inscription : « Je me cache au symétrique de la tour T2 (15 ; 2) par rapport au Vieux Chêne C (9 ; 8). »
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

- **Énoncé** : Le meunier : « Elle se cache de l'autre côté de la rivière, à exactement 500 m de la porte de la Chapelle (9 ; 12), sur la droite x = 13, avec une ordonnée supérieure à 12. »
- **Réponse** : aller en **(13 ; 15)** et inspecter (témoin : La Fouine Médiatrice).
- **Indice** : Écart d'abscisse : 13 − 9 = 4. Il faut un écart d'ordonnée d tel que 4² + d² = 5². Deux points possibles : garde celui dont l'ordonnée dépasse 12.
- **Ce qu'on apprend** : La Fouine Médiatrice ! « Quatre, trois, cinq… encore ce triangle ! Prends la pointe du Compas, détective. »

## ✛ Île Zéro — « Le Raton des Relatifs »

Identifiant : `zero` • pièce à retrouver : la mine de crayon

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

- **Énoncé** : Le voleur était au point (3 ; −3). Il ajoute −9 à son abscisse et +6 à son ordonnée. Où est-il maintenant ?
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : L'arbitre du Stade).
- **Indice** : 3 + (−9) = −6 et (−3) + 6 = 3.
- **Ce qu'on apprend** : « Il vient de filer ! Son complice l'attend au point dont les deux coordonnées sont les opposées de celles d'ici. »
- **Question** : Sur la rue y = 3, quelle distance sépare les points (−6 ; 3) et (6 ; 3) ? → **1 200 m** (6 − (−6) = 12 carreaux, soit 1 200 m.)

### Étape 5 — Le chat du pêcheur (5e)

- **Énoncé** : Le chat du pêcheur s'est enfui ! Trois chats gris se ressemblent sur l'île : le sien est au symétrique du point (−4 ; 0) par rapport à l'origine du repère. Prends-le (touche Espace) et rapporte-le au pêcheur, en (−3 ; 0).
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

Identifiant : `rives` • pièce à retrouver : la molette

> Dernière piste : aux Deux-Rives, l'Hermine Vecteur ne se déplace que par translations. Même direction, même sens, même longueur… à toi de glisser comme elle !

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

- **Énoncé** : Le chien du meunier a traversé la rivière ! Trois chiens se ressemblent : le sien est au milieu du segment qui relie (4 ; 7) et (10 ; 11). Prends-le (touche Espace) et ramène-le au meunier, en (3 ; 3).
- **Livraison** : le chien du meunier. Bon animal en **(7 ; 9)** ; leurres en (6 ; 5), (3 ; 6).
- **Destinataire** : Le meunier, en (3 ; 3).
- **Indice** : Abscisse du milieu : (4 + 10) ÷ 2. Ordonnée : (7 + 11) ÷ 2.
- **Ce qu'on apprend** : « Farine ! (4 + 10) ÷ 2 = 7 et (7 + 11) ÷ 2 = 9 : il était en (7 ; 9). Merci ! Il a reniflé une piste qui mène au bout du chemin… »

### Étape 5 — Le dernier bond (4e)

- **Énoncé** : « Dernier bond : une translation qui enlève 4 à mon abscisse et 6 à mon ordonnée. » Elle partait du point (10 ; 15).
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : L'Hermine Vecteur).
- **Indice** : 10 − 4 = … et 15 − 6 = …
- **Ce qu'on apprend** : L'Hermine Vecteur ! « Tu m'as suivie à la trace… Tiens, la molette : ton Compas d'Or est complet ! »
- **Question** : Quelle translation ramènerait l'Hermine à son point de départ (10 ; 15) ? → **+4 en abscisse, +6 en ordonnée** (La translation « retour » a la même direction et la même longueur, mais le sens contraire.)

## ✖ Pythagoria — « Le Chat des Tables »

Identifiant : `pytha` • pièce à retrouver : l'étui du compas

> Bienvenue à Pythagoria, la ville bâtie sur une table de Pythagore géante ! Les facteurs sont peints sur les bords : de 1 à 12 en rouge pour l'abscisse, en bleu pour l'ordonnée. Chaque case « vaut » leur produit. Sur la place, les étals affichent leur prix : c'est justement la valeur de leur case. Le Chat des Tables s'y cache avec l'étui du Compas d'Or. Le bouton 🔢 de la fiche affiche ou cache les valeurs des cases.

### Étape 1 — Première empreinte (6e)

- **Énoncé** : Une empreinte de patte sur la case 3 × 4 : abscisse 3, ordonnée 4. Vas-y et inspecte !
- **Réponse** : aller en **(3 ; 4)** et inspecter (témoin : Le maître d'école).
- **Indice** : Compte 3 cases le long de l'axe rouge, puis 4 cases le long de l'axe bleu. Cette case vaut 3 × 4 = 12.
- **Ce qu'on apprend** : « Le chat est passé par là en récitant : 12, 24, 36… Il comptait de 12 en 12 ! »

### Étape 2 — Le facteur qui manque (6e)

- **Énoncé** : Il a rejoint la case d'abscisse 8 qui vaut 56.
- **Réponse** : aller en **(8 ; 7)** et inspecter (témoin : La libraire).
- **Indice** : 8 × ? = 56 : le facteur qui manque est l'ordonnée. Récite la table de 8.
- **Ce qu'on apprend** : « Il a traversé en courant ! 8 × 7 = 56, bien vu, détective. »

### Étape 3 — Le nombre qui manque (5e)

- **Énoncé** : Puis la case d'abscisse 6 qui vaut 42 dans la table de MULTIPLICATION.
- **Réponse** : aller en **(6 ; 7)** et inspecter (témoin : L'épicier).
- **Indice** : 6 × ? = 42 : le nombre qui manque est 42 ÷ 6.
- **Ce qu'on apprend** : « 6 × 7 = 42 ! Il a posé une caisse de 42 pommes ici… et il est reparti. »
- **Question** : Quelle autre case de la table vaut aussi 42 ? → **(7 ; 6)** (7 × 6 = 42 : on peut échanger l'abscisse et l'ordonnée, le produit ne change pas.)

### Étape 4 — Deux indices (5e)

- **Énoncé** : Le chat a dormi sur une case dont le produit vaut 36 et la somme 13. Son abscisse est plus petite que son ordonnée.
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
- **Ce qu'on apprend** : Le Chat des Tables ! « 9 × 9 = 81… Je croyais qu'on ne me trouverait jamais au milieu de tous ces nombres. Voici l'étui du compas. »
- **Question** : Sur la diagonale, combien de cases valent moins de 50 ? → **7** (1, 4, 9, 16, 25, 36, 49 : les carrés de 1 à 7 sont inférieurs à 50, et 8 × 8 = 64 ne l'est pas.)

## 🏠 Le Manoir — « Le Collier du Manoir »

Identifiant : `manoir` • pièce à retrouver : l'anneau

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

### Étape 5 — Sous le coussin (5e)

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

Identifiant : `tortue` • pièce à retrouver : la pointe sèche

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
- **Ce qu'on apprend** : Le Chat Corsaire ! « Miaou… Mon île déserte n'était pas assez déserte. Tiens, la pointe sèche du Compas. »

## ⛰ Mont-Gradin — « Les Marches du Trésor »

Identifiant : `gradin` • pièce à retrouver : la vis centrale

> Mont-Gradin est bâtie sur trois terrasses : celle du bas (altitude 0 m), celle du milieu (12 m) et celle du haut (24 m). Des escaliers de 60 marches les relient. Un morceau du Compas d'Or est caché ici… Et dans cette ville, certains bâtiments ont une porte 🚪 : entre, une épreuve t'attend !

### Étape 1 — La marchande du bas (6e)

- **Énoncé** : Commence par la terrasse du bas : la marchande t'attend au point (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La marchande).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu. Tu es déjà sur la bonne terrasse.
- **Ce qu'on apprend** : « Le voleur est monté par l'escalier ! Il allait vers la Bibliothèque : elle est au milieu du segment qui relie mon étal (3 ; 3) au point (15 ; 15). »

### Étape 2 — Au milieu de la ville (5e)

- **Énoncé** : La Bibliothèque est devant le milieu du segment qui relie (3 ; 3) et (15 ; 15). Va à ce milieu : il faudra monter un escalier.
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : Milieu : (3 + 15) ÷ 2 pour l'abscisse, (3 + 15) ÷ 2 pour l'ordonnée. Les escaliers vers la terrasse du milieu sont aux abscisses 3, 9 et 15.
- **Ce qu'on apprend** : Te voilà devant la Bibliothèque, sur la terrasse du milieu : ((3 + 15) ÷ 2 ; (3 + 15) ÷ 2) = (9 ; 9).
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
- **Ce qu'on apprend** : Le Chat Perché ! « Miaou… Trois terrasses, cinq escaliers, et tu m'as quand même trouvé. Tiens, voilà la vis centrale du Compas. »

## 🔺 Butte-Carrée — « Le Sommet des Trois Carrés »

Identifiant : `butte` • pièce à retrouver : la molette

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
- **Ce qu'on apprend** : Te voilà au sommet, devant l'Observatoire : (4 + 14) ÷ 2 = 9, le point (9 ; 9). Mais le voleur est déjà reparti…
- **Question** : Tu es au sommet, à l'altitude 24 m. Le voleur a une cachette dans une cave, à l'altitude −6 m. Quel est l'écart d'altitude ? → **30 m** (24 − (−6) = 24 + 6 = 30 m.)

### Étape 6 — Tout en bas (5e)

- **Énoncé** : Il est redescendu au rez-de-chaussée ! Il se cache au symétrique du point (16 ; 2) par rapport au centre de la ville, (9 ; 9).
- **Réponse** : aller en **(2 ; 16)** et inspecter (témoin : Le Chat Sommet).
- **Indice** : De (16 ; 2) à (9 ; 9) : −7 en abscisse, +7 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : Le Chat Sommet ! « Miaou… Trois carrés, six escaliers, et tu m'as retrouvé. » 9 − 7 = 2 et 9 + 7 = 16. « Tiens, la molette du Compas. »

## 🏙 Mégapole — « Course dans la Mégapole »

Identifiant : `mega` • pièce à retrouver : l'écrou

> Mégapole : vingt-cinq carrefours, des tours de verre, des bus, des taxis… Le voleur pense qu'on ne le retrouvera jamais dans une ville aussi grande. Mais une grande ville, c'est d'abord un grand quadrillage !

### Étape 1 — À la Gare Centrale (6e)

- **Énoncé** : Le chef de gare t'attend devant la Gare Centrale, au carrefour (3 ; 3).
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
- **Ce qu'on apprend** : « Oui, il a traversé mon carrefour ! » ((15 + 3) ÷ 2 ; (3 + 15) ÷ 2) = (9 ; 9). « Il a failli écraser le chien du gardien du parking, qui s'est sauvé. »

### Étape 4 — Le chien du gardien (5e)

- **Énoncé** : Trois chiens noirs traînent dans la ville. Celui du gardien est au symétrique de la Tour Pi (6 ; 12) par rapport au centre de la ville (9 ; 9). Va le chercher (Espace) et ramène-le au gardien, devant le Parking du Centre, en (9 ; 12).
- **Livraison** : le chien du gardien. Bon animal en **(12 ; 6)** ; leurres en (6 ; 6), (15 ; 15).
- **Destinataire** : Le gardien du parking, en (9 ; 12).
- **Indice** : De (6 ; 12) à (9 ; 9) : +3 en abscisse, −3 en ordonnée. Refais le même déplacement à partir de (9 ; 9).
- **Ce qu'on apprend** : « Réglisse ! Merci ! » Il était bien en (12 ; 6) : 9 + 3 = 12 et 9 − 3 = 6. « Le voleur ? Il est parti vers le Théâtre. »

### Étape 5 — Vers le Théâtre (5e)

- **Énoncé** : Depuis le carrefour (12 ; 6), le voleur a fait ce déplacement : abscisse −6, ordonnée +9. Où est-il arrivé ?
- **Réponse** : aller en **(6 ; 15)** et inspecter.
- **Indice** : Abscisse : 12 − 6. Ordonnée : 6 + 9.
- **Ce qu'on apprend** : Te voilà devant le Théâtre : 12 − 6 = 6 et 6 + 9 = 15, le carrefour (6 ; 15). Sur l'affiche, un mot griffonné…

### Étape 6 — Le carrefour secret (5e)

- **Énoncé** : Le mot : « Je me cache au carrefour dont l'abscisse et l'ordonnée sont égales, et dont la somme vaut 24. »
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : Le Chat Gratte-Ciel).
- **Indice** : Deux nombres égaux dont la somme est 24 : chacun vaut 24 ÷ 2.
- **Ce qu'on apprend** : Le Chat Gratte-Ciel ! « Miaou… Vingt-cinq carrefours, et tu as trouvé le bon. 12 + 12 = 24. Voilà l'écrou du Compas. »

## 🎡 La Fête foraine — « Panique à la Fête foraine »

Identifiant : `foire` • pièce à retrouver : le ressort

> La Fête foraine bat son plein… et le Chat Sigma en profite pour filer avec le ressort du Compas d'Or ! Ici, chaque indice est un calcul de tous les jours : des prix, des durées, des pourcentages. Le résultat te donne chaque fois les coordonnées du lieu suivant.

### Étape 1 — La billettiste (6e)

- **Énoncé** : Commence par la Billetterie : la billettiste t'attend au carrefour (12 ; 3).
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

- **Énoncé** : La marchande : « La piste des autos tamponneuses est un rectangle de 6 m de large et de 180 m² d'aire. Sa longueur, en dizaines de mètres, est l'abscisse de l'Arène ; sa largeur, en mètres, est son ordonnée. »
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : Le clown).
- **Indice** : Aire d'un rectangle = longueur × largeur. Ici : longueur × 6 = 180.
- **Ce qu'on apprend** : « Hou hou ! Il vient de sortir de la piste ! » 180 ÷ 6 = 30 m, soit 3 dizaines de mètres : l'Arène est en (3 ; 6). « Il court au spectacle du Grand Chapiteau… Mais attends : la gaufrière a besoin de toi ! »

### Étape 6 — Le chien de la gaufrière (6e)

- **Énoncé** : Avant de courir au Chapiteau, aide la gaufrière : son chien blanc s'est sauvé dans la foule. Trois chiens blancs traînent dans la fête ; le sien est au carrefour dont l'abscisse est la moitié de 12 et l'ordonnée le double de 6. Va le chercher (Espace) et ramène-le devant le Gaufrier, en (9 ; 6).
- **Livraison** : le chien de la gaufrière. Bon animal en **(6 ; 12)** ; leurres en (12 ; 6), (6 ; 6).
- **Destinataire** : La gaufrière, en (9 ; 6).
- **Indice** : La moitié de 12 : 12 ÷ 2. Le double de 6 : 2 × 6. Attention à l'ordre : l'abscisse d'abord.
- **Ce qu'on apprend** : « Mon Caramel ! Merci, détective ! » La moitié de 12 est 6, le double de 6 est 12 : il était en (6 ; 12). « File vite au spectacle, il a déjà commencé ! »

### Étape 7 — La fin du spectacle (6e)

- **Énoncé** : Le clown : « Le spectacle a commencé à 10 h 45 et il dure 1 h 18. À l'heure où il finit, le nombre d'heures est l'ordonnée du Chapiteau et le nombre de minutes est son abscisse. »
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : Le Chat Sigma).
- **Indice** : 10 h 45 + 1 h = 11 h 45. Ajoute encore 18 minutes : 45 + 18 dépasse 60, cela fait une heure de plus.
- **Ce qu'on apprend** : Le Chat Sigma, coincé à la sortie ! 10 h 45 + 1 h 18 = 12 h 03 : (3 ; 12). « Miaou… tenez, votre ressort. Mais le reste du compas est déjà loin ! »

## 🏫 Le Collège Thalès — « Le casier forcé du Collège Thalès »

Identifiant : `college` • pièce à retrouver : la mine

> Ce matin, au Collège Thalès, un casier a été forcé : la mine du Compas d'Or a disparu ! Le voleur a traversé tout le collège. Ici, chaque indice est un calcul de collégien : le résultat te donne les coordonnées du lieu suivant.

### Étape 1 — Le surveillant (6e)

- **Énoncé** : Commence par le Portail du Collège : le surveillant t'attend au carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le surveillant).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un renard avec un sac ? Il avait faim ! Au self, on sert 4 élèves par minute. Le nombre d'élèves servis en 3 minutes est l'abscisse du lieu où il est allé ; la moitié de ce nombre est son ordonnée. »

### Étape 2 — La file du self (6e)

- **Énoncé** : Au self, on sert 4 élèves par minute. Le nombre d'élèves servis en 3 minutes est l'abscisse du lieu ; la moitié de ce nombre est son ordonnée.
- **Réponse** : aller en **(12 ; 6)** et inspecter (témoin : Le chef de la cantine).
- **Indice** : 4 élèves chaque minute, pendant 3 minutes : 4 × 3. Puis prends la moitié.
- **Ce qu'on apprend** : « Il a avalé son dessert et il est reparti ! » 4 × 3 = 12 et 12 ÷ 2 = 6 : la Cantine est en (12 ; 6). « Il a oublié son bulletin : 7, 9 et 11 en maths. Sa moyenne est l'abscisse du bâtiment où il allait, et aussi son ordonnée. »

### Étape 3 — La moyenne du voleur (5e)

- **Énoncé** : Le voleur a eu 7, 9 et 11 en maths. Sa moyenne est l'abscisse du bâtiment où il est allé, et aussi son ordonnée.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : La professeure de mathématiques).
- **Indice** : La moyenne de trois notes : on les additionne, puis on divise par 3.
- **Ce qu'on apprend** : « Il est entré dans ma salle ! » (7 + 9 + 11) ÷ 3 = 27 ÷ 3 = 9 : le Collège est en (9 ; 9). « Il est sorti pour le cours de sport, qui commence à 14 h 20 et dure 55 minutes. »
- **Question** : Quelle est la moyenne de 7, 9 et 11 ? → **9** (7 + 9 + 11 = 27, et 27 ÷ 3 = 9. Ici, la moyenne est aussi la note du milieu, car 7 et 11 sont à la même distance de 9.)

### Étape 4 — La fin du cours de sport (6e)

- **Énoncé** : La professeure : « Le cours de sport commence à 14 h 20 et dure 55 minutes. À l'heure où il finit, le nombre d'heures est l'abscisse du lieu. Son ordonnée vaut 3 de moins. »
- **Réponse** : aller en **(15 ; 12)** et inspecter (témoin : Le professeur d'EPS).
- **Indice** : 14 h 20 + 40 min = 15 h. Il reste 15 minutes à ajouter.
- **Ce qu'on apprend** : « Il a séché la fin du cours ! » 14 h 20 + 55 min = 15 h 15, et 15 − 3 = 12 : le Terrain de Sport est en (15 ; 12). « Ma classe compte 24 élèves ; un huitième est parti au gymnase, et lui avec. »

### Étape 5 — Un huitième de la classe (6e)

- **Énoncé** : Le professeur d'EPS : « Ma classe compte 24 élèves et un huitième est parti dans un autre bâtiment. Ce nombre d'élèves est l'abscisse du bâtiment ; l'ordonnée ne change pas. »
- **Réponse** : aller en **(3 ; 12)** et inspecter.
- **Indice** : Un huitième de 24 : on partage 24 en 8 parts égales.
- **Ce qu'on apprend** : Des traces de pattes devant le Gymnase ! 24 ÷ 8 = 3 : il est en (3 ; 12). Par terre, un ticket de caisse : « 2 cahiers à 1,50 € ». Au dos : « Prix total en euros = ordonnée de ma cachette. Son abscisse est le double. » Au même moment, la CPE t'appelle : elle a besoin de toi !
- **Question** : Quelle fraction de la classe est restée sur le terrain ? → **7/8** (La classe entière, c'est 8/8. Si 1/8 est parti, il reste 8/8 − 1/8 = 7/8, soit 21 élèves sur 24.)

### Étape 6 — Le chat de la CPE (6e)

- **Énoncé** : Avant de suivre le ticket, passe à la Vie Scolaire : le chat roux de la CPE s'est échappé. Trois chats roux se promènent dans le quartier ; le sien est au carrefour d'abscisse 3 × 4 et d'ordonnée 30 ÷ 2. Va le chercher (Espace) et ramène-le devant la Vie Scolaire, en (15 ; 6).
- **Livraison** : le chat de la CPE. Bon animal en **(12 ; 15)** ; leurres en (15 ; 12), (12 ; 12).
- **Destinataire** : La CPE, en (15 ; 6).
- **Indice** : 3 × 4 pour l'abscisse, 30 ÷ 2 pour l'ordonnée. Attention à l'ordre : l'abscisse d'abord.
- **Ce qu'on apprend** : « Pythagore ! Te revoilà ! » 3 × 4 = 12 et 30 ÷ 2 = 15 : il était en (12 ; 15). « Merci, détective. Maintenant, retrouve ce voleur : relis bien son ticket de caisse. »

### Étape 7 — Deux cahiers (6e)

- **Énoncé** : Le ticket : 2 cahiers à 1,50 €. Le prix total, en euros, est l'ordonnée de la cachette ; son abscisse est le double de ce prix.
- **Réponse** : aller en **(6 ; 3)** et inspecter (témoin : Le Renard Epsilon).
- **Indice** : 2 × 1,50 € : deux fois 1 €, et deux fois 50 centimes.
- **Ce qu'on apprend** : Le Renard Epsilon, caché entre deux rayons du CDI ! 2 × 1,50 = 3 € et 2 × 3 = 6 : (6 ; 3). « Chut… on ne crie pas au CDI. Voilà votre mine. »

## 🏖️ Sable-d'Or — « Marée haute à Sable-d'Or »

Identifiant : `plage` • pièce à retrouver : la vis

> À Sable-d'Or, tout le monde est à la plage… sauf le Crabe Delta, qui file avec la vis du Compas d'Or ! Marée, monnaie, températures, vitesse : chaque calcul te donne les coordonnées du lieu suivant.

### Étape 1 — Le maître-nageur (6e)

- **Énoncé** : Commence par le Poste de Secours : le maître-nageur t'attend au carrefour (9 ; 3).
- **Réponse** : aller en **(9 ; 3)** et inspecter (témoin : Le maître-nageur).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un crabe pressé ? Il a attendu la marée ! La mer monte de 50 cm par heure, et il est parti quand elle avait monté de 1,50 m. Le nombre d'heures qu'il a attendu est l'abscisse du lieu où il est allé ; le double est son ordonnée. »

### Étape 2 — La marée monte (6e)

- **Énoncé** : La mer monte de 50 cm par heure. Le voleur a attendu qu'elle monte de 1,50 m : le nombre d'heures est l'abscisse du lieu, le double est son ordonnée.
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : Le patron de la Paillote).
- **Indice** : 1,50 m = 150 cm. Combien de fois 50 cm dans 150 cm ?
- **Ce qu'on apprend** : « Il sort d'ici ! » 150 ÷ 50 = 3 heures, et 2 × 3 = 6 : la Paillote est en (3 ; 6). « Il a pris 3 beignets à 2 € et m'a tendu 15 €. Le prix des beignets est l'abscisse de l'endroit où il allait ; la monnaie que je lui ai rendue est son ordonnée. »

### Étape 3 — Trois beignets (6e)

- **Énoncé** : Le voleur a pris 3 beignets à 2 € et a payé avec 15 €. Le prix des beignets, en euros, est l'abscisse du lieu ; la monnaie rendue est son ordonnée.
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : La marchande de glaces).
- **Indice** : Le prix : 3 × 2. La monnaie : 15 moins ce prix.
- **Ce qu'on apprend** : « Une glace à la vanille, et il a filé ! » 3 × 2 = 6 € et 15 − 6 = 9 € : le Glacier est en (6 ; 9). « Il se plaignait de la chaleur : 27 °C à midi, alors qu'il faisait 12 °C cette nuit. »

### Étape 4 — Chaud le jour, frais la nuit (6e)

- **Énoncé** : La marchande : « Il faisait 12 °C cette nuit et 27 °C à midi. L'écart de température, en degrés, est l'abscisse du lieu où il est allé. Son ordonnée ne change pas. »
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : La monitrice de voile).
- **Indice** : L'écart entre deux températures : la plus grande moins la plus petite.
- **Ce qu'on apprend** : « Il voulait louer un voilier ! » 27 − 12 = 15 : le Club de Voile est en (15 ; 9). « Mon voilier parcourt 4 km en 20 minutes. La distance qu'il parcourt en une heure, en kilomètres, est l'abscisse du lieu où il est reparti… et aussi son ordonnée. »

### Étape 5 — La vitesse du voilier (5e)

- **Énoncé** : Le voilier parcourt 4 km en 20 minutes, toujours à la même vitesse. La distance parcourue en une heure, en kilomètres, est l'abscisse du lieu, et aussi son ordonnée.
- **Réponse** : aller en **(12 ; 12)** et inspecter.
- **Indice** : Une heure, c'est 60 minutes : 3 fois 20 minutes. Il parcourt donc 3 fois plus de distance.
- **Ce qu'on apprend** : Des traces mouillées devant l'Aquarium ! 3 × 4 = 12 km en une heure : (12 ; 12). Sur la vitre, une étiquette : « Grand bassin : 5 m de long, 3 m de large, 1 m de profondeur. » Et, griffonné : « Son volume en m³ : mon abscisse et mon ordonnée ! » Mais on t'appelle du Marché aux Poissons : le pêcheur a besoin de toi !
- **Question** : Quelle est la vitesse du voilier ? → **12 km/h** (La vitesse en km/h, c'est la distance parcourue en une heure : 12 km en 1 h, donc 12 km/h.)

### Étape 6 — Le chien du pêcheur (6e)

- **Énoncé** : Avant de calculer ce volume, aide le pêcheur du Marché aux Poissons : son chien brun court après les mouettes. Trois chiens bruns gambadent sur l'île ; le sien est au carrefour dont l'abscisse est le quart de 12 et l'ordonnée le triple de 4. Va le chercher (Espace) et ramène-le devant le Marché aux Poissons, en (15 ; 6).
- **Livraison** : le chien du pêcheur. Bon animal en **(3 ; 12)** ; leurres en (12 ; 3), (3 ; 9).
- **Destinataire** : Le pêcheur, en (15 ; 6).
- **Indice** : Le quart de 12 : 12 ÷ 4. Le triple de 4 : 3 × 4. Attention à l'ordre : l'abscisse d'abord.
- **Ce qu'on apprend** : « Moussaillon ! Viens là ! » Le quart de 12 est 3, le triple de 4 est 12 : il était en (3 ; 12). « Merci ! Ton crabe ? Retourne lire l'étiquette du grand bassin. »

### Étape 7 — Le volume du bassin (5e)

- **Énoncé** : Le grand bassin est un pavé droit de 5 m de long, 3 m de large et 1 m de profondeur. Son volume, en mètres cubes, est l'abscisse de la cachette, et aussi son ordonnée.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Crabe Delta).
- **Indice** : Volume d'un pavé droit = longueur × largeur × hauteur.
- **Ce qu'on apprend** : Le Crabe Delta, coincé au pied du Phare ! 5 × 3 × 1 = 15 m³ : (15 ; 15). « Clic-clac… d'accord, je rends la vis. Mais je marche de travers, pas mes calculs ! »

## 🏔️ Col-des-Cimes — « Avalanche de calculs au Col-des-Cimes »

Identifiant : `montagne` • pièce à retrouver : la molette

> Au Col-des-Cimes, la neige crisse sous les pas… et le Bouquetin Oméga grimpe avec la molette du Compas d'Or ! Vitesse de la cabine, températures sous zéro, fractions : chaque calcul te donne les coordonnées du lieu suivant.

### Étape 1 — Le guide (6e)

- **Énoncé** : Commence par la Gare du Téléphérique : le guide t'attend au carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le guide de montagne).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un bouquetin dans la cabine ? Je l'ai vu ! La cabine monte de 5 m chaque seconde, et il a sauté quand elle avait monté de 45 m. Le nombre de secondes qu'il a passées dedans est l'abscisse du lieu où il est allé ; son ordonnée est 6. »

### Étape 2 — La cabine monte (6e)

- **Énoncé** : La cabine monte de 5 m chaque seconde. Le voleur a sauté quand elle avait monté de 45 m : le nombre de secondes est l'abscisse du lieu ; son ordonnée est 6.
- **Réponse** : aller en **(9 ; 6)** et inspecter (témoin : La monitrice de ski).
- **Indice** : Combien de fois 5 m dans 45 m ?
- **Ce qu'on apprend** : « Il a pris une paire de skis sans payer ! » 45 ÷ 5 = 9 secondes : l'École de Ski est en (9 ; 6). « Il grelottait : ce matin, il faisait −9 °C ici. À midi, il fera 6 °C. »

### Étape 3 — Sous zéro (5e)

- **Énoncé** : La monitrice : « Ce matin, il faisait −9 °C ; à midi, il fera 6 °C. De combien de degrés la température aura-t-elle monté ? Ce nombre est l'abscisse du lieu où il s'est réchauffé. Son ordonnée ne change pas. »
- **Réponse** : aller en **(15 ; 6)** et inspecter.
- **Indice** : De −9 à 0, on monte de 9 degrés. De 0 à 6, on monte encore de 6 degrés.
- **Ce qu'on apprend** : Des traces de sabots devant la Chapelle ! De −9 °C à 6 °C, la température monte de 9 + 6 = 15 degrés : (15 ; 6). Sur la porte : « La cloche sonne un coup toutes les 20 minutes. » Elle vient justement de sonner. Gravé dessous : « Nombre de coups dans les 2 heures qui viennent = mon abscisse ; le double = mon ordonnée. »
- **Question** : Quel calcul donne l'écart entre −9 et 6 ? → **6 − (−9)** (L'écart, c'est le plus grand moins le plus petit : 6 − (−9) = 6 + 9 = 15. Soustraire un nombre négatif revient à ajouter son opposé.)

### Étape 4 — La cloche (6e)

- **Énoncé** : La cloche sonne un coup toutes les 20 minutes, et elle vient de sonner. Le nombre de coups qu'elle sonnera dans les 2 heures qui viennent est l'abscisse de la cachette suivante ; le double est son ordonnée.
- **Réponse** : aller en **(6 ; 12)** et inspecter (témoin : Le berger fromager).
- **Indice** : 2 heures = 120 minutes. Combien de fois 20 minutes dans 120 minutes ?
- **Ce qu'on apprend** : « Il m'a pris du fromage ! » 120 ÷ 20 = 6 coups, et 2 × 6 = 12 : la Fromagerie est en (6 ; 12). « J'avais coupé une tomme en 12 parts égales : il en a emporté les trois quarts ! »

### Étape 5 — Les trois quarts de la tomme (6e)

- **Énoncé** : Le berger : « J'avais coupé une tomme en 12 parts égales et il en a emporté les trois quarts. Le nombre de parts emportées est l'abscisse du lieu où il les a mangées ; le nombre total de parts est son ordonnée. »
- **Réponse** : aller en **(9 ; 12)** et inspecter.
- **Indice** : Un quart de 12, c'est 12 ÷ 4 = 3. Trois quarts, c'est 3 fois plus.
- **Ce qu'on apprend** : Des miettes de fromage au bord de la Patinoire ! Les trois quarts de 12 : 3 × 3 = 9 parts, donc (9 ; 12). Un panneau : « Patinoire : 40 m de long, 20 m de large. » Et un mot : « Son périmètre, en dizaines de mètres, est mon abscisse. Mon ordonnée vaut 3 de plus. » Mais l'aubergiste te fait de grands signes : elle a besoin de toi !
- **Question** : Combien de parts de tomme reste-t-il au berger ? → **3** (Il y avait 12 parts et le voleur en a pris 9 : il en reste 12 − 9 = 3, c'est-à-dire un quart de la tomme.)

### Étape 6 — Le chien de l'aubergiste (5e)

- **Énoncé** : Avant de faire le tour de la patinoire, passe à l'Auberge : le gros chien de l'aubergiste est parti dans la neige. Trois chiens se ressemblent dans le village ; le sien est au carrefour dont l'abscisse est l'opposé de −3 et l'ordonnée 3 − (−6). Va le chercher (Espace) et ramène-le devant l'Auberge, en (12 ; 9).
- **Livraison** : le chien de l'aubergiste. Bon animal en **(3 ; 9)** ; leurres en (9 ; 3), (3 ; 6).
- **Destinataire** : L'aubergiste, en (12 ; 9).
- **Indice** : L'opposé de −3 est 3. Soustraire −6, c'est ajouter 6 : 3 − (−6) = 3 + 6.
- **Ce qu'on apprend** : « Flocon ! Au chaud, vite ! » L'opposé de −3 est 3, et 3 − (−6) = 9 : il était en (3 ; 9). « Merci ! Ton bouquetin ? Relis le panneau de la patinoire. »

### Étape 7 — Le tour de la patinoire (6e)

- **Énoncé** : La patinoire est un rectangle de 40 m de long et 20 m de large. Son périmètre, en dizaines de mètres, est l'abscisse de la cachette ; son ordonnée vaut 3 de plus.
- **Réponse** : aller en **(12 ; 15)** et inspecter (témoin : Le Bouquetin Oméga).
- **Indice** : Périmètre du rectangle : 2 × (longueur + largeur). Puis 1 dizaine de mètres = 10 m.
- **Ce qu'on apprend** : Le Bouquetin Oméga, au chaud dans le Refuge ! 2 × (40 + 20) = 120 m, soit 12 dizaines de mètres, et 12 + 3 = 15 : (12 ; 15). « Bêêê… tenez, votre molette. Là-haut, de toute façon, elle gelait. »

## 🏰 Château-Fort — « Le voleur du Château-Fort »

Identifiant : `chateau` • pièce à retrouver : la charnière

> Oyez ! La charnière du Compas d'Or a été cachée dans le trésor du Château-Fort… et le Chat Blason vient de s'en emparer. Chevaux, fers, salle du trône : chaque calcul te donne les coordonnées du lieu suivant.

### Étape 1 — Le garde (6e)

- **Énoncé** : Commence par le Pont-Levis : le garde t'attend au carrefour (9 ; 3).
- **Réponse** : aller en **(9 ; 3)** et inspecter (témoin : Le garde du Pont-Levis).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Halte ! Ah, c'est vous, détective. Un chat a filé vers les chevaux. Nous en avons 18 : un sixième est sorti ce matin, un tiers est resté au pré. Le nombre de chevaux sortis est l'abscisse du lieu ; le nombre de chevaux au pré est son ordonnée. »

### Étape 2 — Les chevaux du château (6e)

- **Énoncé** : Le château a 18 chevaux. Un sixième est sorti, un tiers est au pré. Le nombre de chevaux sortis est l'abscisse du lieu ; le nombre de chevaux au pré est son ordonnée.
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : Le palefrenier).
- **Indice** : Un sixième de 18 : 18 ÷ 6. Un tiers de 18 : 18 ÷ 3.
- **Ce qu'on apprend** : « Il a effrayé mes bêtes ! » 18 ÷ 6 = 3 et 18 ÷ 3 = 6 : les Écuries sont en (3 ; 6). « Il voulait des fers. Un fer pèse 250 g, il en faut 4 par cheval, et le forgeron en prépare pour 15 chevaux. »
- **Question** : Combien de chevaux sont encore dans les écuries ? → **9** (3 sont sortis et 6 sont au pré : 18 − 3 − 6 = 9. C'est la moitié des 18 chevaux, car 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2.)

### Étape 3 — Le poids des fers (5e)

- **Énoncé** : Le palefrenier : « Un fer pèse 250 g et il en faut 4 par cheval. La masse des fers de 15 chevaux, en kilogrammes, est l'abscisse du lieu où on les fabrique. Son ordonnée ne change pas. »
- **Réponse** : aller en **(15 ; 6)** et inspecter (témoin : Le forgeron).
- **Indice** : 4 fers de 250 g, cela fait 1 000 g, donc 1 kg par cheval.
- **Ce qu'on apprend** : « Il a failli se brûler les moustaches ! » 4 × 250 g = 1 kg par cheval, soit 15 kg pour 15 chevaux : la Forge est en (15 ; 6). « Il parlait de la salle du trône : un carré de 81 m². »

### Étape 4 — La salle du trône (5e)

- **Énoncé** : Le forgeron : « La salle du trône est un carré de 81 m² d'aire. La longueur de son côté, en mètres, est l'abscisse du bâtiment où elle se trouve, et aussi son ordonnée. »
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : L'aire d'un carré, c'est côté × côté. Quel nombre, multiplié par lui-même, donne 81 ?
- **Ce qu'on apprend** : Des poils de chat sur le trône ! 9 × 9 = 81 : le côté mesure 9 m et le Donjon est en (9 ; 9). Dans l'escalier, un mot : « 144 marches, 12 marches par minute. Le temps de la montée, en minutes, est mon ordonnée. Mon abscisse en est la moitié. »
- **Question** : Quel est le périmètre de la salle du trône ? → **36 m** (Un carré a quatre côtés égaux : 4 × 9 = 36 m. Ne confonds pas avec l'aire, 9 × 9 = 81 m².)

### Étape 5 — L'escalier du donjon (6e)

- **Énoncé** : L'escalier du donjon a 144 marches, et le voleur en monte 12 par minute. La durée de la montée, en minutes, est l'ordonnée du lieu suivant ; son abscisse en est la moitié.
- **Réponse** : aller en **(6 ; 12)** et inspecter (témoin : La tavernière).
- **Indice** : Combien de fois 12 dans 144 ? Puis prends la moitié.
- **Ce qu'on apprend** : « Il a vidé trois gobelets ! » 144 ÷ 12 = 12 minutes, et 12 ÷ 2 = 6 : la Taverne est en (6 ; 12). « Trois gobelets à 5 sous : le prix, en sous, est l'abscisse de sa cachette, et aussi son ordonnée. » Mais le moine de la Chapelle te fait signe : il a besoin de toi !

### Étape 6 — Le chat du moine (6e)

- **Énoncé** : Avant de compter les sous, aide le moine : son chat blanc s'est faufilé hors de la Chapelle. Trois chats blancs rôdent dans le bourg ; le sien est au carrefour d'abscisse 45 ÷ 3 et d'ordonnée 3 × 3. Va le chercher (Espace) et ramène-le devant la Chapelle, en (12 ; 12).
- **Livraison** : le chat du moine. Bon animal en **(15 ; 9)** ; leurres en (9 ; 15), (15 ; 12).
- **Destinataire** : Le moine, en (12 ; 12).
- **Indice** : 45 ÷ 3 pour l'abscisse, 3 × 3 pour l'ordonnée. Attention à l'ordre : l'abscisse d'abord.
- **Ce qu'on apprend** : « Abaque ! Mon fidèle compagnon ! » 45 ÷ 3 = 15 et 3 × 3 = 9 : il était en (15 ; 9). « Soyez béni, détective. Et maintenant, comptez les sous de la tavernière. »

### Étape 7 — Trois gobelets (6e)

- **Énoncé** : Le voleur a bu trois gobelets à 5 sous. Le prix total, en sous, est l'abscisse de sa cachette, et aussi son ordonnée.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Chat Blason).
- **Indice** : 3 gobelets à 5 sous : 3 × 5.
- **Ce qu'on apprend** : Le Chat Blason, perché au pied de la Tour du Guet ! 3 × 5 = 15 sous : (15 ; 15). « Miaou, messire… je rends la charnière. Mais avouez que j'ai bien compté ! »

## 🔧 Le Grand Garage — « Sabotage au Grand Garage »

Identifiant : `garage` • pièce à retrouver : l'écrou

> Au Grand Garage, quelqu'un a démonté le pont élévateur pour y voler l'écrou du Compas d'Or ! Le Chat Cambouis laisse des traces de pattes noires partout. Consommation, réductions, tours de roue : chaque calcul te donne les coordonnées du lieu suivant.

### Étape 1 — La mécanicienne (6e)

- **Énoncé** : Commence par le Grand Garage : la mécanicienne t'attend au carrefour (3 ; 3).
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

- **Énoncé** : Une roue avance de 2 m à chaque tour. Le nombre de tours qu'elle fait pour avancer de 30 m est l'abscisse du lieu suivant ; son ordonnée ne change pas.
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : Le vendeur de pièces).
- **Indice** : Combien de fois 2 m dans 30 m ?
- **Ce qu'on apprend** : « Il cherchait des boulons ! » 30 ÷ 2 = 15 tours : Pièces Auto est en (15 ; 9). « Il doit changer 3 roues, et chaque roue tient par 4 boulons. Le nombre de roues est l'abscisse de l'endroit où il est parti ; le nombre de boulons est son ordonnée. »

### Étape 5 — Trois roues, douze boulons (6e)

- **Énoncé** : Le voleur change 3 roues, et chaque roue tient par 4 boulons. Le nombre de roues est l'abscisse du lieu ; le nombre de boulons est son ordonnée.
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : Le monteur de pneus).
- **Indice** : 3 roues, 4 boulons chacune : 3 × 4.
- **Ce qu'on apprend** : « Ses trois roues sont montées ! » 3 × 4 = 12 boulons : Pneus Express est en (3 ; 12). « Il est reparti à 90 km/h, pile. La distance qu'il parcourt en 10 minutes, en kilomètres, est l'abscisse de sa cachette, et aussi son ordonnée. » Mais le gardien de la casse t'appelle : il a besoin de toi !

### Étape 6 — Le chien de la casse (6e)

- **Énoncé** : Avant de calculer cette distance, aide le gardien de la Casse Auto : son chien de garde s'est sauvé. Trois chiens noirs traînent dans le quartier ; le sien est au carrefour d'abscisse 2 × 7 + 1 et d'ordonnée 24 ÷ 2. Va le chercher (Espace) et ramène-le devant la Casse Auto, en (9 ; 15).
- **Livraison** : le chien du gardien. Bon animal en **(15 ; 12)** ; leurres en (12 ; 15), (12 ; 12).
- **Destinataire** : Le gardien de la casse, en (9 ; 15).
- **Indice** : 2 × 7 + 1 : la multiplication d'abord. 24 ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : « Boulon ! Au pied ! » 2 × 7 + 1 = 15 et 24 ÷ 2 = 12 : il était en (15 ; 12). « Merci ! Ton voleur roulait à 90 km/h : à toi de calculer où il est. »

### Étape 7 — Dix minutes à 90 km/h (5e)

- **Énoncé** : Le voleur roule à 90 km/h, à vitesse constante. La distance qu'il parcourt en 10 minutes, en kilomètres, est l'abscisse de sa cachette, et aussi son ordonnée.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Chat Cambouis).
- **Indice** : En 60 minutes, il parcourt 90 km. 10 minutes, c'est 6 fois moins.
- **Ce qu'on apprend** : Le Chat Cambouis, coincé au Contrôle Technique ! 90 ÷ 6 = 15 km : (15 ; 15). « Miaou… contrôle raté. Tenez, votre écrou. Il est bien serré, au moins ! »

## 🛍️ Les Galeries Fibonacci — « Soldes mouvementés aux Galeries »

Identifiant : `galeries` • pièce à retrouver : le crayon

> Premier jour des soldes aux Galeries Fibonacci : dans la cohue, le Chat Étiquette a volé le crayon du Compas d'Or ! Il fait ses courses en fuyant. Prix, monnaie, réductions : chaque calcul te donne les coordonnées du magasin suivant. Et tu peux entrer dans tous les magasins !

### Étape 1 — Le banquier (6e)

- **Énoncé** : Commence par la Banque : le banquier t'attend au carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le banquier).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un chat a retiré 60 € au distributeur ! Il a dit qu'il en dépenserait un cinquième pour manger. Cette somme, en euros, est l'abscisse du magasin où il est allé ; le quart de cette somme est son ordonnée. »

### Étape 2 — Un cinquième de 60 € (6e)

- **Énoncé** : Le voleur a retiré 60 € et en dépense un cinquième. Cette somme, en euros, est l'abscisse du magasin ; le quart de cette somme est son ordonnée.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : La caissière du Supermarché).
- **Indice** : Un cinquième de 60 : 60 ÷ 5. Puis le quart du résultat.
- **Ce qu'on apprend** : « Il vient de passer à ma caisse ! » 60 ÷ 5 = 12 € et 12 ÷ 4 = 3 : le Supermarché est en (12 ; 3). « Il a pris 4 paquets de biscuits à 1,50 € et m'a donné 15 €. Le prix des biscuits est l'abscisse du magasin où il allait ; la monnaie que je lui ai rendue est son ordonnée. »

### Étape 3 — Quatre paquets de biscuits (6e)

- **Énoncé** : Le voleur a pris 4 paquets à 1,50 € et a payé avec 15 €. Le prix total, en euros, est l'abscisse du magasin suivant ; la monnaie rendue est son ordonnée.
- **Réponse** : aller en **(6 ; 9)** et inspecter.
- **Indice** : 4 × 1,50 € : quatre fois 1 €, et quatre fois 50 centimes. Puis 15 moins ce prix.
- **Ce qu'on apprend** : Des miettes de biscuit devant le Magasin de Jouets ! 4 × 1,50 = 6 € et 15 − 6 = 9 € : (6 ; 9). En vitrine, une étiquette arrachée : « Jeu de société : 20 €, soldé à −25 %. » Au dos : « Le nouveau prix est mon abscisse. Mon ordonnée ne change pas. »

### Étape 4 — Soldé à −25 % (5e)

- **Énoncé** : Un jeu à 20 € est soldé à −25 %. Son nouveau prix, en euros, est l'abscisse du magasin suivant ; son ordonnée ne change pas.
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : Le vendeur de sport).
- **Indice** : 25 % de 20 €, c'est le quart : 5 €. On les enlève du prix.
- **Ce qu'on apprend** : « Il a essayé toutes les baskets ! » 20 − 5 = 15 € : le Magasin de Sport est en (15 ; 9). « Puis il a profité de mon offre : 3 ballons pour le prix de 2. Un ballon coûte 6 €. Ce qu'il a payé pour 3 ballons est l'abscisse du magasin où il est reparti, et aussi son ordonnée. »
- **Question** : Quel calcul donne directement le prix soldé à −25 % ? → **20 × 0,75** (Enlever 25 %, c'est garder 75 % du prix : 20 × 0,75 = 15 €. 20 × 0,25 = 5 € donne seulement la réduction.)

### Étape 5 — Trois pour le prix de deux (6e)

- **Énoncé** : Offre du Magasin de Sport : 3 ballons pour le prix de 2. Un ballon coûte 6 €. Le prix payé pour 3 ballons, en euros, est l'abscisse du magasin suivant, et aussi son ordonnée.
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : La libraire).
- **Indice** : On ne paie que 2 ballons : 2 × 6.
- **Ce qu'on apprend** : « Chut… il lisait une bande dessinée sans la payer ! » 2 × 6 = 12 € : la Librairie est en (12 ; 12). « Il a quand même acheté 5 cahiers à 3 €. Ce prix, en euros, est l'ordonnée de sa cachette ; son abscisse en est le cinquième. » Mais la fleuriste te fait de grands signes : elle a besoin de toi !

### Étape 6 — Le chat de la fleuriste (5e)

- **Énoncé** : Avant de compter les cahiers, aide la fleuriste : son chat gris s'est perdu dans les allées. Trois chats gris s'y promènent ; le sien est au carrefour dont l'abscisse est 10 % de 90 et l'ordonnée 50 % de 12. Va le chercher (Espace) et ramène-le devant le Fleuriste, en (15 ; 15).
- **Livraison** : le chat de la fleuriste. Bon animal en **(9 ; 6)** ; leurres en (6 ; 6), (9 ; 12).
- **Destinataire** : La fleuriste, en (15 ; 15).
- **Indice** : 10 % d'un nombre, c'est son dixième. 50 %, c'est sa moitié.
- **Ce qu'on apprend** : « Pétunia ! Ma jolie ! » 10 % de 90 = 9 et 50 % de 12 = 6 : elle était en (9 ; 6). « Merci, détective ! Et votre voleur ? Pensez aux cahiers de la libraire. »

### Étape 7 — Cinq cahiers (6e)

- **Énoncé** : Le voleur a acheté 5 cahiers à 3 €. Le prix total, en euros, est l'ordonnée de sa cachette ; son abscisse en est le cinquième.
- **Réponse** : aller en **(3 ; 15)** et inspecter (témoin : Le Chat Étiquette).
- **Indice** : 5 × 3 pour l'ordonnée. Le cinquième : on divise par 5.
- **Ce qu'on apprend** : Le Chat Étiquette, une glace à la patte, devant le Glacier ! 5 × 3 = 15 € et 15 ÷ 5 = 3 : (3 ; 15). « Miaou… j'ai tout payé, sauf le crayon. Le voilà ! »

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
