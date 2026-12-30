# C5 — Les allures des 36 abeilles (recherche R5)

Date : 2026-12-29. Statut : **construit, les 36 pelages validés par OshOEz le 2026-12-29**. Tous les choix de couleurs, les motifs et les seuils sont des « choix de l'agent ».

## La réponse courte

Deux teintes et quatre motifs suffisent pour 36 allures, sans modèle ni texture de plus. Chaque allure est la clé `coat` de sa ville dans `referentiel/villes.json`.

## La technique

- **Color masking par saturation** (`moteur/src/bee/coat.ts`, nœuds TSL) : l'écart rouge − bleu du texel dit la part de fourrure, par un `smoothstep`. Le reste, ce sont les rayures, qui couvrent aussi l'arrière de la tête et les membres : vue du jeu, elles font 71 % de l'abeille.
- **L'ombrage peint reste** : la teinte est multipliée par la clarté du texel, avec un plancher, sinon les coutures de la texture font des points sur les pelages clairs.
- **Les yeux et la bouche** gardent la texture : rien de sombre n'est teint devant la tête, dans une boîte de la position au repos.
- **Procedural masks** sur la position au repos, choisis par un uniform : bout de l'abdomen (`tip`), masque (`mask`), chaussettes et gants (`socks`), cagoule (`hood`). `mark` est leur couleur. Le masque sert surtout aux visages foncés, où les yeux se perdaient.
- **Un seul programme** : changer d'abeille ne change que des uniforms. Sans ville, un `mix` à 0 rend la texture : aucun pixel différent d'avant, sur quatre angles.
- **Au petit Rucher**, les abeilles instanciées prennent la plus claire des deux teintes de leur ville, sinon leurs yeux se perdent, par un `uniformArray` lu avec `instanceIndex`, sans appel de dessin de plus. Ni leurs rayures ni leur motif n'y sont.
- **À la naissance**, l'abeille de l'auberge prend l'allure de la ville choisie ; avant ce choix, celle du trajet affiché.

## Les 36

| Ville | Abeille | Fourrure | Rayures | Motif | L'idée |
|---|---|---|---|---|---|
| Paris | Flo | `#bb7490` | `#b7c6dd` | — | les toits de zinc, et les fleurs des plantes qu’elle arrose |
| Marseille | Mélissa | `#faf0cc` | `#5680c6` | — | la mer et le calcaire |
| Lyon | Lucie | `#f9de5f` | `#561823` | — | la flamme du lumignon dans une traboule grenat |
| Toulouse | Aurore | `#d98b6a` | `#ebe6dc` | — | la combinaison blanche et la brique rose |
| Nice | Lisa | `#f0ab76` | `#b04c2a` | masque `#fff4e2` | bronzée terre cuite, avec la crème sur le visage |
| Nantes | Élodie | `#7aa699` | `#5a2c1c` | — | le vert-de-gris et le bois des machines |
| Montpellier | Pauline | `#fafafa` | `#46644f` | — | le tableau vert et la craie |
| Strasbourg | Noémie | `#d2534a` | `#1f4433` | chaussettes et gants `#faf8e3` | le sapin, le rouge de Noël, des moufles de neige |
| Bordeaux | Valentine | `#ce9fcc` | `#5c1f3e` | — | la prune et la violette du nectar |
| Lille | Maëva | `#dbc194` | `#64422c` | chaussettes et gants `#88bad2` | le cuir de la valise, un bleu d’autocollant |
| Rennes | Fanny | `#fafaf0` | `#18181e` | — | le noir et le blanc |
| Toulon | Océane | `#f1ecdf` | `#262f59` | chaussettes et gants `#dcb048` | l’uniforme marine, les galons dorés |
| Reims | Emma | `#4a6950` | `#e4d6a4` | masque `#f3e8c8` | le vert de la bouteille, le doré de la coiffe |
| Saint-Étienne | Amélie | `#ad6018` | `#4e648a` | — | l’acier et la rouille de l’atelier |
| Le Havre | Marie | `#456aa0` | `#b3aea3` | masque `#ebe6da` | le béton et le bleu de plan |
| Dijon | Éloïse | `#4b2c1c` | `#d5aa39` | masque `#f3e2b4` | la moutarde et ses graines brunes |
| Angers | Chloé | `#e4cb40` | `#7aa867` | — | la tige et le pissenlit |
| Grenoble | Elsa | `#cbdef8` | `#b15098` | — | la combinaison de ski rose et la neige |
| Nîmes | Romane | `#b0c2d6` | `#425372` | chaussettes et gants `#a46038` | le jean, délavé et brut, et le cuir |
| Ajaccio | Laetitia | `#d68643` | `#efd05c` | — | le canard de la bouée |
| Aix-en-Provence | Manon | `#dba969` | `#7e7ab7` | chaussettes et gants `#45937c` | la montagne mauve, l’ocre, les pattes pleines de peinture |
| Clermont-Ferrand | Sarah | `#b83c1d` | `#2b2527` | bout clair `#f8d368` | le basalte, la lave, la braise au bout |
| Le Mans | Audrey | `#faf0e7` | `#b1271f` | chaussettes et gants `#2b2b30` | le rouge de course, les chaussons noirs |
| Brest | Solène | `#d3dae0` | `#728899` | chaussettes et gants `#e6c14a` | la pluie, et des bottes jaunes |
| Tours | Margot | `#f3eeba` | `#533c84` | — | le violet royal et la pierre claire |
| Amiens | Ophélie | `#e88a5d` | `#18434a` | — | l’abysse et le cuivre du casque |
| Annecy | Coralie | `#cb7151` | `#529c90` | — | le lac et le corail |
| Limoges | Anaïs | `#184887` | `#f8faf3` | masque `#f7f4ec` | la porcelaine blanche et son bleu |
| Metz | Clémence | `#77353a` | `#9f8461` | masque `#ecdcbc` | l’imperméable beige et sa doublure |
| Perpignan | Célia | `#f8fafa` | `#df7e37` | — | la manche à air |
| Besançon | Justine | `#f0e5c0` | `#ba7c5e` | cagoule `#2f2f63` | le laiton, l’ivoire du cadran, l’émail bleu nuit |
| Rouen | Alice | `#deaac2` | `#888062` | — | le bronze des cloches, le rose du cache-oreilles |
| Orléans | Laura | `#bfe391` | `#6e4e42` | chaussettes et gants `#3c6337` | la terre, la pousse, les bottes vertes |
| Caen | Mathilde | `#efcd58` | `#79aecb` | — | le ciel de plage et le jaune de la poste |
| Mulhouse | Charlotte | `#9c76c6` | `#5e5f72` | — | l’uniforme gris et le billet mauve |
| Nancy | Jade | `#fafacb` | `#64ad94` | bout clair `#b43829` | le jade, l’or pâle, la coccinelle |

