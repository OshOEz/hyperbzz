# Licence des contenus

Tout ce qui n'est pas du code dans ce dépôt (tronçons de paysage, modèles 3D, images,
textes du jeu, documents) est mis à disposition sous licence
**Creative Commons Attribution 4.0 International (CC BY 4.0)**.

- Résumé : https://creativecommons.org/licenses/by/4.0/deed.fr
- Texte légal : https://creativecommons.org/licenses/by/4.0/legalcode.fr

Tu peux partager et adapter ces contenus, y compris à des fins commerciales, à condition
de créditer « Hyperbzz et ses contributeurs » et d'indiquer les modifications apportées.

Le code est sous licence MIT : voir [LICENSE](LICENSE).

## Modèles 3D

L'abeille du jeu (`moteur/public/modeles/abeille-r3a-athlete-t3.glb`), son fichier d'articulations et ses 25 accessoires
(`moteur/public/modeles/acc-*.texture.glb`) sont sous CC BY 4.0. Mention à garder : « Générés avec Meshy, puis modifiés ». Son squelette de 16 os est celui du projet ;
aucun squelette ni aucune animation de Meshy n'est dans ce dépôt. Détail dans
[`moteur/public/modeles/SOURCES.md`](moteur/public/modeles/SOURCES.md). Le catalogue des 200 accessoires
(`referentiel/accessoires.json`) et les silhouettes du Sac à dos sont écrits par le projet, sous la même licence.

## Polices

Sofia Sans Condensed (© 2019 The Sofia Sans Project Authors) et Gentium Book Plus (© 2003-2023 SIL International, noms réservés
« Gentium » et « SIL ») ne sont pas sous CC BY 4.0 : elles gardent leur licence, la SIL Open Font License 1.1. Les textes de
licence et l'origine de chaque fichier sont dans [`moteur/public/polices/`](moteur/public/polices/SOURCES.md).

## Marques

Les marques ne sont pas sous licence CC BY 4.0. Le sigle de Nobori Partners
(`explorations/e6-atelier/site/marques/`) ne peut pas être réutilisé sans l'accord de son
titulaire : voir [MODELES.md](explorations/MODELES.md).

## Données tierces

Les tronçons, la ligne, ses lieux et ses emplacements d'objets sont fabriqués à partir de données publiques de l'IGN et de
l'ASP, sous [Licence Ouverte 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/) (Etalab).
Si tu les reprends, garde ces mentions. Données transformées par Hyperbzz ; ni l'IGN ni l'ASP ne
cautionnent ce projet.

| Donnée | Producteur | Sert à |
|---|---|---|
| RGE ALTI® | IGN | Tracé, altitude de vol, dénivelés, relief des carreaux et du lointain |
| MNH LiDAR HD | IGN | Altitude de vol au-dessus des arbres et des toits, arbres des carreaux, emplacements d'objets |
| MNS corrélé | IGN | La même chose, dans les trous du LiDAR HD seulement |
| BD TOPO® | IGN | Cours d'eau, plans d'eau, bâtiments, bois, haies, routes, emplacements d'objets |
| ADMIN EXPRESS COG | IGN | Communes et population |
| RPG 2025 | ASP et IGN | Parcelles cultivées, dont la lavande |

Les dates d'édition sont dans [`referentiel/SOURCES.md`](referentiel/SOURCES.md). Le tronçon d'essai de
l'exploration E3 a [ses propres sources](explorations/e3-troncon/SOURCES.md).

La météo enregistrée dans `serveur/scenarios/` vient d'[Open-Meteo.com](https://open-meteo.com/), à partir des
modèles de Météo-France, sous licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Lieu, date et
adresse d'appel dans [`serveur/scenarios/SOURCES.md`](serveur/scenarios/SOURCES.md).
