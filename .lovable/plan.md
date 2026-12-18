# Audit du Codex D&D 5e — étape 2 : comparaison des 518 entrées locales

Rapport du 18/12/2026, en lecture seule. Aucune donnée, aucun code, aucune migration, aucun réglage modifié ; aucun commit, aucune publication. Rien n'a été fusionné, supprimé, remplacé ou masqué.

Documents du dossier :
- Rapport initial : `.lovable/plan/audit-du-codex-d-d-5e-provenance-doublons-et-source-unique-2026-12-18.md`
- Matrice complète, une ligne par entrée (ID, nom local, fiche officielle FR et EN avec pages, lien, écarts, groupe, références, recommandation) : établie pour les 518 entrées, mais le mode plan ne m'autorise pas à l'enregistrer comme fichier séparé. Elle sera ajoutée au dossier dès l'approbation de ce rapport, sans autre changement.

Nature des affirmations : **[O]** observé ce jour, **[H]** hypothèse à confirmer, **[NV]** non vérifié.

## 1. Méthode

- Sources primaires : SRD 5.1 anglais (403 p.) et français (446 p.), PDF Wizards of the Coast sous CC-BY-4.0, lus page par page. 882 fiches françaises repérées (319 sorts, 321 monstres, 242 objets).
- Chaque entrée locale est rapprochée d'une fiche française par son nom, puis ses champs sont comparés à cette fiche. Le nom anglais est rattaché et contrôlé par niveau et école (sorts), rareté et harmonisation (objets), CA, PV et FP (monstres).
- 136 rapprochements sur 518 reposent sur ma lecture (nom local différent du nom officiel) : ils sont marqués C, D ou E dans la matrice et restent à valider.
- Aucun texte de règle n'est recopié dans le dossier.

## 2. Provenance des 518 entrées

| Preuve | Constat |
|---|---|
| Dates de création [O] | 19 lots de 10 à 40 lignes, tous le 23/12/2025 entre 18:20 et 18:38 UTC, le jour de création du projet |
| Auteur [O] | Aucun : `created_by` vide sur les 518 lignes |
| Fichier d'import [O] | Un seul, pour le premier lot (10 monstres, 12 sorts) : migration du 23/12/2025 à 18:20, retirée du dépôt le 09/05/2026 mais présente dans l'historique. Elle porte seulement les mentions « sorts D&D 5e de base » et « monstres D&D 5e de base » |
| 496 autres lignes [O] | Aucune migration, aucun script, aucun fichier source dans le dépôt ni dans son historique |
| Historique [O] | Deux enregistrements automatiques de l'outil de construction, à 18:22 et 18:39, décrivent l'ajout de sorts, monstres puis objets, dont « artefacts » et « objets maudits » |
| Source ou licence citée [O] | Aucune, nulle part |

Conclusion : les 518 lignes ont été saisies pendant la séance de construction initiale, sans source déclarée [O]. Qu'elles aient été rédigées de mémoire par l'assistant de construction est probable mais non prouvé [H]. **Provenance : à vérifier.** La conversation de ce jour-là n'est pas accessible [NV].

## 3. Résultat de la comparaison

| Lien avec le SRD 5.1 | Monstres | Sorts | Objets | Total |
|---|---:|---:|---:|---:|
| A. Nom officiel français identique | 83 | 175 | 74 | 332 |
| B. Graphie proche du nom officiel | 12 | 2 | 14 | 28 |
| C. Même fiche, nom non officiel | 11 | 20 | 27 | 58 |
| D. Variante d'une fiche générique (+1/+2/+3, type d'énergie, géant…) | 0 | 0 | 49 | 49 |
| E. Candidat incertain | 0 | 0 | 7 | 7 |
| F. Nom seulement mentionné, sans fiche | 4 | 2 | 4 | 10 |
| G. Aucune entrée dans le SRD 5.1 FR ni EN | 5 | 10 | 19 | 34 |
| **Total** | 115 | 209 | 194 | 518 |

- **418 entrées (A, B, C) correspondent à une fiche officielle**, dans les deux langues.
- **44 entrées (F, G) n'ont aucune fiche officielle : « à vérifier / ne pas republier ».** Liste en section 5.
- Écarts de règle avec la fiche officielle : 43 entrées (5 monstres, 5 sorts, 33 objets). Écarts de vocabulaire seuls : 94 (types de monstres, alignements, listes de classes).
- Les statistiques des monstres couverts sont justes à 101 sur 106.
- Textes : résumés courts (74, 55 et 100 caractères en moyenne). 36 reprennent une suite d'au moins 8 mots du texte officiel français ; les autres sont des reformulations.

