# La collection d'abeilles : conception (2026-12-28)

**État : écrite, relue par un agent neuf, validée par OshOEz le 2026-12-28. Rien n'est construit, et rien ne commence avant que les chantiers en cours soient finis (section 11.1).** Ce document change le
but du jeu. Il se pose sur les [règles du jeu](2026-12-26-hyperbzz-regles-design.md) et sur la conception des villages abeilles (`2026-12-27-villages-abeilles-design.md`, sur
`feat/ensemble`, pas encore dans `dev`) : là où ils se contredisent, celui-ci l'emporte (section 9).

Ce qui est marqué **OshOEz** vient de lui, le 2026-12-28. Tout le reste est un **choix de l'agent**, qu'il peut corriger.

## 0. La réponse courte

1. **Le but du jeu devient une collection** : faire venir à Valensole des abeilles des quatre coins de la France. Chaque ville a la sienne, un personnage avec un nom, un métier et un objet.
2. **36 abeilles** : 20 principales (villes de plus de 150 000 habitants, plus Ajaccio) et 16 rares (100 000 à 150 000 habitants), trouvées par chance. **23 au lancement** : on n'attend pas les douze villes dont la route manque, elles s'ouvrent au fil de l'eau (OshOEz, 2026-12-29 ; c'était 35 le 2026-12-28). Ajaccio arrive avec le jet-ski (OshOEz).
3. **La première part de la grande ville la plus proche du joueur.** Les autres s'ouvrent avec des cartes d'identité : à l'arrivée, à chaque niveau, en parlant et en explorant.
4. **Cinq niveaux**, gagnés au kilomètre, donnent chacun une abeille de plus en même temps, jusqu'à cinq.
5. **Le compte devient celui d'un joueur** : un pseudo, un sac vide au départ, une page profil, des badges, et un passeport à QR code qui sauve tout.
6. **On construit couche par couche, et on lance quand tout est prêt.**

## 1. Pourquoi

OshOEz : « Les abeilles viennent des quatre coins de la France et c'est ça l'objectif du jeu, c'est de collectionner les abeilles que l'on a réussi à faire atteindre la destination. »

Aujourd'hui, une abeille part, arrive, et une sœur identique peut repartir du même endroit. Rien ne distingue le dixième voyage du premier. La collection donne une raison de repartir,
d'aller plus loin et de fouiller les villages.

## 2. Buts, hors du sujet, à éviter

**Buts**

1. Un nouveau joueur comprend en une minute : « je ramène des abeilles de toute la France ».
2. Chaque voyage rapporte quelque chose qu'on garde : une abeille, un objet, une carte, des kilomètres.
3. On n'est jamais bloqué : il y a toujours une ville d'où partir.
4. Perdre son téléphone ne fait pas perdre sa collection.

**Hors du sujet** : le jet-ski, le snowboard (section 14, chacun aura sa conception), les amis et le classement, le combat, les échanges de cartes entre joueurs.

**À éviter**

- **La machine à sous.** Pas de doublon, pas de monnaie, pas d'achat, pas de carte qu'on peut rater pour toujours.
- **La corvée.** Cinq abeilles ne doivent pas demander cinq fois plus de gestes : cinq au plus, une seule à l'écran.
- **Le catalogue sans âme.** 36 abeilles identiques avec un nom différent seraient un échec, même si tout marche.
- **La semaine vide.** Plus de la moitié des Français partent d'une ville à 7 jours de vol ou plus : il faut une récompense dès le deuxième jour.

## 3. Ce qui existe aujourd'hui

Vérifié dans le code le 2026-12-28, sur `origin/dev` (`228c27e`) et `feat/ensemble`.

| Sujet | État réel |
|---|---|
| Le point de départ | Toutes les abeilles partent de Lyon. Le départ « de là où est le joueur » est dans les règles, jamais construit |
| Les lignes | Une seule se joue, Lyon → Valensole. Le serveur, la base et la page n'en connaissent qu'une |
| Plusieurs abeilles | La table `bee` en garde plusieurs par ruchée (`UNIQUE (hive, sister)`), mais le serveur ne lit que la dernière (`store.bee`) |
| Le pseudo | C'est déjà celui du joueur, dans la table `hive` |
| Les objets | 200 annoncés, 25 modèles existants, dont 20 donnés au départ. La tenue vaut pour toute la ruchée |
| La clé du compte | Un numéro secret de 16 chiffres, sans e-mail. Il se relit dans le jeu, sur un appareil déjà ouvert |
| Les villages, l'énergie | Construits sur `feat/ensemble` (lot 1), pas encore joués par OshOEz. Fouiller et parler n'existent pas encore |

## 4. La boucle

```text
  Ta grande ville la plus proche ──► ta première abeille
                                          │
        ┌─────────────────────────────────▼──────────────────────────────┐
        │  LE VOYAGE  de village en village (énergie, haltes)            │
        │    parler, fouiller ──► objets, cartes rares                   │
        │    assez de kilomètres ──► NIVEAU : +1 abeille, +1 carte       │
        └─────────────────────────────────┬──────────────────────────────┘
                                          ▼
        VALENSOLE ──► elle entre dans l'album, son objet dans ton sac
                  ──► la roulette t'ouvre une nouvelle ville ──► on repart
```

## 5. Les règles

Toutes les valeurs chiffrées sont à régler en jouant. Elles vont dans `commun/dosage.ts`, avec celles des villages.

### 5.1 Le joueur et sa première abeille

- Le joueur choisit **un pseudo, le sien** (OshOEz). L'abeille a déjà son nom.
- **Le premier départ se fait de la grande ville la plus proche de lui**, parmi les 36 (OshOEz). Son abeille est le personnage de cette ville et compte dans l'album, même si elle est rare.
- Le téléphone calcule la ville la plus proche, à vol d'oiseau. **La position ne quitte pas l'appareil** : le serveur ne reçoit que le nom de la ville.
- Position refusée, impossible ou hors de France : il choisit dans la liste. Le bouton « Choisir moi-même » est toujours visible.
- **Tant qu'Ajaccio n'est pas ouverte**, un joueur en Corse se voit proposer la ville du continent la plus proche.
- La ville proposée s'affiche avant d'être retenue, avec sa durée de voyage. Il peut en prendre une autre : le jeu ne vérifie pas.

