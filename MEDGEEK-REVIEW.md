# Revue MedGeek — 1 décembre 2026

## Fonction réelle

Portail documentaire statique pour les équipes commerciales et communication, avec 167 documents au catalogue public, neuf rubriques, profils, recherche pondérée, index exportable en CSV, parcours « Je veux… », route d'accueil, visionneuse et tutoriels. L'espace équipe permet des écritures GitHub via un jeton chiffré ; un coffre gère des documents chiffrés. Ce portail n'est pas un dossier patient ni un moteur d'aide au diagnostic.

Inspection du code, configuration, catalogue, générateur et workflow. Les documents binaires et le coffre n'ont pas fait l'objet d'une revue exhaustive de contenu ; aucun coffre n'a été déchiffré ni jeton demandé.

## Constats et corrections proposées

- La référence à la procédure de préparation de valise ne correspond à aucun fichier du dépôt. Auparavant ignorée silencieusement, elle devient une étape « document à ajouter », visible dans le parcours concerné. Aucun document différent n'est substitué à la procédure manquante. Configuration et catalogue compilé concordent.
- La visionneuse possède un dialogue déclaré mais la navigation au clavier pouvait rejoindre l'arrière-plan. L'arrière-plan devient inerte pendant son ouverture et Tab/Maj+Tab bouclent dans le dialogue, avec restauration à la fermeture.
- Les suggestions de recherche exposent désormais leur état, leur liste et la suggestion active aux technologies d'assistance. Ajout d'un lien d'accès direct au contenu.
- Les fragments d'URL mal encodés produisent une page introuvable au lieu de bloquer le routeur.
- Les cellules CSV commençant par un opérateur de formule sont neutralisées à l'export. Le catalogue source n'est pas modifié par cette protection.

## Vérification

`node --test tests/catalogue.test.cjs` : 4 tests réussis. Les 167 documents et leurs vignettes existent, les identifiants sont uniques, les rubriques et les références d'étapes sont vérifiées. La procédure manquante est déclarée explicitement en attente. Les formules CSV et l’échappement des guillemets sont également testés.

Chrome : recherche « logo », sélection par flèche/Entrée, ouverture d'image, retour arrière au clavier dans la visionneuse ; URL invalide ; pas d'erreur console capturée dans ces parcours. Mise en page à 390 px sans débordement constaté. L'accès contributeur, l'écriture GitHub, le coffre et tous les formats de prévisualisation n'ont pas été exercés.

## Priorités suivantes, adaptées au portail

1. Ajouter la vraie procédure de préparation de la valise, validée par l'équipe, puis remplacer l'étape en attente par son chemin réel. Acceptation : référence résolue, parcours complet, contrôle du catalogue passant.
2. Formaliser propriétaire, version, date de revue et audience de chaque document. Le classement actuel et `data/meta.json` peuvent accueillir cette évolution sans ajout d'une IA clinique.
3. Vérifier l'audience voulue de chaque ressource : le dépôt et les documents non chiffrés sont publics malgré `noindex`. Ce drapeau empêche certaines indexations, pas l'accès. Pas de certification d'absence de données personnelles à partir d'une simple inspection du code.
4. Étudier une authentification serveur si des ressources doivent être réellement réservées. Les rôles administrateur/contributeur du navigateur sont des protections d'usage, pas des permissions GitHub indépendantes. Ne pas élargir les droits du jeton.
5. Inventorier et versionner les bibliothèques embarquées de prévisualisation. Aucun résultat de vulnérabilité n'est annoncé sans version et vérification correspondantes.

Branche dédiée. Le workflow existant de régénération et publication est déclenché sur `main` ; cette livraison ne le lance pas. Aucun déploiement ni fusion.
