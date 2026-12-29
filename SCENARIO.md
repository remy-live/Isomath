# IsoMacro — scénario complet

_Fichier généré par `npm run scenario` à partir du code : ne pas le modifier à la main._

Coordonnées dans le repère de chaque ville (abscisse ; ordonnée). L'échelle de chaque ville est donnée avec elle.

## 🌱 Le Hameau — « Premiers pas »

Identifiant : `hameau` • pièce à retrouver : la première vis • 1 carreau = 100 m • Chemins : 3 et 3

> Bienvenue au Hameau, détective ! Chaque point a deux nombres : l'abscisse, sur l'axe rouge, puis l'ordonnée, sur l'axe bleu.

### Étape 1 — Le croisement (6e)

- **Énoncé** : La boulangère t'attend près du point (3 ; 3), là où les deux chemins se croisent.
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La boulangère).
- **Indice** : Le 3 rouge, et le 3 bleu : avance tout droit jusqu'au croisement.
- **Ce qu'on apprend** : « On a volé ma recette ! Le voleur est parti sur ce chemin, jusqu'à l'abscisse 5. »

### Étape 2 — L'abscisse change (6e)

- **Énoncé** : Le voleur est parti du croisement (3 ; 3). Ordonnée : la même. Abscisse : 5.
- **Réponse** : aller en **(5 ; 3)** et inspecter.
- **Indice** : L'ordonnée reste 3 : garde le même chemin. L'abscisse 5 se lit sur l'axe rouge.
- **Ce qu'on apprend** : De la farine par terre ! C'est bien le point (5 ; 3).

### Étape 3 — L'ordonnée change (6e)

- **Énoncé** : Le voleur se cache tout près. Abscisse : 3. Ordonnée : 5.
- **Réponse** : aller en **(3 ; 5)** et inspecter (témoin : Le Chaton Farine).
- **Indice** : Reviens au croisement (3 ; 3), puis monte jusqu'au 5 bleu.
- **Ce qu'on apprend** : Le Chaton Farine ! « Je voulais juste un croissant. Tiens, ta recette, et une vis du Compas d'Or. »

## 🍀 Les Quatre-Chemins — « Le Bouquet envolé »

Identifiant : `chemins` • pièce à retrouver : la deuxième vis • 1 carreau = 100 m • Chemins : 3 et 6

> Ici, il y a quatre croisements. Attention à l'ordre : (3 ; 6) et (6 ; 3), ce n'est pas le même point !

### Étape 1 — La fleuriste (6e)

- **Énoncé** : La fleuriste t'attend près du croisement (3 ; 6).
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : La fleuriste).
- **Indice** : D'abord l'abscisse, 3, sur l'axe rouge. Puis l'ordonnée, 6, sur l'axe bleu.
- **Ce qu'on apprend** : « Mon bouquet a disparu ! Le voleur a mélangé les deux nombres : il est allé en (6 ; 3). »

### Étape 2 — Dans l'autre sens (6e)

- **Énoncé** : Le voleur a inversé les deux nombres : il est allé au point (6 ; 3).
- **Réponse** : aller en **(6 ; 3)** et inspecter.
- **Indice** : Cette fois, c'est le 6 rouge et le 3 bleu.
- **Ce qu'on apprend** : Un pétale ! (6 ; 3) et (3 ; 6) sont bien deux points différents.
- **Question** : Dans le point (6 ; 3), quel nombre est l'ordonnée ? → **3** (Le second nombre est l'ordonnée : ici, 3. Le premier, 6, est l'abscisse.)

### Étape 3 — Deux carreaux plus loin (6e)

- **Énoncé** : Pars du croisement (6 ; 3). Abscisse : 2 de plus. Ordonnée : la même.
- **Réponse** : aller en **(8 ; 3)** et inspecter.
- **Indice** : Abscisse : 6 + 2. L'ordonnée reste 3.
- **Ce qu'on apprend** : Encore un pétale ! 6 + 2 = 8 : c'est bien le point (8 ; 3).

### Étape 4 — Le dernier croisement (6e)

- **Énoncé** : Le voleur se cache au dernier croisement. Abscisse : 6. Ordonnée : 6 aussi.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le Chat Pétale).
- **Indice** : Le 6 rouge et le 6 bleu : c'est le croisement le plus loin du 0.
- **Ce qu'on apprend** : Le Chat Pétale ! « C'était pour offrir. Tiens, le bouquet, et une vis du Compas d'Or. »

## 🏡 Petit-Repère — « L'Étui disparu »

Identifiant : `village` • pièce à retrouver : l'étui • 1 carreau = 100 m • Rues : 4, 9 et 14

> L'étui du Compas d'Or a disparu de l'école de Petit-Repère. Lis bien les points : l'abscisse d'abord, l'ordonnée ensuite.

### Étape 1 — La maîtresse (6e)

- **Énoncé** : La maîtresse t'attend près du carrefour (4 ; 4). Va la voir !
- **Réponse** : aller en **(4 ; 4)** et inspecter (témoin : La maîtresse).
- **Indice** : Le 4 rouge et le 4 bleu : marche jusqu'à leur croisement.
- **Ce qu'on apprend** : « L'étui était sur mon bureau ! Une ombre a filé vers la Mairie, au point (9 ; 4). »

### Étape 2 — Devant la Mairie (6e)

- **Énoncé** : Le voleur a filé vers le point (9 ; 4). Va fouiller là-bas.
- **Réponse** : aller en **(9 ; 4)** et inspecter.
- **Indice** : Depuis (4 ; 4), l'ordonnée ne change pas : reste sur la même rue, jusqu'à l'abscisse 9.
- **Ce qu'on apprend** : Des traces de pattes devant la Mairie ! Elles partent plus loin…
- **Question** : Dans (9 ; 4), quel nombre est l'abscisse ? → **9** (On écrit toujours l'abscisse en premier : dans (9 ; 4), l'abscisse est 9 et l'ordonnée est 4.)

### Étape 3 — Les traces de pattes (6e)

- **Énoncé** : Pars du point (9 ; 4). Abscisse : 5 de plus. Ordonnée : 5 de plus.
- **Réponse** : aller en **(14 ; 9)** et inspecter (témoin : L'épicière).
- **Indice** : Abscisse : 9 + 5. Ordonnée : 4 + 5.
- **Ce qu'on apprend** : « Un chat masqué ? Il est passé devant mon épicerie, oui ! »

### Étape 4 — Le message de l'affiche (6e)

- **Énoncé** : Le chat a écrit sur l'affiche « Chat perdu » du square, près de (6 ; 10). Lis-la, puis va où elle dit.
- **Réponse** : aller en **(4 ; 14)** et inspecter (témoin : La boulangère).
- **Indice** : Le message donne l'abscisse, puis l'ordonnée.
- **Ce qu'on apprend** : « Oui, il est venu ici ! Il m'a pris un croissant, et il a filé. »

### Étape 5 — Le chien du maire (6e)

- **Énoncé** : Le chien du maire attend en (14 ; 4). Ramène-le au maire, près de (9 ; 4). Attention, d'autres chiens lui ressemblent !
- **Livraison** : le chien du maire. Bon animal en **(14 ; 4)** ; leurres en (4 ; 14), (14 ; 14).
- **Destinataire** : Le maire, en (9 ; 4).
- **Indice** : Le 14 rouge et le 4 bleu : (14 ; 4), et non (4 ; 14).
- **Ce qu'on apprend** : « Filou ! Merci, détective. Il a flairé le voleur : il se cache sur la rue d'ordonnée 14. »

### Étape 6 — Au milieu de la rue (6e)

- **Énoncé** : Le voleur se cache près du milieu de la rue, entre (4 ; 14) et (14 ; 14).
- **Réponse** : aller en **(9 ; 14)** et inspecter (témoin : Le Chat Zigzag).
- **Indice** : Les deux points ont la même ordonnée. Abscisse du milieu : (4 + 14) ÷ 2.
- **Ce qu'on apprend** : Le Chat Zigzag ! « Je rends l'étui. Mais le Compas, lui, est au Musée de Géomé-Ville… et mes amis y sont déjà ! »

## ▦ Géomé-Ville — « Le Vol du Compas d'Or »

Identifiant : `grid` • pièce à retrouver : la branche gauche • 1 carreau = 100 m • Canal : y = 9

> Cette nuit, le Compas d'Or a disparu du Musée des Sciences ! Le voleur l'a démonté en morceaux. Suis sa piste.

### Étape 1 — Le témoin du Musée (6e)

- **Énoncé** : Le gardien du Musée t'attend près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le gardien du Musée).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu.
- **Ce qu'on apprend** : « Le voleur avait un masque… et une longue queue ! Il a couru 600 m vers le canal, tout droit. »

### Étape 2 — Tout droit vers le canal (6e)

- **Énoncé** : Depuis (3 ; 3), le voleur a couru 600 m vers le canal : son ordonnée augmente. Un carreau, c'est 100 m.
- **Réponse** : aller en **(3 ; 9)** et inspecter.
- **Indice** : 600 m, c'est 6 carreaux. L'abscisse reste 3 ; l'ordonnée devient 3 + 6.
- **Ce qu'on apprend** : Des miettes de croissant sur le pont ! 3 + 6 = 9 : c'est bien (3 ; 9).
- **Question** : Le voleur est passé de la rue y = 3 à la rue x = 3 : ces deux rues sont perpendiculaires. Quel angle forment-elles ? → **90°** (Deux droites perpendiculaires forment un angle droit : 90°.)

### Étape 3 — Le reflet dans le canal (5e)

- **Énoncé** : Le rendez-vous est au symétrique de la Boulangerie (3 ; 6) par rapport au canal, la droite d'ordonnée 9.
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : La jardinière des Serres).
- **Indice** : La Boulangerie est à 3 carreaux du canal. Va à 3 carreaux de l'autre côté, sur la même rue.
- **Ce qu'on apprend** : « Oui, il est passé devant mes Serres ! Il avait un autre rendez-vous. »

### Étape 4 — À mi-chemin (5e)

- **Énoncé** : Le rendez-vous est au milieu du segment qui relie l'Observatoire (15 ; 3) à la Tour de l'Horloge (9 ; 15).
- **Réponse** : aller en **(12 ; 9)** et inspecter.
- **Indice** : Abscisse du milieu : (15 + 9) ÷ 2. Ordonnée du milieu : (3 + 15) ÷ 2.
- **Ce qu'on apprend** : Un ticket de bus est tombé sur le pont ! Il y a un message au dos.

### Étape 5 — Demi-tour autour du Grand Pont (5e)

- **Énoncé** : « Je file au symétrique du Marché (6 ; 15) par rapport au Grand Pont (9 ; 9). »
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : L'épicier).
- **Indice** : Le pont est au milieu. De (6 ; 15) à (9 ; 9) : +3 et −6. Refais le même chemin depuis le pont.
- **Ce qu'on apprend** : « Il m'a acheté du lait… pour un chat ? »

### Étape 6 — Le chat de la fleuriste (6e)

- **Énoncé** : Le chat de la fleuriste dort au milieu de (4 ; 14) et (10 ; 16). Rapporte-le près de (14 ; 12).
- **Livraison** : le chat de la fleuriste. Bon animal en **(7 ; 15)** ; leurres en (6 ; 11), (9 ; 11).
- **Destinataire** : La fleuriste, en (14 ; 12).
- **Indice** : Abscisse du milieu : (4 + 10) ÷ 2. Ordonnée : (14 + 16) ÷ 2.
- **Ce qu'on apprend** : « Mon Pompon ! Merci, détective. Ce matin, il a vu filer quelqu'un avec un objet doré. »

### Étape 7 — Deux cercles, une cachette (6e)

- **Énoncé** : Il est tout près du point à 3 carreaux de l'Horloge (9 ; 15) ET à 3 carreaux du Kiosque (12 ; 12). Son ordonnée est plus petite que 15.
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Chat Pi).
- **Indice** : Deux points sont à 3 carreaux de l'un et de l'autre. Un seul a une ordonnée plus petite que 15.
- **Ce qu'on apprend** : Le Chat Pi ! « D'accord, je rends ce morceau. Mais mes complices ont emporté les autres… »

## ◎ Place de l'Étoile — « La Ronde du Renard »

Identifiant : `radial` • pièce à retrouver : la branche droite • Anneaux : 300 m et 600 m • 6 avenues

> Le Renard Radian tourne en rond ! Six avenues partent de l'Obélisque O (9 ; 9). Deux anneaux l'entourent, à 300 m et à 600 m.

### Étape 1 — Au centre de tout (6e)

- **Énoncé** : Va au centre de la place : le pied de l'Obélisque, là où les six avenues se rejoignent.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le serveur du café).
- **Indice** : C'est la place ronde, au milieu de la carte : O (9 ; 9).
- **Ce qu'on apprend** : « Je l'ai vu ! Il est entré par (12 ; 9), et il est ressorti juste en face de l'Obélisque. »

### Étape 2 — Juste en face (5e)

- **Énoncé** : Trouve le symétrique du point (12 ; 9) par rapport à l'Obélisque O (9 ; 9).
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : La fleuriste).
- **Indice** : O est au milieu. De (12 ; 9) à O, l'abscisse diminue de 3 : diminue-la encore de 3.
- **Ce qu'on apprend** : « Il a traversé toute la place en ligne droite ! » C'est un demi-tour : 180°.

### Étape 3 — Cent vingt degrés (5e)

- **Énoncé** : Depuis (3 ; 9), il a tourné de 120° autour de l'Obélisque, sur le GRAND anneau, dans le sens des aiguilles d'une montre.
- **Réponse** : aller en **(12 ; 14.2)** et inspecter (témoin : Le kiosquier).
- **Indice** : Les six avenues partagent le tour (360°) en 6 : 60° chacune. 120°, c'est deux avenues plus loin.
- **Ce qu'on apprend** : « Deux avenues plus loin, c'est bien ici ! »
- **Question** : Les 6 avenues sont régulièrement espacées. Quel angle y a-t-il entre deux avenues voisines ? → **60°** (360° ÷ 6 = 60°.)

### Étape 4 — Triangle équilatéral (5e)

- **Énoncé** : Il va au troisième sommet d'un triangle équilatéral : O, puis E (15 ; 9), puis lui. Son ordonnée est plus petite que 9.
- **Réponse** : aller en **(12 ; 3.8)** et inspecter.
- **Indice** : Dans un triangle équilatéral, les angles mesurent 60° : une avenue plus loin que E, sur le grand anneau.
- **Ce qu'on apprend** : Une empreinte de patte ! Les trois côtés mesurent bien 600 m.

### Étape 5 — Le chien du kiosquier (6e)

- **Énoncé** : Le chien du kiosquier est au milieu de (4 ; 4) et (10 ; 8). Ramène-le à son maître, en (3 ; 12).
- **Livraison** : le chien du kiosquier. Bon animal en **(7 ; 6)** ; leurres en (4 ; 2), (6 ; 2).
- **Destinataire** : Le kiosquier, en (3 ; 12).
- **Indice** : Abscisse du milieu : (4 + 10) ÷ 2. Ordonnée : (4 + 8) ÷ 2.
- **Ce qu'on apprend** : « Médor ! Merci. Il aboyait après un drôle de passant qui tournait autour de la place. »

### Étape 6 — Un quart de tour (6e)

- **Énoncé** : Pars de (12 ; 9). Sur le PETIT anneau, fais un quart de tour, dans le sens inverse des aiguilles d'une montre.
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Renard Radian).
- **Indice** : Un quart de tour : tu arrives juste au-dessus du centre. Même abscisse que O, ordonnée 9 + 3.
- **Ce qu'on apprend** : Le Renard Radian ! « Je tournais en rond, de toute façon. Voici mon morceau. »
- **Question** : Quelle longueur de petit anneau a-t-il parcourue ? (périmètre d'un cercle = 2 × π × rayon) → **≈ 471 m** (Périmètre ≈ 2 × 3,14 × 300 = 1 884 m. Un quart de tour : 1 884 ÷ 4 = 471 m.)

## ≈ Port-Courbe — « Le Secret de la Baie »

Identifiant : `coastal` • pièce à retrouver : la vis centrale • 1 carreau = 100 m • Jetée : x = 12

> Cette nuit, une barque a accosté à Port-Courbe. Les rues tournent, mais le quadrillage reste ton meilleur ami.

### Étape 1 — Au bout de la jetée (6e)

- **Énoncé** : La jetée va de (12 ; 7) à (12 ; 2). Va au bout qui a la plus petite ordonnée, au pied du phare.
- **Réponse** : aller en **(12 ; 2)** et inspecter (témoin : Le gardien du phare).
- **Indice** : Compare les deux ordonnées, 7 et 2 : la plus petite est 2.
- **Ce qu'on apprend** : « Une barque a déposé quelqu'un ici. Il portait un sac ! »
- **Question** : À vol d'oiseau, quelle distance sépare le phare (12 ; 2) de la bouée rouge (8 ; 5) ? → **500 m** (Écarts : 4 et 3. Pythagore : 4² + 3² = 16 + 9 = 25 = 5². Donc 5 carreaux = 500 m.)

### Étape 2 — Un kilomètre tout rond (4e)

- **Énoncé** : Son sac est caché à 10 carreaux du phare (12 ; 2), sur la plage. L'abscisse du point vaut 4.
- **Réponse** : aller en **(4 ; 8)** et inspecter.
- **Indice** : Écart des abscisses : 12 − 4 = 8. Cherche l'écart d des ordonnées : 8² + d² = 10².
- **Ce qu'on apprend** : Le sac est là, sous un parasol ! 8² + 6² = 100 = 10² : tu es bien à 10 carreaux du phare.

### Étape 3 — Le ticket du glacier (6e)

- **Énoncé** : Dans le sac, un ticket du glacier. Sa boutique est près du point (6 ; 10).
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le glacier).
- **Indice** : Abscisse 6, ordonnée 10 : c'est sur la route qui longe la mer.
- **Ce qu'on apprend** : « Un client pressé ! Il voulait savoir combien mesure la corniche… »
- **Question** : Sur le plan, la corniche mesure environ 20 carreaux (1 carreau = 100 m). Quelle est sa longueur réelle ? → **2 km** (20 × 100 m = 2 000 m = 2 km.)

### Étape 4 — Le chat du marin (5e)

- **Énoncé** : Le chat du marin dort au milieu de (5 ; 10) et (11 ; 14). Rapporte-le au marin, en (14 ; 15).
- **Livraison** : le chat du marin. Bon animal en **(8 ; 12)** ; leurres en (6 ; 8), (9 ; 8).
- **Destinataire** : Le marin, en (14 ; 15).
- **Indice** : Abscisse du milieu : (5 + 11) ÷ 2. Ordonnée : (10 + 14) ÷ 2.
- **Ce qu'on apprend** : « Moussaillon ! Merci. Tiens, il a de la peinture dorée sur les moustaches… »

### Étape 5 — À égale distance (6e)

- **Énoncé** : Il se cache sur la corniche, près du point à la même distance de la Villa Mimosa (7 ; 13) et de la Villa Azur (13 ; 13).
- **Réponse** : aller en **(10 ; 8.3)** et inspecter (témoin : La Loutre Hypoténuse).
- **Indice** : Tous ces points sont sur la médiatrice : ici, la droite d'abscisse 10. Où coupe-t-elle la corniche ?
- **Ce qu'on apprend** : La Loutre Hypoténuse ! « Flûte, la médiatrice m'a trahie… Tiens, voilà la vis du Compas. »
- **Question** : La médiatrice du segment [Mimosa – Azur] le coupe en son milieu. Quel angle forme-t-elle avec ce segment ? → **90°** (La médiatrice est perpendiculaire au segment : 90°.)

## ♜ Vieux-Bourg — « L'Ombre des Remparts »

Identifiant : `medieval` • pièce à retrouver : la pointe sèche • 1 carreau = 100 m • Deux ponts : x = 5 et x = 12

> Une ombre a franchi la porte du Vieux-Bourg. Suis-la entre les vieilles pierres…

### Étape 1 — Entre les deux tours (6e)

- **Énoncé** : L'ombre s'est arrêtée à la même distance des tours T1 (3 ; 2) et T2 (15 ; 2), sur la ligne d'ordonnée 5.
- **Réponse** : aller en **(9 ; 5)** et inspecter (témoin : La fromagère).
- **Indice** : À la même distance des deux tours, c'est au milieu : l'abscisse est (3 + 15) ÷ 2.
- **Ce qu'on apprend** : « Oui, à la fontaine ! Puis son abscisse a diminué de 4, et son ordonnée a augmenté de 3. »

### Étape 2 — Le raccourci de Pythagore (4e)

- **Énoncé** : Pars de la fontaine (9 ; 5). Abscisse : 4 de moins. Ordonnée : 3 de plus.
- **Réponse** : aller en **(5 ; 8)** et inspecter.
- **Indice** : Abscisse : 9 − 4. Ordonnée : 5 + 3.
- **Ce qu'on apprend** : Au pied du pont, une inscription est gravée dans la pierre…
- **Question** : À vol d'oiseau, quelle distance sépare la fontaine (9 ; 5) du point (5 ; 8) ? → **500 m** (4² + 3² = 25 = 5² : 500 m à vol d'oiseau (et non 700 m en suivant les deux côtés).)

### Étape 3 — Symétrie du Vieux Chêne (5e)

- **Énoncé** : « Je suis près du symétrique de la tour T2 (15 ; 2) par rapport au Vieux Chêne (9 ; 8). »
- **Réponse** : aller en **(3 ; 14)** et inspecter (témoin : Le meunier).
- **Indice** : De la tour au chêne : −6 et +6. Refais le même chemin depuis le chêne.
- **Ce qu'on apprend** : « Une ombre ? Elle a filé vers la Chapelle. »
- **Question** : « Les ailes de mon moulin font 12 tours par minute. » Combien de tours en 2 min 30 s ? → **30** (2 min 30 s = 2,5 min, et 2,5 × 12 = 30 tours (proportionnalité).)

### Étape 4 — Le chat de la fromagère (5e)

- **Énoncé** : Le chat de la fromagère dort au milieu de (9 ; 15) et (13 ; 17). Rapporte-le en (4 ; 14).
- **Livraison** : le chat de la fromagère. Bon animal en **(11 ; 16)** ; leurres en (11 ; 11), (8 ; 12).
- **Destinataire** : La fromagère, en (4 ; 14).
- **Indice** : Abscisse du milieu : (9 + 13) ÷ 2. Ordonnée : (15 + 17) ÷ 2.
- **Ce qu'on apprend** : « Camembert ! Merci, détective. Il a griffé un voleur près des remparts. »

### Étape 5 — Cinq cents mètres de la Chapelle (4e)

- **Énoncé** : Elle se cache à 5 carreaux de la Chapelle (9 ; 12). Abscisse : 13. Ordonnée : plus grande que 12.
- **Réponse** : aller en **(13 ; 15)** et inspecter (témoin : La Fouine Médiatrice).
- **Indice** : Écart des abscisses : 13 − 9 = 4. Cherche l'écart d des ordonnées : 4² + d² = 5².
- **Ce qu'on apprend** : La Fouine Médiatrice ! « Trois, quatre, cinq… encore ce triangle ! Prends la pointe du Compas. »

## ✛ Île Zéro — « Le Raton des Relatifs »

Identifiant : `zero` • pièce à retrouver : la mine de crayon • Origine O au centre • abscisses et ordonnées relatives

> Sur l'Île Zéro, le point O (0 ; 0) est au centre. À gauche de O, les abscisses sont négatives ; en bas, les ordonnées sont négatives.

### Étape 1 — Abscisse négative (5e)

- **Énoncé** : Va au carrefour de la Bibliothèque : le point (−3 ; 3).
- **Réponse** : aller en **(−3 ; 3)** et inspecter (témoin : La bibliothécaire).
- **Indice** : L'abscisse −3 est à 3 carreaux à gauche de O. L'ordonnée 3 est à 3 carreaux au-dessus.
- **Ce qu'on apprend** : « Il a lu un livre sur les symétries, puis il est parti juste en face. »

### Étape 2 — Miroir sur l'axe des ordonnées (5e)

- **Énoncé** : Trouve le symétrique du point (−3 ; 3) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le maître d'école).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « Je l'ai vu ! Il est reparti en face, de l'autre côté de l'axe rouge. »

### Étape 3 — Miroir sur l'axe des abscisses (5e)

- **Énoncé** : Trouve le symétrique du point (3 ; 3) par rapport à l'axe rouge, celui des abscisses.
- **Réponse** : aller en **(3 ; −3)** et inspecter.
- **Indice** : Cette fois, l'abscisse ne change pas. L'ordonnée devient son opposé.
- **Ce qu'on apprend** : Un papier froissé : « J'ajoute −9 à mon abscisse et 6 à mon ordonnée. »

### Étape 4 — Additionner des relatifs (5e)

- **Énoncé** : Pars du point (3 ; −3). Abscisse : ajoute −9. Ordonnée : ajoute 6.
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : L'arbitre du Stade).
- **Indice** : Abscisse : 3 + (−9). Ordonnée : (−3) + 6.
- **Ce qu'on apprend** : « Il vient de filer vers le point opposé à celui d'ici ! »
- **Question** : Sur la rue y = 3, quelle distance sépare les points (−6 ; 3) et (6 ; 3) ? → **1 200 m** (6 − (−6) = 12 carreaux, soit 1 200 m.)

### Étape 5 — Le chat du pêcheur (5e)

- **Énoncé** : Le chat du pêcheur est au symétrique de (−4 ; 0) par rapport à O. Rapporte-le au pêcheur, près de (−3 ; 0).
- **Livraison** : le chat du pêcheur. Bon animal en **(4 ; 0)** ; leurres en (3 ; −4), (6 ; −4).
- **Destinataire** : Le pêcheur, en (−3 ; 0).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Sardine ! Merci. Il a vu une barque filer vers l'autre rive. »

### Étape 6 — Les opposés (5e)

- **Énoncé** : Pars du point (−6 ; 3). Abscisse : l'opposé de −6. Ordonnée : l'opposé de 3.
- **Réponse** : aller en **(6 ; −3)** et inspecter (témoin : Le Raton Relatif).
- **Indice** : L'opposé de −6 est 6. L'opposé de 3 est −3.
- **Ce qu'on apprend** : Le Raton Relatif ! « Moins par moins… je m'y perds moi-même. Voilà la mine du Compas ! »

## 🏨 Le Grand Hôtel — « Drôle de nuit au Grand Hôtel »

Identifiant : `hotel` • pièce à retrouver : le capuchon doré • 6 étages, de −2 à 3 • 1 ascenseur

> Le capuchon doré du Compas a disparu de sa vitrine ! L'hôtel a six étages, et le voleur aime l'ascenseur.

### Étape 1 — Le réceptionniste (5e)

- **Énoncé** : Le réceptionniste t'attend dans le hall, au point (3 ; 4).
- **Réponse** : aller en **étage 0, (3 ; 4)** et inspecter (témoin : Le réceptionniste).
- **Indice** : Le hall, c'est l'étage 0 : tu y es déjà. Abscisse 3, ordonnée 4.
- **Ce qu'on apprend** : « Un petit dormeur masqué a pris l'ascenseur ! La gouvernante l'a vu, juste au-dessus. »

### Étape 2 — La gouvernante (5e)

- **Énoncé** : La gouvernante. Étage : 1. Abscisse : 8. Ordonnée : 7.
- **Réponse** : aller en **étage 1, (8 ; 7)** et inspecter (témoin : La gouvernante).
- **Indice** : D'abord l'étage : va dans l'ascenseur et appuie sur 1. Ensuite, cherche le 8 rouge et le 7 bleu.
- **Ce qu'on apprend** : « Il a sauté sur tous les lits ! Puis il est descendu sous le hall, à la buanderie. »

### Étape 3 — La lingère (5e)

- **Énoncé** : La lingère. Étage : −1. Abscisse : 7. Ordonnée : 3.
- **Réponse** : aller en **étage −1, (7 ; 3)** et inspecter (témoin : La lingère).
- **Indice** : L'étage −1 est un étage sous le hall. Dans l'ascenseur, appuie sur −1.
- **Ce qu'on apprend** : « Il a fait la sieste dans mes serviettes, et il est remonté de trois étages. »

### Étape 4 — Le pianiste (5e)

- **Énoncé** : Le pianiste. Étage : −1 + 3. Abscisse : 8. Ordonnée : 6.
- **Réponse** : aller en **étage 2, (8 ; 6)** et inspecter (témoin : Le pianiste).
- **Indice** : L'étage : pars de −1 et monte de 3. Tu passes par 0, puis 1.
- **Ce qu'on apprend** : « Il ronflait sur mon piano ! Le caniche de la directrice l'a poursuivi jusqu'au parking. »

### Étape 5 — Le caniche de la directrice (5e)

- **Énoncé** : Le caniche. Étage : 1 − 3. Abscisse : 3. Ordonnée : 7. Ramène-le à la directrice, à l'étage 0, en (7 ; 3).
- **Livraison** : le caniche. Bon animal en **étage −2, (3 ; 7)** ; leurres en (7 ; 7), (3 ; 8).
- **Destinataire** : La directrice, en étage 0, (7 ; 3).
- **Indice** : L'étage : pars de 1 et descends de 3. Tu passes par 0, puis −1.
- **Ce qu'on apprend** : « Mon Pompon ! Il a trois poils gris dans la gueule. Le voleur dort sûrement sous les étoiles. »

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur dort. Étage : −2 + 5. Abscisse : 9 − 2. Ordonnée : 2 × 2.
- **Réponse** : aller en **étage 3, (7 ; 4)** et inspecter (témoin : Le Loir Ronfleur).
- **Indice** : L'étage : pars de −2 et monte de 5. Puis 9 − 2 en abscisse, et 2 × 2 en ordonnée.
- **Ce qu'on apprend** : Le Loir Ronfleur bâille : « Le capuchon doré ? C'est mon bonnet de nuit… Bon, d'accord, reprends-le. »

### Manipulations — étage −2 (le parking)

- 🚧 **La barrière** (lever) : Combien de places sont libres ? → **10** (Un quart des places est libre : 40 ÷ 4.)
- 🔌 **La borne de recharge** (brancher) : Dans combien de minutes sera-t-elle à 80 % ? → **36** (De 20 à 80, il manque 60 % : 6 fois 10 %.)

### Manipulations — étage −1 (la buanderie)

- 👕 **Les machines à laver** (lancer) : Combien de fois faut-il lancer les quatre machines ensemble ? → **3** (Les quatre ensemble lavent 28 kg. Combien de fois 28 dans 84 ?)
- 🌡️ **La chaudière** (régler) : De combien de degrés l'a-t-elle réchauffée ? → **48** (De 12 à 60 : 60 − 12.)
- 👔 **Le fer à repasser** (prendre) : Combien de minutes pour tout repasser ? → **42** (10 chemises : 30 minutes. 4 chemises : 12 minutes.)

### Manipulations — étage 0 (le hall)

- 🛎️ **La sonnette** (appuyer sur) : Combien de secondes met-il pour aller de l'étage −2 à l'étage 3 ? → **10** (De −2 à 3, il y a 5 étages à monter.)
- 🚪 **La porte tambour** (pousser) : De combien de degrés tourne-t-elle ? → **180** (Un tour complet, c'est 360 degrés.)
- 👜 **Le chariot à bagages** (monter sur) : Combien de kilos porte-t-il ? → **55** (4 × 12 = 48, puis on ajoute 7.)

### Manipulations — étage 1 (les chambres)

- 🛏️ **Le lit qui rebondit** (sauter sur) : À combien de centimètres monte le troisième saut ? → **20** (80, puis 40, puis…)
- 🛁 **La baignoire** (faire couler) : En combien de minutes se remplit-elle ? → **10** (Combien de fois 15 dans 150 ?)
- 🔑 **Les clés égarées** (ramasser) : 3 objets à ramasser. Trois clés : les chambres 11, 12 et 13. Le premier chiffre, c'est l'étage.

### Manipulations — étage 2 (la salle de bal)

- 🎹 **Le piano** (jouer du) : Combien de minutes de valse, en tout ? → **10** (4 × 2 minutes, et 4 × 30 secondes, qui font 2 minutes.)
- 💃 **La boule à facettes** (allumer) : Combien de tours fait-elle en 3 minutes ? → **15** (3 fois 5 tours.)
- 🥂 **La pyramide de coupes** (remplir) : Combien de coupes en tout ? → **30** (16, puis 9, puis 4, puis 1.)

### Manipulations — étage 3 (le toit)

- 🏊 **Le plongeoir** (sauter du) : Quelle est son aire, en mètres carrés ? → **40** (Longueur × largeur.)
- 🔭 **Le télescope** (regarder dans) : Combien de mètres séparent le sol du parking, à l'étage −2, du sol du toit, à l'étage 3 ? → **15** (De −2 à 3, il y a 5 étages.)
- 💡 **L'enseigne lumineuse** (allumer) : Combien d'heures reste-t-elle allumée ? → **11** (De 20 h à minuit, puis de minuit à 7 h.)

## ⇄ Les Deux-Rives — « L'Hermine aux Vecteurs »

Identifiant : `rives` • pièce à retrouver : la molette • 1 carreau = 100 m • Fleuve : x = 9

> Aux Deux-Rives, l'Hermine Vecteur ne se déplace que par translations : même direction, même sens, même longueur.

### Étape 1 — La même translation (4e)

- **Énoncé** : Une translation envoie A (3 ; 3) sur B (6 ; 9). La même envoie l'Hermine depuis (12 ; 3). Où arrive-t-elle ?
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : Le chef de chantier).
- **Indice** : De A à B : +3 et +6. Fais le même déplacement depuis (12 ; 3).
- **Ce qu'on apprend** : « Une hermine blanche ? Elle a bondi par ici, oui ! »
- **Question** : Quelle est, à vol d'oiseau, la longueur du déplacement de A (3 ; 3) à B (6 ; 9) ? → **≈ 671 m** (3² + 6² = 9 + 36 = 45, et √45 ≈ 6,71 carreaux, soit environ 671 m.)

### Étape 2 — Le quatrième sommet (5e)

- **Énoncé** : Elle va au point D : ABCD est un parallélogramme, avec A (3 ; 3), B (12 ; 3) et C (15 ; 12).
- **Réponse** : aller en **(6 ; 12)** et inspecter.
- **Indice** : On va de A à D comme on va de B à C : +3 et +9.
- **Ce qu'on apprend** : Des traces de pattes blanches ! C'est bien le quatrième sommet.

### Étape 3 — Sur un pont (4e)

- **Énoncé** : « Je suis sur un pont, à 5 carreaux de D (6 ; 12). Mon ordonnée est plus grande que 12. »
- **Réponse** : aller en **(10 ; 15)** et inspecter.
- **Indice** : 4 carreaux d'un côté et 3 de l'autre, cela fait 5 en ligne droite : 4² + 3² = 5².
- **Ce qu'on apprend** : Une touffe de poils blancs sur la Passerelle !

### Étape 4 — Le chien du meunier (5e)

- **Énoncé** : Le chien du meunier est au milieu de (4 ; 7) et (10 ; 11). Ramène-le au meunier, près de (3 ; 3).
- **Livraison** : le chien du meunier. Bon animal en **(7 ; 9)** ; leurres en (6 ; 5), (3 ; 6).
- **Destinataire** : Le meunier, en (3 ; 3).
- **Indice** : Abscisse du milieu : (4 + 10) ÷ 2. Ordonnée : (7 + 11) ÷ 2.
- **Ce qu'on apprend** : « Farine ! Merci. Il a reniflé une piste qui mène au bout du chemin… »

### Étape 5 — Le dernier bond (4e)

- **Énoncé** : Dernier bond ! Pars du point (10 ; 15). Abscisse : 4 de moins. Ordonnée : 6 de moins.
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : L'Hermine Vecteur).
- **Indice** : Abscisse : 10 − 4. Ordonnée : 15 − 6.
- **Ce qu'on apprend** : L'Hermine Vecteur ! « Tu m'as suivie à la trace… Tiens, voilà la molette du Compas d'Or ! »
- **Question** : Quelle translation ramènerait l'Hermine à son point de départ (10 ; 15) ? → **+4 en abscisse, +6 en ordonnée** (La translation « retour » a la même direction et la même longueur, mais le sens contraire.)

## ✖ Pythagoria — « Le Chat des Tables »

Identifiant : `pytha` • pièce à retrouver : la boîte à mines • Case = abscisse × ordonnée

> La ville est une table de Pythagore géante ! Chaque case vaut son abscisse fois son ordonnée.

### Étape 1 — Première empreinte (6e)