### 5.2 Les 36 villes

- **Seules ces 36 villes sont des départs** (OshOEz). Un village abeille est une halte, jamais un départ. Une ville du réseau sous 100 000 habitants n'est pas un départ non plus.
- Le seuil est la population municipale des communes, lue le 2026-12-28 sur `geo.api.gouv.fr`. **La liste est figée** : un recensement ne la change pas.
- La moitié des Français vivent à moins de 28 km de l'une d'elles, à vol d'oiseau.

| Groupe | Villes | Distance totale estimée |
|---|---|---|
| **Les 20** | Paris, Marseille, Lyon, Toulouse, Nice, Nantes, Montpellier, Strasbourg, Bordeaux, Lille, Rennes, Toulon, Reims, Saint-Étienne, Le Havre, Dijon, Angers, Grenoble, Nîmes, Ajaccio | 10 400 km |
| **Les 16 rares** | Aix-en-Provence, Clermont-Ferrand, Le Mans, Brest, Tours, Amiens, Annecy, Limoges, Metz, Perpignan, Besançon, Rouen, Orléans, Caen, Mulhouse, Nancy | 10 400 km |

### 5.3 Une abeille est un personnage

- **Une par ville** (OshOEz) : nom, métier, caractère en une phrase, objet fétiche. La liste proposée est en section 8.
- Toutes partagent le même modèle 3D et le même squelette. Ce qui les distingue : leur objet, une teinte de fourrure ou de rayures, leur texte.
- **Son objet entre dans le sac à son arrivée.** Pendant le voyage, elle le porte.
- **Aider une abeille, c'est l'amener à Valensole** (OshOEz). Il n'y a pas de quête avant le départ.

### 5.4 Les cartes d'identité

Une carte ouvre une ville : son abeille peut partir. Une carte reçue ne se perd jamais.

| D'où vient la carte | Laquelle | Règle |
|---|---|---|
| **Le premier départ** | La ville la plus proche | Donnée |
| **Une arrivée à Valensole** (OshOEz) | Une des 20, par la roulette | Toujours une |
| **Un niveau gagné** (OshOEz) | Une des 20, donnée par une abeille de l'auberge ; à Valensole, qui n'a pas d'auberge, par une abeille restée au Terminus | Toujours une |
| **Parler dans un village** (OshOEz) | Une rare | Il y a **toujours une abeille à qui parler** à l'auberge, une conversation par halte. Une fois sur dix, elle a une carte. Après douze haltes sans, elle en a une à coup sûr |
| **Fouiller un village** (OshOEz) | Une rare | Un coffre sur quarante. Attend le lot 2 des villages |

- **Un niveau gagné à Valensole donne deux cartes de suite**, celle du niveau puis celle de la roulette. C'est voulu : la deuxième abeille a besoin d'une ville d'où partir.
- **Quand les 20 sont toutes ouvertes**, la roulette et les niveaux donnent une rare. Quand toutes le sont, ils donnent un objet.
- **Une ville pas encore ouverte dans le jeu** ne sort jamais : Ajaccio, jusqu'au jet-ski. Sa case de l'album dit « Bientôt, par la mer ».
- **Le serveur tire**, et l'écran montre le résultat. La roulette n'est qu'une animation ; elle se passe d'un toucher, et s'arrête net si le système demande moins d'animations.

### 5.5 Les cinq niveaux

Style B, choisi par OshOEz. Chaque niveau donne **une abeille de plus en même temps** (OshOEz) et une carte.

| Niveau | Nom | Kilomètres de toutes tes abeilles | Abeilles en même temps |
|---|---|---|---|
| 1 | Passagère clandestine | 0 | 1 |
| 2 | Voyageuse | 100 | 2 |
| 3 | Globe-butineuse | 1 500 | 3 |
| 4 | Cheffe de ligne | 4 000 | 4 |
| 5 | Légende de la ligne | 10 000 | 5 |

- **Le niveau se gagne en se posant dans un village**, une fois le seuil passé (OshOEz). Valensole compte comme un village.
- **Le niveau 2 se gagne aussi à la première arrivée**, même sous 100 km : Aix, Toulon et Marseille sont plus proches que ça.
- Si le joueur est absent quand elle se pose, la scène l'attend. Un seul niveau à la fois à l'écran.
- « Grand Voyageur » est évité : c'est le nom du programme de fidélité de la SNCF.

**Durée attendue**, à 100 km par jour et par abeille, places toujours remplies : niveau 2 au jour 2, niveau 3 vers le jour 8, niveau 4 vers le jour 16, niveau 5 vers le jour 31. L'album des 20
prend un bon mois, les 36 environ deux mois. Avec deux départs par jour, deux fois moins.

### 5.6 Plusieurs abeilles à la fois

- Chaque abeille a son énergie, son nectar, sa tenue, son carnet et ses haltes. Les règles des villages valent pour chacune.
- **Une seule à l'écran.** Une bande de portraits passe de l'une à l'autre et dit laquelle attend une décision.
- Le bouton du moment parle de l'abeille à l'écran. S'il n'a rien à proposer, il mène à celle qui attend.
- Deux abeilles du même joueur ne partent pas de la même ville en même temps.
- Une place libre ne se perd pas et ne presse personne.

### 5.7 Le sac et les objets

- **Le sac est vide au départ** (OshOEz). Les 20 objets donnés jusqu'ici deviennent du butin.
- Le sac est commun ; **la tenue est propre à chaque abeille**. Un objet existe en un exemplaire : l'équiper sur l'une l'enlève à l'autre, après un mot d'avertissement.
- L'objet fétiche d'une abeille en voyage est à elle : on ne peut le prêter qu'après son arrivée. On peut en revanche lui ajouter d'autres objets.
- L'album garde l'image d'une abeille arrivée, dans sa tenue de ce jour-là. Ses objets redeviennent libres.
- **Un objet par jour et par joueur au bord du chemin**, au lieu de trois : sinon les 23 objets de butin qui existent partiraient en huit jours. **Seul l'objet attrapé compte** (OshOEz, 2026-12-29) : un objet raté peut revenir plus loin le même jour, au rythme normal des tirages ; une fois qu'il en a attrapé un, plus rien jusqu'au lendemain, à l'heure française.

