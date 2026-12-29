# Rapport de `toulon-valensole`

**La route est prête, avec un petit dépassement du budget : 153 appels de dessin pour 150, sur 300 m, à Solliès-Toucas (km 15,3 à 15,6).** Tracé, ligne,
390 carreaux, 84 carrés lointains et documents sont faits. `make.py trace` ne reproche rien.

L'idée : remonter les eaux cachées de la Provence, de source en source, de la rade de Toulon au plateau de Valensole.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 124,3 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 850 m | 2 000 m |
| Part qui suit un fil | 68 % | 60 % au moins |
| Traversées de ville | 6 km, 4,8 % : Toulon (km 0,2 à 5,5), Brignoles (km 49 à 49,7) | 20 % |
| Lieux remarquables | 40, en 34 endroits : un tous les 3,7 km | un tous les 15 km |
| Plus long passage sans lieu | 13 km, de la cascade de Barjols (km 72,7) à Montmeyan (km 85,7) | 30 km |
| Plus fort virage du tracé | 27,9 degrés | 30 degrés |

Les fils : le Verdon 15 %, le ruisseau Notre-Dame 10 %, le Gapeau 8 %, l'Argens 7 %, le ruisseau de l'Escarelle, l'Eau Salée, la rivière des Écrevisses et
le Beau Rivé 5 % chacun, le Las et le Caramy 4 % chacun, le ruisseau de Lamanon 2 %.

La route couvre deux tronçons de `reseau.json` :

| Tronçon | De | À | Longueur |
|---|---|---|---|
| Toulon → Brignoles | km 0 | km 49,1, au palais des comtes de Provence | 49,1 km |
| Brignoles → Valensole, par Barjols (km 72,9) | km 49,1 | km 124,3 | 75,2 km |

Le premier tracé avait des virages de plus de 30 degrés ; ils ont été adoucis par programme. Le tracé passe à 171 m au plus de l'ancien, près de la chapelle de
la Gayolle (km 42), où un demi-tour a été retiré ; partout ailleurs, à moins de 20 m. Il est passé de 125 à 124,3 km. Tout ce rapport porte sur le nouveau.

## Les nœuds

La règle : moins de 30° entre le cap d'arrivée d'une route et celui dont repart la suivante, 60° au plus, caps mesurés sur 100 m.

- **`toulon`** : la route en part au cap 311° (nord-ouest). Aucune route n'y arrive : rien à raccorder.
- **`valensole`** : elle y arrive au cap 340° (nord-nord-ouest). Le voyage s'y termine : rien à raccorder.

`raccords.py` ne rend donc aucune ligne pour cette route : ni défaut important, ni mineur.

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 32 à 604 m, 2 403 m de montée en tout.

