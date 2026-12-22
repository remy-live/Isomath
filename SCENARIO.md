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
- **Ce qu'on apprend** : « Une ombre à pinces, oui ! Elle a renversé le chariot de glaces. La marchande est furieuse. Son abscisse : le prix, en euros, de 8 glaces à 1,50 €. Son ordonnée : la monnaie rendue sur 10 € pour 3 glaces à 2 €. »

### Étape 3 — La marchande de glaces (6e)

- **Énoncé** : La marchande de glaces. Son abscisse : le prix, en euros, de 8 glaces à 1,50 €. Son ordonnée : la monnaie rendue, en euros, sur 10 € pour 3 glaces à 2 €.
- **Réponse** : aller en **(12 ; 4)** et inspecter (témoin : La marchande de glaces).
- **Indice** : 8 × 1,50 € = 12 €. Et 3 × 2 € = 6 € : sur 10 €, on rend 4 €.
- **Ce qu'on apprend** : « 12 € et 4 € : tu sais compter, toi ! Mon voleur a couru vers les rochers, et le chien du pêcheur l'a poursuivi. Le pêcheur est au point (13 ; 9). »
- **Question** : Trois beignets à 1,80 € pièce. Combien paie-t-on ? → **5,40 €** (3 × 1,80 = 3 × 1 + 3 × 0,80 = 3 + 2,40 = 5,40 €.)

### Étape 4 — Le chien du pêcheur (6e)

- **Énoncé** : Le pêcheur est au point (13 ; 9). Son chien Sardine a poursuivi le voleur : il a la même ordonnée que lui, et son abscisse vaut celle du pêcheur moins 9. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien du pêcheur. Bon animal en **(4 ; 9)** ; leurres en (9 ; 4), (4 ; 7).
- **Destinataire** : Le pêcheur, en (13 ; 9).
- **Indice** : Même ordonnée : 9. Abscisse : 13 − 9 = 4. Le point (4 ; 9).
- **Ce qu'on apprend** : « Sardine ! » Il était en (4 ; 9), du côté des parasols. « Il regarde la mer… La monitrice de voile a tout vu depuis l'eau. Son abscisse : la vitesse, en mètres par seconde, d'un voilier qui fait 300 m en 50 s. Son ordonnée : 2,5 × 4. »

### Étape 5 — La monitrice de voile (5e)

