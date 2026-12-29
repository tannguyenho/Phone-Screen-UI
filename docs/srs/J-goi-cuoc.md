# SRS nhóm J: Gói cước và thanh toán

Nhóm này gồm xem gói, mua gói, quản lý và huỷ gói, quyền xem, giới hạn số máy và xem thử. Đăng nhập theo F-002 và F-011, trình phát theo F-044, quảng cáo theo F-073. Trạng thái đang tải, trống, lỗi và mất mạng theo `00-yeu-cau-chung.md`.

"Máy" là một thiết bị dùng tài khoản: điện thoại, máy tính bảng, TV hoặc website. Tên gói, tên phim, ngày và con số trong các câu thông báo là ví dụ, app điền dữ liệu từ hệ thống. Ngày của gói và của giao dịch có cả năm (NFR-26). Thông báo ngắn tự ẩn sau 3 giây. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-066 Xem và so sánh gói

Người xem biết mỗi gói có gì, thiếu gì và giá bao nhiêu trước khi mua.

### Luồng chính

Bắt đầu khi người xem bấm Mua gói ở đầu trang chủ, ở trang Tài khoản, hoặc ở một nội dung cần gói (F-072).

1. App mở trang **Các gói**, mỗi gói một thẻ.
2. Người xem mở một gói để xem đủ quyền lợi và danh sách kênh, hoặc chọn hai tới ba gói để so sánh.
3. Người xem bấm Chọn gói thì sang mua (F-067).

### Sơ đồ luồng

```mermaid
flowchart TD
  TE["Hồ sơ trẻ em"] --> KG["Không có lối vào (F-016)"]
  A["Mua gói ở trang chủ, trang Tài khoản"] --> T{"Tải được các gói?"}
  B["Mua gói, Nâng cấp gói ở một nội dung (F-072)"] --> T
  T -->|"Không"| E1["ER-066-01"] -->|"Thử lại"| T
  T -->|"Mất mạng"| E4["ER-066-04, dữ liệu lần trước, chưa mua được"] -->|"Có mạng lại"| T
  T -->|"Gói định mở đã ngừng bán"| E5["ER-066-05"] --> G
  T -->|"Được"| G["Trang Các gói; mở từ nội dung thì gói xem được đứng đầu"]
  G -->|"Apple chưa trả giá"| E2["ER-066-02, nút Chọn gói tắt"] -->|"Thử lại"| G
  G -->|"Mở một gói"| CT["Chi tiết gói"]
  CT -->|"Danh sách kênh"| K{"Tải được?"}
  K -->|"Không"| E3["ER-066-03"] -->|"Thử lại"| K
  K -->|"Được"| TK["Xem hết, tìm kênh; không thấy thì TB-066-03, TB-066-04"] --> CT
  G -->|"Chọn 2 hoặc 3 gói"| SS["Bảng so sánh"]
  G -->|"Chọn gói thứ tư"| T2["TB-066-02"] --> G
  G -->|"Chọn gói"| Q{"Người xem?"}
  CT -->|"Chọn gói"| Q
  SS -->|"Chọn gói"| Q
  Q -->|"Khách"| DN["Mời đăng nhập (F-011), xong thì mở lại gói này"] --> Q
  Q -->|"Chưa có gói, đang có gói khác"| M["Mua gói (F-067)"]
  Q -->|"Đang dùng gói này"| QL["Quản lý gói (F-068)"]
  G -->|"Đóng"| X["Về đúng chỗ cũ"]
```

### Yêu cầu

**Lối vào**

| Mã | Yêu cầu |
|---|---|
| FR-066-01 | Mở được trang từ nút Mua gói ở đầu trang chủ, mục Mua gói ở trang Tài khoản, và mọi nút Mua gói, Nâng cấp gói, Xem gói không kèm tên gói ở nội dung cần gói hay tính năng khác. Hồ sơ trẻ em không có lối nào (F-016). |
| FR-066-02 | Khách xem, so sánh gói và mở danh sách kênh mà không bị mời đăng nhập. Bấm Chọn gói thì theo F-011; đăng nhập xong thì về đúng gói đó. |
| FR-066-03 | Mở từ một nội dung thì các gói xem được nội dung đó đứng đầu, gói rẻ trước, có dòng "Xem được" kèm tên nội dung. Gói không xem được thì ghi "Không có" kèm tên nội dung. Gói có nội dung đó mà không xem được trên loại máy đang dùng thì xếp sau và ghi rõ như vậy. |

**Thẻ gói**

| Mã | Yêu cầu |
|---|---|
| FR-066-04 | Mỗi thẻ có đủ, theo cùng thứ tự: tên gói, giá, số kênh, kho phim, loại máy xem được, số máy đăng nhập, số máy xem cùng lúc, có quảng cáo hay không, chất lượng cao nhất. |
| FR-066-05 | Phần gói không có thì ghi thẳng, không bỏ trống. Ví dụ: "Không xem được trên TV", "Vẫn có quảng cáo", "Không có kho phim Galaxy Play". |
| FR-066-06 | Gói không quảng cáo (F-073) ghi rõ, ngay ở dòng quảng cáo, rằng quảng cáo do đài phát sẵn trong kênh truyền hình thì vẫn có và app không tắt được. Câu này có ở thẻ gói, chi tiết gói và bảng so sánh, thấy được mà không phải bấm mở. |
| FR-066-07 | Giá lấy từ Apple, ghi cho cả hai chu kỳ 7 ngày và 1 tháng, chu kỳ nằm ngay cạnh giá. Có giá ưu đãi kỳ đầu thì ghi cả giá kỳ đầu và giá các kỳ sau. |
| FR-066-08 | Gói đang dùng có nhãn "Đang dùng", nút của thẻ là Quản lý gói (F-068). Người đang có gói thấy nút Nâng cấp gói ở gói cao hơn và Chuyển gói ở gói thấp hơn, thay cho Chọn gói. |

**Chi tiết gói**

| Mã | Yêu cầu |
|---|---|
| FR-066-09 | Chi tiết gói có danh sách kênh đầy đủ, chia theo nhóm, tìm được theo tên mà không cần gõ đúng chữ hoa và dấu. Số kênh ở thẻ bằng đúng số kênh trong danh sách. Tìm một kênh gói này không có thì app nói gói nào có. |

**So sánh**

| Mã | Yêu cầu |
|---|---|
| FR-066-10 | Chọn được từ 2 tới 3 gói. Mới chọn 1 gói thì nút So sánh tắt. |
| FR-066-11 | Bảng so sánh có đủ các dòng của FR-066-04, mỗi gói một cột, dòng khác nhau được làm nổi. Cuộn xuống thì tên gói và nút chọn vẫn thấy. iPhone cầm dọc thấy trọn 2 gói, vuốt ngang để thấy gói thứ ba, tên dòng đứng yên; iPad thấy trọn 3 gói. |

**Các màn trong nhóm**

| Mã | Yêu cầu |
|---|---|
| FR-066-12 | Cuối trang Các gói có Điều khoản sử dụng, Chính sách bảo mật và Khôi phục giao dịch (F-067). |
| FR-066-13 | Đóng trang thì về đúng chỗ cũ. Mở từ trình phát thì nội dung dừng, đóng trang thì phát tiếp. |
| FR-066-14 | Mất mạng thì vẫn thấy quyền lợi của lần xem trước; giá ẩn và nút Chọn gói tắt cho tới khi có mạng. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-066-01 | Mở từ một nội dung | Dải báo ở đầu trang | Chọn gói để xem "Tên phim". Các gói xem được đứng đầu. | Không có |
| TB-066-02 | Chọn gói thứ tư để so sánh | Thông báo ngắn | So sánh được tối đa 3 gói. Bỏ bớt một gói rồi chọn lại. | Không có |
| TB-066-03 | Tìm kênh mà gói đang mở không có, gói khác có | Màn trống | Gói VIP không có kênh này. Kênh có trong gói VIP Max. | Xem gói VIP Max |
| TB-066-04 | Tìm kênh mà không gói nào có | Màn trống | Không có gói nào có kênh này. Kiểm tra lại tên kênh. | Xoá từ khoá |
| TB-066-05 | Đang dùng gói cao nhất | Dải báo ở đầu trang | Bạn đang dùng gói cao nhất. | Quản lý gói |
| TB-066-06 | Luôn hiện ở gói không quảng cáo | Chữ dưới ô quảng cáo của gói | Không có quảng cáo của MyTV. Quảng cáo do đài phát sẵn trong kênh truyền hình thì vẫn có, app không tắt được. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-066-01 | Không tải được danh sách gói | Chưa tải được các gói. | Thử lại |
| ER-066-02 | Apple chưa trả giá | Chưa lấy được giá từ Apple. | Thử lại; vẫn xem được quyền lợi |
| ER-066-03 | Không tải được danh sách kênh | Chưa tải được danh sách kênh của gói này. | Thử lại; phần khác của gói vẫn hiện |
| ER-066-04 | Mất mạng | Không có kết nối mạng. Quyền lợi dưới đây là của lần xem trước. | Chờ app tự tải lại khi có mạng |
| ER-066-05 | Mở từ thông báo hoặc đường dẫn tới gói đã ngừng bán | Gói này không còn bán. | Xem các gói đang bán ngay bên dưới |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Các gói | Đang tải, khách, chưa có gói, đang có gói, đang dùng gói cao nhất, mở từ một nội dung, gói có quảng cáo, gói không quảng cáo kèm câu về quảng cáo của đài, chưa có giá, mất mạng, không tải được |
| Chi tiết gói | Đủ thông tin, danh sách kênh, đang tìm kênh, kênh có ở gói khác, không gói nào có, danh sách kênh không tải được |
| So sánh | Đang chọn (1, 2, 3 gói), bảng 2 gói, bảng 3 gói |

Trên iPad, các thẻ gói xếp nhiều cột. Chữ lớn của iOS thì bảng so sánh xếp thành từng gói, không cắt chữ.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-066-01 | 01 | Bấm Mua gói ở đầu trang chủ, ở trang Tài khoản, rồi ở trang một phim cần gói; sau đó đổi sang hồ sơ trẻ em | Ba lần đều tới trang Các gói; ở hồ sơ trẻ em không còn nút nào |
| AC-066-02 | 02 | Là khách, xem chi tiết hai gói, so sánh, rồi bấm Chọn gói và đăng nhập | Chỉ thấy lời mời đăng nhập khi bấm Chọn gói; đăng nhập xong thì đang ở đúng gói đó, chưa trừ tiền |
| AC-066-03 | 03 | Mở từ một phim có trong hai gói | Hai gói đó đứng đầu, gói rẻ trước, có ghi tên phim; gói còn lại ghi không có phim này |
| AC-066-04 | 04, 05 | Mở trang với một gói chỉ xem được trên điện thoại và vẫn có quảng cáo | Đủ chín mục theo cùng thứ tự với gói khác; đọc thấy không xem được trên TV và vẫn có quảng cáo mà không phải mở chi tiết |
| AC-066-05 | 06 | Xem một gói không quảng cáo ở thẻ, ở chi tiết và trong bảng so sánh | Cả ba chỗ đều đọc được câu nói quảng cáo do đài phát sẵn trong kênh vẫn có, không phải bấm gì thêm |
| AC-066-06 | 07 | So giá trên thẻ với giá trong bảng thanh toán của Apple, cho từng chu kỳ | Giá và chu kỳ giống nhau |
| AC-066-07 | 08 | Mở trang bằng tài khoản đang có gói ở giữa | Gói đó ghi Đang dùng và có nút Quản lý gói; gói cao hơn ghi Nâng cấp gói, gói thấp hơn ghi Chuyển gói |
| AC-066-08 | 09 | Đếm số kênh trong danh sách của một gói | Bằng số ghi ở thẻ |
| AC-066-09 | 09 | Tìm một kênh gõ không dấu; tìm một kênh chỉ có ở gói cao hơn; tìm một tên không có thật | Ra đúng kênh; được chỉ sang gói có kênh đó; thấy câu báo không gói nào có |
| AC-066-10 | 10 | Chọn lần lượt 1, 2, 3 rồi 4 gói | Nút So sánh tắt khi mới có 1 gói; gói thứ tư không được chọn và có câu báo |
| AC-066-11 | 11 | So sánh 3 gói trên iPhone và iPad, cuộn xuống cuối | Dòng khác nhau nổi rõ; tên gói và nút chọn luôn thấy; iPad không phải vuốt ngang |
| AC-066-12 | 12 | Cuộn tới cuối trang, bấm từng mục | Điều khoản và chính sách mở trong app; Khôi phục giao dịch chạy như F-067 |
| AC-066-13 | 13 | Đang xem thử ở phút 5, bấm Mua gói, rồi đóng trang | Phim dừng khi mở trang và phát tiếp từ phút 5 |
| AC-066-14 | 14 | Tắt mạng rồi mở trang; sau đó bật mạng | Thấy quyền lợi lần trước, không có giá, không bấm mua được; có mạng thì giá và nút trở lại |
| AC-066-15 | 03 | Mở từ một phim có trong hai gói, một gói chỉ xem được trên điện thoại; làm trên iPhone rồi trên iPad | iPhone: cả hai gói đứng đầu. iPad: gói chỉ dành cho điện thoại xếp sau, ghi không xem được trên máy tính bảng, không ghi là không có phim này |

