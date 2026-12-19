---
title: Penser à la délégation dès la conception
type: astuce
tag: Power Apps
excerpt: Sur de gros volumes, une formule non délégable ne traite que les 500 premiers enregistrements (2 000 au maximum).
date: 2026-12-19
draft: false
---

## Le problème

Power Apps délègue autant que possible les filtres et les tris à la source de données. Quand une fonction n'est pas délégable, l'application ne récupère qu'un nombre limité d'enregistrements : **500 par défaut, 2 000 au maximum** (paramètre de l'application). Les résultats sont alors incomplets, sans erreur visible pour l'utilisateur.

## Les bons réflexes

- Surveiller les **avertissements de délégation** (soulignement et triangle jaune) dans le studio.
- Privilégier **Dataverse**, qui accepte le plus de fonctions délégables.
- Filtrer côté source avec `Filter`, `StartsWith` et des comparaisons simples, plutôt qu'avec `Search` ou `in` sur de grosses tables.
- Pour tester, abaisser temporairement la limite à quelques enregistrements : les problèmes apparaissent tout de suite.
