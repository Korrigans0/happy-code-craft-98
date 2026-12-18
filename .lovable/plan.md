# Codex D&D 5e — proposition de source unique bilingue (SRD 5.1)

Proposition documentaire du 18/12/2026. Rien n'est appliqué : aucun code, donnée, entrée du Codex, schéma, migration, réglage ou contenu modifié ; aucune fusion, suppression, renommage ou réécriture ; aucun commit, aucune publication. L'approbation de ce document n'autorise aucune migration : celle-ci demandera un accord distinct.

Dossier lié : rapport initial, rapport d'étape 2 et matrice des 518 entrées (dans les plans archivés du 18/12/2026). Ce document n'est pas un avis juridique.

## 1. Décision prise et principes

Décision du propriétaire : le SRD 5.1 est la référence, pour le français et pour l'anglais.

1. Une entrée D&D = une identité stable, indépendante de la langue et du nom.
2. Le français et l'anglais d'une même entrée sont deux versions rattachées à cette identité, jamais des doublons. Chaque langue garde son contenu propre, sa source, sa page et son statut ; aucune équivalence stricte n'est présumée entre elles.
3. Seul un contenu dont la couverture et la licence sont vérifiables dans les PDF officiels du SRD 5.1 peut devenir « publiable ».
4. Une correspondance de nom ne prouve ni l'identité des effets ni la provenance d'un texte.
5. Les 518 lignes locales et leurs identifiants restent intacts ; elles sont reliées à la source unique, pas remplacées.
6. Chaque changement futur est tracé et annulable.

## 2. Sources admises

| Source | Éditeur | Licence | Rôle |
|---|---|---|---|
| SRD 5.1 anglais, 403 p. — media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1.pdf | Wizards of the Coast | CC-BY-4.0, notice p. 1 | Seule source du contenu anglais |
| SRD 5.1 français, 446 p. — media.wizards.com/2023/downloads/dnd/SRD_CC_v5.1_FR.pdf | Wizards of the Coast | CC-BY-4.0, notice p. 1 | Seule source du contenu français |
| Open5e (document wotc-srd) | Open5e | Métadonnées « OGL » | Index secondaire seulement ; écarts constatés avec le PDF |
| Cache de traduction automatique (227 entrées) | Site | Aucune | Jamais source ; comparaison seulement |
| 518 lignes locales du 23/12/2025 | Inconnu | Aucune déclarée | À vérifier / ne pas republier |

Empreintes des deux PDF et date de vérification : dans le rapport initial. L'attribution exigée en page 1 de chaque PDF devra être affichée telle quelle, dans sa langue. La mention « interdit à la revente » en pied de page du PDF français reste consignée comme point à faire confirmer.

## 3. Matrice des statuts des 518 entrées

Statut de correspondance (état constaté à l'étape 2, relu ce jour) :

| Statut | Définition | Nombre aujourd'hui |
|---|---|---:|
| Vérifiée | Fiche officielle identifiée dans les deux PDF **et** effets relus à la main, champ par champ | 0 |
| Probable | Fiche candidate par nom exact, graphie proche ou nom non officiel (classes A, B, C) ; champs contrôlés automatiquement seulement | 418 |
| Probable, hors objets magiques | Antidote : équipement non magique (FR p. 72 / EN p. 66) | 1 |
| Variante à conserver | Déclinaison d'une fiche générique (+1/+2/+3, énergie, géant…) | 49 |
| Incertaine | Rapprochement possible non tranché | 7 |
| Sans couverture identifiée | Nom seulement mentionné (9) ou absent des deux PDF (34) | 43 |
| **Total** | | **518** |

Répartition : 115 monstres, 209 sorts, 194 objets. Aucune entrée n'est « vérifiée » à ce jour : ce statut ne s'obtient que par relecture humaine.

Statut de provenance du texte local, indépendant du précédent : **« à vérifier / ne pas republier » pour les 518 lignes**, quelle que soit la correspondance, tant qu'aucun justificatif de l'import du 23/12/2025 n'est fourni.

Exceptions à instruire, aucune n'étant tranchée ici :
- les 49 variantes : conservées comme entrées distinctes, rattachées à leur fiche générique, jamais fusionnées ;
- les 7 cas incertains et les 43 entrées sans couverture : conservés en l'état, hors source unique, en attente d'instruction ;
- trois pistes de doublons, non validées : Feuille morte / Léger comme une plume ; Communication à distance / Envoi de message ; Épée ardente / Épée de feu ;
- les autres rapprochements de l'étape 2 (Bourrasque, Bandeau d'intelligence, Mirage, etc.) restent de simples signalements.

