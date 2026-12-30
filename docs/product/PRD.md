# PRD: thiết kế lại app MyTV trên iPhone và iPad

App MyTV mới giải quyết vấn đề gì, cho ai, và phải có những gì để thay được app đang chạy. File này giữ quyết định, câu hỏi còn mở và mức chắc chắn. Mô tả từng tính năng nằm ở [FEATURES.md](FEATURES.md), lý do và phạm vi của từng tính năng ở `prd/`, cách từng tính năng hoạt động ở `docs/srs/`. Tìm nhanh theo mã: [TRA-CUU.md](TRA-CUU.md).

Cập nhật: 30/12/2026 · Trạng thái: **đã duyệt ngày 30/12/2026**

## Tóm tắt

- Dự án thay giao diện và chỉnh trải nghiệm. Backend của MyTV đã có sẵn, app mới dùng lại; phần backend chỉ viết tài liệu.
- App mới thay hẳn app MyTV đang có trên App Store. Chỉ phát hành khi đủ các tính năng app cũ đang có, trừ phần đã bỏ hẳn và phần để sau không chặn phát hành.
- Bốn việc phải tốt hơn app cũ: phát ổn định, vào tài khoản dễ, gói cước rõ ràng, quảng cáo đúng người.
- Làm cho cả iPhone và iPad, chạy từ iOS 26 trở lên, chỉ có tiếng Việt.
- Mở app là xem được nội dung miễn phí. Phần còn lại hầu hết cần đăng nhập.
- Đợt 1 có 83 tính năng: 75 phải có, 8 nên có.

## Vấn đề

App được chấm 4,6/5 trên App Store (24.598 lượt), nhưng trong 250 đánh giá mới nhất có 60 đánh giá từ 1 đến 3 sao. Đọc 60 đánh giá này thấy bốn vấn đề lặp lại nhiều nhất:

| Vấn đề | Số đánh giá | Người dùng gặp gì |
|---|---|---|
| Phát không ổn định | 14 | Hình giật, đứng, trễ so với trực tiếp, hoặc chỉ hiện mã lỗi |
| Khó vào tài khoản | 10 | Bị chặn vì quá số lần nhận OTP, nhập mã báo lỗi, vướng captcha, đăng nhập bằng Apple rồi vẫn phải nhập số điện thoại. Hai đánh giá nói về đăng nhập trên website |
| Quảng cáo gây khó chịu | 9 | Đã mua gói vẫn thấy quảng cáo, hoặc quảng cáo chen giữa trận |
| Gói cước khó hiểu, khó quản lý | 8 và 6 | Mua xong mới biết thiếu kênh hay thiết bị; không tìm ra chỗ huỷ, đổi gói |

Một đánh giá có thể nằm ở nhiều dòng. Số này cho biết nên ưu tiên gì, không cho biết tỷ lệ trên toàn bộ người dùng.

## Người dùng

Chưa có nghiên cứu người dùng. Các nhóm dưới đây suy từ tính năng và đánh giá, cần MyTV xác nhận:

| Nhóm | Cần gì nhất |
|---|---|
| Khách chưa đăng nhập | Xem ngay nội dung miễn phí để biết app có gì |
| Người đã mua gói | Xem trọn quyền lợi đã trả tiền, không bị quảng cáo sai chỗ |
| Người xem thể thao trực tiếp | Vào đúng trận nhanh, không giật, không trễ |
| Người xem phim bộ | Xem tiếp đúng tập, đúng phút, giữ âm thanh và phụ đề đã chọn |
| Gia đình dùng chung tài khoản | Lịch sử xem tách riêng, trẻ em xem an toàn |

## Mục tiêu và chỉ số

Chỉ số là đề xuất. Số nền ghi "cần MyTV cấp" vì chưa có số liệu dùng app. Mức cần đạt đặt sau khi có số nền.

| Mục tiêu | Chỉ số đề xuất | Số nền |
|---|---|---|
| Phát ổn định hơn | Tỷ lệ lượt phát gặp lỗi; thời gian từ lúc bấm tới lúc có hình; thời gian bị giật trên tổng thời gian xem | Cần MyTV cấp |
| Vào tài khoản dễ hơn | Tỷ lệ đăng nhập thành công ngay lần đầu; tỷ lệ đăng ký hoàn tất | Cần MyTV cấp |
| Tìm được thứ để xem nhanh hơn | Tỷ lệ lượt mở app có bắt đầu xem | Cần MyTV cấp |
| Gói cước rõ ràng hơn | Tỷ lệ mua thành công trên số lần mở trang gói; số yêu cầu hỗ trợ về gói | Cần MyTV cấp |
| Người dùng hài lòng hơn | Điểm App Store; tỷ lệ đánh giá 1 đến 3 sao trong 250 đánh giá mới nhất | 4,6 điểm; 60 trên 250 (24%) |

