# Nouvel ordre des routes : consigne pour le chef de la cartographie

**Décision d'OshOEz, 2026-12-28.** Tu changes l'ordre de ta file. Tu ne changes ni ta méthode, ni tes règles, ni ce qui est déjà commencé.

## 1. Ce que tu fais, dans l'ordre

1. **Finis les routes déjà commencées.** Au journal du 2026-12-28 à 15 h 39, elles sont douze : `gap-sisteron`, `sisteron-valensole`, `annecy-grenoble`, `grenoble-sisteron`, `rouen-paris`, `marseille-manosque`, `roanne-lyon`, `amiens-paris`, `toulon-valensole`, `clermont-saint-etienne`, `lille-amiens`, `saint-etienne-vienne`. Si tu en as commencé d'autres depuis, finis-les aussi. N'arrête et ne jette rien.
2. **Mets à jour `docs/carto/file.md`** sur `reprise-carto` : remplace le tableau de « Le Mac mini : tout le reste » par ceux des sections 3 et 4 d'ici, et ajoute la ligne de la section 5 sous « Les décisions d'OshOEz ». `CHEF.md` te réserve d'habitude au journal : OshOEz t'autorise cette modification de `file.md`, et elle seule.
3. **Ajoute une ligne au journal** : « ordre de la file changé par OshOEz, pour la collection d'abeilles ». Commite les deux fichiers ensemble et pousse comme pour le journal.
4. **Continue ta boucle** (`CHEF.md`, section 5) avec la première route de la section 3 qui peut démarrer.

## 2. Pourquoi

Le but du jeu change : le joueur collectionne des abeilles, chacune part d'une grande ville et vole jusqu'à Valensole. Il y a 35 villes de départ au lancement. **Une route compte si elle ouvre une de ces villes**, c'est-à-dire si une abeille peut aller de cette ville à Valensole sans trou.

D'où l'ordre : toujours la ville la plus proche de ce qui est déjà relié à Valensole. Une route qui ne sert à aucune des 35 villes passe après le lancement.

Avec les douze routes en cours, huit villes sont reliées : Lyon, Saint-Étienne, Aix-en-Provence, Marseille, Toulon, Clermont-Ferrand, Grenoble et Annecy.

## 3. Les 28 routes à faire avant le lancement

Les kilomètres sont ceux de `file.md`, estimés.

