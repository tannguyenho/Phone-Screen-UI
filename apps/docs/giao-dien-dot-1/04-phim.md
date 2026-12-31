# 04 Phim

Trang phim, danh sách tập, nội dung liên quan, bộ sưu tập, diễn viên và đạo diễn, Danh sách của tôi, Tải xuống.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(home,tv,movies,sports,shorts)/title/[id]`, `person/[name]`, `my-list`, `downloads`
- `src/features/title/*`, `src/features/library/*`
- `src/components/MCEpisodeList.tsx` (khung đã có sẵn prop; nhóm 05 dùng lại trong trình phát nên giữ nguyên prop)
- `src/api/titles.ts`, `src/api/downloads.ts`, `src/types/title.ts`, `src/stores/downloads.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/E-phim-tai-xuong.md`: F-038, F-039, F-040, F-041, F-042, F-043, F-081, F-082, F-108, F-109. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/E-phim-tai-xuong.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 04 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-5). Flow dùng các màn này: [nhóm E](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-10). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Phim": trang phim `42219:35804`, `42219:36376`, bảng mô tả `42219:36624`, kết quả theo diễn viên `42219:36065`, không còn nội dung `42219:36160`; các tập `38450:2718`, `38450:2752`; Tương tự `38450:2532`; Shorts của phim `38450:3132`; mô tả dài `38450:4103`; xem thử `38524:7072`.
- Ảnh có sẵn: `.checks/figma/movie-detail.png`.

## Màn

- `/title/[id]`: `TPStage`. Hình ở trên cùng, chưa phát, nút Phát ở giữa, nút quay lại ở góc trái, `MCPlayOptions` ở góc phải. Phát tại chỗ qua `usePlayGate().play`; hình đứng yên khi cuộn.
  Dưới hình theo thứ tự: tên phim `title2`; một dòng nhạt "2016 · Hàn Quốc · Tình cảm, Hành động · 12/16 tập" cùng biểu tượng Full HD, 4K và nhãn âm thanh dạng chữ; nút chính cả bề ngang theo `accessButtons` (có nút phụ thì xếp ngay dưới), khi đang xem dở có vạch phần đã xem và "Còn 20 phút", dòng gói xem được; hàng năm thao tác icon kèm chữ nhỏ chia đều (Lưu, Thích, Không thích, Tải xuống, Chia sẻ); mô tả ba dòng với "Xem thêm" mở `ELGlassSheet`; đạo diễn, diễn viên là các nút mở `/person/[name]`.
  Rồi `MCChipRow` các phần đúng thứ tự: Các tập, Bộ sưu tập, Trailer và Best cut, Tương tự, Shorts; phần trống thì ẩn. Mỗi lần hiện một phần.
- Không có tag độ tuổi, không có chữ "Cần gói" ở trang này; độ tuổi chỉ có trên hình khi đang phát.
- Phim lẻ, phim bộ, phim sắp phát hành ("Phát hành ngày 02/01." và nút Xem trailer) theo SRS; thêm phim sắp phát hành mẫu vào `api/titles.ts` với id `ttl_sap-chieu`, lấy ảnh từ poster có sẵn.
- iPad cầm ngang: cột trái là hình và thông tin, cột phải (`side`) là các phần.
- `MCEpisodeList`: chip khoảng tập khi có trên 20 tập, mỗi dòng có ảnh ngang nhỏ, "Tập 5", thời lượng, vạch phần đã xem, tập đang phát có chữ "Đang phát", nút tải xuống bên phải; tập chưa đủ gói thì bấm vào hiện Màn quyền xem, không gắn tag. Trên trình phát (`onMedia`) dùng màu `object-onmedia*`.
- `/person/[name]`: `TPPage` tên người, vai trò, số nội dung, lưới phim.
- `/my-list`: lưới thẻ, sắp xếp, chế độ Chọn để xoá nhiều cái, Hoàn tác, trống, khách. Hàng `ELGlassTabs` nếu SRS chia loại.
- `/downloads`: danh sách bản tải nhóm theo phim, đủ trạng thái: chờ, đang tải có phần trăm, tạm dừng, đã tải còn 48 giờ, sắp hết hạn, hết hạn, lỗi, hết chỗ trống; dung lượng đã dùng và còn trống là một thanh ở đầu trang; chế độ Sửa để xoá; mở được khi mất mạng. Dữ liệu mẫu có đủ mỗi trạng thái một cái. Bấm Tải xuống ở trang phim thì hỏi mức chất lượng bằng `ELGlassSheet`, tiến độ chạy giả bằng đồng hồ trong `stores/downloads.ts`.
- Thích, không thích (F-041): bấm là đổi ngay, khách thì được mời đăng nhập bằng TB-011-03.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/` → bấm Hậu duệ mặt trời → trang phim → nút chính → phát tại chỗ, hình đứng yên khi cuộn → Toàn màn hình → thoát → vẫn phát đúng giây.
2. Trang phim bộ → Các tập → bấm Tập 3 → hình đổi sang Tập 3, dòng Tập 3 ghi Đang phát.
3. Trang phim → diễn viên → `/person/[name]` → phim khác → quay lại hai lần về đúng chỗ.
4. `--as free` với phim cần gói: Xem thử 15 phút → phát; Mua gói → `/packages`.
5. Bấm Lưu → `/my-list` có phim đó → bỏ → Hoàn tác.
6. Bấm Tải xuống → chọn mức → `/downloads` thấy đang tải → xong thì thành đã tải → bấm để xem.
7. `--net offline`: `/downloads` vẫn mở và phát được bản đã tải.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-038 Trang chi tiết

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 038-1 | Trang phim, phim bộ | Đang tải, chưa xem, đang xem dở, đã xem hết các tập đang có, đang phát và đã cuộn xuống, không còn trên MyTV, lỗi, mất mạng | Đạt | Đạt (đã sửa: rời trang làm dừng kênh đang thu nhỏ; mất mạng giữa chừng làm mất thông tin phim đang hiện) |
| 038-2 | Trang phim, phim lẻ | Chưa xem, đang xem dở, đang phát | Đạt | Đạt |
| 038-3 | Trang phim, phim sắp phát hành | Có trailer, không có trailer, chưa có ngày | Đạt | Đạt |
| 038-4 | Nút chính | Mọi trường hợp ở F-072 | Đạt | Đạt |
| 038-5 | Bảng mô tả đầy đủ | Khi chưa phát, khi đang phát | Đạt | Đạt |
| 038-iPad | Bản iPad | Trên iPad vẽ thêm bản cầm dọc và bản cầm ngang hai cột. Chỗ đặt banner quảng cáo theo F-073. | Đạt | Đạt |

### F-039 Danh sách tập

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 039-1 | Tab Các tập | Đang tải, dưới 30 tập, có hàng khoảng, trên 100 tập có ô Tới tập, lỗi, mất mạng | Đạt | Đạt (đã sửa: khoảng tập đã mở vẫn xem được khi mất mạng) |
| 039-2 | Một tập | Chưa xem, xem dở, đã xem, đang phát, cần gói, chưa phát hành, tóm tắt thu gọn, tóm tắt mở hết, không có tên và tóm tắt | Đạt | Đạt |
| 039-iPad | Bản iPad | Trên iPad cầm ngang, danh sách nằm ở cột phải của trang phim và cuộn riêng. | Đạt | Đạt |

### F-040 Nội dung liên quan

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 040-1 | Tab Trailer và Best cut | Đang tải, có nội dung, có đoạn đang phát, lỗi, mất mạng | Đạt | Đạt |
| 040-2 | Tab Tương tự | Đang tải, có nội dung, lỗi, mất mạng | Đạt | Đạt |
| 040-3 | Tab Shorts | Đang tải, có nội dung, lỗi, mất mạng | Đạt | Đạt |
| 040-4 | Đầu trang phim | Đang phát trailer, vừa hết trailer | Đạt | Đạt |

### F-041 Thích, không thích

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 041-1 | Hai nút Thích, Không thích | Chưa chọn, đã thích, đã không thích, số 0, số rút gọn, không lấy được số | Đạt | Đạt |

### F-042 Danh sách của tôi

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 042-1 | Nút lưu | Chưa lưu, đã lưu | Đạt | Đạt |
| 042-2 | Danh sách của tôi | Đang tải, trống, có bộ lọc, không có bộ lọc, đang chọn nhiều mục, có mục không còn, có phim sắp phát hành, lỗi, mất mạng | Đạt | Đạt |
| 042-3 | Dải Danh sách của tôi trên trang chủ | Có mục, ẩn khi trống | Đạt | Đạt |
| 042-iPad | Bản iPad | Trên iPad, số cột của lưới tăng theo bề rộng. | Đạt | Đạt |

### F-043 Tải xuống xem offline

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 043-1 | Nút tải ở trang phim và ở từng tập | Chưa tải, đang chờ, đang tải có phần trăm, đã tạm dừng, đã tải, sắp hết hạn, đã hết hạn, chưa tải được | Đạt | Đạt |
| 043-2 | Bảng Tải xuống | Phim lẻ, phim bộ có phần chọn tập, đang tính dung lượng, không đủ chỗ | Đạt | Đạt (đã sửa: nút Chọn cả khoảng tràn mép ở chữ lớn) |
| 043-3 | Trang Tải xuống | Trống khi có mạng, trống khi không có mạng, có hàng chờ, chỉ có bản đã tải, nhiều tập của một phim, đang chọn để xoá, cần đăng nhập lại | Đạt | Đạt |
| 043-4 | Một bản tải trong trang Tải xuống | Đang chờ, đang chờ mạng, đang chờ Wi-Fi, đang tải, đã tạm dừng, hết chỗ, lỗi, đã tải, xem dở, sắp hết hạn, đã hết hạn | Đạt | Đạt |
| 043-5 | Khi bấm bản đã hết hạn | Có mạng, không có mạng, gói hết hạn, không còn được phép tải | Đạt | Đạt |
| 043-6 | Màn báo mất mạng | Có bản tải, không có bản tải | Đạt | Đạt |
| 043-iPad | Bản iPad | Mã lỗi trong bảng lỗi là ví dụ, app hiện mã hệ thống trả về. Trên iPad, bảng Tải xuống hiện trong một khung ở giữa; trang Tải xuống dùng nhiều cột khi đủ rộng. | Đạt | Đạt |

### F-081 Nhãn Thuyết minh AI, Đa ngôn ngữ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 081-1 | Poster | Không có nhãn, một nhãn, hai nhãn, có cả ba nhưng chỉ hiện hai | Đạt | Đạt |
| 081-2 | Trang phim | Không có nhãn, một nhãn, đủ các nhãn xuống hai dòng, cỡ chữ lớn nhất của iOS | Đạt | Đạt |

### F-082 Biểu tượng Full HD và 4K

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 082-1 | Biểu tượng chất lượng | Full HD, 4K; trên poster và trong trang phim; cỡ chữ thường và cỡ chữ lớn nhất | Đạt | Đạt |
| 082-2 | Trang phim | Có câu báo gói không có mức cao nhất | Đạt | Đạt |

### F-108 Bộ sưu tập

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 108-1 | Tab Bộ sưu tập | Đang tải, một bộ, nhiều bộ, có phim chưa phát hành, lỗi, mất mạng | Đạt | Đạt |
| 108-2 | Thẻ phim trong bộ | Đang mở, chưa xem, xem dở, đã xem | Đạt | Đạt |
| 108-iPad | Bản iPad | Trên iPad cầm ngang, tab nằm ở cột phải của trang phim. | Đạt | Đạt |

### F-109 Tìm theo diễn viên, đạo diễn

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 109-1 | Phần thông tin trong trang phim | Một đạo diễn, nhiều diễn viên, trên 5 diễn viên, không có tên nào | Đạt | Đạt |
| 109-2 | Trang kết quả mở từ một tên | Theo F-025, ô tìm có sẵn tên | Chưa: `/person/[name]` là trang riêng theo file task, không phải trang tìm có sẵn tên theo F-025; tải lỗi, mất mạng, có kết quả đều đã thấy | Chưa: có kết quả, đang tải, lỗi, mất mạng đều chạy, nhưng là trang riêng theo file task, khác F-025 (ô tìm có sẵn tên); chờ chốt |
