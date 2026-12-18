# Roadmap

## Performances et sauvegardes en partie (Glyphes)
- [x] Sortir les images de carte de l'état partagé (8 Mo → 3 Ko pour « Désastre Industriel »), copie de sauvegarde conservée
- [x] Corriger le blocage de toutes les sauvegardes après un changement de scène
- [x] Sauvegardes de jetons fusionnées sans écrasement entre joueurs, nouvel essai en cas de coupure, rechargement fiable
- [x] Alléger les vérifications répétées (fiches liées, portraits, combat Glyphes, confrontation)
- [x] Tests : fusion simultanée, coupure réseau, deux onglets, endurance, import de carte
- [x] Vérification avant publication à trois comptes : scènes, coupure, refus serveur, permissions, fichiers de cartes
- [x] Empêcher un déplacement de l'ancienne scène d'apparaître dans la nouvelle ; réafficher l'état enregistré après un refus
- [ ] Publier, puis faire une session test réelle à plusieurs joueurs
- [ ] Décision : rendre les fichiers de cartes strictement réservés aux membres (stockage privé + liens temporaires)

## Dés 3D partagés sur la table
- [x] Rejouer les lancers 3D des autres joueurs sur la carte avec leurs vrais résultats (option désactivable)

## Préservation des cases Glyphes
- [x] Initialiser depuis les fiches et synchroniser uniquement les modifications volontaires
- [x] Tester les états anciens, les déplacements, les remises à zéro et les sauvegardes concurrentes
- [x] Vérifier le parcours connecté et résoudre le signalement confirmé

## Défilement des actions héroïques Glyphes
- [x] Donner à la liste une zone de défilement à la molette sans déplacer ou zoomer la carte
- [x] Vérifier l’accès à la dernière action dans le panneau connecté : liste de 1065 px défilant dans une zone de 192 px

## Portrait Glyphes
- [x] Réutiliser l’import et le recadrage d’avatar pour la fiche PDF
- [x] Afficher le portrait dans la case du PDF et l’intégrer à l’export
- [x] Synchroniser les jetons liés et vérifier import, sauvegarde, réouverture et export en session connectée ; rendu PDF inspecté sans débordement
- [x] Vérifier le portrait sur un jeton créé via le Bestiaire et la mise à jour entrante ; ajouter un rafraîchissement de secours lorsque le temps réel ne transmet pas la modification

## Fiche Glyphes plein écran avec zoom
- [x] Ouvrir la fiche en plein écran et supprimer le bouton de fermeture en doublon
- [x] Ajuster la page PDF à la largeur disponible sur ordinateur et téléphone
- [x] Ajouter zoom / dézoom (boutons, molette et pincement, raccourcis clavier) avec ajustement à la largeur
- [x] Rendre le texte net à tous les niveaux de zoom et garder les champs alignés
- [x] Vérifier dans le navigateur : 100 %, 125 %, 156 %, 228 % et retour à 100 % sur les deux tailles d'écran
- [ ] Publier pour rendre la fiche et le zoom visibles sur aetheriavtt.com



## Affichage des blessures sous les jetons Glyphes
- [x] Remplacer la barre de points de vie par les blessures « 0 / 3 » sous un jeton Glyphes
- [x] Conserver la barre de points de vie pour les autres systèmes
- [x] Ramener les états de combat enregistrés avant la règle à 3 blessures maximum
- [x] Vérifier dans le navigateur : 2/3 puis 0/3 sur la campagne Glyphes, 10/10 conservé sur Worlds Awakening
- [ ] Publier pour rendre la correction visible sur aetheriavtt.com


## Double-clic sur les jetons Glyphes
- [x] Remplacer la détection chronométrée par le double-clic natif et conserver l’accès aux fiches lorsque le déplacement est verrouillé
- [x] Afficher les erreurs de chargement au lieu d’une fiche vide
- [x] Ouvrir directement la fiche existante du personnage lié, sans ancien panneau intermédiaire
- [x] Conserver les permissions, la synchronisation et le comportement des autres systèmes
- [x] Vérifier le double-clic réel dans la campagne Glyphes connectée : la fenêtre s’ouvre et signale la fiche absente
- [ ] Vérifier le chargement du PDF depuis ce jeton : bloqué, le personnage lié a été supprimé (absence confirmée côté serveur)

## Section aventures de l'accueil (demande actuelle)
- [x] Remplacer la présentation actuelle par la scène immersive sur la page d'accueil
- [x] Ajouter un fondu continu des couleurs en haut et en bas de la scène
- [x] Conserver un retour à la version classique et vérifier ordinateur, mobile et liens
- [x] Publier le site pour rendre la section et le fichier Google accessibles en ligne

## Corrections des scènes d'accueil après test mobile
- [x] Fondre les teintes et les arrière-plans entre le portail, les destinations et les systèmes
- [x] Ajouter le décor végétal, la profondeur et les descriptions successives des runes
- [x] Lisser l'anneau avec inertie, aimantation et hystérésis sans rendus React à chaque défilement
- [x] Dégager titre et détail sur mobile, retirer les flous animés et vérifier le mode simplifié
- [x] Tester ordinateur, mobile 390 px, réduction des animations et compilation

