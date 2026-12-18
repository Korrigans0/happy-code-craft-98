# Modernisation de la fiche de personnage Aetheria

Étape actuelle : plan seulement. Aucun fichier du site n'a été modifié.

## Image de référence

La maquette n'est pas visible dans cette conversation. Merci de la joindre ici avant le début du code : la disposition exacte (colonnes, ornements, icônes) sera calée dessus. Sans elle, je ne peux m'appuyer que sur ta description écrite.

## Résultat de l'audit (vérifié dans le code et les données actuelles)

Écarts confirmés :

| Sujet | État actuel | Règle retenue |
|---|---|---|
| Caractéristiques | La fiche en affiche 4 (Force, Agilité, Esprit, Endurance) ; la définition du système en déclare 6 (FOR, DEX, CON, INT, SAG, CHA) | 4 uniquement |
| Niveau maximum | 20 dans la définition du système, 15 dans les règles Aetheria, aucun plafond dans la fiche | 15 |
| Modificateur | La fiche et l'aide `calculateModifier` appliquent (valeur − 10) / 2 | Modificateur direct |
| PE max | Fiche : saisie libre (5 par défaut). Définition du système : 2 × (INT + niveau). Règles Aetheria : 5 + Esprit | 5 + Esprit |
| Défenses | Fiche : saisie libre, « Max 16 » écrit mais non appliqué. Définition du système : 10 + CON/SAG + niveau, sans plafond. Règles Aetheria : 10 + Agilité / 10 + Esprit, plafond 16 | Plafond 16 |
| Catalogues | La fiche utilise bien les races et classes Aetheria ; la définition du système utilise les listes Worlds Awakening (5 ascendances, 4 classes, tenues WA). La sous-classe est un texte libre | Catalogues Aetheria |
| Stockage | Les champs propres à Aetheria (PE, défense magique, réductions, armes, armure, compétences, familier, compétences de classe, inventaire) sont enregistrés en texte JSON dans la colonne `inventory` ; `system_data` reste vide | `system_data` |
| Sauvegarde | Uniquement via le bouton « Sauvegarder » ; rien n'est enregistré sinon | Enregistrement automatique |
| Vues Compacte / Jeu | Elles lisent `system_data` et les 6 caractéristiques de la définition : elles n'affichent donc pas les valeurs saisies dans la fiche | Mêmes valeurs partout |
| Ouverture | Création et modification ouvrent la fiche dans un panneau étroit séparé, sans les vues Compacte / Jeu | Un seul parcours |

Autres points relevés :
- Les PV max suivent 10 + CON × niveau dans la définition du système, alors que les règles Aetheria décrivent un dé de vie par classe (1d8 min 4 ou 1d10 min 6). La fiche laisse la saisie libre.
- La fiche affiche « Or » ; la définition du système indique la monnaie « NX ».
- Le tour de jeu affiche « 1 Action Granite » ; les règles Aetheria disent « Action gratuite ».
- Correspondance actuelle des colonnes : Force → `strength`, Agilité → `dexterity`, Esprit → `intelligence`, Endurance → `constitution`, Défense physique → `armor_class`. La table de jeu lit `hp`, `max_hp` et `armor_class` pour les jetons.

