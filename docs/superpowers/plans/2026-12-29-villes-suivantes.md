# Toulon, Grenoble et Annecy d'abord : consigne pour le chef de la cartographie

**Décision d'OshOEz, 2026-12-29** : ces trois villes passent en priorité. Tu ne changes ni ta méthode, ni tes règles, ni ce qui est déjà commencé.

## 1. Ce que tu fais

1. **Fais entrer dans `dev` les villages de `toulon-valensole` et de `sisteron-valensole`**, avant toute nouvelle route. D'après ton journal du 2026-12-29 à 6 h 23, ils sont posés, relus et approuvés sur `feat/reseau-villages`.
   Toulon s'ouvre avec le premier ; Grenoble et Annecy avec le second.
2. **Pousse `feat/reseau-villages` sur GitHub** si ce n'est pas fait : le 2026-12-29 au matin, la branche n'y était pas.
3. **Vérifie La Chartreuse**, sur `annecy-grenoble` : ton journal du 2026-12-29 à 1 h 16 la dit dans une forêt, à déplacer. L'abeille d'Annecy y passe.
4. **Ajoute une ligne au journal** quand les trois routes sont prêtes dans `dev`, puis reprends ta file dans l'ordre d'avant.

## 2. Ce qui attend le oui d'OshOEz

Ne le tiens pas pour acquis : il te le donne lui-même en te transmettant ce fichier, ou pas.

- **Les deux corrections d'une ligne dans `outils/`** que ton journal signale. Celle qui touche les villages bloque Toulon, Grenoble et Annecy.
- **Le plafond d'un village à 320 boîtes au lieu de 280**, dans `moteur/src/scene/village.ts` (`CAP.other`). Il est déjà à 320 sur `feat/collection` : écris exactement la même valeur, et les deux branches se rejoindront sans conflit.

## 3. À savoir

- Une ville s'ouvre dans le jeu quand **toutes** les routes de son trajet ont leurs villages dans `dev`. C'est l'agent de la collection qui l'ouvre, pas toi : ne touche ni à `referentiel/trajets.json` ni à `referentiel/villes.json`.
- Montpellier, Nice, Dijon, Besançon, Mulhouse et Limoges ont déjà tout ce qu'il faut dans `dev` : rien à faire de ton côté, sauf Valdieu (`mulhouse-besancon`), que ton journal dit au-dessus de 320 boîtes et à avancer de 20 m.
- À Mauzun et à Olliergues (`clermont-saint-etienne`), l'abeille frôle ou traverse une planche ou une corde pendant une longue sortie. Ne déplace rien : la correction se cherche d'abord dans le moteur.
