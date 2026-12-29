# Exploration E6 — l'abeille et ses accessoires avec Meshy

Date : 2026-12-26. Statut : en cours. Le premier essai (4 images, 5 modèles) a été rejeté par
OshOEz. Le 2026-12-26 au matin, il a choisi l'abeille, son style et son squelette, et lancé les
accessoires de départ et les modèles du combat (section 4). Leurs 57 modèles 3D sont faits
et il les a validés l'après-midi. Deux armures s'y ajoutent : « Méca », un robot entier en 3D,
et « Exo », une armure volante, elle aussi en corps entier. OshOEz a validé les deux à 1,5 fois la
taille de l'abeille, puis le rendu métallique des armures. Ce qui reste à décider est en section 5.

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
| 5 | La série complète : abeille choisie et accessoires de départ | Tout est téléchargé et rangé | Images et 3D faites pour le lot 1 du [catalogue](../../explorations/e6-accessoires.md) et pour le combat (section 7), validées par OshOEz. Les 63 autres accessoires ne sont pas lancés |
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
| 3D du lot 1 et du combat | Validées ; les cinq armures sont gardées (OshOEz, 2026-12-26 après-midi). Les sept modèles « moyens » du combat ne sont donc pas repris | |
| Baguette | Pose 3, « brandie », à sa grosseur d'origine (OshOEz, 2026-12-26 après-midi) | La baguette amincie, qu'il a refusée |
| Sixième armure | Une armure entièrement « méca », en plus des cinq. OshOEz a choisi le concept A, « Méca anguleux », puis sa version A1, plus agressive, et demandé un robot agrandi pour qu'il reste élancé : 1,5 fois l'abeille (2026-12-26 après-midi). Lecture de l'agent (choix de l'agent) : un robot entier, qui remplace l'abeille quand elle l'enfile, et non six pièces. Règle : un design original dans le genre du robot, sans reprendre le dessin, les couleurs ni le nom d'une œuvre existante. Le nom « Méca » et l'identifiant `mecha` sont des choix de l'agent | Le concept B, une combinaison lisse à lignes lumineuses ; la version A2, à rayures ; les six pièces grises C39 à C44, abandonnées ; les tailles 1,3 et 1,8 |
| Septième armure | « Exo », une armure volante à propulseurs, bleu nuit et or miel. OshOEz a choisi le concept E1 et validé les images des six pièces, puis a jugé leur 3D trop ronde. Il a alors choisi le concept F1 : un corps entier, validé à 1,5 fois l'abeille, comme le Méca (2026-12-26 après-midi). Les six pièces restent au dépôt. Même règle : un design original. Le nom « Exo » et l'identifiant `exo` sont des choix de l'agent | Le concept E2, plus doux, turquoise ; l'Exo en six pièces, trop ronde ; le concept F2, plus élancé encore |
| Armures en pièces | Les six sont resserrées au cran « Athlétique », et l'abeille maigrit dessous (OshOEz, 2026-12-26 après-midi). Réglées pour `abeille-r3a-athlete-t3` seulement (choix de l'agent) | |
| Rendu métallique | Oui, pour les six armures en pièces, le Méca et l'Exo (OshOEz, 2026-12-26). Technique (choix de l'agent) : palette lookup sur la couleur peinte, et clearcoat, sans texture de plus | |
| Pack d'accessoires | Un pack aux couleurs de Nobori Partners, décidé par OshOEz (2026-12-26 après-midi) : casquette et pull noirs, sigle seul, dans le dépôt public. Plus tard, il sera réservé aux abeilles des membres de cette entreprise et se débloquera par un sceau à usage unique, choisi par OshOEz ([règles](2026-12-26-hyperbzz-regles-design.md), section 9.5) : rien n'est construit. Le sigle est une marque, hors CC BY 4.0 ([détail](../../../explorations/MODELES.md)) | Garder le pack hors du dépôt |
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
| Lot 1 : 20 modèles 3D | 300 |
| Combat : 37 modèles 3D et 1 reprise | 590 |
| Pack aux couleurs de Nobori Partners : 2 images et 2 modèles 3D | 38 |
| **Total du matin** | **1 245** |
| Armure Méca, l'après-midi : 4 images de concept | 36 |
| Armure Méca : concept retouché et six pièces, 2 images à 9 et 10 à 4 | 58 |
| Armure Méca : versions A1 et A2, 2 images | 18 |
| Armure Méca : A1 bras écartés, 1 image, et le robot en 3D | 29 |
| Armure Exo : concepts, 3 images | 27 |
| Armure Exo : six pièces, 10 images | 40 |
| Armure Exo : six pièces en 3D | 90 |
| Exo en corps entier : concepts F1 et F2, 2 images | 18 |
| Exo en corps entier : F1 en 3D | 20 |
| **Total de l'après-midi** | **336** |
| Collection, pilote, le 2026-12-29 : 9 images et 6 modèles 3D | 126 |
| Collection, les 32 autres, le 2026-12-29 : 40 images et 32 modèles 3D | 640 |

- Solde relu par `get_balance` en fin de nuit : 3 175 crédits. Plafond que l'agent s'était
  fixé pour la nuit : 600.
- **Solde lu après les deux lots de 3D : 1 930 crédits.** Il tombe juste : 3 175 moins les 1 245
  du matin, pack compris.
- **Dernier solde lu, après l'Exo en corps entier : 1 594 crédits.** Il tombe juste : 1 930 moins les
  336 de l'après-midi.
