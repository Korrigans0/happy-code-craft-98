# Plan de chantier Aetheria VTT jusqu'au 31 mars 2027

Version 3 du 18/12/2026, après les nouvelles priorités du propriétaire. Audit en lecture seule : aucun code, donnée, réglage, migration ou publication modifié ; aucun commit. Seul ce document a changé.

## 1. Cadre

Priorités fixées par le propriétaire :
1. Construire Aetheria comme système complet et jouable.
2. Dédoublonner le Codex D&D, après inventaire et preuve.
3. Préserver Glyphes (référence de qualité) et Le Héraut.

Chaque affirmation porte sa nature :
- **[P]** confirmé par le propriétaire.
- **[C]** observé dans le code ou la base ce jour.
- **[T]** test exécuté ce jour.
- **[H]** hypothèse.
- **[NT]** non testé.

## 2. État des systèmes

| Système | Statut | Faits |
|---|---|---|
| Glyphes | Référence à préserver | [P] abouti et fonctionnel. [C] 8 écrans de jeu dédiés, 24 fichiers de règles, 5 fichiers de tests. [T] tests verts. [NT] aucune session rejouée ce jour |
| D&D 5e | « Fait fonctionner », non abouti | [P] pas une référence. [C] fiche dédiée, Codex à deux sources. [NT] aucun parcours exécuté ; aucun test propre |
| Aetheria | Priorité n°1, en construction | [C] fiche et Codex présents. [T] 42 tests verts. [C] aucun écran de jeu dédié |
| Worlds Awakening, Homebrew | Hors priorité | [C] présents, [NT] |
| Pathfinder 2e | Absent | [C] aucun fichier |
| Le Héraut | À préserver | [C] annonce et annulation réussies le 17/12 sur données réelles |

## 3. Aetheria : ce qui existe, ce qui manque

| Domaine | Existe | Manque |
|---|---|---|
| Canon et référentiels | [C][T] 16 peuples classés, 16 classes (6 classiques, 10 avancées), états, réactions, règles de base, royaumes, factions | Arbitrages de lore en attente ; textes sans source à statuer |
| Création de personnage | [C] formulaire commun, listes Aetheria | [H] répartition de 6 points (3 max) non imposée ; pas de parcours guidé |
| Fiche et calculs | [C][T] fiche parchemin, défenses et PE calculés, niveau 15, valeurs anciennes préservées | Capacités de classe par niveau ; équipement structuré |
| Codex | [C][T] peuples, classes, relations de lore ; relations de classes « à définir » | Objets, équipement, capacités, règles consultables, monde et conflits |
| Bestiaire | [C] écran, fiche de créature, pose sur le plateau | [C] 0 créature en base : contenu à fournir |
| Jetons liés | [C] jeton de personnage et de créature | Ressources PE et états sur le jeton |
| Fiche, jeton, MJ | [C] valeurs miroir pour PV et défenses | [C] fiches non diffusées en direct ; [NT] délai réel |
| Combat, initiative, ressources | [C] initiative et combat communs | Attaque d20 contre défense, réussite partielle, réduction d'armure, coût en PE, surcharge, réactions |
| Jets | [C] dés 3D partagés, macros | Jets lancés depuis la fiche avec la bonne caractéristique |
| Campagne, plateau, sauvegarde | [C] communs à tous les systèmes | [NT] parcours complet en Aetheria |
| Mobile | [T] pages publiques à 360 px | [NT] fiche et plateau joueur en partie |

Aucun contenu ne sera inventé : capacités, créatures et objets viennent du propriétaire.

## 4. Feuille de route

| Lot | Dates | Contenu | Critère de sortie |
|---|---|---|---|
| A0 Cadrage | 22/12 – 04/01 | Espace d'essai, référence Glyphes enregistrée, recette D&D, inventaire des règles Aetheria disponibles, rapport de doublons D&D | Parcours Glyphes rejouable ; liste du canon manquant remise |
| A1 Canon et création | 05/01 – 18/01 | Référentiels validés, création guidée avec règles de points, capacités de classe fournies | Créer un personnage valide en moins de 5 min sur téléphone ; création invalide refusée |
| A2 Fiche, jetons, synchronisation | 19/01 – 01/02 | PE et états sur le jeton, mise à jour en direct, droits serveur sur les jetons | Changement de PV visible MJ et joueur en moins de 2 s ; un joueur ne lit aucun jeton caché |
| A3 Combat et jets | 02/02 – 22/02 | Attaque, défense, armure, PE, réactions, états, jets depuis la fiche | Combat de 5 tours, 4 PJ et 6 créatures, sans calcul manuel |
| **MVP Aetheria jouable** | **22/02** | Session réelle de 2 h : 1 MJ, 4 PJ dont 2 sur téléphone | Aucune perte de donnée ; reprise le lendemain à l'identique |
| A4 Codex et bestiaire | 23/02 – 08/03 | Créatures, objets, règles consultables, monde et conflits | Tout contenu affiché porte une source ; pose d'une créature en 2 gestes |
| A5 Bêta privée | 09/03 – 22/03 | 3 sessions avec un groupe réel, corrections, mobile, grandes cartes | 200 jetons et 300 murs fluides ; aucun blocage sur 3 sessions |
| A6 Stabilisation | 23/03 – 31/03 | Gel, régression complète, publication sur accord | Références Glyphes et D&D inchangées |

