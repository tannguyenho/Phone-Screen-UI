# Kế hoạch triển khai app MyTV iOS

Từ bộ tài liệu đã viết tới ngày lên App Store, chia thành tám giai đoạn. Mỗi giai đoạn kết thúc bằng một bản TestFlight mà người dùng thử được trọn vẹn một việc.

Dự án thay giao diện và chỉnh trải nghiệm trên backend đang có của MyTV, nên kế hoạch không có việc làm backend. Mục Cần từ MyTV ở mỗi giai đoạn là thứ lấy từ backend đó.

Trạng thái: **đã duyệt ngày 30/12/2026**. Việc tiếp theo là Giai đoạn 0. Chưa ghi ngày vì chưa biết số người làm và ngày MyTV trả lời.

## Nhìn nhanh

| Giai đoạn | Xong thì người dùng làm được gì |
|---|---|
| 0. Nền móng | Chưa có gì để dùng. Có bộ giao diện nền, và biết chắc app mới phát được phim có bản quyền của MyTV |
| 1. Mở app là xem | Khách mở app, xem phim miễn phí và kênh miễn phí |
| 2. Tài khoản và hồ sơ | Đăng ký, đăng nhập đủ các cách, có hồ sơ riêng, xem tiếp đúng chỗ |
| 3. Gói cước, quyền xem, quảng cáo | Biết gói có gì, mua xong xem được ngay; trẻ em xem an toàn |
| 4. Phim và trình phát đầy đủ | Xem phim bộ, tải về xem khi mất mạng, thu nhỏ, chọn âm thanh và phụ đề |
| 5. Truyền hình và thể thao | Lịch phát sóng, xem lại, tua lại, nhắc lịch, xem trận trực tiếp |
| 6. Tìm kiếm, khám phá, Shorts | Tìm bằng chữ và giọng nói, duyệt kho phim, xem video ngắn |
| 7. Hoàn thiện và phát hành | App mới thay app cũ trên App Store |

```mermaid
flowchart LR
  G0["0. Nền móng"] --> G1["1. Mở app là xem"]
  G1 --> G2["2. Tài khoản, hồ sơ"]
  G2 --> G3["3. Gói cước, quyền xem, quảng cáo"]
  G3 --> G4["4. Phim, trình phát"]
  G4 --> G5["5. Truyền hình, thể thao"]
  G3 --> G6["6. Tìm kiếm, Shorts"]
  G5 --> G7["7. Phát hành"]
  G6 --> G7
```

Giai đoạn 6 không cần kết quả của 4 và 5, nên có thêm người thì làm song song.

**Vì sao theo thứ tự này**

- Phát không ổn định là phàn nàn lớn nhất, nên trình phát làm đầu tiên và được dùng thử lâu nhất.
- Quyền xem, xem thử và quảng cáo chen vào mọi chỗ bấm phát. Làm xong ở Giai đoạn 3 thì phim, kênh, trận chỉ việc dùng lại.
- Thu nhỏ, phụ đề và chất lượng hình làm cùng phim ở Giai đoạn 4, rồi kênh và trận dùng chung ở Giai đoạn 5.

## Khối lượng

Đếm từ bộ tài liệu, dùng để so các giai đoạn với nhau.

| Giai đoạn | Tính năng | Yêu cầu | Tiêu chí nghiệm thu | API | Test case | Trong đó P0 |
|---|---|---|---|---|---|---|
| 1 | 14 | 162 | 200 | 13 | 215 | 96 |
| 2 | 20 | 278 | 342 | 58 | 343 | 123 |
| 3 | 11 | 135 | 222 | 25 | 223 | 96 |
| 4 | 15 | 130 | 162 | 9 | 165 | 62 |
| 5 | 13 | 138 | 200 | 15 | 196 | 65 |
| 6 | 10 | 95 | 128 | 14 | 135 | 49 |
| Tổng | 83 | 938 | 1254 | 134 | 1277 | 491 |