### 5.8 L'arrivée

Dans l'ordre : elle arrive ; sa carte est tamponnée « Arrivée » ; son objet entre dans le sac ; le niveau s'il y en a un ; la roulette ; puis la Sortie et le vol libre, comme aujourd'hui.

### 5.9 Refaire une ville

- **D'une ville déjà ramenée, une sœur peut toujours repartir** : Mélissa arrivée, sa sœur part. Elle compte pour les kilomètres, les badges et les cartes, pas pour l'album.
- **Une sœur ne rapporte pas de second objet fétiche.** Elle part avec celui de sa ville s'il est libre dans le sac, sinon sans. Le joueur l'habille comme il veut.
- Sans cette règle, le jeu se bloquerait : une fois les 20 arrivées, plus aucune abeille en route, donc plus aucune rencontre pour trouver les rares.

### 5.10 Les badges

Ils se montrent sur le profil et n'ouvrent rien. Huit familles, trois rangs : **Cire, Miel, Gelée royale**.

| Badge | Ce qu'il compte | Cire | Miel | Gelée royale |
|---|---|---|---|---|
| La Rassembleuse | Abeilles de l'album ramenées | 5 | 20 | toutes les villes ouvertes, 35 au lancement |
| La Fouineuse | Objets dans le sac (83 existent au lancement) | 10 | 25 | 50 |
| La Bavarde | Conversations dans les villages | 10 | 50 | 200 |
| La Pilier d'auberge | Villages différents visités (environ 300 prévus) | 10 | 40 | 100 |
| La Noctambule | Kilomètres volés de nuit | 100 | 1 000 | 3 000 |
| La Trempée | Heures sous la pluie | 5 | 25 | 100 |
| La Décoiffée | Plus fort vent dans le dos | 20 km/h | 35 km/h | 50 km/h |
| La Tour de France | Régions de départ | 3 | 8 | toutes les régions ouvertes, 12 au lancement |

Les cinq badges de niveau sont plus grands et à part. Leur dessin suit l'habillage du jeu, la carte de voyage : cachet de la poste, encres à plat, forme d'alvéole. **OshOEz choisira sur maquette** (couche 2).

### 5.11 Le passeport

Décidé par OshOEz : le numéro secret devient une image à garder.

- L'image porte le pseudo, le niveau, le numéro en clair et un **QR code**. Deux boutons : « Enregistrer l'image » et « Partager ».
- Elle est proposée à la création, à chaque niveau, et toujours depuis le profil.
- **Pour rouvrir sa collection** : scanner avec la caméra, importer une image qui contient le QR code (OshOEz), ou taper les 16 chiffres.
- **Le QR code est la clé du compte.** L'image le dit en gros : « Garde-la pour toi. Qui l'a peut prendre ta collection. » « Partager » demande une confirmation.
- Le QR code contient un lien du jeu dont la clé est après le `#` : l'appareil photo du téléphone ouvre alors le jeu, et la clé n'est jamais envoyée dans une adresse ni écrite dans un journal. La page
  l'efface de l'adresse dès qu'elle l'a lue.
- **Ouvrir une autre collection sur un appareil qui en a déjà une demande d'abord confirmation**, en montrant le passeport de celle qu'on quitte. C'est à construire : l'avertissement d'aujourd'hui ne sert qu'à la
  création, et `POST /api/session` remplace la collection sans rien demander. Sans cela, un simple lien reçu ferait perdre la sienne.

### 5.12 Le profil

OshOEz : ce n'est pas une deuxième image, c'est **la page profil**, à construire. Elle montre le niveau et ce qui manque pour le suivant, l'album, les badges, les totaux (kilomètres, abeilles, objets,
villages, temps de vol) et le passeport. Elle n'est visible que du joueur ; il peut en faire une capture, qui ne contient aucune clé. Une page publique viendra avec les amis.

### 5.13 Ajaccio et la mer

