# SRS nhóm B: Hồ sơ

Mỗi người trong nhà có một hồ sơ riêng trong cùng tài khoản, nên lịch sử xem, danh sách và đề xuất không lẫn vào nhau. Gói và thiết bị thuộc về tài khoản, hồ sơ nào cũng dùng chung. Trạng thái đang tải, trống, lỗi, mất mạng, trợ năng và iPad theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó, hoặc bước trong luồng chính.

## F-013 Tạo hồ sơ

Người đã đăng nhập tạo hồ sơ cho từng người trong nhà. Mỗi hồ sơ có lịch sử xem, danh sách và đề xuất riêng.

### Luồng chính

Bắt đầu khi người dùng bấm Tạo hồ sơ.

1. App mở màn **Tạo hồ sơ**, đã chọn sẵn một ảnh đại diện.
2. Người dùng đổi ảnh nếu muốn, nhập tên.
3. Hồ sơ cho trẻ thì bật công tắc Hồ sơ trẻ em. Hồ sơ thường thì chọn 3 thể loại yêu thích.
4. Người dùng bấm Hoàn tất. App báo đã tạo và quay về màn vừa bấm Tạo hồ sơ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Tạo hồ sơ"] --> B{"Ai đang bấm?"}
  B -->|"Hồ sơ trẻ em"| T["Không có nút này (F-016)"]
  B -->|"Khách"| G["Mời đăng nhập (F-011)"]
  G -->|"Để sau"| X["Về chỗ cũ, chưa tạo gì"]
  G -->|"Đăng nhập xong"| C
  B -->|"Đã đăng nhập, có gói hay chưa"| C{"Đã đủ 4 hồ sơ?"}
  C -->|"Đủ"| E5["ER-013-05"] --> Q["Danh sách hồ sơ"]
  C -->|"Chưa"| M["Màn Tạo hồ sơ"]
  M -->|"Ảnh không tải được"| E3["ER-013-03, dùng ảnh có sẵn"] --> M
  M -->|"Tên trống hoặc trùng"| E1["ER-013-01, ER-013-02"] --> M
  M -->|"Tên được"| K{"Bật Hồ sơ trẻ em?"}
  K -->|"Có"| H["Bấm Hoàn tất"]
  K -->|"Không"| L["Chọn 3 thể loại"] --> H
  L -->|"Không tải được"| E4["ER-013-04"] -->|"Thử lại, Bỏ qua"| L
  H --> R{"Kết quả?"}
  R -->|"Mất mạng, hệ thống lỗi"| E6["ER-013-06, ER-013-07"] -->|"Thử lại"| H
  R -->|"Máy khác vừa tạo đủ 4"| E5
  R -->|"Tạo được hồ sơ trẻ em"| MK["Mời đặt mã khoá nếu chưa có (F-016)"] --> Z
  R -->|"Tạo được hồ sơ thường"| Z["Báo đã tạo, TB-013-06"]
  Z -->|"Dùng hồ sơ này"| DOI["Đổi hồ sơ (F-015)"]
  Z -->|"Không bấm"| Q
  M -->|"Đóng"| O{"Đã nhập gì chưa?"}
  O -->|"Chưa, hoặc chọn Bỏ"| X
  O -->|"Rồi, chọn Ở lại"| M
```

### Yêu cầu

**Vào màn Tạo hồ sơ**

| Mã | Yêu cầu |
|---|---|
| FR-013-01 | Nút Tạo hồ sơ có ở màn Quản lý hồ sơ (F-014), màn chọn hồ sơ và hàng hồ sơ ở đầu trang Tài khoản (F-015). Tài khoản chưa có gói cũng tạo được. |
| FR-013-02 | Tài khoản nào cũng có sẵn một hồ sơ mặc định. Tên lấy từ tên hiển thị của tài khoản, cắt còn 20 ký tự; tài khoản chưa có tên hiển thị thì đặt là "Hồ sơ 1". |
| FR-013-03 | Một tài khoản có tối đa 4 hồ sơ, tính cả hồ sơ mặc định. Đủ 4 thì nút Tạo hồ sơ ẩn ở mọi nơi. Xoá bớt một hồ sơ thì nút hiện lại. |
| FR-013-04 | Khách thấy nút Tạo hồ sơ dưới nút Đăng nhập ở trang Tài khoản; bấm thì theo F-011. Đăng nhập xong thì màn Tạo hồ sơ mở ra. Tài khoản đó đã đủ 4 hồ sơ thì app báo và mở màn Quản lý hồ sơ. Vừa chọn vào một hồ sơ trẻ em thì chỉ vào trang chủ (F-016). |

**Điền thông tin**

| Mã | Yêu cầu |
|---|---|
| FR-013-05 | Ảnh đại diện chọn từ bộ ảnh lấy từ hệ thống, không tải ảnh riêng lên. App chọn sẵn một ảnh mà chưa hồ sơ nào dùng. Mỗi ảnh có tên để VoiceOver đọc. |
| FR-013-06 | Tên dài từ 1 đến 20 ký tự, nhận chữ có dấu, số, biểu tượng cảm xúc. Có số đếm dạng 5/20, mỗi biểu tượng cảm xúc tính là 1. Gõ tới 20 thì không nhận thêm; dán đoạn dài hơn thì chỉ giữ 20 ký tự đầu. Dấu cách ở đầu và cuối bị bỏ, nhiều dấu cách liền nhau ở giữa tính là một. |
| FR-013-07 | Tên trùng với hồ sơ khác trong tài khoản thì không nhận. So tên không phân biệt chữ hoa, chữ thường; có dấu và không dấu là hai tên khác nhau. |
| FR-013-08 | Công tắc Hồ sơ trẻ em mặc định tắt. Bật thì phần thể loại ẩn đi. Tắt lại thì phần thể loại hiện ra, các thể loại đã chọn còn nguyên. |
| FR-013-09 | Chọn đúng 3 thể loại trong danh sách lấy từ hệ thống. Đã đủ 3 mà chạm thể loại khác thì app nhắc bỏ bớt, không tự thay. |
| FR-013-10 | Nút Hoàn tất chỉ bật khi tên hợp lệ, và đã chọn đủ 3 thể loại hoặc đã bật Hồ sơ trẻ em. Danh sách thể loại không tải được thì bỏ qua phần này được. |

**Tạo xong hoặc bỏ dở**

| Mã | Yêu cầu |
|---|---|
| FR-013-11 | Trong lúc gửi, nút Hoàn tất hiện đang tải; bấm thêm hoặc bấm Thử lại sau lỗi không tạo ra hai hồ sơ. |
| FR-013-12 | Tạo xong thì về màn vừa bấm Tạo hồ sơ, hồ sơ mới đứng cuối. App vẫn ở hồ sơ đang dùng, và cho đổi ngay sang hồ sơ mới bằng nút trên thông báo. |
| FR-013-13 | Hồ sơ mới có lịch sử xem, Danh sách của tôi, lịch sử tìm và Tải xuống đều trống. Đề xuất đầu tiên trên trang chủ dựa vào 3 thể loại đã chọn. |
| FR-013-14 | Đã nhập hoặc chọn gì đó mà đóng màn thì app hỏi lại. Tắt hẳn app giữa chừng thì hồ sơ chưa được tạo. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-013-01 | Bên dưới công tắc Hồ sơ trẻ em | Chữ dưới ô | Chỉ hiện nội dung cho trẻ em. Không có quảng cáo, không mua được gói. | Không có |
| TB-013-02 | Phần thể loại chưa đủ 3 | Chữ dưới ô | Chọn 3 thể loại để MyTV gợi ý đúng hơn. Đã chọn 1 trên 3. | Không có |
| TB-013-03 | Đã đủ 3, chạm thể loại khác | Thông báo ngắn, tự ẩn sau 3 giây | Bạn đã chọn đủ 3 thể loại. Bỏ bớt một thể loại để chọn lại. | Không có |
| TB-013-04 | Đóng màn khi đã nhập hoặc chọn | Hộp hỏi | Bỏ hồ sơ đang tạo? Những gì bạn vừa nhập sẽ mất. | Bỏ, Ở lại |
| TB-013-05 | Tài khoản đủ 4 hồ sơ, ở cuối danh sách của màn Quản lý hồ sơ | Chữ dưới ô | Tài khoản đã đủ 4 hồ sơ. Xoá bớt một hồ sơ để tạo hồ sơ mới. | Không có |
| TB-013-06 | Tạo xong | Thông báo ngắn, tự ẩn sau 5 giây | Đã tạo hồ sơ Bé Na. | Dùng hồ sơ này |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-013-01 | Rời ô tên khi đang trống hoặc chỉ có dấu cách | Nhập tên hồ sơ. | Nhập tên |
| ER-013-02 | Tên trùng với hồ sơ khác | Tên này đã có trong tài khoản. Chọn tên khác. | Sửa tên |
| ER-013-03 | Không tải được bộ ảnh đại diện | Chưa tải được ảnh đại diện. | Thử lại; vẫn tạo được với ảnh có sẵn trong app |
| ER-013-04 | Không tải được danh sách thể loại | Chưa tải được danh sách thể loại. | Thử lại, Bỏ qua |
| ER-013-05 | Tài khoản đã đủ 4 hồ sơ, kể cả khi máy khác vừa tạo | Tài khoản đã đủ 4 hồ sơ. | Về màn Quản lý hồ sơ, xoá bớt (F-014) |
| ER-013-06 | Mất mạng khi bấm Hoàn tất | Không có kết nối mạng. | Thử lại; nội dung đã nhập còn nguyên |
| ER-013-07 | Hệ thống lỗi, hoặc không trả lời trong 15 giây | Chưa tạo được hồ sơ. MyTV đang gặp sự cố. | Thử lại; nội dung đã nhập còn nguyên |

Lỗi thuộc về ô tên thì hiện ngay dưới ô đó. Các lỗi còn lại hiện phía trên nút Hoàn tất.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Tạo hồ sơ | Mới mở, đang gõ tên, tên trùng, chưa đủ 3 thể loại, đủ 3 thể loại, bật Hồ sơ trẻ em, đang gửi, lỗi mạng hoặc hệ thống, không tải được thể loại |
| Chọn ảnh đại diện | Đang tải, có ảnh đang chọn, không tải được |
| Hộp hỏi khi đóng màn | Mặc định |

Trên iPad, màn hiện trong một khung ở giữa, bộ ảnh đại diện xếp nhiều cột hơn. Dùng bàn phím rời thì Tab chuyển phần, mũi tên chuyển ảnh và thể loại, Return là Hoàn tất.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-013-01 | 01 | Đăng nhập tài khoản chưa có gói, có hai hồ sơ; tìm nút Tạo hồ sơ ở màn chọn hồ sơ, trang Tài khoản, màn Quản lý hồ sơ | Cả ba nơi có nút và mở cùng một màn; tạo được hồ sơ |
| AC-013-02 | 02 | Đăng ký tài khoản mới có tên hiển thị "Nguyễn Thị Thanh Hương Giang", mở màn Quản lý hồ sơ | Có đúng một hồ sơ, nhãn Mặc định, tên là 20 ký tự đầu của tên hiển thị |
| AC-013-03 | 03 | Tạo hồ sơ tới khi đủ 4, xem ba nơi có nút Tạo hồ sơ; rồi xoá một hồ sơ | Đủ 4 thì không nơi nào còn nút, màn Quản lý hồ sơ có câu giải thích; xoá xong thì nút hiện lại |
| AC-013-04 | 04 | Là khách, bấm Tạo hồ sơ rồi đăng nhập; làm lại với tài khoản đã đủ 4 hồ sơ; làm lại lần nữa và chọn một hồ sơ trẻ em | Lần đầu màn Tạo hồ sơ mở ra; lần hai thấy ER-013-05 và màn Quản lý hồ sơ; lần ba vào trang chủ của hồ sơ trẻ em |
| AC-013-05 | 05 | Mở màn Tạo hồ sơ khi ba hồ sơ kia đang dùng ba ảnh khác nhau; bật VoiceOver và lướt qua bộ ảnh | Ảnh chọn sẵn khác ba ảnh kia; VoiceOver đọc tên từng ảnh |
| AC-013-06 | 06 | Gõ tên 25 ký tự; xoá hết, gõ ba dấu cách; rồi gõ " Bé Na " | Lần đầu dừng ở 20/20; lần hai báo ER-013-01; lần ba tên lưu là "Bé Na" |
| AC-013-07 | 07 | Đã có hồ sơ "Bé Na"; tạo hồ sơ "bé na", rồi "Be Na" | Tên đầu báo ER-013-02, nút Hoàn tất tắt; tên sau được nhận |
| AC-013-08 | 08, 10 | Chọn 3 thể loại, bật Hồ sơ trẻ em, rồi tắt | Bật thì phần thể loại ẩn, Hoàn tất vẫn bấm được; tắt thì 3 thể loại còn nguyên |
| AC-013-09 | 09, 10 | Nhập tên, chọn 2 thể loại, chọn thêm 1, rồi chạm thể loại thứ tư | Hoàn tất tắt khi mới có 2, bật khi đủ 3; chạm cái thứ tư thì thấy câu nhắc, 3 lựa chọn cũ không đổi |
| AC-013-10 | 10 | Chặn danh sách thể loại, mở màn, bấm Bỏ qua | Thấy ER-013-04; Hoàn tất bật khi có tên; tạo được hồ sơ |
| AC-013-11 | 05 | Chặn bộ ảnh đại diện, mở màn | Thấy ER-013-03; vẫn tạo được hồ sơ với ảnh có sẵn |
| AC-013-12 | 11 | Bấm Hoàn tất hai lần thật nhanh | Chỉ có một hồ sơ mới |
| AC-013-13 | 11 | Tắt mạng, bấm Hoàn tất; bật mạng, bấm Thử lại. Làm lại với hệ thống không trả lời quá 15 giây | Thấy ER-013-06, rồi ER-013-07; nội dung còn nguyên; thử lại xong chỉ có một hồ sơ mới |
| AC-013-14 | 03, 11 | Hai máy cùng mở màn Tạo hồ sơ khi đã có 3 hồ sơ; máy một tạo xong, máy hai bấm Hoàn tất | Máy hai báo ER-013-05, về màn Quản lý hồ sơ và thấy đủ 4 hồ sơ |
| AC-013-15 | 12 | Tạo hồ sơ từ màn Quản lý hồ sơ; lần đầu không bấm gì, lần sau bấm Dùng hồ sơ này | Lần đầu vẫn ở hồ sơ cũ, hồ sơ mới đứng cuối danh sách; lần sau vào hồ sơ mới |
| AC-013-16 | 13 | Hồ sơ đang dùng có phim xem dở và phim đã lưu; tạo hồ sơ mới với ba thể loại Hoạt hình, Hài, Gia đình rồi đổi sang | Không thấy Xem tiếp, Danh sách của tôi trống; trang chủ có dải thuộc ba thể loại đó |
| AC-013-17 | 14 | Nhập tên rồi bấm Đóng, chọn Ở lại; bấm Đóng lần nữa, chọn Bỏ | Lần đầu nội dung còn nguyên; lần sau về chỗ cũ, không có hồ sơ mới |
| AC-013-18 | 06, 07 | Đã có hồ sơ "Bé Na"; dán một đoạn 30 ký tự vào ô tên; xoá, gõ ba biểu tượng cảm xúc; xoá, gõ "Bé   Na" với ba dấu cách | Ô giữ 20 ký tự đầu; số đếm ghi 3/20; tên cuối báo ER-013-02 |

## F-014 Sửa, xoá hồ sơ

Người dùng đổi tên, ảnh, thể loại của một hồ sơ, bật tắt chế độ trẻ em, hoặc xoá hồ sơ không dùng nữa.

### Luồng chính

**Sửa hồ sơ**, bắt đầu khi bấm Quản lý hồ sơ ở trang Tài khoản.

1. App mở màn **Quản lý hồ sơ**, liệt kê các hồ sơ của tài khoản.
2. Người dùng chạm một hồ sơ. App mở màn **Sửa hồ sơ**.
3. Người dùng đổi thông tin, bấm Lưu. App báo đã lưu và về danh sách.

**Xoá hồ sơ**, bắt đầu khi bấm Xoá hồ sơ ở màn Sửa hồ sơ.

1. App hỏi lại và nói rõ sẽ mất những gì.
2. Người dùng bấm Xoá hồ sơ. Hồ sơ biến khỏi danh sách.
3. Hồ sơ vừa xoá là hồ sơ đang dùng thì app về màn chọn hồ sơ (F-015).

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Tài khoản, bấm Quản lý hồ sơ"] --> B["Danh sách hồ sơ"]
  A -->|"Khách, hồ sơ trẻ em"| A1["Không có mục này"]
  B -->|"Không tải được"| E1["ER-014-01"] -->|"Thử lại"| B
  B -->|"Không có mạng"| B1["Chỉ xem, không tạo và không sửa được"]
  B -->|"Chạm một hồ sơ"| S["Màn Sửa hồ sơ"]
  S -->|"Hồ sơ mặc định"| S1["Không có Xoá, không bật được Hồ sơ trẻ em"] --> S
  S -->|"Bật Hồ sơ trẻ em"| T1["Hỏi lại, TB-014-02"] --> S
  S -->|"Tắt Hồ sơ trẻ em"| T2{"Đã đặt mã khoá?"}
  T2 -->|"Rồi"| N{"Nhập mã (F-017)"}
  N -->|"Sai hoặc đóng, công tắc vẫn bật"| S
  N -->|"Đúng"| T3
  T2 -->|"Chưa"| T3["Tắt công tắc, chọn 3 thể loại"] --> S
  S -->|"Đóng khi chưa lưu"| O["Hỏi lại, TB-014-01"] --> B
  S -->|"Lưu"| L{"Kết quả?"}
  L -->|"Tên sai"| L1["Lỗi ở ô tên (F-013)"] --> S
  L -->|"Mất mạng, hệ thống lỗi"| E2["ER-014-02"] --> S
  L -->|"Hồ sơ đã bị xoá nơi khác"| E4["ER-014-04"] --> B
  L -->|"Được"| OK["Đã lưu, tên và ảnh đổi ở mọi nơi"] --> B
  S -->|"Xoá hồ sơ"| X["Hỏi lại, TB-014-05"]
  X -->|"Huỷ"| S
  X -->|"Không xoá được"| E3["ER-014-03, hồ sơ còn nguyên"] --> S
  X -->|"Hồ sơ khác"| X1["Biến khỏi danh sách"] --> B
  X -->|"Hồ sơ đang dùng"| CH["Dừng phát, về màn chọn hồ sơ (F-015)"]
```

