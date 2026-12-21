---
title: Label management — signage generated as PDF
excerpt: An app that creates, previews and prints labels for offices, rooms and meeting rooms, and merges several PDFs into one.
---

> Built on assignment for a large industrial group. The company's names, data and visuals are not published: this page only describes the design and architecture.

## The need

Door labels (offices, technical rooms, meeting rooms) were made one by one in office documents, with formats and pictograms that varied from one site to another.

## The solution

A Power Apps app that standardises all signage:

- **Guided creation** of a label by type: office, room, meeting room.
- **Standard templates** in A5 and A6, single or double.
- **Preview** before printing and **PDF generation** straight from the app.
- **Merging of several selected labels** into one print-ready PDF.
- **Pictogram library** and admin area.
- **Two versions** of the app, adapted to two sites, on the same base.

## Architecture

| Item | Detail |
|---|---|
| App | 2 canvas apps (one per site), up to 42 screens |
| Data | 2 Dataverse tables (labels, administrators) |
| Automation | 6 Power Automate flows (conversion, merging, storage, clean-up) |
| Integrations | Dataverse, SharePoint, third-party PDF connector |

## Technical highlights

- Power Apps **`PDF()` function** to produce the document from the preview screen.
- **Base64 conversion** and **PDF merging** through flows called from the app.
- **Storage in SharePoint** and automatic **weekly clean-up** of the library.
- Template screens built with **containers** and Dataverse forms, with substantial Power Fx logic (`With`, `LookUp`, collections).

## Results

- **Consistent signage** across sites.
- A print-ready label in **a few clicks**, instead of manual layout.
