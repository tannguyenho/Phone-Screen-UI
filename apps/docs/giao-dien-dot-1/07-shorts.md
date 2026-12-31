# 07 Shorts

Luồng video ngắn, phim ngắn nhiều tập, lối sang phim gốc.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(shorts)/shorts`, `(tabs)/(home,tv,movies,sports,shorts)/short-series/index`, `short-series/[id]`
- `src/features/shorts/*`
- `src/api/shorts.ts`, `src/types/shorts.ts`, `src/stores/shorts.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/H-shorts.md`: F-059, F-060, F-061. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/H-shorts.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 07 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-8). Flow dùng các màn này: [nhóm H](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-13). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Shorts": luồng `40038:6338`, `40038:6525`; phim ngắn nhiều tập `40101:2014`, `40100:1588`, `40100:1804`.
- Ảnh có sẵn: `.checks/figma/shorts-1.png`, `shorts-2.png`.

## Màn

- `/shorts` (tab): không dùng `TPTabRoot`. Mỗi video chiếm trọn màn, vuốt dọc từng trang (`FlatList` `pagingEnabled`), ảnh đứng thay video, cắt phủ kín. Trên cùng chỉ có nút Tìm kiếm ở góc phải (FR-018) và hai mục Dành cho bạn, Phim ngắn nếu SRS có. Cột nút kính bên phải: Thích kèm số, Lưu, Chia sẻ, Âm thanh; mỗi nút có chữ nhỏ dưới. Góc trái dưới, trên thanh tab: tên, một tới hai dòng mô tả có "Xem thêm", và nút "Xem phim" dẫn sang phim gốc (F-061). Vạch tiến độ mảnh ngay trên thanh tab. Chữ đọc được nhờ `ELScrim`.
- Chạm để dừng, phát; tự dừng khi rời tab. Video bị khoá tuổi không tự phát mà hiện nút Nhập mã (`passAge`). Đồng hồ phát của Shorts nằm trong `stores/shorts.ts`, không dùng `usePlayback`.
- iPad: video ở giữa theo tỉ lệ 9:16, hai bên là nền tối, nút ở cạnh video.
- `/short-series`: danh sách phim ngắn nhiều tập, lưới poster, dải Xem tiếp.
- `/short-series/[id]`: xem từng tập toàn màn dọc, vuốt sang tập kế, tên phim và "Tập 3/40", nút Danh sách tập mở `ELGlassSheet` lưới số tập, tập cần gói thì Màn quyền xem (`MCAccessPanel`), xem thử theo FR-103-12, trang phim ngắn khi mở từ thẻ.
- Dữ liệu mẫu: ít nhất 8 video và 4 phim ngắn, ảnh lấy từ `poster/*`.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/shorts` → vuốt ba video → bấm Xem phim → trang phim → quay lại đúng video đó.
2. Thích, Lưu, Chia sẻ đổi trạng thái ngay; `--as guest` thì được mời đăng nhập khi SRS yêu cầu.
3. Nút Tìm kiếm → `/search`.
4. `/short-series` → một phim → Danh sách tập → chọn tập → phát đúng tập.
5. `--as free` tập cần gói → Màn quyền xem → Mua gói.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-059 Luồng video ngắn

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 059-1 | Luồng Shorts trên iPhone | Đang tải, đang phát có tiếng, đang phát tắt tiếng, đang dừng, đang kéo thanh thời gian, mô tả mở rộng, đã thích, đã lưu, hướng dẫn lần đầu, có nút phim gốc, không có nút phim gốc | Đạt | Đạt (đã sửa: hướng dẫn lần đầu hiện cả ở video mở từ nơi khác) |
| 059-2 | Luồng Shorts khi có chuyện | Không tải được danh sách, một video hỏng, mạng yếu, mất mạng, video đã bị gỡ, video bị khoá theo độ tuổi, hết video, chuyên mục trống | Đạt | Đạt |
| 059-3 | Luồng Shorts trên iPad | Dọc, ngang, chia đôi màn hình | Chưa: chia đôi màn hình chưa chụp được, `check-ui` không có cỡ này (dọc và ngang đã xem) | Chưa: `check-ui` không có cỡ chia đôi màn hình; dọc và ngang đạt |

### F-060 Phim ngắn nhiều tập

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 060-1 | Video phim ngắn trong luồng Shorts | Đang phát, xem tiếp tập đang dở, tập cần gói với khách, tập cần gói với người chưa có gói, đang xem thử, hết phút xem thử của cả bộ, hỏi còn xem không, hết phim, tập sau chưa phát hành | Đạt | Đạt (đã sửa: mở bằng đường dẫn, bấm Xem thử xong video vẫn dừng) |
| 060-2 | Danh sách tập | Đang tải, dưới 31 tập, từ 31 tập, có tập cần gói, có tập chưa phát hành, không tải được | Đạt | Lỗi: khi lỗi, bấm Thử lại không thấy đang tải trong 5 giây đầu (`useLoad` dùng chung); các trạng thái đạt |
| 060-3 | Màn phim ngắn mở từ nơi khác | Đang tải, đang phát, hết tập khi tự phát tắt, tập không phát được, phim đã bị gỡ | Đạt | Đạt |
| 060-iPad | Bản iPad | Trên iPad, Danh sách tập nằm ở bên phải hình, không che hình. | Đạt | Đạt |

### F-061 Từ Shorts sang phim gốc

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 061-1 | Nút phim gốc trên video | Tên ngắn, tên dài, tên dài ở cỡ chữ Trợ năng, tên trận, tên chương trình, không có nút | Đạt | Đạt (đã sửa: tên dài làm icon của nút co nhỏ thành chấm) |
| 061-2 | Trang chi tiết mở từ Shorts | Có nút quay lại Shorts, đang tải, không tải được | Đạt | Đạt |
| 061-iPad | Bản iPad | Trên iPad, nút phim gốc nằm cùng phía với tên và mô tả của video. | Đạt | Đạt |
