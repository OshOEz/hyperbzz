# Le village : huit façons de se poser sous une gare — conception révisée (2026-12-28)

**État : troisième version. OshOEz a tranché toutes les questions et demandé le plan ; un relecteur « constructeur » a dit « oui après corrections », elles sont faites. La règle et l'outil (lot V2) sont construits ; leurs écarts à ce document, tous des choix de l'agent, sont inscrits ici, en section 2 (« Ce que la construction a changé »).** Ce qui est entre guillemets et attribué à
OshOEz vient de lui ; tout le reste est un **choix de l'agent**, avec le coût de l'autre option quand il y en a une. Les fichiers et lignes cités sont ceux de
`feat/animations` à `3adc3db`, après sa réunion avec `dev`, sauf dans l'annexe. Les mesures viennent de scripts hors du dépôt, sur les vrais carreaux, avec les fonctions du moteur. L'essai de la règle, hors du dépôt lui aussi, est repris dans le plan (`docs/superpowers/plans/2026-12-28-village-v1-v2.md`).

## 0. La réponse courte

- **Aucune gare ne bouge. C'est le village qui s'adapte à ce qu'il y a dessous** : une clairière, un toit, une cime, l'eau, une pente, le vide.
- **Huit sortes, un seul jeu de pièces** : la même auberge, les mêmes maisons-ruches, les mêmes planches. Ce qui change : ce qui porte, et l'engin qui descend.
- **Un seul engin, cinq habits** : une nacelle et un pot de miel en contrepoids, sur un trajet. Cabine, panier à linge, poignée de tyrolienne, wagonnet, bac.
- **La règle vaut pour toute la France** : sur 194 lieux des trois lignes fabriquées, 182 permettent autre chose que « en l'air ». Appliquée seule aux seize villages, elle redonne le tableau de la section 3, sauf Saint-Paul-Trois-Châteaux, posé à la main (lot V3).
- **Mirabeau** a la plus haute tour, et c'est la tour elle-même qui est habitée. Gare en place, **122 m** (tranché par OshOEz ; section 7).
- **Deux ou trois vraies abeilles** dans chaque village, d'un modèle léger fait par le code : 2 appels de dessin pour toutes.

## 1. Ce qui a changé après les réponses d'OshOEz

| Sujet | Première version | Maintenant | D'où vient le changement |
|---|---|---|---|
| Les gares | Huit déplacées de 40 à 580 m | **Aucune.** Orange garde ses 100 m d'avant | OshOEz : non |
| Les sortes | Trois : sol, pilotis, air | **Huit**, en trois étages | « des innovations, des nouveautés » |
| La règle | Pour seize villages | Pour n'importe quel lieu, avec un équilibre par ligne et par réseau | « Une réflexion globale et non locale » ; « pas trop en l'air, pas trop à terre » |
| Vienne | En l'air | En l'air | OshOEz : oui |
| Mirabeau | En l'air | Le grand mât, 122 m, gare en place | OshOEz |
| La règle | Un texte | Des seuils, une fonction, un essai qui redonne les seize | Le relecteur |
| Saint-Paul-Trois-Châteaux | Cime (2e version) | **Clairière** | La règle, appliquée seule : une clairière à 4 m de passerelle |
| Consigne d'attente | Poser les gares sans la sorte | **Aucune gare avant l'outil** | L'orchestrateur |
| Habitantes | Parties butiner | Deux ou trois, à leurs affaires | OshOEz |
| Emblèmes | Seize | Seize | OshOEz : oui |
| Descendre | Un ascenseur | Un engin par sorte | L'accès suit la sorte |
| Nouveau | — | Des consignes pour le traceur (section 6) | « ajouter dans les consignes de carto » |

Gardé : la gare, la porte et son gag, l'auberge, les poses, la cabane suspendue devenue auberge de fortune, le retour à la terrasse, `kind` et `emblem` dans les données.

## 2. La famille des sortes

Trois étages. L'équilibre se compte par étage, la variété par sorte.

| Étage | Sorte (`kind`) | On l'appelle | Le terrain qui l'appelle | L'engin | Ce qu'elle a de neuf |
|---|---|---|---|---|---|
| **En bas** | `clearing` | La clairière | Sol sec et dégagé, 1,2 m de dénivelé au plus sous chaque plancher | Tour et cabine | On voit la tour entière depuis sa chaise |
| | `mast` | Le grand mât | Une clairière, mais plus de 60 m plus bas | La plus longue cabine | **La tour est le village** : on descend devant les portes |
| | `stilts` | Les pilotis | Une rivière, un lac, un étang | Tour et cabine | Le plongeoir : la dernière planche la renvoie jusqu'à sa chaise |
| | `barge` | La péniche | Un plan d'eau de 60 m de large au moins | Un bac pendu à une potence | **Le sol bouge** : tout se balance d'un degré, elle, sa tasse et la lampe |
| **Entre deux** | `roofs` | Les toits | 60 % de toiture sous le plancher | Un panier à linge | On vit parmi les cheminées, linge tendu entre deux toits |
| | `canopy` | La cime | Des couronnes d'arbres sous la moitié du plancher | Une poignée de tyrolienne | On arrive **dans** les feuilles ; seules les antennes dépassent |
| | `ledge` | La vire | Une pente : 2,6 m de dénivelé au moins sous le seul plancher de l'auberge (22° et plus) | Un wagonnet sur rail | Les maisons en escalier ; la vue d'un seul côté, immense |
| **En haut** | `air` | Le lampion | Rien de ce qui précède, ou une vue qui le mérite | Aucun : elle descend en volant | Le vide ; « Attention à la marche » |

### Ce que « le terrain permet » veut dire

Une seule fonction le dit, dans `commun/sites.ts`, appelée par l'outil, son contrôle et les tests. Le jeu ne l'appelle jamais : il lit `sites.json`.

```ts
export function terrain(line: Line, tileOf: (key: string) => Tile | null, treesOf: (key: string) => Tree[]): Terrain;
export function optionsAt(terrain: Terrain, s: number): Option[];                   // the kinds that hold at a station, with their places
export function choose(stations: Station[], network: Count, before: Kind[], after: Kind[]): { kinds: Kind[]; told: string[] };
// before: the last kind of every line that ends where this one begins; after: the first kind of the line that begins where it ends
type Tree = { x: number; y: number; r: number; height: number };                    // Lambert-93, metres; r: of the crown
```

