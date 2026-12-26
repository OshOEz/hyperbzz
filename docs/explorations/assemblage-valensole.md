# Assemblage : l'abeille au-dessus du vrai Valensole

Date : 2026-12-26. Statut : essai construit et vérifié sur ordinateur, **à regarder sur téléphone**.
Tout ce qui n'est pas une donnée ou une mesure est un « choix de l'agent ».

L'essai est jetable. Il est dans [`explorations/assemblage/`](../../explorations/assemblage/README.md) ;
la page à publier est `explorations/assemblage/site/`.

## 1. La réponse courte

1. **Un tronçon fabriqué à partir des vraies données suffit à faire un paysage.** Bourg sur sa
   pente, rivière, lavande, bois et maisons se reconnaissent, sans un objet placé à la main.
2. **L'abeille lisse va avec le monde à facettes** (choix de l'agent, section 6). Garder l'athlète.
3. **L'ombrage à facettes sur l'athlète ne sert presque à rien** : ses 7 944 triangles sont trop
   petits pour se voir. Il faudrait un modèle bien plus léger, comme « facettes » (2 894).
4. **Le format de E3 tient.** Il lui manque surtout l'axe des rangs, l'occupation du sol hors
   champs, la forme des toits et la largeur réelle de l'eau.

## 2. Regarder en trois minutes

1. Ouvrir la page. L'abeille part au-dessus de la lavande, atteint la rivière au bout d'une
   quarantaine de secondes et le bourg au bout de deux minutes. La boucle dure 5 min 50.
2. Appuyer sur « Abeille » : comparer « Athlète », « Facettes », puis « Ombrage à facettes ».
3. Glisser le doigt pour voir son visage. « Pause » la met en surplace dans le diorama.

| Capture | Ce qu'elle montre |
|---|---|
| [tel-lavande](../../explorations/assemblage/captures/tel-lavande.jpg) | Le départ, 390 × 844 |
| [bureau-riviere](../../explorations/assemblage/captures/bureau-riviere.jpg) | La rivière et ses chemins, 1280 × 800 |
| [tel-bourg-panneau](../../explorations/assemblage/captures/tel-bourg-panneau.jpg) | Le bourg, panneau ouvert, abeille visible |
| [webgpu-pause](../../explorations/assemblage/captures/webgpu-pause.jpg) | La pause en diorama, sur WebGPU |
| [comparaison-abeilles](../../explorations/assemblage/captures/comparaison-abeilles.jpg) | Lisse, à facettes, modèle facettes ; dos et face |
| [dessus-et-controle](../../explorations/assemblage/captures/dessus-et-controle.jpg) | La scène vue de dessus, puis l'image de contrôle de E3 |

## 3. Ce qui est vrai, ce qui est choisi

| Couche | Vrai, tiré du tronçon | Choisi par le moteur |
|---|---|---|
| Relief | Altitudes au pas de 10 m, sans retouche | Couleur selon la pente, plus verte près de la rivière |
| Lavande (19,3 ha) | Contour des 13 parcelles | Axe et écart des rangs (2,3 m), floraison du 1er juillet |
| Autres cultures | Contour, code du RPG | Une apparence par famille de codes |
| Maisons (895) | Contour, hauteur, nature et usage | Toit à deux pans, couleurs, fenêtres et volets |
| Rivière | Tracé, sens du courant | Largeur de 4 m, vitesse selon la pente |
| Ruisseaux intermittents | Tracé | Lit à sec, puisqu'on est en juillet |
| Routes et chemins | Tracé, largeur des routes, ponts | Largeur des chemins (2,5 m) et sentiers (1,2 m), parapets |
| Arbres isolés (2 286) | Position et hauteur, un par un | Espèce : tous des feuillus |
| Bois et vergers | Contour, nature, nombre d'arbres, hauteur médiane | Place de chaque arbre ; pins dans la forêt mixte |
| Haies | Tracé, hauteur, nombre d'arbres | Un pied continu d'arbustes |

- **Hors du tronçon** : le relief de E1, tiré du RGE ALTI, sans champ ni arbre. Il est nu, et cela se
  voit : le monde s'arrête net au bord du tronçon.
- **Ni vrais ni dans le tronçon** : nuages, ombres de nuages et pollen, repris de E1. C'est de l'air
  et de la météo, pas du paysage.
- 13 bois n'ont aucun arbre détecté : on voit leur sol, sans arbre.
- 41 arbres de bois ou de haies sur 6 322 n'ont pas été plantés, pour ne pas tomber sur une route.
- Quatre bâtiments n'ont pas de hauteur : 3 m par défaut.

Techniques ajoutées à celles de E1 : **draping by clipping** (champs, chemins et eau découpés sur les
facettes du relief, donc ni flottants ni enfouis), **procedural window mask** (fenêtres dans le
shader, sans triangle), **two-level mesh LOD** pour les arbres (180 puis 26 triangles), **off-axis
projection** (`setViewOffset`) pour recentrer l'abeille au-dessus du panneau ouvert.

## 4. Les mesures

Comptées par three.js sur toute la boucle, un point tous les 70 m, passe d'ombre comprise.

| Écran | Triangles, médiane | Triangles, plage | Appels de dessin, médiane | Appels, plage |
|---|---|---|---|---|
| 390 × 844 | 340 000 | 211 000 à 623 000 | 79 | 41 à 167 |
| 1280 × 800 | 387 000 | 232 000 à 797 000 | 107 | 46 à 226 |