## 4. Doublons, variantes, homonymes

Aucun doublon exact. Rien n'est fusionnable sans validation.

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

- **Variantes légitimes à ne pas fusionner : 49 lignes** (armes, armures, boucliers et baguettes +1/+2/+3, anneaux et potions de résistance par énergie, ceintures et potions de force de géant, pierres de Ioun, potions de soins, tapis volants).
- **Français et anglais** : les 518 lignes n'ont pas de version anglaise. Pour 467 d'entre elles, la fiche anglaise officielle est identifiée et notée dans la matrice. Aucune paire FR/EN n'est comptée comme doublon.
- **Superposition avec la traduction automatique** : 117 fiches existent aussi dans le cache français du « Contenu officiel » ; 35 y portent un autre nom français que le nom officiel.

## 5. Entrées sans fiche officielle (44)

- Monstres (9) : Barghest, Beholder, Cyclope, Dévoreur d'intellect, Flagelleur mental, Korred, Pixie, Rhinocéros laineux, Vegepygmy.
- Sorts (12) : Arme élémentaire, Cercle de pouvoir, Collet, Contrat, Couronne du dément, Frappe du zéphyr, Mot de pouvoir douloureux, Mot de pouvoir guérison, Orbe chromatique, Rayon empoisonné, Souffle du dragon, Tsunami.
- Objets (23) : Amulette d'armure naturelle, Anneau de maladresse, Antidote, Armure de poisse, Bâton de passage, Bottes de danse maudite, Crâne de Démogorgon, Cuirasse de commandement, Dague d'assassin, Épée de Kas, Épée de réponse, Épée de vengeance, Lance du dragon, Livre de Lumière Exaltée, Livre de Vile Ténèbres, Main de Vecna, Marteau de Moradin, Masse de Saint Cuthbert, Médaillon d'étranglement, Œil de Vecna, Perle de sagesse, Portail de Baphomet, Potion de longévité.

Aucune de ces 44 lignes n'est référencée ailleurs [O]. Identifiants complets et pages des simples mentions : dans la matrice.

## 6. Références entrantes

- Recherche des 518 identifiants dans 52 des 53 autres tables : **5 identifiants cités, tous par le même personnage Aetheria** (Épée longue +1, Armure +1 et 3 sorts). Ces 5 lignes sont marquées « à conserver ».
- Non vérifié : la table des sauvegardes d'images du plateau (requête trop lourde) et les références par nom plutôt que par identifiant [NV].

## 7. Constat nouveau sur Open5e

L'inventaire anglais lu via Open5e s'écarte du PDF officiel sur des points contrôlés [O] : Basilisk à CA 12 (PDF : 15, p. 265), écoles de Revivify et Mass Cure Wounds différentes du PDF (p. 175 et 162), fiches « Armure +1, +2 ou +3 » et « Bouclier +1, +2 ou +3 » absentes. Le PDF officiel doit rester la référence des deux langues.

## 8. Limites

- Classes, peuples et règles D&D : non recomparés dans cette étape [NV].
- Les noms anglais des fiches E, F et G reposent sur l'usage courant ; un nom anglais n'a pas été identifié pour 4 lignes (Contrat, Armure de poisse, Bâton de passage, Crâne de Démogorgon).
- La mesure de reprise littérale ne compare qu'au texte français officiel, pas à d'autres ouvrages.
- Ce rapport n'est pas un avis juridique.

## 9. Ordre proposé ensuite (rien n'est appliqué)

1. Approbation de ce rapport : ajout de la matrice des 518 entrées au dossier d'audit, rien d'autre.
2. Décisions du propriétaire ci-dessous.
3. Liste définitive d'identifiants par action : rattacher, renommer, corriger, conserver comme variante, retirer de l'affichage public.
4. Mise en place de la source unique bilingue, puis recette D&D et contrôle Glyphes.

## 10. Décisions attendues du propriétaire

1. **Édition de référence** : SRD 5.1 (celle comparée ici) ou SRD 5.2.1, la même pour le français et l'anglais.
2. **Les 44 entrées sans fiche officielle** : retrait de l'affichage public, ou conservation comme créations privées non marquées « officiel ».
3. **Les 418 entrées couvertes** : remplacer les résumés par les fiches officielles FR et EN, ou garder les résumés en les rattachant à la fiche officielle avec la mention « résumé ».
4. **Les doublons de la section 4** : accord de principe pour une proposition de fusion ligne par ligne.
5. **Le personnage Aetheria qui cite 5 lignes D&D** : laisser tel quel ou corriger plus tard.

Dossier suivant, après ces décisions : conception des classes Aetheria, pour validation avant toute intégration.
