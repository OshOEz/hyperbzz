# Rapport de `nice-valensole`

**La route est prête, et tient le budget partout.** Tracé, ligne, 507 carreaux, 93 carrés lointains, neuf villages et documents sont faits. `make.py trace` ne
reproche rien. Le défaut important de la relecture est corrigé : dans le bas du Grand Canyon, l'abeille vole maintenant à 49 m au-dessus du fond en médiane, au lieu de
158 m. Il reste un passage haut d'un kilomètre, du km 124,5 au km 125,5 (voir « Dans le Grand Canyon »).

L'idée : quitter l'azur de la mer pour retrouver celui du Verdon, par trois torrents, un col et le fond du Grand Canyon.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 163,6 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 62 % | 60 % au moins |
| Traversées de ville | aucune déclarée | 20 % |
| Lieux remarquables | 79, en 71 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 10,3 km | 30 km |
| Plus fort virage du tracé | 27,9 degrés | 30 degrés |

Les fils : le Verdon 26 %, le Loup 9 %, le Rieu Tort et le Colostre 6 % chacun, la Siagne 5 %, le ravin de Destourbes et le Maïre 4 % chacun, la Siagne de
Pare et le Jabron 2 % chacun. La côte, longée du km 1,3 au km 11,7, n'est pas comptée : l'IGN la donne en morceaux sans nom. Nice et Grasse ne sont pas
déclarées comme villes : ces kilomètres comptent donc contre la part des fils, et la limite tient quand même.

La route couvre trois tronçons de `reseau.json` :

| Tronçon | De | À | Longueur | Inscrite aujourd'hui |
|---|---|---|---|---|
| Nice → Grasse | km 0 | km 41 | 41 km | 29,6 |
| Grasse → Castellane | km 41 | km 94,4 | 53,4 km | 41 |
| Castellane → Valensole | km 94,4 | km 163,6 | 69,2 km | 44,4 |

## Les nœuds

La règle : moins de 30° entre le cap d'arrivée d'une route et celui dont repart la suivante, 60° au plus, caps mesurés sur 100 m.

- **`nice`** : la route en part au cap 69° (est-nord-est), vers la vieille ville. Aucune route n'y arrive aujourd'hui. La Corse (Bastia → Nice) devra y
  arriver entre les caps 39° et 99°, donc par l'ouest ou le sud-ouest, alors qu'elle vient du sud-est : c'est à prévoir dans son dessin.
- **`valensole`** : elle y arrive au cap **290°** (ouest-nord-ouest). Rien n'en repart : pas d'écart à mesurer, donc ni défaut important, ni mineur.
  `raccords.py` ne rend aucune ligne pour cette route.

Les autres arrivées à Valensole, sur les 100 derniers mètres : `sisteron-valensole` au cap 314°, `toulon-valensole` au cap 340°, `lyon-valensole` au cap 100°.
Celle de Nice est à 21° de celle de Sisteron et à 48° de celle de Toulon. `lyon-valensole` arrive presque en face d'elle : 167° d'écart. Une scène d'arrivée
commune ne peut donc pas être composée pour un seul cap ; ce n'est pas propre à cette route.

## Le profil du vol

Regardé sur `controle.jpg`, puis recompté tous les 5 m sur les carreaux, avec les arbres et les toits que le moteur dessine. Le vol va de 15 à 1 249 m, 4 494 m de montée en
tout. L'abeille est en médiane à 35 m du sol, et à 32 m de ce qui est juste sous elle.

- **Aucun pic étroit** dû à une grue ou à un câble, **aucun toit traversé**, aucun carreau absent.
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Deux cimes touchées, au km 15,33 et au km 15,44**, au bord du Loup : l'abeille y passe 0,8 et 0,7 m sous le haut d'un arbre de 24 à 25 m, sur 5 m chaque fois. Le premier est à 5,9 m
  de la ligne, elle n'en effleure que le bord ; le second est à 1,8 m. Au km 24,6, une autre passe à moins de 2 m sous elle. La ligne n'a pas bougé là depuis la relecture. La hauteur est comptée comme un
  cylindre : au bord, la cime réelle est plus basse : avec la forme exacte des arbres, elle n'entre dans aucun des deux, à 6 cm près pour le second. Au km 127,15, elle passe à 1 m d'un arbre de 41,5 m. Même cause que sur d'autres routes, où c'est noté mineur : la taille des arbres que le moteur dessine. Partout ailleurs, 1,8 m au moins.