## F-067 Mua gói qua Apple

Người mua chọn chu kỳ, thấy rõ mình trả bao nhiêu cho những gì, rồi xác nhận qua Apple.

### Luồng chính

**Mua gói**, bắt đầu khi bấm Chọn gói (F-066), hoặc bấm nút mua có ghi tên gói (F-072, F-103).

1. App mở màn **Xác nhận mua** của gói đó. Người mua chọn chu kỳ 7 ngày hoặc 1 tháng.
2. Người mua đọc tóm tắt, bấm Mua qua Apple.
3. Bảng thanh toán của Apple hiện ra. Người mua xác nhận.
4. App mở gói, rồi phát tiếp nội dung đang dở hoặc về chỗ cũ.

**Khôi phục giao dịch**, bắt đầu khi bấm Khôi phục giao dịch.

1. App hỏi Apple xem Tài khoản Apple trên máy có gói MyTV nào còn hạn.
2. Có thì app mở gói đó cho tài khoản MyTV đang đăng nhập và báo kết quả.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Chọn gói, hoặc nút mua có tên gói"] --> X["Màn Xác nhận mua, chọn chu kỳ"]
  X -->|"Giá hoặc gói vừa đổi"| E6["ER-067-06"] --> X
  X -->|"Tài khoản Apple giữ gói của tài khoản MyTV khác"| E3["ER-067-03"] --> TK["Chuyển tài khoản (F-009), mở Gói đăng ký của Apple (F-069), Đóng"]
  X -->|"Tài khoản Apple còn gói của tài khoản MyTV đã xoá"| T14["TB-067-14"] -->|"Khôi phục giao dịch"| K
  X -->|"Bấm mua khi đang có gói ngoài Apple"| H["TB-067-05"] -->|"Vẫn mua"| AP
  H -->|"Để sau"| X
  X -->|"Bấm Mua qua Apple"| AP{"Kết quả từ Apple?"}
  AP -->|"Người mua huỷ"| X
  AP -->|"Apple báo lỗi, máy chặn mua, mất mạng"| E1["ER-067-01, ER-067-04, ER-067-05"] -->|"Thử lại"| X
  AP -->|"Mất mạng khi đang trả tiền"| E8["ER-067-08, app tự hỏi lại Apple"] --> AP
  AP -->|"Chờ duyệt"| CD["TB-067-09"] -->|"Được duyệt"| GN
  CD -->|"Quá 24 giờ"| X
  AP -->|"Đã trả tiền"| GN{"MyTV ghi nhận?"}
  GN -->|"Chưa"| E2["ER-067-02, app tự kiểm lại"] --> GN
  GN -->|"Rồi, mua từ một nội dung"| PH["Gói mở ngay, phát tiếp đúng nội dung, đúng chỗ"]
  GN -->|"Rồi, mua từ chỗ khác, từ sự kiện chưa diễn ra"| CU["Gói mở ngay, TB-067-07, về chỗ cũ"]
  GN -->|"Hạ gói, đổi chu kỳ"| HG["TB-067-08, gói cũ dùng tới hết kỳ"]
  GN -->|"Khôi phục"| KX["TB-067-12, gói mở lại"]
  KP["Bấm Khôi phục giao dịch"] --> K{"Apple trả lời?"}
  KH["Khách bấm Khôi phục giao dịch"] --> DN["Mời đăng nhập (F-011)"] --> K
  K -->|"Có gói, kể cả gói của tài khoản MyTV đã xoá"| GN
  K -->|"Gói của tài khoản MyTV khác"| E3
  K -->|"Không có gói"| T0["TB-067-13"]
  K -->|"Không trả lời"| E7["ER-067-07"] -->|"Thử lại"| K
