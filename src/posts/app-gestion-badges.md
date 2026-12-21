---
title: Gestion des badges — demandes d'accès des intervenants extérieurs
type: application
tag: Power Apps
excerpt: Une application qui remplace 3 à 5 e-mails manuels par demande : saisie unique, circuit d'approbation, convocation aux formations et accès spécifiques.
date: 2026-12-21
draft: false
---

> Solution réalisée en mission pour un grand groupe industriel. Les noms, données et visuels de l'entreprise ne sont pas publiés : cette fiche décrit uniquement la conception et l'architecture.

## Le besoin

Chaque badge d'accès pour un intervenant extérieur demandait 3 à 5 e-mails manuels entre le demandeur, le référent, le bureau des badges et l'entreprise prestataire. Avec plus de 200 demandes par an, les dossiers incomplets et les relances prenaient un temps considérable.

## La solution

Une application Power Apps qui centralise tout le circuit :

- **Demande de badge** en une seule saisie, avec pièces jointes et contrôle des champs obligatoires.
- **Circuit d'approbation** par le référent, puis traitement par le bureau des badges.
- **Convocation à la formation** d'accueil : choix d'une session et envoi automatique de la convocation.
- **Accès spécifiques et accès informatiques**, avec leur propre validation.
- **Demande incomplète** : le demandeur est prévenu automatiquement de ce qui manque.
- **Suivi** de l'état de chaque demande et espace d'administration (gestionnaires, référents, dates de formation, modèles d'e-mails).

## Architecture

| Élément | Détail |
|---|---|
| Application | 1 application canvas, 12 écrans |
| Données | 6 tables Dataverse (demandes, accès spécifiques, sessions de formation, gestionnaires, contacts prestataires, administrateurs) |
| Automatisation | 13 flux Power Automate, dont 2 circuits d'approbation |
| Intégrations | Dataverse, Outlook, Approbations, SharePoint |

## Points techniques

- **Flux appelés depuis l'application** pour chaque étape, et **déclencheur Dataverse** pour détecter une demande à compléter.
- **Notifications ciblées** à chaque acteur (référent, bureau des badges, prestataire), avec pièces jointes lues dans Dataverse.
- **Synchronisation quotidienne** d'une liste de référence SharePoint vers Dataverse.
- **Gestion des droits** à partir de l'utilisateur connecté (`User()`), et **gestion d'erreurs** systématique avec `IfError`.
- Identifiant de l'application stocké en **variable d'environnement** pour les liens profonds dans les e-mails.

## Résultat

- **Plus de 200 demandes par an** traitées sans e-mails manuels.
- Une **saisie unique** et une **visibilité claire sur l'étape en cours** pour tous les acteurs.
