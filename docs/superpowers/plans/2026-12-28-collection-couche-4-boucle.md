# Couche 4 de la collection : la boucle jouable

**But :** OshOEz joue la collection du début à un album rempli, en une heure, et dit si c'est amusant.

**Ensemble :** [2026-12-28-collection-abeilles.md](2026-12-28-collection-abeilles.md), section 6.

## Ce qui change par rapport au plan d'ensemble

- **La réunion (4.1) est faite** : les écrans de la couche 2 lisent les vraies réponses depuis le début. Il reste des retouches.
- **Les coffres (4.2) attendent** : le lot 2 des villages, qui les ouvre, n'est pas commencé. Rien n'est écrit pour eux.
- **L'album d'essai ne peut pas s'appuyer sur sept vraies villes** : deux trajets existent le 2026-12-28, Lyon et Saint-Étienne. En essai seulement, les 33 autres villes empruntent le trajet de Lyon (choix de l'agent). Le vrai jeu ne les ouvre pas.

## Lot D : jouer en accéléré

Une commande, `npm run essai`, construit le jeu, lance un serveur sur cette machine avec une base jetable, et donne l'adresse à ouvrir. Toutes les villes sauf Ajaccio y sont ouvertes ; celles sans trajet volent sur celui de Lyon. L'horloge va assez vite pour remplir la première page de l'album en une heure. Refusé en production, comme `HYPERBZZ_SPEED`.

**Finie quand** la commande, sur un dépôt propre, ouvre le jeu et qu'une abeille de Paris part, arrive et tourne la roulette.

## Lot E : le petit Rucher et les retouches

1. **Le petit Rucher** : au plateau, cinq abeilles arrivées au plus, dans leur tenue d'arrivée, tirées à chaque visite. Avec une seule, elle est seule et ce n'est pas triste. Le budget de rendu tient ; sinon, moins d'abeilles.
2. Une place libre de la bande ouvre l'album.
3. Le passeport se propose après un niveau gagné, d'un lien discret.
4. Cinq abeilles à l'auberge sur un petit téléphone : l'image garde au moins un tiers de l'écran.
5. Le premier dialogue ne parle plus de fouiller les villages tant que les coffres n'existent pas.

**Finie quand** on voit ses abeilles arrivées au plateau, et que les parcours touchés passent.

## Puis

1. **La grande relecture des quatre couches**, demandée par OshOEz : les règles, ce qui peut se perdre, la clé du compte, chaque écran dans un navigateur, les textes, la vitesse et la mémoire. Une vague de corrections.
2. **La partie d'OshOEz.** Les réglages changent dans `commun/dosage.ts` seulement.
