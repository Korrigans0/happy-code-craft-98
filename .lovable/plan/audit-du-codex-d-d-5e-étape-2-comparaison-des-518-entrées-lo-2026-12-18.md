# Audit du Codex D&D 5e — étape 2 : comparaison des 518 entrées locales

Rapport du 18/12/2026, en lecture seule. Aucune donnée, aucun code, aucune migration, aucun réglage modifié ; aucun commit, aucune publication. Rien n'a été fusionné, supprimé, remplacé ou masqué.

Documents du dossier :
- Rapport initial : `.lovable/plan/audit-du-codex-d-d-5e-provenance-doublons-et-source-unique-2026-12-18.md`
- Matrice complète : [518 entrées, IDs complets et preuves](audit-du-codex-d-d-5e-annexe-matrice-des-518-entrees-2026-12-18.md), ajoutée au dossier uniquement. L’approbation du rapport n’autorise aucun changement du produit.

Nature des affirmations : **[O]** observé ce jour, **[H]** hypothèse à confirmer, **[NV]** non vérifié.

## 1. Méthode

- Sources primaires : SRD 5.1 anglais (403 p.) et français (446 p.), PDF Wizards of the Coast sous CC-BY-4.0, extraits page par page pour un contrôle automatisé. Les fiches reconnues par l’extraction ne sont pas un décompte canonique : titres coupés et variantes nécessitent une normalisation.
- Chaque entrée locale est rapprochée d'une fiche française par son nom, puis ses champs sont comparés à cette fiche. Le nom anglais est rattaché et contrôlé par niveau et école (sorts), rareté et harmonisation (objets), CA, PV et FP (monstres).
- 114 rapprochements C, D ou E reposent sur des alias ou variantes proposés ; ils ne sont pas une identité sémantique démontrée. Les 518 lignes ont été traitées individuellement par les contrôles, mais leurs effets complets ne sont pas tous validés manuellement.
- Aucun texte de règle n'est recopié dans le dossier.

## 2. Provenance des 518 entrées

| Preuve | Constat |
|---|---|
| Dates de création [O] | 19 lots de 10 à 40 lignes, tous le 23/12/2025 entre 18:20 et 18:38 UTC, le jour de création du projet |
| Auteur [O] | Aucun : `created_by` vide sur les 518 lignes |
| Fichier d'import [O] | Un seul, pour le premier lot (10 monstres, 12 sorts) : migration du 23/12/2025 à 18:20, retirée du dépôt le 09/05/2026 mais présente dans l'historique. Elle porte seulement les mentions « sorts D&D 5e de base » et « monstres D&D 5e de base » |
| 496 autres lignes [O] | Aucun import identifié dans les migrations, scripts et recherches historiques consultés ; ce constat ne prouve pas l’absence d’un import externe |
| Historique [O] | Deux enregistrements automatiques de l'outil de construction, à 18:22 et 18:39, décrivent l'ajout de sorts, monstres puis objets, dont « artefacts » et « objets maudits » |
| Source ou licence citée [O] | Aucune identifiée dans les colonnes, fichiers et traces consultés |

Conclusion : les 518 lignes ont été saisies pendant la séance de construction initiale, sans source déclarée [O]. Qu'elles aient été rédigées de mémoire par l'assistant de construction est probable mais non prouvé [H]. **Provenance des 518 textes locaux : à vérifier / ne pas republier tant que non justifiée.** Une correspondance SRD ne prouve pas la licence d’un texte importé ou de sa traduction. La conversation de ce jour-là n'est pas accessible [NV].

## 3. Résultat de la comparaison

| Lien avec le SRD 5.1 | Monstres | Sorts | Objets | Total |
|---|---:|---:|---:|---:|
| A. Nom officiel français identique | 83 | 175 | 74 | 332 |
| B. Graphie proche du nom officiel | 12 | 2 | 14 | 28 |
| C. Même fiche, nom non officiel | 11 | 20 | 27 | 58 |
| D. Variante d'une fiche générique (+1/+2/+3, type d'énergie, géant…) | 0 | 0 | 49 | 49 |
| E. Candidat incertain | 0 | 0 | 7 | 7 |
| F. Nom seulement mentionné, sans fiche couvrante | 4 | 2 | 3 | 9 |
| H. Équipement non magique couvert (Antidote) | 0 | 0 | 1 | 1 |
| G. Aucune entrée dans le SRD 5.1 FR ni EN | 5 | 10 | 19 | 34 |
| **Total** | 115 | 209 | 194 | 518 |

