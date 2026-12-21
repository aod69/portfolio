---
title: Mouvements de plans — consultation et modification de plans techniques
type: application
tag: Power Automate
excerpt: Des formulaires Excel reçus par e-mail transformés automatiquement en demandes suivies, avec approbation, relances et archivage.
date: 2026-12-21
draft: false
---

> Solution réalisée en mission pour un grand groupe industriel. Les noms, données et visuels de l'entreprise ne sont pas publiés : cette fiche décrit uniquement la conception et l'architecture.

## Le besoin

Les entreprises extérieures demandaient à consulter ou à modifier des plans techniques en envoyant un formulaire Excel par e-mail. Chaque formulaire était ressaisi à la main, les retours de plans étaient suivis dans des tableaux et les relances se faisaient au cas par cas.

## La solution

Une chaîne automatisée et une application de suivi :

- **Réception automatique** : le formulaire Excel arrivé dans une boîte partagée est enregistré, lu et transformé en demande dans Dataverse, sans ressaisie.
- **Numérotation automatique** des demandes grâce à une table de compteurs.
- **Approbation** par les gestionnaires de plans.
- **Relances hebdomadaires** aux interlocuteurs concernés et aux entreprises pour les plans non rendus, et **annulation automatique** des demandes en retard.
- **Application de suivi** : plans en consultation, plans en modification, formulaires de demande, archives et administration.

## Architecture

| Élément | Détail |
|---|---|
| Application | 1 application canvas, 13 écrans, 1 composant de navigation |
| Données | 5 tables Dataverse (demandes, compteurs, gestionnaires, administrateurs) |
| Automatisation | 11 flux Power Automate (réception, création, rappels, annulation, nettoyage) |
| Intégrations | Outlook (boîte partagée), OneDrive, Excel Online avec Office Scripts, Approbations, Dataverse, SharePoint |
| Paramétrage | Variables d'environnement pour le dossier de dépôt et les destinataires |

## Points techniques

- **Office Scripts** exécutés par Power Automate pour lire les formulaires Excel de façon fiable.
- **Déclencheur sur boîte partagée** et sur nouveau fichier, puis traitement en chaîne.
- **Flux planifiés** (quotidiens et hebdomadaires) pour les rappels, les annulations et la purge des exports.
- **Approbations** avec attente de réponse intégrées au processus.
- Application en **Power Fx** avec recherche et filtres sur Dataverse, liens profonds vers une demande (`Param`).

## Résultat

- **Plus de ressaisie** des formulaires reçus.
- Des **relances automatiques** et une **vision claire** des plans sortis, en retard ou rendus.
