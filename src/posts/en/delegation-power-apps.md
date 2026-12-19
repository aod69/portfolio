---
title: Think about delegation from the design stage
excerpt: On large data sets, a non-delegable formula only processes the first 500 records (2,000 at most).
---

## The problem

Power Apps delegates filtering and sorting to the data source whenever it can. When a function is not delegable, the app only retrieves a limited number of records: **500 by default, 2,000 at most** (an app setting). Results are then incomplete, with no visible error for the user.

## Good habits

- Watch for **delegation warnings** (underline and yellow triangle) in the studio.
- Prefer **Dataverse**, which supports the widest range of delegable functions.
- Filter at the source with `Filter`, `StartsWith` and simple comparisons, rather than `Search` or `in` on large tables.
- To test, temporarily lower the limit to a few records: problems show up straight away.
