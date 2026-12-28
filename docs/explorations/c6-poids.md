# C6 — Où ranger les carreaux (recherche R7)

Date : 2026-12-28. Statut : proposé, à trancher par OshOEz. 1 Mo = 1 000 000 octets. Toutes les pages citées ont été lues le
2026-12-28. Les recommandations sont des « choix de l'agent ».

## 1. La réponse

**Laisser les carreaux dans git, et ne rien déménager maintenant.**

1. **Le chiffre de 1,3 à 1,7 Go est le poids décompressé.** Git compresse : le même contenu y prend **0,4 à 0,5 Go**. GitHub conseille
   moins de 1 Go et recommande fortement de rester sous 5 Go.
2. **Le seuil : 1 000 000 Ko** à la commande `gh repo view --json diskUsage`. Elle répond 72 842 aujourd'hui. La regarder aussi avant de refaire tous
   les carreaux d'un coup (nouveau format) : la France entière refaite ajoute jusqu'à 0,5 Go.
3. **Au seuil, passer au paquet attaché à une version** (GitHub Releases), une archive par ligne : gratuit, sans compte de plus.
4. **Attendre coûte peu** : environ 8 Mo de plus, pour toujours, dans un clone complet, par 100 km ajoutés. On peut déménager plus tard sans
   réécrire l'historique ; un contributeur évite alors le passé avec `git clone --depth 1`.
5. **Ce qui gênera avant git, c'est la copie décompressée** : la mémoire du serveur, l'image de production et les copies de travail
   (section 3). Changer de rangement ne règle pas tout cela ; deux petites corrections, si.

## 2. Les options comparées

Pour la France des 35 villes : 1,7 Go décompressé, 0,5 Go compressé, 23 000 fichiers.

| | (a) Dans git | (b) Git LFS | (c) Paquet attaché à une version | (d) Stockage objet | (e) Dépôt git séparé |
|---|---|---|---|---|---|
| **Coût par mois** | 0 | 0 jusqu'à 10 Gio gardés et 10 Gio téléchargés ; puis 0,07 $ et 0,0875 $ par Gio | 0 | Cloudflare R2 : 0 $ jusqu'à 10 Go. OVHcloud : 0,01 à 0,02 €. Hetzner : 6,49 € HT | 0 |
| **Limites** | Dépôt : 1 Go conseillé, 10 Go au plus conseillé. Envoi : 2 Go. Fichier : 100 Mio. Dossier : 3 000 fichiers conseillés | Fichier : 2 Go. **LFS garde les fichiers tels que git les lui donne** : 1,6 Gio par copie complète, donc six téléchargements par mois | 2 Gio par fichier, 1 000 fichiers par version ; ni taille totale ni bande passante limitées | R2 : objets illimités, 10 millions de lectures gratuites par mois. Hetzner : 50 millions d'objets, 750 demandes par seconde | Celles de (a) |
| **`git clone`** | 0,5 Go à télécharger, 2,2 Go sur le disque | Léger, puis 1,7 Go en 23 000 fichiers | Léger, puis une commande à lancer | Pareil | Léger, puis un second clone |
| **Contrôle local** (`check.mjs`) | Inchangé, environ 10 s de plus | Échoue sans LFS installé : il lit des pointeurs au lieu du JSON | Il faut un script qui télécharge et vérifie ; « sans réseau » n'est plus vrai la première fois | Pareil | Il faut le second dépôt à côté |
| **Mise en production** | Inchangée | `lfs: true` dans le workflow. Chaque construction compte dans le quota ; **quota épuisé, elle échoue** | Le workflow et `deployer.mjs` vont chercher les archives | Comme (c), ou le joueur lit directement le stockage : autorisation inter-sites, politique de sécurité de `static.ts` et panneau à changer | Le workflow prend deux dépôts ; `deployer.mjs` aussi |
| **On perd** | Rien | Les différences lisibles | La relecture dans la PR ; l'index garde l'empreinte de chaque carreau, donc le retour arrière reste sûr si l'on n'efface aucune archive | Pareil, plus un compte, une clé et un service à surveiller | Une PR devient deux PR à fusionner dans l'ordre |
| **Y passer plus tard** | — | Oui | Oui | Oui | Oui |

Dans tous les cas, déménager plus tard ne réécrit rien : les anciens carreaux restent dans l'historique, les nouveaux n'y entrent plus.

