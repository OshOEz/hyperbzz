# Le panneau du jeu, refait : conception (2026-12-27)

**État : construit sur `feat/admin-reseau`, pas encore vu par OshOEz ; les écarts sont dans la [passation](../../passation.md), « Le panneau du mainteneur ». OshOEz a demandé de le construire sans le consulter ; il jugera sur pièce.** Tout ce qui suit est donc un
**choix de l'agent**, sauf les lignes marquées OshOEz.

## 1. Pourquoi

OshOEz, le 2026-12-27, devant le panneau d'aujourd'hui (quatre blocs de texte et une frise) : « il est vraiment nul ce dashboard
admin ». Ce qu'il a demandé :

- « une carte en grand au milieu avec la position de mes abeilles » ;
- « je peux cliquer dessus pour afficher le détail » ;
- « une page de couverture de la cartographie » ;
- « une réflexion de tout ce qui peut être dans le panneau admin ».

Le panneau sert une personne, le mainteneur, pour trois choses : voir où sont les abeilles et ce qui leur arrive, voir où en est
le monde fabriqué, voir si le serveur va bien.

## 2. Ce que le panneau contient

Quatre vues, par quatre onglets en tête de page. La vue ouverte se retient dans l'adresse (`#abeilles`, `#cartographie`, `#villages`, `#serveur`).

### 2.1 « Les abeilles » (la vue d'ouverture)

- **Une bande de compteurs** au-dessus de la carte : en tout, ici maintenant (joueur vu depuis moins de cinq minutes), en vol,
  posées, arrivées, nouvelles aujourd'hui, nouvelles sur sept jours. Toucher un compteur filtre la carte et la liste.
- **La carte, en grand, au milieu** : le contour de la France, les lignes en ligne, leurs villes. Chaque abeille est un point à sa
  position. Sa forme et sa couleur disent son état (en vol, posée, arrivée) ; un anneau dit que son joueur est là en ce moment.
  Des points qui se couvrent se regroupent en une pastille qui porte leur nombre ; s'approcher les sépare.
- **Se déplacer** : glisser, pincer, molette ; des boutons « + », « − », « France », « La ligne » pour qui n'a que le clavier.
- **Toucher une abeille ouvre sa fiche** (OshOEz), posée sur la carte, qu'on ferme par son bouton ou par Échap :
  - son pseudo, son numéro de sœur, son état (en vol, posée, arrivée), depuis quand ; posée, à quelle auberge ; en vol, vers quel village ;
  - où elle est : le kilomètre, la commune survolée ou la plus proche ;
  - son énergie (au repos, la jauge du moment, qui remonte), sa vitesse du moment et le vent, son étape ;
  - la dernière visite de son joueur, sa date de naissance ;
  - ce qu'elle a trouvé et ce qu'elle porte ;
  - sa trace des dernières quarante-huit heures, dessinée sur la carte ;
  - un bouton « Suivre », qui centre la carte sur elle à chaque rafraîchissement.
- **La liste des ruchées**, à côté de la carte sur un grand écran, dessous sur un téléphone : une ligne par abeille, triée par
  dernière activité ; un champ pour chercher un pseudo ; les mêmes filtres que les compteurs. Choisir une ligne ouvre la même fiche
  et montre l'abeille sur la carte. C'est par la liste que le clavier et le lecteur d'écran atteignent chaque abeille.

### 2.2 « La cartographie » (la page de couverture, OshOEz)

- **La carte du réseau** : les routes et leurs tronçons, chacun dessiné selon son état (à faire, tracé, fabriqué, relu, en ligne),
  d'après `referentiel/reseau.json`. Une légende, et un trait différent par état : rien ne tient à la seule couleur.
- **La couverture réelle** : pour chaque ligne présente dans le référentiel, l'emprise de ses carreaux fabriqués, dessinée sur la
  même carte. On voit le couloir tel qu'il existe, pas seulement le tracé prévu.
- **Les chiffres** : kilomètres par état, en une barre et en nombres ; nombre de carreaux et de carrés lointains ; poids du
  référentiel publié, sans limite ni alerte (OshOEz, 2026-12-28).
- **La liste des routes**, tronçon par tronçon : de, vers, kilomètres, état. Elle dit tout ce que la carte dessine.

### 2.3 « Les villages » (ajoutée le 2026-12-28)

- **La carte** : les lieux des villages d'abeilles à faire en 3D (`referentiel/villages-3d.json`), avec une marque par état : fini, en
  cours, bloqué, à faire. La forme le dit autant que la couleur.
