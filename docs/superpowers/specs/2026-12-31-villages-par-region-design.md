# Les villages par région — conception (2026-12-31)

**État : demandé par OshOEz (« tous les mêmes villages dans la région correspondante […] on fait avec ce qu'on a »). La règle vient des sections 9 et 12 de la [conception de Valensole](2026-12-28-villages-3d-valensole-design.md). Tout ce qui suit est un choix de l'agent, à valider.**

## La région d'une halte

1. Le département de la commune sous la halte (IGN, `lieux.json`) donne la région.
2. Sept départements sont partagés entre plusieurs villages : 04, 07, 13, 26, 38, 83, 84. Là, le lieu le plus proche de `villages-3d.json` décide, parmi ces seuls villages.
3. Le tableau des départements est dans `outils/regions.mjs`, qui écrit `referentiel/regions.json`. Un essai refuse une halte sans région ou un fichier périmé.

| Style | Halte principale | Région | Haltes |
|---|---|---|---|
| confluence | Lyon | Lyon et la vallée du Rhône | 10 |
| coteaux | Gervans | Vallée du Rhône nord | 4 |
| montelimar | Malataverne | Drôme provençale | 2 |
| comtat | Bédarrides | Comtat Venaissin | 4 |
| durance | Mirabeau | Luberon et Durance | 5 |
| valensole | aucune : décor | Plateau de Valensole | 2 |
| zinc | aucune : décor | Île-de-France | 17 |
| tuffeau | aucune : décor | Centre-Val de Loire | 33 |
| doubs | Hyèvre-Paroisse | Bourgogne-Franche-Comté | 47 |
| beffroi | Don | Hauts-de-France | 16 |
| craie | à poser | Normandie | 19 |
| granit | à poser | Bretagne | 20 |
| bocage | à poser | Pays de la Loire | 22 |
| vosges | Ammerschwihr | Grand Est | 37 |
| estuaire | à poser | Nouvelle-Aquitaine | 19 |
| volcan | Saint-Ours | Auvergne et Forez | 27 |
| alpes | Ambel | Alpes | 20 |
| occitanie | Port-la-Nouvelle | Occitanie | 38 |
| calanque | Aiguines | Côte d’Azur et Provence sud | 19 |
| corse | à poser | Corse | 0 |
| | | **Total** | **361** |

## Ce qui se pose

- **Un fichier par région**, `halte-<région>.glb` : deux maisons, la tour et le devant de l'auberge, tirés des modèles déjà faits, sans nouveau crédit. 1 900 triangles, une seule image. Fabriqué par `explorations/e6-atelier/halte.mjs` ; les pièces choisies sont dans `moteur/src/build/kits.ts`.
- **Les maisons** remplacent les maisons-ruches, sur tous les planchers de `sites.json` (les clairières n'en montraient que trois). **La tour** remplace l'emblème : 6 m au plus, 3,6 m suspendue en l'air ou près du tube. La hauteur est réduite sous le tube. **Une façade** de 3,6 × 3,05 × 0,8 m remplace le mur de planches de l'auberge, plus mince quand l'engin se pose derrière ; l'auvent violet, la terrasse, l'engin et ce qui porte les planchers restent.
- **L'échelle** est celle du plancher : 3,2 × 3,6 × 2,2 m pour une maison. Une porte y fait 0,8 à 1 m environ, comme celles des maisons-ruches.
- **Le Volcan** est éclairci deux fois à la cuisson (`LIGHTER`, `halte.mjs`) : son basalte virait au noir.
- **La nuit** : deux lampes par pièce, celles de la fiche du style, et la lumière de la région.
- **Le dessin** : toute la halte est une seule géométrie (static batching), un appel de plus et un pour son ombre ; pas d'ombre en vol libre.
- **En attendant, ou en cas d'échec**, les maisons-ruches restent. L'entrée et la sortie attendent les bâtiments comme elles attendent le paysage.

Cinq régions (craie, granit, bocage, estuaire, corse) ont un style minimal : pièces, lampes, lumière par défaut. Aucune ligne ne passe en Corse : son fichier est prêt, sans halte.
