# Changelog

Milestone chính của dự án, mới nhất ở trên. Thêm một mục khi có commit lớn; thay đổi nhỏ xem `git log`.

## 2026-12-30 · Khởi tạo repo

- Chia repo thành `context/`, `design/`, `apps/`, `docs/`, `planning/`, `scripts/`, `source/`. Mỗi folder có `CLAUDE.md` riêng; `CLAUDE.md` gốc giữ rule chung và bản đồ folder.
- Component chia bốn tầng: `_EL_` Element, `_MC_` Main Component, `_SF_` Snowflake, `_TP_` Template.
- Tạo sẵn khung thư mục của app trong `apps/` (app iOS viết bằng React Native (Expo) + TypeScript).
- Design dựng trên Builder Studio thay cho Subframe; app iOS viết bằng React Native. Xem `docs/adr/0001-design-builder-studio-app-react-native.md`.