- **Énoncé** : La monitrice de voile. Son abscisse : la vitesse, en mètres par seconde, d'un voilier qui parcourt 300 m en 50 s. Son ordonnée : 2,5 × 4.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : La monitrice de voile).
- **Indice** : Vitesse = distance ÷ durée : 300 ÷ 50 = 6 m/s. Et 2,5 × 4 = 10.
- **Ce qu'on apprend** : « 6 mètres par seconde, un bon vent ! J'ai vu un crabe géant filer vers le rocher du bout de la plage. Son abscisse : l'aire, en m², d'un rectangle de 7 m sur 2 m. Son ordonnée : le périmètre, en mètres, d'un carré de 1,75 m de côté. »
- **Question** : Un voilier avance à 6 m/s. Quelle distance parcourt-il en 1 minute ? → **360 m** (1 minute = 60 secondes, et 60 × 6 = 360 m.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur. Son abscisse : l'aire, en m², d'un rectangle de 7 m sur 2 m. Son ordonnée : le périmètre, en mètres, d'un carré de 1,75 m de côté.
- **Réponse** : aller en **(14 ; 7)** et inspecter (témoin : Le Crabe Delta).
- **Indice** : Aire du rectangle : 7 × 2 = 14 m². Périmètre du carré : 4 × 1,75 = 7 m.
- **Ce qu'on apprend** : Le Crabe Delta, caché derrière un transat ! « Clac, clac… 7 × 2 = 14 et 4 × 1,75 = 7 : le point (14 ; 7). Je la trouvais jolie, cette vis. Tiens. »

### Manipulations

- 🤿 **Le plongeoir** (plonger du) : Du plongeoir au point le plus bas, combien de centimètres descend-il ? → **450** (3 m = 300 cm au-dessus de l'eau, plus 150 cm sous la surface.)
- 🚤 **Le pédalo** (embarquer sur) : Combien coûte une heure de pédalo, en euros ? → **16** (Une heure, c'est 4 quarts d'heure.)
- 🚩 **Le drapeau de baignade** (hisser) : Combien d'heures de surveillance cela fait-il ? → **8** (De 10 h à 18 h 30, il y a 8 h 30 min. Retire la demi-heure de pause.)
- 💡 **Le phare** (allumer) : Combien d'éclats lance-t-il en 1 minute ? → **12** (Une minute, c'est 60 secondes : combien de fois 5 secondes ?)
- 🏰 **Le château de sable** (bâtir ou raser) : Combien de seaux de sable faut-il en tout ? → **20** (4 × 3 seaux pour les tours, plus 8 pour les murs.)
- 🏐 **Le filet de beach-volley** (servir par-dessus) : Combien de points manque-t-il à l'équipe qui mène pour gagner le set ? → **4** (Elle a 17 points et doit en avoir 21.)
- 🪁 **Le cerf-volant** (lâcher) : Combien de mètres de fil faut-il dérouler ? → **20** (Un tiers de 30 m, c'est 10 m. Deux tiers, c'est le double.)
- 🍦 **Le chariot de glaces** (commander au) : Combien coûtent 4 cornets de deux boules, en euros ? → **14** (4 × 3,50 € : calcule 4 × 3 €, puis 4 × 0,50 €.)
- 🚿 **La douche de plage** (se rincer sous) : Combien de litres coulent en 20 secondes ? → **3** (20 secondes, c'est le tiers d'une minute : le tiers de 9 litres.)
- 🐚 **Les coquillages** (ramasser) : 5 objets à ramasser. Cinq coquillages ! En spirale, en éventail, en cône : la géométrie de la mer.
- 🏃 **Course d'orientation** (La monitrice du club de plage) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Pince-mi le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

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

- 🪣 **Le puits** (descendre le seau dans) : En combien de secondes le seau touche-t-il l'eau ? → **8** (Combien de fois 3 m dans 24 m ?)
- 🏰 **L'escalier du donjon** (monter) : Quelle est la hauteur du donjon, en mètres ? → **30** (150 × 20 cm = 3 000 cm. Convertis en mètres.)
- 🛡️ **Le chemin de ronde** (monter sur) : Quelle distance un garde parcourt-il en faisant tout le tour du chemin de ronde, en mètres ? → **400** (Le périmètre d'un carré : 4 fois le côté.)
- 🔨 **Le soufflet de la forge** (actionner) : Combien de fers doit-il forger ? → **60** (15 × 4 : calcule 10 × 4, puis 5 × 4.)
- 🎯 **La quintaine** (frapper) : À ce rythme, combien de tours ferait-il en 10 secondes ? → **15** (10 secondes, c'est 5 fois 2 secondes : 5 × 3 tours.)
- 🏹 **La cible des archers** (tirer sur) : Combien de points font ces trois flèches ? → **21** (9 + 7 + 5.)
- ☄️ **La catapulte** (charger) : un réglage à choisir, différent à chaque essai. Aujourd'hui, chaque sac de contrepoids ajoute 10 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **4 sacs** Aujourd'hui, chaque sac de contrepoids ajoute 8 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **5 sacs** Aujourd'hui, chaque sac de contrepoids ajoute 20 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **2 sacs** Aujourd'hui, chaque sac de contrepoids ajoute 5 m de portée. La botte de paille est à 40 m. Combien de sacs accrocher ? → **8 sacs**
- ⛓️ **Le treuil de la herse** (tourner) : Combien de tours de manivelle faut-il ? → **12** (1,80 m = 180 cm. Combien de fois 15 cm dans 180 cm ?)
- 💰 **Le coffre du trésor** (ouvrir) : Combien d'écus reviennent au seigneur ? → **100** (Un quart de 240 : 60. Un tiers de 240 : 80. Retire-les de 240.)
- 🪙 **Les écus perdus** (ramasser) : 5 objets à ramasser. Cinq écus retrouvés ! Avec les 240 du coffre, cela ferait 245… mais ceux-là étaient déjà comptés.
- 🏃 **Course d'orientation** (Le héraut du château) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Hermine la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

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

## 🛍️ La galerie marchande — « Soldes mouvementés à la galerie »

Identifiant : `galeries` • pièce à retrouver : le crayon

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
- **Ce qu'on apprend** : « Il s'est caché derrière les ballons, puis il est reparti ! » Tu es au point (4 ; −3) : l'opposé de −4 et l'opposé de 3.
- **Question** : Ici, tout est soldé à −25 %. Un ballon coûtait 20 €. Quel est son nouveau prix ? → **15 €** (25 % de 20 €, c'est le quart : 5 €. Nouveau prix : 20 − 5 = 15 €.)

### Étape 4 — Le chien de la confiseuse (5e)

- **Énoncé** : La patronne de la confiserie est au point (−3 ; −4). Son chien Caramel a couru après le voleur : il est au symétrique du point (−3 ; −4) par rapport à l'axe des ordonnées. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.
- **Livraison** : le chien de la confiseuse. Bon animal en **(3 ; −4)** ; leurres en (3 ; 4), (−3 ; 4).
- **Destinataire** : La patronne de la confiserie, en (−3 ; −4).
- **Indice** : Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.
- **Ce qu'on apprend** : « Caramel ! » Il était en (3 ; −4), au magasin de sport. « Il aboie vers les jouets : le voleur doit y être ! »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Une étiquette déchirée : « Mon abscisse : le prix, en euros, d'un jouet de 16 € soldé à −75 %. Mon ordonnée : la moitié de 8. »
- **Réponse** : aller en **(4 ; 4)** et inspecter (témoin : Le Chat des Soldes).
- **Indice** : −75 % : on enlève les trois quarts, il reste le quart du prix. Le quart de 16 € est 4 €. Et la moitié de 8 est 4.
- **Ce qu'on apprend** : Le Chat des Soldes, caché près du train électrique ! « Miaou… Il reste le quart de 16 €, soit 4 €, et la moitié de 8 fait 4 : le point (4 ; 4). Voilà le crayon. »

### Manipulations

- ⛲ **La fontaine aux pièces** (lancer une pièce) : Combien de centimes y a-t-il au fond de la fontaine ? → **100** (20 pièces de 5 centimes.)
- 🛗 **L'escalator** (monter) : En combien de secondes une marche va-t-elle du bas jusqu'en haut ? → **15** (30 marches, 2 marches chaque seconde.)
- 📸 **Le photomaton** (se faire photographier) : Combien coûtent 12 photos, en euros ? → **15** (12 photos, c'est 3 fois 4 photos.)
- 🥤 **Le distributeur de boissons** (acheter une boisson) : Combien de centimes la machine te rend-elle ? → **40** (2 € = 200 centimes, 1,60 € = 160 centimes.)
- 🎠 **Le cheval à pièces** (monter dessus) : Combien de minutes se balance-t-il pour 5 € ? → **10** (5 fois 2 minutes.)
- 🎹 **Le piano en libre-service** (jouer) : Combien de touches noires a-t-il ? → **36** (Enlève les 52 touches blanches des 88 touches.)
- 📚 **L'échelle de la librairie** (grimper) : Combien de livres porte ce rayonnage ? → **210** (6 × 35 : calcule 6 × 30, puis 6 × 5.)
- 🚂 **Le train électrique** (mettre en marche) : Combien de tours fait-il en 1 minute ? → **10** (Une minute, c'est 60 secondes : combien de fois 6 secondes ?)
- 🍬 **La machine à bonbons** (tourner la poignée) : Combien de bonbons rouges contient-elle ? → **12** (Un cinquième de 60 : partage 60 en 5 parts égales.)
- 🏀 **Le panier de basket** (tirer) : Combien de points rapportent 7 tirs réussis ? → **21** (7 fois 3 points.)
- 🧺 **Les paniers oubliés** (ranger) : 5 objets à ramasser. Les cinq paniers sont rangés ! Chacun contenait 4 articles oubliés : 20 articles retournent en rayon.
- 🐾 **Poursuite** (Caddie le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🦁 Le Zoo de Géomé — « Évasion au Zoo de Géomé »

Identifiant : `zoo` • pièce à retrouver : la rondelle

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
- **Ce qu'on apprend** : « Le milieu de (8 ; 2) et (12 ; 6), c'est bien (10 ; 4). J'ai vu une ombre rayée filer vers la ferme des enfants. La fermière cherche justement son chien ! Elle est au point (5 ; 3). »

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
- 🦜 **La trappe de la volière** (ouvrir) : Combien de perroquets rouges y a-t-il ? → **6** (Un quart de 24 : partage 24 en 4 parts égales.)
- ⚖️ **La balance de la nurserie** (peser le lionceau sur) : Combien pèsera-t-il dans 4 semaines, en kilogrammes ? → **5** (4 × 500 g = 2 000 g, soit 2 kg de plus que ses 3 kg.)
- 🍼 **Le biberon de l'éléphanteau** (préparer) : casse-tête (obtenir 4 L avec des seaux de 5 L et 3 L)
- 🔭 **La longue-vue** (regarder dans) : Combien de centimètres mesure-t-il en vrai ? → **5** (Il paraît 8 fois plus grand : divise 40 par 8.)
- 🔥 **Le brasero du goûter** (allumer) : Combien de brochettes peut-on faire avec un paquet ? → **6** (Combien de fois 5 dans 30 ?)
- 🪶 **Les plumes de perroquet** (ramasser) : 5 objets à ramasser. Cinq plumes : deux rouges, deux bleues, une jaune. Deux cinquièmes de rouges, deux cinquièmes de bleues, un cinquième de jaune.
- 🏃 **Course d'orientation** (L'animatrice du zoo) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Pistache la chapardeuse) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🎪 Le campement du cirque — « Le numéro disparu du Cirque Pythagore »

Identifiant : `cirque` • pièce à retrouver : la vis de réglage

> Le cirque Pythagore a planté son chapiteau dans le pré. Ici, pas de rues : des allées de sciure, des roulottes, une ménagerie. L'origine du repère est juste devant l'entrée du chapiteau, et 1 carreau = 10 m : les coordonnées vont de −7 à 7. Ce soir, grande première… mais la vis de réglage du trapèze a disparu ! Mène l'enquête, et essaie tout ce qui porte une pastille orange : canon, trapèze, cloche…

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

- **Énoncé** : Virgule s'arrête au milieu du segment qui joint les points (6 ; −4) et (0 ; −2).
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

Identifiant : `chapiteau` • pièce à retrouver : l'écrou doré

> Te voilà sous le Grand Chapiteau. La salle est ronde ; l'origine O du repère est le centre de la piste, et 1 carreau = 2 m. Pendant la répétition, l'écrou doré du grand trapèze a disparu… Interroge les artistes, et profites-en pour tout essayer : le fil, le trampoline, les projecteurs, la grosse caisse !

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
- 🦘 **Le trampoline** (sauter) : À quelle hauteur monte le 4e rebond, en centimètres ? → **200** (Double à chaque rebond : 25, puis 50, puis…)
- 🔥 **Le cerceau de feu** (allumer) : Quel est le diamètre du cerceau, en centimètres ? → **120** (Le diamètre est le double du rayon.)
- 🔵 **La boule d'équilibre** (pousser) : Combien de tours fait la boule pour traverser la piste ? → **4** (Combien de fois 3 m dans 12 m ?)
- 🔦 **La régie des projecteurs** (allumer) : Combien de tours de piste un rond de lumière fait-il en 1 minute ? → **5** (Une minute, c'est 60 secondes : combien de fois 12 secondes ?)
- 🥁 **La grosse caisse** (frapper) : Combien de coups frappe-t-il pendant un roulement de 1 minute ? → **120** (2 coups chaque seconde, pendant 60 secondes.)
- 🎤 **Le micro de Monsieur Loyal** (annoncer) : Combien de minutes dure le spectacle en tout ? → **63** (8 numéros de 6 minutes, puis ajoute l'entracte.)
- 🎭 **Le rideau des coulisses** (tirer la corde) : Combien d'anneaux dorés faut-il pour les 3 rideaux ? → **24** (3 rideaux, 2 pans par rideau, 4 anneaux par pan.)
- 🎩 **La malle du magicien** (ouvrir) : Combien de cartes reste-t-il dans le jeu ? → **39** (Le quart de 52, c'est 52 ÷ 4. Enlève-le de 52.)
- 🔴 **Les nez rouges des clowns** (ramasser) : 6 objets à ramasser. Tu as retrouvé les 6 nez rouges ! Les clowns sont 3 : cela fait 2 nez chacun, un sur le nez et un de rechange.

## 🎢 Géoland — « Panne générale à Géoland »

Identifiant : `parc` • pièce à retrouver : le curseur

> À Géoland, toutes les attractions s'arrêtent d'un coup : le Chat Looping a volé le curseur du Compas d'Or, qui servait de clé générale ! Tailles, vitesses, files d'attente : chaque calcul te donne les coordonnées de l'attraction suivante.

### Étape 1 — La mascotte (6e)

- **Énoncé** : Commence par l'Entrée de Géoland : Géo la mascotte t'attend au carrefour (9 ; 3).
- **Réponse** : aller en **(9 ; 3)** et inspecter (témoin : Géo la mascotte).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un chat a couru vers l'attraction interdite aux moins de 1,20 m ! Il mesure 135 cm. Le nombre de centimètres dont il dépasse la toise est l'ordonnée de cette attraction ; son abscisse est 9. »

### Étape 2 — La toise (6e)

- **Énoncé** : Il faut mesurer au moins 1,20 m. Le voleur mesure 135 cm : le nombre de centimètres dont il dépasse la toise est l'ordonnée de l'attraction ; son abscisse est 9.
- **Réponse** : aller en **(9 ; 15)** et inspecter (témoin : L'opérateur du Grand Huit).
- **Indice** : 1,20 m = 120 cm. Puis 135 − 120.
- **Ce qu'on apprend** : « Il est monté dans le dernier wagon ! » 135 − 120 = 15 cm : le Grand Huit est en (9 ; 15). « Mon train parcourt les 600 m de rails en 50 secondes. Sa vitesse, en mètres par seconde, est l'abscisse de l'attraction où il est allé ensuite, et aussi son ordonnée. »

### Étape 3 — La vitesse du train (5e)

- **Énoncé** : Le train du Grand Huit parcourt 600 m en 50 secondes. Sa vitesse, en mètres par seconde, est l'abscisse du lieu suivant, et aussi son ordonnée.
- **Réponse** : aller en **(12 ; 12)** et inspecter.
- **Indice** : Vitesse = distance ÷ durée : 600 ÷ 50.
- **Ce qu'on apprend** : Une tasse tourne toute seule aux Tasses Folles… avec des poils de chat dedans ! 600 ÷ 50 = 12 m/s : (12 ; 12). Sur le siège, son ticket de file : « 45 personnes devant vous. Le bateau en emmène 15 par tour, et chaque tour dure 3 minutes. » Au dos : « Nombre de tours à attendre : mon abscisse. Minutes d'attente : mon ordonnée. »
- **Question** : À 12 m/s, quelle distance le train parcourt-il en 10 secondes ? → **120 m** (12 mètres chaque seconde, pendant 10 secondes : 12 × 10 = 120 m.)

### Étape 4 — La file d'attente (6e)

- **Énoncé** : 45 personnes attendent. Le bateau en emmène 15 par tour, et chaque tour dure 3 minutes. Le nombre de tours à attendre est l'abscisse du lieu ; le nombre de minutes d'attente est son ordonnée.
- **Réponse** : aller en **(3 ; 9)** et inspecter (témoin : Le capitaine du Bateau Pirate).
- **Indice** : 45 ÷ 15 tours. Puis 3 minutes par tour.
- **Ce qu'on apprend** : « À l'abordage ! Il a fait trois tours, le bougre. » 45 ÷ 15 = 3 tours et 3 × 3 = 9 minutes : le Bateau Pirate est en (3 ; 9). « Il avait faim : un menu à 8 € et une boisson à 4 €. Ce prix est l'abscisse de l'endroit où il s'est caché ensuite. Avec ses 50 % de réduction, il a payé son ordonnée. »

### Étape 5 — Moitié prix (5e)

- **Énoncé** : Un menu à 8 € et une boisson à 4 € : le prix total, en euros, est l'abscisse du lieu. Avec 50 % de réduction, le prix payé est son ordonnée.
- **Réponse** : aller en **(12 ; 6)** et inspecter (témoin : Le gardien de la Maison Hantée).
- **Indice** : 8 + 4 pour le total. 50 % de réduction : on paie la moitié.
- **Ce qu'on apprend** : « Hou… il a eu si peur qu'il est ressorti en courant ! » 8 + 4 = 12 € et 12 ÷ 2 = 6 € : la Maison Hantée est en (12 ; 6). « Il parlait d'une tour de 45 m, dont la nacelle monte de 3 m par seconde. » Mais le magicien te fait signe : il a besoin de toi !

### Étape 6 — Le chat du magicien (5e)

- **Énoncé** : Avant de monter dans la tour, aide le magicien : son chat noir a disparu… pour de vrai. Trois chats noirs rôdent dans le parc ; le sien est au carrefour dont l'abscisse est 30 % de 20 et l'ordonnée le triple de 2. Va le chercher (Espace) et ramène-le devant le Théâtre de Magie, en (15 ; 9).
- **Livraison** : le chat du magicien. Bon animal en **(6 ; 6)** ; leurres en (6 ; 9), (9 ; 6).
- **Destinataire** : Le magicien, en (15 ; 9).
- **Indice** : 10 % de 20, c'est 2 : 30 %, c'est trois fois plus. Le triple de 2 : 3 × 2.
- **Ce qu'on apprend** : « Abracadabra ! Te revoilà, Hasard. » 30 % de 20 = 6 et 3 × 2 = 6 : il était en (6 ; 6). « Merci, détective. Votre voleur ? Pensez à la tour de 45 m. »

### Étape 7 — La montée de la tour (6e)

- **Énoncé** : La tour mesure 45 m et sa nacelle monte de 3 m par seconde. La durée de la montée, en secondes, est l'ordonnée de la cachette ; son abscisse en est le cinquième.
- **Réponse** : aller en **(3 ; 15)** et inspecter (témoin : Le Chat Looping).
- **Indice** : 45 ÷ 3 pour la durée. Puis divise par 5.
- **Ce qu'on apprend** : Le Chat Looping, agrippé au pied de la Tour Infernale ! 45 ÷ 3 = 15 secondes et 15 ÷ 5 = 3 : (3 ; 15). « Miaou… j'ai le vertige. Reprenez votre curseur, et rallumez tout ! »

## 🚇 Le Métro — « Le fantôme du Métro »

Identifiant : `metro` • pièce à retrouver : la goupille

> Dans les galeries du Métro, on parle d'un fantôme… C'est le Chat Tunnel, qui file de station en station avec la goupille du Compas d'Or ! Rames, tickets, niveaux sous la surface : chaque calcul te donne les coordonnées de la station suivante.

### Étape 1 — Le contrôleur (6e)

- **Énoncé** : Commence par l'Entrée Mairie : le contrôleur t'attend au carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le contrôleur).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Il a sauté par-dessus le portillon ! Une rame passe toutes les 4 minutes, et il en a laissé passer pendant 24 minutes avant de monter. Le nombre de rames qu'il a vues passer est l'abscisse de sa station, et aussi son ordonnée. »

### Étape 2 — Une rame toutes les 4 minutes (6e)

- **Énoncé** : Une rame passe toutes les 4 minutes. Le nombre de rames qui passent en 24 minutes est l'abscisse de la station, et aussi son ordonnée.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : La conductrice).
- **Indice** : Combien de fois 4 minutes dans 24 minutes ?
- **Ce qu'on apprend** : « Il est monté dans ma rame ! » 24 ÷ 4 = 6 : la Station Centrale est en (6 ; 6). « Il est resté 10 stations. Entre deux stations, je mets 90 secondes. La durée de son voyage, en minutes, est l'abscisse de la station où il est descendu. Son ordonnée ne change pas. »

### Étape 3 — Dix stations (5e)

- **Énoncé** : Le voleur voyage pendant 10 stations ; entre deux stations, la rame met 90 secondes. La durée du voyage, en minutes, est l'abscisse de la station ; son ordonnée ne change pas.
- **Réponse** : aller en **(15 ; 6)** et inspecter.
- **Indice** : 10 × 90 secondes = 900 secondes. Puis 60 secondes font une minute.
- **Ce qu'on apprend** : Un ticket froissé sur le quai de la Station Ordonnée ! 900 ÷ 60 = 15 minutes : (15 ; 6). Au dos du ticket : « Un ticket coûte 2 €. Avec 6 €, j'en achète un nombre égal à mon abscisse. Avec 18 €, un nombre égal à mon ordonnée. »
- **Question** : 90 secondes, c'est aussi… → **1 min 30 s** (90 = 60 + 30 : une minute (60 s) et encore 30 secondes.)

### Étape 4 — Des tickets à 2 € (6e)

- **Énoncé** : Un ticket coûte 2 €. Le nombre de tickets qu'on achète avec 6 € est l'abscisse de la station ; le nombre de tickets qu'on achète avec 18 € est son ordonnée.
- **Réponse** : aller en **(3 ; 9)** et inspecter (témoin : Le musicien du métro).
- **Indice** : 6 ÷ 2, puis 18 ÷ 2.
- **Ce qu'on apprend** : « Il m'a jeté une pièce… en chocolat ! » 6 ÷ 2 = 3 et 18 ÷ 2 = 9 : la Station Abscisse est en (3 ; 9). « Il a pris l'ascenseur. Nous sommes au niveau −3 et il est monté de 15 niveaux. Le numéro du niveau où il est arrivé est l'abscisse de l'endroit où il allait, et aussi son ordonnée. »

### Étape 5 — Du niveau −3 (5e)

- **Énoncé** : L'ascenseur part du niveau −3 et monte de 15 niveaux. Le numéro du niveau d'arrivée est l'abscisse du lieu, et aussi son ordonnée.
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : La guichetière).
- **Indice** : De −3 à 0, on monte de 3 niveaux. Il en reste 15 − 3 à monter.
- **Ce qu'on apprend** : « Il a demandé un plan ! » −3 + 15 = 12 : le Guichet est en (12 ; 12). « Il voulait la ligne rapide : la rame y roule à 36 km/h. » Mais l'employé des Objets Trouvés t'appelle au haut-parleur : il a besoin de toi !

### Étape 6 — Le chat des Objets Trouvés (5e)

- **Énoncé** : Avant de prendre la ligne rapide, aide l'employé des Objets Trouvés : son chat roux s'est perdu dans les galeries. Trois chats roux s'y promènent ; le sien est au carrefour d'abscisse −6 + 12 et d'ordonnée 4 − (−5). Va le chercher (Espace) et ramène-le devant les Objets Trouvés, en (12 ; 3).
- **Livraison** : le chat des Objets Trouvés. Bon animal en **(6 ; 9)** ; leurres en (9 ; 6), (6 ; 12).
- **Destinataire** : L'employé des Objets Trouvés, en (12 ; 3).
- **Indice** : −6 + 12 : on part de −6 et on avance de 12. Soustraire −5, c'est ajouter 5.
- **Ce qu'on apprend** : « Ticket ! Enfin retrouvé… c'est le comble, ici. » −6 + 12 = 6 et 4 − (−5) = 9 : il était en (6 ; 9). « Merci ! Votre fantôme ? Il a pris la ligne rapide, à 36 km/h. »

### Étape 7 — La ligne rapide (5e)

- **Énoncé** : La rame roule à 36 km/h, à vitesse constante, pendant un quart d'heure. La distance parcourue, en kilomètres, est l'abscisse de la cachette ; la durée du trajet, en minutes, est son ordonnée.
- **Réponse** : aller en **(9 ; 15)** et inspecter (témoin : Le Chat Tunnel).
- **Indice** : Un quart d'heure, c'est 60 ÷ 4 minutes. En un quart d'heure, la rame parcourt le quart de 36 km.
- **Ce qu'on apprend** : Le Chat Tunnel, au bout du quai de la Station Sommet ! 36 ÷ 4 = 9 km et 60 ÷ 4 = 15 minutes : (9 ; 15). « Miaou… terminus, tout le monde descend. Voilà votre goupille. »

## 🌴 La jungle — « Le trésor de la jungle »

Identifiant : `jungle` • pièce à retrouver : le niveau à bulle

> Bienvenue dans la jungle ! Pas de rues ici : une rivière, des sentiers de terre, un pont de lianes. L'origine du repère est au cœur de la forêt et 1 carreau = 50 m : les coordonnées vont de −8 à 8. Le Chat Liane a volé le niveau à bulle du Compas d'Or… Suis les sentiers, et essaie tout ce qui porte une pastille orange : pirogue, tyrolienne, liane !

### Étape 1 — L'exploratrice (5e)

- **Énoncé** : Suis le sentier depuis l'entrée de la forêt. L'exploratrice t'attend au point (−5 ; −4).
- **Réponse** : aller en **(−5 ; −4)** et inspecter (témoin : L'exploratrice).
- **Indice** : Abscisse −5, ordonnée −4 : les deux nombres sont négatifs.
- **Ce qu'on apprend** : « Te voilà ! Le Chat Liane a volé le niveau à bulle. Rejoins le campement : son abscisse vaut 0, et son ordonnée est la mienne augmentée de 1. »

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
- **Ce qu'on apprend** : Le Chat Liane, perché sur une racine près de la cascade ! « Miaou… −2 − 3 = −5, et l'opposé de −4, c'est 4. Voilà le niveau à bulle. » L'exploratrice dégage les racines : la porte du temple perdu est ouverte !

### Manipulations

- 🗿 **La dalle gravée** (déchiffrer) : Quel nombre faut-il graver dans la dernière case ? → **32** (Double le dernier nombre connu : 16 × 2.)
- 🔥 **Le feu de camp** (allumer) : Combien de bûches faut-il pour toute la nuit ? → **24** (3 bûches chaque heure, pendant 8 heures.)
- 🧰 **Le coffre de l'exploratrice** (ouvrir) : Quel est le code du cadenas ? → **49** (Récite la table de 7 : 35, 42, … et arrête-toi avant 50.)
- 🪘 **Le tam-tam** (frapper) : Combien de coups frappe-t-on en tout ? → **15** (5 séries de 3 coups.)
- 🧗 **La tyrolienne** (s'élancer) : Combien de secondes dure la descente ? → **50** (Chaque seconde, on avance de 8 m. Combien de fois 8 m dans 400 m ?)
- 🐊 **Les crocodiles** (lancer un poisson) : Combien de dents a-t-il en bas ? → **32** (Enlève les 34 dents du haut des 66 dents.)
- 🌿 **La liane** (se balancer) : Quelle distance parcourt-on en 1 seconde, en mètres ? → **20** (Partage 120 m en 6 parts égales.)
- 🛶 **La pirogue** (embarquer) : À cette allure, quelle distance remonte-t-on en 1 heure, en mètres ? → **3600** (Une heure, c'est 12 fois 5 minutes : 12 fois 300 m.)
- 🌈 **La cascade** (regarder à travers les gouttes) : Quelle est la hauteur d'un palier, en mètres ? → **8** (Partage 24 m en 3 parts égales.)
- 🍌 **Les régimes de bananes** (cueillir) : 4 objets à ramasser. Quatre régimes de 12 bananes : 48 bananes pour les 3 singes de la clairière. Cela fait 16 bananes chacun, sans dispute !
- 🏃 **Course d'orientation** (La monitrice d'orientation) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Ouistiti le chapardeur) : 4 déplacements annoncés, une balise à poser au point d'arrivée

## 🛕 Le temple perdu — « Les dalles du temple perdu »

Identifiant : `temple` • pièce à retrouver : la molette

> La porte du temple s'est refermée derrière toi. La salle est carrée ; l'origine du repère est dans son coin, et 1 carreau = 2 m. Au sol, 25 dalles portent chacune un nombre : elles ouvrent les portes de pierre… et elles vont te servir à suivre la piste du Chat des Ruines, qui a filé avec la molette du Compas d'Or.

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
- **Ce qu'on apprend** : « Pyramide ! » Elle dormait sur la dalle 45, au point (7 ; 5). « Elle a vu le voleur se glisser derrière une colonne… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Une griffure sur une dalle : « Mon abscisse : 81 ÷ 9. Mon ordonnée : 56 ÷ 8. » Trouve la cachette.
- **Réponse** : aller en **(9 ; 7)** et inspecter (témoin : Le Chat des Ruines).
- **Indice** : 81 ÷ 9 = 9, car 9 × 9 = 81. Et 56 ÷ 8 = 7, car 7 × 8 = 56.
- **Ce qu'on apprend** : Le Chat des Ruines, derrière la colonne ! « Miaou… 81 ÷ 9 = 9 et 56 ÷ 8 = 7 : le point (9 ; 7). Voilà la molette. » Il te reste les trois portes de pierre à ouvrir : lis la stèle !

### Manipulations

- 📜 **La stèle** (lire)
- 🔥 **Les torches** (allumer) : Pendant combien d'heures a-t-on de la lumière ? → **3** (4 × 45 minutes = 180 minutes. Combien d'heures ?)
- 🔔 **Le gong** (frapper) : On frappe 5 coups, chacun quand le précédent s'est tu. Pendant combien de secondes le gong résonne-t-il ? → **60** (5 coups de 12 secondes.)
- 🌞 **Le calendrier de pierre** (faire tourner) : Combien de jours compte cette année ? → **360** (18 × 20 : calcule 18 × 2, puis multiplie par 10.)
- 🏺 **Le bassin sacré** (verser les jarres) : Combien de litres d'eau y aura-t-il dans le bassin quand les 3 jarres seront versées ? → **45** (3 jarres de 15 litres.)
- 💎 **Le coffre du trésor** (ouvrir) : Combien de perles d'or y a-t-il dans le coffre ? → **300** (12 × 25 : 4 fois 25 font 100.)
- 🪨 **Le levier** (tirer) : En combien de secondes la boule atteint-elle la porte ? → **4** (Combien de fois 4 m dans 16 m ?)
- 💚 **Les pierres de jade** (ramasser) : 5 objets à ramasser. Les cinq pierres de jade ! Chacune pèse 120 g : cela fait 600 g de jade dans ton sac.
- 🗼 **Les disques du soleil** (déplacer) : casse-tête (tours de Hanoï à 3 disques, 7 coups au moins)
- 🗿 **Dalles** : marche sur le seul multiple de 7 → dalle **28**
- 🗿 **Dalles** : marche sur le nombre qui continue la suite 3, 6, 12, 24, … → dalle **48**
- 🗿 **Dalles** : marche sur le plus petit nombre qui est à la fois multiple de 4 et multiple de 6 → dalle **12**

## 🗿 Le sanctuaire du Totem — « Le Totem des nombres »

Identifiant : `totem` • pièce à retrouver : la charnière dorée

> Derrière la statue du jaguar, un passage secret : le sanctuaire du Totem des nombres ! Six épreuves le gardent, parfois de calcul, parfois de réflexes. Ici, pas de coordonnées : avance d'épreuve en épreuve, jusqu'à la rune dorée qui termine chacune. Un piège qui te prend ne t'arrête pas : tu repars du dernier point de reprise.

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

- **Énoncé** : Dans le grand couloir, la boule tombe derrière toi et remplit tout le passage. Cours (touche Maj, ou un clic loin devant) te plaquer dans le renfoncement du mur, à mi-chemin, et laisse-la passer : elle finit dans la fosse. Tourne ensuite la manivelle des engrenages pour lever la grille, et rejoins la rune dorée.
- **Réponse** : aller en **(4 ; 12)** et inspecter.
- **Indice** : Le renfoncement est du côté opposé à la salle du Totem, au milieu du couloir. Pour les engrenages : la petite roue a 8 dents, la grande 24 ; il faut 3 tours de petite roue pour 1 tour de grande.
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

Identifiant : `usine` • pièce à retrouver : le boulon

> À l'Usine à Maths, une machine vient de s'arrêter : le Chat Rouage a dévissé le boulon du Compas d'Or, qui tenait tout l'engrenage ! Cadences, boîtes, engrenages : chaque calcul te donne les coordonnées de l'atelier suivant.

### Étape 1 — La cheffe d'atelier (6e)

- **Énoncé** : Commence par le Portail de l'Usine : la cheffe d'atelier t'attend au carrefour (3 ; 3).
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

- **Énoncé** : La grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse du lieu ; quand la grande fait 5 tours, c'est son ordonnée.
- **Réponse** : aller en **(3 ; 15)** et inspecter (témoin : Le mécanicien).
- **Indice** : À chaque tour, la grande roue fait défiler 60 dents : combien de fois les 20 dents de la petite ?
- **Ce qu'on apprend** : « Il a dévissé le boulon de cette machine ! » 60 ÷ 20 = 3 tours, et 5 × 3 = 15 : la Salle des Machines est en (3 ; 15). « Une cuve de 1 200 litres se vide dans des bidons de 100 litres ; l'usine tourne de 6 h à 21 h. » Mais le cuisinier de la Cantine t'appelle : il a besoin de toi !

### Étape 6 — Le chien de la cantine (6e)

- **Énoncé** : Avant de vider cette cuve, aide le cuisinier : son chien a suivi un camion. Trois chiens bruns traînent dans l'usine ; le sien est au carrefour d'abscisse 150 ÷ 10 et dont l'ordonnée est la moitié de 18. Va le chercher (Espace) et ramène-le devant la Cantine, en (12 ; 6).
- **Livraison** : le chien du cuisinier. Bon animal en **(15 ; 9)** ; leurres en (9 ; 15), (15 ; 12).
- **Destinataire** : Le cuisinier de la Cantine, en (12 ; 6).
- **Indice** : 150 ÷ 10 pour l'abscisse, 18 ÷ 2 pour l'ordonnée.
- **Ce qu'on apprend** : « Écrou ! À la niche ! » 150 ÷ 10 = 15 et 18 ÷ 2 = 9 : il était en (15 ; 9). « Merci ! Et ton saboteur ? Pense à la cuve et aux horaires de l'usine. »

### Étape 7 — La cuve et les horaires (6e)

- **Énoncé** : Une cuve de 1 200 litres remplit des bidons de 100 litres : le nombre de bidons est l'abscisse de la cachette. L'usine tourne de 6 h à 21 h : le nombre d'heures de marche est son ordonnée.
- **Réponse** : aller en **(12 ; 15)** et inspecter (témoin : Le Chat Rouage).
- **Indice** : Combien de fois 100 dans 1 200 ? Puis 21 − 6.
- **Ce qu'on apprend** : Le Chat Rouage, coincé entre deux Cuves ! 1 200 ÷ 100 = 12 bidons et 21 − 6 = 15 heures : (12 ; 15). « Miaou… quelle mécanique ! Tenez, votre boulon. Resserrez-le bien. »

## 🛰️ La Station Kepler — « Alerte sur la Station Kepler »

Identifiant : `station` • pièce à retrouver : la lentille

> Alerte rouge sur la Station Kepler : le Chat Comète flotte de module en module avec la lentille du Compas d'Or ! Orbites, pesanteur, compte à rebours : chaque calcul te donne les coordonnées du module suivant.

### Étape 1 — La commandante (6e)

- **Énoncé** : Commence par le Sas d'Entrée : la commandante t'attend au carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La commandante).
- **Indice** : L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.
- **Ce qu'on apprend** : « Un passager clandestin ! Il est à bord depuis 9 heures. La station fait le tour de la Terre en 90 minutes : le nombre de tours qu'il a faits est l'abscisse du module où il se cache, et aussi son ordonnée. »

### Étape 2 — Neuf heures en orbite (5e)

- **Énoncé** : La station fait un tour de la Terre en 90 minutes. Le nombre de tours faits en 9 heures est l'abscisse du module, et aussi son ordonnée.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le cosmonaute).
- **Indice** : 9 heures = 9 × 60 = 540 minutes. Combien de fois 90 minutes ?
- **Ce qu'on apprend** : « Il a mangé ma purée en tube ! » 540 ÷ 90 = 6 tours : le Module de Vie est en (6 ; 6). « Il a pris un scaphandre de 90 kg. Sur la Lune, tout pèse 6 fois moins : ce que pèserait le scaphandre là-bas, en kilogrammes, est l'abscisse de l'endroit où il est parti. Son ordonnée ne change pas. »

### Étape 3 — Six fois moins lourd (6e)

- **Énoncé** : Sur la Lune, tout pèse 6 fois moins. Un scaphandre de 90 kg y pèserait un nombre de kilogrammes égal à l'abscisse du lieu suivant ; son ordonnée ne change pas.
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
- **Ce qu'on apprend** : « Il a croqué une tomate de l'espace ! » 12 ÷ 4 = 3 salades et 12 − 3 = 9 tomates : la Serre est en (3 ; 9). « La station mesure 135 m, faite de modules de 15 m mis bout à bout. » Mais le Laboratoire t'appelle à l'interphone : on a besoin de toi !

### Étape 6 — Le chien-robot (6e)

- **Énoncé** : Avant de compter les modules, aide la scientifique : son chien-robot s'est échappé du Laboratoire. Trois chiens-robots roulent dans les coursives ; le sien est au carrefour d'abscisse 1,5 × 10 et d'ordonnée 120 ÷ 10. Va le chercher (Espace) et ramène-le devant le Laboratoire, en (12 ; 3).
- **Livraison** : le chien-robot du laboratoire. Bon animal en **(15 ; 12)** ; leurres en (12 ; 15), (15 ; 15).
- **Destinataire** : La scientifique, en (12 ; 3).
- **Indice** : Multiplier par 10 décale la virgule d'un rang : 1,5 × 10 = 15. Diviser 120 par 10 : on enlève le zéro.
- **Ce qu'on apprend** : « Bip ! Retour à la base, Pixel. » 1,5 × 10 = 15 et 120 ÷ 10 = 12 : il était en (15 ; 12). « Merci ! Et le clandestin ? Comptez les modules de la station. »

### Étape 7 — Les modules bout à bout (6e)

- **Énoncé** : La station mesure 135 m ; elle est faite de modules de 15 m mis bout à bout. Le nombre de modules est l'abscisse de la cachette ; la longueur d'un module, en mètres, est son ordonnée.
- **Réponse** : aller en **(9 ; 15)** et inspecter (témoin : Le Chat Comète).
- **Indice** : Combien de fois 15 dans 135 ? Essaie 15 × 9.
- **Ce qu'on apprend** : Le Chat Comète, accroché à la Grande Antenne ! 135 ÷ 15 = 9 modules de 15 m : (9 ; 15). « Miaou… Houston, j'ai un problème. Tenez, votre lentille. »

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
