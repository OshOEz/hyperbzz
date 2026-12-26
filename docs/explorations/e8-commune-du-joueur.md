# E8 — De la position du joueur à sa commune

Date : 2026-12-26. Statut : résultat d'exploration, à valider par OshOEz.

« Vérifié » : page lue, appel fait ou mesure lancée le 2026-12-26. « Non vérifié » : lu dans un
résumé de recherche, ou déduit. Les recommandations sont des « choix de l'agent ».

## 1. La réponse en dix lignes

1. **Voie mixte.** Un champ « Ta commune ou ton code postal », et à côté un bouton « Me
   localiser ». Le champ suffit toujours ; le bouton n'est qu'un raccourci.
2. **Le bouton propose, le joueur choisit.** Il affiche les cinq communes les plus probables ;
   rien n'est enregistré avant que le joueur en touche une.
3. **Le calcul se fait dans le navigateur.** La position n'est envoyée nulle part.
4. **Donnée embarquée : une liste, pas des contours.** 34 740 communes de métropole avec nom,
   code INSEE, mairie, surface, population, codes postaux et anciens noms.
5. **Poids : 446 Ko en brotli** (586 Ko en gzip), chargés seulement à la création de l'abeille.
6. **Justesse sur de vraies adresses :** la bonne commune est première dans 86 à 90 % des cas,
   et parmi les cinq proposées dans 98,8 à 99,8 %.
7. **Les contours, en option :** 822 Ko de plus pour passer à 98 ou 99 % du premier coup. Leur
   avantage fond dès que le téléphone ne donne qu'une position approximative.