- **418 entrées A/B/C ont une correspondance nominale candidate avec une fiche officielle** dans les deux langues ; ce n’est pas une validation des effets ni de la provenance du texte local.
- **43 entrées (F, G) n’ont aucune fiche couvrante identifiée : « à vérifier / ne pas republier ».** Liste en section 5.
- Les anciens totaux de « 43 écarts de règle » et « 94 écarts de vocabulaire » ne sont pas une certification : ils mélangeaient des alertes de classement, un écart Open5e et des lignes PDF coupées. La matrice détaille les alertes contrôlées ; les effets complets et listes de classes restent à vérifier.
- Sur les 106 monstres rapprochés, 4 présentent des alertes dans les champs numériques contrôlés (CA ou vitesses). Cela ne valide pas toutes leurs capacités : la CA du Basilic local concorde avec les deux PDF (15), l’écart vient de l’API Open5e (12).
- Textes locaux courts, non reproduits : la matrice indique leur longueur et une mesure de mots communs au PDF. Ni absence de reprise littérale ni mots communs ne permettent de conclure à une création originale, une traduction autorisée ou une licence compatible.

## 4. Doublons, variantes, homonymes

Aucun doublon exact lorsque le nom et tous les champs de contenu contrôlés sont inclus. Des propriétés identiques peuvent correspondre à des variantes différentes. Rien n’est fusionnable sans validation.

| Fiche officielle | Lignes locales | Nature |
|---|---|---|
| Feuille morte / Feather Fall | Feuille morte `5d9fa4d8`, Léger comme une plume `ed51478a` | Doublon probable (double traduction) |
| Communication à distance / Sending | `d2b7a7dd`, Envoi de message `7b86ada4` | Doublon probable |
| Épée ardente / Flame Tongue | `1abce8cb`, Épée de feu `bb55e509` | Doublon probable |
| Bourrasque / Gust of Wind | `c3ccddf3`, Bouffée de vent `b7a6f40d` | Même fiche ; la seconde porte un niveau faux (3 au lieu de 2) |
| Bandeau d'intelligence | `c07db27f`, Diadème de l'intellect `f5038c1b` | Même fiche ; rareté fausse sur la seconde |
| Armure de vulnérabilité | `fb6b8d6a`, « maudite » `6bb66755` | Même fiche, type différent |
| Sac dévoreur | `a4cb239d`, « maudit » `963110d7` | Même fiche, type différent |
| Harnois nain | Harnois du nain `b0e1bcd5`, Armure de puissance naine `5b04636e` | Doublon possible, à comparer |
| Bâton du thaumaturge | Bâton du mage `6b2fe0c9`, Bâton du Mage Archimage `42689056` | Doublon possible |
| Bouclier gardesort | `d9825211`, `51f4cdb0`, `f456aff0` | Doublon possible (3 lignes) |
| Hache du berserker | `dfffd26e`, Épée maudite de berserker `93632856` | Doublon possible |
| Mirage | niveau 7 `332afc98`, niveau 2 `fef406b2` | Homonymes ; celle de niveau 2 ne correspond à aucune fiche identifiée |

- **Variantes candidates à préserver : 49 lignes**, conformité des valeurs/effets non certifiée (armes, armures, boucliers et baguettes +1/+2/+3, anneaux et potions de résistance par énergie, ceintures et potions de force de géant, pierres de Ioun, potions de soins, tapis volants).
- **Français et anglais** : les 518 lignes n'ont pas de version anglaise. Pour 468 d’entre elles (y compris l’équipement Antidote, hors 7 rapprochements E incertains), la fiche anglaise officielle est identifiée et notée dans la matrice. Aucune paire FR/EN n'est comptée comme doublon.
- **Superposition avec la traduction automatique** : 117 fiches existent aussi dans le cache français du « Contenu officiel » ; 35 y portent un autre nom français que le nom officiel.

