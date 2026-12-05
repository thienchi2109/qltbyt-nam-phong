---
id: TASK-10
title: Reconcile additional database quality gate test failures
status: To Do
assignee: []
created_date: "2026-12-05"
labels:
  - testing
  - database-quality-gate
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/c100134f
type: bug
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

The expanded Vitest run for TASK-9 exposed four failures in unmodified DB
quality-gate test suites:

- `database-quality-gate-local-wiring.test.ts` requires local static enforcement
  in post-commit and pre-push, but `c100134f` removed both hooks. Reconcile the
  test and runbook with the intended policy without silently re-enabling hooks
  or weakening enforcement.
- `database-quality-gate-phase-3-artifacts.test.ts` expects 50 table invariants
  (56 currently), a registry entry for every SQL test (122 registered paths
  versus 162 files), and a rollback-isolated body for each selected test (first
  failure: `facility_options_dataset_behavior.sql`). Verify the newer table
  decisions, staged SQL companions, and fixture contracts before changing any
  expected inventory.

Reproduce the four cases with:

```bash
node scripts/npm-run.js run test:run -- --maxWorkers 2 \
  database-quality-gate-local-wiring database-quality-gate-phase-3-artifacts
```

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [ ] #1 Establish and document the intended local static enforcement policy; keep Oracle baseline-forward manual.
- [ ] #2 Explain every classification delta and keep rollback and security coverage intact rather than updating counts alone.
- [ ] #3 Both suites pass without skipping cases.

<!-- AC:END -->
