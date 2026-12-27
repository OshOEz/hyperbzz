# E3 : fabriquer un tronçon et le peser

Code jetable de l'exploration E3. Résultats : `docs/explorations/e3-poids-troncon.md`.

Il faut Python 3.13 et Node (pour brotli seulement). Aucun module à installer.

```bash
python3 generator.py          # tronçon de Valensole, trois largeurs, toutes les formes
python3 generator.py --line   # 32 tronçons, un tous les 20 km de Paris à Valensole
```

Le premier lancement télécharge les données (une requête par seconde au plus) : environ
40 secondes pour le premier appel, 7 minutes pour le second. Ensuite tout est relu dans
`bruts/`, qui pèse environ 380 Mo. Ne commite jamais ce dossier.

| Fichier | Contenu |
|---|---|
| `generator.py` | Télécharge, découpe, écrit les formes, se contrôle, pèse |
| `troncon-valensole.json` | Le tronçon d'exemple : 2 km × 1 km, forme recommandée |
| `controle.jpg` | Le même tronçon relu et vu de dessus |
| `capture.cjs` | Transforme `bruts/controle.svg` en image |
| `SOURCES.md` | Mentions à garder avec le tronçon |

Refaire l'image (`bruts/controle.svg` s'ouvre aussi dans un navigateur) :

```bash
NODE_PATH=<dossier contenant playwright-core> node capture.cjs bruts/controle.svg controle.jpg
```
