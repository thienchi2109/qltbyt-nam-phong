---
id: TASK-3
title: Dọn lỗi lint toàn repo và khôi phục kiểm tra trên PR
status: To Do
assignee: []
created_date: "2026-12-05 02:45"
labels:
  - lint
  - ci
  - tech-debt
dependencies: []
references:
  - https://github.com/thienchi2109/qltbyt-nam-phong/issues/140
  - .github/workflows/lint-baseline.yml
type: task
ordinal: 30
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Đưa lint mặc định của CI về 0 lỗi trước, sau đó xử lý phần còn lại của repo và khôi phục kiểm tra lint bắt buộc trên PR. Tách thay đổi mã nguồn, cấu hình lint và dọn cảnh báo để dễ review. Không chuyển CommonJS sang ESM hoặc đổi linter chỉ để dọn lỗi.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [ ] #1 PR đầu tiên chỉ xử lý 31 lỗi ESLint trong phạm vi mặc định: sửa JSX và test, thay 8 chỗ `any` bằng kiểu cụ thể. `npm run lint` thoát mã `0`, typecheck và các test liên quan đều qua.
- [ ] #2 Xử lý 67 lỗi ESLint ngoài `src/`. Xác nhận CommonJS là chủ ý trước khi áp dụng ngoại lệ `no-require-imports` đúng nhóm file; không tắt rule toàn repo. Sửa hai lỗi đặt tên biến `module` trong test script và lỗi `any` của Supabase Function. Lint JS/TS toàn repo đạt 0 lỗi, không tính file sinh tự động.
- [ ] #3 Xử lý 59 lỗi docstring Ruff trong `tests/` của dịch vụ Python. Nếu nhóm thống nhất miễn docstring cho test, chỉ miễn `D100` và `D103` theo đường dẫn `tests/`; giữ nguyên rule cho mã production. `ruff check` đạt.
- [ ] #4 Sau khi CI đạt 0 lỗi, khôi phục kiểm tra bắt buộc trên PR theo số lỗi; chưa chặn chỉ vì cảnh báo. Dọn cảnh báo theo đợt, ưu tiên 36 cảnh báo dependency của React Hooks trước khi xử lý nhóm 354 cảnh báo biến không dùng.

<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->

Baseline ngày 05/12/2026 tại commit `e5501f78`, kiểm tra không dùng `--fix`:

- ESLint mặc định của CI: 31 lỗi, 368 cảnh báo trên 188 file có phát hiện.
- ESLint toàn cây JS/TS: 98 lỗi, 396 cảnh báo trên 223 file có phát hiện; đã loại `next-env.d.ts` do Next.js sinh ra. 64 lỗi `no-require-imports` gồm 63 trong `scripts/` và 1 trong `tailwind.config.ts`.
- Ruff: 10 lỗi `D100` và 49 lỗi `D103`, tất cả trong `tests/` của `services/device-quota-suggestion-service`.
- `go vet ./...`: cả 3 module đều đạt; không cần thay đổi Go.

<!-- SECTION:NOTES:END -->
