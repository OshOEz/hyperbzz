# Sources de l'essai bêta semi-réaliste

## Le tronçon et le relief lointain

Fichiers inchangés, copiés de `explorations/assemblage/`. Mentions : voir
[`../e3-troncon/SOURCES.md`](../e3-troncon/SOURCES.md). Relief lointain : RGE ALTI®, IGN, extrait le
2026-12-26, Licence Ouverte 2.0.

## La photo aérienne, retirée de la page

OshOEz n'a pas retenu l'habillage « Semi-réaliste + orthophoto » (2026-12-26) : le fichier
`site/data/orthophoto-valensole.jpg` (457 Ko) est retiré. Il reste visible dans les captures
`captures/*-orthophoto.jpg` et `captures/comparaison.jpg`, d'où cette mention obligatoire :

```text
BD ORTHO®, IGN, millésime 2024 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-ORTHO
Licence Ouverte / Open Licence 2.0 (Etalab). L'IGN ne cautionne pas ce projet.
```

- Millésime : celui que donne [E2](../../docs/explorations/e2-donnees-ign.md) pour le département 04.
  Le service ne donne pas la date de prise de vue de cette image.
- Extraite le 2026-12-26, sans clé, par le service WMS de la Géoplateforme ; aucune retouche.
- Pour la retrouver : l'adresse ci-dessous, ou l'historique Git de ce dossier.
- Emprise : celle du tronçon, 2 km × 1 km, en Lambert-93 ; 2 048 × 1 024 pixels, soit environ 1 m.

```text
https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&STYLES=&CRS=EPSG:2154&BBOX=940000,6308500,942000,6309500&LAYERS=ORTHOIMAGERY.ORTHOPHOTOS&FORMAT=image/jpeg&WIDTH=2048&HEIGHT=1024
```

## Tout le reste

Aucune autre image : herbe, terre, galets, feuilles, fleurs, tuiles et enduit sont calculés par le
code. L'abeille vient de `explorations/assemblage/site/modeles/`, sous CC BY 4.0
([`../MODELES.md`](../MODELES.md)).
