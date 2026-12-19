---
title: Reuse logic with child flows
excerpt: Move repeated logic into a child flow, and you have one place to maintain and test.
---

## The idea

When several flows repeat the same logic (sending notifications, an approval process, writing to a log), move it into a **child flow** with a manual trigger, which the other flows call with the **"Run a Child Flow"** action.

## Points to watch

- Parent and child flows must both be **inside a solution**.
- The child flow must end with the **"Respond to a PowerApp or flow"** action to return a result.
- Check the **connections** used by the child flow (the "Run-only users" setting).