## Cách làm một tính năng

Giai đoạn nào cũng theo bảy bước này. Mỗi tính năng là một issue, chia nhỏ hơn khi cần.

1. **Đọc** SRS, API, test case của tính năng. Chỗ nào chưa rõ thì sửa tài liệu trước, rồi mới làm.
2. **Design** trên Builder Studio, đủ mọi trạng thái ở mục Trạng thái màn hình của SRS, cho cả iPhone và iPad.
3. **Duyệt design** với chủ dự án.
4. **Component**: viết lại bằng React Native theo `design/.rules/CONNECT-CODE-RULE.md`.
5. **Nối dữ liệu** qua `apps/src/api/`: dựng màn với dữ liệu mẫu trước, rồi nối API đang có của MyTV.
6. **Kiểm**: chạy test case của tính năng trên iPhone và iPad thật. Hết lỗi P0 và P1 mới sang bước sau.
7. **Nghiệm thu** trên bản TestFlight, tích từng tiêu chí `AC-…`.

**Một giai đoạn xong khi**

- [ ] Mọi test case P0 và P1 của các tính năng trong giai đoạn đều đạt, trên iPhone 11, một iPhone đời mới và một iPad. Test case cần tính năng của giai đoạn sau thì ghi lại, chạy khi giai đoạn đó xong.
- [ ] Chạy lại test case P0 của các giai đoạn trước, không có lỗi mới.
- [ ] Màn hình mới đạt các yêu cầu chung: đang tải, trống, lỗi, mất mạng (NFR-07 đến NFR-10), trợ năng (NFR-11 đến NFR-15), iPad (NFR-17, NFR-19).
- [ ] Sự kiện đo của các tính năng mới về tới hệ thống (NFR-25).
- [ ] Chủ dự án dùng thử bản TestFlight và đồng ý đi tiếp.
- [ ] `CHANGELOG.md` có mục mới; tài liệu khớp với app.

## Giai đoạn 0: Nền móng

Gỡ những thứ có thể làm hỏng cả dự án, trước khi viết màn hình nào.

**Quyết định và đầu vào**

- [ ] MyTV trả lời các câu ở mục Phải trả lời trước khi viết code của [CAN-TU-MYTV.md](../docs/product/CAN-TU-MYTV.md).
- [ ] Có tài liệu và quyền gọi API đang có của MyTV, trên môi trường thử.
- [ ] Đối chiếu `docs/api/` với API đó. Khác tên thì sửa tài liệu API; không có thì sửa SRS theo cái đang có.
- [ ] Đối chiếu danh mục tính năng với app 3.1.6 đang chạy, trên iPhone và iPad. Sót tính năng nào thì bổ sung tài liệu.
- [ ] Người am hiểu pháp lý xem ba việc: nhãn độ tuổi khi thu nhỏ, quảng cáo, dữ liệu cá nhân và xoá tài khoản.
- [ ] Có tài khoản Apple Developer, App Store Connect, tài khoản Sandbox, chứng chỉ FairPlay.

**Thử kỹ thuật**, làm bản thử dùng xong bỏ trên iPhone thật. Kết quả ghi thành ADR trong `apps/docs/adr/`.

| Cần biết chắc | Vì sao làm trước |
|---|---|
| Thư viện phát video nào chạy được cùng lúc: luồng có bảo vệ bản quyền, phụ đề, thu nhỏ, chạy tiếng khi khoá máy | Không có thì không có app. Nếu không thư viện nào đủ thì phải viết phần phát bằng Swift |
| Tải phim có bản quyền về máy, hết hạn sau 48 giờ, gia hạn không phải tải lại | Phụ thuộc cả máy chủ cấp phép của MyTV |
| Quảng cáo trong trình phát, bỏ qua bằng một chạm, tự nhường khi quảng cáo hỏng | Quyết định cách ghép quảng cáo vào luồng phát |
| Mua gói bằng tài khoản Sandbox, chờ duyệt, khôi phục | Quy định của Apple, sai là bị từ chối |
| Đổi kênh có hình trong 2 giây, mở app trong 3 giây trên iPhone 11 | Kiểm con số NFR-01, NFR-03 có thực tế không |

