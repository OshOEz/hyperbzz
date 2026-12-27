# Exploration E6 — les accessoires, l'armure et les adversaires

Date : 2026-12-26. Statut : en cours. Le lot 0 (six pilotes) est généré, 6 sur 6 sans
reprise, et un frelon pilote existe. OshOEz a lancé le lot 1 et les 38 modèles du combat le
2026-12-26 au matin, puis dit oui à leur 3D : les images et les 57 modèles 3D sont faits. Il les
a validés l'après-midi, sans reprise, et garde les cinq armures. Deux armures s'y ajoutent : « Méca »,
un robot entier, et « Exo », une armure volante en corps entier, validés à 1,5 fois la taille de
l'abeille. Un pack aux couleurs de Nobori Partners, décidé par OshOEz, s'y ajoute hors catalogue.
Le reste n'est pas lancé.
Le détail est en sections 4 et 7 de la [conception E6](../superpowers/specs/2026-12-26-e6-meshy-design.md).
Sauf mention contraire, tout ce qui suit est un « choix de l'agent », à corriger librement.

## 1. La réponse courte

Comment on génère les accessoires, un objet à la fois :

1. **Consigne** : la description de l'objet, suivie de la fiche de style commune (section 2).
2. **Image** : l'objet seul sur fond gris clair. OshOEz la voit en planche ; la 3D attend son oui.
3. **3D** : Meshy transforme l'image en modèle d'environ 1 000 triangles.
4. **Allègement** : texture réduite à 512 px ou couleurs par face ; le fichier brut est gardé.
5. **Ancre** : l'objet est accroché à un point de l'abeille (tête, dos, pied…).
6. **Atelier** : on règle position, rotation et échelle à l'œil, une fois par objet.

Meshy fait les volumes pleins. Le code fait le fin, le plat, le transparent et les effets.
Le catalogue compte 200 accessoires : 88 par Meshy, 112 par le code. Le mode
combat ajoute 38 modèles Meshy. Le tout est estimé à 2 898 crédits, lot 0 compris.

**Décidé par OshOEz le 2026-12-26** : le look est le jouet lisse ; le lot 1 et le combat
sont lancés. Deux questions restent, en section 7.

**Décidé par OshOEz le 2026-12-26, avec les [règles du jeu](../superpowers/specs/2026-12-26-hyperbzz-regles-design.md)** :
les accessoires et les armures sont du butin, trouvé en combat et au bord du chemin, et les 200
accessoires sont annoncés à l'ouverture. Il en reste **175 à fabriquer** : 63 par Meshy (lot 2) et 112
par le code (lot 3). Meshy est déconnecté depuis le changement de compte : les 63 attendent qu'il soit
rebranché.

**Marques** : « Mac » et « AirPods » sont des marques, et le dépôt est public. L'ordinateur
devient l'« Ordi-ruche » (`hivetop`), les écouteurs deviennent les « Bourdons »
(`buzzbuds`) : ni logo, ni forme reconnaissable. On y perd le clin d'œil immédiat ; on y
gagne des objets à nous, republiables.

## 2. La fiche de style

### Le bloc commun

À coller après la description de l'objet :

```text
{STYLE} One single isolated object, a game accessory prop with exaggerated stubby proportions: short, wide and thick, no thin parts. The object is alone, nobody wearing or holding it, no character, no mannequin, no stand. Solid opaque volumes, every detail chunky and fused to the main body. Plain unmarked surfaces, no text, no logo. {SYMMETRY} Whole object visible and centered, three-quarter front view from slightly above, even soft studio lighting, no cast shadow, plain neutral light gray background.
```

`{STYLE}`, variante « jouet lisse de film d'animation », retenue par OshOEz :

```text
Smooth stylized toy look from a modern animated feature film: rounded beveled edges, thick inflated volumes, satin plastic and matte rubber materials, clean saturated solid colors, a few large shapes, calm surfaces.
```

`{STYLE}`, variante « low poly à facettes », écartée :

```text
Faceted low-poly game asset: large flat polygon facets, crisp hard edges, thick simplified volumes, one flat matte solid color per facet, minimal geometry.
```

`{SYMMETRY}` : `Left-right symmetrical.` pour tout objet posé au milieu du corps ;
`Simple clean silhouette.` pour une chaussure, un gant ou un objet de côté.

### Les règles de consigne

1. Ne jamais écrire « bee » ni « mascot » dans la consigne d'un accessoire : le mot risque
   de faire apparaître un personnage autour de l'objet.
2. Une paire se décrit au singulier (« a single left boot, only one boot »). Le code fait
   l'autre côté en miroir : une seule génération pour deux pieds.
3. Donner une épaisseur à tout ce qui est mince : « very thick brim », « thick slab ».
4. Nommer deux ou trois couleurs, prises dans une palette fixe : honey yellow, warm cream,
   charcoal brown, lavender purple, sky blue, coral red, leaf green.
5. Un casque dit « very wide open face opening », pour garder le visage visible. Trois
   exceptions voulues : casque intégral, scaphandrier et masque d'escrime.
6. Ne citer aucune marque, aucun studio, aucune œuvre.

Réglages de départ : image `nano-banana-3` (4 crédits), géométrie `meshy-t2.5` à 1 000 faces
(5), texture `meshy-n1` (10), soit 19 crédits par objet, comptés 20 dans ce document. Ce
réglage a déjà été mesuré sur l'abeille : 990 triangles pour 1 000 demandés.

## 3. Le catalogue

### Lire les tableaux