### Yêu cầu

**Danh sách hồ sơ**

| Mã | Yêu cầu |
|---|---|
| FR-014-01 | Mỗi hồ sơ hiện ảnh đại diện, tên và các nhãn đúng với nó: Mặc định, Trẻ em, Đang dùng. Hồ sơ mặc định đứng đầu, các hồ sơ khác theo thứ tự tạo. Đầu màn ghi số hồ sơ, ví dụ "3 trên 4 hồ sơ". |
| FR-014-02 | Đang ở hồ sơ nào không phải hồ sơ trẻ em cũng sửa và xoá được các hồ sơ của tài khoản. Khách và hồ sơ trẻ em (F-016) không có mục Quản lý hồ sơ. |
| FR-014-03 | Không có mạng thì danh sách hiện theo lần xem trước. Nút Tạo hồ sơ tắt, chạm một hồ sơ không mở màn Sửa hồ sơ. |

**Sửa**

| Mã | Yêu cầu |
|---|---|
| FR-014-04 | Sửa được ảnh đại diện, tên, thể loại, công tắc Hồ sơ trẻ em, theo quy tắc của F-013. Nút Lưu chỉ bật khi có thay đổi và nội dung hợp lệ; bấm hai lần chỉ gửi một lần. |
| FR-014-05 | Lưu xong thì tên và ảnh mới hiện ngay ở mọi nơi trên máy này. Máy khác đổi theo ở lần mở app kế tiếp. Lịch sử xem và danh sách không mất. Đổi thể loại thì đề xuất đổi từ lần tải trang chủ kế tiếp. |
| FR-014-06 | Bật công tắc Hồ sơ trẻ em cho hồ sơ đang có thì app hỏi lại. Nội dung không hợp trẻ em trong lịch sử xem, danh sách và Tải xuống bị ẩn, không bị xoá. Lưu xong mà đó là hồ sơ đang dùng thì app về trang chủ theo F-016. |
| FR-014-07 | Tắt công tắc Hồ sơ trẻ em khi tài khoản đã đặt mã khoá thì app hỏi mã ngay lúc gạt (F-017). Đóng màn nhập mã hoặc nhập sai thì công tắc vẫn bật. Vừa bật mà chưa lưu thì tắt lại không hỏi mã. Tắt được rồi thì phải có đủ 3 thể loại mới lưu được; nội dung từng bị ẩn hiện lại. |
| FR-014-08 | Đóng màn khi chưa lưu thì app hỏi lại. |
| FR-014-09 | Hồ sơ mặc định không có nút Xoá hồ sơ. Công tắc Hồ sơ trẻ em của nó tắt và không gạt được, kèm câu giải thích. Tên, ảnh, thể loại vẫn sửa được. |

**Xoá**

