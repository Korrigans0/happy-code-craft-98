# Audit Aetheria VTT et feuille de route jusqu'au 31 mars 2027

Audit réalisé en lecture seule le 18/12/2026. Aucun code, donnée, réglage ou publication modifié ; aucun commit.

## 1. Résumé exécutif

Le produit est un vrai VTT, large et non simulé : 361 fichiers source, 66 000 lignes, 70 migrations, 19 fonctions serveur, 150 tests unitaires qui passent. Le plateau, les campagnes, les fiches Aetheria, D&D 5e et Glyphes, le chat, les dés 3D, l'audio, les abonnements et l'intégration TaleSpire existent dans le code.

Il n'est pas prêt à l'emploi, pour quatre raisons vérifiées :

1. **Le serveur ne fait pas respecter les droits du plateau.** Tout membre peut écrire n'importe quel jeton ou dessin, et reçoit dans son navigateur les jetons cachés, les murs et l'état du brouillard. Le masquage côté joueur est fait à l'écran uniquement.
2. **Le produit n'a pas été éprouvé en conditions réelles.** 26 comptes, dernière connexion le 17/11, dernier message le 24/10, aucun abonnement actif, au plus 3 jetons et 2 murs sur un plateau enregistré.
3. **Des systèmes annoncés manquent.** Pathfinder 2e n'a aucun fichier. Worlds Awakening n'a pas de fiche dédiée.
4. **Aucun filet de sécurité.** Pas de test de bout en bout, pas d'environnement de recette : l'aperçu et le site publié partagent la même base.

## 2. État par domaine

États : F fonctionnel (vérifié par test ou parcours antérieur), P partiel, A absent, NV non vérifié ce jour (inspection statique seulement).

| Domaine | État | Preuves | Risques |
|---|---|---|---|
| Plateau, zoom, déplacement | P / NV | `CampaignTabletop.tsx` (5 315 lignes), `useMapZoom` | Fichier monolithe, 19 erreurs de types |
| Temps réel | P | `useTabletopSync`, `tabletopMerge` (testé), 7 tables diffusées | `characters` n'est pas diffusée : l'écoute de fiche (ligne 408) ne peut pas se déclencher |
| Campagnes, invitations | P / NV | `Campaigns`, `JoinCampaign`, `join_campaign_by_invite_code`, quotas par déclencheurs | 2 campagnes au système « Autre », hors registre |
| Rôles et permissions | P | `usePermissions` (écran), `enforce_tabletop_gm_fields` (serveur, colonnes MJ) | Jetons et dessins modifiables par tout membre (`merge_tabletop_items`) |
| Cartes, scènes, calques | P / NV | scènes en base (3 max), `tabletopImages`, compression testée | Fichiers de cartes : décision ouverte dans `roadmap.md` |
| Brouillard, murs, portes, lumières, vision | P / NV | `useWalls`, `useLights`, `visibility-polygon` | Calcul et masquage côté navigateur ; aucun secret serveur |
| Jetons | P | clés réelles : pv, taille, vision, conditions, propriétaire | Pas de lumière ni de ressources par jeton dans les données observées |
| Combat, initiative, dés | P | `CampaignCombat`, `dice3d` (testé), `validate_dice_message` | Combat générique ; règles Aetheria en combat NV |
| Chat, audio | P / NV | `CampaignChat`, pagination testée, `useCampaignAudio` | Repli par interrogation toutes les 1,2 s si le direct tombe |
| Fiches, création | P | Aetheria (testée), D&D 5e, Glyphes (testée), Homebrew, générique | Worlds Awakening sur fiche générique ; `CharacterForm` 1 032 lignes |
| Codex, bestiaire | P | Codex Aetheria testé ; D&D : 115 monstres, 209 sorts ; WA : 109 créatures | Table des créatures Aetheria vide (0 ligne) ; source du bestiaire NV |
| Multi-systèmes | P | registre : Aetheria, WA, D&D 5e, Glyphes, Personnalisé | Pathfinder 2e absent ; Glyphes non listé dans la documentation |
| TaleSpire / Glyphes | P / NV | `src/talespire`, fonction `mcp`, tests de synchronisation, révocation dans le profil | Glyphes uniquement ; aucun essai dans TaleSpire ce jour |
| Discord | P / NV | `discord-sessions-bot`, 1 annonce réussie, 1 annulée | Bot externe hors dépôt |
| Boutique | P | 4 paquets, installation gratuite | Filtre « payant » sans aucune vente possible |
| Abonnements | P / NV | Paddle, `payments-webhook`, 2 abonnements résiliés, 26 profils gratuits | Jamais éprouvé avec un abonné actif |
| Stockage | P | 6 espaces, 36 Mo, quotas serveur | Avatars en accès public ; 1 seul média enregistré |
| Mobile | P | 12 pages publiques sans débordement à 360 px, sauf `/dice` (12 px) | Plateau joueur sur téléphone NV |
| Performance | NV | aucune mesure ; données réelles minuscules | Grandes cartes et centaines de murs jamais mesurés |
| Sécurité, sauvegardes, suivi | P | toutes les tables protégées ; 0 alerte ; analyse approfondie du 04/11 périmée ; 38 remarques du contrôle de base | Pas de suivi d'erreurs automatique ; base de 503 Mo pour très peu de données, cause NV |