**Le relevé** : chaque carreau est lu mètre par mètre. Est *bâti* un contour de `buildings` ; *route*, une route qui a une largeur, plus 0,5 m de chaque côté (un chemin sans largeur est permis), et un ruisseau permanent (6 m) ; *eau*, un `basins` ; *arbre*, la couronne d'un arbre tel que
le moteur le plante (les instances de `buildTile`, sans les formes `row` et `shade`, la seconde n'étant qu'une ombre du nouveau moteur) ; *rang*, une culture dessinée en rangs (vigne exclue : elle ne l'est pas ; lavande, blé, maïs). La hauteur du toit est celle de l'égout plus 1,5 m ; l'égout est à la hauteur du bâtiment au-dessus du pied moyen, **3 m quand l'IGN ne la donne pas**, et à 2 m au moins au-dessus du pied le plus haut.

| Sorte | Ce qu'il faut sous le plancher | Part du plancher | Niveau du plancher | En plus |
|---|---|---|---|---|
| `clearing` | ni bâti, ni route, ni eau, ni arbre, ni rang | 100 % | sol le plus haut + 0,15 m | dénivelé de 1,2 m au plus sous chaque plancher |
| `mast` | comme `clearing` | 100 % | idem | trajet de plus de 60 m |
| `stilts` | eau, sans bâti, route ni arbre | 100 % | eau + 2,2 m | — |
| `barge` | comme `stilts` | 100 % | eau + 0,6 m (le pont) | 60 m de large au moins, au plus étroit |
| `roofs` | bâti | 60 % | toit le plus haut + 0,3 m | 6 m d'écart au plus entre les toits, sous **chaque** plancher |
| `canopy` | arbre, sans bâti ni eau | 50 % | cime la plus haute + 0,3 m | 14 m d'écart au plus, sous **chaque** plancher |
| `ledge` | ni bâti, ni route, ni eau | 100 % | sol le plus haut + 0,3 m | 2,6 m de dénivelé **au moins** sous l'auberge |

**Les places**, dans les axes de la gare (à droite, en haut, devant) :

| Place | Où on la cherche |
|---|---|
| L'arrivée de l'engin, 2,8 × 2,8 m | Sous le bord du quai (7,4 m à gauche, 1,4 m devant), puis tous les 2 m jusqu'à **36 m**, à gauche seulement. La première qui convient est gardée |
| La passerelle | En ligne droite, à la hauteur du quai, 1,5 m au moins au-dessus de tout ce qu'elle survole |
| L'auberge, 4,5 × 5,7 m | 4 à 10 m derrière l'arrivée, de 6 m à sa gauche à 4 m à sa droite ; la plus proche de (7,5 m derrière, 1,5 m à gauche) ; 3,6 m au moins sous le quai ; **jamais sur l'arrivée de l'engin** |
| La vue au repos | L'œil, à 5,2 m de sa chaise, droit derrière elle comme la vue habituelle et tourné de 20 et 40° de chaque côté, avec 0,7 m autour : rien ne monte à plus de 0,3 m au-dessus de la chaise |
| `turn` | À 6 m d'elle, tous les 10°, avec la même marge : jusqu'où la vue peut tourner de chaque côté avant qu'un arbre la bouche, ou qu'elle entre là où l'engin descend. Absent, elle tourne partout |
| Les maisons, 3,2 × 3,2 m | 8 à 28 m devant l'auberge, dans un éventail de 1,3 rad de chaque côté ; à 5,5 m les unes des autres, à 4,2 m de l'arrivée ; 14 m au plus au-dessus ou au-dessous d'elle ; **3,2 m au moins sous le quai**. **Quatre au moins** |
| Sous le tube | Un plancher qui passe sous le tube (de 3,3 m à gauche à 5,1 m à droite de la ligne) est à 7,9 m au moins sous la ligne |
| Le trajet | 60 m au plus, sauf `mast` |

**Ce que la construction a changé** (V2, 2026-12-28 ; choix de l'agent, les seize sortes n'en changent pas) :

| Écart | Pourquoi |
|---|---|
| L'écart entre deux toits ou deux cimes vaut sous tout plancher, plus seulement sous l'auberge | À Valence, à Tain et à Roussillon, presque toutes les maisons avaient un bord au-dessus de 10 à 25 m de vide. Reste 2 m au plus sous les maisons des toits, 10 m à Roussillon |
| Aucun plancher à moins de 7,9 m sous le tube | À Manosque, il restait 0,35 m entre un toit et le tube : la plus haute maison fait 3,6 m, le tube descend à 3,75 m |
| L'auberge ne se pose pas sur l'arrivée de l'engin | De 4 à 10 m derrière, elle pouvait la chevaucher de 1,2 m : la cabine serait tombée dans la terrasse |
| Une sorte n'est permise que si l'auberge, trois maisons **et l'emblème** ont leur place | Une option sur trente environ n'en avait pas. Roussillon y perd les toits, Loriol la clairière |
| Le lampion a ses places fixes, et la gare ne le permet que si elles ne touchent rien, à 0,5 m près | La règle proposait un village en l'air là où il aurait touché un arbre ou un toit |
| Les lampions : 15 % des villages au plus, dès 8 villages | À 12, l'arrondi en donnait deux (17 %), hors de la fourchette |
| La phrase due commence par « Écart <mot> : » | Sinon l'outil la confond avec le tableau des villages, qui nomme déjà toutes les sortes |
| L'emblème est unique sur tout le réseau ; sans lui, la ruche en paille | Les seize d'aujourd'hui sont pris par Lyon → Valensole |
| Un seul grand mât par ligne : le contrôle refuse le second | La règle le disait, le contrôle le tient |
| La vue au repos se vérifie dans cinq directions, plus en un point, et de plus bas | Saint-Paul : à 5 m d'elle, la vue était dans un arbre pour 20 directions sur 36. Les seize sortes n'en changent pas ; Montélimar n'a plus de clairière, et celles de Valence, de Tain et d'Orange s'éloignent |
| `turn` : la vue s'arrête où un arbre la bouche (lot V3) | À Roussillon, Entraigues et Mirabeau, un arbre bouche 5 à 8 directions sur 36, toutes derrière elle. À Entraigues, Valence et Manosque, l'auberge est si près de l'arrivée que la vue passerait entre les montants de la tour |
| Saint-Paul-Trois-Châteaux est une cime, posée à la main (lot V3) | Sa clairière est un trou entre des arbres de 10 m. L'écart permis une fois par ligne ; sa phrase est dans la feuille de route |

### Les croquis

```text
 CLAIRIÈRE                 GRAND MÂT                   PILOTIS
 ══[P]════                 ══[P]════                   ══[P]════
    ├┬┐                       ├┬┐⬡ « rien »              ├┬┐
    │╳│                       │╳│                         │╳│
    │●│                     ⬡ │╳│ « rien non plus »       │●│
    │╳│   ⬡   ⬡⬡            🐝│●│⬡                 ┌────┐ │╳│   ⬡    ⬡⬡
 elle╳│  ⬡⬡  emblème          │╳│ « toujours rien »│elle├─┴┬┴┬──┴┬┬──┴┬─
 ▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔▔          elle╳│ ⬡ « le village » ┴┬──┬┘≈≈┃≈┃≈≈≈┃┃≈≈≈┃≈

 PÉNICHE                   TOITS                       CIME
 ══[P]═╤══                 ══[P]═╤══                   ══[P]════
       │ potence                 │ corde                    ╲ tyrolienne
      ┌┴┐ bac                  ┌─┴─┐ panier                  ╲●
   ⬡  └─┘   ⬡⬡  ▣           ⬡  └───┘  ⬡⬡                 ⬡  ▔▔▔▔▔  ⬡
 ╲▁▁elle▁▁▁▁▁▁▁▁╱          ╱▔╲elle▁▁╱▔▔╲~~linge~~╱▔╲    ♣♣♣elle♣♣♣♣♣♣♣
 ≈≈≈≈≈≈≈≈≈≈≈≈≈≈≈≈           ▇▇▇▇▇▇▇ ▇▇▇▇▇  rue  ▇▇▇▇      ┃  ┃   ┃  ┃

 VIRE                      LAMPION
 ══[P]════                 ═╤═╤═[P]═╤══╤═
     ╲●rail                 ⬡ │ quai │  ⬡
  ⬡   ╲                       ⬡ ┌────┐ ⬡⬡
  ▔╲⬡  ╲                        │elle│
    ▔▔╲elle▁                    └────┘╷ échelle : trois mètres,
       ▔▔▔▔▔╲                         ╷ puis plus rien
```

### Les pièces, partagées par toutes

Tout est en boîtes, dans un seul `InstancedMesh` à couleur par exemplaire par village, comme le quai et la terrasse (`terrace.ts:51`).

| Pièce | Dessin | Sert à |
|---|---|---|
| L'auberge | Celle de `terrace.ts`, sans changement ; ses deux haubans (ligne 29) seulement en l'air | les huit |
| La maison-ruche | La silhouette de l'icône (section 8), une à trois alvéoles, porte ronde trop petite, planche d'envol. Étages, bois, violet du toit et penchant tirés d'une graine faite de l'`id` (`mulberry32`) | les huit |
| Les planches | Passerelles de deux planches, entre deux maisons à moins de 1,5 m de dénivelé | toutes sauf `air` |
| Les appuis | Un poteau, étiré : pieu dans l'eau, jambe jusqu'au sol sous la cime, cale sur un toit, équerre contre la pente, fil sous le tube | toutes |
| La tour | Quatre montants étirés, un cadre de ruche et une croix tous les 3,5 m, toit violet, poulie en hexagone | `clearing`, `mast`, `stilts` |
| **L'engin** | Une nacelle, un pot de miel de 0,9 m, une corde, un trajet de deux points | toutes sauf `air` |
| L'emblème | 6 à 12 boîtes, 2 à 3 m | les huit |
| La coque | Dix boîtes en fuseau, une rambarde, un anneau | `barge` |

Un fil à linge est tendu là où il y a deux appuis à 4 m : des **chaussettes rayées, par six**.

**Ajouter une sorte plus tard** : une ligne dans une table (son étage, son terrain, ses appuis, l'habit de l'engin, le détail de l'icône, son gag), et son test de terrain dans l'outil. Aucun
acte, aucune autre pièce à refaire. Idées gardées pour les lignes à venir, **pas construites** : sous l'arche d'un grand pont ou d'un aqueduc ; un col, dans la
neige l'hiver ; une dune ; une écluse, où tout le village monte et descend ; un château d'eau ; une carrière. Au plus **une sorte neuve par ligne**, et seulement si son terrain y est.

**Écartées** : le village sur un monument (on ne construit pas sur ce qu'on vient admirer) ; sous terre (rien à voir, pas de carreaux dessous) ; roulant, sur une route (il faudrait le suivre) ; un ballon captif (c'est le lampion, en plus cher).

## 3. Les seize villages

> **Dépassé le 2026-12-29** : la ligne passe par les vrais lieux des photos, et huit sortes ont changé, dont **Mirabeau, qui perd le grand mât** au profit de Cavaillon. Le tableau à jour est dans [lieux.md](../../villages/lieux.md), « Fait » ; les raisons dans `referentiel/lignes/lyon-valensole/feuille-de-route.md`.

Gares à leur place d'aujourd'hui. « Trajet » : hauteur que l'engin descend. « Passerelle » : du quai au départ de l'engin. « Aussi possibles » : les autres sortes permises, avec leur passerelle. Mesures de l'outil construit : `node outils/villages.mjs lyon-valensole --options`.

| # | Village | Sorte | Trajet | Passerelle | Aussi possibles | Pourquoi, selon la règle de la section 4 |
|---|---|---|---|---|---|---|
| 1 | Lyon, *Traboule-Miel* | **clairière** | 30 m | 0 m | aucune | Seule possible |
| 2 | Vienne, *Gradins-Dorés* | **lampion** | — | — | cime 9, vire 0 | La plus belle pente de la ligne après Mirabeau : 114 m. C'est aussi le choix d'OshOEz |
| 3 | Roussillon, *Tuile-Rousse* | **cime** | 17 | 22 | clairière 0 | Pas encore servie |
| 4 | Sarras, *Boucle-d'Ambre* | **péniche** | 6 | 0 | pilotis 0 | Le terrain le plus rare |
| 5 | Tain, *Vigne-Bourdonne* | **toits** | 28 | 13 | clairière 22, cime 3 | Pas encore servis |
| 6 | Valence, *Essaim-du-Midi* | **cime** | 15 | 2 | clairière 12, toits 17 | Presque sous le quai |
| 7 | Loriol, *Gué-des-Butineuses* | **pilotis** | 30 | 0 | péniche 0, cime 26, clairière 30 | Pas encore servis |
| 8 | Montélimar, *Nougat-la-Ruche* | **toits** | 12 | 3 | aucune | Seule possible |
| 9 | St-Paul-Trois-Châteaux, *Trois-Alvéoles* | **cime** | 15 | 4 | clairière 7 | **Posée à la main** : la règle dit clairière, mais c'est un trou entre des arbres de 10 m |
| 10 | Orange, *Arc-en-Cire* | **toits** | 24 | 0 | clairière 22, cime 8 | La cime précède |
| 11 | Entraigues, *Entre-deux-Nectars* | **clairière** | 18 | **32** | toits 12 | Les toits précèdent ; le nom aime la longue passerelle |
| 12 | Cavaillon, *Pollen-les-Melons* | **lampion** | — | — | grand mât, 85 m | Tout est à plus de 60 m dessous, et le mât est à Mirabeau |
| 13 | Mérindol, *Rive-Bourdonnante* | **vire** | 18 | 22 | pilotis 0, péniche 0, clairière 30 | Pas encore servie ; seule vire de la ligne |
| 14 | Villelaure, *Château-Propolis* | **clairière** | 17 | 0 | aucune | Seule possible |
| 15 | Mirabeau, *Passe-du-Dard* | **grand mât** | **122** | 8 | aucune | Le plus long trajet de la ligne. C'est aussi le choix d'OshOEz |
| 16 | Manosque, *Mont-Nectar* | **toits** | 7 | 0 | clairière 20 | Droit sous le quai |

**L'équilibre.** En bas : 6 (38 %). Entre deux : 8 (50 %). En l'air : 2 (12 %). Huit sortes sur huit, jamais deux fois la même de suite ; toits quatre fois (25 %), clairière et cime trois.

**L'emblème** de chacun, un objet de 2 à 3 m, sérieux et un peu absurde :

| Village | Emblème | Village | Emblème |
|---|---|---|---|
| Traboule-Miel | Un passage voûté qui ne mène nulle part | Trois-Alvéoles | Trois alvéoles : deux pleines, une à louer |
| Gradins-Dorés | Trois gradins et un siège réservé | Arc-en-Cire | Un arc de triomphe en cire, un peu fondu |
| Tuile-Rousse | Une tuile de 3 m, coincée dans la cime | Entre-deux-Nectars | Deux fontaines à nectar, dos à dos |
| Boucle-d'Ambre | L'anneau d'ambre où la péniche est amarrée | Pollen-les-Melons | Un melon, une tranche en moins |
| Vigne-Bourdonne | Une grappe d'hexagones violets | Rive-Bourdonnante | Une cloche de brume (muette) |
| Essaim-du-Midi | Un cadran solaire bloqué sur midi | Château-Propolis | Un donjon plus petit que l'auberge |
| Gué-des-Butineuses | Six bottes de pêche alignées | Passe-du-Dard | Un dard géant, planté au pied du mât |
| Nougat-la-Ruche | Une barre de nougat, croquée | Mont-Nectar | Un pot de miel au sommet d'un tas de pots |

## 4. L'équilibre, d'une ligne et du réseau

Le réseau fera 5 755 km en 26 routes et 70 tronçons (`referentiel/reseau.json`, `origin/dev`) : **environ 290 villages**.

**La règle qui choisit**, sans jugement de goût : la même entrée donne toujours la même sortie. *n* est le nombre de villages de la ligne.

1. **Réserver le grand mât** : la gare au plus long trajet de plus de 60 m. Un par ligne, dix sur le réseau.
2. **Réserver les lampions**, *n* / 8 arrondi, et 15 % de *n* au plus dès 8 villages (2 pour 14 à 19, 1 pour 4 à 13, 0 pour 3 et moins) : d'abord les gares où rien d'autre ne tient ; puis, parmi celles où un lampion a la place, pour compléter, **celles où le sol tombe le plus** dans un rayon de 150 m, à deux conditions : la gare permet au moins deux autres sortes (grand mât à part), et aucune voisine n'est déjà en l'air. C'est ainsi qu'on est en l'air *exprès* : là où la vue vaut le vide.
3. **Les autres, dans le sens du voyage.** Retirer la sorte du voisin d'avant (au premier village : la dernière sorte de **toutes** les routes qui finissent à ce nœud), celle du voisin d'après s'il est déjà fixé ou n'en permet qu'une (au dernier : la première sorte de la route suivante, si elle existe), et celles au plafond (30 % de *n* pour 8 villages et plus ; deux fois de 4 à 7 ; une fois sinon). Puis prendre **la plus petite note** :
   note = fois déjà servie sur la ligne + passerelle en mètres / 24 + 4 × sa part du réseau. *Vingt-quatre mètres de passerelle pèsent autant qu'un village de la même sorte.*
4. **À égalité**, le terrain le plus rare : vire, péniche, pilotis, cime, toits, clairière.
5. S'il ne reste rien à l'étape 3, on lève le plafond, puis l'interdit du voisin (d'abord celui d'après, qui n'a pas d'autre sorte, puis celui d'avant), et l'outil l'écrit.

**Une main peut passer outre une fois par ligne**, pour un lieu ou un nom qui appelle une autre sorte permise, avec une phrase dans la feuille de route. Lyon → Valensole n'en a pas besoin : les deux choix d'OshOEz, Vienne en l'air et Mirabeau en tour, sortent de la règle.

**Essayé** : `essai.ts` applique la règle seule aux seize gares et compare au tableau. Et sur les trois lignes fabriquées, un lieu tous les 3 km, sans rien choisir :

| Ligne | Lieux | Clairière | Cime | Toits | Pilotis | Péniche | Vire | Mât | Une seule sorte | Aucune |
|---|---|---|---|---|---|---|---|---|---|---|
| Lyon → Valensole | 105 | 86 | 54 | 24 | 10 | 8 | 10 | 2 | 32 | 8 |
| Chartres → Paris | 37 | 29 | 30 | 8 | 10 | 6 | 2 | 0 | 2 | 2 |
| Paris → Sens | 52 | 27 | 26 | 6 | 28 | 22 | 4 | 0 | 6 | 2 |

**Ce qu'elle donne quand les gares sont posées à l'aveugle**, six tirages par ligne : Lyon → Valensole, 41 à 59 % en bas, 29 à 47 % entre deux, 12 % en l'air, une à trois répétitions de suite. Chartres → Paris (6 villages), 33 à 67 % en bas, aucune répétition. Paris → Sens (8 villages), 38 à 75 % en bas : un fleuve tire vers l'eau.
**Conclusion : la règle ne suffit pas, il faut aussi choisir la gare.** C'est pourquoi le traceur, qui pose des gares neuves, regarde dessous avant de les fixer (6.1).

| | 8 villages et plus | 4 à 7 | 2 ou 3 | 1 | Le réseau |
|---|---|---|---|---|---|
| En bas | **35 à 50 %** ; limite 60 % | un au moins | — | — | 35 à 50 % |
| Entre deux | **35 à 55 %** ; limite 25 % | un au moins | — | — | 35 à 55 % |
| En l'air | 5 à 15 %, jamais deux de suite | un au plus | aucun, sauf si rien d'autre ne tient | idem | 5 à 15 % |
| Une même sorte | 30 % au plus | deux fois au plus | une fois | — | 25 % au plus |
| Sortes différentes | cinq au moins | trois au moins | toutes différentes | — | les huit |
| Deux fois la même de suite | jamais | jamais | jamais | — | ni d'une ligne à la suivante |

La fourchette en gras est la cible. Entre la cible et la limite, on l'accepte **avec une phrase d'explication** dans la feuille de route ; au-delà de la limite, on déplace une gare. Lyon → Valensole est dans la cible.

*L'autre option*, tirer la sorte au hasard parmi les possibles : plus simple ; surtout des clairières et des cimes, et la vire presque jamais.

## 5. Descendre et remonter

**Un seul mécanisme** : une nacelle va d'un point haut à un point bas, le pot de miel fait le chemin inverse, elles se croisent au milieu. Le trajet est vertical ou oblique. Une valeur, `lift` (0 en haut, 1 en bas), à côté de `door` dans `Cue` et `Staged` (`acts/act.ts:12-14`).

| Sorte | L'habit | Son gag, la première fois qu'on rencontre cette sorte | En remontant |
|---|---|---|---|
| clairière | Cabine | Plaque « Défense de voler ». Elle entre en volant ; la cabine descend **sans elle** ; elle plonge et la rattrape | Pieds posés, ailes repliées, très droite |
| pilotis | Cabine | La dernière planche plie, et la renvoie jusqu'à sa chaise | Elle la teste du bout du pied |
| péniche | Bac | Elle se pose : tout le bateau penche, la tasse glisse, elle la rattrape sans regarder | La péniche se redresse, soulagée |
| toits | Panier à linge | Elle en sort avec une chaussette rayée sur une antenne | Elle la rend au fil |
| cime | Poignée | Elle disparaît dans les feuilles. Deux antennes en sortent. L'arbre perd trois feuilles | Elle pend, bras tendus, digne |
| vire | Wagonnet | Il s'arrête à trente centimètres de l'arrivée. Elle attend. Elle finit à pied | Elle le pousse, puis saute dedans |
| grand mât | Cabine | Les étages (section 7) | Le pot tombe : elle monte bien plus vite qu'elle n'est descendue |
| lampion | — | Aucun ; l'échelle qui s'arrête dans le vide | Comme aujourd'hui |

- **Un gag par animation**, et la variété se découvre en voyageant : seule la sorte où l'on s'arrête montre le sien.
- **À chaque trajet**, sa tête suit le pot de miel qui la croise.

**Quelle arrivée joue.** La première ligne vraie l'emporte :

| | Condition | Ce qui joue | Ce qu'on note |
|---|---|---|---|
| 1 | Moins de mouvement | `calm` : des images fixes | l'arrivée |
| 2 | Première arrivée sur cet appareil | `long` : « TIREZ », puis le trajet simple | l'arrivée ; **pas** la sorte |
| 3 | **Sorte jamais rencontrée** (hors lampion) | `first` : porte courte, puis le gag de la sorte ; au grand mât, les 8 s | l'arrivée et la sorte |
| 4 | Une étape sur six (`stage % 6 === 0`) | `wink` : le clin d'œil de la porte, trajet simple | l'arrivée |
| 5 | Moins de quatre arrivées vues | `short`, trajet simple | l'arrivée |
| 6 | Sinon | `quick` : elle plonge du quai, la nacelle arrive après elle, vide | l'arrivée |

La ligne 3 passe avant 4, 5 et 6 : **la première fois d'une sorte se voit toujours**, même à la quinzième halte, donc à Mirabeau. Dans le code : `exitVersion` (`acts/act.ts:53`) reçoit `met: boolean` et rend un `ExitVersion = Version | 'first'`, un type à part : `EXIT` devient `Record<ExitVersion, …>`, tandis que `JOIN`, `PULL` (`join.ts:24, 38`) et `joinVersion` gardent `Version` ; `hyperbzz.acts` gagne `kinds: Kind[]` (absent : vide ; `seen.ts:9` accepte l'ancien format).
Au départ, la règle d'aujourd'hui ne change pas (`joinVersion`, `act.ts:55`) : le trajet s'intercale, avec une seule durée par version.