```

### Yêu cầu

**Trước khi trả tiền**

| Mã | Yêu cầu |
|---|---|
| FR-067-01 | Chọn được chu kỳ 7 ngày hoặc 1 tháng, mở ra chọn sẵn 1 tháng, giá của cả hai cùng thấy. Gói không bán chu kỳ nào thì chu kỳ đó không hiện. |
| FR-067-02 | Màn Xác nhận mua ghi gói có gì: số kênh, loại máy xem được, số máy đăng nhập, số máy xem cùng lúc, có quảng cáo hay không. Phần gói không có và câu về quảng cáo của đài ghi như F-066. |
| FR-067-03 | Cũng trên màn đó, ngay trên nút mua, ghi giá, chu kỳ, ngày gia hạn kế tiếp, việc tự gia hạn và cách huỷ, kèm Điều khoản sử dụng và Chính sách bảo mật đọc được trong app. |
| FR-067-04 | Màn ghi tài khoản MyTV sẽ nhận gói, số điện thoại chỉ hiện ba số cuối. Mua từ một nội dung thì ghi thêm gói này có hay không có nội dung đó. |
| FR-067-05 | Đang có gói mua qua Apple mà chọn gói khác thì màn ghi rõ ngày có hiệu lực. Nâng gói: có hiệu lực ngay, Apple hoàn phần chưa dùng của gói cũ. Hạ gói hoặc chỉ đổi chu kỳ: có hiệu lực từ ngày gia hạn kế tiếp, tới lúc đó vẫn dùng gói cũ. |
| FR-067-06 | Đang có gói mua ngoài Apple thì app hỏi lại trước khi mở bảng của Apple, vì gói cũ không tự dừng. |
| FR-067-07 | Bấm Mua qua Apple thì nút hiện đang tải và tắt tới khi có kết quả. Bấm nhiều lần chỉ có một giao dịch. |

**Kết quả**

| Mã | Yêu cầu |
|---|---|
| FR-067-08 | Thành công: gói dùng được ngay trên mọi máy của tài khoản. Mua từ một nội dung thì app đóng các màn mua và phát nội dung đó từ chỗ đang dở, chưa xem thì từ đầu; kênh và trận đang ở trực tiếp thì vào thẳng trực tiếp, đang tua lại hoặc xem lại thì theo FR-103-11. Mua từ chỗ khác thì về chỗ cũ; mua trước cho một sự kiện chưa diễn ra thì về trang sự kiện đó (F-056). |
| FR-067-09 | Người mua đóng bảng của Apple thì về màn Xác nhận mua, không báo lỗi. Apple báo lỗi thì app nói rõ chưa trừ tiền. Cả hai trường hợp, gói và chu kỳ đã chọn còn nguyên. |
| FR-067-10 | Cần người khác duyệt (Ask to Buy): app báo đang chờ, Quản lý gói (F-068) ghi Chờ duyệt. Được duyệt thì gói tự mở và có thông báo. Quá 24 giờ chưa duyệt thì bỏ trạng thái chờ, mua lại được. |
| FR-067-11 | Đã trừ tiền mà MyTV chưa ghi nhận: app nói rõ, tắt nút mua, tự kiểm lại mỗi 5 giây trong 1 phút đầu, rồi mỗi lần mở app cho tới khi xong. Tắt app giữa chừng không làm mất giao dịch. |
| FR-067-12 | Tài khoản Apple đang giữ gói của một tài khoản MyTV khác: app báo ngay khi mở màn Xác nhận mua, trước khi trừ tiền, và tắt nút mua. App không tự chuyển gói sang tài khoản khác. Riêng tài khoản MyTV kia đã xoá hẳn (F-012) thì app mời khôi phục theo FR-067-13; còn trong thời gian chờ xoá thì vẫn tính là tài khoản khác. |

**Khôi phục giao dịch**

| Mã | Yêu cầu |
|---|---|
| FR-067-13 | Nút Khôi phục giao dịch có ở trang Các gói, màn Xác nhận mua và Quản lý gói. App chỉ khôi phục khi người dùng bấm, và không trừ tiền. Gói mua qua Apple còn hạn mà tài khoản MyTV gắn với nó đã xoá hẳn thì bấm nút này ở tài khoản MyTV mới là gói gắn sang tài khoản mới, giữ nguyên ngày hết hạn và việc tự gia hạn. |
| FR-067-14 | Kết quả luôn có câu báo: đã khôi phục, không có gói nào, gói của tài khoản MyTV khác, hoặc chưa kiểm được. Khách bấm thì được mời đăng nhập (F-011) rồi mới khôi phục. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-067-01 | Luôn hiện trên nút Mua qua Apple; chu kỳ 7 ngày thì ghi "mỗi 7 ngày" | Chữ dưới ô chọn chu kỳ | Gói tự gia hạn mỗi tháng với giá trên, tới khi bạn huỷ. Kỳ kế tiếp trừ tiền ngày 30/01/2027. Huỷ trong Tài khoản, Quản lý gói, chậm nhất 24 giờ trước ngày đó. Huỷ rồi vẫn xem được tới hết kỳ. | Điều khoản sử dụng, Chính sách bảo mật |
| TB-067-02 | Nâng gói | Dải báo trong màn Xác nhận mua | Gói VIP Max có hiệu lực ngay. Apple hoàn lại phần chưa dùng của gói VIP. | Không có |
| TB-067-03 | Hạ gói | Dải báo trong màn Xác nhận mua | Bạn vẫn dùng gói VIP Max tới 15/01/2027. Gói VIP bắt đầu từ ngày đó. | Không có |
| TB-067-04 | Chỉ đổi chu kỳ | Dải báo trong màn Xác nhận mua | Chu kỳ 7 ngày bắt đầu từ 15/01/2027, khi hết kỳ đang dùng. | Không có |
| TB-067-05 | Đang có gói mua ngoài Apple, bấm Mua qua Apple | Hộp hỏi | Bạn đang có gói VIP mua qua website MyTV, dùng tới 15/01/2027. Mua thêm qua Apple là trả tiền cho cả hai gói. | Vẫn mua, Để sau |
| TB-067-06 | Thành công, mua từ một nội dung | Thông báo ngắn trên trình phát | Đã mở gói VIP. | Không có |
| TB-067-07 | Thành công, mua từ chỗ khác | Hộp báo | Đã mở gói VIP. Gói gia hạn ngày 30/01/2027. | Xong, Quản lý gói |
| TB-067-08 | Hạ gói hoặc đổi chu kỳ xong | Hộp báo | Đã ghi nhận. Thay đổi có hiệu lực từ 15/01/2027. | Xong, Quản lý gói |
| TB-067-09 | Chờ duyệt | Hộp báo | Đã gửi yêu cầu mua tới người quản lý gia đình. Họ duyệt xong thì gói tự mở. | Đã hiểu |
| TB-067-10 | Được duyệt | Thông báo iOS; đang mở app thì Thông báo ngắn | Yêu cầu mua đã được duyệt. Gói VIP đã mở. | Bấm vào thì tới nội dung đang dở, không có thì tới Quản lý gói |
| TB-067-11 | MyTV ghi nhận xong sau khi chậm | Thông báo iOS; đang mở app thì Thông báo ngắn | MyTV đã nhận thanh toán. Gói VIP đã mở. | Bấm vào thì tới nội dung đang dở, không có thì tới Quản lý gói |
| TB-067-12 | Khôi phục được | Thông báo ngắn | Đã khôi phục gói VIP, dùng tới 30/01/2027. | Không có |
| TB-067-13 | Không có gì để khôi phục | Hộp báo | Tài khoản Apple trên máy này không có gói MyTV nào còn hạn. Gói mua ngoài Apple thì chỉ cần đăng nhập đúng tài khoản MyTV. | Xem các gói, Đóng |
| TB-067-14 | Mở màn Xác nhận mua khi Tài khoản Apple còn gói của một tài khoản MyTV đã xoá hẳn | Dải báo trong màn Xác nhận mua, nút mua tắt | Tài khoản Apple này còn gói VIP tới 30/01/2027, mua cho một tài khoản MyTV đã xoá. Khôi phục để dùng gói đó ở tài khoản này, không phải trả thêm tiền. | Khôi phục giao dịch, Đóng |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-067-01 | Apple báo lỗi | Apple chưa thực hiện được thanh toán. Bạn chưa bị trừ tiền. | Thử lại, kiểm tra cách thanh toán trong Cài đặt của iOS |
| ER-067-02 | Đã trừ tiền, MyTV chưa ghi nhận | Apple đã nhận thanh toán. MyTV đang mở gói, bạn không cần mua lại. | Chờ, Kiểm tra lại. Quá 10 phút thì có thêm nút gọi tổng đài (F-077) và mã giao dịch để đọc |
| ER-067-03 | Tài khoản Apple đang giữ gói của tài khoản MyTV khác | Tài khoản Apple này đang trả tiền gói VIP cho tài khoản MyTV có số cuối 678. | Chuyển tài khoản (F-009), Mở Gói đăng ký của Apple (F-069), Đóng |
| ER-067-04 | Máy chặn mua trong ứng dụng | Máy này đang chặn mua trong ứng dụng. Bạn chưa bị trừ tiền. | Cho phép trong Thời gian sử dụng ở Cài đặt của iOS, rồi thử lại |
| ER-067-05 | Mất mạng trước khi mở bảng của Apple | Không có kết nối mạng. Bạn chưa bị trừ tiền. | Thử lại |
| ER-067-06 | Giá hoặc gói đổi trong lúc đang chọn | Gói này vừa thay đổi. Xem lại trước khi mua. | Đọc lại màn đã cập nhật, rồi mua hoặc đóng |
| ER-067-07 | Không khôi phục được | Chưa kiểm tra được với Apple. | Thử lại |
| ER-067-08 | Mất mạng khi đang trả tiền | Chưa rõ thanh toán đã xong chưa. App đang kiểm tra với Apple, bạn đừng mua lại. | Chờ; app tự báo kết quả khi có mạng |

Tài khoản MyTV kia không có số điện thoại thì ER-067-03 ghi "một tài khoản MyTV khác" thay cho ba số cuối.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Xác nhận mua | 7 ngày, 1 tháng, chỉ có một chu kỳ, mua mới, nâng gói, hạ gói, đổi chu kỳ, mở từ một nội dung, gói không có nội dung đó, đang có gói ngoài Apple, Tài khoản Apple giữ gói của tài khoản khác, Tài khoản Apple còn gói của tài khoản MyTV đã xoá, đang chờ Apple, lỗi, mất mạng |
| Kết quả | Thành công, chờ duyệt, đã trả tiền đang ghi nhận, ghi nhận quá 10 phút |
| Khôi phục giao dịch | Đang kiểm, được, không có gói, không kiểm được |

Trên iPad, màn Xác nhận mua nằm trong một khung ở giữa. Mở từ trình phát ngang thì hiện ngay ở chiều ngang.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-067-01 | 01 | Mở màn với gói bán hai chu kỳ, rồi với gói chỉ bán 1 tháng | Đang chọn 1 tháng, thấy giá cả hai; gói kia chỉ có 1 tháng |
| AC-067-02 | 02, 03 | Đọc màn Xác nhận mua của một gói không quảng cáo, không bấm mở gì thêm | Thấy đủ: số kênh, loại máy, số máy đăng nhập, số máy xem cùng lúc, quảng cáo kèm câu về quảng cáo của đài, giá, chu kỳ, ngày trừ tiền kế tiếp, tự gia hạn, cách huỷ |
| AC-067-03 | 03 | Bấm Điều khoản sử dụng, Chính sách bảo mật rồi quay lại | Đọc được trong app; gói và chu kỳ còn nguyên |
| AC-067-04 | 04 | Mở màn từ một phim, chọn một gói không có phim đó | Thấy ba số cuối của tài khoản nhận gói; thấy câu nói gói này không có phim đó |
| AC-067-05 | 05 | Đang có gói Apple; lần lượt chọn gói cao hơn, gói thấp hơn, và chỉ đổi chu kỳ | Mỗi trường hợp ghi đúng ngày hiệu lực; mua gói cao hơn thì dùng được ngay; hai trường hợp kia vẫn dùng gói cũ tới ngày gia hạn |
| AC-067-06 | 06 | Tài khoản có gói mua qua website, bấm Mua qua Apple, chọn Để sau | Thấy câu hỏi trước bảng của Apple; chọn Để sau thì không có giao dịch nào |
| AC-067-07 | 07 | Bấm Mua qua Apple ba lần thật nhanh | Chỉ một bảng của Apple, một giao dịch |
| AC-067-08 | 08 | Xem thử một phim tới hết giờ, mua gói thành công | Tự về phim đó, phát tiếp đúng chỗ dừng, có câu Đã mở gói; máy khác cùng tài khoản cũng xem được |
| AC-067-09 | 08 | Mua từ nút Mua gói ở đầu trang chủ; lần khác mua trước từ trang một trận chưa diễn ra | Thấy câu báo có ngày gia hạn; bấm Xong thì về đúng trang chủ, đúng trang trận đó, không có gì tự phát |
| AC-067-10 | 09 | Mở bảng của Apple rồi đóng; sau đó mua bằng cách thanh toán bị từ chối | Lần đầu không có câu báo nào; lần sau thấy câu báo chưa trừ tiền; cả hai lần gói và chu kỳ còn nguyên |
| AC-067-11 | 09 | Bật chặn mua trong ứng dụng ở Thời gian sử dụng rồi bấm mua | Thấy câu nói máy đang chặn và cách mở |
| AC-067-12 | 10 | Mua bằng tài khoản trẻ em trong nhóm Gia đình; phụ huynh duyệt khi app đang đóng | Quản lý gói ghi Chờ duyệt; duyệt xong có thông báo, gói dùng được mà không phải bấm gì |
| AC-067-13 | 10 | Như trên nhưng để quá 24 giờ | Không còn chữ Chờ duyệt, nút mua bật lại |
| AC-067-14 | 11 | Chặn hệ thống MyTV ngay sau khi Apple nhận tiền, tắt app, bỏ chặn, mở lại app | Thấy câu nói đã nhận thanh toán, nút mua tắt; mở lại thì gói tự mở, Apple chỉ trừ tiền một lần |
| AC-067-15 | 11 | Tắt mạng khi bảng của Apple đang xử lý, bật lại sau 1 phút | Thấy câu đang kiểm tra; có mạng thì app tự báo đã mở gói hoặc chưa trừ tiền |
| AC-067-16 | 12 | Tài khoản Apple đang trả gói cho tài khoản MyTV thứ nhất; đăng nhập tài khoản thứ hai, mở màn Xác nhận mua | Thấy ba số cuối của tài khoản thứ nhất, nút mua tắt, không trừ tiền; bấm Chuyển tài khoản thì sang F-009 |
| AC-067-17 | 12, 13 | Có gói Apple còn hạn, xoá hẳn tài khoản MyTV, tạo tài khoản MyTV mới trên cùng máy, mở màn Xác nhận mua, bấm Khôi phục giao dịch | Thấy câu mời khôi phục, nút mua tắt; khôi phục xong thì tài khoản mới có đúng gói và ngày hết hạn đó, Apple không có giao dịch mới |
| AC-067-18 | 13, 14 | Đang có gói, xoá app, cài lại, đăng nhập đúng tài khoản, bấm Khôi phục giao dịch | Thấy tên gói và ngày hết hạn, phát được nội dung cần gói, không có giao dịch mới |
| AC-067-19 | 14 | Bấm Khôi phục giao dịch khi Tài khoản Apple chưa từng mua; khi gói thuộc tài khoản MyTV khác; khi mất mạng; khi là khách | Lần lượt thấy: không có gói nào; gói của tài khoản khác; chưa kiểm tra được; lời mời đăng nhập |
| AC-067-20 | 08 | Xem thử một kênh, tua lại 30 phút, để hết giờ, mua gói thành công | Kênh phát tiếp từ đúng giây đã dừng, vẫn là Tua lại, không nhảy về trực tiếp |

## F-068 Quản lý gói và lịch sử giao dịch

Người dùng biết mình đang có gói gì, tới ngày nào, và đã trả những khoản nào.

### Luồng chính

Bắt đầu khi người dùng bấm Quản lý gói ở trang Tài khoản.

1. App mở màn **Quản lý gói**: gói đang dùng ở trên, lịch sử giao dịch ở dưới.
2. Người dùng đọc trạng thái gói, hoặc bấm Huỷ hoặc đổi gói (F-069).
3. Người dùng bấm một giao dịch để xem chi tiết.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trang Tài khoản, bấm Quản lý gói"] --> T{"Tải được gói?"}
  T -->|"Không"| E1["ER-068-01"] -->|"Thử lại"| T
  T -->|"Mất mạng"| E3["ER-068-03, dữ liệu lần trước"] -->|"Có mạng lại"| T
  T -->|"Được"| G{"Trạng thái gói?"}
  G -->|"Chưa có gói"| T1["TB-068-01"] --> CG["Các gói (F-066)"]
  G -->|"Chờ duyệt, đang ghi nhận, sắp đổi gói"| CD["Ghi đang chờ gì, hoặc ngày bắt đầu (F-067)"]
  G -->|"Đang dùng"| DD["Ghi ngày gia hạn"] --> Q{"Mua qua đâu?"}
  G -->|"Đã tắt gia hạn"| TG["Ghi ngày dùng tới"] --> Q
  G -->|"Thanh toán lỗi, đang chờ"| TL["TB-068-02, vẫn xem được"] --> CN["Cập nhật thanh toán ở Apple"]
  CN -->|"Thu được tiền"| DD
  CN -->|"Hết thời gian chờ"| HH
  G -->|"Hết hạn, đã hoàn tiền"| HH["TB-068-03, TB-068-04"] -->|"Mua lại, xem các gói"| CG
  Q -->|"Apple"| H["Huỷ hoặc đổi gói, Bật lại gia hạn (F-069)"]
  Q -->|"Ngoài Apple"| N["Ghi nơi mua, Cách huỷ gói này (F-069)"]
  A --> L{"Tải được lịch sử?"}
  L -->|"Không"| E2["ER-068-02"] -->|"Thử lại"| L
  L -->|"Chưa có giao dịch"| T7["TB-068-07"]
  L -->|"Có"| D["Danh sách, mới nhất trước"] --> C["Chi tiết, sao chép mã giao dịch"]
```

### Yêu cầu

**Gói đang dùng**

| Mã | Yêu cầu |
|---|---|
| FR-068-01 | Trang Tài khoản có mục Quản lý gói, ghi sẵn tên gói và ngày gia hạn hoặc ngày hết hạn. Khách và hồ sơ trẻ em không thấy mục này. |
| FR-068-02 | Mỗi gói hiện tên, trạng thái, ngày, giá và chu kỳ, mua qua đâu, và quyền lợi như thẻ gói ở F-066. |
| FR-068-03 | Đang dùng thì ghi "Gia hạn ngày …". Đã tắt gia hạn thì ghi "Dùng tới ngày …" và có nút Bật lại gia hạn (F-069). |
| FR-068-04 | Apple không thu được tiền gia hạn thì trạng thái là Đang chờ thanh toán. Người dùng vẫn xem như có gói trong thời gian chờ, dài bao nhiêu lấy từ hệ thống. Thu được tiền thì tự về Đang dùng, quá thời gian chờ thì thành Hết hạn. |
| FR-068-05 | Hết hạn thì ghi ngày hết hạn và có nút Mua lại (F-067). Apple hoàn tiền thì gói dừng ngay và ghi rõ lý do. Chưa có gói thì có nút Xem các gói. |
| FR-068-06 | Gói chờ duyệt, gói đang ghi nhận (F-067) và gói sẽ bắt đầu từ kỳ sau cũng hiện ở đây, ghi rõ đang chờ gì hoặc bắt đầu ngày nào. |
| FR-068-07 | Tài khoản có nhiều gói thì mỗi gói một thẻ, gói còn hạn đứng trước. |
| FR-068-08 | Gói mua ngoài Apple ghi rõ nơi mua (website MyTV, hợp đồng dịch vụ VNPT, cửa hàng ứng dụng khác) và nơi quản lý. Nút của thẻ là Cách huỷ gói này (F-069), không có nút mở phần của Apple. |
| FR-068-09 | App lấy lại trạng thái mỗi lần mở màn và mỗi lần quay lại app. Kéo xuống thì tải lại. |
| FR-068-10 | Gói không tự gia hạn, hoặc đã tắt gia hạn, thì app nhắc trước khi hết hạn 3 ngày, cả ở F-029. |

