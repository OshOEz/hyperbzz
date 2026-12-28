# La route 2 passe au Mac mini : consigne pour le chef de la cartographie

**Décision d'OshOEz, 2026-12-28.** `sens-auxerre`, `auxerre-chalon` et `chalon-lyon` étaient réservées à l'autre machine. **Tu les prends, avant toutes les autres routes à faire.** Sans elles, Paris, Rouen, Amiens, Lille, Le Havre, Reims, Dijon et tout l'est derrière Dijon et Besançon ne rejoignent pas Valensole.

## 1. Ce que tu fais, dans l'ordre

1. **Vérifie que personne ne l'a commencée** : aucune branche `feat/reseau-sens-auxerre`, `feat/reseau-auxerre-chalon` ni `feat/reseau-chalon-lyon` sur `origin`. S'il y en a une, arrête-toi là et dis-le à OshOEz.
2. **Finis les routes déjà commencées**, sans rien jeter.
3. **Pose les nœuds `auxerre` et `chalon`**, comme les autres (`CHEF.md`, section 3) : retrouvés dans les données de l'IGN, relus par un agent neuf, sur une petite branche `feat/reseau-noeuds-saone` tirée de `origin/dev`, avec sa PR. OshOEz t'autorise à ajouter ces deux lignes à `noeuds.json`, et elles seules.
4. **Fais les trois routes en premier**, de front si tu as la place :

   | Ordre | Route | Tronçons | Km estimés |
   |---|---|---|---|
   | 1 | `chalon-lyon` | Chalon-sur-Saône → Mâcon → Lyon | 118,3 |
   | 2 | `auxerre-chalon` | Auxerre → Chalon-sur-Saône | 156,1 |
   | 3 | `sens-auxerre` | Sens → Auxerre | 52,1 |

   `chalon-lyon` passe d'abord : elle sert à Paris, mais aussi à Dijon et à Besançon (choix de l'agent).
5. **Reprends ensuite l'ordre de la file.** `dijon-chalon`, `besancon-chalon` et `troyes-auxerre` n'attendent plus que tes nœuds.
6. **Mets à jour `file.md`** : la section « L'autre machine : la route 2 » devient la tête de ta liste, et une ligne s'ajoute aux décisions. Une ligne au journal, le tout sur `reprise-carto`. OshOEz t'autorise cette modification, et elle seule.

## 2. Les sens d'arrivée

Règle entière dans `2026-12-28-caps-aux-noeuds.md` : finir à moins de 30° du cap dont repart la suite.

- **`chalon-lyon` arrive à Lyon au cap 170°** (sud).
- **`sens-auxerre` part de Sens** dans la direction où `paris-sens` y arrive : mesure-la sur la ligne.
- À Auxerre et à Chalon, accorde tes propres routes entre elles.

## 3. Ce qui ne change pas

La méthode, la relecture par un agent neuf, une branche et une PR par route, aucune fusion par toi, aucune poussée sur `dev` ni sur `main`.