| N° | Route | Tronçons | Km estimés | Ville ouverte | Attend |
|---|---|---|---|---|---|
| 1 | `montpellier-avignon` | Montpellier → Nîmes → Avignon | 87,7 | Nîmes, Montpellier | |
| 2 | `nice-valensole` | Nice → Grasse → Castellane → Valensole | 115,0 | Nice | l'eau de mer |
| 3 | `narbonne-montpellier` | Narbonne → Béziers → Montpellier | 90,9 | (mène aux deux suivantes) | |
| 4 | `perpignan-narbonne` | Perpignan → Narbonne | 57,3 | Perpignan | |
| 5 | `carcassonne-narbonne` | Carcassonne → Narbonne | 55,5 | (mène à Toulouse) | |
| 6 | `toulouse-carcassonne` | Toulouse → Carcassonne | 89,7 | Toulouse | |
| 7 | `limoges-clermont` | Limoges → Clermont-Ferrand | 148,7 | Limoges | |
| 8 | `dijon-chalon` | Dijon → Chalon-sur-Saône | 64,9 | Dijon | le nœud `chalon` |
| 9 | `besancon-chalon` | Besançon → Chalon-sur-Saône | 107,3 | Besançon | le nœud `chalon` |
| 10 | `mulhouse-besancon` | Mulhouse → Besançon | 119,6 | Mulhouse | |
| 11 | `strasbourg-mulhouse` | Strasbourg → Mulhouse | 101,4 | Strasbourg | |
| 12 | `nancy-dijon` | Nancy → Dijon | 183,2 | Nancy | |
| 13 | `metz-nancy` | Metz → Nancy | 49,8 | Metz | |
| 14 | `le-havre-rouen` | Le Havre → Rouen | 75,5 | Le Havre | l'eau de mer |
| 15 | `troyes-auxerre` | Troyes → Auxerre | 70,5 | (mène à Reims) | le nœud `auxerre` |
| 16 | `reims-troyes` | Reims → Troyes | 112,2 | Reims | |
| 17 | `agen-toulouse` | Agen → Toulouse | 98,6 | (mène à Bordeaux) | |
| 18 | `bordeaux-agen` | Bordeaux → Agen | 124,1 | Bordeaux | |
| 19 | `moulins-roanne` | Moulins → Roanne | 86,1 | (mène à Orléans) | |
| 20 | `bourges-moulins` | Bourges → Moulins | 95,8 | (mène à Orléans) | |
| 21 | `orleans-bourges` | Orléans → Bourges | 103,5 | Orléans | |
| 22 | `tours-bourges` | Tours → Bourges | 140,2 | Tours | |
| 23 | `le-mans-tours` | Le Mans → Tours | 81,7 | Le Mans | |
| 24 | `angers-tours` | Angers → Tours | 98,2 | Angers | |
| 25 | `nantes-angers` | Nantes → Angers | 84,9 | Nantes | |
| 26 | `rennes-angers` | Rennes → Angers | 116,0 | Rennes | |
| 27 | `caen-le-mans` | Caen → Le Mans | 143,9 | Caen | |
| 28 | `brest-rennes` | Brest → Rennes | 220,4 | Brest | |

- **Une route qui attend se saute**, puis se reprend dès que ce qu'elle attend est dans `dev`. C'est déjà ta règle.
- **« L'eau de mer »** : la surface d'eau de la branche `feat/eau-de-mer`. La mer à 0 m, elle, est dans `dev` (PR #42).

## 4. Les routes d'après le lancement

Aucune des 35 abeilles n'y passe. Ne les commence qu'une fois la section 3 finie, dans cet ordre :

| N° | Route | Tronçons | Km estimés |
|---|---|---|---|
| 29 | `dieppe-rouen` | Dieppe → Rouen | 56,0 |
| 30 | `poitiers-tours` | Poitiers → Tours | 98,6 |
| 31 | `la-rochelle-bordeaux` | La Rochelle → Bordeaux | 161,2 |
| 32 | `pau-toulouse` | Pau → Toulouse | 158,0 |
| 33 | `bayonne-pau` | Bayonne → Pau | 96,5 |
| 34 | `ajaccio-bastia` | Ajaccio → Bastia | 110,2 |

`bastia-nice` attend toujours OshOEz : ne la commence pas. Garde les repérages déjà faits, celui de `dieppe-rouen` compris : ils serviront.

## 5. La ligne à ajouter aux décisions

> - 2026-12-28 : nouvel ordre, pour la collection d'abeilles : d'abord les routes qui relient une des 35 villes de départ à Valensole, la plus proche du réseau en premier. Dieppe, Poitiers, La Rochelle, Pau, Bayonne et la Corse passent après le lancement.

## 6. Ce qui ne change pas

- **La route 2** (`sens-auxerre`, `auxerre-chalon`, `chalon-lyon`) reste à l'autre machine, sauf si OshOEz te dit le contraire. Elle est devenue la plus attendue : sans elle, Paris, Rouen, Amiens, Lille, Le Havre, Reims et Dijon, et tout l'est derrière Dijon et Besançon, ne rejoignent pas Valensole.
- Le cahier du traceur, la relecture par un agent neuf, une branche et une PR par route, jamais de fusion par toi, jamais de poussée sur `dev` ni sur `main`.
- Les villages et leurs gares : tu n'en poses et n'en proposes toujours aucun.
- La ligne `ARRÊT` en tête de `file.md` t'arrête toujours.