## Corrections des superpositions des scènes d'accueil
- [x] Séquencer accueil, pause sans texte et descriptions des runes
- [x] Séparer les stages avec des zones de dégradé non sticky
- [x] Faire apparaître puis disparaître toute l'interface de la scène 2
- [x] Supprimer les piliers plats et compacter le bloc d'accueil
- [x] Vérifier 0, 20, 30, 50, 75, 95 % et l'entrée de la scène 2 en 390 × 844

## Suppression des vides sombres entre les scènes d'accueil
- [x] Fond commun permanent avec halo dont la teinte suit le défilement
- [x] Transition courte et animée entre les scènes, aucune avant les systèmes
- [x] Fondus d'entrée et de sortie raccourcis, décor visible jusqu'au bout
- [x] Vérifier la section systèmes (position fixe, aucun chevauchement)
- [x] Parcours complet en 390 × 844 : aucune bande vide de plus de 25 %

## Prototype visuel aventures (demande précédente)
- [x] Agrandir les artefacts et ajouter le transfert magique réversible, puis vérifier ordinateur et mobile
- [x] Identifier la section et isoler une variante sans changer les routes ni le fonctionnement
- [x] Créer les artefacts, la scène, le défilement et les commandes tactiles
- [x] Vérifier comparaison, liens, desktop, mobile, réduction des mouvements et erreurs de compilation
- [x] Fournir le bilan ciblé du prototype

- [x] Auditer les traitements, services, cookies, abonnements et parcours réels
- [x] Créer les pages juridiques publiques version 1.0
- [x] Intégrer consentement cookies, demandes juridiques et liens du footer
- [x] Mettre en conformité le parcours abonnement et les actions de compte existantes
- [ ] Vérifier routes, liens, mobile, textes, systèmes exclus, typecheck et parcours essentiels

## Refonte abonnements commerciale
- [ ] Auditer offres, quotas serveur, stockage, paiements et webhooks existants
- [ ] Centraliser les 4 offres, prix, périodes, quotas et fonctionnalités
- [ ] Refaire la page abonnements et sa comparaison, FAQ et états utilisateur
- [ ] Préparer gestion, changement et résiliation sans faux paiement
- [ ] Aligner les quotas serveur et l’affichage du stockage
- [ ] Vérifier mobile, calculs, sécurité, parcours utilisateur et compilation
- [ ] Produire le rapport final avec éléments de paiement manquants
- [x] Épreuves Glyphes partagées dans le chat de campagne (temps réel, historique, sans doublon)
- [x] Audit externe : images de jetons en cache, pages chargées à la demande, images allégées, anti-spam signalements, quotas IA, webhook e-mails, ordre des webhooks Paddle

## Audit 2 : fiabilité, connexion, chat, images, polices (demande actuelle)
- [x] Chat : charger les derniers messages + « Voir les messages précédents »
- [x] Réglages de rechargement des données (pas de rechargement à chaque retour sur l'onglet)
- [x] Connexion : retour à la page voulue, écran de chargement, session qui ne bloque jamais, lien `next` sécurisé
- [x] Filets d'erreur par page et pour la table, avec envoi du rapport en un clic
- [x] Stockage local protégé (navigation privée / stockage bloqué)
- [x] Images de plateau converties en WebP avant envoi (cartes gardées à leur taille jusqu'à 8192 px, jetons 512 px)
- [x] Polices hébergées sur le site (plus d'appel à Google avant consentement)
- [x] Icônes d'installation 192/512, image de partage stable
- [x] Tests lançables par une commande ; nettoyage (doublon 404, code mort ; textes alternatifs déjà présents)
- [ ] Publier ; l'image de partage et les icônes ne seront visibles qu'après publication

## Modernisation de la fiche Aetheria (plan validé le 17/12/2026)
- [x] Règles et stockage : 4 caractéristiques (0–8), niveau 15, défenses automatiques 10 + Agilité / 10 + Esprit (max 16), PE max 5 + Esprit, catalogues Aetheria, lecture des anciens personnages
- [x] Nouvelle fiche parchemin calée sur la maquette (champs interactifs, enregistrement automatique, portrait)
- [x] Création et modification par le parcours commun, vues Compacte / Jeu alimentées par les mêmes données
- [x] Adaptation tablette / téléphone sans défilement horizontal, impression A4 sur une page
- [x] Vérifié dans l'aperçu : création, saisie, rechargement, plafonds, 360 / 768 px, impression
- [ ] Non vérifié en conditions réelles : ancien personnage « Elerion », jeton lié sur la table, lecture seule d'un autre joueur (à contrôler par le propriétaire)
- [ ] Illustrations décoratives de la maquette (loup, livre, sac, plume, paysage) : remplacées par des icônes, à produire si souhaité
