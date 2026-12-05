---
id: TASK-11
title: Remove first batch of verified lint warnings
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - lint
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/cfd32b91
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

First warning cleanup batch after the TASK-3 baseline at `cfd32b91`. Remove
10 unused catch bindings, eight non-exported types, and 11 unused private
helpers across 21 files. Keep the catch handlers and exports unchanged. Update
the existing QR camera source test to check the first stale-session guard
without depending on the removed catch variable's name. The formatting and
exported JSDoc required by Lefthook are in a separate commit (`ad2ee022`).

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Remove exactly 29 diagnostics in full ESLint and 28 in default Next lint: 160 to 131 and 145 to 117, respectively, with no new diagnostics or lint errors.
- [x] #2 Confirm unchanged TypeScript and SWC output for the type-only deletions.
- [x] #3 Compare the 73 selected Vitest suites before and after, with no new failures, and pass the repository code quality gates.

<!-- AC:END -->

## Verification

Both lint scopes have zero errors. Comparing diagnostics by path, rule, severity,
and message found only the expected removals. The 73 Vitest suites recorded 485
passing tests and the same four failures before and after the batch. Prettier,
explicit-any, SonarJS dedupe, typecheck, and exported JSDoc checks passed.
React Doctor exited successfully and reported no issues in its changed-file view.

## Follow-up

The remaining warning groups stay under #140. Existing test failures remain
separate: the Knip exported-type contract is tracked by TASK-6, the repair
request calendar-trigger contract by #923, and the two repair request
date-selection tests by TASK-12.