- **Les grandes plongées et montées** passent loin du décor, là où le sol change plus vite que cette pente :

| Km | Lieu | Hauteur la plus grande au-dessus de ce qui est sous elle |
|---|---|---|
| 28,5 à 32,9 | La montée à Gourdon | 311 m |
| 34,3 à 35,3 | Le vallon après Gourdon | 232 m |
| 36,4 à 38,2 | Vers Magagnosc | 192 m |
| 40,5 à 43,9 | Le vieux Grasse et sa sortie | 176 m |
| 52,4 à 54,3 | La plongée dans la Siagne | 274 m |
| 57,1 à 58,7 | Les gorges de la Siagne | 105 m |
| 64,8 à 66,6 | La cascade de Clars, avant le col de Valferrière | 156 m |
| 81,4 à 86,8 | La Martre et le Jabron, entre deux cols | 163 m |
| 123,8 à 126,8 | Le coude de l'Imbut, dans le Grand Canyon | 114 m |

### Dans le Grand Canyon

Le tracé a été décalé de 45 m au plus aux trois passages que la relecture citait. Hauteur de l'abeille au-dessus du point le plus bas à moins de 50 m d'elle, mesurée tous les 5 m
sur la ligne fabriquée :

| Km | Passage | Médiane | Au plus haut | Part à plus de 100 m | À plus de 60 m |
|---|---|---|---|---|---|
| 111,8 à 112,8 | Le couloir Samson | 57 m | 62 m | 0 % | 33 % |
| 117,1 à 118,1 | La brèche Imbert et la Mescla | 42 m | 60 m | 0 % | 0 % |
| 122,8 à 129,4 | Le bas du canyon, du Styx à Maireste | **49 m** | 124 m | 14 % | 45 % |
| 112 à 132,5 | Tout le Grand Canyon | 41 m | 124 m | 4 % | 21 % |

La promesse du calcul, 49 m en médiane, est tenue. Avant, le même bas du canyon était volé à 158 m, et à plus de 100 m sur 99 % du passage.

**Ce qui reste haut** : du km 124,5 au km 125,5, l'abeille est à 107 m au-dessus de l'eau en médiane, 124 m au plus ; du km 123,8 au km 126,8, presque toujours à plus de 60 m. Le Styx et la voûte
d'Émeraude se voient donc encore d'en haut. Le canyon y est trop serré pour la bande de 20 m que la fabrique doit survoler, même décalée de 45 m.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 638 points ; 317 communes, 164 reliefs, 175 bâtiments, 50 eaux |
| Emplacements d'objets | 553 (149 berges, 58 toits, 346 arbres), refaits avec le filtre des faux arbres, au moins 101 demandés |
| Carreaux | 507 : 492 faits, 15 partagés, autour de Valensole, avec les autres routes qui y finissent |
| Carrés lointains | 93 : 40 faits, 53 partagés |
| Poids ajouté | 51,4 Mo (50,9 de carreaux, 0,5 de lointain), soit **0,31 Mo par km**. Le décalage dans le canyon n'a demandé aucun carreau nouveau |
| Carreau le plus lourd | `1035_6293`, au Cros-de-Cagnes : 266 Ko |
| Durées | ligne : environ 5 min au dernier essai. Carreaux : pas de durée sûre, la fabrication a été coupée plusieurs fois par des erreurs 400 passagères de l'IGN, puis relancée |

- **Le plus grand écart sans emplacement d'objet est de 6,7 km, à partir du km 57**, dans les gorges de la Siagne et le vallon de la Siagne de Pare : ni toit ni
  berge retenue, et les arbres d'un bois ne sont pas listés un par un.
- **LiDAR HD comblé par le MNS corrélé** en sept endroits courts, du km 28,4 au km 48,5 et du km 111,3 au km 120,5 : le détail est dans `sources.md`.
- **23 carreaux portent la mer.**
- **Deux points du relief corrigés à la main**, dans `1002_6291` (0,4 m) et `1034_6292` (0,8 m), pour que deux bords se joignent : voir `sources.md`.

## Le budget du moteur