| Mã | Yêu cầu |
|---|---|
| FR-014-10 | Trước khi xoá, app hỏi lại, có tên hồ sơ và nói rõ sẽ mất lịch sử xem, danh sách, bản tải xuống. Nút ghi rõ Xoá hồ sơ, tách hẳn với nút Huỷ. |
| FR-014-11 | Xoá xong thì mất hẳn lịch sử xem, Xem tiếp, Danh sách của tôi, kênh yêu thích, lịch sử tìm và bản tải xuống của hồ sơ đó. Hồ sơ khác và gói không đổi. Bản tải trên máy khác bị xoá khi máy đó mở app và có mạng. |
| FR-014-12 | Xoá hồ sơ đang dùng thì nội dung đang phát dừng, kể cả cửa sổ thu nhỏ, rồi app về màn chọn hồ sơ. Chỉ còn hồ sơ mặc định thì vào luôn hồ sơ đó. |
| FR-014-13 | Hồ sơ vừa xoá đang được dùng trên máy khác thì máy đó theo F-015. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-014-01 | Đóng màn Sửa hồ sơ khi chưa lưu | Hộp hỏi | Bỏ các thay đổi vừa rồi? | Bỏ, Ở lại |
| TB-014-02 | Gạt bật Hồ sơ trẻ em cho hồ sơ đang có | Hộp hỏi | Chuyển Bé Na thành hồ sơ trẻ em? Phim và kênh không dành cho trẻ em sẽ bị ẩn. Bạn tắt lại được bất kỳ lúc nào. | Chuyển, Huỷ |
| TB-014-03 | Mở màn Sửa của hồ sơ mặc định | Chữ dưới ô | Đây là hồ sơ mặc định của tài khoản, không xoá được và không chuyển thành hồ sơ trẻ em được. | Không có |
| TB-014-04 | Lưu xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã lưu hồ sơ. | Không có |
| TB-014-05 | Bấm Xoá hồ sơ | Hộp hỏi | Xoá hồ sơ Bé Na? Lịch sử xem, Danh sách của tôi và bản tải xuống của hồ sơ này sẽ mất và không lấy lại được. | Xoá hồ sơ, Huỷ |
| TB-014-06 | Xoá xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã xoá hồ sơ Bé Na. | Không có |
| TB-014-07 | Không có mạng, xem danh sách | Dải báo | Không có kết nối mạng. Bạn chưa sửa được hồ sơ lúc này. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-014-01 | Không tải được danh sách | Chưa tải được danh sách hồ sơ. | Thử lại |
| ER-014-02 | Lưu không được vì mất mạng hoặc hệ thống lỗi | Chưa lưu được thay đổi. | Thử lại; nội dung vừa sửa còn nguyên |
| ER-014-03 | Xoá không được vì mất mạng hoặc hệ thống lỗi | Chưa xoá được hồ sơ này. | Thử lại; hồ sơ và dữ liệu còn nguyên |
| ER-014-04 | Hồ sơ đang sửa vừa bị xoá từ máy khác | Hồ sơ này không còn nữa. | Về danh sách đã cập nhật |

Lỗi ở ô tên theo F-013.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Quản lý hồ sơ | Đang tải, chỉ có hồ sơ mặc định, nhiều hồ sơ, đủ 4 hồ sơ, không có mạng, không tải được |
| Sửa hồ sơ | Hồ sơ thường, hồ sơ trẻ em, hồ sơ mặc định, chưa đổi gì, có thay đổi, lỗi ở ô tên, đang lưu, lưu không được |
| Hộp hỏi | Bỏ thay đổi, chuyển thành hồ sơ trẻ em, xoá hồ sơ, đang xoá, xoá không được |

Trên iPad, danh sách nằm bên trái, màn Sửa hồ sơ nằm bên phải. Chia đôi màn hình mà hẹp thì hiện từng màn như iPhone.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-014-01 | 01 | Tài khoản có hồ sơ mặc định, hồ sơ trẻ em và một hồ sơ thường đang dùng; mở màn Quản lý hồ sơ | Hồ sơ mặc định đứng đầu; nhãn Mặc định, Trẻ em, Đang dùng đúng từng hồ sơ; đầu màn ghi "3 trên 4 hồ sơ" |
| AC-014-02 | 02 | Từ một hồ sơ thường, đổi tên hồ sơ mặc định; rồi xem trang Tài khoản khi là khách và khi ở hồ sơ trẻ em | Đổi được tên; hai trường hợp sau không thấy mục Quản lý hồ sơ |
| AC-014-03 | 03 | Mở màn một lần, tắt mạng, mở lại | Danh sách còn như trước, có dải báo; không bấm được Tạo hồ sơ, không mở được màn Sửa hồ sơ |
| AC-014-04 | 04 | Mở màn Sửa, chưa đổi gì; đổi tên; đổi thành tên trùng hồ sơ khác | Lưu tắt, rồi bật, rồi tắt kèm lỗi dưới ô tên |
| AC-014-05 | 04, 05 | Đổi tên và ảnh của hồ sơ đang dùng, bấm Lưu hai lần thật nhanh; xem trang chủ, rồi mở app trên máy khác | Chỉ một lần lưu; ảnh ở góc trang chủ đổi ngay; máy khác có tên và ảnh mới; Xem tiếp còn nguyên |
| AC-014-06 | 05 | Tắt mạng rồi bấm Lưu; bật mạng, bấm Thử lại | Thấy ER-014-02, nội dung còn nguyên; sau đó lưu được |
| AC-014-07 | 06 | Hồ sơ đang dùng có một phim T18 và một phim P trong Danh sách của tôi; bật Hồ sơ trẻ em, chọn Chuyển, bấm Lưu | App về trang chủ của hồ sơ trẻ em; Danh sách của tôi chỉ còn phim P |
| AC-014-08 | 07 | Đã đặt mã khoá; tắt công tắc của hồ sơ trong AC-014-07, đóng màn nhập mã; tắt lần nữa, nhập đúng mã, chọn 3 thể loại, bấm Lưu | Lần đầu công tắc vẫn bật; lần sau lưu được, phim T18 hiện lại trong danh sách |
| AC-014-09 | 07 | Tài khoản chưa đặt mã khoá, tắt công tắc của hồ sơ trẻ em | Không hỏi mã; chưa đủ 3 thể loại thì Lưu vẫn tắt |
| AC-014-10 | 08 | Đổi ảnh rồi bấm Đóng, chọn Ở lại; Đóng lần nữa, chọn Bỏ | Lần đầu ảnh mới còn trên màn; lần sau ảnh cũ còn nguyên |
| AC-014-11 | 09 | Mở màn Sửa của hồ sơ mặc định | Không có nút Xoá hồ sơ; không gạt được Hồ sơ trẻ em, có câu giải thích; đổi tên thì lưu được |
| AC-014-12 | 10 | Bấm Xoá hồ sơ, đọc hộp hỏi, bấm Huỷ | Hộp hỏi có tên hồ sơ và nêu đủ lịch sử xem, danh sách, bản tải xuống; hồ sơ còn nguyên |
| AC-014-13 | 11 | Xoá một hồ sơ không dùng, có một phim tải xuống trên máy này và một phim trên máy khác; mở app trên máy khác | Dung lượng trên máy này giảm; máy khác không còn phim đó; hồ sơ còn lại vẫn đủ lịch sử và danh sách |
| AC-014-14 | 11 | Tắt mạng ngay trước khi bấm Xoá hồ sơ trong hộp hỏi | Thấy ER-014-03; hồ sơ và bản tải xuống còn nguyên |
| AC-014-15 | 12 | Đang thu nhỏ một phim, xoá hồ sơ đang dùng khi còn hai hồ sơ khác; làm lại khi chỉ còn hồ sơ mặc định | Phim dừng; lần đầu thấy màn chọn hồ sơ; lần sau vào luôn hồ sơ mặc định |
| AC-014-16 | 13 | Máy hai đang phát phim bằng hồ sơ Bé Na; máy một xoá hồ sơ đó | Máy hai dừng phát, có câu báo và về màn chọn hồ sơ |
| AC-014-17 | 04 | Mở màn Sửa trên máy một, xoá hồ sơ đó trên máy hai, rồi bấm Lưu ở máy một | Thấy ER-014-04, danh sách không còn hồ sơ đó |
| AC-014-18 | 07 | Đã đặt mã khoá; gạt bật Hồ sơ trẻ em cho một hồ sơ thường, chọn Chuyển, rồi gạt tắt khi chưa lưu | Tắt được ngay, không hỏi mã |

## F-015 Chọn hồ sơ đang xem

Người xem vào đúng hồ sơ của mình sau khi đăng nhập, và đổi sang hồ sơ khác khi máy qua tay người khác.

### Luồng chính

**Chọn sau khi đăng nhập**, bắt đầu khi đăng nhập xong mà tài khoản có từ hai hồ sơ.

1. App mở màn **Những ai đang xem?**
2. Người xem chạm hồ sơ của mình. App vào hồ sơ đó, về chỗ đang đứng lúc bấm đăng nhập và làm tiếp việc đang dở (F-002).

**Đổi hồ sơ**, bắt đầu khi chạm ảnh đại diện ở góc trên trang chủ.

1. App mở trang Tài khoản, hàng đầu tiên là các hồ sơ.
2. Người xem chạm hồ sơ khác. Đang ở hồ sơ trẻ em và đã đặt mã khoá thì phải nhập mã (F-017).
3. App tải lại theo hồ sơ mới và về trang chủ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Đăng nhập xong"] --> B{"Mấy hồ sơ?"}
  B -->|"Không tải được danh sách"| E1["ER-015-01"] -->|"Thử lại"| B
  B -->|"Một"| F
  B -->|"Từ hai, hoặc vào lại theo FR-015-14"| C["Màn Những ai đang xem?"]
  C -->|"Chạm một hồ sơ"| K
  M["Mở lại app"] --> M1{"Hồ sơ gần nhất còn không?"}
  M1 -->|"Còn"| V["Vào thẳng hồ sơ đó"]
  M1 -->|"Đã bị xoá nơi khác"| E4["ER-015-04"] --> C
  D["Chạm ảnh đại diện, chọn hồ sơ khác"] --> T{"Đang ở, hoặc vừa rời, hồ sơ trẻ em có mã khoá?"}
  C -->|"Hồ sơ trẻ em vừa bị xoá"| T
  C -->|"Vào lại sau khi hết phiên ở hồ sơ trẻ em, chạm hồ sơ không phải trẻ em"| T
  T -->|"Không"| K
  T -->|"Có"| N{"Nhập mã (F-017)"}
  N -->|"Sai hoặc đóng"| N1["Vẫn ở chỗ cũ, chưa đổi"]
  N -->|"Đúng"| K{"Đổi được không?"}
  K -->|"Hồ sơ không còn"| E3["ER-015-03"] --> C
  K -->|"Hệ thống lỗi"| E2["ER-015-02, vẫn ở hồ sơ cũ"]
  K -->|"Mất mạng, chưa từng dùng trên máy này"| E5["ER-015-05, vẫn ở hồ sơ cũ"]
  K -->|"Mất mạng, đã từng dùng"| O["Dữ liệu lần trước và Tải xuống"]
  K -->|"Được"| R{"Chọn lúc nào?"}
  R -->|"Vừa đăng nhập xong"| F["Về chỗ cũ, làm tiếp việc đang dở (F-002, FR-018-10)"]
  R -->|"Đổi từ màn chặn (F-016)"| P["Dừng phát, mở nội dung vừa bị chặn"]
  R -->|"Đổi hồ sơ, hoặc vào lại theo FR-015-14"| H["Dừng phát, tải lại, về đầu Trang chủ"]
