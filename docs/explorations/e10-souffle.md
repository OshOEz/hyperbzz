# E10 — La course au souffle

Date : 2026-12-26. Statut : essai fait et vérifié sans téléphone ; à essayer par OshOEz, sur un iPhone
d'abord.

« Vérifié » : page lue, essai lancé ou mesure faite le 2026-12-26. « Lu » : trouvé dans un résumé de
recherche ou un témoignage, pas confirmé. Les valeurs et recommandations sont des « choix de l'agent ».

Essai : [`explorations/e10-souffle/`](../../explorations/e10-souffle/README.md), page privée
https://claude.ai/artifact/6kv996uohe9HK6gVuhuX8c.

## 1. La réponse en dix lignes

1. **Oui, un souffle se reconnaît**, s'il touche le micro : l'air y fait un grondement grave, sans
   note. Une voix a une note ; un sifflement est aigu.
2. Sur de vrais enregistrements, joués aussi fort que le souffle du joueur, un souffle dans le micro
   pousse à 0,78 en moyenne, une voix à 0,10, un cri à 0,03.
3. **Le point faible** : un ventilateur collé au micro, ou un brouhaha aussi fort que le souffle.
4. **Le micro marche dans une page d'artefact**, ouverte dans Safari ou Chrome. **Pas dans
   l'application Claude.**
5. **Le réglage** dure quatre secondes : deux de silence, deux de souffle. Chacun court par rapport à
   son propre maximum.
6. **Temps réel recommandé : un relais WebSocket** par le serveur de jeu, dix messages par seconde.
7. Chaque téléphone simule son abeille ; il dessine l'autre à moins de 0,5 m de sa vraie place, même
   avec 0,3 s de retard.
8. **La présence** passe par la même liaison, gardée en mémoire seulement.
9. **L'autre commande** : toucher l'écran en rythme. Elle donne des temps proches du souffle.
10. **Le son ne quitte pas le téléphone** : un test automatique le contrôle dans le code.

![Réglage, compte à rebours, course et arrivée](../../explorations/e10-souffle/captures/course-telephone.jpg)

## 2. Reconnaître un souffle

### 2.1 Ouvrir le micro