**Lịch sử giao dịch**

| Mã | Yêu cầu |
|---|---|
| FR-068-11 | Mỗi giao dịch hiện ngày, gói, chu kỳ, số tiền, trạng thái, mua qua đâu; mới nhất trước, cuộn tới cuối thì tải thêm 20 giao dịch. Trạng thái là một trong: Thành công, Chờ duyệt, Đang ghi nhận, Không thành công, Đã hoàn tiền. Có cả giao dịch ngoài Apple; thông tin nào hệ thống không có thì ghi "Không có thông tin". |
| FR-068-12 | Chi tiết giao dịch có mã giao dịch kèm nút sao chép và nút gọi tổng đài (F-077). Cuối màn Quản lý gói có Khôi phục giao dịch (F-067). |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-068-01 | Chưa có gói nào | Màn trống | Bạn chưa có gói nào. Xem các gói để chọn gói hợp với bạn. | Xem các gói |
| TB-068-02 | Apple không thu được tiền gia hạn | Dải báo ở trang Tài khoản và Quản lý gói | Apple chưa thu được tiền gia hạn gói VIP. Cập nhật cách thanh toán trước 18/01/2027 để không mất gói. | Cập nhật thanh toán |
| TB-068-03 | Gói đã hết hạn | Dải báo trong Quản lý gói | Gói VIP đã hết hạn ngày 15/12/2026. | Mua lại |
| TB-068-04 | Apple đã hoàn tiền | Dải báo trong Quản lý gói | Apple đã hoàn tiền gói VIP ngày 30/12/2026 nên gói đã dừng. | Xem các gói |
| TB-068-05 | Đã hẹn đổi gói từ kỳ sau | Dải báo trong Quản lý gói | Từ 15/01/2027 bạn chuyển sang gói VIP. | Không có |
| TB-068-06 | Còn 3 ngày là hết hạn | Thông báo iOS và F-029 | Gói VIP dùng tới 15/01/2027, còn 3 ngày. | Bấm vào thì tới Quản lý gói |
| TB-068-07 | Chưa có giao dịch nào | Màn trống | Chưa có giao dịch nào. | Không có |
| TB-068-08 | Sao chép mã giao dịch | Thông báo ngắn | Đã sao chép mã giao dịch. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-068-01 | Không tải được thông tin gói | Chưa tải được thông tin gói. Gói của bạn không bị ảnh hưởng. | Thử lại |
| ER-068-02 | Không tải được lịch sử | Chưa tải được lịch sử giao dịch. | Thử lại; phần gói vẫn hiện |
| ER-068-03 | Mất mạng | Không có kết nối mạng. Thông tin cập nhật lúc 20:30 ngày 30/12. | Xem dữ liệu lần trước; app tự tải lại khi có mạng |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang Tài khoản, mục Quản lý gói | Chưa có gói, đang dùng, sắp hết hạn, đang chờ thanh toán |
| Quản lý gói | Đang tải, đang dùng, đã tắt gia hạn, đang chờ thanh toán, hết hạn, đã hoàn tiền, chưa có gói, chờ duyệt, đang ghi nhận, sắp đổi gói, gói mua ngoài Apple, nhiều gói, mất mạng, không tải được |
| Lịch sử giao dịch | Chưa có, nhiều giao dịch, đang tải thêm, không tải được |
| Chi tiết giao dịch | Năm trạng thái ở FR-068-11, có và không có đủ thông tin |

Trên iPad cầm ngang, gói ở một bên, lịch sử giao dịch ở bên kia.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-068-01 | 01 | Mở trang Tài khoản khi có gói, khi là khách, khi ở hồ sơ trẻ em | Lần đầu thấy tên gói và ngày; hai lần sau không có mục Quản lý gói |
| AC-068-02 | 02, 03 | Mở màn với gói đang tự gia hạn, rồi với gói đã tắt gia hạn | Đủ tên, giá, chu kỳ, nơi mua, quyền lợi; một gói ghi ngày gia hạn, gói kia ghi ngày dùng tới và có Bật lại gia hạn |
| AC-068-03 | 04 | Cho lần gia hạn thất bại, phát một phim trong gói, rồi sửa cách thanh toán | Thấy câu báo có ngày; phim vẫn phát; Apple thu được tiền thì về Đang dùng |
| AC-068-04 | 04, 05 | Như trên nhưng để quá thời gian chờ | Gói ghi Hết hạn kèm ngày, có nút Mua lại; phim cần gói không phát trọn được nữa |
| AC-068-05 | 05 | Mở màn với tài khoản chưa có gói, rồi với tài khoản vừa được Apple hoàn tiền | Màn trống có Xem các gói; tài khoản kia thấy câu nói gói đã dừng vì hoàn tiền |
| AC-068-06 | 06 | Đặt hạ gói từ kỳ sau, mở Quản lý gói | Thấy gói đang dùng, và câu ghi ngày chuyển sang gói mới |
| AC-068-07 | 07, 08 | Tài khoản có một gói mua qua Apple và một gói mua qua website | Hai thẻ; thẻ thứ hai ghi mua qua website MyTV, có Cách huỷ gói này, không mở phần của Apple |
| AC-068-08 | 09 | Đang mở Quản lý gói, sang Cài đặt của iOS tắt gia hạn, quay lại app | Trạng thái đổi mà không phải mở lại màn |
| AC-068-09 | 10 | Gói đã tắt gia hạn, còn 3 ngày | Có thông báo; bấm vào tới Quản lý gói |
| AC-068-10 | 11 | Mở lịch sử của tài khoản có trên 20 giao dịch, gồm một giao dịch hoàn tiền và một giao dịch qua website | Mỗi dòng đủ sáu mục, mới nhất trước; cuộn thì tải thêm; giao dịch hoàn tiền ghi Đã hoàn tiền |
| AC-068-11 | 12 | Mở một giao dịch, bấm sao chép mã | Dán ra đúng mã; có nút gọi tổng đài; cuối màn Quản lý gói có Khôi phục giao dịch |

## F-069 Huỷ gia hạn

Người dùng tự tắt gia hạn hoặc đổi gói ngay từ app, không phải đi tìm.

### Luồng chính

Bắt đầu khi người dùng bấm Huỷ hoặc đổi gói ở màn Quản lý gói (F-068).

1. App mở phần Gói đăng ký của Apple, nằm trên app.
2. Người dùng huỷ gia hạn, bật lại hoặc đổi gói ở đó, rồi đóng.
3. App lấy lại trạng thái, cập nhật màn Quản lý gói và báo kết quả.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trang Tài khoản"] -->|"Chạm 1"| B["Quản lý gói (F-068)"]
  B --> Q{"Gói mua qua đâu?"}
  Q -->|"Apple, chạm 2"| M{"Mở được phần Gói đăng ký?"}
  M -->|"Không mở được"| E1["ER-069-01"] -->|"Thử lại, hoặc tự vào Cài đặt của iOS"| M
  M -->|"Mất mạng"| E4["ER-069-04"] -->|"Thử lại"| M
  M -->|"Gói của Tài khoản Apple khác"| E2["ER-069-02"] --> TD
  M -->|"Mở được"| P["Phần Gói đăng ký của Apple, nằm trên app"]
  P -->|"Chạm 3: Huỷ gói"| C
  P -->|"Bật lại, đổi gói"| C{"Lấy được trạng thái mới?"}
  P -->|"Đóng, không đổi gì"| B
  C -->|"Không"| E3["ER-069-03"] -->|"Thử lại"| C
  C -->|"Đã tắt gia hạn"| T1["TB-069-01, dùng tới hết kỳ"] --> B
  C -->|"Đã bật lại"| T2["TB-069-02"] --> B
  C -->|"Đã đổi gói"| T3["TB-069-03, TB-069-04"] --> B
  Q -->|"Ngoài Apple"| N["Cách huỷ gói này: TB-069-05, TB-069-06, TB-069-07"] --> TD["Gọi tổng đài (F-077), sao chép ID tài khoản"]
