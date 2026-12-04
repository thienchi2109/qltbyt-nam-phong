---
id: TASK-1
title: Chuyển CVMEMS từ Vercel sang Cloudflare Workers để tận dụng CDN
status: To Do
assignee: []
created_date: "2026-12-04 12:30"
labels:
  - infra
  - deployment
  - cloudflare
dependencies: []
type: task
ordinal: 20
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Chuyển ứng dụng Next.js CVMEMS từ Vercel sang Cloudflare Workers để phân phối tài nguyên tĩnh qua CDN Cloudflare và đo hiệu quả tại Việt Nam. Giữ `www.cvmems.vn` là hostname chính và `cvmems.vn` chuyển hướng về `www`. Phương án thử trước là OpenNext trên Workers Paid với Next.js hiện tại. Phạm vi là triển khai web, cấu hình môi trường và domain.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [ ] #1 Tạo Worker staging cô lập và pipeline GitHub → Cloudflare Workers. Chứng minh OpenNext build thành công, `/sw.js` có trong artifact và các luồng đăng nhập, chuyển tenant, RPC, PWA/Web Push, AI streaming, ZBS và xuất XLSX nhiệt độ đạt trên staging với dữ liệu thử.
- [ ] #2 Đối soát và chuyển toàn bộ 67 tên biến từ 83 bản ghi Vercel đã kiểm kê, gồm 10 biến tích hợp. Xác nhận lại phạm vi Production, Preview và Development lúc thực hiện. Ghi đích build/runtime, nguồn cấp và bằng chứng kiểm tra cho từng biến. Cấp lại Secret/Sensitive từ vault hoặc nhà cung cấp và giữ khả năng rollback với các khóa phiên, HMAC và khóa tích hợp. Bằng chứng chỉ chứa metadata.
- [ ] #3 Đo CDN trước và sau từ Việt Nam với cùng nhóm URL. Xác minh tài nguyên JS/CSS/font có hash được phục vụ từ cache edge sau khi làm nóng. `/sw.js` và `/manifest.json` revalidate. HTML theo phiên, auth/RPC và dữ liệu theo tenant được phục vụ với `private` hoặc `no-store` theo hợp đồng hiện hành. Chứng minh cách ly cache bằng hai tài khoản thử khác scope. Ghi cache hit và TTFB p50/p95 cho các luồng đại diện.
- [ ] #4 Diễn tập rollback A → B → A trên staging với tab và PWA đang mở. Lưu cấu hình DNS/TLS cũ, deployment Vercel để khôi phục và người phụ trách từng bước. Chốt ngưỡng rollback theo baseline trước cutover.
- [ ] #5 Chuyển `www.cvmems.vn` vào Workers Custom Domain trong cửa sổ được duyệt. Xác minh DNS, TLS, đăng nhập và smoke production. Xác nhận đích mail độc lập rồi chuyển redirect `307` của `cvmems.vn` sang Cloudflare, giữ nguyên phương thức, path và query. Kiểm tra record mail và luồng gửi/nhận nếu mail đang hoạt động.
- [ ] #6 Xác nhận một scheduler duy nhất cho auth audit cleanup theo lịch `0 3 * * 0` UTC, gồm bằng chứng lần chạy đầu và đường trả lịch về Vercel. Kiểm tra scheduler VM của ZBS gọi thành công URL hiện hành sau cutover.
- [ ] #7 Sau cutover, xác minh push `main` lên GitHub tự build và deploy đúng commit lên Worker production khi các kiểm tra bắt buộc PASS. PR hoặc nhánh khác dùng môi trường Preview cô lập. Tắt auto-deploy Vercel và giữ deployment Vercel đã xác minh trong cửa sổ rollback.

<!-- AC:END -->

## Definition of Done

<!-- DOD:BEGIN -->

- [ ] #1 Ghi commit, Worker version, kết quả quality gates, số đo CDN và bằng chứng smoke vào task.
- [ ] #2 Hoàn thành cửa sổ quan sát đã thống nhất và ghi quyết định kết thúc hoặc kéo dài thời gian giữ Vercel để rollback.

<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->

1. Chốt baseline Vercel, môi trường, cấu hình DNS/TLS và chủ sở hữu mail.
2. Dựng staging, kiểm tương thích Worker, cache và quy trình rollback. Đo lại export XLSX ở giới hạn hỗ trợ của ứng dụng.
3. Trình bằng chứng staging để duyệt cutover. Chuyển `www` trước, chuyển redirect apex sau khi đã xác nhận đường mail và bàn giao lịch cleanup.

<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->

Khảo sát ngày 04/12/2026 tại commit `7772446da7c6`. Project Vercel `qltbyt-namphong` có 65 tên ở Production, 27 ở Preview và 25 ở Development. Vercel API trả 0 biến dùng chung liên kết project, 0 môi trường custom và 0 override theo nhánh. DNS authoritative đã ở Cloudflare. `www` hiện trỏ về Vercel. MX của apex trỏ tới `mail.cvmems.vn`, còn hostname mail là CNAME về apex. Đây là điều kiện cần xử lý trước khi chuyển apex. Cutover production thực hiện sau khi được duyệt riêng.

<!-- SECTION:NOTES:END -->
