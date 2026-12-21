---
title: Drawing requests — viewing and editing technical drawings
excerpt: Excel forms received by email turned automatically into tracked requests, with approval, reminders and archiving.
---

> Built on assignment for a large industrial group. The company's names, data and visuals are not published: this page only describes the design and architecture.

## The need

External companies asked to view or edit technical drawings by sending an Excel form by email. Each form was re-typed by hand, returned drawings were tracked in spreadsheets and reminders were sent case by case.

## The solution

An automated pipeline and a tracking app:

- **Automatic intake**: the Excel form received in a shared mailbox is saved, read and turned into a Dataverse request, with no re-typing.
- **Automatic numbering** of requests through a counter table.
- **Approval** by the drawing managers.
- **Weekly reminders** to the people and companies concerned for drawings not returned, and **automatic cancellation** of overdue requests.
- **Tracking app**: drawings being viewed, drawings being edited, request forms, archives and administration.

## Architecture

| Item | Detail |
|---|---|
| App | 1 canvas app, 13 screens, 1 navigation component |
| Data | 5 Dataverse tables (requests, counters, managers, administrators) |
| Automation | 11 Power Automate flows (intake, creation, reminders, cancellation, clean-up) |
| Integrations | Outlook (shared mailbox), OneDrive, Excel Online with Office Scripts, Approvals, Dataverse, SharePoint |
| Configuration | Environment variables for the drop folder and recipients |

## Technical highlights

- **Office Scripts** run by Power Automate to read the Excel forms reliably.
- **Shared-mailbox and new-file triggers**, then chained processing.
- **Scheduled flows** (daily and weekly) for reminders, cancellations and purging exports.
- **Approvals** with wait-for-response built into the process.
- **Power Fx** app with search and filters on Dataverse, and deep links to a request (`Param`).

## Results

- **No more re-typing** of incoming forms.
- **Automatic reminders** and a **clear view** of drawings out, overdue or returned.
