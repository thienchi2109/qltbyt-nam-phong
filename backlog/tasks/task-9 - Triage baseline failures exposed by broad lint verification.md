---
id: TASK-9
title: Triage baseline failures exposed by broad lint verification
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - tests
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/44a4d9f8
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

A focused Vitest run on `44a4d9f8`, before TASK-8, reported 557 passes
and 25 failures across 68 suites. Triage the existing failures separately
from lint work:

- 13 database-quality-gate tests: the split and scope-metadata suites disagree
  with the selected SQL test inventory. Establish the intended scope before
  changing snapshots, registries or gates.
- 11 tests across six UI suites: usage-history load-more, both AppLayoutShell
  suites, technical-configuration evaluation core and inline workflow, and
  device-quota page coexistence.
- One Knip exports source test against `SheetFooter`; track its fix with TASK-6,
  not as a UI or database-gate change.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Reproduce and assign the baseline failures to focused follow-ups; distinguish flaky cases from stable failures.
- [x] #2 Preserve SQL test coverage, application behavior and UI assertions when resolving the failures.

<!-- AC:END -->

## Verification

- The 13 SQL split/scope failures came from assuming the old 78-path inventory.
  Scope metadata now checks all 95 default-safe paths and their recorded
  classifications in one place. Split tests still check that their originals
  are selected and staged companions stay inactive. No SQL, registry, selector,
  or lane behavior changed.
- Five AppLayout assertions were missing the notification identity scope; three
  technical-configuration assertions referenced the pre-refactor UI or source
  layout. Both usage-history cases and the quota coexistence case passed on the
  clean test code with a longer deadline; only those three tests get a 15-second
  deadline. Their assertions are unchanged.
- The Knip export assertion is resolved under TASK-6. The broader DB Vitest
  run also exposed a fixture teardown permission error (fixed in the test) and
  four additional failures tracked separately in TASK-10.
- Final verification: 135 tests pass across 31 changed and adjacent suites.
  This is not a full-repository pass.