## 5. Entrées sans fiche couvrante identifiée (43)

- Monstres (9) : Barghest, Beholder, Cyclope, Dévoreur d'intellect, Flagelleur mental, Korred, Pixie, Rhinocéros laineux, Vegepygmy.
- Sorts (12) : Arme élémentaire, Cercle de pouvoir, Collet, Contrat, Couronne du dément, Frappe du zéphyr, Mot de pouvoir douloureux, Mot de pouvoir guérison, Orbe chromatique, Rayon empoisonné, Souffle du dragon, Tsunami.
- Objets (22) : Amulette d'armure naturelle, Anneau de maladresse, Armure de poisse, Bâton de passage, Bottes de danse maudite, Crâne de Démogorgon, Cuirasse de commandement, Dague d'assassin, Épée de Kas, Épée de réponse, Épée de vengeance, Lance du dragon, Livre de Lumière Exaltée, Livre de Vile Ténèbres, Main de Vecna, Marteau de Moradin, Masse de Saint Cuthbert, Médaillon d'étranglement, Œil de Vecna, Perle de sagesse, Portail de Baphomet, Potion de longévité.

Aucune de ces 43 lignes n’a d’occurrence d’UUID dans les tables contrôlées [O]. Antidote est rectifié : équipement non magique couvert, FR p. 72 / EN p. 66, et non une entrée hors SRD. Identifiants complets et pages des simples mentions : dans la matrice.

## 6. Références entrantes

- Recherche des 518 identifiants dans les 53 autres tables publiques, y compris tokens/scenes des deux anciennes sauvegardes d’images : **5 identifiants cités, tous par le même personnage Aetheria** (Épée longue +1, Armure +1 et 3 sorts). Ces 5 lignes sont marquées « à conserver ».
- Aucun ID supplémentaire trouvé dans les deux sauvegardes d’images par extraction des UUID. Non vérifiés : références par nom, fichiers externes, historiques non accessibles [NV].

## 7. Constat nouveau sur Open5e

L'inventaire anglais lu via Open5e s'écarte du PDF officiel sur des points contrôlés [O] : Basilisk à CA 12 (PDF : 15, p. 265), écoles de Revivify et Mass Cure Wounds différentes du PDF (p. 175 et 162), fiches « Armure +1, +2 ou +3 » et « Bouclier +1, +2 ou +3 » absentes. Le PDF officiel doit rester la référence des deux langues.

## 8. Limites

- Les listes du registre D&D ont été relues : 12 classes et 9 peuples ont une entrée dans les PDF primaires (table complémentaire ci-dessous). Cela ne valide pas leurs règles implémentées. L’audit fonctionnel des calculs est hors de cette étape.
- Les noms anglais des fiches E, F et G reposent sur l'usage courant ; un nom anglais n'a pas été identifié pour 4 lignes (Contrat, Armure de poisse, Bâton de passage, Crâne de Démogorgon).
- La mesure de reprise littérale ne compare qu'au texte français officiel, pas à d'autres ouvrages.
- Ce rapport n'est pas un avis juridique.

## 9. Ordre proposé ensuite (rien n'est appliqué)

1. Matrice ajoutée au dossier d’audit uniquement ; aucun changement du produit.
2. Décisions du propriétaire ci-dessous.
3. Liste définitive d'identifiants par action : rattacher, renommer, corriger, conserver comme variante, retirer de l'affichage public.
4. Mise en place de la source unique bilingue, puis recette D&D et contrôle Glyphes.

## 10. Décisions attendues du propriétaire

