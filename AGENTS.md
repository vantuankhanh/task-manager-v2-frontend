# AGENTS.md – Task Manager v2 frontend (task-management-v2/front-end)

Cập nhật lần cuối: 2026-12-22 (vá `semver`, audit 0 lỗ hổng, lint và build đạt). Trước đó: 2026-12-14 (M17 của VTK IAM đã lên production, commit `eea1cd3`; chủ dự án thử trên trình duyệt đạt; các ghi chú "chưa triển khai" cũ hơn trong dòng này là lịch sử). Trước đó cùng ngày (vá `pnpm audit`, D101 (a) của VTK IAM: React Router 7, Vite 8.4, audit 0 lỗ hổng, lint và build đạt; đã commit và push). Trước đó cùng ngày (M17 bước 4 của VTK IAM: hộp thông báo dữ liệu và hộp bản mới, `version.json`, bắt lỗi nạp chunk, thông báo `/privacy` phiên bản `2026-12-14`; lint và build đạt; đã commit 2026-12-14, chưa push). Trước đó: 2026-11-23 (D49 (c) của VTK IAM: thông báo `/privacy` thêm mục nhật ký máy chủ (dữ liệu được lưu và thời gian lưu, tối đa 14 ngày), `privacyNoticeVersion` vẫn `2026-11-22` vì thông báo chưa triển khai; đã làm trong working tree, chưa commit. Trước đó: ADR-020 của VTK IAM: trang công khai `/privacy` tiếng Việt và tiếng Anh, phiên bản `2026-11-22`, liên kết ở chân trang, menu bên trái và trang đăng nhập, nút "Read the notice" khi `access_denied`; đã commit trên `main` local `d2bd8bb` đến `dcabb47`, chưa push).

## 1. Quy tắc

- Quy tắc chung của chủ dự án (Van Tuan Khanh) gồm các điểm sau: trả lời bằng tiếng Việt; mã, comment, lệnh và commit bằng tiếng Anh; không dùng em dash, dùng en dash "–"; tên biến đầy đủ, không viết tắt (trừ `id`, `url`, `http`, `json`, `db`, `ui`, `api`); comment là câu đầy đủ, nói vì sao và dẫn yêu cầu (ví dụ `FR-AUTHZ-10`, `ADR-020`).
- Git: chỉ commit, merge, push khi được yêu cầu trong lượt đó; "commit" là tạo nhánh từ `main`, commit bằng skill `git-commit`, fast-forward vào `main`, xóa nhánh local, không push. Conventional Commits, tiêu đề tối đa 72 ký tự, không có dòng co-author. Giữ nguyên thay đổi chưa commit của chủ dự án.
- Không log token, mã, cookie hay header `Authorization`; không bao giờ kết nối máy chủ production. `package.json`: không thêm trường `packageManager`.
- Không chạy `pnpm dev` (`.env` có thể trỏ tới backend ở xa). Chạy local bằng `pnpm dev:iam` (`vite --mode iam-dev`, cổng 5175, đọc `.env.iam-dev`; backend local ở cổng 4000, xem `../back-end/docs/IAM-MIGRATION.md`).
- React + Vite + TypeScript + Tailwind v4: theo cấu trúc sẵn có (`src/components/pages/<tính năng>/`, `src/services`, `src/libs`), dùng tiện ích của theme trước giá trị tùy ý.
- Nội dung `/privacy` ở `src/components/pages/privacy/privacy-notice-content.ts` phải đúng với mã của backend; sửa nội dung thì tăng `privacyNoticeVersion` (`src/libs/privacy/privacy-notice.ts`), triển khai, rồi đổi phiên bản ở console IAM.

## 2. Tổng quan

Giao diện Task Manager v2 (`https://taskmanager.vantuankhanh.com`): nhân viên, công việc, tin nhắn. Đăng nhập qua backend và VTK IAM. Repo chưa có bộ test riêng. Tài liệu: `README.md`; phần backend ở `../back-end/docs/IAM-MIGRATION.md`.

Lệnh: `pnpm lint`, `pnpm build` (gồm `tsc --b`).

## 3. Tiến độ

- Xong: đăng nhập chỉ qua VTK IAM (2026-10-16).
- Xong, chưa commit (2026-11-23): D49 (c) của VTK IAM: `/privacy` nêu nhật ký máy chủ ở mục dữ liệu được lưu và mục thời gian lưu (tối đa 14 ngày); khớp với backend sau thay đổi `requestLogger`. Giữ phiên bản `2026-11-22` cho tới khi triển khai.
- Xong, chưa push (2026-11-23): ADR-020 của VTK IAM, phần ứng dụng: trang `/privacy`, liên kết ở chân trang, menu và trang đăng nhập, "Read the notice" cho `access_denied`.
- Sau khi triển khai: chủ dự án đặt URL và phiên bản `2026-11-22` cho `taskmanager-v2` ở console IAM.
- Xong (2026-12-14, đã commit, lên production 2026-12-14): M17 bước 4 của VTK IAM (ADR-021): `src/components/layouts/update-notices.tsx` và `chunk-error-boundary.tsx`; trang `/privacy` nêu `sessionStorage` và việc hỏi trong ứng dụng. Chỉ đổi phiên bản `2026-12-14` ở console IAM sau khi backend và frontend đã lên production.
- Xong (2026-12-14, đã commit và push, lên production 2026-12-14): vá `pnpm audit` (D101 (a) của VTK IAM, bảng TODO 20.6), từ 86 xuống 0. `react-router-dom` 7 vì bản 6 không có bản vá; `BrowserRouter` đặt `useTransitions={false}` để chữ Loading vẫn hiện khi chuyển trang. `pnpm-workspace.yaml` ép `minimatch` 11 cho tới khi `typescript-eslint` tự dùng bản đã vá.
- Xong (2026-12-22): vá `semver` 7.8.6 (GHSA-rfgr-cjwv-66j6, qua `typescript-eslint`, chỉ dùng khi phát triển), chỉ đổi lockfile (D106 (a) của VTK IAM, bảng TODO 17.110). Audit 0, lint và build đạt; không cần triển khai riêng.
