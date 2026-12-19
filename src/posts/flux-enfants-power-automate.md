---
title: Factoriser avec des flux enfants
type: astuce
tag: Power Automate
excerpt: Isoler une logique répétée dans un flux enfant, c'est un seul endroit à maintenir et à tester.
date: 2026-12-17
draft: false
---

## Le principe

Quand plusieurs flux répètent la même logique (envoi de notifications, circuit d'approbation, écriture dans un journal), on l'isole dans un **flux enfant** déclenché manuellement, que les autres appellent avec l'action **« Exécuter un flux enfant »**.

## Points d'attention

- Les flux parent et enfant doivent être **dans une solution**.
- Le flux enfant doit se terminer par l'action **« Répondre à une application ou à un flux »** pour renvoyer un résultat.
- Vérifier les **connexions** utilisées par le flux enfant (réglage « Utilisateurs à exécution seule »).
