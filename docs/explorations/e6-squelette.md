# Exploration E6 — le squelette de l'abeille

Date : 2026-12-26. Statut : essai fait, à valider par OshOEz. Tout ce qui suit est un « choix de
l'agent » sauf mention contraire. Le code est dans
[`explorations/e6-squelette/`](../../explorations/e6-squelette/README.md).

## 1. La réponse courte

**On garde le squelette maison.** Sur l'abeille athlète, il fait mieux que celui de Meshy, il est
à nous, et il se republie. Il ne demande presque aucun travail à la main tant que l'abeille sort de
Meshy T3 (« Smart Topology »), qui livre le corps en coquilles séparées.

Si l'abeille choisie arrive d'un seul tenant, cette réponse est à revérifier : voir section 4.

## 2. La question

L'abeille sort de Meshy rigide. Pour voler, dormir, saluer et porter des objets, il lui faut un
squelette. Celui de Meshy reste la propriété de Meshy : on peut s'en servir dans le jeu, pas le
republier dans ce dépôt public. Peut-on faire le nôtre, et est-il assez bon ?

## 3. Les deux voies

### Celle de Meshy

28 os de type Mixamo : bassin, 3 vertèbres, cou, tête, 2 bouts de tête, et de chaque côté épaule,
bras, avant-bras, main, bout de main, cuisse, tibia, pied, orteils, bout d'orteils. **Aucun os pour
l'abdomen ni pour les antennes.**

Meshy a cru voir un humain, et ça se voit :

- l'abdomen est partagé entre la cuisse gauche et la cuisse droite : il suit les jambes. Assise,
  l'abeille passe son dard à travers le sol ;
- le torse s'étire vers l'épaule quand elle salue ;
- le bas de la tête suit le cou, le visage se déforme un peu.

Coudes, genoux et chevilles plient bien, un peu plus doucement que les nôtres.

### La nôtre

16 os : bassin, torse, tête, abdomen, et de chaque côté bras, avant-bras, cuisse, tibia, pied,
antenne. Le point décisif : Meshy T3 livre l'abeille en 14 ou 15 coquilles fermées, emboîtées comme
un jouet articulé. Le script reconnaît chaque coquille à sa place, y pose les os, et ne laisse
jamais un membre en tirer un autre. Dans une coquille, l'os suivant prend le relais de part et
d'autre du plan de l'articulation, avec un lissage (« smoothstep »).

### Mesures, sur l'abeille athlète

| Mesure | Meshy | Maison |
|---|---|---|
| Sommets d'abdomen tirés à plus de 10 % par un autre membre | 428 sur 443 | 0 |
| Sommets de tête, même mesure | 457 sur 1 707 | 0 |
| Sommets de torse, même mesure | 341 sur 431 | 0 |
| Arêtes déformées de plus de 35 %, croisière | 0,25 % | 0,61 % |
| Même mesure, surplace | 0,13 % | 0 % |
| Même mesure, virage | 0,27 % | 0,61 % |
| Même mesure, sommeil | 2,41 % | 0,95 % |
| Même mesure, coucou | 0,92 % | 0,23 % |
| Même mesure, tenir | 0,18 % | 0,12 % |
| Même mesure, atterrissage | 0,55 % | 0,10 % |

Les zéros de la voie maison sur les membres sont acquis par construction. 17 sommets
sur 5 395 n'ont pas été retrouvés dans le fichier de Meshy et ne sont pas comptés. En croisière et en
virage, Meshy plie mieux les genoux et les chevilles ; à l'œil, l'écart ne se voit pas.

### Les planches

| Planche | Ce qu'elle montre |
|---|---|
| [comparaison](../../explorations/e6-squelette/planches/comparaison.webp) | Meshy et maison, 7 poses, face et profil |
| [comparaison-poids](../../explorations/e6-squelette/planches/comparaison-poids.webp) | Les mêmes, une couleur par os dominant |
| [comparaison-accessoires](../../explorations/e6-squelette/planches/comparaison-accessoires.webp) | Les mêmes, avec chapeau, colis et bottes |
| [yeux](../../explorations/e6-squelette/planches/yeux.webp), [facettes](../../explorations/e6-squelette/planches/facettes.webp) | Les deux autres abeilles, squelette maison |
| [meca](../../explorations/e6-squelette/planches/meca.webp) | Le robot Méca, squelette maison, 7 poses |
| [exo](../../explorations/e6-squelette/planches/exo.webp) | L'Exo en corps entier, squelette maison, 7 poses |
| [sans-coquilles](../../explorations/e6-squelette/planches/sans-coquilles.webp) | Le squelette maison si le corps était d'un seul tenant |

## 4. Où ça casse

1. **Un corps d'un seul tenant.** Sans les coquilles, avec la seule distance aux os et un lissage,
   282 sommets de torse sur 431 et 241 sommets du bras gauche sur 955 partent avec un autre membre.
   À l'œil, cela reste proche : épaule prise dans le torse, bas de la tête tiré par le cou, pieds
   tordus en sommeil. Mais l'essai ignore seulement les coquilles de l'athlète, qui restent
   détachées : sur un vrai corps soudé, les aisselles s'étireraient en plus. Depuis, l'Exo (`exo-robot-t3`) a donné ce cas : une peau
   soudée du cou aux pieds. Elle tient avec des coupes placées à la main (`cuts`) sur les joints
   noirs de l'armure ; de 0,9 à 2,2 % des arêtes changent de plus de 35 % selon la pose.
