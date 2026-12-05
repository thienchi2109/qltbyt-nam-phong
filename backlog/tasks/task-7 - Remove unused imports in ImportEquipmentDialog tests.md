---
id: TASK-7
title: Remove unused imports in ImportEquipmentDialog tests
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - lint
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/9bf71504
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Continue TASK-3 from `9bf71504` on `main`. Remove unused imports from the
shared `ImportEquipmentDialog` fixture and its four test consumers. Keep
mock setup, assertions, production code and lint configuration unchanged.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Remove exactly 22 `@typescript-eslint/no-unused-vars` warnings across the five files, with no new diagnostics in either lint scope.
- [x] #2 Keep all non-import content in the five files unchanged and pass the dialog suites and markup source checks.
- [x] #3 Pass changed-file formatting, explicit-any, diff-only dedupe, typecheck and scoped React Doctor.

<!-- AC:END -->

## Verification

- Default lint: 233 to 211 warnings; full-tree ESLint excluding generated `next-env.d.ts`: 261 to 239. Both have zero errors and zero React Hooks warnings.
- Vitest: 47 dialog tests and 27 markup source checks pass. React Doctor scanned all five files and found no issues.
- Remaining lint work stays under issue #140. TASK-4 and TASK-6 are unchanged.
