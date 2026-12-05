---
id: TASK-12
title: Triage repair request date picker regression tests
status: To Do
assignee: []
created_date: "2026-12-05"
labels:
  - testing
  - repair-requests
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/923
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/cfd32b91
type: bug
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Two tests in `RepairRequestsCreateSheet.date-picker.regression.test.tsx` fail on
the clean `cfd32b91` baseline. Inside the create sheet, the target day has
`pointer-events: none` in the standalone selection test and cannot be found in
the create-and-submit test. The outside-sheet selection test passes.

The separate shell test for the calendar trigger's accessible name and
non-submit behavior is already tracked by #923.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [ ] #1 Reproduce both failures in isolation and distinguish a test harness issue from a user-facing date selection bug.
- [ ] #2 Verify an enabled date can be selected and submitted from the real sheet without weakening pointer or submission assertions.

<!-- AC:END -->