2. **Le sommeil.** C'est la pose la plus déformée des sept. Les yeux sont peints : ils ne se
   ferment pas. La pose retenue est donc assise, comme une peluche, tête baissée. Couchée sur le
   côté a été essayé : les ailes traversent le sol et elle a l'air renversée.
3. **Les jambes courtes** (yeux et facettes) : genou et cheville sont à 6 ou 7 % de la hauteur l'un
   de l'autre. Elles plient, mais pas beaucoup plus que dans les planches.
4. **Le dard détaché** : sur l'abeille à facettes, il flotte derrière le corps dès la génération.
   Le champ `shift` du JSON l'a rapproché.

## 5. Le travail à la main pour un nouveau modèle

Une commande, `node squeletter.mjs bruts/mon-abeille.glb`, puis un coup d'œil avec « Afficher les
os ». Le script propose les articulations ; elles se corrigent dans un JSON d'une cinquantaine de
lignes. Sur les trois abeilles, aucune articulation n'a été déplacée à la main ; seul le dard des
deux dernières a été rapproché du corps.

Les proportions du script (coude à 42 % du bras, genou à 52 % de la jambe…) ont été réglées sur ces
trois abeilles. Un personnage très différent demandera des corrections.

À demander à la génération : bras écartés du corps, corps symétrique, regard vers l'avant, dard
collé au corps, Meshy T3.

## 6. Ce que cela change pour les accessoires

- **Une ancre est un os et une position**, écrits par le script pour la tête, la main droite, les
  pieds et le dos. Les poses n'y touchent pas : un accessoire bien posé au repos l'est partout.
  Glissement mesuré sur les 7 poses, squelette maison : zéro pour le chapeau, le colis et la botte
  gauche.
- L'atelier règle donc chaque objet **une fois par abeille**, au repos, et pas par pose.
- **Les bottes doivent rester basses.** Elles suivent l'os du pied ; une tige haute laisserait
  passer le tibia quand la cheville plie. Une botte haute se fait en deux pièces, pied et tibia.
- **Le chapeau** passe entre les antennes ou s'emboîte autour ; les antennes ont leur os et peuvent
  se coucher sous un casque.
- Il n'y a pas d'os de main : poing et avant-bras ne font qu'un, un objet tenu ne pivote pas au
  poignet. Un os de plus suffirait si une pose le demande.

## 7. Ce que cela change pour l'armure

L'armure en pièces rigides s'accroche aux mêmes os. Les coquilles séparées aident : chaque pièce
recouvre une coquille qui se déforme peu.

| Pièce du catalogue | Os |
|---|---|
| Casque | tête |
| Plastron | torse |
| Épaulières | bras gauche, bras droit |
| Gantelets, lame | avant-bras |
| Bottes | pieds, avec une jambière séparée sur le tibia si elles montent |
| Réacteurs | torse, comme les ailes |

Le ventre se plie entre le bassin et le torse : le plastron s'arrête au-dessus de la taille, ou se
fait en deux pièces. Non essayé.

## 8. Les poses

Sept poses écrites par le code : croisière, surplace, virage, sommeil, salut, tenue, atterrissage.
Elles nomment des rôles (« bras gauche »), jamais des os, et donnent aux membres une **direction** :
la même pose marche donc avec des bras en A, vers l'avant ou à l'horizontale, et sur les deux
squelettes. Les changements de pose se fondent, même interrompus en route.

Techniques : linear blend skinning, quaternions et slerp, crossfade depuis la pose affichée,
ondulation par sinus déphasés le long du membre, rafales par somme de trois sinus.

## 9. Ce qui n'est pas vérifié

- **Aucun essai sur un vrai téléphone** : ni fluidité, ni toucher réel. Tout a été vu dans un
  Chromium sans écran, en rendu logiciel, à 390 × 844.
- **WebGPU** : le skinning y a été vérifié en rendu logiciel, dans une image hors écran, sur quatre
  poses. L'affichage direct dans la page y plante dans ce Chromium (« Instance dropped ») ; cause
  non cherchée, sans doute l'environnement. À voir sur un vrai appareil. WebGL 2 marche.
- La page n'a pas été essayée chez l'hébergeur.
- Aucun accessoire de Meshy n'a été accroché : seulement trois objets faits par le code.
- La licence de Meshy sur son squelette est lue dans son aide, sans avis juridique.

## 10. Questions pour OshOEz

1. Le squelette maison, on le retient ? Recommandation : oui, et on impose Meshy T3 à l'abeille
   choisie.
2. L'abeille qui dort : assise tête baissée, comme ici, ou faut-il de vraies paupières ? Elles
   demandent deux petites coquilles par le code, sur la tête.
3. Quelle vitesse de vol lui va le mieux ? Le curseur de la page va de presque debout à presque
   couchée.
