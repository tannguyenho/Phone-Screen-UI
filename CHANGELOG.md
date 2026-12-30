# Changelog

Milestone chính của dự án, mới nhất ở trên. Thêm một mục khi có commit lớn; thay đổi nhỏ xem `git log`.

## 2026-12-30 · Giao diện đợt 1 (đang dựng)

- Nền chung của app trong `apps/`: component kính `ELGlass*` (iPhone dùng kính của iOS 26, bản web dùng Liquid Glass UI), cỡ chữ theo bộ của Apple, chỉ có chế độ tối.
- Trang chủ đã dựng xong. Truyền hình, Phim, Trình phát, Thể thao, Đăng nhập đang dựng dở; các nhóm còn lại chưa dựng. Trạng thái từng nhóm ở `apps/docs/giao-dien-dot-1/TASKS.md`.
- Bỏ F-084 khỏi tài liệu, đợt 1 còn 82 tính năng.

## 2026-12-30 · Khởi tạo repo

- Chia repo thành `context/`, `design/`, `apps/`, `docs/`, `planning/`, `scripts/`, `source/`. Mỗi folder có `CLAUDE.md` riêng; `CLAUDE.md` gốc giữ rule chung và bản đồ folder.
- Component chia bốn tầng: `_EL_` Element, `_MC_` Main Component, `_SF_` Snowflake, `_TP_` Template.
- Tạo sẵn khung thư mục của app trong `apps/` (app iOS viết bằng React Native (Expo) + TypeScript).
- Design dựng trên Builder Studio thay cho Subframe; app iOS viết bằng React Native. Xem `docs/adr/0001-design-builder-studio-app-react-native.md`.
