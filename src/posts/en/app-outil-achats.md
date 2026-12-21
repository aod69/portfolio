---
title: Purchasing tool — purchase requests, tenders and budget tracking
excerpt: One central app for requesters, buyers and managers: purchase requests, tenders, below-threshold orders, cost allocation and budget tracking.
---

> Built on assignment for a large industrial group. The company's names, data and visuals are not published: this page only describes the design and architecture.

## The need

A department of about twenty people handled more than 1,000 purchase requests a year through emails and Excel files. Requests got lost, budget tracking was manual and it was hard to know where each request stood.

## The solution

A single Power Apps app on Dataverse that follows each request from creation to budget allocation:

- **Purchase requests**: guided form, attachments, cost centre, allocation and investment project, with the status visible at every step.
- **Tenders**: split into lots, consulted companies, contacts, and automatic sending of the request.
- **Below-threshold orders**: commitment calculated automatically, amount check, alert as the threshold gets close, yearly reopening.
- **Budgets**: several budget envelopes, re-invoicing, dashboard and monitoring cockpit, Excel export.
- **Profiles and permissions**: requester, buyer, manager, administrator; everyone sees what concerns them.
- **PDF summary** of the request, generated and sent by email.
- **Document reminders** and processing notifications.

## Architecture

| Item | Detail |
|---|---|
| App | 1 canvas app, 32 screens, 2 reusable components (side navigation, useful links) |
| Data | 24 Dataverse tables (requests, lots, companies, budgets, allocations, profiles…) |
| Automation | 13 Power Automate flows |
| Integrations | Dataverse, Outlook (shared mailbox), SharePoint, OneDrive, Excel Online |
| Configuration | 9 environment variables: no hard-coded address or threshold |

## Technical highlights

- **Two-way SharePoint ↔ Dataverse sync** with an existing list.
- **Dataverse triggers** on below-threshold orders: the commitment is recalculated and the amount checked as soon as a row changes.
- **Yearly scheduled flow** to reopen orders at the start of the financial year.
- **PDF generation** from the request (file conversion) and sending from a shared mailbox.
- **Advanced Power Fx**: `With`, `ForAll`, `Concurrent`, collections and error handling with `IfError`.
- Designed with the Power Apps **Plan designer** (Copilot) to map roles and processes before development.

## Results

- About **15 minutes saved per request**, i.e. **more than 250 hours a year**.
- **Traceability down to the budget line**, praised during the audit.
- One entry point for requesters, purchasing and managers.