- **Meshy est rebranché, et le compte rechargé par OshOEz (2026-12-29).** Solde lu avant le pilote de la
  collection : 1 674 crédits ; après : 1 274. Le pilote en a dépensé 126 ; le reste vient sans doute de
  l'agent des villages, sur le même compte. **Solde lu après les 32 autres : 634 crédits.** La collection a
  coûté 766 crédits, pour un plafond de 855.
- Le solde lu en fin de nuit dépasse de 50 crédits ce que donnent les dépenses de la nuit depuis
  3 600, sans même compter la peluche faite par OshOEz, dont le coût n'est pas connu. Cet écart n'est pas
  expliqué : relire le solde avant chaque lot.
- Il reste du catalogue les 63 accessoires du lot 2, pas lancés : 1 260 crédits, ou 1 449 avec
  15 % de reprises. Ils tiennent dans le solde.
- Ces 63 accessoires sont maintenant promis : OshOEz a décidé d'annoncer les 200 à l'ouverture du jeu.
  Il en reste 175 à fabriquer, 63 par Meshy et 112 par le code.

## 5. Ce qui reste à décider avec OshOEz

Une à la fois :

1. Comment dort l'abeille, et quelle inclinaison lui va en vol :
   [squelette](../../explorations/e6-squelette.md), section 10, questions 2 et 3.
2. Les noms sans marque et les vêtements peints sur le corps :
   [catalogue](../../explorations/e6-accessoires.md), section 7.

Deux points de cette liste ont reçu leur réponse le 2026-12-26, dans les [règles du jeu](2026-12-26-hyperbzz-regles-design.md) :
les adversaires se rencontrent sur le chemin (section 8), et un sceau à usage unique débloque le pack
(section 9.5).

## 6. Prochain pas

1. L'agent corrige l'arrière du casque de l'Exo, resté acier (section 7).
2. L'agent essaie les accessoires et une armure en pièces sur l'abeille en mouvement, puis sur téléphone.
3. Une fois Meshy rebranché : les images des 63 accessoires du lot 2, montrées à OshOEz avant leur 3D.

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
ligne, visible d'OshOEz seul : https://claude.ai/artifact/UQXFvTdawU2282dZRcPV1Y.

19 modèles allégés à ce stade ; les 57 du lot 1 et du combat ont suivi. Tous gardent leurs triangles, sauf les deux qui dépassaient 10 000 : la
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

