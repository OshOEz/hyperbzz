# Arriver dans le bon sens à un nœud : consigne pour le chef de la cartographie

**2026-12-28.** Complète [l'ordre des routes](2026-12-28-ordre-des-routes.md). Une seule chose change dans les tracés : **la direction des dernières centaines de mètres**. À appliquer d'abord à `saint-etienne-vienne` et `montpellier-avignon`.

## 1. Pourquoi

Le jeu mettra les routes bout à bout : l'abeille de Saint-Étienne vole `saint-etienne-vienne`, puis continue sur `lyon-valensole` depuis Vienne, sans s'arrêter. Si la première arrive au nœud dans une direction et que la seconde en repart dans une autre, l'abeille vole de travers et le tunnel se plie. Mesuré dans [c3-jonctions.md](../../explorations/c3-jonctions.md) : au-delà de 60°, le jeu refusera le raccord.

## 2. La règle

**Une route finit à moins de 30° du cap dont repart la route suivante vers Valensole. 60° est la limite dure.** Les deux caps se mesurent entre le nœud et le point situé à 100 m, depuis le nord vrai.

| Nœud | La suite repart au cap | Routes qui y arrivent |
|---|---|---|
| `vienne` | **206°** (sud-sud-ouest) | `saint-etienne-vienne` |
| `avignon` | **155°** (sud-sud-est) | `montpellier-avignon` |
| `manosque` | **53°** (nord-est) | `marseille-manosque` |
| `lyon` | **170°** (sud) | `roanne-lyon`, `chalon-lyon` |
| `paris` | **166°** (sud-sud-est) | `rouen-paris`, `amiens-paris` |

- **Aux autres nœuds** (Sisteron, Grenoble, Amiens, Saint-Étienne, Carcassonne, Narbonne, Montpellier…), la même règle vaut entre tes propres routes : compare la fin de l'une et le début de la suivante.
- **À `valensole`, rien à faire** : le voyage s'y termine.

## 3. Ce que tu fais

1. **Mesure** les caps d'arrivée et de départ des routes déjà dessinées, à chaque nœud ci-dessus et entre elles.
2. **Sous 30°** : rien. **Entre 30° et 60°** : corrige si la ligne se refait de toute façon, sinon note-le dans le rapport de la route. **Au-delà de 60°** : reprends la fin du tracé.
3. **Le virage se prend dans le tracé, en amont du nœud**, avec les règles du cahier (pas de virage de plus de 30° entre deux points). Le nœud ne bouge pas. `lyon-valensole` et `paris-sens` non plus.
4. **Garde les carreaux déjà faits** ; refais la ligne et ajoute les carreaux qui manquent.
5. **Donne cette règle à tes prochains traceurs et relecteurs**, et ajoute une ligne au journal avec les caps mesurés. Le kit, lui, ne change pas.

Deux pistes, à toi de juger (choix de l'agent) :

- **Vienne** : à vol d'oiseau, Saint-Étienne arrive environ 130° à côté. Suivre le Gier jusqu'à Givors puis descendre le Rhône fait arriver par le nord, donc dans le bon sens.
- **Avignon** : à vol d'oiseau, Nîmes arrive environ 85° à côté. Il faut arriver au nœud par le nord-ouest.
