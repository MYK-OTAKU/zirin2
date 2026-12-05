# Zirin — TODO opérationnel
Convention : [ ] à faire ; [x] terminé. Chaque tâche est validée par un résultat observable.

## Cadrage
- [x] Définir l'objectif : maquette interactive MVP publique.
- [x] Retenir l'accroche « Les contes de notre enfance reprennent vie. »
- [x] Exclure comptes, backend, base de données et points du MVP.
- [ ] Valider le cahier des charges (critère : décisions et questions ouvertes arbitrées).
- [ ] Recevoir logo et assets (critère : fichiers utilisables, droits connus).
- [ ] Valider palette, typographies et direction visuelle (critère : tokens approuvés).
- [ ] Définir corpus initial de contes et devinettes (critère : contenu vérifié, non trivial).

## UX/UI
- [ ] Wireframes mobile des cinq vues (critère : parcours complet).
- [ ] Déclinaisons desktop immersives (critère : scroll local là où nécessaire).
- [x] Prototype du dock/personnage animé avec fallback réduit (critère : navigation fluide).
- [ ] Composants UI et états (critère : design cohérent, focus et erreurs).

## Développement
- [x] Initialiser projet SPA + Tailwind (critère : build et lint OK).
- [x] Définir types et schémas JSON pour les corpus des contes et des devinettes (critère : contenus chargés et validés).
- [x] Construire layout, routes et navigation (critère : accès direct aux routes).
- [x] Implémenter accueil (critère : CTA et navigation opérationnels).
- [x] Implémenter catalogue de contes (critère : recherche, filtres, états vides).
- [x] Implémenter détail du conte (critère : lecture longue, illustrations disponibles, audio facultatif).
- [x] Implémenter devinettes (critère : niveaux, 4 choix, feedback, suite).
- [x] Améliorer la maquette Contact/Suggestions avec un formulaire local explicitement démonstratif (critère : aucun envoi fictif).
- [ ] Ajouter tests de parcours, accessibilité et responsive (critère : cas nominaux/limites couverts).
- [ ] Préparer déploiement (critère : URL de prévisualisation testée).

## Documentation continue
- [ ] Documenter toute décision structurante dans ARCHITECTURE.md.
- [x] Reporter les modifications réalisées dans CHANGELOG.md.
- [ ] Cocher les tâches uniquement après validation réelle.
- [ ] Garder le backlog post-MVP séparé du MVP.


## Compléments V2
- [x] Valider React + Vite + TypeScript + Tailwind CSS.
- [x] Fixer la cible de contenu : 20 devinettes et 15 contes.
- [x] Retenir un personnage type stickman/sticker pour le dock.
- [x] Décider de produire les maquettes directement dans React.
- [x] Reporter l'envoi réel des formulaires au post-MVP.
- [ ] Produire et valider le nouveau logo Zirin.
- [ ] Valider les nuances finales de la charte.
- [ ] Rédiger et relire les 20 devinettes et 15 contes (qualité et droits).
- [ ] Réaliser les maquettes interactives mobile et desktop.
- [ ] Confirmer le fournisseur e-mail futur et la boîte destinataire.


## Expérience « La veillée des contes »
- [x] Ajouter le modèle de pistes audio et maintenir la compatibilité du champ historique `audioUrl`.
- [x] Ajouter les métadonnées de pistes audio vides au corpus principal sans inventer de fichiers.
- [x] Créer le lecteur audio conditionnel avec commandes accessibles.
- [x] Ajouter les modes Lire, Écouter et Lire et écouter sur la page de détail.
- [ ] Ajouter et vérifier des fichiers audio réels avec leurs crédits et droits avant d'activer l'écoute sur un conte.
- [ ] Exécuter le build et le lint dans l'environnement de développement avant publication.
