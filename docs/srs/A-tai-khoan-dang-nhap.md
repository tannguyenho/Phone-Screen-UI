# SRS nhóm A: Tài khoản và đăng nhập

Màn nhập liệu nào trong nhóm này cũng theo FR-002-14 đến FR-002-18, theo cách hiện lỗi và bố cục iPad của F-002. Mất mạng và lỗi hệ thống dùng ER-002-08, ER-002-09; màn không có ô mật khẩu thì ER-002-09 chỉ hiện câu đầu. Mỗi tính năng chỉ ghi thêm lỗi riêng của nó. Thông báo ngắn tự ẩn sau 3 giây. Dấu … trong câu chữ là chỗ app điền tên, số hoặc ngày. Hồ sơ trẻ em thấy gì ở trang Tài khoản thì theo F-016. Cột Kiểm trong bảng nghiệm thu ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó, hoặc bước trong luồng chính.

## F-001 Đăng ký bằng số điện thoại

Người chưa có tài khoản tạo tài khoản MyTV bằng số điện thoại, không rời app.

### Luồng chính

Bắt đầu khi người dùng nhập một số điện thoại chưa có tài khoản ở màn Nhập tài khoản (FR-002-04).

1. App mở màn **Thoả thuận sử dụng dịch vụ**. Người dùng đọc và đồng ý.
2. App gửi OTP tới số vừa nhập, mở màn **Nhập OTP**.
3. Người dùng nhập OTP.
4. App mở màn **Đặt mật khẩu**. Người dùng đặt mật khẩu, nhập mã giới thiệu nếu có, bấm Hoàn tất.
5. Tài khoản được tạo và đã đăng nhập. App đi tiếp như bước 4 và 5 của F-002.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Nhập số chưa có tài khoản ở màn Nhập tài khoản"] --> T["Màn Thoả thuận sử dụng dịch vụ, TB-001-08"]
  T -->|"Không tải được"| E8["ER-001-08"] -->|"Tải lại"| T
  T -->|"Quay lại"| X["Màn Nhập tài khoản, số còn nguyên"]
  T -->|"Đồng ý"| G{"Gửi được mã?"}
  G -->|"Tin không gửi được"| E5["ER-001-05, không mất lượt, thử lại hoặc sửa số"] -->|"Thử lại"| G
  G -->|"Hết lượt xin"| E4["ER-001-04, chờ hoặc gọi tổng đài (F-077)"] -->|"Tới giờ"| G
  G -->|"Đã gửi"| O["Màn Nhập OTP, đồng hồ chạy"]
  O -->|"Không nhận được tin, hết giờ chờ, bấm Gửi lại"| G
  O -->|"Rời màn rồi quay lại, mã còn hạn"| O
  O -->|"Rời màn rồi quay lại, mã hết hạn"| E2
  O -->|"Sửa số"| X
  O -->|"Đủ 6 số"| K{"Mã đúng?"}
  K -->|"Sai"| E1["ER-001-01"] --> O
  K -->|"Hết hạn"| E2["ER-001-02"] -->|"Gửi lại"| G
  K -->|"Sai quá số lần"| E3["ER-001-03"] -->|"Xin mã mới"| G
  K -->|"Đúng"| M["Màn Đặt mật khẩu"]
  M -->|"Thoát, chọn Dừng ở TB-001-06"| CU["Về chỗ cũ, vẫn là khách, số chưa có tài khoản"]
  M -->|"Hai ô khác nhau"| E6["ER-001-06"] --> M
  M -->|"Hoàn tất"| R{"Kết quả?"}
  R -->|"Mã giới thiệu sai"| E7["ER-001-07"] --> M
  R -->|"Quá hạn xác thực"| E9["ER-001-09"] -->|"Xin mã mới"| G
  R -->|"Số vừa có tài khoản"| E10["ER-001-10"] --> P["Màn Nhập mật khẩu (F-002)"]
  R -->|"Xong"| Z["Đã đăng nhập, làm tiếp việc đang dở (F-002)"]
  G & K & R -.->|"Captcha, mất mạng, hệ thống lỗi"| EM["ER-002-04, ER-002-05, ER-002-08, ER-002-09, làm lại tại màn đó"]
```

### Yêu cầu

**Màn Thoả thuận sử dụng dịch vụ**

| Mã | Yêu cầu |
|---|---|
| FR-001-01 | Hiện hợp đồng cung cấp dịch vụ và chính sách bảo vệ thông tin khách hàng, đọc trọn được trong app. Nội dung và các mục cần đồng ý lấy từ hệ thống. |
| FR-001-02 | Các ô đồng ý không tích sẵn. Chưa tích đủ mục bắt buộc thì nút Đồng ý tắt. |
| FR-001-03 | Quay lại thì về màn Nhập tài khoản, chưa gửi OTP. |

**Màn Nhập OTP, dùng chung cho F-003, F-007, F-012, F-017**

| Mã | Yêu cầu |
|---|---|
| FR-001-04 | OTP có 6 số, gửi qua tin nhắn. Màn hiện số điện thoại nhận mã: số người dùng vừa gõ thì hiện đủ và sửa được, số lấy từ tài khoản thì chỉ hiện ba số cuối. |
| FR-001-05 | Nhận gợi ý điền mã từ Tin nhắn của iOS. Đủ 6 số thì tự gửi, không phải bấm nút. |
| FR-001-06 | Đếm ngược tới lúc xin lại được mã; hết giờ mới bật nút Gửi lại. Thời gian lấy từ hệ thống. |
| FR-001-07 | Rời màn rồi quay lại khi mã còn hạn thì app không xin mã mới, đồng hồ chạy tiếp. |
| FR-001-08 | Hết lượt xin mã thì app ghi rõ lúc nào xin lại được, kèm lối gọi tổng đài (F-077). |
| FR-001-09 | Nhập sai quá số lần cho phép thì mã đó hết hiệu lực, phải xin mã mới. Số lần lấy từ hệ thống. |

**Màn Đặt mật khẩu**

| Mã | Yêu cầu |
|---|---|
| FR-001-10 | Quy tắc mật khẩu hiện sẵn trước khi gõ, điều nào đạt thì đánh dấu ngay trong lúc gõ. Quy tắc lấy từ hệ thống. |
| FR-001-11 | Có hai ô: mật khẩu và nhập lại mật khẩu, đều có nút hiện và ẩn. Nút Hoàn tất chỉ bật khi đạt đủ quy tắc và hai ô khớp nhau. |
| FR-001-12 | Nhận gợi ý mật khẩu mạnh của iOS. |
| FR-001-13 | Ô mã giới thiệu ghi rõ là không bắt buộc. Mã sai thì báo dưới ô; xoá mã đi là đăng ký tiếp được. |

**Kết quả**

| Mã | Yêu cầu |
|---|---|
| FR-001-14 | Đăng ký xong là đã đăng nhập, không phải nhập lại tài khoản và mật khẩu. App đi tiếp theo FR-002-19 đến FR-002-23. |
| FR-001-15 | Tài khoản chỉ được tạo khi bấm Hoàn tất. Thoát trước đó thì số điện thoại vẫn là chưa có tài khoản. |

**Màn Nhập OTP, phần thêm, dùng chung cho F-003, F-007, F-012, F-017**

| Mã | Yêu cầu |
|---|---|
| FR-001-16 | Hết giờ chờ mà chưa nhập mã thì app nhắc kiểm tra số điện thoại và mục tin nhắn đã lọc, đồng thời bật nút Gửi lại. |
| FR-001-17 | Gửi lại xong thì chỉ mã mới nhất dùng được, app nói rõ điều đó. Nhập mã cũ thì tính là sai mã. |
| FR-001-18 | Lượt xin mã chỉ tính khi tin nhắn đã gửi đi được. Gặp ER-001-05 thì không mất lượt. |
| FR-001-19 | Quay lại màn khi mã đã hết hạn thì app báo hết hạn và chờ người dùng bấm Gửi lại, không tự xin mã. |

**Dừng giữa chừng**

| Mã | Yêu cầu |
|---|---|
| FR-001-20 | Thoát ở màn Đặt mật khẩu thì app hỏi lại. Chọn Dừng thì về chỗ đứng trước khi đăng ký, vẫn là khách. |
| FR-001-21 | Nhập đúng OTP rồi thì phải bấm Hoàn tất trong thời hạn lấy từ hệ thống. Quá hạn thì app mời xin mã mới; nhập xong thì về lại màn Đặt mật khẩu, nội dung đã nhập còn nguyên. |
| FR-001-22 | Trong lúc đăng ký mà số đó vừa có tài khoản từ thiết bị khác thì app không tạo lần hai, mở màn Nhập mật khẩu với số đã điền sẵn. |
| FR-001-23 | Màn Thoả thuận ghi rõ số vừa nhập chưa có tài khoản, để người gõ nhầm số biết mà quay lại sửa. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-001-01 | Màn Nhập OTP mở ra, số do người dùng vừa gõ | Chữ dưới ô | Mã 6 số đang được gửi tới số … qua tin nhắn. | Sửa số |
| TB-001-02 | Màn Nhập OTP mở ra, số lấy từ tài khoản | Chữ dưới ô | Mã 6 số đang được gửi tới số có đuôi 456 qua tin nhắn. | Không có |
| TB-001-03 | Đang chờ tới lúc xin lại được mã | Chữ dưới ô | Gửi lại mã sau 00:59. | Không có |
| TB-001-04 | Hết giờ chờ, chưa nhập mã | Chữ dưới ô | Chưa nhận được mã? Kiểm tra lại số điện thoại và mục tin nhắn đã lọc. | Gửi lại |
| TB-001-05 | Gửi lại mã xong | Thông báo ngắn | Đã gửi lại mã. Hãy dùng mã mới nhất. | Không có |
| TB-001-06 | Thoát ở màn Đặt mật khẩu | Hộp hỏi | Dừng đăng ký? Lần sau bạn phải xin mã xác nhận lại. | Đăng ký tiếp, Dừng |
| TB-001-07 | Đăng ký xong, hiện thay cho TB-002-02 | Thông báo ngắn | Đã tạo tài khoản MyTV. Bạn đang đăng nhập. | Không có |
| TB-001-08 | Màn Thoả thuận mở ra | Dải báo, ở đầu màn | Số … chưa có tài khoản MyTV. Đồng ý với thoả thuận dưới đây để đăng ký. | Không có |

Màn Thoả thuận mở từ F-004 thì TB-001-08 chỉ ghi ba số cuối của số điện thoại.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-001-01 | OTP sai | Mã chưa đúng. | Nhập lại; app xoá mã cũ |
| ER-001-02 | OTP hết hạn | Mã đã hết hạn. | Gửi lại |
| ER-001-03 | Sai OTP quá số lần | Mã này không dùng được nữa. | Xin mã mới |
| ER-001-04 | Hết lượt xin OTP | Bạn đã xin mã nhiều lần. Xin lại được lúc 14:30. | Chờ, gọi tổng đài (F-077) |
| ER-001-05 | Tin nhắn không gửi được | Chưa gửi được mã tới số này. | Thử lại, sửa số |
| ER-001-06 | Hai mật khẩu khác nhau | Mật khẩu nhập lại chưa khớp. | Sửa lại |
| ER-001-07 | Mã giới thiệu sai | Mã giới thiệu không đúng. | Sửa lại hoặc xoá đi |
| ER-001-08 | Không tải được thoả thuận | Chưa tải được nội dung thoả thuận. | Tải lại, quay lại |
| ER-001-09 | Nhập đúng OTP quá lâu mới bấm Hoàn tất | Đã quá lâu từ lúc bạn nhập mã. Xin mã mới để tiếp tục. | Xin mã mới |
| ER-001-10 | Số vừa có tài khoản từ thiết bị khác | Số này vừa có tài khoản MyTV. Đăng nhập để tiếp tục. | Nhập mật khẩu (F-002), Quên mật khẩu (F-007) |

Giờ ở ER-001-04 rơi vào ngày khác thì ghi thêm ngày, ví dụ 14:30 ngày 31/12.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Thoả thuận sử dụng dịch vụ | Chưa đồng ý, đã đồng ý đủ, đang tải nội dung, không tải được |
| Nhập OTP | Trống, đang nhập, đang gửi, mã sai, mã hết hạn, sai quá số lần, đang đếm ngược, gửi lại được, không gửi được tin, hết lượt xin mã |
| Đặt mật khẩu | Trống, chưa đạt quy tắc, hai ô chưa khớp, sẵn sàng, đang gửi, mã giới thiệu sai, hỏi lại khi thoát, quá hạn xác thực |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-001-01 | 14 | Nhập số chưa có tài khoản, đồng ý thoả thuận, nhập đúng OTP, đặt mật khẩu | Vào app, đã đăng nhập, không thấy cửa sổ web |
| AC-001-02 | 01, 02 | Mở màn Thoả thuận, mở từng văn bản, tích từng mục bắt buộc | Văn bản đọc được trong app; Đồng ý chỉ bật sau khi tích đủ |
| AC-001-03 | 03 | Bấm Quay lại ở màn Thoả thuận | Về màn Nhập tài khoản, không nhận được tin nhắn nào |
| AC-001-04 | 04 | Phát hiện gõ nhầm số ở màn Nhập OTP, bấm sửa | Về màn Nhập tài khoản, số còn nguyên để sửa |
| AC-001-05 | 05 | Tin nhắn OTP tới, bấm gợi ý trên bàn phím | Mã được điền và gửi luôn |
| AC-001-06 | 06, 07 | Thoát màn Nhập OTP rồi vào lại khi mã còn hạn | Không có tin nhắn mới, đồng hồ chạy tiếp, mã cũ vẫn dùng được |
| AC-001-07 | 08 | Xin mã tới khi hết lượt | App ghi giờ xin lại được và có lối gọi tổng đài |
| AC-001-08 | 09 | Nhập sai OTP tới khi quá số lần, rồi nhập đúng mã đó | Mã đúng cũng không được nhận; app mời xin mã mới |
| AC-001-09 | 10, 11 | Gõ mật khẩu chưa đạt quy tắc, rồi đạt, rồi gõ ô nhập lại khác đi | Từng quy tắc được đánh dấu khi đạt; Hoàn tất chỉ bật khi hai ô khớp |
| AC-001-10 | 12 | Bấm vào ô mật khẩu | iOS gợi ý mật khẩu mạnh; chọn xong thì điền cả hai ô |
| AC-001-11 | 13 | Nhập mã giới thiệu sai, bấm Hoàn tất, rồi xoá mã và bấm lại | Lần đầu báo lỗi dưới ô mã; lần sau đăng ký được |
| AC-001-12 | 15 | Nhập đúng OTP rồi tắt app, mở lại và nhập đúng số đó | Số đó vẫn được coi là chưa có tài khoản |
| AC-001-13 | 01 | Cho hệ thống không trả nội dung thoả thuận, rồi trả bình thường và bấm Tải lại | Lúc đầu thấy báo chưa tải được và nút Đồng ý tắt; sau đó đọc và đồng ý được |
| AC-001-14 | 16, 17 | Chờ hết giờ, bấm Gửi lại; nhập mã trong tin đầu, rồi mã trong tin sau | Thấy câu nhắc trước khi gửi lại; mã đầu bị báo chưa đúng, mã sau được nhận |
| AC-001-15 | 18 | Cho việc gửi tin bị lỗi ba lần liền, rồi gửi được | Ba lần lỗi không bị trừ lượt; số lần xin được sau đó vẫn đủ |
| AC-001-16 | 19 | Rời màn Nhập OTP, quay lại sau khi mã hết hạn | Thấy báo hết hạn; không có tin nhắn mới cho tới khi bấm Gửi lại |
| AC-001-17 | 20 | Ở màn Đặt mật khẩu, bấm quay lại và chọn Đăng ký tiếp; bấm quay lại lần nữa và chọn Dừng | Lần đầu ở nguyên màn, nội dung còn đủ; lần sau về chỗ cũ, vẫn là khách |
| AC-001-18 | 21 | Nhập đúng OTP, chờ quá thời hạn rồi bấm Hoàn tất; xin và nhập mã mới | App mời xin mã mới; sau đó về màn Đặt mật khẩu, mật khẩu và mã giới thiệu còn nguyên |
| AC-001-19 | 22 | Đang ở màn Đặt mật khẩu thì đăng ký xong số đó trên TV, rồi bấm Hoàn tất | App báo số vừa có tài khoản và mở màn Nhập mật khẩu, số đã điền sẵn |
| AC-001-20 | 23 | Đã có tài khoản nhưng gõ nhầm một chữ số ở màn Nhập tài khoản | Màn Thoả thuận ghi số vừa gõ chưa có tài khoản; bấm Quay lại thì sửa được số |

## F-002 Đăng nhập bằng tài khoản MyTV

Người đã có tài khoản vào app bằng số điện thoại hoặc tên tài khoản, kèm mật khẩu.

### Luồng chính

Bắt đầu khi người dùng bấm Đăng nhập trong trang Tài khoản, hoặc khi khách bấm vào phần cần đăng nhập (F-011).

1. App mở màn **Nhập tài khoản**. Người dùng nhập số điện thoại hoặc tên tài khoản, bấm Tiếp tục.
2. Tài khoản đã có thì app mở màn **Nhập mật khẩu**.
3. Người dùng nhập mật khẩu, bấm Đăng nhập.
4. Tài khoản có từ hai hồ sơ trở lên thì app mở màn chọn hồ sơ (F-015). Chỉ có một hồ sơ thì bỏ qua bước này, trừ trường hợp ở FR-015-14.
5. App quay lại chỗ người dùng đang đứng và làm tiếp việc vừa bấm.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Đăng nhập, hoặc khách bấm phần cần đăng nhập"] --> B["Màn Nhập tài khoản"]
  S["Phiên hết hạn, máy bị gỡ"] --> T{"Máy đang ở hồ sơ trẻ em?"} -->|"Không"| KH["Thành khách, TB-002-03, TB-002-04; dừng thứ khách không được xem"]
  T -->|"Có"| TE["Dừng mọi nội dung; màn Nhập tài khoản không có Đóng, TB-002-05, TB-002-06"] -->|"Tiếp tục"| D
  TE -->|"Tắt app mở lại, mất mạng, bấm đường dẫn, đóng màn mở từ đây"| TE
  B -->|"Tiếp tục"| D{"Hệ thống trả lời?"}
  D -->|"Số chưa có tài khoản"| R["Đăng ký (F-001)"]
  D -->|"Không có tên này"| E1["ER-002-01"] --> B
  D -->|"Có tài khoản"| P["Màn Nhập mật khẩu"]
  P -->|"Quên mật khẩu"| Q["F-007"]
  P -->|"Đăng nhập"| K{"Kết quả?"}
  K -->|"Sai mật khẩu"| E2["ER-002-02"] --> P
  K -->|"Sai quá số lần"| E3["ER-002-03, nút tắt và đếm ngược"] --> P
  K -->|"Cần captcha"| C["Captcha trong màn; lỗi ER-002-04, ER-002-05"] --> P
  K -->|"Tài khoản bị khoá"| E7["ER-002-07"] --> TD["Gọi tổng đài (F-077)"]
  K -->|"Mất mạng, hệ thống lỗi"| E8["ER-002-08, ER-002-09"] --> P
  K -->|"Đúng, đủ thiết bị"| G["ER-002-06, gỡ thiết bị (F-010)"] --> H
  K -->|"Đúng"| H{"Từ hai hồ sơ, hoặc vào lại theo FR-015-14?"}
  H -->|"Có"| CH["Chọn hồ sơ (F-015)"] --> Z
  H -->|"Không"| Z{"Đang dở việc gì?"}
  Z -->|"Không"| CU["Về chỗ cũ; vào lại theo FR-002-26 thì về Trang chủ"]
  Z -->|"Mở nội dung"| PH["Phát ngay; chưa có gói thì xem thử (F-103)"]
  Z -->|"Hồ sơ vừa chọn không được xem, không được làm việc đó"| E10["ER-002-10"]
  Z -->|"Lưu, thích, tải, tạo hồ sơ, mua gói"| LT["Làm tiếp; mua gói thì mở lại gói, chờ bấm mua"]
  B & P -->|"Đóng, trừ khi đến từ hồ sơ trẻ em"| X["Về chỗ cũ, vẫn là khách"]
```