```

### Yêu cầu

**Màn Những ai đang xem?**

| Mã | Yêu cầu |
|---|---|
| FR-015-01 | Đăng nhập xong mà tài khoản có từ hai hồ sơ thì hiện màn này trước khi vào app. Chỉ có một hồ sơ thì vào luôn hồ sơ đó, trừ trường hợp ở FR-015-14. |
| FR-015-02 | Màn hiện ảnh đại diện, tên, nhãn Trẻ em của từng hồ sơ, hồ sơ mặc định đứng đầu. Có nút Tạo hồ sơ (F-013) và Quản lý hồ sơ (F-014). Chạm một hồ sơ là vào, không có bước xác nhận. |
| FR-015-03 | Sau khi đăng nhập, màn này không có nút đóng. Tắt app khi chưa chọn thì lần sau mở app lại thấy màn này. |
| FR-015-04 | Mở lại app thì vào thẳng hồ sơ dùng gần nhất trên máy này, không hỏi lại, kể cả sau khi khởi động lại máy hoặc cập nhật app. |

**Đổi hồ sơ**

| Mã | Yêu cầu |
|---|---|
| FR-015-05 | Chạm ảnh đại diện ở góc trên trang chủ thì mở trang Tài khoản. Hàng đầu tiên là các hồ sơ, hồ sơ đang dùng được đánh dấu bằng viền và chữ Đang dùng. Chạm hồ sơ khác là đổi; chạm hồ sơ đang dùng thì không có gì xảy ra. |
| FR-015-06 | Đang ở hồ sơ trẻ em mà tài khoản đã đặt mã khoá thì đổi sang bất kỳ hồ sơ nào khác cũng phải nhập đúng mã (F-017). Đóng màn nhập mã hoặc nhập sai thì vẫn ở hồ sơ trẻ em. Chưa đặt mã thì đổi được ngay. |
| FR-015-07 | Đổi hồ sơ thì nội dung đang phát dừng, kể cả cửa sổ thu nhỏ (F-102), và vị trí được ghi vào hồ sơ cũ. Bản đang tải (F-043) vẫn tải tiếp cho hồ sơ cũ. |
| FR-015-08 | Đổi xong thì về đầu trang Trang chủ, mọi tab trở về lúc chưa mở. Đổi từ màn chặn của F-016 thì app mở luôn nội dung vừa bị chặn. Riêng chọn hồ sơ ngay sau khi đăng nhập thì không phải là đổi: app về chỗ cũ và làm tiếp việc đang dở, theo FR-002-19 và FR-018-10; máy vừa dừng ở màn đăng nhập vì hết phiên ở hồ sơ trẻ em thì vào Trang chủ, theo FR-002-26. |
| FR-015-09 | Trong lúc đổi, app hiện khung chờ, không hiện dữ liệu của hồ sơ cũ. Chạm liên tiếp nhiều hồ sơ thì chỉ lần chạm đầu có tác dụng. |

**Phần nào đổi theo hồ sơ**

| Mã | Yêu cầu |
|---|---|
| FR-015-10 | Những phần phải tải lại theo hồ sơ mới:<br>Trang chủ: banner, Xem tiếp, các dải đề xuất (F-019, F-021, F-022).<br>Truyền hình: kênh yêu thích, nhóm Dành cho bạn, nhóm kênh vừa chọn, kênh xem gần nhất (F-030, F-031, F-036).<br>Phim và Shorts: Danh sách của tôi, thích và không thích, vị trí đang xem, tập đang xem (F-041, F-042, F-044, F-060).<br>Tìm kiếm: lịch sử tìm, gợi ý và kết quả (F-025).<br>Tải xuống: danh sách bản tải (F-043).<br>Trình phát: âm thanh và phụ đề đã chọn (F-083, F-106).<br>Các giới hạn của hồ sơ trẻ em (F-016).<br>Ảnh đại diện ở góc trang chủ. |
| FR-015-11 | Những phần giữ nguyên: gói và quyền xem, số phút xem thử, thiết bị, thông tin tài khoản, thông báo trong app, mã khoá, lời nhắc lịch đặt trên máy, các mục Cài đặt lưu theo máy (F-076). |

**Trường hợp khác**

| Mã | Yêu cầu |
|---|---|
| FR-015-12 | Mất mạng vẫn đổi được sang hồ sơ đã từng dùng trên máy này: app hiện dữ liệu lần trước của hồ sơ đó, kèm dải báo và lối tới Tải xuống theo NFR-10. Hồ sơ chưa từng dùng trên máy này thì chưa vào được. |
| FR-015-13 | Hồ sơ đang dùng bị xoá từ máy khác thì app dừng phát, báo lý do và về màn chọn hồ sơ. Hồ sơ bị xoá là hồ sơ trẻ em và đã đặt mã khoá thì chọn hồ sơ khác vẫn phải nhập mã, kể cả sau khi tắt app mở lại; màn chọn hồ sơ lúc này không có nút Tạo hồ sơ và Quản lý hồ sơ. |
| FR-015-14 | Vào lại từ màn đăng nhập mà máy dừng vì hết phiên ở hồ sơ trẻ em (FR-002-25), bằng bất kỳ cách đăng nhập nào, kể cả 4G/5G:<br>Tài khoản đã đặt mã khoá: chọn hồ sơ không phải trẻ em phải nhập mã, kể cả sau khi tắt app mở lại hoặc lại hết phiên. Chỉ còn một hồ sơ thì vẫn hiện màn chọn hồ sơ và vẫn hỏi. Chưa nhập đúng thì màn này không có nút Tạo hồ sơ, Quản lý hồ sơ và Đăng xuất. Chưa lấy được thông tin khoá thì chưa vào được hồ sơ đó, theo FR-017-14.<br>Chọn hồ sơ trẻ em, hoặc tài khoản chưa đặt mã khoá: vào luôn, không hỏi. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-015-01 | Đổi hồ sơ xong | Thông báo ngắn, tự ẩn sau 3 giây | Đang xem với hồ sơ Lan. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-015-01 | Không tải được danh sách hồ sơ sau khi đăng nhập | Chưa tải được danh sách hồ sơ. | Thử lại, Đăng xuất (F-009); đang phải nhập mã theo FR-015-13, FR-015-14 thì chỉ có Thử lại |
| ER-015-02 | Hệ thống lỗi, hoặc không trả lời trong 15 giây khi đổi | Chưa đổi được hồ sơ. | Thử lại; vẫn ở hồ sơ cũ |
| ER-015-03 | Hồ sơ vừa chạm đã bị xoá từ máy khác | Hồ sơ này không còn nữa. | Chọn hồ sơ khác; danh sách tự cập nhật |
| ER-015-04 | Hồ sơ đang dùng bị xoá từ máy khác | Hồ sơ này đã bị xoá trên thiết bị khác. | Chọn hồ sơ khác |
| ER-015-05 | Mất mạng, hồ sơ chưa từng dùng trên máy này | Không có kết nối mạng. Hồ sơ này chưa dùng trên máy này nên chưa mở được. | Thử lại, chọn hồ sơ khác |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Những ai đang xem? | Đang tải, hai hồ sơ, đủ 4 hồ sơ, có hồ sơ trẻ em, đang vào, không tải được, mở vì hồ sơ vừa bị xoá |
| Hàng hồ sơ ở đầu trang Tài khoản | Một hồ sơ, nhiều hồ sơ, đang đổi, không đổi được, đang ở hồ sơ trẻ em |
| Trang chủ | Khung chờ ngay sau khi đổi |

Trên iPad, màn Những ai đang xem? xếp các hồ sơ trên một hàng ở giữa; cầm dọc hoặc chia đôi màn hình thì xếp hai hàng. Dùng bàn phím rời thì mũi tên chuyển hồ sơ, Return là chọn.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-015-01 | 01, bước 1 | Đăng nhập tài khoản có một hồ sơ, rồi tài khoản có ba hồ sơ | Lần đầu vào thẳng app; lần sau thấy màn Những ai đang xem? |
| AC-015-02 | 02 | Ở màn đó, xem các hồ sơ rồi chạm một hồ sơ trẻ em | Hồ sơ mặc định đứng đầu, hồ sơ trẻ em có nhãn; chạm một lần là vào |
| AC-015-03 | 03 | Tới màn đó thì tắt hẳn app, mở lại | Vẫn thấy màn đó, không có nút đóng |
| AC-015-04 | 04 | Vào hồ sơ Lan, khởi động lại máy, mở app | Vào thẳng hồ sơ Lan, không thấy màn chọn hồ sơ |
| AC-015-05 | 05 | Từ trang chủ, chạm ảnh đại diện, chạm hồ sơ đang dùng, rồi chạm hồ sơ Lan | Hồ sơ đang dùng có đánh dấu, chạm không đổi gì; chạm Lan thì đổi, có câu "Đang xem với hồ sơ Lan." |
| AC-015-06 | 06 | Đã đặt mã khoá, đang ở hồ sơ trẻ em; chạm hồ sơ mặc định rồi đóng màn nhập mã; chạm lại và nhập sai; chạm lại và nhập đúng | Hai lần đầu vẫn ở hồ sơ trẻ em; lần ba vào hồ sơ mặc định |
| AC-015-07 | 06 | Tài khoản chưa đặt mã khoá, từ hồ sơ trẻ em chạm hồ sơ mặc định | Đổi được ngay |
| AC-015-08 | 07 | Hồ sơ Lan đang thu nhỏ một phim ở phút 20 và đang tải một phim khác; đổi sang hồ sơ Minh, đợi tải xong, rồi quay lại Lan | Phim dừng khi đổi; phim vừa tải không có trong Tải xuống của Minh mà có trong của Lan; phim kia phát tiếp quanh phút 20 |
| AC-015-09 | 08 | Đang cuộn giữa tab Phim truyện, đổi hồ sơ, rồi mở lại tab đó | Về đầu trang Trang chủ; tab Phim truyện ở đầu trang |
| AC-015-10 | 08 | Đang ở hồ sơ trẻ em, bấm đường dẫn tới phim T16, bấm Đổi hồ sơ, chọn hồ sơ thường | Vào hồ sơ thường và mở đúng trang phim đó |
| AC-015-11 | 09 | Làm chậm mạng, đổi hồ sơ và chạm nhanh ba hồ sơ khác nhau | Chỉ vào hồ sơ chạm đầu tiên; lúc chờ không thấy Xem tiếp của hồ sơ cũ |
| AC-015-12 | 10 | Hai hồ sơ có dữ liệu khác nhau ở từng phần liệt kê; đổi qua lại và mở từng phần | Phần nào cũng là của hồ sơ đang dùng, không lẫn mục nào của hồ sơ kia |
| AC-015-13 | 11 | Tắt Tự phát tập kế trong Cài đặt, xem thử một phim hết 5 phút, rồi đổi hồ sơ và mở phim đó | Tự phát tập kế vẫn tắt; phim còn 10 phút xem thử |
| AC-015-14 | 12 | Tắt mạng, đổi sang hồ sơ đã dùng trên máy, rồi sang hồ sơ chưa dùng lần nào | Lần đầu vào được và mở được phim đã tải; lần sau thấy ER-015-05, vẫn ở hồ sơ trước |
| AC-015-15 | 13 | Máy hai đang phát phim bằng hồ sơ trẻ em, đã đặt mã khoá; máy một xoá hồ sơ đó; ở máy hai tắt app, mở lại, chạm hồ sơ mặc định | Phim dừng và có câu báo; chạm hồ sơ mặc định thì phải nhập mã |
| AC-015-16 | 01 | Đăng nhập xong thì chặn danh sách hồ sơ; bỏ chặn, bấm Thử lại | Thấy ER-015-01; sau đó thấy các hồ sơ |
| AC-015-17 | 09 | Hệ thống trả lỗi khi đổi hồ sơ; sau đó chạm một hồ sơ vừa bị xoá từ máy khác | Thấy ER-015-02 và vẫn ở hồ sơ cũ; sau đó thấy ER-015-03, hồ sơ kia biến khỏi hàng |
| AC-015-18 | 13 | Như AC-015-15, ở máy hai xem kỹ màn chọn hồ sơ trước khi nhập mã | Không có nút Tạo hồ sơ và Quản lý hồ sơ; nhập đúng mã rồi thì hai nút có lại ở trang Tài khoản |
| AC-015-19 | 08 | Khách đang cuộn giữa tab Phim truyện, đăng nhập tài khoản có hai hồ sơ, chọn một hồ sơ thường | Về đúng tab Phim truyện, đúng chỗ đang cuộn; các phần theo hồ sơ là của hồ sơ vừa chọn |
| AC-015-20 | 14 | Tài khoản đã đặt mã khoá, máy đang ở hồ sơ trẻ em thì bị gỡ; đăng nhập lại bằng 4G/5G, chạm hồ sơ mặc định, đóng màn nhập mã; tắt app, mở lại, chạm lại rồi nhập đúng mã | Lần chạm nào cũng hỏi mã; chưa nhập đúng thì vẫn ở màn chọn hồ sơ, không có nút Tạo hồ sơ và Quản lý hồ sơ; nhập đúng thì vào Trang chủ của hồ sơ mặc định |
| AC-015-21 | 14 | Như AC-015-20 nhưng chạm hồ sơ trẻ em; làm lại với tài khoản chưa đặt mã khoá, chạm hồ sơ mặc định | Cả hai lần vào luôn, không hỏi mã |
| AC-015-22 | 01, 14 | Như AC-015-20 nhưng hồ sơ trẻ em đã bị xoá từ máy khác, tài khoản chỉ còn hồ sơ mặc định | Vẫn hiện màn chọn hồ sơ; chạm hồ sơ mặc định thì phải nhập mã |
| AC-015-23 | 14 | Như AC-015-20 nhưng hệ thống chặn danh sách hồ sơ, rồi chỉ chặn thông tin khoá | Lần đầu thấy ER-015-01, không có Đăng xuất; lần sau chạm hồ sơ mặc định thì thấy ER-017-08, chưa vào được |

## F-016 Hồ sơ trẻ em

Trẻ em có một hồ sơ chỉ thấy nội dung dành cho trẻ em, không quảng cáo, không mua gói, không tự sang hồ sơ người lớn. Khách không có hồ sơ nên không có phần này.

### Luồng chính

Bắt đầu khi hồ sơ có công tắc Hồ sơ trẻ em đang bật được chọn (F-015).

1. App mở trang chủ chỉ có dải thiếu nhi. Thanh đáy còn ba tab.
2. Trẻ xem, tìm kiếm, lưu và mở lại trong phạm vi nội dung cho trẻ em.
3. Trẻ bấm vào đường dẫn hoặc thông báo dẫn tới nội dung khác thì app chặn và nói rõ.
4. Muốn ra khỏi hồ sơ trẻ em thì đổi hồ sơ. Đã đặt mã khoá thì phải có mã.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bật công tắc Hồ sơ trẻ em (F-013, F-014)"] --> B{"Đã có mã khoá?"}
  B -->|"Chưa"| C["Mời đặt mã, TB-016-01 (F-017)"] --> V
  B -->|"Có"| V["Vào hồ sơ trẻ em"]
  V --> TA{"Tải nội dung cho trẻ em?"}
  TA -->|"Không được"| E4["ER-016-04, không hiện nội dung chung"] -->|"Thử lại"| TA
  TA -->|"Trống"| TR["Màn trống, TB-016-02"]
  TA -->|"Được"| H["Ba tab: Trang chủ, Truyền hình, Phim truyện; tìm kiếm đã lọc"]
  H -->|"Bấm phát"| Q{"Quyền xem (F-072)?"}
  Q -->|"Miễn phí, hoặc có gói"| P["Phát, không quảng cáo"]
  Q -->|"Cần gói, còn phút xem thử"| XT["Xem thử (F-103)"] -->|"Hết giờ"| E2
  Q -->|"Cần gói, hết phút xem thử"| E2["ER-016-02"]
  V -->|"Bấm đường dẫn, thông báo iOS"| L{"Dẫn tới đâu?"}
  L -->|"Nội dung cho trẻ em"| Q
  L -->|"Nội dung khác"| E1["ER-016-01"]
  L -->|"Mua gói, Thể thao, Shorts, phim ngắn, Cài đặt"| E3["ER-016-03"]
  DN["Vừa đăng nhập, chọn hồ sơ trẻ em"] --> VD{"Đang dở việc gì (FR-002-19)?"}
  VD -->|"Mở, lưu, thích, tải nội dung không dành cho trẻ em"| E1
  VD -->|"Mua gói, khôi phục giao dịch"| E3
  VD -->|"Không có, hoặc hợp với trẻ em"| V
  E1 & E2 & E3 -->|"Về trang chủ"| H
  E1 & E2 & E3 -->|"Đổi hồ sơ"| M{"Đã đặt mã khoá?"}
  H -->|"Đổi hồ sơ"| M
  M -->|"Chưa"| R["Sang hồ sơ khác (F-015)"]
  M -->|"Rồi"| N{"Nhập mã (F-017)"}
  N -->|"Đúng"| R
  N -->|"Sai hoặc đóng"| H
  H -->|"Hết phiên, máy bị gỡ"| HP["Dừng ở màn đăng nhập (FR-002-25)"]
```

