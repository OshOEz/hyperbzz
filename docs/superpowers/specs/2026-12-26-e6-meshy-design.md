# Exploration E6 — l'abeille et ses accessoires avec Meshy

Date : 2026-12-26. Statut : en cours. Le premier essai (4 images, 5 modèles) a été rejeté par
OshOEz. Le 2026-12-26 au matin, il a choisi l'abeille, son style et son squelette, et lancé les
accessoires de départ et les modèles du combat (section 4). Ce qui reste à décider est en
section 5.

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
- Vérifié depuis sur la nouvelle silhouette debout, sans ailes : Meshy la reconnaît comme
  bipède et lui pose un squelette (section 7).
- La bibliothèque d'animations n'a aucun vol : la recherche « fly » ne rend que quatre
  actions de combat. Les poses de vol s'écrivent donc par le code (choix de l'agent).
- D'où viennent les ailes, par ordre de préférence (choix de l'agent) :
  1. dessinées par le code : quelques facettes translucides, avec leur pivot à la
     charnière ;
  2. générées à part ;
  3. détachées du corps après coup : déconseillé, et fermé par « Split » pour un modèle
     « Smart Topology » (voir « L'application web »).
- Une vraie abeille bat des ailes à environ 230 Hz. À 60 images par seconde, ce rythme
  donnerait du temporal aliasing. On figure donc le battement autrement : battement ralenti,
  éventail translucide (« swept fan ») ou images rémanentes (« ghosting »). Les deux
  premiers sont essayés dans l'atelier (section 7) ; rien n'est encore choisi.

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
  bibliothèque d'animations, qui restent la propriété de Meshy. Ils ne vont pas non plus
  dans le dépôt public. Un squelette de Meshy a été généré pour le comparer à un squelette
  maison (section 7) : ni lui ni un fichier qui en dérive ne se commite.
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
  OshOEz laisse l'entraînement actif (section 4).
- Une licence CC BY ne vaut que s'il existe un droit d'auteur, ce qui est incertain pour un
  modèle généré par IA et peu retravaillé. Creative Commons conseille la CC0 dans ce cas.
  OshOEz a choisi la CC BY 4.0 (section 4).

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
  Risque visuel : bords des rayures en dents de scie, reflets des yeux perdus. Mesuré depuis
  sur les modèles de Meshy : section 7, « Allègement et atelier ».
- Accessoires (choix de l'agent) : des ancres (position, rotation, échelle) décrites dans un
  petit fichier à côté du modèle, accrochées à un groupe qui englobe le modèle. Des nœuds
  vides dans le GLB ne conviennent pas : l'optimisation de glTF-Transform les supprime.
- Budget proposé (choix de l'agent, aucune source de 2026 trouvée) : abeille de 3 000 à
  6 000 triangles, fichier de 150 Ko au plus, aucune texture ou une texture de 512 px ;
  accessoire de 1 000 triangles au plus. Même allégés, les essais suivants dépassent ce
  budget : environ 8 000 triangles et 212 à 227 Ko, avec une texture de 1024 px, pour trois
  des quatre abeilles finalistes (seule D y tient : 2 894 triangles, 92 Ko) ; environ
  1 500 triangles pour trois accessoires sur six. À revoir après la mesure sur téléphone.
- Mesure et allègement d'un GLB : `node alleger.mjs`, dans
  [l'atelier](../../../explorations/e6-atelier/README.md) (glTF-Transform 4.5.1). Sur la
  machine : node 22, python 3.13, Chromium headless ; pas de Blender.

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

OshOEz a rejeté les abeilles low poly rondes du premier essai le 2026-12-26 (il les trouve
laides). Il a ensuite fait lui-même une abeille « peluche de dessin animé » dans
l'application Meshy, qu'il ne trouve « pas assez parfaite », et a demandé un rendu « stylé,
plus sportif, plus mignon, pour tout type de joueurs ». Les essais ont repris sur cette
demande.

Ordre des essais (choix de l'agent) :

| # | Essai | Ce qu'on mesure | État |
|---|---|---|---|
| 1 | Une même abeille avec plusieurs réglages | Nombre de triangles, poids du GLB, accord avec l'ombrage à facettes (`flatShading`) | Repris avec une nouvelle silhouette : 4 finalistes en 3D, triangles et poids mesurés, `flatShading` et couleurs par face essayés (section 7) |
| 2 | Les ailes : dessinées par le code, ou générées à part | Laquelle se laisse animer proprement | Dessinées par le code (choix de l'agent) ; battement ralenti et éventail essayés dans l'atelier, à départager |
| 3 | Les accessoires : six objets pilotes | La méthode de génération, puis comment l'objet s'accroche et suit le corps | Génération faite, 6 sur 6 ; accroche réglée au repos sur les finalistes (section 7). Le suivi du corps en mouvement n'est essayé qu'avec des objets faits par le code |
| 4 | L'abeille retenue sur le téléphone d'OshOEz, dans une page jetable three.js | Fluidité, poids chargé | À faire ; l'abeille est choisie, la finaliste A |
| 5 | La série complète : abeille choisie et accessoires de départ | Tout est téléchargé et rangé | En cours : images du lot 1 du [catalogue](../../explorations/e6-accessoires.md) faites (section 7), leur 3D est en cours ; images des modèles du combat faites, leur 3D est en cours aussi |
| 6 | Le squelette : celui de Meshy contre un squelette maison | Déformation aux articulations, licence | Comparaison faite : OshOEz garde le squelette maison. [Résultat](../../explorations/e6-squelette.md) |
| 7 | Un adversaire du mode combat | S'il garde la famille visuelle de l'abeille | Un frelon en 3D (section 7), à montrer à OshOEz |

## 4. Décisions

| Sujet | Décision | Options écartées |
|---|---|---|
| Qui génère | L'agent, par le serveur MCP de Meshy. OshOEz a demandé d'installer ce serveur et l'a connecté le 2026-12-26 ; que l'agent génère est l'interprétation de l'agent, à corriger par OshOEz si besoin | OshOEz dans l'application web, avec les consignes écrites par l'agent (sa première décision du 2026-12-26, remplacée) ; l'agent par l'API avec une clé ; un partage entre les deux |
| Direction visuelle | Demandé par OshOEz le 2026-12-26 : « stylé, plus sportif, plus mignon, pour tout type de joueurs ». Piste proposée par l'agent : le « jouet de créateur » (designer art toy), surfaces lisses en vinyle satiné, sans `flatShading` ; confirmée par OshOEz le 2026-12-26 au matin : un jouet lisse, posé dans le décor à facettes | Abeilles low poly rondes du premier essai (rejetées par OshOEz) ; peluche à fourrure (« pas assez parfaite ») ; chibi, coureur, collerette en touffes (choix de l'agent) ; facettes |
| Abeille | La finaliste A, « l'athlète » (OshOEz, 2026-12-26 au matin) | B yeux ambrés, dont les yeux peuvent devenir une option de personnalisation ; C aéro ; D facettes |
| Silhouette de l'abeille | Debout : deux bras à gants noirs, deux jambes à bottes noires, antennes à boules, petit dard. Confirmée par OshOEz, qui a choisi l'athlète | Ronde et dodue, grands yeux, petites ailes, pattes courtes (décidé par OshOEz le 2026-12-26 au matin, avant qu'il rejette ce rendu) ; vraie abeille simplifiée à six pattes et antennes fines |
| Fourrure et ailes | Aucune des deux dans le modèle : Meshy rend la fourrure en plastique lisse et les ailes opaques. Les ailes sont dessinées par le code (choix de l'agent) | Fourrure et ailes générées par Meshy |
| Modèles de Meshy, par usage | Choix de l'agent. Image d'un personnage : `nano-banana-pro` (9 crédits) ; image d'un accessoire : `nano-banana-3` (4). Géométrie d'un personnage : `meshy-smart-topology-latest`, 4 000 quads (10) ; d'un accessoire : `meshy-t2.5`, 1 000 ou 1 500 faces (5). Texture : `meshy-n1` partout (10) | `latest` (Meshy 7.5) avec `meshy-7` : 30 crédits et 30 000 triangles pour la même abeille ; T3 pour les accessoires : 5 crédits de plus, sans écart visible sur la vignette |
| Squelette | Le squelette maison (OshOEz, 2026-12-26 au matin) | Celui de Meshy, qui reste hors du dépôt |
| Accessoires de départ | Lancer les 20 objets du lot 1, avec la liste du [catalogue](../../explorations/e6-accessoires.md) (OshOEz, 2026-12-26 au matin). Il a ensuite dit oui à la 3D des 20 objets (2026-12-26) | |
| Mode combat | Générer les 38 modèles tout de suite (OshOEz, 2026-12-26 au matin). Après avoir revu les huit planches, il a dit oui à la 3D des 37 qui restent à faire, avec l'armure Bricolo et le masque C36 tels qu'ils sont (2026-12-26) | Un ensemble pilote d'abord, que l'agent recommandait |
| Licence des modèles | CC BY 4.0, avec la mention « généré avec Meshy, puis modifié » (OshOEz, 2026-12-26 au matin) | CC0 pour les modèles presque bruts |
| Rangement des modèles | Les modèles allégés dans le dépôt, les fichiers bruts dehors (OshOEz, 2026-12-26 au matin) | |
| Entraînement de Meshy sur les contenus | On laisse : aucun refus n'est envoyé (OshOEz, 2026-12-26 au matin) | Le refuser, que l'agent recommandait |
| Skills three.js | Ils restent hors du dépôt (OshOEz, 2026-12-26 au matin). 13 sont installés dans `.claude/skills/` : 12 de CloudAI-X/threejs-skills, 1 de felixpy/vitrine, sous licence MIT | Les commiter, avec une exception pour le nom de l'auteur dans la licence de vitrine |
| Date de fin de l'abonnement | Question retirée : l'abonnement est actif et OshOEz a demandé de ne plus la poser (2026-12-26) | |

Conséquence : la règle des 3 jours de l'API ne s'applique pas, les modèles restent dans le
compte Meshy. On télécharge quand même tout avant la fin de l'abonnement.

Règle de travail pour toutes les générations qui suivent : l'agent génère d'abord les **images**
de chaque objet et les montre à OshOEz en planches. Il ne lance la 3D qu'après son oui.

Budget : le serveur a lu 3 600 crédits le 2026-12-26 avant les essais, en formule Pro, avec
des téléchargements illimités. D'après la documentation, la formule Pro en donne 1 000 par
mois et les crédits du mois non dépensés sont perdus à la fin de l'abonnement ; l'écart avec
le solde lu n'est pas expliqué.

| Dépense de l'agent, 2026-12-26 | Crédits |
|---|---|
| Premier essai : 4 images, 5 modèles | 106 |
| Round 2 : 6 images | 54 |
| Round 3 : 4 images | 36 |
| Round 3 : 5 modèles 3D | 110 |
| Squelette : vérification et pose | 6 |
| Accessoires pilotes : 6 images | 24 |
| Accessoires pilotes : 7 modèles 3D | 110 |
| Frelon : 1 image, 1 modèle 3D | 29 |
| **Total de la nuit, sans le premier essai** | **369** |
| Lot 1, au matin : 20 images et 6 reprises | 104 |
| Combat, au matin : 36 images et 11 reprises | 213 |
| Lot 1, modèles 3D | En cours, plafond de 345 |
| Combat, modèles 3D | En cours, 570 attendus, plafond de 650 |

- Solde relu par `get_balance` en fin de nuit : 3 175 crédits. Plafond que l'agent s'était
  fixé pour la nuit : 600.
- Solde relu après les images du combat : 2 843 crédits, pendant que la 3D du lot 1 dépensait.
- Le solde lu en fin de nuit dépasse de 50 crédits ce que donnent les dépenses de la nuit depuis
  3 600, sans même compter la peluche faite par OshOEz, dont le coût n'est pas connu. Cet écart n'est pas
  expliqué : relire le solde avant chaque lot.
- Les lots 1 et 2 du catalogue coûteraient 2 400 crédits, ou 2 760 avec 15 % de reprises.
  Ils tiennent dans le solde.

## 5. Ce qui reste à décider avec OshOEz

Aucune de ces questions ne bloque la 3D du lot 1 ni celle du combat, en cours. Une à la fois :

1. Comment dort l'abeille, et quelle inclinaison lui va en vol :
   [squelette](../../explorations/e6-squelette.md), section 10, questions 2 et 3.
2. Les noms sans marque et les vêtements peints sur le corps :
   [catalogue](../../explorations/e6-accessoires.md), section 7.
3. Contre qui on se bat : [document d'orientations](2026-12-26-hyperbzz-orientations-design.md),
   section 6.7.

## 6. Prochain pas

1. L'agent finit la 3D du lot 1, acceptée par OshOEz : en cours, la doudoune n° 12 d'abord et
   seule.
2. L'agent finit la 3D des 37 modèles du combat, acceptée par OshOEz : en cours.
3. L'agent montre les modèles 3D à OshOEz.

## 7. Journal des essais (2026-12-26)

### Premier essai : images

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

### Premier essai : modèles 3D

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

Non fait à la fin de ce premier essai : aucun rendu des modèles sous plusieurs angles, aucun
essai de `flatShading` ni de couleurs par face sur ces GLB, aucun essai sur téléphone, aucun
essai d'accessoire.

### L'abeille « peluche » d'OshOEz

OshOEz l'a faite lui-même dans l'application web, avec Meshy 7.5 et une texture PBR 4K.
Modèle texturé : tâche `1f777ef8-c584-4ad6-a8fc-f0958ac50306`. Coût non relevé.

- Mesure du GLB : 155 Mo, 3 944 210 triangles, 3 textures. Inutilisable tel quel dans un
  navigateur.
- Son avis : « pas assez parfaite ».
- Constat de l'agent : Meshy ne restitue ni la fourrure (la 3D donne une surface de plastique
  lisse) ni la transparence des ailes (elles sortent opaques). Les consignes suivantes
  excluent donc les deux.

### Round 2 : chercher une direction

Six images `nano-banana-pro`, 9 crédits pièce, 54 au total. Les avis sont ceux de l'agent.

| Repère | Idée | Tâche | Avis |
|---|---|---|---|
| v1 | Athlète | `01a2afdf-2f16-7775-aca7-afcc432c7713` | Trop bébé |
| v2 | Coureur | `01a2afdf-3495-75d5-b3fe-9f1f7cb4ce69` | Trop humain : casquette, short et baskets, que la consigne ne demandait pas |
| v3 | Chibi | `01a2afdf-3a17-77c5-b6d7-5fe7059e0492` | Mignon, mais bébé |
| v4 | Jouet de créateur (designer art toy), vinyle satiné | `01a2afdf-40e0-776e-900c-00593516e4cb` | Piste retenue (choix de l'agent) |
| v5 | Facettes | `01a2afdf-46a1-70ab-a80c-d1e8d3264014` | Moyen |
| v6 | Reprise de la peluche d'OshOEz | `01a2afdf-4bd2-726e-b821-d005f2cf0155` | Raté |

La collerette en touffes, demandée dans v1, v2, v3 et v6, est abandonnée (choix de l'agent).

Consigne v1 :

```text
Full-body character design of a sporty honeybee hero for a video game, 3D animated movie style, high quality render. Athletic compact build: rounded strong chest, short sturdy arms with simple mitten hands, strong short legs with rounded feet, head slightly larger than the torso. Big bright expressive eyes with highlights, confident friendly smile, two short antennae with ball tips, small rounded stinger. Bold clean warm-yellow and charcoal-black stripes, sculpted fluffy collar made of chunky smooth tufts. Smooth clean sculpted surfaces with a soft matte finish, no fur strands, no wings. Neutral A-pose, arms away from the body, legs apart. Front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne v2 :

```text
Full-body character design of a sporty honeybee runner for a video game, 3D animated movie style, high quality render. Lean agile build: slim tapered body, longer athletic legs with rounded feet, light arms with simple mitten hands, head a little larger than the chest. Sharp bright expressive eyes with highlights, cool relaxed smile, two short antennae with ball tips, small rounded stinger. Bold clean warm-yellow and charcoal-black stripes, small sculpted collar of chunky smooth tufts. Smooth clean sculpted surfaces with a soft matte finish, no fur strands, no wings. Neutral A-pose, arms away from the body, legs apart. Front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne v3 :

```text
Full-body character design of a cute energetic honeybee for a video game, 3D animated movie style, high quality render. Chibi proportions, two heads tall: big round head, small sturdy sporty body, huge sparkling eyes with highlights, small open happy smile, tiny mitten hands, stubby strong legs with rounded feet, two short antennae with ball tips, small rounded stinger. Adorable but cool and confident, not babyish, appealing to kids and adults alike. Bold clean warm-yellow and charcoal-black stripes, sculpted collar of chunky smooth tufts. Smooth clean sculpted surfaces with a soft matte finish, no fur strands, no wings. Neutral A-pose, arms away from the body, legs apart. Front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne v4 :

```text
Full-body character design of a stylish sporty honeybee as a collectible designer art toy, for a video game, high quality 3D render. Simplified graphic shapes: compact athletic body, short sturdy arms with mitten hands, strong short legs with rounded feet, large rounded head. Big glossy black oval eyes with a white highlight, tiny confident smile, two short antennae with ball tips, small rounded stinger. Bold graphic warm-yellow and charcoal-black stripes, streetwear attitude, cool and friendly. Satin matte vinyl surfaces with glossy eyes, perfectly smooth, no fur, no wings. Neutral A-pose, arms away from the body, legs apart. Front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne v5 :

```text
Full-body character design of a sporty honeybee hero for a video game, premium stylized low-poly art with crisp flat facets and clean planes, vivid colors, high quality render. Athletic compact build: strong rounded chest, short sturdy arms with simple mitten hands, strong short legs with rounded feet, head slightly larger than the torso. Big expressive eyes with highlights, confident friendly smile, two short antennae with ball tips, small stinger. Bold warm-yellow and charcoal-black stripes, angular collar of chunky facets. Cute, cool and stylish, not childish. No fur, no wings. Neutral A-pose, arms away from the body, legs apart. Front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne v6, à partir de l'image de la peluche :

```text
Redesign this bee character to be more athletic and sporty, cuter and more stylish, appealing to all kinds of players. Stronger compact body, slightly longer sturdy arms and legs with simple mitten hands and rounded feet, confident friendly smile and bright eager eyes, no frowning eyebrows. Replace the fur with smooth clean sculpted surfaces and a soft matte finish, keep a sculpted fluffy collar made of chunky smooth tufts. Remove the wings completely. Neutral A-pose with arms away from the body and legs apart, full body, front three-quarter view, centered, same plain light studio background, soft even lighting, no cast shadow.
```

### Round 3 : quatre finalistes

Quatre variantes tirées de l'image v4 par `image_to_image` (`nano-banana-pro`, 9 crédits
pièce, 36 au total). La silhouette est décrite en section 4.

| Repère | Variante | Tâche |
|---|---|---|
| A | Athlète, en pose A | `01a2afe0-6983-7096-846a-ff416f674dc5` |
| B | Grands yeux ambrés | `01a2afe0-73de-70eb-a6a0-63d2149652c8` |
| C | Aéro : tête en forme de casque profilé. Sortie en pose T, alors que la consigne demande une pose A | `01a2afe0-7bf5-7565-be03-50276819b71d` |
| D | Facettes | `01a2afe0-8413-71ac-a65c-8f34afaf64d6` |

Consigne A :

```text
Keep this exact designer art toy style, colors and face, and make the character more athletic and sporty: slightly smaller head, defined rounded shoulders, a tapered waist, a little longer and stronger legs, sturdy arms. Keep the black glove hands and black boots, the glossy black oval eyes, the tiny confident smile, the two antennae with ball tips and the small stinger. No clothes, no accessories, no wings, no fur. Change the pose to a neutral A-pose: arms lowered at 45 degrees away from the body, hands open as simple mittens, legs apart. Full body, front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne B :

```text
Keep this exact designer art toy style, body and colors, and make the face cuter and more expressive: larger shiny eyes with a warm amber iris, a dark pupil and two sparkle highlights, a small open happy smile, soft rounded cheeks. Friendly, confident and cool, appealing to kids and adults alike, not babyish. Keep the black glove hands and black boots, the two antennae with ball tips and the small stinger. No clothes, no accessories, no wings, no fur. Change the pose to a neutral A-pose: arms lowered at 45 degrees away from the body, hands open as simple mittens, legs apart. Full body, front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne C :

```text
Keep this designer art toy style and colors, and redesign the character as a fast aerodynamic flyer: a sleek streamlined head shaped like a rounded racing helmet, a compact teardrop body with bold stripes, a slim waist, light strong legs and arms, a pointed little stinger. Glossy black oval eyes, a determined happy grin, two short swept-back antennae with ball tips. Sporty, stylish and cute. Keep the black glove hands and black boots. No clothes, no accessories, no wings, no fur. Neutral A-pose: arms lowered at 45 degrees away from the body, hands open as simple mittens, legs apart. Full body, front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Consigne D :

```text
Keep this exact character design, proportions, colors and face, and render it as premium stylized low-poly art: the whole surface made of large crisp flat facets and clean planes, like a folded paper sculpture, with the same glossy black oval eyes and tiny confident smile. Keep the black glove hands and black boots, the two antennae with ball tips and the small stinger. No clothes, no accessories, no wings, no fur. Change the pose to a neutral A-pose: arms lowered at 45 degrees away from the body, hands as simple mittens, legs apart. Full body, front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

Passage en 3D par `image_to_3d`, 110 crédits. « T3 » désigne `meshy-smart-topology-latest`
(T3 Preview). Mesures faites sur les GLB bruts :

| Image | Géométrie + texture | Crédits | Tâche | Triangles | Poids du GLB | Part de la texture |
|---|---|---|---|---|---|---|
| A | T3, 4 000 quads + `meshy-n1` | 20 | `01a2afe1-7e4f-7166-beba-5f0dcf7fcf5a` | 7 944 | 4,7 Mo | 94 % (PNG) |
| A | `latest` (Meshy 7.5) + `meshy-7` | 30 | `01a2afe1-83d2-7396-b5c6-d11f2dd7037f` | 30 000 | 2,9 Mo | 67 % (JPEG) |
| B | T3, 4 000 quads + `meshy-n1` | 20 | `01a2afe1-866e-77cc-9e7c-be9f916d12c2` | 8 420 | 5,1 Mo | 94 % (PNG) |
| C | T3, 4 000 quads + `meshy-n1` | 20 | `01a2afe1-8dd2-7012-8d15-a4f371076d13` | 8 122 | 5,1 Mo | 94 % (PNG) |
| D | T3, 1 500 quads + `meshy-n1` | 20 | `01a2afe1-93bb-774e-8d62-10e1dfe71505` | 2 894 | 4,6 Mo | 97 % (PNG) |

- Les modèles 3D sont fidèles aux images (jugement de l'agent sur les vignettes).
- L'allègement se joue sur la texture. La géométrie seule pèse tout de même près de 0,3 Mo
  avant compression à 8 000 triangles, au-dessus des 150 Ko visés en section 2.

### Squelette

- `check_rigging` sur l'abeille A en T3 (1 crédit, tâche
  `01a2afe3-ac4d-7018-b125-126539770eb5`) : squelette possible, bipède, animable.
- `rig_model` (5 crédits, tâche `01a2afe3-d0a7-7637-aa99-942bcd8f9ef7`) : réussi, 28 os.
- `list_animations`, recherche « fly » : aucun vol, quatre actions de combat seulement.
- Ce squelette reste la propriété de Meshy (section 2, « Licence »).
- Comparé depuis au squelette maison sur l'abeille A : le maison se déforme mieux dans
  l'ensemble et se republie. Mesures et limites dans le
  [document du squelette](../../explorations/e6-squelette.md).

### Accessoires pilotes

C'est le lot 0 du [catalogue](../../explorations/e6-accessoires.md), avec la variante « jouet
lisse » de sa fiche de style. Les consignes envoyées sont celles du catalogue : la description
de l'objet (section 5), puis le bloc commun (section 2). Six images `nano-banana-3`, 4 crédits
pièce, 24 au total :

| Objet | Identifiant du catalogue | Tâche de l'image |
|---|---|---|
| Canotier | `straw-boater` | `01a2afe5-7190-77d2-b110-f74cb0769ae4` |
| Botte de pluie | `rain-boots` | `01a2afe5-78d0-77d4-9608-a29bd6931b34` |
| Ordinateur portable | `hivetop` | `01a2afe5-7f76-77f0-b92e-3d7b7d455d90` |
| Masque concombre | `cucumber-mask` | `01a2afe5-8624-7193-958f-16a61930d5b2` |
| Sac à dos | `hiking-backpack` | `01a2afe5-8be8-7292-9142-cfb06b6988b6` |
| Casque d'armure | `armor-hive-guard-helmet` | `01a2afe5-9275-7569-8640-49c0500e0f04` |

Passage en 3D, 110 crédits, texture `meshy-n1` partout :

| Objet | Géométrie, faces demandées | Crédits | Tâche | Triangles | Poids du GLB |
|---|---|---|---|---|---|
| Canotier | `meshy-t2.5`, 1 000 | 15 | `01a2afe8-786f-7086-9935-75a6f1ab427a` | 1 000 | 3,5 Mo |
| Botte de pluie | `meshy-t2.5`, 1 000 | 15 | `01a2afe8-7dd0-7107-a678-4df588bc417d` | 1 048 | 4,0 Mo |
| Masque concombre | `meshy-t2.5`, 1 000 | 15 | `01a2afe8-82d9-712e-8e09-5542bb63672f` | 1 044 | 4,1 Mo |
| Ordinateur portable | `meshy-t2.5`, 1 500 | 15 | `01a2afe8-8869-72ff-b493-092d3b45d5c3` | 1 434 | 3,9 Mo |
| Sac à dos | `meshy-t2.5`, 1 500 | 15 | `01a2afe8-a899-7291-a9b9-dd51ba452edd` | 1 568 | 4,8 Mo |
| Casque d'armure | `meshy-t2.5`, 1 500 | 15 | `01a2afe8-ae10-7747-a815-9b5d491b7532` | 1 574 | 2,6 Mo |
| Sac à dos, comparaison | T3, 750 quads | 20 | `01a2afe8-b503-76d8-ae00-acd0b43c8ab5` | 2 049 | 4,5 Mo |

- **La chaîne est validée** (jugement de l'agent) : fiche de style et description → image →
  3D, sur 6 objets sur 6 sans reprise. Le catalogue prévoyait 15 % de reprises. Les six
  objets sont cohérents entre eux. OshOEz ne les a pas encore vus.
- `meshy-t2.5` respecte le nombre de faces demandé à 5 % près. Le T3 à 750 quads le dépasse :
  2 049 triangles au lieu d'environ 1 500.
- Les deux sacs à dos sont équivalents sur leur vignette : `meshy-t2.5`, à 15 crédits, suffit
  pour les accessoires (choix de l'agent).
- Défauts vus : le masque a un nez et une bouche modelés, à accepter ou à reprendre ; les
  touches du clavier sont dans la texture ; le doré du casque sort en beige mat. `meshy-n1`
  ne donne qu'une couleur de base : le métal se règle par le code (`metalness`, `roughness`
  et environment map). Le GLB n'ayant qu'un matériau, il faudra y séparer le doré du brun.
- L'accroche à une ancre, la botte en miroir et le sac sous les ailes ont été essayés ensuite
  dans l'atelier : voir « Allègement et atelier ».

### Adversaire pilote : le frelon asiatique

Pour le mode combat (section 6.7 du document d'orientations). Lancé en avance sur le lot 2 du
catalogue (choix de l'agent). L'image part de l'abeille A, pour garder la même famille
visuelle.

| Étape | Réglage | Crédits | Tâche | Résultat |
|---|---|---|---|---|
| Image | `image_to_image`, `nano-banana-pro` | 9 | `01a2afea-6d13-7711-9e53-5b191e4a2fb0` | Corps brun, bande orangée, face orange, pattes jaunes, mandibules |
| 3D | T3, 4 000 quads + `meshy-n1`, pose A | 20 | `01a2afea-eeef-76d8-a46c-9c1713efd719` | 8 238 triangles, 5,1 Mo |

Consigne :

```text
Use this picture only as the style reference: the same designer art toy look, same smooth satin vinyl material, same proportions family and same studio setup. Make a new character, the rival of this bee: an Asian hornet. Taller and leaner than the bee, a narrow wasp waist, a longer pointed abdomen, dark chocolate brown body with one wide orange-yellow band near the tip of the abdomen, an orange face, yellow lower legs, big angular dark red-brown eyes with a stern frowning brow shape, two strong curved mandibles, two long bent antennae without ball tips, a clearly visible stinger. Menacing but still a cute stylized toy for all ages, not scary, no blood, no teeth. No clothes, no accessories, no wings, no fur. Neutral A-pose: arms lowered at 45 degrees away from the body, hands open as simple mittens, legs apart. Full body, front three-quarter view, centered, plain light grey studio background, soft even lighting, no cast shadow.
```

- Il se lit comme un rival de l'abeille (jugement de l'agent).
- À surveiller à l'allègement : les doigts fins et les membres minces.
- Il est debout, comme l'abeille ; le catalogue décrivait un frelon éclaireur aux pattes
  repliées et soudées au corps. Le catalogue est accordé depuis sur ce modèle debout.

### Allègement et atelier

La chaîne d'allègement et la page qui montre les modèles sont dans
[`explorations/e6-atelier/`](../../../explorations/e6-atelier/README.md) ; la page est aussi en
ligne, visible d'OshOEz seul : https://claude.ai/artifact/N9s6hmQsnb3HbYgFjYCmHW.

19 modèles allégés. Tous gardent leurs triangles, sauf les deux qui dépassaient 10 000 : la
peluche d'OshOEz et l'athlète en Meshy 7.5, ramenés à 8 000.

| Modèle | Brut | Allégé, avec texture |
|---|---|---|
| Abeille A, athlète, T3 | 4 739 Ko | 212 Ko, texture de 1024 px |
| Accessoires pilotes, les sept modèles | 2,6 à 4,8 Mo | 35 à 74 Ko, texture de 512 px |
| Frelon | 5 089 Ko | 213 Ko, texture de 1024 px |
| Peluche d'OshOEz | 155 Mo, 3 944 210 triangles | 614 Ko, 7 998 triangles |

- **La couleur par face n'aide pas l'abeille.** À partir d'environ 3 000 triangles, elle ne fait
  plus gagner de poids sur un modèle à une seule texture ; à 8 000, elle abîme les rayures et
  les yeux.
- **`flatShading` ne change presque rien sur l'athlète** : ses triangles sont trop petits pour
  se voir ([essai d'assemblage](../../explorations/assemblage-valensole.md)).
- meshopt et KTX2 ne sont pas livrés : leur décodeur demande WebAssembly, que l'hébergeur de la
  page n'autorise peut-être pas.
- Les marqueurs d'IA de Meshy (XMP) sont conservés dans chaque GLB livré.
- Les sept accessoires sont réglés sur les cinq modèles 3D des finalistes, dans
  [`ancres.json`](../../../explorations/e6-atelier/site/modeles/ancres.json).
- À prévoir pour le jeu : masquer les pieds sous les bottes ; le casque avale les tiges des
  antennes ; les ailes traversent un peu le casque et le sac.

Les finalistes vues de dos, l'angle le plus fréquent en vol (jugement de l'agent sur la planche
comparative) :

| Repère | Ce qu'on voit |
|---|---|
| A, athlète | Propre. De face, le reflet de l'œil gauche est gris |
| B, yeux ambrés | Rectangle brun derrière la tête, dard en queue de poisson |
| C, aéro | Bras en T, double dard |
| D, facettes | Abdomen noir détaché du corps, bras en T |

### Lot 1 : images

Les 20 objets de départ choisis par OshOEz (section 4). 26 images `nano-banana-3`, 4 crédits
pièce, 104 au total : 20 retenues et 6 écartées, puis reprises. Les 20 retenues sont
rangées en trois planches numérotées, montrées à OshOEz. Les verdicts sont ceux de l'agent.

| N° | Objet | Identifiant du catalogue | Planche | Tâche de l'image retenue | Reprise |
|---|---|---|---|---|---|
| 1 | Casquette à visière | `ball-cap` | 1 | `01a2b142-810a-73c7-93ac-9b2d9fe0f66f` | Non |
| 2 | Bob | `bucket-hat` | 1 | `01a2b142-8922-77b4-9e09-ed0db13c405c` | Non |
| 3 | Bonnet à pompon | `pompom-beanie` | 1 | `01a2b143-bf61-74a7-b8a0-64ab06b1f52d` | Oui |
| 4 | Couronne de miel | `honey-crown` | 1 | `01a2b147-4397-7423-a84d-0923b1e24472` | Oui |
| 5 | Casque de scooter rétro | `retro-scooter-helmet` | 1 | `01a2b142-9f92-771c-b0ff-4594022208c7` | Non |
| 6 | Casque de vélo | `bike-helmet` | 1 | `01a2b143-c769-7671-9e57-7bbaf1e01971` | Non |
| 7 | Béret | `beret` | 1 | `01a2b144-abbc-7748-ab28-a594b88a4dc9` | Non |
| 8 | Bonnet de nuit | `nightcap` | 1 | `01a2b145-0d95-7583-9f9d-e93543885a29` | Non |
| 9 | Casque audio | `headphones` | 1 | `01a2b146-7e52-7121-8780-ec1e62e029ec` | Oui |
| 10 | Lunettes d'aviateur | `flight-goggles` | 2 | `01a2b143-ce7d-74ce-8cf5-1b8b41e7cc1e` | Non |
| 11 | Écharpe en grosse maille | `knit-scarf` | 2 | `01a2b143-e24c-7788-a7a5-935ef32109d0` | Non |
| 12 | Doudoune sans manches | `puffer-vest` | 2 | `01a2b144-95b4-7177-b0ac-655d623c8c09` | Non |
| 13 | Jetpack à deux réacteurs | `twin-jetpack` | 2 | `01a2b146-78a4-72e2-bc66-e7a9e682714b` | Oui |
| 14 | Pot de miel | `honey-pot` | 2 | `01a2b143-f0fd-7511-9b2c-fcea0ba2c896` | Non |
| 15 | Manette de jeu | `gamepad` | 2 | `01a2b146-6f9f-719d-b6af-4437048b2054` | Oui |
| 16 | Baguette de pain | `baguette` | 2 | `01a2b146-875f-7537-9b91-1b57e5ddafce` | Oui |
| 17 | Baskets montantes | `high-tops` | 3 | `01a2b144-89e0-710c-9238-cb12f238cf11` | Non |
| 18 | Chaussures de course | `running-shoes` | 3 | `01a2b144-9025-72b3-a9d4-b242f0993382` | Non |
| 19 | Skateboard | `skateboard` | 3 | `01a2b144-9f3c-7586-9d48-8c3e1b9d59fd` | Non |
| 20 | Planche de surf | `surfboard` | 3 | `01a2b144-a66c-7611-9e52-955a3203b4b9` | Non |

Les six reprises, toutes bonnes au deuxième essai :

| N° | Tâche écartée | Défaut du premier essai | Ce que la consigne a changé |
|---|---|---|---|
| 3 | `01a2b142-90e3-7359-b211-9fb84c9c194c` | Dôme crème rendu à demi transparent par le détourage | Dôme rouge corail, revers et pompon jaune miel |
| 4 | `01a2b142-9a10-7422-a813-8e9d39e7c6ad` | Doré métallique, malgré « not metallic » | « flat solid color, no metal, no gold, no shine », gouttes opaques |
| 9 | `01a2b143-d58f-759a-b6fd-ab61ba1ae0f5` | Arceau repris pour être plus large et plus épais, sans charnière | « no hinges, no sliders, no narrow parts », même épaisseur partout |
| 13 | `01a2b143-ea7e-7544-89cc-296bd594ff17` | Ressemblait à des jumelles | Deux fusées avec nez, aileron et tuyère évasée, sans bouton central |
| 15 | `01a2b143-fe44-74bc-bba8-8450951840c1` | Ressemblait trop à une manette connue | Corps hexagonal inventé, un seul stick, deux boutons |
| 16 | `01a2b144-b194-754b-97b9-854b92545587` | Trop courte et trop réaliste | « about four times longer than wide », croûte lisse, sans texture de pain |

Ce que ce lot apprend :

- **Éviter le grand aplat crème.** Les images reviennent détourées, et le détourage a rendu le
  dôme crème du bonnet à demi transparent, sans doute parce qu'il est proche du fond gris clair.
  Ce n'est pas systématique : le casque de scooter, crème lui aussi, est sorti intact.
- Un objet à la forme allongée ne prend pas le « stubby proportions: short, wide and thick » du
  bloc commun : pour la baguette, il est remplacé par « exaggerated chunky proportions ».
- Une chaussure est générée seule ; l'autre se fait en miroir par le code.
- Six reprises pour 20 objets, soit 30 %, contre 15 % supposés dans le catalogue.
  Une image reprise ne coûte que 4 crédits.

OshOEz a dit oui à la 3D des 20 objets le 2026-12-26. Elle est en cours, avec un plafond de 345
crédits. Conseils pour la mener (choix de l'agent) :

1. essayer la doudoune n° 12 en premier et seule : c'est l'objet le plus risqué, un vêtement
   creux à ajuster autour du torse et des ailes ;
2. demander 1 500 faces pour l'écharpe n° 11 (beaucoup de côtes) et le skateboard n° 19
   (essieux et vides entre les roues) ;
3. surveiller la largeur du casque audio n° 9 sur la tête, le pont et les attaches un peu fins
   des lunettes n° 10, et la coulure un peu translucide du pot de miel n° 14.

Solde lu à la fin de ce lot : 2 926 crédits. L'agent des images du combat dépensait encore à ce
moment-là ; le solde relu après lui est dans « Combat : images ».

Les 20 consignes retenues sont dans
[`consignes-lot1.json`](../../../explorations/e6-atelier/consignes-lot1.json) (choix de l'agent).
Les images, les planches et le journal complet, consignes écartées comprises, sont dans
`explorations/e6-atelier/bruts/lot1/`, hors du dépôt.

### Combat : images

Les 38 modèles du mode combat (section 4), numérotés de C1 à C38, sur huit planches montrées à
OshOEz, qui a dit oui à leur 3D (voir « Combat : 3D lancée »). Les verdicts sont ceux de l'agent.

| N° | Contenu |
|---|---|
| C1 à C6 | Armure Garde de la Ruche : casque, plastron, épaulière, gantelet, botte, réacteurs |
| C7 à C12 | Armure Plein Vent, mêmes pièces dans le même ordre |
| C13 à C18 | Armure Lavande de Nuit |
| C19 à C24 | Armure Scarabée |
| C25 à C30 | Armure Bricolo |
| C31 | Lance-dards |
| C32 à C34 | Frelons éclaireur, cuirassé, artilleur |
| C35 à C38 | Reine des frelons : corps, masque, plaque, dard-canon |

- Deux modèles existaient déjà, en image et en 3D : les pilotes C1 (casque) et C32 (frelon).
- 47 images générées, 213 crédits : 36 premiers essais et 11 reprises. Les objets sont en
  `nano-banana-3` (4 crédits) ; les personnages en `nano-banana-pro` (9 crédits), à partir de
  l'image de l'abeille A.
- Une des reprises est le « C1 bis » : le casque Garde de la Ruche refait en jaune franc, avec
  deux trous d'antennes. Il remplace le C1 pilote ; ce n'est pas un 39e modèle.
- Solde lu à la fin : 2 843 crédits, pendant que la 3D du lot 1 dépensait déjà.

Les dix essais écartés :

| N° | Modèle | Tâche écartée | Défaut |
|---|---|---|---|
| C2 | Plastron, Garde de la Ruche | `01a2b143-476e-777c-8e63-fb19724ba5b7` | Alvéoles effacées par le détourage |
| C8 | Plastron, Plein Vent | `01a2b146-5008-7119-bbc2-391f763794c4` | Panneaux effacés par le détourage |
| C9 | Épaulière, Plein Vent | `01a2b146-56eb-737b-a602-77d30402345c` | Panneaux effacés par le détourage |
| C10 | Gantelet, Plein Vent | `01a2b146-5cfc-72aa-9bc2-4515154494d9` | Aileron en fil, doigts séparés |
| C16 | Gantelet, Lavande de Nuit | `01a2b146-f054-739d-92bf-b7e65ec342be` | Violet rouge, doigts segmentés |
| C25 | Casque, Bricolo | `01a2b149-6d9d-730f-b505-3609e1edb3cc` | Arrière effacé, coque réduite à une arche |
| C28 | Gantelet, Bricolo | `01a2b149-8090-73d3-9392-d11dd308abf3` | Trop réaliste, trop de petits détails |
| C35 | Reine des frelons, corps | `01a2b144-bfe4-76a8-92a6-b39cc2093307` | Culturiste, tête minuscule, ne se lit pas comme une reine |
| C35 | Reine des frelons, corps | `01a2b145-d873-72d8-aa07-857808bc07e5` | Abdomen en chenille sur le côté, lignes de maillot de bain |
| C36 | Reine des frelons, masque | `01a2b145-e78f-75f8-a3ce-e4d8f28ef1df` | Visage humain de super-héros, sangle |

Constats faits avant la 3D :

- **C25, le casque passoire, est refait et retenu**, avec deux réserves : un troisième grand trou
  se devine à l'arrière droit, et les petits trous de passoire ne seront sans doute que de la
  texture en 3D.
- **L'armure Bricolo est plus réaliste que les autres** : métal brossé et bois veiné, au lieu du
  vinyle satiné des quatre autres jeux (jugement de l'agent). OshOEz la garde ainsi.
- **Les cinq plastrons sont dessinés fermés dans le dos**, alors que la consigne les demandait
  ouverts. Il faudra les ouvrir pour les ailes.
- **Meshy efface le fond et mange parfois les aplats clairs ou sombres.** C'est corrigé en local
  dans `images/propres/`, avec des zones repeintes à plat sur C8, C11, C12, C20 et C35. Ce sont
  ces images propres qu'il faut envoyer en 3D.
- À surveiller : les trous d'antennes mal alignés du casque C13, la poignée fine des réacteurs
  C30, l'équilibre du frelon artilleur C34, dont l'abdomen est énorme et déporté.

Coût de la 3D, en estimation (choix de l'agent) : 570 crédits avant reprises.

| Modèles | Crédits pièce | Total |
|---|---|---|
| 34 objets : 30 pièces d'armure (C1 bis à la place de C1), C31, C36, C37, C38 | 15 | 510 |
| 3 personnages : C33, C34, C35 | 20 | 60 |

Les 38 consignes retenues sont dans
[`consignes-combat.json`](../../../explorations/e6-atelier/consignes-combat.json) (choix de
l'agent). Les images, les planches et le journal complet sont dans
`explorations/e6-atelier/bruts/combat/`, hors du dépôt.

### Combat : 3D lancée

OshOEz a dit oui le 2026-12-26 aux 37 modèles : en cours, 570 crédits attendus, plafond de 650.
Les réglages sont des choix de l'agent :

- 34 objets à 15 crédits, `meshy-t2.5` et `meshy-n1` ; 1 500 faces pour les plastrons, les réacteurs
  et le masque C36 ;
- 3 personnages à 20 crédits (C33, C34, C35), `meshy-smart-topology-latest` et `meshy-n1`.

### Où sont les fichiers

Les GLB et les images bruts sont téléchargés dans `explorations/e6-atelier/bruts/` et
`explorations/e6-squelette/bruts/`, exclus du dépôt et jamais commités. Préfixes :
`abeille-r3*` (finalistes), `acc-*` (accessoires), `adv-*` (adversaires). Ils restent aussi
dans le compte Meshy, sous les identifiants de tâche ci-dessus. Les GLB allégés sont dans
`explorations/e6-atelier/site/modeles/` ; ceux-là entrent dans le dépôt (section 4).

Aucun de ces modèles n'a été essayé sur téléphone.
