---
id: TASK-6
title: Restore Knip regression checks
status: To Do
assignee: []
created_date: "2026-12-05"
labels:
  - testing
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/457
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/474
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/6318f542
type: bug
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Both failures reproduced on the `6318f542` baseline before the assertion-file
lint cleanup and were unchanged after it:

- `react-doctor-p4-knip-files-config.source.test.ts` expects the missing `react-doctor.config.json`.
- `react-doctor-p4-knip-types.source.test.ts` reports 135 unused exported type findings outside its intentional-public-type list.

Reproduce from the repository root:

```bash
node scripts/npm-run.js run test:run -- --maxWorkers 2 \
  src/__tests__/react-doctor-p4-knip-files-config.source.test.ts \
  src/__tests__/react-doctor-p4-knip-types.source.test.ts
```

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [ ] #1 Align the config assertion with the supported React Doctor configuration and retain intentional compile-time checks.
- [ ] #2 Triage the exported-type findings and document confirmed exceptions without suppressing actionable findings.
- [ ] #3 Both suites pass without skipping assertions.

<!-- AC:END -->