1. **Édition de référence** : SRD 5.1 (celle comparée ici) ou SRD 5.2.1, la même pour le français et l'anglais.
2. **Preuves d’import** : fournir tout fichier original, autorisation, lien ou échange du 23/12/2025 disponible. À défaut, préparer un catalogue neuf à partir des PDF autorisés, sans réutiliser la prose locale. Mettre un contenu en privé ou le qualifier de « création » ne lui confère aucun droit.
3. **Source unique proposée** : valider la préparation d’une proposition utilisant seulement les fiches primaires autorisées et une correspondance stable FR/EN, avec table de conservation des anciens IDs. Aucune conservation de résumé local sans preuve ; aucune fusion/suppression/masquage autorisée par cet accord.
4. **Les doublons de la section 4** : la proposition ligne par ligne reste à faire ; aucun accord global de fusion n’est demandé à ce stade. Les variantes, homonymes et références seront préservés.
5. **Le personnage Aetheria qui cite 5 lignes D&D** : laisser tel quel ou corriger plus tard.

Dossier suivant, après ces décisions : conception des classes Aetheria, pour validation avant toute intégration.

## 11. Complément : classes et peuples (noms du registre, pas validation des règles)

Source du code relue : `artifacts/questmaster/src/lib/systems/dnd5e.ts` (registre déplacé dans la structure actuelle du dépôt). Ces noms ne sont pas 21 lignes supplémentaires des tables locales : les 518 lignes restent 115 monstres + 209 sorts + 194 objets. Aucune ligne `homebrew_content` au système `D&D 5e` trouvée.

| Catégorie | Nom du registre FR | Nom EN | PFR p. | PEN p. | Statut |
|---|---|---|---:|---:|---|
| Classe | Barbare | Barbarian | 9 | 8 | Nom couvert par les PDF CC-BY-4.0 |
| Classe | Barde | Bard | 12 | 11 | Idem |
| Classe | Clerc | Cleric | 16 | 15 | Idem |
| Classe | Druide | Druid | 20 | 19 | Idem |
| Classe | Ensorceleur | Sorcerer | 25 | 42 | Idem |
| Classe | Guerrier | Fighter | 30 | 24 | Idem |
| Classe | Magicien | Wizard | 32 | 52 | Idem |
| Classe | Moine | Monk | 36 | 26 | Idem |
| Classe | Paladin | Paladin | 47 | 30 | Idem |
| Classe | Rôdeur | Ranger | 52 | 35 | Idem |
| Classe | Roublard | Rogue | 56 | 39 | Idem |
| Classe | Occultiste | Warlock | 40 | 46 | Idem |
| Peuple | Humain | Human | 4 | 5 | Nom couvert par les PDF CC-BY-4.0 |
| Peuple | Elfe | Elf | 2 | 4 | Idem |
| Peuple | Nain | Dwarf | 4 | 3 | Idem |
| Peuple | Halfelin | Halfling | 3 | 4 | Idem, D&D uniquement |
| Peuple | Demi-Elfe | Half-Elf | 4 | 6 | Idem |
| Peuple | Demi-Orc | Half-Orc | 5 | 7 | Idem, D&D uniquement |
| Peuple | Drakéide | Dragonborn | 6 | 5 | Idem |
| Peuple | Gnome | Gnome | 7 | 6 | Idem |
| Peuple | Tieffelin | Tiefling | 7 | 7 | Idem |

Les calculs et textes de règles ne sont pas validés par une correspondance de noms. Les sous-types de D&D ne doivent pas imposer des sous-classes ou peuples à Aetheria.

## 12. Frontière de l’audit et prochaines validations

Le contrôle individuel automatisé est réalisé pour les 518 IDs et conservé dans l’annexe. La revue sémantique de chaque description/propriété/traduction, des capacités de monstre, des conditions de sort et des 49 variantes n’est **pas** achevée : le rapport ne prétend pas une homologation juridique ou mécanique exhaustive. Les références par UUID sont vérifiées, pas les liens par noms ou documents externes. Tous les textes locaux sans provenance restent « à vérifier / ne pas republier », y compris ceux dont le thème est dans le SRD.

Seules décisions utiles maintenant : choix SRD 5.1 ou 5.2.1 pour les deux langues ; fourniture des preuves d’import disponibles ; accord pour préparer une source primaire bilingue et une correspondance d’IDs, sans aucune action sur le produit. Le sort du personnage Aetheria lié aux cinq IDs sera proposé séparément, jamais corrigé automatiquement. Le prochain dossier produit reste la conception des classes Aetheria, pour validation avant intégration.
