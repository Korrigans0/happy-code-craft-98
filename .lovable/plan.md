# Audit Aetheria VTT et feuille de route jusqu'au 31 mars 2027

Version révisée le 18/12/2026 après rectification du client. Audit en lecture seule : aucun code, donnée, réglage ou publication modifié ; aucun commit.

## 1. Résumé exécutif

Le site est un vrai VTT en service, non simulé : 361 fichiers source, 66 000 lignes, 19 fonctions serveur, 150 tests unitaires qui passent.

**Confirmé par le client :** le site fonctionne bien pour D&D 5e et Glyphes, les deux systèmes réellement travaillés à ce jour. Ils forment le socle à préserver. Le faible volume de données ne dit rien de leur qualité, et je retire cette conclusion de la première version.

**Vérifié techniquement :** le lien entre le site et le bot Discord « Le Héraut » fonctionne de bout en bout (détail en section 3).

Ce qui reste à faire pour une version prête fin mars :

1. **Protéger le socle** par des contrôles de non-régression avant tout autre chantier.
2. **Durcir les droits du plateau côté serveur**, pour tous les systèmes, sans changer l'expérience actuelle.
3. **Amener Aetheria, Worlds Awakening et Homebrew au niveau du socle.** Pathfinder 2e n'a aucun fichier.
4. **Créer un espace d'essai** : aujourd'hui l'aperçu et le site publié partagent la même base.

## 2. État par domaine

Colonne « Client » : ce que le client confirme. Colonne « Technique » : ce que j'ai vérifié moi-même. T = test exécuté ce jour, D = donnée réelle observée, S = lecture du code seulement.

| Domaine | Client | Technique | Preuves | Point d'attention |
|---|---|---|---|---|
| D&D 5e | Fonctionne bien | S, D | `Dnd5eSheet`, 115 monstres, 209 sorts, 194 objets, 3 campagnes | Aucun test automatique propre à D&D |
| Glyphes | Fonctionne bien | T, D | 5 fichiers de tests, 18 personnages, essais à trois comptes notés dans `roadmap.md` | Publication des derniers correctifs en attente |
| Plateau, zoom, jetons | Fonctionne bien (D&D, Glyphes) | S | `CampaignTabletop.tsx`, `useMapZoom` | Fichier de 5 315 lignes, 19 erreurs de types |
| Temps réel | Fonctionne bien | T partiel | fusion des jetons testée, 7 tables diffusées | La table des fiches n'est pas diffusée : écoute de fiche inopérante (ligne 408), à confirmer en session |
| Campagnes, invitations | Fonctionne bien | S | `Campaigns`, `JoinCampaign`, quotas par déclencheurs | 2 campagnes au système « Autre », hors registre |
| Rôles et permissions | — | S, D | droits d'écran (`usePermissions`) ; colonnes MJ protégées par déclencheur | Jetons et dessins modifiables par tout membre ; jetons cachés et murs envoyés aux joueurs |
| Brouillard, murs, portes, lumières, vision | Fonctionne bien | S | `useWalls`, `useLights`, `visibility-polygon` | Masquage fait dans le navigateur du joueur |
| Combat, initiative, dés | Fonctionne bien | T partiel | dés 3D partagés testés, `validate_dice_message` | Règles de combat Aetheria non vérifiées |
| Chat, audio | Fonctionne bien | T partiel | pagination du chat testée, 3 pistes audio | — |
| Discord, Le Héraut | Fonctionne | D, T, S | voir section 3 | Lien de retour pour un non-membre ; sens Discord vers site |
| Aetheria | En cours | T | fiche et Codex testés (42 tests) | 4 personnages hors catalogue à préserver ; table des créatures vide |
| Worlds Awakening | Non travaillé | S, D | 109 créatures, fiche générique | Pas de fiche dédiée |
| Homebrew | Non travaillé | S | `HomebrewSheet`, système « Personnalisé » | Non vérifié en jeu |
| Pathfinder 2e | Non développé | S | aucun fichier | Annoncé dans la documentation |
| TaleSpire / Glyphes | — | T partiel | `src/talespire`, fonction `mcp`, tests de synchronisation, révocation dans le profil | Aucun essai dans TaleSpire ce jour |
| Boutique | — | S, D | 4 paquets, installation gratuite | Filtre « payant » sans vente possible |
| Abonnements | — | S, D | Paddle branché, 2 abonnements résiliés | Aucun abonné actif observé |
| Stockage | — | D | 6 espaces, 36 Mo, quotas serveur | Avatars en accès public |
| Mobile | — | T | 12 pages publiques sans débordement à 360 px, sauf `/dice` (12 px) | Plateau joueur sur téléphone non exécuté |
| Performance | Fonctionne bien à l'usage | aucune mesure | — | Grandes cartes à mesurer, sans présumer d'un défaut |
| Sécurité, sauvegardes, suivi | — | T | toutes les tables protégées, 0 alerte ; analyse approfondie du 04/11 périmée | Pas de suivi d'erreurs automatique ; base de 503 Mo, cause inconnue |

