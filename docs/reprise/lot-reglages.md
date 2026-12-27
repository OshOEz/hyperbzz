# Lot « réglages » : mode Texture par défaut, Paramètres, sac à dos, boutons, zoom

Branche `feat/reglages`, tête `4db285f`, poussée. Partie de `e7cea16` ; `main` est depuis à `47509b4` (mini-carte et objets) :
**reprendre le tronc d'abord**. Conflits certains : la rangée de boutons (`style.css`, `ui/`), la malle (renommée ici en sac à dos,
touchée là-bas par les objets), `outils/capture.mjs`, `docs/passation.md`, `traductions/*.json`. **Codé, testé sans navigateur, jamais vu
à l'écran, jamais relu.**

## Ce qu'OshOEz a demandé (2026-12-27, mot pour mot, à ne pas rediscuter)

> Egalement il faut une cohérence entre la position du bouton vision et mode tableau de vol (malle aussi)
> Le mode réaliste est par défaut et si le frame rate est instable ou trop bas ca propose de passer en mode Poly
> On renome realiste en mode Texture
> le switch est dans les paramètres et pas sur la page
> Au lieu de malle on met un sac a dos (icone ou image) et on renomme
> On peut zoom et dezoom (reinit avec le bouton de recentrage

## Ce qui a été décidé au-delà de ses mots (choix de l'agent principal, à lui présenter au bilan)

- **Filet** : si le décor ne s'ouvre pas en Texture, le jeu rouvre une fois en Poly tout seul, et le dit. Raison : Texture devient
  ce que tout le monde voit sans avoir jamais tourné en WebGPU ni sur un vrai téléphone.
- **Veille des images** : fenêtres de 5 s ; « trop bas » = médiane sous 24 images par seconde ; « instable » = plus de 20 % des
  images au-delà de 50 ms ; deux fenêtres de suite, une seule proposition. Elle propose, elle ne bascule jamais seule.
  « Garder Texture » est retenu sur l'appareil. Ces seuils n'ont été réglés sur aucun vrai appareil.
- **« Paramètres »** s'ouvre par un engrenage sur le tableau de vol et dans le panneau du vol libre, pas sur la vue paysage.
  « Tube » reste sur la vue paysage.
- **« Le Sac à dos »** (fr), « Backpack » (en). L'accessoire « Sac à dos de randonnée » garde son nom ; les deux se rencontrent dans
  le panneau du sac et sur la carte de tampons.
- **Zoom** : distance de la caméra à l'abeille ; le plus loin est borné par le budget du moteur. 9 m est une hypothèse.

## Où cela s'arrête

Les sept points sont dans sept commits (`f4d9c3b` à `bca4a75`), plus un commit « En cours : » (`4db285f`) qui ajoute
`--parcours reglages`, jamais lancé. `npm test` 589 sur 589, `node outils/check.mjs` et le build verts à l'arrêt.
Sur le serveur, l'agent n'a jamais obtenu le verrou des captures : **aucune image n'existe**.

## Pour reprendre

1. Lire `pieces/reglages/consigne.md` (les exigences, à suivre telles quelles), puis la section « État à l'arrêt » de
   `pieces/reglages/rapport.md` : elle donne la carte du code (fichier et ligne pour chaque partie), les huit étapes de la suite
   avec leurs commandes, les choix de l'agent et les pièges.
2. Suivre ces étapes dans l'ordre : contrôles, rectangles des boutons avant et après, budget aux bornes du zoom, captures
   (regarder chaque image), reprise du tronc, `docs/passation.md`.
3. Faire relire la plage `e7cea16..<tête>` (voir `README.md`, « Méthode »), corriger, puis livrer par `dev` puis `main`.

## Ce qui croise les autres lots

- **Mini-carte** (`lot-minicarte.md`) : deux conflits attendus à la reprise du tronc, `moteur/src/style.css` et
  `moteur/src/ui/dom.fake.ts`. Un pincement ou une molette qui commence sur la petite carte ne doit pas zoomer la vue.
- **Villes** (`lot-villes.md`) : `outils/budget-tour.mjs` y est récrit ; ce lot-ci lui ajoute `--recul`. Garder la version des
  villes et y passer le recul.
- **Objets** (`lot-accessoires.md`) : `outils/capture.mjs` et `docs/passation.md` bougent des deux côtés.

## Pas vérifié

Tout ce qui se voit : les rectangles, le panneau, le sac, la proposition, le zoom, le filet dans un navigateur ; le rejeu d'un
instant identique au direct dans les deux rendus ; le budget aux bornes du zoom ; un vrai téléphone (pincement, Safari, encoche) ;
WebGPU en Texture.
