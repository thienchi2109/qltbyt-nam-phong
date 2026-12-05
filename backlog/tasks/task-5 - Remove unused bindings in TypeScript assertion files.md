---
id: TASK-5
title: Remove unused bindings in TypeScript assertion files
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - lint
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/6318f542
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Continue TASK-3 from the `6318f542` baseline on `main`. Replace unused local
type aliases with named type-only exports in ten `*.types.assert.ts` files.
These files are included in the TypeScript project and have no incoming imports
in `src`; Code Review Graph found no additional impacted files within two hops.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Remove exactly 66 `@typescript-eslint/no-unused-vars` warnings, with no new diagnostics in either lint scope.
- [x] #2 Preserve every assertion expression and its source type dependencies; do not change runtime code or lint configuration.
- [x] #3 Pass formatting, explicit-any, diff-only dedupe, typecheck and scoped React Doctor; add no Knip findings.

<!-- AC:END -->

## Verification

- Default lint: 299 to 233 warnings; full-tree ESLint excluding generated `next-env.d.ts`: 327 to 261. Both scopes have zero errors and zero React Hooks warnings.
- The focused Knip suites reproduce the same two baseline failures and 135 existing type findings. Follow-up: TASK-6. The existing toolbar and KPI follow-up remains TASK-4.
- Remaining warning cleanup and PR lint gate work remain under issue #140.
