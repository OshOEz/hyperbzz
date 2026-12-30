# Relecture de `bordeaux-agen`

Relue le 2026-12-30, au commit `855ae9a1`. **Verdict : approuvée.** Aucun défaut critique, aucun important, cinq mineurs.

## Les défauts

**Critiques** : aucun.

**Importants** : aucun.

**Mineurs**

1. **Km 0 à 23,3 : la Garonne n'est pas annoncée.** `lieux.json` compte 79 eaux, et la première est au km 23,3 ; or on vole sur le fleuve dès le km 0,5. Cause : `WIDTHS`, dans `fabrique/line.py`,
   ne connaît que « Entre 15 et 50 m » et « Plus de 50 m » ; la BD TOPO range ici le fleuve dans « Entre 50 et 250 m » et « Entre 250 et 1250 m » (56 tronçons lus, tous permanents). L'eau est bien
   dessinée, seul son nom manque. C'est un défaut de la fabrique, que la route n'a pas le droit de corriger. Le rapport donne « 79 eaux » sans voir ce trou : à y ajouter, et à signaler **À TRANCHER**.
   Les autres grands fleuves peuvent être touchés ; je ne l'ai pas mesuré.
2. **Km 182,0 : le pont de Camélat est rasé.** Le vol passe à 3,2 m au-dessus du tablier que dessine le jeu, donc à 2,4 m du haut du parapet. Le tube a 1,5 m de rayon : il reste environ 0,9 m. Rien
   n'est traversé, mais c'est la plus petite marge de la route : 5,3 m au pont d'Arcins, 10 m ou plus partout ailleurs. Ni dit ni regardé dans le rapport.
3. **Km 171,2 : Clermont-Dessous n'est pas cité.** Ce village perché sur la rive droite est à 2,2 km de la ligne, le plus beau lieu manqué à moins de 5 km. Il manque à « Laissés de côté » dans la
   feuille de route. Y aller n'est pas demandé : il ne reste que 2,5 km de longueur permise.
4. **Km 3,6 à 14 et 16,7 à 22,9 : deux longs plats à 5,5 m de l'eau**, et 11 849 m sans objet à partir du km 0,6. Le rapport le dit déjà. Le tracé suit bien le fleuve et ses îles ; reste un début de
   voyage pauvre en choses à prendre, à juger en volant.
5. **Km 97,98 : 147 appels de dessin pour 150.** Le rapport le dit. Remesuré tous les 20 m du km 97,5 au km 98,5 : toujours 147, aucune pointe cachée entre les pas de 100 m.

## Ce que j'ai vérifié

**1. Le contrôle du tracé.** `make.py trace` passe, code 0, et rend les valeurs du rapport : 184,6 km, 1,58 ; 1 950 m tout droit ; 71 % sur les fils ; 67 lieux en 57 endroits, un tous les 3,2 km, 11,9 km au plus.

**2. Le nœud.** `raccords.py` : cap 141 à l'arrivée, 134 au départ d'`agen-toulouse`, soit **7 degrés**. Règle tenue. Le nœud de Bordeaux n'a encore aucune arrivée à comparer.

**3. Le tracé sur la carte**, en huit morceaux. Ce n'est pas une règle posée sur la carte : la ligne suit la Garonne et ses îles, tourne autour de la butte d'Yquem, monte à Sainte-Croix-du-Mont, prend le canal sous
Meilhan, passe le pech de Berre par le haut, puis les collines de l'Albret. Les raccourcis (boucles de Portets, de Caudrot, de Fauillet) sont dits. Autres lieux proches et laissés : Rions, bourg clos, à 0,7 km du km 29 ;
la flèche Saint-Michel, à 350 m, dite dans la feuille ; Vianne, dite aussi.

**4. Dix lieux tirés au hasard**, relus par leur clé dans la BD TOPO : nom, nature et commune justes pour les dix.