- **Énoncé** : Une empreinte de patte est sur la case 3 × 4. Abscisse : 3. Ordonnée : 4.
- **Réponse** : aller en **(3 ; 4)** et inspecter (témoin : Le maître d'école).
- **Indice** : Le 3 rouge, puis le 4 bleu. Cette case vaut 3 × 4 = 12.
- **Ce qu'on apprend** : « Le chat est passé en récitant : 12, 24, 36… Il comptait de 12 en 12 ! »

### Étape 2 — Le facteur qui manque (6e)

- **Énoncé** : Le chat est sur une case qui vaut 56. Abscisse : 8. Ordonnée : à toi de la trouver !
- **Réponse** : aller en **(8 ; 7)** et inspecter (témoin : La libraire).
- **Indice** : 8 × ? = 56. Récite la table de 8.
- **Ce qu'on apprend** : « Il a traversé en courant ! 8 × 7 = 56, bien vu, détective. »

### Étape 3 — Le nombre qui manque (5e)

- **Énoncé** : Le chat est allé sur la case d'abscisse 6 qui vaut 42.
- **Réponse** : aller en **(6 ; 7)** et inspecter (témoin : L'épicier).
- **Indice** : 6 × ? = 42 : le nombre qui manque est 42 ÷ 6.
- **Ce qu'on apprend** : « 6 × 7 = 42 ! Il a posé une caisse de pommes ici, et il est reparti. »
- **Question** : Quelle autre case de la table vaut aussi 42 ? → **(7 ; 6)** (7 × 6 = 42 : on peut échanger l'abscisse et l'ordonnée, le produit ne change pas.)

### Étape 4 — Deux indices (5e)

- **Énoncé** : Le produit des deux coordonnées vaut 36, leur somme vaut 13. L'abscisse est la plus petite.
- **Réponse** : aller en **(4 ; 9)** et inspecter (témoin : Le glacier).
- **Indice** : 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6 : lequel a une somme égale à 13 ?
- **Ce qu'on apprend** : « Il a fait la sieste ici ! Puis il est parti vers la grande diagonale… »

### Étape 5 — Le chat de la boulangère (5e)

- **Énoncé** : Le chat de la boulangère dort sur la case d'abscisse 6 qui vaut 66. Rapporte-le en (9 ; 7).
- **Livraison** : le chat de la boulangère. Bon animal en **(6 ; 11)** ; leurres en (6 ; 6), (3 ; 7).
- **Destinataire** : La boulangère, en (9 ; 7).
- **Indice** : 6 × ? = 66 : le nombre qui manque est 66 ÷ 6.
- **Ce qu'on apprend** : « Brioche ! Merci. Il a vu le Chat des Tables filer vers la diagonale. »

### Étape 6 — La diagonale des carrés (5e)

- **Énoncé** : Le chat se cache sur la case qui vaut 81. Son abscisse et son ordonnée sont égales.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le Chat des Tables).
- **Indice** : Quel nombre, multiplié par lui-même, donne 81 ?
- **Ce qu'on apprend** : Le Chat des Tables ! « 9 × 9 = 81… Bien joué. Voici la boîte à mines du Compas. »
- **Question** : Sur la diagonale, combien de cases valent moins de 50 ? → **7** (1, 4, 9, 16, 25, 36, 49 : les carrés de 1 à 7 sont inférieurs à 50, et 8 × 8 = 64 ne l'est pas.)

## 🏠 Le Manoir — « Le Collier du Manoir »

Identifiant : `manoir` • pièce à retrouver : l'anneau • 1 carreau = 2 m • 6 pièces

> Le collier de Madame a disparu ! Entre dans le Manoir : le quadrillage continue à l'intérieur.

### Étape 1 — Le majordome (6e)

- **Énoncé** : Entre par la porte, et va voir le majordome au point (2 ; 5).
- **Réponse** : aller en **(2 ; 5)** et inspecter (témoin : Le majordome).
- **Indice** : La porte est sur le chemin d'abscisse 2. Avance tout droit jusqu'à l'ordonnée 5.
- **Ce qu'on apprend** : « Enfin, détective ! La cuisinière a vu quelque chose. Elle est dans la cuisine. »

### Étape 2 — La cuisinière (6e)

- **Énoncé** : Pars du majordome (2 ; 5). Ordonnée : la même. Abscisse : 10.
- **Réponse** : aller en **(10 ; 5)** et inspecter (témoin : La cuisinière).
- **Indice** : Garde l'ordonnée 5, et traverse le salon tout droit.
- **Ce qu'on apprend** : « J'ai entendu un tiroir grincer dans le bureau ! »
- **Question** : De (2 ; 5) à (10 ; 5), tu as parcouru 8 carreaux. Rappel : 1 carreau = 2 m. Quelle distance, en mètres ? → **16 m** (8 × 2 m = 16 m.)

### Étape 3 — Le tiroir du bureau (5e)

- **Énoncé** : Pars de la cuisinière (10 ; 5). Abscisse : 4 de moins. Ordonnée : 3 de plus.
- **Réponse** : aller en **(6 ; 8)** et inspecter.
- **Indice** : Abscisse : 10 − 4. Ordonnée : 5 + 3. On entre dans le bureau par le salon.
- **Ce qu'on apprend** : Te voilà dans le bureau. Un tiroir est ouvert… et il y a des traces de pattes !

### Étape 4 — Le chat de Madame (5e)

- **Énoncé** : La chatte est au symétrique de (2 ; 9) par rapport à la droite d'abscisse 6. Rapporte-la à Madame, en (2 ; 9).
- **Livraison** : le chat de Madame. Bon animal en **(10 ; 9)** ; leurres en (8 ; 9), (11 ; 9).
- **Destinataire** : Madame de Géomé, en (2 ; 9).
- **Indice** : (2 ; 9) est à 4 carreaux de cette droite. Va à 4 carreaux de l'autre côté, même ordonnée.
- **Ce qu'on apprend** : « Minette ! Elle a tout vu. Regardez, elle fixe le salon… »

### Étape 5 — Sous le tapis (5e)

- **Énoncé** : Minette regarde le milieu du segment qui relie (6 ; 8) et (8 ; 4).
- **Réponse** : aller en **(7 ; 6)** et inspecter.
- **Indice** : Abscisse du milieu : (6 + 8) ÷ 2. Ordonnée : (8 + 4) ÷ 2.
- **Ce qu'on apprend** : Un mot est caché sous le tapis !
- **Question** : Le salon est un rectangle de 8 m sur 9 m. Quelle est son aire ? → **72 m²** (Aire d'un rectangle : 8 × 9 = 72 m². (34 m, c'est son périmètre.))

### Étape 6 — La cachette (5e)

- **Énoncé** : Le coupable se cache ici. Abscisse : le triple de 3. Ordonnée : 2 de plus que l'abscisse.
- **Réponse** : aller en **(9 ; 11)** et inspecter (témoin : Le Chat Baignoire).
- **Indice** : Abscisse : 3 × 3. Ordonnée : ce nombre, plus 2.
- **Ce qu'on apprend** : Le Chat Baignoire, derrière le panier à linge ! « Voilà le collier, et l'anneau du Compas d'Or. »

## 🐢 Île Tortue — « Le Trésor de l'Île Tortue »

Identifiant : `tortue` • pièce à retrouver : la pointe de rechange • 1 carreau = 100 m • Chemins : 5 et 13

> Quatre chemins de sable, un phare… et un voleur qui croyait être tranquille. Un morceau du Compas est sur l'île !

### Étape 1 — Le pêcheur (6e)

- **Énoncé** : Le pêcheur répare ses filets au croisement (5 ; 5).
- **Réponse** : aller en **(5 ; 5)** et inspecter (témoin : Le pêcheur).
- **Indice** : Abscisse 5 sur l'axe rouge, ordonnée 5 sur l'axe bleu.
- **Ce qu'on apprend** : « Quelqu'un a filé sur ce chemin ! Il a avancé de 8 carreaux, tout droit. »

### Étape 2 — Sur le chemin du bas (6e)

- **Énoncé** : Pars du croisement (5 ; 5). Abscisse : 8 de plus. Ordonnée : la même.
- **Réponse** : aller en **(13 ; 5)** et inspecter.
- **Indice** : Abscisse : 5 + 8. L'ordonnée reste 5.
- **Ce qu'on apprend** : Des empreintes dans le sable !
- **Question** : Il a parcouru 8 carreaux. Rappel : 1 carreau = 100 m. Quelle distance, en mètres ? → **800 m** (8 × 100 m = 800 m.)

### Étape 3 — Le reflet du phare (5e)

- **Énoncé** : Les empreintes mènent au symétrique de (13 ; 5) par rapport à la droite d'ordonnée 9.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : La gardienne du phare).
- **Indice** : (13 ; 5) est à 4 carreaux de cette droite. Va à 4 carreaux de l'autre côté, même abscisse.
- **Ce qu'on apprend** : « Il est passé au pied de mon phare ! Mon chien l'a suivi, et il n'est pas revenu… »

### Étape 4 — Le chien de la gardienne (5e)

- **Énoncé** : Le chien est au milieu de (5 ; 13) et (13 ; 13). Ramène-le à la gardienne, en (13 ; 9).
- **Livraison** : le chien de la gardienne. Bon animal en **(9 ; 13)** ; leurres en (5 ; 13), (13 ; 5).
- **Destinataire** : La gardienne du phare, en (13 ; 9).
- **Indice** : Les deux points ont la même ordonnée. Abscisse du milieu : (5 + 13) ÷ 2.
- **Ce qu'on apprend** : « Écume ! Te voilà ! Il a flairé le voleur : de l'autre côté de l'île. »

### Étape 5 — De l'autre côté de l'île (5e)

- **Énoncé** : Le voleur est au symétrique de (13 ; 9) par rapport au centre de l'île, (9 ; 9).
- **Réponse** : aller en **(5 ; 9)** et inspecter.
- **Indice** : De (13 ; 9) à (9 ; 9) : −4, et rien. Refais le même chemin depuis (9 ; 9).
- **Ce qu'on apprend** : Une pelle est plantée dans le sable !

### Étape 6 — À égale distance (5e)

- **Énoncé** : Le trésor est sur le chemin, à la même distance de (5 ; 5) et de (13 ; 5).
- **Réponse** : aller en **(9 ; 5)** et inspecter (témoin : Le Chat Corsaire).
- **Indice** : Les deux points ont la même ordonnée. Abscisse du milieu : (5 + 13) ÷ 2.
- **Ce qu'on apprend** : Le Chat Corsaire ! « Mon île déserte ne l'était pas assez… Tiens, la pointe de rechange du Compas. »

## ⛰ Mont-Gradin — « Les Marches du Trésor »

Identifiant : `gradin` • pièce à retrouver : la vis du pivot • 1 carreau = 100 m • 3 terrasses : 0 m, 12 m, 24 m

> Mont-Gradin a trois terrasses, reliées par des escaliers. Un morceau du Compas d'Or est caché ici.

### Étape 1 — La marchande du bas (6e)

- **Énoncé** : La marchande t'attend sur la terrasse du bas, au point (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La marchande).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu.
- **Ce qu'on apprend** : « Le voleur est monté par l'escalier ! Il allait vers la Bibliothèque. »

### Étape 2 — Au milieu de la ville (5e)

- **Énoncé** : Monte jusqu'au milieu du segment qui relie (3 ; 3) et (15 ; 15) : c'est devant la Bibliothèque.
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : (3 + 15) ÷ 2, pour l'abscisse comme pour l'ordonnée. Prends un escalier.
- **Ce qu'on apprend** : Te voilà devant la Bibliothèque. Sur les pavés, des traces de pattes…
- **Question** : Tu viens de monter un escalier de 60 marches de 20 cm chacune. De combien de mètres es-tu monté ? → **12 m** (60 × 20 cm = 1 200 cm, soit 12 m.)

### Étape 3 — L'horloger (6e)

- **Énoncé** : L'horloger. Pars du point (9 ; 9). Abscisse : 5 de plus. Ordonnée : la même.
- **Réponse** : aller en **(14 ; 9)** et inspecter (témoin : L'horloger).
- **Indice** : L'ordonnée reste 9. Abscisse : 9 + 5.
- **Ce qu'on apprend** : « Il est passé en courant ! Il a fait peur au chat de la bibliothécaire. »

### Étape 4 — Le chat de la bibliothécaire (5e)

- **Énoncé** : Le chat est au symétrique de (12 ; 15) par rapport à la droite d'abscisse 9. Rapporte-le en (9 ; 9).
- **Livraison** : le chat de la bibliothécaire. Bon animal en **(6 ; 15)** ; leurres en (12 ; 15), (3 ; 15).
- **Destinataire** : La bibliothécaire, en (9 ; 9).
- **Indice** : (12 ; 15) est à 3 carreaux de cette droite. Va à 3 carreaux de l'autre côté, même ordonnée.
- **Ce qu'on apprend** : « Mon Gribouille ! Merci. J'ai vu le voleur redescendre tout en bas. »

### Étape 5 — Tout en bas (5e)

- **Énoncé** : Le voleur s'est arrêté au symétrique de (3 ; 15) par rapport au centre de la ville, (9 ; 9).
- **Réponse** : aller en **(15 ; 3)** et inspecter.
- **Indice** : De (3 ; 15) à (9 ; 9) : +6 et −6. Refais le même chemin depuis (9 ; 9).
- **Ce qu'on apprend** : Une vis dorée est tombée ici ! Mais il est déjà reparti…
- **Question** : Le voleur est passé de la terrasse du haut (24 m) à celle du bas (0 m). De combien son altitude a-t-elle changé ? → **−24 m** (Il descend : 0 − 24 = −24 m.)

### Étape 6 — Entre deux escaliers (5e)

- **Énoncé** : Il est tout en haut, sur la droite d'ordonnée 14, à la même distance des escaliers (6 ; 11) et (12 ; 11).
- **Réponse** : aller en **(9 ; 14)** et inspecter (témoin : Le Chat Perché).
- **Indice** : Son abscisse est au milieu : (6 + 12) ÷ 2.
- **Ce qu'on apprend** : Le Chat Perché ! « Trois terrasses, cinq escaliers, et tu m'as trouvé. Voilà la vis du pivot. »

## 🔺 Butte-Carrée — « Le Sommet des Trois Carrés »

Identifiant : `butte` • pièce à retrouver : la bague striée • 1 carreau = 100 m • 3 étages : 0 m, 12 m, 24 m

> Butte-Carrée est une pyramide à trois étages, toute symétrique. Un morceau du Compas d'Or est caché ici.

### Étape 1 — Le guide (6e)

- **Énoncé** : Le guide t'attend tout en bas, au point (2 ; 2).
- **Réponse** : aller en **(2 ; 2)** et inspecter (témoin : Le guide).
- **Indice** : Abscisse 2 sur l'axe rouge, ordonnée 2 sur l'axe bleu : tout près de toi.
- **Ce qu'on apprend** : « Ici, tout est symétrique ! Le voleur le sait : il a couru juste en face. »

### Étape 2 — De l'autre côté de l'escalier (5e)

- **Énoncé** : Le voleur est au symétrique de (2 ; 2) par rapport à la droite d'abscisse 9, celle du grand escalier.
- **Réponse** : aller en **(16 ; 2)** et inspecter.
- **Indice** : (2 ; 2) est à 7 carreaux de cette droite. Va à 7 carreaux de l'autre côté, même ordonnée.
- **Ce qu'on apprend** : Une trace de craie ! Il est monté au premier étage.
- **Question** : Le premier étage est un carré de 10 carreaux de côté. Rappel : 1 carreau = 100 m. Quel est son périmètre ? → **4 000 m** (Un côté : 10 × 100 m = 1 000 m. Périmètre : 4 × 1 000 m = 4 000 m.)

### Étape 3 — Au premier étage (5e)

- **Énoncé** : Pars du point (16 ; 2). Abscisse : 4 de moins. Ordonnée : 10 de plus. Monte l'escalier !
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : La jardinière).
- **Indice** : Abscisse : 16 − 4. Ordonnée : 2 + 10. Les escaliers sont au milieu de chaque côté.
- **Ce qu'on apprend** : « Il est passé par ici ! Il a fait peur au chat du jardinier, qui s'est sauvé. »

### Étape 4 — Le chat du jardinier (5e)

- **Énoncé** : Le chat est au symétrique de (6 ; 12) par rapport à (9 ; 9). Rapporte-le au jardinier, en (6 ; 12).
- **Livraison** : le chat du jardinier. Bon animal en **(12 ; 6)** ; leurres en (6 ; 6), (13 ; 9).
- **Destinataire** : Le jardinier, en (6 ; 12).
- **Indice** : De (6 ; 12) à (9 ; 9) : +3 et −3. Refais le même chemin depuis (9 ; 9).
- **Ce qu'on apprend** : « Nuage ! Merci. Le voleur ? Il est monté tout en haut. »

### Étape 5 — Au sommet (5e)

- **Énoncé** : Le voleur est à la même distance des quatre coins : (4 ; 4), (14 ; 4), (14 ; 14) et (4 ; 14).
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : C'est le centre du carré : (4 + 14) ÷ 2, pour l'abscisse comme pour l'ordonnée.
- **Ce qu'on apprend** : Te voilà au sommet ! Mais il est déjà reparti : il ne reste que des traces de pattes…
- **Question** : Tu es au sommet, à l'altitude 24 m. Le voleur a une cachette dans une cave, à l'altitude −6 m. Quel est l'écart d'altitude ? → **30 m** (24 − (−6) = 24 + 6 = 30 m.)

### Étape 6 — Tout en bas (5e)

- **Énoncé** : Il est redescendu tout en bas, au symétrique de (16 ; 2) par rapport au centre, (9 ; 9).
- **Réponse** : aller en **(2 ; 16)** et inspecter (témoin : Le Chat Sommet).
- **Indice** : De (16 ; 2) à (9 ; 9) : −7 et +7. Refais le même chemin depuis (9 ; 9).
- **Ce qu'on apprend** : Le Chat Sommet ! « Trois étages, six escaliers, et tu m'as retrouvé. Tiens, la bague striée. »

## 🏙 Mégapole — « Course dans la Mégapole »

Identifiant : `mega` • pièce à retrouver : l'écrou • 1 carreau = 100 m • Avenues : 3, 6, 9, 12, 15

> Vingt-cinq carrefours, des tours, des taxis… Une grande ville, c'est d'abord un grand quadrillage !

### Étape 1 — À la Gare Centrale (6e)

- **Énoncé** : Le chef de gare t'attend près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : Le chef de gare).
- **Indice** : Abscisse 3, ordonnée 3 : c'est tout près de toi.
- **Ce qu'on apprend** : « Il a sauté dans un taxi ! Je l'ai entendu : même ordonnée, mais l'abscisse multipliée par 5. »

### Étape 2 — En taxi (6e)

- **Énoncé** : Le taxi est parti du carrefour (3 ; 3). Abscisse : 5 fois plus grande. Ordonnée : la même.
- **Réponse** : aller en **(15 ; 3)** et inspecter.
- **Indice** : Abscisse : 3 × 5. L'ordonnée reste 3.
- **Ce qu'on apprend** : Un ticket de taxi par terre ! Il y a un message au dos.
- **Question** : Le taxi a roulé 1 200 m en 4 minutes. Combien de mètres par minute ? → **300 m** (1 200 ÷ 4 = 300 m par minute.)

### Étape 3 — Le cœur de la ville (5e)

- **Énoncé** : « Rendez-vous au milieu du segment qui relie (15 ; 3) et (3 ; 15). »
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : L'agente de circulation).
- **Indice** : Abscisse du milieu : (15 + 3) ÷ 2. Ordonnée : (3 + 15) ÷ 2.
- **Ce qu'on apprend** : « Oui, il a traversé mon carrefour ! Il a bousculé un chien, qui s'est sauvé. »

### Étape 4 — Le chien du gardien (5e)

- **Énoncé** : Le chien est au symétrique de (6 ; 12) par rapport à (9 ; 9). Ramène-le au gardien, près de (9 ; 12).
- **Livraison** : le chien du gardien. Bon animal en **(12 ; 6)** ; leurres en (6 ; 6), (15 ; 15).
- **Destinataire** : Le gardien du parking, en (9 ; 12).
- **Indice** : De (6 ; 12) à (9 ; 9) : +3 et −3. Refais le même chemin depuis (9 ; 9).
- **Ce qu'on apprend** : « Réglisse ! Merci. Le voleur ? Il est parti vers le Théâtre. »

### Étape 5 — Vers le Théâtre (5e)

- **Énoncé** : Pars du point (12 ; 6). Abscisse : 6 de moins. Ordonnée : 9 de plus.
- **Réponse** : aller en **(6 ; 15)** et inspecter.
- **Indice** : Abscisse : 12 − 6. Ordonnée : 6 + 9.
- **Ce qu'on apprend** : Des traces de pattes devant le Théâtre ! Sur l'affiche, il y a un mot…

### Étape 6 — Le carrefour secret (5e)

- **Énoncé** : « Je suis près d'un carrefour. Mon abscisse et mon ordonnée sont égales. Leur somme est 24. »
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : Le Chat Gratte-Ciel).
- **Indice** : Deux nombres égaux dont la somme est 24 : chacun vaut 24 ÷ 2.
- **Ce qu'on apprend** : Le Chat Gratte-Ciel ! « Vingt-cinq carrefours, et tu as trouvé le bon. Voilà l'écrou du Compas. »

## 🎡 La Fête foraine — « Panique à la Fête foraine »

Identifiant : `foire` • pièce à retrouver : le ressort • 1 carreau = 10 m • origine dans le coin du champ de foire

> Le Chat Sigma s'est sauvé dans la foule avec le ressort du Compas ! Ici, on calcule des prix et des durées.

### Étape 1 — La billettiste (6e)

- **Énoncé** : La billettiste t'attend au point (12 ; 3).
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : La billettiste).
- **Indice** : Abscisse 12 sur l'axe rouge, ordonnée 3 sur l'axe bleu.
- **Ce qu'on apprend** : « Un chat masqué ? Oui ! Il a pris 3 tickets à 2 € et 1 ticket à 6 €. »

### Étape 2 — Le prix des tickets (6e)

- **Énoncé** : Abscisse : le prix total de 3 tickets à 2 € et 1 ticket à 6 €. Ordonnée : 9.
- **Réponse** : aller en **(12 ; 9)** et inspecter.
- **Indice** : 3 × 2, puis ajoute 6.
- **Ce qu'on apprend** : Un ticket déchiré, au pied du Kiosque ! « Il voulait faire un tour de manège. »
- **Question** : Dans le calcul 6 + 3 × 2, quelle opération fait-on en premier ? → **3 × 2** (La multiplication est prioritaire sur l'addition : 6 + 3 × 2 = 6 + 6 = 12 (et non 9 × 2 = 18).)

### Étape 3 — Quatre tours de roue (5e)

- **Énoncé** : Le voleur a fait 4 tours de 90 secondes. Abscisse : la durée totale, en minutes. Ordonnée : 9.
- **Réponse** : aller en **(6 ; 9)** et inspecter (témoin : Le forain de la Grande Roue).
- **Indice** : 4 × 90 secondes, puis divise par 60 : il y a 60 secondes dans une minute.
- **Ce qu'on apprend** : « Quatre tours de Grande Roue, oui ! Puis il a demandé de la barbe à papa. »

### Étape 4 — Un quart, un dixième (5e)

- **Énoncé** : Le stand de barbe à papa. Abscisse : 25 % de 60. Ordonnée : le dixième de 60.
- **Réponse** : aller en **(15 ; 6)** et inspecter (témoin : La marchande de barbe à papa).
- **Indice** : 25 %, c'est un quart : 60 ÷ 4. Le dixième : 60 ÷ 10.
- **Ce qu'on apprend** : « Il m'a pris la plus grosse ! Il voulait essayer les autos tamponneuses. »
- **Question** : Prendre 25 % d'un nombre, c'est le diviser par… → **4** (25 % = 25/100 = 1/4 : on prend le quart, donc on divise par 4.)

### Étape 5 — La piste des autos (5e)

- **Énoncé** : Une piste rectangulaire : 20 m de large, 100 m de tour. Abscisse : sa longueur ÷ 10. Ordonnée : son aire ÷ 100.
- **Réponse** : aller en **(3 ; 6)** et inspecter (témoin : Le clown).
- **Indice** : Longueur : enlève deux fois 20 à 100, puis partage en deux. Aire : longueur × largeur.
- **Ce qu'on apprend** : « Hou hou ! Il vient de sortir de la piste ! Mais attends : la gaufrière a besoin de toi. »

### Étape 6 — Le chien de la gaufrière (6e)

- **Énoncé** : Le chien de la gaufrière. Abscisse : la moitié de 12. Ordonnée : le double de 6. Ramène-le en (9 ; 6).
- **Livraison** : le chien de la gaufrière. Bon animal en **(6 ; 12)** ; leurres en (12 ; 6), (6 ; 6).
- **Destinataire** : La gaufrière, en (9 ; 6).
- **Indice** : Abscisse : 12 ÷ 2. Ordonnée : 2 × 6.
- **Ce qu'on apprend** : « Mon Caramel ! Merci. Tiens, quelqu'un a changé les lampions du bal de place… »

### Étape 7 — La guirlande du bal (6e)

- **Énoncé** : Les lampions du bal, en (10 ; 10), forment un code. Le programme qui le traduit est en (13 ; 2).
- **Message codé** (lampions de couleur, à lire en (10 ; 10), papier en (13 ; 2)) : Abscisse : rouge puis vert / Ordonnée : rouge puis orange → Abscisse : 14 / Ordonnée : 12
- **Réponse** : aller en **(14 ; 12)** et inspecter.
- **Indice** : Chaque couleur vaut un chiffre. Deux lampions pour l'abscisse, puis deux pour l'ordonnée.
- **Ce qu'on apprend** : Le point (14 ; 12) ! Un ruban du chapiteau traîne là. « Vite, le spectacle a commencé ! »
- **Question** : Avec ce code, quel nombre forment un lampion orange puis un lampion blanc ? → **20** (Orange vaut 2 et blanc vaut 0 : les deux chiffres forment 20.)

### Étape 8 — La fin du spectacle (6e)

- **Énoncé** : Le spectacle commence à 10 h 45 et dure 1 h 18. L'heure de fin donne le point : les minutes, puis les heures.
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : Le Chat Sigma).
- **Indice** : 10 h 45 + 1 h = 11 h 45. Ajoute 18 minutes : tu dépasses 60, cela fait une heure de plus.
- **Ce qu'on apprend** : Le Chat Sigma ! Il était bien 12 h 03. « Tenez, votre ressort. Le reste du Compas est déjà loin ! »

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

> Ce matin, le casier 12 a été forcé : la mine du Compas d'Or n'y est plus. Cherche de salle en salle !

### Étape 1 — La principale (6e)

- **Énoncé** : La principale t'attend dans l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La principale).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Le casier 12 a été forcé pendant la récréation ! Le professeur de maths a tout vu. »

### Étape 2 — Le professeur de maths (6e)

- **Énoncé** : Le professeur de maths. Abscisse : le chiffre des dixièmes de 7,26. Ordonnée : le chiffre des unités de 14,9.
- **Réponse** : aller en **(2 ; 4)** et inspecter (témoin : Le professeur de maths).
- **Indice** : Dans 7,26 : 7 unités, 2 dixièmes. Dans 14,9 : 1 dizaine, 4 unités.
- **Ce qu'on apprend** : « Une queue rousse a filé dans le couloir, vers le CDI ! »
- **Question** : Dans le nombre 38,507, quel est le chiffre des centièmes ? → **0** (38,507 : 5 dixièmes, 0 centième, 7 millièmes.)

### Étape 3 — La documentaliste (6e)

- **Énoncé** : La documentaliste. Abscisse : 0,3 × 10. Ordonnée : 1,1 × 10.
- **Réponse** : aller en **(3 ; 11)** et inspecter (témoin : La documentaliste).
- **Indice** : Quand on multiplie par 10, les unités deviennent des dizaines, les dixièmes des unités.
- **Ce qu'on apprend** : « Chut… Il a renversé le globe ! Et le chat du cuisinier s'est sauvé. »

### Étape 4 — Le chat du cuisinier (6e)

- **Énoncé** : Le chat du cuisinier. Abscisse : 2,5 × 4. Ordonnée : 5,5 × 2. Rapporte-le à la cantine, en (11 ; 3).
- **Livraison** : le chat du cuisinier. Bon animal en **(10 ; 11)** ; leurres en (10 ; 5), (7 ; 11).
- **Destinataire** : Le cuisinier, en (11 ; 3).
- **Indice** : 2,5 × 4 : quatre fois deux et demi. 5,5 × 2 : le double de cinq et demi.
- **Ce qu'on apprend** : « Ratatouille ! Il gratte sous le panneau d'affichage du couloir… »

### Étape 5 — Le panneau d'affichage (6e)

- **Énoncé** : Sur le panneau du couloir, en (7 ; 5), deux mots cachent deux nombres : remets leurs lettres dans l'ordre.
- **Message codé** (jeu de lettres, à lire en (7 ; 5)) : Abscisse : ZONE / Ordonnée : STEP → Abscisse : ZONE / Ordonnée : STEP
- **Réponse** : aller en **(11 ; 7)** et inspecter.
- **Indice** : ZONE cache un nombre entre dix et douze. STEP, un nombre entre six et huit.
- **Ce qu'on apprend** : ONZE et SEPT : (11 ; 7) ! Une touffe de poils roux, et un mot : « La suite est au tableau. »
- **Question** : Quel nombre se cache dans l'anagramme « ZEDOU » ? → **12** (Z, E, D, O, U : ce sont les lettres de DOUZE.)

### Étape 6 — Écrit au tableau (5e)

- **Énoncé** : Abscisse : la valeur de 3x − 6 pour x = 4. Ordonnée : le nombre, 8, 9 ou 10, pour lequel 2x + 1 = 19.
- **Réponse** : aller en **(6 ; 9)** et inspecter.
- **Indice** : 3x, c'est 3 × x : remplace x par 4. Puis essaie 8, 9 et 10 dans 2x + 1.
- **Ce qu'on apprend** : Bien calculé ! À la craie, sur le sol : « Cherche du côté des sciences. »
- **Question** : Combien vaut 5x − 3 pour x = 2 ? → **7** (5x veut dire 5 × x : 5 × 2 − 3 = 10 − 3 = 7 (et non 52 − 3).)

### Étape 7 — Le voleur (6e)

- **Énoncé** : Le voleur est dans une salle. Abscisse : 4,5 × 2. Ordonnée : 2,4 × 5.
- **Réponse** : aller en **(9 ; 12)** et inspecter (témoin : Le Renard Epsilon).
- **Indice** : 4,5 × 2 : le double de quatre et demi. 2,4 × 5 : la moitié de 2,4 × 10.
- **Ce qu'on apprend** : Le Renard Epsilon ! « Je voulais écrire mes devoirs avec une mine en or. Tiens, la voilà. »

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

> La vis du Compas d'Or a disparu à marée haute. Du sable, un ponton, un phare : cherche sur toute la plage !

### Étape 1 — Le maître-nageur (6e)

- **Énoncé** : Le maître-nageur t'attend sur le sable, au point (8 ; 3).
- **Réponse** : aller en **(8 ; 3)** et inspecter (témoin : Le maître-nageur).
- **Indice** : Abscisse 8, ordonnée 3 : avance tout droit depuis la promenade.
- **Ce qu'on apprend** : « Quelqu'un a filé avec une vis dorée ! Le patron de la paillote l'a vu. »

### Étape 2 — Le patron de la paillote (6e)

- **Énoncé** : Le patron de la paillote. Abscisse : 1,5 × 2. Ordonnée : 2,5 × 2.
- **Réponse** : aller en **(3 ; 5)** et inspecter (témoin : Le patron de la paillote).
- **Indice** : Le double d'un et demi, puis le double de deux et demi.
- **Ce qu'on apprend** : « Une ombre à pinces, oui ! Elle a renversé le chariot de glaces. »

### Étape 3 — La marchande de glaces (6e)

- **Énoncé** : La marchande. Abscisse : le prix de 8 sorbets à 1,50 €. Ordonnée : la monnaie sur 10 € pour 3 glaces à 2 €.
- **Réponse** : aller en **(12 ; 4)** et inspecter (témoin : La marchande de glaces).
- **Indice** : 8 × 1,50 €. Puis 10 € − 3 × 2 €.
- **Ce qu'on apprend** : « Tu sais compter, toi ! Mon voleur a couru vers le phare, un chien derrière lui. »
- **Question** : Trois beignets à 1,80 € pièce. Combien paie-t-on ? → **5,40 €** (3 × 1,80 = 3 × 1 + 3 × 0,80 = 3 + 2,40 = 5,40 €.)

### Étape 4 — Le chien du pêcheur (6e)

- **Énoncé** : Le chien du pêcheur (13 ; 9). Ordonnée : la même. Abscisse : 9 de moins. Ramène-le au pêcheur.
- **Livraison** : le chien du pêcheur. Bon animal en **(4 ; 9)** ; leurres en (9 ; 4), (4 ; 7).
- **Destinataire** : Le pêcheur, en (13 ; 9).
- **Indice** : L'ordonnée reste 9. Abscisse : 13 − 9.
- **Ce qu'on apprend** : « Sardine ! Merci. Il regarde la mer… La monitrice de voile a tout vu. »

### Étape 5 — La monitrice de voile (5e)

- **Énoncé** : La monitrice. Abscisse : la vitesse, en m/s, d'un voilier qui fait 300 m en 50 s. Ordonnée : 2,5 × 4.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : La monitrice de voile).
- **Indice** : Vitesse : la distance divisée par la durée, 300 ÷ 50. Et 2,5 × 4 : quatre fois deux et demi.
- **Ce qu'on apprend** : « Un crabe géant a filé ! Et depuis, la lanterne du ponton clignote bizarrement… »
- **Question** : Un voilier avance à 6 m/s. Quelle distance parcourt-il en 1 minute ? → **360 m** (1 minute = 60 secondes, et 60 × 6 = 360 m.)

### Étape 6 — La lanterne du ponton (5e)

- **Énoncé** : La lanterne du ponton, en (8 ; 11), clignote en morse. La fiche qui le traduit est en (14 ; 1).
- **Message codé** (morse, à lire en (8 ; 11), papier en (14 ; 1)) : Abscisse : ·−−−− ·−−−− / Ordonnée : ····· → Abscisse : 11 / Ordonnée : 5
- **Réponse** : aller en **(11 ; 5)** et inspecter.
- **Indice** : Chaque chiffre a cinq signaux, courts ou longs. L'abscisse a deux chiffres, l'ordonnée un seul.
- **Ce qu'on apprend** : 11 et 5 : (11 ; 5) ! Des traces de pinces, et un mot sous un galet.
- **Question** : En morse, quel chiffre s'écrit « long, long, court, court, court » ? → **7** (Les chiffres de 6 à 9 commencent par des longs : un long pour 6, deux longs pour 7.)

### Étape 7 — Le voleur (5e)

- **Énoncé** : Abscisse : l'aire d'un rectangle de 7 m sur 2 m. Ordonnée : le périmètre d'un carré de 1,75 m de côté.
- **Réponse** : aller en **(14 ; 7)** et inspecter (témoin : Le Crabe Delta).
- **Indice** : Aire du rectangle : 7 × 2. Périmètre du carré : 4 × 1,75.
- **Ce qu'on apprend** : Le Crabe Delta, derrière un transat ! « Clac, clac… Je la trouvais jolie, cette vis. Tiens. »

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

> La molette dorée du Compas a disparu pendant la tempête. Interroge les gens de la station !

### Étape 1 — Le pisteur (5e)

- **Énoncé** : Le pisteur t'attend sur la neige, au point (8 ; 2).
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : Le pisteur).
- **Indice** : Abscisse 8, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « On a forcé mon chalet pendant la tempête ! La monitrice a vu des traces. »

### Étape 2 — La monitrice de ski (5e)

- **Énoncé** : La monitrice de ski. Abscisse : l'écart, en degrés, entre −4 °C et 6 °C. Ordonnée : 2 × 5.
- **Réponse** : aller en **(10 ; 10)** et inspecter (témoin : La monitrice de ski).
- **Indice** : De −4 à 0, il y a 4 degrés. De 0 à 6, il y en a encore 6.
- **Ce qu'on apprend** : « Des traces de sabots, pas de chaussures ! Elles filaient vers le refuge. »
- **Question** : Il fait −7 °C à l'aube et 2 °C à midi. De combien de degrés la température a-t-elle monté ? → **9** (De −7 à 0 : 7 degrés. De 0 à 2 : 2 degrés. En tout, 9 degrés.)

### Étape 3 — Le berger (5e)

- **Énoncé** : Le berger. Abscisse : il faisait −2 °C, puis 5 degrés de plus. Ordonnée : −1 + 9.
- **Réponse** : aller en **(3 ; 8)** et inspecter (témoin : Le berger).
- **Indice** : Pars de −2 et monte de 5. Puis pars de −1 et monte de 9.
- **Ce qu'on apprend** : « Mon troupeau a eu peur d'un bouquetin ! Et la skieuse a perdu son chien. »

### Étape 4 — Le chien de la skieuse (5e)

- **Énoncé** : Le chien de la skieuse (9 ; 5). Abscisse : la même. Ordonnée : 5 − (−2). Ramène-le à la skieuse.
- **Livraison** : le chien de la skieuse. Bon animal en **(9 ; 7)** ; leurres en (9 ; 3), (7 ; 5).
- **Destinataire** : La skieuse, en (9 ; 5).
- **Indice** : Soustraire −2, c'est ajouter 2.
- **Ce qu'on apprend** : « Tartiflette ! Merci. Elle aboie vers le canon à neige… »

### Étape 5 — La nivocultrice (5e)

- **Énoncé** : La patronne du canon à neige. Abscisse : −6 + 20. Ordonnée : −3 − (−11).
- **Réponse** : aller en **(14 ; 8)** et inspecter (témoin : La nivocultrice).
- **Indice** : −6 + 20, c'est 20 − 6. Et soustraire −11, c'est ajouter 11.
- **Ce qu'on apprend** : « Un bouquetin à lunettes a traversé ma neige fraîche ! »
- **Question** : Combien vaut −5 − (−8) ? → **3** (Soustraire −8, c'est ajouter 8 : −5 + 8 = 3.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Abscisse : l'écart, en degrés, entre 3 °C et −12 °C. Ordonnée : le même nombre.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Bouquetin Oméga).
- **Indice** : De −12 à 0, puis de 0 à 3 : ajoute les deux.
- **Ce qu'on apprend** : Le Bouquetin Oméga, derrière le Pic ! « Bêêê… Je voulais régler la météo. Tiens, ta molette. »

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

> La charnière du Compas d'Or a disparu du trésor. L'origine O est le puits, au milieu de la cour.

### Étape 1 — Le garde du pont (5e)

- **Énoncé** : Le garde t'attend devant les douves, au point (−2 ; −7).
- **Réponse** : aller en **(−2 ; −7)** et inspecter (témoin : Le garde du pont).
- **Indice** : Abscisse −2 : à gauche de O. Ordonnée −7 : en dessous de O.
- **Ce qu'on apprend** : « Halte ! Ah, c'est toi, détective. Passe le pont : le palefrenier a vu quelqu'un rôder. »

### Étape 2 — Le palefrenier (5e)

- **Énoncé** : Le palefrenier est dans la cour. Abscisse : l'opposé de −4. Ordonnée : −6 + 4.
- **Réponse** : aller en **(4 ; −2)** et inspecter (témoin : Le palefrenier).
- **Indice** : L'opposé : le même nombre, de l'autre côté de 0. Et −6 + 4 : pars de −6 et monte de 4.
- **Ce qu'on apprend** : « Une ombre a sauté par-dessus le foin, puis a filé chez le forgeron ! »

### Étape 3 — Le forgeron (5e)

- **Énoncé** : Le forgeron est au symétrique de (4 ; −2) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(−4 ; −2)** et inspecter (témoin : Le forgeron).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « J'ai retrouvé mon marteau… avec des poils de chat dessus ! Le moine cherche le sien. »
- **Question** : Quel est le symétrique du point (−5 ; 2) par rapport à l'axe des abscisses ? → **(−5 ; −2)** (Par rapport à l'axe des abscisses, l'abscisse ne change pas et l'ordonnée devient son opposé.)

### Étape 4 — Le chat du moine (5e)

- **Énoncé** : Le chat du moine est au symétrique de (−3 ; 3) par rapport à O, le puits. Rapporte-le au moine, en (−3 ; 3).
- **Livraison** : le chat du moine. Bon animal en **(3 ; −3)** ; leurres en (3 ; 3), (−3 ; −3).
- **Destinataire** : Le moine, en (−3 ; 3).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Psautier ! Merci. Il miaule vers le donjon… Va voir la tavernière. »

### Étape 5 — La tavernière (5e)

- **Énoncé** : La tavernière. Abscisse : −3 + 5. Ordonnée : la distance entre −1 et 3 sur un axe.
- **Réponse** : aller en **(2 ; 4)** et inspecter (témoin : La tavernière).
- **Indice** : Pars de −3 et monte de 5. Pour la distance, compte les graduations de −1 à 3.
- **Ce qu'on apprend** : « J'ai vu un chat à blason se glisser près de la porte ! »
- **Question** : Quelle est la distance entre −6 et 2 sur un axe gradué ? → **8** (De −6 à 0 il y a 6, de 0 à 2 il y a 2 : 6 + 2 = 8. Une distance est toujours positive.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur se cache. Abscisse : −7 + 5. Ordonnée : 3 − 7.
- **Réponse** : aller en **(−2 ; −4)** et inspecter (témoin : Le Chat Blason).
- **Indice** : Pars de −7 et monte de 5. Puis pars de 3 et descends de 7.
- **Ce qu'on apprend** : Le Chat Blason, derrière la forge ! « Tu comptes bien, pour un deux-pattes. Voilà la charnière. »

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

> On a volé l'écrou papillon du Compas ! Le Chat Cambouis laisse des traces de pattes noires partout.

### Étape 1 — La mécanicienne (6e)

- **Énoncé** : La mécanicienne t'attend près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La mécanicienne).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu.
- **Ce qu'on apprend** : « Il est parti avec une vieille voiture : elle boit 6 litres pour 100 km ! »

### Étape 2 — Le plein pour 200 km (6e)

- **Énoncé** : La voiture consomme 6 litres pour 100 km. Abscisse : le nombre de litres pour 200 km. Ordonnée : 3.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : Le pompiste).
- **Indice** : 200 km, c'est 2 fois 100 km : il faut 2 fois plus de litres.
- **Ce qu'on apprend** : « Douze litres tout rond ! Puis il est allé laver sa voiture. »