```

### Yêu cầu

**Gói mua qua Apple**

| Mã | Yêu cầu |
|---|---|
| FR-069-01 | Nút Huỷ hoặc đổi gói nằm ngay dưới thông tin gói trong Quản lý gói, thấy được mà không phải cuộn. |
| FR-069-02 | Bấm nút thì mở ngay phần Gói đăng ký của Apple mà không rời app. App không hỏi lý do, không mời giữ gói, không chen thêm màn nào. |
| FR-069-03 | Từ trang Tài khoản tới lúc bấm Huỷ trong phần của Apple là tối đa ba lần chạm. |
| FR-069-04 | Đóng phần của Apple thì app cập nhật trạng thái trong 5 giây và báo kết quả. Không đổi gì thì không báo gì. |
| FR-069-05 | Tắt gia hạn xong thì gói vẫn dùng đủ quyền lợi tới hết kỳ đã trả. Nút đổi thành Bật lại gia hạn, mở cùng phần của Apple. |
| FR-069-06 | Đổi gói trong phần của Apple thì ngày hiệu lực theo F-067, Quản lý gói hiện đúng gói và ngày đó. |
| FR-069-07 | Huỷ ở nơi khác (Cài đặt của iOS, App Store, máy khác) thì lần mở app sau trạng thái tự đúng. |

**Gói mua ngoài Apple**

| Mã | Yêu cầu |
|---|---|
| FR-069-08 | Nút ghi "Cách huỷ gói này". Bấm vào thì thấy gói mua ở đâu, từng bước huỷ ở nơi đó, nút gọi tổng đài (F-077) và ID tài khoản có nút sao chép. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-069-01 | Vừa tắt gia hạn | Thông báo ngắn; câu này cũng nằm lại trên thẻ gói | Đã tắt gia hạn, dùng tới ngày 15/01/2027. | Không có |
| TB-069-02 | Vừa bật lại gia hạn | Thông báo ngắn | Đã bật lại gia hạn. Kỳ kế tiếp trừ tiền ngày 15/01/2027. | Không có |
| TB-069-03 | Vừa nâng gói | Thông báo ngắn | Đã mở gói VIP Max. | Không có |
| TB-069-04 | Vừa hạ gói hoặc đổi chu kỳ | Thông báo ngắn | Đã đổi. Gói VIP bắt đầu từ ngày 15/01/2027. | Không có |
| TB-069-05 | Bấm Cách huỷ, gói mua qua website | Hộp báo | Gói này mua qua website MyTV. Để huỷ, đăng nhập website MyTV bằng tài khoản này, mở Quản lý gói, chọn Huỷ gia hạn. | Gọi tổng đài, Sao chép ID, Đóng |
| TB-069-06 | Bấm Cách huỷ, gói mua qua cửa hàng ứng dụng khác | Hộp báo | Gói này mua trên điện thoại Android. Để huỷ, mở cửa hàng ứng dụng trên máy đó, vào phần gói đăng ký, chọn MyTV rồi huỷ. | Gọi tổng đài, Sao chép ID, Đóng |
| TB-069-07 | Bấm Cách huỷ, gói theo hợp đồng | Hộp báo | Gói này đi kèm hợp đồng dịch vụ VNPT. Gọi tổng đài và đọc ID tài khoản để đổi hoặc huỷ. | Gọi tổng đài, Sao chép ID, Đóng |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-069-01 | Không mở được phần của Apple | Chưa mở được phần Gói đăng ký của Apple. Bạn cũng huỷ được trong Cài đặt của iOS: bấm tên bạn, chọn Gói đăng ký, chọn MyTV. | Thử lại, làm theo hướng dẫn |
| ER-069-02 | Gói mua bằng Tài khoản Apple khác với tài khoản trên máy này | Gói này mua bằng một Tài khoản Apple khác. Huỷ trên máy đang dùng Tài khoản Apple đó. | Làm trên máy kia, gọi tổng đài (F-077) |
| ER-069-03 | Đóng phần của Apple mà chưa lấy được trạng thái | Chưa cập nhật được trạng thái gói. Thay đổi bạn vừa làm với Apple vẫn được giữ. | Thử lại; lần mở sau app tự cập nhật |
| ER-069-04 | Mất mạng | Không có kết nối mạng. Cần có mạng để mở phần Gói đăng ký. | Thử lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Quản lý gói | Có nút Huỷ hoặc đổi gói, đang cập nhật sau khi đóng phần của Apple, đã tắt gia hạn, chưa cập nhật được |
| Cách huỷ gói này | Mua qua website, mua qua cửa hàng ứng dụng khác, theo hợp đồng |

Phần Gói đăng ký là giao diện của Apple, không phải vẽ.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-069-01 | 01, 02, 03 | Có gói mua qua Apple; từ trang Tài khoản, đếm số lần chạm tới khi bấm Huỷ gói | Quản lý gói, Huỷ hoặc đổi gói, Huỷ gói: ba lần chạm; không cuộn, không thấy câu hỏi hay lời mời nào, không rời app |
| AC-069-02 | 04, 05 | Huỷ trong phần của Apple rồi đóng, sau đó phát một phim trong gói | Trong 5 giây thấy "Đã tắt gia hạn, dùng tới ngày …" với đúng ngày; phim vẫn phát trọn; nút là Bật lại gia hạn |
| AC-069-03 | 04 | Mở phần của Apple rồi đóng, không đổi gì | Không có câu báo nào, thẻ gói như cũ |
| AC-069-04 | 05 | Bấm Bật lại gia hạn và bật lại | Thẻ gói ghi lại ngày gia hạn |
| AC-069-05 | 06 | Nâng gói trong phần của Apple; lần khác thì hạ gói | Nâng: gói mới dùng được ngay. Hạ: vẫn gói cũ, có ghi ngày chuyển |
| AC-069-06 | 07 | Đóng app, huỷ trong Cài đặt của iOS, mở lại app | Quản lý gói ghi đã tắt gia hạn |
| AC-069-07 | 08 | Mở Cách huỷ gói này với gói mua qua website, rồi với gói theo hợp đồng | Mỗi gói một hướng dẫn đúng nơi mua; gọi tổng đài và sao chép ID đều chạy; không mở phần của Apple |
| AC-069-08 | 02 | Tắt mạng rồi bấm Huỷ hoặc đổi gói; bật mạng, bấm Thử lại | Thấy câu cần có mạng; sau đó mở được phần của Apple |

## F-072 Nội dung cần gói

Người xem biết trước khi bấm mình xem được nội dung này không, và nếu chưa thì cần gì. Tính năng này giữ luật quyền xem cho cả app. Phim sắp phát hành thì nút theo F-038.

### Luồng chính

Bắt đầu khi app hiện một nội dung: phim, tập, kênh, trận đấu.

1. App hỏi hệ thống quyền xem của tài khoản với nội dung đó, rồi hiện nhãn và nút chính tương ứng.
2. Người xem bấm nút chính. App kiểm lại quyền xem.
3. Đủ quyền thì phát. Chưa đủ thì app mời đăng nhập, cho xem thử hoặc mở phần mua gói.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở trang phim, trang sự kiện: chỉ có nút chính"] --> BT{"Hồ sơ có bản tải còn hạn?"}
  Z["Bấm kênh, tập, thẻ Xem tiếp, highlight: các nút nằm trong Màn quyền xem trên hình"] --> BT
  BT -->|"Có, kể cả khi gói hết hạn hoặc mất mạng"| XB["Xem ngay, Xem tiếp"] -->|"Bấm, hỏi mã khoá (F-017)"| PB["Phát bản trong máy (F-043)"]
  BT -->|"Không"| K{"Kiểm được quyền xem?"}
  K -->|"Không"| E1["ER-072-01, không hiện Mua gói"] -->|"Thử lại"| K
  K -->|"Được"| L{"Loại nội dung?"}
  L -->|"Miễn phí"| X["Xem ngay, Xem tiếp; phim bộ kèm số tập (F-038)"]
  L -->|"Miễn phí nhãn T16, T18, người xem là khách"| D["Đăng nhập để xem"]
  L -->|"Sự kiện chưa diễn ra"| SK{"Miễn phí, hoặc có gói phù hợp?"}
  SK -->|"Phải"| NH["Không có nút phát; câu báo (F-056), nút nhắc (F-037)"]
  SK -->|"Không, kể cả khách: TB-072-06"| MG
  L -->|"Cần gói"| N{"Người xem?"}
  N -->|"Khách"| D -->|"Bấm"| I["Mời đăng nhập (F-011)"] --> K
  N -->|"Có gói phù hợp"| X
  N -->|"Chưa có gói; gói thiếu nội dung này hoặc không dùng được trên máy này thì chữ là Nâng cấp gói"| P{"Còn phút xem thử?"}
  P -->|"Còn"| T["Xem thử 15 phút; nút phụ Mua gói, hồ sơ trẻ em thì ẩn"]
  P -->|"Hết, hồ sơ trẻ em"| TE["Cần gói để xem, bấm thì báo theo F-016"]
  P -->|"Hết"| MG["Mua gói VIP"]
  T -->|"Bấm Mua gói"| CG["Các gói (F-066)"]
  T -->|"Bấm Xem thử"| V
  MG -->|"Không có tên gói"| E2["ER-072-02"] --> CG
  MG -->|"Không gói nào bán trong app"| E3["ER-072-03"] --> TD["Tổng đài (F-077), nội dung khác"]
  MG --> MU["Mua gói (F-067), khách đăng nhập trước"] -->|"Mua xong, nút đổi ngay"| K
  X -->|"Bấm"| V{"Kiểm lại nhãn độ tuổi, quyền xem, mã khoá (F-017), số máy (F-074)"}
  V -->|"Phim chưa có nhãn độ tuổi"| E4["ER-053-01"]
  V -->|"Đủ"| PH["Phát, hoặc xem thử (F-103)"]
  V -->|"Quyền vừa đổi, TB-072-08"| K
  PH -->|"Kênh hết chương trình mà gói đã hết hạn; nội dung vừa chuyển sang cần gói"| Z
```

### Yêu cầu

**Nút chính, nội dung miễn phí**

| Mã | Yêu cầu |
|---|---|
| FR-072-01 | Mọi người xem, kể cả khách: nút chính "Xem ngay"; đang xem dở thì "Xem tiếp". Không có nút phụ. Riêng khách mở nhãn T16, T18 thì nút chính là "Đăng nhập để xem". |

**Nút chính, sự kiện chưa diễn ra (F-056)**

| Mã | Yêu cầu |
|---|---|
| FR-072-02 | Sự kiện cần gói, người xem chưa có gói phù hợp: nút chính "Mua gói" kèm tên gói như FR-072-05, đang có gói khác thì "Nâng cấp gói" như FR-072-06. Mua trước được, chưa có xem thử. Khách cũng thấy "Mua gói", bấm thì đăng nhập (F-011) rồi mới tới màn mua. Người đã có gói phù hợp, và sự kiện miễn phí: không có nút phát hay nút mua, chỉ có câu báo của F-056 và nút nhắc (F-037). |

**Nút chính, nội dung cần gói**

| Mã | Yêu cầu |
|---|---|
| FR-072-03 | Khách: nút chính "Đăng nhập để xem", không có nút phụ. Bấm thì theo F-011. |
| FR-072-04 | Đã đăng nhập, chưa có gói, còn phút xem thử: nút chính "Xem thử 15 phút", đã dùng một phần thì ghi số phút còn lại, làm tròn lên, ví dụ "Xem thử 8 phút". Nút phụ "Mua gói". |
| FR-072-05 | Đã đăng nhập, chưa có gói, hết phút xem thử: nút chính "Mua gói" kèm tên gói rẻ nhất xem được nội dung này trên máy đang dùng, ví dụ "Mua gói VIP". Không có nút phụ. |
| FR-072-06 | Đang có gói nhưng gói đó không có nội dung này, hoặc không xem được trên loại máy đang dùng: như FR-072-04 và FR-072-05, chữ "Mua gói" đổi thành "Nâng cấp gói", ví dụ "Nâng cấp gói VIP Max". App ghi rõ gói đang dùng thiếu gì. |
| FR-072-07 | Có gói phù hợp: "Xem ngay"; đang xem dở thì "Xem tiếp". Gói đã tắt gia hạn mà còn hạn, hoặc đang chờ thanh toán (F-068), vẫn tính là có gói. Gói chờ duyệt hoặc hết hạn thì tính là chưa có gói.<br>**Hồ sơ có bản tải còn hạn của nội dung này (F-043)**: nút chính là "Xem ngay" hoặc "Xem tiếp" và phát bản trong máy, kể cả khi gói đã hết hạn hoặc mất mạng. App bỏ qua bước kiểm quyền xem và số máy, vẫn hỏi mã khoá (F-017). |
| FR-072-08 | Hồ sơ trẻ em: "Xem ngay", "Xem tiếp", "Xem thử" như trên. Nút phụ Mua gói và Nâng cấp gói ẩn. Hết phút xem thử thì nút chính ghi "Cần gói để xem", bấm vào thì app báo theo F-016. Tên gói trong mọi câu chỉ là chữ, không bấm được. Bấm mức hình mà gói không có thì câu báo không có nút mua. Dải báo gói hết hạn không có nút Mua lại. |
| FR-072-09 | Phim bộ: quyền xem tính theo tập mà nút chính sẽ phát, tập nào do F-038 quyết định. "Xem ngay" và "Xem tiếp" ghi thêm số tập, ví dụ "Xem ngay Tập 1", "Xem tiếp Tập 5"; các nút khác không ghi số tập. Phim ngắn nhiều tập (F-060) thì số phút trên nút Xem thử là của cả bộ (F-103). |

**Nhãn và tên gói**

| Mã | Yêu cầu |
|---|---|
| FR-072-10 | Trước khi bấm, thẻ nội dung (F-022) có một nhãn: "Miễn phí", "Cần gói", hoặc "Có tập miễn phí" cho phim bộ có cả hai loại tập. Tài khoản đã có gói thì chỉ còn nhãn "Cần gói" ở nội dung mà gói đó không xem được. |
| FR-072-11 | Trang nội dung cần gói mà người xem chưa có gói phù hợp thì ghi tên mọi gói xem được, gói rẻ trước; bấm vào thì tới trang Các gói (F-066). Nút không kèm tên gói cũng tới đó, nút kèm tên gói thì tới thẳng màn mua gói đó (F-067). Bấm mức chất lượng mà gói không có (F-098) thì hiện gói có mức đó, phim vẫn phát ở mức cũ. |

**Khi bấm phát**