## 4. Dépendances à préserver

Cinq identifiants sont cités par un même personnage Aetheria (seules références trouvées par identifiant dans les autres tables) :

| Identifiant | Entrée | Statut |
|---|---|---|
| `1a8445a0-822b-4082-843f-c19dacb0428c` | Bouffée de poison | Probable |
| `db90022c-27b9-4310-916f-590904b8a72d` | Détection des pensées | Probable |
| `0d1ea304-3ac2-4ba9-bd04-d3b7057ee245` | Flou | Probable |
| `bf026c62-b58d-4ef3-b95a-efcec8602758` | Armure +1 | Variante à conserver |
| `1231d08f-03e4-452c-882c-538eaa094497` | Épée longue +1 | Variante à conserver |

Ces lignes ne doivent être ni modifiées ni masquées. Ce personnage Aetheria utilise du contenu D&D : écart à l'isolation des systèmes, à traiter par une décision séparée. Non vérifié : références par nom, fichiers externes.

## 5. Modèle de données proposé

```text
dnd_sources            dnd_entries                 dnd_entry_texts
(un document           (une identité stable)       (une ligne par langue)
 par langue)                 |                            |
      ^                      +---- 1 → 0..2 --------------+
      +-------------------------------------- source par langue
                             |
                  dnd_legacy_links                dnd_entry_history
                  (ancien identifiant →           (journal de chaque
                   identité, sans toucher          changement)
                   à l'ancienne ligne)
```

**Source** : nom du document, langue, éditeur, version du SRD (5.1), adresse, licence, texte d'attribution, empreinte du fichier, nombre de pages, date de vérification.

**Identité** : identifiant, clé stable lisible (catégorie + nom anglais officiel normalisé), catégorie (monstre, sort, objet magique, équipement, classe, peuple, règle), système figé à D&D 5e, version du SRD, identité parente pour une variante, champs chiffrés communs (niveau, CA, FP, rareté…), dates, auteur.

