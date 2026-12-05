---
id: TASK-14
title: Fix unsupported ARIA on locked baseline headings
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - accessibility
  - lint
dependencies:
  - TASK-13
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Remove `aria-invalid` from the locked baseline group and subgroup headings.
Keep `h2` and `h3`, their accessible names and error descriptions, and the
validation semantics of the editable input. No visual or interaction changes.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Remove exactly two `jsx-a11y/role-supports-aria-props` warnings. Default lint: 113 to 111; full ESLint: 127 to 125. No new diagnostics.
- [x] #2 Verify both locked heading levels, names, and descriptions, and confirm the editable input still exposes its invalid state.
- [x] #3 Pass the repository quality gates and four focused Vitest suites (38 tests before and after).

<!-- AC:END -->

Deferred unused imports and other warning groups remain under #140.