| Mã | Yêu cầu |
|---|---|
| FR-072-12 | Mỗi lần bấm phát, app kiểm lại theo thứ tự: phim đã có nhãn độ tuổi chưa (ER-053-01), quyền xem, mã khoá (F-017), số máy xem cùng lúc (F-074). Quyền xem khác với nút đang hiện thì nút đổi theo và app làm theo quyền mới. Bản đã tải thì theo FR-072-07.<br>**Gói hết hạn giữa lúc đang xem**: vẫn xem hết phim, tập, trận hoặc chương trình đang chiếu. Chương trình xem lại hết thì không tự sang chương trình kế. Kênh hết chương trình đang chiếu thì app kiểm lại, không còn quyền thì dừng và hiện Màn quyền xem; lịch không có giờ kết thúc thì cứ 60 phút kiểm lại một lần.<br>**Nội dung đang xem chuyển từ miễn phí sang cần gói**: người đã đăng nhập mà chưa có gói phù hợp thì app dừng và hiện Màn quyền xem; khách thì theo ER-011-01. |
| FR-072-13 | Chỗ nào bấm là phát ngay mà chưa có gói phù hợp, như kênh, tập phim, thẻ Xem tiếp (F-021), highlight (F-058), thì app hiện **Màn quyền xem** ngay trên hình, có đúng các nút ở trên, không tự bắt đầu xem thử. Mở trang phim hay trang sự kiện thì chỉ có nút chính, không có màn này. Đóng màn thì nội dung đang xem trước đó phát tiếp; không có thì ở lại trang của nội dung, nút như trên. Phim ngắn đang xem thử thì theo FR-103-12. Khách thì theo F-011; đăng nhập xong mà chưa có gói phù hợp thì vào xem thử luôn (FR-002-20). |
| FR-072-14 | Mua gói xong thì nút và nhãn ở mọi trang đổi ngay, không phải tải lại. Chưa kiểm được quyền xem thì app không hiện nút Mua gói hay Nâng cấp gói. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-072-01 | Mở thẳng nội dung cần gói, còn phút xem thử | Hộp hỏi trên hình (Màn quyền xem) | Nội dung này cần gói VIP. Bạn có 15 phút xem thử. | Xem thử 15 phút, Mua gói, Đóng |
| TB-072-02 | Mở thẳng nội dung cần gói, hết phút xem thử | Hộp hỏi trên hình (Màn quyền xem) | Bạn đã dùng hết 15 phút xem thử. Mua gói VIP để xem trọn. | Mua gói VIP, Đóng |
| TB-072-03 | Gói đang dùng không có nội dung này | Dải báo trên nút chính; trong Màn quyền xem thì thay câu đầu | Gói VIP của bạn không có nội dung này. Gói VIP Max thì có. | Nút theo FR-072-06 |
| TB-072-04 | Gói đang dùng không xem được trên loại máy này | Dải báo trên nút chính; trong Màn quyền xem thì thay câu đầu | Gói VIP của bạn chỉ xem được trên điện thoại. Gói VIP Max xem được trên máy tính bảng. | Nút theo FR-072-06 |
| TB-072-05 | Trang nội dung cần gói, người xem chưa có gói phù hợp | Chữ dưới ô nút chính | Có trong gói VIP, VIP Max. | Bấm vào thì mở Các gói; hồ sơ trẻ em thì chỉ là chữ |
| TB-072-06 | Trang sự kiện cần gói chưa diễn ra, chưa có gói phù hợp | Dải báo trên nút chính | Sự kiện chưa bắt đầu nên chưa xem thử được. Mua trước gói VIP để xem ngay khi bắt đầu. | Nút theo FR-072-02 |
| TB-072-07 | Bấm mức chất lượng mà gói không có | Hộp hỏi | Mức 4K có trong gói VIP Max. | Nâng cấp gói VIP Max, Để sau; hồ sơ trẻ em chỉ có Đóng |
| TB-072-08 | Gói vừa hết hạn khi bấm phát, hoặc kênh hết chương trình mà gói đã hết hạn | Dải báo trên nút chính; trong Màn quyền xem thì thay câu đầu | Gói VIP đã hết hạn ngày 30/12/2026. | Mua lại; hồ sơ trẻ em không có nút này |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-072-01 | Không kiểm được quyền xem vì mất mạng hoặc hệ thống lỗi, và nội dung này không có bản tải còn hạn | Chưa kiểm tra được quyền xem. Gói của bạn không bị ảnh hưởng. | Thử lại, mở Tải xuống (NFR-10) |
| ER-072-02 | Không lấy được tên gói | Nội dung này cần gói. | Bấm nút chính, lúc này chỉ ghi "Mua gói" hoặc "Nâng cấp gói", để xem các gói (F-066) |
| ER-072-03 | Không gói nào bán trong app xem được nội dung này | Nội dung này chưa mua được trong app. | Gọi tổng đài (F-077), xem nội dung khác |

Nội dung bị gỡ hoặc không xem được ở khu vực này thì theo F-044.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang nội dung, nút chính | Đang kiểm quyền xem, Xem ngay, Xem tiếp, Xem ngay Tập 1, Xem tiếp Tập 5, Đăng nhập để xem, Xem thử 15 phút, Xem thử còn 8 phút, Mua gói VIP, Nâng cấp gói (còn và hết phút xem thử), Cần gói để xem, gói hết hạn mà còn bản tải, hồ sơ trẻ em, không kiểm được |
| Trang sự kiện chưa diễn ra | Mua gói VIP (chưa có gói, khách), Nâng cấp gói, đã có gói, sự kiện miễn phí |
| Màn quyền xem trên trình phát | Còn phút xem thử, hết phút, gói thiếu nội dung, gói không dùng được trên máy này; dọc và ngang |
| Thẻ nội dung | Miễn phí, Cần gói, Có tập miễn phí, không nhãn |
| Hộp giới thiệu gói theo mức chất lượng | Mặc định, hồ sơ trẻ em |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-072-01 | 01 | Mở một phim miễn phí nhãn P khi là khách, khi chưa có gói, khi có gói; xem dở rồi mở lại bằng tài khoản | Cả ba lần nút là Xem ngay và phát được; xem dở thì là Xem tiếp |
| AC-072-02 | 01 | Mở phim miễn phí nhãn T18 khi là khách, rồi khi đã đăng nhập | Khách thấy Đăng nhập để xem; đăng nhập rồi thấy Xem ngay |
| AC-072-03 | 02 | Mở trang một trận cần gói chưa diễn ra khi chưa có gói, khi có gói không xem được trận, khi có gói xem được | Lần lượt: Mua gói VIP; Nâng cấp gói kèm tên gói; không có nút phát hay nút mua, chỉ có câu gói xem được trận và nút nhắc. Không lần nào có Xem thử |
| AC-072-04 | 02 | Như trên khi là khách, bấm nút chính, đăng nhập bằng tài khoản chưa có gói, mua gói; chờ tới giờ | Nút là Mua gói VIP; đăng nhập xong thì tới màn mua gói đó; mua xong thì trang trận không còn nút mua, tới giờ trận phát mà không hỏi mua |
| AC-072-05 | 03 | Là khách, mở một phim cần gói và bấm nút chính | Nút là Đăng nhập để xem, không có Mua gói; bấm thì thấy lời mời đăng nhập |
| AC-072-06 | 04 | Chưa có gói, mở một phim cần gói; xem thử 7 phút, thoát ra | Nút là Xem thử 15 phút và Mua gói; sau đó là Xem thử 8 phút |
| AC-072-07 | 05 | Xem thử hết 15 phút, thoát ra; phim có trong hai gói | Nút là Mua gói kèm tên gói rẻ hơn, không còn Xem thử |
| AC-072-08 | 06 | Có gói thấp, mở nội dung của gói cao, trước và sau khi dùng hết phút xem thử | Trước: Xem thử 15 phút và Nâng cấp gói. Sau: Nâng cấp gói kèm tên gói cao. Cả hai lần có câu nói gói đang dùng không có nội dung này |
| AC-072-09 | 06 | Có gói chỉ dành cho điện thoại, mở cùng một phim trên iPhone rồi trên iPad | iPhone: Xem ngay. iPad: có Nâng cấp gói và câu nói gói chỉ xem được trên điện thoại |
| AC-072-10 | 07 | Có gói phù hợp; thử khi đang tự gia hạn, khi đã tắt gia hạn mà còn hạn, khi đang chờ thanh toán, khi đã hết hạn | Ba lần đầu: Xem ngay. Hết hạn: nút như người chưa có gói |
| AC-072-11 | 08 | Ở hồ sơ trẻ em của tài khoản chưa có gói, mở phim thiếu nhi cần gói, trước và sau khi hết phút xem thử | Trước: chỉ có Xem thử. Sau: Cần gói để xem, bấm thì thấy câu báo của F-016; không lúc nào có nút mua |
| AC-072-12 | 09, 10 | Phim bộ có tập 1 miễn phí, tập 2 cần gói; chưa có gói, xem hết tập 1 | Thẻ ghi Có tập miễn phí; nút đầu là Xem ngay Tập 1, xong tập 1 thì nút thành Xem thử 15 phút |
| AC-072-13 | 09 | Có gói phù hợp, xem dở tập 5 của một phim bộ, thoát ra rồi mở lại trang phim | Nút là Xem tiếp Tập 5 |
| AC-072-14 | 10 | So một dải nội dung khi chưa có gói và sau khi có gói xem được tất cả | Lần đầu thẻ nào cũng có nhãn Miễn phí, Cần gói hoặc Có tập miễn phí; lần sau không còn nhãn Cần gói |
| AC-072-15 | 11 | Trên trang phim cần gói, bấm tên gói, bấm Mua gói, bấm Mua gói VIP | Hai lần đầu tới trang Các gói; lần cuối tới thẳng màn mua gói VIP |
| AC-072-16 | 11 | Đang phát, bấm mức 4K khi gói không có | Thấy tên gói có 4K; phim vẫn phát; bấm Để sau thì không đổi gì |
| AC-072-17 | 12 | Mở trang phim khi còn gói, cho gói hết hạn, rồi bấm Xem ngay | Phim không phát theo quyền cũ; thấy câu gói đã hết hạn và nút mới |
| AC-072-18 | 12 | Cho gói hết hạn khi đang xem giữa phim | Phim phát tới hết; mở lại thì theo quyền mới |
| AC-072-19 | 13 | Đang xem kênh miễn phí, chọn một kênh cần gói khi chưa có gói, rồi đóng màn | Thấy Màn quyền xem, số phút xem thử chưa bị trừ; đóng lại thì kênh cũ phát tiếp |
| AC-072-20 | 14 | Mua gói từ trang một phim, rồi xem trang chủ và trang phim khác đã mở trước đó | Nút và nhãn đã đổi ở mọi trang mà không tải lại |
| AC-072-21 | 14 | Có gói phù hợp, chặn hệ thống rồi mở trang một phim chưa tải về máy | Thấy câu chưa kiểm tra được và Thử lại; không thấy Mua gói |
| AC-072-22 | 07, 12 | Hồ sơ có bản tải còn hạn của một phim cần gói, đã đặt mã khoá; gói hết hạn, máy khác đang xem đủ số máy; mở trang phim và bấm nút chính khi có mạng, rồi khi mất mạng | Nút là Xem ngay hoặc Xem tiếp; app chỉ hỏi mã khoá rồi phát bản trong máy; không có câu nào về gói hay số máy |
| AC-072-23 | 12 | Cho gói hết hạn khi đang xem kênh, một kênh có lịch và một kênh mà lịch không có giờ kết thúc | Kênh có lịch: xem hết chương trình đang chiếu rồi dừng, hiện Màn quyền xem. Kênh kia: chậm nhất 60 phút thì như vậy |
| AC-072-24 | 12 | Cho gói hết hạn khi đang xem lại một chương trình, xem tới hết | Chương trình phát tới hết; app không tự sang chương trình kế |
| AC-072-25 | 12 | Đã đăng nhập, chưa có gói, đang xem một kênh miễn phí thì kênh đó chuyển sang cần gói | Hình và tiếng dừng, Màn quyền xem hiện ra, chưa trừ phút xem thử |
| AC-072-26 | 12 | Mở một phim cần gói chưa có nhãn độ tuổi, bấm Xem thử | Thấy câu của ER-053-01, không thấy lời mời mua gói; số phút xem thử còn nguyên |
| AC-072-27 | 13 | Chưa có gói; bấm một tập cần gói, một thẻ Xem tiếp, một highlight cần gói; rồi mở trang một phim và trang một trận đang diễn ra | Ba lần đầu thấy Màn quyền xem, chưa phát, chưa trừ phút. Hai trang sau chỉ có nút chính, không có màn đó |
| AC-072-28 | 08 | Ở hồ sơ trẻ em, bấm tên gói ở trang phim; bấm mức hình mà gói không có; cho gói hết hạn rồi bấm phát | Tên gói không bấm được; hai câu báo không có nút mua, nâng cấp hay Mua lại |

## F-074 Giới hạn thiết bị

Người dùng biết gói cho mấy máy, và khi đủ máy thì tự chọn được máy nào nhường.

### Luồng chính

**Đăng nhập máy mới khi đã đủ số máy đăng nhập**: theo F-002 và F-010.

**Phát khi đã đủ số máy xem cùng lúc**, bắt đầu khi một nội dung cần gói sắp phát, do người xem bấm hay do app tự chạy.

