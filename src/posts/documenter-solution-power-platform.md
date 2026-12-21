---
title: Documenter une solution Power Platform en quelques minutes (Word, PDF, HTML)
type: tutoriel
tag: ALM
excerpt: Applications, flux Power Automate, tables Dataverse, diagrammes et contrôle qualité générés depuis l'export de la solution, sans rien installer. Gratuit, et rien n'est envoyé sur internet.
date: 2026-12-21
draft: false
---

> **Consultants et développeurs Power Platform : [essayez l'outil gratuitement](/outils/powerdocu/).** Déposez le ZIP de votre solution, la documentation est prête.

## Pourquoi c'est toujours la dernière tâche

Une solution Power Platform livrée sans documentation devient vite difficile à reprendre : quelles tables utilise l'application, quel flux envoie quel e-mail, quelle variable d'environnement modifier entre la recette et la production… Rédiger tout cela à la main prend des heures, et le document est obsolète à la version suivante.

J'ai construit **PowerDocu Viewer** pour générer cette documentation automatiquement à partir de ce qui existe déjà : **l'export de la solution**.

## Ce qui est documenté

- **Applications canvas** : écrans dans l'ordre, arborescence des contrôles, formules modifiées, propriétés de l'application, composants, sources de données et résultats du vérificateur d'application.
- **Flux Power Automate** : déclencheur, enchaînement des étapes avec conditions et boucles, connecteurs, paramètres, gestion des erreurs, flux enfants, avec un **schéma du flux**.
- **Dataverse** : tables, colonnes, relations, formulaires, vues, avec le **modèle de données** et un schéma des relations par table.
- **Paramétrage** : variables d'environnement, références de connexion, rôles de sécurité, choix globaux, dépendances manquantes.
- **Liens entre composants** : quelle application appelle quel flux, quelle table est utilisée où.
- **Contrôle qualité** : délégation, connexions sans référence, flux sans gestion des erreurs, adresses SharePoint écrites en dur, copies de test.

## Mode opératoire

1. Dans **Power Apps › Solutions**, sélectionnez la solution puis **Exporter** (gérée ou non gérée).
2. Ouvrez **[PowerDocu Viewer](/outils/powerdocu/)** et déposez le ZIP obtenu, sans le décompresser.
3. Naviguez dans la documentation : arborescence, recherche dans les formules et les étapes (touche `/`), diagrammes zoomables.
4. Cliquez sur **Exporter** et choisissez le format (**Word**, **PDF** ou **site HTML hors ligne**) et le contenu : toute la solution, une application, **un seul flux** ou une sélection par cases à cocher.

## Confidentialité

Le fichier est **lu uniquement dans votre navigateur** : rien n'est envoyé sur un serveur. L'outil peut donc servir sur des solutions d'entreprise.

## Et PowerDocu ?

[PowerDocu](https://github.com/modery/PowerDocu) est un excellent projet open source pour Windows. Si vous l'utilisez déjà, déposez simplement le ZIP de son export HTML dans l'outil : les pages sont restylées, classées et les sources de données regroupées par catégorie.

## À vous de jouer

**[Ouvrir PowerDocu Viewer](/outils/powerdocu/)**. Une remarque, une idée d'amélioration ou une solution qui pose problème ? Écrivez-moi, je fais évoluer l'outil avec les retours des consultants et développeurs qui l'utilisent.