**Dựng nền**

- [ ] Khung app theo `apps/ARCHITECTURE.md`, build được bản TestFlight đầu tiên, tự build khi có thay đổi.
- [ ] Dữ liệu mẫu trong app theo `docs/api/`, xem được mọi trạng thái của một màn, kể cả lỗi.
- [ ] Tài khoản và nội dung thử theo `docs/test-cases/00-cach-kiem.md`.
- [ ] Design token và các component nền: nút, ô nhập, hộp hỏi, dải báo, thẻ nội dung, khung chờ, màn lỗi, màn trống, màn mất mạng.
- [ ] Khung ghi sự kiện đo và lỗi văng app.

**Xong khi**: bản thử phát được một phim có bảo vệ bản quyền của MyTV trên iPhone thật; mọi API của Giai đoạn 1 có kết quả đối chiếu; các ADR kỹ thuật đã duyệt. Thiếu một trong ba thì chưa sang Giai đoạn 1.

## Giai đoạn 1: Mở app là xem

Khách cài app, mở lên, chạm một lần là có hình.

**Tính năng**

- Khung app: Thanh điều hướng đáy (F-018), Dùng app không cần đăng nhập (F-011).
- Trang chủ: Banner đầu trang (F-019), Thanh danh mục phụ (F-020), Dải nội dung đề xuất (F-022).
- Phim: Trang chi tiết (F-038).
- Truyền hình: Danh sách kênh (F-030), Xem kênh trực tiếp (F-031), Báo tín hiệu kênh gián đoạn (F-107).
- Trình phát: Điều khiển cơ bản (F-044), Cử chỉ (F-045), Khoá màn hình (F-047), Xoay ngang tự động (F-052), Logo, nhãn độ tuổi, cảnh báo nội dung (F-053).

**Design cần dựng**: thanh tab; trang chủ; trang phim; đầu trang phát cùng danh sách kênh; lớp điều khiển trình phát dọc và ngang; nhãn độ tuổi và cảnh báo; các màn lỗi phát.

**Cần từ MyTV**: luồng phim và kênh miễn phí trên máy chủ thử; nhãn độ tuổi của từng phim; trạng thái tín hiệu kênh; mã lỗi phát.

**Chưa làm ở giai đoạn này**: nút cần tài khoản hiện lời mời đăng nhập nhưng chưa đăng nhập được; nội dung cần gói chưa phát được.

**Xong khi**, ngoài phần chung: đo trên iPhone 11 đạt NFR-01 đến NFR-04 với phim và kênh; để một kênh chạy 2 giờ không dừng, không văng.

## Giai đoạn 2: Tài khoản và hồ sơ

Vào được tài khoản ngay lần đầu, rồi thấy đúng phần của mình.

**Tính năng**

- Vào tài khoản: Đăng ký bằng số điện thoại (F-001), Đăng nhập bằng tài khoản MyTV (F-002), Đăng nhập bằng Google, Apple (F-003), Đăng nhập nhanh bằng 4G/5G (F-004), Đăng nhập điện thoại bằng mã QR trên TV (F-005), Đăng nhập Smart TV bằng app điện thoại (F-006), Quên và đổi mật khẩu (F-007).
- Quản lý tài khoản: Thông tin tài khoản (F-008), Đăng xuất, chuyển tài khoản (F-009), Quản lý thiết bị đăng nhập (F-010), Xoá tài khoản (F-012).
- Hồ sơ: Tạo hồ sơ (F-013), Sửa, xoá hồ sơ (F-014), Chọn hồ sơ đang xem (F-015).
- Phần riêng của hồ sơ: Xem tiếp (F-021), Thích, không thích (F-041), Danh sách của tôi (F-042).
- Trang Tài khoản: Cài đặt ứng dụng (F-076), Hỗ trợ dịch vụ (F-077).
- Thông báo: Thông báo trong app (F-029).