**Pourquoi pas les autres.** (b) est la seule option qui peut bloquer une mise en production, et elle perd la compression. (d) coûte
presque rien, mais ajoute un service et une clé ; elle devient intéressante si c'est le serveur qui peine à servir les joueurs. (e) se
défend, mais n'apporte rien de plus que (c) et double les PR.

**L'avis contraire de GitHub, à connaître** : sa page conseille de ranger les fichiers produits par un programme hors de git, par exemple dans un
stockage objet. Je ne le suis pas tant que le dépôt reste sous 1 Go.

**La relecture, déjà limitée** : GitHub n'affiche que 300 fichiers par PR, et Paris → Sens en compte 604. On juge une route par les
essais et les images, pas par les différences.

## 3. Comment les données arrivent aujourd'hui, et ce qui gênera

Le workflow prend le dépôt, `Dockerfile` copie tout `referentiel/` dans l'image, la plateforme tire l'image, et `serveur/static.ts` envoie au
joueur les seuls carreaux autour de son abeille (`stream.ts`). **Le joueur ne voit donc aucune différence** quand la France grandit.

| Ce qui grossit | Aujourd'hui | France | À faire, quel que soit le rangement |
|---|---|---|---|
| **Mémoire du serveur** : chaque carreau demandé y reste, compressé, jusqu'au redémarrage | 43 Mo si tout est demandé (`exploitation.md` dit 25 : c'était une seule ligne) | 0,35 à 0,46 Go | Donner une limite à cette réserve dans `static.ts` (30 ms pour recompresser un carreau). **À faire avant l'ouverture de la moitié des villes** |
| **Image de production** : changer un seul fichier de `referentiel/` renvoie tout le dossier | 50 Mo compressés | 0,5 Go par mise à jour, 1,7 Go par image gardée sur la machine | Copier `carreaux/` et `lointain/` dans une couche à part, en premier, et ne pas les donner à l'étape de construction |
| **Copies de travail** : chaque arbre a la sienne | 21 copies, 2,7 Go | 35 Go pour 21 copies | Supprimer les arbres finis |
| **Un dossier de plus de 3 000 fichiers** | 1 902 | 15 000 à 20 000 | Rien : c'est un conseil, pas un blocage. Les douze routes en fabrication le dépasseront. Mesuré à 20 000 fichiers : 0,5 Mo par commit, effacé au ménage de git |

## 4. Ce qui est mesuré

| Ligne | Km | Carreaux + lointains | Poids | Par km | Plus gros fichier |
|---|---|---|---|---|---|
| Lyon → Valensole | 317,8 | 1 041 + 179 | 89,0 Mo | 0,28 Mo | 282 Ko |
| Chartres → Paris | 114,2 | 358 + 79 | 30,2 Mo | 0,26 Mo | 285 Ko |
| Paris → Sens | 156,5 | 511 + 93 | 42,3 Mo | 0,27 Mo | 246 Ko |
| **Ensemble**, sans compter deux fois les fichiers communs | 588,5 | 1 902 + 305 | **159,6 Mo** | 0,27 Mo | 285 Ko |

Un carreau pèse 82 Ko en moyenne, un carré lointain 11 Ko. Ce sont des JSON compacts.

| Forme des 2 207 fichiers | Poids |
|---|---|
| Tels quels | 159,6 Mo |
| **Dans git** | **47,3 Mo** |
| gzip, niveau 9 | 48,1 Mo |
| zstd, niveau 19 | 44,8 Mo |
| brotli, niveau 10 (ce que reçoit le joueur) | 43,4 Mo |

**Compresser autrement ne sert à rien** : 9 % de mieux que git au plus, et des fichiers qu'on ne lit plus. Un format binaire gagnait 11 %
([E3](e3-poids-troncon.md)).

| Projection | Km | Décompressé | Dans git | Fichiers |
|---|---|---|---|---|
| Plan, kilomètres estimés | 4 812 | 1,31 Go | 0,39 Go | 18 000 |
| **Plan, un tiers de plus** | 6 219 | **1,69 Go** | **0,50 Go** | 23 300 |
| Tout `reseau.json`, un tiers de plus | 7 476 | 2,03 Go | 0,60 Go | 28 000 |

