# E4 — Quelle source météo ?

Exploration menée le 2026-12-26. « Vérifié » veut dire : page lue ou appel fait ce jour-là.
Tout ce qui est marqué « choix de l'agent » reste à corriger ou à valider par OshOEz.

## 1. La réponse en dix lignes

1. **Source : Open-Meteo**, accès gratuit, sans compte ni clé, appelé par le serveur seulement.
2. **Modèle : imposer Météo-France** (`models=meteofrance_seamless`, AROME puis ARPEGE). Sans
   cela, Open-Meteo a servi le modèle allemand ICON sur nos quatre points de contrôle.
3. **Condition : usage non commercial.** Un jeu gratuit, sans publicité ni abonnement, entre
   dans leurs exemples ; les dons sont admis. Une publicité ou un abonnement fait tout basculer.
4. **Obligation : un lien « Weather data by Open-Meteo.com »** à côté de la météo affichée.
5. **Limites : 600 appels par minute, 5 000 par heure, 10 000 par jour, 300 000 par mois**, par
   adresse IP. Grouper des lieux dans une requête n'économise rien : chaque lieu compte.
6. **Cache : mailles de 0,1°, rafraîchies toutes les 3 h.** La ligne coûte au plus 696 appels
   par jour, que l'on ait 1 000 ou 10 000 abeilles.
7. **Historique : dans le même appel**, jusqu'à 10 jours passés sans surcoût. La neige au sol
   s'en déduit : AROME ne la fournit pas chez Open-Meteo.
8. **Nuit : calcul local**, sans API. Vérifié à la minute près contre deux services.
9. **Secours : le cache d'abord** (48 h de prévision d'avance), puis **MET Norway**.
10. **Météo-France en direct : écarté** pour le jeu en continu (fichiers GRIB lourds, ou compte
    et clé), **gardé** pour ses relevés de stations, qui donnent de vraies journées de test.

## 2. Comparatif

| | Open-Meteo | Météo-France, fichiers ouverts | Météo-France, API | MET Norway |
|---|---|---|---|---|
| Compte ou clé | Aucun | Aucun | Compte et clé | Aucun ; s'identifier dans l'en-tête `User-Agent` |
| Licence des données | CC BY 4.0 | Licence Ouverte 2.0 | Licence Ouverte 2.0 (affichée pour AROME, ARPEGE, observations, radar) | CC BY 4.0 et NLOD 2.0 |
| Usage commercial | Payant | Libre | Libre | Non précisé sur la page lue |
| Format | JSON par lieu | GRIB2 pour les modèles, CSV pour les stations | Selon l'API | JSON par lieu |
| Limite | 10 000 par jour | Aucune trouvée | 100 requêtes par minute (850 en 5 min pour le radar) | 20 requêtes par seconde |
| Passé récent | Oui, jusqu'à 92 jours | CSV des stations, avec environ un jour de retard | 24 dernières heures des stations | Aucun |
| Effort côté TypeScript | Un `fetch` | Télécharger, décoder, découper | Clé à gérer, une par serveur | Un `fetch` |
| Verdict | **Retenu** | Scénarios de test | Écarté | **Secours** |

Sources, toutes vérifiées :

- conditions : https://open-meteo.com/en/terms ; limites et calcul du coût :
  https://open-meteo.com/en/pricing ; licence : https://open-meteo.com/en/licence
- catalogue Météo-France, lu par appel :
  `https://www.data.gouv.fr/api/1/datasets/?organization=534fff8ba3a7292c64a77ed4&page_size=100`
  et `https://www.data.gouv.fr/api/1/dataservices/?organization=534fff8ba3a7292c64a77ed4&page_size=50`
- https://api.met.no/doc/TermsOfService et https://api.met.no/doc/License

## 3. Open-Meteo en détail

### 3.1 Le droit de s'en servir