## 3. Parcours de bout en bout

**Exécutés ce jour :** 12 pages publiques sur ordinateur et à 360 px. Les pages protégées renvoient bien vers la connexion. Tests unitaires : 150 sur 150. Contrôle de types : 19 erreurs, toutes dans `CampaignTabletop.tsx` (type de créature Glyphes).

**Non exécutés :** compte, campagne, invitation, personnage, partie, scène, combat, reprise, clôture, rôles MJ et PJ, mobile en jeu. Motif : chacun crée des données dans la base partagée avec le site publié, ce que la consigne interdit.

**Vérifications antérieures, non rejouées :** essais Glyphes à trois comptes et fiche Aetheria, notés dans `roadmap.md`.

## 4. Dix risques, par gravité

1. Droits du plateau non garantis par le serveur, informations cachées lisibles par les joueurs.
2. Aucune recette séparée : tout essai touche les données réelles.
3. Aucun test de bout en bout ; plateau monolithe de 5 315 lignes.
4. Produit jamais joué à plusieurs depuis octobre ; performance inconnue.
5. Fiche vers jeton : synchronisation immédiate non assurée.
6. Pathfinder 2e annoncé mais absent ; fiche Worlds Awakening générique.
7. Paiement jamais validé avec un abonné actif.
8. Quatre personnages Aetheria portent des valeurs hors catalogue (Demi-Orc, Exorciste, Sorcier, Mystique) : à préserver.
9. Restes d'un ancien hébergement (`drizzle`, `lib/api-*`, `vercel.json`, modules Replit), 320 types relâchés.
10. Pas de suivi d'erreurs ni de procédure de restauration testée.

## 5. Publication et environnements

- Connu : site publié et public, dernière publication le 17/12 à 22 h 54 ; 8 enregistrements Aetheria non publiés ; domaines aetheriavtt.com et www.
- Exposé sans connexion : accueil, Codex, dés, guide, abonnements, partenaires, pages légales.
- Inconnu : état de mise en service de Paddle, trafic réel, contenu du bot Discord.
- Préparation sans publier : comptes et campagnes d'essai dédiés et identifiables, ou projet de recette séparé avec sa propre base.

## 6. Feuille de route