**Les durées**

| | Aujourd'hui, jusqu'à la chaise | Avec un trajet de 30 m | Au grand mât |
|---|---|---|---|
| Trajet simple | — | `1,2 + hauteur / 24` s : 2,5 s (1,4 s pour 5 m) | 8 s la première fois, 3,5 s ensuite |
| `long` | 10,9 s | 13,4 s | — |
| `first` | — | environ 11 s, gag de 2 s compris | environ 14,5 s |
| `short` | 6,4 s | **8,9 s** | 9,9 s |
| `quick`, plongeon | 4,8 s | **6,0 s** (1,2 s de plongeon) | 6,6 s (1,8 s) |
| Départ `quick`, jusqu'à l'aspiration finie | 3,4 s ; 3,9 avec la tasse | 5,0 s ; 5,5 (montée en 1,6 s) | 5,9 s ; 6,4 (2,5 s) |

- **La passerelle** se parcourt en vol, à 16 m/s au plus : 2,2 s pour 32 m, à ajouter aux villages qui en ont une.
- **La nacelle l'attend toujours en bas** au départ. « Fop » l'amène à sa vraie position, quelle qu'elle soit (`act.ts:38`), jusqu'à 300 m.

**L'exception au test des sauts.** `act.test.ts:28-37` refuse 0,4 m entre deux images. Il protège la continuité de l'image. Or pendant un trajet la caméra est attachée à elle : `follow` calcule sa place à partir de la sienne, sans adoucir la distance (`camera.ts`, `camera.position.copy(bee).add(offset…)`). Elle ne saute donc pas à l'écran ; seul le
décor défile. Un repère gagne `ride?: true`. Hors trajet, le seuil de 0,4 m reste. Pendant un trajet, le test vérifie à la place : (a) elle et la nacelle à moins de 2 cm l'une de l'autre, hors du gag et du plongeon ; (b) la vitesse change de moins de 0,15 m par image d'une image à la suivante ; (c) 2 m par image au plus. Pointes calculées : 0,30 m à 30 m, 0,38 au mât en 8 s,
0,87 en 3,5 s, 1,22 à la remontée, 1,69 au plongeon.

