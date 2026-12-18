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
