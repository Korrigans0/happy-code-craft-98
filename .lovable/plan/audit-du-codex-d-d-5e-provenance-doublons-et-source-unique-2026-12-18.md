# Audit du Codex D&D 5e : provenance, doublons et source unique

Rapport du 18/12/2026, en lecture seule. Aucun code, donnée, migration, réglage, commit ou publication modifié. Aucune fusion ni suppression n'est proposée à l'exécution sans validation du propriétaire. Dossier suivant : conception des classes Aetheria.

Nature des affirmations : **[P]** confirmé par le propriétaire, **[O]** observé ce jour dans le code ou la base, **[W]** lu ce jour sur la page officielle citée, **[H]** hypothèse à confirmer.

## 1. Constat principal

1. **Le Codex D&D a deux sources parallèles** [O]. « Contenu officiel » lit le SRD 5.1 en ligne via Open5e et le traduit automatiquement. « Communauté & MJ » lit trois tables locales de 518 lignes marquées « officiel ». Le même élément apparaît donc des deux côtés.
2. **Les tables locales n'ont aucune provenance démontrable** [O] : créées le 23/12/2025, sans auteur, sans fichier d'import dans le dépôt, sans mention de source.
3. **Plusieurs entrées locales portent des noms absents du SRD** [H] : 8 créatures, une dizaine d'objets, plusieurs sorts.
4. **Aucun doublon exact à l'intérieur d'une table** [O]. Les doublons internes sont des doubles traductions probables.
5. **Les textes locaux sont des résumés courts** [O] (75 caractères en moyenne), pas des blocs de règles complets.
6. **Le Codex existe en deux langues, à préserver toutes les deux** [P]. Le français et l'anglais d'une même entrée ne sont jamais un doublon.

## 1 bis. Les deux langues aujourd'hui

| Source | Anglais | Français | Clé commune |
|---|---|---|---|
| Contenu officiel en ligne | Texte d'origine du SRD, lu en direct [O] | Traduction automatique, 227 entrées en cache ; les autres sont traduites à la première consultation [O] | Oui : une clé par entrée, identique dans les deux langues (par exemple `dnd5e:monsters:goblin`) [O] |
| Tables locales | Aucune version anglaise [O] | 518 lignes en français seulement [O] | Non : aucun lien vers l'entrée anglaise ni vers le SRD [O] |

Conséquences :
- Le sélecteur de langue n'existe que dans « Contenu officiel » ; « Communauté & MJ » est en français seulement.
- Les collisions de traduction (anomalies 15 à 17) sont des erreurs internes au français : deux entrées anglaises distinctes reçoivent le même nom français. Elles se corrigent sans rien supprimer.
- Les doublons à chercher sont uniquement ceux d'une même langue : deux lignes françaises pour une seule entrée du SRD.

## 2. Sources et licences

| Source | Éditeur | Licence | Périmètre | Attribution | Décision proposée |
|---|---|---|---|---|---|
| SRD 5.1 anglais, https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf | Wizards of the Coast | CC-BY-4.0 [W] | Règles, 12 classes, 9 peuples, sorts, objets, monstres du document | Déclaration exacte imposée, sans autre mention de Wizards [W] | Conserver : référence de la version anglaise |
| SRD 5.1 français, https://media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1_FR.pdf | Wizards of the Coast | CC-BY-4.0 [W] | Même périmètre, noms français officiels | Déclaration française fournie dans le document [W] | Conserver : référence de la version française, à la place de la traduction automatique |
| SRD 5.2.1, https://www.dndbeyond.com/srd | Wizards of the Coast | CC-BY-4.0 [W] | Règles 2024 ; version française du 08/12/2025 [W] | Déclaration propre au 5.2 | À décider : ne pas mélanger avec le 5.1 |
| Open5e, https://open5e.com/legal et https://open5e.com/sources | Open5e | Variable selon le document [W] | Agrège le SRD et des éditeurs tiers, certains sous OGL seulement [W] | Celle de chaque document | Remplacer par une copie locale issue du PDF officiel ; conditions d'usage de l'interface à vérifier |
| Tables locales (115 monstres, 209 sorts, 194 objets) | Inconnu | Inconnue | Mélange de noms SRD et hors SRD | Aucune | À vérifier ligne par ligne ; retirer de la proposition tout ce qui n'est pas couvert |
| Traductions automatiques en cache (227) | Produites par le site, août 2026 | Adaptation d'un contenu CC-BY | 107 monstres, 80 sorts, 40 objets | Doit signaler la modification | Remplacer par la terminologie officielle française |