### Yêu cầu

**Màn Nhập tài khoản**

| Mã | Yêu cầu |
|---|---|
| FR-002-01 | Đăng nhập diễn ra trọn trong app, không mở cửa sổ web. Tài khoản chỉ phải nhập một lần. |
| FR-002-02 | Một ô nhập nhận cả số điện thoại lẫn tên tài khoản. |
| FR-002-03 | Số điện thoại gõ theo dạng `0…`, `84…`, `+84…`, có dấu cách hay dấu chấm, đều được hiểu là cùng một số. |
| FR-002-04 | Số điện thoại chưa có tài khoản thì chuyển sang Đăng ký (F-001), giữ sẵn số vừa nhập. |
| FR-002-05 | Có ô đồng ý với Điều khoản sử dụng và Chính sách bảo mật. Bấm vào tên thì đọc được ngay trong app. Lần đầu trên máy, ô chưa tích sẵn; đã tích một lần thì lần sau giữ nguyên. |
| FR-002-06 | Nút Tiếp tục chỉ bật khi ô nhập có nội dung và ô đồng ý đã tích. |
| FR-002-07 | Có lối sang các cách khác: Google, Apple (F-003), 4G/5G (F-004), quét mã QR trên TV (F-005). |

**Màn Nhập mật khẩu**

| Mã | Yêu cầu |
|---|---|
| FR-002-08 | Hiện tài khoản vừa nhập và nút sửa. Bấm sửa thì quay về màn trước, nội dung còn nguyên. |
| FR-002-09 | Mật khẩu được che, có nút hiện và ẩn. |
| FR-002-10 | Có lối sang Quên mật khẩu (F-007), giữ sẵn tài khoản vừa nhập. |
| FR-002-11 | Nhập sai quá số lần cho phép thì nút Đăng nhập tắt và đếm ngược tới lúc thử lại được. Số lần và thời gian chờ lấy từ hệ thống, tính riêng cho từng tài khoản. |
| FR-002-12 | Mật khẩu đúng nhưng tài khoản đã đủ số thiết bị (F-074) thì app hiện danh sách thiết bị để gỡ bớt (F-010). Gỡ xong thì đăng nhập tiếp, không phải nhập lại mật khẩu. |

**Cả hai màn**

| Mã | Yêu cầu |
|---|---|
| FR-002-13 | Nhận tự điền mật khẩu của iOS, kể cả mật khẩu đã lưu cho website MyTV. |
| FR-002-14 | Trong lúc gửi, nút hiện đang tải và bấm thêm không gửi lần hai. |
| FR-002-15 | Captcha chỉ hiện khi hệ thống yêu cầu, nằm ngay trong màn đang dùng, có nút đổi mã. |
| FR-002-16 | Gặp lỗi thì nội dung đã nhập vẫn còn, trừ mã captcha. |
| FR-002-17 | Lỗi mạng và lỗi hệ thống không được báo thành sai tài khoản hay sai mật khẩu. Quá 15 giây không có trả lời thì tính là lỗi hệ thống. |
| FR-002-18 | Đóng được ở cả hai màn, trừ trường hợp ở FR-002-25. Đóng thì về chỗ cũ, vẫn là khách, việc vừa bấm không được thực hiện. |

**Sau khi đăng nhập**

| Mã | Yêu cầu |
|---|---|
| FR-002-19 | App làm tiếp việc khách vừa bấm: mở nội dung, lưu, thích, tải xuống, tạo hồ sơ. Với mua gói, app mở lại đúng gói đang xem và chờ người dùng bấm mua. Người dùng vừa chọn hồ sơ trẻ em (F-016) thì mua gói, khôi phục giao dịch hiện ER-016-03; lưu, thích, tải nội dung không dành cho trẻ em hiện ER-016-01; tạo hồ sơ theo FR-013-04; đăng nhập TV theo FR-006-16. |
| FR-002-20 | Việc vừa bấm là mở nội dung mà tài khoản chưa có gói phù hợp thì vào xem thử (F-103). |
| FR-002-21 | Mở lại app vẫn đang đăng nhập, kể cả sau khi khởi động lại máy hay cập nhật app. Xoá app rồi cài lại thì phải đăng nhập lại. |
| FR-002-22 | Phiên hết hạn hoặc thiết bị bị gỡ thì app dừng nội dung mà khách không được xem, gồm cả phim miễn phí nhãn T16, T18 (FR-011-04), báo lý do, chuyển về chế độ khách. Lần đăng nhập sau điền sẵn tài khoản. Máy đang ở hồ sơ trẻ em thì không thành khách, theo FR-002-25. |
| FR-002-23 | App lưu phiên đăng nhập trong Keychain của iOS, không lưu mật khẩu. |

**Màn Nhập tài khoản, phần thêm**

| Mã | Yêu cầu |
|---|---|
| FR-002-24 | Dấu cách ở đầu và cuối ô nhập tài khoản bị bỏ khi gửi. Ô chỉ có dấu cách thì tính là ô trống. |

**Khi phiên hết hạn hoặc thiết bị bị gỡ**

| Mã | Yêu cầu |
|---|---|
| FR-002-25 | Máy đang ở hồ sơ trẻ em (F-016) thì app dừng mọi nội dung, kể cả nội dung miễn phí và cửa sổ nhỏ (F-102), rồi mở màn Nhập tài khoản đã điền sẵn tài khoản, có câu báo lý do. Màn này và màn Nhập mật khẩu không có Đóng hay Để sau. Áp dụng cho mọi lý do: phiên hết hạn, bị gỡ từ máy khác, mật khẩu bị đổi trên máy khác, tài khoản bị xoá. |
| FR-002-26 | Máy dừng ở màn đó cho tới khi có người đăng nhập xong: tắt app, khởi động lại máy, cập nhật app hay mất mạng rồi mở lại vẫn vậy. Bấm đường dẫn hoặc thông báo của iOS cũng chỉ tới màn này. Màn khác mở từ đây, ví dụ Đăng ký, Quên mật khẩu, Quét mã, danh sách thiết bị, khi đóng thì quay về đây. Đăng nhập xong thì chọn hồ sơ như bước 4, có hỏi mã khoá theo FR-015-14, rồi vào Trang chủ. |
| FR-002-27 | Về chế độ khách khi đang ở trang cần tài khoản thì app về Trang chủ; đang ở trang khác thì đứng yên. Cửa sổ nhỏ (F-102) đang phát nội dung mà khách không được xem thì đóng. Dữ liệu và lời nhắc trên máy theo FR-009-09, FR-009-10. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-002-01 | Bấm Tiếp tục hoặc một cách đăng nhập khác khi chưa tích ô đồng ý | Chữ dưới ô đồng ý | Bạn cần đồng ý với điều khoản để tiếp tục. | Không có |
| TB-002-02 | Đăng nhập xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã đăng nhập. | Không có |
| TB-002-03 | Phiên hết hạn, máy không ở hồ sơ trẻ em | Hộp báo | Phiên đăng nhập đã hết hạn. Đăng nhập lại để xem tiếp. | Đăng nhập, Để sau |
| TB-002-04 | Thiết bị này bị gỡ từ máy khác, máy không ở hồ sơ trẻ em | Hộp báo | Thiết bị này đã bị gỡ khỏi tài khoản. | Đăng nhập, Để sau |
| TB-002-05 | Phiên hết hạn, máy đang ở hồ sơ trẻ em; hiện ở đầu màn Nhập tài khoản tới khi đăng nhập xong | Dải báo | Phiên đăng nhập đã hết hạn. Nhờ người lớn đăng nhập lại để xem tiếp. | Không có |
| TB-002-06 | Thiết bị này bị gỡ từ máy khác, máy đang ở hồ sơ trẻ em; hiện như trên | Dải báo | Thiết bị này đã bị gỡ khỏi tài khoản. Nhờ người lớn đăng nhập lại để xem tiếp. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-002-01 | Không có tên tài khoản này | Không tìm thấy tài khoản. Kiểm tra lại số điện thoại hoặc tên tài khoản. | Sửa lại, gọi tổng đài (F-077) |
| ER-002-02 | Sai mật khẩu | Mật khẩu chưa đúng. | Nhập lại, Quên mật khẩu |
| ER-002-03 | Sai quá số lần | Bạn đã nhập sai nhiều lần. Thử lại sau 04:59. | Chờ, Quên mật khẩu, đổi tài khoản |
| ER-002-04 | Sai captcha | Mã chưa đúng. Nhập mã mới. | Nhập mã mới; app tự đổi mã |
| ER-002-05 | Captcha không tải được | Không tải được mã. | Tải lại mã |
| ER-002-06 | Đủ số thiết bị | Tài khoản đang đăng nhập trên quá nhiều thiết bị. | Gỡ một thiết bị rồi vào tiếp |
| ER-002-07 | Tài khoản bị khoá | Tài khoản này đang bị khoá. | Gọi tổng đài (F-077) |
| ER-002-08 | Mất mạng | Không có kết nối mạng. | Thử lại |
| ER-002-09 | Hệ thống lỗi hoặc không trả lời | MyTV đang gặp sự cố. Đây không phải lỗi mật khẩu. | Thử lại, gọi tổng đài (F-077) |
| ER-002-10 | Hồ sơ vừa chọn không được xem nội dung đang mở, hoặc không được làm việc vừa bấm (FR-002-19) | Hồ sơ trẻ em: màn chặn theo F-016, không có tên và ảnh của nội dung. Nội dung bị khoá theo độ tuổi: màn Nhập mã khoá theo F-017. | Ở màn chặn: đổi hồ sơ, về trang chủ. Ở màn Nhập mã khoá: nhập mã để xem, hoặc đóng để về trang nội dung |

Lỗi thuộc về một ô thì hiện ngay dưới ô đó. Các lỗi còn lại hiện phía trên nút.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nhập tài khoản | Trống, đã nhập nhưng chưa đồng ý điều khoản, sẵn sàng, đang gửi, lỗi ở ô, lỗi mạng hoặc hệ thống, có captcha |
| Nhập mật khẩu | Trống, đã nhập, đang hiện mật khẩu, đang gửi, sai mật khẩu, đang đếm ngược, lỗi mạng hoặc hệ thống, có captcha |
| Nhập tài khoản và Nhập mật khẩu, máy vừa ở hồ sơ trẻ em | Phiên hết hạn, thiết bị bị gỡ, mở lại khi mất mạng; không có nút đóng |