### Yêu cầu

**Thấy những gì**

| Mã | Yêu cầu |
|---|---|
| FR-016-01 | Hồ sơ trẻ em chỉ thấy nội dung nhãn P, K, và những kênh, chương trình, trailer không có nhãn độ tuổi mà hệ thống đánh dấu cho trẻ em. Nội dung nhãn T13, T16, T18 không hiện ở đâu, kể cả khi được đánh dấu. Tập phim có nhãn T13 trở lên không hiện trong danh sách tập và không tự phát. Video ngắn lẻ (F-059) và phim ngắn nhiều tập (F-060) thì không có ở bất kỳ đâu, dù có nhãn P, K: không có trong các dải, trang chuyên mục, tìm kiếm, Xem tiếp, Danh sách của tôi. |
| FR-016-02 | Từng tab còn lại những gì:<br>Trang chủ: banner và các dải thiếu nhi, Xem tiếp của hồ sơ này. Thanh danh mục phụ chỉ còn mục cho trẻ em, không có mục nào thì ẩn. Không có sự kiện thể thao, không có nhãn Top 10 trên banner.<br>Truyền hình: chỉ kênh thiếu nhi. Lịch phát sóng, xem lại và đổi kênh trong trình phát cũng chỉ có các kênh này. Nhóm không còn kênh nào thì ẩn.<br>Phim truyện: chỉ phim cho trẻ em, kể cả khi lọc theo thể loại, quốc gia. Trong trang phim, phần Tương tự chỉ có phim cho trẻ em, không có tab Shorts.<br>Thể thao: ẩn.<br>Shorts: ẩn, và không có phim ngắn ở các tab khác (FR-016-01). |
| FR-016-03 | Tìm kiếm chỉ ra nội dung cho trẻ em, kể cả gợi ý, từ khoá hot và tìm bằng giọng nói. Tìm tên một nội dung khác thì hiện như không có kết quả (F-025), không nói là có nội dung bị ẩn. |
| FR-016-04 | Xem tiếp, Danh sách của tôi và Tải xuống chỉ hiện nội dung cho trẻ em. Nội dung không còn hợp thì ẩn, không bị xoá. |
| FR-016-05 | Không tải được danh sách cho trẻ em thì app báo lỗi, không lấy nội dung chung hiện thay. |

**Không có những gì**

| Mã | Yêu cầu |
|---|---|
| FR-016-06 | Không có quảng cáo ở bất kỳ đâu, cả quảng cáo video lẫn banner, dù gói của tài khoản vẫn có quảng cáo (F-073). |
| FR-016-07 | Không có nút Mua gói, Nâng cấp gói hay màn chọn gói. Nội dung cho trẻ em mà cần gói thì vẫn được xem thử theo F-103; hết phút xem thử thì hiện ER-016-02 thay cho màn chọn gói. |
| FR-016-08 | Trang Tài khoản chỉ có đổi hồ sơ, Danh sách của tôi và Tải xuống. Không có Thông tin tài khoản, Quản lý hồ sơ, Tạo hồ sơ, gói, Cài đặt, Hỗ trợ, Đăng xuất, Chuyển tài khoản. Câu báo lỗi không có lối gọi tổng đài. |
| FR-016-09 | Không có chuông thông báo trong app (F-029). Máy đang ở hồ sơ trẻ em thì không nhận thông báo iOS về phim mới, tập mới và khuyến mãi. Lời nhắc lịch đã đặt trên máy (F-037) vẫn tới; khi app đang mở thì chỉ hiện dải báo của lời nhắc dành cho trẻ em. Các loại thông báo iOS khác vẫn tới, bấm vào thì theo FR-016-10; thông báo về gói, về mã khoá (F-017) và mật khẩu (F-007) thì hiện ER-016-03. |

**Không tự ra ngoài**