**Caméra** : pendant le trajet, derrière elle et à sa gauche, à 8 m, puis la vue du repos sur les trois derniers mètres, là où les arbres sont proches.
**En l'air et auberge de fortune** : les tableaux d'aujourd'hui, sans un changement.

| Clé | Français | English |
|---|---|---|
| `station.nofly`, `station.step` | Défense de voler ; Attention à la marche | No flying; Mind the step |
| `station.floor.1`, `.2`, `.3`, `.0` | Rien ; Rien non plus ; Toujours rien ; Le village | Nothing; Nothing either; Still nothing; The village |
| `act.exit.ride` | Elle descend au village. | She rides down to the village. |
| `act.exit.left` | La cabine descend sans elle. | The cabin goes down without her. |
| `act.exit.at` | Elle est à {name}. | She is in {name}. |
| `act.join.ride` | Elle remonte au quai. | She rides up to the platform. |
| `kind.clearing`, `.mast`, `.stilts`, `.barge` | Dans une clairière ; Au pied d'un grand mât ; Sur pilotis ; Sur une péniche | In a clearing; At the foot of a great mast; On stilts; On a barge |
| `kind.roofs`, `.canopy`, `.ledge`, `.air` | Sur les toits ; Dans les arbres ; À flanc de pente ; En l'air | On the rooftops; In the trees; On a hillside; In the air |

`act.exit.out` (« Elle est dehors, sous {name} ») reste pour le lampion ; ailleurs elle serait fausse. Tous les autres gags sont muets : une seule phrase suffit au lecteur d'écran.

## 6. Consignes pour le traceur

*La version à jour, accordée à l'outil construit, est `docs/carto/gares-et-villages.md` : c'est elle qui va dans le cahier du traceur. Celle-ci garde l'intention. Elle s'applique aussi aux lignes déjà fabriquées qui n'ont pas de gares.*

