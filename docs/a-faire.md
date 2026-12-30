# À faire

Ce qui reste à faire : les demandes d'OshOEz d'abord, puis la suite de la collection et des villages 3D. Quand un point démarre, il passe dans une conception ou un ticket, et on l'écrit
ici ; quand il est en ligne, on l'enlève. L'état du projet reste dans la [passation](passation.md).

Demandé le 2026-12-29, après son essai de la collection. Les phrases entre guillemets sont les siennes ; les pistes sont des **choix de l'agent**, lues dans le
code et pas essayées.

## 1. Mieux voler

« Améliorer la manière dont on vole (animation monter, plonger, comment on fait pour s'arrêter (notamment quand on explore les villages) »

- **Monter et plonger se voient sur elle** : une posture pour chacun, avec un passage doux de l'une à l'autre (**pose blending**), au lieu du seul corps qui s'incline.
- **S'arrêter** : un geste clair pour freiner et rester sur place, sur téléphone comme au clavier. Aujourd'hui, au doigt ou aux touches, elle avance toujours ;
  elle ne s'arrête qu'en arrivant à un point touché (`moteur/src/free/pilot.ts`).
- **Dans les villages** : l'agent des villages 3D a commencé le vol libre autour d'eux, départ posé sur la tour compris (branche locale `feat/vol-libre-villages`).
  Partir de là, ne pas le refaire à côté.

## 2. De vrais champs de lavande

« grave améliorer les animation et la 3D des lavandes (je veux des champs qui s'irisent avec le vent et des tiges et non des gros blocs + animation boucle mal et
jump) »

- **Des tiges, pas des blocs** : près d'elle, des touffes de tiges fines avec leurs épis (**instanced stems**) ; plus loin, le rang actuel, avec un passage en
  fondu (**dithered LOD crossfade**).
- **Le champ s'irise** : des rafales qui traversent le champ et changent la teinte des épis selon leur inclinaison et la lumière (**scrolling wind noise**,
  **anisotropic sheen**).
- **L'animation boucle mal et saute** : d'abord reproduire, puis corriger. Deux pistes dans `moteur/src/scene/materials.ts` : le vent est une seule onde qui
  se répète toutes les 3,5 s (`gust`, `U.beat.x`) ; et la direction des vagues change d'un coup quand la météo change (`U.waves`).
- **À tenir** : 450 000 triangles et 150 appels de dessin par image. Le plateau et le Moulin des Lavandes en sont déjà tout près : les tiges remplacent quelque chose.

---

État au 2026-12-30 : la collection et les huit premiers villages 3D sont en production (PR #122 et #125). L'agent de la collection s'arrête là ; tout ce qui suit est à reprendre. Le détail est dans la
[passation](passation.md), « Prochaine action ».

## 3. Vérifier ce qui est en ligne

- **Sur un vrai iPhone et un vrai Android** : le passeport (l'enregistrer, le rouvrir), la caméra, le partage, et la fluidité autour d'un village 3D. Jamais fait.
- **Un voyage entier** depuis une ville autre que Lyon, jusqu'à la lavande. Jamais joué. WebGPU non plus n'a pas été essayé.

## 4. Le lot suivant des villages 3D

- Les arbres ronds et feuillus (version 4, choisie par OshOEz), le vol libre dans les villages, L'Écluse du Beffroi, les bâtiments de Granit, Volcan et Corse : **à mesurer avec la collection** avant `dev`.
- **Aucun recalage d'abeilles à écrire** : OshOEz est le seul à jouer (sa décision du 2026-12-30). Une halte peut bouger ; une abeille posée à l'ancienne place repart vers la suivante. À revoir le jour où il y aura des joueurs. Un tracé, un raccord
  ou une `version` de trajet qui bouge reste à part : le serveur refuse de démarrer si une abeille est en chemin.
- Douze villages dessinés sur vingt ne sont pas posés. Les deux de Chartres → Paris le sont, mais aucun trajet n'y passe encore.

## 5. Ouvrir les autres villes

23 villes sur 35 sont ouvertes.

- **Trois peuvent s'ouvrir** : Metz (`metz-nancy`), Strasbourg (`strasbourg-mulhouse`) et Le Havre (`le-havre-rouen`). Leurs routes sont dans `dev`, avec leurs villages. Pour chacune : une entrée dans `referentiel/trajets.json`, `open` dans
  `referentiel/villes.json`, `node outils/auberges.mjs`, puis `node outils/capture.mjs --parcours villes`.
- **Neuf attendent leur route** : Bordeaux, Orléans, Tours, Le Mans, Angers, Nantes, Rennes, Caen et Brest ([ordre des routes](superpowers/plans/2026-12-28-ordre-des-routes.md)).
- **Ajaccio** vient après : il lui manque sa route et son objet fétiche.

## 6. Petits défauts connus

- Images trop lourdes ailleurs qu'à Lyon : sept passages en vue droite, neuf lignes en vue tournée, le pire à Lille → Amiens (500 468 triangles). La liste est dans la passation, couche 5. OshOEz les a mis ici le 2026-12-30 : l'agent des villages 3D ne s'occupe que des villages.
- Des panneaux ou une pièce du décor gênent la vue de l'auberge à Limoges, à Besançon et à Nîmes.
- La crème solaire de Nice ne se voit pas de dos, et le pansement de Limoges se voit peu.
- Pour un joueur daltonien, les pelages de Marseille et d'Aix-en-Provence se ressemblent.

## 7. L'interface, sa liste du 2026-12-30

Sa note et ses captures annotées. Les textes sont faits (« Textes de l'interface », section 4 du
[document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md)) ; il reste :

- **Recentrer tout seul** : quand la vue est tournée et que personne ne la touche pendant 10 s, une jauge circulaire se remplit autour de « Recentrer » ; au bout,
  la vue revient doucement (**camera easing**). Un geste remet la jauge à zéro (choix de l'agent).
- **« Recentrer » en bas à gauche.**
- **Enlever « Tube » de l'écran du paysage.** Où le mettre reste à trancher ; piste de l'agent : dans « Paramètres », avec Texture et Poly.
- **Un peu d'irrégularité dans son vol**, légère et douce : une dérive lente de sa position et de son inclinaison (**low-frequency noise**), sans toucher au trajet.
  Sa note dit « Tropi » : lu « entropie ».
- **Refaire l'accueil des nouveaux joueurs** (« onboarding »).
- **« Voir si on peut utiliser blood pour refaire le jeu des abeilles »** : mot dicté, sens à lui demander.
- **La carte du choix de la halte** : il l'a entourée en entier, sans dire pourquoi. À lui demander ; l'agent y voit un grand vide à gauche et des noms loin de leur point.