## Les mesures

Écart entre deux allures : la moyenne des ΔE2000 de leurs parties, pondérée par la place de chacune dans la vue du jeu. Le daltonisme est simulé par les matrices de Machado, Oliveira et Fernandes (2009), à la sévérité 1.
**Seuil : 12 pour toutes les paires, 15 entre les treize premières villes** (les neuf ouvertes le 2026-12-28, Toulon, Grenoble, Annecy, Paris). Un essai le tient (`commun/towns.test.ts`).

| Vision | Paire la plus proche | Écart | Parmi les treize | Écart |
|---|---|---|---|---|
| Normale | Saint-Étienne et Nîmes | 15,6 | Marseille et Saint-Étienne | 21,0 |
| Protanopie | Lyon et Rennes | 12,6 | Nice et Montpellier | 15,5 |
| Deutéranopie | Marseille et Aix-en-Provence | 13,2 | Marseille et Grenoble | 15,7 |

Refait sur les pixels de la planche, à la lumière du jeu, l'écart est plus petit : au moins 12,1 en vision normale (Le Havre et Limoges), 11,3 en protanopie (Angers et Ajaccio), 11,1 en deutéranopie (Lyon et Nantes) ; parmi les treize, au moins 13,4 (Marseille et Grenoble, en protanopie).

La planche : `node outils/capture.mjs --page tenues --allure toutes`.

## Ce qui n'est pas vérifié

- Rien n'est vu sur un vrai téléphone : tout vient d'un Chromium sans carte graphique, en WebGL 2. En WebGPU logiciel, `--webgpu` ne compte aucun shader hors de sa place ; il signale un buffer créé en retard, le même sans ce travail. Aucune allure n'y a été regardée.
- Vus dans le jeu : les neuf villes ouvertes et Paris, à l'auberge ou en vol, et une arrivée. Les autres sont vues au banc seulement. Nice a changé de teinte après, sur le banc.
- Aucune personne daltonienne n'a regardé la planche ; la tritanopie n'est pas mesurée.
- La nuit, sous la neige et sous la pluie, les écarts ne sont pas mesurés. Pauline (Montpellier) est verte devant des arbres : ses bandes et ses semelles claires la détachent.
- Avec un objet sur la tête ou des chaussures, une partie de l'allure est cachée : la mesure est faite sans tenue.