| Mã | Yêu cầu |
|---|---|
| FR-016-10 | Bấm đường dẫn hoặc thông báo của iOS dẫn tới nội dung cho trẻ em thì mở bình thường. Dẫn tới nội dung khác thì hiện màn chặn, không hiện tên, ảnh hay mô tả của nội dung đó. Dẫn tới Mua gói, Thể thao, Shorts, phim ngắn, Cài đặt cũng bị chặn. Vừa đăng nhập xong mà chọn hồ sơ trẻ em thì việc đang dở (FR-002-19) cũng được xét như vậy. Lưu, thích, tải, mua gói, khôi phục giao dịch đã bị chặn thì không được làm, kể cả sau khi đổi sang hồ sơ khác; mở nội dung thì đổi hồ sơ xong mở theo FR-015-08. |
| FR-016-11 | Lối ra duy nhất là đổi hồ sơ, và phải nhập mã khoá nếu tài khoản đã đặt (F-015). Tắt app, khởi động lại máy hoặc mất mạng rồi mở lại thì vẫn ở hồ sơ trẻ em. Hết phiên đăng nhập hoặc máy bị gỡ thì app dừng ở màn đăng nhập, không thành khách, theo FR-002-25. |
| FR-016-12 | Bật công tắc Hồ sơ trẻ em khi tài khoản chưa có mã khoá thì lưu xong app mời đặt mã (F-017). Chọn Để sau vẫn dùng được hồ sơ trẻ em. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-016-01 | Lưu xong một hồ sơ vừa bật Hồ sơ trẻ em, tài khoản chưa có mã khoá | Hộp hỏi | Đặt mã khoá? Có mã thì trẻ không tự sang hồ sơ khác được. | Đặt mã, Để sau |
| TB-016-02 | Trang chủ hoặc Phim truyện không có nội dung nào cho trẻ em; Truyền hình theo F-030 | Màn trống | Chưa có nội dung cho trẻ em ở đây. Thử lại sau nhé. | Thử lại |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-016-01 | Đường dẫn hoặc thông báo dẫn tới nội dung không dành cho trẻ em; hoặc vừa đăng nhập để mở, lưu, thích, tải nội dung đó mà chọn hồ sơ trẻ em (FR-002-19) | Nội dung này không dành cho hồ sơ trẻ em. | Đổi hồ sơ, Về trang chủ |
| ER-016-02 | Nội dung cần gói mà tài khoản chưa có, đã hết phút xem thử | Nội dung này cần gói. Nhờ người lớn đổi sang hồ sơ khác để mua. | Đổi hồ sơ, Về trang chủ |
| ER-016-03 | Đường dẫn hoặc thông báo dẫn tới phần không có trong hồ sơ trẻ em, gồm cả video ngắn và phim ngắn; hoặc vừa đăng nhập để mua gói, khôi phục giao dịch, hay từ một phần như vậy, mà chọn hồ sơ trẻ em (FR-002-19) | Phần này không có trong hồ sơ trẻ em. | Đổi hồ sơ, Về trang chủ |
| ER-016-04 | Không tải được danh sách cho trẻ em | Chưa tải được nội dung cho trẻ em. | Thử lại, mở Tải xuống |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang chủ | Hồ sơ trẻ em, đang tải, trống, không tải được |
| Truyền hình, Phim truyện, Tìm kiếm | Hồ sơ trẻ em có nội dung, không có kết quả |
| Thanh đáy | Ba tab |
| Trang Tài khoản | Hồ sơ trẻ em |
| Màn chặn | Nội dung không dành cho trẻ em, nội dung cần gói, phần không có trong hồ sơ trẻ em |
| Hộp hỏi đặt mã khoá | Mặc định |

Ảnh đại diện ở góc trang chủ có nhãn Trẻ em. Trên iPad, thanh điều hướng cũng chỉ còn ba tab, các tab còn lại dàn đều, không để chỗ trống.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-016-01 | 01 | Trong hồ sơ trẻ em, mở 20 nội dung bất kỳ ở ba tab; mở một phim bộ có tập 5 nhãn T13 và xem hết tập 4 | Mọi nội dung có nhãn P, K hoặc không có nhãn; không thấy tập 5; hết tập 4 thì không tự phát tiếp |
| AC-016-02 | 02 | Vào hồ sơ trẻ em, đi hết từng tab, mở lịch phát sóng, bộ lọc thể loại và tab của một trang phim | Thanh đáy có đúng ba tab Trang chủ, Truyền hình, Phim truyện; mỗi tab chỉ có phần đã liệt kê |
| AC-016-03 | 03 | Tìm tên một phim T18 bằng cách gõ, rồi bằng giọng nói; xem từ khoá hot | Không ra phim đó, không có gợi ý về nó, không có câu nào nói nội dung bị ẩn; từ khoá hot chỉ dẫn tới nội dung cho trẻ em |
| AC-016-04 | 04 | Hồ sơ có một phim P và một phim T16 trong Xem tiếp, Danh sách của tôi và Tải xuống; bật rồi tắt Hồ sơ trẻ em | Bật thì cả ba nơi chỉ còn phim P; tắt thì phim T16 hiện lại đủ |
| AC-016-05 | 05 | Chặn danh sách nội dung cho trẻ em rồi mở trang chủ; sau đó cho hệ thống trả về danh sách trống | Lần đầu thấy ER-016-04, lần sau thấy TB-016-02; cả hai lần không có nội dung chung nào hiện ra |
| AC-016-06 | 06 | Tài khoản có gói vẫn có quảng cáo; trong hồ sơ trẻ em phát ba phim và cuộn hết trang chủ, trang truyền hình, trang phim | Không có quảng cáo video, không có banner quảng cáo |
| AC-016-07 | 07 | Tài khoản chưa có gói; trong hồ sơ trẻ em phát một phim nhãn P cần gói tới hết 15 phút | Không thấy nút Mua gói ở đâu; hết giờ thì phim dừng và thấy ER-016-02 |
| AC-016-08 | 08 | Mở trang Tài khoản trong hồ sơ trẻ em; sau đó mở một nội dung bị lỗi phát | Chỉ có hàng hồ sơ, Danh sách của tôi, Tải xuống; câu báo lỗi không có lối gọi tổng đài |
| AC-016-09 | 09 | Để máy ở hồ sơ trẻ em, tắt app, gửi một thông báo khuyến mãi, một thông báo phim mới và một thông báo tập mới, có một lời nhắc kênh người lớn tới giờ; làm lại khi app đang mở | App tắt thì chỉ lời nhắc hiện ra; app mở thì không có gì hiện; trang chủ không có chuông thông báo |
| AC-016-10 | 10 | Trong hồ sơ trẻ em, mở lần lượt đường dẫn tới phim P, phim T18, trang gói; rồi bấm lời nhắc của một trận bóng | Phim P mở bình thường; ba lần sau bị chặn đúng câu ER-016-01, ER-016-03, ER-016-01, không thấy tên hay ảnh của nội dung |
| AC-016-11 | 11 | Đã đặt mã khoá, đưa máy đang ở hồ sơ trẻ em cho người không biết mã; thử đổi hồ sơ, tắt app mở lại, khởi động lại máy, tắt mạng, bấm đường dẫn rồi Đổi hồ sơ | Không cách nào vào được hồ sơ khác hay thấy nội dung không dành cho trẻ em |
| AC-016-12 | 12 | Tài khoản chưa có mã khoá, tạo một hồ sơ trẻ em, chọn Để sau; tạo hồ sơ trẻ em nữa, chọn Đặt mã | Cả hai lần có lời mời; lần đầu hồ sơ vẫn dùng được; lần sau mở màn đặt mã khoá |
| AC-016-13 | 12 | Đã có mã khoá, bật Hồ sơ trẻ em cho một hồ sơ | Không có lời mời đặt mã |
| AC-016-14 | 09 | Máy đang ở hồ sơ trẻ em, tắt app; đặt lại mã khoá trên máy khác, rồi bấm thông báo hiện ra | Máy nhận TB-017-12; bấm vào thì thấy ER-016-03, vẫn ở hồ sơ trẻ em |
| AC-016-15 | 01, 02, 04, 10 | Hồ sơ Minh đang xem dở và đã lưu một phim ngắn nhiều tập nhãn P; bật Hồ sơ trẻ em cho Minh; ở hồ sơ đó xem Xem tiếp, Danh sách của tôi, trang chuyên mục, tìm đúng tên phim ngắn, rồi mở đường dẫn của phim đó và của một video Shorts | Không nơi nào có phim ngắn hay video ngắn; hai đường dẫn bị chặn với ER-016-03 |
| AC-016-16 | 10 | Khách bấm lưu một phim T18, đăng nhập rồi chọn hồ sơ trẻ em; làm lại từ đầu với nút Mua gói | Lần đầu thấy ER-016-01, phim không được lưu; lần sau thấy ER-016-03, không có màn chọn gói |
| AC-016-17 | 11 | Máy đang ở hồ sơ trẻ em thì bị gỡ từ máy khác; tắt app, mở lại | App dừng ở màn đăng nhập, mở lại vẫn vậy, không xem được gì như khách |

## F-017 Khoá nội dung theo độ tuổi

Người lớn đặt một mã 4 số cho cả tài khoản. Muốn mở nội dung từ một mức tuổi trở lên, hoặc rời hồ sơ trẻ em, thì phải nhập mã.

### Luồng chính

**Đặt mã**, bắt đầu khi bấm Khoá theo độ tuổi trong Cài đặt (F-076), hoặc bấm Đặt mã khi vừa tạo hồ sơ trẻ em (F-016).

1. Người dùng chọn mức bắt đầu khoá: từ T13, từ T16 hoặc từ T18 trở lên.
2. Người dùng nhập mã 4 số, rồi nhập lại. App báo đã đặt.

**Mở nội dung bị khoá**, bắt đầu khi sắp phát nội dung có nhãn từ mức khoá trở lên, do người xem bấm hay do app tự sang.

1. App mở màn **Nhập mã khoá**.
2. Nhập đúng thì nội dung phát ngay. Từ đó tới khi đóng app thì không hỏi lại.

**Đổi hoặc tắt**, bắt đầu khi mở lại mục Khoá theo độ tuổi.

1. App hỏi mã.
2. Nhập đúng thì đổi mức, đổi mã hoặc tắt khoá.

**Quên mã**, bắt đầu khi bấm Quên mã ở màn Nhập mã khoá.

1. App hỏi mật khẩu tài khoản. Tài khoản chưa có mật khẩu thì app gửi OTP (F-001).
2. Người dùng đặt mã mới. App làm tiếp việc vừa bấm và báo cho các máy khác của tài khoản.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Cài đặt, Khoá theo độ tuổi"] --> B{"Đã có mã?"}
  B -->|"Chưa"| C["Chọn mức, nhập mã hai lần"]
  C -->|"Hai mã khác nhau, mất mạng, hệ thống lỗi"| E3["ER-017-03, ER-017-04, ER-017-05"] --> C
  C -->|"Khớp"| D["Khoá đang bật"]
  B -->|"Rồi"| N
  P["Sắp phát: người xem bấm, hoặc app tự sang nội dung khác"] --> Q{"Được xem không (F-011, F-072)?"}
  Q -->|"Không"| Q1["Theo F-011, F-072, không hỏi mã"]
  Q -->|"Được"| K{"Nhãn từ mức khoá trở lên?"}
  K -->|"Chưa lấy được thông tin khoá"| E8["ER-017-08"] -->|"Thử lại"| K
  K -->|"Không, khoá đang tắt, đã nhập đúng từ lúc mở app, hoặc sang tập cùng phim có nhãn không cao hơn"| PH["Phát"]
  K -->|"Có"| N["Màn Nhập mã khoá"]
  T["Rời hồ sơ trẻ em, tắt công tắc Hồ sơ trẻ em"] --> N
  N -->|"Đóng"| X["Về chỗ cũ, không có gì đổi; đang tự sang thì dừng ở màn hết nội dung"]
  N -->|"Sai; sai lần thứ 5 thì chờ 5 phút"| E1["ER-017-01, ER-017-02"] --> N
  N -->|"Quên mã"| O{"Tài khoản có mật khẩu?"}
  O -->|"Có"| MK["Nhập mật khẩu tài khoản, không có lối OTP"]
  MK -->|"Sai, sai quá số lần"| E6["ER-017-06, ER-017-07"] --> MK
  O -->|"Chưa có"| OTP["Nhập OTP (F-001)"]
  MK & OTP -->|"Đóng"| N
  MK & OTP -->|"Đúng"| DM["Đặt mã mới, giữ mức cũ, báo các máy khác"] --> Z
  N -->|"Đúng"| Z{"Đang làm gì?"}
  Z -->|"Mở nội dung"| PH
  Z -->|"Hồ sơ trẻ em"| R["Làm tiếp (F-014, F-015)"]
  Z -->|"Cài đặt"| S["Đổi mức, đổi mã, tắt khoá; lỗi ER-017-04, ER-017-05"]
