# Revue 1 : les accessoires sur l'abeille en vol

Base `8012465`, tête `baf1e4f`. Lecture seule : ni suite de tests, ni Chromium, ni capture relancés. Quand la lecture laissait un doute précis, je l'ai mesuré avec de petits scripts
node hors du dépôt, qui passent par `bee.fake.ts` et le code du jeu. Même mesure sur la copie de la base (`fabrique/bruts/tmp/base`, dont `gear.ts`, `poses.ts` et
`anchors.json` sont identiques au commit `8012465`).

## Conformité à la demande

**❌ Un manque.** Le brief demande de dire, objet par objet, ce qui « crosses the wings when they beat » (étape 3). Cela n'a été jugé et corrigé que pour le sac et le jetpack (Important 1).

Le reste est conforme :

- 25 objets dans `anchors.json`, 25 modèles au catalogue, les mêmes identifiants : aucun objet portable n'est oublié.
- Banc par le vrai code (`loadBee`, `wear`, `update`), planches avant et après, journal à une ligne par objet, test sans navigateur, passation à jour.
- Les armures et les tenues rouge et verte ne sont ni dans `moteur/public/modeles/` ni dans le catalogue : le jeu ne sait pas les poser. « Hors portée » est exact.

### La correction de `gear.ts:65` et ceux qui utilisent les ancres

| Utilisateur | Constat |
|---|---|
| Vol, Malle, vol libre au plateau, rejeux | Une seule abeille et un seul chemin : `scene.ts:173`, `260`, `302`. Ils reçoivent tous l'ancre corrigée |
| Tasse du café | Position lue dans le JSON du modèle (`bee.ts:35`), pas dans `resolveAnchors` : inchangée, et bien en main sur `repos-A` à `D` |
| Charnières des ailes | Même source (`gear.ts:32`) : inchangées |
| Objet au bord du chemin | `find.ts:43` n'utilise que `loadItem` : pas d'ancre |
| Casque de scooter, doudoune | Seuls réglages inchangés ; bien placés sur les planches d'après |

Rien d'autre ne dépendait de l'ancien décalage.

### Contraintes

- `BUDGET` n'est pas dans le diff ; aucun maillage ajouté à la scène.
- `tenues.html` n'est pas une entrée de la construction (`vite.config.ts` : `index.html` et `admin.html` seulement) et n'est pas dans `moteur/dist`.
- Pas de dépendance, de modèle, de workflow ni d'os nouveaux ; pas de texte pour le joueur ; aucun nom interdit dans le diff.

## Points forts

- La cause commune est trouvée et corrigée à la source, en une ligne, avec un commentaire qui dit pourquoi.
- Sac et jetpack : aucune traversée sur dix instants du battement (2 et 6 sur 10 avant), ni en surplace, au café ou au sommeil. Le jetpack passe à 1 cm.
- Les objets tenus restent au contact de la main dans les cinq poses mesurées.
- Le test charge les vrais modèles et le vrai code, sans simulacre. La poitrine nue passe de 95 % (base) à 40 % : la borne de 45 % aurait bien attrapé le défaut.

## Constats

### Critique

Aucun.

### Important

**1. Les ailes traversent encore sept objets nettement ; deux sont pires qu'avant, et ni le rapport ni la passation ne le disent.**
`moteur/src/bee/anchors.json:16`, `17`, `20`, `21`, `24`, `25`, `38` ; `moteur/src/bee/fit.test.ts:77` ; `docs/passation.md`, « ce qui traverse encore ».

Croisière, dix instants d'un battement, 120 points par aile :

| Objet | Avant : instants, profondeur | Après : instants, profondeur | Verdict du rapport |
|---|---|---|---|
| écharpe | 10/10, 4,8 cm | **10/10, 4,9 cm** | bien |
| casque-scooter | 10/10, 5,2 cm | **10/10, 4,7 cm** | très bien |
| bob | 5/10, 5,2 cm | **8/10**, 4,5 cm (plus souvent) | très bien |
| casquette | 4/10, 1,7 cm | 5/10, 1,9 cm | très bien |
| casque-velo | 5/10, 3,0 cm | 5/10, 3,3 cm | bien |
| casque-audio | 6/10, 7,9 cm | 3/10, 5,9 cm | très bien |
| baguette | **0/10** | **2/10, 2,6 cm** (nouveau) | très bien |