Date de vérification de toutes les lignes : 18/12/2026.

Sur le site [O] : la page Crédits porte la déclaration anglaise du SRD 5.1 ; le Codex affiche « licence OGL », ce qui la contredit ; rien n'indique que les textes sont traduits ou résumés.

## 3. Inventaire

| Catégorie | Local | En ligne (cache) | Noms communs aux deux |
|---|---|---|---|
| Monstres | 115 | 107 | 28 |
| Sorts | 209 | 80 | 35 |
| Objets | 194 | 40 | 12 |
| Classes | 12 noms dans le code | — | — |
| Peuples | 9 noms dans le code | — | — |
| Règles | Calculs seulement, aucun texte | — | — |

Classes et peuples D&D : listes de noms simples, cohérentes avec le SRD 5.1 [H]. « Demi-Orc » et « Halfelin » y sont légitimes : ils appartiennent à D&D, pas à Aetheria.

## 4. Anomalies

Les identifiants sont les 8 premiers caractères. Un nom identique ne prouve pas un doublon : la colonne « Nature » le précise.

| # | Élément | Identifiants | Nature | Preuve | Références | Recommandation |
|---|---|---|---|---|---|---|
| 1 | Deux sources affichées | toutes | Superposition dans la version française | 75 noms français communs | — | Source unique bilingue (section 6) |
| 2 | Beholder, Flagelleur mental, Dévoreur d'intellect | c01420e1, 98abe284, 222868a7 | Hors SRD [H] | Absents du cache SRD | Aucune | Retirer de la proposition après contrôle sur le PDF |
| 3 | Barghest, Korred, Vegepygmy, Pixie, Rhinocéros laineux | 62945b75, 28231ad9, 59168cd5, 2e539a4e, 7cdcec34 | Hors SRD [H] | Idem | Aucune | À vérifier |
| 4 | Main de Vecna, Œil de Vecna, Épée de Kas | 87bb7c19, 9be36ed0, 950d1df1 | Hors SRD [H] | Noms propres protégés | Aucune | Retirer de la proposition |
| 5 | Livre de Vile Ténèbres, Livre de Lumière Exaltée, Masse de Saint Cuthbert, Marteau de Moradin | 1359f985, 00f70fd0, fac7affe, 7aa0e5e0 | Hors SRD [H] | Idem | Aucune | Retirer de la proposition |
| 6 | Crâne de Démogorgon, Portail de Baphomet | d1f770f5, 7b4873fb | Origine inconnue | Aucune source identifiée | Aucune | À vérifier |
| 7 | Épée de Mordenkainen | 9191ac62 | Nom non conforme [H] | Le SRD retire les noms propres | Aucune | Renommer selon le SRD français |
| 8 | Couronne du dément, Arme élémentaire, Cercle de pouvoir, Mot de pouvoir guérison, Mot de pouvoir douloureux, Frappe du zéphyr, Collet | à relever | Hors SRD [H] | Connus d'autres ouvrages | À relever | À vérifier |
| 9 | Mirage (niveau 2) et Mirage (niveau 7) | fef406b2, 332afc98 | Homonymes, contenus différents | Niveaux distincts | Aucune | Corriger les noms, ne pas fusionner |
| 10 | Feuille morte / Léger comme une plume | à relever | Double traduction probable | Deux noms français d'un même sort [H] | À relever | Comparer au SRD, puis fusion à valider |
| 11 | Communication à distance / Envoi de message | à relever | Double traduction probable | Idem | À relever | Idem |
| 12 | Bandeau d'intelligence / Diadème de l'intellect ; Épée ardente / Épée de feu ; Armure de puissance naine / Harnois du nain | à relever | Double traduction probable | Idem | À relever | Idem |
| 13 | Sac dévoreur / maudit ; Armure de vulnérabilité / maudite ; Bouclier capteur de sorts / légendaire ; Tome de Compréhension / Claire ; Bâton du mage / Mage Archimage | à relever | Variantes ou doublons | Noms proches | À relever | Statuer au cas par cas |
| 14 | Beholder, Pixie, Sprite, Treant, Shambling Mound, Vegepygmy | — | Noms laissés en anglais | Liste locale | — | Reprendre les noms officiels français |
| 15 | « Jeune dragon bleu », « jeune dragon d'airain », « jeune dragon de bronze » | wyrmling et young de chaque couleur | Collision de traduction | Deux âges, un seul nom | — | Corriger la traduction |
| 16 | « Dragon de cuivre adulte » | adult-brass-dragon, adult-copper-dragon | Collision de traduction | Deux métaux, un seul nom | — | Corriger |
| 17 | « Fléau » | spells:bane, spells:blight | Collision de traduction | Deux sorts, un seul nom | — | Corriger |
| 18 | Personnage Aetheria lié à du contenu D&D | ff58ec15 | Fuite entre systèmes | Épée longue +1 (1231d08f), Armure +1 (bf026c62), 3 sorts (1a8445a0, db90022c, 0d1ea304) | Seule référence entrante trouvée | Préserver la fiche ; ne supprimer aucune de ces 5 lignes |
| 19 | Libellé « licence OGL » | interface | Mention incohérente | Crédits en CC-BY | — | Aligner sur CC-BY-4.0 |