Mesuré le 2026-12-29 sur la nouvelle ligne par `budget-ligne.mjs`, au pas de 100 m : 1 637 lieux sur cinq tailles d'écran, puis 395 lieux pendant qu'un niveau de détail en remplace un autre.

| Pire vue | Valeur | Limite | Où |
|---|---|---|---|
| Triangles | 420 892 | 450 000 | km 22,9, carreau `1027_6296`, ordinateur 1280 × 800 : les bois des gorges basses du Loup |
| Appels de dessin | 139 | 150 | km 92,1, carreau `984_6310`, ordinateur 1280 × 800 et téléphone couché 844 × 390 : l'arrivée sur le Verdon |

**Aucune vue au-dessus.** Sur téléphone debout : 371 714 triangles et 123 appels au plus.

## Les gares

**Neuf villages et le bout de la route.** `node outils/villages.mjs nice-valensole --controle` : « every check holds ». Les noms, les places
et les raisons sont dans `feuille-de-route.md`.

| Km | Nom | Commune | Sorte |
|---|---|---|---|
| 0 | Galets-de-Miel | Nice | `canopy` |
| 18,1 | Nectar-du-Loup | Roquefort-les-Pins | `stilts` |
| 40,1 | Essence-de-Pollen | Grasse | `roofs` |
| 56,2 | Foux-de-Propolis | Saint-Cézaire-sur-Siagne | `canopy` |
| 72,4 | Haute-Plaine-au-Miel | Séranon | `clearing` |
| 94,1 | Roc-aux-Essaims | Castellane | `canopy` |
| 113,2 | Canyon-au-Nectar | Rougon | `air` |
| 135,2 | Turquoise-au-Miel | Aiguines | `stilts` |
| 150,3 | Colostre-en-Cire | Roumoules | `clearing` |

- **Répartition** : en bas 44 %, entre deux 44 %, en l'air 11 %, cinq sortes différentes. **Un seul écart à la règle** : trois villages dans les arbres (Nice, Saint-Cézaire, Castellane), pour
  deux au plus. La phrase « Écart canopy » de la feuille de route dit pourquoi. Le réseau avec cette ligne : 47, 40 et 14 %.
- **Pourquoi pas une corniche** à Saint-Cézaire ou à Castellane, où le sol la permet : aux treize endroits essayés près des deux gares, elle met de trois maisons à tout le village dans des arbres qui les
  dépassent de 8 à 25 m. L'outil ne le voit pas, car la sorte `ledge` ne regarde pas les arbres.
- **Deux écarts avec la proposition de l'outil**, un de plus que le cahier ne le permet : les toits à Grasse au lieu de la corniche, les arbres à Nice au lieu de la clairière. Sa proposition entière
  sortait de la règle en trois points ; celle-ci, en un seul. Les raisons sont dans la feuille de route.
- **À Turquoise-au-Miel et à Colostre-en-Cire, les gares ont avancé** de 1,78 et 1,86 km le 2026-12-30, pour Les Terrasses du Parfum ([fiche](../../villages/19-calanque.md)) ; le radeau est devenu des pilotis.
- **Plus aucun plancher dans un arbre ni dans un toit**, vérifié place par place aux neuf villages. À Séranon, la corniche du km 73,7 en avait ; la gare est passée dans un pré du km 72,4, 200 m après
  Notre-Dame de Gratemoine. Moustiers n'a pas de gare, à 6 km du lac ; Gourdon non plus, trop près de Grasse.
- **Les neuf vues de dessus ont été regardées** : aucun plancher mal posé. Les moins fournis sont Essence-de-Pollen (3 maisons, avec une passerelle de 30 m), Canyon-au-Nectar (3) et
  Galets-de-Miel (5). À Nectar-du-Loup, des maisons sont presque sous le tube, 40 m plus bas.
- **Voisins** : aucune route n'arrive à Nice, aucune ne part de Valensole ; la règle « jamais deux fois de suite » n'a donc pas de voisin à regarder. Les noms ont
  été comparés à ceux de toutes les routes du réseau, y compris celles qui ne sont pas encore dans `dev`, le 2026-12-29. Qu'aucun lieu réel ne porte ces noms n'a
  pas été cherché.