- **Voie** : « Meshy » ; « Meshy épaissi » (parties fines grossies dans la consigne) ;
  « Meshy + code » (l'objet par Meshy, sa partie animée ou lumineuse par le code) ;
  « code » (formes simples) ; « code (peinture) » (couleurs changées sur le corps de
  l'abeille).
- **Difficulté** : ce que donnerait Meshy. Elle est estimée, pas mesurée. Un objet facile
  reste « code » quand quelques formes simples suffisent : on économise 20 crédits.
- **Lot** : voir section 5. Une paire compte pour un objet.
- **Ancres ajoutées** à la liste prévue : épaule gauche, épaule droite, sous les pieds
  (planches et skis), compagnon (ce qui flotte près de l'abeille).

Trois règles de port :

1. Un objet par ancre. Un casque occupe la tête et les oreilles.
2. Un objet de dos reste entre les ailes et sous leur charnière.
3. En vol, on voit surtout l'abeille de dos : la tête, le dos, les pieds et la traînée
   comptent plus que le visage. Les lunettes se voient surtout dans l'atelier.

Deux objets suivent la vraie météo : la manche à air et la girouette tournent avec le vent
réel du lieu traversé.

### 3.1 Têtes (14)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `straw-boater` | Canotier à ruban lavande | Lavender-ribbon boater | tête | Meshy | facile | 0 |
| `ball-cap` | Casquette à visière | Ball cap | tête | Meshy | facile | 1 |
| `bucket-hat` | Bob | Bucket hat | tête | Meshy | facile | 1 |
| `pompom-beanie` | Bonnet à pompon | Pompom beanie | tête | Meshy | facile | 1 |
| `honey-crown` | Couronne de miel | Honey crown | tête | Meshy | facile | 1 |
| `fedora` | Chapeau de feutre | Fedora | tête | Meshy épaissi | moyenne | 2 |
| `flower-crown` | Couronne de fleurs | Flower crown | tête | Meshy épaissi | moyenne | 2 |
| `propeller-cap` | Casquette à hélice | Propeller cap | tête | Meshy + code | moyenne | 2 |
| `starry-hat` | Chapeau pointu étoilé | Starry pointed hat | tête | Meshy | facile | 2 |
| `top-hat` | Haut-de-forme | Top hat | tête | code | facile | 3 |
| `bow-headband` | Serre-tête à nœud | Bow headband | tête | code | risquée : arceau très fin | 3 |
| `cat-ears` | Oreilles de chat | Cat ears | tête | code | risquée : arceau très fin | 3 |
| `antenna-pompoms` | Pompons d'antennes | Antenna pompoms | antennes | code | facile | 3 |
| `antenna-lights` | Loupiotes d'antennes | Antenna lights | antennes | code | risquée : lumière non générée | 3 |

### 3.2 Casques (8)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `retro-scooter-helmet` | Casque de scooter rétro | Retro scooter helmet | tête | Meshy | facile | 1 |
| `bike-helmet` | Casque de vélo | Bike helmet | tête | Meshy épaissi | moyenne | 1 |
| `racing-helmet` | Casque intégral de course | Full-face racing helmet | tête | Meshy | moyenne | 2 |
| `aviator-cap` | Bonnet d'aviateur | Aviator cap | tête | Meshy | facile | 2 |
| `hard-hat` | Casque de chantier | Hard hat | tête | Meshy | facile | 2 |
| `caving-helmet` | Casque de spéléo à lampe | Caving helmet | tête | Meshy + code | facile | 2 |
| `diving-helmet` | Casque de scaphandrier | Deep-sea diving helmet | tête | Meshy | moyenne | 2 |
| `space-bubble` | Bulle d'astronaute | Space bubble helmet | tête | code | risquée : bulle transparente | 3 |

### 3.3 Visage (15)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `cucumber-mask` | Masque aux concombres | Cucumber face mask | visage | Meshy épaissi | risquée : rondelles trop fines | 0 |
| `flight-goggles` | Lunettes d'aviateur | Flight goggles | visage | Meshy épaissi | moyenne | 1 |
| `snow-goggles` | Masque de ski | Snow goggles | visage | Meshy épaissi | moyenne | 2 |
| `masquerade-mask` | Loup de carnaval | Masquerade mask | visage | Meshy épaissi | moyenne | 2 |
| `vr-headset` | Visière de réalité virtuelle | VR visor | visage | Meshy | facile | 2 |
| `sunglasses` | Lunettes de soleil | Sunglasses | visage | code | risquée : branches trop fines | 3 |
| `sport-shades` | Lunettes de sport | Wraparound sport shades | visage | code | risquée : verre courbe mince | 3 |
| `round-glasses` | Lunettes rondes | Round glasses | visage | code | risquée : monture trop fine | 3 |
| `pixel-shades` | Lunettes pixel | Pixel shades | visage | code | risquée : plaque très mince | 3 |
| `heart-glasses` | Lunettes cœur | Heart glasses | visage | code | risquée : monture trop fine | 3 |
| `monocle` | Monocle | Monocle | visage | code | risquée : cercle et chaînette | 3 |
| `big-moustache` | Grosse moustache | Big moustache | bouche | code | facile | 3 |
| `red-nose` | Nez rouge | Red nose | visage | code | facile | 3 |
| `bubblegum` | Bulle de chewing-gum | Bubblegum bubble | bouche | code | risquée : bulle qui gonfle | 3 |
| `cheek-bandage` | Pansement sur la joue | Cheek bandage | visage | code | risquée : bande toute plate | 3 |

### 3.4 Oreilles et son (6)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `headphones` | Casque audio | Over-ear headphones | oreilles | Meshy épaissi | moyenne | 1 |
| `boombox` | Radio-cassette | Boombox | main droite | Meshy | facile | 2 |
| `buzzbuds` | Bourdons (écouteurs sans fil) | Buzzbuds (wireless earbuds) | oreilles | code | risquée : objets trop petits | 3 |
| `gaming-headset` | Casque de joueur à micro | Gaming headset | oreilles | code | risquée : tige du micro | 3 |
| `pilot-headset` | Casque radio de pilote | Pilot radio headset | oreilles | code | risquée : tige du micro | 3 |
| `earmuffs` | Cache-oreilles tout doux | Fluffy earmuffs | oreilles | code | risquée : arceau très fin | 3 |

### 3.5 Cou (6)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `knit-scarf` | Écharpe en grosse maille | Chunky knit scarf | cou | Meshy épaissi | moyenne | 1 |
| `neckerchief` | Foulard noué | Knotted neckerchief | cou | Meshy épaissi | moyenne | 2 |
| `bow-tie` | Nœud papillon | Bow tie | cou | code | facile | 3 |
| `necktie` | Cravate | Necktie | cou | code | risquée : bande toute plate | 3 |
| `gold-medal` | Médaille d'or | Gold medal | cou | code | risquée : ruban et disque | 3 |
| `honey-pendant` | Pendentif goutte de miel | Honey drop pendant | cou | code | risquée : chaîne très fine | 3 |

### 3.6 Dos (8)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `hiking-backpack` | Sac à dos de randonnée | Hiking backpack | dos | Meshy | facile | 0 |
| `twin-jetpack` | Jetpack à deux réacteurs | Twin jetpack | dos | Meshy + code | facile | 1 |
| `thick-cape` | Cape de héros épaisse | Chunky hero cape | dos | Meshy épaissi | risquée : tissu trop mince | 2 |
| `snail-shell` | Coquille d'escargot | Snail shell | dos | Meshy | facile | 2 |
| `school-bag` | Cartable | School bag | dos | code | facile | 3 |
| `honey-tank` | Réservoir de miel | Honey tank | dos | code | risquée : cuve transparente | 3 |
| `wind-up-key` | Clé de jouet mécanique | Wind-up key | dos | code | risquée : clé trop plate | 3 |
| `delivery-box` | Caisse de livraison | Delivery box | dos | code | facile | 3 |

### 3.7 Mains (12)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `hivetop` | Ordi-ruche (ordinateur portable) | Hivetop (laptop) | main gauche | Meshy épaissi | moyenne | 0 |
| `honey-pot` | Pot de miel | Honey pot | main droite | Meshy | facile | 1 |
| `gamepad` | Manette de jeu | Gamepad | main droite | Meshy | facile | 1 |
| `foam-hand` | Main en mousse de supporter | Foam fan hand | main droite | Meshy | facile | 2 |
| `smartphone` | Téléphone | Smartphone | main droite | code | risquée : plaque très mince | 3 |
| `takeaway-cup` | Gobelet à emporter | Takeaway cup | main droite | code | facile | 3 |
| `honey-dipper` | Cuillère à miel | Honey dipper | main droite | code | risquée : manche très fin | 3 |
| `stage-mic` | Micro de scène | Stage microphone | main droite | code | facile | 3 |
| `ice-cream-cone` | Cornet de glace | Ice cream cone | main droite | code | facile | 3 |
| `party-balloon` | Ballon de baudruche | Party balloon | main gauche | code | risquée : fil très fin | 3 |
| `star-wand` | Baguette étoilée | Star wand | main droite | code | risquée : tige très fine | 3 |
| `pocket-guitar` | Guitare de poche | Pocket guitar | main gauche | code | risquée : manche et cordes | 3 |

### 3.8 Pieds (12)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `rain-boots` | Bottes de pluie | Rain boots | pieds | Meshy | facile | 0 |
| `high-tops` | Baskets montantes | High-top sneakers | pieds | Meshy | facile | 1 |
| `running-shoes` | Chaussures de course | Running shoes | pieds | Meshy | facile | 1 |
| `rocket-boots` | Bottes-fusées | Rocket boots | pieds | Meshy + code | facile | 2 |
| `hiking-boots` | Chaussures de randonnée | Hiking boots | pieds | Meshy | facile | 2 |
| `western-boots` | Bottes de cow-boy | Western boots | pieds | Meshy | facile | 2 |
| `roller-skates` | Patins à roulettes | Roller skates | pieds | Meshy | moyenne | 2 |
| `ice-skates` | Patins à glace | Ice skates | pieds | Meshy + code | moyenne | 2 |
| `swim-fins` | Palmes | Swim fins | pieds | Meshy épaissi | moyenne | 2 |
| `flip-flops` | Tongs | Flip-flops | pieds | code | risquée : semelle et brides | 3 |
| `striped-socks` | Chaussettes rayées | Striped socks | pieds | code (peinture) | risquée : tissu collé au corps | 3 |
| `spring-shoes` | Chaussures à ressorts | Spring shoes | pieds | code | risquée : spirale trop fine | 3 |

### 3.9 Tenues de torse et taille (9)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `puffer-vest` | Doudoune sans manches | Puffer vest | torse | Meshy | moyenne | 1 |
| `life-jacket` | Gilet de sauvetage | Life jacket | torse | Meshy | moyenne | 2 |
| `duck-swim-ring` | Bouée canard | Duck swim ring | taille | Meshy | facile | 2 |
| `belt-bag` | Sac banane | Belt bag | taille | Meshy | facile | 2 |
| `tool-belt` | Ceinture à outils | Tool belt | taille | Meshy épaissi | moyenne | 2 |
| `team-jersey` | Maillot d'équipe | Team jersey | torse | code (peinture) | risquée : tissu collé au corps | 3 |
| `tuxedo` | Smoking | Tuxedo | torse | code (peinture) | risquée : tissu collé au corps | 3 |
| `overalls` | Salopette | Overalls | torse | code (peinture) | risquée : tissu collé au corps | 3 |
| `tutu` | Tutu | Tutu | taille | code | risquée : voile très mince | 3 |

### 3.10 Sport (21)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `skateboard` | Skateboard | Skateboard | sous les pieds | Meshy épaissi | moyenne | 1 |
| `surfboard` | Planche de surf | Surfboard | sous les pieds | Meshy épaissi | moyenne | 1 |
| `boxing-gloves` | Gants de boxe | Boxing gloves | mains | Meshy | facile | 2 |
| `football-boots` | Chaussures à crampons | Football boots | pieds | Meshy | facile | 2 |
| `ski-boots` | Chaussures de ski | Ski boots | pieds | Meshy | facile | 2 |
| `rugby-scrum-cap` | Casque de rugby | Rugby scrum cap | tête | Meshy | moyenne | 2 |
| `fencing-mask` | Masque d'escrime | Fencing mask | tête | Meshy | moyenne | 2 |
| `climbing-rope` | Corde d'escalade enroulée | Coiled climbing rope | dos | Meshy épaissi | moyenne | 2 |
| `trophy-cup` | Coupe de champion | Trophy cup | main droite | Meshy épaissi | moyenne | 2 |
| `chalk-bag` | Sac à magnésie | Climbing chalk bag | taille | code | facile | 3 |
| `cycling-jersey` | Maillot de cycliste | Cycling jersey | torse | code (peinture) | risquée : tissu collé au corps | 3 |
| `sweatband` | Bandeau éponge | Sweatband | tête | code | facile | 3 |
| `tennis-racket` | Raquette de tennis | Tennis racket | main droite | code | risquée : cordage trop fin | 3 |
| `table-tennis-bat` | Raquette de tennis de table | Table tennis bat | main droite | code | risquée : plaque très mince | 3 |
| `football` | Ballon de foot | Football | main gauche | code | facile | 3 |
| `basketball` | Ballon de basket | Basketball | main gauche | code | facile | 3 |
| `skis` | Skis | Skis | sous les pieds | code | risquée : planches trop fines | 3 |
| `swim-cap` | Bonnet de bain | Swim cap | tête | code | facile | 3 |
| `swim-goggles` | Lunettes de natation | Swim goggles | visage | code | risquée : verres et élastique | 3 |
| `snorkel` | Masque et tuba | Mask and snorkel | visage | code | risquée : tube et vitre | 3 |
| `race-bib` | Dossard | Race bib | torse | code | risquée : carré tout plat | 3 |

### 3.11 Métiers et rôles (13)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `chef-hat` | Toque de cuisine | Chef hat | tête | Meshy | facile | 2 |
| `firefighter-helmet` | Casque de pompier | Firefighter helmet | tête | Meshy | facile | 2 |
| `detective-hat` | Casquette de détective | Detective hat | tête | Meshy | moyenne | 2 |
| `pirate-hat` | Tricorne de pirate | Pirate hat | tête | Meshy épaissi | moyenne | 2 |
| `captain-cap` | Casquette de capitaine | Captain cap | tête | Meshy | facile | 2 |
| `mail-satchel` | Sacoche de facteur | Mail satchel | taille | Meshy | facile | 2 |
| `space-pack` | Sac de sortie spatiale | Spacewalk pack | dos | Meshy | facile | 2 |
| `watering-can` | Arrosoir | Watering can | main droite | Meshy épaissi | moyenne | 2 |
| `stethoscope` | Stéthoscope | Stethoscope | cou | code | risquée : tube trop fin | 3 |
| `paint-palette` | Palette de peintre | Paint palette | main gauche | code | risquée : plaque très mince | 3 |
| `lab-flask` | Fiole de laboratoire | Lab flask | main droite | code | risquée : verre transparent | 3 |
| `graduation-cap` | Chapeau de diplômé | Graduation cap | tête | code | risquée : plateau très mince | 3 |
| `robot-head` | Tête de robot | Robot head | tête | code | facile | 3 |

### 3.12 Voyage et France (18)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `beret` | Béret | Beret | tête | Meshy | facile | 1 |
| `baguette` | Baguette de pain | Baguette | main droite | Meshy | facile | 1 |
| `lavender-bouquet` | Bouquet de lavande | Lavender bouquet | main gauche | Meshy épaissi | risquée : tiges trop fines | 2 |
| `croissant` | Croissant | Croissant | main droite | Meshy | facile | 2 |
| `zinc-roof-hat` | Chapeau toit de Paris | Paris rooftop hat | tête | Meshy | moyenne | 2 |
| `alpine-bell` | Cloche d'alpage | Alpine bell | cou | Meshy | facile | 2 |
| `cicada-brooch` | Broche cigale | Cicada brooch | torse | Meshy épaissi | moyenne | 2 |
| `espadrilles` | Espadrilles | Espadrilles | pieds | Meshy | facile | 2 |
| `travel-camera` | Appareil photo de voyage | Travel camera | torse | Meshy | facile | 2 |
| `breton-stripes` | Marinière | Breton stripes | torse | code (peinture) | risquée : tissu collé au corps | 3 |
| `lavender-crown` | Couronne de lavande de Valensole | Valensole lavender crown | tête | code | risquée : brins trop fins | 3 |
| `silk-scarf` | Carré de soie de Lyon | Lyon silk scarf | cou | code | risquée : tissu trop mince | 3 |
| `lyon-candle` | Lumignon de Lyon | Lyon window candle | main gauche | code | risquée : verre transparent | 3 |
| `petanque-balls` | Boules de pétanque | Pétanque balls | main droite | code | facile | 3 |
| `rolled-map` | Carte de France roulée | Rolled map of France | dos | code | facile | 3 |
| `milestone` | Petite borne kilométrique | Little milestone | main gauche | code | facile | 3 |
| `sticker-suitcase` | Valise à autocollants | Sticker suitcase | main gauche | code | facile | 3 |
| `tube-pass` | Passe de l'hyperloop | Hyperloop pass | cou | code | risquée : carte et cordon | 3 |

### 3.13 Saisons et fêtes (9)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `pumpkin-hat` | Chapeau citrouille | Pumpkin hat | tête | Meshy | facile | 2 |
| `antlers` | Bois de renne | Antlers | tête | Meshy épaissi | moyenne | 2 |
| `party-hat` | Chapeau d'anniversaire | Party hat | tête | code | facile | 3 |
| `elf-hat` | Bonnet de lutin | Elf hat | tête | code | facile | 3 |
| `paper-crown` | Couronne en papier doré | Gold paper crown | tête | code | risquée : papier trop mince | 3 |
| `paper-fish` | Poisson d'avril | April Fools' paper fish | dos | code | risquée : papier trop mince | 3 |
| `bunny-ears` | Oreilles de lapin | Bunny ears | tête | code | facile | 3 |
| `string-lights` | Guirlande lumineuse | String lights | torse | code | risquée : fil et lumière | 3 |
| `candy-cane` | Sucre d'orge | Candy cane | main droite | code | facile | 3 |

### 3.14 Météo (9)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `yellow-rain-hat` | Chapeau de pluie jaune | Yellow rain hat | tête | Meshy | facile | 2 |
| `earflap-hat` | Bonnet fourré à oreillettes | Earflap hat | tête | Meshy | facile | 2 |
| `mittens` | Moufles | Mittens | mains | Meshy | facile | 2 |
| `umbrella` | Parapluie | Umbrella | main droite | code | risquée : toile et baleines | 3 |
| `windsock` | Manche à air | Windsock | dard | code | risquée : tissu qui bouge | 3 |
| `weather-vane` | Girouette | Weather vane | tête | code | risquée : tiges trop fines | 3 |
| `pet-cloud` | Nuage de compagnie | Pet cloud | compagnon | code | risquée : forme vaporeuse | 3 |
| `kite` | Cerf-volant | Kite | main gauche | code | risquée : toile et fil | 3 |
| `sunscreen-nose` | Crème solaire sur le nez | Sunscreen nose | visage | code (peinture) | risquée : couche trop mince | 3 |

### 3.15 Nuit et sommeil (8)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `nightcap` | Bonnet de nuit | Nightcap | tête | Meshy | facile | 1 |
| `plush-slippers` | Chaussons en peluche | Plush slippers | pieds | Meshy | facile | 2 |
| `cuddly-bear` | Doudou ourson | Cuddly bear | main gauche | Meshy | facile | 2 |
| `sleep-mask` | Masque de sommeil | Sleep mask | visage | code | risquée : tissu trop mince | 3 |
| `travel-pillow` | Coussin de voyage | Travel pillow | cou | code | facile | 3 |
| `camp-lantern` | Lanterne de camp | Camp lantern | main droite | code | risquée : verre et lumière | 3 |
| `firefly-friend` | Luciole de compagnie | Firefly friend | compagnon | code | risquée : objet trop petit | 3 |
| `sleep-bubbles` | Bulles de sommeil | Sleep bubbles | bouche | code | risquée : bulles transparentes | 3 |

### 3.16 Nature et apiculture (9)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `skep-pack` | Ruche en paille à dos | Straw hive pack | dos | Meshy | facile | 2 |
| `bee-smoker` | Enfumoir | Bee smoker | main droite | Meshy + code | moyenne | 2 |
| `acorn-hat` | Chapeau gland | Acorn cap | tête | Meshy | facile | 2 |
| `mushroom-hat` | Chapeau champignon | Mushroom hat | tête | Meshy | facile | 2 |
| `beekeeper-hat` | Chapeau d'apiculteur à voile | Beekeeper veil hat | tête | code | risquée : voile transparent | 3 |
| `pollen-baskets` | Pelotes de pollen | Pollen baskets | pieds | code | facile | 3 |
| `honeycomb-tile` | Rayon de miel | Honeycomb tile | main gauche | code | risquée : alvéoles trop fines | 3 |
| `ladybug-brooch` | Broche coccinelle | Ladybug brooch | torse | code | facile | 3 |
| `dandelion-parasol` | Ombrelle pissenlit | Dandelion parasol | main droite | code | risquée : aigrettes trop fines | 3 |

### 3.17 Humour (9)

| Identifiant | Nom français | Nom anglais | Ancre | Voie | Difficulté pour Meshy | Lot |
|---|---|---|---|---|---|---|
| `rubber-duck-hat` | Canard de bain sur la tête | Rubber duck hat | tête | Meshy | facile | 2 |
| `melon-helmet` | Casque demi-melon | Half-melon helmet | tête | Meshy | facile | 2 |
| `giant-shoes` | Chaussures géantes | Giant shoes | pieds | Meshy | facile | 2 |
| `traffic-cone` | Cône de chantier | Traffic cone | tête | code | facile | 3 |
| `stinger-cork` | Bouchon de sécurité | Safety cork | dard | code | facile | 3 |
| `stinger-plunger` | Ventouse de dard | Stinger plunger | dard | code | facile | 3 |
| `googly-eyes` | Yeux qui roulent | Googly eyes | visage | code | risquée : bulles transparentes | 3 |
| `cardboard-helmet` | Casque en carton | Cardboard helmet | tête | code | facile | 3 |
| `banana-phone` | Banane-téléphone | Banana phone | main droite | code | facile | 3 |

### 3.18 Traînées et auras (14)

Toutes par le code, lot 3. Meshy ne fait pas d'effets : la difficulté est sans objet.

| Identifiant | Nom français | Nom anglais | Ancre | Technique |
|---|---|---|---|---|
| `trail-pollen` | Poussière de pollen | Pollen dust | traînée | Particle system |
| `trail-honey` | Gouttes de miel | Honey drops | traînée | Particle system, billes étirées |
| `trail-lavender` | Pétales de lavande | Lavender petals | traînée | Particle system, InstancedMesh |
| `trail-ribbons` | Rubans de vent | Wind ribbons | traînée | Wingtip vortices, ribbon trail |
| `trail-rainbow` | Arc-en-ciel | Rainbow | traînée | Ribbon trail en bandes de couleur |
| `trail-comet` | Comète | Comet | traînée | Ribbon trail, emissive + bloom |
| `trail-bubbles` | Bulles de savon | Soap bubbles | traînée | InstancedMesh translucide |
| `trail-stars` | Étoiles | Stars | traînée | Particle system, additive blending |
| `trail-snow` | Flocons | Snowflakes | traînée | Particle system |
| `trail-leaves` | Feuilles d'automne | Autumn leaves | traînée | InstancedMesh, quaternion rotation |
| `trail-notes` | Notes de musique | Music notes | traînée | Billboards |
| `trail-pixels` | Pixels | Pixels | traînée | InstancedMesh de cubes |
| `trail-speed` | Traits de vitesse | Speed lines | traînée | Speed lines |
| `aura-honey` | Aura de miel | Honey aura | compagnon | Emissive + bloom |

### Six looks, pour vérifier que chacun s'y retrouve

| Joueur | Exemple de tenue |
|---|---|
| Sportif | Casque de vélo, lunettes de sport, maillot de cycliste, chaussures de course, traits de vitesse |
| Élégant | Chapeau de feutre, smoking, nœud papillon, rubans de vent |
| Geek | Casque de joueur, Ordi-ruche, lunettes pixel, baskets montantes, pixels |
| Drôle | Canard de bain sur la tête, masque aux concombres, bouée canard, ventouse de dard |
| Poétique | Couronne de fleurs, ombrelle pissenlit, luciole de compagnie, pétales de lavande |
| Discret | Béret, écharpe en grosse maille, Bourdons |

### Idées de déblocage (propositions, rien n'est décidé)

Ces idées datent d'avant les règles du jeu. OshOEz a décidé depuis que les accessoires sont du butin ;
où tombe chaque famille est proposé par l'agent dans les
[règles](../superpowers/specs/2026-12-26-hyperbzz-regles-design.md), section 9.2.

| Famille | Idée |
|---|---|
| Lot 1 | Disponible dès la création de l'abeille |
| Météo | Avoir traversé ce temps : pluie, neige, vent fort, grand soleil |
| Voyage et France | Avoir atteint le lieu : Paris, Lyon, les Alpes, la Provence |
| Nuit et sommeil | Un nombre de nuits passées en route |
| Saisons et fêtes | Voyager à cette période |
| Sport | Des kilomètres parcourus, ou un record de vent dans le dos |
| Couronne de lavande de Valensole | Être arrivée à Valensole : la seule façon de l'obtenir |

## 4. Le mode armure

### Les cinq ensembles

| Identifiant | Nom français | Nom anglais | Idée visuelle |
|---|---|---|---|
| `hive-guard` | Garde de la Ruche | Hive Guard | Garde d'honneur en plaques d'alvéoles bombées, or miel et brun charbon. L'armure de base |
| `headwind` | Plein Vent | Headwind | Combinaison de course aérodynamique, blanc crème et bleu ciel, ailerons courts et épais. La plus sportive |
| `night-lavender` | Lavande de Nuit | Night Lavender | Pétales superposés violet profond, joints lumineux ajoutés par le code. La plus élégante |
| `beetle` | Scarabée | Beetle | Gros dômes lisses vert émeraude, silhouette de char d'assaut miniature. La plus massive |
| `tinkerer` | Bricolo | Tinkerer | Ustensiles de cuisine recyclés, assemblés avec un sérieux total. La plus drôle |

**Deux ensembles s'y ajoutent**, au design original : ils ne doivent reprendre ni le dessin, ni les
couleurs, ni le nom d'une œuvre existante. Leurs noms sont des choix de l'agent. Ils ne sont pas encore
comptés dans les totaux de ce document.

| Identifiant | Nom français | Nom anglais | Idée visuelle | État au 2026-12-26 |
|---|---|---|---|---|
| `mecha` | Méca | Mecha | Un robot de combat anguleux, jaune et noir | Concept A1 choisi par OshOEz. Un robot entier qui remplace l'abeille, pas six pièces (choix de l'agent). En 3D et articulé, dans le dépôt ; taille choisie par OshOEz : 1,5 fois l'abeille. Les six pièces grises C39 à C44 sont abandonnées |
| `exo` | Exo | Exo | Une armure volante à propulseurs, bleu nuit et or miel | Concept F1 choisi par OshOEz : un corps entier, comme le Méca, articulé et validé à 1,5 fois l'abeille. Les six pièces C45 à C50, faites en 3D sur le concept E1, sont trop rondes à son goût ; elles restent au dépôt |

L'armure remplace les accessoires portés aux mêmes ancres. Elle se porte en combat, et aussi en route et
au Rucher, puisqu'elle est du butin (règles du jeu, section 9.3).

Les six armures en pièces, le Méca et l'Exo ont un rendu métallique, validé par OshOEz le 2026-12-26 et
fait par le code, sans texture de plus. Détail : section 7 de la
[conception E6](../superpowers/specs/2026-12-26-e6-meshy-design.md).

### Les pièces, communes aux cinq ensembles

Identifiant : `armor-<ensemble>-<pièce>`, par exemple `armor-hive-guard-helmet`. Nom affiché :
« Casque, Garde de la Ruche » / “Hive Guard Helmet”. Tout est au lot 2, sauf le casque
`hive-guard` (lot 0) et les lames (lot 3).

| Pièce | Ancre | Voie | Difficulté |
|---|---|---|---|
| Casque (`helmet`) | tête | Meshy | moyenne |
| Plastron (`chest`) | torse | Meshy | moyenne |
| Épaulières (`shoulder`) | épaules, une générée puis miroir | Meshy | facile |
| Gantelets (`gauntlet`) | mains, un généré puis miroir | Meshy | moyenne |
| Bottes (`boot`) | pieds, une générée puis miroir | Meshy | facile |
| Réacteurs (`thruster`) | dos, sous les ailes, un bloc | Meshy + code (flammes) | facile |
| Lame (`blade`) | main droite | code | risquée : lame trop fine |

Ce que chaque pièce devient :

| Pièce | Garde de la Ruche | Plein Vent | Lavande de Nuit | Scarabée | Bricolo |
|---|---|---|---|---|---|
| Casque | Coque à alvéoles | Coque profilée, crête courte | Capuche de pétales | Dôme, petite corne | Passoire retournée |
| Plastron | Plaques hexagonales | Coque lisse à prise d'air | Pétales croisés | Carapace bombée | Couvercle de casserole |
| Épaulières | Un gros hexagone | Aileron court | Un pétale épais | Demi-sphère | Demi-louche |
| Gantelets | Manchettes à alvéoles | Gants de course | Calices de fleur | Poings énormes | Gants de four |
| Bottes | Sabots plaqués or | Bottes fuselées | Bottes à revers | Pattes larges | Boîtes de conserve |
| Réacteurs | Deux ruches rondes | Une turbine | Deux boutons de fleur | Deux gros pots | Deux bouteilles |
| Lame | Dard doré | Lame blanche courbe | Brin de lavande lumineux | Corne large | Spatule en bois |

Arme à distance, commune à tous : le **lance-dards** (`stinger-launcher`, “Stinger Launcher”),
un bloc à six tubes épais. Ancre : épaule droite. Voie : Meshy. Difficulté : facile. Lot 2.

### Les adversaires

Les ailes sont faites par le code, comme celles de l'abeille. L'origine est au centre du
modèle ; les morceaux de la reine s'accrochent à des ancres posées sur son corps. Leurs
consignes demandent un insecte sans ailes, avec des pattes et des antennes très épaisses.

| Identifiant | Nom français | Nom anglais | Voie | Difficulté | Rôle et forme |
|---|---|---|---|---|---|
| `hornet-scout` | Frelon éclaireur | Hornet Scout | Meshy | moyenne | Ennemi de base, rapide, en groupe. Debout comme l'abeille, élancé, taille de guêpe, abdomen pointu. Accordé le 2026-12-26 sur le modèle retenu (C32) ; il était décrit pattes repliées et soudées au corps |
| `hornet-shield` | Frelon cuirassé | Hornet Shieldbearer | Meshy | moyenne | Lent, plaque frontale épaisse : il faut le contourner |
| `hornet-gunner` | Frelon artilleur | Hornet Gunner | Meshy | moyenne | Gros abdomen, tire des gouttes de venin de loin |
| `hornet-night` | Frelon de nuit | Night Hornet | code | — | Couleurs changées par le code sur le frelon éclaireur, yeux lumineux |
| `varroa-swarm` | Nuée de varroas | Varroa Swarm | code | — | Parasite réel des abeilles : de petites billes plates répétées par InstancedMesh |
| `queen-body` | Reine des frelons, corps | Hornet Queen, body | Meshy | risquée : grand modèle détaillé | Corps et tête d'un bloc, creux au milieu du torse pour le cœur |
| `queen-mask` | Reine des frelons, masque | Hornet Queen, mask | Meshy | facile | Tombe à la fin de la phase 1 |
| `queen-plate` | Reine des frelons, plaque | Hornet Queen, plate | Meshy | facile | Une plaque, copiée et retournée par le code ; tombe en phase 2 |
| `queen-cannon` | Reine des frelons, dard-canon | Hornet Queen, stinger cannon | Meshy | facile | Source du rayon annoncé |
| `queen-core` | Reine des frelons, cœur | Hornet Queen, core | code | — | Point faible de la phase 3 : sphère émissive |

La reine en trois phases :

1. masque et plaques en place, elle charge ;
2. masque tombé, les plaques se détachent une à une, elle tire son rayon annoncé ;
3. cœur à découvert : c'est le moment de frapper.

Le boss est donc fait de quatre modèles Meshy générés séparément, pas d'un modèle qu'on
découpe : la découpe de Meshy refuse les modèles « Smart Topology ».

### Les projectiles

Tous par le code, lot 3 : une salve compte jusqu'à 18 tirs, il faut des formes minuscules et
répétées.

| Identifiant | Nom français | Nom anglais | Technique |
|---|---|---|---|
| `homing-stinger` | Dard à tête chercheuse | Homing stinger | Cône répété par InstancedMesh, homing steering, fumée en particle system |
| `honey-glob` | Boulet de miel | Honey glob | Sphère déformée, ralentit la cible |
| `pollen-burst` | Éclat de pollen | Pollen burst | Particle system, coup de zone |
| `venom-drop` | Goutte de venin | Venom drop | Tir ennemi : sphère émissive étirée |

### Les effets, tous par le code

Techniques de la section 7.1 du document d'orientations, à essayer dans l'exploration E9 :

| Effet | Technique |
|---|---|
| Flammes des réacteurs, du jetpack et des bottes-fusées | Additive blending, emissive + bloom |
| Arc derrière la lame | Ribbon trail |
| Ruée | Radial blur, speed lines |
| Rayon de la reine | Emissive cylinder + bloom |
| Ennemi abattu | Flipbook billboards |
| Fin de combat | Expanding shockwave ring |
| Armure et plaques qui se détachent | Pièces déjà séparées, rigid body debris |
| Dégât reçu | Vignette |

## 5. Les lots

| Catégorie | Lot 0 | Lot 1 | Lot 2 | Lot 3 (code) | Total |
|---|---|---|---|---|---|
| Têtes | 1 | 4 | 4 | 5 | 14 |
| Casques | 0 | 2 | 5 | 1 | 8 |
| Visage | 1 | 1 | 3 | 10 | 15 |
| Oreilles et son | 0 | 1 | 1 | 4 | 6 |
| Cou | 0 | 1 | 1 | 4 | 6 |
| Dos | 1 | 1 | 2 | 4 | 8 |
| Mains | 1 | 2 | 1 | 8 | 12 |
| Pieds | 1 | 2 | 6 | 3 | 12 |
| Tenues de torse et taille | 0 | 1 | 4 | 4 | 9 |
| Sport | 0 | 2 | 7 | 12 | 21 |
| Métiers et rôles | 0 | 0 | 8 | 5 | 13 |
| Voyage et France | 0 | 2 | 7 | 9 | 18 |
| Saisons et fêtes | 0 | 0 | 2 | 7 | 9 |
| Météo | 0 | 0 | 3 | 6 | 9 |
| Nuit et sommeil | 0 | 1 | 2 | 5 | 8 |
| Nature et apiculture | 0 | 0 | 4 | 5 | 9 |
| Humour | 0 | 0 | 3 | 6 | 9 |
| Traînées et auras | 0 | 0 | 0 | 14 | 14 |
| **Accessoires** | **5** | **20** | **63** | **112** | **200** |
| Armures et armes | 1 | 0 | 30 | 5 | 36 |
| Adversaires | 0 | 0 | 7 | 3 | 10 |
| Projectiles | 0 | 0 | 0 | 4 | 4 |
| **Total** | **6** | **20** | **100** | **124** | **250** |

| Lot | Contenu | Modèles Meshy | Crédits | Avec 15 % de reprises |
|---|---|---|---|---|
| 0 « pilote » | Éprouver la méthode | 6 | 120 | 138 |
| 1 « départ » | Ce qu'un nouveau joueur doit avoir | 20 | 400 | 460 |
| 2 « avant la fin de l'abonnement » | Le reste, armures et adversaires compris | 100 | 2 000 | 2 300 |
| 3 « code » | 124 objets dessinés par le code | 0 | 0 | 0 |
| **Total** | | **126** | **2 520** | **2 898** |

Le lot 0 est déjà payé. Solde relu en fin de nuit : 3 175 crédits ; les lots 1 et 2, reprises
comprises, en laisseraient environ 415 pour l'abeille elle-même. Le taux de reprise de 15 % est
une supposition : le lot 0 n'en a demandé aucune, mais six objets sont peu. Le solde est à relire
avant chaque lot.

Mesuré sur les images du lot 1 : 6 objets repris sur 20, soit 30 %. Les images ont coûté 104
crédits, au lieu de 92 avec 15 % de reprises. En 3D, une seule reprise pour les 57 modèles du
lot 1 et du combat. Solde après ces deux lots : 1 930 crédits ; 1 594 après les
armures Méca et Exo, dernier solde lu.

### Lot 0 : les six objets

Chaque description est à faire suivre du bloc commun (`{SYMMETRY}` = `Simple clean
silhouette.` pour la botte, `Left-right symmetrical.` pour les cinq autres).

1. `straw-boater` (chapeau rigide). Le bord garde-t-il son épaisseur ? Le chapeau laisse-t-il passer les antennes ?

   ```text
   A straw boater hat with a low flat-topped round crown and a short, very thick flat round brim, warm cream straw suggested by a few wide woven bands, one wide lavender purple ribbon around the crown.
   ```

2. `rain-boots` (paire de pieds). Une seule botte générée, l'autre obtenue en miroir : la paire est-elle crédible ?

   ```text
   A single left rain boot, only one boot, short wide shaft with a thick rolled rim, big round toe, chunky charcoal brown sole with three large treads, glossy honey yellow rubber.
   ```

3. `hivetop` (objet tenu). Deux plaques à angle droit restent-elles planes ? Tient-il dans une main de face et de dos ?

   ```text
   An open laptop computer made of two very thick rounded slabs joined by one wide hinge, screen opened at about 110 degrees, honey yellow casing, plain dark charcoal screen, keyboard simplified to a few large raised cream keys, one large rounded touchpad.
   ```

4. `cucumber-mask` (visage fin). Les rondelles restent-elles rondes et détachées ? Le masque épouse-t-il le visage ?

   ```text
   A spa face mask shaped as one thick curved oval shell with a gentle puffy surface, pale mint green, with two very thick round cucumber slices fused where the eyes would be, each slice with a dark green rind, light green flesh and a few large cream seeds.
   ```

5. `hiking-backpack` (sac de dos). Tient-il entre et sous les ailes sans les toucher ?

   ```text
   A compact hiking backpack, one plump rounded main bag with a thick top flap, one large front pocket, two short side pockets and a fat rolled sleeping mat fixed under the bag, coral red fabric with charcoal brown trims, large simple cream buckles, flat back side, no shoulder straps.
   ```

6. `armor-hive-guard-helmet` (pièce d'armure). L'ouverture du visage est-elle creuse ou bouchée ? Le style tient-il à côté des objets du quotidien ?

   ```text
   A heroic open-face armor helmet, a thick rounded shell covering the top, back and sides, a very wide open face opening with a plain dark hollow interior, a short thick brow guard, two rounded cheek guards, large raised hexagonal plates on the top, honey gold metal with charcoal brown trims.
   ```

Le lot 0 est réussi si au moins cinq objets sur six sont utilisables en deux essais au plus.
Un objet raté deux fois passe au code. **Résultat : réussi**, six sur six au premier essai
(jugement de l'agent, OshOEz ne les a pas encore vus).

### Lot 1 : les vingt objets de départ

Liste acceptée par OshOEz le 2026-12-26.

Casquette à visière, bob, bonnet à pompon, couronne de miel, casque de scooter rétro, casque de vélo, lunettes d'aviateur, casque audio, écharpe en grosse maille, jetpack à deux réacteurs, pot de miel, manette de jeu, baskets montantes, chaussures de course, doudoune sans manches, skateboard, planche de surf, béret, baguette de pain, bonnet de nuit.

La baguette est brandie dans le poing, à sa grosseur d'origine : pose 3, choisie par OshOEz le 2026-12-26.

### Hors catalogue : le pack aux couleurs de Nobori Partners

Décidé par OshOEz le 2026-12-26 : une casquette et un pull noirs, au sigle posé par le code. Ils sont
dans le dépôt et ne sont pas comptés dans les 200 accessoires. Plus tard, ce pack sera réservé aux
abeilles des membres de cette entreprise et se débloquera par un sceau à usage unique (OshOEz) ; rien n'est
construit.

### Lot 1 : à compléter par le code

À faire en premier par le code, pour compléter le départ : lunettes de soleil, lunettes de
sport, Bourdons, marinière, maillot d'équipe, gobelet à emporter, téléphone, poussière de
pollen, rubans de vent.

### Lot 2 : l'ordre, et ce qu'on sacrifie

1. Les 38 modèles du combat, tout de suite (décision d'OshOEz du 2026-12-26) : les cinq armures,
   ensemble par ensemble, le lance-dards et les adversaires. Le casque Garde de la Ruche en
   fait partie : celui du lot 0 est remplacé par une nouvelle image (C1 bis), passée en 3D.
2. Les 63 accessoires, pas encore lancés : sport, pieds, casques, voyage et France, puis les
   autres catégories.

Si les crédits manquent, on retire d'abord les objets de la catégorie Métiers et rôles.

## 6. Les risques, et ce qui n'est pas vérifié

- **Un objet réglé sur une abeille** devra être réglé de nouveau sur une autre. Le modèle
  survit, pas le réglage.
- **La cohérence entre objets générés séparément.** Le bloc commun et la palette aident, sans
  garantie. Repli à essayer : partir d'une image déjà approuvée, par l'outil image vers image.
- **Les antennes et les chapeaux.** L'ancre de tête est posée un peu en arrière, les antennes
  passent devant. Essayé au repos : cela marche avec le canotier ; le casque d'armure avale les
  tiges, il faudra donc y cacher les antennes.
- **Les objets creux.** Meshy peut boucher l'ouverture d'un casque et cacher le visage. Le
  casque du lot 0 est sorti creux, visage visible. Une botte ou un chapeau bouché ne se voit pas.
- **Les paires.** Le miroir retourne aussi la texture : tout détail d'un seul côté se
  retrouve inversé. Sans texte ni logo, cela ne devrait pas gêner.
- **Les objets fins épaissis** peuvent sortir tordus ou soudés. Repli : le code.
- **Les vêtements peints** supposent des zones de couleur repérables sur le corps de
  l'abeille. Ce n'est vérifié sur aucun modèle.
- **Le téléphone.** Aucun accessoire n'y a été mesuré. Une abeille équipée de six objets
  pourrait dépasser à elle seule le budget de triangles de l'abeille nue.

## 7. Les questions pour OshOEz

1. **D'accord pour les versions sans marque**, avec les noms « Ordi-ruche » et « Bourdons » ?
   Recommandation : oui.
2. **Les vêtements souples peints sur le corps** (marinière, smoking, maillots) plutôt que
   modelés, d'accord ? Recommandation : oui, Meshy rate les tissus minces.