Références entrantes contrôlées [O] : favoris 0, participants de combat 0, jetons de monstre 0, entités de campagne 0, paquets de la boutique 0, personnages D&D 0, campagnes D&D 3 (sans lien par identifiant).

## 5. Limites de cet audit

- La liste « hors SRD » repose sur ma connaissance du document : elle doit être confirmée nom par nom contre le PDF officiel français.
- La version anglaise est lue en direct et n'est pas stockée : je n'ai pas pu en inventorier les entrées une à une.
- Les 518 textes locaux n'ont pas été comparés mot à mot à une source tierce.
- Les conditions d'usage de l'interface Open5e n'ont pas été trouvées.
- Les identifiants « à relever » demandent une requête de plus, sans modification.
- Je ne rends pas d'avis juridique : la décision finale revient au propriétaire.

## 6. Source unique proposée

```text
SRD officiel anglais          SRD officiel français
        \                          /
         v                        v
   Entrée D&D unique (clé stable, version du SRD, page)
        |-- libellés et contenu EN
        |-- libellés et contenu FR
        v
   Codex (sélecteur FR / EN), plateau, fiches

Créations des MJ : à part, jamais marquées « officiel »
```

- Une entrée officielle existe une fois, avec une clé stable ; ses versions française et anglaise y sont rattachées.
- Changer de langue affiche la même entrée, jamais une autre ligne.
- Fiches, plateau et favoris référencent la clé, pas un nom : un lien reste valable dans les deux langues.
- Une entrée sans version française validée reste visible en anglais, signalée comme telle.
- Chaque fiche affiche la source et, le cas échéant, la mention « traduit » ou « résumé ».
- L'onglet « Communauté & MJ » ne montre plus que les créations.
- Seules les lignes au système « D&D 5e » sont concernées.

## 7. Ordre de correction proposé (rien n'est appliqué)

1. Décision : version de référence (5.1 ou 5.2.1), la même pour les deux langues.
2. Contrôle nom par nom des 518 lignes françaises contre le PDF officiel français ; liste « couvert / non couvert ».
3. Table de correspondance : entrée du SRD, clé, nom anglais, nom français officiel, ligne locale éventuelle.
4. Rapport de fusion et de retrait, avec les 5 lignes référencées marquées « à conserver ».
5. Validation du propriétaire.
6. Mise en place de la source unique, puis correction des mentions de licence.
7. Recette D&D de non-régression ; Glyphes rejoué en contrôle.