## 3. Flux Discord « Le Héraut »

| Étape | État | Preuve |
|---|---|---|
| Le MJ planifie depuis l'onglet Sessions | Fonctionnel | `DiscordSessions.tsx`, réservé au MJ ; 8 tests sur la saisie (heure de Paris, limites) |
| Le site transmet au bot | Fonctionnel | fonction `discord-sessions-bot`, jeton partagé, prise en charge unique |
| Le bot publie l'annonce | Fonctionnel | donnée du 17/12 : planifiée à 22:32:43, annoncée à 22:33:13, lien et message Discord enregistrés |
| Le site affiche le statut et le lien Discord | Fonctionnel | statut « Annoncée » reçu en direct |
| Annulation depuis le site | Fonctionnel | donnée du 17/12 : annonce retirée, statut « Annulée » |
| Envoi vers un serveur partenaire | Présent, non observé | champ code serveur ; aucune donnée réelle |
| Lien de retour vers la partie | À compléter | l'annonce pointe vers la page de la campagne, réservée aux membres ; ce n'est pas le lien d'invitation `/join/…`. Parcours d'un non-membre non exécuté |
| Commande `/partie` et ouverture du fil | Non vérifiable ici | code du bot hors de ce projet |
| Partie créée depuis Discord visible sur le site | Absent côté site | le bot peut lire et mettre à jour, pas créer |
| Rappels et statut « Terminée » | Non observé | dépend du bot |

Écart relevé : la table des sessions Discord existe en base, mais le dépôt n'en contient pas le fichier de création (70 fichiers, le dernier du 06/10).

## 4. Parcours de bout en bout

**Exécutés ce jour :** 12 pages publiques sur ordinateur et à 360 px ; redirection des pages protégées ; tests unitaires 150 sur 150 ; contrôle de types (19 erreurs, toutes dans `CampaignTabletop.tsx`).

**Non exécutés :** compte, campagne, invitation, personnage, partie, combat, reprise, rôles MJ et PJ, mobile en jeu. Motif : chacun crée des données dans la base du site publié, ce que la consigne interdit. Pour D&D et Glyphes, l'état « fonctionne » repose sur la confirmation du client, non sur un essai de ma part.

## 5. Dix risques, par gravité

1. Droits du plateau non garantis par le serveur ; informations cachées lisibles par un joueur averti.
2. Aucun espace d'essai : toute vérification touche les données réelles.
3. Socle D&D et Glyphes sans parcours automatisé : une évolution peut le casser sans alerte.
4. Plateau en un seul fichier de 5 315 lignes, partagé par tous les systèmes.
5. Écart entre systèmes annoncés et livrés (Pathfinder 2e, fiche Worlds Awakening).
6. Fiche vers jeton : mise à jour immédiate non assurée par le mécanisme actuel.
7. Paiement sans abonné actif observé.
8. Personnages Aetheria hors catalogue à ne jamais écraser.
9. Dépôt incomplet (migration Discord absente) et restes d'un ancien hébergement.
10. Pas de suivi d'erreurs ni de restauration testée.

## 6. Publication et environnements

- Connu : site publié et public, dernière publication le 17/12 ; 8 enregistrements Aetheria non publiés.
- Inconnu : état de mise en service de Paddle, trafic réel, code du bot.
- Préparation sans publier : comptes et campagnes d'essai identifiables, ou projet de recette séparé.

## 7. Feuille de route

