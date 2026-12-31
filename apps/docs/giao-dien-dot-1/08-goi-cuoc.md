# 08 Gói cước

Xem và so sánh gói, mua qua Apple, quản lý gói, lịch sử giao dịch, huỷ gia hạn, khôi phục.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(home,tv,movies,sports,shorts)/packages/index`, `packages/[id]`, `packages/compare`, `packages/checkout`, `packages/success`, `packages/restore`, `subscription/index`, `subscription/history`, `subscription/cancel`
- `src/features/packages/*`
- `src/api/plans.ts`, `src/types/plans.ts`, `src/stores/purchase.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/J-goi-cuoc.md`: F-066, F-067, F-068, F-069, F-072. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/J-goi-cuoc.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 08 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-9). Flow dùng các màn này: [nhóm J](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-15). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Trang 08 vẽ theo luồng mua gói MyTV đang dùng: năm chu kỳ, nhiều phương thức thanh toán, không có màn so sánh gói. App trong `apps/` và `docs/srs/J-goi-cuoc.md` vẫn theo bản chỉ mua qua Apple. Hai bản chờ chủ dự án chọn; khi dựng code thì theo SRS.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- Mua gói, file Figma "Mua gói": danh sách gói `40500:3391`, `40506:381`; chi tiết gói `40500:2684`, VIP `40791:5530`; so sánh `40501:32156`; bảng thanh toán của Apple `42452:485`; mua xong `42452:875`; bản iOS `42338:17703`.
- Quản lý gói, file Figma "Tài khoản": `36038:4359`, `36038:4513`; lịch sử `36038:4618`, trống `36038:4695`; lý do huỷ `36343:788`; hướng dẫn huỷ `37996:15871`.
- Ảnh có sẵn: `.checks/figma/pkg-page.png`, `acc-pkg.png`.

## Màn

- Id gói phải khớp phần đang có: `plan_vip_max` "Gói VIP Max", `plan_vip` "Gói VIP", `plan_basic` "Gói Cơ bản". Kỳ hạn `DAY_7`, `MONTH_1`.
- `/packages`: `TPPage` tên "Các gói", có `ELAmbient`. `ELGlassTabs` chọn 7 ngày hoặc 1 tháng. Mỗi gói một thẻ lớn xếp dọc, cùng thứ tự dòng: tên gói `title2`, giá `title1` kèm kỳ hạn, một dòng tóm tắt, rồi các dòng quyền lợi có icon check; điều gói không có thì nói thẳng bằng dấu trừ và chữ nhạt. Chỉ gói được đề nghị có nút cam, gói khác nút kính. Gói đang dùng ghi "Đang dùng" và nút Quản lý gói; gói cao hơn Nâng cấp gói; gói thấp hơn Chuyển gói. Vào từ một nội dung (`for`) thì gói xem được nội dung đó đứng đầu và có dòng nêu tên nội dung. Cuối trang có So sánh các gói, Khôi phục giao dịch, Điều khoản sử dụng, Chính sách bảo mật. Mất mạng thì không hiện giá.
- `/packages/compare`: bảng ba cột, tên gói đứng yên khi cuộn; trên iPhone SE vẫn đọc được, cuộn ngang được.
- `/packages/[id]`: màn mua một gói: tên, chọn kỳ hạn (hai ô chọn), quyền lợi đầy đủ, điều khoản tự gia hạn đúng câu SRS, nút cam ghi giá ở `footer`.
- `/packages/checkout`: mô phỏng bảng thanh toán của Apple bằng `ELGlassSheet` trên màn mua: tên gói, giá, tài khoản Apple, nút xác nhận; ghi rõ đây là bước của Apple. Các kết quả: đang xử lý, thành công, chờ duyệt, huỷ, lỗi, thanh toán xong mà MyTV chưa nhận. Chọn kết quả bằng `?result=ok|pending|cancel|error|late`.
- `/packages/success`: mua xong: gói, ngày hết hạn, nút cam "Xem ngay" về đúng nội dung `for` hoặc Trang chủ. `useSession.setPlan` để mọi trang đổi ngay (FR-072-14).
- `/packages/restore`: khôi phục: đang tìm, tìm thấy, không có, thuộc tài khoản khác.
- `/subscription`: gói đang dùng, ngày gia hạn, trạng thái (đang dùng, đã huỷ gia hạn, sắp hết hạn, hết hạn, lỗi thu tiền), nút Nâng cấp, Lịch sử giao dịch, Huỷ gia hạn.
- `/subscription/history`: danh sách theo tháng, trống.
- `/subscription/cancel`: theo F-069: gói mua qua Apple thì huỷ ở Cài đặt của Apple, app hướng dẫn từng bước và mở trang quản lý của Apple; lý do huỷ nếu SRS có.
- Khách bấm mua thì mời đăng nhập bằng TB-011-06. Hồ sơ trẻ em không vào được các màn này.
- F-072 là luật nút và câu chữ, đã có trong `lib/access.ts`; phần còn thiếu so với bảng trạng thái thì ghi vào báo cáo.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `--as free` `/packages` → 1 tháng → Mua gói VIP → bảng của Apple → xác nhận → mua xong → Xem ngay → Trang chủ; nút trên banner không còn là Xem thử.
2. `/title/ttl_khanh-khanh-nhat-thuong` → Mua gói → `/packages?for=…` nêu tên phim → mua → Xem ngay → về phim.
3. `--as vip` `/packages` → gói đang dùng → Quản lý gói → `/subscription` → Lịch sử → quay lại → Huỷ gia hạn.
4. `/packages` → So sánh → chọn gói → màn mua.
5. `--as guest` bấm mua → lời mời đăng nhập nêu tên gói.
6. `/packages/checkout?result=error` và các kết quả khác → đúng câu SRS và lối đi tiếp.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-066 Xem và so sánh gói

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 066-1 | Các gói | Đang tải, khách, chưa có gói, đang có gói, đang dùng gói cao nhất, mở từ một nội dung, gói có quảng cáo, gói không quảng cáo kèm câu về quảng cáo của đài, chưa có giá, mất mạng, không tải được | Đạt | Đạt (đã sửa: chọn 7 ngày thì màn mua giữ 7 ngày; ẩn tab chu kỳ khi mất mạng hoặc chưa có giá) |
| 066-2 | Chi tiết gói | Đủ thông tin, danh sách kênh, đang tìm kênh, kênh có ở gói khác, không gói nào có, danh sách kênh không tải được | Đạt | Đạt |
| 066-3 | So sánh | Đang chọn (1, 2, 3 gói), bảng 2 gói, bảng 3 gói | Đạt | Đạt (đã sửa: hiện cả giá tháng đầu và giá sau đó) |
| 066-iPad | Bản iPad | Trên iPad, các thẻ gói xếp nhiều cột. Chữ lớn của iOS thì bảng so sánh xếp thành từng gói, không cắt chữ. | Đạt | Đạt |

### F-067 Mua gói qua Apple

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 067-1 | Xác nhận mua | 7 ngày, 1 tháng, chỉ có một chu kỳ, mua mới, nâng gói, hạ gói, đổi chu kỳ, mở từ một nội dung, gói không có nội dung đó, đang có gói ngoài Apple, Tài khoản Apple giữ gói của tài khoản khác, Tài khoản Apple còn gói của tài khoản MyTV đã xoá, đang chờ Apple, lỗi, mất mạng | Đạt | Đạt (đã sửa: người có gói ngoài Apple không còn thấy giá tháng đầu) |
| 067-2 | Kết quả | Thành công, chờ duyệt, đã trả tiền đang ghi nhận, ghi nhận quá 10 phút | Đạt | Đạt (đã sửa: đóng màn mua về đúng trang đã bấm; mua gói không có nội dung thì báo rõ, không mở trình phát; cầm ngang chữ không bị nút che) |
| 067-3 | Khôi phục giao dịch | Đang kiểm, được, không có gói, không kiểm được | Đạt | Đạt |
| 067-iPad | Bản iPad | Trên iPad, màn Xác nhận mua nằm trong một khung ở giữa. Mở từ trình phát ngang thì hiện ngay ở chiều ngang. | Đạt | Đạt |

### F-068 Quản lý gói và lịch sử giao dịch

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 068-1 | Trang Tài khoản, mục Quản lý gói | Chưa có gói, đang dùng, sắp hết hạn, đang chờ thanh toán | Chưa: trang Tài khoản thuộc nhóm 09, nhóm 08 chưa kiểm | Đạt (đã sửa: ghi Gia hạn ngày, Dùng tới ngày thay cho Hết hạn ngày; thêm dải báo chờ thanh toán) |
| 068-2 | Quản lý gói | Đang tải, đang dùng, đã tắt gia hạn, đang chờ thanh toán, hết hạn, đã hoàn tiền, chưa có gói, chờ duyệt, đang ghi nhận, sắp đổi gói, gói mua ngoài Apple, nhiều gói, mất mạng, không tải được | Đạt | Đạt |
| 068-3 | Lịch sử giao dịch | Chưa có, nhiều giao dịch, đang tải thêm, không tải được | Đạt | Đạt (đã sửa: giao dịch mẫu khớp kỳ của gói) |
| 068-4 | Chi tiết giao dịch | Năm trạng thái ở FR-068-11, có và không có đủ thông tin | Đạt | Đạt |
| 068-iPad | Bản iPad | Trên iPad cầm ngang, gói ở một bên, lịch sử giao dịch ở bên kia. | Đạt | Đạt |

### F-069 Huỷ gia hạn

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 069-1 | Quản lý gói | Có nút Huỷ hoặc đổi gói, đang cập nhật sau khi đóng phần của Apple, đã tắt gia hạn, chưa cập nhật được | Đạt | Đạt |
| 069-2 | Cách huỷ gói này | Mua qua website, mua qua cửa hàng ứng dụng khác, theo hợp đồng | Đạt | Đạt |
| 069-iPad | Bản iPad | Phần Gói đăng ký là giao diện của Apple, không phải vẽ. | Chưa: bản web chỉ có bảng mô phỏng, phần thật của Apple cần StoreKit | Chưa: cần StoreKit trên máy thật |

### F-072 Nội dung cần gói

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 072-1 | Trang nội dung, nút chính | Đang kiểm quyền xem, Xem ngay, Xem tiếp, Xem ngay Tập 1, Xem tiếp Tập 5, Đăng nhập để xem, Xem thử 15 phút, Xem thử còn 8 phút, Mua gói VIP, Nâng cấp gói (còn và hết phút xem thử), Cần gói để xem, gói hết hạn mà còn bản tải, hồ sơ trẻ em, không kiểm được | Chưa: thuộc trang của nhóm khác, nhóm 08 chưa kiểm | Chưa: trang của nhóm khác, mới thấy vài nút khi chạy luồng mua |
| 072-2 | Trang sự kiện chưa diễn ra | Mua gói VIP (chưa có gói, khách), Nâng cấp gói, đã có gói, sự kiện miễn phí | Chưa: thuộc trang của nhóm khác, nhóm 08 chưa kiểm | Chưa: trang của nhóm khác |
| 072-3 | Màn quyền xem trên trình phát | Còn phút xem thử, hết phút, gói thiếu nội dung, gói không dùng được trên máy này; dọc và ngang | Chưa: thuộc trang của nhóm khác, nhóm 08 chưa kiểm | Chưa: trình phát của nhóm khác |
| 072-4 | Thẻ nội dung | Miễn phí, Cần gói, Có tập miễn phí, không nhãn | Chưa: thẻ không còn nhãn theo quyết định của chủ dự án, nhóm 08 chưa kiểm | Chưa: thẻ không còn nhãn theo quyết định của chủ dự án |
| 072-5 | Hộp giới thiệu gói theo mức chất lượng | Mặc định, hồ sơ trẻ em | Chưa: thuộc trang của nhóm khác, nhóm 08 chưa kiểm | Chưa: hộp của nhóm khác |
