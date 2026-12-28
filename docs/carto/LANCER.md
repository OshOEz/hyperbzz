# Lancer la cartographie sur le Mac mini

Pour OshOEz. Compte une demi-heure jusqu'au premier agent au travail, téléchargements compris (estimation).

## 1. Ce qu'il faut

| Quoi | Combien |
|---|---|
| Mac à puce Apple, macOS, branché au secteur | 16 Go de mémoire conseillés ; un programme de fabrication en prend 0,7 au plus haut mesuré |
| Place disque | 60 Go libres pour trois routes de front (environ 35 Mo de téléchargements par km, effacés après chaque PR ; estimation) |
| Homebrew | <https://brew.sh> |
| Node 22.18 ou plus récent, Python 3.13 ou plus récent, git, gh | essayé avec Node 26.10 et Python 3.14.7 |
| Claude Code | avec un abonnement qui donne Opus, connecté par ton compte claude.ai |
| GitHub | ton compte, avec le droit de pousser sur `OshOEz/hyperbzz` |

## 2. Installer, une fois

Une ligne à la fois :

```sh
brew install git gh node python
gh auth login
gh auth setup-git
git clone --single-branch --branch reprise-carto https://github.com/OshOEz/hyperbzz hyperbzz-carto
cd hyperbzz-carto
git remote set-branches origin reprise-carto dev 'feat/reseau-*'
git fetch origin
git config core.hooksPath .githooks
git config user.name OshOEz
git config user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
echo 'arbres/' >> .git/info/exclude
npm ci
npx playwright-core install chromium
node outils/check.mjs
git push --dry-run origin reprise-carto
```

- À `gh auth login`, choisis GitHub.com, HTTPS, puis le navigateur.
- La fabrique n'a aucune dépendance Python à installer : la bibliothèque standard suffit.
- `node outils/check.mjs` doit finir par `all good` (2 à 6 minutes). Sinon, ne lance rien : montre-moi son message.
- La dernière ligne ne pousse rien. Elle relance le contrôle et vérifie que ton compte a le droit de pousser.

## 3. Lancer

Depuis le dossier `hyperbzz-carto` :

```sh
caffeinate -is claude --model opus --permission-mode auto --remote-control carto "/loop 1h Tu es le chef de la cartographie : lis docs/carto/CHEF.md et continue sa boucle."
```

- `caffeinate` empêche le Mac de s'endormir. Laisse la fenêtre ouverte.
- Au premier lancement, Claude Code demande si tu fais confiance au dossier : réponds oui.
- `/loop 1h` le réveille chaque heure : c'est ce qui le fait repartir après une limite d'usage du compte.

**Si rien ne démarre seul**, tape cette phrase dans la fenêtre :

> Tu es le chef de la cartographie : lis docs/carto/CHEF.md et commence.

En dix minutes environ, le journal doit gagner une première ligne (étape 4).

## 4. Suivre depuis une autre machine

- **Le journal**, une ligne par événement : <https://github.com/OshOEz/hyperbzz/blob/reprise-carto/docs/carto/journal.md>
- **Les routes finies**, une PR chacune : `gh pr list --repo OshOEz/hyperbzz --search "head:feat/reseau-"`
- **La conversation elle-même** : `--remote-control` l'ouvre dans claude.ai et dans l'application, sous le nom « carto ».

Ce que le chef attend de toi porte la mention **À TRANCHER** dans le journal.

Pour changer l'ordre des routes, modifie `docs/carto/file.md` sur `reprise-carto` (GitHub suffit) : le chef le relit avant chaque route.

## 5. Arrêter et reprendre

- **Arrêter proprement** : écris « Arrête proprement la cartographie » dans la session, attends sa ligne « ARRÊT » dans le journal, puis quitte
  par `/exit` (sans cela, un réveil resté en place ne ferait rien : il voit que l'arrêt est demandé). À distance : ajoute la ligne `ARRÊT` en tête de `docs/carto/file.md` ; il la voit au réveil suivant, dans l'heure.
- **Arrêter d'un coup** (fenêtre fermée, coupure de courant) : rien n'est perdu, un carreau fini reste sur le disque.
- **Reprendre** : la commande de l'étape 3, dans le même dossier. Retire d'abord la ligne `ARRÊT` si tu l'as mise.
- **Si le journal ne bouge plus depuis trois heures**, regarde la session, puis relance la commande de l'étape 3.

## Non vérifié

- Rien de ceci n'a tourné sur le Mac mini. Le clone d'une seule branche, `set-branches`, `check.mjs` et la création d'un arbre de travail ont
  été essayés sur un autre Mac ; `brew install`, `gh auth login`, l'installation de Chromium et le `git push --dry-run` ne l'ont pas été.
- La commande de l'étape 3 : ses options existent dans Claude Code 2.1.358, mais elle n'a pas été lancée. La reprise seule après une limite
  d'usage, et le temps que tient `/loop`, ne sont pas mesurés.
- La place disque et les durées sont des estimations tirées de Paris → Sens.
