# Lyon → Valensole

Les seize villages de la route, au tracé 2 (2026-12-29), qui passe par les vrais lieux des photos : `docs/villages/lieux.md`. Les sortes sont celles de la règle (`node outils/villages.mjs lyon-valensole --options`), sauf six, ci-dessous ; les places sont dans `sites.json`.

Répartition : 7 villages en bas (44 %), 7 entre deux (44 %), 2 en l'air (13 %) ; huit sortes sur huit, jamais deux fois la même de suite.

## Les sortes posées à la main

La conception permet un écart par route. Le nouveau tracé en demande six, tous des choix de l'agent : la règle ne connaît ni les villages dessinés en 3D, qui se posent au sol, ni le dessin des maisons, que l'essai du moteur vérifie.

**Lyon** (0 km) n'est pas un écart : c'est la clairière de la règle sur le vrai sol. Depuis que son village en 3D a modelé la rive, `--options` y lit une vire, et décale ses propositions pour les haltes suivantes ; la clairière est gardée.

- **Andancette** (59,3 km, `sarras`). Écart lampion : la règle dit clairière, mais Gervans, juste après, en est une.
- **Gervans** (74,4 km, `tain`). Écart clairière : la règle dit lampion ; le village dessiné se pose au sol.
- **Saulce-sur-Rhône** (123,8 km, `loriol`). Écart pilotis : la règle dit péniche, qui est à Mérindol.
- **Malataverne** (148,1 km, `montelimar`). Écart clairière : la règle dit cime ; le village dessiné se pose au sol.
- **Saint-Paul-Trois-Châteaux** (163,4 km, `trois-chateaux`). Écart cime : la clairière est un trou entre des arbres de 10 m, la vue y serait dans les feuilles.
- **Mérindol** (243,3 km, `merindol`). Écart péniche : la règle dit pilotis ; les maisons sur pilotis, une fois dessinées, touchent les arbres de la rive.

**Mirabeau n'a plus le grand mât**, un choix d'OshOEz, à lui faire confirmer : au point de vue de la photo, le mât dessiné heurte le versant. Il est à Cavaillon.
