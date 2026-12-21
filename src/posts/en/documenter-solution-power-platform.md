---
title: Document a Power Platform solution in minutes (Word, PDF, HTML)
excerpt: Apps, Power Automate flows, Dataverse tables, diagrams and a quality check generated from the solution export, with nothing to install. Free, and nothing is uploaded.
---

> **Power Platform consultants and developers: [try the tool for free](/outils/powerdocu/?lang=en).** Drop your solution ZIP and the documentation is ready.

## Why it is always the last task

A Power Platform solution delivered without documentation quickly becomes hard to take over: which tables the app uses, which flow sends which e-mail, which environment variable to change between test and production… Writing all of this by hand takes hours, and the document is out of date at the next release.

I built **PowerDocu Viewer** to generate this documentation automatically from something that already exists: **the solution export**.

## What gets documented

- **Canvas apps**: screens in order, control tree, changed formulas, app properties, components, data sources and App Checker results.
- **Power Automate flows**: trigger, step sequence with conditions and loops, connectors, parameters, error handling, child flows, plus a **flow diagram**.
- **Dataverse**: tables, columns, relationships, forms, views, with the **data model** and a relationship diagram for each table.
- **Configuration**: environment variables, connection references, security roles, global choices, missing dependencies.
- **Links between components**: which app calls which flow, where each table is used.
- **Quality check**: delegation, connections without a reference, flows without error handling, hard-coded SharePoint addresses, test copies.

## How to use it

1. In **Power Apps › Solutions**, select the solution and **Export** it (managed or unmanaged).
2. Open **[PowerDocu Viewer](/outils/powerdocu/?lang=en)** and drop the ZIP, without unzipping it.
3. Browse the documentation: tree, search in formulas and steps (`/` key), zoomable diagrams.
4. Click **Export** and choose the format (**Word**, **PDF** or **offline HTML site**) and the content: the whole solution, one app, **a single flow** or a custom selection.

## Privacy

The file is **read only in your browser**: nothing is sent to a server, so the tool can be used on company solutions.

## What about PowerDocu?

[PowerDocu](https://github.com/modery/PowerDocu) is a great open-source project for Windows. If you already use it, just drop the ZIP of its HTML export into the tool: pages are restyled, organised and data sources grouped by category.

## Your turn

**[Open PowerDocu Viewer](/outils/powerdocu/?lang=en)**. A comment, an idea or a solution that does not work? Get in touch: I improve the tool with feedback from the consultants and developers who use it.