**Design cần dựng**: các bước đăng ký, đăng nhập, nhập OTP; quét mã QR; danh sách thiết bị; chọn, tạo, sửa hồ sơ; trang Tài khoản và Cài đặt; Danh sách của tôi; danh sách thông báo.

**Cần từ MyTV**: mọi API `/auth/…`, `/me`, `/profiles`; tin nhắn OTP trên môi trường thử; nhận ra số VinaPhone; một TV thử để quét mã; gửi thông báo iOS.

**Rủi ro cần để ý**: dịch vụ MyTV có thể không cho đăng nhập ngay trong app. Giai đoạn 0 phải trả lời xong câu này.

**Xong khi**, ngoài phần chung: năm người chưa từng dùng app tự đăng nhập được bằng tài khoản của họ, không cần chỉ; cài đè app mới lên app cũ thì tài khoản, hồ sơ, danh sách còn nguyên.

## Giai đoạn 3: Gói cước, quyền xem, quảng cáo

Trước khi trả tiền biết rõ gói có gì. Trả tiền xong xem được ngay, đúng quyền lợi.

**Tính năng**

- Quyền xem: Nội dung cần gói (F-072), Xem thử (F-103), Giới hạn thiết bị (F-074).
- Gói cước: Xem và so sánh gói (F-066), Mua gói qua Apple (F-067), Quản lý gói và lịch sử giao dịch (F-068), Huỷ gia hạn (F-069).
- Quảng cáo: Quảng cáo (F-073), Thông tin và báo cáo quảng cáo (F-110).
- An toàn cho trẻ: Hồ sơ trẻ em (F-016), Khoá nội dung theo độ tuổi (F-017).

**Design cần dựng**: màn so sánh gói; Màn quyền xem trên hình; đồng hồ xem thử; hộp chọn máy phải dừng; lớp quảng cáo và nút Bỏ qua; giao diện hồ sơ trẻ em; nhập mã khoá.

**Cần từ MyTV**: quyền lợi từng gói, gồm số máy, quảng cáo, mức hình; quyền xem theo nội dung và loại máy; ghi nhận giao dịch của Apple; máy chủ quảng cáo thử; người xử lý báo cáo quảng cáo.

**Xong khi**, ngoài phần chung: đủ mọi ô trong bảng "người xem và nội dung" ở phần 3 của [luồng tổng thể](../docs/srs/00-luong-tong-the.md) cho kết quả đúng; mua, nâng cấp, huỷ, khôi phục chạy hết trên Sandbox; tài khoản gói không quảng cáo dùng một ngày không thấy quảng cáo nào của app.

## Giai đoạn 4: Phim và trình phát đầy đủ

Xem trọn một bộ phim dài, trên máy bay cũng được.

**Tính năng**

- Trang phim: Danh sách tập (F-039), Nội dung liên quan (F-040), Bộ sưu tập (F-108), Nhãn Thuyết minh AI, Đa ngôn ngữ (F-081), Biểu tượng Full HD và 4K (F-082).
- Xem khi mất mạng: Tải xuống xem offline (F-043).
- Trong trình phát: Chọn tập trong trình phát (F-048), Tập kế tiếp (F-099), Tốc độ phát (F-046), Chọn âm thanh và phụ đề (F-049), Giữ âm thanh và phụ đề giữa các tập (F-083), Chọn chất lượng hình (F-098), Phóng to hình khi xem phim (F-050).
- Rời trình phát: Xem thu nhỏ (PiP) (F-102), Chia sẻ phim, kênh (F-101).

**Design cần dựng**: danh sách tập; các tab của trang phim; bảng âm thanh, phụ đề, chất lượng, tốc độ; màn hết tập; trang Tải xuống; cửa sổ nhỏ trong app.