### Étape 3 — Les bons de réduction (5e)

- **Énoncé** : Le lavage coûte 12 €. Abscisse : son prix avec 50 % de réduction. Ordonnée : son prix avec 25 % de réduction.
- **Réponse** : aller en **(6 ; 9)** et inspecter.
- **Indice** : 50 %, c'est la moitié : enlève 6. 25 %, c'est le quart : enlève 3.
- **Ce qu'on apprend** : De la mousse et des traces de pattes ! Une étiquette : « Roue neuve : 2 m de tour. »
- **Question** : Une réduction de 25 % sur 12 €, c'est une économie de… → **3 €** (25 % = 1/4, et le quart de 12 € est 3 €. Le nouveau prix est donc 12 − 3 = 9 €.)

### Étape 4 — Les tours de roue (6e)

- **Énoncé** : Une roue avance de 2 m à chaque tour. Abscisse : le nombre de tours pour faire 30 m. Ordonnée : 9.
- **Réponse** : aller en **(15 ; 9)** et inspecter (témoin : Le vendeur de pièces).
- **Indice** : Combien de fois 2 m dans 30 m ?
- **Ce qu'on apprend** : « Il cherchait des boulons ! Il en faut 4 pour chaque roue. »

### Étape 5 — Les roues et les boulons (6e)

- **Énoncé** : Il change 3 roues, tenues par 4 boulons chacune. Abscisse : le nombre de roues. Ordonnée : le nombre de boulons.
- **Réponse** : aller en **(3 ; 12)** et inspecter (témoin : Le monteur de pneus).
- **Indice** : 3 roues, avec 4 boulons chacune : 3 × 4.
- **Ce qu'on apprend** : « Il est reparti à 90 km/h ! Mais le gardien de la casse a besoin de toi. »

### Étape 6 — Le chien de la casse (6e)

- **Énoncé** : Le chien du gardien. Abscisse : 2 × 7 + 1. Ordonnée : 24 ÷ 2. Ramène-le près de (9 ; 15).
- **Livraison** : le chien du gardien. Bon animal en **(15 ; 12)** ; leurres en (12 ; 15), (12 ; 12).
- **Destinataire** : Le gardien de la casse, en (9 ; 15).
- **Indice** : 2 × 7 + 1 : la multiplication d'abord.
- **Ce qu'on apprend** : « Boulon ! Au pied ! Merci. Ton voleur, lui, roulait à 90 km/h. »

### Étape 7 — Dix minutes à 90 km/h (5e)

- **Énoncé** : Il roule à 90 km/h. Abscisse : nombre de kilomètres en 10 minutes. Ordonnée : le même nombre.
- **Réponse** : aller en **(15 ; 15)** et inspecter (témoin : Le Chat Cambouis).
- **Indice** : En 60 minutes, il fait 90 km. 10 minutes, c'est 6 fois moins.
- **Ce qu'on apprend** : Le Chat Cambouis, au Contrôle Technique ! « Contrôle raté… Tenez, votre écrou papillon. »

## 🛍️ La galerie marchande — « Soldes mouvementés à la galerie »

Identifiant : `galeries` • pièce à retrouver : le crayon • 1 carreau = 5 m • origine à la fontaine de l'atrium

> Le Chat des Soldes a filé avec le crayon du Compas ! La fontaine, au milieu, est l'origine O (0 ; 0).

### Étape 1 — L'hôtesse d'accueil (5e)

- **Énoncé** : L'hôtesse d'accueil est dans l'allée d'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : L'hôtesse d'accueil).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, celui de la fontaine, jusqu'à −5.
- **Ce qu'on apprend** : « Un chat a traversé la galerie, un crayon doré dans la gueule ! La libraire l'a vu. »

### Étape 2 — La libraire (5e)

- **Énoncé** : La libraire est dans sa boutique, au point (−4 ; 3).
- **Réponse** : aller en **(−4 ; 3)** et inspecter (témoin : La libraire).
- **Indice** : Depuis la fontaine : 4 carreaux à gauche, puis 3 vers le haut.
- **Ce qu'on apprend** : « Il a sauté par-dessus mes livres ! Puis il a filé au magasin de sport. »

### Étape 3 — Le vendeur de sport (5e)

- **Énoncé** : Le vendeur de sport est au symétrique de (−4 ; 3) par rapport à O, la fontaine.
- **Réponse** : aller en **(4 ; −3)** et inspecter (témoin : Le vendeur de sport).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Il s'est caché derrière les ballons ! Un chien lui a couru après. »
- **Question** : Ici, tout est soldé à −25 %. Un ballon coûtait 20 €. Quel est son nouveau prix ? → **15 €** (25 % de 20 €, c'est le quart : 5 €. Nouveau prix : 20 − 5 = 15 €.)

### Étape 4 — Le chien de la confiseuse (5e)

- **Énoncé** : Le chien est au symétrique de (−3 ; −4) par rapport à l'axe bleu. Ramène-le à la confiserie, en (−3 ; −4).
- **Livraison** : le chien de la confiseuse. Bon animal en **(3 ; −4)** ; leurres en (3 ; 4), (−3 ; 4).
- **Destinataire** : La patronne de la confiserie, en (−3 ; −4).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « Caramel ! Merci. Il aboie vers les jouets : le voleur doit y être ! »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Abscisse : le prix d'un jouet de 16 € soldé à −75 %. Ordonnée : la moitié de 8.
- **Réponse** : aller en **(4 ; 4)** et inspecter (témoin : Le Chat des Soldes).
- **Indice** : −75 % : il reste le quart du prix. Le quart de 16, c'est 16 ÷ 4.
- **Ce qu'on apprend** : Le Chat des Soldes, près du train électrique ! « Bon, d'accord… Voilà le crayon. »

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

> Cette nuit, quelqu'un a ouvert une cage… et la rondelle du Compas d'Or a disparu. Interroge les soigneurs !

### Étape 1 — La soigneuse (6e)

- **Énoncé** : La soigneuse t'attend dans la grande allée, au point (8 ; 2).
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : La soigneuse).
- **Indice** : Abscisse 8, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « La cage du fennec était ouverte ce matin ! Le soigneur des éléphants a entendu du bruit. »

### Étape 2 — Le soigneur des éléphants (6e)

- **Énoncé** : Le soigneur des éléphants. Abscisse : 2 × 3. Ordonnée : 20 ÷ 2.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le soigneur des éléphants).
- **Indice** : 2 × 3, puis la moitié de 20.
- **Ce qu'on apprend** : « À minuit, quelqu'un courait vers les manchots ! La vétérinaire y était. »
- **Question** : L'enclos des éléphants est un rectangle de 100 m sur 92 m. Quel est son périmètre ? → **384 m** (2 × (100 + 92) = 2 × 192 = 384 m.)

### Étape 3 — La vétérinaire (6e)

- **Énoncé** : La vétérinaire est au milieu du segment qui relie (8 ; 2) et (12 ; 6).
- **Réponse** : aller en **(10 ; 4)** et inspecter (témoin : La vétérinaire).
- **Indice** : À mi-chemin entre 8 et 12, puis à mi-chemin entre 2 et 6.
- **Ce qu'on apprend** : « Une ombre rayée a filé vers le petit train ! Et une fermière cherche son chien. »

### Étape 4 — Le chien de la fermière (6e)

- **Énoncé** : Le chien de la fermière (5 ; 3). Abscisse : la même. Ordonnée : trois fois plus grande. Ramène-le-lui.
- **Livraison** : le chien de la fermière. Bon animal en **(5 ; 9)** ; leurres en (9 ; 5), (3 ; 9).
- **Destinataire** : La fermière, en (5 ; 3).
- **Indice** : L'abscisse reste 5. Ordonnée : 3 × 3.
- **Ce qu'on apprend** : « Domino ! Merci. Il grogne vers la nurserie… Le photographe a tout vu ! »

### Étape 5 — Le photographe (6e)

- **Énoncé** : Le photographe. Abscisse : le nombre de dizaines dans 137. Ordonnée : le chiffre des unités de 49.
- **Réponse** : aller en **(13 ; 9)** et inspecter (témoin : Le photographe).
- **Indice** : Dans 137, combien y a-t-il de paquets de 10 ? Dans 49, le chiffre des unités est le dernier.
- **Ce qu'on apprend** : « Regarde ma photo : un chat rayé, une rondelle dans la gueule ! »
- **Question** : Quel est le nombre de dizaines de 205 ? → **20** (205 = 20 dizaines et 5 unités. Le chiffre des dizaines est 0, mais le nombre de dizaines est 20.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur se cache. Abscisse : 2 × 7. Ordonnée : la moitié de 6.
- **Réponse** : aller en **(14 ; 3)** et inspecter (témoin : Le Chat Rayure).
- **Indice** : 2 × 7, puis 6 ÷ 2.
- **Ce qu'on apprend** : Le Chat Rayure ! « Je voulais juste voir le lionceau. Tiens, ta rondelle. »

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

> Avant le spectacle, deux vis ont disparu : celle du trapèze et celle du Compas d'Or ! O est devant le chapiteau.

### Étape 1 — Monsieur Loyal (5e)

- **Énoncé** : Monsieur Loyal t'attend dans l'allée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Monsieur Loyal).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « La vis du trapèze a disparu ! La dompteuse a vu une ombre filer. »

### Étape 2 — La dompteuse (5e)

- **Énoncé** : La dompteuse est au symétrique de (3 ; −3) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(−3 ; −3)** et inspecter (témoin : La dompteuse).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « L'ombre a couru vers les cages ! »
- **Question** : Quelle distance sépare les points (3 ; −3) et (−3 ; −3) ? Rappel : 1 carreau = 10 m. → **60 m** (De −3 à 3, il y a 6 carreaux : 6 × 10 m = 60 m.)

### Étape 3 — Devant les cages (5e)

- **Énoncé** : Pars du point (−3 ; −3). Abscisse : 2 de moins. Ordonnée : 3 de plus.
- **Réponse** : aller en **(−5 ; 0)** et inspecter.
- **Indice** : Abscisse : −3 − 2. Ordonnée : −3 + 3.
- **Ce qu'on apprend** : Des poils de chat dans la sciure… et le caniche du clown a disparu, lui aussi !

### Étape 4 — Le caniche savant (5e)

- **Énoncé** : Le caniche est au symétrique de (−3 ; −4) par rapport à O. Ramène-le au clown, en (−4 ; 2).
- **Livraison** : le caniche savant. Bon animal en **(3 ; 4)** ; leurres en (3 ; −4), (−3 ; 4).
- **Destinataire** : Le clown Zéro, en (−4 ; 2).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Virgule ! Merci. Il a flairé le voleur : il tire sur sa laisse ! »

### Étape 5 — La piste des coussinets (5e)

