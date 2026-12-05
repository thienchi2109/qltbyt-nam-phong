---
id: TASK-13
title: Remove identical calendar widget branches
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - lint
  - tech-debt
dependencies:
  - TASK-11
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/0c46efd2
type: task
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Replace four `compact` conditionals with their identical result in the calendar
day dialog, event card, and summary stats. Keep the class strings and all
responsive differences. Apply the baseline formatting and exported JSDoc
required by Lefthook in the same commit: the dedupe gate blocks a prep-only
commit that leaves the duplicate branches in place.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Remove exactly four `sonarjs/no-all-duplicated-branches` warnings: default lint 117 to 113, full ESLint 131 to 127, with no new diagnostics.
- [x] #2 Check that formatting and JSDoc leave normalized JS/JSX unchanged and that the only code changes replace identical branches.
- [x] #3 Run the repository quality gates and compare the selected tests with the baseline: four files, 14 passing tests before and after.

<!-- AC:END -->

The two ARIA warnings on locked headings are outside this batch and remain
under #140.