**Cần từ MyTV**: điểm bắt đầu chữ cuối phim; phụ đề tách rời khỏi hình; giấy phép xem khi mất mạng; dung lượng từng mức tải; tên miền cho đường dẫn chia sẻ.

**Để sang Giai đoạn 6**: tab Shorts của trang phim (FR-040-06), vì cần luồng Shorts.

**Xong khi**, ngoài phần chung: tải một phim, bật Chế độ máy bay 24 giờ, xem hết; xem liền năm tập không phải chọn lại âm thanh, phụ đề; đường dẫn chia sẻ mở đúng phim trên máy có app và máy chưa có app.

## Giai đoạn 5: Truyền hình và thể thao

Lúc nào cũng biết mình đang xem trực tiếp, tua lại hay xem lại. Vào đúng trận trong vài chạm.

**Tính năng**

- Kênh: Lịch phát sóng (F-032), Xem lại chương trình đã phát (F-033), Tua lại kênh đang phát (F-034), Đổi kênh ngay trong trình phát (F-035), Kênh yêu thích (F-036), Phụ đề AI cho kênh truyền hình (F-106), Phóng to hình khi xem truyền hình (F-051).
- Nhắc lịch: Nhắc lịch chương trình (F-037).
- Thể thao: Trang thể thao (F-055), Xem trực tiếp sự kiện (F-056), Lịch thi đấu và thông tin trận (F-057), Highlight và chương trình thể thao (F-058), Sự kiện trực tiếp trên trang chủ (F-024).

**Design cần dựng**: lịch phát sóng; thanh thời gian của kênh với ba trạng thái; danh sách kênh trong trình phát; trang thể thao, trang trận ở từng trạng thái, lịch thi đấu.

**Cần từ MyTV**: lịch phát sóng có mã ổn định; số ngày xem lại từng kênh; trạng thái trận theo thời gian thực; gửi thông báo iOS tới máy đã đặt nhắc; phụ đề AI.

**Xong khi**, ngoài phần chung: theo trọn một trận thật từ lúc đặt nhắc, vào xem, tua lại, tới highlight; một trận bị hoãn thì người đặt nhắc nhận được báo.

## Giai đoạn 6: Tìm kiếm, khám phá, Shorts

Chưa biết xem gì thì app gợi ý, biết rồi thì tìm ra ngay.

**Tính năng**

- Tìm: Tìm kiếm (F-025), Tìm bằng giọng nói (F-026), Tìm theo diễn viên, đạo diễn (F-109).
- Khám phá: Top 10 (F-023), Nhãn Top 10 trên banner (F-084), Duyệt theo thể loại, quốc gia (F-027), Trang chuyên mục (F-028).
- Shorts: Luồng video ngắn (F-059), Phim ngắn nhiều tập (F-060), Từ Shorts sang phim gốc (F-061).

**Design cần dựng**: trang tìm kiếm và kết quả, gồm phim của một diễn viên; bộ lọc; trang chuyên mục; luồng video dọc; danh sách tập của phim ngắn.

**Cần từ MyTV**: tìm không dấu; từ khoá hot; bảng xếp hạng Top 10; kho video dọc có liên kết tới phim gốc.

**Xong khi**, ngoài phần chung: gõ sai dấu hoặc không dấu vẫn ra đúng 20 tên phim thử; vuốt 100 video Shorts liên tiếp không khựng, máy không nóng bất thường.

## Giai đoạn 7: Hoàn thiện và phát hành

**Còn phải làm**