| Lieu | Nature IGN | Ce qu'en dit la feuille |
|---|---|---|
| Château Fourney, Latresne | Château | Juste |
| Île de Renon, Portets | Île | Juste ; elle touche bien la rive gauche sur la carte |
| Église Notre-Dame de Lestiac | Église | Juste |
| Château Lafaurie-Peyraguey | Château | Juste ; il est à Bommes, la feuille ne donne pas de commune |
| Château de Taste, Sainte-Croix-du-Mont | Château | Juste |
| Église du prieuré de La Réole | Église, « Église Abbatiale Saint-Pierre » | Juste |
| Église Saint-Cybard de Meilhan | Église | Juste |
| Pont-canal de Tord | Pont-canal, « Aqueduc de Tord » | Juste |
| Château du Grava, Lavardac | Château | Juste |
| Pont Vieux de Nérac | Pont | Juste |

**5. Le vol.** Pente de 15 % au plus, 2 316 m de montée, virages de 42 degrés au km 134,2 et de 37 au km 164,9 : comme au rapport. Aucun toit traversé. 26 m sous des cimes, en trois endroits (km 56,9, 85,0 et 170,7), 1,6 m
au pire : négligeable. Aucun tablier de pont traversé. Les six images de la PR et huit autres captures du traceur, regardées : aucun trou, aucune marche, aucun vol dans les arbres. Les rubans clairs au milieu de
l'eau sont bien là (km 5, 117,3 et 183,6) ; c'est un défaut du moteur, dit au rapport.

**6. Le budget**, relancé :

| Km | Pas | Triangles, au pire | Appels, au pire | Vues au-dessus |
|---|---|---|---|---|
| 92 à 102 | 100 m | 352 042 (km 96,8) | 147 (km 97,98) | 0 |
| 97,5 à 98,5 | 20 m | 318 962 (km 98,48) | 147 (km 97,98) | 0 |
| 65,8 à 66,8 | 20 m | 364 173 (km 66,28) | 121 (km 66,46) | 0 |

Le rapport donne 363 240 triangles au km 66,3 : le pas plus fin en trouve 933 de plus, sans conséquence.

**7. Les fichiers.** 668 fichiers, tous ajoutés, aucun modifié : 588 carreaux, 61 carrés lointains, les dix fichiers de la ligne, les neuf de `docs/reseau/bordeaux-agen/`. Rien hors de la section 7 du chef. Aucun nom de personne vivante,
aucun chemin personnel, aucun nom de machine. Les sources, leurs dates et la correction de `488_6340` sont dites, et `bilan.py` rend les mêmes dates et les mêmes comptes. Les images et textes pèsent 1,3 Mo pour 1,5 permis.

**8. Les villages.** `villages.mjs --controle` : « 9 villages, every check holds », code 0. Jamais deux fois la même sorte de suite, ni avec le `barge` qui ouvre `agen-toulouse`. Répartition 44 %, 44 % et 11 % : dans la fourchette. Un seul
écart à la proposition, `roofs` à Meilhan, permis et expliqué. Les neuf noms sont uniques dans tous les arbres présents sur cette machine, sans nom de personne ni marque, et la BD TOPO ne connaît aucun lieu
de ce nom : le doute du rapport sur `Mas-des-Alvéoles` et `Pech-du-Dard` est levé. L'arrivée recopie bien le premier village d'`agen-toulouse`. Les neuf vues de dessus, refaites et regardées : aucun plancher mal posé.
`planchers.mjs` : « free » partout, 278 boîtes au plus.

## Ce que je n'ai pas vérifié

- La route n'a pas été volée ; je n'ai refait aucune capture, j'ai regardé celles du traceur.
- Aucune image du pont-canal d'Agen ni du pont de Camélat.
- `node outils/check.mjs` n'a pas été relancé ; le journal du traceur dit « all good ». `dev` a avancé depuis : à reprendre avant de pousser.
- Le budget hors des douze kilomètres remesurés, et les vues tournées.
- Les détails dits de mémoire dans la feuille de route, qu'elle liste elle-même.

**approuvée**