| Fait | Source | Statut |
|---|---|---|
| HTTPS (ou `localhost`) et permission du joueur obligatoires. Dans un cadre, la page qui l'héberge doit déléguer le micro | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) | Vérifié |
| Le navigateur doit montrer un témoin tant que le micro est ouvert | Même page | Vérifié |
| Trois traitements abîment un souffle : annulation d'écho, suppression de bruit, gain automatique. On les demande éteints ; un navigateur peut ignorer la demande | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/MediaTrackConstraints/noiseSuppression) | Vérifié |
| Safari : éteindre l'annulation d'écho éteint aussi le gain automatique, selon un développeur de WebKit (2019) | [WebKit 179411](https://bugs.webkit.org/show_bug.cgi?id=179411) | Vérifié |
| Safari ne connaît pas la contrainte `autoGainControl` : la demande de 2019 est toujours ouverte | [WebKit 204444](https://bugs.webkit.org/show_bug.cgi?id=204444) | Vérifié |
| Safari : un filtre couperait encore les aigus au-dessus de 10 kHz. Sans effet ici, un souffle est grave | [WebKit 204467](https://bugs.webkit.org/show_bug.cgi?id=204467) | Témoignage, non confirmé par WebKit |
| iPhone : après un changement d'onglet ou un écran éteint, l'horloge audio passe à `interrupted` ; il faut appeler `resume()` | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/state) | Vérifié |
| iPhone : `resume()` échoue parfois | [WebKit 273511](https://bugs.webkit.org/show_bug.cgi?id=273511) et d'autres | Lu |
| iPhone : dans une page ouverte à l'intérieur d'une autre application, l'analyse par fréquences du navigateur peut ne rendre que des zéros. L'essai fait son propre calcul à partir des échantillons, et prévient si le micro est muet | [Témoignage d'un développeur](https://dev.to/felix_zeller_6f3c43a7513f/real-time-breath-detection-in-the-browser-spectral-centroid-dual-path-state-machines-and-a-nasty-56bb) | Lu, non essayé |
| Safari peut redemander la permission après un rechargement ; un réglage par site la garde | Témoignages, dont [WebKit 215884](https://bugs.webkit.org/show_bug.cgi?id=215884) | Lu |
| Chrome sur Android : les témoignages se contredisent sur l'effet réel des trois réglages | [Fil discuss-webrtc](https://groups.google.com/g/discuss-webrtc/c/wTUknxGXRyY) | Lu, à mesurer |

**Ce que l'essai en tire :**

- le micro et l'horloge audio s'ouvrent dans le même toucher du bouton ;
- chaque erreur a sa phrase : refus, pas de micro, micro pris, navigateur sans accès ;
- au retour sur la page, l'horloge est relancée ; sinon l'écran dit « Micro en pause : touche l'écran » ;
- les mesures copiées disent ce que le téléphone a **vraiment** appliqué.

### 2.2 Les trois questions posées au son

À chaque image, la page lit 2 048 échantillons (43 ms à 48 kHz) :

| Question | Mesure | Ce qu'elle écarte |
|---|---|---|
| Est-ce fort ? | Niveau entre 40 et 500 Hz, en décibels | Le silence, un bruit lointain |
| Y a-t-il une note ? | Autocorrélation : le signal se répète-t-il ? Au-dessus de 0,45, oui | La voix, le chant, un cri, de la musique |
| Est-ce grave ? | Graves (40 à 500 Hz) moins le reste (500 à 8 000 Hz) | Un sifflement, des applaudissements, un sèche-cheveux à distance |

Le niveau devient une poussée de 0 à 1, sur une échelle de 25 dB qui finit au plein souffle du joueur.
La poussée monte en 40 ms et redescend en 120 ms.

### 2.3 Les résultats

**Sons fabriqués** (`outils/check.mjs`, sans navigateur). Micro réglé sur le souffle fort.

| Son | Poussée | Classé |
|---|---|---|
| Silence numérique ; pièce calme | 0,00 ; 0,00 | Silence |
| **Souffle fort** | **0,93** | Souffle, 100 % du temps |
| **Souffle moyen**, 13 dB plus bas | **0,47** | Souffle, 100 % |
| Sifflement (bruit blanc) aussi fort que le souffle | 0,00 | Bruit |
| Son pur de 200 Hz ; de 1 000 Hz | 0,01 ; 0,00 | Voix ; bruit |
| Voix simulée, 120 et 220 Hz | 0,01 | Voix, 99 % |
| Cri simulé, 700 Hz | 0,00 | Bruit |
| Grondement lointain, 36 dB plus bas | 0,00 | Silence |

**Vrais sons** (`outils/sons-reels.mjs`) : 48 enregistrements CC0 de [freesound.org](https://freesound.org),
non gardés dans le dépôt. Pire cas voulu : chacun est joué **aussi fort que le plein souffle du joueur**.

| Son | Fichiers | Poussée moyenne | Du plus faible au plus fort | Pris pour un souffle |
|---|---|---|---|---|
| **Souffle dans le micro** | 3 | **0,78** | 0,69 à 0,88 | 99 % du temps |
| Vent dans le micro | 2 | 0,77 | 0,74 à 0,80 | 100 % |
| Voix parlée | 7 | 0,10 | 0,01 à 0,21 | 11 % |
| Chant | 5 | 0,12 | 0,01 à 0,32 | 16 % |
| Cri | 6 | 0,03 | 0,00 à 0,17 | 5 % |
| Stade, applaudissements | 6 | 0,05 | 0,00 à 0,17 | 5 % |
| Souffle entendu à distance | 12 | 0,09 | 0,00 à 0,32 | 12 % |
| Ventilateur, sèche-cheveux | 5 | 0,15 | 0,00, sauf un à 0,74 | 20 % |
| **Brouhaha de voix** | 2 | **0,70** | 0,67 à 0,73 | 85 % |

Trois leçons :

1. **Il faut souffler sur le micro, pas devant.** Un souffle qui ne le touche pas est un chuintement
   aigu. L'écran dit donc de mettre « le bas du téléphone à une main de la bouche ». Si le réglage est
   fait ainsi, le seuil des graves s'adapte au téléphone.
2. **Crier ne sert presque à rien.** Les consonnes passent un peu, d'où les 10 % d'une voix.
3. **Un brouhaha est un mélange de voix sans note nette.** Il ne gêne que s'il est aussi fort que le
   souffle, ce qui n'arrive pas à un téléphone tenu près de la bouche (déduit, non essayé).

**Délai du calcul : 43 ms** entre le début du souffle et la demi-poussée (mesuré). Le délai du micro
lui-même s'y ajoute ; il n'est pas mesuré.

**Conséquence pour le jeu** : annulation d'écho éteinte, le micro entend aussi le haut-parleur. Une
clameur de stade jouée pendant la course pourrait pousser l'abeille. L'essai est muet ; le jeu devra
baisser le son pendant la course, ou le mesurer pendant le réglage.

### 2.4 Le réglage

1. **« Silence… »**, deux secondes : le bruit de la pièce. Rien ne compte à moins de 12 dB au-dessus.
2. **« Souffle fort ! »** : l'essai attend le souffle, puis le mesure deux secondes. Une voix ou un
   souffle trop faible sont refusés, avec la raison.
3. **« Ton souffle est réglé »** : la jauge est libre, on essaie avant de partir.

## 3. Le micro dans une page d'artefact

**Oui, dans un navigateur.** La plateforme a une capacité `microphone`, que la page déclare. Sans elle,
le micro est bloqué. Documentation de la plateforme, lue le 2026-12-26 :

- le premier toucher demande l'accord, **puis recharge la page** : il faut toucher une seconde fois ;
- le navigateur peut ensuite demander son propre accord, au nom de `claude.ai` ;
- **dans l'application Claude**, sur téléphone, le micro est refusé d'office. La page le dit et propose
  le toucher.

La capacité est déclarée sur la page de l'essai. Le trajet complet dans claude.ai n'a pas été essayé : il
demande un vrai compte et un vrai micro. Le mode d'emploi est en section 10.

## 4. Le mouvement

Le modèle est celui des [règles](../superpowers/specs/2026-12-26-hyperbzz-regles-design.md),
section 11.1. L'essai le résout par sa formule exacte, pas image par image : un téléphone à 60 images par
seconde et un autre à 120 donnent le même temps (écart sous 0,1 ms, vérifié).

| Vérification | Attendu | Obtenu |
|---|---|---|
| Vitesse maximale | 54 km/h | 54 km/h |
| Moitié de la vitesse perdue, sans souffle | 1,4 s | 1,386 s |
| 100 m à plein souffle, sans pause | « neuf secondes » | 8,6 s |

Temps sur 100 m, avec des joueurs simulés :

| Joueur | Temps |
|---|---|
| Souffle à 90 %, 4 s, puis 0,8 s d'inspiration | 10,9 s |
| Souffle à 80 %, 3 s, puis 1 s | 13,0 s |
| Souffle à 60 %, 2 s, puis 1 s | 18,5 s |
| Toucher précis à 40 ms ; 80 ms ; 150 ms | 10,4 s ; 10,8 s ; 11,9 s |
| Adversaire de l'essai, force 0,85 | 12,5 s |

Les « dix à quinze » secondes prévues par les règles tiennent pour un souffle soutenu.

## 5. Le temps réel entre deux téléphones

### 5.1 Ce qu'il faut envoyer

Chaque téléphone fait avancer sa propre abeille. Il envoie quatre nombres : distance, vitesse, poussée,
heure de course. L'autre applique le même modèle entre deux messages.

Écart entre la place dessinée et la vraie place de l'adversaire (calculé par `outils/check.mjs`, 95 % du
temps / pire cas ; une abeille mesure environ 1,3 m dans l'essai) :

| Envois par seconde | Retard 50 ms | Retard 150 ms | Retard 300 ms |
|---|---|---|---|
| 2 | 0,13 / 0,61 m | 0,29 / 0,90 m | 0,63 / 1,40 m |
| 5 | 0,01 / 0,07 m | 0,07 / 0,20 m | 0,28 / 0,51 m |
| **10** | **0,00 / 0,07 m** | **0,04 / 0,19 m** | **0,22 / 0,49 m** |
| 20 | 0,00 / 0,03 m | 0,02 / 0,12 m | 0,17 / 0,38 m |

**Cinq envois par seconde suffisent ; dix donnent de la marge** quand un message se perd. Au-delà, le
retard du réseau domine.

### 5.2 Trois façons de les relier

| | **A. Relais WebSocket** | B. Canal de données WebRTC | C. Interrogation périodique |
|---|---|---|---|
| Principe | Les deux téléphones parlent au serveur, qui transmet | Les téléphones se parlent directement | Chaque téléphone demande au serveur « où est l'autre ? » |
| À construire | Une liaison ouverte et des salles de course en mémoire | La même liaison, pour la mise en relation, **plus** la connexion directe et ses échecs | Deux adresses HTTP |
| Services en plus | Aucun | Un serveur STUN, et un relais TURN quand le direct échoue. Exemple : [0,05 $ par Go](https://developers.cloudflare.com/realtime/turn/index.md) (vérifié). La part des liaisons à relayer, environ une sur cinq, est ancienne et peu sûre (lu) | Aucun |
| Charge par course de 12 s | 240 messages reçus, 240 envoyés : environ 60 Ko (estimé) | Presque rien au serveur | 48 requêtes à deux par seconde, 25 à 50 Ko (estimé) |
| Fluidité | Bonne | La meilleure | Faible : c'est la ligne « 2 » du tableau 5.1, avec l'attente en plus |
| Vie privée | L'ami ne voit rien du réseau de l'autre | **Les adresses réseau des joueurs sont échangées** ([RFC 8828](https://www.rfc-editor.org/rfc/rfc8828.html), vérifié) | Comme A |
| Arbitrage de l'arrivée | Le serveur voit toute la course | Le serveur ne voit rien : il faut lui renvoyer le résultat | Le serveur voit la course |
| Sert aussi à la présence et à l'invitation | Oui | Non | Oui, avec du retard |

**Recommandation : A.** La présence et l'invitation demandent déjà une liaison ouverte ; la course n'y
ajoute que des messages. WebRTC n'économise que 60 Ko par course, contre un service de plus et des
adresses révélées. Le serveur est prévu en TypeScript : Node sait ouvrir une WebSocket comme client, pas
comme serveur, d'où une dépendance, par exemple `ws`.

Ce que cela demande au serveur prévu :

1. rester allumé, avec des liaisons longues : un hébergement qui s'endort entre deux requêtes ne convient
   pas ;
2. un seul processus au départ, puisque les courses sont en mémoire ; en avoir plusieurs demanderait de
   diriger les deux amis vers le même ;
3. rien de nouveau dans SQLite, sauf le résultat et le boost.

### 5.3 Le déroulé d'une course

1. Les deux joueurs règlent leur micro **avant** : le serveur attend deux « prêt ».
2. Le serveur donne le départ « dans 4 secondes ». Chaque téléphone a mesuré son décalage d'horloge par
   cinq allers-retours, et garde le plus rapide.
3. Chaque téléphone mesure son temps **depuis son propre départ**. Le retard du réseau ne change donc
   pas le temps de course.
4. Le serveur compare les deux temps. Il refait le calcul avec les poussées reçues, et refuse un temps
   plus court que le minimum possible, 8,6 s. Il tire le boost lui-même.

### 5.4 Si un joueur perd le réseau (choix de l'agent)

| Durée de la coupure | Ce qui se passe |
|---|---|
| Moins de 2 s | L'autre téléphone continue la dernière poussée connue. Rien ne se voit, ou un petit rattrapage |
| De 2 à 10 s | L'abeille absente glisse sur sa lancée. L'écran dit « Zonzon a perdu le réseau ». Le coureur coupé, lui, continue chez lui |
| Il revient | Il renvoie ses poussées manquantes et son temps, s'il est arrivé. Il compte normalement |
| Plus de 10 s, ou page fermée | Celui qui reste finit sa course et reçoit le boost. L'autre revient à son voyage, sans pénalité |
| Les deux sont coupés | Course annulée, sans boost |

Un téléphone verrouillé ou un appel coupe le micro et la page : même règle.

## 6. Savoir que deux amis sont en ligne

**Avec la liaison de la section 5.** Tant que la page est visible, le téléphone garde une WebSocket
ouverte.

1. Le téléphone s'annonce avec son numéro secret, dans le premier message chiffré, **jamais dans
   l'adresse** : une adresse finit dans des journaux.
2. Le serveur retrouve la ruchée et ses amis. Il garde en mémoire « qui a une liaison ouverte », et rien
   d'autre : pas d'historique, pas de « vu il y a dix minutes ».
3. Il prévient les amis présents avec le **pseudo et le code ami**, jamais le numéro secret.
4. Page cachée ou liaison muette depuis 45 secondes : le joueur n'est plus en ligne.
5. L'invitation porte un identifiant à usage unique et expire après 30 secondes. Une seule à la fois,
   entre amis réciproques. Refuser ne dit rien d'autre que « pas maintenant ».

**Ce que cela change** : les amis voient quand on joue. Recommandation : un réglage « Me montrer en
ligne », allumé par défaut, qui coupe la présence dans les deux sens. L'écran d'échange du code ami doit
le dire, comme il doit déjà parler de la commune ([E8](e8-commune-du-joueur.md), section 6.3).

**Sans liaison ouverte**, une question toutes les 20 secondes suffirait à la présence. L'invitation
arriverait alors avec 20 secondes de retard au pire.

## 7. L'équité

| Problème | Réponse | Dans l'essai |
|---|---|---|
| Deux micros n'ont pas le même niveau | Chacun court par rapport à son propre plein souffle | Oui |
| Deux micros n'ont pas le même silence | La même échelle de 25 dB pour tous, au lieu d'aller du silence au maximum | Oui |
| Plus de coffre | Plafond : au-delà de son maximum, on ne gagne rien | Oui |
| Se régler tout bas, puis souffler fort | Le maximum ne fait que monter : il rattrape le vrai souffle en une à deux secondes | Oui |
| Un téléphone filtre les graves | Le seuil des graves suit le souffle du réglage. Vérifié en coupant les graves sous 150 et 300 Hz sur de vrais souffles : la poussée varie de 0,03 au plus | Oui |
| Le micro sature | Le test des graves est suspendu quand le signal touche le plafond | Oui |
| **Un ventilateur collé au micro** | Indiscernable d'un souffle, sauf qu'il ne respire pas. Un **souffle continu maximal** l'arrête : à 5 s, il s'immobilise avant la ligne (vérifié) | Réglage, éteint par défaut |
| Un programme qui invente des poussées | Rien ne l'empêche. Le serveur peut seulement refuser l'impossible | Sur papier |

**Recommandation** : allumer le souffle continu maximal, entre 5 et 6 secondes, si OshOEz ne le sent pas
en jouant. Il rend obligatoire la respiration que les règles décrivent. Pour le reste, laisser faire :
c'est une course entre amis pour un petit boost. Les victoires iraient pourtant au Tableau d'honneur :
c'est là que la triche compterait.

**La santé.** Souffler fort plusieurs fois de suite peut faire tourner la tête : trop respirer fait
baisser le gaz carbonique du sang ([Cleveland Clinic](https://my.clevelandclinic.org/health/symptoms/hyperventilation),
lu). La page le dit et propose le toucher. Dans le jeu, une pause entre deux courses serait prudente.

## 8. L'autre commande : toucher en rythme

Un cercle se remplit toutes les 0,8 seconde ; on touche l'écran, n'importe où, quand il est plein.

- **La précision compte, pas la vitesse.** Un seul toucher par battement : marteler l'écran ne sert à
  rien. C'est moins fatigant, et plus juste pour qui a du mal à toucher vite.
- **Réglée contre le souffle** : poussée maximale de 0,8, pour qu'un toucher précis à 80 ms fasse
  10,8 s, contre 10,9 s pour un bon souffle avec sa pause.
- Elle remplace le souffle dès que le micro est refusé, absent ou muet. Au clavier : la barre d'espace.
- **Limite** : elle demande de voir le cercle et de tenir un rythme. Une vibration à chaque battement
  aiderait ; Safari sur iPhone ne la permettait pas jusqu'ici (de mémoire, non vérifié).

Dans le jeu, l'adversaire devrait voir quelle commande l'autre utilise (choix de l'agent).

## 9. La vie privée

**Le son ne quitte jamais le téléphone. Seul un nombre part : la poussée.** Ce que le code doit tenir :

1. **Un seul fichier touche au micro** (`mic.js`). Il ne rend que cinq nombres par image.
2. **Le son va du micro à l'analyseur, et s'arrête là** : ni haut-parleur, ni enregistreur, ni fichier.
   Le même petit tableau est réécrit à chaque image.
3. **Pas de réseau dans ces fichiers.** `check.mjs` échoue s'il y trouve `fetch`, `WebSocket`,
   `sendBeacon`, `RTCPeerConnection`, `MediaRecorder` ou un stockage. Dans le jeu, la règle vaudra pour
   le module du micro ; le module réseau ne recevra que la poussée.
4. **Le micro ne s'ouvre qu'à un toucher, et se ferme** au bouton « Couper le micro », au changement de
   commande et à la fermeture de la page. Dans le jeu : aussi à la fin de la course.
5. **L'analyse ne part jamais seule** : niveau et périodicité décrivent un peu la voix. Le bouton
   « Copier les mesures » est un geste volontaire.

Une suite de poussées, dix par seconde, ne permet pas de retrouver des mots (déduit).

## 10. Essayer sur le téléphone

1. Copier l'adresse https://claude.ai/artifact/6kv996uohe9HK6gVuhuX8c et la coller **dans Safari**
   (iPhone) ou Chrome (Android). Toucher le lien risque d'ouvrir l'application Claude, où le micro est
   bloqué.
2. Se connecter à claude.ai si la page le demande : elle est privée.
3. Toucher « Souffler dans le micro » et accepter. Si la page se recharge, toucher à nouveau.
4. Suivre le réglage, puis **parler** et **souffler** devant la jauge avant « Départ ».
5. Après la course, « Copier les mesures » et les coller dans la discussion.

Deux choses à sentir surtout : la jauge suit-elle le souffle, et la course donne-t-elle envie de
reprendre son souffle ? Tout se change dans « Réglages ».

## 11. Ce qui a été vérifié

| Vérification | Résultat |
|---|---|
| `node outils/check.mjs` : mouvement, équilibre, détection, erreur de dessin, vie privée | Tout est bon |
| Chromium sans écran, 390 × 844 : course complète au micro simulé (un vrai souffle, en boucle) | Au bout en 12,2 s ; aucune erreur en console |
| La même au toucher | Au bout, en 10,7 à 11,4 s selon l'essai ; aucune erreur |
| Micro réglé au souffle, puis **voix seule** pendant la course | N'arrive pas en une minute : poussée moyenne 0,10 |
| Micro refusé ; micro muet | Message clair, retour au choix de la commande |
| 1280 × 720 | S'affiche ; course au toucher complète |

## 12. Ce qui n'est pas vérifié

- **Tout sur un vrai téléphone** : permission, niveau, saturation, traitements imposés, images par
  seconde. Aucun iPhone, aucun Android. Le moteur de Safari n'a pas pu être lancé sur la machine d'essai.
- Le trajet dans claude.ai : accord, rechargement, puis micro.
- Le délai du micro lui-même.
- La détection repose sur trois souffles dans un micro, et aucun n'est annoncé comme venant d'un
  téléphone.
- Deux téléphones face à face : même souffle, même avance ?
- Le temps réel : rien n'est construit. Les volumes sont estimés, les retards sont des hypothèses.
- Un navigateur intégré à une autre application.

## 13. Questions pour OshOEz

1. **Un souffle continu maximal de 5 à 6 secondes ?** Il bloque le ventilateur et oblige à respirer.
   Recommandé : oui, après l'avoir essayé dans « Réglages ».
2. **Les amis voient-ils quand on joue, par défaut ?** Recommandé : oui, avec un réglage pour se cacher.