Trên iPad, hai màn hiện trong một khung ở giữa, không kéo giãn hết chiều ngang. Dùng bàn phím rời thì Tab chuyển ô, Return là Tiếp tục hoặc Đăng nhập.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-002-01 | 01, bước 4 | Nhập đúng tài khoản và mật khẩu, tài khoản có một hồ sơ | Vào app; không thấy cửa sổ web, không phải nhập lại tài khoản, không thấy màn chọn hồ sơ |
| AC-002-02 | bước 4 | Như trên, tài khoản có hai hồ sơ trở lên | Thấy màn chọn hồ sơ trước khi vào app |
| AC-002-03 | 02 | Đăng nhập bằng số điện thoại, đăng xuất, rồi đăng nhập bằng tên tài khoản | Cả hai lần dùng cùng một ô nhập và đều vào được |
| AC-002-04 | 03 | Nhập cùng một số theo dạng `0…`, `84…`, `+84…` và có dấu cách | Lần nào cũng tới đúng một tài khoản |
| AC-002-05 | 04 | Nhập số điện thoại chưa có tài khoản | Sang Đăng ký, số đã điền sẵn |
| AC-002-06 | 05, 06 | Lần đầu mở màn, nhập tài khoản mà chưa tích ô đồng ý, rồi tích | Tiếp tục tắt cho tới khi tích |
| AC-002-07 | 05, 16 | Đang nhập dở thì mở Điều khoản sử dụng rồi quay lại | Điều khoản hiện trong app; nội dung đang nhập còn nguyên |
| AC-002-08 | 07 | Bấm lần lượt Google, Apple, 4G/5G, quét mã QR | Mở đúng cách đăng nhập đó |
| AC-002-09 | 08 | Ở màn Nhập mật khẩu, bấm sửa tài khoản | Về màn trước, tài khoản còn nguyên và sửa được |
| AC-002-10 | 09 | Nhập mật khẩu, bấm hiện, rồi bấm ẩn | Mật khẩu ban đầu bị che, hiện ra, rồi bị che lại |
| AC-002-11 | 10 | Bấm Quên mật khẩu | Sang Quên mật khẩu, tài khoản đã điền sẵn |
| AC-002-12 | 16 | Nhập sai mật khẩu một lần | Lỗi hiện dưới ô mật khẩu; tài khoản và mật khẩu còn nguyên |
| AC-002-13 | 11 | Nhập sai tới khi bị chặn, tắt app, mở lại và nhập đúng tài khoản đó | Nút vẫn tắt, đồng hồ chạy tiếp từ thời gian còn lại |
| AC-002-14 | 11 | Đang bị chặn thì đổi sang tài khoản khác | Tài khoản kia đăng nhập được bình thường |
| AC-002-15 | 12 | Tài khoản đã đủ thiết bị; gỡ một thiết bị trong danh sách | Vào app, không phải nhập lại mật khẩu |
| AC-002-16 | 13 | Chọn mật khẩu đã lưu trong máy cho website MyTV | Tài khoản và mật khẩu được điền, không phải gõ |
| AC-002-17 | 14 | Bấm Đăng nhập hai lần liên tiếp thật nhanh | Hệ thống chỉ nhận một yêu cầu |
| AC-002-18 | 15, 16 | Hệ thống yêu cầu captcha; nhập sai mã | Captcha hiện ngay trong màn đang dùng và tự đổi mã mới; tài khoản và mật khẩu còn nguyên |
| AC-002-19 | 16, 17 | Tắt mạng rồi bấm Đăng nhập; bật mạng, bấm Thử lại | Thấy lỗi mạng; sau đó vào được, không phải nhập lại |
| AC-002-20 | 17 | Mật khẩu đúng nhưng hệ thống trả lỗi, hoặc không trả lời trong 15 giây | Thấy lỗi hệ thống, không thấy lỗi sai mật khẩu. Hệ thống chạy lại thì bấm Thử lại là vào được, không phải tắt app |
| AC-002-21 | 18 | Khách bấm lưu phim rồi đóng màn đăng nhập | Về trang phim, phim chưa được lưu |
| AC-002-22 | 19 | Khách bấm phát phim không miễn phí, đăng nhập, tài khoản có gói phù hợp | Phim đó phát ngay |
| AC-002-23 | 19 | Khách bấm lần lượt lưu, thích, tải xuống, tạo hồ sơ; mỗi lần đăng nhập xong | Việc vừa bấm được làm tiếp, không phải bấm lại |
| AC-002-24 | 19 | Khách bấm mua một gói rồi đăng nhập | Mở lại đúng gói đó, chưa trừ tiền |
| AC-002-25 | 20 | Khách bấm phát phim không miễn phí, đăng nhập, tài khoản chưa có gói | Phim đó phát ở chế độ xem thử |
| AC-002-26 | 21 | Đăng nhập, khởi động lại máy, mở app; sau đó xoá app và cài lại | Lần đầu vẫn đang đăng nhập; sau khi cài lại thì là khách |
| AC-002-27 | 22 | Đang phát phim không miễn phí thì bị gỡ thiết bị từ một máy khác | Phim dừng, app báo lý do và về chế độ khách; mở đăng nhập thấy tài khoản điền sẵn |
| AC-002-28 | 23 | Đăng nhập xong, kiểm dữ liệu app lưu trên máy | Phiên nằm trong Keychain; không tìm thấy mật khẩu ở đâu |
| AC-002-29 | 24 | Gõ tên tài khoản kèm một dấu cách ở cuối, bấm Tiếp tục; quay lại, xoá hết và gõ ba dấu cách | Lần đầu tới màn Nhập mật khẩu của đúng tài khoản đó; lần sau nút Tiếp tục tắt |
| AC-002-30 | 19 | Khách bấm phát phim nhãn T18, đăng nhập, chọn một hồ sơ trẻ em; làm lại với tài khoản đã khoá từ T16 và chọn hồ sơ thường | Lần đầu thấy màn chặn, không có tên và ảnh phim; lần sau thấy màn Nhập mã khoá, nhập đúng thì phim phát |
| AC-002-31 | 25 | Máy đang ở hồ sơ trẻ em, đang phát một phim miễn phí nhãn P thì bị gỡ từ máy khác; làm lại với phiên hết hạn, với máy khác đổi mật khẩu kèm đăng xuất các thiết bị khác, với tài khoản bị xoá | Lần nào phim cũng dừng và màn Nhập tài khoản mở ra, có câu báo lý do, tài khoản điền sẵn, không có Đóng hay Để sau; không thấy trang nào của khách |
| AC-002-32 | 18, 26 | Đang ở màn đó thì tắt app mở lại, khởi động lại máy, bật chế độ máy bay, bấm một đường dẫn chia sẻ, mở Quên mật khẩu rồi đóng; sau cùng đăng nhập | Lần nào cũng về màn Nhập tài khoản đó, không có đường nào khác vào app; đăng nhập xong thì chọn hồ sơ rồi vào Trang chủ |
| AC-002-33 | 22 | Đang ở hồ sơ thường, phát một phim miễn phí nhãn T18 thì bị gỡ từ máy khác; làm lại với phim miễn phí nhãn P | Phim T18 dừng, phim P phát tiếp; cả hai lần app báo lý do và là khách |
| AC-002-34 | 27 | Đang ở Danh sách của tôi thì phiên hết hạn; làm lại khi đang ở trang một phim, cửa sổ nhỏ đang phát phim cần gói | Lần đầu app về Trang chủ; lần sau vẫn ở trang phim đó, cửa sổ nhỏ đóng |
| AC-002-35 | 19 | Khách bấm mua gói, đăng nhập, chọn hồ sơ trẻ em; làm lại với khôi phục giao dịch, rồi với lưu, thích, tải xuống một phim nhãn T18 | Hai lần đầu thấy ER-016-03, ba lần sau thấy ER-016-01; không có gì được mua, khôi phục, lưu, thích hay tải |

## F-003 Đăng nhập bằng Google, Apple

Người dùng vào app bằng tài khoản Google hoặc Apple. Lần đầu phải liên kết với một số điện thoại; các lần sau vào thẳng.

### Luồng chính

Bắt đầu khi người dùng bấm Google hoặc Apple ở màn Nhập tài khoản.