- **À Nectar-du-Loup, la gare a reculé de 1,9 km**, du mètre 20 000 au mètre 18 110. La tour de l'ascenseur était à 8 m du quai, sans rien entre les deux : le moteur ne dessine pas de
  passerelle pour un village sur pilotis. Et à l'arrêt, une seule maison se voyait. Entre les mètres 15 060 et 25 060, regardés tous les 20 m, les pilotis ne tiennent qu'à ces deux endroits. Ici, la tour
  touche le quai, et quatre maisons se voient depuis l'auberge, la vue tournant tout autour. Même sorte ; vu dans le jeu.
- **À Roc-aux-Essaims, la gare a avancé de 100 m**, du mètre 94 040 au mètre 94 140. Une maison était sur le carreau voisin, que le jeu dessine simplifié sur ordinateur : elle pendait
  au-dessus de la rivière. Tout le village est maintenant sur le carreau de la gare, à 66 m du bord au moins. Même sorte ; vu dans le jeu.
- **Deux villages sont lourds** : 281 pièces à Nectar-du-Loup, 318 à Essence-de-Pollen, pour 320 au plus.
- **Aucune sorte neuve proposée.**

## Ce qui se voit dans le jeu

Vingt-deux images prises le 2026-12-29 sur la nouvelle ligne, avec le filtre des faux arbres, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de
console.

| Image | Ce qu'on voit |
|---|---|
| `km-002.jpg` (km 1,6) | La baie des Anges : la mer, la plage et le front de mer jusqu'à l'aéroport |
| `km-023.jpg` (km 22,9) | L'endroit le plus lourd : les bois des gorges basses du Loup |
| `km-032.jpg` (km 32) | L'arrivée sur Gourdon, au bout de son éperon |
| `km-126.jpg` (km 126) | Dans le Grand Canyon, entre ses parois, le Verdon en bas ; au fond, l'eau qui grimpe sur le rocher |
| `km-133.jpg` (km 133,2) | La sortie du canyon sur le lac de Sainte-Croix |
| `km-139.jpg` (km 139,4) | Moustiers sous sa montagne |

Les autres : le pont du Var (km 8,5), Villeneuve-Loubet (km 15,4), la plaine de Séranon (km 72,2), Castellane (km 93,9), le couloir Samson (km 112,2), la brèche Imbert (km 117,6), la Mescla (km 118),
sept autres vues du canyon et du Verdon (km 122,6, 123,9, 124,6, 125,3, 127,1, 128,5 et 130,5), Riez (km 154,2) et l'arrivée (km 162,6). Dans le canyon, les parois montent maintenant plus haut que l'abeille
sur presque toutes ces images. Celles de la colline du Château, du Haut-de-Cagnes, de Grasse, de la Siagne, de Clars et de Saint-Jean, prises avant le filtre, n'ont pas été refaites : la ligne n'y a pas bougé.

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Les faux arbres : réglé.** Le filtre venu de `dev` ne plante plus 1 747 arbres isolés sur 311 245, dans l'eau, sur un pont ou au-dessus de 42 m. Au km 8,5, le Var et le pont Napoléon III sont
   nets. Treize arbres de 40 à 42 m restent.
2. **Des façades trop hautes à Moustiers et à Grasse** : l'IGN compte la hauteur depuis le bas de la pente. Vingt-deux bâtiments sur 200 à Moustiers et 54 sur 1 234
   à Grasse dépassent de plus de 5 m ce que le relevé des arbres et des toits mesure au plus haut (11 m au pire à Moustiers). Moustiers y perd son air de village.
3. **Une plage en herbe** à Nice, sans galets : aucun carreau ne dit où sont les plages.
4. **Des falaises vertes** : la roche du Verdon et de Moustiers est couverte d'herbe, avec quelques traînées brunes.
5. **L'eau du Verdon mal posée** : un trait blanc en pointillé au milieu (km 101,3 et 117,6), l'eau qui grimpe au pied du Roc (km 93,9) et sur les parois du canyon : au km 112,2, 117,6 et 125,3, elle
   monte la pente comme une cascade. L'abeille vole maintenant assez bas pour que cela se voie. C'est le défaut le plus visible de la route.
6. **Un bâtiment de 28 m au km 7,5**, à 67 m de la ligne, là où le LiDAR HD ne voit rien : sans doute plus récent que le relevé.

