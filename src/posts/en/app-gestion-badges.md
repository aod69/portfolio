---
title: Badge management — access requests for external contractors
excerpt: An app that replaces 3 to 5 manual emails per request: single entry, approval workflow, safety-training invitations and specific access rights.
---

> Built on assignment for a large industrial group. The company's names, data and visuals are not published: this page only describes the design and architecture.

## The need

Every access badge for an external contractor took 3 to 5 manual emails between the requester, the referent, the badge office and the contractor company. With more than 200 requests a year, incomplete files and follow-ups took a lot of time.

## The solution

A Power Apps app that brings the whole process together:

- **Badge request** in a single entry, with attachments and required-field checks.
- **Approval workflow** by the referent, then processing by the badge office.
- **Safety-training invitation**: choice of a session and automatic sending of the invitation.
- **Specific and IT access rights**, each with its own approval.
- **Incomplete request**: the requester is told automatically what is missing.
- **Tracking** of every request and an admin area (managers, referents, training dates, email templates).

## Architecture

| Item | Detail |
|---|---|
| App | 1 canvas app, 12 screens |
| Data | 6 Dataverse tables (requests, specific access, training sessions, managers, contractor contacts, administrators) |
| Automation | 13 Power Automate flows, including 2 approval workflows |
| Integrations | Dataverse, Outlook, Approvals, SharePoint |

## Technical highlights

- **Flows called from the app** at each step, and a **Dataverse trigger** to detect a request that needs completing.
- **Targeted notifications** to each party (referent, badge office, contractor), with attachments read from Dataverse.
- **Daily sync** of a SharePoint reference list into Dataverse.
- **Permissions** based on the signed-in user (`User()`), and systematic **error handling** with `IfError`.
- App ID stored in an **environment variable** for deep links in emails.

## Results

- **More than 200 requests a year** handled without manual emails.
- **Single data entry** and **clear visibility of the current step** for everyone involved.