- **Un seul pic qui n'est pas du décor, au km 9,1**, sur le plateau de Tourris : 33 m au-dessus de ce qui l'entoure. C'est un câble : une ligne électrique
  de 225 kV de la BD TOPO passe à 7 m de là. L'abeille le franchit, et vole pour cela environ 15 m trop haut pendant quelques centaines de mètres. Le tracé n'a
  pas été changé : la ligne barre le plateau, la route doit la croiser (choix de l'agent).
- **Les autres bosses** suivent le relief ou les toits : la butte avant Solliès-Toucas (km 15,8), Méounes (km 25,8 et 29,1), les toits de Brignoles (km 49,2),
  les collines entre Le Val et Correns (km 52 à 57,4), le point haut après Tavernes (km 81), le Vieux Quinson (km 92,8), le village d'Esparron (km 102,3).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Des passages hauts**, là où le sol monte ou descend plus vite que cette pente. Au-dessus du sol, des arbres et des toits, la hauteur médiane est de 15 m ;
  elle atteint 130 m dans le vallon de la Ripelle (km 7,6 à 9), 129 m en descendant sur Valaury (km 13,3 à 14,3), 122 m au km 55,6, 90 m au km 25,4, 86 m
  au km 58, 77 m à Barjols (km 72,3 à 72,8).
- **Aucune plongée dans le décor** : le vol reste partout à 5,5 m au moins au-dessus de ce que la fabrique a relevé.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 244 points ; 108 communes, 125 reliefs, 129 bâtiments, 28 eaux |
| Emplacements d'objets | 409 (40 berges, 56 toits, 313 arbres), au moins 101 demandés |
| Carreaux | 390 : 378 faits, 12 partagés avec `lyon-valensole`, autour de Valensole |
| Carrés lointains | 84 : 35 faits, 49 partagés |
| Poids ajouté | 33,3 Mo (32,9 de carreaux, 0,3 de lointain), soit **0,27 Mo par km** |
| Carreau le plus lourd | `937_6230`, à Toulon : 282 Ko |
| Durées | ligne : 13 min au premier tracé, 1 min 30 au second. Carreaux : pas de durée sûre, la fabrication a été coupée une fois par une erreur 400 passagère de l'IGN, puis relancée |

- **Le plus grand écart sans emplacement d'objet est de 2 968 m, à partir du km 55,1**, dans les collines boisées entre Le Val et Correns ; puis 2 887 m à
  partir du km 75,2, dans les bois des Écrevisses, et 2 410 m à partir du km 102,4, sur le lac d'Esparron. Ni toit ni berge retenue, et les arbres d'un bois
  ne sont pas listés un par un.
- **LiDAR HD comblé par le MNS corrélé** : km 12,5 à 14,7 et km 103,7 à 108,4, dans 11 carreaux.
- **Aucun arbre connu, faute des deux modèles** : km 0 à 1,4 (la base navale et le port) et km 9,4 à 11,3 (plateau de Tourris). Aux km 0,1, 0,6 et 10,8,
  les images montrent pourtant des arbres autour de la ligne : les vides sont des morceaux de carreaux, pas toute la vue. Le détail est dans `sources.md`.
- **La rade** : sept carreaux refaits avec la surface `Mer` ; quatre portent la mer ou un bassin.

## Les gares

Six villages pour 124,3 km, tous les 16,7 à 25 km ; le tableau est dans la feuille de route. `node outils/villages.mjs toulon-valensole --controle` : « 6 villages, every check holds ».

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 50 % (3) | 33 % (2) | 17 % (1) | une fois | 6 |
| Règle, 4 à 7 villages | un au moins | un au moins | un au plus | deux fois au plus | 3 au moins |

- **Les sortes** sont toutes celles que l'outil propose.
- **Les voisins** : aucune route n'arrive à Toulon. À Valensole, les quatre arrivées finissent chacune par une autre sorte : `lyon-valensole` sur les toits, `nice-valensole` en clairière,
  `sisteron-valensole` par un grand mât, celle-ci sur pilotis.
- **Au plus juste** : de Belgentier à La Celle, l'écart fait 25 km tout rond, la limite. La gare de Belgentier est après l'église et non devant : au km 21,38, une maison était sur le toit d'un grand bâtiment que la ligne survole,
  sans doute l'église.
- **La vue au repos la plus basse** est à Montmeyan : 0,8 m au-dessus du sol.
- **Vues de dessus, toutes regardées** : à Montmeyan, la passerelle fait 24 m ; à Châteauvert, trois maisons, la règle en l'air ; à Belgentier, les maisons 4 et 6 débordent de leur toit.
- **Les arbres** : un outil d'atelier, hors du dépôt, qui compare chaque plancher aux cimes et aux toits tels que le moteur les dessine, ne trouve aucun plancher dedans. L'outil du dépôt, seul, ne le voit pas pour une clairière ou une corniche.
- **Pas vérifié** : les villages n'ont été vus que de dessus, pas dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Aucune sorte neuve** proposée, aucun emblème.
- **La ligne pour `SOURCES.md`** : « `toulon-valensole/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Pour `reseau.json`** : Toulon → Brignoles (49,1 km) et Brignoles → Valensole (75,2 km), état et kilomètres inchangés.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 1 639 lieux sur cinq tailles d'écran, puis 450 lieux pendant qu'un niveau de détail en remplace un autre. La
reprise de `dev` faite ensuite ne change, dans le moteur, que deux fichiers d'interface : la mesure n'a pas été refaite.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 402 450, sous la limite de 450 000 | km 70, carreau `943_6275`, ordinateur 1280 × 800 : les bois de l'Eau Salée |
| Appels de dessin | **153, pour 150** | km 15,573, carreau `945_6238`, ordinateur 1280 × 800 : Solliès-Toucas |

**42 vues au-dessus, toutes pour les appels de dessin, toutes entre les km 15,277 et 15,578** : 22 sur ordinateur, 11 sur téléphone couché 844 × 390 et 9 en
844 × 340, ces deux derniers à 151 au plus. Aucune sur téléphone debout, ni pendant un changement de niveau.

## Ce qui se voit dans le jeu

Trente et une images prises, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,1) | L'envol au-dessus de la base navale : les bassins, les grands ateliers, Toulon et ses montagnes. Le sol des quais est en herbe |
| `km-016.jpg` (km 15,5) | L'endroit au-dessus du budget : la descente sur Solliès-Toucas |
| `km-062.jpg` (km 62) | Le vallon Sourn, l'Argens sous les arbres |
| `km-070.jpg` (km 70) | L'endroit le plus lourd en triangles : les bois de l'Eau Salée |
| `km-097.jpg` (km 96,5) | Les basses gorges du Verdon ; un ruban clair sur l'eau, et l'eau qui grimpe sur les berges |
| `km-102.jpg` (km 102,2) | Les toits d'Esparron, puis le lac |

Les autres : Toulon (km 0,6, 0,8 et 5,2), la montée de la Ripelle (km 8,2), Tourris (km 9,1 et 10,8), Valaury (km 14), Belgentier (km 21,2), la plaine de La
Roquebrussanne (km 30,5), Brignoles (km 49,1 et 52), les collines avant Correns (km 56,8), l'Argens (km 64,5), Barjols (km 72,6), le Beau Rivé (km 88,5), les
gorges (km 94,5), Esparron et son lac (km 101,6, 103 et 104), le barrage (km 107), Gréoux (km 111,3), le vallon de Notre-Dame (km 117 et 122,5), l'arrivée
(deux fois, au km 123,2).

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Un ruban clair, taché de brun, au milieu du Verdon et du lac d'Esparron** (km 94,5 à 104 au moins), et plus petit au km 117. L'axe du cours d'eau est dessiné
   à la même hauteur que la surface d'eau. C'est le défaut le plus visible : il court au milieu des plus beaux lieux de la route.
2. **L'eau grimpe en pointes claires sur les berges raides** des gorges et du lac (km 94,5, 96,5 et 103).
3. **Le barrage de Gréoux ne se reconnaît pas** au km 107 : on voit un talus en gradins, sans mur.
4. **Des arbres dans l'eau** : 1 041 arbres isolés sur 201 399 (0,5 %), dont 731 dans une rivière et 234 dans une retenue.
5. **Des quais en herbe** à Toulon, et **la mer nue au loin**, déjà connue.
6. **Un bois qui s'arrête net** au bord d'un carreau (km 117) : le moteur ne garde les arbres que dans les carreaux les plus proches.

## Choix de l'agent

- Tout le tracé : on quitte la mer aussitôt, sans longer la côte ; on passe par le Gapeau plutôt que par la plaine de Cuers ; on suit l'Argens et l'Eau Salée
  jusqu'à Barjols ; on finit par les basses gorges du Verdon.
- L'aller-retour de 2 km dans la baie d'Esparron, pour passer sous le château.
- Le croisement de la ligne électrique du km 9,1, gardé.
- L'adoucissement des virages, plutôt qu'un nouveau dessin.
- Ni un arbre, ni un bâtiment, ni un carreau enlevé ou corrigé pour cacher les défauts ou tenir le budget.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- La longueur, 1,55 fois le vol d'oiseau, est près de la limite de 1,6. S'il fallait couper, la baie d'Esparron serait le détour le plus court à retirer.
- Au fond de la baie d'Esparron, l'abeille tourne vite : jusqu'à 69 degrés d'un point de la ligne au suivant, 100 m plus loin (km 102). Aucun virage du
  tracé ne dépasse pour autant 30 degrés.
- Dans le vallon de la Ripelle et la descente sur Valaury, elle vole à plus de 100 m du décor : on perd le ras des arbres. C'est l'effet de la limite de pente.
- Du km 77,6 au km 86,9, par Tavernes et Montmeyan, aucun cours d'eau n'est suivi : c'est le passage le moins fort de l'idée.
- Au départ, l'abeille survole une base navale. Seules les données publiques de l'IGN y sont montrées.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre et l'église de Valensole n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 123,2.
- Sur les images, le panneau de mesure cache le bas gauche ; les lieux remarquables n'y ont pas été reconnus un par un.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu. Les arbres inconnus n'ont pas été cherchés dans les 12 carreaux déjà dans `dev`.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `toulon-valensole/`, depuis `referentiel/lignes/toulon-valensole/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 378 et + 35, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Toulon → Brignoles (49,1 km tracés pour 35,1 inscrits) et Brignoles → Valensole (75,2 pour 50,6), à passer à l'état fait.
- `docs/passation.md` : l'état de la route, les 153 appels de Solliès-Toucas, et les défauts de l'eau (ruban clair, eau qui grimpe sur les berges).
- Les traductions : les noms des lieux, si le jeu les affiche.
