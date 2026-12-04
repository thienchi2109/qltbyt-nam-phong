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
references:
  - docs/plans/2026-12-04-cvmems-cloudflare-workers-cutover.md
type: task
ordinal: 20
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->

Chuyển ứng dụng Next.js CVMEMS từ Vercel sang Cloudflare Workers để phân phối tài nguyên tĩnh qua CDN Cloudflare. Giữ `www.cvmems.vn` là hostname chính và `cvmems.vn` chuyển hướng về `www`. Phương án thử trước là OpenNext trên Workers Paid với Next.js hiện tại. Phạm vi là triển khai web, cấu hình môi trường và domain.

<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria

<!-- AC:BEGIN -->

- [ ] #1 Tạo Worker staging cô lập và pipeline GitHub → Cloudflare Workers. Chứng minh OpenNext build thành công, `/sw.js` có trong artifact và các luồng đăng nhập, chuyển tenant, RPC, PWA/Web Push, AI streaming, ZBS và xuất XLSX nhiệt độ đạt trên staging với dữ liệu thử.
- [ ] #2 Đối soát tất cả 83 bản ghi Vercel của 67 tên, gồm 10 tên tích hợp, theo nguồn, scope và đích build/runtime. Cấp lại Secret/Sensitive từ vault hoặc nhà cung cấp. Kiểm staging/preview dùng tài nguyên test và server secret không lọt vào bundle/log. Ghi bằng chứng đã lọc và giữ khóa phiên, HMAC và khóa tích hợp tương thích khi rollback.
- [ ] #3 Xác minh tài nguyên có hash và cache policy dự kiến, gồm `/sw.js` và `/manifest.json` revalidate. HTML theo phiên, auth/RPC và response chứa dữ liệu tenant có `Cache-Control: private` hoặc `no-store` theo hợp đồng hiện hành. FAIL nếu thiếu chỉ thị tương ứng hoặc response riêng tư bị cache dùng chung. Tenant A làm nóng cache, tenant B và khách ẩn danh gọi cùng URL để kiểm nội dung HTML/RSC/API/RPC, kể cả sau khi đổi tenant trong tab/PWA cũ. Đối chiếu cache rule hiệu lực trên production trước cutover.
- [ ] #4 Diễn tập A → B → A với tab/PWA và DNS/TLS trên hostname thử. Chứng minh phục hồi HTTPS về đúng deployment Vercel trong RTO khi queue Workers còn pending, xử lý job song song với đổi DNS. Xác minh trực tiếp TLS và đúng deployment Vercel đã ghim cho `www`. Chốt snapshot, RTO, ngưỡng 5xx và người có quyền từng thao tác thuận/nghịch trước cutover.
- [ ] #5 Chuyển `www.cvmems.vn` vào Workers Custom Domain trong cửa sổ được duyệt và xác minh DNS/TLS cùng smoke production. Duyệt apex riêng. Với mail đang dùng, xác nhận đích SMTP DNS-only độc lập và thử gửi/nhận trước lẫn sau khi chuyển redirect `307` của `cvmems.vn`. Redirect giữ phương thức, path và query. Giữ apex ở Vercel cho tới khi có bằng chứng mail hoặc xác nhận của người quản lý về MX đã ngừng dùng.
- [ ] #6 Với cleanup, xác nhận scheduler cũ đã tắt và hết lượt đang chạy trước khi bật scheduler mới ở cả chiều chuyển và rollback. Chứng minh kỳ đầu có đúng một lần chạy thành công theo `0 3 * * 0` UTC. Xác nhận lần ZBS thực chạy theo lịch từ VM qua `www`.
- [ ] #7 Freeze `main`, ghim bản Vercel, drain job production và tắt auto-deploy Vercel trước khi mở workflow Workers production. Sau cutover, push `main` đã duyệt tự deploy đúng SHA qua gates. Preview dùng quyền và tài nguyên riêng. Workflow deploy code không đổi domain hoặc cron.

<!-- AC:END -->

## Definition of Done

<!-- DOD:BEGIN -->

- [ ] #1 Ghi commit, Worker version, kết quả quality gates, bằng chứng kiểm cache và kết quả smoke vào task.
- [ ] #2 Hoàn thành cửa sổ quan sát đã thống nhất và ghi quyết định kết thúc hoặc kéo dài thời gian giữ Vercel để rollback.

<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->

Thực hiện theo các điểm dừng C0–C4 trong [plan sau review Devin](../../docs/plans/2026-12-04-cvmems-cloudflare-workers-cutover.md). Mỗi checkpoint có phạm vi, điều kiện PASS/FAIL, quyền cần cấp và người thao tác. C3 chỉ áp dụng cho `www`, lịch cleanup và bàn giao auto-deploy. C4 duyệt riêng cho apex và mail.

<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->

Khảo sát ngày 04/12/2026 tại commit `7772446da7c6`. Project Vercel `qltbyt-namphong` có 65 tên ở Production, 27 ở Preview và 25 ở Development. Vercel API trả 0 biến dùng chung liên kết project, 0 môi trường custom và 0 override theo nhánh. DNS authoritative đã ở Cloudflare. `www` hiện trỏ về Vercel. MX của apex trỏ tới `mail.cvmems.vn`, còn hostname mail là CNAME về apex. Đây là điều kiện cần xử lý trước khi chuyển apex. Cutover production thực hiện sau khi được duyệt riêng.

<!-- SECTION:NOTES:END -->
