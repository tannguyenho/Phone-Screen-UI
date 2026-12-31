# 06 Thể thao

Tab Thể thao, trang trận và sự kiện, giải đấu, lịch thi đấu, highlight.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(sports)/sports`, `(tabs)/(home,tv,movies,sports,shorts)/event/[id]`, `competition/[id]`, `schedule`, `highlights`
- `src/features/sports/*`
- `src/api/events.ts` (thêm dữ liệu và hàm, giữ hàm đang có), `src/types/sports.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/G-the-thao.md`: F-055, F-056, F-057, F-058. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/G-the-thao.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 06 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-7). Flow dùng các màn này: [nhóm G](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-12). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Thể thao": trang chính `41907:10231`, `41913:27748`; trang trận `41911:23755`, `42296:10598`; lịch `41910:17679`, `41937:26219`; giải đấu `41911:22875`, `42296:22936`; highlight `41914:38217`; iPad `41992:6945`.
- Ảnh có sẵn: `.checks/figma/sport-home.png`, `sport-detail.png`, `sport-lich.png`. Mốc chất lượng: `.checks/mau/the-thao.png`.

## Màn

- `/sports` (tab): `TPTabRoot`, hàng `MCChipRow` môn hoặc giải theo F-055. Mở đầu bằng `MCFeatureRail` sự kiện nổi bật; dải Đang trực tiếp, Sắp diễn ra (thẻ trận), Highlight mới, Xem lại, Kênh thể thao (ô logo), Giải đấu (ô logo). Có nút Lịch thi đấu.
- Thẻ trận `SFMatchCard`: bên trái là giờ và ngày xếp dọc, bên phải là hai đội xếp chồng, mỗi đội một dòng logo, tên, tỷ số; dưới cùng là tên giải nhạt và nút chuông nhắc. Đội chưa có logo thì vòng tròn `bg-layer-3` có hai chữ cái đầu. Khối nền `bg-layer-2` bo 12.
- `/event/[id]`: `TPStage`. Hình trên cùng theo trạng thái: sắp diễn ra có đếm ngược và nút Đặt nhắc; đang diễn ra thì tự phát nếu đủ quyền; vừa kết thúc; có xem lại, highlight; hoãn, huỷ, đổi giờ. Dưới hình: hai đội và tỷ số lớn, giải, sân, giờ đủ theo `startsAt`, kênh phát; tỷ số bị ẩn theo F-056 với nút "Hiện tỷ số". Rồi highlight của trận, tối đa ba trận khác. Nút chính theo `accessButtons`. Thêm sự kiện mẫu để có đủ mọi trạng thái, đặt id dễ nhớ: `evt_sap`, `evt_live`, `evt_het`, `evt_hoan`, `evt_huy`, `evt_doi-gio`, giữ các id đang có.
- `/schedule`: hàng ngày cuộn ngang (hôm nay ở giữa), chip giải, danh sách nhóm theo giải, mỗi nhóm một khối. Ngày trống có câu báo và ngày gần nhất có trận.
- `/competition/[id]`: tên và logo giải, tab Lịch, Kết quả, Highlight, Bảng xếp hạng nếu SRS có.
- `/highlights`: phát highlight ở trên, danh sách highlight khác của trận ở dưới, nút Xem trang trận, đếm ngược 5 giây sang cái kế (FR-058-05, FR-058-06). Highlight có id riêng `hlt_…`; `start` với `kind: 'film'`.
- Hồ sơ trẻ em không có tab này; mở thẳng đường dẫn thì theo F-016.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/sports` → thẻ đang trực tiếp → `/event/[id]` → tự phát khi `--as vip`.
2. `--as free` trận cần gói: nút chính Xem thử hoặc Mua gói; bấm Mua gói → `/packages`.
3. Trận sắp diễn ra → Đặt nhắc → thông báo ngắn → nút thành Đã nhắc; quay lại `/sports` thẻ đó cũng đã nhắc.
4. `/schedule` → đổi ngày, đổi giải → bấm trận → trang trận → quay lại đúng ngày.
5. `/highlights` → hết highlight → đếm ngược → sang cái kế → Huỷ.
6. Trận đã kết thúc → tỷ số ẩn → Hiện tỷ số.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-055 Trang thể thao

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 055-1 | Trang Thể thao | Đang tải, có trận đang diễn ra, không có trận đang diễn ra, đang lọc theo giải, giải không có nội dung, chưa có nội dung nào, một dải hỏng, cả trang hỏng, mất mạng | Đạt | Đạt (đã sửa: mất mạng rồi chọn một giải thì hiện nhầm nội dung của Tất cả) |
| 055-2 | Thẻ trận | Đang diễn ra, sắp diễn ra chưa đặt nhắc, sắp diễn ra đã đặt nhắc, miễn phí, cần gói | Đạt (thẻ không có nhãn miễn phí hay cần gói, theo quyết định của chủ dự án) | Đạt |
| 055-3 | Danh sách đầy đủ của một dải | Đang tải, có nội dung, đang tải thêm, không tải được | Đạt | Đạt |
| 055-4 | Trình phát tin tức | Đang phát, đếm ngược sang tin kế, không đếm ngược, hết tin cuối | Đạt | Đạt |
| 055-iPad | Bản iPad | Trên iPad, mỗi dải hiện nhiều thẻ hơn theo bề rộng; cầm ngang thì trận đang diễn ra và trận sắp diễn ra nằm cạnh nhau. | Đạt | Đạt |

### F-056 Xem trực tiếp sự kiện

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 056-1 | Trang sự kiện, sắp diễn ra | Đang tải, còn trên 24 giờ, còn dưới 24 giờ, có trailer, đã đặt nhắc, đã có gói, chưa có gói, đã đổi giờ, hết đếm ngược mà chưa có hình | Đạt | Đạt (đã sửa: đường dẫn trận ở hồ sơ trẻ em dùng câu ER-016-01) |
| 056-2 | Trang sự kiện, đang diễn ra | Đang phát trực tiếp, đang tua lại và che tỷ số, khách, còn phút xem thử, cần mua gói, mất tín hiệu | Đạt | Đạt (đã sửa: rời trang làm dừng kênh đang thu nhỏ) |
| 056-3 | Trang sự kiện, sau trận | Vừa kết thúc, không có bản xem lại, có bản xem lại, chỉ có highlight, đang che tỷ số, đã hiện tỷ số | Đạt | Đạt |
| 056-4 | Trang sự kiện, hoãn hoặc huỷ | Hoãn chưa có giờ mới, huỷ, có lý do, không có lý do | Đạt | Đạt |
| 056-5 | Trang sự kiện, lỗi | Không tải được, không còn sự kiện | Đạt | Đạt |
| 056-6 | Thông báo iOS | Đổi giờ, hoãn, huỷ | Chưa: chưa có thông báo đẩy của iOS, bản web không gửi được | Chưa: cần thông báo đẩy trên iPhone |
| 056-iPad | Bản iPad | Trên iPad cầm ngang, trình phát và thông tin nằm bên trái, highlight và các trận khác nằm bên phải. Cầm dọc thì xếp như iPhone. | Đạt | Đạt |

### F-057 Lịch thi đấu và thông tin trận

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 057-1 | Lịch thi đấu | Đang tải, hôm nay có trận đang diễn ra, ngày khác, đang lọc một giải, ngày không có trận, giải không có trận, không tải được, mất mạng, tỷ số cập nhật chậm | Đạt | Đạt |
| 057-2 | Dòng trận | Sắp diễn ra, trực tiếp, đã kết thúc, đã hoãn, đã huỷ, chưa có giờ, miễn phí, cần gói, không phát trên MyTV, đã đặt nhắc | Đạt (thẻ không có nhãn miễn phí hay cần gói, theo quyết định của chủ dự án) | Đạt |
| 057-3 | Thông tin trận trên trang sự kiện | Đủ mục, thiếu sân, chưa có diễn biến, trận MyTV không phát | Đạt | Đạt |
| 057-iPad | Bản iPad | Trên iPad cầm ngang, dải ngày và danh sách giải nằm bên trái, các trận nằm bên phải. | Đạt | Đạt |

### F-058 Highlight và chương trình thể thao

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 058-1 | Thẻ highlight | Trong 24 giờ sau trận, sau 24 giờ, có nhãn AI cắt, miễn phí, cần gói | Đạt (thẻ không có nhãn miễn phí hay cần gói, theo quyết định của chủ dự án) | Đạt (đã sửa: tên highlight bị cắt mất "phần 1", "phần 2" ở chữ lớn) |
| 058-2 | Trang xem highlight | Đang phát, đếm ngược sang cái kế, không đếm ngược, hết highlight, highlight cần gói, highlight bị khoá theo độ tuổi, danh sách không tải được | Đạt | Đạt (đã sửa: rời trang làm dừng kênh đang thu nhỏ; đường dẫn ở hồ sơ trẻ em dùng câu ER-016-01) |
| 058-3 | Trang chương trình | Đang tải, chưa xem số nào, đang xem dở một số, vừa xem xong một số, chưa có số nào, không tải được | Đạt | Đạt (đã sửa: rời trang làm dừng kênh đang thu nhỏ) |
| 058-iPad | Bản iPad | Trên iPad cầm ngang, danh sách highlight nằm bên phải trình phát. | Đạt | Đạt |