En parallèle, sans retarder Aetheria : dédoublonnage D&D (section 6) et compléments du Héraut.

**Faisabilité.** Le MVP du 22/02 est tenable. Le périmètre complet au 31/03 dépend du canon : si capacités, créatures et objets ne sont pas fournis avant le 18/01 et le 22/02, la version de fin mars sortira avec règles et combat complets mais un contenu partiel, et le reste suivra d'ici le 31/05. Pathfinder 2e, Worlds Awakening dédié et boutique payante sont reportés après mars.

## 5. Glyphes en référence, D&D en recette

- **Glyphes** : aucun changement fonctionnel. Un parcours de référence (création, fiche, jeton, combat, confrontation, reprise) est enregistré au lot A0 puis rejoué à la fin de chaque lot. Tout écart bloque le lot.
- **D&D 5e** : une recette courte de non-régression (ouvrir une fiche, poser un monstre, lancer un jet, consulter le Codex) et un état honnête. Aucune déclaration « terminé ».
- La partie commune du plateau sert aux trois systèmes : toute modification y est vérifiée sur Glyphes d'abord.

## 6. Chantier séparé : doublons du Codex D&D

**Constat préliminaire, en lecture seule [C] :**
- Tables locales D&D : 115 monstres, 209 sorts, 194 objets, tous créés le 23/12/2025. Aucun doublon exact de nom. Un seul homonyme : « Mirage », niveau 2 et niveau 7, contenus différents.
- Le Codex D&D affiche **deux sources** : le contenu officiel en ligne (SRD 5.1, traduit et mis en cache, 227 entrées) et les tables locales. 75 noms sont déjà communs aux deux.
- Dans le cache de traduction, 5 noms français sont portés par deux entrées différentes (par exemple « jeune dragon bleu », « fléau »).
- [H] Les doublons perçus viennent surtout de la coexistence des deux sources, pas de lignes répétées dans une table.
- Références entrantes : 1 personnage avec objets équipés, 1 avec sorts connus ; aucun favori, aucun participant de combat, aucun jeton de monstre.

**Méthode proposée, toujours sans rien modifier :**
1. Inventaire par catégorie et par source, avec identifiant, nom, date.
2. Normalisation : casse, accents, espaces, pluriels, articles.
3. Classement : doublon exact, doublon probable, homonyme légitime, variante, écart de traduction.
4. Références entrantes par identifiant.
5. Rapport de fusion ou suppression, avec preuves et impacts, soumis à validation.

Seules les lignes au système « D&D 5e » sont concernées ; aucune donnée d'un autre système n'entre dans le périmètre.

## 7. Le Héraut

Préservé tel quel. [C] Fonctionnel : planification par le MJ, annonce, statut en retour, annulation. Restent à compléter ou vérifier : lien de l'annonce pour un non-membre, serveur partenaire en réel, parties créées par `/partie` visibles sur le site, rappels.

## 8. Risques, par gravité

1. Canon Aetheria incomplet à temps : capacités, créatures, objets.
2. Modification du plateau commun cassant Glyphes.
3. Aucun espace d'essai : tout test touche les données réelles.
4. Droits du plateau non garantis par le serveur.
5. Plateau en un seul fichier de 5 315 lignes, 19 erreurs de types.
6. Fiche vers jeton sans mise à jour en direct.
7. Personnages Aetheria hors catalogue (4) à ne jamais écraser.
8. Suppression D&D touchant un objet ou un sort encore référencé.
9. Dépôt incomplet : création de la table Discord absente.
10. Pas de suivi d'erreurs ni de restauration testée.

## 9. Décisions du propriétaire

**Bloquantes**
1. Espace d'essai : projet séparé, ou comptes d'essai dans la base actuelle ?
2. Canon Aetheria : quels documents pour les capacités de classe, les créatures et les objets, et à quelle date ?
3. Codex D&D : quelle source garder comme référence, l'officielle en ligne ou les tables locales ?
4. Les 8 enregistrements Aetheria en attente : publier maintenant ou au MVP ?

**Préférences**
5. Arbitrages de lore déjà listés (Varagns, Altérés de Nébulis, Sylvans, Lunethiel).
6. Groupe réel pour les sessions du 22/02 et de mars.
7. Lien d'invitation direct dans l'annonce Discord.

## 10. Prochaine étape, auditable avant toute modification

Trois livrables en lecture seule, à valider avant le lot A1 :
1. Rapport de doublons D&D complet, selon la méthode de la section 6.
2. Cahier de règles Aetheria : chaque règle de jeu présente dans le code, sa source, et les règles manquantes.
3. Script du parcours de référence Glyphes et de la recette D&D, décrit pas à pas, sans exécution tant que l'espace d'essai n'est pas décidé.

## 11. Éléments consultés

Code : pages, `components/campaign/`, `lib/systems/`, `lib/game-systems/`, `lib/aetheria-*`, `lib/compendium/`, fonctions `official-compendium` et `discord-sessions-bot`, `roadmap.md`. Base en lecture : comptages, doublons par nom normalisé, références, sessions Discord. Commandes : 150 tests verts, contrôle de types, 12 pages publiques sur ordinateur et à 360 px.