- E1 allait de 200 000 à 530 000 triangles : le vrai lieu coûte à peu près autant, sauf face au
  bourg depuis le grand champ. Une image prise ailleurs que sur ces points a atteint 670 000.
- 55 500 tronçons de rang, 6 281 arbres, 1 534 arbustes. `site/` pèse 1,1 Mo, dont 0,7 Mo
  d'abeilles et 166 Ko de tronçon, non compressé.

## 5. Ce que le tronçon ne dit pas

Par ordre d'effet à l'écran :

1. **Ce qui couvre le sol hors des champs et des bois.** Jardins, cours et friches ont la même
   couleur. La carte CoSIA, citée par E2, comblerait ce trou.
2. **L'axe des rangs.** Le moteur prend la direction où la parcelle demande le moins de rangs. C'est
   plausible, pas vérifié. À ajouter : un angle par parcelle, mesuré sur la photo aérienne.
3. **La forme et la couleur des toits.** Un pan unique ou un toit plat est dessiné à deux pans.
4. **La largeur de l'eau**, donnée comme « entre 0 et 5 m », et son lit, absent d'un relief au pas
   de 10 m. La rivière est posée sur le sol, elle ne le creuse pas.
5. **L'espèce des arbres.** Aucun cyprès ni pin isolé n'est donc dessiné ; la BD Forêt ne la donnerait
   que pour les bois.

À corriger aussi dans le format : écrire le sens des codes. « PME/004 » couvre 21,7 ha, plus que la
lavande. L'IGN le traduit par « plantes médicinales pérennes », mais la précision 004 n'a pas été
trouvée : la plante est dessinée en rangs gris-vert.

## 6. Lisse ou à facettes ? (choix de l'agent)

**Garder l'athlète lisse.**

- **Elle se détache.** Au milieu de facettes, la seule forme ronde attire l'œil. C'est l'héroïne, elle
  doit se lire en premier. Elle a l'air d'un jouet posé dans un diorama, ce qui convient au jeu.
- **Le lien se fait ailleurs** : mêmes lumières, ombre portée au sol, ailes à facettes, couleurs en
  aplats comme le décor.
- **Le modèle « facettes » est plus proche du décor**, surtout des arbres. Mais il perd du charme :
  yeux sans reflet, membres anguleux, et de dos, la vue habituelle, l'abdomen est presque tout noir.
- **Le point faible commun est le noir.** À contre-jour, tête, bras et jambes se confondent. Un brun
  plus clair ou une lumière de contour (« rim light ») aiderait plus que des facettes.

Si le lisse gêne sur le téléphone, la piste est une version de l'athlète réduite à environ
2 000 triangles, avec `flatShading` : son visage, les facettes du décor. Non essayé.

## 7. Ce qui est vérifié, et par quoi

Dans un Chromium sans écran, à rendu logiciel, en 390 × 844 et 1280 × 800 :

- **WebGL2** : aucune erreur ; seul avertissement, celui que provoque l'outil de capture ;
- **WebGPU** : aucune erreur ni avertissement, dans une image hors écran, avec les deux abeilles,
  l'ombrage à facettes, les accessoires et la pause ;
- la vue de dessus et `controle.jpg` se superposent à l'œil : lavande, rivière, routes, bois, bâti ;
- le trajet passe toujours à plus de 5 m de ce qui est dessous (699 points, par lancer de rayon) ;
- le relief lointain de E1 tombe à sa place : le meilleur calage trouvé par essais est la position calculée ;
- toucher un arbre le secoue ; après une pause, l'abeille rattrape sa position ;
- `node outils/check.mjs` : totaux du tronçon, rangs dans leur parcelle, rivière qui descend.

## 8. Défauts restants

- De face, les bottes montrent un grand disque crème à la cheville : l'objet de E6 est fait pour être
  vu debout. Elles paraissent trop grosses en vol.
- Certains petits bois font un carré vert sombre presque vide.
- Les grands hangars sont des boîtes unies : le tronçon ne dit rien de leurs façades.
- Les arbres changent de forme à l'approche ; le passage n'est pas fondu.

## 9. Non vérifié

- **Le téléphone** : fluidité, chauffe, temps de chargement, pincement à deux doigts, plein écran.
- **WebGPU affiché directement** : il fait tomber ce Chromium, comme dans E1 et E6.
- **La page chez l'hébergeur**, Safari et Firefox.
- **Le vrai lieu** : la scène a été comparée à l'image de contrôle, pas à des photos prises au sol.
- La licence des modèles d'abeille est tranchée depuis (OshOEz, 2026-12-26) : CC BY 4.0, et
  les `.glb` allégés sont dans le dépôt (voir `explorations/MODELES.md`).

## 10. Questions pour OshOEz

1. **Lisse ou à facettes ?** Je recommande l'athlète lisse. Regarde-la surtout de dos, au-dessus du
   bourg.
2. **Le bord du tronçon** : relief nu au-delà, comme ici, ou un brouillard plus proche qui le cache ?
   Je recommande de charger les tronçons voisins, ce que le jeu fera de toute façon.
3. **Les rangs de lavande** : l'axe deviné te suffit-il, ou veut-on le vrai, mesuré sur la photo
   aérienne ? Je recommande le vrai : il se calcule une fois, à la fabrique.

## 11. Sources

- Tronçon : voir `explorations/e3-troncon/SOURCES.md`. Relief lointain : voir `e1-rendu.md`.
- Sens des codes de culture (table de 2024, le RPG utilisé est de 2025) :
  https://data.geopf.fr/annexes/ressources/documentation/REF_CULTURES_GROUPES_CULTURES_2024.csv
