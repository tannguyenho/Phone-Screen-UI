# scripts/

Script và tool chạy chung cho cả dự án. Script nào có test thì chạy test đó sau khi sửa.

| Script | Làm gì | Cách chạy |
|---|---|---|
| `figma/check.mjs` | Kiểm tra cấu trúc component trên file Figma: tên, property, variant, auto layout, chiều dùng giữa các tầng, lề, fill và hug, mô tả, flow | `node scripts/figma/check.mjs` (cần `FIGMA_TOKEN`), hoặc `--snippet` để lấy đoạn mã chạy ngay trong Figma |
| `figma/rules.mjs` | Các rule mà `check.mjs` dùng. Thêm, đổi rule thì sửa ở đây | `node --test "scripts/figma/*.test.mjs"` |
| `figma/resize-snippet.js` | Thử mọi màn dọc ở bề rộng khác 402, báo lớp tràn mép hoặc không co theo | Dán vào Console của Figma, đổi `WIDTH` ở đầu file |
| `figma/icon.mjs` | Tìm icon trong bộ Solar và thêm từng icon vào trang 🍀 ICON của file Figma | `node scripts/figma/icon.mjs find <từ khoá tiếng Anh>`, rồi `add <tên Solar>=<tên trong file> --group <nhóm>` |
| `figma/rest.mjs` | Đổi dữ liệu Figma REST API sang dạng `rules.mjs` đọc được | Không chạy trực tiếp |

- Script chỉ phục vụ code của app (build, test, đồng bộ component) thì khai trong `apps/`, không đặt ở đây.
- Mỗi script mở đầu bằng một comment ghi: script làm gì, cách chạy, tham số.