> ## 7. Les gares et les villages d'une route
>
> **Attends l'outil.** Tant que `outils/villages.mjs` n'est pas dans ton arbre, ne pose **aucune** gare et n'écris aucun `villages.json`. Continue de noter tes lieux remarquables dans `feuille-de-route.md` : c'est d'eux que partiront les gares. Les routes déjà fabriquées sans gares sont reprises par **un seul** traceur, que l'agent principal désigne : si ce n'est pas toi, n'y touche pas.
>
> Une gare est un point de la ligne ; un village abeille est posé dessous, sur ce que le terrain offre. Tu dis ce qu'il y a et où ; jamais comment le dessiner. Mot d'OshOEz : « garder un ensemble cohérent (pas trop en l'air, pas trop à terre, des innovations, des
> nouveautés). Une réflexion globale et non locale ».
>
> ### 7.1 Poser les gares
>
> 1. La ligne et ses carreaux d'abord, contrôlés. Les gares ne changent jamais le tracé.
> 2. **La première gare est au premier point de la route**, `s` = 0. Ce point est un nœud, il ne bouge pas. Si le contrôle y trouve un virage trop fort ou une zone trop petite, il le signale sans refuser : écris-le dans ton rapport et continue.
> 3. **Combien de gares** : divise la longueur par 25 km et arrondis au-dessus ; c'est le nombre d'écarts, donc de villages, le premier compris. Exception : une route de 25 à 30 km n'a qu'un écart, d'un seul tenant. Une route de 28 km a un village ; de 44 km, deux ; de 114 km, cinq au moins. Tu peux en mettre plus, tant qu'aucun
>    écart ne descend sous 15 km.
> 4. Chaque gare est près d'un lieu qui vaut le détour, choisi parmi tes lieux remarquables : confluence, pont, château, relief, bord d'une ville. À côté du monument, jamais au-dessus : on doit le voir. La commune citée passe à moins de 3 km le long de la ligne.
> 5. **Choisis la gare en regardant ce qu'il y a dessous** : `node outils/villages.mjs <id> --autour <s>` essaie tous les 20 m, jusqu'à 1 km de part et d'autre, et donne pour chaque endroit les sortes permises et les contrôles qui passent. Préfère celui qui en permet plusieurs, et celle qui manque à ta route. Le long d'un fleuve, écarte-toi parfois
>    de l'eau : sinon toute la route est sur pilotis.
> 6. **Une fois la route en production, une gare ne bouge plus** : des abeilles y dorment.
>
> ### 7.2 Choisir la sorte de chaque village
>
> | Étage | Sorte | Il faut dessous |
> |---|---|---|
> | En bas | `clearing` | un sol sec et dégagé, presque plat |
> | | `mast` | la même chose, plus de 60 m plus bas |
> | | `stilts` | une rivière, un lac, un étang |
> | | `barge` | un plan d'eau d'au moins 60 m de large |
> | Entre deux | `roofs` | des toits |
> | | `canopy` | des arbres serrés |
> | | `ledge` | une pente raide |
> | En haut | `air` | rien de ce qui précède, ou une grande vue |
>
> 1. Écris `villages.json` sans les sortes, puis lance `node outils/villages.mjs <id> --options` : il mesure chaque gare et propose une sorte pour toutes. Il tient compte des lignes déjà faites, de toutes les routes qui finissent à ton premier nœud et de celle qui part du dernier.
> 2. Recopie sa proposition. Tu peux t'en écarter **une fois par route**, pour une autre sorte permise, si le lieu ou le nom l'appelle : écris pourquoi dans la feuille de route.
> 3. Regarde la répartition qu'il affiche. Vise la fourchette. Entre la fourchette et la limite, cela passe si une phrase de la feuille de route dit pourquoi. Au-delà de la limite, déplace une gare (7.1, point 5), jamais le seuil.
>
> | Villages sur la route | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
> |---|---|---|---|---|---|
> | 8 et plus | 35 à 50 % ; limite 60 % | 35 à 55 % ; limite 25 % | 5 à 15 % | 30 % au plus | cinq au moins |
> | 4 à 7 | un au moins | un au moins | un au plus | deux fois au plus | trois au moins |
> | 2 ou 3 | — | — | aucun, sauf si rien d'autre ne tient | une fois | toutes différentes |
> | 1 | — | — | idem | — | — |
>
> Jamais deux fois la même sorte de suite, ni d'une route à la suivante. Si le terrain ne le permet nulle part, ne force rien et ne change pas le seuil : écris-le dans le rapport, avec la mesure.
>
> **Une sorte neuve ?** Si ta route a un terrain qu'aucune sorte ne raconte (une dune, un col, une écluse, un grand pont), propose-en **une**, pas plus : le terrain en termes mesurables dans les données de l'IGN, et ce qu'elle apporte de neuf au joueur en une phrase. En attendant, donne au village une
> sorte existante. L'agent principal tranche.
>
> ### 7.3 Le nom, et l'emblème s'il y en a un
>
> - **Le nom** est inventé : un trait du vrai lieu et un mot d'abeille (miel, cire, nectar, pollen, alvéole, essaim, propolis, dard). Unique sur tout le réseau. Pas de « Le », « La » ni « Les » en tête. Ni nom de personne, ni marque, ni nom de jeu ou de film. Si un lieu réel porte déjà ce nom, changes-en.
> - **L'emblème est facultatif.** Sans lui, le village a la ruche en paille de tous les villages, et rien ne manque. Si une idée s'impose, note-la dans la feuille de route : un objet de 2 à 3 m qui fait comprendre le nom sans le lire. N'écris une clé dans `villages.json` que si elle existe déjà dans la liste que donne `--options`.
>
> ### 7.4 Ce que tu écris
>
> `referentiel/lignes/<id>/villages.json`, dans l'ordre du voyage (deux entrées inventées pour l'exemple) :
>
> ```json
> [
>   { "id": "fontainebleau", "s": 78300, "name": "Cire-la-Forêt", "place": "Fontainebleau", "kind": "canopy" },
>   { "id": "sens", "s": 156500, "name": "Pollen-sur-Yonne", "place": "Sens", "end": true }
> ]
> ```
>
> - `id` : lettres minuscules et tirets. `s` : mètres le long de la ligne. `place` : la commune, telle que l'IGN l'écrit.
> - **La dernière entrée est le bout de la route** (`"end": true`, sans `kind` ni `emblem`) : on y arrive, on n'y dort pas. Elle recopie `id`, `name` et `place` du premier village de la route suivante. Elle seule échappe à la règle « unique sur le réseau », et le contrôle vérifie qu'elle est identique à ce premier village dès qu'il existe. Si
>   la route suivante n'est pas encore faite, invente ces trois valeurs : elle les reprendra.
> - `sites.json`, à côté, est écrit par `node outils/villages.mjs <id>`. Ne le modifie jamais à la main.
> - Dans `feuille-de-route.md`, un tableau : km, nom, commune, sorte, autres sortes possibles, pourquoi. Et la répartition obtenue, en face de la fourchette.
>
> ### 7.5 Les contrôles
>
> `node outils/villages.mjs <id> --controle` refuse, pour chaque gare :
>
> | Contrôle | Seuil |
> |---|---|
> | Écart avec la suivante | 15 à 25 km ; jusqu'à 30 si la route n'a qu'un écart |
> | Commune citée | à moins de 3 km le long de la ligne, ou la dernière passée avant la gare : la mairie d'une grande commune peut être plus loin (accordé par OshOEz le 2026-12-29) |
> | Vide sous la gare, de 2 m à droite à 10,5 m à gauche | 5,5 m au moins |
> | Virage, sur les 40 m autour | 5° au plus (signalé seulement à la première gare) |
> | Zone de vol libre : du village au bord des carreaux présents | 900 m au moins (signalé seulement à la première gare) |
> | Sorte | permise par le terrain ; jamais deux de suite ; plafonds et limites tenus ; hors de la fourchette, une phrase dans la feuille de route |
> | `id`, nom, emblème | uniques, sauf la dernière entrée ; emblème connu |
> | `sites.json` | à jour |
>
> Puis `node outils/check.mjs`.
>
> Regarde aussi chaque village : `node outils/villages.mjs <id> --image` écrit `fabrique/bruts/villages/<id>.svg`, une vue de dessus par gare, 80 m de côté, avec ce que disent les carreaux (bâti, routes, eau, arbres, pente) et, par-dessus, la ligne, la passerelle et les planchers. Un plancher qui a l'air mal
> posé se signale dans le rapport.
>
> ### 7.6 Ce que tu rends, et ce que tu ne touches pas
>
> - Commits sur `feat/reseau`, comme au § 5.1 : `villages.json`, `sites.json`, la feuille de route, et une ligne pour chacun des deux fichiers dans `referentiel/SOURCES.md` (villages inventés pour Hyperbzz ; places calculées depuis les carreaux).
> - Dans le rapport et le journal : le nombre de villages, la répartition, ce qui n'a pas tenu, la sorte proposée s'il y en a une.
> - **Tu ne touches pas à `referentiel/reseau.json`.** L'agent principal met à jour l'état et les kilomètres du tronçon quand il fusionne ta route ; la carte du panneau le lit toute seule. Donne-lui dans le rapport les deux valeurs : l'état et les kilomètres.

### Ce dont l'outil a besoin

| Dépendance | Pour quoi | Où elle existe déjà |
|---|---|---|
| `commun/line.ts`, `commun/tile.ts` | La ligne, les carreaux | Partout, `origin/feat/reseau` compris |
| `moteur/src/build/index.ts` (`buildTile`) | **Les arbres tels que le moteur les plante** : dans un bois, leur place est tirée au sort par le moteur, pas donnée par l'IGN | Partout ; pur, sans page ni rendu, il demande `three` |
| `commun/sites.ts` | La règle (section 2) | À écrire, V2 |
| `commun/zone.ts` | `zoneAround`, pour les 900 m (conception des animations, 4.3) | À écrire, V2 |
| `ligne.json`, `carreaux.json`, `lieux.json`, les carreaux | Les données | Chaque route |

Ni `station.ts`, ni `build/views.ts`, ni `room.fake.ts`, ni le serveur. **Ne dépendre que de `commun/`** a été essayé, en prenant le contour des bois pour des arbres : Mirabeau perd alors sa seule clairière, et quatre autres villages perdent ou gagnent une sorte. Les arbres sont donc donnés à la règle par un paramètre (`treesOf`), et c'est l'outil
qui va les chercher. Essai : seize gares en 11 s, carreaux compris. Le lot « villes » change la plantation : voir la section 12.
La règle reprend le calcul de `placeAt` (`station.ts:22`) à partir de `pointAt` : trois lignes ; un test compare les deux.

## 7. Mirabeau : le grand mât

**122 m, gare en place** : tranché par OshOEz. À sa place d'aujourd'hui, le terrain est à 121 ou 122 m sous le quai de tous les côtés où la porte s'ouvre. Une clairière y tient, au bout d'une passerelle de 8 m.

**Ce qui la rend digne d'être la plus haute : c'est elle, le village.** Cinq maisons-ruches sont accrochées au mât, à des hauteurs différentes ; l'auberge et l'emblème sont au pied. Partout ailleurs on descend vers un village ; ici, on le traverse.

| Descente, la première fois : 8 s | Ce qu'on voit |
|---|---|
| 0 – 1 s | La cabine part doucement. Plaque du dernier étage : « Rien ». C'est vrai |
| 1 – 3 s | **La caméra fait un demi-tour autour du mât** : la gorge s'ouvre, et la Durance, à 190 m sur la gauche |
| 3 – 4 s | « Rien non plus ». Une habitante à son balcon arrose un pot, au-dessus de 80 m de vide. Elles se saluent de l'antenne |
| 4 – 5 s | Le pot de miel passe dans l'autre sens. « Toujours rien » |
| 5 – 7 s | Les versants montent autour d'elle : on entre dans la gorge, puis dans les arbres |
| 7 – 8 s | « Le village ». Le dard géant, planté au pied du mât |

- **Pas une attente** : trois surprises avant cinq secondes, et un toucher passe tout. Et on les voit toujours : la première rencontre d'une sorte l'emporte sur la version éclair (section 5). Ensuite 3,5 s ; dès la cinquième arrivée, elle plonge : 1,8 s de chute, la plus longue du jeu.
- **La remontée** : 4 s, 2,5 s en version éclair. Le pot de miel tombe, elle part comme un bouchon, et les plaques défilent à l'envers.
- Elle garde ses poses : `ride`, tête qui suit ; à la première, une antenne se baisse à chaque étage « Rien ».
- **Les autres lignes** auront droit chacune à un grand mât au plus ; celui de Mirabeau reste le plus haut de Lyon → Valensole.
- Écarté : une vraie liste d'étages avec une boutique à chacun (sept décors pour cinq secondes) ; un ascenseur en panne (une attente déguisée).

