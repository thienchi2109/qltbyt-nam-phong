---
id: TASK-4
title: Khôi phục 20 test lỗi sẵn của toolbar thiết bị và KPI luân chuyển
status: Done
assignee: []
created_date: "2026-12-05"
labels:
  - testing
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - https://github.com/thienchi2109/qltbyt-nam-phong/commit/2a12a6ea
type: bug
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Trong TASK-3, đã tái hiện 20 ca lỗi trên baseline `2a12a6ea` trước batch dọn cảnh báo React Hooks cuối. Xử lý riêng test harness và selector; không đổi hành vi production chỉ để test qua.

- `equipment-toolbar.filters.test.tsx`: 15 ca lỗi; `equipment-toolbar.heroui-top-controls.test.tsx`: 4 ca lỗi. Cả hai thiếu React Query `QueryClientProvider` khi `EquipmentToolbar` gọi `useEquipmentStatusCatalog`, dẫn tới `No QueryClient set, use QueryClientProvider to set one`.
- `TransfersKpi.test.tsx`: 1 ca lỗi (`renders page title above KpiStatusBar and card content`) vì test tìm dòng mô tả cũ “Theo dõi và xử lý yêu cầu luân chuyển theo từng loại hình.”

Tái hiện từ repo root:

```bash
node scripts/npm-run.js run test:run -- --maxWorkers 2 \
  equipment-toolbar.filters.test equipment-toolbar.heroui-top-controls.test TransfersKpi.test
```

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [x] #1 Cả 19 ca toolbar qua với test harness cung cấp `QueryClient` cô lập và dữ liệu danh mục trạng thái được kiểm soát; giữ nguyên các assertion về bộ lọc và thao tác toolbar.
- [x] #2 Ca KPI dùng selector khớp giao diện hiện tại và vẫn xác nhận tiêu đề trang đứng trước dải KPI và nội dung thẻ; không khôi phục dòng mô tả cũ chỉ để test qua.
- [x] #3 Cả ba suite qua đủ 34 ca; `equipment-status-catalog-display.test.tsx` cũng qua. Không bỏ qua ca test, giảm độ bao phủ, hoặc thay đổi UI/RPC.

<!-- AC:END -->

## Verification

Tái hiện đủ 20 ca lỗi trên `63a70e2a`. Sau khi sửa, cả 38 ca qua:
19 ca toolbar, 15 ca KPI và 4 ca hiển thị danh mục trạng thái.