- **Ajaccio arrive avec le jet-ski, pas avant** (OshOEz, contre la recommandation d'un ferry). Le lancement ne l'attend pas.
- Son trajet sera Ajaccio → Bastia par la montagne, puis Bastia → Nice par la mer (219 km, plus de deux jauges pleines, sans village), puis Valensole. La traversée est le jet-ski ; elle aura sa conception (section 14).
- D'ici là : ni route tracée en Corse, ni carte d'Ajaccio, ni objet fétiche fabriqué. Laetitia est écrite et attend.

## 6. Les écrans

L'habillage est celui des règles, section 6.7. Les croquis disent quoi, pas comment.

| Écran | État | Ce qui change |
|---|---|---|
| La naissance | Refait | Pseudo, ville la plus proche, première carte, passeport |
| Le jeu, vue tunnel et vision | Modifié | La bande des portraits |
| L'auberge | Modifié | Une abeille à qui parler |
| Le dialogue, le niveau, la roulette | Nouveaux | — |
| L'album et la carte d'identité | Nouveaux | — |
| Le profil, les badges, le passeport | Nouveaux | Le numéro secret y déménage |
| Le Sac à dos | Modifié | « Porté par Mélissa » ; tenue par abeille ; vide au début |
| La carte | Modifiée | Toutes ses abeilles, et le trajet de chacune |
| La Feuille d'étape, le Carnet | Modifiés | Le nom de l'abeille ; cartes et niveaux gagnés |
| Le Rucher à Valensole | Nouveau : il est dans les règles, jamais construit | Ses abeilles arrivées y vivent, dans leur tenue d'arrivée, cinq au plus à l'écran, tirées à chaque visite (OshOEz) |
| Le panneau du mainteneur | Modifié | Plusieurs abeilles par joueur, toutes les lignes |

```text
 LA NAISSANCE                        LE JEU
┌──────────────────────────┐        ┌──────────────────────────────┐
│ Ton pseudo               │        │ (Mélissa) (Flo !) (+)        │  ← bande des portraits
│ [ Miellette            ] │        │                              │    « ! » : elle attend
│                          │        │         [ l'abeille ]        │
│ Ta grande ville          │        │                              │
│ [ Me localiser ]         │        │  Vers Rive-Bourdonnante      │
│  Marseille · 1 jour      │        │  31 km/h · énergie 64        │
│ Choisir moi-même         │        │        [ Voir Flo ]          │
└──────────────────────────┘        └──────────────────────────────┘

 L'ALBUM                             LE PROFIL
┌──────────────────────────┐        ┌──────────────────────────────┐
│ Les 20          7 / 20   │        │ Miellette                    │
│ [Mélissa] [Lucie] [?]    │        │ ⬡ VOYAGEUSE     Niveau 2     │
│ [Flo ▸ en route]  [?]    │        │ ▓▓▓▓▓░░░░░  820 / 1 500 km   │
│ Les rares       1 / 16   │        │ 7 abeilles · 12 objets       │
│ [Manon] [?] [?] [?]      │        │ Badges ⬡ ⬡ ⬡ ◌ ◌ ◌ ◌ ◌       │
│                          │        │ [ Album ] [ Mon passeport ]  │
└──────────────────────────┘        └──────────────────────────────┘
```

**Une case de l'album a cinq états** : inconnue (silhouette et région), carte reçue, en route, arrivée, arrivée avec une sœur en route.

**Accessibilité** : chaque portrait, chaque case et chaque réponse est un vrai bouton, nommé pour un lecteur d'écran ; la montée de niveau et la roulette disent leur résultat en texte.

## 7. Les textes

Le ton est celui validé par OshOEz : familier, absurde, chaleureux. Les abeilles s'enthousiasment, se plaignent, puis « y pensent » tout à coup. Tout passe par les fichiers de traduction ; l'anglais est
écrit, pas traduit mot à mot.

**La montée de niveau**, sur le modèle courant des jeux (OshOEz) :

```text
            ✦  NIVEAU SUPÉRIEUR !  ✦
                 [ badge ]
                 VOYAGEUSE
                 Niveau 2
   ─────────────────────────────────────
    Débloqué   2 abeilles en même temps
    Prochain   Globe-butineuse, à 1 500 km
   ─────────────────────────────────────
                [ Continuer ]
```

**On doit comprendre qu'on peut lui parler** (OshOEz) : elle fait signe de la patte, une bulle « ! » flotte au-dessus d'elle, et le bouton du moment devient « Parler ».

**Un dialogue a quatre morceaux**, que le jeu combine : le salut au niveau du joueur, la raison d'être bloquée, « j'y pense », l'amie de telle ville. Il faut 5 saluts, 20 raisons, 8 transitions et 36 amies,
soit 69 phrases par langue. S'y ajoutent 36 réponses à « Elle est comment ? », une par personnage, et 30 conseils ou bêtises pour les abeilles sans carte : **135 en tout**. Au Terminus, l'abeille n'est pas bloquée : elle est restée,
« juste pour l'odeur ». Le premier dialogue ajoute l'explication : on trouve d'autres cartes en parlant et en fouillant.

> « Oh, une **Voyageuse** ! Trop bien ! Moi, je suis bloquée ici depuis trois semaines. J'avais dit “juste un café”.
> Ah, mais j'y pense ! Tu pourrais aller aider mon amie Mélissa, à **Marseille** ? Elle rêve d'aller butiner la lavande, mais elle a peur de rater l'arrêt. Tiens, sa carte !
> Il y en a plein d'autres comme elle. Parle aux gens, fouille les villages. »
>
> **[ J'y vais ! ]**  **[ Elle est comment, Mélissa ? ]**

- « Une **Globe-butineuse**, ici ?! Moi, j'attends ma correspondance depuis mardi. Je ne sais plus quel mardi. Dis, mon amie Maëva, à **Lille**, a fait sa valise il y a deux ans… »
- « Une **Cheffe de ligne** ! Je me tiens droite. Je suis coincée ici, j'ai perdu mon ticket. Je l'ai peut-être mangé. Au fait, tu passes par **Strasbourg** ? »
- « Attends… la **Légende de la ligne** ?! Je peux toucher ton sac ? Bon. J'ai une cousine à **Ajaccio**, et elle ne sait pas nager. » (avec le jet-ski)

Les deux réponses mènent à la carte : rien ne se rate. Une abeille sans carte à donner parle aussi, pour un conseil ou une bêtise.

## 8. Les 36 abeilles

Première écriture, à corriger par OshOEz. **Les prénoms** sont tirés des cent plus donnés aux filles en France de 1992 à 2005 (fichier des prénoms de l'Insee), à sa demande du 2026-12-28, sauf Flo, qu'il a choisie pour Paris ; leur répartition par ville est un choix de l'agent. Les objets viennent du catalogue des 200, qui ne grandit donc pas ; ils sortent du butin ordinaire. **Fait** : le modèle existe.

### Les 20

| Ville | Nom | Métier et caractère | Objet fétiche | Fabrication |
|---|---|---|---|---|
| Paris | Flo | Concierge. Sait tout sur tout le monde, surtout le faux | Chapeau toit de Paris | Meshy |
| Marseille | Mélissa | Docker. « Je porte tout. Même la conversation. » | Boules de pétanque | code |
| Lyon | Lucie | Guide des traboules, perdue depuis mardi | Lumignon | code |
| Toulouse | Aurore | Astronaute, en attente de fusée | Sac de sortie spatiale | Meshy |
| Nice | Lisa | Bronzeuse professionnelle, à l'ombre | Crème solaire sur le nez | code |
| Nantes | Élodie | Pilote de grandes machines, sans permis | Lunettes d'aviateur | **Fait** |
| Montpellier | Pauline | Étudiante, onzième année | Cartable | code |
| Strasbourg | Noémie | Prépare Noël dès février | Guirlande lumineuse | code |
| Bordeaux | Valentine | Goûteuse de nectar. Trouve des notes de pneu | Monocle | code |
| Lille | Maëva | Brocanteuse. Valise prête depuis deux ans | Valise à autocollants | code |
| Rennes | Fanny | Guitariste. Ne connaît qu'un morceau, très long | Guitare de poche | code |
| Toulon | Océane | Capitaine, a le mal de mer | Casquette de capitaine | Meshy |
| Reims | Emma | Déboucheuse de bouteilles, avec le dard | Bouchon de sécurité | code |
| Saint-Étienne | Amélie | Inventrice. Trois brevets, zéro mode d'emploi | Ceinture à outils | Meshy |
| Le Havre | Marie | Architecte. Ne dessine que des carrés | Casque de chantier | Meshy |
| Dijon | Éloïse | Moutardière. Jure que ce n'est pas du miel | Pot de miel | **Fait** |
| Angers | Chloé | Fleuriste, allergique | Ombrelle pissenlit | code |
| Grenoble | Elsa | Monitrice de snowboard, descend à pied | Masque de ski | Meshy |
| Nîmes | Romane | Couturière. Tout en jean, même les rideaux | Salopette | code |
| Ajaccio | Laetitia | Stratège. A un plan pour tout, sauf pour la mer : elle ne sait pas nager | Bouée canard | Meshy |

### Les 16 rares

| Ville | Nom | Métier et caractère | Objet fétiche | Fabrication |
|---|---|---|---|---|
| Aix-en-Provence | Manon | Peintre d'une seule montagne, quatre-vingts fois | Palette de peintre | code |
| Clermont-Ferrand | Sarah | Surveille les volcans, au cas où | Casque de pompier | Meshy |
| Le Mans | Audrey | Pilote. Tourne en rond, mais vite | Casque intégral | Meshy |
| Brest | Solène | Météo. « Il ne pleut pas, il fait frais. » | Chapeau de pluie jaune | Meshy |
| Tours | Margot | Châtelaine remplaçante | Couronne en papier doré | code |
| Amiens | Ophélie | Exploratrice, vingt mille lieues sans bagage | Casque de scaphandrier | Meshy |
| Annecy | Coralie | Plongeuse de lac, là où elle a pied | Masque et tuba | code |
| Limoges | Anaïs | Porcelainière, très maladroite | Pansement sur la joue | code |
| Metz | Clémence | Détective. Cherche un dragon | Casquette de détective | Meshy |
| Perpignan | Célia | Mesure le vent en tombant | Manche à air | code |
| Besançon | Justine | Horlogère, toujours en retard | Clé de jouet mécanique | code |
| Rouen | Alice | Sonneuse de cloches. « Pardon ? » | Cache-oreilles | code |
| Orléans | Laura | Jardinière. Parle aux plantes, attend les réponses | Arrosoir | Meshy |
| Caen | Mathilde | Factrice des plages. Son courrier s'envole | Cerf-volant | code |
| Mulhouse | Charlotte | Contrôleuse. A perdu son propre billet | Passe de l'hyperloop | code |
| Nancy | Jade | Bijoutière, tout en courbes | Broche coccinelle | code |

**À faire pour le lancement : 33 objets**, 12 par Meshy (240 à 276 crédits, au coût estimé de 20 à 23 pièce) et 21 par le code ; la bouée canard attend le jet-ski. Le dernier solde relevé est de 1 594 crédits, le 2026-12-26 ; Meshy est à rebrancher.

**Le butin ordinaire : 48 modèles au lancement** (OshOEz), soit les 23 qui existent et 25 à faire par Meshy (500 à 575 crédits). À un par jour, sept semaines. Les 25 se choisissent dans le catalogue, les « faciles » d'abord (choix de l'agent).

## 9. Ce qui change dans les règles

| Règle d'aujourd'hui | Devient |
|---|---|
| Le but : amener une abeille à Valensole | Collectionner les 36, dont 35 au lancement |
| « Chaque sœur part de la commune où se trouve le joueur » (OshOEz) | La première part de sa grande ville la plus proche, les suivantes des villes ouvertes (OshOEz) |
| La Bretelle, le raccordement de la commune à la ligne ; ses décors fabriqués à la demande | Abandonnés : personne ne part hors du réseau |
| « Une seule abeille de la ruchée voyage à la fois » (Agent) | De une à cinq, selon le niveau (OshOEz) |
| « Au départ, l'abeille reçoit les 20 accessoires du lot 1 » | Le sac est vide (OshOEz) |
| Une tenue pour toute la ruchée | Une tenue par abeille |
| Trois objets par jour | Un par jour et par joueur ; seul l'objet attrapé compte (OshOEz) |
| La naissance : pseudo, puis abeille à habiller | Pseudo, ville, première carte |
| L'étiquette du pot peut trahir la commune du joueur (E8, 6.2) | Sans objet : elle ne dit qu'une grande ville |
| Le numéro secret se copie | Il devient aussi un passeport (OshOEz) |

Inchangés : le numéro secret comme seule clé, sans e-mail ; la vraie météo ; la vitesse ; les villages et l'énergie ; Valensole, la Sortie, le vol libre ; la lavande violette.

## 10. Les façons de faire

**L'ordre de construction** — OshOEz a choisi **B**.

| | Pour | Contre |
|---|---|---|
| A. Une petite version complète, trois villes, puis les autres (recommandée par l'agent) | On joue la vraie boucle tôt | L'album est presque vide au début |
| **B. Couche par couche, lancement quand tout est prêt** (retenue) | Chaque couche est propre avant la suivante ; un grand lancement | Rien d'amusant avant la couche 4 ; les dosages se règlent tard |
| C. Tout d'un coup, avec les 20 villes | Un seul chantier | Les erreurs se découvrent à la fin |

Pour limiter le défaut de B, **la couche 4 se termine par une partie jouée** par OshOEz sur les villes déjà fabriquées, dans un essai accéléré (`HYPERBZZ_SPEED` existe), avant d'écrire tout le contenu.

**Plusieurs lignes dans le code**

| | Principe | Limite |
|---|---|---|
| **Un trajet par ville** (retenue) | Un trajet est la suite des morceaux de lignes d'une ville à Valensole, mis bout à bout en une seule `Line`. Le vol, la météo, les villages et les objets gardent leur code : seule la ligne qu'on leur donne change | Il faut raccorder proprement les jonctions |
| Un graphe que l'abeille parcourt | Elle change de ligne aux nœuds | Toutes les positions deviennent « ligne + mètres » : tout le code et la base changent |
| Une ligne fabriquée par ville | 36 lignes complètes | Les mêmes kilomètres fabriqués jusqu'à vingt fois |

## 11. L'ordre des travaux

### 11.1 Avant de commencer

OshOEz : « on commencera quand le reste sera fini ». Ce qui doit être dans `dev` :

1. les villages, lot 1 (PR #31, `feat/ensemble`), joués et réglés par OshOEz ;
2. les villages, lot 2 : le vol libre au village et les coffres, d'où viennent des cartes ;

La mer à 0 m (PR #42) et les nœuds du réseau (PR #43) y sont depuis le 2026-12-28.

La cartographie, elle, avance en parallèle jusqu'à la couche 6.

### 11.2 Les couches

| Couche | Contenu | Finie quand |
|---|---|---|
| **1. Le joueur** | La base et le serveur : plusieurs abeilles, cartes, sac, tenue par abeille, niveaux, badges calculés, reprise des joueurs actuels | Les règles de la section 5 passent en tests, sans écran ; une copie de la base de production se convertit |
| **2. Les écrans** | Naissance, portraits, album, carte d'identité, profil, niveau, roulette, dialogue, passeport, sac ; maquettes d'abord, badges dessinés | OshOEz a choisi sur maquette ; chaque écran se voit avec de fausses données, au téléphone, en deux langues |
| **3. Les routes** | Les trajets, le serveur et la page à plusieurs lignes, la carte, le panneau du mainteneur | Deux abeilles volent sur deux trajets différents, dont un qui rejoint une ligne en son milieu |
| **4. Les cartes** | La boucle réunie : arrivée, roulette, dialogues, rencontres, niveaux, le petit Rucher | **OshOEz joue une partie accélérée** et règle les dosages |
| **5. Le contenu** | 36 personnages, 33 objets fétiches, 25 objets de butin, 135 phrases en deux langues, 13 dessins de badges | Une planche par abeille, relue par OshOEz |
| **6. Les villes** | Les 35 trajets assemblés, leurs villages, leur budget de rendu | Chaque trajet est volé d'un bout à l'autre en accéléré, sans erreur |
| **7. Le lancement** | Répétition sur une copie de la production, essai sur téléphones, mise à jour des documents | OshOEz dit oui |

Chaque couche aura son plan. Les couches 5 et 6 peuvent avancer pendant les autres.

**Où vit le travail.** `dev` part régulièrement en production : une couche 1 fusionnée seule viderait le sac des joueurs sans leur montrer les nouveaux écrans.

- Les couches 1 à 4 vivent sur **une branche longue, `feat/collection`**. Chaque couche y entre par sa propre PR, et `dev` y est fusionnée au moins une fois par semaine. Elle ne rejoint `dev` qu'à la couche 7.
- Les routes, les villages et les modèles 3D vont dans `dev` au fil de l'eau : ils ne changent rien au jeu tant qu'aucun trajet ne les utilise.
- Les changements de la base se réunissent en **une seule version** de `VERSIONS` avant le lancement : la production ne connaît pas les étapes.

### 11.3 La cartographie nécessaire

Kilomètres estimés de `reseau.json` ; un vrai tracé est plus long, d'un tiers environ d'après la file de cartographie.

| Pour ouvrir | Tronçons | Longueur | Reste à faire |
|---|---|---|---|
| Les 20, sans Ajaccio | 48 | 3 506 km | 3 032 km |
| Les 16 rares, en plus | 11 | 1 191 km | 1 191 km |

- **Neuf tronçons ne servent à aucune des 36 villes** et peuvent passer après : Dieppe → Rouen, les trois de Chartres → Paris (déjà faits), Poitiers → Tours, La Rochelle → Bordeaux, Bayonne → Pau, Pau → Toulouse, Gap → Sisteron.
- **À faire d'abord** : toujours la ville la plus proche du réseau déjà fait. Sept villes s'ouvrent avec 288 km : Lyon, Nîmes, Saint-Étienne, Aix, Marseille, Montpellier, Toulon. L'ordre complet est dans le [plan d'ensemble](../plans/2026-12-28-collection-abeilles.md), section 8.
- **Chaque route a ses villages, un tous les 15 à 25 km**, jonctions comprises : c'est la règle des villages (5.1). Cela fait **près de 300 villages** à placer et à nommer sur les 4 220 km qui restent, un tiers de plus une fois tracés.
  L'agent propose les noms route par route ; OshOEz les valide, comme pour la première ligne. C'est le plus gros travail d'écriture du chantier, dans la couche 6.
- **La file de cartographie appartient à un autre chantier** : ce document propose cet ordre, il ne le change pas.

## 12. Ce que ça touche dans le code

Pour le constructeur. Les noms sont indicatifs.

| Pièce | Ce qui change |
|---|---|
| `serveur/store.ts` | Une entrée de plus dans `VERSIONS`. `bee` : ville, trajet et sa version, tenue. Nouvelles tables : les cartes (ruchée, ville, provenance, date), les objets possédés avec leur provenance (`find` exige aujourd'hui une abeille et un relevé), les conversations. `store.bee` lit la dernière abeille : chaque appel est à revoir |
| `serveur/world.ts` | Une ligne par abeille au lieu d'une pour le monde. `tick` parcourt les abeilles, pas les ruchées. `sister` devient « faire partir de telle ville » |
| `serveur/main.ts` | Lit tous les trajets. Il refuse aujourd'hui de démarrer si une abeille vole sur une autre version : avec 36 trajets, une version publiée doit rester lisible jusqu'à l'arrivée de sa dernière abeille |
| `commun/api.ts`, `serveur/http.ts` | `State` décrit une abeille. Il faut un état du joueur (niveau, cartes, abeilles, sac) et des routes par abeille. Chaque route vérifie que l'abeille est à la ruchée du cookie |
| `commun/` | Nouveaux, sans réseau ni base : les niveaux, les tirages de cartes, les badges, l'assemblage d'un trajet, la ville la plus proche |
| `referentiel/` | Les trajets, les villes et leurs personnages. Un personnage dit qui et quoi ; ses mots sont dans `traductions/` |
| `moteur/src/pages/game.ts`, `net.ts`, `stream.ts` | L'abeille à l'écran change : le décor se vide et se recharge ailleurs. Le temps que prend ce saut est à mesurer |
| `moteur/src/ui/` | Les écrans de la section 6 |
| `moteur/src/admin.ts`, `pages/bees.ts`, `ground.ts` | Une abeille par ruchée et une seule ligne aujourd'hui |
| `outils/capture.mjs` | Un parcours par écran nouveau |

**Points durs**

1. **Les jonctions.** Deux lignes qui se rejoignent peuvent différer d'altitude : 13 m au nœud de Paris, sur un raccord qu'aucun des 36 trajets n'emprunte. Le premier utile est Manosque, à mesurer. L'assemblage doit lisser l'altitude et le cap, sans passer sous la hauteur de sécurité.
2. **La météo.** Une ligne compte une maille tous les 7,6 km environ. Tout le réseau utile ferait 650 à 900 mailles, relues huit fois par jour : **5 000 à 7 000 appels, pour 10 000 permis par jour** à Open-Meteo,
   sur une adresse partagée. Le serveur charge aujourd'hui toutes les mailles jusqu'à Valensole ; ne charger que jusqu'à la prochaine halte divise ce chiffre.
3. **Deux touchers rapides** ne doivent pas donner deux cartes ni deux départs : tout passe par `withHive`, et la base refuse un doublon.
4. **Le poids** : environ 270 Ko par kilomètre, soit 1,4 à 1,8 Go pour le réseau utile, dans le dépôt et dans l'image du serveur. Où le ranger est une question déjà ouverte dans la passation ; elle devient bloquante
   pour la couche 6.

## 13. Les joueurs actuels

- **Ils gardent tout** : numéro secret, pseudo, abeilles, objets, y compris les 20 donnés, qui deviennent les leurs pour de bon.
- Toutes leurs abeilles viennent de Lyon. **Une abeille arrivée ouvre Lucie comme « arrivée »** ; les suivantes sont ses sœurs. Celle qui vole continue. Le Lumignon entre dans leur sac.
- **Chaque arrivée passée donne une carte des 20**, comme si la règle avait toujours existé.
- Ils ont déjà les lunettes d'aviateur (Nantes) et le pot de miel (Dijon). À l'arrivée d'Élodie et d'Éloïse, ils reçoivent un objet de butin à la place.
- Leur niveau est calculé sur les kilomètres déjà volés. Les scènes de niveau dues se jouent une fois, avec leurs cartes.
- Une ruchée qui n'a jamais volé choisit sa ville comme un nouveau joueur.
- La conversion s'essaie d'abord sur une copie, avec une sauvegarde : elle ne se défait pas autrement.

## 14. Plus tard : le jet-ski et le snowboard

Voulus par OshOEz, hors de ce chantier. Chacun aura sa conception ; voici ce que les recherches ont donné, pour ne pas les refaire.

**Le snowboard**, pour les abeilles des villes de montagne : Grenoble et Annecy parmi les 36.

- **La vidéo d'OshOEz** (21 s, titre affiché « Shred of Light », « A snowboard game that runs in your browser ») montre : caméra de poursuite, trace dans la neige, gerbes de poudre, sauts et rampes, figures nommées avec leur score,
  neige damée, mer de nuages, soleil rasant, nuit aux lampadaires. Images seules, son pas écouté. **Aucun nom de station n'y apparaît**, Bretton Woods compris. Son code et sa licence sont inconnus : inspiration, pas copie.
- **Les pistes réelles** :

| Source | Ce qu'elle a | Licence | Verdict |
|---|---|---|---|
| BD TOPO, IGN | Les remontées (`transport_par_cable`). **Aucune couche de pistes** | Ouverte | Utilisable |
| Pistes de ski (Savoie), État | Les pistes de Savoie, mise à jour 2022 | Ouverte 2.0 | Utilisable, mais aucune des 36 villes n'est en Savoie |
| OpenStreetMap | Les pistes de toutes les Alpes | ODbL | À éviter : le dépôt s'en tient à une licence simple |
| Relief USGS à 1 m, Bretton Woods | Un relevé de 2015 couvre le secteur | Domaine public, à confirmer | Possible, mais la règle « données de l'IGN » demanderait une exception |

- **Recommandé : Chamrousse**, au-dessus de Grenoble. L'IGN y connaît 18 remontées, de 1 672 à 2 255 m pour la télécabine de la Croix, et son relief à 1 m. La descente est dessinée par nous sur la vraie montagne : aucun problème de licence.

**Le jet-ski**, pour la Corse : c'est la traversée de Bastia à Nice, et elle ouvre Ajaccio. Le trait de côte est dans la BD TOPO (`limite_terre_mer`). Le relief côtier de Corse existe au Shom (Litto3D 2017-2018, Licence Ouverte 2.0, mention
« Shom-Collectivité de Corse-Dreal Corse, 2019 »). Ce serait la première donnée hors de l'IGN : à décider alors.

## 15. Les recherches à confier aux agents

À lancer après validation, avant la couche qui en a besoin. Chacune rend un résultat écrit dans `docs/explorations/`.

| # | Question | Avant | Ce qui est déjà su |
|---|---|---|---|
| R1 | Le passeport marche-t-il sur un vrai iPhone et un Android : caméra, image importée, enregistrement, partage ? | Couche 2 | Safari sur iPhone n'a pas de lecteur de QR code actif par défaut : il faut une bibliothèque. Pistes sans dépendance : `jsqr` 1.4.0 (Apache 2.0, plus mise à jour depuis 2021) pour lire, `uqr` 0.1.3 (MIT) pour dessiner |
| R2 | Combien de temps prend le saut d'une abeille à l'autre, et que montrer pendant ce temps ? | Couche 2 | Non mesuré |
| R3 | L'assemblage de deux lignes : marche, cap, objets, villages à la jonction | Couche 3 | **Faite** : [c3-jonctions.md](../../explorations/c3-jonctions.md) |
| R4 | Le coût réel en météo avec 35 trajets et cinq abeilles par joueur | Couche 3 | Le calcul de la section 12 |
| R5 | Comment distinguer 36 abeilles avec un seul modèle : teintes, rayures, tailles | Couche 5 | Un seul modèle, « l'athlète », choisi par OshOEz |
| R6 | Les 33 objets fétiches : images Meshy, essais des plus risqués par le code | Couche 5 | La voie et la difficulté sont dans le [catalogue](../../explorations/e6-accessoires.md) ; 16 des 21 faits par le code y sont dits « risqués » |
| R7 | Où ranger 1,3 à 1,7 Go de carreaux | Couche 6 | **Faite** : ils restent dans git (accepté par OshOEz), [c6-poids.md](../../explorations/c6-poids.md) |
| R9 | Cinq abeilles habillées au plateau de Valensole tiennent-elles dans le budget de rendu ? | Couche 2 | Les règles (10.3) limitent à cinq ; non mesuré |
| R8 | Les noms : marques, personnes réelles, clichés blessants | Couche 5 | **Faite** : [c5-noms.md](../../explorations/c5-noms.md), puis les 36 prénoms refaits |

## 16. Contraintes

- **Le serveur décide** : cartes, niveaux, objets, kilomètres. Le téléphone montre.
- **Vie privée** : ni position, ni commune, ni e-mail. La ville de départ est la seule trace de l'endroit où vit le joueur.
- **Le passeport ne passe par aucun service tiers** : l'image et le QR code sont faits dans la page. La caméra n'est demandée qu'au toucher de « Scanner », et rien n'est envoyé.
- **Le budget de rendu** (450 000 triangles, 150 appels) vaut avec les nouveaux objets et l'abeille à qui on parle.
- **Les règles du dépôt** : textes en deux langues, aucune donnée sous licence fermée, un tronçon dit ce qu'il y a et où.

## 17. Laissé au constructeur

La forme des tables et des routes de l'API ; le format des trajets et des personnages ; l'ordre des portraits ; la forme de la roulette ; l'image du passeport, dans l'habillage du jeu ; la façon de compter la nuit et la pluie pour les
badges ; ce que montre la carte quand deux abeilles sont proches.

## 18. Ce qui n'est pas vérifié

- **Aucun dosage n'a été joué** : seuils, chances, un objet par jour. Les durées supposent 100 km par jour et par abeille, sans vent, places toujours remplies.
- **Les distances** sont estimées sauf pour les lignes tracées ; les vraies seront plus longues, et les durées avec.
- Le téléchargement d'une image et le partage de fichier dans Safari ; la lecture d'un QR code sur une capture compressée par une messagerie.
- La couverture exacte du relevé américain sur les pistes de Bretton Woods, et la licence du relief USGS.
- Que cinq abeilles restent agréables à suivre.
- Le solde Meshy d'aujourd'hui.

## 19. Les réponses d'OshOEz (2026-12-28)

| Sujet | Sa réponse |
|---|---|
| Ce qu'on collectionne | Un personnage par ville, avec un ou des objets à lui, qui vont dans le sac pour la suite |
| Les départs | Les grosses villes de la carte, pas les villages : plus de 150 000 habitants, plus Ajaccio |
| Les villes de 100 000 à 150 000 | Gagnées au hasard dans le reste du jeu |
| Aider une abeille | L'emmener à Valensole |
| Le premier départ | La ville de plus de 100 000 habitants, ou Ajaccio, la plus proche du joueur |
| Plusieurs abeilles | Des grades : chacun en ajoute une. Une première carte est garantie en route |
| Les noms des grades | Style B, le voyage |
| Quand le grade arrive | En se posant dans un village, après 100 km ; on y explique comment gagner d'autres cartes |
| Le compte | Un pseudo de joueur ; un passeport à sauver ou partager, relu par la caméra ou une image importée ; une page profil |
| La construction | Couche par couche ; on lance quand tout est prêt ; ici, seulement le plan |

### Ses réponses sur la page de revue (2026-12-28, 15 h 54)

| Question | Sa réponse | Recommandé |
|---|---|---|
| Combien de villes au lancement | Les 36 | oui |
| Attendre les routes qui manquent (2026-12-29) | Non : on lance avec les 23 villes ouvertes, après son essai ; les autres suivent | oui |
| Ajaccio en attendant le jet-ski | Elle arrive avec le jet-ski ; on lance sans elle, donc avec 35 | non : un ferry |
| Les objets à trouver en route | 48, soit 25 de plus | non : 73 |
| Ses abeilles à Valensole | Oui, une petite version : cinq abeilles, différentes à chaque visite | oui |
| Le rythme | On règle en jouant | oui |
| Les 36 personnages | Le ton est bon, on garde cette base | oui |
| La conception | Validée ; écrire le plan détaillé | oui |

### Ses réponses sur les recherches (2026-12-28, 16 h 39)

| Question | Sa réponse |
|---|---|
| Les 14 abeilles à changer | Oui pour les phrases ; puis **les 36 prénoms sont à refaire** : parmi les plus donnés entre 1992 et 2005, pas des prénoms de grand-mère |
| La route Sens → Lyon | Le Mac mini, en priorité |
| Où ranger les carreaux | Dans git |

### Ses réponses sur le bilan des quatre couches (2026-12-29)

| Question | Sa réponse |
|---|---|
| Le passeport scanné avec l'appareil photo | Garder le lien dans le QR code, même si la clé reste dans l'historique du navigateur |
| L'objet du jour, vu mais pas attrapé | Ne compter que l'objet attrapé (section 5.7) |
| La suite | Les textes et les conversations d'abord, puis les objets |
| Les prochaines villes | Toulon, Grenoble et Annecy en priorité : [consigne](../plans/2026-12-29-villes-suivantes.md) |

## 20. Sources des recherches du 2026-12-28

- Lecture de QR code dans Safari : <https://caniuse.com/mdn-api_barcodedetector>, <https://bugs.webkit.org/show_bug.cgi?id=281848>
- Couches de la BD TOPO : <https://data.geopf.fr/wfs/ows>, liste des couches et remontées de Chamrousse lues ce jour
- Pistes de Savoie : <https://www.data.gouv.fr/datasets/pistes-de-ski-savoie> ; pistes d'OpenStreetMap : <https://www.data.gouv.fr/datasets/openstreetmap-pistes-de-ski-lignes>
- Relief américain : <https://tnmaccess.nationalmap.gov/api/v1/products>, deux dalles « USGS one meter x30y491 NH CT RiverNorthL6 2015 »
- Littoral de Corse : <https://www.data.gouv.fr/datasets/litto3d-partie-maritime-corse-2017-2018>
- Populations et centres des communes : <https://geo.api.gouv.fr/communes>