1. Cửa sổ của Google hoặc Apple mở ra. Người dùng chọn tài khoản và đồng ý.
2. Đã liên kết từ trước thì vào app, đi tiếp như bước 4 và 5 của F-002.
3. Chưa liên kết thì app mở màn **Liên kết tài khoản**. Người dùng nhập số điện thoại, rồi nhập OTP.
4. Số đó đã có tài khoản MyTV thì app liên kết vào tài khoản đó. Chưa có thì app mở màn Thoả thuận sử dụng dịch vụ (FR-001-01), rồi tạo tài khoản mới.
5. Vào app như bước 2.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Google hoặc Apple ở màn Nhập tài khoản"] --> D{"Đã tích ô đồng ý?"}
  D -->|"Chưa"| TB["TB-002-01, ở nguyên màn"] --> A
  D -->|"Rồi"| W["Cửa sổ của Google hoặc Apple"]
  W -->|"Người dùng đóng"| A
  W -->|"Báo lỗi"| E1["ER-003-01"] -->|"Thử lại, chọn cách khác"| A
  W -->|"Đồng ý"| L{"Đã liên kết với MyTV?"}
  L -->|"Rồi"| V{"Vào được không?"}
  L -->|"Chưa"| P["Màn Liên kết tài khoản"]
  P -->|"Đóng"| X["Về chỗ cũ, vẫn là khách, chưa liên kết; mở từ màn của FR-002-26 thì về màn đó"]
  P -->|"Số sai dạng"| E3["ER-003-03"] --> P
  P -->|"Tiếp tục"| O["Màn Nhập OTP theo F-001, lỗi ER-001-01 đến ER-001-05"]
  O -->|"Đúng mã"| S{"Số này thế nào?"}
  S -->|"Đã liên kết tài khoản khác cùng loại"| E2["ER-003-02"] -->|"Nhập số khác"| P
  E2 -->|"Đăng nhập bằng mật khẩu"| A
  S -->|"Đã có tài khoản"| LK["Liên kết, gói và hồ sơ giữ nguyên"] --> V
  S -->|"Chưa có tài khoản"| T["Màn Thoả thuận (FR-001-01)"]
  T -->|"Quay lại"| P
  T -->|"Đồng ý"| N["Tạo tài khoản, không bắt đặt mật khẩu"] --> V
  N -->|"Quá hạn xác thực"| E9["ER-001-09"] -->|"Xin mã mới, đúng mã thì tạo luôn"| O
  V -->|"Tài khoản bị khoá"| E7["ER-002-07"] --> TD["Gọi tổng đài (F-077)"]
  V -->|"Đủ thiết bị"| G["ER-002-06, gỡ thiết bị (F-010)"] -->|"Gỡ xong"| Z
  G -->|"Đóng, không gỡ"| X
  V -->|"Được"| Z["Vào app, làm tiếp việc đang dở (F-002)"]
  L & P & S & N -.->|"Mất mạng, hệ thống lỗi"| EM["ER-002-08, ER-002-09, Thử lại tại màn đó"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-003-01 | Chưa tích ô đồng ý (FR-002-05) mà bấm Google hoặc Apple thì app nhắc tích trước, chưa mở cửa sổ của họ. |
| FR-003-02 | Tài khoản đã liên kết thì vào thẳng, không hỏi số điện thoại, OTP hay mật khẩu. |
| FR-003-03 | Màn Liên kết tài khoản nói rõ vì sao cần số điện thoại và việc này chỉ làm một lần. |
| FR-003-04 | OTP theo FR-001-04 đến FR-001-09 và FR-001-16 đến FR-001-19. |
| FR-003-05 | Liên kết vào tài khoản đã có thì gói, hồ sơ, danh sách của tài khoản đó giữ nguyên. |
| FR-003-06 | Tạo tài khoản mới theo cách này không bắt đặt mật khẩu. Muốn có mật khẩu thì đặt sau (FR-007-08). |
| FR-003-07 | Số điện thoại đã liên kết với một tài khoản Google hoặc Apple khác cùng loại thì app báo và không ghi đè. |
| FR-003-08 | Người dùng ẩn email khi đăng nhập Apple thì vẫn vào được, app không đòi email. |
| FR-003-09 | Đóng cửa sổ của Google hoặc Apple thì về màn Nhập tài khoản, không hiện lỗi. |
| FR-003-10 | Đủ số thiết bị thì theo FR-002-12. Sau khi vào app thì theo FR-002-19 đến FR-002-23. |
| FR-003-11 | Màn Liên kết tài khoản nhận số điện thoại theo FR-002-03. Số sai dạng thì báo ngay dưới ô, chưa gửi OTP. |
| FR-003-12 | Đóng màn Liên kết tài khoản thì chưa liên kết gì, vẫn là khách. Lần sau bấm Google hoặc Apple thì làm lại từ bước nhập số. |
| FR-003-13 | Quay lại ở màn Thoả thuận thì về màn Liên kết tài khoản, số còn nguyên, tài khoản chưa được tạo. |
| FR-003-14 | Để màn Thoả thuận quá thời hạn xác thực (FR-001-21) rồi mới bấm Đồng ý thì app mời xin mã mới theo ER-001-09. Nhập xong thì tài khoản được tạo, không phải đồng ý lại. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-003-01 | Màn Liên kết tài khoản mở ra | Chữ dưới ô | MyTV cần số điện thoại để giữ gói và hồ sơ của bạn trên mọi thiết bị. Bạn chỉ làm việc này một lần. | Không có |
| TB-003-02 | Liên kết xong vào tài khoản đã có, hiện thay cho TB-002-02 | Thông báo ngắn | Đã liên kết Google với tài khoản MyTV của bạn. | Không có |
| TB-003-03 | Tạo tài khoản mới xong, hiện thay cho TB-002-02 | Thông báo ngắn | Đã tạo tài khoản MyTV và liên kết với Google. | Không có |

Dùng Apple thì thay chữ Google bằng Apple, ở cả bảng lỗi.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-003-01 | Google hoặc Apple báo lỗi | Chưa đăng nhập được bằng Google. | Thử lại, chọn cách khác |
| ER-003-02 | Số điện thoại đã liên kết với tài khoản khác | Số này đã liên kết với một tài khoản Google khác. | Nhập số khác, đăng nhập bằng mật khẩu, gọi tổng đài (F-077) |
| ER-003-03 | Số điện thoại sai dạng | Số điện thoại chưa đúng. | Sửa lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nhập tài khoản | Nhắc tích ô đồng ý, đang chờ Google hoặc Apple, Google hoặc Apple báo lỗi |
| Liên kết tài khoản | Trống, đã nhập, đang gửi, số sai dạng, số đã liên kết với tài khoản khác |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-003-01 | 01 | Chưa tích ô đồng ý, bấm Google | App nhắc tích ô; cửa sổ Google chưa mở |
| AC-003-02 | 02 | Đăng nhập bằng tài khoản Apple đã liên kết | Vào app, không hỏi thêm gì |
| AC-003-03 | 03, 04, 05 | Lần đầu dùng Google, nhập số đã có tài khoản MyTV đang có gói và hai hồ sơ, nhập đúng OTP | Màn liên kết có ghi lý do; vào đúng tài khoản đó, gói và hai hồ sơ còn nguyên |
| AC-003-04 | 06 | Lần đầu dùng Google, nhập số chưa có tài khoản | Qua màn Thoả thuận, vào app, không bị bắt đặt mật khẩu |
| AC-003-05 | 07 | Nhập số đã liên kết với một tài khoản Google khác | App báo; liên kết cũ còn nguyên |
| AC-003-06 | 08 | Đăng nhập Apple và chọn ẩn email | Vào được, không bị hỏi email |
| AC-003-07 | 09 | Mở cửa sổ Apple rồi đóng | Về màn Nhập tài khoản, không có thông báo lỗi |
| AC-003-08 | 10 | Khách bấm lưu phim, đăng nhập bằng Google | Phim được lưu, không phải bấm lại |
| AC-003-09 | 10 | Tài khoản Apple đã liên kết, tài khoản MyTV đã đủ thiết bị; gỡ một thiết bị trong danh sách | Vào app, không phải mở lại cửa sổ Apple |
| AC-003-10 | 11 | Ở màn Liên kết tài khoản, nhập số thiếu một chữ số | Lỗi hiện dưới ô, không nhận được tin nhắn nào |
| AC-003-11 | 12 | Đóng màn Liên kết tài khoản, rồi bấm lại đúng tài khoản Google đó | Lần đầu vẫn là khách; lần sau lại thấy màn Liên kết tài khoản |
| AC-003-12 | 13 | Lần đầu dùng Google, nhập số chưa có tài khoản và đúng OTP, rồi bấm Quay lại ở màn Thoả thuận | Về màn Liên kết tài khoản, số còn nguyên; đăng nhập số đó ở máy khác vẫn được coi là chưa có tài khoản |
| AC-003-13 | 14 | Lần đầu dùng Google, nhập số chưa có tài khoản và đúng OTP, để màn Thoả thuận quá thời hạn rồi bấm Đồng ý; xin và nhập mã mới | App mời xin mã mới; nhập xong thì vào app, không thấy lại màn Thoả thuận |

## F-004 Đăng nhập nhanh bằng 4G/5G

Thuê bao VinaPhone vào app bằng chính số đang dùng, không nhập gì.

### Luồng chính

Bắt đầu khi người dùng bấm 4G/5G ở màn Nhập tài khoản.

1. App hỏi hệ thống qua mạng di động để nhận ra số thuê bao.
2. Số đó đã có tài khoản thì vào app, đi tiếp như bước 4 và 5 của F-002.
3. Số đó chưa có tài khoản thì app mở màn Thoả thuận sử dụng dịch vụ (FR-001-01). Đồng ý xong thì tài khoản được tạo và vào app.

### Sơ đồ luồng

```mermaid
flowchart TD
  M0{"Máy có mạng di động?"} -->|"Không"| AN["Không hiện nút 4G/5G"]
  M0 -->|"Có"| A["Bấm 4G/5G ở màn Nhập tài khoản"]
  A --> D{"Đã tích ô đồng ý?"}
  D -->|"Chưa"| TB["TB-002-01, ở nguyên màn"] --> A
  D -->|"Rồi"| C{"Dữ liệu di động đang chạy?"}
  C -->|"Đang tắt, không có SIM, chế độ máy bay"| E1["ER-004-01"]
  E1 -->|"Mở Cài đặt, bật xong quay lại"| A
  C -->|"Có, dù đang bật Wi-Fi"| H{"Hệ thống nhận ra số?"}
  H -->|"Không phải VinaPhone"| E2["ER-004-02"] --> K["Chọn cách đăng nhập khác"]
  H -->|"Không nhận ra"| E3["ER-004-03"] -->|"Thử lại"| H
  E1 & E3 --> K
  H -->|"Mất mạng, hệ thống lỗi"| EM["ER-002-08, ER-002-09"] -->|"Thử lại"| H
  H -->|"Số chưa có tài khoản"| T["Màn Thoả thuận (FR-001-01)"]
  T -->|"Quay lại"| A
  T -->|"Đồng ý"| N["Tạo tài khoản, không OTP, không bắt đặt mật khẩu"] --> Z
  H -->|"Số đã có tài khoản"| V{"Vào được không?"}
  V -->|"Tài khoản bị khoá"| E7["ER-002-07"] --> TD["Gọi tổng đài (F-077)"]
  V -->|"Đủ thiết bị"| G["ER-002-06, gỡ thiết bị (F-010)"] -->|"Gỡ xong"| Z
  G -->|"Đóng, không gỡ"| KH["Về chỗ cũ, vẫn là khách; mở từ màn của FR-002-26 thì về màn đó"]
  V -->|"Được"| Z["Vào app, báo ba số cuối, làm tiếp việc đang dở (F-002)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-004-01 | Nút 4G/5G chỉ hiện trên máy có mạng di động. iPad chỉ có Wi-Fi thì không hiện. |
| FR-004-02 | Chưa tích ô đồng ý thì theo FR-003-01. |
| FR-004-03 | Đang bật cả Wi-Fi vẫn dùng được, không bắt tắt Wi-Fi. |
| FR-004-04 | Dữ liệu di động đang tắt thì app hướng dẫn bật, có nút mở Cài đặt. |
| FR-004-05 | Máy có hai SIM thì dùng số của SIM đang chạy dữ liệu di động. |
| FR-004-06 | Vào xong, app báo đã đăng nhập bằng số nào, chỉ hiện ba số cuối. |
| FR-004-07 | Tài khoản tạo theo cách này không cần OTP và không bắt đặt mật khẩu. |
| FR-004-08 | Đủ số thiết bị thì theo FR-002-12. Sau khi vào app thì theo FR-002-19 đến FR-002-23. |
| FR-004-09 | Máy không có SIM, đang ở chế độ máy bay, hoặc đã tắt dữ liệu di động riêng cho MyTV thì app báo như khi dữ liệu di động đang tắt. |
| FR-004-10 | Mở Cài đặt rồi quay lại thì vẫn ở màn Nhập tài khoản, nội dung đã nhập và ô đồng ý còn nguyên. Bấm 4G/5G lần nữa thì mới đăng nhập. |
| FR-004-11 | Quay lại ở màn Thoả thuận thì tài khoản chưa được tạo. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-004-01 | Vào xong bằng tài khoản đã có, hiện thay cho TB-002-02 | Thông báo ngắn | Đã đăng nhập bằng số có đuôi 456. | Không có |
| TB-004-02 | Tạo tài khoản mới xong, hiện thay cho TB-002-02 | Thông báo ngắn | Đã tạo tài khoản MyTV cho số có đuôi 456. | Không có |
| TB-004-03 | Đang nhận ra số thuê bao | Dải báo | Đang nhận số thuê bao qua mạng di động. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-004-01 | Dữ liệu di động đang tắt | Bật dữ liệu di động để đăng nhập bằng 4G/5G. | Mở Cài đặt, chọn cách khác |
| ER-004-02 | Không phải thuê bao VinaPhone | Cách này chỉ dùng cho thuê bao VinaPhone. | Chọn cách khác |
| ER-004-03 | Không nhận ra số | Chưa nhận ra số thuê bao của bạn. | Thử lại, chọn cách khác |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nhập tài khoản | Có và không có nút 4G/5G, đang nhận số, nhắc bật dữ liệu di động, không phải VinaPhone, không nhận ra số |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-004-01 | 01 | Mở màn Nhập tài khoản trên iPad chỉ có Wi-Fi | Không thấy nút 4G/5G |
| AC-004-02 | 02 | Chưa tích ô đồng ý, bấm 4G/5G | App nhắc tích ô, chưa đăng nhập |
| AC-004-03 | 03, 06 | SIM VinaPhone đã có tài khoản, bật cả Wi-Fi và dữ liệu di động | Vào đúng tài khoản của số đó; thấy ba số cuối |
| AC-004-04 | 04 | Tắt dữ liệu di động, bấm 4G/5G | Thấy hướng dẫn; nút mở đúng Cài đặt |
| AC-004-05 | 05 | Máy hai SIM, dữ liệu chạy trên SIM VinaPhone | Vào tài khoản của SIM VinaPhone |
| AC-004-06 | 05 | Máy hai SIM, dữ liệu chạy trên SIM mạng khác | Thấy thông báo chỉ dùng cho VinaPhone |
| AC-004-07 | 07 | Số VinaPhone chưa có tài khoản | Qua màn Thoả thuận rồi vào app, không hỏi OTP, không bắt đặt mật khẩu |
| AC-004-08 | 08 | Khách bấm lưu phim, đăng nhập bằng 4G/5G | Phim được lưu, không phải bấm lại |
| AC-004-09 | 08 | SIM VinaPhone có tài khoản đã đủ thiết bị; gỡ một thiết bị trong danh sách | Vào app, không phải bấm lại 4G/5G |
| AC-004-10 | 09 | Lần lượt rút SIM, bật chế độ máy bay kèm Wi-Fi, tắt dữ liệu di động riêng cho MyTV; mỗi lần bấm 4G/5G | Lần nào cũng thấy nhắc bật dữ liệu di động |
| AC-004-11 | 10 | Từ lời nhắc bấm Mở Cài đặt, bật dữ liệu di động, quay lại app | Vẫn ở màn Nhập tài khoản, ô đồng ý còn tích; bấm 4G/5G thì vào được |
| AC-004-12 | 11 | Số VinaPhone chưa có tài khoản; bấm Quay lại ở màn Thoả thuận, rồi nhập chính số đó | App coi số này là chưa có tài khoản |

## F-005 Đăng nhập điện thoại bằng mã QR trên TV

TV đã đăng nhập hiện mã QR. Điện thoại quét để vào cùng tài khoản.

### Luồng chính

Bắt đầu khi người dùng bấm nút quét mã ở màn Nhập tài khoản.

1. App mở màn **Quét mã**, kèm hướng dẫn mở mã trên TV: Cài đặt, Đăng nhập trên điện thoại.
2. Người dùng đưa mã trên TV vào khung.
3. App nhận mã, vào cùng tài khoản với TV, đi tiếp như bước 4 và 5 của F-002.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm quét mã ở màn Nhập tài khoản"] --> D{"Đã tích ô đồng ý?"}
  D -->|"Chưa"| TB["TB-002-01, ở nguyên màn"] --> A
  D -->|"Rồi"| Q{"Dùng được camera?"}
  Q -->|"Chưa hỏi lần nào"| H["TB-005-01, rồi iOS hỏi quyền"] --> Q
  Q -->|"Đã từ chối"| E1["ER-005-01"] -->|"Mở Cài đặt, bật quyền"| Q
  Q -->|"Không mở được"| E4["ER-005-04"] -->|"Thử lại"| Q
  E1 & E4 -->|"Chọn cách khác"| A
  Q -->|"Được"| S["Màn Quét mã"]
  S -->|"Đóng"| A
  S -->|"Mã vào khung"| M{"Mã gì?"}
  M -->|"Không phải của MyTV"| E3["ER-005-03"] -->|"Camera vẫn mở"| S
  M -->|"Hết hạn hoặc đã dùng"| E2["ER-005-02"] -->|"Lấy mã mới trên TV"| S
  M -->|"Mã để đăng nhập TV"| F6["Theo F-006, lối cho khách"]
  M -->|"Mã để đăng nhập điện thoại"| V{"Vào được không?"}
  V -->|"Mất mạng, hệ thống lỗi"| EM["ER-002-08, ER-002-09"] -->|"Thử lại, không phải quét lại"| V
  V -->|"Tài khoản bị khoá"| E7["ER-002-07"] --> TD["Gọi tổng đài (F-077)"]
  V -->|"Đủ thiết bị"| G["ER-002-06, gỡ thiết bị (F-010)"] -->|"Gỡ xong"| Z
  G -->|"Đóng, không gỡ"| KH["Về chỗ cũ, vẫn là khách; mở từ màn của FR-002-26 thì về màn đó"]
  V -->|"Được"| Z["Vào cùng tài khoản với TV, làm tiếp việc đang dở (F-002)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-005-01 | Chưa tích ô đồng ý thì theo FR-003-01. |
| FR-005-02 | App chỉ xin quyền camera khi người dùng bấm quét mã, và nói rõ để làm gì. Đã từ chối thì app hướng dẫn mở lại, có nút mở Cài đặt. |
| FR-005-03 | Mã vào khung là app nhận ngay, không phải bấm chụp. |
| FR-005-04 | Mã đã hết hạn thì app báo lấy mã mới trên TV; camera vẫn mở để quét tiếp. |
| FR-005-05 | Mã không phải của MyTV thì app báo và quét tiếp, không mở địa chỉ nằm trong mã. |
| FR-005-06 | Đủ số thiết bị thì theo FR-002-12. Sau khi vào app thì theo FR-002-19 đến FR-002-23. |
| FR-005-07 | Mã đã dùng một lần hoặc đã bị từ chối thì báo như mã hết hạn. Mã còn hạn hay không do hệ thống trả lời, app không so với giờ trên máy. |
| FR-005-08 | Mất mạng sau khi app đã nhận mã thì bấm Thử lại là gửi lại đúng mã đó, không phải quét lại. |
| FR-005-09 | Camera không mở được vì lý do khác ngoài quyền thì app báo, cho thử lại hoặc chọn cách khác. |
| FR-005-10 | Bật quyền camera trong Cài đặt rồi mở lại app thì vào lại màn Quét mã, kể cả khi iOS đã đóng app lúc đổi quyền. |
| FR-005-11 | Đóng màn Quét mã thì camera tắt và app về đúng màn trước đó. |
| FR-005-12 | Khách quét mã để đăng nhập TV ở màn này thì theo FR-006-08. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-005-01 | Bấm quét mã lần đầu, trước khi iOS hỏi quyền | Hộp báo | MyTV cần camera để quét mã QR đăng nhập. App không chụp và không lưu hình. | Tiếp tục |
| TB-005-02 | iOS hỏi quyền camera, ngay sau TB-005-01 | Hộp hỏi, do iOS hiện | MyTV dùng camera để quét mã QR đăng nhập. | Nút của iOS |
| TB-005-03 | Đang quét | Dải báo | Trên TV, mở Cài đặt, chọn Đăng nhập trên điện thoại, rồi đưa mã vào khung. | Không có |
| TB-005-04 | Đã nhận mã | Dải báo | Đã nhận mã. Đang đăng nhập. | Không có |

Vào xong thì dùng TB-002-02.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-005-01 | Không có quyền camera | MyTV cần camera để quét mã. | Mở Cài đặt, chọn cách khác |
| ER-005-02 | Mã hết hạn | Mã đã hết hạn. Lấy mã mới trên TV. | Quét mã mới |
| ER-005-03 | Mã không phải của MyTV | Đây không phải mã đăng nhập MyTV. | Quét mã khác |
| ER-005-04 | Không mở được camera | Không mở được camera. | Thử lại, chọn cách khác |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Quét mã | Giải thích trước khi xin quyền, đang quét, đã nhận mã và đang xử lý, mã hết hạn, mã lạ, chưa có quyền camera, không mở được camera, mất mạng |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-005-01 | 03 | Quét mã trên TV đang đăng nhập | Điện thoại vào đúng tài khoản của TV, không phải bấm chụp |
| AC-005-02 | 01 | Chưa tích ô đồng ý, bấm quét mã | App nhắc tích ô, camera chưa mở |
| AC-005-03 | 02 | Từ chối quyền camera, rồi bấm quét mã lần nữa | Thấy hướng dẫn; nút mở đúng Cài đặt |
| AC-005-04 | 04 | Để mã trên TV hết hạn rồi quét; sau đó lấy mã mới và quét | Lần đầu báo hết hạn; lần sau vào được mà không phải mở lại màn quét |
| AC-005-05 | 05 | Quét một mã QR dẫn tới website bất kỳ | App báo mã lạ, không mở website |
| AC-005-06 | 06 | Tài khoản của TV đã đủ thiết bị | Thấy danh sách thiết bị để gỡ; gỡ xong thì vào app |
| AC-005-07 | 02 | Cài app mới, bấm quét mã | Thấy câu giải thích, bấm Tiếp tục rồi mới thấy iOS hỏi quyền |
| AC-005-08 | 07 | Chỉnh giờ trên máy nhanh hơn 2 phút, rồi quét mã vừa hiện trên TV; sau đó dùng máy khác quét lại đúng mã đó | Máy đầu vào được; máy sau bị báo mã hết hạn |
| AC-005-09 | 08 | Quét mã xong thì mất mạng ngay; bật mạng, bấm Thử lại khi mã còn hạn | Vào được, không phải quét lại |
| AC-005-10 | 09 | Chạy trên máy có camera không mở được, rồi bấm chọn cách khác | Thấy báo không mở được camera, không phải màn đen; về màn Nhập tài khoản |
| AC-005-11 | 10 | Từ chối quyền camera, bấm Mở Cài đặt, bật quyền, mở lại app | Vào lại màn Quét mã, camera đang chạy |
| AC-005-12 | 11 | Đang quét thì đóng màn | Về màn Nhập tài khoản, nội dung đã nhập còn nguyên; đèn báo camera của iOS tắt |
| AC-005-13 | 12 | Là khách, quét mã trên màn Đăng nhập của TV | Thấy lời mời đăng nhập trên máy này, TV chưa đăng nhập |

## F-006 Đăng nhập Smart TV bằng app điện thoại

Điện thoại đã đăng nhập quét mã QR trên TV để TV vào cùng tài khoản, không phải gõ mật khẩu bằng điều khiển.

### Luồng chính

Bắt đầu khi TV đang ở màn Đăng nhập và hiện mã QR.

1. Trên điện thoại, người dùng vào trang Tài khoản, bấm nút quét mã.
2. Người dùng đưa mã trên TV vào khung.
3. App hỏi lại: đăng nhập tài khoản này trên TV đó không.
4. Người dùng bấm Đăng nhập. TV vào app, điện thoại báo đã xong.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["TV hoặc website hiện mã, người dùng bấm quét mã"] --> Q{"Dùng được camera?"}
  Q -->|"Chưa hỏi lần nào"| H["TB-005-01, rồi iOS hỏi quyền"] --> Q
  Q -->|"Đã từ chối, không mở được"| C1["ER-005-01, ER-005-04"] -->|"Mở Cài đặt, Thử lại"| Q
  Q -->|"Được"| S["Màn Quét mã"]
  S -->|"Đóng"| X["Về màn trước, TV chưa đăng nhập"]
  S -->|"Mã vào khung"| M{"Mã gì?"}
  M -->|"Không phải của MyTV"| E5["ER-005-03"] --> S
  M -->|"Hết hạn, đã dùng, đã từ chối"| E6["ER-005-02"] --> S
  M -->|"Mã để đăng nhập điện thoại"| E3["ER-006-03"] --> S
  M -->|"Mã để đăng nhập TV, website"| K{"Máy này đã đăng nhập?"}
  K -->|"Chưa, là khách"| L["TB-006-07"] -->|"Để sau"| X
  L -->|"Đăng nhập xong (F-002)"| R
  L -->|"Đăng nhập xong, chọn hồ sơ trẻ em"| TR["ER-016-03, rồi ở Trang chủ, TV chưa đăng nhập"]
  K -->|"Rồi"| R{"Hỏi lại, TB-006-02, TB-006-03"}
  R -->|"Từ chối"| N["TB-006-06, TV không đăng nhập, mã bị huỷ"]
  R -->|"Đóng, không chọn"| X
  R -->|"Mã hết hạn trong lúc hỏi"| E2["ER-006-02"] --> S
  R -->|"Đăng nhập"| V{"TV vào được không?"}
  V -->|"Đủ thiết bị"| G["ER-002-06, gỡ thiết bị (F-010)"] -->|"Gỡ xong"| V
  G -->|"Đóng, không gỡ"| X
  G -->|"Gỡ xong nhưng mã đã hết hạn"| E2
  V -->|"Không vào được, chờ quá 15 giây"| E1["ER-006-01"] --> S
  V -->|"Điện thoại mất mạng, hệ thống lỗi"| EM["ER-002-08, ER-002-09"] -->|"Thử lại"| V
  V -->|"Được"| Z["TV vào app, điện thoại báo TB-006-05"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-006-01 | Nút quét mã nằm ở trang Tài khoản và màn Thông tin tài khoản (F-008), trừ khi đang ở hồ sơ trẻ em (FR-006-16). |
| FR-006-02 | Màn quét theo FR-005-02 đến FR-005-05 và FR-005-07 đến FR-005-11. |
| FR-006-03 | Quét xong app luôn hỏi lại, ghi rõ thiết bị sắp đăng nhập và tài khoản sẽ dùng, có nút Đăng nhập và Từ chối. App không tự đăng nhập. |
| FR-006-04 | Từ chối thì TV không đăng nhập và mã đó không dùng lại được. |
| FR-006-05 | Điện thoại chỉ báo thành công khi TV đã vào. |
| FR-006-06 | Tài khoản đã đủ số thiết bị thì app hiện danh sách để gỡ bớt (F-010), gỡ xong thì TV vào tiếp. |
| FR-006-07 | Mã đăng nhập trên website MyTV cũng quét được bằng lối này và cũng được hỏi lại. |
| FR-006-08 | Khách quét mã đăng nhập TV thì được mời đăng nhập trên điện thoại. Xong thì app hỏi tiếp như FR-006-03, nếu mã còn hạn. |
| FR-006-09 | Đóng hộp hỏi lại mà không chọn thì TV chưa đăng nhập; mã còn hạn thì quét lại được. |
| FR-006-10 | Bấm Đăng nhập mà sau 15 giây TV chưa vào thì app báo TV chưa đăng nhập được, không báo thành công. |
| FR-006-11 | Máy này đã đăng nhập mà quét mã để đăng nhập điện thoại (F-005) thì app báo và quét tiếp, không đổi tài khoản. |
| FR-006-12 | Trong câu hỏi lại, tài khoản ghi theo FR-008-08, thiết bị không có tên thì ghi theo FR-010-09. |
| FR-006-13 | App đã báo TV chưa đăng nhập được thì mã đó hết hiệu lực; TV có mạng lại cũng không tự vào. |
| FR-006-14 | Mất mạng lúc bấm Từ chối thì app báo như ER-002-08 và hộp hỏi còn nguyên. TV không vào được, vì chưa ai bấm Đăng nhập. |
| FR-006-15 | Đóng danh sách thiết bị (FR-006-06) khi chưa gỡ đủ thì TV chưa đăng nhập, máy này vẫn đăng nhập như thường. Gỡ đủ mà mã đã hết hạn thì theo ER-006-02, các thiết bị vừa gỡ vẫn tính là đã gỡ. |
| FR-006-16 | Hồ sơ trẻ em (F-016) không đăng nhập được TV và không có nút quét mã. Khách quét mã TV, đăng nhập xong mà chọn hồ sơ trẻ em thì app hiện ER-016-03 rồi ở Trang chủ, không hỏi lại về TV, TV chưa đăng nhập. Đổi sang hồ sơ khác thì phải quét lại mã. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-006-01 | Đang quét | Dải báo | Đưa mã QR trên màn Đăng nhập của TV hoặc website vào khung. | Không có |
| TB-006-02 | Đọc được mã của TV | Hộp hỏi | Đăng nhập tài khoản … trên TV …? Chỉ đồng ý khi TV này đang ở trước mặt bạn. | Đăng nhập, Từ chối |
| TB-006-03 | Đọc được mã của website | Hộp hỏi | Đăng nhập tài khoản … trên website MyTV, trình duyệt …? Chỉ đồng ý khi bạn đang mở trang này. | Đăng nhập, Từ chối |
| TB-006-04 | Đã bấm Đăng nhập, TV chưa vào | Dải báo | Đang chờ TV đăng nhập. | Không có |
| TB-006-05 | TV đã vào | Thông báo ngắn | TV đã đăng nhập. | Không có |
| TB-006-06 | Đã bấm Từ chối | Thông báo ngắn | Đã từ chối. TV không được đăng nhập. | Không có |
| TB-006-07 | Khách quét mã đăng nhập TV | Hộp hỏi | Đăng nhập trên máy này trước. Xong, MyTV sẽ hỏi bạn về TV này. | Đăng nhập, Để sau |

Mã của website thì thay chữ TV bằng website, ở cả bảng lỗi. Xin quyền camera dùng TB-005-01 và TB-005-02.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-006-01 | TV không vào được | TV chưa đăng nhập được. Lấy mã mới rồi quét lại. | Quét lại |
| ER-006-02 | Mã hết hạn trong lúc đang hỏi lại | Mã đã hết hạn. Lấy mã mới trên TV. | Quét mã mới |
| ER-006-03 | Quét mã để đăng nhập điện thoại khi máy này đã đăng nhập | Máy này đã đăng nhập rồi. Mã này không dùng để đăng nhập TV. | Quét mã khác, chuyển tài khoản (F-009) |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Quét mã | Như F-005, thêm mã để đăng nhập điện thoại |
| Hỏi lại trước khi đăng nhập | Cho TV, cho website, đang chờ TV, thành công, đã từ chối, không vào được, mã hết hạn |
| Lời mời khách đăng nhập trước | Mặc định |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-006-01 | 01, 02, 03, 05 | Vào trang Tài khoản, quét mã trên TV, bấm Đăng nhập | App hỏi lại có ghi tên thiết bị và tài khoản; TV vào đúng tài khoản; điện thoại báo xong sau khi TV đã vào |
| AC-006-02 | 03 | Quét mã rồi không bấm gì | TV vẫn ở màn đăng nhập |
| AC-006-03 | 04 | Bấm Từ chối, rồi quét lại đúng mã đó | TV không đăng nhập; mã cũ bị báo không dùng được |
| AC-006-04 | 06 | Tài khoản đã đủ thiết bị; gỡ một thiết bị | TV vào được, không phải quét lại |
| AC-006-05 | 07 | Quét mã đăng nhập trên website MyTV | App hỏi lại; đồng ý thì website vào đúng tài khoản |
| AC-006-06 | 08 | Khách quét mã đăng nhập TV, rồi đăng nhập trên điện thoại | App hỏi lại cho đúng TV đó, không phải quét lại |
| AC-006-07 | 02, 03 | Quét mã trên TV, chờ mã hết hạn trong lúc hộp hỏi đang mở, rồi bấm Đăng nhập | Thấy báo mã hết hạn, TV không đăng nhập; lấy mã mới thì quét được ngay |
| AC-006-08 | 09 | Quét mã trên TV, đóng hộp hỏi, quét lại ngay | TV chưa đăng nhập; lần sau app hỏi lại như thường |
| AC-006-09 | 10 | Bấm Đăng nhập rồi rút mạng của TV | Sau 15 giây điện thoại báo TV chưa đăng nhập được |
| AC-006-10 | 11 | Đang đăng nhập, quét mã để đăng nhập điện thoại trên TV của tài khoản khác | App báo máy đã đăng nhập; tài khoản trên máy không đổi |
| AC-006-11 | 12 | Tài khoản có tên hiển thị là số điện thoại, TV không có tên; quét mã trên TV | Câu hỏi lại chỉ có ba số cuối và chữ TV |
| AC-006-12 | 13 | Bấm Đăng nhập rồi rút mạng của TV; điện thoại báo xong thì cắm mạng lại cho TV | TV vẫn ở màn Đăng nhập; quét lại mã cũ thì bị báo hết hạn |
| AC-006-13 | 14 | Quét mã trên TV, tắt mạng điện thoại, bấm Từ chối; bật mạng, bấm Từ chối lần nữa | Lần đầu thấy lỗi mất mạng, hộp hỏi còn nguyên; lần sau báo đã từ chối; TV không vào ở cả hai lần |
| AC-006-14 | 15 | Tài khoản đã đủ thiết bị, quét mã trên TV, bấm Đăng nhập rồi đóng danh sách; làm lại, lần này để mã hết hạn rồi mới gỡ một thiết bị | Lần đầu TV chưa đăng nhập, điện thoại vẫn đăng nhập; lần sau app báo mã hết hạn, quét mã mới thì TV vào luôn |
| AC-006-15 | 01, 16 | Khách quét mã trên TV, đăng nhập rồi chọn hồ sơ trẻ em; sau đó mở trang Tài khoản | Thấy ER-016-03, không thấy hộp hỏi về TV; TV vẫn ở màn Đăng nhập; trang Tài khoản không có nút quét mã |

## F-007 Quên và đổi mật khẩu

Người quên mật khẩu đặt mật khẩu mới bằng OTP. Người đang đăng nhập đổi mật khẩu bằng mật khẩu cũ.

### Luồng chính

**Quên mật khẩu**, bắt đầu khi bấm Quên mật khẩu ở màn Nhập mật khẩu (FR-002-10).

1. App gửi OTP tới số điện thoại của tài khoản, mở màn Nhập OTP.
2. Nhập đúng OTP thì app mở màn **Đặt mật khẩu mới**.
3. Người dùng đặt mật khẩu mới, bấm Hoàn tất. App đăng nhập luôn, đi tiếp như bước 4 và 5 của F-002.

**Đổi mật khẩu**, bắt đầu khi bấm Đổi mật khẩu ở màn Thông tin tài khoản (F-008).

1. App mở màn **Đổi mật khẩu**. Người dùng nhập mật khẩu cũ, mật khẩu mới, nhập lại mật khẩu mới.
2. Bấm Cập nhật. App báo đã đổi và quay về màn Thông tin tài khoản.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Quên mật khẩu ở màn Nhập mật khẩu"] --> S{"Tài khoản nhận được OTP?"}
  S -->|"Không có số điện thoại"| E3["ER-007-03"] --> TD["Gọi tổng đài (F-077)"]
  S -->|"Tài khoản bị khoá"| E7["ER-002-07"] --> TD
  S -->|"Có"| O["Màn Nhập OTP theo F-001, lỗi ER-001-01 đến ER-001-05"]
  O -->|"Đúng mã"| M["Màn Đặt mật khẩu mới"]
  M -->|"Hoàn tất"| K{"Kết quả?"}
  K -->|"Trùng mật khẩu cũ"| E2["ER-007-02"] --> M
  K -->|"Quá hạn xác thực"| E9["ER-001-09"] -->|"Xin mã mới"| O
  K -->|"Xong"| N["Đặt lại thì báo tài khoản, TB-007-06"] --> T{"Mở từ màn nào?"}
  T -->|"Nhập mật khẩu, đã đủ thiết bị"| G["ER-002-06, gỡ thiết bị (F-010)"] -->|"Gỡ xong"| V
  G -->|"Đóng, không gỡ"| KH["Về chỗ cũ, là khách, mật khẩu mới đã dùng được"]
  T -->|"Nhập mật khẩu"| V["Vào app, làm tiếp việc đang dở (F-002)"]
  T -->|"Thông tin tài khoản"| I["Về màn Thông tin tài khoản, vẫn đăng nhập"]
  B["Mục mật khẩu ở màn Thông tin tài khoản"] --> C{"Đã có mật khẩu?"}
  C -->|"Chưa, mục tên là Đặt mật khẩu"| S
  C -->|"Rồi, mục tên là Đổi mật khẩu"| D["Màn Đổi mật khẩu"]
  D -->|"Quên mật khẩu"| S
  D -->|"Cập nhật"| R{"Kết quả?"}
  R -->|"Sai mật khẩu cũ"| E1["ER-007-01"] --> D
  R -->|"Sai quá số lần"| E4["ER-002-03, nút tắt và đếm ngược"] --> D
  R -->|"Trùng mật khẩu cũ"| E5["ER-007-02"] --> D
  R -->|"Xong"| I
  O & M & D -->|"Đóng"| X["Về màn trước, mật khẩu cũ còn nguyên"]
  S & K & R -.->|"Mất mạng, hệ thống lỗi"| EM["ER-002-08, ER-002-09, Thử lại tại màn đó"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-007-01 | OTP theo FR-001-04 đến FR-001-09 và FR-001-16 đến FR-001-19. |
| FR-007-02 | Tài khoản không có số điện thoại thì app nói rõ không đặt lại được trong app, kèm lối gọi tổng đài (F-077). |
| FR-007-03 | Mật khẩu mới theo FR-001-10 đến FR-001-12. |
| FR-007-04 | Đặt lại xong thì vào app luôn, không phải nhập lại mật khẩu. Tài khoản đang bị chặn vì nhập sai nhiều lần (FR-002-11) thì hết bị chặn. |
| FR-007-05 | Cả hai màn có ô Đăng xuất khỏi các thiết bị khác. Màn Đặt mật khẩu mới tích sẵn, màn Đổi mật khẩu không tích sẵn. |
| FR-007-06 | Nhập sai mật khẩu cũ được tính chung với số lần nhập sai ở FR-002-11. |
| FR-007-07 | Mật khẩu mới trùng mật khẩu cũ thì không nhận. |
| FR-007-08 | Tài khoản chưa có mật khẩu (tạo bằng Google, Apple, 4G/5G) thì mục này tên là Đặt mật khẩu, dùng OTP thay cho mật khẩu cũ. |
| FR-007-09 | Đổi xong, máy đang dùng vẫn đăng nhập. |
| FR-007-10 | Đóng màn khi chưa bấm Hoàn tất hoặc Cập nhật thì mật khẩu cũ còn nguyên, không thiết bị nào bị đăng xuất. |
| FR-007-11 | Bấm Quên mật khẩu ở màn Đổi mật khẩu thì làm theo luồng Quên mật khẩu cho tài khoản đang dùng. Xong thì về màn Thông tin tài khoản, không phải đăng nhập lại. |
| FR-007-12 | Đặt lại mật khẩu mà không đăng xuất các thiết bị khác, tài khoản lại đã đủ số thiết bị, thì theo FR-002-12. |
| FR-007-13 | Quá hạn xác thực trước khi bấm Hoàn tất thì theo FR-001-21. |
| FR-007-14 | Đặt lại mật khẩu bằng OTP xong, kể cả khi mở từ màn Đổi mật khẩu (FR-007-11), thì tài khoản có thêm một mục trong danh sách thông báo (F-029), và máy khác còn đăng nhập nhận thông báo iOS TB-007-06. Người dùng không tắt được loại này. Đổi bằng mật khẩu cũ và đặt mật khẩu lần đầu thì không có. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-007-01 | Đặt lại mật khẩu xong, hiện thay cho TB-002-02 | Thông báo ngắn | Đã đặt mật khẩu mới. Bạn đang đăng nhập. | Không có |
| TB-007-02 | Đổi mật khẩu xong | Thông báo ngắn | Đã đổi mật khẩu. | Không có |
| TB-007-03 | Đặt lại, đổi hoặc đặt lần đầu xong, có tích ô Đăng xuất khỏi các thiết bị khác, hiện thay cho TB-007-01, TB-007-02, TB-007-04 | Thông báo ngắn | Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất. | Không có |
| TB-007-04 | Đặt mật khẩu lần đầu xong | Thông báo ngắn | Đã đặt mật khẩu. Từ giờ bạn đăng nhập được bằng mật khẩu. | Không có |
| TB-007-05 | Dưới ô Đăng xuất khỏi các thiết bị khác | Chữ dưới ô | Nên chọn nếu bạn nghĩ người khác biết mật khẩu cũ. | Không có |
| TB-007-06 | Đặt lại mật khẩu bằng OTP xong, trên các máy khác còn đăng nhập | Thông báo iOS | Mật khẩu tài khoản MyTV vừa được đặt lại. | Không có, bấm vào thì theo F-029 |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-007-01 | Sai mật khẩu cũ | Mật khẩu cũ chưa đúng. | Nhập lại, Quên mật khẩu |
| ER-007-02 | Mật khẩu mới trùng mật khẩu cũ | Mật khẩu mới phải khác mật khẩu cũ. | Nhập mật khẩu khác |
| ER-007-03 | Tài khoản không có số điện thoại | Tài khoản này chưa có số điện thoại để nhận mã. | Gọi tổng đài (F-077) |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Đặt mật khẩu mới | Như màn Đặt mật khẩu của F-001, bỏ ô mã giới thiệu, thêm ô Đăng xuất khỏi các thiết bị khác và lỗi trùng mật khẩu cũ |
| Đổi mật khẩu | Trống, chưa đạt quy tắc, sẵn sàng, đang gửi, sai mật khẩu cũ, đang đếm ngược, trùng mật khẩu cũ, đã đổi xong |
| Không có số điện thoại | Lý do và lối gọi tổng đài |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-007-01 | 01, 03, 04 | Bấm Quên mật khẩu, nhập đúng OTP, đặt mật khẩu mới | Vào app luôn; lần sau đăng nhập được bằng mật khẩu mới |
| AC-007-02 | 04 | Đang bị chặn vì nhập sai nhiều lần thì đặt lại mật khẩu | Vào được ngay, không phải chờ hết giờ |
| AC-007-03 | 02 | Bấm Quên mật khẩu với tài khoản không có số điện thoại | Thấy lý do và lối gọi tổng đài |
| AC-007-04 | 05 | Đặt lại mật khẩu, giữ nguyên ô đã tích | Các thiết bị khác về chế độ khách |
| AC-007-05 | 05, 09 | Đổi mật khẩu, không tích ô | Máy này và các thiết bị khác vẫn đăng nhập |
| AC-007-06 | 06 | Nhập sai mật khẩu cũ tới khi quá số lần | Nút Cập nhật tắt và đếm ngược |
| AC-007-07 | 07 | Nhập mật khẩu mới giống mật khẩu cũ | Báo lỗi, mật khẩu không đổi |
| AC-007-08 | 08 | Mở màn Thông tin tài khoản của tài khoản tạo bằng Google | Thấy mục Đặt mật khẩu; nhập OTP xong thì đặt được, không hỏi mật khẩu cũ |
| AC-007-09 | 10 | Nhập đúng OTP rồi đóng màn Đặt mật khẩu mới | Mật khẩu cũ vẫn dùng được; các thiết bị khác vẫn đăng nhập |
| AC-007-10 | 11 | Ở màn Đổi mật khẩu, bấm Quên mật khẩu, nhập OTP, đặt mật khẩu mới | Về màn Thông tin tài khoản, máy này vẫn đăng nhập |
| AC-007-11 | 12 | Tài khoản đã đủ thiết bị; đặt lại mật khẩu, bỏ tích ô đăng xuất các thiết bị khác | Thấy danh sách thiết bị; gỡ một thiết bị thì vào app, không nhập lại mật khẩu |
| AC-007-12 | 13 | Nhập đúng OTP, chờ quá thời hạn rồi bấm Hoàn tất | App mời xin mã mới; mật khẩu cũ vẫn dùng được cho tới khi đặt xong |
| AC-007-13 | 14 | Tài khoản đang đăng nhập trên một máy khác; đặt lại mật khẩu, bỏ tích ô đăng xuất các thiết bị khác; sau đó đổi mật khẩu bằng mật khẩu cũ | Lần đầu máy kia nhận TB-007-06, danh sách thông báo có một mục về việc này, trang Cài đặt không có công tắc tắt nó; lần sau không có thông báo |

## F-008 Thông tin tài khoản

Người dùng xem thông tin tài khoản và sửa tên hiển thị, email.

### Luồng chính

Bắt đầu khi người dùng bấm vào tên mình ở trang Tài khoản.

1. App mở màn **Thông tin tài khoản**.
2. Người dùng bấm Chỉnh sửa, sửa tên hiển thị hoặc email, bấm Lưu.
3. App báo đã lưu và hiện thông tin mới.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm vào tên mình ở trang Tài khoản"] --> B{"Tải được thông tin?"}
  B -->|"Mất mạng, có thông tin lần trước"| C["TB-008-04, nút Chỉnh sửa tắt"]
  C -->|"Có mạng lại"| B
  B -->|"Không, chưa có thông tin lần trước"| E4["ER-008-04"] -->|"Thử lại"| B
  B -->|"Được"| I["Màn Thông tin tài khoản"]
  I -->|"Sao chép ID"| CP["TB-008-03"]
  I -->|"Chọn một lối"| L["Mật khẩu (F-007), thiết bị (F-010), quét mã (F-006), xoá tài khoản (F-012)"]
  I -->|"Chỉnh sửa"| S["Màn Chỉnh sửa"]
  S -->|"Email sai dạng"| E1["ER-008-01, nút Lưu tắt"] --> S
  S -->|"Tên để trống"| E2["ER-008-02, nút Lưu tắt"] --> S
  S -->|"Rời màn, chưa đổi gì"| I
  S -->|"Rời màn, có thay đổi"| H{"TB-008-02"}
  H -->|"Sửa tiếp"| S
  H -->|"Bỏ thay đổi"| I
  S -->|"Lưu"| R{"Lưu được không?"}
  R -->|"Không, kể cả mất mạng"| E3["ER-008-03, nội dung còn nguyên"] -->|"Thử lại"| R
  R -->|"Được"| Z["TB-008-01, hiện thông tin mới"] --> I
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-008-01 | Hiện ID tài khoản, tên tài khoản, số điện thoại, tên hiển thị, email. Mục chưa có thì ghi Chưa cập nhật. |
| FR-008-02 | Chỉ sửa được tên hiển thị và email. |
| FR-008-03 | ID tài khoản có nút sao chép, để đọc cho tổng đài khi cần hỗ trợ. |
| FR-008-04 | Nút Lưu chỉ bật khi có thay đổi và nội dung hợp lệ. |
| FR-008-05 | Rời màn khi chưa lưu thì app hỏi lại. |
| FR-008-06 | Màn này có lối tới Đổi mật khẩu (F-007), Quản lý thiết bị (F-010), quét mã (F-006), Xoá tài khoản (F-012). |
| FR-008-07 | Mất mạng thì vẫn hiện thông tin của lần xem trước, nút Chỉnh sửa tắt. |
| FR-008-08 | Các màn khác trong app gọi tài khoản bằng tên hiển thị. Chưa có tên hiển thị, hoặc tên đó là số điện thoại, thì ghi "Tài khoản đuôi 456". Tài khoản không có số điện thoại thì ghi tên tài khoản. |
| FR-008-09 | Tên hiển thị dài 1 đến 50 ký tự, đủ 50 thì không gõ thêm được. Chỉ có dấu cách thì tính là để trống. |
| FR-008-10 | Xoá trống email rồi lưu được, khi đó màn ghi Chưa cập nhật. |
| FR-008-11 | Chưa có thông tin lần trước mà không tải được thì app báo lỗi, có Thử lại, không hiện các mục trống. |
| FR-008-12 | Dấu cách ở đầu và cuối của tên hiển thị và email bị bỏ khi lưu. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-008-01 | Lưu xong | Thông báo ngắn | Đã lưu thay đổi. | Không có |
| TB-008-02 | Rời màn Chỉnh sửa khi chưa lưu | Hộp hỏi | Bỏ các thay đổi chưa lưu? | Bỏ thay đổi, Sửa tiếp |
| TB-008-03 | Bấm sao chép ID | Thông báo ngắn | Đã sao chép ID tài khoản. | Không có |
| TB-008-04 | Mất mạng, đang hiện thông tin lần trước | Dải báo | Không có kết nối mạng. Đây là thông tin của lần xem trước. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-008-01 | Email sai dạng | Email chưa đúng. | Sửa lại |
| ER-008-02 | Tên hiển thị để trống | Nhập tên hiển thị. | Nhập tên |
| ER-008-03 | Lưu không được | Chưa lưu được thay đổi. | Thử lại; nội dung vừa sửa còn nguyên |
| ER-008-04 | Không tải được thông tin, chưa có thông tin lần trước | Chưa tải được thông tin tài khoản. | Thử lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Thông tin tài khoản | Đang tải, đủ thông tin, có mục chưa cập nhật, mất mạng, không tải được |
| Chỉnh sửa | Chưa đổi gì, có thay đổi, lỗi ở ô, đang lưu, lưu không được, hỏi lại khi rời màn |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-008-01 | 01 | Mở màn với tài khoản chưa có email | Thấy đủ năm mục; email ghi Chưa cập nhật |
| AC-008-02 | 02, 04 | Bấm Chỉnh sửa, đổi tên hiển thị, bấm Lưu | Chỉ hai ô sửa được; Lưu chỉ bật sau khi đổi; tên mới hiện ở cả trang Tài khoản |
| AC-008-03 | 03 | Bấm sao chép ID | Dán ra đúng ID |
| AC-008-04 | 04 | Nhập email thiếu tên miền | Lỗi hiện dưới ô, nút Lưu tắt |
| AC-008-05 | 05 | Sửa tên rồi bấm quay lại | App hỏi lại; chọn bỏ thì tên cũ còn nguyên |
| AC-008-06 | 06 | Bấm lần lượt từng lối | Mở đúng màn tương ứng |
| AC-008-07 | 07 | Tắt mạng rồi mở màn | Thấy thông tin lần trước; Chỉnh sửa tắt |
| AC-008-08 | 04 | Đổi tên rồi tắt mạng, bấm Lưu; bật mạng, bấm Thử lại | Lần đầu báo chưa lưu được, tên vừa gõ còn nguyên; lần sau lưu được |
| AC-008-09 | 08 | Đặt tên hiển thị là một số điện thoại, rồi mở trang Tài khoản | Chỉ thấy "Tài khoản đuôi" kèm ba số cuối; số đầy đủ chỉ có ở màn Thông tin tài khoản |
| AC-008-10 | 09 | Gõ tên 51 ký tự; sau đó xoá hết và gõ ba dấu cách | Ký tự thứ 51 không vào ô; tên toàn dấu cách thì nút Lưu tắt |
| AC-008-11 | 10 | Xoá trống email, bấm Lưu | Lưu được; email ghi Chưa cập nhật |
| AC-008-12 | 11 | Cài app mới, đăng nhập, tắt mạng rồi mở màn lần đầu | Thấy báo chưa tải được và nút Thử lại; bật mạng thì hiện đủ |
| AC-008-13 | 12 | Sửa tên hiển thị thành tên cũ thêm hai dấu cách ở cuối; rồi gõ email có dấu cách ở cuối và bấm Lưu | Lần đầu nút Lưu vẫn tắt vì không có gì đổi; lần sau email lưu được, không còn dấu cách |

## F-009 Đăng xuất, chuyển tài khoản

Người dùng rời tài khoản trên máy này, hoặc đổi sang tài khoản khác.

### Luồng chính

**Đăng xuất**, bắt đầu khi bấm Đăng xuất ở trang Tài khoản.

1. App hỏi lại.
2. Người dùng xác nhận. App về trang chủ ở chế độ khách.

**Chuyển tài khoản**, bắt đầu khi bấm Chuyển tài khoản ở trang Tài khoản.

1. App mở màn Nhập tài khoản.
2. Người dùng đăng nhập bằng bất kỳ cách nào. App chuyển sang tài khoản mới, cho chọn hồ sơ nếu có từ hai hồ sơ trở lên (F-015), rồi về trang chủ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Đăng xuất ở trang Tài khoản"] --> B{"Máy có nội dung tải xuống?"}
  B -->|"Không"| H1["TB-009-01"] --> C{"Người dùng chọn?"}
  B -->|"Có, kể cả bản đang tải dở"| H2["TB-009-02"] --> C
  C -->|"Huỷ"| X["Ở nguyên trang Tài khoản, không mất gì"]
  C -->|"Đăng xuất"| D["Dừng phát, xoá phiên, nội dung tải xuống, lịch sử tìm"]
  D --> M{"Có mạng?"}
  M -->|"Có"| K["TB-009-03, về trang chủ là khách"]
  M -->|"Không"| K2["TB-009-04, về trang chủ là khách, có mạng thì báo hệ thống"]
  E["Bấm Chuyển tài khoản ở trang Tài khoản"] --> F{"Máy có nội dung tải xuống?"}
  F -->|"Không"| L["Màn Nhập tài khoản, tài khoản cũ vẫn giữ"]
  F -->|"Có, kể cả bản đang tải dở"| H3{"TB-009-05"}
  H3 -->|"Huỷ"| X
  H3 -->|"Chuyển tài khoản"| L
  L -->|"Đóng giữa chừng"| X
  L -->|"Đăng nhập lỗi, mất mạng"| LO["Lỗi của cách đăng nhập đang dùng"] --> L
  L -->|"Đúng tài khoản đang dùng"| S["TB-009-07, không xoá gì"]
  L -->|"Vào được tài khoản khác"| N["Xoá dữ liệu của tài khoản cũ như khi đăng xuất"]
  N --> P{"Có từ hai hồ sơ trở lên?"}
  P -->|"Có"| CH["Chọn hồ sơ (F-015)"] --> T["TB-009-06, trang chủ của tài khoản mới"]
  P -->|"Không"| T
  PH["Phiên hết hạn, máy bị gỡ (FR-002-22, FR-002-25): ngừng thông báo riêng, giữ dữ liệu và lời nhắc lịch"] --> VL{"Đăng nhập lại vào đâu?"}
  VL -->|"Đúng tài khoản cũ"| GI["Dùng tiếp nội dung tải xuống"]
  VL -->|"Tài khoản khác"| N
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-009-01 | Trước khi đăng xuất, app hỏi lại và nói rõ: gói đã mua vẫn còn, nội dung đã tải xuống sẽ bị xoá khỏi máy. Máy không có nội dung tải xuống thì bỏ ý thứ hai. |
| FR-009-02 | Đăng xuất xong, nội dung đang phát dừng lại; phiên, nội dung tải xuống và lịch sử tìm của tài khoản bị xoá khỏi máy. |
| FR-009-03 | Không có mạng vẫn đăng xuất được. Có mạng lại thì app báo cho hệ thống để thiết bị này không còn bị tính. |
| FR-009-04 | Khi chuyển tài khoản, tài khoản cũ giữ nguyên cho tới khi tài khoản mới vào được. Đóng giữa chừng thì vẫn ở tài khoản cũ. |
| FR-009-05 | Máy có nội dung tải xuống thì app hỏi lại trước khi chuyển. Chuyển xong thì xử lý dữ liệu của tài khoản cũ theo FR-009-02. |
| FR-009-06 | Bản đang tải dở cũng tính là nội dung tải xuống: hộp hỏi có nhắc, đăng xuất xong thì bị xoá. |
| FR-009-07 | Đăng xuất hoặc chuyển xong thì máy không nhận thông báo riêng của tài khoản cũ nữa, kể cả nhắc lịch đã đặt (F-037). |
| FR-009-08 | Khi chuyển mà đăng nhập lại đúng tài khoản đang dùng thì không có gì bị xoá, app báo và về trang Tài khoản. |
| FR-009-09 | Phiên hết hạn hoặc thiết bị bị gỡ (FR-002-22), kể cả khi máy dừng ở màn đăng nhập vì đang ở hồ sơ trẻ em (FR-002-25), thì dữ liệu của tài khoản, gồm nội dung tải xuống, vẫn nằm trên máy nhưng không mở được. Đăng nhập lại đúng tài khoản đó thì dùng tiếp; vào tài khoản khác thì dữ liệu cũ bị xoá theo FR-009-02 và FR-009-07. |
| FR-009-10 | Phiên hết hạn hoặc thiết bị bị gỡ thì máy ngừng nhận thông báo riêng của tài khoản ngay. Lời nhắc lịch đã đặt trên máy (F-037) vẫn giữ và vẫn nhắc. Máy dừng ở màn đăng nhập theo FR-002-25 thì cũng không nhận thông báo chung dành cho khách, tới khi đăng nhập xong. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-009-01 | Bấm Đăng xuất, máy không có nội dung tải xuống | Hộp hỏi | Đăng xuất khỏi MyTV? Gói đã mua vẫn còn trong tài khoản. | Đăng xuất, Huỷ |
| TB-009-02 | Bấm Đăng xuất, máy có nội dung tải xuống | Hộp hỏi | Đăng xuất khỏi MyTV? Gói đã mua vẫn còn trong tài khoản. Nội dung đã tải xuống sẽ bị xoá khỏi máy này. | Đăng xuất, Huỷ |
| TB-009-03 | Đăng xuất xong, có mạng | Thông báo ngắn | Đã đăng xuất. | Không có |
| TB-009-04 | Đăng xuất xong, không có mạng | Thông báo ngắn | Đã đăng xuất. Máy này sẽ rời danh sách thiết bị khi có mạng lại. | Không có |
| TB-009-05 | Bấm Chuyển tài khoản, máy có nội dung tải xuống | Hộp hỏi | Chuyển sang tài khoản khác? Nội dung đã tải xuống sẽ bị xoá khỏi máy này khi bạn vào được tài khoản mới. | Chuyển tài khoản, Huỷ |
| TB-009-06 | Chuyển tài khoản xong, hiện thay cho TB-002-02 | Thông báo ngắn | Đã chuyển sang tài khoản "…". | Không có |
| TB-009-07 | Đăng nhập lại đúng tài khoản đang dùng | Thông báo ngắn | Bạn đang dùng tài khoản này rồi. | Không có |

### Lỗi và ngoại lệ

Dùng lỗi của cách đăng nhập được chọn. Đăng xuất không có lỗi riêng.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Hộp hỏi lại | Đăng xuất có nội dung tải xuống, đăng xuất không có, chuyển tài khoản có nội dung tải xuống |
| Trang chủ sau khi rời tài khoản | Là khách, là khách và không có mạng, tài khoản mới |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-009-01 | 01, 02 | Đang có phim tải xuống, bấm Đăng xuất và xác nhận | Hộp hỏi có nhắc phim tải xuống; sau đó về trang chủ là khách, phim không còn trên máy |
| AC-009-02 | 01 | Không có nội dung tải xuống, bấm Đăng xuất | Hộp hỏi không nhắc tới nội dung tải xuống |
| AC-009-03 | 02 | Đăng xuất, tài khoản khác đăng nhập trên cùng máy | Không thấy lịch sử tìm hay nội dung tải xuống của người trước |
| AC-009-04 | 03 | Tắt mạng, đăng xuất, bật mạng; xem danh sách thiết bị trên máy khác | Máy này không còn trong danh sách |
| AC-009-05 | 04 | Bấm Chuyển tài khoản rồi đóng màn Nhập tài khoản | Vẫn đang ở tài khoản cũ |
| AC-009-06 | 05 | Có phim tải xuống, chuyển sang tài khoản khác | App hỏi lại trước; chuyển xong thì phim cũ không còn |
| AC-009-07 | 01 | Bấm Đăng xuất rồi bấm Huỷ | Vẫn đang đăng nhập, nội dung tải xuống còn nguyên |
| AC-009-08 | 04 | Bấm Chuyển tài khoản, nhập sai mật khẩu của tài khoản mới rồi đóng màn | Vẫn ở tài khoản cũ, nội dung tải xuống còn nguyên |
| AC-009-09 | 06 | Phim đang tải được một nửa, bấm Đăng xuất và xác nhận | Hộp hỏi có nhắc nội dung tải xuống; sau đó bản tải dở không còn trên máy |
| AC-009-10 | 07 | Đặt nhắc lịch cho một chương trình, đăng xuất, chờ tới giờ nhắc | Máy không hiện thông báo nào |
| AC-009-11 | 08 | Có phim tải xuống, bấm Chuyển tài khoản rồi đăng nhập lại đúng tài khoản đang dùng | App báo đang dùng tài khoản này; phim tải xuống còn nguyên |
| AC-009-12 | 09 | Có phim tải xuống, gỡ máy này từ máy khác, rồi đăng nhập lại đúng tài khoản cũ; làm lại và đăng nhập tài khoản khác | Lần đầu phim vẫn còn và xem được; lần sau phim không còn trên máy |
| AC-009-13 | 10 | Đặt nhắc lịch một chương trình, gỡ máy này từ máy khác; cho hệ thống gửi một thông báo riêng của tài khoản, rồi chờ tới giờ nhắc | Không thấy thông báo riêng; lời nhắc lịch vẫn hiện đúng giờ |
| AC-009-14 | 09, 10 | Máy đang ở hồ sơ trẻ em, có phim tải xuống và một lời nhắc lịch, thì bị gỡ từ máy khác; tắt mạng mở lại app; sau đó có mạng, đăng nhập lại đúng tài khoản cũ | Khi chưa đăng nhập thì không mở được phim đã tải; đăng nhập xong thì phim và lời nhắc còn nguyên |

## F-010 Quản lý thiết bị đăng nhập

Người dùng xem tài khoản đang đăng nhập ở đâu và gỡ bớt.

### Luồng chính

Bắt đầu khi người dùng bấm Quản lý thiết bị ở màn Thông tin tài khoản, hoặc khi đăng nhập mà tài khoản đã đủ số thiết bị (FR-002-12).

1. App mở màn **Thiết bị đăng nhập**.
2. Người dùng bấm Gỡ ở một thiết bị và xác nhận.
3. Thiết bị đó biến khỏi danh sách và bị đăng xuất.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Quản lý thiết bị ở màn Thông tin tài khoản"] --> D["Màn Thiết bị đăng nhập"]
  B["Đăng nhập máy này hoặc TV mà đã đủ thiết bị"] --> D
  D -->|"Không tải được, mất mạng"| E1["ER-010-01"] -->|"Thử lại"| D
  D -->|"Chỉ có máy này"| T["TB-010-05, không có gì để gỡ"]
  D -->|"Gỡ một thiết bị"| H1{"TB-010-01"}
  D -->|"Gỡ hết các thiết bị khác"| H2{"TB-010-03"}
  H1 & H2 -->|"Huỷ"| D
  H1 -->|"Gỡ"| R{"Gỡ được không?"}
  H2 -->|"Gỡ tất cả"| R
  R -->|"Không, kể cả mất mạng"| E2["ER-010-02"] --> D
  R -->|"Gỡ hết nhưng còn sót"| E3["ER-010-03"] --> D
  R -->|"Được, hoặc máy khác vừa gỡ"| K["Thiết bị rời danh sách và bị đăng xuất (FR-002-22)"]
  K --> M{"Mở màn từ đâu?"}
  M -->|"Thông tin tài khoản"| D
  M -->|"Lúc đăng nhập, vẫn chưa có chỗ"| V["TB-010-07"] -->|"Gỡ tiếp"| D
  M -->|"Lúc đăng nhập, đã có chỗ"| Z["Đăng nhập tiếp, không nhập lại mật khẩu"]
  D -->|"Đóng"| X{"Mở màn từ đâu?"}
  D -->|"Mở lúc đăng nhập, để quá thời hạn"| E4["ER-010-04"] --> DN["Màn Nhập tài khoản, tài khoản điền sẵn"]
  X -->|"Thông tin tài khoản"| Y1["Về màn Thông tin tài khoản"]
  X -->|"Lúc đăng nhập"| Y2["Về chỗ cũ, máy này là khách hoặc TV chưa đăng nhập"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-010-01 | Mỗi thiết bị hiện tên, loại (điện thoại, máy tính bảng, TV, website) và lần dùng gần nhất. Máy đang dùng đứng đầu, ghi Máy này. |
| FR-010-02 | Đầu màn ghi đang dùng mấy thiết bị trên tối đa mấy thiết bị của tài khoản (F-074). Tài khoản chưa có gói cũng có con số này. |
| FR-010-03 | Gỡ một thiết bị thì app hỏi lại, có ghi tên thiết bị đó. |
| FR-010-04 | Có nút gỡ hết các thiết bị khác, giữ lại máy đang dùng. |
| FR-010-05 | Máy đang dùng không có nút Gỡ; muốn rời thì dùng Đăng xuất (F-009). |
| FR-010-06 | Thiết bị bị gỡ thì theo FR-002-22. |
| FR-010-07 | Mở từ lúc đăng nhập thì gỡ xong một thiết bị là đăng nhập tiếp. Đóng màn mà không gỡ thì vẫn là khách, trừ trường hợp ở FR-002-25. |
| FR-010-08 | Gỡ một thiết bị mà vẫn chưa có chỗ, ví dụ tài khoản vừa đổi sang gói thấp hơn, thì app ghi còn phải gỡ mấy thiết bị; gỡ đủ mới đăng nhập tiếp. |
| FR-010-09 | Sau Máy này, thiết bị dùng gần nhất đứng trước. Thiết bị không có tên thì ghi theo loại, ví dụ TV. |
| FR-010-10 | Thiết bị vừa được gỡ từ máy khác trong lúc danh sách đang mở thì bấm Gỡ vẫn tính là gỡ xong, không báo lỗi. |
| FR-010-11 | Gỡ hết mà còn thiết bị chưa gỡ được thì app báo còn mấy thiết bị và giữ chúng trong danh sách. |
| FR-010-12 | Mở từ lúc đăng nhập thì phải gỡ xong trong thời hạn lấy từ hệ thống. Quá hạn thì app báo và về màn Nhập tài khoản; tài khoản vừa gõ, nếu có, đã điền sẵn. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-010-01 | Bấm Gỡ ở một thiết bị | Hộp hỏi | Gỡ "…" khỏi tài khoản? Thiết bị này phải đăng nhập lại mới xem tiếp được. | Gỡ, Huỷ |
| TB-010-02 | Gỡ một thiết bị xong | Thông báo ngắn | Đã gỡ "…". | Không có |
| TB-010-03 | Bấm gỡ hết các thiết bị khác | Hộp hỏi | Gỡ tất cả thiết bị khác? Chỉ máy này còn đăng nhập. | Gỡ tất cả, Huỷ |
| TB-010-04 | Gỡ hết xong | Thông báo ngắn | Đã gỡ tất cả thiết bị khác. | Không có |
| TB-010-05 | Chỉ có máy này | Dải báo | Tài khoản chỉ đang đăng nhập trên máy này. | Không có |
| TB-010-06 | Mở từ lúc đăng nhập, chỉ phải gỡ một thiết bị, hiện ngay dưới câu của ER-002-06 | Dải báo | Gỡ một thiết bị để đăng nhập tiếp. | Không có |
| TB-010-07 | Mở từ lúc đăng nhập, phải gỡ từ hai thiết bị trở lên, hiện ngay dưới câu của ER-002-06 | Dải báo | Cần gỡ thêm … thiết bị để đăng nhập tiếp. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-010-01 | Không tải được danh sách | Chưa tải được danh sách thiết bị. | Thử lại |
| ER-010-02 | Gỡ không được | Chưa gỡ được thiết bị này. | Thử lại; thiết bị vẫn còn trong danh sách |
| ER-010-03 | Gỡ hết nhưng còn sót | Còn … thiết bị chưa gỡ được. | Thử lại; các thiết bị đó vẫn còn trong danh sách |
| ER-010-04 | Mở từ lúc đăng nhập, để quá thời hạn mới gỡ | Đã quá lâu từ lúc bạn đăng nhập. Đăng nhập lại để tiếp tục. | Đăng nhập lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Thiết bị đăng nhập | Đang tải, nhiều thiết bị, chỉ có máy này, đang gỡ, không tải được, gỡ không được, gỡ hết nhưng còn sót, quá thời hạn đăng nhập; bản mở từ lúc đăng nhập có câu giải thích ở đầu |
| Hộp hỏi lại | Gỡ một thiết bị, gỡ hết |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-010-01 | 01, 02, 05 | Tài khoản đăng nhập trên điện thoại, TV và website; mở màn trên điện thoại | Thấy ba thiết bị đúng loại; điện thoại đứng đầu, ghi Máy này, không có nút Gỡ; đầu màn ghi 3 trên số tối đa |
| AC-010-02 | 03, 06 | Gỡ TV và xác nhận | TV biến khỏi danh sách và về chế độ khách |
| AC-010-03 | 04 | Gỡ hết các thiết bị khác | Chỉ còn máy này, vẫn đang đăng nhập |
| AC-010-04 | 07 | Đăng nhập khi đã đủ thiết bị, đóng màn mà không gỡ | Về chỗ cũ, vẫn là khách |
| AC-010-05 | 03 | Bấm Gỡ ở TV rồi bấm Huỷ | TV còn trong danh sách và vẫn đăng nhập |
| AC-010-06 | 08 | Tài khoản có 5 thiết bị, đổi sang gói cho 3 thiết bị; đăng nhập thêm một máy | App ghi cần gỡ thêm 3 thiết bị, số giảm dần sau mỗi lần gỡ; gỡ đủ ba thì vào được |
| AC-010-07 | 09 | Tài khoản có một TV không có tên và một điện thoại vừa dùng hôm nay; mở màn trên máy khác | Máy này đứng đầu, tiếp theo là điện thoại, rồi tới dòng ghi TV |
| AC-010-08 | 10 | Mở danh sách trên hai máy, gỡ TV ở máy thứ nhất, rồi bấm gỡ TV ở máy thứ hai | Máy thứ hai báo đã gỡ, không báo lỗi |
| AC-010-09 | 11 | Gỡ hết ba thiết bị khác, cho hệ thống từ chối một thiết bị | App báo còn 1 thiết bị chưa gỡ được; chỉ thiết bị đó ở lại danh sách |
| AC-010-10 | 12 | Đăng nhập khi đã đủ thiết bị, để danh sách mở quá thời hạn rồi bấm Gỡ | App mời đăng nhập lại; màn Nhập tài khoản đã điền sẵn tài khoản; không thiết bị nào bị gỡ |
| AC-010-11 | 02 | Mở màn với tài khoản chưa có gói | Đầu màn vẫn ghi số thiết bị đang dùng trên số tối đa của tài khoản |

## F-011 Dùng app không cần đăng nhập

Khách mở app là xem được nội dung miễn phí. App chỉ mời đăng nhập khi khách bấm vào phần cần tài khoản.

### Luồng chính

1. Khách mở app và vào thẳng trang chủ.
2. Khách xem nội dung miễn phí, tìm kiếm, xem lịch phát sóng.
3. Khách bấm vào phần cần đăng nhập. App hiện **Lời mời đăng nhập**, nói rõ vì sao.
4. Khách bấm Đăng nhập thì sang F-002. Bấm Để sau thì về đúng chỗ đang đứng.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở app khi chưa đăng nhập"] --> H["Vào thẳng trang chủ"]
  H -.->|"Mất mạng, hệ thống lỗi"| NF["Theo NFR-09, NFR-10"]
  H --> B{"Khách làm gì?"}
  B -->|"Tìm kiếm, xem lịch phát sóng, so sánh gói, hỗ trợ"| F["Dùng ngay, không có lời mời"]
  B -->|"Mở nội dung miễn phí"| T{"Nhãn T16 hoặc T18?"}
  T -->|"Không"| P["Phát ngay"]
  P -->|"Đang xem thì hết phần miễn phí"| E1["ER-011-01"] --> M
  T -->|"Có"| T7["TB-011-07"] --> M
  B -->|"Mở nội dung cần gói"| T1["TB-011-01, không có xem thử"] --> M
  B -->|"Lưu"| T2["TB-011-02"] --> M
  B -->|"Thích, không thích"| T3["TB-011-03"] --> M
  B -->|"Tải xuống"| T4["TB-011-04"] --> M
  B -->|"Tạo hồ sơ"| T5["TB-011-05"] --> M
  B -->|"Mua gói"| T6["TB-011-06"] --> M
  B -->|"Khôi phục giao dịch"| T10["TB-011-10"] --> M
  B -->|"Mở Danh sách của tôi, trang Tải xuống"| T8["TB-011-08"] --> M
  B -->|"Trang Tài khoản"| TK["TB-011-09, nút Đăng nhập ở đầu trang"] --> L
  M{"Khách chọn?"} -->|"Để sau"| C["Về đúng chỗ đang đứng"]
  M -->|"Đăng nhập"| L["Đăng nhập (F-002)"]
  L -->|"Đóng giữa chừng"| C
  L -->|"Xong"| Z["Làm tiếp việc vừa bấm (FR-002-19)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-011-01 | Mở app lần đầu vào thẳng trang chủ, không qua màn đăng nhập. |
| FR-011-02 | Khách dùng tự do: nội dung miễn phí, tìm kiếm, lịch phát sóng, xem và so sánh gói (F-066), hỗ trợ (F-077). |
| FR-011-03 | App mời đăng nhập khi khách mở nội dung không miễn phí, lưu, thích, tải xuống, tạo hồ sơ, mua gói. |
| FR-011-04 | App mời đăng nhập khi khách mở nội dung nhãn T16 hoặc T18, kể cả khi miễn phí. |
| FR-011-05 | Lời mời nêu đúng việc khách vừa bấm, ví dụ "Đăng nhập để lưu phim này", có nút Đăng nhập và Để sau. |
| FR-011-06 | App không tự hiện lời mời khi khách chưa bấm gì. |
| FR-011-07 | Khách không được xem thử (F-103). |
| FR-011-08 | Khách nhìn vào là phân biệt được nội dung miễn phí với nội dung không miễn phí, trước khi bấm. |
| FR-011-09 | Ở chế độ khách, trang Tài khoản có nút Đăng nhập ở đầu trang; các mục cần tài khoản thì ẩn. |
| FR-011-10 | Khách mở Danh sách của tôi hoặc trang Tải xuống, từ bất kỳ lối nào, cũng được mời đăng nhập. |
| FR-011-11 | Mở app từ đường dẫn hay thông báo tới một nội dung thì khách vẫn thấy trang nội dung đó. App chỉ mời đăng nhập khi khách bấm phát. |
| FR-011-12 | Đang phát mà khách bấm phần cần đăng nhập thì hình dừng, lời mời hiện ngay trên hình. Bấm Để sau thì phát tiếp từ chỗ dừng; kênh trực tiếp thì về trực tiếp. |
| FR-011-13 | Trang Tài khoản của khách có nút Tạo hồ sơ ngay dưới nút Đăng nhập (F-013), là ngoại lệ của FR-011-09. Bấm thì thấy lời mời như FR-011-03. |
| FR-011-14 | Khách bấm Khôi phục giao dịch (F-067) thì cũng được mời đăng nhập, có câu mời riêng. Đăng nhập xong thì app khôi phục luôn, không phải bấm lại; vừa chọn hồ sơ trẻ em thì theo FR-002-19. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-011-01 | Mở nội dung cần gói | Hộp hỏi | Đăng nhập để xem phim này. Phim này cần gói. | Đăng nhập, Để sau |
| TB-011-02 | Bấm lưu | Hộp hỏi | Đăng nhập để lưu phim này vào danh sách của bạn. | Đăng nhập, Để sau |
| TB-011-03 | Bấm thích hoặc không thích | Hộp hỏi | Đăng nhập để MyTV ghi nhớ bạn thích hay không thích phim này. | Đăng nhập, Để sau |
| TB-011-04 | Bấm tải xuống | Hộp hỏi | Đăng nhập để tải phim này về máy. | Đăng nhập, Để sau |
| TB-011-05 | Bấm tạo hồ sơ | Hộp hỏi | Đăng nhập để tạo hồ sơ cho từng người trong nhà. | Đăng nhập, Để sau |
| TB-011-06 | Bấm mua gói | Hộp hỏi | Đăng nhập để mua gói "…". Gói sẽ nằm trong tài khoản của bạn. | Đăng nhập, Để sau |
| TB-011-07 | Mở nội dung miễn phí nhãn T16 hoặc T18 | Hộp hỏi | Phim này dành cho người từ 18 tuổi. Đăng nhập để xem. | Đăng nhập, Để sau |
| TB-011-08 | Mở Danh sách của tôi hoặc trang Tải xuống | Hộp hỏi | Đăng nhập để xem phim bạn đã lưu và đã tải. | Đăng nhập, Để sau |
| TB-011-09 | Mở trang Tài khoản | Dải báo, ở đầu trang | Đăng nhập để lưu phim, tạo hồ sơ và xem nội dung cần gói. | Đăng nhập |
| TB-011-10 | Bấm Khôi phục giao dịch | Hộp hỏi | Đăng nhập để khôi phục gói đã mua qua Apple vào tài khoản của bạn. | Đăng nhập, Để sau |

Câu viết sẵn cho phim. Với kênh, sự kiện, video ngắn thì thay chữ phim cho đúng. Nhãn T16 thì ghi 16 tuổi.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-011-01 | Nội dung đang xem chuyển từ miễn phí sang không miễn phí | Nội dung dừng, rồi lời mời hiện: Phần miễn phí đã hết. Đăng nhập để xem tiếp. | Đăng nhập, Để sau |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Lời mời đăng nhập | Mỗi việc ở FR-011-03 một câu riêng; nội dung T16, T18; Danh sách của tôi và Tải xuống; khôi phục giao dịch; phần miễn phí vừa hết; hiện trên trang thường và trên trình phát |
| Trang Tài khoản | Khi là khách |
| Thẻ nội dung | Miễn phí, không miễn phí |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-011-01 | 01 | Cài app mới và mở lần đầu | Thấy trang chủ, không thấy màn đăng nhập |
| AC-011-02 | 02, 06 | Là khách, xem một phim miễn phí, tìm kiếm, mở lịch phát sóng, so sánh gói | Làm được hết mà không thấy lời mời nào |
| AC-011-03 | 03, 05 | Là khách, bấm lần lượt sáu việc ở FR-011-03 | Mỗi lần thấy lời mời nêu đúng việc vừa bấm |
| AC-011-04 | 05 | Bấm Để sau | Về đúng chỗ đang đứng, vị trí cuộn không đổi |
| AC-011-05 | 04 | Là khách, mở phim miễn phí nhãn T18 | Thấy lời mời đăng nhập, phim không phát |
| AC-011-06 | 07 | Là khách, mở phim không miễn phí | Phim không phát, kể cả phần xem thử |
| AC-011-07 | 08 | Là khách, xem một dải nội dung có cả hai loại | Chỉ ra đúng phim nào miễn phí mà không cần bấm |
| AC-011-08 | 09 | Là khách, mở trang Tài khoản | Có nút Đăng nhập; không thấy Đăng xuất, Thông tin tài khoản |
| AC-011-09 | 04, 05 | Là khách, mở phim miễn phí nhãn T16, rồi phim miễn phí nhãn T18 | Lời mời ghi đúng 16 tuổi và 18 tuổi |
| AC-011-10 | 03 | Đang xem một kênh miễn phí thì hệ thống đổi kênh đó sang cần gói | Kênh dừng, lời mời nói phần miễn phí đã hết |
| AC-011-11 | 10 | Là khách, mở Danh sách của tôi, rồi trang Tải xuống | Lần nào cũng thấy lời mời, không thấy trang trống |
| AC-011-12 | 11 | Là khách, mở đường dẫn chia sẻ tới một phim cần gói | Thấy trang phim; lời mời chỉ hiện sau khi bấm phát |
| AC-011-13 | 12 | Là khách, đang phát phim miễn phí ngay trên trang phim thì bấm lưu, rồi bấm Để sau | Phim dừng, lời mời hiện trên hình; sau đó phim phát tiếp từ chỗ dừng |
| AC-011-14 | 13 | Là khách, mở trang Tài khoản, bấm Tạo hồ sơ rồi bấm Để sau | Nút Tạo hồ sơ nằm ngay dưới nút Đăng nhập; bấm thì thấy lời mời nói về tạo hồ sơ; Để sau thì về trang Tài khoản |
| AC-011-15 | 14 | Là khách, mở trang Các gói, bấm Khôi phục giao dịch rồi bấm Để sau; bấm lại và đăng nhập | Lần đầu thấy lời mời nói về khôi phục gói, Để sau thì về trang Các gói; lần sau đăng nhập xong thấy ngay kết quả khôi phục |

## F-012 Xoá tài khoản

Người dùng tự xoá tài khoản ngay trong app.

### Luồng chính

Bắt đầu khi người dùng bấm Xoá tài khoản ở màn Thông tin tài khoản.

1. App mở màn **Xoá tài khoản**, nói rõ sẽ mất những gì.
2. Người dùng bấm Tiếp tục, nhập OTP.
3. App hỏi lại lần cuối. Người dùng bấm Xoá tài khoản.
4. App báo đã xoá và về trang chủ ở chế độ khách.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Xoá tài khoản ở màn Thông tin tài khoản"] --> B{"Xoá trong app được không?"}
  B -->|"Không tải được thông tin"| E3["ER-012-03"] -->|"Thử lại"| B
  B -->|"Không"| E1["ER-012-01"] --> TD["Gọi tổng đài (F-077)"]
  B -->|"Được"| C["Màn Xoá tài khoản, TB-012-01"]
  C -->|"Có gói mua qua Apple"| P["TB-012-02, lối tới Huỷ gia hạn (F-069)"] --> C
  C -->|"Tiếp tục"| D{"Có số điện thoại?"}
  D -->|"Có"| O["Màn Nhập OTP theo F-001, lỗi ER-001-01 đến ER-001-05"]
  D -->|"Không"| M["Nhập mật khẩu, lỗi ER-002-02, ER-002-03"]
  C & O & M -->|"Đóng"| X["Tài khoản còn nguyên"]
  O & M -->|"Đúng"| H{"Hỏi lần cuối, TB-012-03, TB-012-04"}
  H -->|"Huỷ"| X
  H -->|"Xoá tài khoản"| R{"Kết quả?"}
  R -->|"Không thành công"| E2["ER-012-02"] -->|"Thử lại"| R
  R -->|"Quá hạn xác thực"| E9["ER-001-09"] -->|"Xin mã mới"| O
  R -->|"Mất mạng, quá 15 giây, chưa rõ kết quả"| E4["ER-012-04"] -->|"Có mạng thì app tự kiểm lại"| R
  R -->|"Đã xoá ngay"| Z["TB-012-05, mọi thiết bị đăng xuất, về trang chủ là khách"]
  R -->|"Có thời gian chờ"| W["TB-012-06, mọi thiết bị đăng xuất, về trang chủ là khách"]
  Z & W -.->|"Trên máy khác"| MK["Theo FR-002-22; xoá hẳn rồi thì lần mở app có mạng kế tiếp xoá nội dung tải xuống"]
  W -->|"Đăng nhập lại trước ngày xoá hẳn"| G{"TB-012-07"}
  G -->|"Giữ tài khoản"| Y1["Vào app, tài khoản như cũ"]
  G -->|"Vẫn xoá"| Y2["Vẫn là khách, ngày xoá hẳn không đổi"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-012-01 | Làm trọn trong app, không bắt gọi tổng đài hay sang website. |
| FR-012-02 | Màn Xoá tài khoản liệt kê những gì sẽ mất: hồ sơ, danh sách, lịch sử xem, nội dung tải xuống, gói còn hạn và ngày hết hạn. |
| FR-012-03 | Đang có gói mua qua Apple thì app nhắc rằng xoá tài khoản không huỷ gia hạn, kèm lối tới chỗ huỷ (F-069). App nói thêm: gói còn hạn thì sau khi tài khoản bị xoá hẳn, khôi phục được sang tài khoản MyTV mới (F-067). |
| FR-012-04 | Xác thực bằng OTP theo FR-001-04 đến FR-001-09 và FR-001-16 đến FR-001-19. Tài khoản không có số điện thoại thì xác thực bằng mật khẩu. |
| FR-012-05 | Lần hỏi cuối, nút ghi rõ Xoá tài khoản, tách hẳn với nút Huỷ. |
| FR-012-06 | Xoá xong thì mọi thiết bị bị đăng xuất; trên máy này, dữ liệu của tài khoản và lời nhắc lịch bị xoá, máy ngừng nhận thông báo riêng, theo FR-009-02 và FR-009-07. Máy khác của tài khoản thì theo FR-002-22. Tài khoản đã bị xoá hẳn thì nội dung tải xuống và lịch sử tìm còn trên máy đó bị xoá ở lần mở app có mạng kế tiếp. |
| FR-012-07 | Hệ thống có thời gian chờ trước khi xoá hẳn thì app ghi rõ ngày xoá hẳn và cách đổi ý. |
| FR-012-08 | Mất mạng ngay sau khi bấm Xoá tài khoản thì app nói chưa rõ kết quả. Có mạng lại thì app hỏi hệ thống rồi báo kết quả, không gửi yêu cầu xoá lần hai. |
| FR-012-09 | Đóng ở bất kỳ bước nào trước khi bấm Xoá tài khoản ở lần hỏi cuối thì tài khoản còn nguyên, lần sau làm lại từ đầu. |
| FR-012-10 | Xoá hẳn rồi thì số điện thoại, Google, Apple từng dùng không còn vào tài khoản cũ. Dùng lại thì như người mới (F-001, F-003). |
| FR-012-11 | Có thời gian chờ thì cách đổi ý là đăng nhập lại trước ngày xoá hẳn, app hỏi giữ hay vẫn xoá. Chọn giữ thì hồ sơ, danh sách và gói còn hạn trở lại như cũ. |
| FR-012-12 | Xác thực xong mà để quá thời hạn mới bấm Xoá tài khoản ở lần hỏi cuối thì phải xác thực lại, theo ER-001-09. Tài khoản xác thực bằng mật khẩu thì nhập lại mật khẩu. |
| FR-012-13 | Bấm Xoá tài khoản mà 15 giây không có trả lời thì app hỏi hệ thống xem yêu cầu đã tới chưa rồi mới báo, không báo ngay là chưa xoá được. Hỏi cũng không được thì theo FR-012-08. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-012-01 | Mở màn Xoá tài khoản | Hộp báo, ở đầu màn | Xoá tài khoản thì bạn mất: … hồ sơ, danh sách, lịch sử xem, nội dung đã tải xuống, gói … còn hạn tới 30/01/2027. | Tiếp tục, Đóng |
| TB-012-02 | Tài khoản có gói mua qua Apple, hiện ngay dưới câu trên | Dải báo | Xoá tài khoản không huỷ gia hạn gói … mua qua Apple. Huỷ gia hạn trước để không bị trừ tiền tiếp. Gói còn hạn thì sau khi tài khoản bị xoá hẳn, bạn khôi phục được sang tài khoản MyTV mới. | Huỷ gia hạn |
| TB-012-03 | Hỏi lần cuối, hệ thống xoá ngay | Hộp hỏi | Xoá tài khoản này? Xoá rồi thì không lấy lại được. | Xoá tài khoản, Huỷ |
| TB-012-04 | Hỏi lần cuối, hệ thống có thời gian chờ | Hộp hỏi | Xoá tài khoản này? Tài khoản sẽ bị xoá hẳn vào ngày 30/01. | Xoá tài khoản, Huỷ |
| TB-012-05 | Đã xoá ngay | Hộp báo | Đã xoá tài khoản. | Đóng |
| TB-012-06 | Đã nhận yêu cầu, có thời gian chờ | Hộp báo | Tài khoản sẽ bị xoá hẳn vào ngày 30/01. Đổi ý thì đăng nhập lại trước ngày đó. | Đóng |
| TB-012-07 | Đăng nhập lại trong thời gian chờ | Hộp hỏi | Tài khoản này sẽ bị xoá hẳn vào ngày 30/01. Bạn muốn giữ lại không? | Giữ tài khoản, Vẫn xoá |

Ở câu đầu, thứ nào tài khoản không có thì bỏ khỏi câu.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-012-01 | Tài khoản không xoá được trong app | Tài khoản này không xoá được trong app. Kèm lý do lấy từ hệ thống. | Gọi tổng đài (F-077) |
| ER-012-02 | Xoá không thành công | Chưa xoá được tài khoản. Tài khoản của bạn vẫn còn nguyên. | Thử lại |
| ER-012-03 | Không tải được thông tin về tài khoản sắp xoá | Chưa tải được thông tin tài khoản. | Thử lại, đóng |
| ER-012-04 | Mất mạng ngay sau khi bấm Xoá tài khoản | Mất kết nối nên chưa rõ tài khoản đã xoá xong chưa. MyTV sẽ kiểm lại khi có mạng. | Chờ có mạng, thử lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Xoá tài khoản | Đang tải, không có gói, có gói mua qua Apple, không xoá được trong app, không tải được |
| Xác thực | Nhập OTP theo F-001, nhập mật khẩu |
| Hộp hỏi lần cuối | Xoá ngay, có thời gian chờ, đang xoá, không thành công, chưa rõ kết quả |
| Đã xoá | Xoá ngay, xoá sau thời gian chờ |
| Đăng nhập lại trong thời gian chờ | Hỏi giữ hay vẫn xoá |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-012-01 | 01, 02, 05 | Xoá một tài khoản không có gói, có hai hồ sơ | Màn đầu ghi đủ những gì sẽ mất; làm xong trong app; về trang chủ là khách |
| AC-012-02 | 03 | Mở màn với tài khoản có gói mua qua Apple | Thấy lời nhắc, lối tới chỗ huỷ gia hạn và câu nói gói còn hạn khôi phục được sang tài khoản MyTV mới |
| AC-012-03 | 04 | Nhập sai OTP | Không sang được bước hỏi cuối |
| AC-012-04 | 04 | Tài khoản không có số điện thoại | Được hỏi mật khẩu thay cho OTP |
| AC-012-05 | 05 | Bấm Huỷ ở lần hỏi cuối | Tài khoản còn nguyên |
| AC-012-06 | 06 | Xoá tài khoản đang đăng nhập trên cả TV | TV về chế độ khách; máy này không còn nội dung tải xuống |
| AC-012-07 | 07 | Hệ thống có thời gian chờ; xoá xong, làm theo cách đổi ý trước ngày xoá hẳn | Màn cuối ghi ngày xoá hẳn; tài khoản dùng lại được |
| AC-012-08 | 08 | Bấm Xoá tài khoản ở lần hỏi cuối rồi mất mạng ngay; bật mạng lại | App nói chưa rõ kết quả, sau đó báo đúng kết quả; hệ thống chỉ nhận một yêu cầu xoá |
| AC-012-09 | 09 | Nhập đúng OTP rồi đóng hộp hỏi cuối và tắt app; mở lại | Vẫn đang đăng nhập, tài khoản còn nguyên; muốn xoá thì phải xác thực lại |
| AC-012-10 | 10 | Tài khoản đã bị xoá hẳn; đăng nhập bằng số điện thoại cũ, rồi bằng Google từng liên kết | Số được coi là chưa có tài khoản; Google phải liên kết lại từ đầu |
| AC-012-11 | 11 | Có thời gian chờ; xoá xong đăng nhập lại và chọn Vẫn xoá, rồi đăng nhập lần nữa và chọn Giữ tài khoản | Lần đầu vẫn là khách, ngày xoá không đổi; lần sau vào được, hồ sơ và danh sách còn đủ |
| AC-012-12 | 12 | Nhập đúng OTP, để hộp hỏi cuối quá thời hạn rồi bấm Xoá tài khoản | App mời xin mã mới; tài khoản còn nguyên |
| AC-012-13 | 13 | Bấm Xoá tài khoản khi hệ thống đã nhận yêu cầu nhưng không trả lời trong 15 giây | App báo đã xoá, không báo là tài khoản còn nguyên; hệ thống chỉ nhận một yêu cầu xoá |
| AC-012-14 | 06 | Máy này có một lời nhắc lịch, máy khác có phim tải xuống của cùng tài khoản; xoá tài khoản trên máy này khi hệ thống xoá ngay, rồi mở app có mạng trên máy kia | Máy này tới giờ không nhắc; máy kia là khách, phim tải xuống không còn trên máy |
| AC-012-15 | 06, 11 | Như trên nhưng hệ thống có thời gian chờ; mở app trên máy kia, rồi đăng nhập lại và chọn Giữ tài khoản | Trước khi đăng nhập thì phim tải xuống không mở được nhưng chưa bị xoá; giữ tài khoản xong thì xem tiếp được |
