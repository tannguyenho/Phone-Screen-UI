# Giao diện đợt 1: danh sách task

Dựng toàn bộ màn của app theo `docs/srs/` với component Liquid Glass. Mỗi nhóm màn là một task, có file riêng ghi phạm vi, tài liệu phải đọc, Figma, mô tả màn, luồng nối và checklist.

- [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md): quyết định đã chốt, component dùng chung, luật, cách chạy và kiểm.
- [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md): bảng kiểm áp dụng cho mọi nhóm.

| Task | Nhóm màn | Tính năng | Dựng | Kiểm độc lập | Figma |
|---|---|---|---|---|---|
| [01](01-trang-chu.md) | Trang chủ | F-018 tới F-024 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-2) |
| [02](02-kham-pha.md) | Khám phá | F-020 tới F-022, F-025 tới F-029 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-3) |
| [03](03-truyen-hinh.md) | Truyền hình | F-030 tới F-034, F-036, F-037, F-106, F-107 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-4) |
| [04](04-phim.md) | Phim | F-038 tới F-043, F-081, F-082, F-108, F-109 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-5) |
| [05](05-trinh-phat.md) | Trình phát | F-035, F-044 tới F-053, F-073, F-083, F-098, F-099, F-101 tới F-103, F-110 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-6) |
| [06](06-the-thao.md) | Thể thao | F-055 tới F-058 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-7) |
| [07](07-shorts.md) | Shorts | F-059 tới F-061 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-8) |
| [08](08-goi-cuoc.md) | Gói cước | F-066 tới F-069, F-072 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-9) |
| [09](09-tai-khoan.md) | Tài khoản, cài đặt, hỗ trợ | F-006 tới F-010, F-012, F-076, F-077 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-10) |
| [10](10-ho-so.md) | Hồ sơ và mã khoá | F-013 tới F-017 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-11) |
| [11](11-dang-nhap.md) | Đăng nhập | F-001 tới F-005, F-007, F-011, F-074 | Xong | Đã kiểm | [Mở](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-12) |

Màn trên Figma nằm trong file [Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-13): mỗi nhóm một trang, xếp theo luồng, cỡ iPhone, bản tối. Component chia trang theo tầng: [`_EL_`](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-13), [`_MC_`](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=34-16665), [`_TP_`](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=34-16666); `_SF_` có trang riêng cho từng nhóm, tên `→ SF 01` tới `→ SF 11`. Màn dùng instance của các component đó.

## Thứ tự

1. Nền chung và Trang chủ.
2. Đợt một, làm cùng lúc: 03, 04, 05, 06, 11.
3. Đợt hai, làm cùng lúc: 02, 07, 08, 09, 10.
4. Kiểm độc lập từng nhóm, sửa, kiểm lại.
5. Chạy các luồng xuyên nhóm: khách tới lúc xem được phim, mua gói từ trang phim, hồ sơ trẻ em, khoá theo độ tuổi, mất mạng.