## 8. Les habitantes, l'icône, les données

### 8.1 Deux ou trois abeilles

**Le modèle léger** : pas l'abeille du jeu, qui pèse 8 100 triangles (`build/views.ts:20`), le double avec son ombre. Un petit corps à facettes fait par le code : tête, thorax, abdomen à trois bandes, deux antennes, quatre membres, deux ailes. **Environ 400 triangles**, 1,1 m
de haut, plus petite que la voyageuse : elle est l'athlète, elles sont les voisines. Couleurs par sommet, aucune image, aucun modèle importé, rien à licencier.

**Le mouvement** : un seul `InstancedMesh` pour toutes ; chaque sommet porte le numéro de son membre et son pivot, et le vertex shader le fait tourner (vertex displacement par membre). Chaque exemplaire porte quatre nombres : quel geste, quelle phase, quelle vitesse, quelle couleur de tablier.
Aucun travail pour le processeur, aucun squelette.

| Geste, en boucle de 4 à 8 s | Où |
|---|---|
| Balayer le pas de sa porte | toutes |
| Étendre une chaussette, regarder la suivante | là où il y a du linge |
| Lire la Gazette, tourner une page | sur un balcon, un pont |
| Arroser un pot de fleurs, en vol sur place | toutes ; le balcon du grand mât |
| Pêcher ; ne rien prendre | pilotis, péniche |
| Astiquer l'emblème | toutes, une par village au plus |

- **D'abord deux gestes** : balayer et arroser, qui vont partout. Les quatre autres sont facultatifs, à ajouter un par un.
- **Deux ou trois**, tirées de la graine, sans deux fois le même geste. L'une est toujours dans la vue au repos.
- **Où elles se tiennent** : sur le pas d'une maison, à 1,2 m devant sa porte. Cette place se déduit de celle de la maison ; elle n'est pas dans les données. Les trois premières maisons de `sites.json` sont celles que la vue au repos montre. Sur la péniche elles tanguent avec elle ; dans la cime, l'une a les pieds dans le vide ; à la vire, une par marche.
- **Elles la saluent** : quand la nacelle arrive, les antennes se lèvent, une fois. C'est tout : ni dialogue, ni quête.
- **La nuit**, une seule reste dehors, avec une lampe ; les fenêtres des autres s'allument, comme à l'auberge (`terrace.ts:78`).
- **Moins de mouvement** : immobiles, dans la pose la plus lisible de leur geste.
- **À l'auberge de fortune** : personne.
- *L'autre option*, réduire l'abeille du jeu : elle garderait son visage, mais il faudrait un second fichier, son squelette, et un appel de dessin par abeille et par ombre : six au lieu de deux.

### 8.2 L'icône

C'est **la même ruche en paille** que celle qui précède les noms dans la conception de la jauge (`docs/superpowers/specs/2026-12-28-jauge-nectar-design.md`, à venir) : un seul dessin, décliné ici par étage. Avec huit sortes, elle tient parce que **la ruche ne change jamais, et que l'étage se lit avant le détail**.

| Étage : ce qu'on lit à 16 pixels | Détail : ce qu'on lit à 24 pixels et plus |
|---|---|
| **En bas** : un trait plein sous la ruche | deux brins d'herbe (clairière) ; un mât à croisillons (grand mât) ; deux pieux et une vague (pilotis) ; une coque et une vague (péniche) |
| **Entre deux** : un chevron sous la ruche | deux pans et une cheminée (toits) ; un feuillage rond (cime) ; une oblique à marches (vire) |
| **En haut** : rien dessous, deux fils au-dessus | les deux fils jusqu'au bord (lampion) |

- Une sorte neuve apporte son détail et choisit un des trois étages : jamais un quatrième signe.
- **Jamais l'icône seule** : la sorte est écrite dans la liste des haltes et dite au lecteur d'écran (`kind.*`).
- La maison-ruche en 3D prend la silhouette de cette ruche : ce qu'on voit en arrivant est ce que l'icône annonçait. La même icône est peinte sur l'enseigne, devant le nom (`station.ts:114`).

### 8.3 Où vivent les données, et qui les lit

| Donnée | Où | Écrite par | Lue par |
|---|---|---|---|
| `kind`, `emblem` | `referentiel/lignes/<id>/villages.json`, donc le type `Village` (`commun/line.ts`) | le traceur | **Le serveur**, qui les renvoie sans une ligne de plus : `State.halt` et `State.stops` portent le village entier (`serveur/world.ts:114-115`, `commun/villages.ts:27`). **La page** : liste des haltes (`ui/halts.ts:52`), grande carte (`ui/map.ts:118`), bulletin (`ui/bulletin.ts:28`), tableau de vol. **La scène** |
| Les places (`Site`) | `referentiel/lignes/<id>/sites.json` | `outils/villages.mjs` | la scène seule |

```ts
export type Kind = 'clearing' | 'mast' | 'stilts' | 'barge' | 'roofs' | 'canopy' | 'ledge' | 'air';
/** In the axes of the station: right, up, ahead, as `Place` in acts/act.ts. `at`: the middle of a floor, `up` being its top. `air`: metres from there down to what is under it: the ground, a roof, or the surface of the water, whose depth is not known. */
type Floor = { at: Place; air: number };
/** `ride`: where the carrier hangs and where it lands; absent in the air. `homes`: three to seven, those of the view at rest first. `turn`: degrees that the view at rest may turn, to her left (0 or less) and to her right, before a tree stands in it; absent, all around. */
export type Site = { inn: Floor; ride?: { top: Place; foot: Place }; homes: Floor[]; emblem: Floor; turn?: [left: number, right: number] };
```