## Phạm vi

- **Đợt 1**: 83 tính năng ở mục Yêu cầu, trừ các dòng Để sau.
- **Thiết bị**: iPhone và iPad. iOS 26 trở lên, tức iPhone 11 và SE thế hệ 2 trở lên.
- **Đợt sau, nhưng phải xong trước ngày phát hành**: Tiện ích VNPT khác (F-079), vì app cũ đang có.
- **Đợt sau, không chặn phát hành**: Nhập e-voucher, mã giới thiệu (F-070) và Quà của tôi (F-071), vì chưa quan trọng; Góp ý về phụ đề, cảnh báo (F-054) và Chat hỗ trợ (F-078), vì mới thấy trên website.
- **Bỏ hẳn**: xem chung và kết nối TV (gồm cả đưa hình lên TV), miễn phí data VinaPhone, Sport Hub cùng phần xem nhiều trận, tiếng Anh, và các tính năng mang mã đã bỏ ở dòng dưới. Phần nào app cũ đang có thì người dùng sẽ mất khi cập nhật, nên cần báo trước.
- **Mã đã bỏ, không dùng lại**: F-062 đến F-065 (xem chung, kết nối TV), F-075 (miễn phí data VinaPhone), F-080 (tiếng Anh), F-100 (đưa hình lên TV), F-111 và F-112 (Sport Hub, xem nhiều trận), F-085 đến F-097, F-104, F-105, F-113. Tính năng mới lấy mã từ F-114.
- **Ngoài phạm vi**: làm mới hoặc sửa backend, app trên TV, website, bản Android, trang quản trị.

## Dùng app khi chưa đăng nhập

Tính năng F-011. Mở app là vào thẳng trang chủ. Đã có người chê app cũ xem gì cũng bắt đăng nhập, nên phần miễn phí phải xem được ngay.

**Đã chốt ngày 30/12/2026:**

- Khách xem nội dung miễn phí, tìm kiếm và xem lịch phát sóng tự do.
- Phần còn lại hầu hết cần đăng nhập: mở nội dung không miễn phí, lưu vào danh sách, tải xuống, tạo hồ sơ, mua gói.
- Vì vậy khách không được xem thử (F-103).
- Khách bấm nút thích thì được mời đăng nhập.
- Khách không mở được nội dung nhãn T16, T18, vì app chưa biết tuổi người xem.

| Phần | Khách dùng được | Mời đăng nhập khi |
|---|---|---|
| Trang chủ | Mọi dải nội dung chung. Không có Xem tiếp và đề xuất riêng | Mở nội dung không miễn phí |
| Truyền hình | Kênh miễn phí, lịch phát sóng | Mở kênh không miễn phí; lưu kênh |
| Phim | Trang phim, trailer, phim miễn phí | Phát phim không miễn phí; lưu phim |
| Thể thao | Lịch, thông tin trận, nội dung miễn phí | Mở trận không miễn phí |
| Shorts | Xem đoạn ngắn, mở trang phim gốc | Phát phim gốc không miễn phí |
| Tìm kiếm | Gõ chữ và nói | Mở kết quả không miễn phí |
| Danh sách của tôi | Không | Lưu hoặc mở danh sách |
| Tải xuống | Không | Bấm tải |
| Hồ sơ | Không | Tạo hồ sơ |
| Mua gói | Xem và so sánh các gói | Bấm mua |
| Cài đặt, hỗ trợ | Cài đặt của máy, câu hỏi thường gặp, điều khoản, tổng đài | Mở thông tin tài khoản |

Đăng nhập xong thì quay lại đúng chỗ đang dở và làm tiếp việc vừa bấm (F-002).

## Yêu cầu

Cách xếp mức:

- **Phải có**: app cũ đang có, luồng xem cần tới, hoặc chủ dự án đã chốt làm. Thiếu thì chưa phát hành.
- **Nên có**: phần mới, làm app tốt hơn. Thiếu vẫn phát hành được.
- **Để sau**: không làm trong đợt 1.

### A. Tài khoản và đăng nhập

Người dùng vào được tài khoản ngay lần đầu, kể cả khi nhập sai mã hoặc phải xin lại OTP. Đăng nhập xong thì quay lại đúng chỗ đang xem.

