# À faire

La liste des améliorations demandées par OshOEz et pas encore commencées. Quand un point démarre, il passe dans une conception ou un ticket, et on l'écrit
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
