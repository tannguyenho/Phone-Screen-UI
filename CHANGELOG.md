# Changelog

Milestone chính của dự án, mới nhất ở trên. Thêm một mục khi có commit lớn; thay đổi nhỏ xem `git log`.

## 2026-12-31 · Component Figma co giãn được

- Lề hai bên màn iPhone đổi thành 20, gắn biến `lề/trang`. Khối trong màn chuyển từ kích thước cố định sang fill hoặc hug, thử được ở bề rộng 375 và 440.
- Bổ sung trạng thái và property bật tắt còn thiếu cho Element và Main Component; nơi dùng không còn ẩn lớp bằng tay.
- `scripts/figma/` có thêm rule về lề, fill và hug, lớp phủ trống, nút làm mờ tay, và script thử co giãn. Checklist kiểm component: `design/.rules/COMPONENT-CHECKLIST.md`.
- Icon Solar có trang riêng 🍀 ICON trên Figma. `scripts/figma/icon.mjs` tìm và thêm từng icon khi cần.

## 2026-12-30 · Giao diện đợt 1

- Nền chung của app trong `apps/`: component kính `ELGlass*` (iPhone dùng kính của iOS 26, bản web dùng Liquid Glass UI), cỡ chữ theo bộ của Apple, chỉ có chế độ tối.
- Dựng xong và kiểm lại cả 11 nhóm màn trên bản web, chạy bằng dữ liệu mẫu. Chưa thử trên iPhone, iPad thật; các dòng còn lỗi hoặc chưa kiểm được ghi trong từng file ở `apps/docs/giao-dien-dot-1/`.
- Bỏ F-084 khỏi tài liệu, đợt 1 còn 82 tính năng.
- Đưa 209 màn iPhone của 11 nhóm lên file Figma Update Phone IOS, có màn mở app. Màn dựng từ component Liquid Glass chia tầng `_EL_`, `_MC_`, `_SF_`, `_TP_`, `_SC_`, component nào cũng có mô tả. Flow chia theo nhóm A tới K của PRD và SRS, chỉ dùng `_SC_`; trang Navigation nối tài liệu với flow. Icon dùng bộ Solar. Link từng nhóm nằm ở cột Figma trong `apps/docs/giao-dien-dot-1/TASKS.md`.
- Thêm `scripts/figma/`: kiểm tra tự động cấu trúc component trên file Figma. File hiện qua hết các rule.
- Nhóm Gói cước trên Figma vẽ theo luồng mua gói MyTV đang dùng, khác với app và SRS. Xem `apps/docs/giao-dien-dot-1/08-goi-cuoc.md`.

## 2026-12-30 · Khởi tạo repo

- Chia repo thành `context/`, `design/`, `apps/`, `docs/`, `planning/`, `scripts/`, `source/`. Mỗi folder có `CLAUDE.md` riêng; `CLAUDE.md` gốc giữ rule chung và bản đồ folder.
- Component chia bốn tầng: `_EL_` Element, `_MC_` Main Component, `_SF_` Snowflake, `_TP_` Template.
- Tạo sẵn khung thư mục của app trong `apps/` (app iOS viết bằng React Native (Expo) + TypeScript).
- Design dựng trên Builder Studio thay cho Subframe; app iOS viết bằng React Native. Xem `docs/adr/0001-design-builder-studio-app-react-native.md`.