- **Phải có**: Đăng ký bằng số điện thoại (F-001); Đăng nhập bằng tài khoản MyTV (F-002); Đăng nhập bằng Google, Apple (F-003); Đăng nhập nhanh bằng 4G/5G (F-004); Đăng nhập điện thoại bằng mã QR trên TV (F-005); Đăng nhập Smart TV bằng app điện thoại (F-006); Quên và đổi mật khẩu (F-007); Thông tin tài khoản (F-008); Đăng xuất, chuyển tài khoản (F-009); Quản lý thiết bị đăng nhập (F-010); Dùng app không cần đăng nhập (F-011); Xoá tài khoản (F-012).

### B. Hồ sơ

Mỗi người trong nhà có Xem tiếp và đề xuất riêng. Trẻ em chỉ thấy nội dung dành cho trẻ em.

- **Phải có**: Tạo hồ sơ (F-013); Sửa, xoá hồ sơ (F-014); Chọn hồ sơ đang xem (F-015); Hồ sơ trẻ em (F-016).
- **Nên có**: Khoá nội dung theo độ tuổi (F-017).

### C. Trang chủ và khám phá

Mở app là thấy ngay thứ đáng xem hoặc thứ đang xem dở. Không còn lối vào nào dẫn tới dịch vụ đã ngừng như HBO GO.

- **Phải có**: Thanh điều hướng đáy (F-018); Banner đầu trang (F-019); Thanh danh mục phụ (F-020); Xem tiếp (F-021); Dải nội dung đề xuất (F-022); Top 10 (F-023); Sự kiện trực tiếp trên trang chủ (F-024); Tìm kiếm (F-025); Tìm bằng giọng nói (F-026); Duyệt theo thể loại, quốc gia (F-027); Trang chuyên mục (F-028); Thông báo trong app (F-029).
- **Nên có**: Nhãn Top 10 trên banner (F-084).

### D. Truyền hình

Chuyển kênh nhanh. Lúc nào cũng biết mình đang xem trực tiếp, tua lại hay xem lại, và quay về trực tiếp bằng một chạm.

- **Phải có**: Danh sách kênh (F-030); Xem kênh trực tiếp (F-031); Lịch phát sóng (F-032); Xem lại chương trình đã phát (F-033); Tua lại kênh đang phát (F-034); Đổi kênh ngay trong trình phát (F-035); Kênh yêu thích (F-036); Nhắc lịch chương trình (F-037); Phụ đề AI cho kênh truyền hình (F-106); Báo tín hiệu kênh gián đoạn (F-107).

### E. Phim và nội dung theo yêu cầu

Trang phim trả lời đủ ba câu: phim này là gì, xem được không, xem tiếp từ đâu. Phim đã tải xem được khi mất mạng.

- **Phải có**: Trang chi tiết (F-038); Danh sách tập (F-039); Nội dung liên quan (F-040); Thích, không thích (F-041); Danh sách của tôi (F-042); Tải xuống xem offline (F-043); Bộ sưu tập (F-108).
- **Nên có**: Nhãn Thuyết minh AI, Đa ngôn ngữ (F-081); Biểu tượng Full HD và 4K (F-082); Tìm theo diễn viên, đạo diễn (F-109).

### F. Trình phát

Phát ổn định. Khi có lỗi thì nói rõ lỗi gì và làm gì tiếp, không để màn hình đứng im. Phụ đề không bị logo hay nút che.

- **Phải có**: Điều khiển cơ bản (F-044); Cử chỉ (F-045); Tốc độ phát (F-046); Khoá màn hình (F-047); Chọn tập trong trình phát (F-048); Chọn âm thanh và phụ đề (F-049); Phóng to hình khi xem phim (F-050); Xoay ngang tự động (F-052); Logo, nhãn độ tuổi, cảnh báo nội dung (F-053); Chọn chất lượng hình (F-098); Tập kế tiếp (F-099); Chia sẻ phim, kênh (F-101); Xem thu nhỏ (PiP) (F-102).
- **Nên có**: Phóng to hình khi xem truyền hình (F-051); Giữ âm thanh và phụ đề giữa các tập (F-083).
- **Để sau**: Góp ý về phụ đề, cảnh báo (F-054).

### G. Thể thao

Vào đúng trận đang diễn ra trong vài chạm. Xem được lịch trước trận và highlight sau trận.

- **Phải có**: Trang thể thao (F-055); Xem trực tiếp sự kiện (F-056); Lịch thi đấu và thông tin trận (F-057); Highlight và chương trình thể thao (F-058).

