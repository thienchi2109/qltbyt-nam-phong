---
id: TASK-8
title: Remove verified unused imports across the repo
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - lint
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/44a4d9f8
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Continue TASK-3 from `44a4d9f8`. Remove 79 unused import bindings across 53
files, retaining the other imports, comments, and non-import code. Leave the
27 other import warnings out of this batch because the conservative TypeScript
and SWC output check did not accept them. Do not touch other warning categories.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Remove 66 warnings from default lint and 79 from full-tree ESLint, with zero added diagnostics or errors.
- [x] #2 Keep TypeScript and SWC output unchanged for the import edits; keep formatting and JSDoc prerequisites separate.
- [x] #3 Pass formatting, explicit-any, diff-only dedupe and typecheck; record scoped React Doctor and compare the focused Vitest results against baseline.

<!-- AC:END -->

## Verification

- Default lint: 211 to 145 warnings. Full-tree ESLint, excluding generated `next-env.d.ts`: 239 to 160. Neither scope has React Hooks warnings.
- TypeScript and SWC output match the baseline for the import edits. The prerequisite commit normalizes 17 touched files with Prettier and supplies 13 missing JSDoc descriptions for Lefthook, without changing logic.
- Vitest covers 68 suites (direct test changes, graph dependents and source readers): 557 passed and the same 25 pre-existing failures before and after. See TASK-9.
- React Doctor scanned 58 changed files against `origin/main`, including the prior local-only lint merge, and reported no issues in the changed scope.