## 8. Décisions attendues

1. SRD 5.1 ou SRD 5.2.1 comme référence unique ?
2. D'où viennent les 518 lignes locales du 23/12/2025 ?
3. Les entrées hors SRD : retrait, ou conservation comme créations privées non publiques ?
4. Le personnage Aetheria `ff58ec15` : laisser tel quel, ou lui retirer ses liens D&D plus tard ?

## 9. Dossier suivant : classes Aetheria

Cadre retenu [P] : 25 classes au maximum au lancement, sans objectif d'atteindre 25 ; arbres de compétences interconnectés ; orientations multiples ; progression jusqu'au niveau 15. Point de départ [O] : 16 classes (6 classiques, 10 avancées), sans sous-classe. Le dossier sera une proposition à valider, sans canon inventé, avant toute intégration.

## 10. Complément vérifié après approbation — 18/12/2026

L'approbation du dossier n'autorise pas les fusions, suppressions ou modifications du produit : les décisions de la section 8 restent ouvertes. Ce complément ne change que le rapport. Il rectifie les conclusions antérieures lorsqu'elles reposaient sur des hypothèses.

### Documents primaires effectivement téléchargés et inspectés

- SRD 5.1 anglais, URL de la section 2 : 403 pages. SHA-256 `2504d2a0abb0a4d491a939be4f17910a2dde0312570ab8d208080225ccf0a1f0`.
- SRD 5.1 français, URL de la section 2 : 446 pages. SHA-256 `f5cdd4d34c8e61f9c2db5cbaeaf7c75f245a3de001136b7e9037a653c7aa1ccc`.
- Les deux pages 1 accordent CC-BY-4.0 et donnent l'attribution exigée. Le PDF français garde aussi une ancienne mention « interdit à la revente » en pied de page : la contradiction typographique est consignée, pas interprétée ici comme une restriction nouvelle de CC-BY. La licence et la notice primaire doivent rester associées au dossier.
- Le texte intégral a été extrait pour rechercher les entrées litigieuses ; ce n'est pas une comparaison manuelle exhaustive des 518 fiches locales, champ par champ.

### Inventaire anglais effectivement lu

Requêtes GET directes vers `https://api.open5e.com/v1/{monsters,spells,magicitems}/?document__slug=wotc-srd&limit=1000`. Aucun appel à la fonction de traduction du site (qui pourrait écrire dans le cache).

| Catégorie | Entrées reçues | Pagination restante | Doublons de slug | Doublons de nom EN |
|---|---:|---|---:|---:|
| Monstres | 322 | Aucune | 0 | 0 |
| Sorts | 319 | Aucune | 0 | 0 |
| Objets | 237 | Aucune | 0 | 0 |

Ces nombres sont ceux de l'API le 18/12/2026, pas ceux du cache français. **La limite de la section 5 sur l'inventaire anglais est donc levée pour ces trois catégories.** La concordance de chaque fiche API avec le PDF n'est pas encore établie.

Métadonnées primaires de l'API : `https://api.open5e.com/v1/documents/?slug=wotc-srd` renvoie un document « 5e Core Rules », version 5.1, organisation Wizards of the Coast, licence « Open Gaming License ». L'adresse détaillée `/documents/wotc-srd/` renvoie 404. **Le libellé OGL de l'interface n'est donc pas faux par rapport à sa source API.** Le problème est l'absence de distinction entre cette source OGL et la référence CC-BY revendiquée dans les crédits. Le PDF officiel CC-BY est la référence proposée ; ne pas réétiqueter aveuglément toutes les données API.

### Corrections importantes des conclusions de l'audit