- [ ] Viết tài liệu rồi làm Tiện ích VNPT khác (F-079), vì app cũ đang có.
- [ ] Chạy toàn bộ test case trên iPhone 11, iPhone SE thế hệ 2, một iPhone đời mới, iPad mini và iPad Pro.
- [ ] Kiểm đủ NFR-01 đến NFR-28, gồm mạng yếu, VoiceOver, chữ lớn nhất, chia đôi màn hình.
- [ ] Nhóm dùng thử bên ngoài qua TestFlight, trên mạng nhà và mạng di động thật. Sửa hết lỗi P0, P1.
- [ ] So với app 3.1.6 lần cuối: không mất tính năng nào ngoài danh sách đã chốt bỏ.
- [ ] Trang App Store: ảnh, mô tả, khai báo quyền riêng tư, nhãn độ tuổi, khai báo trợ năng, tài khoản cho Apple duyệt.
- [ ] Báo trước trong app cũ: phần nào sẽ bỏ, máy nào không cập nhật được.
- [ ] Dịch vụ cho app cũ chạy tiếp cho máy không lên được iOS 26, tới ngày MyTV chốt.

**Phát hành từng phần**: dùng phát hành theo đợt của App Store, từ 1% tới 100% trong 7 ngày. Dừng lại khi một trong các dấu hiệu sau xuất hiện:

| Dấu hiệu | Ngưỡng dừng |
|---|---|
| Phiên dùng app không văng (NFR-06) | Dưới 99% |
| Lượt phát gặp lỗi | Cao hơn app cũ |
| Mua gói thành công trên số lần mở trang gói | Thấp hơn app cũ |
| Đăng nhập thành công ngay lần đầu | Thấp hơn app cũ |

Ba dấu hiệu sau cần số của app cũ, lấy từ MyTV ở Giai đoạn 0.

**Xong khi**: 100% người dùng iOS 26 trở lên nhận được bản mới, một tuần liền không chạm ngưỡng dừng nào.

## Nếu cần rút ngắn

Các tính năng mức Nên có làm sau cùng trong giai đoạn của nó, và bỏ được mà vẫn phát hành: Khoá nội dung theo độ tuổi (F-017), Phóng to hình khi xem truyền hình (F-051), Nhãn Thuyết minh AI, Đa ngôn ngữ (F-081), Biểu tượng Full HD và 4K (F-082), Giữ âm thanh và phụ đề giữa các tập (F-083), Nhãn Top 10 trên banner (F-084), Tìm theo diễn viên, đạo diễn (F-109).

Thông tin và báo cáo quảng cáo (F-110) cũng đang ở mức Nên có, nhưng Nghị định 342/2025/NĐ-CP buộc phải có chỗ báo cáo quảng cáo, nên không bỏ.

## Rủi ro của kế hoạch

| Rủi ro | Nhận ra khi | Làm gì |
|---|---|---|
| Chậm có tài liệu hoặc quyền gọi API | Cuối Giai đoạn 0 còn API chưa đối chiếu | Dựng giao diện với dữ liệu mẫu, tối đa một giai đoạn. Quá mức đó thì dừng, vì ghép muộn sẽ phải sửa lại |
| Backend đang có không đủ cho một yêu cầu | Lúc đối chiếu API | Sửa SRS theo cái đang có. Nếu mất hẳn một tính năng Phải có thì hỏi chủ dự án |
| Không thư viện React Native nào đủ cho trình phát | Bản thử ở Giai đoạn 0 không đạt | Viết riêng phần phát bằng Swift, ghi ADR, xếp lại khối lượng Giai đoạn 1 và 4 |
| iPad bị làm sau | Design duyệt mà thiếu bản iPad | Không nhận design thiếu iPad ở bước 3 |
| Giật do luồng phát, không do app | NFR-04 không đạt, nhật ký chỉ ra luồng | Đưa số đo cho đội vận hành MyTV, tách hai loại lỗi trong báo cáo |
| Apple từ chối khi duyệt | Gửi duyệt lần đầu ở Giai đoạn 7 | Từ Giai đoạn 3, gửi bản TestFlight cho nhóm ngoài để qua vòng duyệt của Apple sớm |

## Sau khi duyệt

1. Tạo bản đồ issue cho Giai đoạn 0. Mỗi dòng còn trống ở trên là một issue.
2. Giai đoạn sau chỉ tạo issue khi giai đoạn trước sắp xong, để không phải sửa lại hàng loạt.