1. App hỏi hệ thống tài khoản đang xem trên mấy máy.
2. Đã đủ thì app hiện màn **Đang xem trên máy khác**, liệt kê máy nào đang xem gì.
3. Người xem bấm Dừng máy đó và xem ở đây. Máy kia dừng, máy này phát.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Đăng nhập trên máy mới"] --> D{"Đủ số máy đăng nhập?"}
  D -->|"Chưa"| V["Vào app"]
  D -->|"Đủ"| G["Gỡ bớt tới khi đủ chỗ (F-002, F-010)"] --> V
  V --> P["Bấm phát nội dung cần gói, hoặc app tự sang nội dung cần gói"]
  P --> K{"Đủ số máy xem cùng lúc?"}
  K -->|"Chưa"| PH["Phát"]
  K -->|"Không kiểm được"| E2["ER-074-02, vẫn cho xem"] --> PH
  E2 -->|"Sau 1 phút"| K
  K -->|"Đủ"| L{"Tải được danh sách máy?"}
  L -->|"Không"| E3["ER-074-03"] -->|"Thử lại"| L
  L -->|"Được"| M["TB-074-01, TB-074-02, TB-074-04"]
  M -->|"Dừng máy đó và xem ở đây"| S{"Dừng được?"}
  S -->|"Không"| E1["ER-074-01"] --> M
  S -->|"Được, máy này"| PH
  S -->|"Được, máy kia"| B["Dừng, TB-074-03"]
  B -->|"Xem tiếp ở đây"| K
  B -->|"Đóng"| X
  M -->|"Nâng cấp gói, Mua gói"| N["Các gói (F-066)"]
  M -->|"Đóng"| X["Về trang nội dung"]
  PH -->|"Dừng phát hoặc mất kết nối quá 2 phút"| R["Không còn tính là đang xem"] -->|"Phát tiếp, do bấm hay app tự chạy"| K
  P2["Nội dung miễn phí, video ngắn lẻ, đã tải xuống"] --> PH
  HG["Đổi sang gói ít máy hơn, gói hết hạn"] --> GI["Không máy nào bị đăng xuất, nội dung đang phát không bị cắt"]
  GI -->|"Đăng nhập thêm máy mới"| D
  GI -->|"Nội dung kế, hoặc lần phát tiếp sau"| K
```

### Yêu cầu

**Hai giới hạn**

| Mã | Yêu cầu |
|---|---|
| FR-074-01 | Mỗi gói có hai con số riêng, lấy từ hệ thống: số máy đăng nhập và số máy xem cùng lúc. Trang gói (F-066) và Quản lý gói (F-068) ghi thành hai dòng, ví dụ "Đăng nhập tối đa 5 máy", "Xem cùng lúc 2 máy". |
| FR-074-02 | Số máy đăng nhập chỉ kiểm khi đăng nhập, theo F-002 và F-010. Điện thoại, máy tính bảng, TV và website tính chung. Một máy dùng nhiều hồ sơ vẫn là một máy. |
| FR-074-03 | Số máy xem cùng lúc được kiểm mỗi khi bắt đầu một nội dung cần gói, kể cả xem thử, dù người xem bấm hay app tự chạy sang. Đủ máy thì app dừng và hiện TB-074-01, TB-074-02 hoặc TB-074-04. Nội dung miễn phí, video ngắn lẻ (F-059) và nội dung đã tải xuống không tính; tập cần gói của phim ngắn nhiều tập (F-060) thì tính. |
| FR-074-04 | Một máy tính là đang xem khi nội dung đang phát, kể cả khi thu nhỏ (F-102) hoặc chỉ nghe tiếng lúc màn khoá đang bật (FR-044-11). Nội dung đã dừng (bấm dừng, rời app, khoá máy) hoặc máy mất kết nối, quá 2 phút thì không tính nữa; sau đó phát tiếp, dù bấm hay app tự chạy, thì kiểm lại như FR-074-03. |

**Khi đã đủ số máy xem cùng lúc**

| Mã | Yêu cầu |
|---|---|
| FR-074-05 | App liệt kê từng máy đang xem: tên máy, loại máy, tên nội dung, bắt đầu lúc mấy giờ. Mỗi máy có nút "Dừng máy đó và xem ở đây". |
| FR-074-06 | Bấm nút thì không hỏi lại: máy kia dừng trong 10 giây, máy này phát. Máy kia vừa tự dừng thì máy này phát luôn. |
| FR-074-07 | Có gói cho xem cùng lúc nhiều máy hơn thì màn có thêm nút Nâng cấp gói (F-066). Hồ sơ trẻ em không thấy nút này. |

**Máy bị dừng**

| Mã | Yêu cầu |
|---|---|
| FR-074-08 | Hình dừng, vị trí đang xem được ghi lại, máy vẫn đăng nhập. App nói máy nào vừa bắt đầu xem. Bấm Xem tiếp ở đây thì kiểm lại như lần bấm phát mới. |

**Khi gói đổi**

| Mã | Yêu cầu |
|---|---|
| FR-074-09 | Khi gói mới cho ít máy hơn có hiệu lực (F-067), hoặc gói hết hạn, thì các máy đang đăng nhập không bị đăng xuất. Đăng nhập thêm máy mới thì phải gỡ bớt tới khi đủ chỗ theo con số mới (FR-010-08). |
| FR-074-10 | Số máy xem cùng lúc theo gói mới áp dụng từ lần kiểm sau (FR-074-03, FR-074-04). Nội dung đang phát không bị cắt. |

**Khi chưa có gói**

| Mã | Yêu cầu |
|---|---|
| FR-074-11 | Tài khoản chưa có gói cũng có hai con số của FR-074-01, lấy từ hệ thống: số máy đăng nhập, kiểm như FR-074-02; số máy xem cùng lúc, kiểm khi xem thử (F-103). Đủ máy xem cùng lúc thì câu báo không ghi tên gói, nút Nâng cấp gói đổi thành Mua gói. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-074-01 | Bắt đầu hoặc phát tiếp khi đã đủ, gói cho nhiều máy | Hộp hỏi trên hình | Gói VIP Max xem cùng lúc được 2 máy và cả 2 đang xem. Chọn một máy để dừng. | Dừng máy đó và xem ở đây, Nâng cấp gói, Đóng |
| TB-074-02 | Bắt đầu hoặc phát tiếp khi đã đủ, gói cho một máy | Hộp hỏi trên hình | Gói VIP chỉ xem trên 1 máy một lúc. Tài khoản đang xem trên TV phòng khách. | Dừng máy đó và xem ở đây, Nâng cấp gói, Đóng |
| TB-074-03 | Máy này bị dừng | Hộp báo trên hình | Đã dừng vì tài khoản vừa bắt đầu xem trên iPad. | Xem tiếp ở đây, Đóng |
| TB-074-04 | Bấm Xem thử khi đã đủ, chưa có gói | Hộp hỏi trên hình | Tài khoản đang xem thử trên đủ số máy cho phép. Chọn một máy để dừng. | Dừng máy đó và xem ở đây, Mua gói, Đóng |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-074-01 | Không dừng được máy đã chọn | Chưa dừng được máy đó. | Thử lại, chọn máy khác |
| ER-074-02 | Không kiểm được số máy đang xem | Không hiện gì, nội dung vẫn phát | Xem bình thường; app kiểm lại sau 1 phút, lúc đó đủ máy thì dừng và hiện TB-074-01 |
| ER-074-03 | Đã đủ máy nhưng không tải được danh sách | Tài khoản đang xem trên đủ số máy của gói. Chưa tải được danh sách máy. | Thử lại, Đóng |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Đang xem trên máy khác | Một máy, nhiều máy, có và không có Nâng cấp gói, chưa có gói, đang dừng máy kia, không dừng được, không tải được danh sách; dọc và ngang |
| Trình phát | Bị dừng từ máy khác |

Trên iPad, danh sách máy nằm trong một khung giữa hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-074-01 | 01 | Mở trang gói và Quản lý gói của gói VIP Max | Cả hai nơi có hai dòng riêng: đăng nhập tối đa 5 máy, xem cùng lúc 2 máy |
| AC-074-02 | 02, 03 | Gói 5 máy đăng nhập, 2 máy xem cùng lúc; đăng nhập đủ 5 máy, chưa máy nào xem | Cả 5 máy vào được, không thấy câu nào về xem cùng lúc; máy thứ 6 phải gỡ bớt khi đăng nhập |
| AC-074-03 | 03 | Hai máy đang xem nội dung cần gói; máy thứ ba mở một phim miễn phí, một video ngắn lẻ trong Shorts, một phim đã tải | Cả ba đều phát, không bị hỏi |
| AC-074-04 | 04 | Hai máy đang xem; một máy thu nhỏ hình, máy thứ ba bấm phát | Máy thứ ba thấy danh sách, có cả máy đang thu nhỏ |
| AC-074-05 | 04 | Hai máy đang xem; khoá một máy rồi bấm phát trên màn khoá để nghe tiếng, chờ hơn 2 phút, máy thứ ba bấm phát | Máy thứ ba thấy danh sách, có cả máy đang nghe trên màn khoá |
| AC-074-06 | 04 | Hai máy đang xem; một máy tắt tự thu nhỏ rồi rời app, chờ hơn 2 phút, máy thứ ba bấm phát | Máy thứ ba phát luôn |
| AC-074-07 | 05 | Hai máy đang xem hai nội dung khác nhau, máy thứ ba bấm phát | Thấy đúng tên hai máy, đúng nội dung từng máy và giờ bắt đầu |
| AC-074-08 | 06, 08 | Bấm Dừng máy đó và xem ở đây | Máy này phát; trong 10 giây máy kia dừng, có câu nói máy nào vừa xem, vẫn đang đăng nhập |
| AC-074-09 | 08 | Trên máy bị dừng, bấm Xem tiếp ở đây | Thấy lại danh sách máy; chọn xong thì phát tiếp từ chỗ bị dừng |
| AC-074-10 | 07 | Bấm phát khi đã đủ máy với gói cao nhất, với gói thấp hơn, rồi ở hồ sơ trẻ em | Chỉ gói thấp hơn, ở hồ sơ người lớn, có nút Nâng cấp gói |
| AC-074-11 | 09 | Đang đăng nhập 5 máy, gói đổi sang gói cho 2 máy; mở app trên cả 5 máy, rồi đăng nhập máy thứ sáu | Cả 5 máy vẫn đăng nhập; máy thứ sáu phải gỡ đủ 4 máy mới vào được |
| AC-074-12 | 10 | Hai máy đang xem thì gói đổi sang gói xem 1 máy một lúc; máy thứ hai mở nội dung khác | Lúc gói đổi không máy nào dừng; máy thứ hai bấm phát thì thấy danh sách máy đang xem |
| AC-074-13 | 03 | Chặn hệ thống đếm số máy rồi bấm phát | Nội dung vẫn phát, không có câu báo |
| AC-074-14 | 11 | Tài khoản chưa có gói đang xem thử trên đủ số máy cho phép; máy kế tiếp bấm Xem thử một nội dung khác | Thấy danh sách máy, câu báo không ghi tên gói; có nút Mua gói, không có Nâng cấp gói |
| AC-074-15 | 03 | Hai máy đang xem nội dung cần gói; máy thứ ba mở một tập cần gói của phim ngắn nhiều tập | Thấy danh sách máy đang xem |
| AC-074-16 | 03, 10 | Hai máy đang xem, gói đổi sang gói xem 1 máy một lúc; để một máy tự sang tập sau | Tập đang xem phát tới hết; trước tập sau thì máy đó dừng và thấy danh sách máy |
| AC-074-17 | 04 | Gói xem 1 máy một lúc; máy thứ nhất mất mạng hơn 2 phút, máy thứ hai bấm phát, máy thứ nhất có mạng lại | Máy thứ nhất không tự phát tiếp mà thấy danh sách, có máy thứ hai |
| AC-074-18 | 03 | Đã đủ máy, chặn hệ thống đếm số máy rồi bấm phát; bỏ chặn | Nội dung phát ngay; chậm nhất sau 1 phút thì dừng và thấy danh sách máy |
| AC-074-19 | 11 | Tài khoản chưa có gói đã đăng nhập đủ số máy, đăng nhập thêm một máy | Phải gỡ bớt một máy mới vào được, con số lấy từ hệ thống |

## F-103 Xem thử

Người đã đăng nhập mà chưa có gói phù hợp xem thử 15 phút rồi mới quyết định mua.

### Luồng chính

Bắt đầu khi bấm Xem thử 15 phút (F-072), hoặc khi khách vừa đăng nhập xong để mở một nội dung cần gói (F-002).

1. App phát nội dung, kèm dải nhỏ ghi số phút còn lại và nút Mua gói.
2. Còn 1 phút thì dải hiện lại và đếm ngược.
3. Hết giờ thì hình dừng, màn chọn gói hiện ngay trên hình.
4. Mua xong thì xem tiếp từ đúng chỗ dừng.

### Sơ đồ luồng

```mermaid
flowchart TD
  KH["Khách bấm nội dung cần gói"] --> DN["Mời đăng nhập (F-011)"] --> A
  A["Bấm Xem thử"] --> L{"Số phút còn lại?"}
  L -->|"Không lấy được"| E1["ER-103-01"] -->|"Thử lại"| L
  L -->|"Vừa dùng hết ở máy hoặc hồ sơ khác"| H2{"Hồ sơ trẻ em?"}
  H2 -->|"Phải"| TE
  H2 -->|"Không"| E2["ER-103-02"] --> CG
  L -->|"Còn"| P["Phát, dải ghi số phút còn lại"]
  P -->|"Quảng cáo (F-073), dừng hình, đang tải"| DG["Đồng hồ đứng"] --> P
  P -->|"Mất mạng"| E3["ER-103-03, đồng hồ đứng"] -->|"Có mạng lại"| P
  P -->|"Rời đi, đổi máy, đổi hồ sơ, phim ngắn sang tập khác"| GI["Hệ thống giữ số phút"] --> L
  P -->|"Còn 1 phút"| P1["Dải hiện lại, đếm ngược"]
  P1 -->|"Hết giờ"| H{"Hồ sơ trẻ em?"}
  H -->|"Phải"| TE["Không phát nữa, báo theo F-016"] --> X
  H -->|"Không"| CG["Hình dừng, màn chọn gói trên hình"]
  P -->|"Bấm Mua gói"| G["Các gói (F-066)"]
  CG -->|"Xem các gói khác"| G
  CG -->|"Mua gói VIP"| M["Mua gói (F-067)"]
  G -->|"Chọn gói"| M
  G -->|"Đóng, còn phút"| P
  CG -->|"Đóng"| X["Trang nội dung, hoặc đầu trang giữ kênh vừa xem; nút chính theo F-072"]
  M -->|"Chưa mua"| X
  M -->|"Mua xong phim, tập, xem lại, tua lại"| T1["Phát tiếp từ đúng giây đã dừng"]
  M -->|"Mua xong kênh, trận trực tiếp"| T2["Vào thẳng trực tiếp"]
