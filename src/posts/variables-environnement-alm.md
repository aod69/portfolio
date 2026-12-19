---
title: Variables d'environnement dans les solutions
type: astuce
tag: ALM
excerpt: La même solution passe de DEV à TEST puis PROD sans modifier une seule app ni un seul flux.
date: 2026-12-18
draft: false
---

## Pourquoi

Une URL SharePoint, une adresse e-mail de notification ou l'identifiant d'une liste changent d'un environnement à l'autre. Les écrire en dur oblige à modifier l'application après chaque import.

## Comment

1. Dans la solution, créer une **variable d'environnement** (texte, JSON, source de données…).
2. L'utiliser dans les applications canvas et les flux à la place de la valeur en dur.
3. À l'import dans TEST ou PROD, renseigner la **valeur propre à l'environnement**.

Résultat : des déploiements reproductibles et une solution gérée qui reste intacte.
