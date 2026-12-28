# Hyperbzz

Un jeu web contemplatif : ton abeille traverse la France par un hyperloop à abeilles,
jusqu'à la lavande du plateau de Valensole.

> **État du projet : jouable, en développement.** Une abeille peut déjà naître et voler, de
> halte en halte, de Lyon à Valensole. Le départ de Paris et le combat restent à faire.

## L'idée

Chaque février, plus de 2 millions de ruches sont amenées par camion en Californie pour
polliniser les amandiers. Et si les abeilles y allaient seules, par hyperloop, vers leur
terre promise ? Hyperbzz transpose l'idée en France : chaque voyage d'abeille est une
« O-BEE-SSÉE ».

- Tu crées une abeille en 3D, tu la personnalises, tu reçois un numéro secret qui est sa
  seule clé.
- Elle part de ta commune, rejoint la ligne Paris → Lyon → Valensole et vole à 25 km/h, de jour
  comme de nuit, poussée ou freinée par le vent réel. Le voyage dure plusieurs jours.
- Tu choisis chacune de ses haltes, parmi les villages abeilles que son nectar permet d'atteindre ;
  elle y vole seule, puis se repose à l'auberge.
- Tu reviens la voir quand tu veux : ses stats, son journal de bord, et le paysage stylisé
  qu'elle survole, fabriqué à partir des vrais lieux et affiché sous la vraie météo.
- Tu déplaces les nuages et les arbres du bout du doigt.
- Prévu pour plus tard : un mode combat facultatif, où ton abeille enfile une armure.

## Comment c'est construit

```
Vraies données (relief IGN, sol, rivières, vues du ciel)
        │
   [ Fabrique ] ──► [ Référentiel ] ──► [ Moteur 3D ] ◄── doigt du joueur
        ▲                                    ▲
        │ « il me faut le km 312 »           │ position, journal de bord
   [ Serveur de jeu ] ◄── [ Sources : météo, données externes, scénarios de test ]
```

| Pièce | Rôle | Technique |
|---|---|---|
| Fabrique | Transforme les vraies données en tronçons de paysage | Python |
| Référentiel | Range les tronçons, les familles d'objets, les lignes | Fichiers versionnés |
| Moteur 3D | Affiche le monde dans le navigateur, lui applique la météo | TypeScript, three.js |
| Serveur de jeu | Fait avancer les abeilles, tient leur journal de bord | TypeScript, PostgreSQL |
| Sources | Météo réelle, données extérieures, scénarios de test | — |

Le détail est dans le
[document d'orientations](docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md).

## Contribuer

Le projet est ouvert : idées, corrections et PR sont bienvenues. Lis d'abord
[CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

- Code : [MIT](LICENSE).
- Tronçons, modèles 3D et autres contenus : [CC BY 4.0](LICENSE-CONTENU.md).