```

### Yêu cầu

**Đặt mã**

| Mã | Yêu cầu |
|---|---|
| FR-017-01 | Mục Khoá theo độ tuổi nằm trong Cài đặt (F-076), mặc định tắt. Khách và hồ sơ trẻ em không có mục này. Khoá không áp dụng cho khách: khách không bao giờ thấy màn Nhập mã khoá, nhãn T16, T18 thì theo FR-011-04, xét ở cùng những lúc như FR-017-05. |
| FR-017-02 | Mã có 4 số, dùng chung cho mọi hồ sơ của tài khoản, có hiệu lực trên mọi iPhone, iPad đăng nhập tài khoản đó. Máy khác nhận thay đổi ở lần mở app hoặc lần bấm phát kế tiếp. |
| FR-017-03 | Đặt mã gồm chọn mức, nhập mã, nhập lại mã. Ba mức: từ T13, từ T16, từ T18 trở lên; không mức nào được chọn sẵn. Thoát giữa chừng thì khoá vẫn tắt. Tài khoản chưa có mật khẩu thì màn có thêm lối Đặt mật khẩu (F-007), không bắt buộc; đặt xong thì về lại màn này. |
| FR-017-04 | Ô mã luôn che số và mở bàn phím số. Đủ 4 số thì app tự kiểm, không phải bấm nút. |

**Khi nào hỏi mã**

| Mã | Yêu cầu |
|---|---|
| FR-017-05 | Nội dung có nhãn từ mức khoá trở lên thì app hỏi mã trước khi phát, kể cả khi app tự sang nội dung khác, và chưa có hình hay tiếng nào trước đó. Áp dụng cho phim, từng tập, trailer, sự kiện, highlight (FR-058-06), chương trình xem lại (FR-033-09), kênh và bản tải xuống. Kênh trực tiếp tính theo nhãn của kênh, không theo từng chương trình, nên đang xem thì không bị cắt khi đổi chương trình. Trang chi tiết vẫn mở được. Trong Shorts, video bị khoá không tự phát mà hiện nút Nhập mã, vẫn vuốt qua được. |
| FR-017-06 | App kiểm quyền xem (F-072) trước, rồi mới hỏi mã. Xem thử (F-103) nội dung bị khoá cũng phải nhập mã. |
| FR-017-07 | Nhập đúng một lần thì không hỏi lại khi mở nội dung cho tới khi đóng hẳn app, kể cả sau khi đổi hồ sơ. Sang app khác rồi quay lại chưa tính là đóng. Chỉ tính lần nhập khi mở nội dung; nhập ở mục Khoá theo độ tuổi hay khi rời hồ sơ trẻ em thì không tính. Đặt mã, đổi mức hoặc đổi mã trên máy này thì lần mở nội dung kế tiếp phải nhập lại. |
| FR-017-08 | Đang xem phim bộ mà sang tập khác của cùng phim, do bấm hay tự sang, thì so nhãn của tập mới với tập đang xem:<br>Không cao hơn: không hỏi mã, kể cả khi khoá vừa được bật hoặc đổi mức từ máy khác.<br>Cao hơn, và từ mức khoá trở lên: dừng và hỏi mã. Đã nhập đúng từ lúc mở app thì theo FR-017-07. |
| FR-017-09 | Ba việc luôn hỏi mã, dù vừa nhập đúng ở chỗ khác: mở mục Khoá theo độ tuổi, tắt công tắc Hồ sơ trẻ em (F-014), rời hồ sơ trẻ em (F-015). Đăng nhập mới, kể cả sau khi cài lại app, thì chọn hồ sơ nào cũng không hỏi mã. Ngoại lệ: vào lại từ màn đăng nhập mà máy dừng vì hết phiên ở hồ sơ trẻ em thì chọn hồ sơ không phải trẻ em phải nhập mã, theo FR-015-14. |
| FR-017-10 | Nhập đúng thì app làm tiếp ngay việc vừa bấm. Đóng màn Nhập mã khoá thì về chỗ cũ, không có gì đổi; màn này hiện vì app tự sang nội dung khác thì dừng ở màn hết của nội dung vừa xem. |

**Đổi và tắt**

| Mã | Yêu cầu |
|---|---|
| FR-017-11 | Vào mục Khoá theo độ tuổi bằng đúng mã thì đổi mức, đổi mã, tắt khoá được trong lượt đó mà không hỏi lại. Tắt khoá thì app hỏi lại một lần; tắt rồi thì không chỗ nào hỏi mã nữa. Để màn này quá 30 phút không làm gì thì lần đổi kế tiếp hỏi lại mã. |

**Sai mã, quên mã, mất mạng**

| Mã | Yêu cầu |
|---|---|
| FR-017-12 | Nhập sai 5 lần liên tiếp thì phải chờ 5 phút mới nhập tiếp được, có đếm ngược; hết giờ thì được thử lại 5 lần. Số lần sai tính chung cho mọi chỗ hỏi mã trên máy đó. Tắt app mở lại hoặc đổi giờ của máy không làm hết thời gian chờ. |
| FR-017-13 | Quên mã thì xác thực rồi đặt mã mới:<br>Tài khoản có mật khẩu: nhập mật khẩu tài khoản. Màn này không có lối OTP, không có lối Quên mật khẩu, không gợi ý tự điền mật khẩu của iOS. Nhập sai được tính chung với FR-002-11.<br>Tài khoản chưa có mật khẩu (tạo bằng Google, Apple, 4G/5G): dùng OTP theo FR-001-04 đến FR-001-09 và FR-001-16 đến FR-001-19.<br>Đặt xong thì mức khoá giữ nguyên, thời gian chờ hết ngay. Để quá thời hạn mới đặt xong mã thì phải xác thực lại, theo ER-001-09; tài khoản có mật khẩu thì nhập lại mật khẩu.<br>Các máy khác của tài khoản nhận thông báo iOS TB-017-12. Thông báo này cũng nằm trong danh sách thông báo (F-029) của mọi máy, kể cả máy vừa đặt lại, và không tắt được trong Cài đặt. Đặt lại mật khẩu tài khoản cũng có thông báo như vậy, theo F-007. |
| FR-017-14 | Mất mạng vẫn nhập mã được, theo mã của lần có mạng gần nhất, để xem bản tải xuống và rời hồ sơ trẻ em. Đặt, đổi, tắt và đặt lại mã thì cần mạng. Mã trên máy lưu trong Keychain. Đăng nhập xong mà chưa lấy được thông tin khoá lần nào thì nội dung nhãn T13 trở lên chưa phát và chưa rời được hồ sơ trẻ em, theo ER-017-08. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-017-01 | Màn đặt mã | Chữ dưới ô | Mã này dùng chung cho cả tài khoản. Quên mã thì cần mật khẩu tài khoản để đặt lại. | Không có |
| TB-017-02 | Màn Nhập mã khoá, khi mở nội dung | Chữ dưới ô | Nội dung này có nhãn T18. Nhập mã khoá để xem. | Quên mã, Đóng |
| TB-017-03 | Màn Nhập mã khoá, khi rời hồ sơ trẻ em | Chữ dưới ô | Nhập mã khoá để sang hồ sơ khác. | Quên mã, Đóng |
| TB-017-04 | Màn Nhập mã khoá, khi tắt công tắc Hồ sơ trẻ em | Chữ dưới ô | Nhập mã khoá để tắt Hồ sơ trẻ em. | Quên mã, Đóng |
| TB-017-05 | Màn Nhập mã khoá, khi mở mục Khoá theo độ tuổi | Chữ dưới ô | Nhập mã khoá để thay đổi. | Quên mã, Đóng |
| TB-017-06 | Đặt mã xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã đặt mã khoá. Nội dung từ T16 trở lên sẽ hỏi mã. | Không có |
| TB-017-07 | Đổi mức xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã đổi mức khoá: từ T13 trở lên. | Không có |
| TB-017-08 | Đổi mã hoặc đặt lại mã xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã đổi mã khoá. | Không có |
| TB-017-09 | Bấm Tắt khoá | Hộp hỏi | Tắt khoá theo độ tuổi? Mọi nội dung sẽ mở được mà không cần mã, và trẻ có thể tự rời hồ sơ trẻ em. | Tắt khoá, Huỷ |
| TB-017-10 | Tắt khoá xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã tắt khoá theo độ tuổi. | Không có |
| TB-017-11 | Bấm Quên mã, tài khoản có mật khẩu | Chữ dưới ô | Nhập mật khẩu tài khoản MyTV để đặt lại mã khoá. Quên mật khẩu thì đặt lại trên máy khác, hoặc ở Thông tin tài khoản trong hồ sơ người lớn. | Đóng |
| TB-017-12 | Đặt lại mã xong, trên các máy khác của tài khoản | Thông báo iOS | Mã khoá theo độ tuổi vừa được đặt lại. Không phải bạn thì đổi mật khẩu và đặt mã mới. | Không có, bấm vào thì theo F-029 |
| TB-017-13 | Màn đặt mã, tài khoản chưa có mật khẩu, hiện thay cho TB-017-01 | Chữ dưới ô | Mã này dùng chung cho cả tài khoản. Đặt mật khẩu tài khoản để trẻ không tự đặt lại được mã. | Đặt mật khẩu |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-017-01 | Sai mã | Mã chưa đúng. Còn 4 lần thử. | Nhập lại, Quên mã, Đóng |
| ER-017-02 | Sai 5 lần liên tiếp | Bạn đã nhập sai 5 lần. Thử lại sau 04:59. | Chờ, Quên mã, Đóng |
| ER-017-03 | Hai mã nhập khi đặt không giống nhau | Hai mã chưa giống nhau. Nhập lại từ đầu. | Nhập lại cả hai lần |
| ER-017-04 | Đặt, đổi, tắt hoặc đặt lại mã khi mất mạng | Cần có mạng để thay đổi mã khoá. | Thử lại; mã và mức đang có vẫn giữ nguyên |
| ER-017-05 | Hệ thống lỗi khi lưu, hoặc không trả lời trong 15 giây | Chưa lưu được thay đổi. | Thử lại; mã và mức đang có vẫn giữ nguyên |
| ER-017-06 | Sai mật khẩu tài khoản khi bấm Quên mã | Mật khẩu chưa đúng. | Nhập lại, Đóng |
| ER-017-07 | Sai mật khẩu tài khoản quá số lần | Bạn đã nhập sai nhiều lần. Thử lại sau 04:59. | Chờ, Đóng; nhớ ra mã khoá thì vẫn nhập được |
| ER-017-08 | Đăng nhập xong mà chưa lấy được thông tin khoá lần nào, vì mất mạng hoặc hệ thống lỗi | Chưa kiểm tra được khoá theo độ tuổi. | Thử lại, Đóng; nội dung nhãn P, K vẫn phát |

Lỗi OTP theo ER-001-01 đến ER-001-05. Mất mạng hoặc hệ thống lỗi lúc kiểm mật khẩu theo ER-002-08, ER-002-09. Tài khoản chưa có mật khẩu và không có số điện thoại thì theo ER-007-03.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Đặt mã khoá | Chọn mức, nhập mã, nhập lại mã, hai mã khác nhau, đang lưu, lỗi mạng hoặc hệ thống |
| Nhập mã khoá | Bốn lý do hỏi mã, đang gõ, sai mã, đang đếm ngược, chưa lấy được thông tin khoá |
| Khoá theo độ tuổi | Đang tắt, đang bật ở từng mức, hộp hỏi tắt khoá |
| Đặt lại mã | Nhập mật khẩu, sai mật khẩu, đang đếm ngược, nhập OTP như F-001, đặt mã mới |
| Thông báo của iOS | Mã khoá vừa được đặt lại |
| Shorts | Video bị khoá |

Màn Nhập mã khoá hiện trên trang đang đứng, cả khi trình phát đang nằm ngang. Trên iPad, màn này là một khung ở giữa và nhận số từ bàn phím rời. VoiceOver đọc số ô đã nhập, không đọc số vừa gõ.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-017-01 | 01 | Mở Cài đặt khi là khách, rồi khi ở tài khoản mới; mở trang Tài khoản trong hồ sơ trẻ em | Khách không thấy mục này; tài khoản mới thấy mục ghi Đang tắt; hồ sơ trẻ em không vào được Cài đặt |
| AC-017-02 | 02 | Đặt mã trên iPhone bằng hồ sơ Lan, mở app trên iPad cùng tài khoản bằng hồ sơ Minh, phát một phim ở mức khoá | iPad hỏi đúng mã vừa đặt |
| AC-017-03 | 03 | Vào đặt mã, xem ba mức, chọn từ T16, nhập mã rồi đóng; mở lại mục này | Không có mức nào chọn sẵn; sau khi đóng thì mục vẫn ghi Đang tắt |
| AC-017-04 | 03 | Nhập hai mã khác nhau khi đặt | Thấy ER-017-03, phải nhập lại cả hai lần; khoá chưa bật |
| AC-017-05 | 04 | Gõ bốn số ở màn Nhập mã khoá | Số bị che, bàn phím chỉ có số; gõ xong số thứ tư là app kiểm ngay |
| AC-017-06 | 05 | Khoá từ T16; phát lần lượt phim T13, phim T16, phim T18, trailer T18, chương trình xem lại T16; lần nào bị hỏi mã thì bấm Đóng | T13 phát ngay; các nội dung còn lại đều hỏi mã trước khi có hình và tiếng; trang chi tiết mở bình thường |
| AC-017-07 | 05 | Khoá từ T16, lướt Shorts tới một video T18, rồi vuốt tiếp | Video không phát, có nút Nhập mã; vuốt qua được |
| AC-017-08 | 06 | Tài khoản chưa có gói, khoá từ T16; phát phim T18 cần gói, còn phút xem thử; làm lại khi đã hết phút | Lần đầu hỏi mã rồi mới xem thử; lần sau thấy lời mời mua gói, không hỏi mã |
| AC-017-09 | 07 | Nhập đúng mã một lần; sang app khác rồi quay lại, đổi hồ sơ, mở phim T18 khác; tắt hẳn app, mở lại, phát phim T18 | Chỉ lần sau khi tắt hẳn app mới hỏi lại |
| AC-017-10 | 08 | Đang xem tập 1 nhãn T16 trên iPad khi chưa có khoá; trên iPhone đặt khoá từ T13; để iPad tự sang tập 2 cũng nhãn T16 | Tập 2 phát mà không hỏi mã |
| AC-017-11 | 09 | Vừa nhập đúng mã để xem phim T18; mở mục Khoá theo độ tuổi; tắt công tắc của một hồ sơ trẻ em; vào hồ sơ trẻ em rồi đổi ra | Cả ba việc đều hỏi mã, với đúng câu giải thích của từng việc |
| AC-017-12 | 10 | Bấm phát phim T18, nhập đúng mã; lần khác bấm phát rồi Đóng | Lần đầu phim phát ngay, không phải bấm lại; lần sau về trang phim, phim không phát |
| AC-017-13 | 11 | Vào mục Khoá theo độ tuổi bằng đúng mã, đổi mức từ T16 thành T13, rồi đổi mã | Không hỏi mã thêm lần nào; phim T13 giờ hỏi mã, mã cũ không dùng được |
| AC-017-14 | 11 | Bấm Tắt khoá, chọn Huỷ; bấm lại, chọn Tắt khoá; phát phim T18 và rời hồ sơ trẻ em | Huỷ thì khoá còn; tắt rồi thì cả hai việc không hỏi mã |
| AC-017-15 | 12 | Nhập sai 3 lần khi mở phim, 2 lần khi rời hồ sơ trẻ em; tắt app, chỉnh giờ máy tới 10 phút, mở lại và nhập mã | Lần sai thứ năm thì thấy ER-017-02; mở lại vẫn đang chờ, đồng hồ chạy tiếp |
| AC-017-16 | 12 | Chờ hết 5 phút, nhập sai một lần, rồi nhập đúng mã | Ô mã dùng lại được; lần sai ghi còn 4 lần thử; nhập đúng thì vào được |
| AC-017-17 | 13 | Tài khoản có mật khẩu, đang bị bắt chờ; bấm Quên mã, nhập đúng mật khẩu, đặt mã mới | Dùng được mã mới ngay, mức khoá như cũ, việc vừa bấm được làm tiếp |
| AC-017-18 | 13 | Tài khoản có mật khẩu: bấm Quên mã, nhập sai mật khẩu, tìm lối khác trên màn rồi Đóng | Thấy ER-017-06; không có lối OTP hay Quên mật khẩu, không có tin nhắn nào được gửi; mã cũ còn nguyên |
| AC-017-19 | 13 | Tài khoản tạo bằng Google, chưa có mật khẩu: bấm Quên mã, chờ hết giờ rồi Gửi lại, nhập mã cũ, sau đó nhập mã mới; lần khác rời màn tới khi mã hết hạn rồi quay lại | Nút Gửi lại bật khi hết giờ chờ; mã cũ bị báo sai, mã mới dùng được; lần khác app báo mã hết hạn và không tự gửi tin nhắn mới |
| AC-017-20 | 14 | Tắt mạng, phát phim T18 đã tải xuống và nhập đúng mã; rồi vào đổi mức | Phim phát được; đổi mức thì thấy ER-017-04, mức cũ còn nguyên |
| AC-017-21 | 11 | Hệ thống trả lỗi khi lưu mức mới | Thấy ER-017-05, mức cũ còn nguyên |
| AC-017-22 | 13 | Đặt lại mã trên iPhone khi app trên iPad cùng tài khoản đang tắt; sau đó mở danh sách thông báo trên iPhone | iPad hiện TB-017-12; danh sách trên iPhone cũng có mục này |
| AC-017-23 | 13 | Nhập sai mật khẩu ở màn Quên mã tới khi quá số lần; đóng, rồi nhập đúng mã khoá | Thấy ER-017-07; nhập đúng mã khoá thì vẫn vào được |
| AC-017-24 | 13 | Nhập đúng mật khẩu, để quá thời hạn rồi mới nhập xong mã mới | App hỏi lại mật khẩu; mã cũ vẫn dùng được cho tới khi đặt xong |
| AC-017-25 | 03 | Đặt mã bằng tài khoản tạo bằng Google, chưa có mật khẩu; bấm Đặt mật khẩu và làm xong | Thấy TB-017-13; đặt mật khẩu xong thì về màn đặt mã, câu đổi thành TB-017-01 |
| AC-017-26 | 07 | Vừa đặt mã xong thì phát phim T18, bấm Đóng; vào hồ sơ trẻ em, nhập đúng mã để rời ra, phát lại phim đó | Cả hai lần phát đều hỏi mã |
| AC-017-27 | 14 | Tài khoản đã đặt mã khoá: xoá app, cài lại, đăng nhập khi hệ thống chặn thông tin khoá; phát phim T18, phim P; bỏ chặn rồi bấm Thử lại | Phim T18 chưa phát, thấy ER-017-08; phim P phát được; thử lại thì app hỏi mã |
| AC-017-28 | 11 | Vào mục Khoá theo độ tuổi bằng đúng mã, để yên 31 phút rồi đổi mức | App hỏi lại mã; nhập đúng thì mức mới được lưu |
| AC-017-29 | 05, 08, 10 | Khoá từ T13, vừa mở lại app; xem tập 4 nhãn K của một phim bộ có tập 5 nhãn T13 và để tự sang tập; bấm Đóng; rồi bấm tập 5 và nhập đúng mã | Hết tập 4 thì app hỏi mã, chưa có hình hay tiếng của tập 5; Đóng thì dừng ở màn hết tập 4; nhập đúng thì tập 5 phát |
| AC-017-30 | 07, 08 | Làm lại như trên, nhưng đã nhập đúng mã để mở một phim khác trong lần mở app này | Tự sang tập 5 mà không hỏi mã |
| AC-017-31 | 05 | Khoá từ T16, vừa mở lại app; xem hết một chương trình xem lại nhãn T13 mà chương trình kế nhãn T16; xem hết một highlight không có nhãn mà highlight kế nhãn T16 | Cả hai lần app dừng và hỏi mã, chưa có hình hay tiếng của nội dung kế |
| AC-017-32 | 05 | Khoá từ T16, vừa mở lại app; xem một kênh không có nhãn lúc đổi sang chương trình T18; rồi mở một kênh nhãn T18 | Kênh đầu chạy tiếp, không hỏi mã; kênh sau hỏi mã trước khi có hình |
| AC-017-33 | 01, 05 | Tài khoản có khoá từ T13 vừa đăng xuất; là khách, phát một phim T13, một phim T18, rồi xem hết chương trình xem lại T13 mà chương trình kế nhãn T16 | Phim T13 phát ngay; phim T18 và chương trình kế thì app mời đăng nhập theo FR-011-04; không lần nào có màn Nhập mã khoá |
| AC-017-34 | 09 | Tài khoản đã đặt mã khoá: đăng xuất rồi đăng nhập lại, chọn hồ sơ mặc định; phát một phim T18 | Vào hồ sơ mà không hỏi mã; phát phim T18 thì vẫn hỏi mã |
