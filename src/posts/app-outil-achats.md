---
title: Outil Achats — demandes d'achat, appels d'offres et suivi budgétaire
type: application
tag: Dataverse
excerpt: Une application centralisée pour les demandeurs, les acheteurs et les responsables : demandes d'achat, consultations, commandes sous seuil, imputations et suivi budgétaire.
date: 2026-12-21
draft: false
---

> Solution réalisée en mission pour un grand groupe industriel. Les noms, données et visuels de l'entreprise ne sont pas publiés : cette fiche décrit uniquement la conception et l'architecture.

## Le besoin

Un département d'une vingtaine de personnes traitait plus de 1 000 demandes d'achat par an par e-mails et fichiers Excel. Les demandes se perdaient, le suivi budgétaire se faisait à la main et il était difficile de savoir où en était chaque dossier.

## La solution

Une application Power Apps unique, reliée à Dataverse, qui accompagne chaque demande de sa création jusqu'à son imputation budgétaire :

- **Demandes d'achat** : formulaire guidé, pièces jointes, choix du centre de coût, de l'imputation et du projet d'investissement, statut visible à chaque étape.
- **Appels d'offres** : découpage en lots, entreprises consultées, représentants, envoi automatique de la demande.
- **Commandes sous seuil** : engagement calculé automatiquement, contrôle du montant, alerte quand le seuil approche, réouverture annuelle.
- **Budgets** : plusieurs enveloppes budgétaires, refacturation, tableau de bord et cockpit de suivi, export Excel.
- **Profils et droits** : demandeur, acheteur, responsable, administrateur ; chacun voit ce qui le concerne.
- **Récapitulatif PDF** de la demande, généré et envoyé par e-mail.
- **Rappels de documents** et notifications de traitement.

## Architecture

| Élément | Détail |
|---|---|
| Application | 1 application canvas, 32 écrans, 2 composants réutilisables (navigation latérale, liens utiles) |
| Données | 24 tables Dataverse (demandes, lots, entreprises, budgets, imputations, profils…) |
| Automatisation | 13 flux Power Automate |
| Intégrations | Dataverse, Outlook (boîte partagée), SharePoint, OneDrive, Excel Online |
| Paramétrage | 9 variables d'environnement : aucune adresse ni seuil codé en dur |

## Points techniques

- **Synchronisation bidirectionnelle SharePoint ↔ Dataverse** avec une liste existante.
- **Déclencheurs Dataverse** sur les commandes sous seuil : l'engagement est recalculé et le montant contrôlé dès qu'une ligne change.
- **Flux planifié annuel** pour rouvrir les commandes au changement d'exercice.
- **Génération de PDF** à partir de la demande (conversion de fichier) et envoi depuis une boîte partagée.
- **Power Fx avancé** : `With`, `ForAll`, `Concurrent`, collections et gestion d'erreurs avec `IfError`.
- Solution conçue avec le **Plan designer** de Power Apps (Copilot) pour structurer les rôles et les processus avant le développement.

## Résultat

- Environ **15 minutes gagnées par demande**, soit **plus de 250 heures par an**.
- Une **traçabilité jusqu'à la ligne budgétaire**, saluée lors de l'audit.
- Un point d'entrée unique pour les demandeurs, les achats et les responsables.