- **La liste**, à côté : chaque village, sa région, son état, et ses neuf étapes à déplier.
- **La fiche** : ses lieux et leur degré de certitude, ses étapes, et le jeu de jour et de nuit une fois le village habillé (choix de l'agent : dès sept étapes).
- Lecture seule. Ce qui bloque un village n'y est pas écrit : seulement « bloqué ».

### 2.4 « Le serveur »

- **L'état de santé**, en cartes : la version en ligne et depuis quand, la durée depuis le démarrage, la taille de la base, la
  dernière lecture de la météo, les clés refusées depuis une heure, la version de la ligne. Une carte passe en alerte, avec un mot
  qui dit pourquoi : météo pas lue depuis plus de quatre heures, ou jamais, alors qu'une
  abeille vole (le serveur la relit toutes les trois heures, pour les abeilles en vol ; sans abeille en vol, la carte dit seulement
  depuis quand elle n'a pas été lue ; choix de l'agent, corrigé à la relecture : deux heures d'abord), clé refusée dans l'heure, version inconnue.
- **L'activité** : les nouvelles ruchées par jour sur trente jours, en barres. D'autres courbes (joueurs actifs par jour, arrivées
  par jour) seulement si la base sait y répondre sans rien inventer ; sinon elles ne sont pas dessinées, et la passation le dit.
- **Le journal** : les cinquante dernières lignes, les erreurs mises en avant, un champ pour filtrer.
- **« Fermer ma session ».**

## 3. Ce qui n'est pas construit, et pourquoi

Réfléchi, écarté pour cette fois :

| Idée | Pourquoi pas maintenant |
|---|---|
| Supprimer ou renommer une ruchée, modérer un pseudo | Un geste destructeur demande une confirmation, un journal et une décision d'OshOEz |
| Écrire aux joueurs | Aucun canal n'existe dans le jeu |
| La météo et le vent sur la carte | Le serveur ne garde que les cellules déjà lues ; à voir après usage |
| Rejouer le voyage d'une abeille | La trace de quarante-huit heures suffit pour commencer |
| Les images par seconde des joueurs | Le jeu ne les envoie pas |
| Le budget du moteur le long de la ligne | Il se calcule hors ligne, en plusieurs minutes |
| L'état des sauvegardes | Le serveur du jeu ne voit pas la plateforme d'hébergement |
| Un rafraîchissement en continu | Une lecture par minute suffit : une abeille fait 400 m par minute |

## 4. Contraintes

- **La même clé, la même session** : chaque nouvelle route du serveur refuse qui n'a pas de session, comme `GET /api/admin/report`.
- **Jamais** le numéro secret, son empreinte, une adresse IP, ni le poivre dans une réponse du panneau. Les pseudos y sont déjà.
- **Aucune action qui écrit** : le panneau lit.
- **Aucun texte en dur** : tout dans `traductions/fr.json` et `en.json`, mêmes clés.
- **Aucune dépendance nouvelle** : du SVG et le code de la page, comme le reste du jeu.
- **L'habillage est celui de la carte de voyage** (règles du 2026-12-26, section 6.7, décision d'OshOEz) : papier lavande, encre,
  miel, les deux polices du jeu. La page « Réseau des abeilles », qu'OshOEz utilise, en est le modèle pour la grande carte, ses
  boutons et sa fiche.
- **Lisible à 390 px de large comme à 1 280.** Cibles de 44 px. Onglets, liste, fiche et boutons atteignables au clavier ; la
  fiche prend le focus à son ouverture et le rend à sa fermeture. « Moins de mouvement » : la carte saute, elle ne glisse pas.
- **Le panneau tient avec beaucoup de ruchées** : le rapport envoie au plus les 2 000 abeilles les plus récemment actives, les
  compteurs portent sur toutes ; le détail d'une abeille se demande à part, quand on ouvre sa fiche.
- **Les états sont ceux du vol, et il n'y en a que trois** (lot « villages abeilles », 2026-12-28) : en vol, posée, arrivée. « Attend le
  Réveil » et « posée pour la nuit » n'existent plus : une abeille part à toute heure, et sa jauge remonte au repos.

## 5. Ce qui est laissé au constructeur

- La forme exacte du rapport et de la route du détail ; le regroupement des points ; la projection (les lignes ont déjà leurs
  coordonnées en Lambert-93).
- Le dessin des points, de la fiche et des cartes de santé, dans l'habillage du jeu.
- Le jeu d'essai pour les captures : une trentaine de ruchées dans tous les états.

## 6. Ce qui n'est pas vérifié

- Le panneau de production : personne ici n'en a la clé.
- La tenue avec des milliers de ruchées : seul le plafond de 2 000 est posé.
- Ce que la base sait dire de l'activité passée.