- **Sa chaise** est à 1,25 m au-dessus du plancher de l'auberge (`FLOOR`, `terrace.ts:16`) : `INN` devient `[inn.at[0], inn.at[1] + 1.25, inn.at[2]]`.
- **`air` est un fait, pas un dessin** : combien de vide il y a sous un plancher. Le jeu ne peut pas le retrouver seul : hors du vol libre il ne connaît aucune hauteur (`scene.ts:217`, `top` est nul). Ce que le moteur en fait, un pieu, une cale ou rien, est son affaire.
- **La valeur de `lift`** : 0 quand elle arrive et tant qu'elle est au quai ; 1 pendant tout le repos ; 0 après son départ, jusqu'à ce que la gare quitte l'image (`LEFT_BEHIND`, `scene.ts:143`).
- **Les deux places de V1, écrites à la main** (calculées par l'essai) :

| | Haut de l'engin | Bas | Plancher de l'auberge | Trois maisons |
|---|---|---|---|---|
| Lyon | −7,4 ; −0,9 ; 1,4 | −7,4 ; −30,8 ; 1,4 | −9,4 ; −30,4 ; −6,6 | −12 ; −31 ; 5,1 · −5,8 ; −31 ; 6,9 · 0 ; −30,9 ; 3,7 |
| Villelaure | −7,4 ; −0,9 ; 1,4 | −7,4 ; −17,8 ; 1,4 | −9,4 ; −17,7 ; −6,6 | −12 ; −17,9 ; 5,1 · −5,8 ; −17,9 ; 6,9 · 0 ; −18 ; 3,7 |

- **La position de l'abeille ne change jamais** : le serveur ne connaît que `s`.
- **La sorte n'est pas recalculée par le jeu** : si un carreau change, le contrôle échoue, et une main tranche.
- **Un emblème absent, ou une clé sans dessin** : la ruche en paille de l'icône, haute de 2 m. Seuls les seize de Lyon → Valensole ont tous le leur (OshOEz).
- `Halt.site` absent veut dire « suspendue, sans village » : l'**auberge de fortune**, exactement ce qui est construit, avec sa règle `clearAt` (`station.ts:17`).

### 8.4 La jauge

Elle est décidée ailleurs : nom, signe, dessin et endroits où elle se remplit sont dans `docs/superpowers/specs/2026-12-28-jauge-nectar-design.md`, construit sur `feat/villages-abeilles`. Ce document n'y ajoute rien.

## 9. Le budget

**Les mesures de la première écriture sont périmées** : elles datent d'avant la réunion de `feat/animations` et du lot « villes ». Elles sont en annexe, datées.
Sur la fusion en cours, pas encore commitée, le relecteur trouve (tenue la plus lourde, sans le village) :

| | Triangles | Appels | Limite |
|---|---|---|---|
| Pire des actes | 340 000 (Vienne) | 118 (Entraigues) | 450 000 et 150 |
| Vue tournée, tous les 10° | 318 000 (Vienne) | 115 (Entraigues) | idem |
| Vue tournée, Orange et Mérindol | 283 000 ; 246 000 | 109 ; 105 | idem |

`acts/budget.test.ts` y passe sans aucun dépassement admis. **Le village coûte au plus 6 appels et 9 200 triangles, 12 800 au grand mât** (compté sur le dessin : annexe). S'ils s'ajoutent sans rien retirer : 124 appels et 353 000 triangles au pire. Tout tiendrait.

**Première tâche de V3** : refaire ces mesures sur la fusion commitée, aux seize places, au repos, pendant les actes et le trajet, **vue tournée tous les 10°**.

**Fait (V3.0, 2026-12-28)** : les seize au plafond de boîtes et d'appels donnent 353 188 triangles et 126 appels au pire. Rien ne casse : les quatre remèdes de l'annexe sont retirés. La table est dans `docs/passation.md`.

- Si elles confirment, les remèdes R1, R2 et R4 de l'annexe sont retirés. R3, cacher la porte et l'enseigne vues de dessous, ne reste que s'il sert à l'image.
- Si elles infirment, on prend les remèdes dans l'ordre, et on remesure.
- Dans les deux cas `budget.test.ts` garde sa règle : aucun dépassement nouveau n'y est inscrit sans l'accord d'OshOEz.

V1 n'attend pas cette tâche : ses deux villages, Lyon et Villelaure, sont parmi les plus légers ; son propre test compte le village.

## 10. La rencontre avec les lots prévus

| Sujet | Prévu (animations 4.3, villages 5.5) | Avec le village |
|---|---|---|
| D'où part « Explorer », où revenir | Le quai | **La terrasse de l'auberge**, partout : c'est là que la nourriture est à l'abri et que la jauge remonte |
| La flèche | « Gare 240 m », « 38 m plus haut » | **« Auberge 240 m »** ; la seconde ligne sert aux toits, à la cime, à la vire et en l'air |
| Le repère | Un anneau et une colonne de lumière | L'anneau ; la colonne là où il n'y a pas de tour |
| Le plafond du vol | `max(70, gare + 15)` | Compté depuis l'auberge : 70 m suffisent, sauf aux deux lampions |
| Les hauteurs | — | Planchers, maisons, tour et passerelle s'ajoutent à la carte des hauteurs (`joinTops`, `build/top.ts`), sinon elle volerait à travers |
| Les coffres du lot 2 | 4 à 6, tirés par le serveur | Aucun à moins de 40 m : le village est sûr, on fouille autour. **La sorte dit où chercher** : sous les arbres, sur les berges, dans les rues |
| L'emblème | — | Il annonce la spécialité du village (villages, 5.4) |

Le village d'abord, le lot B ensuite, puis le lot 2. L'inverse ferait refaire la flèche, le retour et le plafond. Le vol libre ne dessine aujourd'hui aucune gare (`scene.ts:223`) : B devra lui passer le village.

## 11. Ce qui est gardé, ce qui est refait

| | Gardé tel quel | Changé |
|---|---|---|
| `station.ts` | Tout le dessin, `BLOCKED`, `clearAt` | L'icône devant le nom ; les plaques ; cachable de dessous |
| `terrace.ts` | Tout | Les haubans en option ; le roulis de la péniche |
| `poses.ts` | Toutes ; `stand` (ligne 73) est publiée | Deux nouvelles : `ride` (debout, la tête suit le pot), `hang` (pendue à la poignée) |
| `exit.ts`, `join.ts` | La porte, « TIREZ », l'étirement, « POUSSEZ », l'aspiration ; tous les tableaux en l'air | Un tableau devient une fonction : `exitOf(version, kind, site)` ; sans `site`, elle rend le tableau d'aujourd'hui, même objet, donc les tests d'aujourd'hui passent sans changer. `INN` (`act.ts:18`) devient `site?.inn ?? INN` |
| `play.ts`, `stage.ts`, `seen.ts` | Le lecteur entier | `Halt` gagne `kind` et `site` ; `hyperbzz.acts` gagne la liste des sortes déjà vues |
| `scene.ts` | L'ordre, `LEAN`, le tube fixe au repos | Les emplois de `INN` : lignes 233, 249, 270 ; la vue au repos ne descend pas sous l'horizon de l'abeille près du sol |
| Page d'essai, planches, tests | Tous | Un bouton par sorte ; `act.test.ts` pour chaque sorte ; listes du budget. Emplois d'`EXIT` à reprendre : `stage.ts:41`, `pages/animations.ts:33` et leurs tests, `play.test.ts`, `touch.test.ts:34`, `scene.test.ts:147-248`, `act.test.ts`, `budget.test.ts:35, 103`. Emplois d'`INN` : `scene.test.ts:86-139`, `stage.test.ts:64`, `budget.test.ts:73, 89`, `room.fake.ts:45-46` |

**Fichiers nouveaux** : `commun/sites.ts` (la règle), `scene/village.ts` (les pièces), `scene/ride.ts` (l'engin), `scene/neighbours.ts` (les habitantes), `outils/villages.mjs`, un `sites.json` par ligne, et leurs tests. **`outils/villages.test.mjs` est à ajouter à la main dans `package.json:12`** : les essais d'`outils/` y sont nommés un par un.

## 12. L'ordre de construction

**Avant tout**, dans cet ordre (l'orchestrateur s'en charge) :
1. la PR #31 (`feat/villages-abeilles`) entre dans `dev` ;
2. `feat/animations` rencontre `dev` ;
3. `feat/reseau` reprend `dev`. Sans cela les traceurs n'ont ni `villages.json`, ni `reseau.json`, ni l'outil.

| Lot | Contenu | Se joue quand il est fini | Attend |
|---|---|---|---|
| **V1. Deux clairières** | Lyon et Villelaure : tour, cabine, pot, auberge à terre, trois maisons, **une** habitante qui balaie. `Site` complet, places de la section 8.3. Arrivée et départ, versions `long`, `first`, `short`, `quick`, `calm`, table de priorité, exception du test des sauts. L'engin prend un trajet quelconque | `?page=animations` : Lyon et Villelaure en bas, Sarras et Mirabeau comme aujourd'hui. **Puis dans le jeu**, dernière tâche | 2 |
| **V2. La règle** | `commun/sites.ts` ; **`commun/zone.ts`** (`zoneAround`, prévu au lot B, avancé ici pour le contrôle des 900 m ; B le reprend tel quel) ; l'outil (`--options`, `--autour`, `--controle`, `--image`) ; `sites.json` des seize, **calculé sur la fusion** ; `kind`, `emblem` et `end` dans les données, les consignes dans le cahier | Les traceurs posent leurs gares ; la liste et la carte disent la sorte | 2 ; et 3 pour les traceurs |
| **V3. Les huit** | **D'abord la mesure du budget sur la fusion commitée** (section 9), et un remède seulement s'il en faut ; puis les appuis, les habits de l'engin, les huit sortes sans leur gag ; puis le branchement dans le jeu | On arrive dans un village, partout | V1, V2 |
| **V4. Le grand mât** | Mirabeau : maisons sur la tour, demi-tour de caméra, étages, 8 s | La plus haute | V3 |
| **V5. La vie** | Les gags des autres sortes ; les seize emblèmes ; un second geste d'habitante ; le linge ; la nuit | Deux villages ne se confondent plus | V3 |
| **Travail de fond** | Les quatre autres gestes, un par un | — | V5 |
| **B, puis lot 2** | Dehors, puis fouiller | Avec la section 10 | V3 |

- **Personne n'arrive jamais à Lyon** : on y naît, et `seen.ts:26` ne joue une arrivée qu'après une étape. Dans le jeu, Lyon ne montre que le **départ** ; c'est la première chose que voit un nouveau joueur, et il doit être bon. L'arrivée et le gag de la clairière se jouent sur la page d'essai, et dans le jeu à Villelaure : d'où sa place dans V1.
- V1 et V2 ne se touchent pas : deux personnes peuvent les faire en même temps. L'icône demande seulement `kind`.
- **`sites.json` ne se calcule qu'après la réunion de `feat/animations` avec `dev`.** Il dépend des arbres que le moteur plante, et le lot « villes » les change : les seize sortes restent les mêmes, mais les places bougent (la cime de Vienne à 14 m de trajet au lieu de 21 ; quatre maisons au lieu de dix à la clairière de Valence). Les trajets de la section 3 et les deux
  places de V1 sont donc à recalculer à ce moment-là. **Un essai refait le calcul et échoue si `sites.json` n'est plus à jour**, comme `blocked.test.ts` : tout changement de plantation oblige à relancer l'outil dans le même commit.

**Se vérifie par un test** : la règle, seule, redonne les seize ; chaque ligne de `optionsAt` sur un petit terrain fait à la main, un par sorte, juste en deçà et juste au-delà de chaque seuil ; l'équilibre des lignes et du réseau ; la dernière entrée égale au premier village suivant ; `sites.json` à jour ; la table de priorité, ligne par ligne, dont une sorte neuve à la quinzième halte ; chaque
acte continu et fini où le suivant commence, pour les huit sortes ; passer mène au même état ; sans `site`, les actes d'aujourd'hui ; le budget, village compris ; un emblème inconnu donne la ruche ; mêmes clés en français et en anglais ; un `kind` inconnu échoue au lieu de se dessiner mal.
**Se vérifie à l'image** : chaque sorte à 0, 50 et 100 % du trajet ; la vue au repos aux seize villages ; la nuit ; 390 px ; Texture et Poly.

## 13. Les contraintes, inchangées

- **Un habillage** : position, jauge et départ sont décidés par le serveur, jamais par la fin d'une animation. Un toucher, Échap ou « Passer » : le voile, et elle est assise, ou partie.
- **Moins de mouvement** : ni descente, ni roulis, ni gestes ; des images fixes et le voile. La péniche ne bouge pas.
- **Clavier et lecteur d'écran** : chaque temps a sa phrase (`role="status"`) ; la sorte est écrite.
- **390 px et ordinateur, Texture et Poly** : les mêmes objets.
- **Aucun texte en dur, aucun modèle importé, aucune donnée hors de l'IGN.** Les noms, sortes et emblèmes sont inventés.
- **« Un tronçon dit ce qu'il y a et où, jamais comment le dessiner »** : `kind`, `emblem` et les places sont des données ; le reste est du code.
- Au lexique 7.1 : « instanced animation » (l'engin), « vertex displacement par membre » (les habitantes).

## 14. Ce qui n'est pas vérifié

- **Rien n'a été vu.** Les huit sortes tiennent dans les mesures ; aucune n'a été regardée. Les plus risquées à l'image : la cime (des feuilles devant l'objectif) et les toits (une auberge posée de travers sur trois faîtes).
- La règle est essayée hors du dépôt, sur les carreaux et les arbres de `ddc1eef` ; sur `dev`, le relecteur retrouve les seize sortes, à d'autres places. La hauteur des toits y est approchée (égout + 1,5 m).
- Sarras et Loriol sont rangés péniche ou pilotis par équilibre et par le nom : les données ne disent ni la profondeur, ni si le bras est navigable, ni s'il est à sec l'été.
- **Ni la montagne, ni la côte, ni la garrigue** : aucune ligne n'y est fabriquée. Les fourchettes ont été confrontées à trois lignes de plaine et de vallée seulement ; posées à l'aveugle le long de la Seine, les gares en sortent quatre fois sur six.
- **Le budget sur la fusion** : les nombres de la section 9 sont ceux du relecteur, sur un arbre pas encore commité, sans le village. Ceux de l'annexe sont périmés.
- Aucune recherche n'a été faite sur les noms des seize villages : un lieu réel en porte peut-être un.
- Les durées sont additionnées sur le papier. Drôle sur le papier aussi.
- Le coût du village et des habitantes est compté sur le dessin prévu ; les 400 triangles d'une habitante sont une cible.
- Un vrai téléphone, WebGPU, un vrai lecteur d'écran, la traduction anglaise.

## 15. Tranché par OshOEz

| Question | Sa réponse |
|---|---|
| Un village au-dessus de l'eau ou très haut (2026-12-28, matin) | « B » : « trois sortes de villages : au sol, sur pilotis dans l'eau, et quelques-uns en l'air, accrochés au tube comme aujourd'hui » |
| Déplacer huit gares | Non : les gares restent où elles sont |
| Vienne | En l'air |
| Mirabeau | Une tour. Puis « A » : 122 m, gare en place |
| Des habitantes | Deux ou trois vraies abeilles par village |
| Un emblème par village | Oui, seize |
| L'ensemble | « Il faut garder un ensemble cohérent (pas trop en l'air, pas trop a terre, des innovations, des nouveautés. Une reflexion globale et non locale » |
| Les huit sortes dès Lyon → Valensole, ou en garder | « A » : les huit |
| L'icône | « À côté du nom du village on va mettre une icône représentant un "village d'abeille" pour comprendre que c'est le nom » ; la ruche en paille |
| Son accord | Oui, écris le plan |

Aucune question ne reste ouverte. À lui montrer quand ce sera construit, avant d'aller plus loin : V1 (la descente fait-elle sourire ?), puis la cime et les toits (se lisent-ils ?), puis le budget s'il ne tient pas.

## Annexe. Le budget avant la fusion (mesuré le 2026-12-28 sur `ddc1eef`, périmé)

Compté comme `acts/budget.test.ts`, aux places données par la règle, au pire de quatre soleils et de trois écrans, avec `LEAN`. Milliers de triangles / appels ; limite 450 et 150. **Sans le village** : il vient ensuite.
« Habillée » : la tenue la plus lourde. « Nue » : sans tenue, comme la règle de la vue tournée d'aujourd'hui (5 % de triangles en trop au plus, aucun appel en trop, `budget.test.ts:82`).

| Village | Repos en haut, habillée | Repos au village, habillée | Trajet, habillée | Vue tournée aujourd'hui, nue | Vue tournée au village, nue |
|---|---|---|---|---|---|
| **Lyon** (clairière) | 296 / 112 | 300 / 114 | 299 / 113 | 368 / 116 | 364 / 115 |
| Vienne (lampion) | 360 / 136 | inchangé | — | 337 / 127 | inchangé |
| Roussillon (cime) | 380 / 124 | 368 / 124 | 379 / 124 | 458 / 130 | 385 / 125 |
| Sarras (péniche) | 183 / 94 | 183 / 95 | 192 / 104 | 232 / 135 | 233 / 139 |
| Tain (toits) | 246 / 116 | 245 / 120 | 283 / 118 | 356 / 125 | 402 / 126 |
| Valence (cime) | 320 / **160** | 320 / **160** | 318 / **158** | 320 / 148 | 320 / 148 |
| Loriol (pilotis) | 332 / 132 | 332 / 132 | 330 / 130 | 352 / 129 | 334 / 126 |
| Montélimar (toits) | 345 / 144 | 344 / 144 | 396 / 141 | 404 / 133 | 404 / 133 |
| St-Paul-Trois-Châteaux (clairière) | 322 / 118 | 321 / 117 | 351 / 137 | 351 / 137 | 351 / 137 |
| Orange (toits) | 380 / 113 | 380 / 113 | 378 / 111 | **472** / 150 | **471** / 149 |
| Entraigues (clairière) | 272 / 142 | 266 / 143 | 261 / 141 | 290 / 132 | 263 / 131 |
| Cavaillon (lampion) | 380 / 119 | inchangé | — | 386 / 138 | inchangé |
| Mérindol (vire) | 259 / 125 | 255 / 129 | 248 / 127 | 245 / 143 | 240 / **158 à 161** |
| **Villelaure** (clairière) | 160 / 114 | 160 / 114 | 158 / 112 | 186 / 141 | 186 / 141 |
| Mirabeau (grand mât) | 295 / 90 | 326 / 90 | 358 / 95 | 414 / 114 | 450 / 115 |
| Manosque (toits) | 345 / 86 | 350 / 85 | 369 / 88 | 454 / 137 | 455 / 136 |

**Lecture** : descendre ne change presque rien, sauf à Mérindol en vue tournée. Pendant la porte, au quai, trois gares sont déjà au-dessus : Valence 163, Entraigues et Saint-Paul 151 (mesure du relecteur, refaite) ; Montélimar est à 150. Le village entre dans l'image dès le quai : 97 % des vues à Roussillon, 93 % à
Montélimar, 83 % à Valence, 65 % à Entraigues. **Il ne peut donc pas s'ajouter ; il doit se payer.**

### Les remèdes, ~~à ne construire que si la nouvelle mesure le demande~~ retirés : elle ne les demande pas (section 9)

| | Ce qu'on fait | Appels |
|---|---|---|
| ~~**R1. Une forme lointaine**~~ | De la première image de l'acte jusqu'à 8 m sous le quai (et l'inverse au départ) : l'auberge et le village entiers dans **un seul mesh chacun**, sans ombre, sans vitres à part, sans tasse, sans habitantes, sans plaques | L'auberge passe de 4 appels à 1, le village en coûte 1 : **−2 au total** |
| ~~**R2. Une forme proche, serrée**~~ | Au-delà de 8 m : le village (1), son ombre (1), les habitantes (1), leur ombre (1), les plaques (1). Les fenêtres sont dans le mesh du village : une couleur qui s'allume la nuit | +5 |
| ~~**R3. Cacher la gare**~~ | Au-delà de 8 m : la porte (vitre, plaque, battant, cadre) et l'enseigne. La porte est fermée avant que la nacelle parte | **−5** |
| ~~**R4. Ne pas tourner vers la pente**~~ | À la vire seulement, le doigt ne tourne la vue que de 105° de chaque côté : derrière, il n'y a que la pente. Les vues à 135° et 157° sont celles qui dépassent | Mérindol : 158 à 161 → **140 au plus** |

| Quand | Ce que le village coûte, remèdes compris | Le pire |
|---|---|---|
| Au quai et pendant les 8 premiers mètres | **−2 appels** | Valence 161 (163 aujourd'hui), Entraigues et Saint-Paul 149 |
| Ensuite, et au repos | **0 appel**, environ 7 700 triangles de plus | Valence 160, comme aujourd'hui ; Orange 388 000 |
| Au repos à moins de 8 m sous la gare : Sarras, Manosque, et les deux lampions | **+5 appels**, 9 200 triangles | Vienne 141, Cavaillon 124 ; vue tournée : Sarras 144, Cavaillon 143 |
| Vue tournée, nue | Le village est devant elle : quand la vue regarde en arrière, il est hors du cadre et n'est pas dessiné (une seule sphère englobante) | Orange : faux, voir dessous ; Mirabeau 462 000 (2,7 %), Manosque 464 000 (3,1 %) |

**Erreur reconnue sur Orange** : j'écrivais que le village sortait du cadre dans la vue la plus lourde. J'avais mesuré tous les 22,5°. Tous les 10°, le relecteur trouve 527 000 triangles à 130° sur cet ancien moteur, sans le village, et sa sphère englobante reste dans le cadre.

| Le village, compté sur le dessin | Triangles, ombre comprise |
|---|---|
| Maisons, planches, appuis, engin, linge, emblème : 270 boîtes au plus ; 420 au grand mât | 6 500 ; 10 100 |
| Trois habitantes | 2 400 |
| Plaques, fenêtres | 300 |
| **Total** | **9 200 ; 12 800** |