1. L'absence d'une entrée dans les 227 traductions mises en cache ne démontre jamais son absence du SRD. Le cache est incomplet.
2. Les noms Beholder, Mind Flayer et Pixie sont cités dans le SRD anglais p. 254 (présentation des types de monstres). Pixie apparaît aussi en français p. 282. **Une mention n'est pas un bloc de statistiques** : elle ne valide pas le contenu des fiches locales. Remplacer « nom hors SRD » par « fiche non justifiée par une entrée canonique identifiée ».
3. L'Orbe des dragons est explicitement présent : EN p. 252–253, FR p. 280. La Sphère d'annihilation est présente : EN p. 247, FR p. 271–272. Le statut « artefact » n'est pas un motif d'exclusion.
4. Main/Œil de Vecna, Épée de Kas et Livres exalté/vil : aucune entrée correspondante identifiée dans le SRD 5.1. Ne pas conclure que tous les noms propres sont interdits ; constater seulement l'absence de source couvrant la fiche concernée.
5. « Épée de Mordenkainen » doit être comparée à **Épée arcanique**, FR p. 158 / Arcane Sword EN p. 119. C'est un candidat au remplacement par la fiche officielle, pas une correction automatique du nom seule.
6. Les doublons potentiels d'objets ont parfois des raretés différentes : leur fusion reste indécidable sans comparaison de tous les effets. L'absence de référence n'autorise pas une suppression.
7. La formule « aucun doublon exact » des sections 1 et 4 concerne les noms et les signatures de champs contrôlées ; elle ne constitue pas un test exhaustif d'identité de tous les champs stockés.

### Complément des identifiants et impacts

Tous les identifiants ci-dessous sont complets. Pour les candidats listés, les recherches par UUID donnent zéro référence dans favoris, participants de combat, JSON des personnages (inventaire et system_data), jetons et scènes, paquets, entités. Les colonnes de sorts connus/préparés et d'équipement ont aussi été vérifiées : zéro pour ces candidats. Les cinq lignes historiques référencées par le personnage Aetheria restent hors de toute proposition de suppression.

| Candidat | IDs complets | Preuve / décision proposée |
|---|---|---|
| Feuille morte / Léger comme une plume | `5d9fa4d8-ff05-403b-b6ef-23eafbb75c4a` / `ed51478a-7f2e-4418-839e-cda1956acb30` | Même niveau 1, école, durée et portée ; Feather Fall EN p. 142. Comparer les effets avant fusion |
| Communication à distance / Envoi de message | `d2b7a7dd-2348-4281-a235-66eaf20f02f7` / `7b86ada4-2325-4828-b737-cbf1dfedb2c1` | Même niveau 3, école et durée ; Communication à distance FR p. 141 / Sending EN p. 177. Candidat doublon, pas encore confirmé |
| Mirage niveau 2 / niveau 7 | `fef406b2-9055-4068-b95a-f183bdbd1c4a` / `332afc98-dc8c-4504-8801-711864c1f7ff` | Homonymes distincts. Mirage officiel niveau 7 FR p. 181. Ne pas fusionner ; correspondance du niveau 2 non résolue |
| Bandeau / Diadème | `c07db27f-ce42-4b54-bd38-8fe1fb9c545f` / `f5038c1b-48ff-4e21-b4a5-f15c07662fd9` | Peu commun / rare : différence réelle. Bandeau officiel FR p. 236 / EN p. 225. À comparer |
| Épée ardente / Épée de feu | `1abce8cb-d327-4a25-aa32-8e6b189230c8` / `bb55e509-4aab-406d-bd1c-635db98263b0` | Même rareté et harmonisation ; Flame Tongue EN p. 223. À comparer |
| Armure de puissance naine / Harnois du nain | `5b04636e-3418-46f3-a580-98fedbfb062d` / `b0e1bcd5-38a9-4667-bd70-fba21d1c93ee` | Toutes deux légendaires et harmonisées ; Dwarven Plate EN p. 220. Vérifier les propriétés et les écarts au SRD |
| Sac dévoreur / maudit | `a4cb239d-b10e-4752-9e9c-ec4616079ddc` / `963110d7-97b8-41e4-ac06-61b7214ed94a` | Même rareté, types différents ; Sac dévoreur FR p. 268. À comparer |
| Armure de vulnérabilité / maudite | `fb6b8d6a-6eec-47fd-b213-e01a7c928886` / `6bb66755-48ab-4d52-983f-55ae40acef40` | Même rareté et harmonisation ; FR p. 232 / EN p. 209. À comparer |
| Bouclier capteur / légendaire | `d9825211-6ea6-45c9-8082-62e9eabca44c` / `51f4cdb0-f045-45a2-beb6-57018c4612f0` | Très rare / artefact : variantes non fusionnables sans preuve ; Spellguard Shield EN p. 242 |
| Tome de Compréhension / Claire | `7d998a1f-ac34-46d3-800b-e6a26f24ce67` / `35253460-226c-448f-adfd-107e0f1ce561` | Même rareté ; Tome of Understanding EN p. 247. À comparer |
| Bâton du mage / Mage Archimage | `6b2fe0c9-c5cf-4a73-b9ab-344dfe1375fa` / `42689056-54c3-4106-9bdd-f2c2853b4c76` | Rare / artefact : écarts substantiels ; Staff of the Magi EN p. 244. À comparer |