**« 1,3 à 1,6 Go » tient, à 0,1 Go près : c'est 1,3 à 1,7 Go.** Il faut ajouter à la colonne « Dans git » 26 Mo pour le reste du dépôt.

- **Le dépôt aujourd'hui** : 71 Mio compressés, dont 49 Mo de carreaux. Les carreaux refaits depuis le début n'en ajoutent que 2.
- **Vérifié sur une fausse France** : 23 173 fichiers, 1,67 Go, tirés des vrais carreaux aux chiffres mélangés. Git en fait 513 Mo ; un clone
  local (`--depth 1`) prend 9 s et 2,1 Go de disque.
- **Clone réel depuis GitHub** : 82 Mo d'historique, 271 Mo en tout. Sans les carreaux : 19 et 51 Mo.
- **`check.mjs`** : sa lecture des carreaux prend 0,7 s aujourd'hui, 10 s sur la fausse France, machine chargée.

**Pour le refaire** :

```sh
gh repo view --json diskUsage          # le seuil, en Ko
git count-objects -vH                  # size-pack, sur un clone neuf
node --test commun/referentiel.test.ts # le poids décompressé, dans la sortie
# les carreaux : nombre, octets décompressés, octets dans git
git ls-tree -r HEAD --format='%(objectname)' -- referentiel/carreaux referentiel/lointain \
  | git cat-file --batch-check='%(objectsize) %(objectsize:disk)' | awk '{a+=$1; b+=$2} END {print NR, a, b}'
# un clone sans les carreaux (check.mjs n'y passe pas)
git clone --filter=blob:none --no-checkout -b dev <adresse> jeu && cd jeu
git sparse-checkout set --no-cone '/*' '!/referentiel/carreaux/' '!/referentiel/lointain/' && git checkout dev
```

## 5. Ce qui n'est pas vérifié

- **Les kilomètres à venir** sont estimés, et trois lignes ne disent rien de la montagne ni de la côte.
- **Le temps d'une mise en production avec 0,5 Go** : ni l'image, ni son envoi, ni son tirage n'ont été essayés. Le workflow s'arrête à
  20 minutes, l'attente de la plateforme à 15, un envoi vers le registre à 10.
- **Ce que la plateforme clone elle-même** pour lire `docker-compose.yml` : elle sait se limiter au dernier commit, le réglage en place n'est pas connu.
- **La mémoire et le disque de la machine de production** ne sont pas connus d'ici.
- **Scaleway** : son site refuse la lecture automatique, ses prix ne sont pas donnés. Aucun compte n'a été ouvert, aucun fichier envoyé.
- **OVHcloud** : le prix vient des exemples de sa FAQ (mise à jour le 2026-03-06), pas de sa grille.
- **Les options (b) à (e)** n'ont pas été construites : leurs effets sont déduits du code et des documentations.

## 6. Sources, lues le 2026-12-28

- GitHub : [limites d'un dépôt](https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits),
  [gros fichiers](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github),
  [versions](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases),
  [registre d'images](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) et
  [sa gratuité](https://docs.github.com/en/billing/concepts/product-billing/github-packages) (« actuellement gratuit », un mois de préavis).
- Git LFS : [quotas](https://docs.github.com/en/billing/concepts/product-billing/git-lfs),
  [taille d'un fichier](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-git-large-file-storage),
  [prix](https://github.com/pricing/calculator?feature=lfs).
- Cloudflare R2 : [prix](https://developers.cloudflare.com/r2/pricing/) (0,0185 $ par Go et par mois au-delà des 10 Go, pour un abonnement pris à
  partir du 2027-01-01 ; sortie gratuite), [limites](https://developers.cloudflare.com/r2/platform/limits/).
- OVHcloud : [exemples de prix](https://docs.ovhcloud.com/en/guides/storage-and-backup/object-storage/s3-faq) (0,00000972 € par Go et par heure sur
  un site, 0,00001917 € sur trois), [sortie gratuite](https://www.ovhcloud.com/en/public-cloud/object-storage/).
- Hetzner : [prix](https://www.hetzner.com/storage/object-storage/) (1 To gardé et 1 To sorti compris),
  [limites](https://docs.hetzner.com/storage/object-storage/overview/).
- Coolify : [réglages avancés](https://coolify.io/docs/applications/configuration/advanced).
