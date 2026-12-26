# Exploration E6 — l'abeille et ses accessoires avec Meshy

Date : 2026-12-26. Statut : brouillon, à valider par OshOEz. Premier essai fait le
2026-12-26 (4 images, 5 modèles) ; les images ne plaisent pas à OshOEz et les essais
d'abeille sont arrêtés à sa demande (section 3).

Cette exploration répond à la question E6 du
[document d'orientations](2026-12-26-hyperbzz-orientations-design.md) : Meshy donne-t-il des
abeilles utilisables ? Elle passe avant les autres parce qu'OshOEz a répondu le 2026-12-26
que son abonnement Meshy s'arrêtait dans moins d'un mois. L'abonnement est actif, et il a
demandé depuis de ne plus poser la question de sa date de fin. Dans ce document, « choix de
l'agent » marque ce qu'OshOEz n'a pas décidé lui-même et peut corriger.

## 1. Ce qu'il faut avoir en main avant la fin de l'abonnement

1. Une abeille choisie par OshOEz, téléchargée et rangée dans le dépôt.
2. Ses accessoires de départ, téléchargés et rangés de la même façon.
3. Pour chaque modèle : le fichier, la consigne et les réglages qui l'ont produit, pour
   pouvoir le refaire ou le faire varier.
4. Un résultat écrit : ce que Meshy sait faire pour le jeu, ce qu'il ne sait pas faire, et
   ce que pèse chaque modèle sur téléphone.

## 2. Ce que les recherches ont appris

Lu le 2026-12-26 dans la documentation, l'aide et les conditions de Meshy, puis complété par
des essais three.js et par le premier essai (section 7).

### Animation

- Le squelettage automatique (« rigging ») ne prend que deux sortes de modèles : les
  humanoïdes à deux jambes et les animaux à quatre pattes. La documentation range parmi les
  modèles inadaptés ceux qui ne sont ni l'un ni l'autre. Rien n'y parle d'ailes ni
  d'insectes.
- Conséquence (choix de l'agent) : les ailes de l'abeille ne seront pas animées par Meshy.
  Elles battront par le code du moteur 3D, comme le décor réagit au vent.
- D'où viennent les ailes, par ordre de préférence (choix de l'agent) :
  1. dessinées par le code : quelques facettes translucides, avec leur pivot à la
     charnière ;
  2. générées à part ;
  3. détachées du corps après coup : déconseillé, et fermé par « Split » pour un modèle
     « Smart Topology » (voir « L'application web »).
- Une vraie abeille bat des ailes à environ 230 Hz. À 60 images par seconde, ce rythme
  donnerait du temporal aliasing. On figure donc le battement autrement : battement ralenti,
  éventail translucide (« swept fan ») ou images rémanentes (« ghosting »). Rien n'est
  encore choisi ni essayé.

### Le serveur MCP

C'est par lui que l'agent génère (section 4).

- Serveur distant officiel : `https://mcp.meshy.ai/mcp` (HTTP, connexion OAuth). Il est
  inscrit dans la configuration privée de Claude Code, hors du dépôt.
- Écarté : le paquet npm officiel `@meshy-ai/meshy-mcp-server`, que Meshy arrête le 15 mars
  2027. Des paquets npm au nom proche ne sont pas de Meshy.
- Conservation : d'après la documentation, les modèles créés par le serveur distant sont
  gardés comme ceux de l'application web et visibles dans l'espace personnel du compte. La
  durée exacte n'a pas été trouvée. La règle des 3 jours ne vaut que pour l'API et le
  serveur local.
- D'après la documentation de l'API, un modèle peut être généré sans texture
  (`should_texture: false`). Non essayé.
- Des versions sont retirées bientôt : `meshy-7` le 31 décembre 2026, `meshy-6` le
  28 janvier 2027. Non vérifié : si le retrait de `meshy-7` touche aussi la texture du même
  nom.

Tarifs lus par le serveur le 2026-12-26 :

| Opération | Modèle | Crédits |
|---|---|---|
| Géométrie | `meshy-7.5` / `latest` | 20 |
| Géométrie | `meshy-t3-preview` / `meshy-smart-topology-latest` | 10 |
| Géométrie | `meshy-t2.5`, `meshy-t2` | 5 |
| Texture | `meshy-n1` 2K | 10 |
| Texture | `meshy-7` 2K ou 4K | 10 |
| Texture | `meshy-7` 8K | 15 |
| Image depuis un texte | selon le modèle d'image | 3 à 9 |
| Remaillage | | 5 |
| Rigging | | 5 |

### L'application web

Sa documentation a été lue le 2026-12-26 ; aucun écran n'a été vu. Elle ne sert plus à
générer, mais les modèles y restent visibles.

- L'onglet « Text to 3D » n'existe plus depuis le 31 octobre 2026, d'où l'erreur 404 de ses
  pages. Le chemin est texte → image → 3D.
- Réglages documentés (écran image vers 3D) : type « High Detail » ou « Smart Topology » ;
  modèles Meshy 7.5, 7.1, 6 et 6 Lite, ou T3 Preview (quads ou triangles), T2.5 et T2 ;
  « Add Low-Poly » (Meshy 7.5 seulement, « Fewer faces » ou « More faces ») ; « Poly
  Count » pour T2.5 (100 à 30 000) et T2 (100 à 15 000) ; « Texture » ; « Split » ;
  « Pose » ; « License » (CC BY 4.0 ou Private, Private demandant une formule payante).
- « Add Low-Poly » sort un modèle sans couleur, avec son relief dans une normal map :
  écarté pour un rendu à facettes (choix de l'agent). « Smart Topology » met le relief dans
  le maillage, au nombre de faces demandé.
- La texture « Meshy N1 » est prévue pour le stylisé et le low poly : 2K, couleur seule,
  sans normal map.
- « Split » et « Auto Split » refusent les modèles « Smart Topology » et les modèles
  remaillés. Détacher les ailes après coup par cette voie est donc fermé pour ce réglage.
- Coûts propres à l'application web : une génération 20 crédits (25 en « Ultra 2K » ou
  « Ultra 4K », réglage par défaut des formules payantes) ; « Smart Topology » 15 ;
  « Texture » ou « Split » à la génération 10 chacun ; « Add Low-Poly » 10. Le remaillage
  (« Remesh ») y coûte 0 crédit, mais ne marche pas sur les modèles T2 ni sur les parties
  découpées.
- Export : GLB, FBX, OBJ, USDZ, STL, BLEND, 3MF, DXF, avec un réglage de taille et
  d'origine (bas ou centre). Le jeu prend le GLB (choix de l'agent : c'est le format que
  three.js charge le plus directement).

### Écrire une consigne

- Conseils officiels : sujet, matière, style, contraintes ; un seul style ; décrire ce qu'on
  veut plutôt que ce qu'on refuse.
- Meshy avertit que les personnages très stylisés et les parties fines donnent plus de
  défauts.

### Licence

Ceci n'est pas un avis juridique.

- Conditions en vigueur : version du 4 décembre 2026, lue en entier par une archive. Une
  version du 1er janvier 2027 est déjà affichée ; elle n'a pas été comparée en entier.
- Sous formule payante, le client est propriétaire de ce qu'il génère (§ 3.2). Il peut le
  distribuer et le vendre, et la mention de Meshy n'est pas obligatoire. Republier le
  maillage et les textures dans le dépôt public sous CC BY 4.0 est donc permis par le texte.
- À ne jamais mettre sous CC BY : un squelette posé par le rigging de Meshy ou un clip de sa
  bibliothèque d'animations, qui restent la propriété de Meshy. Le projet n'en utilise pas.
- D'après l'aide, les modèles créés sous formule payante gardent leurs droits, restent
  privés et téléchargeables sans limite après la fin de l'abonnement. Les conditions n'en
  disent rien et autorisent Meshy à supprimer les contenus d'un compte inactif (§ 2.5). On
  télécharge donc tout avant la fin (choix de l'agent).
- Garder le réglage « Private » dans Meshy et poser soi-même la CC BY 4.0 dans le dépôt
  (choix de l'agent ; aucun texte ne décrit ce montage). Un modèle partagé sur la page
  communautaire passe sous CC0 : on n'y publie rien.
- Ne pas retirer les marqueurs d'IA des fichiers (§ 2.4). Compresser et convertir reste
  permis. On garde les téléchargements d'origine.
- L'entraînement de Meshy sur les contenus est actif par défaut hors formule Entreprise
  (§ 2.9). Le refus se fait par e-mail au support de Meshy, pas par un réglage du compte.
- Une licence CC BY ne vaut que s'il existe un droit d'auteur, ce qui est incertain pour un
  modèle généré par IA et peu retravaillé. Creative Commons conseille la CC0 dans ce cas.
  Le choix est à faire par OshOEz (section 5).

### Du GLB à three.js

Essais faits avec three r188 sur des modèles de démonstration Khronos, en rendu logiciel,
pas sur téléphone ni sur les modèles de Meshy.

- `flatShading = true` suffit pour l'ombrage à facettes, sans désindexer la géométrie, sur
  `WebGLRenderer`, sur `WebGPURenderer` et sur son repli WebGL2. Une normal map annule
  l'aplat.
- La texture peut être remplacée par une couleur par face (`vertexColors`) : désindexer,
  lire dans la texture le pixel au centre des UV de chaque triangle, écrire cette couleur
  sur ses trois sommets, exporter. Une quinzaine de lignes suffit. Sur le modèle d'essai,
  la géométrie compressée meshopt avec couleurs par face pèse environ 18 Ko, sans texture.
  Risque visuel : bords des rayures en dents de scie, reflets des yeux perdus.
- Accessoires (choix de l'agent) : des ancres (position, rotation, échelle) décrites dans un
  petit fichier à côté du modèle, accrochées à un groupe qui englobe le modèle. Des nœuds
  vides dans le GLB ne conviennent pas : l'optimisation de glTF-Transform les supprime.
- Budget proposé (choix de l'agent, aucune source de 2026 trouvée) : abeille de 3 000 à
  6 000 triangles, fichier de 150 Ko au plus, aucune texture ou une texture de 512 px ;
  accessoire de 1 000 triangles au plus.
- Mesure d'un GLB : `npx @gltf-transform/cli@4.5.1 inspect fichier.glb` (non exécuté). Sur
  la machine : node 22, python 3.13, Chromium headless ; ni Blender ni glTF-Transform.

### Sources

Application web, consignes et serveur MCP :

- https://docs.meshy.ai/en/webapp/image-to-3d
- https://docs.meshy.ai/en/webapp/getting-started
- https://docs.meshy.ai/webapp/pricing
- https://docs.meshy.ai/en/webapp/guides/image/ai-image-generation
- https://docs.meshy.ai/en/webapp/guides/prompting
- https://docs.meshy.ai/en/webapp/guides/3d-model/ai-texturing
- https://docs.meshy.ai/en/webapp/guides/3d-model/remesh
- https://docs.meshy.ai/en/webapp/guides/3d-model/auto-split
- https://docs.meshy.ai/en/webapp/guides/platform/export-formats
- https://help.meshy.ai/en/articles/9996858 (fin de l'onglet « Text to 3D »)
- https://docs.meshy.ai/api/remote-mcp
- https://docs.meshy.ai/api/local-mcp
- https://docs.meshy.ai/api/text-to-3d
- https://docs.meshy.ai/api/rigging-and-animation
- https://docs.meshy.ai/api/pricing
- https://docs.meshy.ai/api/asset-retention

Formule et licence :

- https://www.meshy.ai/pricing
- https://www.meshy.ai/terms-of-use
- https://help.meshy.ai/en/articles/9991951-how-to-cancel-my-subscription
- https://help.meshy.ai/en/articles/9992001 (propriété, mention, fin d'abonnement)
- https://help.meshy.ai/en/articles/15696428 (fin d'abonnement)
- https://help.meshy.ai/en/articles/900000394 (rigging et animations)
- https://help.meshy.ai/en/articles/15724182 (refus de l'entraînement)
- https://creativecommons.org/2023/08/18/understanding-cc-licenses-and-generative-ai/

Battement d'ailes :

- https://pmc.ncbi.nlm.nih.gov/articles/PMC1312389

## 3. Les essais

OshOEz a vu les 4 premières images d'abeille le 2026-12-26. Il les a rejetées (il les trouve
laides) et a demandé d'arrêter les essais d'abeille. Aucune génération ne reprend avant
d'avoir revu la direction visuelle avec lui.

Ordre des essais (choix de l'agent) :

| # | Essai | Ce qu'on mesure | État |
|---|---|---|---|
| 1 | Une même abeille avec plusieurs réglages | Nombre de triangles, poids du GLB, accord avec l'ombrage à facettes (`flatShading`) | Arrêté. Triangles et poids mesurés (section 7) ; `flatShading` et couleurs par face non essayés sur ces GLB. Meshy 7.5 low poly et modèle sans texture non générés |
| 2 | Les ailes : dessinées par le code, ou générées à part | Laquelle se laisse animer proprement | À faire |
| 3 | Un accessoire (un chapeau) posé sur l'abeille | Comment il s'accroche et suit le corps | À faire |
| 4 | L'abeille retenue sur le téléphone d'OshOEz, dans une page jetable three.js | Fluidité, poids chargé | À faire, une fois l'abeille choisie |
| 5 | La série complète : abeille choisie et accessoires de départ | Tout est téléchargé et rangé | À faire |

## 4. Décisions

| Sujet | Décision | Options écartées |
|---|---|---|
| Qui génère | L'agent, par le serveur MCP de Meshy. OshOEz a demandé d'installer ce serveur et l'a connecté le 2026-12-26 ; que l'agent génère est l'interprétation de l'agent, à corriger par OshOEz si besoin | OshOEz dans l'application web, avec les consignes écrites par l'agent (sa première décision du 2026-12-26, remplacée) ; l'agent par l'API avec une clé ; un partage entre les deux |
| Silhouette de l'abeille | Ronde et dodue : gros corps rayé, petites ailes, grands yeux, pattes courtes (décidé par OshOEz le 2026-12-26 au matin). Le rendu des premières images ne lui plaît pas ; il n'a pas dit si la silhouette elle-même est en cause | Vraie abeille simplifiée à six pattes et antennes fines ; mascotte debout, la seule que Meshy saurait animer lui-même |
| Essais d'abeille | Arrêtés, direction visuelle à reprendre (demandé par OshOEz le 2026-12-26) | |
| Date de fin de l'abonnement | Question retirée : l'abonnement est actif et OshOEz a demandé de ne plus la poser (2026-12-26) | |

Conséquence : la règle des 3 jours de l'API ne s'applique pas, les modèles restent dans le
compte Meshy. On télécharge quand même tout avant la fin de l'abonnement.

Budget : le serveur a lu 3 600 crédits le 2026-12-26 avant les essais, en formule Pro, avec
des téléchargements illimités. Le premier essai en a dépensé 106 (26 pour 4 images, 80 pour
5 modèles) ; il en resterait donc 3 494 (calcul, solde non relu). Les crédits ne limitent
plus les essais. D'après la documentation, la formule Pro en donne 1 000 par mois et les
crédits du mois non dépensés sont perdus à la fin de l'abonnement ; l'écart avec le solde lu
n'est pas expliqué.

## 5. Ce qui reste à décider avec OshOEz

Une question à la fois, dans cet ordre :

1. La direction visuelle de l'abeille : ce qui ne lui plaît pas dans les premières images,
   et ce vers quoi aller.
2. La licence des modèles générés :
   - CC BY 4.0 avec une note de provenance (« généré avec Meshy, puis modifié ») : suit la
     règle du dépôt, mais sa valeur est incertaine sur un modèle peu retravaillé ;
   - CC0 pour les modèles presque bruts : suit le conseil de Creative Commons, mais demande
     une exception à la règle du dépôt.
3. Le refus de l'entraînement de Meshy sur ses contenus : l'envoyer ou non, par e-mail au
   support.
4. La liste des accessoires de départ.
5. L'endroit où ranger les modèles dans le dépôt.
6. Le sort des skills three.js. OshOEz les a demandés pour le développement : 13 sont
   installés dans `.claude/skills/` (12 de CloudAI-X/threejs-skills, 1 de felixpy/vitrine,
   licences MIT, détail dans `.claude/skills/SOURCES.md`), non commités. Le fichier de
   licence de vitrine contient le nom complet de son auteur, alors que le dépôt interdit
   tout nom de personne ; la licence MIT oblige à garder cette ligne. À trancher avant le
   commit. Recommandation de l'agent : l'admettre comme exception.

## 6. Prochain pas

Reprendre la direction visuelle de l'abeille avec OshOEz (question 1 de la section 5).
Aucune génération avant sa réponse.

## 7. Journal du premier essai (2026-12-26)

### Images

Outil `text_to_image`, format 1:1, toutes réussies, toutes rejetées par OshOEz.

| Repère | Modèle d'image | Crédits | Tâche | Résultat |
|---|---|---|---|---|
| A | `nano-banana-pro` | 9 | `01a2afc8-3623-755d-bf4b-6f88586c61d5` | Abeille ronde sans ailes, pattes et antennes brunes : la consigne « no wings » avec le mot « bee » est respectée |
| B | `nano-banana-3` | 4 | `01a2afc8-4469-70e2-9604-9bbfdefbdb12` | Mascotte debout avec des bras : hors sujet (consigne sans le mot « bee ») |
| C | `nano-banana-pro` | 9 | `01a2afc8-4b3f-7302-b062-05741d181c3a` | Abeille ronde avec deux ailes épaisses bleu pâle, bien détachées |
| D | `nano-banana-3` | 4 | `01a2afc8-5151-7765-9b45-be583164be89` | Abeille à facettes peintes, sourire, yeux hexagonaux |

Consigne A :

```text
A cute round chubby bee character with no wings, one big egg-shaped body with wide yellow and dark brown stripes, smooth bare rounded back and sides, large simple dark oval eyes with a small white highlight, two short thick antennae, a tiny rounded stinger, six short stubby legs under the body. Stylized low-poly game character, simple chunky shapes, clean edges, minimal geometry, flat matte solid colors, even soft lighting, no cast shadow. Symmetrical, full body, three-quarter view, centered, plain white background.
```

Consigne B :

```text
A cute round chubby striped mascot creature, one big egg-shaped body with wide yellow and dark brown stripes, large simple oval eyes, two short thick antennae, six short stubby legs, smooth bare rounded back and smooth bare sides. Stylized low-poly game character, simple chunky shapes, clean edges, minimal geometry, matte solid colors, even soft lighting. Symmetrical, standing, full body, three-quarter view, centered, plain white background.
```

Consigne C :

```text
A cute round chubby bee character, one big egg-shaped body with wide yellow and dark brown stripes, large simple dark oval eyes with a small white highlight, two short thick antennae, a tiny rounded stinger, six short stubby legs under the body, two small rounded wings, thick and opaque pale blue like cut foam, spread out to the sides and clearly separated from the body. Stylized low-poly game character, simple chunky shapes, clean edges, minimal geometry, flat matte solid colors, even soft lighting, no cast shadow. Symmetrical, full body, three-quarter view, centered, plain white background.
```

Consigne D :

```text
A cute round chubby bee character with no wings, one big egg-shaped body with wide yellow and dark brown stripes, smooth bare back and sides, large simple dark oval eyes, two short thick antennae, a tiny rounded stinger, six short stubby legs under the body. Faceted flat-shaded low-poly game character, large visible flat polygon facets, simple chunky shapes, clean hard edges, minimal geometry, flat matte solid colors, even soft lighting, no cast shadow. Symmetrical, full body, three-quarter view, centered, plain white background.
```

### Modèles 3D

Outil `image_to_3d`, texture `meshy-n1`, tous réussis. L'agent les a lancés avant le choix
d'OshOEz, pour répondre aux questions techniques (choix de l'agent). Mesures faites sur les
GLB bruts :

| Image | Géométrie, faces demandées | Crédits | Tâche | Triangles | Sommets | Poids du GLB | Dont texture PNG |
|---|---|---|---|---|---|---|---|
| A | `meshy-t2.5`, 3 000 | 15 | `01a2afc9-8db1-70c3-8a00-3353b1c37fec` | 3 110 | 2 218 | 4 234 Ko | 4 114 Ko |
| A | `meshy-t2.5`, 1 000 | 15 | `01a2afc9-9408-722a-8164-972033828e58` | 990 | 921 | 4 561 Ko | 4 515 Ko |
| A | `meshy-smart-topology-latest` (T3 Preview), 1 500 quads | 20 | `01a2afc9-96bf-71cd-a944-f9c97f468d81` | 3 128 | 2 275 | 4 018 Ko | 3 900 Ko |
| C | `meshy-t2.5`, 3 000 | 15 | `01a2afc9-992d-76f7-b230-ca544c4c9f79` | 3 066 | 2 237 | 4 348 Ko | 4 229 Ko |
| D | `meshy-t2.5`, 3 000 | 15 | `01a2afc9-9e1e-7317-a462-6cf5a38c9e12` | 2 887 | 2 593 | 4 736 Ko | 4 608 Ko |

Ce que ces mesures disent :

- Le nombre de faces demandé est respecté, à 5 % près ; 1 500 quads donnent bien environ
  3 000 triangles.
- Chaque GLB a un seul matériau, une seule primitive, des attributs `POSITION`, `NORMAL` et
  `TEXCOORD_0`, et une seule texture.
- La texture pèse au moins 97 % du fichier. Avant compression, le reste pèse environ 120 Ko
  pour 3 000 triangles et 46 Ko pour 1 000.
- Un GLB brut de plus de 4 Mo est inutilisable tel quel sur téléphone : il faut soit réduire
  la texture, soit passer aux couleurs par face.

Non fait : aucun rendu des modèles sous plusieurs angles, aucun essai de `flatShading` ni de
couleurs par face sur ces GLB, aucun essai sur téléphone, aucun essai d'accessoire.

Les fichiers ne sont pas dans le dépôt et rien n'a été rangé : ils restent dans le compte
Meshy, sous les identifiants de tâche ci-dessus.