### H. Shorts

Xem nhanh, và từ đoạn ngắn sang được phim gốc rồi quay lại đúng chỗ.

- **Phải có**: Luồng video ngắn (F-059); Phim ngắn nhiều tập (F-060); Từ Shorts sang phim gốc (F-061).

### I. Quảng cáo

Quảng cáo hiện đúng chỗ, đúng người, và người xem biết đó là quảng cáo. Có gói không quảng cáo và gói vẫn có quảng cáo; trang gói phải ghi rõ trước khi mua. Ai mua gói không quảng cáo thì không thấy.

- **Phải có**: Quảng cáo (F-073).
- **Nên có**: Thông tin và báo cáo quảng cáo (F-110).

### J. Gói cước và thanh toán

Trước khi trả tiền, người mua biết rõ gói có gì và thiếu gì. Mua xong xem được ngay. Tìm được chỗ huỷ gói ngay trong app.

- **Phải có**: Xem và so sánh gói (F-066); Mua gói qua Apple (F-067); Quản lý gói và lịch sử giao dịch (F-068); Huỷ gia hạn (F-069); Nội dung cần gói (F-072); Giới hạn thiết bị (F-074); Xem thử (F-103).
- **Để sau**: Nhập e-voucher, mã giới thiệu (F-070); Quà của tôi (F-071).

### K. Cài đặt và hỗ trợ

Tìm được cài đặt và chỗ cần hỗ trợ mà không phải đoán.

- **Phải có**: Cài đặt ứng dụng (F-076); Hỗ trợ dịch vụ (F-077).
- **Để sau**: Chat hỗ trợ (F-078); Tiện ích VNPT khác (F-079).

## Yêu cầu chung

Áp dụng cho mọi nhóm. Con số cụ thể chốt ở đặc tả, sau khi có số nền.

- **Mạng yếu và mất mạng**: mọi màn hình có trạng thái đang tải, trống và lỗi, kèm lối thử lại. Nội dung đã tải vẫn xem được.
- **Trợ năng**: dùng được bằng VoiceOver và khi phóng chữ lớn. App cũ chưa khai báo hỗ trợ trợ năng nào trên App Store.
- **iPad** (đề xuất): đủ tính năng như iPhone. Bố cục dùng hết màn rộng, không phóng to bản iPhone. Dùng được khi cầm dọc, cầm ngang và khi chia đôi màn hình.
- **Hiệu ứng kính** (đề xuất): dùng kính của hệ điều hành. Người bật Giảm độ trong suốt thì thấy nền thường.
- **Riêng tư**: không hiện số điện thoại đầy đủ ngoài trang tài khoản. Người dùng xoá được tài khoản trong app.
- **Ngôn ngữ**: chỉ tiếng Việt.

## Ràng buộc

- App viết bằng React Native (Expo), theo [ADR 0001](../adr/0001-design-builder-studio-app-react-native.md). Thư viện phát video và bảo vệ bản quyền chưa chọn.
- Gói cước và nội dung số bán trong app phải đi qua thanh toán của Apple. Huỷ gói do Apple quản lý; app chỉ dẫn tới đúng chỗ.
- App có đăng ký tài khoản thì phải cho xoá tài khoản ngay trong app.
- Quảng cáo theo Nghị định 342/2025/NĐ-CP: tắt được bằng một lần chạm, quảng cáo video chờ tối đa 5 giây, có chỗ báo cáo và báo lại kết quả. Vì vậy F-110 không nên bỏ dù đang ở mức Nên có.
- Phim phải hiện nhãn độ tuổi và cảnh báo nội dung theo Thông tư 05/2023/TT-BVHTTDL (F-053).
- Giao diện mới dùng lại backend đang có của MyTV. Backend không có thứ SRS cần thì sửa SRS theo cái đang có. `docs/api/` ghi app cần gì từ backend, chưa đối chiếu với API thật. Những thứ phải đối chiếu nằm ở [CAN-TU-MYTV.md](CAN-TU-MYTV.md).

## Rủi ro

