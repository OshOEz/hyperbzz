# Couche 3 de la collection : les routes

**But :** deux abeilles volent sur deux trajets différents. Une abeille de Saint-Étienne rejoint la ligne de Lyon à Vienne.

**Ensemble :** [2026-12-28-collection-abeilles.md](2026-12-28-collection-abeilles.md), section 5. **Raccords :** [c3-jonctions.md](../../explorations/c3-jonctions.md), sections 1, 2 et 4, qui font règle.

## Ce qui est mesuré le 2026-12-28, sur les lignes de `dev`

| Ligne | Longueur | Où elle arrive | Virage au nœud | Villages |
|---|---|---|---|---|
| `saint-etienne-vienne` | 62 km | Vienne, vers `s` 26 086 de `lyon-valensole` | 10° | Oui |
| `toulon-valensole` | 124 km | Valensole | Trajet direct | Pas encore |
| `roanne-lyon` | 103 km | Lyon, `s` 0 | 2° | Oui ; attend Clermont-Ferrand → Roanne |

**La ville d'essai est donc Saint-Étienne**, et non Marseille : c'est la première à avoir un vrai raccord. Toulon s'ouvre dès que ses villages sont posés, sans code de plus.

## Ce qui est décidé

- **Un trajet a l'identifiant de sa ville.** `referentiel/trajets.json` dit ses morceaux et sa version ; `joinLines`, dans `commun/`, les assemble. Le serveur et la page appellent la même fonction : rien n'est assemblé d'avance sur le disque.
- **`State.lineVersion` devient la version du trajet** de l'abeille. `GET /api/state` garde −1 pour les pages d'avant.
- **La migration de la collection se modifie en place** : aucune entrée de plus.
- **La météo se charge jusqu'à la prochaine halte**, plus une avance, pour l'abeille en vol ; la carte de l'Envol demande le reste quand elle s'ouvre.
- Aucune ligne déjà tracée n'est retouchée ici : un raccord refusé se corrige chez la cartographie.

## Lot A : l'assemblage et le serveur

`commun/journey.ts`, `referentiel/trajets.json` (Lyon et Saint-Étienne), `serveur/world.ts`, `main.ts`, `store.ts`, `weather.ts`. Saint-Étienne passe à `open: true`.

**Finie quand** une abeille de Saint-Étienne et une de Lyon volent en même temps, se posent dans leurs villages et arrivent, sur le serveur seul ; et que le nombre d'appels à la météo d'une journée simulée est écrit.

## Lot B : la page et la carte

`pages/game.ts`, `stream.ts`, `scene/`, `ui/map.ts`. Plus aucun `lyon-valensole` en dur dans le jeu. Passer d'une abeille à l'autre change de trajet, par le fondu de la couche 2. La carte montre toutes les abeilles et le trajet de chacune, celle qu'on regarde en avant.

**Finie quand** on passe dix fois d'une abeille de Lyon à une de Saint-Étienne et que la mémoire revient à son niveau.

## Lot C : le panneau et le poids

`serveur/admin.ts`, `pages/bees.ts`, `ground.ts` : toutes les abeilles, par ville. `serveur/static.ts` : une limite à ce qui reste en mémoire. `Dockerfile` : les carreaux dans une couche à part.

**Finie quand** les compteurs comptent chaque abeille, et que demander tous les carreaux ne dépasse pas la limite.

## Contrôles

Une fois chacun, à la fin du lot : `node outils/check.mjs`, et les seuls parcours touchés. Une relecture courte de la couche. La grande relecture vient après la couche 4, à la demande d'OshOEz.
