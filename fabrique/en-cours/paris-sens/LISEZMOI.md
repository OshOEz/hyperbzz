# Carreaux de `paris-sens`, en attente du reste

207 carreaux finis (22,1 Mo) sur les 503 à fabriquer ; 8 autres sont déjà dans `referentiel/carreaux/`, communs avec `chartres-paris`. Il en
manque 296, et 47 carrés lointains sur 93.

Ils sont ici et pas dans `referentiel/carreaux/` parce que les essais refusent, à raison, un carreau publié qu'aucune ligne complète ne demande. Leur
format et leurs bords, entre eux et avec les carreaux publiés, sont contrôlés : aucun écart.

Pour finir, depuis la racine du dépôt :

```sh
git mv fabrique/en-cours/paris-sens/carreaux/*.json referentiel/carreaux/
git rm fabrique/en-cours/paris-sens/LISEZMOI.md
python3 fabrique/make.py carreaux paris-sens   # garde les carreaux présents ; à relancer s'il est coupé
```

La commande finit par écrire `carreaux.json` et `emplacements.json` dans `referentiel/lignes/paris-sens/`. Tant qu'ils manquent, la route
n'est pas jouable et `npm test` ne contrôle que sa ligne.