## Choix de l'agent

- Tout le tracé, et l'idée des deux azurs : la baie des Anges longée jusqu'au Cros-de-Cagnes, le détour par Gourdon, la Siagne plutôt que la route des crêtes, le
  Grand Canyon pris par le fond, le Maïre et Moustiers plutôt que la rive sud du lac.
- Le tour de la colline du Château au départ, qui fait repasser à 200 m du point de départ.
- Nice et Grasse non déclarées comme villes.
- Le décalage de 45 m au plus dans le Grand Canyon, et le kilomètre qui reste haut, accepté tel quel.
- Les gares, leurs sortes et leurs noms, sauf les deux nœuds ; trois villages dans les arbres plutôt que des maisons plantées dans des cimes.
- Ni un arbre, ni un bâtiment, ni un carreau enlevé pour cacher les défauts.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **Le coude de l'Imbut**, du km 124,5 au km 125,5 : pour descendre plus bas, il faudrait survoler une bande plus étroite que 20 m, donc changer la fabrique. Je ne le propose pas pour un kilomètre.
- La longueur, 1,56, est près de la limite de 1,6, et la part des fils, 62 %, près de celle de 60 %.
- À Moustiers, l'abeille tourne de 113 degrés d'un point de la ligne au suivant, 100 m plus loin (km 139,9), puis de 73 degrés à Gourdon (km 32,3). Aucun virage
  du tracé ne dépasse pour autant 30 degrés, et les gares sont loin de là.
- 6,7 km sans emplacement d'objet dans les gorges de la Siagne.

## Les défauts de la relecture, et leur suite

| Défaut | Suite |
|---|---|
| Important : l'abeille à 158 m au-dessus du fond, du km 122,7 au km 128,9 | **Corrigé** : 49 m en médiane, 124 m au plus. Un kilomètre reste haut |
| Mineur 1 : deux bosses, au couloir Samson et à la brèche Imbert | **Corrigé** : 62 et 60 m au plus, au lieu de 124 et 116 m |
| Mineur 2 : des virages de 113° à Moustiers et de 73° à Gourdon | Reste, dit dans les doutes |
| Mineur 3 : des passages très hauts hors du canyon | Reste : c'est la limite de pente de la fabrique, voir le tableau du vol |
| Mineur 4 : la cascade de Clars vue de dessus | Reste ; la feuille de route le dit |
| Mineur 5 : le col de Valferrière n'est pas le point le plus haut | **Corrigé** dans la feuille de route : c'est l'épaule qui le suit, au km 68,4 |
| Mineur 6 : La Garde appelée « hameau » | **Corrigé** : « le village » |
| Mineur 7 : de beaux lieux manqués (cascade de Courmes, Saint-Paul-de-Vence, barrage de Chaudanne) | Reste : à 1,56 pour 1,6 au plus, il n'y a plus de place pour un détour |
| Mineur 8 : 6,7 km sans emplacement d'objet dans la Siagne | Reste |
| Mineur 9 : les noms des villages non comparés aux lieux réels | Reste, dit plus bas |
| Mineur 10 : des défauts du moteur et des données | Les faux arbres sont réglés ; les façades, les falaises vertes et l'eau restent |

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre n'a pas été vu ; les villages n'ont été vus que sur les vues de dessus, pas dans le jeu.
- Sur les images, le panneau de mesure cache le bas gauche ; les lieux remarquables n'y ont pas été reconnus un par un.
- Les images sont de jour, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu. Les arbres inconnus n'ont pas été cherchés dans 13 carreaux, faute de fichier brut.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `nice-valensole/`, depuis `referentiel/lignes/nice-valensole/sources.md` ; les totaux de `carreaux/` et `lointain/`
  (+ 492 et + 40, moins ce que les routes voisines auront déjà apporté) ; et la ligne des gares : « `nice-valensole/villages.json` et `sites.json` : villages
  inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` (non touché) : Nice → Grasse, 41 km ; Grasse → Castellane, 53,4 km ; Castellane → Valensole, 69,2 km ; les trois passent
  de `todo` à `reviewed` une fois la route relue.
- `docs/passation.md` : l'état de la route, et l'eau qui grimpe sur les parois du Verdon, à joindre aux défauts de l'eau du moteur.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
