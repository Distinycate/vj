---
name: enterprise-dashboard-design
description: "Design or simplify operational, executive, admin and school dashboards, KPI reports, filters, work queues, charts and drill-down tables. แดชบอร์ดผู้บริหาร หน้าครู หลังบ้าน งานสารบรรณ สถิติ รายงานผล ภาระงาน. Use for data decisions and workflows, not decorative card collections or player HUDs."
---

# Enterprise Dashboard Design

Start from the role and decision. Inspect existing data sources, permissions, filters and routes. Identify the question people need to answer first, which records justify the answer and what action follows. Keep the existing design language and remove redundant competing summaries.

## Build a useful information hierarchy

| Role or task | First view | Drill-down |
| --- | --- | --- |
| Executive | Trend against a meaningful target, largest exception | Responsible unit and relevant period |
| Teacher | Selected term and class, unfinished work and learners needing follow-up | Assignment evidence, then permitted individual detail |
| Administrative staff | Overdue, due soon, owner and pending approvals | Filtered queue with status, age and next action |
| Individual learner | Personal progress and next task | Own submissions and feedback |

Keep global filters, active scope and freshness visible. Use a line for change over time, bars for comparisons, a heatmap for clusters and a table for exact values. Provide text summaries or table equivalents and readable labels. Only add calendars, side panels or assistants if the task benefits from them. Keep secondary details available on demand.

## Protect the meaning of the numbers

- Track the unit, numerator, eligible denominator, deduplication key, exclusions, date boundaries, timezone and comparison period for derived metrics. Use the project's calendar and Thai year convention. Keep storage dates unambiguous.
- Distinguish missing, zero, stale, loading, failed, filtered-empty and permission-limited data. If no records are eligible, show a meaningful unavailable state. Use labeled fixtures for prototypes.
- Apply the same filter and access scope to totals, charts, detail and exports. Keep sorting, filters, pagination and return position on drill-down as appropriate. A hidden field alone does not enforce access.
- On phones prioritize the decision, expose active filters and retain row identity. Move optional columns into details or a labeled scroll region. Keep actions reachable with long Thai labels and zoom.

For “ดูว่านักเรียนห้องไหนยังไม่ส่งงาน” distinguish unique learners from missing submissions. Validate with a learner missing two assignments, a late submission and an exempt learner. Reconcile the displayed count against the intended filtered records across pages. Test changed filters, empty periods, stale responses and a restricted role using safe sample data. Report any unresolved metric definitions or permissions.