- Cela se voit : `apres/head-pres-1.png`, bob, `dos` et `dessus` (les ailes entaillent le bord) ; `apres/neck-pres.png`, `dos` (elles sortent de l'écharpe).
- **Scénario :** le joueur met le bob ou l'écharpe et regarde son abeille de trois quarts arrière, la vue normale. Les ailes coupent l'objet à chaque battement.
- Le test des ailes ne parcourt que `on('back')` : il ne peut voir ni ces cas, ni la baguette, qui est une régression du réglage d'allure.
- **À nuancer :** les ailes entrent aussi dans le corps nu (jusqu'à 4,6 cm, base du modèle), et elles sont translucides et rapides. Zéro traversée n'est pas forcément le but.
- **Correction :** remettre la baguette hors de l'aile ; pour l'écharpe, le casque de scooter et le bob, essayer le champ `wings` déjà en place, ou écrire dans la passation et le
  rapport qu'on l'accepte ; étendre le test à tous les objets, avec une borne par ancre.

### Mineur

**2. `docs/passation.md`, « Limites connues » : bottes et doudoune se mêlent sans planche aussi.** Le texte dit « quand elle est debout sur une planche ». `apres/poses-A/tenues.png`, ligne
surplace, et `repos-A`, `repos-D`, lignes café, montrent l'orange des bottes à travers le vert. Mesure au café : 11 % de chaque botte dans la doudoune. Scénario : le joueur la voit
ainsi à chaque réveil. Corriger la phrase, ou le réglage.

**3. `anchors.json:35` et `36`, `poses.ts:29` : la planche n'est pas « dans le sens du vol ».** En croisière elle pointe 23° à gauche, le nez 11° vers le bas, et penche à droite.
En virage de 0,5 rad, elle s'incline d'environ 45° à droite et 23° à gauche. Scénario : à droite, on voit surtout le dessous (`apres/planches/tenues.png`, `virage-droite`, `gauche`).
Le jeu monte à 0,8 rad (`camera.ts:78`, `pilot.ts:80`) : jamais regardé. C'est peut-être le style voulu, mais le rapport et la passation annoncent autre chose.

**4. `fit.test.ts:65` à `74` : le test de la planche ne vérifie pas les deux pieds.** `Math.min(...depths)` mélange les deux semelles. Scénario : un pied posé et l'autre
10 cm en l'air, le test reste vert. Aujourd'hui les deux portent (surf pieds nus : -0,2 et +0,8 cm). Mesurer chaque pied à part.

**5. `fit.test.ts:11` : des bornes sans marge, et des nombres du rapport qui les contredisent.** Le casque audio mesure 32,0 % pour une borne de 32 %, alors que le commentaire annonce
« a little room » : un réglage d'un millimètre peut le faire échouer. Le rapport affiche 35 % pour cet objet et 19 % pour la chaussure de course (borne 15 %) : il compte les sommets, le
test compte des points de surface, et rien ne le dit.

**6. `outils/capture.mjs:633` et `635` : `--pose virage` seul écrase la planche de croisière.** Ni le fichier ni l'image ne portent la pose quand il n'y en a qu'une. Scénario :
`--pose virage --vers apres` remplace `apres/head-1.png` par une planche de virage que rien ne distingue. Une pose mal écrite (`--pose sommeille`) donne la croisière, sans erreur.
Toujours écrire la pose, refuser une pose inconnue.

**7. `bee.ts:48` : l'ordinateur mis pendant le café ou le sommeil n'apparaît pas.** Scénario : le joueur ouvre la Malle sur la terrasse, touche l'ordinateur, la carte s'allume et rien ne
change sur elle. C'était déjà le cas de la main droite au café et de la planche ; c'est nouveau pour la main gauche. Choix déclaré par l'agent, mais cet effet-là n'est pas dit.

**8. `anchors.json:26` et `27` : avec un sac, la racine des ailes flotte à 3 cm de la peau** (0,3 cm sans sac). Visible sur `apres/back-pres.png`, `dessus`.

## Ce que les images montrent et que le rapport ne dit pas

- Les ailes dans les chapeaux et l'écharpe (constat 1) ; les bottes dans la doudoune hors des planches (constat 2) ; la planche de biais (constat 3).
- **Manette** : à plat contre l'extérieur du poing, comme collée ; aucun doigt ne la tient (`apres/handR-pres.png`, `face` et `dos`). « Tenue par l'arrière » est généreux.
- **Pot de miel** : posé contre le côté de la main, sans prise (mêmes vues).
- **Lunettes d'aviateur** : la sangle s'écarte nettement des tempes (`apres/face-pres.png`, `dessus`) ; au sommeil elle fait deux boucles de chaque côté de la casquette (`repos-A`, `face`).
- **Écharpe** : l'anneau reste large, décollé du cou à l'arrière et sur sa gauche (`apres/neck-pres.png`).
- **Bonnet de nuit** : la boule de l'antenne droite touche le pompon, de la même couleur ; de face on dirait une seule masse (`apres/allure/head-2.png`).
- Ce que le rapport affirme et que les images confirment : antennes sorties de tous les chapeaux, masque et lunettes hors du visage, pieds entiers dans les baskets et chaussures, doudoune
  fermée devant, canotier à la bonne taille, bottes qui bâillent. Le progrès sur l'avant est net pour presque tous les objets.

## ⚠️ Invérifiable depuis le diff

- **WebGPU et vrai téléphone** : non faits, et le rapport le dit.
- **Le test rouge sur la base** : annoncé « rouge pour les cinq premières », sans trace de la sortie. Je n'ai confirmé que la poitrine (95 % pour une borne de 45 %) et les ailes sur le dos.
- **Vol libre avec une tenue** : même code, mais aucune image avec un objet porté au plateau.
- **La prise de la planche en plein vol** : le fondu de 0,7 s vers la posture debout n'est sur aucune image ; les pieds rejoignent peut-être la planche après elle.
- **`npm test`** : le journal `fabrique/bruts/tmp/test.log` montre 511 réussis sur 511, et `check.log` est vert ; je n'ai pas relancé.

## Verdict

**Conformité : ❌** un manque (constat 1). **Qualité : à corriger**, sur ce seul point important.

La cause commune est juste, sûre pour tous ses utilisateurs, et le résultat est bien meilleur qu'avant. Il reste à traiter ou à déclarer les ailes, dont une régression sur la baguette
et une aggravation sur le bob.
