---
title: Gestion des étiquettes — signalétique générée en PDF
type: application
tag: Power Apps
excerpt: Une application qui crée, prévisualise et imprime les étiquettes des bureaux, locaux et salles de réunion, avec fusion de plusieurs PDF en un seul.
date: 2026-12-20
draft: false
---

> Solution réalisée en mission pour un grand groupe industriel. Les noms, données et visuels de l'entreprise ne sont pas publiés : cette fiche décrit uniquement la conception et l'architecture.

## Le besoin

Les étiquettes de porte (bureaux, locaux techniques, salles de réunion) étaient créées une à une dans des fichiers bureautiques, avec des formats et des pictogrammes différents d'un site à l'autre.

## La solution

Une application Power Apps qui standardise toute la signalétique :

- **Création guidée** d'une étiquette selon son type : bureau, local, salle de réunion.
- **Modèles normalisés** aux formats A5 et A6, en simple ou double.
- **Prévisualisation** avant impression et **génération du PDF** directement depuis l'application.
- **Fusion de plusieurs étiquettes** sélectionnées en un seul PDF prêt à imprimer.
- **Bibliothèque de pictogrammes** et espace d'administration.
- **Deux variantes** de l'application, adaptées à deux sites, sur le même socle.

## Architecture

| Élément | Détail |
|---|---|
| Application | 2 applications canvas (une par site), jusqu'à 42 écrans |
| Données | 2 tables Dataverse (étiquettes, administrateurs) |
| Automatisation | 6 flux Power Automate (conversion, fusion, stockage, nettoyage) |
| Intégrations | Dataverse, SharePoint, connecteur PDF tiers |

## Points techniques

- **Fonction `PDF()` de Power Apps** pour produire le document à partir de l'écran de prévisualisation.
- **Conversion en base64** et **fusion de PDF** par des flux appelés depuis l'application.
- **Stockage dans SharePoint** et **nettoyage hebdomadaire** automatique de la bibliothèque.
- Écrans de modèles construits avec des **conteneurs** et des formulaires Dataverse, et une logique Power Fx importante (`With`, `LookUp`, collections).

## Résultat

- Une **signalétique homogène** sur les sites.
- Une étiquette prête à imprimer en **quelques clics**, au lieu d'une mise en page manuelle.