8. **Départ du vol : la mairie** (« chef-lieu de commune » de l'IGN), jamais la position.
9. **Jonction avec la ligne :** projection sur chaque segment, en Lambert-93, sur le serveur.
10. **Alerte vie privée :** cacher le tracé du raccordement ne suffit pas. Le point de jonction
    plus la distance parcourue désignent une seule commune dans 89 % des cas (section 6.2).

## 2. Les deux voies comparées

| | (a) Géolocalisation du navigateur | (b) Choix à la main |
|---|---|---|
| Geste | Un toucher, une demande de permission, une confirmation | Trois ou quatre lettres, un toucher |
| Marche toujours | Non : refus, page dans un cadre, navigateur intégré à une autre application, HTTP | Oui |
| Donne | Où le joueur se trouve : bureau, train, vacances | La commune que le joueur veut |
| Position exacte lue | Oui, dans le téléphone | Jamais |
| Hors de France | Ne trouve aucune commune | Le joueur choisit un départ |
| Donnée à embarquer | La liste | La même liste |

La CNIL va dans le même sens. Elle cite comme bonne pratique de laisser saisir « manuellement un
code postal ou une adresse au lieu du traitement de la donnée de localisation », et recommande
« de traiter les données directement sur le terminal » quand c'est possible.
[Source](https://cnil.fr/fr/geolocalisation-applications-mobiles-quelles-regles), page du
7 juillet 2026, vérifié.

### 2.1 Ce que vaut la géolocalisation du navigateur

| Fait | Source | Statut |
|---|---|---|
| HTTPS obligatoire, et permission demandée au joueur | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API) | Vérifié |
| Dans un cadre d'une autre origine, elle est bloquée par défaut : il faut `allow="geolocation"` sur l'`<iframe>`. Sinon l'appel échoue avec `PERMISSION_DENIED` | [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Permissions-Policy/geolocation) | Vérifié |
| `accuracy` est donnée en mètres, à 68 % de confiance ; rien ne garantit que la position soit la vraie | [W3C](https://www.w3.org/TR/geolocation/), version du 23 décembre 2026 | Vérifié |
| Android : « précise » veut dire 50 m environ, « approximative » environ 3 km² | [Android](https://developer.android.com/develop/sensors-and-location/location/permissions) | Vérifié, pour les applications |
| Chrome sur Android propose depuis mai 2026 de ne donner qu'une position approximative aux sites | [Google](https://blog.google/products-and-platforms/products/chrome/approximate-location-chrome-on-android/) | Vérifié |
| iOS : « Position exacte » se coupe application par application | [Apple](https://support.apple.com/en-us/102647) | Vérifié |
| iOS : le même réglage existe pour « Sites web Safari » | [Gadget Hacks](https://ios.gadgethacks.com/how-to/stop-websites-from-asking-use-your-location-every-single-time-for-uninterrupted-browsing-safari-0384231/), pas Apple | Lu, à confirmer sur un iPhone |
| iOS : étendue de la position approximative | Aucun chiffre trouvé chez Apple | Non vérifié |
| Safari ne retient une décision qu'un jour au plus | [Étude CHI 2024](https://storage.googleapis.com/gweb-research2023-media/pubtools/7686.pdf), Safari 16.5 sur ordinateur | Vérifié dans l'étude |
| Chrome bloque les demandes pendant une semaine après trois fermetures de la fenêtre | [Chrome](https://developer.chrome.com/blog/geolocation-html-element) | Vérifié |
| Page ouverte dans une autre application Android (WebView) : c'est cette application qui doit répondre à la demande | [Android](https://developer.android.com/reference/android/webkit/WebChromeClient) | Vérifié ; effet dans chaque réseau social non testé |

**Taux de refus.** Le seul chiffre solide trouvé vient de cette étude de Google : télémétrie de
plus de 100 millions d'installations de Chrome **sur ordinateur**, demandes de géolocalisation.

| Demande | Acceptée | Refusée | Fermée | Ignorée |
|---|---|---|---|---|
| Sans geste du joueur avant | 9,0 % | 6,3 % | 30,9 % | 53,8 % |
| Après un geste du joueur | 27,4 % | 9,8 % | 34,5 % | 28,3 % |

La même étude cite 86 % d'acceptation pour les **applications** Android. Aucun chiffre trouvé pour
un site sur téléphone. Deux leçons : ne jamais demander la position à l'ouverture de la page,
seulement après un toucher du bouton ; et traiter le refus comme un cas normal.

Chrome 144 ajoute un élément HTML `<geolocation>`, un bouton tenu par le navigateur (même page
Chrome, vérifié). Inutile au départ : `getCurrentPosition()` suffit partout.

### 2.2 Réglages de l'appel (choix de l'agent)

- `enableHighAccuracy: false` : une commune n'a pas besoin du GPS, et la réponse est plus rapide ;
- un délai maximal de 10 s, puis retour au champ avec une phrase courte ;
- un seul `getCurrentPosition()`, jamais `watchPosition()` ;
- la position reste dans une variable locale : ni stockage, ni journal, ni rapport d'erreur.

## 3. Où faire la conversion

### 3.1 Méthode de mesure

- Contours et mairies : ADMIN EXPRESS COG CARTO PE 2026 de l'IGN (« petite échelle »), par son
  service WFS. 34 877 communes avec l'outre-mer, 34 746 en métropole.
- Contours simplifiés : arrondi des sommets sur une grille, chaque frontière partagée gardée une
  seule fois avec ses deux communes, simplification de Douglas-Peucker, écarts codés sur un à
  trois octets, compression maximale. L'arrondi seul ne crée aucun trou entre voisines.
- Recherche dans les contours : un rayon tiré vers l'est ; la commune dont la frontière est coupée
  un nombre impair de fois est la bonne.
- Épreuve : de vraies adresses de la Base Adresse Nationale, qui portent leur code de commune.
  Environ 8 000 par département. Lot A (49 065) : Alpes-de-Haute-Provence, Rhône, Paris, Somme,
  Finistère, Corse-du-Sud. Lot B, pour contrôler : Nord, Seine-Saint-Denis, Pyrénées-Atlantiques,
  Marne. Les moyennes ne sont pas pondérées par la population française.
- Repère : les contours complets de l'IGN donnent 99,92 % sur le lot A.

### 3.2 Poids et justesse

Métropole. Tout ce tableau est vérifié (mesuré).

| Donnée embarquée | gzip | brotli | Bonne commune du premier coup, lot A |
|---|---|---|---|
| GeoJSON de l'IGN, sans travail | 7 371 Ko | — | — |
| Contours, pas 11 m, sans simplifier | 1 480 Ko | 1 318 Ko | 98,7 % |
| Contours, pas 56 m, tolérance 50 m | 1 057 Ko | 1 023 Ko | 98,7 % |
| **Contours, pas 111 m, tolérance 100 m** | 857 Ko | **822 Ko** | 98,5 % ; **98,8 %** avec repli sur la mairie |
| Contours, pas 222 m, tolérance 200 m | 688 Ko | 651 Ko | 98,1 % ; 98,5 % avec repli |
| Contours, pas 222 m, tolérance 400 m | 609 Ko | 585 Ko | 97,5 % |
| Grille de 500 m (2 communes perdues) | 500 Ko | 452 Ko | 97,4 % avec repli |
| Grille de 1 km (35 communes perdues) | 223 Ko | 196 Ko | 94,7 % avec repli |
| **Liste retenue**, qui sert aussi à la recherche | 586 Ko | **446 Ko** | **90,4 %** ; 98,8 % dans les cinq |

« Repli » : quand le point tombe hors de tout contour (bord de mer simplifié), on prend la mairie
la plus proche. Partir des contours complets de l'IGN monterait la justesse à 99,4 %, pour un
poids multiplié par 1,6 environ (mesuré sur six départements).

### 3.3 Avec la liste seule, comment classer les communes

| Classement | Première | Dans les trois | Dans les cinq |
|---|---|---|---|
| Mairie la plus proche, lot A | 75,9 % | 85,9 % | 90,5 % |
| **Distance divisée par le rayon de la commune, lot A** | 90,4 % | 97,5 % | 98,8 % |
| Mairie la plus proche, lot B | 81,6 % | 96,2 % | 98,5 % |
| **Distance divisée par le rayon de la commune, lot B** | 85,6 % | 98,3 % | 99,8 % |

Le rayon est `√(surface / π)`. La mairie la plus proche échoue dans les grandes villes : à Paris
elle n'a raison que dans 30 % des cas, car les mairies de banlieue sont plus près. Diviser par le
rayon corrige cela sans rien régler à la main. Le centroïde ne fait pas mieux que la mairie
(75,3 %). Point faible : la Corse-du-Sud, 93 % dans les cinq.

### 3.4 Le téléphone ne donne pas toujours la vraie position

Position déplacée au hasard dans un disque autour de l'adresse :

| Rayon du disque | Contours, lot A | Liste, première, A / B | Liste, dans les cinq, A / B |
|---|---|---|---|
| 0 | 98,8 % | 90,4 / 85,6 % | 98,8 / 99,8 % |
| 1 km (à peu près l'« approximative » d'Android) | 89,6 % | 85,7 / 75,6 % | 98,7 / 99,2 % |
| 2 km | 74,6 % | 73,9 / 55,7 % | 98,1 / 95,7 % |
| 5 km | 39,9 % | 40,6 % / non mesuré | 85,1 % / non mesuré |

**Conclusion.** Même avec des contours, il faut faire confirmer le joueur. Dès lors qu'on lui
montre cinq noms, les contours n'apportent presque rien. Si `accuracy` dépasse 5 km, afficher
directement le champ de recherche (choix de l'agent).

### 3.5 Les services en ligne, et pourquoi on s'en passe

| | API Géo (État) | Géocodage de la Géoplateforme (IGN) | WFS de la Géoplateforme (IGN) |
|---|---|---|---|
| Clé | Aucune | Aucune | Aucune |
| Limite par adresse IP | 10 requêtes/s selon sa [FAQ](https://geo.api.gouv.fr/faq), 50 selon [data.gouv.fr](https://www.data.gouv.fr/dataservices/api-decoupage-administratif-api-geo) | [50 requêtes/s](https://cartes.gouv.fr/aide/fr/guides-utilisateur/utiliser-les-services-de-la-geoplateforme/limites-d-usage/) | 30 requêtes/s, même page |
| Appel direct depuis une page web (CORS) | Oui | Oui | Oui |
| Réponse à Paris et à Lyon | La commune | L'arrondissement (75104, 69382) | La commune |
| Reçoit la position exacte | **Oui, dans l'adresse de l'appel** | **Oui** | **Oui** |

Tout est vérifié. Le dernier point les élimine : la règle est que la position ne quitte pas le
téléphone. Les [conditions de l'API Géo](https://geo.api.gouv.fr/cgu) prévoient que des données
soumises peuvent être conservées et ne disent rien des journaux (vérifié). Ces services restent
utiles à la fabrique, pour construire ou contrôler la liste.

## 4. Les appels réels qui marchent

Tous vérifiés : code 200, sans clé. Lieux : mairie de Valensole, place Bellecour, parvis de
Notre-Dame.

API Géo, position → commune (rend Valensole 04230, Lyon 69123, Paris 75056) :

```
https://geo.api.gouv.fr/communes?lat=43.8375&lon=5.9836&fields=nom,code,codeDepartement,codesPostaux,population,centre,mairie,type&format=json
https://geo.api.gouv.fr/communes?lat=45.7578&lon=4.8320&fields=nom,code,codeDepartement,codesPostaux,population,centre,mairie,type&format=json
https://geo.api.gouv.fr/communes?lat=48.8534&lon=2.3488&fields=nom,code,codeDepartement,codesPostaux,population,centre,mairie,type&format=json
https://geo.api.gouv.fr/communes?lat=48.8534&lon=2.3488&type=arrondissement-municipal&fields=nom,code,type
```

API Géo, recherche par nom et par code postal (04210 rend Brunet et Valensole) :

```
https://geo.api.gouv.fr/communes?nom=valens&boost=population&limit=5&fields=nom,code,codeDepartement,population
https://geo.api.gouv.fr/communes?codePostal=04210&fields=nom,code
```

Géoplateforme, géocodage inverse. Il rend l'adresse précise, ce qui montre ce qu'on livrerait
(numéro, rue, code postal et commune) :

```
https://data.geopf.fr/geocodage/reverse?lon=5.9836&lat=43.8375&index=address&limit=1
https://data.geopf.fr/geocodage/reverse?lon=4.8320&lat=45.7578&index=address&limit=1
https://data.geopf.fr/geocodage/reverse?lon=2.3488&lat=48.8534&index=address&limit=1
https://data.geopf.fr/geocodage/search?q=valensole&type=municipality&limit=3
```

Géoplateforme, WFS : quelle commune contient ce point. Attention, l'ordre est latitude puis
longitude :

```
https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=ADMINEXPRESS-COG-CARTO-PE.2026:commune&OUTPUTFORMAT=application/json&PROPERTYNAME=nom_officiel,code_insee&CQL_FILTER=INTERSECTS(geometrie,POINT(43.8375%205.9836))
```

Le même avec `POINT(45.7578%204.8320)` rend Lyon, avec `POINT(48.8534%202.3488)` rend Paris.

Géoplateforme, WFS : **l'appel qui sert à fabriquer la liste**, par pages de 5 000 :

```
https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&OUTPUTFORMAT=application/json&SORTBY=cleabs&COUNT=5000&STARTINDEX=0&TYPENAMES=ADMINEXPRESS-COG-CARTO-PE.2026:commune
```

Trois autres couches se lisent de la même façon : `chef_lieu_de_commune` (les mairies),
`commune_associee_ou_deleguee` et `arrondissement_municipal`.

Service IGN « API Carto », contour du cadastre autour du point :

```
https://apicarto.ign.fr/api/cadastre/commune?geom=%7B%22type%22%3A%22Point%22%2C%22coordinates%22%3A%5B5.9836%2C43.8375%5D%7D
```

## 5. La recherche par nom

### 5.1 La source

| Source | Contient | Verdict |
|---|---|---|
| **ADMIN EXPRESS COG CARTO PE (IGN)** | Noms du Code officiel géographique, code INSEE, population, contour, mairie | **Retenue** |
| **Base officielle des codes postaux (La Poste)** | Tous les codes postaux de chaque commune | **Retenue** pour les codes postaux |
| Code officiel géographique (INSEE) | Noms et codes, sans coordonnées | Inutile : l'IGN le reprend déjà |
| API Géo | Tout cela réuni | À éviter comme source (section 8) |

L'IGN ne donne pas tous les codes postaux : le champ est vide pour trois communes, dont Paris et
Lyon, et 145 codes y manquent. 346 communes ont plusieurs codes (vérifié). Les mesures de ce
document prennent les codes postaux de l'API Géo ; le jeu devra les prendre chez La Poste.

### 5.2 Le poids

| Liste de métropole | gzip | brotli |
|---|---|---|
| Noms seuls | 179 Ko | 155 Ko |
| Nom, code, mairie à 100 m près, population | 472 Ko | 358 Ko |
| + codes postaux | 523 Ko | 408 Ko |
| + surface | 563 Ko | 440 Ko |
| **+ 2 551 anciens noms** | **586 Ko** | **446 Ko** |

La forme est un JSON en colonnes (une liste par champ) : sous forme d'objets, la première version
pèse 464 Ko au lieu de 358. Le département se lit dans le code INSEE (deux premiers caractères).
La préparation prend 15 ms et une recherche 1,5 ms sur la machine d'essai ; non mesuré sur
téléphone.

### 5.3 Les cas particuliers

| Cas | Mesure | Traitement (choix de l'agent) |
|---|---|---|
| Homonymes | 1 442 noms partagés par 3 680 communes ; « Sainte-Colombe » existe 12 fois. **Aucun doublon dans un même département** | Toujours afficher « Nom (département) », trier par population |
| Accents, tirets, apostrophes | 1 483 noms partagés une fois normalisés | Chercher sans accent ni ponctuation, « st » valant « saint » |
| Communes nouvelles | 2 628 communes déléguées ou associées, dont 2 551 au nom différent | Chercher aussi l'ancien nom, enregistrer la commune actuelle |
| Paris, Lyon, Marseille | 45 arrondissements | Une seule commune chacune ; « 75012 » ou « Paris 12 » mènent à Paris. L'arrondissement serait plus précis que nécessaire |
| Villages détruits de la Meuse | 6 communes sans habitant ni mairie dans les données | Absentes de la liste |
| Code postal | 6 051 codes ; 4 communes par code en médiane, 46 au plus | Afficher les communes du code, le joueur touche la sienne |
| Fusions de communes | Chaque 1er janvier | Refaire la liste une fois par an ; le serveur garde le code, le nom et les coordonnées de la mairie |

**Outre-mer et étranger.** L'IGN fournit aussi 131 communes d'outre-mer, mais un vol en ligne
droite y traverse un océan : à 25 km/h, des semaines, loin de tout relief fabriqué. Proposition
(choix de l'agent) : ces joueurs prennent un **départ d'adoption**, une commune de métropole
choisie dans le même champ, avec un bouton « Au hasard ». La phrase affichée ne doit exclure
personne : « Ton abeille part de métropole. Choisis son village de départ. » La Corse est en
métropole : son abeille traverse la mer, 310 km depuis Ajaccio.

## 6. La vie privée

### 6.1 Une petite commune identifie-t-elle quelqu'un ?

| Communes de moins de | Nombre | Part des communes | Habitants | Part de la population |
|---|---|---|---|---|
| 50 habitants | 903 | 2,6 % | 31 019 | 0,05 % |
| **100 habitants** | **3 403** | **9,8 %** | **220 830** | **0,32 %** |
| 200 habitants | 8 813 | 25,3 % | 1 019 079 | 1,50 % |
| **500 habitants** | **18 267** | **52,4 %** | **4 095 713** | **6,02 %** |
| 1 000 habitants | 24 861 | 71,3 % | 8 740 921 | 12,9 % |
| 2 000 habitants | 29 398 | 84,3 % | 15 069 144 | 22,2 % |

Calcul sur ADMIN EXPRESS 2026, vérifié ; l'API Géo donne presque pareil (3 400 et 18 264 communes).
La commune médiane a 456 habitants.

Seule, une commune ne nomme personne. Mais le jeu y ajoute un pseudo, une apparence et des heures
de connexion : dans un village de 80 habitants, « l'abeille partie d'ici » a sans doute un seul
propriétaire possible pour ses voisins. Il faut donc la traiter comme une donnée personnelle.

### 6.2 La mauvaise surprise : le point de jonction trahit la commune

L'abeille rejoint la ligne au point le plus proche, donc à angle droit. Qui connaît ce point
connaît la droite sur laquelle se trouve la commune. S'il connaît aussi la distance déjà
parcourue, ou l'heure de départ, il tient la commune.

Mesure sur une ligne d'essai Paris → Lyon → Valensole faite de deux segments droits, pour les
24 841 communes qui ne rejoignent ni une extrémité ni Lyon :

| Ce qu'un inconnu sait | Communes possibles, médiane |
|---|---|
| Le point de jonction, à 1 km près | 44 |
| Le point de jonction et la distance, à 1 km près | **1** (une seule possible dans 89 % des cas) |

La règle actuelle (section 6.6 des orientations) cache le tracé du raccordement. Elle doit cacher
aussi tout ce qui permet de le recalculer. **Garde-fous proposés (choix de l'agent)** — un inconnu
ne reçoit jamais, et le serveur ne les envoie pas, pas même cachés dans la réponse :

1. la commune, son code ou ses coordonnées ;
2. l'heure de départ, la date de création et la durée du voyage ;
3. la distance totale et la vitesse moyenne : pour lui, les compteurs partent de la jonction ;
4. les entrées du journal d'avant la jonction, y compris la météo traversée ;
5. le point de jonction exact : l'abeille apparaît plus loin, après un nombre de kilomètres tiré
   au hasard une fois pour toutes, entre 5 et 20.

### 6.3 Que montrer aux inconnus ?

| Maille publique | Mesure | Avis |
|---|---|---|
| Rien | — | Le plus sûr |
| **Département** | Le moins peuplé de métropole a 76 503 habitants | **Recommandé** si l'on veut « Partie de la Somme » |
| Intercommunalité | 1 266 ; la plus petite a 3 915 habitants ; quatre îles n'en ont pas | Correct, mais le nom ne parle à personne |
| Canton | 2 041 valeurs, dont certaines à une seule commune de moins de 300 habitants | À écarter |
| Commune, sauf les petites | Il faudrait remplacer 52 à 84 % des communes par une voisine | Complexe, et faux pour le joueur |

Les amis voient la commune, puisqu'ils voient l'abeille dès le départ (décidé). L'écran d'échange
du code ami doit le dire : « Tes amis verront d'où part ton abeille. »

**Effacer tôt (choix de l'agent).** Une fois la ligne rejointe, le serveur n'a plus besoin de la
commune : il peut ne garder que le département et le kilomètre de jonction. Ce qu'on n'a plus ne
fuit pas. Coût : l'abeille ne pourra plus raconter son village de départ, sauf si le navigateur du
joueur le garde pour lui.

### 6.4 Ce que demande le RGPD

Ceci n'est pas un avis juridique.

- **Est-ce une donnée personnelle ?** Oui, à traiter comme telle. Pour la CNIL, remplacer
  l'identité par un numéro est une pseudonymisation : les données « conservent donc un caractère
  personnel ». Un fichier où un numéro ne correspond qu'à une personne n'est pas anonyme.
  [Source](https://cnil.fr/fr/technologies/lanonymisation-de-donnees-personnelles), vérifié.
- **Base légale.** Deux pistes. Le contrat, si la donnée est « objectivement nécessaire » au
  service demandé et qu'il n'existe pas de moyen moins intrusif
  ([source](https://www.cnil.fr/fr/les-bases-legales/contrat), vérifié). Ou le consentement,
  nécessaire quand la localisation n'est pas strictement nécessaire au service
  ([source](https://cnil.fr/fr/geolocalisation-applications-mobiles-quelles-regles), vérifié).
  Lecture de l'agent : la commune sert à faire partir l'abeille, donc le contrat paraît tenir ;
  tout autre usage (statistiques publiques, partage) demanderait un consentement.
- **La permission du navigateur ne vaut pas consentement** à elle seule (même page, vérifié).
- **Information du joueur.** Avant la saisie, en une phrase : qui, pourquoi, quels droits. Puis
  une page complète : responsable et contact, finalités, base légale, caractère obligatoire ou
  non, destinataires, durée de conservation, droits.
  [Source](https://www.cnil.fr/fr/conformite-rgpd-information-des-personnes-et-transparence),
  vérifié pour l'essentiel ; la liste complète est à relire au moment d'écrire la page.
- **Droits.** Le numéro secret suffit à les exercer : un bouton « Supprimer mon abeille » et un
  bouton « Voir mes données ». Un joueur qui a perdu son numéro ne peut plus être reconnu.
- **Enfants.** Si la base est le consentement, les moins de 15 ans ont besoin de celui d'un parent
  ([source](https://cnil.fr/fr/recommandation-4-rechercher-le-consentement-dun-parent-pour-les-mineurs-de-moins-de-15-ans),
  vérifié). C'est une raison de plus de préférer le contrat et de collecter le moins possible.
- **Adresses IP.** Le serveur en voit passer, liées au numéro secret. À couvrir dans la page
  d'information, avec une durée de conservation courte des journaux.

Phrase proposée, à passer par les fichiers de traduction : « Ta position reste dans ton téléphone.
Nous n'enregistrons que ta commune, pour y faire partir ton abeille. »

## 7. Le départ et la jonction

**Le départ : la mairie.** L'IGN fournit le point « chef-lieu de commune ». Le centroïde tombe
parfois en forêt ou en mer, la mairie est au bourg : meilleur premier décor. L'écart entre les deux
est de 0,76 km en médiane et 14,7 km au plus (vérifié). Toutes les abeilles d'une commune partent
du même point, qui ne dit donc rien de plus que la commune.

**La jonction : projection sur chaque segment, en Lambert-93.** La fabrique donne la ligne en
Lambert-93, la projection officielle de l'IGN pour la métropole, en mètres. Pour chaque segment
AB et la mairie P :

```ts
const t = clamp(((P.x - A.x) * dx + (P.y - A.y) * dy) / (dx * dx + dy * dy), 0, 1); // dx, dy = B - A
const J = { x: A.x + t * dx, y: A.y + t * dy }; // keep the closest J over all segments
```

Convertir longitude et latitude en Lambert-93 tient en une dizaine de lignes, sans bibliothèque.
Ma version tombe à 0,01 m près sur les coordonnées publiées par la Base Adresse Nationale (3 000
adresses). Si la liste porte déjà la mairie en Lambert-93, il n'y a même rien à convertir.

Comparaison avec un calcul géodésique sur l'ellipsoïde, une commune de métropole sur dix :

| Méthode | Écart du point de jonction, médiane | 95 % sous | Distance de vol en trop, au pire |
|---|---|---|---|
| **Lambert-93, dans le plan** | 0 m | 400 m | moins de 1 m |
| Haversine (Terre ronde) | 300 m | 1 100 m | 20 m |
| Plan local simple (longitude × cos latitude) | 200 m | 6 900 m | 950 m |

Les rares grands écarts (5,8 km en Lambert-93, 34 km en haversine) viennent de communes à égale
distance de deux endroits de la ligne : l'un vaut l'autre.

**Deux conséquences de jeu à connaître**, sur cette ligne d'essai :

- 8 904 communes, un tiers de la population de métropole, rejoignent la ligne à son tout début,
  à Paris, de Lille jusqu'à Brest. De Brest, le raccordement fait 506 km, plus de la moitié du
  voyage ;
- 987 communes, 7 % de la population (Nice, Ajaccio…), la rejoignent à son tout dernier point.
  Ces abeilles vont droit à Valensole et **ne sont jamais visibles des inconnus**.

## 8. Licences et mentions

| Source | Licence | Mention à afficher |
|---|---|---|
| [ADMIN EXPRESS COG CARTO PE](https://www.data.gouv.fr/datasets/admin-express/) (IGN) | Licence Ouverte 2.0, vérifié | « Communes : IGN, ADMIN EXPRESS COG CARTO PE, édition 2026 » |
| [Codes postaux](https://www.data.gouv.fr/datasets/base-officielle-des-codes-postaux) (La Poste) | Licence Ouverte 2.0, vérifié | « Codes postaux : La Poste » et la date |
| [Populations](https://www.insee.fr/fr/information/2008466) (INSEE), reprises par l'IGN | Licence Ouverte 2.0, vérifié | « Source : Insee » et la date |

La licence demande la source et la date de dernière mise à jour ; une adresse web peut porter la
mention ([texte](https://raw.githubusercontent.com/etalab/licence-ouverte/master/LO.md), vérifié).
Une ligne dans l'écran des crédits suffit.

**À ne pas prendre : les [contours administratifs](https://www.data.gouv.fr/datasets/contours-administratifs)
de data.gouv.fr.** C'est le fichier simplifié que l'on trouve en premier et il alimente l'API Géo.
Il est sous **ODbL**, la licence d'OpenStreetMap, dont vient une partie de ses communes
d'outre-mer (vérifié). Il contredit la règle « une seule obligation de licence » : prendre la donnée à la
source, chez l'IGN.

## 9. Recommandation (choix de l'agent)

1. La fabrique (Python) écrit une fois par an la liste des communes, à partir de l'IGN et de La
   Poste.
2. L'écran de création charge la liste et affiche le champ de recherche. Le bouton « Me
   localiser » remplit les cinq propositions.
3. Le navigateur n'envoie que le code INSEE. Le serveur vérifie qu'il existe dans **sa** copie de
   la liste et y lit les coordonnées : il ne croit jamais des coordonnées venues du navigateur.
4. Le serveur calcule la jonction en Lambert-93.
5. Les réponses faites aux inconnus suivent les garde-fous de la section 6.2, avec un test
   automatique qui échoue si un champ interdit y apparaît.

Pas maintenant : les contours embarqués (822 Ko), à ajouter seulement si les joueurs se plaignent
des cinq propositions ; l'élément `<geolocation>` ; l'outre-mer comme vrai point de départ.

## 10. Ce qui reste non vérifié

- Tout le comportement sur un vrai téléphone : fenêtre de permission, temps de réponse, position
  approximative sur iPhone, page ouverte depuis un réseau social. Aucun essai sur appareil.
- Le taux d'acceptation d'un site sur téléphone : aucune source trouvée.
- La justesse hors des dix départements testés, et pondérée par la population.
- Le poids exact avec les codes postaux de La Poste : ils viennent ici de l'API Géo.
- La liste complète des informations dues au joueur, et la base légale : à faire relire.
- Les chiffres de jonction sur la vraie ligne : elle n'est pas tracée. La mienne est droite.
- L'adresse IP donne aussi une ville approximative ; cette voie n'a pas été étudiée.

## 11. Questions pour OshOEz

1. **Que voit un inconnu du départ d'une abeille ?** Rien, ou le département ? Recommandé : le
   département, avec les cinq garde-fous de la section 6.2.
2. **Un joueur d'outre-mer ou de l'étranger prend-il un village de métropole comme départ
   d'adoption ?** Recommandé : oui.
3. **Les abeilles du Sud-Est, qui rejoignent la ligne à Valensole même, restent-elles invisibles
   des inconnus ?** Recommandé : oui pour l'instant ; une ligne depuis Nice ou Marseille le
   réglera plus tard.