Données existantes (base en ligne) : 4 personnages Aetheria, tous niveau 1. Un seul a des données dans `inventory`. Deux ont des caractéristiques à 10 (valeur par défaut d'une ancienne création), un a une Agilité à −1. Leurs classes (« Sorcier », « Guerrier », « Mystique », « Arcaniste »), une race (« Demi-Orc ») et une sous-classe (« Paladin ») doivent être comparées au catalogue Aetheria en première étape.

## Ce qui sera construit

1. Une fiche Aetheria d'une seule page, en vrais champs interactifs : identité, histoire et motivations, état (PV/PE), 4 caractéristiques aux 4 couleurs, défenses, réduction des dégâts, armes, armure, compétences, familier/monture, compétences de classe, tour de jeu, inventaire/monnaie, notes.
2. Style parchemin vieilli, ornements dorés, bandeaux bleu nuit et bordeaux, icônes discrètes. Polices déjà installées (Cinzel, Lora) ; aucune police externe.
3. Ordinateur en priorité (plusieurs colonnes), tablette en 2 colonnes, téléphone en 1 colonne, sans défilement horizontal. Feuille d'impression A4 dédiée ; si une page rend le texte illisible, l'impression passera sur 2 pages plutôt que de réduire le texte.
4. Enregistrement automatique de chaque champ, avec indicateur « Enregistré / En cours / Échec », selon les droits existants (propriétaire, MJ de la campagne) ; lecture seule sinon.
5. Création et modification par le même parcours que les autres fiches dédiées, avec les vues Compacte et Jeu alimentées par les mêmes données.

## Modèle de données et compatibilité

Aucun changement de schéma ni migration : tout tient dans la colonne `system_data` déjà existante.

```text
characters
  name, race, class, level, hp, max_hp, gold,                (subclass : jamais lue ni écrite par la fiche Aetheria)
  backstory, personality_traits, flaws, bonds, appearance   (inchangés)
  strength / dexterity / intelligence / constitution         (miroir des 4 caractéristiques)
  armor_class                                                (miroir de la défense physique, lu par les jetons)
  system_data
    stats      { FOR, AGI, ESP, END }
    defenses   { phy_def, mag_def }
    resources  { pe }
    aetheria   { réductions, armes, armure, compétences, familier,
                 compétences de classe, inventaire }
  inventory                                                  (ancien JSON conservé tel quel)
```

- Lecture : `system_data` d'abord, puis l'ancien JSON de `inventory`, puis les colonnes historiques. Un ancien personnage s'ouvre donc avec toutes ses données.
- Écriture : à la première modification, la fiche écrit dans `system_data` et dans les colonnes miroir. L'ancien contenu de `inventory` n'est ni effacé ni réécrit.
- Aucune conversion en masse : chaque personnage n'est converti que lorsque son propriétaire le modifie.
- Force, Agilité, Esprit et Endurance doivent chacune être comprises entre 0 et 8. Pour un personnage existant, une valeur hors limites est signalée et conservée : aucune normalisation automatique, notamment aucune réduction à 8 d'une valeur supérieure à 8. Une modification d'un autre champ ne doit pas écraser cette valeur ; seule une correction explicite du champ concerné par un utilisateur autorisé peut la remplacer.
- Une race ou classe absente du catalogue reste affichée et sélectionnable sous la mention « hors catalogue ».

## Règles corrigées

- 4 caractéristiques dans la définition du système Aetheria, chacune de 0 à 8, modificateur = valeur.
- Niveau limité à 15 (un personnage existant n'est jamais rétrogradé).
- Défense physique et magique plafonnées à 16.
- PE max = 5 + Esprit.
- Races et classes tirées du catalogue Aetheria (`RACES`, `CLASSES`). Aetheria n'a pas de sous-classes : aucun champ, option ni règle de sous-classe, et les tenues ne sont pas exposées.
- Aucune autre formule, bonus racial ou règle de progression n'est ajouté.

## Détails techniques

Fichiers créés :
- `src/lib/game-systems/aetheria/sheetModel.ts` : fonctions pures de lecture (3 sources), de construction du patch de sauvegarde, plafonds et valeurs dérivées. Tests à côté.
- `src/components/characters/sheets/aetheria/` : `AetheriaSheet.tsx`, sections (identité, état, caractéristiques, combat, classe, inventaire), `AetheriaSheet.css` (parchemin, responsive, `@media print`).

Fichiers modifiés :
- `AetheriaCharacterSheet.tsx` : remplacé par la nouvelle fiche (même nom d'export, donc `SheetRouter.tsx` garde son aiguillage).
- `src/lib/systems/aetheria.ts` : 4 caractéristiques, niveau 15, calculs alignés, catalogues Aetheria.
- `src/lib/systems/statBridge.ts` : ajout des clés AGI, ESP, END vers les colonnes existantes (ajout seul, sans effet sur les autres systèmes).
- `src/lib/aetheria-data.ts` : `calculateModifier` en modificateur direct.
- `src/pages/Characters.tsx` : la fiche Aetheria passe par le parcours commun ; valeurs de départ à 0 et non 10 pour une création Aetheria.
- `useAutosave.ts`, `SheetViewSwitcher.tsx`, `charactersApi`, serveur MCP : réutilisés tels quels.

Non touchés : fiches D&D, Glyphes, Worlds Awakening, Personnalisé, table de jeu, TaleSpire, base de données.

Première étape de code : vérifier les usages de la liste de compétences Aetheria de la définition du système (liées à SAG et CHA, qui disparaissent) et le chargement de la police « IM Fell English » citée par la fiche actuelle.

## Tests prévus

- Tests automatiques du modèle : lecture d'un ancien personnage (JSON `inventory`), d'un personnage sans données, priorité à `system_data`, patch de sauvegarde, plafonds 16 et 15, PE max = 5 + Esprit, modificateur direct, valeur hors catalogue conservée.
- Dans le navigateur : créer un personnage, remplir chaque section, recharger, vérifier la persistance ; ouvrir l'ancien personnage « Elerion » sans perte ; vues Compacte et Jeu ; jeton lié sur la table (PV, défense) ; lecture seule pour un joueur non propriétaire ; largeurs 360, 768, 1366, 1920 ; aperçu d'impression A4.
- Non-régression : ouverture d'une fiche D&D, Glyphes et Worlds Awakening ; suite de tests complète et compilation.

## Risques

- Sans la maquette, le rendu peut s'écarter de ton attente.
- Passage de 6 à 4 caractéristiques : les vues Compacte/Jeu et les macros Aetheria qui citaient DEX, CON, INT, SAG ou CHA changent de noms.
- Les personnages déjà en campagne Aetheria gardent leurs valeurs, mais des défenses supérieures à 16 seraient signalées.
- Une page A4 lisible n'est pas garantie avec toutes les sections remplies.

## Décisions à valider

1. PE max : calculé automatiquement (5 + Esprit, non saisissable), ou saisissable avec la valeur conseillée affichée ? Recommandé : automatique.
2. Défenses : saisie libre bloquée à 16 avec valeur conseillée (10 + Agilité / 10 + Esprit), ou calcul automatique ? Recommandé : saisie libre plafonnée, car l'équipement peut jouer.
3. Validé : Force, Agilité, Esprit et Endurance de 0 à 8. Les valeurs historiques hors limites sont signalées et préservées, jamais ramenées automatiquement à 8, y compris lors de la sauvegarde d'un autre champ.
4. PV max : rester en saisie libre et retirer la formule 10 + CON × niveau de la définition du système ? Recommandé : oui.
5. Monnaie : « Or » (fiche actuelle) ou « NX » (définition du système) ?
6. Tour de jeu : remplacer « Action Granite » par « Action gratuite » ?
7. Tranché : Aetheria n'a pas de sous-classes. Aucun champ « Sous-classe » ; l'ancienne valeur `subclass` reste en base sans être affichée.
8. Ancien JSON dans `inventory` : le laisser intact comme sauvegarde ? Recommandé : oui.

## Garanties complémentaires validées

- Ajouter des tests de conservation d'une caractéristique historique supérieure à 8 à l'ouverture, au rechargement et lors de la sauvegarde d'un autre champ ; vérifier aussi le signalement et la correction explicite autorisée.
- Toute migration destructive nécessite une explication préalable et la validation explicite de l'utilisateur avant exécution.
- Aucune publication automatique.

## Idées optionnelles

- Écran d'historique des modifications de la fiche pour le MJ.
- Portrait recadré en haut de la fiche, sur le modèle de Glyphes.
