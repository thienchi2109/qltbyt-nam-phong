---
id: TASK-9
title: Triage baseline failures exposed by broad lint verification
status: To Do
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

- [ ] #1 Reproduce and assign the baseline failures to focused follow-ups; distinguish flaky cases from stable failures.
- [ ] #2 Preserve SQL test coverage, application behavior and UI assertions when resolving the failures.

<!-- AC:END -->
