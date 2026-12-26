# Exploration E6 — l'abeille et ses accessoires avec Meshy

Date : 2026-12-26. Statut : brouillon, à valider par OshOEz.

Cette exploration répond à la question E6 du
[document d'orientations](2026-12-26-hyperbzz-orientations-design.md) : Meshy donne-t-il des
abeilles utilisables ? Elle passe avant les autres parce que l'abonnement Meshy d'OshOEz
s'arrête dans moins d'un mois (réponse du 2026-12-26, date exacte à préciser). Dans ce
document, « choix de l'agent » marque ce qu'OshOEz n'a pas décidé lui-même et peut corriger.

## 1. Ce qu'il faut avoir en main avant la fin de l'abonnement

1. Une abeille choisie par OshOEz, téléchargée et rangée dans le dépôt.
2. Ses accessoires de départ, téléchargés et rangés de la même façon.
3. Pour chaque modèle : le fichier, la consigne et les réglages qui l'ont produit, pour
   pouvoir le refaire ou le faire varier.
4. Un résultat écrit : ce que Meshy sait faire pour le jeu, ce qu'il ne sait pas faire, et
   ce que pèse chaque modèle sur téléphone.

## 2. Ce que la documentation de Meshy dit

Lu le 2026-12-26, dans la documentation seulement : rien n'a encore été généré ni mesuré.

### Animation

- Le squelettage automatique (« rigging ») ne prend que deux sortes de modèles : les
  humanoïdes à deux jambes et les animaux à quatre pattes. La documentation range parmi les
  modèles inadaptés ceux qui ne sont ni l'un ni l'autre. Rien n'y parle d'ailes ni
  d'insectes.
- Conséquence (choix de l'agent) : les ailes de l'abeille ne seront pas animées par Meshy.
  Elles battront par le code du moteur 3D, comme le décor réagit au vent. Il faut donc des
  ailes séparées du corps, ou dessinées par le code : c'est le premier point à essayer.

### Forme et poids

- Meshy 7.5 a une option « low poly » (`add_low_poly`), avec deux niveaux de détail.
- Les modèles « smart topology » (`meshy-t2`, `meshy-t2.5`) acceptent un nombre de faces
  visé (`target_polycount`), à partir de 100.
- Un modèle peut être généré sans texture (`should_texture: false`) : utile si les couleurs
  sont portées par les sommets, comme dans le reste du jeu.
- Formats de sortie : GLB, FBX, OBJ, USDZ, STL, 3MF. Le jeu prend le GLB (choix de
  l'agent : c'est le format que three.js charge le plus directement).

### Crédits

- Par l'API : un modèle avec textures 2K coûte 30 crédits sur Meshy 7.5 ; l'option low poly
  en ajoute 10 ; un modèle « smart topology » texturé coûte 15 crédits ; un remaillage 5.
  Les tarifs de l'application web diffèrent : voir plus bas.
- Crédits par mois : Pro 1 000, Premium 3 000, Ultra 8 000. Les crédits du mois non
  dépensés sont perdus à la fin de l'abonnement.
- L'API demande une formule Pro ou supérieure.

### Conservation

- Un modèle généré par l'API est effacé au bout de 3 jours : il se télécharge le jour même.
- Un modèle généré dans l'application web sous abonnement payant reste téléchargeable après
  la fin de l'abonnement, d'après l'aide de Meshy. La formule gratuite limite pourtant les
  téléchargements à 10 par mois d'après la page des tarifs : les deux textes ne s'accordent
  pas clairement. On télécharge donc tout avant la fin (choix de l'agent).
- Des versions de modèles sont retirées bientôt : `meshy-7` le 31 décembre 2026,
  `meshy-6` le 28 janvier 2027. Les essais se font sur `meshy-7.5`.

### Licence

- Sous formule payante, le client est propriétaire de ce qu'il génère et peut le garder
  privé. Sous formule gratuite, les modèles sont sous CC BY 4.0 avec mention de Meshy.
- Aucun texte de Meshy ne dit expressément qu'un modèle payant peut être republié sous
  CC BY 4.0 dans un dépôt public. Le propriétaire choisit en principe sa licence, mais ce
  n'est pas vérifié auprès de Meshy.
- Un modèle partagé sur la page communautaire de Meshy passe sous CC0 : on n'y publie rien.
- Meshy peut entraîner ses modèles sur les contenus des comptes non Entreprise, sauf refus
  réglé dans le compte.

### L'application web

C'est par elle qu'OshOEz génère (section 4). Sa documentation a été lue le 2026-12-26 ;
aucun écran n'a été vu.

- L'écran « texte vers 3D » n'est pas documenté : ses pages renvoient une erreur 404. Seul
  l'écran « image vers 3D » l'est. Les consignes devront peut-être partir d'une image ; à
  vérifier à l'écran par OshOEz.
- Réglages documentés (écran image vers 3D) : type « High Detail » ou « Smart Topology » ;
  modèles Meshy 7.5, 7.1, 6 et 6 Lite, ou T2.5 et T2 ; « Add Low-Poly » (Meshy 7.5
  seulement, « Fewer faces » ou « More faces ») ; « Poly Count » pour T2.5 (100 à 30 000)
  et T2 (100 à 15 000) ; « Texture » ; « Split » ; « Pose » ; « License » (CC BY 4.0 ou
  Private, Private demandant une formule payante).
- Coûts : une génération 20 crédits (25 en « Ultra 2K » ou « Ultra 4K », réglage par défaut
  des formules payantes) ; « Smart Topology » 15 ; « Texture » ou « Split » à la génération
  10 chacun ; « Add Low-Poly » 10. La documentation ne dit pas clairement si les 20 crédits
  comprennent la texture : lire le coût affiché avant de générer.
- Le remaillage (« Remesh », dans la barre d'outils de la visionneuse) coûte 0 crédit : 3K,
  10K, 30K, 100K ou une valeur libre de 100 à 300 000 faces, en quads ou en triangles. Il
  ne marche pas sur les modèles T2 ni sur les parties découpées.
- « Auto Split » (menu « Print ») découpe un modèle en 10 parties au plus, par parties ou
  par couleur, pour 10 crédits. Il est fait pour l'impression 3D (parties étanches, avec
  connecteurs) et ne prend que les modèles « High Detail ». Il pourrait servir à détacher
  les ailes : non vérifié. L'option « Split » à la génération ne se combine pas avec
  « Texture ».
- Export : GLB, FBX, OBJ, USDZ, STL, BLEND, 3MF, DXF, avec un réglage de taille et
  d'origine (bas ou centre).
- Non trouvé : le réglage qui garde un modèle privé hors de la page communautaire, et celui
  qui refuse l'entraînement sur ses contenus.

Sources :

- https://docs.meshy.ai/en/webapp/image-to-3d
- https://docs.meshy.ai/en/webapp/getting-started
- https://docs.meshy.ai/webapp/pricing
- https://docs.meshy.ai/en/webapp/guides/3d-model/remesh
- https://docs.meshy.ai/en/webapp/guides/3d-model/auto-split
- https://docs.meshy.ai/en/webapp/guides/platform/export-formats
- https://docs.meshy.ai/api/text-to-3d
- https://docs.meshy.ai/api/rigging-and-animation
- https://docs.meshy.ai/api/pricing
- https://docs.meshy.ai/api/asset-retention
- https://www.meshy.ai/pricing
- https://www.meshy.ai/terms-of-use
- https://help.meshy.ai/en/articles/9991951-how-to-cancel-my-subscription

## 3. Ce qu'il faut essayer

Dans cet ordre (choix de l'agent) :

| # | Essai | Ce qu'on mesure |
|---|---|---|
| 1 | Une même abeille avec trois réglages : Meshy 7.5 low poly, « smart topology » à peu de faces, sans texture | Nombre de triangles, poids du GLB, accord avec l'ombrage à facettes (`flatShading`) |
| 2 | Les ailes : générées à part, détachées du corps après coup, ou dessinées par le code | Laquelle des trois se laisse animer proprement |
| 3 | Un accessoire (un chapeau) posé sur l'abeille | Comment il s'accroche et suit le corps |
| 4 | L'abeille retenue sur le téléphone d'OshOEz, dans une page jetable three.js | Fluidité, poids chargé |
| 5 | La série complète : abeille choisie et accessoires de départ | Tout est téléchargé et rangé |

## 4. Décisions

| Sujet | Décision | Options écartées |
|---|---|---|
| Qui génère | OshOEz, dans l'application web de Meshy ; l'agent écrit chaque consigne et ses réglages, OshOEz dépose les GLB (décidé par OshOEz le 2026-12-26) | L'agent par l'API avec une clé ; un partage entre les deux |

| Silhouette de l'abeille | Ronde et dodue : gros corps rayé, petites ailes, grands yeux, pattes courtes (décidé par OshOEz le 2026-12-26). Elle reste lisible en petit avec peu de triangles et porte facilement un accessoire | Vraie abeille simplifiée à six pattes et antennes fines ; mascotte debout, la seule que Meshy saurait animer lui-même |

Conséquence : la règle des 3 jours de l'API ne s'applique pas, les modèles restent dans le
compte d'OshOEz. On télécharge quand même tout avant la fin de l'abonnement.

Budget : OshOEz a la formule Pro (réponse du 2026-12-26), soit 1 000 crédits par mois
d'après la documentation, entre vingt et quarante modèles selon les réglages. Les crédits
restants ne sont pas connus. Les essais restent donc serrés (choix de l'agent) : trois
réglages sur une même abeille, puis la série finale.

## 5. Ce qui reste à décider avec OshOEz

Une question à la fois, dans cet ordre :

1. La date exacte de fin de l'abonnement et les crédits restants.
2. La liste des accessoires de départ.
3. Où les modèles sont rangés dans le dépôt.

## 6. Prochain pas

Écrire pour OshOEz le premier essai de la section 3 : la consigne de l'abeille ronde et
dodue, et les trois réglages à lancer dans l'application web. Rien n'a encore été généré.