Autres candidats dont les IDs manquaient : Arme élémentaire `82b5632a-a90b-469f-9550-54a03a5cf019`, Cercle de pouvoir `e565379d-7039-4826-9ec7-63529e6a2a39`, Collet `f81f9065-111d-4a71-b2df-80c272a7e4dc`, Couronne du dément `c515438b-96ee-4cc0-8100-44e4b71bbba6`, Frappe du zéphyr `39d91bbe-e908-4351-a9ed-c105c97537fd`, Mot de pouvoir douloureux `842fac8e-9629-4364-a466-3cec9f2a562b`, Mot de pouvoir guérison `2a99b1e4-6956-4df6-875a-a03000dc2883`, Épée de Mordenkainen `9191ac62-ec41-40e2-8168-b0b7f42952e6`.

### Prochaine étape et limites restantes

- Choisir la même édition SRD pour FR et EN avant de construire le catalogue canonique. Recommandation : 5.1 pour minimiser l'écart avec le code actuel, sans imposer ce choix.
- Obtenir la provenance des 518 lignes locales ; un texte court n'est pas automatiquement autorisé.
- Achever la matrice de couverture de toutes les entrées et la comparaison de leurs propriétés, puis soumettre une liste explicite d'IDs à fusionner/remplacer/archiver. Aucun de ces changements n'est approuvé par le présent rapport.
- Les contrôles par UUID ne détectent pas les références anciennes stockées par nom, ni les liens présents dans des documents externes. Ils ne prouvent pas l'absence totale de dépendance.
- Les versions linguistiques, les âges de dragons, les types de métal, les bonus +1/+2/+3 et les éditions différentes ne sont jamais fusionnés automatiquement.

## 11. Rectifications issues de la matrice individuelle (18/12/2026)

La version détaillée de l’étape 2 et son [annexe de 518 lignes](audit-du-codex-d-d-5e-annexe-matrice-des-518-entrees-2026-12-18.md) prévalent sur les hypothèses initiales ci-dessus. Les textes locaux n’ont pas une licence vérifiée du seul fait qu’une fiche SRD existe. « À vérifier / ne pas republier » s’applique à toute prose locale sans preuve. La mise en privé n’accorde aucune autorisation.

Antidote est de l’équipement non magique couvert par le SRD (FR p. 72 / EN p. 66), non une entrée hors SRD : 43 lignes n’ont pas de fiche couvrante identifiée, 7 rapprochements sont incertains et 49 lignes sont des variantes candidates à préserver. Les écarts Open5e ne sont pas des erreurs des PDF ou du contenu local (Basilic CA 15 dans les deux PDF). La comparaison complète des effets/traductions n’est pas certifiée ; seules la matrice automatisée, les correspondances nominales et les recherches d’UUID sont réalisées. Aucune fusion, suppression, modification, publication ou commit dans cette étape.