| Rủi ro | Ảnh hưởng | Cách giảm |
|---|---|---|
| Giật và lỗi phát đến từ máy chủ hoặc mạng, không từ app | Thiết kế lại vẫn không hết phàn nàn lớn nhất | Tách lỗi do app và lỗi do luồng phát khi đo; thống nhất với đội vận hành MyTV |
| Chưa ai đối chiếu danh mục với app 3.1.6 | Sót tính năng, tới lúc phát hành mới biết | Chụp app thật và soát trước khi viết đặc tả |
| Chờ đủ tính năng mới phát hành | Kéo dài, và chỉ nhận phản hồi ở cuối | Cho một nhóm nhỏ dùng thử qua TestFlight theo từng phần |
| Bỏ xem chung, điều khiển TV, Sport Hub và tiếng Anh | Người đang dùng phàn nàn, chấm điểm thấp | Báo trước trong app cũ và trong ghi chú phát hành |
| App mới thay hẳn app cũ nhưng chỉ chạy từ iOS 26 | Máy không lên được iOS 26 (iPhone XS, XR trở về trước) sẽ không cập nhật được, và mất app nếu bản cũ ngừng chạy | Đếm người dùng theo bản iOS trước ngày phát hành; giữ dịch vụ cho bản cũ chạy thêm một thời gian; báo trước trong app cũ |
| Khảo sát chưa có ảnh hay bản vẽ iPad nào | Bố cục iPad phải làm từ đầu, dễ sót tính năng chỉ có trên iPad | Chụp cả app trên iPad khi soát danh mục |

## Chưa chốt

- **Số thiết bị theo gói (F-074)**: mỗi gói cho đăng nhập và xem cùng lúc bao nhiêu thiết bị? Mới biết gói VIP Max là 5 và 2.
- **Cập nhật từ app cũ (F-002)**: người đang đăng nhập ở app cũ có phải đăng nhập lại sau khi cập nhật không? Tuỳ cách app cũ lưu phiên, cần MyTV trả lời.
- **Xoá tài khoản (F-012)**: MyTV có thời gian chờ trước khi xoá hẳn không? Tài khoản gắn với hợp đồng truyền hình tại nhà có xoá được trong app không?

Các quy định thay đổi theo kênh hoặc theo gói thì app lấy từ hệ thống, không ghi cứng: kênh nào xem lại 1 ngày hay 3 ngày, gói nào có quảng cáo, gói nào không.

## Mức chắc chắn của danh mục

Chưa ai mở app 3.1.6 để đối chiếu danh mục. Phần lớn tính năng có nguồn cho thấy đang có trên app điện thoại, trừ:

- **Suy ra**: nguồn chỉ nói chung, hoặc chỉ mô tả trên website hay TV. Gồm F-010 đến F-012, F-015, F-017, F-027, F-029, F-036, F-037, F-049, F-052, F-054, F-072, F-078, F-098, F-099, F-101 đến F-103, F-107, F-108.
- **Chưa rõ**: chưa có nguồn nào cho thấy đã có trên app điện thoại, cần đối chiếu. Gồm F-051, F-053, F-081 đến F-084, F-106, F-109, F-110. Trong số này, backend đã có F-053, F-106, F-109, F-110 (chủ dự án xác nhận ngày 30/12/2026).

## Giả định

Những điều PRD coi là đúng nhưng chưa ai xác nhận:

- Các lựa chọn theo thông lệ của app OTT ở [DIEM-CAN-DUYET.md](DIEM-CAN-DUYET.md) đúng với cách MyTV muốn làm.
- Các tính năng mức Suy ra, liệt kê ở mục Mức chắc chắn của danh mục, đang có trên app điện thoại.
- Mỗi tài khoản có tối đa 4 hồ sơ (F-013). Con số này lấy từ tài liệu cho TV.
- Dịch vụ của MyTV cho phép đăng nhập ngay trong app (F-002). App cũ mở bước này trong cửa sổ web.
- Dịch vụ của MyTV tạo được tài khoản từ số VinaPhone đã nhận ra mà không cần OTP (F-004), cho app biết tên TV sắp đăng nhập (F-006), và cho gỡ thiết bị từ app (F-010).
- MyTV khai báo được app trên website của mình, để iPhone tự điền mật khẩu đã lưu cho website (F-002).
- Bản iPad có cùng danh sách tính năng với iPhone.
- Bỏ Sport Hub thì bỏ luôn xem nhiều trận cùng lúc, vì phần này thuộc Sport Hub. Lịch thi đấu và thông tin trận (F-057) vẫn giữ.
- Bỏ kết nối TV không gồm đăng nhập bằng mã QR giữa điện thoại và TV (F-005, F-006).
- MyTV đo được, hoặc sẽ đo được, các chỉ số ở mục Mục tiêu.
- Tài khoản, gói đã mua, hồ sơ và danh sách của người dùng cũ giữ nguyên khi cập nhật lên app mới.
- Các nhóm người dùng ở trên đúng với tệp khách hàng thật của MyTV.