**Texte par langue** (FR et EN séparés) : identité, langue, nom officiel, contenu structuré, source, page, statut de vérification, vérificateur et date, notes de traduction (par exemple nom français différent de l'usage courant, écart constaté entre les deux éditions), origine de la version (document officiel uniquement). Une identité peut exister avec une seule langue si l'autre n'est pas vérifiée.

**Lien d'héritage** : ancien identifiant, table d'origine, identité cible éventuelle, statut de correspondance (section 3), statut de provenance, piste de doublon éventuelle, références entrantes, décision du propriétaire et date. Les 518 lignes y figurent toutes, y compris celles sans identité cible.

**Historique** : qui, quand, quoi, valeur avant et après, motif, décision de référence. Ajout seul, jamais d'effacement.

Règles d'accès : lecture pour tous des seules versions « publiables » ; écriture réservée au rôle administrateur vérifié côté serveur ; contenu de MJ et Homebrew inchangés et séparés.

## 6. Règles de validation juridique

Une version (une langue d'une entrée) devient publiable seulement si toutes ces conditions sont réunies :
1. elle provient du PDF officiel SRD 5.1 de sa langue, avec la page ;
2. l'empreinte du PDF correspond à celle enregistrée ;
3. le contenu a été repris du PDF, pas de la ligne locale, d'Open5e ni d'une traduction automatique ;
4. l'attribution de la langue est affichée ;
5. une personne a validé et son nom est tracé.

Interdits : réutiliser la prose locale sans preuve ; déduire le français de l'anglais ou l'inverse ; considérer « privé » ou « création maison » comme une autorisation ; mêler du contenu 5.2.1 ; publier une entrée sans couverture sous l'étiquette SRD.

États d'une version : brouillon → vérifiée → publiable, et retirée (réversible). États d'une ligne locale : à vérifier (les 518 aujourd'hui) → justifiée par preuve, ou → remplacée à l'affichage par la version officielle, la ligne restant conservée.

## 7. Procédure de migration future (hors périmètre, réversible)

Chaque étape exigera un accord explicite et se termine par un contrôle ; aucune n'est engagée.

1. Sauvegarde complète des trois tables et du cache, avec empreintes.
2. Création des nouvelles tables, vides, sans toucher aux existantes. Annulation : les retirer.
3. Saisie des sources et des identités depuis les deux PDF, en brouillon, invisibles.
4. Remplissage des liens d'héritage depuis la matrice : statut seulement, aucune modification des 518 lignes.
5. Relecture humaine par catégorie ; passage en « vérifiée » puis « publiable ».
6. Bascule de l'affichage derrière un interrupteur, catégorie par catégorie, les lignes locales restant en base. Annulation : couper l'interrupteur.
7. Instruction ligne par ligne des variantes, incertaines, sans couverture et pistes de doublons, sur décision du propriétaire.
8. Recette D&D dans les deux langues, contrôle de non-régression Glyphes et Aetheria, contrôle des cinq identifiants.

Aucune suppression n'est prévue dans cette procédure.

## 8. Risques

| Risque | Parade |
|---|---|
| Republier un texte local de provenance inconnue | Statut de provenance séparé, contenu repris uniquement des PDF |
| Prendre une correspondance de nom pour une identité d'effets | Statut « vérifiée » réservé à la relecture humaine |
| Casser le personnage qui cite cinq entrées | Identifiants conservés, liens d'héritage, contrôle dédié |
| Fusionner des variantes légitimes | Variantes modélisées comme entrées distinctes rattachées |
| Écarts entre éditions FR et EN | Champs et notes par langue, aucune équivalence présumée |
| Erreurs d'extraction des PDF (titres coupés, tableaux) | Relecture humaine, page citée pour chaque version |
| Attribution manquante ou incomplète | Texte d'attribution stocké avec la source, affichage obligatoire |
| Contamination d'un autre système | Système figé à D&D 5e, tests d'isolation |
| Charge de relecture (plusieurs centaines de fiches en deux langues) | Avancer par catégorie ; échéance à fixer |

## 9. Décisions encore nécessaires (non bloquantes pour cette proposition)

1. Justificatifs de l'import du 23/12/2025 : fichiers, liens, autorisations ou échanges. Sans eux, les 518 textes restent « à vérifier / ne pas republier ».
2. Sort des 43 entrées sans couverture et des 7 incertaines : conserver hors affichage public, reclasser en contenu maison après preuve, ou autre.
3. Qui relit et valide les fiches (propriétaire, relecteur désigné).
4. Le personnage Aetheria utilisant cinq entrées D&D : laisser ou traiter plus tard.
5. Faire confirmer la mention « interdit à la revente » du PDF français au regard de l'usage commercial du site.
6. Affichage du français pendant la transition : traduction automatique actuelle ou attente des fiches officielles.

## 10. Limites

- Les effets complets, capacités de monstres et listes de classes des sorts ne sont pas relus à la main.
- Les décomptes viennent d'un contrôle automatisé ; ils peuvent évoluer à la relecture.
- Le modèle est une proposition : noms et champs seront ajustés au moment de la migration.

Dossier suivant, après validation : conception des classes Aetheria, pour validation avant toute intégration.
