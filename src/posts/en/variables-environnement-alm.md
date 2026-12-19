---
title: Environment variables in solutions
excerpt: The same solution moves from DEV to TEST and then PROD without changing a single app or flow.
---

## Why

A SharePoint URL, a notification email address or a list ID changes from one environment to the next. Hard-coding them means editing the app after every import.

## How

1. In the solution, create an **environment variable** (text, JSON, data source…).
2. Use it in canvas apps and flows instead of the hard-coded value.
3. When importing into TEST or PROD, enter the **value specific to that environment**.

The result: repeatable deployments and a managed solution that stays untouched.