Principe : D&D et Glyphes ne sont ni refaits ni remis en cause. Chaque lot se termine par leur contrôle de non-régression.

| Lot | Dates | Priorité | Contenu | Critère de sortie |
|---|---|---|---|---|
| 0 Filet de sécurité | 22/12 – 04/01 | P0 | Espace d'essai, parcours automatisés D&D et Glyphes (MJ et PJ), 0 erreur de types | Les deux parcours passent et servent de référence |
| 1 Droits serveur | 05/01 – 25/01 | P0 | Droits par jeton, données MJ séparées, diffusion des fiches | Un joueur ne lit aucun jeton caché ; référence D&D et Glyphes inchangée |
| 2 Aetheria au niveau du socle | 26/01 – 15/02 | P0 | Création, fiche et jeton, combat, bestiaire, Codex | **MVP jouable Aetheria** : session de 2 h, 1 MJ et 4 PJ dont 2 sur téléphone |
| 3 Autres systèmes et tenue | 16/02 – 08/03 | P1 | Worlds Awakening, Homebrew, mobile joueur, mesures sur grandes cartes | 200 jetons et 300 murs fluides ; **bêta privée** |
| 4 Services | 09/03 – 22/03 | P1 | Le Héraut (lien d'invitation, serveur partenaire, rappels), paiement, TaleSpire, suivi d'erreurs | Un inconnu rejoint une partie depuis l'annonce Discord ; un achat réel |
| 5 Stabilisation | 23/03 – 31/03 | P0 | Gel, régression complète, corrections | 3 sessions réelles sans incident bloquant ; **version prête** |

P2, après mars sauf décision contraire : Pathfinder 2e, ventes en boutique, lore étendu du Codex.

## 8. Décisions du propriétaire

**Bloquantes**
1. Espace d'essai : projet séparé, ou comptes d'essai dans la base actuelle ?
2. Pathfinder 2e : livré d'ici mars, ou retiré de l'annonce ?
3. Les 8 enregistrements Aetheria en attente : publier maintenant, ou après le lot 1 ?
4. Quotas : la documentation dit « illimité », le serveur applique 20 et 50. Lequel fait foi ?
5. Annonce Discord : le lien doit-il permettre à un non-membre de rejoindre directement ?

**Préférences**
6. Fichiers de cartes réservés aux membres.
7. Arbitrages de lore déjà listés (Varagns, Altérés de Nébulis, Sylvans, Lunethiel).
8. Fiche Worlds Awakening dédiée ou générique ; boutique payante ou gratuite au lancement.
9. Parties créées par `/partie` : doivent-elles apparaître sur le site ?

## 9. Écarts entre documentation et réalité

- Pathfinder 2e annoncé, absent ; Cthulhu 7e et accès invité cités en mémoire, absents.
- Glyphes, système le plus abouti, non cité dans la documentation générale.
- « Ne jamais se fier aux droits côté client » : non respecté pour les jetons et le brouillard.
- Lumière et ressources par jeton : absentes des données observées.
- Textes d'accueil et du guide : « ascendances, tenues » pour Aetheria.

## 10. Éléments consultés

- Code : `App.tsx`, pages, `components/campaign/`, `hooks/`, `lib/systems/`, `lib/vtt/`, `lib/discordSessions.ts`, `talespire/`, fonctions serveur, 70 migrations, `roadmap.md`, `AGENTS.md`, guide du bot dans la bibliothèque.
- Commandes : tests, contrôle de types, historique (2 221 enregistrements), parcours de pages publiques.
- Base, en lecture : comptages, règles d'accès, sessions Discord, stockage, tables diffusées.
- Outils : état de publication, analyse de sécurité, contrôle de base.

## 11. Conclusion

**Prêt aujourd'hui :** D&D 5e et Glyphes en jeu, selon le client ; l'annonce de partie par Le Héraut, vérifiée sur données réelles ; la fiche et le Codex Aetheria, testés.

**Ce qui empêche d'être prêt pour tous :** les droits du plateau côté serveur, l'absence d'espace d'essai et de parcours automatisés, et la mise à niveau d'Aetheria et des autres systèmes. Le calendrier tient si le lot 0 démarre avant le 5 janvier et si les décisions 1 à 5 sont prises d'ici là.