| Lot | Dates | Priorité | Contenu | Critère de sortie |
|---|---|---|---|---|
| 0 Fondations | 22/12 – 04/01 | P0 | Décisions, recette, comptes d'essai, 0 erreur de types, premier parcours automatisé | Parcours complet rejouable en moins de 10 min |
| 1 Autorité serveur | 05/01 – 25/01 | P0 | Droits par jeton côté serveur, données MJ séparées, diffusion des fiches | Un joueur ne peut ni lire un jeton caché ni déplacer celui d'un autre, prouvé par test |
| 2 Boucle de jeu Aetheria | 26/01 – 15/02 | P0 | Fiche et jeton synchronisés, combat, création, bestiaire, découpage du plateau | **MVP jouable** : une session de 2 h, 1 MJ et 4 PJ dont 2 sur téléphone, sans perte |
| 3 Parité et tenue | 16/02 – 08/03 | P1 | D&D 5e, Worlds Awakening, Homebrew, mobile joueur, mesures de performance | 200 jetons et 300 murs fluides ; **bêta privée** ouverte |
| 4 Services | 09/03 – 22/03 | P1 | Paiement, boutique, Discord, TaleSpire, suivi d'erreurs, restauration | Un achat réel, une annonce Discord, une liaison TaleSpire, une restauration réussis |
| 5 Stabilisation | 23/03 – 31/03 | P0 | Gel des fonctions, régression complète, corrections | 3 sessions réelles sans incident bloquant ; **version prête** |

P2, après mars sauf décision contraire : Pathfinder 2e complet, ventes en boutique, lore étendu du Codex.

Stratégie de contrôle : parcours automatisés MJ et PJ à chaque lot, tests de règles par système, une session réelle par lot, aucune publication sans régression verte.

## 7. Décisions du propriétaire

**Bloquantes**
1. Recette : projet séparé, ou comptes d'essai dans la base actuelle ?
2. Pathfinder 2e : livré d'ici mars, ou retiré de l'annonce ?
3. Publication des 8 enregistrements Aetheria en attente : maintenant, ou après le lot 1 ?
4. Quotas : la documentation dit « illimité », le serveur applique 20 et 50. Lequel fait foi ?
5. Fichiers de cartes réservés aux membres : oui ou non ?

**Préférences**
6. Arbitrages de lore déjà listés (Varagns, Altérés de Nébulis, Sylvans, Lunethiel, textes sans source).
7. Boutique payante au lancement, ou gratuite ?
8. Fiche Worlds Awakening dédiée, ou générique assumée ?
9. Devenir des 2 campagnes « Autre ».

## 8. Écarts entre documentation et réalité

- Pathfinder 2e : annoncé, absent. Cthulhu 7e : cité en mémoire, absent.
- Accès invité : cité en mémoire, aucune fonction trouvée.
- Glyphes : présent et le plus abouti, non cité dans la documentation générale.
- « Synchronisation immédiate » fiche et jeton : non assurée.
- « Ne jamais se fier aux droits côté client » : non respecté pour les jetons et le brouillard.
- Lumière et ressources par jeton : annoncées, absentes des données observées.
- Textes d'accueil et du guide : « ascendances, tenues » pour Aetheria.

## 9. Éléments consultés

- Code : `App.tsx`, `pages/`, `components/campaign/`, `hooks/`, `lib/systems/`, `lib/vtt/`, `talespire/`, `supabase/functions/`, 70 migrations, `roadmap.md`, `AGENTS.md`, anciens plans.
- Commandes : tests, contrôle de types, historique (2 221 enregistrements), recherche de motifs, parcours de pages publiques.
- Base, en lecture : comptages, règles d'accès, espaces de stockage, tables diffusées, tâche planifiée.
- Outils : état de publication, résultats d'analyse de sécurité, contrôle de base.

## 10. Conclusion

**Prêt aujourd'hui :** le socle (comptes, campagnes, plateau, chat, dés, fiches Aetheria, D&D et Glyphes, Codex, pages légales, paiement branché).

**Ce qui empêche d'être prêt :** l'autorité du serveur sur le plateau, l'absence de recette et de tests de bout en bout, l'absence de session réelle récente, et l'écart entre systèmes annoncés et livrés. Le calendrier tient si le lot 0 démarre avant le 5 janvier et si les décisions 1 à 5 sont prises d'ici là.