La 3D a suivi : voir « Lot 1 : 3D ». Conseils écrits avant de la lancer (choix de l'agent) :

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
OshOEz, qui a dit oui à leur 3D (voir « Combat : 3D »). Les verdicts sont ceux de l'agent.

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

### Lot 1 : 3D

OshOEz a dit oui à la 3D des 20 objets le 2026-12-26. 20 modèles, aucune reprise, 300 crédits
(15 pièce), pour un plafond de 345. Géométrie `meshy-t2.5` à 1 000 faces, 1 500 pour l'écharpe et
le skateboard ; texture `meshy-n1`. Les réglages, les poses et les verdicts sont des choix de
l'agent : 18 bons, 2 moyens. OshOEz les a validés le 2026-12-26 après-midi.

| N° | Modèle | Tâche 3D | Triangles | Poids allégé | Verdict | Remarque |
|---|---|---|---|---|---|---|
| 1 | Casquette à visière | `01a2b151-f905-75b9-9ebf-4e8adfdd686a` | 1 046 | 40 Ko | Bon | Rien à signaler sur la forme ; antennes avalées |
| 2 | Bob | `01a2b151-ff1f-73fd-b23b-19753611320b` | 1 041 | 40 Ko | Bon | Rien à signaler sur la forme ; antennes avalées |
| 3 | Bonnet à pompon | `01a2b152-0425-76dc-908d-9ed005e6b4ca` | 1 020 | 32 Ko | Bon | Les boules d'antennes dépassent du dôme |
| 4 | Couronne de miel | `01a2b152-0a34-709c-a1d8-ba6a24ae7dca` | 1 029 | 47 Ko | Bon | Les boules d'antennes se confondent avec les pointes, même jaune |
| 5 | Casque de scooter rétro | `01a2b152-0f7c-72ad-b2ea-a4d9b667f661` | 1 018 | 39 Ko | Bon | Creux, le visage reste dégagé ; tiges d'antennes avalées, ailes en contact avec l'arrière |
| 6 | Casque de vélo | `01a2b153-afea-71bf-a53d-8042746880b9` | 1 048 | 48 Ko | Bon | Tiges d'antennes avalées |
| 7 | Béret | `01a2b153-b570-76f1-818a-a11078fc93a1` | 1 048 | 36 Ko | Bon | Une antenne disparaît, l'autre dépasse à moitié |
| 8 | Bonnet de nuit | `01a2b153-ba89-7714-adc1-f60e354a4190` | 1 038 | 42 Ko | Bon | Les boules d'antennes dépassent et se confondent avec le pompon |
| 9 | Casque audio | `01a2b153-bff8-740d-aaf8-34840c160499` | 1 046 | 43 Ko | Bon | Largeur juste ; l'arceau passe au-dessus de la tête et touche les antennes |
| 10 | Lunettes d'aviateur | `01a2b153-c4f8-76fa-9106-63ffc98db0a5` | 1 048 | 45 Ko | Bon | Pont et attaches intacts ; la sangle s'arrête sur les côtés, rien derrière la tête |
| 11 | Écharpe en grosse maille | `01a2b156-660f-76b5-aa12-1dcaadfd9ad4` | 1 574 | 46 Ko | Moyen | Le pan part vers l'avant au lieu de tomber : visible de profil, atténué par la pose |
| 12 | Doudoune sans manches | `01a2b14f-6a54-748b-b757-cf9da21cbde3` | 1 060 | 41 Ko | Bon | Creuse, sans trou ; étirée de 30 % en profondeur ; l'abdomen et les ailes traversent le dos |
| 13 | Jetpack à deux réacteurs | `01a2b156-6c1d-75c3-934d-65b068897060` | 1 044 | 43 Ko | Bon | Les ailes traversent la plaque ; plaque presque noire de dos |
| 14 | Pot de miel | `01a2b156-7119-707d-810f-25f42510cc7e` | 1 030 | 41 Ko | Bon | Coulure opaque ; posé contre la main, pas tenu |
| 15 | Manette de jeu | `01a2b156-75d6-774d-bb95-c317515dcb67` | 993 | 38 Ko | Bon | Posée devant la main, pas tenue |
| 16 | Baguette de pain | `01a2b156-7bc3-741b-9843-a158beca9be1` | 1 040 | 36 Ko | Bon | Les doigts traversent le pain, ce qui se lit comme une prise |
| 17 | Baskets montantes | `01a2b159-b851-7123-8ff1-3fcbd82d1902` | 978 | 41 Ko | Moyen | La jambe traverse la languette ; élargie de 25 % |
| 18 | Chaussures de course | `01a2b159-bd99-7046-a101-aba07168c80a` | 1 049 | 46 Ko | Bon | Couvre le pied une fois élargie de 50 % |
| 19 | Skateboard | `01a2b159-c39b-758b-8970-91edc4365663` | 1 530 | 52 Ko | Bon | Roues et essieux nets |
| 20 | Planche de surf | `01a2b159-c87e-7026-b000-90430953dd23` | 1 046 | 36 Ko | Bon | Deux ailerons latéraux au lieu d'un seul |

- **La doudoune n° 12, l'objet le plus risqué, est creuse et sans trou.** Il a fallu l'étirer de
  30 % en profondeur.
- L'écharpe n° 11 et les baskets n° 17 sont les deux « moyens ».
- La baguette n° 16 était plaquée debout contre le bras. OshOEz a demandé de mieux la régler. Il a
  refusé un premier réglage, qui l'amincissait de 45 %, puis choisi la pose 3, « brandie » : elle a sa
  grosseur d'origine. La remarque du tableau décrit l'ancienne pose.
- Le pot de miel n° 14 et la manette n° 15 restent posés contre la main, pas tenus. OshOEz n'a pas
  demandé de les reprendre.
- Le skateboard n° 19 et le surf n° 20 sont posés en travers sous les pieds (choix de l'agent).

### Combat : 3D

OshOEz a dit oui le 2026-12-26 aux 37 modèles. Une seule reprise, le frelon artilleur C34 : 590
crédits, pour un plafond de 650. Les réglages, les poses et les verdicts sont des choix de
l'agent : 30 bons, 7 moyens. OshOEz les a validés le 2026-12-26 après-midi et garde les cinq armures.

- 34 objets à 15 crédits, `meshy-t2.5` et `meshy-n1` ; 1 000 faces, 1 500 pour les plastrons, les
  réacteurs et le masque C36.
- 3 personnages à 20 crédits l'essai (C33, C34, C35), `meshy-smart-topology-latest` à 4 000 quads
  et `meshy-n1`.

| N° | Modèle | Tâche 3D | Triangles | Poids allégé | Verdict | Remarque |
|---|---|---|---|---|---|---|
| C1 bis | Casque, Garde de la Ruche | `01a2b159-8c57-72f4-b213-2789a9efa06a` | 1 060 | 45 Ko | Moyen | Deux trous par côté au lieu d'un ; les antennes traversent la coque à côté des trous |
| C2 | Plastron, Garde de la Ruche | `01a2b157-8764-7138-9565-996078914e75` | 1 586 | 67 Ko | Bon | Creux, col et emmanchures ouverts ; dos fermé, les ailes le traversent |
| C3 | Épaulière, Garde de la Ruche | `01a2b159-9120-72fa-b0b1-6813cecb8342` | 1 048 | 39 Ko | Bon | — |
| C4 | Gantelet, Garde de la Ruche | `01a2b159-9685-7723-9e80-8f48664f14ca` | 1 048 | 53 Ko | Bon | — |
| C5 | Botte, Garde de la Ruche | `01a2b159-9c37-7486-a1c0-934478390c84` | 1 048 | 49 Ko | Bon | — |
| C6 | Réacteurs, Garde de la Ruche | `01a2b159-a118-73dd-939c-07d494185a68` | 1 574 | 62 Ko | Bon | — |
| C7 | Casque, Plein Vent | `01a2b15a-8b4f-7600-9f9a-f9afb02d1196` | 1 048 | 52 Ko | Bon | — |
| C8 | Plastron, Plein Vent | `01a2b15a-90bd-7562-af57-baf0cd285d20` | 1 590 | 70 Ko | Moyen | La prise d'air est un trou qui laisse voir l'abeille ; ailettes des côtés bosselées |
| C9 | Épaulière, Plein Vent | `01a2b15a-95fd-7657-a014-8420760f68ae` | 1 048 | 37 Ko | Bon | Face intérieure fermée |
| C10 | Gantelet, Plein Vent | `01a2b15a-9b62-7013-a04a-aaff194ef003` | 1 048 | 50 Ko | Moyen | Traînées bleues au dos du poignet ; dessiné en main droite, retourné par miroir |
| C11 | Botte, Plein Vent | `01a2b15a-9fcb-7586-8cac-afd6c0828cdb` | 1 048 | 49 Ko | Bon | La jambe dépasse un peu à l'intérieur |
| C12 | Réacteurs, Plein Vent | `01a2b15b-8001-7670-9a0c-ecd442e4278d` | 1 510 | 69 Ko | Bon | — |
| C13 | Casque, Lavande de Nuit | `01a2b15b-84f1-72fa-b983-9e14289eb784` | 1 060 | 48 Ko | Moyen | Trois trous mal alignés, le crâne se voit au travers |
| C14 | Plastron, Lavande de Nuit | `01a2b15b-8a15-7261-86f8-2aed3397210a` | 1 586 | 50 Ko | Bon | — |
| C15 | Épaulière, Lavande de Nuit | `01a2b15b-8ee9-77a3-81a7-34ea81cb1a75` | 1 044 | 37 Ko | Moyen | Violet magenta, différent du bleu violet des gantelets |
| C16 | Gantelet, Lavande de Nuit | `01a2b15b-93b1-7060-b420-a1616bfe5fde` | 1 048 | 51 Ko | Bon | Dessiné en main droite, retourné par miroir ; le poing dépasse un peu |
| C17 | Botte, Lavande de Nuit | `01a2b15c-5bdf-77fc-a6e8-e43186059124` | 1 048 | 56 Ko | Bon | La jambe dépasse un peu devant |
| C18 | Réacteurs, Lavande de Nuit | `01a2b15c-60b2-7028-8066-47a25dc549f8` | 1 556 | 69 Ko | Bon | — |
| C19 | Casque, Scarabée | `01a2b15c-65a4-7390-b2db-e88ce3c945f0` | 1 056 | 37 Ko | Bon | — |
| C20 | Plastron, Scarabée | `01a2b15c-6aa0-74cb-a515-8cf02c4f2d09` | 1 586 | 52 Ko | Bon | — |
| C21 | Épaulière, Scarabée | `01a2b15c-6f78-774d-922b-c8361393faeb` | 1 048 | 33 Ko | Bon | — |
| C22 | Gantelet, Scarabée | `01a2b15e-8777-72b8-8237-434d2dd879ed` | 1 048 | 42 Ko | Bon | — |
| C23 | Botte, Scarabée | `01a2b15e-8cc8-74d2-a81d-2daaaf158cfc` | 1 048 | 39 Ko | Bon | — |
| C24 | Réacteurs, Scarabée | `01a2b15e-9297-736a-8cd4-fa878ce04307` | 1 574 | 59 Ko | Bon | — |
| C25 | Casque, Bricolo | `01a2b15e-979e-72b6-96a4-69bbda7f1c3d` | 1 009 | 52 Ko | Moyen | Quatre grands trous au lieu de deux ; petits trous peints ; acier rendu en blanc mat |
| C26 | Plastron, Bricolo | `01a2b15e-9cd4-7159-8be2-21e9bc5f2dcb` | 1 586 | 61 Ko | Bon | — |
| C27 | Épaulière, Bricolo | `01a2b15f-98d3-7472-bf7b-6840d17475ff` | 1 036 | 45 Ko | Bon | — |
| C28 | Gantelet, Bricolo | `01a2b15f-9d6c-72ea-ab92-141e67bb8466` | 1 022 | 41 Ko | Bon | Le poing dépasse un peu dans la paume |
| C29 | Botte, Bricolo | `01a2b15f-a37d-75e9-9a2a-4d67bb0dd09c` | 1 016 | 57 Ko | Bon | La jambe perce le haut de la botte, devant |
| C30 | Réacteurs, Bricolo | `01a2b15f-a8a2-7295-a269-d2750312c5c5` | 1 530 | 72 Ko | Bon | — |
| C31 | Lance-dards | `01a2b15f-ad9a-772b-ba66-24e8fc68fa94` | 1 024 | 43 Ko | Bon | Tête large ; ancre à part pour laisser la place à l'épaulière |
| C33 | Frelon cuirassé | `01a2b161-001b-773f-bc13-966b66f8a22c` | 9 196 | 224 Ko | Bon | — |
| C34 | Frelon artilleur, essai écarté | `01a2b161-0687-724f-8cfd-db4330e15072` | — | — | Raté | Abdomen posé sur un seul point, tige cassée dans le dos, rayures brouillées derrière |
| C34 | Frelon artilleur | `01a2b169-cebf-7659-8582-219b1e563b5e` | 8 736 | 218 Ko | Bon | Deuxième essai ; l'abdomen tient par un petit contact |
| C35 | Reine des frelons, corps | `01a2b161-0bc7-77e1-b219-fd8d08864186` | 8 994 | 227 Ko | Moyen | Rayures de l'abdomen interrompues au dos, texture mouchetée ; l'abdomen touche à peine le corps |
| C36 | Reine des frelons, masque | `01a2b161-114d-7083-9740-483a71cd9e70` | 1 582 | 53 Ko | Bon | — |
| C37 | Reine des frelons, plaque | `01a2b161-1765-75fa-b8b7-612c763121e7` | 1 048 | 42 Ko | Bon | — |
| C38 | Reine des frelons, dard-canon | `01a2b162-b395-7233-b997-688a974cb097` | 1 048 | 46 Ko | Bon | Place sur le haut de l'abdomen : choix de l'agent |

Constats communs :

- Les ailes traversent le dos fermé des cinq plastrons, l'arrière des casques et la zone des
  réacteurs.
- Les tiges d'antennes traversent la coque des casques à côté des trous.
- Des pieds et des poings dépassent de quelques bottes et gantelets.
- Le métal brossé de l'armure Bricolo est devenu gris-blanc mat.
- Les adversaires sont montrés à la hauteur de l'abeille : leur taille en jeu reste à décider.
- L'ancre du lance-dards et la place du dard-canon de la reine sont des choix de l'agent.

Les sept « moyens » ne sont pas repris : OshOEz a validé l'ensemble tel quel.

### Pack aux couleurs de Nobori Partners

Décidé par OshOEz le 2026-12-26 : une casquette et un pull noirs, avec le sigle seul. 2 images à 4
crédits et 2 modèles à 15, soit 38 crédits, sans reprise.

| N° | Modèle | Tâche de l'image | Tâche 3D | Triangles | Poids allégé |
|---|---|---|---|---|---|
| N1 | Casquette noire | `01a2b152-346c-72d1-9adc-f6471d3ef8e3` | `01a2b15a-75b3-708a-9131-55f9c11d1b1c` | 1 016 | 29 Ko |
| N2 | Pull noir | `01a2b152-399e-77e5-924e-154ef2d41f2b` | `01a2b15a-7b10-704c-a88d-a10d0adb164f` | 1 566 | 41 Ko |

- **Ni le nom ni le logo ne sont partis chez Meshy.** Les objets sont générés noirs et sans logo.
- Le sigle est posé par le code, projeté sur le modèle (`DecalGeometry`). Deux champs facultatifs
  de `ancres.json` le règlent : `decalque` pour l'image, `matiere` pour le noir et sa rugosité.
- Le sigle est une marque : il n'est pas sous CC BY 4.0, contrairement aux deux modèles.
- Les consignes sont dans
  [`consignes-pack.json`](../../../explorations/e6-atelier/consignes-pack.json).

### Sixième armure, « Méca » : premier essai en six pièces, abandonné

Demandée par OshOEz en plus des cinq. Première passe : 4 images `nano-banana-pro` à 9 crédits, pour
deux concepts. Il a choisi le A, « Méca anguleux ». Seconde passe, 58 crédits pour un plafond de 60 :
le concept A retouché (2 images), puis les six pièces grises (10 images `nano-banana-3`, 40 crédits).
**Ces six pièces sont abandonnées** : OshOEz veut une version « full méca », décrite plus bas. Elles
n'ont pas été passées en 3D. Les verdicts sont ceux de l'agent.

| N° | Pièce | Identifiant | Tâche de l'image retenue | Reprise | Verdict |
|---|---|---|---|---|---|
| C39 | Casque | `armor-mecha-helmet` | `01a2b185-6551-7612-83a8-34df53c53c76` | Oui | Très bon. Deux trous d'antennes, visière hexagonale propre au jeu |
| C40 | Plastron | `armor-mecha-chest` | `01a2b184-6584-745e-990c-94231e9addb0` | Non | Bon. Col, emmanchures et bas ouverts ; dos fermé, à ouvrir pour les ailes. Petites alvéoles : elles passeront en texture |
| C41 | Épaulière | `armor-mecha-shoulder` | `01a2b184-6ad0-7158-b5cc-4851e9bc8290` | Non | Bon. Plaque ambre un peu translucide, à rendre opaque. Moins cubique que sur le concept |
| C42 | Gantelet | `armor-mecha-gauntlet` | `01a2b186-2c83-75d8-8b0d-99e49d922b52` | Oui | Correct. Moufle sans doigts séparés, main gauche ; encore des segments et un pouce écarté, main ouverte |
| C43 | Botte | `armor-mecha-boot` | `01a2b185-6d3a-728b-957a-5c9adac4f97d` | Oui | Très bon. Courte, sans genou |
| C44 | Réacteurs | `armor-mecha-thruster` | `01a2b185-7472-7309-84f0-4b4d01c6a28d` | Oui | Très bon. Compact, tuyères courtes, pas de grande platine |

- Le concept retouché assemble deux images, tâches `01a2b182-978c-7524-82ae-05c2cb92b83e` et
  `01a2b183-2b86-719f-aaad-8b33a6c6de80` ; le gris bleuté y est ramené au gris neutre en local.
- Le premier casque C39 a été écarté parce qu'il ressemblait trop à des casques connus de
  science-fiction : c'est la règle du design original.
- Le dos du plastron est fermé, comme celui des cinq autres.

### Sixième armure, « Méca » : le robot entier

OshOEz a demandé une version « full méca », puis choisi le concept A1 parmi deux images, et demandé un
robot agrandi pour qu'il reste élancé. Le reste est un choix de l'agent : **le Méca est un robot entier
qui remplace l'abeille**, pas six pièces posées sur elle.

| Étape | Réglage | Crédits | Tâche | Résultat |
|---|---|---|---|---|
| Concepts A1 et A2 | `nano-banana-pro`, à partir de l'athlète | 18 | A1 : `01a2b189-4f39-7583-80af-e5fd27d187d4` | A1 choisi par OshOEz |
| A1, bras écartés | `nano-banana-pro` | 9 | `01a2b18e-e68d-710a-9ae7-a37b201da36a` | Bon au premier essai |
| 3D | `meshy-smart-topology-latest`, 4 000 quads, et `meshy-n1` | 20 | `01a2b18f-9117-7027-ab13-3bf94d361706` | 8 884 triangles, 31 coquilles séparées |

- **Poids** : 328 Ko allégé, avec sa texture ; 649 Ko avec le squelette.
- **Squelette** : le squelette maison, à 16 os, plus deux os d'épaulière, posé par `squeletter.mjs` avec
  l'option `--rigide` : une coquille rigide par os. Les articulations sont placées à
  la main. Il tient sur les sept poses.
- **Dans le dépôt** depuis `d08d975` : `explorations/e6-squelette/site/modeles/meca-robot-t3.glb`, ses
  articulations et sa planche.
- **Taille choisie par OshOEz : 1,5 fois l'abeille**, parmi 1,3, 1,5 et 1,8. C'est la plus petite des
  trois où la tête de l'abeille tient dans le casque.
- **Défauts du premier essai** : les alvéoles des évents sont éclaircies et la tache de l'abdomen est
  effacée dans la texture ; l'épaulière a son propre os ; la visière est éclairée par le code. Le tibia
  qui s'ouvrait en haut quand le genou plie n'a pas été relu pour ce document.
- **L'originalité du dessin et des couleurs** a été jugée par l'agent seul.

### Septième armure, « Exo » : les six pièces

Une armure volante à propulseurs, bleu nuit et or miel, au design original. Première passe, 27 crédits :
3 images `nano-banana-pro` pour deux concepts. OshOEz a choisi E1, tâche
`01a2b18f-770a-7710-95f2-f753748bc4a1`. Seconde passe, 40 crédits : les six pièces, 10 images
`nano-banana-3`. Il a validé les images. La 3D est faite : 6 modèles à 15 crédits, soit 90, sans
reprise, de 40 à 58 Ko une fois allégés. **OshOEz a jugé l'ensemble trop rond** et lui a préféré un corps
entier, décrit plus bas. Les six pièces restent au dépôt (`964e460`), resserrées comme les cinq autres
armures. Les verdicts ci-dessous portent sur les images et sont ceux de l'agent.

| N° | Pièce | Identifiant | Tâche de l'image retenue | Essai retenu | Verdict |
|---|---|---|---|---|---|
| C45 | Casque | `armor-exo-helmet` | `01a2b197-6926-772a-b926-831c3c9f6ef3` | 3 | Très bon, fidèle au concept. Vu un peu penché |
| C46 | Plastron | `armor-exo-chest` | `01a2b196-d5b4-70ac-9f07-b2d5e58ecf85` | 2 | Très bon. Cœur hexagonal ; dos fermé, à ouvrir pour les ailes |
| C47 | Épaulière | `armor-exo-shoulder` | `01a2b195-e162-76c8-8a56-9cd0e79a9ea9` | 1 | Très bon |
| C48 | Gantelet | `armor-exo-gauntlet` | `01a2b195-ea95-7616-ad0f-de4159116365` | 1 | Très bon. Propulseur dans la paume ; pouce un peu écarté |
| C49 | Botte | `armor-exo-boot` | `01a2b195-f332-711d-8fe7-fd514bbffda7` | 1 | Bon. Deux propulseurs au talon au lieu d'un |
| C50 | Réacteurs | `armor-exo-thruster` | `01a2b196-e839-7754-bb75-3ed67fe384ff` | 2 | Très bon. Pont central plein |

En 3D, l'agent juge cinq pièces bonnes et une moyenne, le gantelet : une moufle plate, étirée pour
contenir le poing. Le dos du plastron est fermé : les ailes le traversent. L'originalité du dessin et des
couleurs a été jugée par l'agent seul.

Les images et la planche sont dans `explorations/e6-atelier/bruts/exo/`, hors du dépôt.

### Septième armure, « Exo » : le corps entier

OshOEz a choisi le concept F1 parmi deux images, puis validé le modèle à 1,5 fois l'abeille.

| Étape | Réglage | Crédits | Tâche | Résultat |
|---|---|---|---|---|
| Concepts F1 et F2 | `nano-banana-pro`, à partir de E1 | 18 | F1 : `01a2b1b4-91e0-77b8-a4f5-7d4624de5870` | F1 choisi par OshOEz |
| 3D | `meshy-smart-topology-latest`, 4 000 quads, et `meshy-n1` | 20 | `01a2b1b9-40e9-7513-80f7-cffec2a3b083` | 8 366 triangles, sans reprise |

- **Dans le dépôt** depuis `8c4ebb6` : `explorations/e6-squelette/site/modeles/exo-robot-t3.glb`, 566 Ko
  avec le squelette.
- **Une peau soudée du cou aux pieds**, découpée par le champ `cuts` sur les joints noirs. De 0,9 à
  2,2 % des arêtes changent de plus de 35 % selon la pose ([squelette](../../explorations/e6-squelette.md),
  section 4).

### Collection : le pilote (2026-12-29)

Les objets fétiches des villes, à partir du lot 2 du catalogue. Pour cette collection, OshOEz a donné
les crédits d'avance : l'agent juge lui-même chaque image avant sa 3D. Mêmes réglages que le lot 1 :
`nano-banana-3`, `meshy-t2.5` à 1 000 faces, `meshy-n1`. Neuf images et six modèles, 126 crédits. Les
consignes et les tâches des images sont dans
[`consignes-collection.json`](../../../explorations/e6-atelier/consignes-collection.json).

| Objet | Ville | Tâche 3D | Triangles | Poids allégé | Essais : images, 3D | Remarque |
|---|---|---|---|---|---|---|
| `captain-cap` | Toulon | `01a2c106-0a82-73b2-9255-3cdc0ed9f56a` | 1 001 | 45 Ko | 1, 1 | La calotte crème est restée opaque |
| `snow-goggles` | Grenoble | `01a2c108-80e2-716c-bfa4-95df6188b3ba` | 1 016 | 38 Ko | 2, 1 | La sangle fait le tour de la tête : on la voit de dos |
| `zinc-roof-hat` | Paris | `01a2c10b-769b-7677-9e2f-7781c5f1048d` | 1 012 | 47 Ko | 3, 2 | Une lucarne sur chaque pente, pour la vue de dos |
| `tool-belt` | Saint-Étienne | `01a2c106-101f-7393-b38b-c732f3fa01d6` | 1 012 | 51 Ko | 1, 1 | Tournée de 70° : une poche derrière, une devant ; le marteau est seul dans la sienne |
| `firefighter-helmet` | Clermont-Ferrand | `01a2c108-8d63-706b-a56d-3b882721a4da` | 1 048 | 41 Ko | 2, 1 | Un petit volcan sur l'écusson |

- **Le détourage troue le bleu ciel** des grandes surfaces lisses, comme il avait troué le crème : un verre se
  demande opaque, d'une couleur foncée.
- **Ce qui dit le métier doit se voir de dos.** Le premier toit de Paris, juste de face, y ressemblait à une
  cloche : c'est la seule 3D refaite.
- Deux ancres de plus (choix de l'agent) : `waist`, au milieu du corps, sur le bassin ; et `hands`, une paire
  comme `feet`, dont `gear.ts` pose le second en miroir (`fistL` et `fistR`). `boxing-gloves` est le premier à porter `hands`.

### Collection : les 32 autres (2026-12-29)

Sept objets fétiches, puis les 25 du butin : 40 images et 32 modèles, 640 crédits, aucune 3D refaite. Mêmes
réglages que le pilote. Poses, retouches et verdicts sont des choix de l'agent.

| Objet | Ville | Tâche 3D | Triangles | Poids allégé | Essais : images, 3D | Remarque |
|---|---|---|---|---|---|---|
| `space-pack` | Toulouse | `01a2c12c-8949-7249-9c71-d5929205f228` | 1 026 | 41 Ko | 2, 1 | Une planète en relief au dos |
| `hard-hat` | Le Havre | `01a2c12a-e732-7649-96a5-54496f1adb23` | 1 040 | 43 Ko | 1, 1 | Deux crayons glissés derrière |
| `racing-helmet` | Le Mans | `01a2c12a-ed1f-7571-a89c-659df38703ba` | 1 052 | 43 Ko | 1, 1 | Le dos était tout bleu : l'agent y a peint des damiers sur la texture, sans reprise 3D |
| `yellow-rain-hat` | Brest | `01a2c12a-f292-73b3-bbd5-9e53fbb20a47` | 966 | 42 Ko | 1, 1 | Le grand bord est derrière, les yeux restent libres |
| `diving-helmet` | Amiens | `01a2c12c-8f40-7394-bfbf-705ff2e63790` | 1 016 | 50 Ko | 2, 1 | De dos, le corps traverse un peu la collerette |
| `detective-hat` | Metz | `01a2c12c-944b-718b-b821-33462ae2913a` | 1 044 | 44 Ko | 2, 1 | Deux visières et des rabats |
| `watering-can` | Orléans | `01a2c12a-f7aa-74aa-a0ff-bfbdab744d4b` | 1 056 | 52 Ko | 1, 1 | Plus grosse qu'elle, voulu |
| `acorn-hat` | butin | `01a2c12e-2172-7782-b77f-8973567829a0` | 1 034 | 38 Ko | 1, 1 |  |
| `alpine-bell` | butin | `01a2c12e-26ce-76e6-a884-8833f72dff18` | 1 042 | 43 Ko | 1, 1 | De dos, on voit surtout le collier à fleurs ; la cloche dépasse sur le côté |
| `aviator-cap` | butin | `01a2c12e-2c4d-77f4-a2e6-9a36e9a533cd` | 1 044 | 53 Ko | 1, 1 |  |
| `belt-bag` | butin | `01a2c12e-3177-7320-bd08-67803d3caeb9` | 1 036 | 46 Ko | 1, 1 | Tournée de 120° : la sacoche est derrière |
| `boombox` | butin | `01a2c12e-3723-76a9-a81d-93667ea5a699` | 962 | 41 Ko | 1, 1 |  |
| `boxing-gloves` | butin | `01a2c131-88a4-701a-8194-955e9c5c1712` | 1 048 | 32 Ko | 1, 1 | Premier objet de l'ancre `hands` ; au café, le gant cache presque toute la tasse |
| `caving-helmet` | butin | `01a2c131-8de7-77ae-860d-31eae67e96f7` | 1 048 | 46 Ko | 1, 1 |  |
| `chef-hat` | butin | `01a2c131-9312-77c4-8582-6a40ebe2ea41` | 1 022 | 45 Ko | 1, 1 | Des cuillères sur le bandeau |
| `croissant` | butin | `01a2c131-981f-70c8-8da8-36b4ff02b9f6` | 1 032 | 38 Ko | 1, 1 |  |
| `cuddly-bear` | butin | `01a2c133-153d-770b-aa09-9c8515eee26f` | 1 048 | 49 Ko | 2, 1 | Le jeu cache ce que tient la main gauche au café et au sommeil |
| `earflap-hat` | butin | `01a2c133-1c59-7311-8391-e60f30158671` | 1 048 | 44 Ko | 1, 1 |  |
| `espadrilles` | butin | `01a2c133-2136-722b-8fa5-75ded369fcd9` | 1 048 | 45 Ko | 1, 1 |  |
| `foam-hand` | butin | `01a2c133-2661-7383-b346-70c69ba7c6d6` | 1 038 | 39 Ko | 1, 1 | Enfilée au poignet, elle suit le bras (demande d'OshOEz) |
| `mail-satchel` | butin | `01a2c133-2b4f-7664-9ace-793837c55d62` | 1 028 | 38 Ko | 1, 1 | Tournée de 120° ; les ailes cachent souvent les enveloppes |
| `mushroom-hat` | butin | `01a2c133-3068-77e0-91b1-251e9e2742b1` | 1 044 | 42 Ko | 1, 1 |  |
| `plush-slippers` | butin | `01a2c135-b172-7506-9984-204937e5a073` | 1 048 | 44 Ko | 1, 1 |  |
| `pumpkin-hat` | butin | `01a2c135-b7dd-769a-bdc0-4f06ef87e8d6` | 1 040 | 45 Ko | 1, 1 |  |
| `rocket-boots` | butin | `01a2c135-bcec-74ff-b034-854075e43e9e` | 1 048 | 45 Ko | 1, 1 | Sur une planche, elle tient sur la pointe des flammes |
| `rubber-duck-hat` | butin | `01a2c135-c3bf-74a9-ae14-9f929a4e3eaa` | 1 048 | 42 Ko | 1, 1 |  |
| `skep-pack` | butin | `01a2c135-c916-7522-86a3-adb7dcabddf1` | 1 052 | 45 Ko | 1, 1 |  |
| `ski-boots` | butin | `01a2c136-e161-71ea-9afb-87babac8b4d0` | 1 048 | 60 Ko | 1, 1 |  |
| `snail-shell` | butin | `01a2c139-7d09-7387-b4a5-759bf4e6399c` | 1 048 | 42 Ko | 3, 1 | La spirale regarde derrière |
| `starry-hat` | butin | `01a2c136-e69d-7494-ab61-ac46d365d359` | 1 002 | 47 Ko | 1, 1 |  |
| `travel-camera` | butin | `01a2c138-3480-77c5-a88b-34d0bbd595d8` | 1 034 | 37 Ko | 2, 1 | L'appareil est dans le dos, la sangle devant |
| `vr-headset` | butin | `01a2c138-3a83-756c-9962-e58b3763ca59` | 1 028 | 40 Ko | 2, 1 | Un boîtier et son antenne derrière la tête |

- **Le crème disparaît parfois au détourage**, même sur un fond gris moyen (la coquille, l'appareil photo) :
  sur une grande surface, demander une couleur franche.
- Avec les gants, la tenue la plus lourde passe de 17 à 19 appels de dessin et à 23 252 triangles
  (`views.ts`). Le butin (`lootOf`) compte 48 objets.
- `tool-belt`, reposée : la sangle ne bâille plus vue de face. Avec la doudoune, le marteau traverse un peu
  l'avant de la veste.
- **Non vérifié** : sur téléphone, en WebGPU, et la plupart des objets portés ensemble.

### Rendu métallique des armures

Validé par OshOEz le 2026-12-26, dans le dépôt depuis `2f097f9`, pour les six armures en pièces, le Méca
et l'Exo en corps entier. `metal.js` lit la couleur peinte de chaque pixel et en déduit la finition
(palette lookup) : métal, rugosité et vernis (clearcoat). Aucune texture n'est ajoutée. Les réglages sont
dans le champ `finitions` de `ancres.json` et des articulations.

- **Défaut restant**, sur l'Exo en corps entier : l'arrière du casque reste acier, avec une limite
  irrégulière sur la tempe.
- **Non vérifié** : sur téléphone, en WebGPU depuis la retouche, dans le décor du jeu.

### Ce que les deux lots de 3D ne disent pas

- Les modèles ont été vus au repos, sur des captures faites avec le repli WebGL2 : rien n'a été
  essayé avec l'abeille en mouvement, ni en WebGPU, ni sur téléphone.
- Une seule reprise pour 57 modèles, contre 15 % supposés ; mais neuf « moyens » restent tels quels.

### Où sont les fichiers

Les GLB et les images bruts sont téléchargés dans `explorations/e6-atelier/bruts/` et
`explorations/e6-squelette/bruts/`, exclus du dépôt et jamais commités. Préfixes :
`abeille-r3*` (finalistes), `acc-*` (accessoires), `adv-*` (adversaires). Ils restent aussi
dans le compte Meshy, sous les identifiants de tâche ci-dessus. Les GLB allégés sont dans
`explorations/e6-atelier/site/modeles/` ; ceux-là entrent dans le dépôt (section 4). Les 57 modèles
du lot 1 et du combat y sont avec leur texture seule, sans la variante à une couleur par face (choix
de l'agent) : le style retenu est le jouet lisse. Les planches et les deux journaux de la 3D sont dans
`bruts/lot1/3d/` et `bruts/combat/3d/`, hors du dépôt.

Aucun de ces modèles n'a été essayé sur téléphone.