```

### Yêu cầu

**Tính giờ**

| Mã | Yêu cầu |
|---|---|
| FR-103-01 | Mỗi phim lẻ, mỗi tập phim bộ, mỗi kênh, mỗi sự kiện có 15 phút riêng; phim ngắn nhiều tập theo FR-103-12. Xem lại một chương trình (F-033) và tua lại (F-034) dùng chung số phút với kênh đó. Bản xem lại và highlight (F-058) của một sự kiện dùng chung số phút với sự kiện đó. Phim lẻ hoặc tập phim bộ ngắn hơn 15 phút thì xem thử được trọn. |
| FR-103-02 | Đồng hồ chỉ chạy khi nội dung đang phát, kể cả khi thu nhỏ (F-102) hoặc nghe tiếng trên màn khoá (FR-044-11). Thời gian quảng cáo không tính vào 15 phút (F-073), trừ quảng cáo do đài phát sẵn trong kênh vì đó là một phần của chương trình; dừng hình, đang tải và mất mạng cũng không tính. Tua không bị trừ phút; phát nhanh hay chậm vẫn tính theo thời gian thật. |
| FR-103-03 | Hệ thống giữ số phút theo tài khoản. Đổi máy, đổi hồ sơ, xoá app cài lại đều tính tiếp phần còn lại. Mọi hồ sơ trong tài khoản dùng chung. |
| FR-103-04 | Dùng hết thì nội dung đó không có xem thử lần nữa. |

**Trong lúc xem thử**

| Mã | Yêu cầu |
|---|---|
| FR-103-05 | Khi xem trên trang, dải xem thử nằm ngay dưới hình và luôn hiện. Khi toàn màn hình, dải hiện 5 giây đầu rồi ẩn, hiện cùng lớp điều khiển, và hiện liên tục trong phút cuối kèm đếm ngược từng giây. Dải không che phụ đề và nhãn độ tuổi. |
| FR-103-06 | Dải có nút Mua gói; đang có gói khác thì là Nâng cấp gói; hồ sơ trẻ em không có nút. Bấm nút thì hình và đồng hồ dừng, đóng trang gói thì xem thử tiếp. |
| FR-103-07 | Đang xem thử thì không tải xuống được (F-043). Vị trí đang xem vẫn được ghi (F-044). |

**Khi hết giờ**

| Mã | Yêu cầu |
|---|---|
| FR-103-08 | Hình và tiếng dừng ngay, màn chọn gói hiện trên hình, giữ nguyên chiều dọc hoặc ngang. Màn có gói rẻ nhất xem được nội dung này kèm giá, số kênh, có quảng cáo hay không, nút mua gói đó, nút Xem các gói khác và nút Đóng. |
| FR-103-09 | Đang thu nhỏ thì hình dừng theo F-102, đang nghe trên màn khoá thì tiếng dừng; quay lại app thì thấy màn chọn gói. |
| FR-103-10 | Đóng màn thì về trang nội dung, nút chính theo F-072; phim ngắn thì theo F-060. Với kênh, đầu trang giữ kênh vừa xem với logo và nút theo F-072, không tự phát lại kênh xem trước đó. Hồ sơ trẻ em không có màn chọn gói, app báo theo F-016. Mở lại, tua về đầu hay đổi máy cũng không phát được. |
| FR-103-11 | Mua xong thì tự phát tiếp: phim, tập, chương trình xem lại và chỗ đang tua lại thì từ đúng giây đã dừng; kênh và trận đang trực tiếp thì vào thẳng trực tiếp. Dải xem thử biến mất. |

**Phim ngắn nhiều tập**

| Mã | Yêu cầu |
|---|---|
| FR-103-12 | Phim ngắn nhiều tập (F-060) có 15 phút cho cả bộ, không tính riêng từng tập. Sang tập cần gói khác thì phát tiếp với số phút còn lại, không dừng để hỏi lại; tập miễn phí không trừ phút. Hết giờ ở giữa tập nào thì dừng ở đó, và mọi tập cần gói của bộ đều hết xem thử. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-103-01 | Bắt đầu xem thử, chưa có gói | Dải báo | Đang xem thử, còn 15 phút. | Mua gói |
| TB-103-02 | Bắt đầu xem thử, đang có gói khác | Dải báo | Gói VIP không có nội dung này. Xem thử còn 15 phút. | Nâng cấp gói |
| TB-103-03 | Phút cuối | Dải báo | Còn 00:59 xem thử. | Mua gói hoặc Nâng cấp gói |
| TB-103-04 | Hết giờ, phim hoặc chương trình xem lại | Hộp hỏi trên hình | Hết 15 phút xem thử. Mua gói VIP để xem tiếp từ chỗ này. | Mua gói VIP, Xem các gói khác, Đóng |
| TB-103-05 | Hết giờ, kênh hoặc trận trực tiếp | Hộp hỏi trên hình | Hết 15 phút xem thử. Mua gói VIP để xem tiếp trực tiếp. | Mua gói VIP, Xem các gói khác, Đóng |

Đang có gói khác thì chữ "Mua gói" trong hai câu hết giờ đổi thành "Nâng cấp gói". Mua xong thì câu báo theo F-067. Hết giờ ở hồ sơ trẻ em thì câu báo theo F-016.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-103-01 | Không lấy được số phút còn lại | Chưa mở được xem thử. | Thử lại, Mua gói |
| ER-103-02 | Số phút vừa dùng hết ở máy hoặc hồ sơ khác | Tài khoản đã dùng hết 15 phút xem thử của nội dung này. | Mua gói, xem nội dung khác. Hồ sơ trẻ em thì hiện ER-016-02 thay cho cả câu và nút này |
| ER-103-03 | Mất mạng khi đang xem thử | Mất kết nối mạng. Số phút xem thử còn lại được giữ nguyên. | Chờ app tự nối lại; có mạng lại thì báo theo câu mẫu (NFR-10) |

Lỗi phát khác theo F-044. Đủ số máy xem cùng lúc thì theo F-074.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát trên trang (dọc) | Dải xem thử, phút cuối, hết giờ, hết giờ ở hồ sơ trẻ em, kênh sau khi đóng màn chọn gói |
| Trình phát toàn màn hình (ngang) | Dải trong 5 giây đầu, dải cùng lớp điều khiển, phút cuối, hết giờ với phim, hết giờ với kênh |
| Phim ngắn nhiều tập (dọc, đầy màn hình) | Dải xem thử, sang tập sau, hết giờ giữa tập |
| Hồ sơ trẻ em | Dải không có nút, hết giờ |

Trên iPad, màn chọn gói nằm trong một khung giữa hình, không phủ kín hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-103-01 | 01 | Xem thử hết 15 phút của tập 1, rồi mở tập 2, một phim khác và một kênh | Mỗi nội dung mới có đủ 15 phút |
| AC-103-02 | 01 | Xem thử một kênh 8 phút, tua lại và xem 2 phút, rồi mở xem lại một chương trình của kênh đó | Lúc mở xem lại còn 5 phút |
| AC-103-03 | 01 | Xem thử một trận đang diễn ra 9 phút; hôm sau mở bản xem lại rồi một highlight của trận đó | Bản xem lại và highlight dùng tiếp 6 phút còn lại, không có thêm phút |
| AC-103-04 | 02 | Xem thử 3 phút, dừng hình 5 phút, tua tới giữa phim, xem 2 phút ở tốc độ 2 | Còn 10 phút |
| AC-103-05 | 02 | Còn 10 phút thì có quảng cáo video 30 giây, xem hết quảng cáo rồi xem tiếp 1 phút | Còn 9 phút; dải không đếm trong lúc quảng cáo |
| AC-103-06 | 02 | Còn 8 phút thì tắt mạng tới khi hình đứng, chờ 5 phút, bật lại | Thấy câu báo giữ nguyên số phút; số phút không giảm trong lúc hình đứng |
| AC-103-07 | 03 | Xem thử 6 phút trên iPhone, mở phim đó trên iPad cùng tài khoản; sau đó đổi hồ sơ; sau đó xoá app, cài lại | Lần nào cũng còn 9 phút |
| AC-103-08 | 04, 10 | Dùng hết phút, đóng màn chọn gói, mở lại phim, tua về đầu, hôm sau mở lại | Không lần nào phát; nút chính là Mua gói kèm tên gói |
| AC-103-09 | 05 | Xem thử trên trang, rồi mở toàn màn hình và không chạm máy | Trên trang dải luôn có; toàn màn hình dải ẩn sau 5 giây, hiện lại khi còn 1 phút và đếm từng giây; đọc trọn được phụ đề |
| AC-103-10 | 06 | Còn 9 phút thì bấm Mua gói, ở lại trang gói 2 phút, rồi đóng | Phim phát tiếp, vẫn còn 9 phút |
| AC-103-11 | 06, 10 | Để hết giờ ở hồ sơ trẻ em | Hình dừng, không có màn chọn gói hay nút mua nào; thấy câu báo của F-016 |
| AC-103-12 | 07 | Đang xem thử thì tìm cách tải phim | Không tải được, app nói lý do theo F-043 |
| AC-103-13 | 08 | Để hết giờ khi đang toàn màn hình ngang | Hình và tiếng dừng, màn chọn gói hiện ở chiều ngang, có giá, số kênh, quảng cáo và ba nút |
| AC-103-14 | 09 | Thu nhỏ hình khi còn 1 phút, chờ hết giờ, mở lại app | Hình trong cửa sổ nhỏ dừng; trong app thấy màn chọn gói |
| AC-103-15 | 11 | Hết giờ khi phim ở phút 42 giây 10, mua gói thành công | Phim tự phát tiếp từ 42:10, không còn dải xem thử |
| AC-103-16 | 11 | Làm như trên với một kênh | Vào thẳng trực tiếp, không còn dải xem thử |
| AC-103-17 | 12 | Phim ngắn có tập 1 tới 3 miễn phí, mỗi tập dài 2 phút; chưa có gói, xem ba tập đầu, bấm Xem thử ở tập 4 rồi để tự chạy; hết giờ thì đóng màn, chọn tập 20 | Ba tập đầu không trừ phút; các tập sau nối nhau, không hỏi lại; hình dừng giữa tập 11; tập 20 không còn xem thử |
| AC-103-18 | 12 | Hết giờ giữa tập 11 của phim ngắn đó, mua gói thành công | Phát tiếp tập 11 từ đúng giây đã dừng |
| AC-103-19 | 10 | Đang xem một kênh miễn phí, chuyển sang xem thử một kênh cần gói tới hết giờ, bấm Đóng | Đầu trang giữ kênh cần gói với logo và nút Mua gói kèm tên gói; kênh miễn phí không tự phát lại |
| AC-103-20 | 10 | Ở hồ sơ trẻ em, mở trang một phim còn phút xem thử; máy khác dùng hết số phút; bấm Xem thử | Phim không phát; thấy câu báo của F-016, không có màn chọn gói hay nút mua |
