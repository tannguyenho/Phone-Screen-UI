# 01 Trang chủ

Trang gốc của app: đầu trang, thanh danh mục, banner, các dải, Top 10, sự kiện trực tiếp, thanh tab.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- `src/app/(tabs)/(home)/index.tsx`, `src/features/home/*`
- `src/api/home.ts` (nhóm 02 thêm hàm cho trang chuyên mục)
- `src/components/MCAppHeader.tsx`, `MCTabBar.tsx`, `MCRail.tsx`, `MCRankCard.tsx`, `MCEventCard.tsx`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/C-trang-chu-kham-pha.md`: F-018, F-019, F-020, F-021, F-022, F-023, F-024. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/C-trang-chu-kham-pha.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

file Figma "Trang chủ": Đề xuất `40741:1507`, Phim bộ `40744:4437`, Danh mục `40744:10750`, bản chốt `40741:7012`. Trang mẫu của design system: file Figma "Design system", node `576:3332`.

## Màn

- `/`: đầu trang và thanh danh mục nằm trên banner, cuộn thì có nền mờ phía sau. Banner tan vào nền. Các dải theo thứ tự FR-022. Một dải Top 10 Phim bộ có ngày cập nhật; Top 10 Phim lẻ nằm ở tab Phim truyện. Dải sự kiện có nút nhắc.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/` → bấm banner → trang phim → quay lại → `/` đúng vị trí cuộn.
2. `/` → Xem tất cả của một dải → trang dải → quay lại.
3. `/` → từng nút ở đầu trang.
4. Khách bấm lưu ở banner → lời mời đăng nhập.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-018 Thanh điều hướng đáy

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 018-1 | Thanh đáy | Từng tab đang mở, hồ sơ trẻ em; iPhone dọc | | |
| 018-2 | Thanh trên iPad | Cầm dọc, cầm ngang, chia đôi rộng, chia đôi hẹp | | |
| 018-3 | Đầu trang | Khách, hồ sơ thường, hồ sơ trẻ em, có số thông báo chưa đọc, nằm trên ảnh sáng, nằm trên ảnh tối | | |
| 018-4 | Trang gốc của tab | Đang tải, đang tải lại, lỗi hệ thống, mất mạng chưa có dữ liệu | | |

### F-019 Banner đầu trang

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 019-1 | Banner | Đang tải, phim miễn phí, phim cần gói, đang xem dở, kênh trực tiếp, sự kiện sắp diễn ra, đã lưu, chỉ có một nội dung, ảnh không tải được | | |
| 019-2 | Banner trên iPad | Cầm dọc, cầm ngang, chia đôi màn hình | | |

### F-020 Thanh danh mục phụ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 020-1 | Thanh danh mục phụ | Ở đầu trang, khi đã cuộn, mục đang chọn ở giữa và ở cuối, hồ sơ trẻ em | | |
| 020-2 | Nội dung của mục | Đang tải, có nội dung, trống, lỗi | | |
| 020-3 | Bảng danh mục | Đủ bốn nhóm, danh sách dài phải cuộn; iPad hiện thành khung cạnh nút | | |

### F-021 Xem tiếp

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 021-1 | Dải Xem tiếp | Đang tải, một nội dung, nhiều nội dung, có phim bộ, có phim ngắn nhiều tập, có nội dung cần gói | | |
| 021-2 | Thẻ Xem tiếp | Mới sang tập kế, đang xem dở, menu ba chấm đang mở | | |
| 021-3 | Lưới Xem tất cả | Có nội dung, bỏ hết thì về trang chủ | | |

### F-022 Dải nội dung đề xuất

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 022-1 | Trang chủ | Đang tải, khách, hồ sơ mới, hồ sơ đang xem dở, hồ sơ trẻ em, mất mạng có dữ liệu, mất mạng chưa có dữ liệu, lỗi cả trang, trống | | |
| 022-2 | Thẻ nội dung | Miễn phí, cần gói, có hai nhãn, đang xem dở, tên dài hai dòng, poster không tải được, đang tải; tên dài ở cỡ chữ lớn nhất của phần Trợ năng | | |
| 022-3 | Dải | Đang tải, ít thẻ, đủ 20 thẻ, không tải được | | |
| 022-4 | Lưới Xem tất cả | Đang tải, có nội dung, đang tải thêm, tải thêm bị lỗi | | |
| 022-iPad | Bản iPad | Trên iPad, dải hiện nhiều thẻ hơn và lưới có nhiều cột hơn theo bề rộng cửa sổ, cỡ thẻ không phóng to theo màn hình. | | |

### F-023 Top 10

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 023-1 | Dải Top 10 | Đang tải, đủ mười phim, ít hơn mười phim, không tải được | | |
| 023-2 | Thẻ Top 10 | Hạng một chữ số, hạng 10, phim cần gói, có hai nhãn phụ | | |
| 023-3 | Lưới Xem tất cả | Có số thứ hạng; iPhone, iPad | | |

### F-024 Sự kiện trực tiếp trên trang chủ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 024-1 | Dải Sự kiện trực tiếp | Đang tải, chỉ có đang diễn ra, chỉ có sắp diễn ra, có cả hai, không tải được | | |
| 024-2 | Thẻ sự kiện | Trực tiếp, sắp diễn ra chưa nhắc, đã đặt nhắc, cần gói | | |