- L'accès gratuit est réservé au non commercial. Exemples admis : sites et applications privés
  ou sans but lucratif, **sans abonnement ni publicité** ; dons volontaires. Exemples refusés :
  abonnement, publicité, produit commercial, action promotionnelle. Vérifié :
  https://open-meteo.com/en/terms
- Ils renvoient à la définition de Creative Commons : c'est l'usage qui compte, pas l'identité
  de celui qui s'en sert. Vérifié : http://wiki.creativecommons.org/NonCommercial_interpretation
- **Ma lecture (choix de l'agent)** : le serveur officiel d'un jeu gratuit et open source y a
  droit. Ce n'est pas un avis juridique, et Open-Meteo ne parle pas de ce cas précis.
- **Les autres serveurs** : chacun a sa propre adresse IP, donc ses propres limites, et doit
  lui-même rester non commercial. La licence ouverte de notre code ne leur donne pas ce droit :
  il faudra l'écrire dans le guide d'installation, et rendre réglables l'adresse et la clé.
- Aucune garantie de disponibilité sur l'accès gratuit ; ils peuvent bloquer une IP sans
  préavis. Vérifié : pages des conditions et des tarifs.
- **Hébergement mutualisé : prudence.** Leurs conditions citent Vercel, Netlify et Render, où
  l'IP partagée peut atteindre la limite à cause d'autres clients.
- Si le jeu devient commercial : formule « Standard », 1 million d'appels par mois. Prix de 29 $
  par mois lu dans un article de juin 2023
  (https://openmeteo.substack.com/p/api-subscriptions-for-commercial) ; prix actuel non vérifié.

### 3.2 Vie privée

Open-Meteo garde 90 jours des journaux qui peuvent contenir les coordonnées demandées (vérifié,
page des conditions). Donc (choix de l'agent) : **jamais d'appel depuis le navigateur du
joueur**, et seulement des coordonnées arrondies à la maille, jamais la commune de départ.

### 3.3 Les modèles sur la France

| Modèle | Maille | Pas | Échéance | Mise à jour |
|---|---|---|---|---|
| AROME France HD | 0,01°, environ 1,5 km | 1 h | 2 jours | 3 h |
| AROME France | 0,025°, environ 2,5 km | 1 h | 2 jours | 3 h |
| AROME France, 15 minutes | 1,5 et 2,5 km | 15 min | 6 h | 1 h |
| ARPEGE Europe | 0,1°, environ 11 km | 1 h | 4 jours | 6 h |
| ARPEGE Monde | 0,25°, environ 25 km | 1 h puis 3 h | 4 jours | 6 h |

Vérifié : https://open-meteo.com/en/docs/meteofrance-api. Délai mesuré : le calcul AROME HD de
18 h UTC était disponible chez eux à 23 h 13 UTC, soit environ 5 h après.

**Quel modèle est le plus juste ?** Comparaison avec quatre stations de Météo-France, sur
environ 460 heures chacune, du 6 au 25 décembre 2026 (calcul fait ce jour). L'écart est l'erreur
absolue moyenne :

| Station | Vent, choix automatique (ICON) | Vent, Météo-France | Température, ICON | Température, Météo-France |
|---|---|---|---|---|
| Valensole | 4,8 km/h, sous-estimé de 2,8 | 3,8 km/h, sous-estimé de 0,3 | 1,0 °C | 1,0 °C |
| Montélimar | 3,5 | 3,2 | 0,5 | 0,6 |
| Lyon-Bron | 2,4 | 2,6 | 0,5 | 0,7 |
| Paris-Montsouris | 2,1 | 2,0 | 0,4 | 0,6 |

Les deux se valent, sauf pour le vent à Valensole, où Météo-France est nettement meilleur. Je
retiens Météo-France pour cela et parce que la source est française, sous licence claire
(choix de l'agent). Vingt jours de décembre ne prouvent rien pour l'été.

### 3.4 Les variables

| Besoin du jeu | Variable | Unité |
|---|---|---|
| Vent | `wind_speed_10m`, `wind_direction_10m` (d'où il vient), `wind_gusts_10m` | km/h, degrés |
| Pluie | `precipitation` (total de l'heure passée, neige comprise) | mm |
| Neige qui tombe | `snowfall` | cm |
| Nuages | `cloud_cover` | % |
| Température | `temperature_2m` | °C |
| Orage, brouillard | `weather_code` (code OMM) | code |

- **`snow_depth` (hauteur de neige) est vide sur les trois villes avec Météo-France**, et rempli
  avec le choix automatique. En altitude, ce dernier est loin du réel : 11 cm à Pra Loup le
  23 décembre, contre 71 cm mesurés la veille sur place. Vérifié par appel.
- Le code météo n'est pas publié par Météo-France : Open-Meteo le déduit des autres valeurs.
  Vérifié : https://open-meteo.com/en/docs/meteofrance-api
- `sunrise` et `sunset` existent ; nous n'en avons pas besoin (section 6).

### 3.5 Le passé

- `past_hours` et `past_days` (92 jours au plus) sur l'adresse habituelle. Vérifié :
  https://open-meteo.com/en/docs et par appel.
- Ce passé est une suite de **prévisions récentes** mises bout à bout, pas des mesures (leur
  documentation le dit pour l'historique des prévisions ; je l'étends à `past_hours`).
- Au-delà : `historical-forecast-api.open-meteo.com` (AROME HD depuis le 2022-11-13) et
  `archive-api.open-meteo.com` (réanalyse depuis 1940). Vérifié sur la documentation
  (https://open-meteo.com/en/docs/historical-forecast-api), **pas par appel** : voir 4.3.

### 3.6 L'héberger soi-même

Possible. Leur guide demande 8 Go de mémoire (16 conseillés) et au moins 100 Go de disque NVMe,
avec une image Docker qui lit les données publiques sur Amazon S3. Le code est sous AGPLv3, les
données sous CC BY 4.0. Vérifié sur
https://github.com/open-meteo/open-meteo/blob/main/docs/getting-started.md ; AROME HD est bien
présent et à jour sur ce stockage (appel réussi, section 4). L'installation n'a pas été
essayée. C'est la porte de sortie si les limites gênent un jour : la même API, sans quota.

## 4. Les appels réels

### 4.1 L'appel du jeu (choix de l'agent)

Un seul appel par maille donne 10 jours passés et 48 h à venir :

```
https://api.open-meteo.com/v1/forecast?latitude=43.8&longitude=6.0&hourly=temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code&models=meteofrance_seamless&past_hours=240&forecast_hours=48&timezone=UTC
```

Résultat : 200 en 72 ms, 288 heures, aucune valeur vide, 15,4 Ko (3,3 Ko compressés). L'en-tête
de réponse `X-RateLimit-Cost` indique **1,0 appel**. Au-delà de 14 jours ou de 10 variables, le
coût monte. Cet en-tête permet au serveur de surveiller sa consommation.

### 4.2 Les autres appels réussis

Chacun répond 200. Dans ce tableau, `VARS` vaut
`temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code`
et `BASE` vaut `https://api.open-meteo.com/v1/forecast`. Les coordonnées sont celles de
Valensole ; les mêmes appels ont réussi pour Lyon (`latitude=45.76&longitude=4.84`) et Paris
(`latitude=48.86&longitude=2.35`).

| Quoi | Adresse | Temps, trois villes | Poids (compressé) |
|---|---|---|---|
| Météo actuelle | `BASE?latitude=43.84&longitude=5.98&current=VARS,is_day&timezone=UTC` | 63 à 82 ms | 0,6 Ko (0,3) |
| 48 h passées et 48 h à venir | `BASE?latitude=43.84&longitude=5.98&hourly=VARS,snow_depth&past_hours=48&forecast_hours=48&timezone=UTC` | 61 à 82 ms | 6 Ko (1,4) |
| Le même, par Météo-France | `BASE?latitude=43.84&longitude=5.98&hourly=VARS,snow_depth&past_hours=48&forecast_hours=24&models=meteofrance_seamless&timezone=UTC` | 61 à 86 ms | 4,7 Ko (1,1) |
| Horaire, lever et coucher | `BASE?latitude=43.84&longitude=5.98&hourly=VARS,snow_depth&daily=sunrise,sunset&past_days=2&forecast_days=3&timezone=UTC` | 62 à 171 ms | 7,7 Ko (1,8) |
| Lever et coucher seuls | `BASE?latitude=43.84&longitude=5.98&daily=sunrise,sunset,daylight_duration&forecast_days=3&timezone=UTC` | 59 à 81 ms | 0,5 Ko (0,3) |
| Trois lieux en un appel | `BASE?latitude=43.84,45.76,48.86&longitude=5.98,4.84,2.35&current=VARS&timezone=UTC` | 61 ms | 1,9 Ko (0,5) |

Trois lieux avec 96 heures horaires coûtent 3,0 appels, lu dans l'en-tête.

Météo actuelle lue à 1 h UTC, le 26 décembre 2026 :

| Lieu | Température | Vent, rafales | Venant de | Nuages |
|---|---|---|---|---|
| Valensole | 11,3 °C | 14,8 km/h, 27,0 | 26° (nord-nord-est) | 0 % |
| Lyon | 6,9 °C | 5,3 km/h, 12,2 | 298° (ouest-nord-ouest) | 100 % |
| Paris | 10,6 °C | 4,9 km/h, 11,2 | 197° (sud-sud-ouest) | 100 % |

Hors Open-Meteo, sans compte :

| Quoi | Adresse | Résultat |
|---|---|---|
| Stations des Alpes-de-Haute-Provence, 2025-2026, CSV horaire | https://meteofrance.s3.sbg.io.cloud.ovh.net/data/synchro_ftp/BASE/HOR/H_04_latest-2025-2026.csv.gz | 10,7 Mo en 0,65 s. **Il y a une station à Valensole** (04230001). Dernière mesure : 22 h plus tôt |
| Les mêmes pour la Drôme, le Rhône et Paris | même adresse avec `H_26`, `H_69`, `H_75` | 14,0, 9,8 et 3,6 Mo, moins de 1 s chacun |
| AROME 0,01°, une échéance, paquet SP1 | https://meteofrance-pnt.s3.rbx.io.cloud.ovh.net/pnt/2026-12-25T21:00:00Z/arome/001/SP1/arome__001__SP1__04H__2026-12-25T21:00:00Z.grib2 | 22,7 Mo en 0,55 s. L'adresse change à chaque calcul |
| MET Norway, prévision | https://api.met.no/weatherapi/locationforecast/2.0/complete?lat=43.84&lon=5.98 | 116 ms, 60 Ko (4,8) |
| MET Norway, soleil | https://api.met.no/weatherapi/sunrise/3.0/sun?lat=43.84&lon=5.98&date=2026-12-21&offset=+00:00 | 153 ms |
| État d'AROME HD sur le stockage d'Open-Meteo | https://openmeteo.s3.amazonaws.com/data/meteofrance_arome_france_hd/static/meta.json | 200 |

### 4.3 Les appels qui ont échoué

- **Les deux historiques longs d'Open-Meteo.** Une demande de cinq ans pour cinq lieux est restée
  sans réponse ; des demandes d'un an, puis de trois jours, aussi. Ensuite, toute demande vers
  les deux adresses renvoie `429 Too many concurrent requests`, encore plusieurs minutes après.
  Hypothèse : mes demandes abandonnées occupaient toujours leurs places. L'adresse principale
  n'a jamais été touchée. Leçon : ne jamais faire dépendre le jeu de ces deux adresses.
- **Les API de Météo-France** (observations et AROME) : `401 Missing Credentials` sans clé.
- **L'observatoire naval américain**, voulu comme troisième contrôle du soleil : connexion
  impossible d'ici.

## 5. Météo-France en données ouvertes

- **Libre, sans clé** : les fichiers AROME, ARPEGE et les relevés des stations, sous Licence
  Ouverte 2.0. Vérifié par le catalogue et par téléchargement.
- **Libre, avec compte et clé** : les API AROME et ARPEGE, observations des 24 dernières heures
  (pas de 6 minutes), radar toutes les 5 minutes. Exemple :
  https://www.data.gouv.fr/dataservices/api-donnees-dobservation. Aucun compte n'a été créé.
- **Le poids** : le seul paquet SP1 à 0,01° (température, humidité, vent et rafales) pèse 1,18 Go
  par calcul, soit environ 9,5 Go par jour pour huit calculs. En 0,025°, SP1 pèse 457 Mo par
  calcul et contient aussi des champs de précipitations.
- **Le format** : GRIB2 compressé en CCSDS (modèle de représentation 5.42), constaté dans les
  fichiers. Des lecteurs JavaScript existent sur npm (`@mattnucc/gribberish`, `grib2class`) ; je
  n'ai pas vérifié qu'ils lisent cette compression. C'est une petite chaîne de traitement à
  écrire et à surveiller, alors qu'Open-Meteo la fait déjà sur les mêmes données.
- **Où c'est utile** : le CSV des stations est du mesuré, et se lit avec les outils standards.

### Les autres sources

| Source | Verdict | Raison |
|---|---|---|
| MET Norway | **Secours** | Sans clé, CC BY 4.0, mondial. Mais aucun passé, ni rafales ni quantité de neige dans la réponse lue pour Valensole, et un contact à donner dans `User-Agent` |
| ECMWF open data | Écarté | CC BY 4.0, usage commercial permis, mais encore du GRIB2, à 0,25° (0,1° depuis octobre 2026). Vérifié : https://www.ecmwf.int/en/forecasts/datasets/open-data |
| OpenWeather | Écarté | Inscription et clé par serveur ; données sous ODbL, licence à partage à l'identique, gênante à côté du reste. Limites vérifiées : https://openweathermap.org/price |

## 6. La nuit : un calcul local suffit

L'heure du soleil ne dépend que du lieu et de la date. J'ai écrit l'équation solaire de la NOAA
(une vingtaine de lignes, essai jetable) et l'ai comparée pour Valensole, les 21 juin et
21 décembre 2026, à Open-Meteo et à MET Norway : **moins d'une minute d'écart**. Un calcul prend
2 millionièmes de seconde. La NOAA annonce la même précision, à la minute, pour nos latitudes :
https://gml.noaa.gov/grad/solcalc/calcdetails.html

**Recommandation (choix de l'agent) : la bibliothèque SunCalc.** Elle donne aussi la position du
soleil et la lune, dont le moteur 3D aura besoin. Version 2.1.4 de novembre 2026, sans
dépendance, licence BSD à deux clauses, types TypeScript fournis. Vérifié :
https://github.com/mourner/suncalc. Je ne l'ai pas exécutée.

### Les définitions

| Seuil | Centre du soleil | Ce que l'on voit |
|---|---|---|
| Lever et coucher | 0,833° sous l'horizon : le bord du soleil affleure | Il fait jour |
| Crépuscule civil | jusqu'à 6° sous l'horizon | On distingue encore bien le décor |
| Crépuscule nautique | jusqu'à 12° | L'horizon se devine |
| Crépuscule astronomique | jusqu'à 18° | Au-delà, nuit noire |

Seuils vérifiés : https://gml.noaa.gov/grad/solcalc/glossary.html et la page NOAA ci-dessus. La
dernière colonne est une description courante, non sourcée.

### Les heures à Valensole, en heure légale française

| Début et fin | 21 juin 2026 | 21 décembre 2026 |
|---|---|---|
| Lever et coucher | 5 h 53 – 21 h 21 (15 h 28) | 8 h 06 – 17 h 01 (8 h 54) |
| Crépuscule civil | 5 h 17 – 21 h 58 (16 h 41) | 7 h 33 – 17 h 34 (10 h 00) |
| Crépuscule nautique | 4 h 30 – 22 h 45 | 6 h 57 – 18 h 10 |
| Crépuscule astronomique | 3 h 29 – 23 h 46 | 6 h 22 – 18 h 45 |

La première ligne est confirmée par les deux services ; les crépuscules viennent de mon seul
calcul. À Paris le 21 décembre, le jour ne dure que 8 h 15. Le 21 juin, la nuit astronomique n'y
tombe jamais : cette définition est donc à exclure.

**Recommandation (choix de l'agent) :** l'abeille vole du lever au coucher. Le crépuscule civil
sert de transition, une demi-heure environ : elle ralentit et s'endort le soir, s'étire le matin.
Prendre le crépuscule civil comme limite donnerait 1 h 06 de vol en plus en décembre.

Attention : l'heure du soleil dépend du lieu. Il faut la calculer à la position de l'abeille, pas
à celle du joueur, et garder tout en UTC.

## 7. Dimensionnement et cache

### La proposition (choix de l'agent)

- **Maille** : 0,1° en latitude et en longitude, soit environ 11 km sur 8. L'abeille la traverse
  en une demi-heure environ. Clé : les coordonnées arrondies à une décimale.
- **Durée** : 3 h, le rythme d'AROME. L'appel rapporte des valeurs horaires : entre deux appels,
  le jeu lit l'heure courante dans le cache et interpole, le ciel change donc sans nouvel appel.
- **Rangement** : dans SQLite, pour survivre à un redémarrage.
- **À la demande** : seulement les mailles où une abeille vole ou est regardée.
- **En panne** : le cache contient 48 h d'avance. Au-delà, MET Norway ; sinon, temps calme.

### Les appels par jour

Ligne droite Paris → Lyon → Valensole, 624 km, abeilles réparties au hasard (calcul fait ce
jour) :

| Maille | Mailles sur la ligne | Durée | 100 abeilles | 1 000 | 10 000 |
|---|---|---|---|---|---|
| **0,1°** | 87 | **3 h** | **480** | **696** | **696** |
| 0,1° | 87 | 1 h | 1 440 | 2 088 | 2 088 |
| 0,025° (celle d'AROME) | 347 | 3 h | 696 | 2 624 | 2 776 |
| 0,25° | 35 | 3 h | 264 | 280 | 280 |

**Sur la ligne, tout tient** : le nombre d'appels dépend des mailles, pas des abeilles. Un tracé
qui suit les vallées aura un peu plus de mailles.

**Le vrai risque est ailleurs : les raccordements.** Chaque abeille part de sa commune. Dans le
pire cas, toutes sont dispersées en France au même instant (rafraîchissement toutes les 3 h,
territoire pris à environ 550 000 km², ordre de grandeur non sourcé) :

| Maille des raccordements | 100 abeilles | 1 000 | 10 000 |
|---|---|---|---|
| 0,1° | 794 | 7 414 | **40 761 : dépasse** |
| 0,25°, environ 28 km sur 19 | 763 | 5 134 | 8 293 |

Règle proposée : 0,1° partout au début ; au-delà de 1 000 mailles actives, les raccordements
passent à 0,25°. Avec la ligne, le pire cas à 10 000 abeilles donne environ 9 000 appels par jour
et 280 000 par mois : cela tient, mais sans marge. À ce stade, il faudra héberger Open-Meteo
soi-même ou espacer les appels des abeilles endormies. Étaler aussi les appels pour rester sous
600 par minute après un redémarrage.

## 8. Le vent et la vitesse

### Le calcul

Le vent est donné par la direction d'**où il vient**. Avec le cap de l'abeille, pris sur le
tracé :

```
vent arrière = − vitesse du vent × cos(direction du vent − cap)
vitesse au sol = 25 km/h + vent arrière, jamais sous le plancher
```

Le cap vaut environ 151° de Paris à Lyon et 157° de Lyon à Valensole, en ligne droite. Un vent
de nord-ouest pousse ; un vent de sud-est freine. Le mistral est donc un cadeau. Le vent de
travers est ignoré dans le calcul (choix de l'agent) : il sert au décor et à l'animation.

### Quelle hauteur ?

**10 m suffit (choix de l'agent).** C'est la hauteur des stations et de tous les modèles.

- Plus près du sol, le vent faiblit : à 2 m, environ 0,75 fois celui de 10 m au-dessus d'une
  herbe rase. Vérifié : https://www.fao.org/4/x0490e/x0490e07.htm
- Plus haut, il forcit : à 80 m, 1,8 à 1,9 fois celui de 10 m en moyenne sur la semaine passée,
  aux cinq points essayés (appel fait ce jour, choix automatique du modèle).
- Utiliser le vent moyen pour la vitesse. Les rafales ne servent qu'à secouer le décor.

### Les seuils des vraies abeilles

- Elles ne butinent ni sous la pluie, ni par vent de plus de 24,1 km/h (15 miles par heure) ; un
  autre auteur donne 24 à 34 km/h.
- Température minimale : environ 10 °C pour un vol, 12 à 13 °C pour butiner.
- Vérifié : https://extension.umaine.edu/ipm/?p=15134. La hauteur de mesure du vent n'y est pas
  indiquée : si le seuil vaut à hauteur de fleur, il correspond à environ 32 km/h à 10 m.

Ce que cela donne en vrai, mesures horaires du 2025-01-01 au 2026-12-25, jour et nuit (calcul fait
ce jour, cap de 157°) :

| Station | Vent de face ≥ 15 km/h | De face ≥ 25 km/h | De dos ≥ 15 km/h | Vent > 24 km/h | Sous 10 °C | Pluie |
|---|---|---|---|---|---|---|
| Paris-Montsouris | 1,4 % | 0,0 % | 2,2 % | 1,2 % | 31 % | 7 % |
| Lyon-Bron | 11,5 % | 4,1 % | 10,3 % | 8,4 % | 34 % | 7 % |
| Montélimar | 1,6 % | 0,1 % | 19,2 % | 13,5 % | 29 % | 7 % |
| Valensole | 5,7 % | 0,5 % | 8,7 % | 5,7 % | 36 % | 6 % |

Trois leçons pour les règles :

1. **Le plancher de vitesse est indispensable mais rarement atteint.** Le pire vent de face
   mesuré est de 54,7 km/h à Lyon-Bron : sans plancher, l'abeille reculerait.
2. Le froid gêne bien plus que le vent : un tiers des heures est sous 10 °C. C'est
   l'hyperloop qui abrite l'abeille.
3. Un modèle lisse les pointes. Le 19 décembre 2026 à Lyon, vent de face maximal : 50,9 km/h
   mesurés, 38,1 selon Météo-France (point à environ 5 km de la station), 29,8 selon le choix
   automatique (point à environ 9 km).

## 9. Les scénarios enregistrés

**Forme (choix de l'agent) : une réponse d'API figée**, un fichier JSON par scénario, exactement
ce que renvoie l'appel de la section 4.1, plus une courte fiche : lieu, dates, adresse d'appel,
source, licence. Le serveur la lit par la même porte que la vraie météo. Il décale les dates pour
que la première heure du scénario tombe maintenant. Rien d'autre à inventer, et le test exerce le
vrai code. Compter 5 Ko pour trois jours. Garder les fichiers dans le dépôt est permis : CC BY 4.0
autorise la republication avec la mention.

De vraies journées, trouvées dans les mesures de Météo-France de 2025 et 2026 :

| Scénario | Lieu et date | Mesuré |
|---|---|---|
| Vent de face | Lyon-Bron, 2026-12-19 | 50,9 km/h de face, rafales à 92,5 |
| Tempête | Lyon-Bron, 2025-01-06 | 54,7 km/h de face, rafales à 99,0 |
| Canicule | Montélimar, 2026-08-13 | 40,4 °C |
| Neige | Paris-Montsouris, 2026-01-07 | 10 cm au sol |
| Vent de dos (en plus) | Montélimar, 2026-03-31 | 41,8 km/h de dos, rafales à 99,0 |

- **Le vent de face est prêt à enregistrer** : l'appel suivant a réussi (72 heures, 4,4 Ko) et le
  sera jusque vers le 20 mars 2027, limite des 92 jours :

```
https://api.open-meteo.com/v1/forecast?latitude=45.7&longitude=4.9&hourly=temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code&models=meteofrance_seamless&start_date=2026-12-18&end_date=2026-12-20&timezone=UTC
```

- Pour les autres dates, il faut l'adresse `historical-forecast-api.open-meteo.com`, avec les
  mêmes paramètres : à réessayer, un appel à la fois. Si elle reste muette, les relevés CSV
  donnent température, pluie, vent et neige au sol pour ces journées ; il manquera les nuages et
  le code météo.

## 10. La mention à afficher

Open-Meteo exige un lien à côté de tout endroit où ses données sont affichées, le crédit, un lien
vers la licence et l'indication des modifications. Texte proposé (choix de l'agent), à passer par
les fichiers de traduction :

> Données météo : [Open-Meteo.com](https://open-meteo.com/), à partir des modèles de
> Météo-France, sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Données
> adaptées pour le jeu.

> [Weather data by Open-Meteo.com](https://open-meteo.com/), based on Météo-France models,
> licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Adapted for the game.

- **Dans le jeu** : un petit lien « Météo : Open-Meteo.com » dans le panneau qui affiche la météo,
  et dans le journal de bord. Une page de crédits seule ne suffirait pas à la règle du « à côté ».
  **Écarté par OshOEz le 2026-12-27** : la mention est dans la page de crédits seulement.
- **Relevés de Météo-France** (scénarios) : citer « Météo-France » et la date de mise à jour.
  Vérifié : https://github.com/etalab/licence-ouverte/blob/master/LO.md
- **Secours** : « Based on data from MET Norway », avec un lien.

## 11. Recommandation (choix de l'agent)

1. Open-Meteo, modèle `meteofrance_seamless`, appelé par le serveur, maille 0,1°, cache de 3 h.
2. Neige au sol calculée par nous sur les 10 derniers jours : la neige tombée s'ajoute, la
   température et la pluie la font fondre. La formule reste à régler.
3. SunCalc pour la nuit et la position du soleil.
4. MET Norway en secours, à n'écrire que si une panne dépasse les 48 h du cache.
5. Adresse et clé d'Open-Meteo réglables, pour pouvoir passer à la formule payante ou à un
   hébergement personnel sans toucher au code.

## 12. Ce qui reste non vérifié

- L'accord explicite d'Open-Meteo pour un jeu comme le nôtre : leur page suffit, à mon avis, mais
  personne ne leur a écrit.
- Les deux adresses d'historique long : aucun appel n'a abouti (section 4.3).
- Le prix actuel des formules payantes.
- L'hébergement personnel d'Open-Meteo : lu, pas essayé.
- La lecture du GRIB2 en CCSDS par une bibliothèque JavaScript.
- SunCalc : documentation lue, pas exécutée.
- La qualité du modèle en été et par orage, et la formule de fonte de la neige.
- Si une abeille vole encore pendant le crépuscule civil.

## 13. Questions pour OshOEz

1. **Le jeu restera-t-il sans publicité ni abonnement ?** Les dons sont permis. Si la réponse est
   non, il faut la formule payante, ou héberger Open-Meteo. Recommandation : oui, il le reste.
2. **La nuit commence-t-elle au coucher du soleil ?** Recommandation : oui, avec le crépuscule
   civil comme transition. L'autre choix, voler jusqu'à la fin de ce crépuscule, ajoute environ
   une heure de vol par jour en décembre.
3. **Quel plancher de vitesse par vent de face ?** Recommandation : 5 km/h, atteint dès 20 km/h
   de vent de face, donc surtout autour de Lyon.