- **Énoncé** : Le caniche s'arrête au milieu du segment qui relie (6 ; −4) et (0 ; −2).
- **Réponse** : aller en **(3 ; −3)** et inspecter.
- **Indice** : Abscisse du milieu : (6 + 0) ÷ 2. Ordonnée : (−4 + (−2)) ÷ 2.
- **Ce qu'on apprend** : Dans la sciure, un billet griffonné !
- **Question** : Combien vaut (−4) + (−2) ? → **−6** (On ajoute deux nombres négatifs : −4 − 2 = −6. Et −6 ÷ 2 = −3, l'ordonnée du milieu.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur se cache. Abscisse : l'opposé de −4. Ordonnée : 4 − 3.
- **Réponse** : aller en **(4 ; 1)** et inspecter (témoin : Le Chat Funambule).
- **Indice** : L'opposé : le même nombre, de l'autre côté de 0.
- **Ce qu'on apprend** : Le Chat Funambule ! « Tiens, ta vis… et celle du Compas d'Or. » Le Grand Chapiteau est ouvert !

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

> L'écrou doré du grand trapèze a disparu : c'est une pièce du Compas ! O est le centre de la piste ronde.

### Étape 1 — L'ouvreuse (5e)

- **Énoncé** : L'ouvreuse t'attend dans l'allée d'entrée, au point (0 ; −4).
- **Réponse** : aller en **(0 ; −4)** et inspecter (témoin : L'ouvreuse).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −4.
- **Ce qu'on apprend** : « L'écrou doré a disparu pendant la répétition ! Va voir le régisseur, au bord de la piste. »

### Étape 2 — Le régisseur (5e)

- **Énoncé** : Le régisseur est sur l'axe rouge, à 3 carreaux de O (0 ; 0). Son abscisse est négative.
- **Réponse** : aller en **(−3 ; 0)** et inspecter (témoin : Le régisseur).
- **Indice** : Sur l'axe rouge, l'ordonnée vaut 0. À 3 carreaux de O, du côté négatif.
- **Ce qu'on apprend** : « L'écuyère a tout vu ! Elle est au bord de la piste, elle aussi. »
- **Question** : La piste a un rayon de 3 carreaux, et 1 carreau = 2 m. Quel est son diamètre ? → **12 m** (Rayon : 3 × 2 m = 6 m. Diamètre : 2 × 6 m = 12 m.)

### Étape 3 — L'écuyère (5e)

- **Énoncé** : L'écuyère est juste en face de (0 ; −3) : le centre O est au milieu.
- **Réponse** : aller en **(0 ; 3)** et inspecter (témoin : L'écuyère).
- **Indice** : C'est le symétrique par rapport à O : chaque nombre devient son opposé.
- **Ce qu'on apprend** : « Un chat gris a traversé la piste ! La chatte du magicien le suivait. »

### Étape 4 — La chatte du magicien (5e)

- **Énoncé** : La chatte est au milieu de (−3 ; 0) et (1 ; −2). Rapporte-la au magicien, en (−1 ; 4).
- **Livraison** : la chatte du magicien. Bon animal en **(−1 ; −1)** ; leurres en (1 ; 1), (−2 ; −1).
- **Destinataire** : Le magicien, en (−1 ; 4).
- **Indice** : Abscisse du milieu : (−3 + 1) ÷ 2. Ordonnée : (0 + (−2)) ÷ 2.
- **Ce qu'on apprend** : « Abscisse ! Merci. Tiens, il y a un mot dans son collier… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : « Je suis à 2 carreaux de l'axe bleu et à 3 de l'axe rouge. Abscisse positive, ordonnée négative. »
- **Réponse** : aller en **(2 ; −3)** et inspecter (témoin : Le Chat Jongleur).
- **Indice** : À 2 carreaux de l'axe bleu : abscisse 2 ou −2. À 3 carreaux du rouge : ordonnée 3 ou −3.
- **Ce qu'on apprend** : Le Chat Jongleur ! « Bien joué. Voilà l'écrou doré. » Musique : le spectacle peut commencer !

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

> Panne générale à Géoland : on a volé le curseur du Compas, qui réglait les machines ! O est la fontaine.

### Étape 1 — Le technicien (5e)

- **Énoncé** : Le technicien t'attend dans la grande allée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le technicien).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, celui de la fontaine, jusqu'à −5.
- **Ce qu'on apprend** : « Tout est tombé en panne d'un coup ! Va voir à la grande roue. »

### Étape 2 — L'opératrice de la grande roue (5e)

- **Énoncé** : L'opératrice de la grande roue. Abscisse : −2 − 3. Ordonnée : −4 + 6.
- **Réponse** : aller en **(−5 ; 2)** et inspecter (témoin : L'opératrice de la grande roue).
- **Indice** : Pars de −2 et recule encore de 3. Puis pars de −4 et monte de 6.
- **Ce qu'on apprend** : « Une silhouette a sauté de nacelle en nacelle, puis a couru vers le carrousel ! »

### Étape 3 — Le forain du carrousel (5e)

- **Énoncé** : Le forain du carrousel est au symétrique de (2 ; −4) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(−2 ; −4)** et inspecter (témoin : Le forain du carrousel).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « Il a fait trois tours sans ticket ! Et la mascotte a perdu son chien. »
- **Question** : Le carrousel fait un tour en 20 secondes. De quel angle tourne-t-il en 5 secondes ? → **90°** (5 secondes, c'est le quart de 20 secondes : un quart de tour, soit 360° ÷ 4 = 90°.)

### Étape 4 — Le chien de la mascotte (5e)

- **Énoncé** : Le chien est au symétrique de (3 ; 1) par rapport à O, la fontaine. Ramène-le à la mascotte, en (3 ; 1).
- **Livraison** : le chien de la mascotte. Bon animal en **(−3 ; −1)** ; leurres en (3 ; −1), (−3 ; 1).
- **Destinataire** : La mascotte de Géoland, en (3 ; 1).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Nougat ! Merci. Il renifle vers la barbe à papa… »

### Étape 5 — La vendeuse de barbe à papa (5e)

- **Énoncé** : La vendeuse de barbe à papa est au milieu du segment qui relie (−2 ; −6) et (6 ; 2).
- **Réponse** : aller en **(2 ; −2)** et inspecter (témoin : La vendeuse de barbe à papa).
- **Indice** : À mi-chemin entre −2 et 6, puis à mi-chemin entre −6 et 2.
- **Ce qu'on apprend** : « Un chat tout collant de sucre vient de passer ! »
- **Question** : Quel est le milieu du segment qui joint (−4 ; 1) et (2 ; 5) ? → **(−1 ; 3)** (Abscisse : (−4 + 2) ÷ 2 = −1. Ordonnée : (1 + 5) ÷ 2 = 3.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : la distance entre −2 et 4 sur un axe. Ordonnée : −3 + 4.
- **Réponse** : aller en **(6 ; 1)** et inspecter (témoin : Le Chat Looping).
- **Indice** : Compte les graduations de −2 à 4. Puis pars de −3 et monte de 4.
- **Ce qu'on apprend** : Le Chat Looping, au pied du grand huit ! « Je voulais le faire tourner à l'envers. Tiens, ton curseur. »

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

> Cette nuit, quelqu'un a fouillé les tentes… et la bague du Compas d'Or a disparu. Interroge les campeurs !

### Étape 1 — Le gérant (6e)

- **Énoncé** : Le gérant t'attend dans l'allée d'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le gérant du camping).
- **Indice** : Abscisse 7, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « On a ouvert toutes les glacières ! La monitrice des arbres a vu une ombre. »

### Étape 2 — La monitrice des arbres (6e)

- **Énoncé** : La monitrice des arbres. Abscisse : le quart de 12. Ordonnée : la moitié de 14.
- **Réponse** : aller en **(3 ; 7)** et inspecter (témoin : La monitrice du parcours).
- **Indice** : 12 ÷ 4, puis 14 ÷ 2.
- **Ce qu'on apprend** : « Quelqu'un a filé vers le lac, avec un sac de chamallows ! »
- **Question** : Combien valent les trois cinquièmes de 20 ? → **12** (Un cinquième de 20, c'est 4. Trois cinquièmes : 3 × 4 = 12.)

### Étape 3 — Le pêcheur du lac (6e)

- **Énoncé** : Le pêcheur. Abscisse : les deux tiers de 12. Ordonnée : les trois quarts de 12.
- **Réponse** : aller en **(8 ; 9)** et inspecter (témoin : Le pêcheur).
- **Indice** : Un tiers de 12, c'est 4 : prends-en deux. Un quart de 12, c'est 3 : prends-en trois.
- **Ce qu'on apprend** : « Il a fait peur à mes truites ! Et une campeuse a perdu son chien. »

### Étape 4 — Le chien de la campeuse (6e)

- **Énoncé** : Le chien de la campeuse (11 ; 4). Ordonnée : la même. Abscisse : le tiers de 15. Ramène-le-lui.
- **Livraison** : le chien de la campeuse. Bon animal en **(5 ; 4)** ; leurres en (3 ; 4), (4 ; 5).
- **Destinataire** : La campeuse, en (11 ; 4).
- **Indice** : Abscisse : 15 ÷ 3. L'ordonnée reste 4.
- **Ce qu'on apprend** : « Guimauve ! Il a du sucre plein les moustaches : le voleur est passé par ici ! »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Abscisse : nombre de minutes dans un cinquième d'heure. Ordonnée : nombre d'heures de 21 h à 10 h le lendemain.
- **Réponse** : aller en **(12 ; 13)** et inspecter (témoin : Le Raton Pi).
- **Indice** : Une heure, c'est 60 minutes : 60 ÷ 5. De 21 h à minuit, puis de minuit à 10 h : ajoute.
- **Ce qu'on apprend** : Le Raton Pi, la tête dans les chamallows ! « Mmmf… Tiens, ta bague : elle ne se mange même pas. »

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

> Juste avant la finale, la vis du Compas qui traçait le rond central a disparu. Interroge les sportifs !

### Étape 1 — L'entraîneuse (6e)

- **Énoncé** : L'entraîneuse t'attend dans l'allée d'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : L'entraîneuse).
- **Indice** : Abscisse 7, ordonnée 2 : avance tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Sans la vis, impossible de tracer le rond central ! Va voir le lanceur de poids. »

### Étape 2 — Le lanceur de poids (6e)

- **Énoncé** : Le lanceur. Abscisse : 100 ÷ 50. Ordonnée : le nombre de tours de 400 m qu'il faut pour courir 2 km.
- **Réponse** : aller en **(2 ; 5)** et inspecter (témoin : Le lanceur de poids).
- **Indice** : 2 km, c'est 2 000 m. Combien de fois 400 dans 2 000 ?
- **Ce qu'on apprend** : « Quelqu'un a traversé le terrain à quatre pattes ! L'arbitre était au centre. »
- **Question** : Combien de tours de piste de 400 m faut-il courir pour faire 3 km ? → **7,5** (3 km = 3 000 m, et 3 000 ÷ 400 = 7,5 tours.)

### Étape 3 — L'arbitre (6e)

- **Énoncé** : L'arbitre est au milieu du segment qui relie les deux buts, (4,8 ; 7) et (9,2 ; 7).
- **Réponse** : aller en **(7 ; 7)** et inspecter (témoin : L'arbitre).
- **Indice** : Les deux points ont la même ordonnée. Abscisse du milieu : (4,8 + 9,2) ÷ 2.
- **Ce qu'on apprend** : « Le fuyard a filé vers le virage ! Et la soigneuse cherche son chien. »

### Étape 4 — Le chien de la soigneuse (6e)

- **Énoncé** : Le chien de la soigneuse (12 ; 9). Ordonnée : la même. Abscisse : 6 fois plus petite. Ramène-le-lui.
- **Livraison** : le chien de la soigneuse. Bon animal en **(2 ; 9)** ; leurres en (4 ; 9), (2 ; 3).
- **Destinataire** : La soigneuse, en (12 ; 9).
- **Indice** : Abscisse : 12 ÷ 6. L'ordonnée reste 9.
- **Ce qu'on apprend** : « Chrono ! Merci. Il tire vers le podium… Le voleur y est sûrement ! »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Abscisse : la longueur de 3 tours de 400 m, en centaines de mètres. Ordonnée : nombre de marches sur un podium.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : Le Lièvre Chrono).
- **Indice** : 3 × 400 m, puis compte les centaines. Un podium a 3 marches.
- **Ce qu'on apprend** : Le Lièvre Chrono ! « Je voulais visser ma médaille au mur. Tiens, ta vis. »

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

> La vis du Compas devait partir par le train de 11 h 05… et le colis est vide ! Interroge les cheminots.

### Étape 1 — Le chef de gare (6e)

- **Énoncé** : Le chef de gare t'attend devant la gare, au point (8 ; 1).
- **Réponse** : aller en **(8 ; 1)** et inspecter (témoin : Le chef de gare).
- **Indice** : Abscisse 8, ordonnée 1 : juste devant toi.
- **Ce qu'on apprend** : « Le colis a été ouvert sur le quai ! La contrôleuse du quai 2 a vu quelqu'un. »

### Étape 2 — La contrôleuse (6e)

- **Énoncé** : La contrôleuse. Abscisse : nombre d'heures entre 9 h 30 et 13 h 30. Ordonnée : nombre de minutes entre 10 h 55 et 11 h 03.
- **Réponse** : aller en **(4 ; 8)** et inspecter (témoin : La contrôleuse).
- **Indice** : De 10 h 55 à 11 h, il y a 5 minutes. Puis encore 3. On traverse les voies sur les planches.
- **Ce qu'on apprend** : « Il a sauté par-dessus la voie, vers le dépôt ! Va voir le mécanicien. »
- **Question** : Un train part à 14 h 48 et arrive à 16 h 12. Combien de temps dure le trajet ? → **1 h 24 min** (De 14 h 48 à 15 h : 12 minutes. De 15 h à 16 h 12 : 1 h 12 min. En tout : 1 h 24 min.)

### Étape 3 — Le mécanicien (6e)

- **Énoncé** : Le mécanicien. Abscisse : nombre de quarts d'heure dans 3 heures. Ordonnée : nombre de minutes dans 660 secondes.
- **Réponse** : aller en **(12 ; 11)** et inspecter (témoin : Le mécanicien).
- **Indice** : Une heure, c'est 4 quarts d'heure. Une minute, c'est 60 secondes : 660 ÷ 60.
- **Ce qu'on apprend** : « Il a fait peur au chien d'un voyageur, qui s'est sauvé ! »

### Étape 4 — Le chien du voyageur (6e)

- **Énoncé** : Le voyageur est en (13 ; 5). Son chien. Abscisse : 13 − 8. Ordonnée : 5 + 3. Ramène-le-lui.
- **Livraison** : le chien du voyageur. Bon animal en **(5 ; 8)** ; leurres en (5 ; 5), (13 ; 8).
- **Destinataire** : Le voyageur, en (13 ; 5).
- **Indice** : Calcule les deux nombres : l'abscisse d'abord.
- **Ce qu'on apprend** : « Wagon ! Merci. Il regarde tout au bout du dépôt… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Abscisse : nombre d'heures dans 120 minutes. Ordonnée : l'heure qu'il est 45 minutes après 12 h 15.
- **Réponse** : aller en **(2 ; 13)** et inspecter (témoin : Le Chat Tender).
- **Indice** : Une heure, c'est 60 minutes : 120 ÷ 60. Et 15 + 45 minutes, cela fait une heure de plus.
- **Ce qu'on apprend** : Le Chat Tender, derrière les wagons ! « J'allais rater mon train. Tiens, ta vis. »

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

> Un morceau du Compas d'Or voyageait en avion… et il a disparu à l'arrivée. Interroge le personnel !

### Étape 1 — L'agent d'escale (5e)

- **Énoncé** : L'agent d'escale t'attend devant l'aérogare, au point (8 ; 1).
- **Réponse** : aller en **(8 ; 1)** et inspecter (témoin : L'agent d'escale).
- **Indice** : Abscisse 8, ordonnée 1 : à deux pas de l'entrée.
- **Ce qu'on apprend** : « Une valise a été ouverte ! Le contrôleur de la tour a tout vu. »

### Étape 2 — Le contrôleur de la tour (5e)

- **Énoncé** : Le contrôleur, au pied de sa tour. Abscisse : 10 % de 20. Ordonnée : le quart de 20.
- **Réponse** : aller en **(2 ; 5)** et inspecter (témoin : Le contrôleur de la tour).
- **Indice** : 10 %, c'est un dixième : 20 ÷ 10. Le quart : 20 ÷ 4.
- **Ce qu'on apprend** : « De là-haut, j'ai vu une ombre courir vers les avions ! »
- **Question** : Combien valent 15 % de 60 ? → **9** (10 % de 60, c'est 6 ; 5 %, c'est 3 ; en tout 9.)

### Étape 3 — La mécanicienne (5e)

- **Énoncé** : La mécanicienne. Abscisse : la vitesse, en m/s, d'un chariot qui fait 90 m en 10 s. Ordonnée : 2,25 × 4.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : La mécanicienne).
- **Indice** : Vitesse : 90 ÷ 10. Et 2,25 × 4 : quatre fois 2, plus quatre fois 0,25.
- **Ce qu'on apprend** : « Le fuyard a traversé la piste, le chien du douanier derrière lui ! »

### Étape 4 — Le chien du douanier (5e)

- **Énoncé** : Le douanier est en (13 ; 6). Son chien. Abscisse : 13 − 8. Ordonnée : 6 − (−4). Ramène-le-lui.
- **Livraison** : le chien du douanier. Bon animal en **(5 ; 10)** ; leurres en (10 ; 5), (5 ; 6).
- **Destinataire** : Le douanier, en (13 ; 6).
- **Indice** : Soustraire −4, c'est ajouter 4.
- **Ce qu'on apprend** : « Radar ! Merci. Il aboie vers la manche à air… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : 70 % de 20. Ordonnée : il fait −3 °C, puis 14 degrés de plus.
- **Réponse** : aller en **(14 ; 11)** et inspecter (témoin : La Pie Long-Courrier).
- **Indice** : 10 % de 20, c'est 2 : prends-en sept. Puis pars de −3 et monte de 14.
- **Ce qu'on apprend** : La Pie Long-Courrier ! « Crôa… Tout ce qui brille finit dans mon nid. Tiens, ta branche. »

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

> Des pirates ont caché la pointe d'or du Compas sur cette île. O est le grand rocher, au milieu.

### Étape 1 — La naufragée (5e)

- **Énoncé** : La naufragée t'attend au bout du ponton, au point (0 ; −4).
- **Réponse** : aller en **(0 ; −4)** et inspecter (témoin : La naufragée).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −4.
- **Ce qu'on apprend** : « Enfin quelqu'un ! Le vieux pirate sait où est la pointe d'or. »

### Étape 2 — Le vieux pirate (5e)

- **Énoncé** : Le vieux pirate. Abscisse : l'opposé de 4. Ordonnée : −3 + 5.
- **Réponse** : aller en **(−4 ; 2)** et inspecter (témoin : Le vieux pirate).
- **Indice** : L'opposé : le même nombre, de l'autre côté de 0. Puis pars de −3 et monte de 5.
- **Ce qu'on apprend** : « Hé hé… La carte, c'est la cartographe qui l'a ! »

### Étape 3 — La cartographe (5e)

- **Énoncé** : La cartographe est au symétrique de (−4 ; 2) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(4 ; 2)** et inspecter (témoin : La cartographe).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « Ma carte s'est envolée, et le chien du mousse a couru après ! »
- **Question** : Quelle est la distance entre les points (−4 ; 2) et (4 ; 2), en carreaux ? → **8** (Ils ont la même ordonnée ; de −4 à 4, on compte 8 graduations.)

### Étape 4 — Le chien du mousse (5e)

- **Énoncé** : Le chien est au symétrique de (−3 ; −3) par rapport à O, le grand rocher. Ramène-le au mousse, en (−3 ; −3).
- **Livraison** : le chien du mousse. Bon animal en **(3 ; 3)** ; leurres en (−3 ; 3), (3 ; −3).
- **Destinataire** : Le mousse, en (−3 ; −3).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Biscuit ! » Il a la carte dans la gueule. On y voit le gardien du trésor !

### Étape 5 — Le gardien du trésor (5e)

- **Énoncé** : Le gardien du trésor. Abscisse : −5 + 7. Ordonnée : 2 − 5.
- **Réponse** : aller en **(2 ; −3)** et inspecter (témoin : Le Chat Flibuste).
- **Indice** : Pars de −5 et monte de 7. Puis pars de 2 et descends de 5.
- **Ce qu'on apprend** : Le Chat Flibuste ! « La pointe d'or est à toi, moussaillon. Pour le coffre, demande à la boussole ! »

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

> Une caravane transportait la goupille d'argent du Compas… et elle est arrivée sans. Suis les traces !

### Étape 1 — Le chef de caravane (6e)

- **Énoncé** : Le chef de caravane t'attend sur la piste, au point (8 ; 2).
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : Le chef de caravane).
- **Indice** : Abscisse 8, ordonnée 2 : avance tout droit.
- **Ce qu'on apprend** : « La goupille s'est envolée pendant la halte ! La puisatière a vu des traces. »

### Étape 2 — La puisatière (6e)

- **Énoncé** : La puisatière. Abscisse : le nombre de centaines dans 600. Ordonnée : le nombre de dizaines dans 50.
- **Réponse** : aller en **(6 ; 5)** et inspecter (témoin : La puisatière).
- **Indice** : Combien de fois 100 dans 600 ? Combien de fois 10 dans 50 ?
- **Ce qu'on apprend** : « Une ombre à grandes oreilles ! Elle filait vers la tour de guet. »
- **Question** : Combien y a-t-il de dizaines dans 1 250 ? → **125** (1 250 = 125 × 10 : il y a 125 dizaines (et le chiffre des dizaines est 5).)

### Étape 3 — Le guetteur (6e)

- **Énoncé** : Le guetteur. Abscisse : le quart de 48. Ordonnée : la moitié de 18.
- **Réponse** : aller en **(12 ; 9)** et inspecter (témoin : Le guetteur).
- **Indice** : 48 ÷ 4, puis 18 ÷ 2.
- **Ce qu'on apprend** : « Une boule de poils blonds a traversé le campement ! Et la nomade cherche son chien. »

### Étape 4 — Le chien de la nomade (6e)

- **Énoncé** : Le chien de la nomade (3 ; 12). Ordonnée : la même. Abscisse : trois fois plus grande. Ramène-le-lui.
- **Livraison** : le chien de la nomade. Bon animal en **(9 ; 12)** ; leurres en (3 ; 4), (9 ; 4).
- **Destinataire** : La nomade, en (3 ; 12).
- **Indice** : Abscisse : 3 × 3. L'ordonnée reste 12.
- **Ce qu'on apprend** : « Sloughi ! Merci. Il gratte le sable vers la grande dune… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Abscisse : les trois quarts de 20. Ordonnée : les deux tiers de 15.
- **Réponse** : aller en **(15 ; 10)** et inspecter (témoin : Le Fennec Zéro).
- **Indice** : Un quart de 20, c'est 5 : prends-en trois. Un tiers de 15, c'est 5 : prends-en deux.
- **Ce qu'on apprend** : Le Fennec Zéro, dans le sable jusqu'aux oreilles ! « Elle brillait trop. Tiens, ta goupille. »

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

> La vis sans fin du Compas a disparu du laboratoire de la base lunaire ! O est le sas de la base.

### Étape 1 — La commandante (5e)

- **Énoncé** : La commandante t'attend devant le sas, au point (0 ; −2).
- **Réponse** : aller en **(0 ; −2)** et inspecter (témoin : La commandante de bord).
- **Indice** : Abscisse 0 : reste sur l'axe bleu. L'ordonnée −2 est en dessous de O.
- **Ce qu'on apprend** : « La vis a disparu ! Le pilote du rover a vu des traces dans la poussière. »

### Étape 2 — Le pilote du rover (5e)

- **Énoncé** : Le pilote du rover. Abscisse : −2 + 6. Ordonnée : 1 − 3.
- **Réponse** : aller en **(4 ; −2)** et inspecter (témoin : Le pilote du rover).
- **Indice** : Pars de −2 et monte de 6. Puis pars de 1 et descends de 3.
- **Ce qu'on apprend** : « Des traces de pattes, sur la Lune ! Elles allaient vers la serre. »
- **Question** : Un objet pèse 90 kg sur Terre. Sur la Lune, où tout pèse six fois moins, la balance affiche… → **15 kg** (90 ÷ 6 = 15.)

### Étape 3 — La botaniste (5e)

- **Énoncé** : La botaniste est au symétrique de (4 ; −2) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(−4 ; −2)** et inspecter (témoin : La botaniste).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « On a grignoté mes radis ! Et le chat de l'astronome a disparu. »

### Étape 4 — Le chat de l'astronome (5e)

- **Énoncé** : Le chat est au symétrique de (2 ; 4) par rapport à O, le sas. Rapporte-le à l'astronome, en (2 ; 4).
- **Livraison** : le chat de l'astronome. Bon animal en **(−2 ; −4)** ; leurres en (−2 ; 4), (2 ; −4).
- **Destinataire** : L'astronome, en (2 ; 4).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Spoutnik ! Merci. Il regarde vers le grand cratère… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : il fait −9 °C, puis 3 degrés de plus. Ordonnée : −2 + 5.
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : La Souris Apollo).
- **Indice** : Pars de −9 et monte de 3. Puis pars de −2 et monte de 5.
- **Ce qu'on apprend** : La Souris Apollo ! « Couic… La Lune est en fromage, il me fallait une vis pour l'ouvrir. Tiens. »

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

> Ce matin, la rondelle de cuivre du Compas a disparu de la sacoche du placier. Interroge les marchands !

### Étape 1 — Le placier (6e)

- **Énoncé** : Le placier t'attend à l'entrée du marché, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le placier).
- **Indice** : Abscisse 7, ordonnée 2 : tout près de l'entrée.
- **Ce qu'on apprend** : « On a fouillé ma sacoche ! La maraîchère a vu une ombre. »

### Étape 2 — La maraîchère (6e)

- **Énoncé** : La maraîchère. Abscisse : le prix de 2 kg de pommes à 1,50 € le kilo. Ordonnée : la monnaie sur 10 € pour 5 €.
- **Réponse** : aller en **(3 ; 5)** et inspecter (témoin : La maraîchère).
- **Indice** : 2 × 1,50 €, puis 10 € − 5 €.
- **Ce qu'on apprend** : « Une ombre à plumes, qui sautillait ! Elle a filé vers la halle. »
- **Question** : Des poires à 3,20 € le kilo. Combien coûtent 500 g ? → **1,60 €** (500 g, c'est un demi-kilo : la moitié de 3,20 €, soit 1,60 €.)

### Étape 3 — Le fromager (6e)

- **Énoncé** : Le fromager. Abscisse : 5,50 × 2. Ordonnée : 2,40 + 2,60.
- **Réponse** : aller en **(11 ; 5)** et inspecter (témoin : Le fromager).
- **Indice** : Le double de cinq et demi. Puis 40 centièmes et 60 centièmes font une unité.
- **Ce qu'on apprend** : « Elle a volé un bout de comté ! Et le chien de la fleuriste lui a couru après. »

### Étape 4 — Le chien de la fleuriste (6e)

- **Énoncé** : Le chien de la fleuriste (4 ; 12). Ordonnée : la même. Abscisse : 4 × 2,5. Ramène-le-lui.
- **Livraison** : le chien de la fleuriste. Bon animal en **(10 ; 12)** ; leurres en (8 ; 10), (10 ; 9).
- **Destinataire** : La fleuriste, en (4 ; 12).
- **Indice** : 4 × 2,5 : quatre fois deux et demi. L'ordonnée reste 12.
- **Ce qu'on apprend** : « Pissenlit ! Merci. Il grogne devant l'ardoise du marchand d'œufs… »

### Étape 5 — L'ardoise du marchand d'œufs (6e)

- **Énoncé** : Sur l'ardoise, en (5 ; 11), il y a un rébus à la craie. Lis-le à voix haute : il donne deux nombres.
- **Message codé** (jeu de lettres, à lire en (5 ; 11)) : Abscisse : N + 🥚 / Ordonnée : une demi-douzaine d'œufs → Abscisse : N + 🥚 / Ordonnée : une demi-douzaine d'œufs
- **Réponse** : aller en **(9 ; 6)** et inspecter.
- **Indice** : La lettre N, puis un œuf : dis-le vite ! Et une douzaine, c'est 12 : combien pour la moitié ?
- **Ce qu'on apprend** : NEUF et 6 : le point (9 ; 6) ! Une plume noire et blanche, et un bout de papier…
- **Question** : Le marchand range ses œufs par douzaines. Combien d'œufs dans 3 douzaines et demie ? → **42** (3 × 12 = 36, et une demi-douzaine, c'est 6 : 36 + 6 = 42.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Abscisse : le nombre de pièces de 50 centimes dans 6 €. Ordonnée : le nombre de billets de 5 € dans 15 €.
- **Réponse** : aller en **(12 ; 3)** et inspecter (témoin : La Pie Monnaie).
- **Indice** : Deux pièces de 50 centimes font 1 €. Et 15 ÷ 5.
- **Ce qu'on apprend** : La Pie Monnaie ! « Crôa… Tout ce qui est rond et qui brille est à moi ! Bon, tiens, ta rondelle. »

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

> Le té du Compas, qui a servi à dessiner ce jardin, a disparu ! O est le centre du bassin.

### Étape 1 — Le jardinier en chef (5e)

- **Énoncé** : Le jardinier en chef t'attend dans la grande allée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le jardinier en chef).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, celui de la grande allée, jusqu'à −5.
- **Ce qu'on apprend** : « Sans le té, impossible de planter droit ! La fontainière a vu quelqu'un. »

### Étape 2 — La fontainière (5e)

- **Énoncé** : La fontainière. Abscisse : l'opposé de 3. Ordonnée : −1 + 2.
- **Réponse** : aller en **(−3 ; 1)** et inspecter (témoin : La fontainière).
- **Indice** : L'opposé : le même nombre, de l'autre côté de 0. Puis pars de −1 et monte de 2.
- **Ce qu'on apprend** : « Un oiseau énorme, qui faisait la roue ! Il est passé de l'autre côté de l'allée. »

### Étape 3 — Le sculpteur (5e)

- **Énoncé** : Le sculpteur est au symétrique de (−3 ; 1) par rapport à la grande allée, l'axe bleu.
- **Réponse** : aller en **(3 ; 1)** et inspecter (témoin : Le sculpteur).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « Il a failli renverser ma statue ! Et la bouquetière a perdu son chien. »
- **Question** : Quel est le symétrique du point (−2 ; −6) par rapport à l'axe des abscisses ? → **(−2 ; 6)** (Par rapport à l'axe des abscisses, l'abscisse ne change pas et l'ordonnée devient son opposé.)

### Étape 4 — Le chien de la bouquetière (5e)

- **Énoncé** : Le chien est au symétrique de (−2 ; −6) par rapport à O, le bassin. Ramène-le à la bouquetière, en (−2 ; −6).
- **Livraison** : le chien de la bouquetière. Bon animal en **(2 ; 6)** ; leurres en (2 ; −6), (−2 ; 6).
- **Destinataire** : La bouquetière, en (−2 ; −6).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Pétale ! Merci. Il regarde de l'autre côté de la grande allée… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : −1 + 5. Ordonnée : −2 − 4.
- **Réponse** : aller en **(4 ; −6)** et inspecter (témoin : Le Paon Symétrie).
- **Indice** : Pars de −1 et monte de 5. Puis pars de −2 et descends encore de 4.
- **Ce qu'on apprend** : Le Paon Symétrie ! « Je voulais vérifier que mes plumes sont symétriques. Elles le sont. Tiens, ton té. »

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

> Cette nuit, le fil à plomb du Compas a disparu des ruines romaines. Interroge les fouilleurs !

### Étape 1 — L'archéologue (4e)

- **Énoncé** : L'archéologue t'attend sur la voie pavée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : L'archéologue).
- **Indice** : Abscisse 7, ordonnée 2 : sur la voie, avant l'arc.
- **Ce qu'on apprend** : « Le fil à plomb a disparu de sa vitrine ! La guide a vu quelqu'un. »

### Étape 2 — La guide (4e)

- **Énoncé** : La guide. Abscisse : la racine carrée de 16. Ordonnée : 2 au cube.
- **Réponse** : aller en **(4 ; 8)** et inspecter (témoin : La guide).
- **Indice** : Quel nombre, multiplié par lui-même, donne 16 ? Et 2³, c'est 2 × 2 × 2.
- **Ce qu'on apprend** : « Un oiseau bleu, qui marchait comme un empereur ! Il est parti vers l'amphithéâtre. »

### Étape 3 — Le tailleur de pierre (4e)

- **Énoncé** : Le tailleur de pierre. Abscisse : l'hypoténuse d'un triangle rectangle de côtés 5 et 12. Ordonnée : 3² − 2².
- **Réponse** : aller en **(13 ; 5)** et inspecter (témoin : Le tailleur de pierre).
- **Indice** : Hypoténuse au carré : 5² + 12². Quel nombre a ce carré ? Puis 3² − 2² : 9 − 4.
- **Ce qu'on apprend** : « Il a picoré dans ma boîte à outils, puis il a filé vers le temple ! »
- **Question** : Un triangle a des côtés de 6 cm, 8 cm et 10 cm. Est-il rectangle ? → **Oui, car 6² + 8² = 10²** (36 + 64 = 100, et 10² = 100 : d'après la réciproque du théorème de Pythagore, le triangle est rectangle.)

### Étape 4 — Le chat de la mosaïste (4e)

- **Énoncé** : La mosaïste est en (10 ; 11). Son chat. Abscisse : 3 de moins. Ordonnée : 4 de moins. Rapporte-le-lui.
- **Livraison** : le chat de la mosaïste. Bon animal en **(7 ; 7)** ; leurres en (6 ; 8), (13 ; 7).
- **Destinataire** : La mosaïste, en (10 ; 11).
- **Indice** : Abscisse : 10 − 3. Ordonnée : 11 − 4.
- **Ce qu'on apprend** : « Tesselle ! Merci. Il regarde la stèle du temple : quelqu'un a gravé un message ! »

### Étape 5 — La stèle du temple (4e)

- **Énoncé** : Sur la stèle, en (11 ; 12), il y a deux calculs en chiffres romains. La tablette qui les traduit est en (4 ; 11).
- **Message codé** (chiffres romains, à lire en (11 ; 12), papier en (4 ; 11)) : Abscisse : XXVII ÷ III / Ordonnée : XIV − V → Abscisse : 27 ÷ 3 / Ordonnée : 14 − 5
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : I vaut 1, V vaut 5, X vaut 10. Un petit signe placé avant un plus grand s'enlève : IV, c'est 5 − 1.
- **Ce qu'on apprend** : 27 ÷ 3 = 9, et 14 − 5 = 9 : le point (9 ; 9) ! Une plume bleue est restée là.
- **Question** : Comment écrit-on 19 en chiffres romains ? → **XIX** (19 = 10 + 9, et 9 s'écrit IX (10 − 1) : XIX.)

### Étape 6 — Le voleur (4e)

- **Énoncé** : Le voleur. Abscisse : l'hypoténuse d'un triangle rectangle de côtés 6 et 8. Ordonnée : le nombre XIII.
- **Réponse** : aller en **(10 ; 13)** et inspecter (témoin : Le Geai César).
- **Indice** : Hypoténuse au carré : 6² + 8². Et XIII, c'est 10 + 3.
- **Ce qu'on apprend** : Le Geai César ! « Veni, vidi… et je me suis fait prendre. Tiens, ton fil à plomb. »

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

> La chaîne du Compas, qui mesurait les terrains, a disparu du bureau du shérif. Interroge les habitants !

### Étape 1 — Le shérif (5e)

- **Énoncé** : Le shérif t'attend au milieu de la grand-rue, au point (8 ; 7).
- **Réponse** : aller en **(8 ; 7)** et inspecter (témoin : Le shérif).
- **Indice** : Abscisse 8, ordonnée 7 : devant la maison à façade bleue.
- **Ce qu'on apprend** : « On a fouillé mon bureau ! La patronne du saloon a tout vu. »

### Étape 2 — La patronne du saloon (5e)

- **Énoncé** : La patronne du saloon. Abscisse : 25 % de 12. Ordonnée : 50 % de 16.
- **Réponse** : aller en **(3 ; 8)** et inspecter (témoin : La patronne du saloon).
- **Indice** : 25 %, c'est le quart. 50 %, c'est la moitié.
- **Ce qu'on apprend** : « Une bête au poil jaune, qui ricanait ! Elle a filé vers la forge. »

### Étape 3 — Le forgeron (5e)

- **Énoncé** : Le forgeron. Abscisse : 10 % de 60. Ordonnée : 75 % de 8.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le forgeron).
- **Indice** : 10 %, c'est le dixième. 75 %, c'est les trois quarts.
- **Ce qu'on apprend** : « Elle m'a chipé un fer à cheval ! Et le chien du cow-boy a pris peur. »
- **Question** : Une selle coûte 80 dollars. Le sellier accorde une réduction de 25 %. Quel est le nouveau prix ? → **60 dollars** (25 % de 80, c'est le quart : 20 dollars de réduction. 80 − 20 = 60.)

### Étape 4 — Le chien du cow-boy (5e)

- **Énoncé** : Le cow-boy est en (8 ; 4). Son chien. Abscisse : 150 % de 8. Ordonnée : 50 % de 4. Ramène-le-lui.
- **Livraison** : le chien du cow-boy. Bon animal en **(12 ; 2)** ; leurres en (4 ; 2), (12 ; 6).
- **Destinataire** : Le cow-boy, en (8 ; 4).
- **Indice** : 150 % de 8, c'est 8 et encore la moitié de 8.
- **Ce qu'on apprend** : « Lasso ! Merci. Il grogne vers l'arrière des maisons… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : 20 % de 50. Ordonnée : 10 % de 110.
- **Réponse** : aller en **(10 ; 11)** et inspecter (témoin : Le Coyote Pourcent).
- **Indice** : 20 %, c'est le cinquième : 50 ÷ 5. 10 %, c'est le dixième.
- **Ce qu'on apprend** : Le Coyote Pourcent, enroulé dans la chaîne ! « Je mesurais mon territoire. Tiens. »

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

> Le niveau à bulle du Compas, qui surveillait les pentes du volcan, a disparu. O est au pied du cône.

### Étape 1 — La volcanologue (4e)

- **Énoncé** : La volcanologue t'attend à l'entrée, au point (−2 ; −6).
- **Réponse** : aller en **(−2 ; −6)** et inspecter (témoin : La volcanologue).
- **Indice** : Abscisse −2 : à gauche de O. Ordonnée −6 : en dessous de O.
- **Ce qu'on apprend** : « Le niveau à bulle a disparu ! Le guide a croisé quelqu'un. »

### Étape 2 — Le guide (4e)

- **Énoncé** : Le guide. Abscisse : (−2) × 3. Ordonnée : (−8) ÷ (−4).
- **Réponse** : aller en **(−6 ; 2)** et inspecter (témoin : Le guide).
- **Indice** : Un seul signe moins : le résultat est négatif. Deux signes moins : il est positif.
- **Ce qu'on apprend** : « Une bestiole rouge et jaune, qui n'avait pas peur du feu ! Elle est partie vers la lave. »

### Étape 3 — La sismologue (4e)

- **Énoncé** : La sismologue. Abscisse : 10² ÷ 20. Ordonnée : (−2)³ ÷ 2.
- **Réponse** : aller en **(5 ; −4)** et inspecter (témoin : La sismologue).
- **Indice** : 10², c'est 100. (−2)³, c'est (−2) × (−2) × (−2) = −8.
- **Ce qu'on apprend** : « Elle a traversé la lave à la nage ! Et le chien du géologue s'est sauvé. »
- **Question** : Quelle est l'écriture scientifique de 45 000 ? → **4,5 × 10⁴** (En écriture scientifique, le premier facteur est compris entre 1 et 10 (10 exclu) : 45 000 = 4,5 × 10 000 = 4,5 × 10⁴.)

### Étape 4 — Le chien du géologue (4e)

- **Énoncé** : Le géologue est en (−4 ; −4). Son chien. Abscisse : (−4) × (−1,5). Ordonnée : (−4) × (−1). Ramène-le-lui.
- **Livraison** : le chien du géologue. Bon animal en **(6 ; 4)** ; leurres en (−6 ; 4), (−6 ; −4).
- **Destinataire** : Le géologue, en (−4 ; −4).
- **Indice** : Deux nombres négatifs : leur produit est positif.
- **Ce qu'on apprend** : « Basalte ! Merci. Il regarde vers le bas de la pente… »

### Étape 5 — Le voleur (4e)

- **Énoncé** : Le voleur. Abscisse : 10⁻¹ × 30. Ordonnée : (−3)² − 15.
- **Réponse** : aller en **(3 ; −6)** et inspecter (témoin : La Salamandre Magma).
- **Indice** : 10⁻¹, c'est 0,1 : un dixième. (−3)², c'est 9.
- **Ce qu'on apprend** : La Salamandre Magma ! « Je voulais savoir si mon lit de lave était droit. Il penche. Tiens, ton niveau. »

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

> En pleines vendanges, le mètre pliant du Compas a disparu ! Interroge les vendangeurs.

### Étape 1 — La vigneronne (6e)

- **Énoncé** : La vigneronne t'attend sur le chemin, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La vigneronne).
- **Indice** : Abscisse 7, ordonnée 2 : sur le chemin qui monte vers les vignes.
- **Ce qu'on apprend** : « Mon mètre a disparu de l'atelier ! Le tractoriste a vu passer quelqu'un. »

### Étape 2 — Le tractoriste (6e)

- **Énoncé** : Le tractoriste. Abscisse : le quart de 16. Ordonnée : le tiers de 21.
- **Réponse** : aller en **(4 ; 7)** et inspecter (témoin : Le tractoriste).
- **Indice** : 16 ÷ 4, puis 21 ÷ 3.
- **Ce qu'on apprend** : « Une bête rousse, qui lorgnait les grappes trop hautes ! Elle est partie vers le chai. »

### Étape 3 — La caviste (6e)

- **Énoncé** : La caviste. Abscisse : les trois quarts de 16. Ordonnée : les deux tiers de 9.
- **Réponse** : aller en **(12 ; 6)** et inspecter (témoin : La caviste).
- **Indice** : Un quart de 16, c'est 4 : prends-en trois. Un tiers de 9, c'est 3 : prends-en deux.
- **Ce qu'on apprend** : « Elle a renversé un seau ! Et le chien du vendangeur lui a couru après. »
- **Question** : Un seau de 20 litres est rempli aux trois quarts. Combien de litres contient-il ? → **15 litres** (Un quart de 20 litres, c'est 5 litres. Trois quarts : 3 × 5 = 15 litres.)

### Étape 4 — Le chien du vendangeur (6e)

- **Énoncé** : Le vendangeur est en (2 ; 10). Son chien. Abscisse : 5 × 2. Ordonnée : les six cinquièmes de 10. Ramène-le-lui.
- **Livraison** : le chien du vendangeur. Bon animal en **(10 ; 12)** ; leurres en (10 ; 8), (5 ; 12).
- **Destinataire** : Le vendangeur, en (2 ; 10).
- **Indice** : Un cinquième de 10, c'est 2 : prends-en six.
- **Ce qu'on apprend** : « Chasselas ! Merci. Il renifle vers la mise en bouteilles… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Abscisse : 26 demis. Ordonnée : 10 cinquièmes.
- **Réponse** : aller en **(13 ; 2)** et inspecter (témoin : Le Renard Grappillon).
- **Indice** : 26 demis, c'est 26 ÷ 2. 10 cinquièmes, c'est 10 ÷ 5.
- **Ce qu'on apprend** : Le Renard Grappillon, le museau violet ! « Ces raisins étaient trop verts… Tiens, ton mètre. »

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

> Le rapporteur de bronze du Compas a disparu du minigolf. Ici, tout est affaire d'angles !

### Étape 1 — La monitrice (6e)

- **Énoncé** : La monitrice t'attend à l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La monitrice).
- **Indice** : Abscisse 7, ordonnée 2 : sur l'allée de l'entrée.
- **Ce qu'on apprend** : « Le rapporteur a disparu ! Le jardinier a vu quelqu'un. »

### Étape 2 — Le jardinier (6e)

- **Énoncé** : Le jardinier. Abscisse : la mesure d'un angle droit ÷ 10. Ordonnée : la mesure d'un angle plat ÷ 60.
- **Réponse** : aller en **(9 ; 3)** et inspecter (témoin : Le jardinier).
- **Indice** : Un angle droit mesure 90°. Un angle plat mesure 180°.
- **Ce qu'on apprend** : « Un oiseau rose, sur une patte ! Il est parti vers le moulin. »

### Étape 3 — La meunière (6e)

- **Énoncé** : La meunière. Abscisse : le nombre d'angles droits dans un tour complet. Ordonnée : le double de 45, divisé par 10.
- **Réponse** : aller en **(4 ; 9)** et inspecter (témoin : La meunière).
- **Indice** : Un tour complet mesure 360° : 360 ÷ 90. Le double de 45, c'est 90.
- **Ce qu'on apprend** : « Il a failli se prendre une aile du moulin ! Et le chien du joueur s'est sauvé. »
- **Question** : Un angle mesure 124°. Comment s'appelle-t-il ? → **Un angle obtus** (Un angle obtus mesure entre 90° et 180° : c'est le cas de 124°.)

### Étape 4 — Le chien du joueur (6e)

- **Énoncé** : Le chien est au milieu de (12 ; 10) et (2 ; 6). Ramène-le au joueur, en (12 ; 10).
- **Livraison** : le chien du joueur. Bon animal en **(7 ; 8)** ; leurres en (10 ; 4), (5 ; 3).
- **Destinataire** : Le joueur, en (12 ; 10).
- **Indice** : Abscisse du milieu : (12 + 2) ÷ 2. Ordonnée : (10 + 6) ÷ 2.
- **Ce qu'on apprend** : « Putter ! Merci. Il regarde vers le coin du parcours… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Abscisse : ce qu'il manque à 167° pour faire un angle plat. Ordonnée : ce qu'il manque à 77° pour un angle droit.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : Le Flamant Angle).
- **Indice** : 180 − 167, puis 90 − 77.
- **Ce qu'on apprend** : Le Flamant Angle ! « Je mesurais mon genou. Il plie à l'envers, figure-toi. Tiens, ton rapporteur. »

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

> L'équerre du Compas, qui traçait les angles de l'immeuble, a disparu ! Interroge les ouvriers.

### Étape 1 — La cheffe de chantier (5e)

- **Énoncé** : La cheffe de chantier t'attend à l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La cheffe de chantier).
- **Indice** : Abscisse 7, ordonnée 2 : entre les plots orange.
- **Ce qu'on apprend** : « L'équerre a disparu ! Le grutier voit tout, de là-haut. »

### Étape 2 — Le grutier (5e)

- **Énoncé** : Le grutier. Abscisse : le périmètre d'un carré de 3 m de côté. Ordonnée : son aire.
- **Réponse** : aller en **(12 ; 9)** et inspecter (témoin : Le grutier).
- **Indice** : Périmètre : 4 × 3. Aire : 3 × 3.
- **Ce qu'on apprend** : « Une petite bête masquée a filé derrière l'immeuble ! Le maçon y travaille. »

### Étape 3 — Le maçon (5e)

- **Énoncé** : Le maçon. Abscisse : le volume d'un cube de 2 m de côté. Ordonnée : l'aire d'un triangle, base 6 m, hauteur 4 m.
- **Réponse** : aller en **(8 ; 12)** et inspecter (témoin : Le maçon).
- **Indice** : Volume du cube : 2 × 2 × 2. Aire du triangle : 6 × 4 ÷ 2.
- **Ce qu'on apprend** : « Elle a renversé mon seau ! Et le chien de l'électricien a pris peur. »
- **Question** : Quel est le volume d'un pavé droit de 5 m de long, 2 m de large et 3 m de haut ? → **30 m³** (Volume = longueur × largeur × hauteur = 5 × 2 × 3 = 30 m³.)

### Étape 4 — Le chien de l'électricien (5e)

- **Énoncé** : L'électricien est en (4 ; 3). Les deux nombres de son chien sont le double des siens. Ramène-le-lui.
- **Livraison** : le chien de l'électricien. Bon animal en **(8 ; 6)** ; leurres en (6 ; 5), (8 ; 3).
- **Destinataire** : L'électricien, en (4 ; 3).
- **Indice** : Le double de 4, puis le double de 3.
- **Ce qu'on apprend** : « Fusible ! Merci. Il regarde vers la fouille… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Abscisse : le volume d'un pavé de 1 m sur 1 m sur 2 m. Ordonnée : l'aire d'un rectangle de 8 m sur 1,5 m.
- **Réponse** : aller en **(2 ; 12)** et inspecter (témoin : Le Raton Pavé).
- **Indice** : Volume : 1 × 1 × 2. Aire : 8 × 1,5, c'est 8 et encore la moitié de 8.
- **Ce qu'on apprend** : Le Raton Pavé, au fond de la fouille ! « Mon terrier a-t-il des coins droits ? Non, il est rond. Tiens. »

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

> L'aiguille du Compas, qui donnait l'heure à tous les bus, a disparu du dépôt. Vite, on est en retard !

### Étape 1 — Le chef de dépôt (6e)

- **Énoncé** : Le chef de dépôt t'attend à l'entrée de la cour, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le chef de dépôt).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la barrière.
- **Ce qu'on apprend** : « Sans l'aiguille, tous les bus sont en retard ! La conductrice a vu quelqu'un. »

### Étape 2 — La conductrice (6e)

- **Énoncé** : La conductrice. Abscisse : nombre de quarts d'heure dans 45 minutes. Ordonnée : nombre d'heures de 9 h à 17 h.
- **Réponse** : aller en **(3 ; 8)** et inspecter (témoin : La conductrice).
- **Indice** : Un quart d'heure, c'est 15 minutes : 45 ÷ 15. Puis 17 − 9.
- **Ce qu'on apprend** : « Un oiseau qui criait coucou, sans arrêt ! Il a volé vers l'atelier. »

### Étape 3 — La mécanicienne (6e)

- **Énoncé** : La mécanicienne. Abscisse : 480 minutes, en heures. Ordonnée : 600 secondes, en minutes.
- **Réponse** : aller en **(8 ; 10)** et inspecter (témoin : La mécanicienne).
- **Indice** : Divise par 60 à chaque fois.
- **Ce qu'on apprend** : « Il s'est posé sur mon pont élévateur ! Le chien du contrôleur lui a aboyé dessus. »
- **Question** : Un bus part à 14 h 50 et roule 25 minutes. À quelle heure arrive-t-il ? → **15 h 15** (De 14 h 50 à 15 h, il y a 10 minutes. Il reste 15 minutes : 15 h 15. (Une heure ne compte que 60 minutes !))

### Étape 4 — Le chien du contrôleur (6e)

- **Énoncé** : Le contrôleur est en (6 ; 6). Son chien : le plus petit multiple commun de 4 et 6, puis le plus grand diviseur commun de 18 et 27.
- **Livraison** : le chien du contrôleur. Bon animal en **(12 ; 9)** ; leurres en (2 ; 9), (12 ; 3).
- **Destinataire** : Le contrôleur, en (6 ; 6).
- **Indice** : Multiples de 4 : 4, 8, 12… et de 6 : 6, 12… Diviseurs de 27 : 1, 3, 9, 27. Lequel divise aussi 18 ?
- **Ce qu'on apprend** : « Terminus ! Merci. Il regarde derrière le portique de lavage… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur. Abscisse : nombre de minutes de 7 h 52 à 8 h 05. Ordonnée : 720 secondes, en minutes.
- **Réponse** : aller en **(13 ; 12)** et inspecter (témoin : Le Coucou Retard).
- **Indice** : De 7 h 52 à 8 h, puis de 8 h à 8 h 05. Et 720 ÷ 60.
- **Ce qu'on apprend** : Le Coucou Retard, l'aiguille dans le bec ! « Je voulais être à l'heure, pour une fois. Tiens. »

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

> La réglette du Compas a disparu de la bibliothèque. Interroge les lecteurs… à voix basse !

### Étape 1 — La bibliothécaire (6e)

- **Énoncé** : La bibliothécaire t'attend dans le hall, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La bibliothécaire).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Chut… La réglette a disparu ! Un lecteur a vu quelque chose. »

### Étape 2 — Le lecteur (6e)

- **Énoncé** : Le lecteur. Abscisse : le chiffre des dixièmes de 28,35. Ordonnée : le chiffre des unités de 47,2.
- **Réponse** : aller en **(3 ; 7)** et inspecter (témoin : Le lecteur).
- **Indice** : Les dixièmes sont juste après la virgule. Les unités, juste avant.
- **Ce qu'on apprend** : « Une petite bête grise, qui grignotait une virgule ! Elle a filé vers la salle de lecture. »

### Étape 3 — L'étudiante (6e)

- **Énoncé** : L'étudiante. Abscisse : 0,2 × 10. Ordonnée : 1,2 × 10.
- **Réponse** : aller en **(2 ; 12)** et inspecter (témoin : L'étudiante).
- **Indice** : Quand on multiplie par 10, les dixièmes deviennent des unités.
- **Ce qu'on apprend** : « Elle a disparu derrière une étagère, je t'assure ! Et le chat du conteur l'a suivie. »
- **Question** : Quel est le plus grand de ces nombres ? → **3,7** (Ils ont tous 3 unités. On compare les dixièmes : 7 dixièmes, c'est plus que 6 ou 0 dixième. Le nombre de chiffres ne compte pas !)

### Étape 4 — Le chat du conteur (6e)

- **Énoncé** : Le conteur est en (11 ; 3). Son chat. Abscisse : 4,6 + 6,4. Ordonnée : 9,5 − 1,5. Rapporte-le-lui.
- **Livraison** : le chat du conteur. Bon animal en **(11 ; 8)** ; leurres en (11 ; 7), (10 ; 8).
- **Destinataire** : Le conteur, en (11 ; 3).
- **Indice** : 6 dixièmes et 4 dixièmes font une unité.
- **Ce qu'on apprend** : « Grimoire ! Merci. Il fixe la plaque en braille : on y a collé des points en plus ! »

### Étape 5 — La plaque en braille (6e)

- **Énoncé** : Sur la plaque en braille, en (9 ; 9), il y a deux nombres. L'alphabet qui les traduit est en (5 ; 1).
- **Message codé** (braille, à lire en (9 ; 9), papier en (5 ; 1)) : Abscisse : ⠼⠙ / Ordonnée : ⠼⠁⠁ → Abscisse : 4 / Ordonnée : 11
- **Réponse** : aller en **(4 ; 11)** et inspecter.
- **Indice** : Le premier signe de chaque nombre veut dire « nombre ». Ensuite, une case fait un chiffre.
- **Ce qu'on apprend** : 4 et 11 : le point (4 ; 11) ! Un mot : « Je suis dans la réserve. Trouve le livre secret ! »
- **Question** : Une case de braille a deux colonnes de trois points. Combien de points au maximum dans une case ? → **6** (Deux colonnes de trois points : 2 × 3 = 6.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur est dans la réserve. Abscisse : 1,2 × 10. Ordonnée : 120 ÷ 10. Tire d'abord le livre secret !
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : La Souris Virgule).
- **Indice** : Le livre secret est sur l'étagère du mur de la salle de lecture, vers (9 ; 12).
- **Ce qu'on apprend** : La Souris Virgule ! « Couic… La nuit, je déplace les virgules. Bon, tiens, ta réglette. »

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

> Le poids du Compas, qui vérifiait les balances, a disparu du supermarché ! O est au milieu du magasin.

### Étape 1 — Le directeur (4e)

- **Énoncé** : Le directeur t'attend à l'entrée, au point (2 ; −5).
- **Réponse** : aller en **(2 ; −5)** et inspecter (témoin : Le directeur).
- **Indice** : Abscisse 2 : à droite de O. Ordonnée −5 : en dessous de O.
- **Ce qu'on apprend** : « Le poids a disparu ! La caissière a vu passer quelqu'un. »

### Étape 2 — La caissière (4e)

- **Énoncé** : La caissière. Calcule avec x = 3. Abscisse : 2x − 10. Ordonnée : x − 6.
- **Réponse** : aller en **(−4 ; −3)** et inspecter (témoin : La caissière).
- **Indice** : Remplace x par 3 : 2 × 3 − 10, puis 3 − 6.
- **Ce qu'on apprend** : « Un petit animal aux joues gonflées ! Il a filé vers la boulangerie. »

### Étape 3 — Le boulanger (4e)

- **Énoncé** : Le boulanger. Calcule avec x = −2. Abscisse : 3 − x. Ordonnée : x² + 1.
- **Réponse** : aller en **(5 ; 5)** et inspecter (témoin : Le boulanger).
- **Indice** : Soustraire −2, c'est ajouter 2. Et (−2)², c'est 4.
- **Ce qu'on apprend** : « Il m'a chipé un croissant ! Le chat de la poissonnière l'a pris en chasse. »
- **Question** : Un pull coûte 40 €. Son prix augmente de 25 %. Quel est le nouveau prix ? → **50 €** (25 % de 40 €, c'est le quart : 10 €. 40 + 10 = 50 €. (On peut aussi calculer 40 × 1,25.))

### Étape 4 — Le chat de la poissonnière (4e)

- **Énoncé** : Le chat. Calcule avec x = 4. Abscisse : 2x − 6. Ordonnée : 3 − x. Rapporte-le à la poissonnière, en (−5 ; 1).
- **Livraison** : le chat de la poissonnière. Bon animal en **(2 ; −1)** ; leurres en (2 ; 1), (−2 ; −1).
- **Destinataire** : La poissonnière, en (−5 ; 1).
- **Indice** : Remplace x par 4 : 2 × 4 − 6, puis 3 − 4.
- **Ce qu'on apprend** : « Sardine ! Merci. Il miaule vers la réserve… »

### Étape 5 — Le voleur (4e)

- **Énoncé** : Le voleur est dans la réserve. Calcule avec x = −3. Abscisse : 2x. Ordonnée : x² − 3.
- **Réponse** : aller en **(−6 ; 6)** et inspecter (témoin : Le Hamster Promo).
- **Indice** : 2 × (−3), puis (−3)² − 3. Attention : (−3)² est positif.
- **Ce qu'on apprend** : Le Hamster Promo, les joues pleines ! « Mmpf… Che pecherai mes noichettes autrement. Tiens, ton poids. »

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

> Le pied à coulisse du Compas, qui mesurait les plâtres, a disparu ! O est au milieu de l'hôpital.

### Étape 1 — L'infirmière d'accueil (3e)

- **Énoncé** : L'infirmière d'accueil t'attend dans le hall, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : L'infirmière d'accueil).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « Le pied à coulisse a disparu ! Le radiologue a vu passer une ombre. »

### Étape 2 — Le radiologue (3e)

- **Énoncé** : Le radiologue. Abscisse : la moyenne de −6, −4 et −2. Ordonnée : la médiane de −3 ; 0 ; 1 ; 4 ; 9.
- **Réponse** : aller en **(−4 ; 1)** et inspecter (témoin : Le radiologue).
- **Indice** : Moyenne : la somme, divisée par 3. Médiane : le nombre du milieu, une fois rangés.
- **Ce qu'on apprend** : « Un oiseau blanc, qui boitait un peu ! Il est allé vers la pharmacie. »

### Étape 3 — La pharmacienne (3e)

- **Énoncé** : La pharmacienne. Abscisse : l'opposé de l'étendue de 4 ; 6 ; 9. Ordonnée : la médiane de 2 ; 5 ; 11.
- **Réponse** : aller en **(−5 ; 5)** et inspecter (témoin : La pharmacienne).
- **Indice** : Étendue : le plus grand moins le plus petit. Médiane : le nombre du milieu.
- **Ce qu'on apprend** : « Il voulait une attelle ! Puis il est reparti, un chien derrière lui. »
- **Question** : Les notes d'Inès : 8 ; 11 ; 12 ; 13 ; 16. Quelle est sa moyenne ? → **12** (8 + 11 + 12 + 13 + 16 = 60, et 60 ÷ 5 = 12. Ici, la médiane vaut 12 aussi.)

### Étape 4 — Le chien d'assistance (3e)

- **Énoncé** : Le chien. Abscisse : la moyenne de 1 ; 2 ; 9. Ordonnée : la médiane de −5 ; −2 ; 4. Ramène-le en (5 ; 4).
- **Livraison** : le chien d'assistance de la pédiatre. Bon animal en **(4 ; −2)** ; leurres en (2 ; −2), (4 ; −1).
- **Destinataire** : La pédiatre, en (5 ; 4).
- **Indice** : Moyenne : (1 + 2 + 9) ÷ 3. Médiane : le nombre du milieu.
- **Ce qu'on apprend** : « Stétho ! Merci, il m'aide avec les enfants. Il tire vers l'accueil… »

### Étape 5 — Le voleur (3e)

- **Énoncé** : Le voleur. Abscisse : la moyenne de 4 ; 5 ; 9. Ordonnée : l'opposé de l'étendue de 2 ; 5 ; 8.
- **Réponse** : aller en **(6 ; −6)** et inspecter (témoin : Le Héron Médian).
- **Indice** : Moyenne : (4 + 5 + 9) ÷ 3. Étendue : 8 − 2.
- **Ce qu'on apprend** : Le Héron Médian ! « Je mesurais mes pattes. Elles sont égales : c'est moi qui penche. Tiens. »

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

> Le décamètre du Compas, qui a mesuré le bassin, a disparu. Attention : ici, un carreau, c'est 2,5 m !

### Étape 1 — Le maître-nageur (6e)

- **Énoncé** : Le maître-nageur t'attend à l'entrée, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le maître-nageur).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Mon décamètre a disparu ! La monitrice d'aquagym a vu quelqu'un. »

### Étape 2 — La monitrice d'aquagym (6e)

- **Énoncé** : La monitrice est à 2,5 m de l'axe bleu et à 20 m de l'axe rouge. Un carreau, c'est 2,5 m.
- **Réponse** : aller en **(1 ; 8)** et inspecter (témoin : La monitrice d'aquagym).
- **Indice** : 2,5 m, c'est 1 carreau. Pour 20 m : 20 ÷ 2,5.
- **Ce qu'on apprend** : « Une bête à moustaches, qui nageait sur le dos ! Elle est sortie de l'autre côté. »

### Étape 3 — Le plongeur (6e)

- **Énoncé** : Le plongeur. Un carreau, c'est 2,5 m. Abscisse : nombre de carreaux dans 30 m. Ordonnée : nombre de carreaux dans 10 m.
- **Réponse** : aller en **(12 ; 4)** et inspecter (témoin : Le plongeur).
- **Indice** : 30 ÷ 2,5, puis 10 ÷ 2,5. Pense à : 4 × 2,5 = 10.
- **Ce qu'on apprend** : « Elle m'a éclaboussé, puis elle a filé vers le toboggan, un chien derrière elle ! »
- **Question** : Combien de longueurs de 25 m faut-il nager pour parcourir 1 km ? → **40** (1 km = 1 000 m, et 1 000 ÷ 25 = 40 : quatre longueurs font 100 m, donc quarante font 1 000 m.)

### Étape 4 — Le chien de la sauveteuse (6e)

- **Énoncé** : Le chien est à 22,5 m de l'axe bleu et à 27,5 m de l'axe rouge. Ramène-le à la sauveteuse, en (3 ; 12).
- **Livraison** : le chien de la sauveteuse. Bon animal en **(9 ; 11)** ; leurres en (9 ; 12), (11 ; 11).
- **Destinataire** : La sauveteuse, en (3 ; 12).
- **Indice** : Un carreau, c'est 2,5 m : 22,5 ÷ 2,5, puis 27,5 ÷ 2,5.
- **Ce qu'on apprend** : « Palme ! Merci. Il est tout trempé, et il aboie vers le coin… »

### Étape 5 — Le voleur (6e)

- **Énoncé** : Le voleur est à 32,5 m de l'axe bleu, et à 32,5 m de l'axe rouge. Un carreau, c'est 2,5 m.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : La Loutre Décimètre).
- **Indice** : 32,5 ÷ 2,5, pour l'abscisse comme pour l'ordonnée.
- **Ce qu'on apprend** : La Loutre Décimètre, enroulée dans le ruban ! « Tiens, ton décamètre… il est un peu mouillé. »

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

> Le sifflet du Compas, qui donnait le départ des courses, a disparu. O est au milieu du terrain.

### Étape 1 — Le professeur d'EPS (5e)

- **Énoncé** : Le professeur d'EPS t'attend à l'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le professeur d'EPS).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « Mon sifflet a disparu ! La gymnaste a vu quelqu'un bondir. »

### Étape 2 — La gymnaste (5e)

- **Énoncé** : La gymnaste. Abscisse : −3 + (−2). Ordonnée : 7 − 4.
- **Réponse** : aller en **(−5 ; 3)** et inspecter (témoin : La gymnaste).
- **Indice** : Pars de −3 et descends encore de 2.
- **Ce qu'on apprend** : « Une grande bête qui sautait à pieds joints ! Elle est partie vers le mur d'escalade. »

### Étape 3 — Le grimpeur (5e)

- **Énoncé** : Le grimpeur. Abscisse : les deux tiers de 9. Ordonnée : −1 − 1.
- **Réponse** : aller en **(6 ; −2)** et inspecter (témoin : Le grimpeur).
- **Indice** : Un tiers de 9, c'est 3 : prends-en deux. Puis pars de −1 et descends de 1.
- **Ce qu'on apprend** : « Elle a sauté par-dessus mon tapis ! Et le chat du gardien l'a suivie. »
- **Question** : Combien vaut −4 − 3 ? → **−7** (Soustraire 3, c'est ajouter son opposé : −4 + (−3) = −7. On descend encore de 3 sur la droite graduée.)

### Étape 4 — Le chat du gardien (5e)

- **Énoncé** : Le chat. Abscisse : l'opposé de −6, moins 1. Ordonnée : les trois quarts de 8. Rapporte-le en (−6 ; −6).
- **Livraison** : le chat du gardien. Bon animal en **(5 ; 6)** ; leurres en (−5 ; 6), (5 ; −6).
- **Destinataire** : Le gardien, en (−6 ; −6).
- **Indice** : L'opposé de −6, c'est 6. Un quart de 8, c'est 2 : prends-en trois.
- **Ce qu'on apprend** : « Chrono ! Merci. Il fixe le coin des espaliers… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : (−2) − 4. Ordonnée : 3 − (−3).
- **Réponse** : aller en **(−6 ; 6)** et inspecter (témoin : Le Kangourou Relatif).
- **Indice** : Pars de −2 et descends de 4. Et soustraire −3, c'est ajouter 3.
- **Ce qu'on apprend** : Le Kangourou Relatif, le sifflet dans la poche ! « Un bond en avant, un en arrière… Tiens. »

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

> Le compas de la décoratrice a disparu de l'atelier ! O est au milieu de la salle.

### Étape 1 — L'ouvreuse (3e)

- **Énoncé** : L'ouvreuse t'attend dans l'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : L'ouvreuse).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « Le compas de la décoratrice a disparu ! Le régisseur a vu une ombre. »

### Étape 2 — Le régisseur (3e)

- **Énoncé** : Le régisseur. On donne f(x) = 3x − 9. Abscisse : f(1). Ordonnée : f(4).
- **Réponse** : aller en **(−6 ; 3)** et inspecter (témoin : Le régisseur).
- **Indice** : f(1) : remplace x par 1, donc 3 × 1 − 9. Fais pareil avec 4.
- **Ce qu'on apprend** : « Un oiseau qui répétait toutes mes phrases ! Il a traversé la scène. »

### Étape 3 — La costumière (3e)

- **Énoncé** : La costumière. On donne g(x) = x² − 3. Abscisse : g(3). Ordonnée : g(−3).
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : La costumière).
- **Indice** : g(3) = 3² − 3. Et (−3)² est positif : (−3) × (−3).
- **Ce qu'on apprend** : « Il m'a pris une plume de chapeau ! Et un chien a bondi derrière lui. »
- **Question** : Pour la fonction h : x ↦ 2x + 1, quel est l'antécédent de 7 ? → **3** (On cherche x tel que 2x + 1 = 7 : 2x = 6, donc x = 3. (15 est l'image de 7, pas son antécédent.))

### Étape 4 — Le chien du metteur en scène (3e)

- **Énoncé** : Le chien. On donne h(x) = −2x + 1. Abscisse : h(3). Ordonnée : h(−2). Ramène-le au metteur en scène, en (0 ; −2).
- **Livraison** : le chien du metteur en scène. Bon animal en **(−5 ; 5)** ; leurres en (5 ; 5), (−5 ; −3).
- **Destinataire** : Le metteur en scène, en (0 ; −2).
- **Indice** : h(3) = −2 × 3 + 1. Et −2 × (−2) = 4.
- **Ce qu'on apprend** : « Cabot ! Merci. Il grogne vers le fond de la scène… »

### Étape 5 — Le voleur (3e)

- **Énoncé** : Le voleur. On donne k(x) = 2x + 1. Abscisse : l'antécédent de 1. Ordonnée : k(2,5).
- **Réponse** : aller en **(0 ; 6)** et inspecter (témoin : Le Perroquet Image).
- **Indice** : Quel x donne 2x + 1 = 1 ? Pour l'ordonnée : 2 × 2,5 + 1.
- **Ce qu'on apprend** : Le Perroquet Image ! « Image, image ! Coco voulait tracer des ronds. Tiens, ton compas. »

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

> Le verre doseur du Compas a disparu de la cuisine ! Interroge toute l'équipe.

### Étape 1 — La cheffe (5e)

- **Énoncé** : La cheffe t'attend à l'entrée de la salle, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : La cheffe).
- **Indice** : Abscisse 7, ordonnée 2 : juste après la porte.
- **Ce qu'on apprend** : « Mon verre doseur a disparu ! Le serveur a vu passer quelqu'un. »

### Étape 2 — Le serveur (5e)

- **Énoncé** : Le serveur. Abscisse : 1/2 + 5/2. Ordonnée : les 7/4 de 4.
- **Réponse** : aller en **(3 ; 7)** et inspecter (témoin : Le serveur).
- **Indice** : 1 demi et 5 demis, cela fait 6 demis. Un quart de 4, c'est 1 : prends-en sept.
- **Ce qu'on apprend** : « Un animal masqué, qui lavait tout ce qu'il touchait ! Il a filé en cuisine. »

### Étape 3 — Le pâtissier (5e)

- **Énoncé** : Le pâtissier. Abscisse : 7/3 + 17/3. Ordonnée : les 2/5 de 30.
- **Réponse** : aller en **(8 ; 12)** et inspecter (témoin : Le pâtissier).
- **Indice** : 7 tiers et 17 tiers, cela fait 24 tiers. Un cinquième de 30, c'est 6 : prends-en deux.
- **Ce qu'on apprend** : « Il a trempé mes macarons dans l'eau ! Et le chat de la sommelière l'a suivi. »
- **Question** : Combien vaut 1/4 + 1/2 ? → **3/4** (On met au même dénominateur : 1/2 = 2/4, donc 1/4 + 2/4 = 3/4. On n'additionne jamais les dénominateurs !)

### Étape 4 — Le chat de la sommelière (5e)

- **Énoncé** : Le chat. Abscisse : les 3/2 de 4. Ordonnée : 1/3 + 2/3 + 5. Rapporte-le à la sommelière, en (12 ; 4).
- **Livraison** : le chat de la sommelière. Bon animal en **(6 ; 6)** ; leurres en (6 ; 5), (8 ; 6).
- **Destinataire** : La sommelière, en (12 ; 4).
- **Indice** : La moitié de 4, c'est 2 : prends-en trois. Et 1/3 + 2/3, cela fait 1.
- **Ce qu'on apprend** : « Bouchon ! Merci. Il frissonne en regardant la chambre froide… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur est dans la chambre froide. Abscisse : 26/2. Ordonnée : 39/3.
- **Réponse** : aller en **(13 ; 13)** et inspecter (témoin : Le Raton Fraction).
- **Indice** : Une fraction, c'est une division : 26 ÷ 2, puis 39 ÷ 3.
- **Ce qu'on apprend** : Le Raton Fraction, qui grelotte ! « Je v-voulais doser l'eau de mon b-bain. Tiens, ton v-verre. »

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

> Le compas de marine a disparu de la cabine du bateau ! O est au milieu du pont.

### Étape 1 — Le capitaine (4e)

- **Énoncé** : Le capitaine t'attend à l'arrière du bateau, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : Le capitaine).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « Mille sabords ! Mon compas a disparu ! Le maître canonnier a vu une ombre. »

### Étape 2 — Le maître canonnier (4e)

- **Énoncé** : Le maître canonnier. Abscisse : l'opposé de √4. Ordonnée : 2² − 5.
- **Réponse** : aller en **(−2 ; −1)** et inspecter (témoin : Le maître canonnier).
- **Indice** : √4 : quel nombre, multiplié par lui-même, donne 4 ? Et 2², c'est 4.
- **Ce qu'on apprend** : « Une bestiole qui marchait de travers, en claquant des pinces ! Elle a filé vers l'avant. »

### Étape 3 — La vigie (4e)

- **Énoncé** : La vigie. Abscisse : l'hypoténuse d'un triangle rectangle de côtés 6 et 8, divisée par 5. Ordonnée : √9.
- **Réponse** : aller en **(2 ; 3)** et inspecter (témoin : La vigie).
- **Indice** : Hypoténuse au carré : 6² + 8² = 100. Quel nombre a pour carré 100 ? Divise-le par 5.
- **Ce qu'on apprend** : « Elle a pincé la queue du chat du cuisinier, qui a détalé ! »
- **Question** : Un triangle a des côtés de 5 cm, 12 cm et 13 cm. Est-il rectangle ? → **Oui, car 5² + 12² = 13²** (25 + 144 = 169, et 13² = 169 : d'après la réciproque du théorème de Pythagore, le triangle est rectangle.)

### Étape 4 — Le chat du coq (4e)

- **Énoncé** : Le chat. Abscisse : 10⁰. Ordonnée : 2³ − 3. Rapporte-le au coq, le cuisinier du bord, en (−2 ; −4).
- **Livraison** : le chat du coq. Bon animal en **(1 ; 5)** ; leurres en (0 ; 5), (1 ; 3).
- **Destinataire** : Le coq, en (−2 ; −4).
- **Indice** : 10², c'est 100. 10¹, c'est 10. On divise par 10 à chaque fois. Et 2³, c'est 2 × 2 × 2.
- **Ce qu'on apprend** : « Biscuit ! Merci. Il crache vers la pointe du navire… »

### Étape 5 — Le voleur (4e)

- **Énoncé** : Le voleur. Abscisse : 5 − √25. Ordonnée : √36.
- **Réponse** : aller en **(0 ; 6)** et inspecter (témoin : Le Crabe Hypoténuse).
- **Indice** : 5 × 5 = 25, et 6 × 6 = 36.
- **Ce qu'on apprend** : Le Crabe Hypoténuse ! « Clac, clac… Je marche toujours de côté. Tiens, ton compas. »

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

> L'aiguille des profondeurs a disparu du sous-marin ! O est au milieu du poste de commandement.

### Étape 1 — La commandante (5e)

- **Énoncé** : La commandante t'attend au poste de commandement, au point (1 ; −1).
- **Réponse** : aller en **(1 ; −1)** et inspecter (témoin : La commandante).
- **Indice** : Abscisse 1 : un carreau à droite de O. Ordonnée −1 : un carreau en dessous.
- **Ce qu'on apprend** : « Sans l'aiguille, nous naviguons à l'aveugle ! Le sonariste a entendu un drôle de bruit. »

### Étape 2 — Le sonariste (5e)

- **Énoncé** : Le sonariste. Abscisse : (−3) + (−1). Ordonnée : 5 − 7.
- **Réponse** : aller en **(−4 ; −2)** et inspecter (témoin : Le sonariste).
- **Indice** : Pars de −3 et descends de 1. Puis pars de 5 et descends de 7.
- **Ce qu'on apprend** : « Flop, flop, flop : huit bras le long de la coque ! Ça allait vers l'arrière. »

### Étape 3 — La mécanicienne (5e)

- **Énoncé** : La mécanicienne. Abscisse : −2 − (−7). Ordonnée : −3 + 4.
- **Réponse** : aller en **(5 ; 1)** et inspecter (témoin : La mécanicienne).
- **Indice** : Soustraire −7, c'est ajouter 7.
- **Ce qu'on apprend** : « Il a collé une ventouse sur mon tableau ! Et le chat du cuisinier l'a suivi. »
- **Question** : Un plongeur est à −12 m. Il descend encore de 9 m. À quelle profondeur est-il ? → **−21 m** (Descendre de 9 m, c'est ajouter −9 : −12 + (−9) = −21. Il est à 21 m sous la surface.)

### Étape 4 — Le chat du cuisinier (5e)

- **Énoncé** : Le chat. Abscisse : l'opposé de −2, plus 1. Ordonnée : 1 − 3. Rapporte-le au cuisinier, en (−2 ; 1).
- **Livraison** : le chat du cuisinier. Bon animal en **(3 ; −2)** ; leurres en (−3 ; −2), (3 ; 0).
- **Destinataire** : Le cuisinier, en (−2 ; 1).
- **Indice** : L'opposé de −2, c'est 2. Puis pars de 1 et descends de 3.
- **Ce qu'on apprend** : « Sardine ! Merci. Il gronde vers le sas, tout à l'avant… »

### Étape 5 — Le voleur (5e)

- **Énoncé** : Le voleur. Abscisse : −10 + 4. Ordonnée : −5 − (−5).
- **Réponse** : aller en **(−6 ; 0)** et inspecter (témoin : Le Poulpe Négatif).
- **Indice** : Pars de −10 et monte de 4. Et soustraire −5, c'est ajouter 5.
- **Ce qu'on apprend** : Le Poulpe Négatif ! « Blub… Je voulais savoir si zéro existait vraiment. Tiens, ton aiguille. »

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

> Le fil de sonde du Compas, qui mesurait les bassins, a disparu ! O est au milieu du hall.

### Étape 1 — La soigneuse (3e)

- **Énoncé** : La soigneuse t'attend dans le hall, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La soigneuse).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « Le fil a disparu ! Le plongeur a vu quelque chose derrière la vitre. »

### Étape 2 — Le plongeur (3e)

- **Énoncé** : Le plongeur. Abscisse : la solution de 2x + 10 = 0. Ordonnée : la solution de 3x − 6 = 0.
- **Réponse** : aller en **(−5 ; 2)** et inspecter (témoin : Le plongeur).
- **Indice** : 2x = −10 : combien vaut x ? Puis 3x = 6.
- **Ce qu'on apprend** : « Une bête ronde, gonflée, pleine de piquants ! Elle a filé vers les méduses. »

### Étape 3 — La biologiste (3e)

- **Énoncé** : La biologiste. Abscisse : la solution de 4x − 3 = 2x + 9. Ordonnée : la solution de x ÷ 2 = −1.
- **Réponse** : aller en **(6 ; −2)** et inspecter (témoin : La biologiste).
- **Indice** : Enlève 2x des deux côtés : 2x − 3 = 9. Pour l'ordonnée : x est le double de −1.
- **Ce qu'on apprend** : « Il s'est dégonflé d'un coup en me voyant ! Le chien du gardien a aboyé. »
- **Question** : Quelle est la solution de l'équation 5x + 2 = 3x − 8 ? → **x = −5** (On retire 3x de chaque côté : 2x + 2 = −8. On retire 2 : 2x = −10. Donc x = −5.)

### Étape 4 — Le chien du gardien (3e)

- **Énoncé** : Le chien. Abscisse : la solution de 2x − 7 = 5. Ordonnée : celle de 2(x − 1) = 6. Ramène-le en (−6 ; −5).
- **Livraison** : le chien du gardien. Bon animal en **(6 ; 4)** ; leurres en (−6 ; 4), (6 ; −4).
- **Destinataire** : Le gardien, en (−6 ; −5).
- **Indice** : 2x = 12. Pour l'ordonnée, divise par 2 : x − 1 = 3.
- **Ce qu'on apprend** : « Mérou ! Merci. Il regarde dans le tunnel de verre… »

### Étape 5 — Le voleur (3e)

- **Énoncé** : Le voleur. Abscisse : la solution de 7x = 0. Ordonnée : la solution de 3x − 15 = 0.
- **Réponse** : aller en **(0 ; 5)** et inspecter (témoin : Le Poisson-Globe Inconnu).
- **Indice** : Quel nombre, multiplié par 7, donne 0 ? Puis 3x = 15.
- **Ce qu'on apprend** : Le Poisson-Globe Inconnu ! « Pfff… On me demande toujours de trouver x, alors je le cherchais. Tiens. »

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

> La loupe du Compas a disparu du laboratoire ! O est au milieu. Interroge les chercheurs.

### Étape 1 — La directrice du laboratoire (4e)

- **Énoncé** : La directrice t'attend à l'entrée, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La directrice du laboratoire).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « La loupe a disparu ! Le chimiste a vu passer une petite forme blanche. »

### Étape 2 — Le chimiste (4e)

- **Énoncé** : Le chimiste. Abscisse : 10⁻¹ × (−40). Ordonnée : 10² × 0,03.
- **Réponse** : aller en **(−4 ; 3)** et inspecter (témoin : Le chimiste).
- **Indice** : 10⁻¹, c'est un dixième. Et 10², c'est 100.
- **Ce qu'on apprend** : « Une souris en blouse, je te jure ! Elle a trotté vers le laser. »

### Étape 3 — La physicienne (4e)

- **Énoncé** : La physicienne. Abscisse : 5 × 10⁰. Ordonnée : −10³ ÷ 500.
- **Réponse** : aller en **(5 ; −2)** et inspecter (témoin : La physicienne).
- **Indice** : 10⁰, c'est 1. Et 10³, c'est 1 000.
- **Ce qu'on apprend** : « Elle a grimpé sur mon laser ! Un chat l'a prise en chasse. »
- **Question** : Quelle est l'écriture scientifique de 0,0042 ? → **4,2 × 10⁻³** (On déplace la virgule de 3 rangs vers la droite pour obtenir 4,2 (un seul chiffre non nul avant la virgule) : 0,0042 = 4,2 × 10⁻³.)

### Étape 4 — Le chat de la laborantine (4e)

- **Énoncé** : Le chat. Abscisse : 2,5 × 10⁻¹ × 16. Ordonnée : 6 × 10⁻¹ × 10. Rapporte-le en (−5 ; −3).
- **Livraison** : le chat de la laborantine. Bon animal en **(4 ; 6)** ; leurres en (−4 ; 6), (6 ; 4).
- **Destinataire** : La laborantine, en (−5 ; −3).
- **Indice** : 2,5 × 10⁻¹ = 0,25 : c'est un quart. Et 6 × 10⁻¹ = 0,6.
- **Ce qu'on apprend** : « Proton ! Merci. Il renifle une feuille blanche… Elle sent le citron ! »

### Étape 5 — La feuille blanche (4e)

- **Énoncé** : La feuille, en (0 ; 3), est écrite à l'encre invisible ! La lampe qui la fait apparaître est en (3 ; −4).
- **Message codé** (encre invisible, à lire en (0 ; 3), papier en (3 ; −4)) : Abscisse : 3 − 2 × 3 / Ordonnée : −1 + (−3) × (−2) → Abscisse : 3 − 2 × 3 / Ordonnée : −1 + (−3) × (−2)
- **Réponse** : aller en **(−3 ; 5)** et inspecter.
- **Indice** : Dans chaque calcul, la multiplication d'abord. Moins par moins, cela fait plus.
- **Ce qu'on apprend** : −3 et 5 : le point (−3 ; 5) ! Des miettes de fromage… et une dernière ligne apparaît.
- **Question** : Combien vaut 4 − 2 × (−3) ? → **10** (La multiplication d'abord : 2 × (−3) = −6. Puis 4 − (−6) = 4 + 6 = 10.)

### Étape 6 — La dernière ligne (4e)

- **Énoncé** : Abscisse : la valeur de 2x + 7 pour x = −2. Ordonnée : le nombre x tel que 2x + 9 = 3.
- **Réponse** : aller en **(3 ; −3)** et inspecter.
- **Indice** : 2 × (−2) + 7. Pour l'ordonnée : enlève 9 des deux côtés, puis divise par 2.
- **Ce qu'on apprend** : Encore du fromage, et une étiquette grignotée…
- **Question** : Quelle est la solution de l'équation 3x + 5 = −4 ? → **−3** (3x = −4 − 5 = −9, donc x = −9 ÷ 3 = −3. On vérifie : 3 × (−3) + 5 = −4.)

### Étape 7 — Le voleur (4e)

- **Énoncé** : Le voleur. Abscisse : −6 × 10⁰. Ordonnée : 6 × 10⁵ ÷ 10⁵.
- **Réponse** : aller en **(−6 ; 6)** et inspecter (témoin : La Souris Puissance).
- **Indice** : 10⁰, c'est 1. Et 10⁵ ÷ 10⁵, c'est 1 aussi.
- **Ce qu'on apprend** : La Souris Puissance ! « Vue à la loupe, je mesure 10 fois plus. Tiens, ta loupe. »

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

> On raconte qu'un fantôme hante la station… et la goupille du Compas d'Or a disparu !

### Étape 1 — Le chef de station (6e)

- **Énoncé** : Le chef de station t'attend dans le hall, au point (7 ; 2).
- **Réponse** : aller en **(7 ; 2)** et inspecter (témoin : Le chef de station).
- **Indice** : Abscisse 7, ordonnée 2 : tout près de l'entrée.
- **Ce qu'on apprend** : « Un fantôme, dans MA station ! La guichetière l'a entendu. »

### Étape 2 — La guichetière (6e)

- **Énoncé** : La guichetière. Abscisse : nombre de quarts d'heure dans 45 minutes. Ordonnée : nombre de demi-heures dans 1 h 30.
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La guichetière).
- **Indice** : 45 ÷ 15. Puis 1 h 30, c'est 90 minutes : 90 ÷ 30.
- **Ce qu'on apprend** : « Des pas feutrés, puis un miaulement ! Valide ton ticket, et va sur le quai 1. »

### Étape 3 — Le musicien (6e)

- **Énoncé** : L'accordéoniste, quai 1. Abscisse : nombre de minutes de 8 h 52 à 9 h 03. Ordonnée : nombre de secondes dans un dixième de minute.
- **Réponse** : aller en **(11 ; 6)** et inspecter (témoin : L'accordéoniste).
- **Indice** : De 8 h 52 à 9 h, puis de 9 h à 9 h 03. Et 60 ÷ 10. On passe par les portillons.
- **Ce qu'on apprend** : « Le fantôme a pris la passerelle ! Une voyageuse a perdu son chien. »
- **Question** : Une rame passe toutes les 4 minutes. Combien de rames passent en une heure ? → **15** (60 minutes ÷ 4 minutes = 15 rames.)

### Étape 4 — Le chien de la voyageuse (6e)

- **Énoncé** : Le chien de la voyageuse (5 ; 11). Ordonnée : la même. Abscisse : le double. Ramène-le-lui.
- **Livraison** : le chien de la voyageuse. Bon animal en **(10 ; 11)** ; leurres en (10 ; 6), (5 ; 6).
- **Destinataire** : La voyageuse, en (5 ; 11).
- **Indice** : Abscisse : 2 × 5. L'ordonnée reste 11 : il est sur le même quai.
- **Ce qu'on apprend** : « Navigo ! Merci. Il grogne vers le fond du quai… »

### Étape 5 — Le fantôme (6e)

- **Énoncé** : Une rame passe toutes les 5 minutes. Abscisse : nombre de rames en 15 minutes. Ordonnée : nombre de minutes dans 780 secondes.
- **Réponse** : aller en **(3 ; 13)** et inspecter (témoin : Le Chat Tunnel).
- **Indice** : 15 ÷ 5, puis 780 ÷ 60.
- **Ce qu'on apprend** : Le Chat Tunnel, sous un vieux drap ! « Hou hou ? Non ? Bon. Tiens, ta goupille. »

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

> Cette nuit, le rapporteur doré du Compas a disparu de sa vitrine. O est au centre du musée.

### Étape 1 — La gardienne (5e)

- **Énoncé** : La gardienne de nuit t'attend dans le hall, au point (0 ; −5).
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La gardienne de nuit).
- **Indice** : Abscisse 0 : reste sur l'axe bleu, jusqu'à −5.
- **Ce qu'on apprend** : « La vitrine était ouverte ce matin ! Le guide de la galerie a entendu du bruit. »

### Étape 2 — Le guide de la galerie (5e)

- **Énoncé** : Le guide de la galerie. Abscisse : l'opposé de 5. Ordonnée : 1 − 3.
- **Réponse** : aller en **(−5 ; −2)** et inspecter (témoin : Le guide de la galerie).
- **Indice** : L'opposé : le même nombre, de l'autre côté de 0. Puis pars de 1 et descends de 3.
- **Ce qu'on apprend** : « Des pas sur le marbre, puis plus rien. Demande à la conservatrice. »

### Étape 3 — La conservatrice (5e)

- **Énoncé** : La conservatrice est au symétrique de (−5 ; −2) par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(5 ; −2)** et inspecter (témoin : La conservatrice).
- **Indice** : L'ordonnée ne change pas. L'abscisse devient son opposé.
- **Ce qu'on apprend** : « Il y a des poils sur mes engrenages ! Et l'égyptologue a perdu son chat. »
- **Question** : Une maquette est à l'échelle 1/50. Un mur de 4 m y mesure… → **8 cm** (4 m = 400 cm, et 400 ÷ 50 = 8 cm.)

### Étape 4 — Le chat de l'égyptologue (5e)

- **Énoncé** : Le chat est au symétrique de (−5 ; 5) par rapport à O. Rapporte-le à l'égyptologue, en (−5 ; 5).
- **Livraison** : le chat de l'égyptologue. Bon animal en **(5 ; −5)** ; leurres en (5 ; 5), (−5 ; −5).
- **Destinataire** : L'égyptologue, en (−5 ; 5).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés.
- **Ce qu'on apprend** : « Ramsès ! Merci. Il renifle le papyrus : quelqu'un a peint dessus cette nuit ! »

### Étape 5 — Le papyrus (5e)

- **Énoncé** : Sur le papyrus, en (−3 ; 3), il y a deux calculs égyptiens. Le carton qui les traduit est en (2 ; −4).
- **Message codé** (nombres égyptiens, à lire en (−3 ; 3), papier en (2 ; −4)) : Abscisse : [1 anse et 2 bâtons] − [1 anse et 6 bâtons] / Ordonnée : [1 anse et 4 bâtons] − [1 anse et 5 bâtons] → Abscisse : 12 − 16 / Ordonnée : 14 − 15
- **Réponse** : aller en **(−4 ; −1)** et inspecter.
- **Indice** : Un bâton vaut 1, une anse vaut 10. On enlève plus que ce qu'on a : le résultat est négatif.
- **Ce qu'on apprend** : −4 et −1 : le point (−4 ; −1) ! Des traces de pattes mènent à la salle du ciel.
- **Question** : Sur un papyrus : 3 anses et 2 bâtons. Quel nombre est-ce ? → **32** (3 anses valent 30 et 2 bâtons valent 2 : 30 + 2 = 32.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur est dans la salle du ciel. Abscisse : 20 % de 20. Ordonnée : 25 % de 20.
- **Réponse** : aller en **(4 ; 5)** et inspecter (témoin : Le Chat Vernis).
- **Indice** : 20 %, c'est un cinquième. 25 %, c'est un quart.
- **Ce qu'on apprend** : Le Chat Vernis, sous les planètes ! « Je mesurais l'angle entre deux étoiles. Tiens. »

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

> Le Chat Liane a volé le miroir du Compas d'Or ! O est au cœur de la forêt. Suis les sentiers…

### Étape 1 — L'exploratrice (5e)

- **Énoncé** : Suis le sentier. L'exploratrice t'attend au point (−5 ; −4).
- **Réponse** : aller en **(−5 ; −4)** et inspecter (témoin : L'exploratrice).
- **Indice** : Abscisse −5 : à gauche de O. Ordonnée −4 : en dessous de O.
- **Ce qu'on apprend** : « Te voilà ! Le Chat Liane a volé le miroir. Rejoins vite le campement. »

### Étape 2 — Le campement (5e)

- **Énoncé** : Le campement. Abscisse : 0. Ordonnée : −4 + 1.
- **Réponse** : aller en **(0 ; −3)** et inspecter (témoin : Le chef d'expédition).
- **Indice** : Pars de −4 et monte de 1. L'abscisse 0, c'est l'axe bleu.
- **Ce qu'on apprend** : « Le voleur a traversé la rivière au gué, là où l'on passe à pied ! »
- **Question** : Sur notre carte, 1 carreau représente 50 m. Quelle distance représentent 6 carreaux ? → **300 m** (6 × 50 m = 300 m.)

### Étape 3 — Le gué (5e)

- **Énoncé** : Pars du point (0 ; −3). Abscisse : 3 de plus. Ordonnée : 2 de plus.
- **Réponse** : aller en **(3 ; −1)** et inspecter.
- **Indice** : Abscisse : 0 + 3. Ordonnée : −3 + 2.
- **Ce qu'on apprend** : Des empreintes sur les pierres… Sur l'autre rive, le chaman agite les bras !

### Étape 4 — Le chat du chaman (5e)

- **Énoncé** : Le chat est au symétrique de (−3 ; 4) par rapport à O. Rapporte-le au chaman, en (−3 ; 4).
- **Livraison** : le chat du chaman. Bon animal en **(3 ; −4)** ; leurres en (−3 ; −4), (4 ; −3).
- **Destinataire** : Le chaman, en (−3 ; 4).
- **Indice** : Par rapport à O, les deux nombres deviennent leurs opposés. On traverse par le gué ou le pont.
- **Ce qu'on apprend** : « Jaguar ! Merci. Le voleur est passé devant le temple. »

### Étape 5 — Devant le temple (5e)

- **Énoncé** : Il s'est arrêté au milieu du segment qui relie (−1 ; 5) et (7 ; 1).
- **Réponse** : aller en **(3 ; 3)** et inspecter.
- **Indice** : Abscisse du milieu : (−1 + 7) ÷ 2. Ordonnée : (5 + 1) ÷ 2.
- **Ce qu'on apprend** : Une feuille de bananier couverte de griffures : c'est un message !
- **Question** : Combien vaut −1 + 7 ? → **6** (De −1, on avance de 7 : on passe par 0 et on arrive à 6. Puis 6 ÷ 2 = 3, l'abscisse du milieu.)

### Étape 6 — Le voleur (5e)

- **Énoncé** : Le voleur se cache. Abscisse : −2 − 3. Ordonnée : l'opposé de −4.
- **Réponse** : aller en **(−5 ; 4)** et inspecter (témoin : Le Chat Liane).
- **Indice** : Pars de −2 et descends de 3. L'opposé : le même nombre, de l'autre côté de 0.
- **Ce qu'on apprend** : Le Chat Liane ! « Voilà le miroir. » Et regarde : la porte du temple perdu est ouverte !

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

> Au sol, 25 dalles portent chacune un nombre. Le Chat des Ruines a filé avec la clé du Compas : suis sa piste !

### Étape 1 — L'archéologue (6e)

- **Énoncé** : L'archéologue t'attend juste après la porte, au point (6 ; 1).
- **Réponse** : aller en **(6 ; 1)** et inspecter (témoin : L'archéologue).
- **Indice** : Abscisse 6, ordonnée 1 : tout près de l'entrée.
- **Ce qu'on apprend** : « Le chat a sauté de dalle en dalle… Mon assistant, lui, est sur l'une d'elles. »

### Étape 2 — L'assistant (6e)

- **Énoncé** : L'assistant est debout sur la dalle qui porte le résultat de 5 × 5.
- **Réponse** : aller en **(5 ; 3)** et inspecter (témoin : L'assistant).
- **Indice** : 5 × 5 = 25. Cherche la dalle 25.
- **Ce qu'on apprend** : « Le chat a bondi juste en face, de l'autre côté du dallage ! »
- **Question** : La dalle 25 est au point (5 ; 3). Quel nombre porte la dalle du point (7 ; 3) ? → **15** (On garde l'ordonnée 3 et on avance de deux dalles : 25, 32, 15. La dalle (7 ; 3) porte le nombre 15.)

### Étape 3 — À l'autre bout du dallage (5e)

- **Énoncé** : Le chat est au symétrique de la dalle (4 ; 2) par rapport à celle du centre, (6 ; 4).
- **Réponse** : aller en **(8 ; 6)** et inspecter.
- **Indice** : De (4 ; 2) à (6 ; 4) : +2 et +2. Refais le même chemin depuis (6 ; 4).
- **Ce qu'on apprend** : Des traces de pattes mènent vers le sanctuaire…

### Étape 4 — La chatte de la gardienne (6e)

- **Énoncé** : La chatte de la gardienne dort sur la dalle qui porte le triple de 15. Rapporte-la en (6 ; 7).
- **Livraison** : la chatte de la gardienne. Bon animal en **(7 ; 5)** ; leurres en (4 ; 5), (7 ; 2).
- **Destinataire** : La gardienne du temple, en (6 ; 7).
- **Indice** : Le triple de 15, c'est 3 × 15.
- **Ce qu'on apprend** : « Pyramide ! Merci. Elle a vu le voleur gratter la pierre sculptée… »

### Étape 5 — La pierre sculptée (6e)

- **Énoncé** : Sur la pierre, en (9 ; 4), il y a deux calculs mayas. Le carnet qui les traduit est en (4 ; 1).
- **Message codé** (nombres mayas, à lire en (9 ; 4), papier en (4 ; 1)) : Abscisse : [2 barres et 2 points] − [1 barre et 3 points] / Ordonnée : [2 barres et 4 points] ÷ [2 points] → Abscisse : 12 − 8 / Ordonnée : 14 ÷ 2
- **Réponse** : aller en **(4 ; 7)** et inspecter.
- **Indice** : Un point vaut 1, une barre vaut 5. Deux barres et deux points : 5 + 5 + 2.
- **Ce qu'on apprend** : 12 − 8 = 4, et 14 ÷ 2 = 7 : le point (4 ; 7) ! Une griffure toute fraîche…
- **Question** : Chez les Mayas, que vaut un nombre écrit avec 3 barres et 4 points ? → **19** (3 barres valent 3 × 5 = 15, et 4 points valent 4 : 15 + 4 = 19.)

### Étape 6 — Le voleur (6e)

- **Énoncé** : Le voleur se cache. Abscisse : 81 ÷ 9. Ordonnée : 56 ÷ 8.
- **Réponse** : aller en **(9 ; 7)** et inspecter (témoin : Le Chat des Ruines).
- **Indice** : 9 × ? = 81. Puis 8 × ? = 56.
- **Ce qu'on apprend** : Le Chat des Ruines ! « Voilà la clé. » Pour sortir, il reste trois portes : lis la stèle !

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

> Un passage secret ! Six épreuves gardent le Totem des nombres. Va de rune dorée en rune dorée.

### Étape 1 — Le seuil du sanctuaire (6e)

- **Énoncé** : Le vieux gardien t'attend juste devant toi, près de la stèle.
- **Réponse** : aller en **(2 ; 3)** et inspecter (témoin : Le vieux gardien).
- **Indice** : Avance de quelques pas dans la salle d'entrée.
- **Ce qu'on apprend** : « La première épreuve est devant toi. Ne marche que sur les multiples de 3 ! »

### Étape 2 — Le sol piégé (6e)

- **Énoncé** : Traverse la fosse : seules les dalles qui portent un multiple de 3 tiennent. Va jusqu'à la rune dorée.
- **Réponse** : aller en **(12 ; 3)** et inspecter.
- **Indice** : Ajoute les chiffres : 27, c'est 2 + 7 = 9, oui. 25, c'est 2 + 5 = 7, non. Une dalle à la fois !
- **Ce qu'on apprend** : Traversé ! Mais dans le couloir suivant, les murs sont percés de trous…
- **Question** : Lequel de ces nombres est un multiple de 3 ? → **51** (5 + 1 = 6, un multiple de 3 : 51 = 3 × 17.)

### Étape 3 — Le couloir des flèches (6e)

- **Énoncé** : Des flèches barrent le couloir. Passe juste après chaque tir, jusqu'à la rune dorée.
- **Réponse** : aller en **(14 ; 14)** et inspecter.
- **Indice** : Entre deux rangées, tu es à l'abri. Attends que les flèches partent, puis avance.
- **Ce qu'on apprend** : Pas une égratignure ! Mais là-haut, il y a une grosse boule de pierre…
- **Question** : Une rangée tire une salve toutes les 2,6 secondes. Combien de salves tire-t-elle en 26 secondes ? → **10** (26 ÷ 2,6 = 10 : dix salves.)

### Étape 4 — La boule et les engrenages (5e)

- **Énoncé** : Une boule roule derrière toi : cache-toi dans le creux du mur ! Puis tourne la manivelle pour lever la grille.
- **Réponse** : aller en **(4 ; 12)** et inspecter.
- **Indice** : Le creux est au milieu du couloir. Petite roue 8 dents, grande roue 24 : 3 petits tours pour un grand.
- **Ce qu'on apprend** : La grille est levée ! Devant toi, une balance dorée… et une porte de pierre.
- **Question** : Une roue de 10 dents entraîne une roue de 40 dents. Quand la petite fait 8 tours, combien de tours fait la grande ? → **2** (8 tours de 10 dents : 80 dents passent. 80 ÷ 40 = 2 tours de la grande roue.)

### Étape 5 — La balance des idoles (5e)

- **Énoncé** : 3 idoles et 2 kg pèsent autant que 17 kg. Trouve le poids d'une idole pour ouvrir la porte.
- **Réponse** : aller en **(7 ; 9)** et inspecter.
- **Indice** : Enlève 2 kg de chaque côté : 3 idoles pèsent 15 kg. Partage en 3.
- **Ce qu'on apprend** : Une idole pèse 5 kg : la porte est ouverte ! Le coffre du Totem est là.

### Étape 6 — Le coffre du Totem (5e)

- **Énoncé** : Ouvre le coffre : tourne la flèche du cadran jusqu'à la bonne graduation.
- **Réponse** : aller en **(11.6 ; 7.2)** et inspecter (témoin : Le Chat des Ruines).
- **Indice** : Sens direct : la graduation augmente. Sens indirect : elle diminue. 70 − 30 = 40, puis 40 + 80.
- **Ce qu'on apprend** : Le Totem est à toi ! De dépit, le Chat des Ruines lâche la charnière dorée du Compas.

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

> Le Chat Rouage a volé le boulon du Compas, et toute l'usine s'est arrêtée ! Suis-le d'atelier en atelier.

### Étape 1 — La cheffe d'atelier (6e)

- **Énoncé** : La cheffe d'atelier t'attend au point (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La cheffe d'atelier).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu.
- **Ce qu'on apprend** : « Un chat sur ma chaîne ! Il est resté dessus 5 minutes. »

### Étape 2 — Trois pièces par minute (6e)

- **Énoncé** : La chaîne fait 3 pièces par minute. Abscisse : nombre de pièces en 5 minutes. Ordonnée : 3.
- **Réponse** : aller en **(15 ; 3)** et inspecter (témoin : L'ouvrier du convoyeur).
- **Indice** : 3 pièces chaque minute, pendant 5 minutes : 3 × 5.
- **Ce qu'on apprend** : « Il a sauté dans une caisse ! Ici, on range les pièces par 12. »

### Étape 3 — Par boîtes de 12 (6e)

- **Énoncé** : On range 108 pièces par boîtes de 12. Abscisse : le nombre de boîtes. Ordonnée : le même nombre.
- **Réponse** : aller en **(9 ; 9)** et inspecter.
- **Indice** : 12 × 10 = 120 : c'est trop. Essaie 12 × 9.
- **Ce qu'on apprend** : Une caisse pleine de poils ! Et une fiche : « Sur 200 pièces, 3 % ont un défaut. »

### Étape 4 — Trois pour cent (5e)

- **Énoncé** : Sur 200 pièces, 3 % ont un défaut. Abscisse : le nombre de pièces avec un défaut. Ordonnée : le double.
- **Réponse** : aller en **(6 ; 12)** et inspecter (témoin : L'ingénieure du laboratoire).
- **Indice** : 3 % de 100, c'est 3. Et 200, c'est deux fois 100.
- **Ce qu'on apprend** : « Il a renversé mes éprouvettes ! Puis il a filé vers les machines. »
- **Question** : Sur 200 pièces, combien n'ont aucun défaut ? → **194** (6 pièces ont un défaut : 200 − 6 = 194. Cela fait 97 % des pièces.)

### Étape 5 — L'engrenage (5e)

- **Énoncé** : Grande roue : 60 dents. Petite : 20. Les tours de la petite, quand la grande fait 1 tour, puis 5 tours.
- **Réponse** : aller en **(3 ; 15)** et inspecter (témoin : Le mécanicien).
- **Indice** : 60 ÷ 20 : c'est l'abscisse. Pour 5 tours, multiplie par 5 : c'est l'ordonnée.
- **Ce qu'on apprend** : « Il a dévissé le boulon ! Mais écoute : le cuisinier a besoin de toi. »

### Étape 6 — Le chien de la cantine (6e)

- **Énoncé** : Le chien du cuisinier. Abscisse : 150 ÷ 10. Ordonnée : la moitié de 18. Ramène-le en (12 ; 6).
- **Livraison** : le chien du cuisinier. Bon animal en **(15 ; 9)** ; leurres en (9 ; 15), (15 ; 12).
- **Destinataire** : Le cuisinier de la Cantine, en (12 ; 6).
- **Indice** : Combien de fois 10 dans 150 ? Puis 18 ÷ 2.
- **Ce qu'on apprend** : « Écrou ! À la niche ! Merci. Ton saboteur a touché au pupitre de réglage… »

### Étape 7 — Le pupitre de réglage (3e)

- **Énoncé** : On donne f(x) = 3x − 4. Abscisse : l'image de 4. Ordonnée : l'antécédent de 32.
- **Réponse** : aller en **(8 ; 12)** et inspecter.
- **Indice** : Image de 4 : 3 × 4 − 4. Antécédent de 32 : quel x donne 3x − 4 = 32 ?
- **Ce qu'on apprend** : Une étiquette tachée d'huile : « Pense à la cuve et aux horaires de l'usine. »
- **Question** : Pour f(x) = 2x + 5, quel est l'antécédent de 17 ? → **6** (2x + 5 = 17 donne 2x = 12, donc x = 6. (39, c'est l'image de 17.))

### Étape 8 — La cuve et les horaires (6e)

- **Énoncé** : Une cuve de 1 200 L remplit des bidons de 100 L. L'usine tourne de 6 h à 21 h. Les bidons, puis les heures !
- **Réponse** : aller en **(12 ; 15)** et inspecter (témoin : Le Chat Rouage).
- **Indice** : Abscisse : 1 200 ÷ 100. Ordonnée : 21 − 6.
- **Ce qu'on apprend** : Le Chat Rouage, coincé entre deux cuves ! « Tenez, votre boulon. Resserrez-le bien. »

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

> Alerte sur la Station Kepler : le Chat Comète flotte de module en module avec la lentille du Compas !

### Étape 1 — La commandante (6e)

- **Énoncé** : La commandante t'attend près du carrefour (3 ; 3).
- **Réponse** : aller en **(3 ; 3)** et inspecter (témoin : La commandante).
- **Indice** : Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu.
- **Ce qu'on apprend** : « Un passager clandestin ! Il est à bord depuis 9 heures. »

### Étape 2 — Neuf heures en orbite (5e)

- **Énoncé** : La station fait un tour de la Terre en 90 minutes. Abscisse : nombre de tours en 9 heures. Ordonnée : le même nombre.
- **Réponse** : aller en **(6 ; 6)** et inspecter (témoin : Le cosmonaute).
- **Indice** : 9 heures, c'est 9 × 60 = 540 minutes. Combien de fois 90 dans 540 ?
- **Ce qu'on apprend** : « Il a mangé ma purée en tube ! Et il a pris un scaphandre de 90 kg. »

### Étape 3 — Six fois moins lourd (6e)

- **Énoncé** : Sur la Lune, tout pèse 6 fois moins. Abscisse : ce qu'y pèserait un scaphandre de 90 kg. Ordonnée : 6.
- **Réponse** : aller en **(15 ; 6)** et inspecter.
- **Indice** : 6 fois moins : 90 ÷ 6.
- **Ce qu'on apprend** : Des traces de pattes ! Et l'écran affiche : « Décollage à 14 h 57. »

### Étape 4 — Compte à rebours (6e)

- **Énoncé** : Il est 14 h 45. La fusée décolle à 14 h 57. Abscisse : nombre de minutes restantes. Ordonnée : le même nombre.
- **Réponse** : aller en **(12 ; 12)** et inspecter (témoin : L'astronome).
- **Indice** : 57 − 45.
- **Ce qu'on apprend** : « Il a mis des poils sur mon télescope ! Il parlait de salades… »

### Étape 5 — Les plants de la serre (6e)

- **Énoncé** : La serre a 12 plants. Abscisse : un quart sont des salades. Ordonnée : le reste, des tomates.
- **Réponse** : aller en **(3 ; 9)** et inspecter (témoin : La botaniste).
- **Indice** : Salades : 12 ÷ 4. Tomates : 12 moins ce nombre.
- **Ce qu'on apprend** : « Il a croqué une tomate de l'espace ! Mais le laboratoire a besoin de toi. »

### Étape 6 — Le chien-robot (6e)

- **Énoncé** : Le chien-robot. Abscisse : 1,5 × 10. Ordonnée : 120 ÷ 10. Ramène-le près de (12 ; 3).
- **Livraison** : le chien-robot du laboratoire. Bon animal en **(15 ; 12)** ; leurres en (12 ; 15), (15 ; 15).
- **Destinataire** : La scientifique, en (12 ; 3).
- **Indice** : 1,5 × 10, c'est dix fois un et demi. Et combien de fois 10 dans 120 ?
- **Ce qu'on apprend** : « Bip ! À la base, Pixel. Merci. Le chat a tapé quelque chose sur l'ordinateur ! »

### Étape 7 — L'écran de l'ordinateur de bord (5e)

- **Énoncé** : Abscisse : =A1*2+1, avec 8 dans la case A1. Ordonnée : x vaut 7, et l'on enlève 3 fois 2.
- **Réponse** : aller en **(17 ; 1)** et inspecter.
- **Indice** : L'étoile veut dire « multiplié par » : 8 × 2 + 1. Puis 7 − 2 − 2 − 2.
- **Ce qu'on apprend** : Une empreinte sur le clavier, et un mot : « Comptez les modules du couloir. »
- **Question** : La cellule A1 contient 5. Qu'affiche la formule =A1*3-4 ? → **11** (On remplace A1 par 5 : 5 × 3 − 4 = 15 − 4 = 11.)

### Étape 8 — Les modules bout à bout (6e)

- **Énoncé** : Un couloir de 135 m est fait de modules de 15 m. Abscisse : leur nombre. Ordonnée : la longueur d'un module.
- **Réponse** : aller en **(9 ; 15)** et inspecter (témoin : Le Chat Comète).
- **Indice** : Combien de fois 15 dans 135 ? Essaie 15 × 9.
- **Ce qu'on apprend** : Le Chat Comète, sur la Grande Antenne ! « Houston, j'ai un problème. Tenez, votre lentille. »

## 🍄 La forêt enchantée — « La baguette de la fée Ondine »

Identifiant : `foret` • pièce à retrouver : la baguette • 1 carreau = 2 m • origine dans le coin de la clairière

> On a volé la baguette de la fée Ondine ! Dans cette forêt, tout marche avec des machines à nombres.

### Étape 1 — La fée Ondine (4e)

- **Énoncé** : La fée Ondine t'attend près de la mare, vers le point (5 ; 9).
- **Réponse** : aller en **(5 ; 9)** et inspecter (témoin : La fée Ondine).
- **Indice** : Abscisse 5, ordonnée 9 : à droite de la mare aux nénuphars.
- **Ce qu'on apprend** : « Ma baguette a disparu ! Va voir le lutin meunier et sa machine. »

### Étape 2 — Le lutin meunier (3e)

- **Énoncé** : La machine du meunier fait f(x) = 2x + 1. Abscisse : f(3). Ordonnée : f(1).
- **Réponse** : aller en **(7 ; 3)** et inspecter (témoin : Le lutin meunier).
- **Indice** : f(3) : remplace x par 3, donc 2 × 3 + 1. Fais pareil avec 1.
- **Ce qu'on apprend** : « Quelqu'un s'est servi de ma machine cette nuit : il en est sorti 11 ! »
- **Question** : Par f(x) = 2x + 1, quel est l'antécédent de 11 ? → **5** (2x + 1 = 11 donne 2x = 10, donc x = 5. (23, c'est l'image de 11.))

### Étape 3 — Des paillettes dans la mousse (3e)

- **Énoncé** : On donne f(x) = 2x + 1. Abscisse : le nombre qui donne 11. Ordonnée : f(4,5).
- **Réponse** : aller en **(5 ; 10)** et inspecter.
- **Indice** : 2x + 1 = 11 : enlève 1, puis partage en 2. Et 2 × 4,5 + 1.
- **Ce qu'on apprend** : Des paillettes d'or, et un mot : « Lis le grand graphique des fées. — Maître Hibou »

### Étape 4 — Maître Hibou (3e)

- **Énoncé** : Maître Hibou. Regarde le grand graphique. Abscisse : l'image de 2. Ordonnée : l'antécédent de 4.
- **Réponse** : aller en **(10 ; 8)** et inspecter (témoin : Maître Hibou).
- **Indice** : Image de 2 : pars de 2 en bas, et monte jusqu'à la droite. Antécédent de 4 : pars de 4 à gauche.
- **Ce qu'on apprend** : « Hou, hou ! Un farfadet a filé, la baguette sous le bras. La brodeuse l'a vu. »
- **Question** : Sur un graphique, comment lit-on l'image de 2 ? → **On part de 2 sur l'axe horizontal, on rejoint la courbe, on lit la hauteur** (L'image se lit sur l'axe vertical : on part du nombre sur l'axe horizontal. Partir de l'axe vertical, c'est chercher un antécédent.)

### Étape 5 — Le chat de la brodeuse (3e)

- **Énoncé** : Le chat. On donne f(x) = 2x + 1. Abscisse : f(6). Ordonnée : le nombre qui donne 15. Rapporte-le en (8 ; 5).
- **Livraison** : le chat de la brodeuse. Bon animal en **(13 ; 7)** ; leurres en (13 ; 8), (13 ; 5).
- **Destinataire** : La brodeuse, en (8 ; 5).
- **Indice** : 2 × 6 + 1. Puis 2x + 1 = 15 : enlève 1, partage en 2.
- **Ce qu'on apprend** : « Pelote ! Merci. Le farfadet se cache tout au bout de la clairière. »

### Étape 6 — Le voleur (3e)

- **Énoncé** : Abscisse : la solution de 3x − 4 = 2x + 8. Ordonnée : l'image de 6 par k(x) = x² − 30.
- **Réponse** : aller en **(12 ; 6)** et inspecter (témoin : Le Farfadet Filou).
- **Indice** : Enlève 2x des deux côtés : x − 4 = 8. Puis 6² − 30.
- **Ce qu'on apprend** : Le Farfadet Filou ! « Je voulais plus de noisettes… mais elle ne fait que des étincelles. Tiens. »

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

> Une bourrasque a emporté la couronne du roi des vents ! Ici, on calcule avec la machine à vent.

### Étape 1 — Le roi des vents (3e)

- **Énoncé** : Le roi des vents t'attend sur la grande allée, au point (7 ; 4).
- **Réponse** : aller en **(7 ; 4)** et inspecter (témoin : Le roi des vents).
- **Indice** : Abscisse 7, ordonnée 4 : sur l'allée blanche.
- **Ce qu'on apprend** : « Ma couronne s'est envolée ! Va voir la meunière et sa machine à vent. »

### Étape 2 — La meunière (3e)

- **Énoncé** : La machine à vent fait f(x) = 3x − 2. Abscisse : f(2). Ordonnée : f(4).
- **Réponse** : aller en **(4 ; 10)** et inspecter (témoin : La meunière).
- **Indice** : f(2) : remplace x par 2, donc 3 × 2 − 2. Fais pareil avec 4.
- **Ce qu'on apprend** : « J'ai vu tomber une plume de la couronne ! »
- **Question** : Par f(x) = 3x − 2, quel est l'antécédent de 13 ? → **5** (3x − 2 = 13 donne 3x = 15, donc x = 5. (37, c'est l'image de 13.))

### Étape 3 — Une plume sur le pré (3e)

- **Énoncé** : On donne f(x) = 3x − 2. Abscisse : le nombre qui donne 13. Ordonnée : 1,5 × 6.
- **Réponse** : aller en **(5 ; 9)** et inspecter.
- **Indice** : 3x − 2 = 13 : ajoute 2, puis partage en 3. Et 1,5 × 6 : six fois un et demi.
- **Ce qu'on apprend** : Une plume dorée, et un mot : « Lis le graphique du météorologue. — L'astronome »

### Étape 4 — L'astronome (3e)

- **Énoncé** : L'astronome. Regarde le graphique du météorologue. Abscisse : l'image de 12. Ordonnée : l'antécédent de 3.
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : L'astronome).
- **Indice** : Image de 12 : pars de 12 en bas, et monte jusqu'à la droite. Antécédent de 3 : pars de 3 à gauche.
- **Ce qu'on apprend** : « Un voleur a couru sous l'arc-en-ciel ! Le berger l'a croisé. »
- **Question** : g(x) = 0,5x + 2. Que vaut g(0) ? → **2** (g(0) = 0,5 × 0 + 2 = 2 : c'est la hauteur où la droite coupe l'axe vertical.)

### Étape 5 — Le chien du berger (3e)

- **Énoncé** : Le chien. On donne f(x) = 3x − 2. Abscisse : le nombre qui donne 4. Ordonnée : 1,5 × 4. Ramène-le en (12 ; 10).
- **Livraison** : le chien du berger. Bon animal en **(2 ; 6)** ; leurres en (2 ; 8), (3 ; 6).
- **Destinataire** : Le berger des nuages, en (12 ; 10).
- **Indice** : 3x − 2 = 4 : ajoute 2, puis partage en 3. Et quatre fois un et demi.
- **Ce qu'on apprend** : « Cumulus ! Merci. Le voleur s'est caché près de la fontaine. »

### Étape 6 — Le voleur (3e)

- **Énoncé** : Abscisse : la solution de 2(x − 3) = x + 4. Ordonnée : l'image de −1 par k(x) = x² + 6.
- **Réponse** : aller en **(10 ; 7)** et inspecter (témoin : Bourrasque le Filou).
- **Indice** : 2x − 6 = x + 4 : enlève x des deux côtés. Et (−1)², c'est 1.
- **Ce qu'on apprend** : Bourrasque le Filou, la couronne sur le nez ! « Elle est trop grande pour moi. Tiens, la voilà. »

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

> On a volé la recette de la reine Praline ! La machine à bonbons ajoute 3, puis multiplie par 2.

### Étape 1 — La reine Praline (5e)

- **Énoncé** : La reine Praline t'attend sur l'allée de biscuit, au point (7 ; 3).
- **Réponse** : aller en **(7 ; 3)** et inspecter (témoin : La reine Praline).
- **Indice** : Abscisse 7, ordonnée 3 : là où l'allée se sépare.
- **Ce qu'on apprend** : « On a volé la recette de mes pralines ! Va voir le confiseur. »

### Étape 2 — Le confiseur (5e)

- **Énoncé** : La machine du confiseur ajoute 3, puis multiplie par 2. Abscisse : mets 2 dedans. Ordonnée : mets 0 dedans.
- **Réponse** : aller en **(10 ; 6)** et inspecter (témoin : Le confiseur).
- **Indice** : Avec 2 : 2 + 3 = 5, puis 5 × 2. Avec 0 : 0 + 3 = 3, puis 3 × 2.
- **Ce qu'on apprend** : « Le voleur a utilisé ma machine : il en est sorti 16 ! »
- **Question** : La machine ajoute 3, puis multiplie par 2. Il sort 16. Quel nombre avait-on mis ? → **5** (On remonte le programme : 16 ÷ 2 = 8, puis 8 − 3 = 5. Vérification : (5 + 3) × 2 = 16.)

### Étape 3 — Des miettes de praline (5e)

- **Énoncé** : La machine ajoute 3, puis multiplie par 2 : quel nombre donne 16 ? L'ordonnée : les trois quarts de 16.
- **Réponse** : aller en **(5 ; 12)** et inspecter.
- **Indice** : À l'envers : 16 ÷ 2, puis enlève 3. Et un quart de 16, c'est 4 : prends-en trois.
- **Ce qu'on apprend** : Des miettes de praline, et un papier collant : « Lis le graphique des prix. »

### Étape 4 — La marchande de sucettes (5e)

- **Énoncé** : La marchande. Sur le graphique : le prix de 6 sucettes, puis le nombre de sucettes pour 3 écus.
- **Réponse** : aller en **(9 ; 2)** et inspecter (témoin : La marchande de sucettes).
- **Indice** : Pour 6 sucettes : pars de 6 en bas, et monte jusqu'à la droite. Pour 3 écus : pars de 3 à gauche.
- **Ce qu'on apprend** : « Un gourmand masqué est passé, les poches pleines ! Et le pâtissier cherche son chat. »
- **Question** : Pourquoi peut-on dire que le prix est proportionnel au nombre de sucettes ? → **Les points sont alignés avec l'origine du repère** (Une situation de proportionnalité se reconnaît à des points alignés avec l'origine. Une droite qui monte sans passer par l'origine ne suffit pas.)

### Étape 5 — Le chat du pâtissier (5e)

- **Énoncé** : Le chat. Abscisse : 10 % de 20. Ordonnée : 4,5 × 2. Rapporte-le au pâtissier, en (12 ; 8).
- **Livraison** : le chat du pâtissier. Bon animal en **(2 ; 9)** ; leurres en (5 ; 9), (2 ; 5).
- **Destinataire** : Le pâtissier, en (12 ; 8).
- **Indice** : 10 %, c'est un dixième. Et le double de quatre et demi.
- **Ce qu'on apprend** : « Caramel ! Merci. Le gourmand se cache près du lac de chocolat. »

### Étape 6 — Le voleur (5e)

- **Énoncé** : Abscisse : 7 × 8 − 50. Ordonnée : le nombre à mettre dans la machine pour qu'il sorte 26.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : Le Gourmand Masqué).
- **Indice** : 7 × 8 = 56. À l'envers de la machine : 26 ÷ 2, puis enlève 3.
- **Ce qu'on apprend** : Le Gourmand Masqué, du chocolat aux oreilles ! « J'ai raté la recette… Tiens, reprends-la. »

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

> Le trident du roi Triton a disparu ! Sous la mer, on compte avec des nombres négatifs.

### Étape 1 — Le roi Triton (4e)

- **Énoncé** : Le roi Triton t'attend sur l'allée de coquillages, au point (7 ; 4).
- **Réponse** : aller en **(7 ; 4)** et inspecter (témoin : Le roi Triton).
- **Indice** : Abscisse 7, ordonnée 4 : là où l'allée se sépare.
- **Ce qu'on apprend** : « Mon trident a disparu ! Va voir la gardienne et sa machine à bulles. »

### Étape 2 — La gardienne des bulles (4e)

- **Énoncé** : La machine à bulles fait f(x) = −2x + 8. Abscisse : f(−1). Ordonnée : f(1).
- **Réponse** : aller en **(10 ; 6)** et inspecter (témoin : La gardienne des bulles).
- **Indice** : f(−1) : −2 × (−1) + 8. Moins par moins, cela fait plus !
- **Ce qu'on apprend** : « Quelqu'un s'est servi de ma machine cette nuit : il en est sorti zéro bulle ! »
- **Question** : Par f(x) = −2x + 8, quel nombre a pour image 0 ? → **4** (−2x + 8 = 0 donne −2x = −8, donc x = 4. (8, c'est l'image de 0.))

### Étape 3 — Des écailles dans le sable (4e)

- **Énoncé** : On donne f(x) = −2x + 8. Abscisse : le nombre qui donne 0. Ordonnée : f(−2).
- **Réponse** : aller en **(4 ; 12)** et inspecter.
- **Indice** : Il faut que 2x = 8. Et −2 × (−2) + 8.
- **Ce qu'on apprend** : Des écailles brillantes, et un galet gravé : « Lis le graphique des plongeurs. »

### Étape 4 — Le scaphandrier (4e)

- **Énoncé** : Le scaphandrier. Regarde le graphique. Abscisse : l'image de 4. Ordonnée : l'antécédent de 9.
- **Réponse** : aller en **(8 ; 2)** et inspecter (témoin : Le scaphandrier).
- **Indice** : Image de 4 : pars de 4 en bas, et monte jusqu'à la droite. Antécédent de 9 : pars de 9 à gauche.
- **Ce qu'on apprend** : « Une ombre a filé entre les coraux ! Et la dresseuse cherche son poisson-chat. »
- **Question** : Combien vaut −3 × (−3) − 2 ? → **7** (Le produit de deux négatifs est positif : −3 × (−3) = 9. Puis 9 − 2 = 7.)

### Étape 5 — Le poisson-chat de la dresseuse (4e)

- **Énoncé** : Abscisse : la solution de 3x + 2 = 11. Ordonnée : −2 × (−0,5) + 8. Ramène-le à la dresseuse, en (12 ; 7).
- **Livraison** : le poisson-chat de la dresseuse. Bon animal en **(3 ; 9)** ; leurres en (3 ; 7), (5 ; 9).
- **Destinataire** : La dresseuse, en (12 ; 7).
- **Indice** : 3x = 9. Et −2 × (−0,5), cela fait 1.
- **Ce qu'on apprend** : « Moustache ! Merci. L'ombre se cache derrière le graphique. »

### Étape 6 — Le voleur (4e)

- **Énoncé** : Abscisse : l'image de 3 par k(x) = x² − 3. Ordonnée : la solution de 2x − 9 = x + 1.
- **Réponse** : aller en **(6 ; 10)** et inspecter (témoin : La Murène Masquée).
- **Indice** : 3² − 3. Puis enlève x des deux côtés : x − 9 = 1.
- **Ce qu'on apprend** : La Murène Masquée ! « Ve voulais vuste me curer les dents… Tiens, il est trop lourd. »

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

> Le sceptre de la reine a disparu ! La machine à flocons prend la moitié, puis ajoute 1,5.

### Étape 1 — La reine des neiges (6e)

- **Énoncé** : La reine des neiges t'attend sur le sentier, au point (7 ; 3).
- **Réponse** : aller en **(7 ; 3)** et inspecter (témoin : La reine des neiges).
- **Indice** : Abscisse 7, ordonnée 3 : tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Mon sceptre a disparu ! Va voir le pêcheur et la machine à flocons. »

### Étape 2 — Le pêcheur (6e)

- **Énoncé** : La machine du pêcheur prend la moitié, puis ajoute 1,5. Abscisse : mets 7 dedans. Ordonnée : mets 5 dedans.
- **Réponse** : aller en **(5 ; 4)** et inspecter (témoin : Le pêcheur).
- **Indice** : La moitié de 7, c'est 3,5 ; ajoute 1,5. La moitié de 5, c'est 2,5 ; ajoute 1,5.
- **Ce qu'on apprend** : « Quelqu'un s'est servi de ma machine : il en est sorti 2,5 ! »
- **Question** : La machine prend la moitié, puis ajoute 1,5. Il sort 2,5. Quel nombre avait-on mis ? → **2** (On remonte le programme : 2,5 − 1,5 = 1, puis le double de 1 est 2. Vérification : 2 ÷ 2 + 1,5 = 2,5.)

### Étape 3 — Des traces dans la neige (6e)

- **Énoncé** : La machine prend la moitié, puis ajoute 1,5. Abscisse : le nombre qui donne 2,5. Ordonnée : 0,1 × 100.
- **Réponse** : aller en **(2 ; 10)** et inspecter.
- **Indice** : À l'envers : 2,5 − 1,5, puis le double. Et 0,1 × 100 : cent fois un dixième.
- **Ce qu'on apprend** : Des traces de pattes, et un glaçon gravé : « Lis le graphique des températures. »

### Étape 4 — Le gardien du château (6e)

- **Énoncé** : Le gardien est sur la terrasse. Sur le graphique : la température à 5 h, puis la température à 6 h.
- **Réponse** : aller en **(9 ; 9)** et inspecter (témoin : Le gardien du château).
- **Indice** : Pars de 5 en bas, et monte jusqu'à la ligne. Fais pareil avec 6. Puis monte un escalier.
- **Ce qu'on apprend** : « Une ombre blanche a filé en bas ! Et la patineuse a perdu son chien. »
- **Question** : Un point d'abscisse 4 se reflète dans un miroir dressé sur la droite d'abscisse 5. Quelle est l'abscisse du reflet ? → **6** (Le point est à 1 carreau du miroir (5 − 4). Son reflet est à 1 carreau de l'autre côté : 5 + 1 = 6.)

### Étape 5 — Le chien de traîneau (6e)

- **Énoncé** : Le chien. Abscisse : nombre d'heures dans 240 minutes. Ordonnée : 0,7 × 10. Ramène-le en (11 ; 6).
- **Livraison** : le chien de traîneau. Bon animal en **(4 ; 7)** ; leurres en (2 ; 7), (4 ; 9).
- **Destinataire** : La patineuse, en (11 ; 6).
- **Indice** : Une heure, c'est 60 minutes : 240 ÷ 60. Et dix fois 0,7.
- **Ce qu'on apprend** : « Flocon ! Merci. L'ombre se cache derrière le château, sur la terrasse. »

### Étape 6 — Le voleur (6e)

- **Énoncé** : Sur la terrasse. Abscisse : 6,4 + 6,6. Ordonnée : nombre de minutes entre 8 h 55 et 9 h 05.
- **Réponse** : aller en **(13 ; 10)** et inspecter (témoin : Le Yéti Frileux).
- **Indice** : 4 dixièmes et 6 dixièmes font une unité. De 8 h 55 à 9 h, puis de 9 h à 9 h 05.
- **Ce qu'on apprend** : Le Yéti Frileux ! « Je croyais qu'il réchauffait… Je voulais juste une écharpe. Reprends-le ! »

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

> Le robot-chef a perdu sa puce : il ne sait plus compter ! La machine à boulons fait f(x) = 3(x + 2).

### Étape 1 — Le robot-chef (4e)

- **Énoncé** : Le robot-chef t'attend au croisement des deux pistes, au point (7 ; 5).
- **Réponse** : aller en **(7 ; 5)** et inspecter (témoin : Le robot-chef).
- **Indice** : Abscisse 7, ordonnée 5 : là où les pistes se croisent.
- **Ce qu'on apprend** : « Bip… Ma puce a disparu. Je ne sais plus compter ! Va voir l'ingénieure. »

### Étape 2 — L'ingénieure (4e)

- **Énoncé** : L'ingénieure. Abscisse : 10⁴ ÷ 10³. Ordonnée : le nombre x pour lequel 3(x + 2) = 21.
- **Réponse** : aller en **(10 ; 5)** et inspecter (témoin : L'ingénieure).
- **Indice** : 10 000 ÷ 1 000. Puis à l'envers : 21 ÷ 3, et enlève 2.
- **Ce qu'on apprend** : « Le voleur a perdu de l'huile en partant ! »
- **Question** : Quelle expression est égale à 3(x + 2) pour tous les nombres x ? → **3x + 6** (On distribue : 3 × x + 3 × 2 = 3x + 6. Oublier de multiplier le 2 par 3 donne 3x + 2, qui est faux.)

### Étape 3 — Une flaque d'huile (4e)

- **Énoncé** : Une trace d'huile. On donne f(x) = 3(x + 2). Abscisse : f(−1). Ordonnée : f(2).
- **Réponse** : aller en **(3 ; 12)** et inspecter.
- **Indice** : f(−1) : −1 + 2 = 1, puis 3 × 1. f(2) : 2 + 2 = 4, puis 3 × 4.
- **Ce qu'on apprend** : Une flaque d'huile, et un boulon gravé : « Lis le graphique du saut. »

### Étape 4 — Le mécano (3e)

- **Énoncé** : Le mécano. Regarde le graphique du saut. Abscisse : l'image de 2. Ordonnée : l'image de 4.
- **Réponse** : aller en **(2 ; 8)** et inspecter (témoin : Le mécano).
- **Indice** : Pars de 2 en bas, et monte jusqu'à la courbe. Fais pareil avec 4.
- **Ce qu'on apprend** : « Un petit robot a filé avec la puce ! L'opératrice l'a vu sur ses écrans. »
- **Question** : Combien vaut 2³ ? → **8** (2³ = 2 × 2 × 2 = 8. (6, c'est 2 × 3 : l'exposant ne se multiplie pas.))

### Étape 5 — Le robot-chien de l'opératrice (4e)

- **Énoncé** : Le robot-chien. Abscisse : la solution de 4x − 5 = 15. Ordonnée : 2² − 1. Ramène-le en (11 ; 10).
- **Livraison** : le robot-chien de l'opératrice. Bon animal en **(5 ; 3)** ; leurres en (3 ; 5), (5 ; 7).
- **Destinataire** : L'opératrice, en (11 ; 10).
- **Indice** : 4x = 20. Et 2², c'est 2 × 2.
- **Ce qu'on apprend** : « Octet ! Merci. Le voleur se cache derrière l'usine. »

### Étape 6 — Le voleur (3e)

- **Énoncé** : Abscisse : la valeur de x² − 3x − 1 pour x = 5. Ordonnée : 2⁴ − 3.
- **Réponse** : aller en **(9 ; 13)** et inspecter (témoin : Court-Circuit).
- **Indice** : 5² − 3 × 5 − 1. Et 2⁴, c'est 2 × 2 × 2 × 2.
- **Ce qu'on apprend** : Court-Circuit, la puce sur le front ! « Elle ne sert à rien pour danser. Reprends-la. »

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

> L'œuf doré du maiasaura a disparu de son nid ! Ici, on compte en milliers et en millions.

### Étape 1 — L'archéologue (6e)

- **Énoncé** : L'archéologue t'attend au début de la piste, au point (2 ; 2).
- **Réponse** : aller en **(2 ; 2)** et inspecter (témoin : L'archéologue).
- **Indice** : Abscisse 2, ordonnée 2 : tout près de l'entrée.
- **Ce qu'on apprend** : « L'œuf doré a disparu du nid ! Va voir la botaniste. »

### Étape 2 — La botaniste (6e)

- **Énoncé** : La botaniste. Abscisse : le nombre de milliers dans 11 400. Ordonnée : le chiffre des centaines de 23 468.
- **Réponse** : aller en **(11 ; 4)** et inspecter (témoin : La botaniste).
- **Indice** : Un millier, c'est 1 000 : combien de fois dans 11 400 ? Les centaines : le troisième chiffre en partant de la droite.
- **Ce qu'on apprend** : « Le voleur a laissé une grosse empreinte ! »
- **Question** : Dans 11 400, quel est le nombre de milliers ? → **11** (11 400 = 11 milliers + 400. Le chiffre des milliers est 1, mais le nombre de milliers est 11.)

### Étape 3 — Une empreinte à trois doigts (6e)

- **Énoncé** : Sur la carte, 1 cm montre 3 m. Abscisse : longueur sur la carte, en cm, d'un dinosaure de 15 m. Ordonnée : 8 000 ÷ 1 000.
- **Réponse** : aller en **(5 ; 8)** et inspecter.
- **Indice** : Combien de fois 3 dans 15 ? Combien de fois 1 000 dans 8 000 ?
- **Ce qu'on apprend** : Une empreinte à trois doigts, et une écorce gravée : « Lis le graphique de croissance. »

### Étape 4 — Le guide (5e)

- **Énoncé** : Le guide. Sur le graphique : la taille du bébé à 3 mois, puis l'âge où il mesure 10 dm.
- **Réponse** : aller en **(6 ; 5)** et inspecter (témoin : Le guide).
- **Indice** : À 3 mois : pars de 3 en bas, et monte jusqu'à la droite. Pour 10 dm : pars de 10 à gauche.
- **Ce qu'on apprend** : « Une ombre a filé vers la mare, un œuf sous le bras ! »
- **Question** : Combien vaut 800 ÷ 100 ? → **8** (Diviser par 100, c'est faire reculer chaque chiffre de deux rangs : 800 ÷ 100 = 8.)

### Étape 5 — Le bébé tricératops (6e)

- **Énoncé** : Le bébé tricératops. Abscisse : nombre de millions dans 9 000 000. Ordonnée : nombre de centaines dans 500. Ramène-le en (8 ; 11).
- **Livraison** : le bébé tricératops. Bon animal en **(9 ; 5)** ; leurres en (11 ; 7), (3 ; 9).
- **Destinataire** : La chamane, en (8 ; 11).
- **Indice** : Un million s'écrit avec six zéros. Une centaine, c'est 100 : combien de fois dans 500 ?
- **Ce qu'on apprend** : « Tricot ! Merci. L'ombre se cache au bord de la mare. »

### Étape 6 — Le voleur (5e)

- **Énoncé** : Sur la carte, 1 cm montre 2 m. Abscisse : longueur sur la carte, en cm, d'un diplodocus de 26 m. Ordonnée : nombre de dizaines dans 110.
- **Réponse** : aller en **(13 ; 11)** et inspecter (témoin : L'Oviraptor Masqué).
- **Indice** : Combien de fois 2 dans 26 ? Combien de fois 10 dans 110 ?
- **Ce qu'on apprend** : L'Oviraptor Masqué ! « Mon nom veut dire voleur d'œufs… Il est en or, impossible de le couver. Tiens. »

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

## 🚀 Néopolis, 2326 — « Le Cœur d'énergie »

Identifiant : `neopolis` • pièce à retrouver : le Cœur d'énergie • 1 carreau = 100 m • origine au centre, de −16 à 16

> Nous sommes en 2326. Néopolis flotte au-dessus des nuages… mais on lui a volé son Cœur d'énergie ! Sans lui, la cité descend. Vite, détective !

### Étape 1 — La commandante (5e)

- **Énoncé** : La commandante t'attend au point (0 ; −5), devant la Flèche.
- **Réponse** : aller en **(0 ; −5)** et inspecter (témoin : La commandante).
- **Indice** : Abscisse 0 : reste sur l'avenue. Ordonnée −5 : 5 carreaux sous le centre.
- **Ce qu'on apprend** : « Le Cœur a disparu cette nuit ! L'ingénieure a vu passer une ombre. »

### Étape 2 — L'ingénieure (5e)

- **Énoncé** : L'ingénieure. Pars du point (−3 ; 4). Abscisse : 12 de plus. Ordonnée : 9 de moins.
- **Réponse** : aller en **(9 ; −5)** et inspecter (témoin : L'ingénieure).
- **Indice** : −3 + 12 pour l'abscisse. 4 − 9 pour l'ordonnée.
- **Ce qu'on apprend** : « Une ombre a sauté par-dessus la ville ! Le jardinier en chef l'a vue atterrir. »

### Étape 3 — Le jardinier en chef (4e)

- **Énoncé** : Le jardinier en chef est au symétrique de (3 ; −5) par rapport au point (−1 ; 2).
- **Réponse** : aller en **(−5 ; 9)** et inspecter (témoin : Le jardinier en chef).
- **Indice** : Le point (−1 ; 2) est au milieu. De 3 à −1, on recule de 4 : recule encore de 4. Fais pareil avec −5 et 2.
- **Ce qu'on apprend** : « Le voleur avait un plan en miniature. Il a tout agrandi pour ne pas se perdre. »
- **Question** : Quel est le symétrique de (4 ; −7) par rapport à l'origine (0 ; 0) ? → **(−4 ; 7)** (Avec le centre (0 ; 0), les deux coordonnées changent de signe : (4 ; −7) devient (−4 ; 7).)

### Étape 4 — Le plan en miniature (3e)

- **Énoncé** : Sur le plan, une croix en (3 ; −4). On agrandit 3 fois depuis le centre (0 ; 0). Où est la croix ?
- **Réponse** : aller en **(9 ; −12)** et inspecter.
- **Indice** : Agrandir 3 fois depuis (0 ; 0) : multiplie chaque coordonnée par 3, et garde les signes.
- **Ce qu'on apprend** : Un plan froissé ! Au dos : « Rendez-vous un quart de tour plus loin. »

### Étape 5 — Le quart de tour (4e)

- **Énoncé** : Pars de (4 ; −11). Fais un quart de tour autour de (0 ; 0), dans le sens inverse des aiguilles d'une montre.
- **Réponse** : aller en **(11 ; 4)** et inspecter (témoin : L'architecte).
- **Indice** : Le quart de tour envoie (x ; y) en (−y ; x) : on échange les deux nombres, et le premier change de signe.
- **Ce qu'on apprend** : « Le voleur m'a demandé son chemin. Il avait un robot-chat dans les bras. »

### Étape 6 — Le robot-chat (3e)

- **Énoncé** : Le robot-chat. Abscisse : le nombre négatif dont le carré est 36. Ordonnée : −3². Ramène-le en (−9 ; −4).
- **Livraison** : le robot-chat. Bon animal en **(−6 ; −9)** ; leurres en (6 ; −9), (6 ; 9).
- **Destinataire** : La mécanicienne, en (−9 ; −4).
- **Indice** : −3², c'est l'opposé de 3². Le carré d'abord, le signe ensuite.
- **Ce qu'on apprend** : « Zébulon ! Ses yeux ont tout filmé : le voleur est passé à 10 carreaux de la Flèche. »

### Étape 7 — À dix carreaux du centre (4e)

- **Énoncé** : Une trace, à 10 carreaux exactement du centre (0 ; 0). Abscisse : −8. L'ordonnée est positive.
- **Réponse** : aller en **(−8 ; 6)** et inspecter.
- **Indice** : Un triangle rectangle : 8² + ordonnée² = 10². Donc ordonnée² = 100 − 64.
- **Ce qu'on apprend** : De l'huile de réacteur, et un mot : « Je guette sous le rail, côté Ateliers. »

### Étape 8 — Le voleur (3e)

- **Énoncé** : Deux nombres. Leur somme est 4, leur différence est 20. Le plus grand est l'abscisse, l'autre l'ordonnée.
- **Réponse** : aller en **(12 ; −8)** et inspecter (témoin : Éclipse).
- **Indice** : x + y = 4 et x − y = 20. En ajoutant les deux égalités : 2x = 24.
- **Ce qu'on apprend** : Éclipse, le Cœur serré contre lui ! « Il brillait si fort… Je voulais une veilleuse. Je le remets en haut. »

### Manipulations

- 🚄 **L'aérotrain, gare Est** (monter) : Un quart de tour autour du centre envoie (12 ; 0) en (0 ; 12). Où envoie-t-il (5 ; 0) ? Donne son ordonnée. → **5** (L'axe des abscisses tourne et vient sur l'axe des ordonnées : la distance au centre ne change pas.)
- 🚄 **L'aérotrain, gare Nord** (monter) : Encore un quart de tour : (0 ; 12) arrive de l'autre côté du centre, sur l'axe des abscisses. Quelle est son abscisse ? → **-12** (À gauche du centre, les abscisses sont négatives. La distance au centre reste 12.)
- 🚄 **L'aérotrain, gare Ouest** (monter) : Combien de degrés dans un quart de tour ? → **90** (Un tour complet fait 360°. Divise par 4.)
- 🚄 **L'aérotrain, gare Sud** (monter) : Combien de quarts de tour pour revenir au même endroit ? → **4** (Compte les gares : Sud, Est, Nord, Ouest.)
- ✨ **Le propulseur** (sauter) : D'ici, le point (−10 ; −6), on arrive au symétrique par rapport à (0 ; 0). Quelle est son abscisse ? → **10** (Avec le centre (0 ; 0), les deux coordonnées changent de signe.)
- ✨ **Le propulseur** (sauter) : D'ici, le point (10 ; 6), on arrive au symétrique par rapport à (0 ; 0). Quelle est son ordonnée ? → **-6** (Avec le centre (0 ; 0), les deux coordonnées changent de signe.)
- 🗼 **L'ascenseur de la Flèche** (monter) : L'ascenseur monte de 16 m par seconde, pendant 40 s. À quelle hauteur est la terrasse, en mètres ? → **640** (16 × 40 : 16 × 4 = 64, puis fois 10.) : La Flèche mesure 800 m. La terrasse est à 640 m. À quel pourcentage de la hauteur ? → **80** (640 ÷ 800 = 64 ÷ 80 = 0,8.)
- 🔮 **Le projecteur d'hologrammes** (agrandir) : La maquette mesure 7 cm. On l'agrandit 3 fois. Combien de centimètres mesure l'hologramme ? → **21** (Toutes les longueurs sont multipliées par 3.) : Sa façade a une aire de 10 cm². Quelle est l'aire après l'agrandissement 3 fois, en cm² ? → **90** (La longueur est multipliée par 3, la largeur aussi : l'aire est multipliée par 3 × 3.) : Depuis le centre (0 ; 0), on agrandit 3 fois. Le point (2 ; −1) arrive en (6 ; ?). Quelle est son ordonnée ? → **-3** (Les deux coordonnées sont multipliées par 3. Attention au signe.)
- 🚀 **La navette** (lancer) : La navette vole à 2,8 × 10⁴ km/h. Écris ce nombre sans puissance. → **28000** (10⁴ = 10 000. Et 2,8 × 10 000 : la virgule avance de 4 rangs.) : À 28 000 km/h, quelle distance parcourt-elle en 3 h, en kilomètres ? → **84000** (Distance = vitesse × durée : 28 000 × 3.)
- 📡 **La tour de contrôle** (guider) : Un drone est en (2 ; −6 ; 5). Quelle est son altitude, en carreaux ? → **5** (L'altitude est le troisième nombre.) : Il descend de 3 carreaux, et avance de 4 dans le sens des abscisses. Il arrive en (? ; −6 ; 2). Quelle est son abscisse ? → **6** (Descendre ne change que l'altitude. Avancer dans le sens des abscisses : 2 + 4.) : Un drone va de (1 ; 1 ; 0) à (1 ; 1 ; 7). De combien de carreaux a-t-il monté ? → **7** (Seule l'altitude a changé : de 0 à 7.)
- 🤖 **Titan** (programmer) : On choisit 7. Quel est le résultat du programme ? → **14** (7 + 3 = 10, puis 10 × 2 = 20, puis 20 − 6.) : On choisit −4. Quel est le résultat ? → **-8** (−4 + 3 = −1, puis −1 × 2 = −2, puis −2 − 6.) : Le résultat est toujours le nombre de départ multiplié par… combien ? → **2** (2(x + 3) − 6 = 2x + 6 − 6.)
- 🌱 **La ferme verticale** (arroser) : Six étages, 250 salades par étage. Combien de salades ? → **1500** (6 × 250 : 4 × 250 = 1 000, et encore 2 × 250.) : On en récolte 20 % aujourd'hui. Combien ? → **300** (10 % de 1 500, c'est 150. Et 20 %, c'est le double.)
- 🔋 **Les piles à hydrogène** (remplir) : casse-tête (obtenir 5 L avec le réservoir de 8 L et le réservoir de 3 L)
- 💫 **Les anneaux d'énergie** (empiler) : casse-tête (tours de Hanoï à 4 disques, 15 coups au moins)
- 💎 **Les cristaux d'énergie** (ramasser) : 6 objets à ramasser. Six cristaux ! Un cristal éclaire 10⁴ maisons : à eux six, 60 000 maisons.
- 🏃 **Course d'orientation** (Le moniteur à réaction) : trois balises données par des calculs, tirées au hasard à chaque course
- 🐾 **Poursuite** (Turbo le chapardeur) : 3 déplacements annoncés, une balise à poser au point d'arrivée

## 🦋 Le monde miroir — « Le reflet volé »

Identifiant : `miroir` • pièce à retrouver : le reflet du Compas • une glace sur la droite d'abscisse 7 • ton reflet te suit

> Le Compas d'Or n'a plus de reflet ! Ici, tout ce qui est devant le miroir a son double derrière.

### Étape 1 — La Dame de verre (6e)

- **Énoncé** : La Dame de verre t'attend dans l'allée, au point (3 ; 2).
- **Réponse** : aller en **(3 ; 2)** et inspecter (témoin : La Dame de verre).
- **Indice** : Abscisse 3, ordonnée 2 : tout droit depuis l'entrée.
- **Ce qu'on apprend** : « Regarde de l'autre côté : ton reflet fait tout comme toi. Il va t'aider. »

### Étape 2 — Ton reflet (6e)

- **Énoncé** : Place-toi pour que ton reflet soit au point (12 ; 4).
- **Réponse** : aller en **(2 ; 4)** et inspecter.
- **Indice** : De 7 à 12, il y a 5 carreaux. Mets-toi à 5 carreaux du miroir, de ton côté : 7 − 5.
- **Ce qu'on apprend** : Ton reflet ramasse un papier : « Un champignon s'est trompé de place. »

### Étape 3 — Le champignon de trop (6e)

- **Énoncé** : Dans le miroir, un gros champignon n'a pas de vrai champignon en face. Va au point où il manque.
- **Réponse** : aller en **(3 ; 10)** et inspecter.
- **Indice** : Dans le miroir, les champignons sont en (8 ; 5), (13 ; 8) et (11 ; 10). Lequel n'a rien en face, de ton côté ?
- **Ce qu'on apprend** : Des poils roux ! Le voleur a posé un faux reflet pour te tromper.

### Étape 4 — L'horloger (6e)

- **Énoncé** : L'horloger est à 5 carreaux du miroir, du même côté que toi. Ordonnée : 11.
- **Réponse** : aller en **(2 ; 11)** et inspecter (témoin : L'horloger).
- **Indice** : Le miroir est sur la droite d'abscisse 7. Recule de 5 carreaux : 7 − 5.
- **Ce qu'on apprend** : « Un renard est passé. Dans le miroir, mon horloge semblait marquer 9 h. »
- **Question** : Dans le miroir, l'horloge semble marquer 9 h. Quelle heure est-il vraiment ? → **3 h** (Le miroir échange la droite et la gauche : l'aiguille qui semble pointer vers le 9 pointe en réalité vers le 3.)

### Étape 5 — Le chat de la jumelle (6e)

- **Énoncé** : Le reflet du bon chat est en (9 ; 6). Trouve le vrai chat, puis ramène-le en (5 ; 11).
- **Livraison** : le chat de la jumelle. Bon animal en **(5 ; 6)** ; leurres en (2 ; 6), (4 ; 4).
- **Destinataire** : L'autre jumelle, en (5 ; 11).
- **Indice** : Le reflet est à 2 carreaux du miroir. Le vrai chat aussi, de ton côté : 7 − 2.
- **Ce qu'on apprend** : « Merci ! Le renard a passé la porte du miroir. On ne voit plus que son reflet. »

### Étape 6 — De l'autre côté (6e)

- **Énoncé** : Le reflet d'Otto est en (2 ; 9). Lui se cache derrière le miroir : passe par la porte, et trouve-le.
- **Réponse** : aller en **(12 ; 9)** et inspecter (témoin : Otto le Renard).
- **Indice** : La porte est au point (7 ; 7). Le reflet est à 5 carreaux du miroir : Otto aussi, de l'autre côté. 7 + 5.
- **Ce qu'on apprend** : Otto le Renard ! « Mon nom se lit pareil dans les deux sens, même dans un miroir. Tiens, ton reflet ! »

### Manipulations

- ⏰ **L'horloge du jardin** (regarder) : Il est 4 h. Dans le miroir, quelle heure l'horloge semble-t-elle marquer ? → **8** (Le 4 est à droite du 12, à 4 heures. Son reflet est à gauche du 12, à 4 heures aussi : 12 − 4.) : Dans le miroir, une horloge semble marquer 10 h. Quelle heure est-il vraiment ? → **2** (10 h est à gauche du 12, à 2 heures. Dans la réalité, c'est à droite, à 2 heures du 12.)
- 📄 **Les feuilles pliées** (plier) : Combien d'axes de symétrie a un carré ? → **4** (Deux plis passent par les milieux des côtés, deux autres par les coins.) : Et un rectangle qui n'est pas un carré ? → **2** (Les plis qui passent par les coins ne marchent pas : essaie avec une feuille de cahier.) : Et un triangle équilatéral ? → **3** (Un pli par sommet.)
- 🔭 **Le kaléidoscope** (regarder dans) : Les deux miroirs font un angle de 60°. Un tour complet fait 360°. Combien de perles voit-on en tout ? → **6** (Une perle par morceau de 60° : combien de fois 60 dans 360 ?)
- 🎠 **La balançoire** (se balancer sur) : Tu es à 3 m du miroir. À combien de mètres de ton reflet es-tu ? → **6** (3 m jusqu'au miroir, et encore 3 m de l'autre côté.)
- 🎱 **Le billard** (jouer au)
- 🎨 **Le tableau à finir** (compléter)
- 🚪 **La porte du miroir** (ouvrir) : Un point a pour abscisse 4. Quelle est l'abscisse de son reflet ? → **10** (De 4 à 7, il y a 3 carreaux. Le reflet est 3 carreaux plus loin, de l'autre côté : 7 + 3.)
- ⭐ **Les étoiles du miroir** (faire prendre par ton reflet) : 5 objets à ramasser. Ton reflet a pris les cinq étoiles. Pour chacune, tu étais aussi loin du miroir que lui.

## 🗼 La Tour Eiffel — « Le Monte-en-l'air de la Tour Eiffel »

Identifiant : `eiffel` • pièce à retrouver : la pointe du Compas • Paris • 330 m, trois étages • en bas, 1 carreau = 50 m

> La pointe du Compas d'Or a disparu, tout là-haut ! Pour la retrouver, sers-toi des vrais nombres de la Tour.

### Étape 1 — La guide de la Tour (6e)

- **Énoncé** : La guide de la Tour t'attend dans l'allée, au point (5 ; 3).
- **Réponse** : aller en **étage 0, (5 ; 3)** et inspecter (témoin : La guide de la Tour).
- **Indice** : Tu es au pied de la Tour. Abscisse 5, ordonnée 3.
- **Ce qu'on apprend** : « Lis bien la plaque de bronze : tous les nombres de la Tour y sont. Tu en auras besoin ! »

### Étape 2 — À l'échelle (6e)

- **Énoncé** : 1 carreau = 50 m. Abscisse : 250 m plus loin que 6. Ordonnée : nombre de piliers de la Tour.
- **Réponse** : aller en **étage 0, (11 ; 4)** et inspecter.
- **Indice** : 250 m, c'est combien de fois 50 m ? Le nombre de piliers est sur la plaque.
- **Ce qu'on apprend** : Des traces de pas, tout noirs. Elles vont vers l'ascenseur.
- **Question** : La base de la Tour est un carré de 125 m de côté. Quel est son périmètre ? → **500 m** (Un carré a quatre côtés égaux : 4 × 125 = 500. 500 m, c'est dix carreaux.)

### Étape 3 — Le peintre (6e)

- **Énoncé** : Étage : celui à 57 m. Abscisse : nombre d'années entre deux peintures. Ordonnée : minutes de scintillement en 2 h.
- **Réponse** : aller en **étage 1, (7 ; 10)** et inspecter (témoin : Le peintre de la Tour).
- **Indice** : Tout est sur la plaque. La Tour scintille 5 minutes la première heure, et encore 5 minutes la deuxième.
- **Ce qu'on apprend** : « Une ombre a grimpé par l'escalier ! Elle comptait les marches à voix haute. »

### Étape 4 — L'électricienne (6e)

- **Énoncé** : Étage : en haut des 704 marches. Abscisse : nombre de milliers d'ampoules par face. Ordonnée : nombre de peintures en 63 ans.
- **Réponse** : aller en **étage 2, (5 ; 9)** et inspecter (témoin : L'électricienne).
- **Indice** : La Tour a 4 faces, et 20 000 ampoules : 20 milliers partagés en 4. On la repeint tous les 7 ans : combien de fois 7 dans 63 ?
- **Ce qu'on apprend** : « Il a débranché mes ampoules pour passer dans le noir. Et le chien de la touriste l'a suivi ! »
- **Question** : De l'étage 1 (345 marches) à l'étage 2 (704 marches), combien de marches a-t-il montées ? → **359** (704 − 345 = 359. On vérifie : 345 + 359 = 704.)

### Étape 5 — Le chien de la touriste (6e)

- **Énoncé** : Le chien. Étage : 1. Abscisse : nombre de secondes pour monter 16 m en ascenseur. Ordonnée : 60 ÷ 20. Ramène-le en (8 ; 4), étage 2.
- **Livraison** : le chien de la touriste. Bon animal en **étage 1, (8 ; 3)** ; leurres en (3 ; 8), (8 ; 9).
- **Destinataire** : La touriste, en étage 2, (8 ; 4).
- **Indice** : L'ascenseur monte de 2 m chaque seconde : combien de fois 2 dans 16 ? Et combien de fois 20 dans 60 ?
- **Ce qu'on apprend** : « Ficelle ! Merci. Le voleur est monté tout en haut. On ne peut pas aller plus loin. »

### Étape 6 — Au sommet (6e)

- **Énoncé** : Étage : celui à 276 m. Abscisse : minutes de scintillement en 1 h. Ordonnée : le double du nombre de piliers.
- **Réponse** : aller en **étage 3, (5 ; 8)** et inspecter (témoin : Félix le Monte-en-l'air).
- **Indice** : Relis la plaque : l'étage le plus haut, 5 minutes chaque heure, et 4 piliers. Le double de 4, c'est 4 + 4.
- **Ce qu'on apprend** : Félix le Monte-en-l'air ! « D'ici, je voulais juste piquer une étoile… Tiens, reprends ta pointe. »

### Manipulations — étage 0 (le Champ-de-Mars)

- 📜 **La plaque** (lire)
- 🎠 **Le carrousel** (monter sur) : Combien de tours fait-il en 2 minutes ? → **6** (2 minutes, c'est 120 secondes. Combien de fois 20 ?)
- ⛵ **Le bateau de la Seine** (embarquer sur) : Quelle distance parcourt-il en 30 minutes, en kilomètres ? → **6** (30 minutes, c'est une demi-heure : la moitié de 12.)
- 📏 **Le bâton et son ombre** (mesurer) : L'ombre du bâton mesure 3 m. Combien de mètres mesure l'ombre de la Tour, haute de 330 m ? → **495** (L'ombre vaut une fois et demie la hauteur. 330, plus la moitié de 330.)
- 🥞 **Les crêpes** (acheter) : Tu achètes 3 crêpes avec un billet de 20 €. Combien te rend-il ? → **8** (3 crêpes coûtent 12 €. Puis 20 − 12.)

### Manipulations — étage 1 (le plancher de verre)

- 📜 **La plaque** (lire)
- 👟 **Le plancher de verre** (sauter sur) : Combien de mètres séparent l'étage 1 de l'étage 2 ? → **58** (115 − 57. De 57 à 60, puis de 60 à 115.)
- 👣 **L'escalier** (compter) : Combien de marches de l'étage 1 à l'étage 2 ? → **359** (704 − 345. De 345 à 400, puis de 400 à 704.)
- 🎨 **Les pots de peinture** (ouvrir) : Combien de tonnes de peinture en 35 ans ? → **300** (En 35 ans, on la repeint 5 fois. 5 × 60.)
- 🔩 **Les rivets dorés** (ramasser) : 5 objets à ramasser. Cinq rivets ! La Tour en a 2 500 000 : il en reste 2 499 995.

### Manipulations — étage 2 (la grande terrasse)

- 📜 **La plaque** (lire)
- 🔭 **La longue-vue** (regarder dans) : Un bateau est à 800 m. À combien de mètres semble-t-il ? → **80** (10 fois plus près : 800 ÷ 10.)
- 💡 **Les ampoules** (allumer) : Combien d'ampoules sur chaque face ? → **5000** (20 000 partagé en 4.) : Combien de minutes de scintillement en 3 heures ? → **15** (3 fois 5 minutes.)
- ⏱️ **La roue de l'ascenseur** (chronométrer) : De l'étage 1 à l'étage 2, il y a 58 m. En combien de secondes les monte-t-il ? → **29** (Combien de fois 2 m dans 58 m ?)

### Manipulations — étage 3 (le sommet)

- 📜 **La plaque** (lire)
- 📡 **L'antenne** (allumer) : À combien de mètres au-dessus de toi est la pointe ? → **54** (330 − 276. De 276 à 300, puis de 300 à 330.)
- ✒️ **Le bureau de Gustave Eiffel** (visiter) : En quelle année fêtera-t-elle ses 150 ans ? → **2039** (1889 + 150. Ajoute 100, puis 50.)
- 📅 **Le calendrier du chantier** (lire) : 2 ans et 2 mois, combien de mois cela fait-il ? → **26** (Un an, c'est 12 mois. 12 × 2, plus 2.)

## 🗽 New York — « Le voleur au bretzel »

Identifiant : `newyork` • pièce à retrouver : le ressort du Compas • Manhattan • 1 carreau = 2 rues, 150 m environ

> Le ressort du Compas d'Or a traversé l'océan ! À New York, les rues forment un immense quadrillage.

### Étape 1 — La capitaine du ferry (6e)

- **Énoncé** : La capitaine du ferry t'attend sur le quai, au point (6 ; 4).
- **Réponse** : aller en **(6 ; 4)** et inspecter (témoin : La capitaine du ferry).
- **Indice** : Abscisse 6, ordonnée 4 : au bord de l'eau, juste au-dessus du ferry.
- **Ce qu'on apprend** : « Un passager louche est allé sur l'île. Lis la plaque du quai : elle te servira. Puis appelle mon ferry ! »

### Étape 2 — L'île de la Liberté (6e)

- **Énoncé** : Prends le ferry. Abscisse : hauteur du socle moins hauteur de la statue seule. Ordonnée : la largeur de la tablette, arrondie au mètre.
- **Réponse** : aller en **(1 ; 4)** et inspecter.
- **Indice** : Lis les deux hauteurs sur la plaque, et soustrais. Pour arrondir 4,14 m : est-ce plus près de 4 m ou de 5 m ?
- **Ce qu'on apprend** : Des miettes de bretzel, encore tièdes. Le voleur a goûté ici, puis il est retourné en ville.
- **Question** : La couronne a 25 fenêtres. Cinq visiteurs regardent par chaque fenêtre. Combien de visiteurs en tout ? → **125** (25 × 5 = 125.)

### Étape 3 — Une adresse (6e)

- **Énoncé** : Va au coin de la 5e Avenue et de la 34e Rue.
- **Réponse** : aller en **(13 ; 1)** et inspecter (témoin : Le liftier de l'Empire State Building).
- **Indice** : Cherche les deux noms sur les chaussées : l'avenue monte, la rue traverse. Elles se croisent au pied de la plus haute tour.
- **Ce qu'on apprend** : « Il a voulu cacher le ressort tout en haut. Mais la foudre est tombée sur l'antenne, et il s'est sauvé ! »
- **Question** : La tour mesure 381 m, et 443 m avec l'antenne. Combien mesure l'antenne ? → **62 m** (443 − 381 = 62. On vérifie : 381 + 62 = 443.)

### Étape 4 — Times Square (6e)

- **Énoncé** : Va sur la 7e Avenue, 8 rues plus haut que la 34e Rue. 1 carreau = 2 rues.
- **Réponse** : aller en **(9 ; 5)** et inspecter (témoin : La chanteuse de Broadway).
- **Indice** : Trouve d'abord le coin de la 7e Avenue et de la 34e Rue. Puis monte : 8 rues, à 2 rues par carreau, combien de carreaux ?
- **Ce qu'on apprend** : « Il m'a demandé une pomme pour aller avec son bretzel ! Il a aussi fait peur au chien d'un taxi. »

### Étape 5 — Le chien du taxi (6e)

- **Énoncé** : Le chien. Abscisse : nombre de rayons de la couronne. Ordonnée : 73 ascenseurs, dont 62 occupés : nombre de libres. Ramène-le en (13 ; 9).
- **Livraison** : le chien du taxi. Bon animal en **(7 ; 11)** ; leurres en (11 ; 7), (7 ; 7).
- **Destinataire** : Le chauffeur de taxi, en (13 ; 9).
- **Indice** : Les rayons de la couronne sont sur la plaque. Pour les ascenseurs libres : 73 − 62.
- **Ce qu'on apprend** : « Dollar ! Merci. Ton voleur est parti vers les arbres, avec un sac plein de bretzels. »

### Étape 6 — Dans Central Park (6e)

- **Énoncé** : 1 carreau = 150 m. Abscisse : 1 500 m. Ordonnée : 2 100 m.
- **Réponse** : aller en **(10 ; 14)** et inspecter (témoin : Tony Bretzel).
- **Indice** : Combien de fois 150 dans 1 500 ? Et dans 2 100 ? 150 × 10 = 1 500, et 150 × 4 = 600.
- **Ce qu'on apprend** : Tony Bretzel ! « Avec ce ressort, mes bretzels auraient sauté tout seuls… Bon, tiens. »

### Manipulations

- 📜 **La plaque** (lire)
- ⛴️ **Le ferry** (appeler) : Combien de ferries en 2 heures ? → **6** (2 heures, c'est 120 minutes. Combien de fois 20 ?)
- 👑 **L'escalier de la couronne** (monter) : Tu as déjà monté 200 marches. Combien en reste-t-il ? → **177** (377 − 200.)
- 🔥 **La flamme** (éclairer) : La statue seule mesure 46 m. Combien mesure son socle, en mètres ? → **47** (93 m en tout : 93 − 46.)
- 📺 **Les écrans géants** (allumer) : Combien de minutes dure-t-il ? → **150** (2 heures, c'est 120 minutes. Ajoute 30.)
- 💦 **La nacelle du laveur de vitres** (monter dans) : En combien de minutes arrive-t-elle tout en haut ? → **17** (Combien de fois 6 dans 102 ? 6 × 10 = 60, il reste 42.)
- ⚡ **Le paratonnerre** (attendre l'orage près de) : Combien de fois en 4 ans, en moyenne ? → **100** (4 × 25, comme quatre pièces de 25 centimes.)
- 🚕 **Le taxi jaune** (prendre) : Combien de dollars pour 5 kilomètres ? → **13** (5 kilomètres à 2 dollars, puis ajoute les 3 dollars du départ.)
- 🥨 **Les bretzels** (acheter) : Combien de bretzels peux-tu acheter avec 30 dollars ? → **7** (7 × 4 = 28, et 8 × 4 = 32 : c'est trop.)
- 🎹 **Le piano géant** (sauter sur) : Tu sautes 3 fois sur chacune de ses touches. Combien de sauts en tout ? → **39** (8 + 5 touches, puis fois 3.)
- ⛸️ **La patinoire** (patiner sur) : Quel est son périmètre, en mètres ? → **110** (Longueur + largeur, puis le double : 37 + 18 = 55.)
- 🚇 **La bouche de métro** (écouter) : Combien de rames en une heure ? → **10** (60 minutes : combien de fois 6 ?)
- 🕐 **L'horloge de la gare** (régler sa montre sur) : Il est 20 h à Paris. Quelle heure est-il à New York ? → **14** (6 heures de moins : 20 − 6.) : Il est 9 h à New York. Quelle heure est-il à Paris ? → **15** (Cette fois, 6 heures de plus.)
- 🚁 **L'hélicoptère** (s'envoler dans) : Combien de kilomètres parcourt-il en une minute ? → **3** (Une heure, c'est 60 minutes. Combien de fois 60 dans 180 ?)
- 🛶 **La barque de Central Park** (ramer dans) : Combien de mètres mesure son plus grand côté ? → **4000** (Un kilomètre, c'est 1 000 mètres.)
- 🍎 **Les grosses pommes** (ramasser) : 5 objets à ramasser. Cinq pommes ! « La Grosse Pomme », c'est le surnom de New York.

## 🐪 La pyramide de Khéops — « La malédiction de Chatânkhamon »

Identifiant : `kheops` • pièce à retrouver : la charnière du Compas • Égypte • origine au milieu • sur le plateau, 1 carreau = 40 m

> Un voleur a caché la charnière du Compas d'Or dans la plus grande pyramide d'Égypte. Entre si tu l'oses !

### Étape 1 — La chef des fouilles (5e)

- **Énoncé** : La chef des fouilles t'attend au point (3 ; −5).
- **Réponse** : aller en **étage 0, (3 ; −5)** et inspecter (témoin : La chef des fouilles).
- **Indice** : L'origine est au milieu. Ordonnée négative : c'est de ton côté, loin de la pyramide.
- **Ce qu'on apprend** : « Quelqu'un est entré cette nuit. Lis la plaque : les Égyptiens mesuraient en coudées, en paumes et en doigts. »

### Étape 2 — Au pied de la pyramide (5e)

- **Énoncé** : Abscisse : l'opposé de 5. Ordonnée : nombre de doigts dans une paume.
- **Réponse** : aller en **étage 0, (−5 ; 4)** et inspecter.
- **Indice** : L'opposé de 5 est aussi loin de 0, mais de l'autre côté. Les doigts sont sur la plaque.
- **Ce qu'on apprend** : Une empreinte de chat, énorme ! Et un fil de lin, comme sur les momies.
- **Question** : La base est un carré de 440 coudées de côté. Quel est son périmètre ? → **1 760 coudées** (Quatre côtés égaux : 4 × 440 = 1 760.)

### Étape 3 — Les nombres gravés (6e)

- **Énoncé** : Étage : celui de la Reine. Abscisse et ordonnée : lis-les sur le mur gravé.
- **Réponse** : aller en **étage 1, (4 ; 5)** et inspecter (témoin : Le scribe).
- **Indice** : Un bâton vaut 1, une anse vaut 10. En rouge : 10 − 6. En bleu : 20 ÷ 4.
- **Ce qu'on apprend** : « Tu lis comme un vrai scribe ! Le voleur portait des bandelettes. Il est descendu, tout en bas. »

### Étape 4 — Sous la terre (5e)

- **Énoncé** : Étage : celui qui est sous la terre. Abscisse : 3 − 7. Ordonnée : nombre de coudées dans 28 doigts.
- **Réponse** : aller en **étage −1, (−4 ; 1)** et inspecter (témoin : Le porteur de torche).
- **Indice** : De 3, descends de 7 : tu passes sous zéro. Une coudée, c'est 7 paumes de 4 doigts.
- **Ce qu'on apprend** : « Il a eu peur du noir, il est vite remonté ! Et son chat s'est sauvé dehors, au soleil. »
- **Question** : Tu es à l'étage −1. La chambre du Roi est à l'étage 2. De combien d'étages faut-il monter ? → **3** (De −1 à 0, un étage ; de 0 à 2, deux étages. 2 − (−1) = 3.)

### Étape 5 — Le chat sacré (5e)

- **Énoncé** : Le chat. Étage : 0. Abscisse : −3 + 7. Ordonnée : 3 − 5. Ramène-le en (−1 ; −1), étage 1.
- **Livraison** : le chat sacré. Bon animal en **étage 0, (4 ; −2)** ; leurres en (−4 ; 2), (−4 ; −2).
- **Destinataire** : La gardienne des chats, en étage 1, (−1 ; −1).
- **Indice** : De −3, monte de 7. De 3, descends de 5. Le premier nombre est positif, le deuxième est négatif.
- **Ce qu'on apprend** : « Mon beau Râ ! Merci. Ton voleur se prend pour un pharaon : il s'est installé dans la chambre du Roi. »

### Étape 6 — La chambre du Roi (5e)

- **Énoncé** : Étage : celui du Roi. 1 carreau = 2 coudées. Abscisse : 8 coudées à gauche de zéro. Ordonnée : 2 coudées au-dessus de zéro.
- **Réponse** : aller en **étage 2, (−4 ; 1)** et inspecter (témoin : Chatânkhamon).
- **Indice** : 8 coudées, c'est 4 carreaux. À gauche de zéro, l'abscisse est négative.
- **Ce qu'on apprend** : Chatânkhamon ! « Je voulais juste un sarcophage à ma taille… Tiens, ta charnière. Miaou. »

### Manipulations — étage −1 (la chambre souterraine)

- 📜 **La plaque** (lire)
- 🕳️ **Le puits sans eau** (jeter une pierre dans) : La chambre du Roi est à 43 m au-dessus du sol. Combien de mètres séparent les deux chambres ? → **73** (30 m pour remonter jusqu'au sol, puis encore 43 m.)
- 🖌️ **Le carré de fouille** (brosser) : Combien de jours pour tout le carré ? → **25** (L'aire du carré : 5 × 5.)
- 🔥 **La lampe à huile** (allumer) : Combien de mesures pour éclairer une journée entière, 24 heures ? → **4** (Combien de fois 6 dans 24 ?)

### Manipulations — étage 0 (le plateau de Gizeh)

- 📜 **La plaque** (lire)
- 🦁 **La devinette du Sphinx** (écouter) : « Additionne ces pattes : combien en tout ? » → **9** (4 le matin, 2 à midi, 3 le soir.)
- 🐪 **Le dromadaire** (monter sur) : Combien de litres par minute ? → **10** (100 partagé en 10.)
- 💪 **Le traîneau de pierre** (tirer) : Combien de blocs comme celui-ci pour faire 10 tonnes ? → **4** (Deux blocs font 5 tonnes. Et 10 tonnes, c'est deux fois 5.)
- 📏 **Le bâton de Thalès** (mesurer) : À cet instant, l'ombre de la pyramide, mesurée depuis son centre, fait 147 m. Combien de mètres mesure la pyramide ? → **147** (L'ombre a la même longueur que l'objet.)
- 🛶 **La barque du pharaon** (examiner) : Elle a 10 rames, autant de chaque côté. Combien par côté ? → **5** (10 partagé en 2.)
- 💧 **L'oasis** (puiser à) : Combien de litres dans 4 gourdes ? → **3** (4 × 750 = 3 000 millilitres. Un litre, c'est 1 000 millilitres.)

### Manipulations — étage 1 (la chambre de la Reine)

- 📜 **La plaque** (lire)
- 📜 **Le mur gravé** (lire)
- ✒️ **Le papyrus du scribe** (déchiffrer) : Combien de pains a-t-il comptés ? → **234** (Une corde vaut 100, une anse vaut 10, un bâton vaut 1.) : Combien de dessins faut-il pour écrire 53 ? → **8** (5 anses et 3 bâtons.)
- 🐱 **La statue de Bastet** (caresser) : Combien de souris en une semaine ? → **42** (Une semaine, c'est 7 nuits : 7 × 6.)
- ⚖️ **La balance** (peser avec) : Combien de kilogrammes pèse un lingot ? → **4** (12 partagé en 3.)
- 🐞 **Les scarabées bleus** (ramasser) : 5 objets à ramasser. Cinq scarabées bleus ! Pour les Égyptiens, ils portaient bonheur.

### Manipulations — étage 2 (la chambre du Roi)

- 📜 **La plaque** (lire)
- ⚰️ **Le sarcophage** (ouvrir) : Arrondis sa longueur au mètre : combien de mètres ? → **2** (2,28 est entre 2 et 3. Duquel est-il le plus près ?)
- ✨ **Le miroir de bronze** (tourner) : Le rayon arrive à 35° de la perpendiculaire au miroir. Avec quel angle repart-il, en degrés ? → **35** (L'angle de départ est égal à l'angle d'arrivée, comme au billard.)
- 💰 **Le coffre du pharaon** (ouvrir) : Combien de pièces pour chacun ? → **15** (La moitié de 60, puis encore la moitié.)
- 🎲 **Le jeu de senet** (jouer au) : Ton pion est sur la case 17. Combien de cases lui reste-t-il pour arriver à la dernière ? → **13** (3 × 10 = 30 cases. Puis 30 − 17.)

## 🚂 Le train de nuit — « Le voleur du train de nuit »

Identifiant : `traindenuit` • pièce à retrouver : la vis du Compas • une droite graduée qui roule • origine au milieu du wagon-restaurant

> La vis du Compas d'Or voyageait dans le coffre du train de nuit. Elle a disparu, et le train ne s'arrête pas : le voleur est à bord !

### Étape 1 — Le contrôleur (5e)

- **Énoncé** : Le contrôleur t'attend au point (−4 ; 0).
- **Réponse** : aller en **(−4 ; 0)** et inspecter (témoin : Le contrôleur).
- **Indice** : L'origine est au milieu du restaurant. −4, c'est 4 carreaux vers l'arrière du train.
- **Ce qu'on apprend** : « Le coffre est vide ! Un passager n'a pas dormi dans sa couchette. Va voir. »

### Étape 2 — Le lit vide (5e)

- **Énoncé** : Tu es à l'abscisse −4. Recule encore de 2. Ordonnée : 1.
- **Réponse** : aller en **(−6 ; 1)** et inspecter.
- **Indice** : Reculer, c'est aller vers l'arrière du train : tu t'éloignes encore de zéro.
- **Ce qu'on apprend** : Le lit est froid. Sous l'oreiller, un mot : « Rendez-vous au piano, à minuit. »
- **Question** : Range ces abscisses de la plus petite à la plus grande : −6 ; 2 ; −4. → **−6 ; −4 ; 2** (De l'arrière vers l'avant du train : −6, puis −4, puis 2.)

### Étape 3 — La pianiste (5e)

- **Énoncé** : La pianiste est exactement au milieu, entre les abscisses 3 et 6. Ordonnée : 0.
- **Réponse** : aller en **(4.5 ; 0)** et inspecter (témoin : La pianiste).
- **Indice** : De 3 à 6, il y a 3 carreaux. Avance de la moitié de 3.
- **Ce qu'on apprend** : « Il m'a demandé une musique qui va vite. Il regardait tout le temps l'heure du prochain arrêt. »

### Étape 4 — Les horaires (6e)

- **Énoncé** : Lis le tableau des horaires. Abscisse : nombre de minutes d'arrêt à Mont-Gradin. Ordonnée : 0.
- **Réponse** : aller en **(10 ; 0)** et inspecter.
- **Indice** : Il arrive à 23 h 55 et repart à 0 h 05. Compte jusqu'à minuit, puis après minuit.
- **Ce qu'on apprend** : Des traces d'huile de moteur. Drôle d'idée, dans un train à vapeur… Il prépare sa fuite !
- **Question** : Le train part de Géomé-Ville à 21 h 10 et arrive à Pont-Courbe à 22 h 40. Combien de temps roule-t-il ? → **1 h 30** (De 21 h 10 à 22 h 10, une heure. Puis 30 minutes jusqu'à 22 h 40.)

### Étape 5 — Le lapin du magicien (5e)

- **Énoncé** : Le lapin. Abscisse : l'opposé de 12. Ordonnée : 0. Ramène-le en (2 ; 0).
- **Livraison** : le lapin du magicien. Bon animal en **(−12 ; 0)** ; leurres en (−8 ; 0), (8 ; 0).
- **Destinataire** : Le magicien, en (2 ; 0).
- **Indice** : L'opposé de 12 est aussi loin de zéro que 12, mais vers l'arrière du train.
- **Ce qu'on apprend** : « Abracadabra, merci ! Ton voleur s'est caché derrière les malles, au bout du train. »

### Étape 6 — Au bout du train (5e)

- **Énoncé** : Abscisse : −5 − 9. Ordonnée : 0.
- **Réponse** : aller en **(−14 ; 0)** et inspecter (témoin : Zip l'Éclair).
- **Indice** : Pars de −5 et recule de 9 : tu t'éloignes encore de zéro.
- **Ce qu'on apprend** : Zip l'Éclair ! « Tu ne m'auras pas ! » Il saute du train… droit dans son kart !

### Manipulations

- ✉️ **Le tri du courrier** (trier) : Il y a 5 lettres dans chacune des 24 cases. Combien de lettres en tout ? → **120** (24 × 5 : la moitié de 24 × 10.)
- 🔒 **Le coffre-fort** (ouvrir) : Quel est le code ? → **26** (De −15 à 0, il y a 15 carreaux. De 0 à 11, il y en a 11.)
- 🛏️ **La couchette du haut** (grimper sur) : Tu te réveilles à 6 h 30. Combien d'heures as-tu dormi ? → **8** (De 22 h 30 à minuit : une heure et demie. Puis encore 6 heures et demie.)
- 💡 **La veilleuse** (allumer) : Combien de voyageurs peuvent dormir dans ce wagon ? → **6** (3 compartiments, 2 lits dans chacun.)
- 🔔 **La cloche du dîner** (faire tinter) : Combien paient 4 voyageurs pour 4 menus, en euros ? → **48** (4 × 12 : quatre dizaines, et quatre fois 2.)
- 🍵 **La théière** (servir) : Combien de tasses peut-elle remplir ? → **6** (1,5 litre, c'est 150 centilitres. Quatre tasses font déjà 100 centilitres.)
- 🎹 **Le piano du salon** (jouer du) : Combien de temps dans 16 mesures de valse ? → **48** (16 × 3 : 10 × 3, puis 6 × 3.)
- 🕐 **Le tableau des horaires** (lire)
- 🌙 **La fenêtre du salon** (compter les poteaux par) : Tu en comptes 20. Combien de mètres le train a-t-il parcourus ? → **1000** (20 × 50 : 2 × 50 = 100, puis fois 10.)
- 🔥 **Le foyer** (charger) : Combien de pelletées en un quart d'heure ? → **45** (Un quart d'heure, c'est 15 minutes : 15 × 3.)
- 🎚️ **La manette de vitesse** (pousser) : Combien de kilomètres parcourt-il en 20 minutes ? → **30** (20 minutes, c'est le tiers d'une heure. Le tiers de 90 ?)
- 💨 **Le sifflet à vapeur** (tirer) : Un berger l'entend 3 secondes plus tard. À combien de mètres est-il ? → **1020** (3 × 340 : 3 × 300, puis 3 × 40.)
- 🎫 **Les billets perdus** (ramasser) : 5 objets à ramasser. Cinq billets ! Le contrôleur te remercie : tout le monde est en règle.

## 🔐 La salle d'évasion — « Enfermés ! »

Identifiant : `evasion` • pièce à retrouver : la serrure du boîtier • 1 carreau = 1 m • origine au milieu du manoir

> Clac ! La porte s'est refermée. Loquet le Malin t'a enfermé dans son manoir, avec un morceau du Compas. Quatre pièces, quatre portes : chaque énigme en ouvre une.

### Étape 1 — Le maître du jeu (5e)

- **Énoncé** : Le maître du jeu. Abscisse : −5. Ordonnée : 3.
- **Réponse** : aller en **(−5 ; 3)** et inspecter (témoin : Le maître du jeu).
- **Indice** : L'abscisse est négative : va à gauche de zéro.
- **Ce qu'on apprend** : « Tu veux sortir ? Alors réfléchis ! La première énigme est sur le bureau. »

### Étape 2 — Les sept pièces de bois (5e)

- **Énoncé** : Abscisse : l'opposé de 2. Ordonnée : −1 + 6.
- **Réponse** : aller en **(−2 ; 5)** et inspecter.
- **Indice** : L'opposé d'un nombre : la même distance à zéro, mais de l'autre côté.
- **Ce qu'on apprend** : Sur le bureau, sept pièces de bois, et la forme d'une clé creusée dans la table.
- **Énigme** : Recouvre la silhouette : c'est une clé. Fais glisser les pièces ; touche une pièce pour la tourner. Elles servent toutes. → **les 7 pièces recouvrent toute la silhouette (une clé)**

### Étape 3 — Les trois portraits (5e)

- **Énoncé** : Abscisse : −3 + 7. Ordonnée : 9 − 4.
- **Réponse** : aller en **(4 ; 5)** et inspecter.
- **Indice** : Pars de −3 et avance de 7 : tu passes par zéro.
- **Ce qu'on apprend** : Trois portraits : Anselme, Berthe et Colin. Sous le cadre, une phrase : « Tire le livre de Berthe. »
- **Énigme** : Chaque portrait a son livre, et chaque livre son étagère. Dans la grille, touche une case : une fois pour une croix (non), deux fois pour une coche (oui). • Le livre de Berthe est l'atlas. • Le roman est en bas. • Le livre de Colin est en haut. → **Anselme : le roman, en bas ; Berthe : l'atlas, au milieu ; Colin : le conte, en haut.**

### Étape 4 — Le tableau électrique (5e)

- **Énoncé** : Abscisse : l'opposé de −5. Ordonnée : 1 − 4.
- **Réponse** : aller en **(5 ; −3)** et inspecter.
- **Indice** : Pour l'ordonnée, pars de 1 et descends de 4.
- **Ce qu'on apprend** : Le labo est presque dans le noir. Voici le tableau électrique.
- **Énigme** : Allume toutes les lampes. Quand tu touches une lampe, elle change : allumée, elle s'éteint ; éteinte, elle s'allume. Ses voisines du haut, du bas, de gauche et de droite changent aussi. → **toucher les lampes 1 et 9, en les comptant ligne par ligne**

### Étape 5 — La tortue du labo (5e)

- **Énoncé** : La tortue. Abscisse : 3. Ordonnée : l'opposé de 4. Ramène-la en (2 ; −2).
- **Livraison** : la tortue de la laborantine. Bon animal en **(3 ; −4)** ; leurres en (3 ; 4), (−3 ; 4).
- **Destinataire** : La laborantine, en (2 ; −2).
- **Indice** : L'ordonnée est négative : cherche-la en bas, dans le labo.
- **Ce qu'on apprend** : « Turbine, te voilà ! Le voleur ? Il a noté son code sur l'armoire, tout au fond. »

### Étape 6 — L'armoire au cadenas (5e)

- **Énoncé** : L'armoire. Abscisse : −4 + 6. Ordonnée : −2 − 4.
- **Réponse** : aller en **(2 ; −6)** et inspecter.
- **Indice** : Pour l'ordonnée, pars de −2 et descends encore de 4 : tu t'éloignes de zéro.
- **Ce qu'on apprend** : Une armoire d'acier. Trois phrases sont gravées sur la porte.
- **Énigme** : Trouve le code à 3 chiffres. Tourne les molettes, puis touche « Ouvrir ». • Le premier chiffre est le double du dernier. • Le chiffre du milieu est la somme des deux autres. • La somme des trois chiffres est 12. → **4 6 2**

### Étape 7 — La balance du coffre (5e)

- **Énoncé** : La balance. Abscisse : 2 − 5. Ordonnée : −8 + 3.
- **Réponse** : aller en **(−3 ; −5)** et inspecter.
- **Indice** : Pour l'ordonnée, pars de −8 et remonte de 3.
- **Ce qu'on apprend** : Une grande balance dorée. Trouve la masse du triangle bleu, et le coffre s'ouvrira.
- **Énigme** : Les balances sont en équilibre. Combien pèse le triangle bleu ? → **7**

### Étape 8 — Dans le coffre (5e)

- **Énoncé** : Abscisse : −10 + 4. Ordonnée : −1 − 3.
- **Réponse** : aller en **(−6 ; −4)** et inspecter (témoin : Loquet le Malin).
- **Indice** : Pars de −10 et avance de 4 : tu te rapproches de zéro, sans l'atteindre.
- **Ce qu'on apprend** : Loquet le Malin ! « Personne n'était jamais arrivé jusqu'ici ! Tiens, voilà ta serrure… et la clé de la sortie. »
- **Question** : La porte s'est fermée à 14 h 35. Il est 15 h 20. Combien de minutes es-tu resté enfermé ? → **45 minutes** (De 14 h 35 à 15 h : 25 minutes. Puis 20 minutes de plus : 25 + 20 = 45.)

### Manipulations

- 🕰️ **L'horloge du manoir** (remonter) : Combien de coups sonne-t-elle en tout, de 1 h à 5 h ? → **15** (1 + 2 + 3 + 4 + 5.)
- 🖼️ **Le tableau de travers** (redresser) : De combien de degrés faut-il le tourner pour qu'il soit bien droit ? → **12** (Un angle droit mesure 90°. 90 − 78.)
- 🔶 **La boîte de tangrams** (ouvrir)
- 🎹 **L'orgue mécanique** (jouer de) : Combien de tuyaux a-t-il ? → **42** (La table de 7 : 7, 14, 21, 28, 35, 42.)
- 📒 **Le carnet du professeur** (feuilleter)
- 🛡️ **L'armure** (saluer) : Combien pèse l'épée, en kilogrammes ? → **5** (Deux nombres qui font 8 en tout, avec 2 d'écart.)
- ⚡ **La bobine à éclairs** (brancher) : Combien de tours de fil en tout ? → **700** (7 fois 100.)
- ⚗️ **Les fioles** (mélanger) : Avec 12 gouttes de bleu, combien de gouttes de rouge ? → **8** (12, c'est 4 fois 3. Donc 4 fois 2.)
- 💀 **Le squelette** (serrer la main du) : Combien d'os dans les deux mains ? → **54** (27 × 2.)
- 🏆 **Le tas de lingots** (compter) : Quelle est la masse du tas, en kilogrammes ? → **120** (4 + 3 + 2 + 1 = 10 lingots de 12 kg.)
- 🔒 **La collection de cadenas** (essayer)
- 🗝️ **Les clés rouillées** (ramasser) : 4 objets à ramasser. Quatre clés, et aucune n'ouvre rien : ici, seules les énigmes ouvrent les portes.

## 🏌️ Le golf des Collines — « Le drapeau d'or »

Identifiant : `golf` • pièce à retrouver : la pointe de visée • 1 carreau = 10 m • origine au milieu du parcours

> Le drapeau d'or du club a disparu, avec un morceau du Compas à l'intérieur. Ici, tout se compte en plus et en moins : à toi de jouer !

### Étape 1 — La patronne du club (5e)

- **Énoncé** : La patronne du club. Abscisse : −8. Ordonnée : −8.
- **Réponse** : aller en **(−8 ; −8)** et inspecter (témoin : La patronne du club).
- **Indice** : Deux nombres négatifs : à gauche de zéro, et en dessous.
- **Ce qu'on apprend** : « Le voleur a joué ses cinq trous, puis il a filé avec mon drapeau ! Regarde le tableau des scores. »

### Étape 2 — Deux totaux (5e)

- **Énoncé** : Lis le tableau des scores. Abscisse : total de Léa. Ordonnée : total de Tom.
- **Réponse** : aller en **(−2 ; 3)** et inspecter.
- **Indice** : Un total, c'est la somme des cinq scores. Regroupe d'abord ceux qui s'effacent, comme +1 et −1.
- **Ce qu'on apprend** : Léa : −2. Tom : 3. Au bord du lac, une balle marquée d'un F.
- **Question** : Au golf, le plus petit total gagne. Qui a gagné, entre Léa (−2), Tom (3) et Inès (3) ? → **Léa** (−2 est plus petit que 3 : Léa a joué moins de coups que le par.)

### Étape 3 — La balle marquée d'un F (5e)

- **Énoncé** : Abscisse : score pour 4 coups sur un par 5. Ordonnée : score pour 8 coups sur un par 3.
- **Réponse** : aller en **(−1 ; 5)** et inspecter.
- **Indice** : Le score, c'est le nombre de coups moins le par : 4 − 5, puis 8 − 3.
- **Ce qu'on apprend** : Une deuxième balle marquée d'un F, et des traces de pas qui repartent.

### Étape 4 — Le chien du jardinier (5e)

- **Énoncé** : Le chien. Abscisse : −3 − 4. Ordonnée : −5 + 3. Ramène-le en (6 ; −5).
- **Livraison** : le chien de la jardinière. Bon animal en **(−7 ; −2)** ; leurres en (7 ; −2), (−7 ; 2).
- **Destinataire** : La jardinière du club, en (6 ; −5).
- **Indice** : Pars de −3 et recule de 4. Puis pars de −5 et avance de 3.
- **Ce qu'on apprend** : « Birdie ! Il a mordu un drôle de joueur, qui se vantait de tricher. Il est parti vers le premier trou. »

### Étape 5 — Le score effacé (5e)

- **Énoncé** : Abscisse : −1 + 2 − 3 + 6. Ordonnée : −4 + 1 − 5.
- **Réponse** : aller en **(4 ; −8)** et inspecter.
- **Indice** : Ajoute d'abord ensemble les nombres positifs, puis les négatifs.
- **Ce qu'on apprend** : Une carte de score déchirée : « Fairplay. −1, +3, −2, 0, −4. »
- **Question** : Quel est le total de Fairplay : −1, +3, −2, 0 et −4 ? → **−4** (−1 + 3 = 2 ; 2 − 2 = 0 ; 0 + 0 = 0 ; 0 − 4 = −4.)

### Étape 6 — Le tricheur (5e)

- **Énoncé** : Le voleur ! Abscisse : −2 + 11. Ordonnée : 3 − 14.
- **Réponse** : aller en **(9 ; −11)** et inspecter (témoin : Fairplay le Tricheur).
- **Indice** : Pour l'ordonnée, pars de 3 et descends de 14 : tu passes sous zéro.
- **Ce qu'on apprend** : Fairplay le Tricheur ! « Un trou en un, tu parles… j'avais mis la balle dedans avec la main. Tiens, ton drapeau. »

### Manipulations

- 🏌️ **La partie de golf** (jouer)
- 🚙 **La voiturette** (conduire) : Combien de secondes dure un tour ? → **30** (150 ÷ 5.)
- 📋 **Le tableau des scores** (lire)
- 🎒 **Le sac de clubs** (choisir un club dans) : Combien de mètres avec le petit fer ? → **120** (Un quart de 160, c'est 40. Trois quarts : 3 × 40.)
- ⚪ **Le seau de balles** (compter) : Combien de balles reste-t-il ? → **20** (Un tiers de 60, c'est 20. Il en a frappé deux tiers : il en reste un.)
- 💦 **L'arroseur** (ouvrir) : De combien de degrés tourne-t-il chaque seconde ? → **30** (Un tour, c'est 360°. 360 ÷ 12.)
- 🏖️ **Le râteau du bunker** (ratisser avec) : Quelle est son aire, en mètres carrés ? → **140** (Longueur × largeur : 14 × 10.)
- ⚪ **Les balles perdues** (ramasser) : 5 objets à ramasser. Cinq balles perdues, retrouvées ! Le club t'offre une tournée de limonade.

## 🕌 Le Taj Mahal — « La rose de marbre »

Identifiant : `taj` • pièce à retrouver : la rose des vents • 1 carreau = 25 m • origine dans le jardin

> Au Taj Mahal, tout est symétrique : la gauche est le reflet de la droite. Mais une rose de marbre a disparu, avec un morceau du Compas. Retrouve qui a cassé la symétrie !

### Étape 1 — Le guide (5e)

- **Énoncé** : Le guide. Abscisse : l'opposé de 2. Ordonnée : l'opposé de 7.
- **Réponse** : aller en **(−2 ; −7)** et inspecter (témoin : Le guide du Taj Mahal).
- **Indice** : L'opposé de 5, c'est −5 : il est aussi loin de zéro, de l'autre côté.
- **Ce qu'on apprend** : « L'axe bleu coupe tout le Taj Mahal en deux moitiés pareilles. Hier, j'avais deux roses de marbre. Il n'en reste qu'une ! »

### Étape 2 — De l'autre côté (5e)

- **Énoncé** : La première rose était en (−5 ; −4). Trouve son symétrique par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(5 ; −4)** et inspecter.
- **Indice** : De l'autre côté de l'axe bleu, à la même distance et à la même hauteur.
- **Ce qu'on apprend** : La deuxième rose était ici. Il ne reste qu'un éclat de marbre, et de la poussière blanche.
- **Question** : Combien d'axes de symétrie a un carré, comme le jardin du Taj Mahal ? → **4** (Deux passent par les milieux des côtés, et deux par les coins.)

### Étape 3 — La plaque du jardin (5e)

- **Énoncé** : Lis la plaque. Abscisse : nombre de parterres dans un quart du jardin. Ordonnée : nombre à ajouter à 100 pour trouver le côté du socle.
- **Réponse** : aller en **(4 ; −5)** et inspecter.
- **Indice** : Le jardin a 16 parterres. Le socle mesure moins de 100 m : il faut ajouter un nombre négatif.
- **Ce qu'on apprend** : 16 ÷ 4 = 4, et 100 + (−5) = 95. Des pas couverts de poussière de marbre partent vers la ville.

### Étape 4 — Le singe de la marchande (5e)

- **Énoncé** : Le singe est au symétrique de (3 ; −1) par rapport à O. Ramène-le à la marchande, en (8 ; −3).
- **Livraison** : le singe de la marchande. Bon animal en **(−3 ; 1)** ; leurres en (3 ; 1), (−3 ; −1).
- **Destinataire** : La marchande de guirlandes, en (8 ; −3).
- **Indice** : Par rapport à O, les deux nombres changent de signe.
- **Ce qu'on apprend** : « Chapati ! Il a suivi un drôle de sculpteur, qui copiait tout ce qu'il voyait. Il est monté sur la terrasse. »

### Étape 5 — Au milieu (5e)

- **Énoncé** : Le sculpteur s'est arrêté au milieu du segment qui relie (−7 ; 2) et (−1 ; 6).
- **Réponse** : aller en **(−4 ; 4)** et inspecter.
- **Indice** : Cherche le milieu de −7 et −1, puis le milieu de 2 et 6.
- **Ce qu'on apprend** : Un dessin à la craie : la rose, et à côté la même rose… à l'envers. C'est un faussaire !

### Étape 6 — Les années du chantier (5e)

- **Énoncé** : Relis la plaque. Abscisse : la durée du chantier, en années, moins 25. Ordonnée : la hauteur du Taj Mahal, en mètres, moins 80.
- **Réponse** : aller en **(−4 ; −7)** et inspecter.
- **Indice** : De 1632 à 1653, il y a 21 ans. Les deux résultats sont négatifs.
- **Ce qu'on apprend** : 21 − 25 = −4, et 73 − 80 = −7. Un billet : « Rendez-vous à la place du guide… mais de l'autre côté. »

### Étape 7 — Le reflet du guide (5e)

- **Énoncé** : Le voleur ! Le guide est en (−2 ; −7). Trouve son symétrique par rapport à l'axe bleu, celui des ordonnées.
- **Réponse** : aller en **(2 ; −7)** et inspecter (témoin : Doublon le Faussaire).
- **Indice** : L'axe bleu est un miroir : l'abscisse change de signe, l'ordonnée reste la même.
- **Ce qu'on apprend** : Doublon le Faussaire ! « Je voulais juste une copie de la copie… Tiens, voilà la vraie rose. »

### Manipulations

- 📜 **La plaque** (lire)
- 🛶 **La barque** (monter dans) : Combien de minutes dure la promenade ? → **6** (Combien de fois 50 dans 300 ?)
- ⛲ **Les fontaines** (ouvrir) : Combien de jets marchent encore ? → **16** (Un tiers de 24, c'est 8. Il en reste deux tiers.)
- ✨ **Le reflet dans le bassin** (observer) : Combien de mètres séparent le sommet et son reflet ? → **146** (73 m au-dessus, puis encore 73 m en dessous.)
- 🌸 **La fleur de pierres** (compléter) : Quel angle y a-t-il entre deux pétales voisins, en degrés ? → **45** (Un tour complet, c'est 360°. Partage-le en 8.)
- 🗼 **Le minaret** (monter dans) : Combien de marches en 1 minute ? → **120** (1 minute, c'est 60 secondes : 60 × 2.)
- ✍️ **Les lettres de marbre** (lire) : Combien de centimètres mesure celle du haut ? → **60** (40, plus la moitié de 40.)
- 🐘 **L'éléphant** (monter sur) : Combien de voyages pour 2 000 kg ? → **5** (400, 800, 1 200… continue jusqu'à 2 000.)
- 🌶️ **Les épices** (goûter) : Combien de roupies pour 250 g ? → **100** (200 g : 80 roupies. Et 50 g : la moitié de 40.)
- 🎏 **Le cerf-volant** (lancer) : Quelle est la longueur du fil entier, en mètres ? → **70** (35 m, c'est la moitié.)
- 🌷 **Les fleurs de lotus** (ramasser) : 5 objets à ramasser. Cinq fleurs de lotus ! On en voit une, sculptée, tout en haut de la coupole.

## 💂 Londres — « L'aiguille de Big Ben »

Identifiant : `londres` • pièce à retrouver : l'aiguille aimantée • Big Ben et la Tamise • monuments à l'échelle : 1 carreau = 40 m

> Quelle heure est-il ? Personne ne sait ! Un voleur a emporté l'aiguille de rechange de Big Ben, avec un morceau du Compas. À Londres, tout tourne : les aiguilles, la grande roue… et l'enquête.

### Étape 1 — L'horlogère (6e)

- **Énoncé** : L'horlogère. Abscisse : nombre de quarts d'heure dans 1 heure. Ordonnée : nombre de quarts d'heure dans 45 minutes.
- **Réponse** : aller en **(4 ; 3)** et inspecter (témoin : L'horlogère de Big Ben).
- **Indice** : Un quart d'heure, c'est 15 minutes. Compte de 15 en 15.
- **Ce qu'on apprend** : « Mon aiguille de rechange a disparu ! Elle mesure 4,2 m : on ne la cache pas dans une poche. »

### Étape 2 — La grande roue (5e)

- **Énoncé** : Lis la plaque. Abscisse : nombre de minutes pour un tiers de tour de la grande roue. Ordonnée : un huitième du nombre de cabines.
- **Réponse** : aller en **(10 ; 4)** et inspecter.
- **Indice** : Un tour dure 30 minutes. Pour un huitième de 32, partage 32 en 8.
- **Ce qu'on apprend** : 30 ÷ 3 = 10, et 32 ÷ 8 = 4. De l'huile d'horloge a goutté sur le trottoir.

### Étape 3 — Les angles du cadran (5e)

- **Énoncé** : Regarde un cadran. Abscisse : l'angle entre deux heures voisines, divisé par 10. Ordonnée : l'angle des aiguilles à 4 h, divisé par 10.
- **Réponse** : aller en **(3 ; 12)** et inspecter.
- **Indice** : Un tour, 360°, partagé en 12 heures : 30° chacune. À 4 h, il y en a quatre.
- **Ce qu'on apprend** : 30 ÷ 10 = 3, et 120 ÷ 10 = 12. Un billet de la grande roue : pour deux, le voleur… et l'aiguille !
- **Question** : À 3 h pile, quel angle font les deux aiguilles ? → **90°** (3 × 30° = 90° : un angle droit.)

### Étape 4 — Le petit chien du palais (5e)

- **Énoncé** : Le chien. Abscisse : nombre de minutes de 16 h 48 à 17 h 03. Ordonnée : les trois quarts de 16. Ramène-le en (8 ; 4).
- **Livraison** : le chien du palais. Bon animal en **(15 ; 12)** ; leurres en (15 ; 5), (12 ; 11).
- **Destinataire** : Le garde du palais, en (8 ; 4).
- **Indice** : Va d'abord jusqu'à 17 h. Un quart de 16, c'est 4 : il en faut trois.
- **Ce qu'on apprend** : « Muffin ! Il a couru après un homme qui portait un bâton pointu, long comme un bus. »

### Étape 5 — Les coups de la cloche (5e)

- **Énoncé** : Big Ben sonne les heures, de 1 à 12 coups. Abscisse : nombre de coups à 13 h. Ordonnée : nombre de coups à 14 h.
- **Réponse** : aller en **(1 ; 2)** et inspecter.
- **Indice** : Après 12 coups, à midi, la cloche recommence à 1.
- **Ce qu'on apprend** : Un coup à 13 h, deux à 14 h. Des pas longent les maisons, et repartent vers la rue du bus.

### Étape 6 — Le bus du voleur (4e)

- **Énoncé** : Le voleur a pris le bus. Abscisse : nombre de kilomètres en 30 minutes, à 28 km/h. Ordonnée : nombre de kilomètres en 10 minutes, à 24 km/h.
- **Réponse** : aller en **(14 ; 4)** et inspecter.
- **Indice** : 30 minutes, c'est la moitié d'une heure. 10 minutes, c'est un sixième.
- **Ce qu'on apprend** : 28 ÷ 2 = 14, et 24 ÷ 6 = 4. Un mot du voleur : « Rendez-vous quand les aiguilles feront le bon angle. »

### Étape 7 — À l'heure pile (5e)

- **Énoncé** : Le voleur ! Abscisse : l'angle des aiguilles à 2 h, divisé par 5. Ordonnée : l'angle des aiguilles à 5 h, divisé par 10.
- **Réponse** : aller en **(12 ; 15)** et inspecter (témoin : Lord Tictac).
- **Indice** : Entre deux heures voisines, il y a 30°. À 2 h, il y en a deux ; à 5 h, cinq.
- **Ce qu'on apprend** : Lord Tictac ! « J'étais toujours en retard… Je voulais juste arrêter le temps cinq minutes. Voilà l'aiguille. »

### Manipulations

- 🕓 **L'horloge de Big Ben** (remonter) : Quel angle y a-t-il entre deux heures voisines, en degrés ? → **30** (Un tour complet, c'est 360°, et il y a 12 heures.) : Et quel angle font les aiguilles à 4 h ? → **120** (4 fois 30°.)
- 🎡 **La grande roue** (monter dans) : Combien de personnes en même temps, quand elle est pleine ? → **800** (4 cabines : 100 personnes. Et 32, c'est 8 fois 4.)
- 🌉 **Le Tower Bridge** (lever) : Combien de mètres mesure chaque moitié ? → **30.5** (La moitié de 60, puis la moitié de 1.)
- 💂 **La relève de la garde** (regarder) : Combien de soldats défilent ? → **48** (4 × 10, puis 4 × 2.)
- 🚌 **Le bus à deux étages** (prendre) : Combien de places en tout ? → **72** (27 + 45 : ajoute 40, puis 5.)
- ☎️ **La cabine téléphonique** (appeler depuis) : Combien de livres pour 5 appels ? → **3** (5 × 60 = 300 pence.)
- ☕ **L'heure du thé** (servir) : Combien de parts manges-tu ? → **2** (Un quart de 8 : partage 8 en 4.)
- 📜 **La plaque** (lire)
- 🐦 **Les corbeaux de la Tour** (nourrir) : Combien de grammes de viande par jour ? → **1400** (7 × 2 = 14, donc 7 × 200…)
- 🤫 **La galerie des murmures** (chuchoter dans) : Combien de mètres fait-il en 3 secondes ? → **1020** (3 × 300, puis 3 × 40.)
- ☂️ **Les parapluies oubliés** (ramasser) : 5 objets à ramasser. Cinq parapluies retrouvés ! À Londres, il pleut un peu, mais souvent.

## 🐉 La Grande Muraille — « La perle du dragon »

Identifiant : `muraille` • pièce à retrouver : la charnière de bronze • Chine • en relief, sur le mur et autour

> Le dragon de la fête a perdu sa perle, et un morceau du Compas avec elle. Le voleur s'est caché quelque part sur la muraille… et elle est longue ! Suis les nombres.

### Étape 1 — Le capitaine du fort (6e)

- **Énoncé** : 1 li, c'est 500 m. Abscisse : nombre de kilomètres dans 8 li. Ordonnée : nombre de kilomètres dans 6 li.
- **Réponse** : aller en **(4 ; 3)** et inspecter (témoin : Le capitaine du fort).
- **Indice** : Deux li font 1 000 m, c'est-à-dire 1 km.
- **Ce qu'on apprend** : « Cette nuit, un voleur a pris la perle du dragon. Mes soldats ont vu une ombre près du boulier. »

### Étape 2 — Le boulier (6e)

- **Énoncé** : Lis le boulier. Abscisse : le nombre rouge. Ordonnée : le nombre bleu.
- **Réponse** : aller en **(13 ; 6)** et inspecter.
- **Indice** : À gauche, les dizaines. Une boule du haut vaut 5, une boule du bas vaut 1.
- **Ce qu'on apprend** : 13 et 6. Des pas dans la poussière, au pied du mur. Et une plume rouge du dragon !

### Étape 3 — Le code des fumées (6e)

- **Énoncé** : Monte sur la muraille et lis le code. Abscisse : nombre de fumées pour 5 000 ennemis, multiplié par 2. Ordonnée : fumées pour 100, 500 et 5 000 ennemis, en tout.
- **Réponse** : aller en **(8 ; 7)** et inspecter.
- **Indice** : 5 000 ennemis : 4 fumées. Ensuite, ajoute 1, 2 et 4.
- **Ce qu'on apprend** : 4 × 2 = 8, et 1 + 2 + 4 = 7. Un message à la craie : « La perle vaut 10 000 soldats. »
- **Question** : De 1 à 5 fumées, combien d'ennemis de plus, entre 3 et 4 fumées ? → **4 000** (5 000 − 1 000 = 4 000.)

### Étape 4 — Le chat du fort (5e)

- **Énoncé** : Le chat est de l'autre côté du mur. Abscisse : 25 % de 12. Ordonnée : 50 % de 20. Ramène-le en (6 ; 5).
- **Livraison** : le chat du fort. Bon animal en **(3 ; 10)** ; leurres en (10 ; 10), (4 ; 11).
- **Destinataire** : La cuisinière du fort, en (6 ; 5).
- **Indice** : 25 %, c'est un quart. 50 %, c'est la moitié. Un escalier descend vers la steppe.
- **Ce qu'on apprend** : « Mandarine ! Il a griffé un homme déguisé en dragon. Il est reparti par le village. »

### Étape 5 — Les plis de la pâte (5e)

- **Énoncé** : Un fil de pâte est plié en deux, encore et encore. Abscisse : nombre de fils après 3 plis. Ordonnée : nombre de fils après 2 plis.
- **Réponse** : aller en **(8 ; 4)** et inspecter.
- **Indice** : Un pli : 2 fils. À chaque nouveau pli, le nombre double.
- **Ce qu'on apprend** : 2, 4, 8 : le nombre double à chaque pli. Des miettes de nouilles : le voleur a dîné ici.

### Étape 6 — Le signal (5e)

- **Énoncé** : Un signal passe d'une tour à la suivante en 2 minutes. Abscisse : nombre de minutes pour passer 7 fois. Ordonnée : nombre de passages en 12 minutes.
- **Réponse** : aller en **(14 ; 6)** et inspecter.
- **Indice** : 7 × 2, puis 12 ÷ 2.
- **Ce qu'on apprend** : 7 × 2 = 14, et 12 ÷ 2 = 6. Un ruban du costume de dragon ! Et de la fumée, là-haut, sur la plus haute tour.

### Étape 7 — La plus haute tour (5e)

- **Énoncé** : Sur la carte, 1 cm montre 200 m. Le voleur ! Abscisse : longueur sur la carte, en cm, de 2 200 m. Ordonnée : longueur sur la carte, en cm, de 2 600 m.
- **Réponse** : aller en **(11 ; 13)** et inspecter (témoin : Long le Faux Dragon).
- **Indice** : 1 000 m, c'est 5 cm. 200 m, c'est 1 cm.
- **Ce qu'on apprend** : Long le Faux Dragon ! « D'ici, je voyais tout le monde me chercher… Voilà la perle. Le vrai dragon la porte mieux que moi. »

### Manipulations

- 🔥 **Le code des fumées** (lire)
- 📜 **La plaque** (lire)
- 🛷 **Le toboggan** (glisser sur) : Combien de mètres par minute ? → **300** (15 partagé en 5, puis les zéros.)
- 🐲 **La danse du dragon** (lancer) : Combien de danseurs pour 4 dragons ? → **36** (4 × 10, moins 4.)
- 🔢 **Le boulier** (lire)
- 🍜 **Les nouilles étirées** (étirer) : Combien de fils après 5 plis ? → **32** (On double à chaque pli : 2, 4, 8, 16…)
- 🔨 **Les briques** (poser) : Combien de briques pour 5 m² ? → **300** (6 × 5, puis un zéro.)
- 🔔 **Le gong** (frapper) : À combien de mètres est la montagne ? → **340** (1 seconde pour aller, 1 seconde pour revenir.)
- 🏮 **La lanterne volante** (lâcher) : En combien de secondes monte-t-elle à 90 m ? → **45** (Combien de fois 2 dans 90 ?)
- 🐼 **Le panda** (nourrir) : Combien de kilogrammes en deux semaines ? → **280** (Deux semaines, c'est 14 jours.)
- 🐎 **Le cheval du messager** (monter sur) : Combien de kilomètres par jour ? → **30** (2 li font 1 km.)
- 💰 **Les pièces trouées** (ramasser) : 5 objets à ramasser. Cinq pièces de bronze ! Leur trou carré servait à les enfiler sur une corde, par cent.

## 🛶 Venise — « Le lion d'or »

Identifiant : `venise` • pièce à retrouver : la branche d'or • Italie • des îles, des canaux et des ponts

> Le petit lion d'or de Saint-Marc s'est envolé… et il n'a pas battu des ailes tout seul ! Un morceau du Compas était caché dessous. La mer monte, la mer descend : à toi de compter au-dessus et en dessous de zéro.

### Étape 1 — Le gondolier (5e)

- **Énoncé** : Le gondolier. Abscisse : −4 + 3. Ordonnée : 2 − 7.
- **Réponse** : aller en **(−1 ; −5)** et inspecter (témoin : Le gondolier).
- **Indice** : Pars de −4 et avance de 3. Puis pars de 2 et recule de 7.
- **Ce qu'on apprend** : « Cette nuit, un masque est monté dans ma gondole, un sac doré sous le bras. Regarde l'échelle des marées : il est parti à l'eau la plus haute. »

### Étape 2 — La marée du matin (5e)

- **Énoncé** : Lis le graphique des marées. Abscisse : hauteur de l'eau à 12 h, divisée par 10. Ordonnée : hauteur de l'eau à 3 h, divisée par 10.
- **Réponse** : aller en **(6 ; −4)** et inspecter.
- **Indice** : Cherche l'heure en bas, monte jusqu'à la courbe, puis lis la hauteur à gauche. En dessous de zéro, elle est négative.
- **Ce qu'on apprend** : À midi, 60 cm. À 3 h, −40 cm. Des pas mouillés sortent du canal et repartent.
- **Question** : De 3 h à 9 h, l'eau passe de −40 cm à 80 cm. De combien monte-t-elle ? → **120 cm** (De −40 à 0 : 40 cm. De 0 à 80 : 80 cm. En tout, 120 cm.)

### Étape 3 — Les digues (5e)

- **Énoncé** : Relis le graphique. Abscisse : ce qui manque à 9 h pour atteindre 110 cm, divisé par 10. Ordonnée : l'opposé de la hauteur la plus basse, divisé par 10.
- **Réponse** : aller en **(3 ; 5)** et inspecter.
- **Indice** : À 9 h, l'eau est à 80 cm. Au plus bas, à 18 h, elle est à −50 cm.
- **Ce qu'on apprend** : 110 − 80 = 30, et l'opposé de −50 est 50. Une plume de carnaval : le voleur porte un masque !

### Étape 4 — Le chat du gondolier (5e)

- **Énoncé** : Le chat. Abscisse : l'opposé de 6. Ordonnée : −3 + 4. Ramène-le en (2 ; −5).
- **Livraison** : le chat de la marchande. Bon animal en **(−6 ; 1)** ; leurres en (6 ; 1), (−4 ; 2).
- **Destinataire** : La marchande de verre, en (2 ; −5).
- **Indice** : L'opposé de 6 est de l'autre côté de zéro. Pour le deuxième, pars de −3 et avance de 4.
- **Ce qu'on apprend** : « Murano ! Il a sauté d'une île à l'autre derrière un homme en cape. Celui-ci cherchait un pont pour quitter la ville. »

### Étape 5 — Moins par moins (4e)

- **Énoncé** : Abscisse : (−2) × 3. Ordonnée : (−1) × (−7).
- **Réponse** : aller en **(−6 ; 7)** et inspecter.
- **Indice** : Un négatif fois un positif donne un négatif. Deux négatifs donnent un positif.
- **Ce qu'on apprend** : (−2) × 3 = −6, et (−1) × (−7) = 7. Un ruban doré accroché au quai : la cape s'est déchirée ici.

### Étape 6 — Le verre brisé (4e)

- **Énoncé** : Abscisse : −48 ÷ 8. Ordonnée : −12 ÷ 3.
- **Réponse** : aller en **(−6 ; −4)** et inspecter.
- **Indice** : La règle des signes est la même que pour la multiplication.
- **Ce qu'on apprend** : −6 et −4. Des éclats de verre bleu, et un carton : « Grand bal masqué, sur la grande île du haut. »

### Étape 7 — Le bal masqué (5e)

- **Énoncé** : Le voleur ! Abscisse : −3, augmenté de 9. Ordonnée : −2, augmenté de 7.
- **Réponse** : aller en **(6 ; 5)** et inspecter (témoin : Mascarade le Filou).
- **Indice** : Dans les deux cas, tu passes par zéro.
- **Ce qu'on apprend** : Mascarade le Filou ! « Sans mon masque, personne ne m'invite… Voilà le lion. Il pèse, pour un chat à ailes ! »

### Manipulations

- 📜 **La plaque** (lire)
- 🌊 **L'échelle des marées** (lire)
- 🔔 **L'ascenseur du campanile** (prendre) : De combien de mètres monte-t-il chaque seconde ? → **2** (60 partagé en 30.)
- 🛶 **La gondole** (monter dans) : Combien d'euros paie chacun ? → **18** (50 partagé en 5, puis 40 partagé en 5.)
- ⛴️ **Le vaporetto** (prendre) : Combien de bateaux en une heure ? → **5** (Combien de fois 12 dans 60 ?)
- 🔥 **Le souffleur de verre** (aider) : Quel est l'écart entre les deux, en degrés ? → **35** (De −3 à 0, puis de 0 à 32.)
- 🎭 **Les masques du carnaval** (essayer) : Combien d'euros coûte-t-il avec la remise ? → **30** (25 % de 40, c'est un quart de 40. Enlève-le.)
- 🍦 **Le glacier** (choisir chez) : Combien de mélanges différents peux-tu faire ? → **6** (Avec la fraise : 3 mélanges. Avec le citron, sans refaire les mêmes : 2. Et encore 1.)
- 🕊️ **Les pigeons de la place** (faire envoler) : Combien de pigeons restent au sol ? → **12** (Il en reste un quart : 48 partagé en 4.)
- ✒️ **Les plumes de carnaval** (ramasser) : 5 objets à ramasser. Cinq plumes de carnaval ! De quoi finir le plus beau des masques.

## ⛰️ Machu Picchu — « Le disque du Soleil »

Identifiant : `machu` • pièce à retrouver : le disque d'or • Pérou • la cité des Incas, en terrasses

> Le disque d'or du temple du Soleil a disparu cette nuit, avec un morceau du Compas. Les Incas n'écrivaient pas : ils faisaient des nœuds. Grimpe, lis les cordes, et compte bien les virgules.

### Étape 1 — La gardienne de la cité (6e)

- **Énoncé** : La gardienne. Abscisse : 4,5 × 2. Ordonnée : 2,5 + 1,5.
- **Réponse** : aller en **(9 ; 4)** et inspecter (témoin : La gardienne de la cité).
- **Indice** : Le double de 4,5 : 8 et encore 1. Pour l'autre, 0,5 + 0,5 font 1.
- **Ce qu'on apprend** : « Le disque d'or a disparu ! J'ai entendu des pas dans les escaliers. Lis la plaque : tu connaîtras la cité aussi bien que le voleur. »

### Étape 2 — Les vrais nombres (6e)

- **Énoncé** : Lis la plaque. Abscisse : nombre de milliers de marches. Ordonnée : nombre de centaines de terrasses, plus 1.
- **Réponse** : aller en **(3 ; 7)** et inspecter.
- **Indice** : 3 000, c'est 3 milliers. 600, c'est 6 centaines.
- **Ce qu'on apprend** : 3 milliers, et 6 centaines plus 1. Des poils roux sur les marches : un renard est passé par ici.
- **Question** : La cité est à 2 430 m, et Cuzco à 3 400 m. Combien de mètres de différence ? → **970 m** (2 430 + 70 = 2 500, puis 900 de plus : 970 m. Cuzco est encore plus haut !)

### Étape 3 — Le quipu (6e)

- **Énoncé** : Lis le quipu. Abscisse : le nombre de la corde rouge. Ordonnée : le nombre de la corde bleue.
- **Réponse** : aller en **(14 ; 6)** et inspecter.
- **Indice** : Un nœud du haut vaut 10. Un nœud du bas vaut 1. Pas de nœud en haut : pas de dizaine.
- **Ce qu'on apprend** : 1 dizaine et 4 unités : 14. Sur l'autre corde, 6. Un bout de corde rouge : le voleur sait lire les nœuds, lui aussi.

### Étape 4 — Le petit lama (6e)

- **Énoncé** : Le petit lama. Abscisse : 0,1 × 10. Ordonnée : 0,9 × 10. Ramène-le en (8 ; 5).
- **Livraison** : le petit lama. Bon animal en **(1 ; 9)** ; leurres en (10 ; 9), (1 ; 12).
- **Destinataire** : La bergère, en (8 ; 5).
- **Indice** : 10 dixièmes font 1. 9 dixièmes, pris 10 fois, font 9.
- **Ce qu'on apprend** : « Coton ! Il a suivi un renard qui portait un poncho… et un grand disque brillant dessous. »

### Étape 5 — Les cruches d'eau (6e)

- **Énoncé** : Une cruche contient 1,5 L. Abscisse : litres dans 2 cruches. Ordonnée : litres dans 8 cruches.
- **Réponse** : aller en **(3 ; 12)** et inspecter.
- **Indice** : 2 cruches font 3 L. 8 cruches, c'est 4 fois 2 cruches.
- **Ce qu'on apprend** : 2 × 1,5 = 3, et 8 × 1,5 = 12. Des pas mouillés, tout en haut, près des trois fenêtres. Ils redescendent vers la place.

### Étape 6 — Le pont de cordes (6e)

- **Énoncé** : On noue des cordes bout à bout. Abscisse : longueur de 6 cordes de 1,5 m. Ordonnée : longueur de 4 cordes de 2,5 m.
- **Réponse** : aller en **(9 ; 10)** et inspecter.
- **Indice** : 2 cordes de 1,5 m font 3 m. 2 cordes de 2,5 m font 5 m.
- **Ce qu'on apprend** : 6 × 1,5 = 9, et 4 × 2,5 = 10. De la poussière d'or au milieu de la place ! Le disque a roulé ici, vers les maisons.

### Étape 7 — La maison du haut (6e)

- **Énoncé** : 4 lamas portent 100 kg. Le voleur ! Abscisse : lamas pour porter 350 kg. Ordonnée : lamas pour porter 250 kg.
- **Réponse** : aller en **(14 ; 10)** et inspecter (témoin : Rufo le Renard des Andes).
- **Indice** : Un lama porte 25 kg. Pour 50 kg, il en faut 2.
- **Ce qu'on apprend** : Rufo le Renard des Andes ! « Là-haut, il fait froid la nuit… Je voulais juste un petit soleil pour ma maison. Tiens, reprends-le. »

### Manipulations

- 🚂 **Le petit train** (prendre) : Combien de minutes dure le voyage ? → **85** (De 9 h 35 à 10 h, puis de 10 h à 11 h.)
- 🌽 **Le champ de maïs** (récolter) : Combien de pieds de maïs en tout ? → **90** (10 × 6, puis 5 × 6.)
- 💧 **La fontaine** (remplir la cruche à) : Combien de litres coulent en une minute ? → **18** (Dans une minute, il y a 3 fois 20 secondes.)
- ☀️ **L'Intihuatana** (observer) : De combien de degrés en 6 heures ? → **90** (15 × 6 : 60 et 30.)
- 🦅 **Le condor** (s'envoler avec) : Combien de mètres parcourt-il en une minute ? → **600** (36 000 m à partager en 60 minutes.)
- 📜 **La plaque** (lire)
- 🎗️ **Le quipu** (lire)
- 🎶 **La flûte de Pan** (jouer de) : Combien de centimètres mesure le 5e tuyau ? → **12** (Du 1er au 5e tuyau, on retire 4 fois 3 cm.)
- 🌾 **Le lama** (charger) : Combien de lamas pour porter 200 kg de maïs ? → **8** (4 lamas portent 100 kg.)
- 🧶 **Le métier à tisser** (tisser sur) : Combien de fois le motif apparaît-il ? → **15** (80 fils font 10 motifs. Il reste 40 fils.)
- 🔨 **Le mur à finir** (poser une pierre sur) : Combien de tonnes pèsent 10 pierres ? → **25** (2,5 × 10 : le chiffre des unités devient celui des dizaines.)
- ☀️ **Les petits soleils d'or** (ramasser) : 5 objets à ramasser. Cinq petits soleils d'or ! Pour les Incas, l'or, c'était « la sueur du soleil ».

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
