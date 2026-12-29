# SRS nhóm K: Cài đặt và hỗ trợ

Hai mục trong trang Tài khoản: Cài đặt để chỉnh app theo ý mình, Hỗ trợ dịch vụ để tự tìm câu trả lời hoặc gọi tổng đài. Hồ sơ trẻ em không có hai mục này (F-016). Trạng thái đang tải, trống, lỗi, mất mạng, trợ năng và iPad theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-076 Cài đặt ứng dụng

Người dùng chỉnh cách phát, tải xuống, thông báo, khoá theo độ tuổi và dọn dữ liệu, tất cả ở một màn.

### Luồng chính

Bắt đầu khi người dùng bấm Cài đặt ở trang Tài khoản.

1. App mở màn **Cài đặt**, chia thành các nhóm: Phát, Tải xuống, Thông báo, Khoá theo độ tuổi, Dữ liệu, Phiên bản.
2. Người dùng gạt công tắc hoặc chọn một mức. Thay đổi có hiệu lực ngay, không có nút Lưu.
3. Việc xoá dữ liệu thì app hỏi lại trước khi làm, xong thì báo.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Tài khoản, bấm Cài đặt"] --> B{"Ai đang dùng?"}
  B -->|"Hồ sơ trẻ em"| B1["Không có mục này (F-016)"]
  B -->|"Khách"| K["Phát, Thông báo, Xoá bộ nhớ đệm, Phiên bản"]
  B -->|"Đã đăng nhập, có gói hay chưa"| D["Đủ mọi mục"]
  K --> C{"Chạm mục nào?"}
  D --> C
  C -->|"Phát, mức tải, chỉ Wi-Fi, Nhắc lịch"| L["Lưu trên máy, có hiệu lực ngay, cả khi mất mạng"]
  C -->|"Công tắc Phim mới, Khuyến mãi"| T{"Quyền thông báo của iOS?"}
  T -->|"Đã cho"| L
  T -->|"Chưa hỏi lần nào"| T1["Hỏi quyền (F-037)"]
  T1 -->|"Cho"| L
  T1 -->|"Từ chối"| T2
  T -->|"Đang tắt"| T2["Dải báo TB-076-07, nút Mở Cài đặt"]
  T2 -->|"Bật ở iOS rồi quay lại"| L
  C -->|"Khoá theo độ tuổi"| F["Theo F-017"]
  C -->|"Xoá bản tải, lịch sử, bộ nhớ đệm"| X{"Hỏi lại"}
  X -->|"Huỷ"| X1["Không mất gì"]
  X -->|"Xoá lịch sử, mất mạng hoặc hệ thống lỗi"| E1["ER-076-01"] -->|"Thử lại"| X
  X -->|"Bản tải xoá không hết"| E2["ER-076-02"] -->|"Thử lại"| X
  X -->|"Xoá được"| X2["Báo đã xoá, cập nhật dung lượng"]
  C -->|"Phiên bản"| V{"Có bản mới?"}
  V -->|"Có"| V1["Nút Cập nhật, mở App Store"]
  V -->|"Không, hoặc không kiểm được"| V2["Chỉ hiện số phiên bản"]
```

### Yêu cầu

**Phát**

| Mã | Yêu cầu |
|---|---|
| FR-076-01 | **Chất lượng khi dùng dữ liệu di động**: Tự động, tối đa 480p, tối đa 720p, tối đa Full HD. Mặc định: Tự động. Lưu theo máy. Đây là mức trần của F-098 khi không có Wi-Fi; chọn Tự động thì không có mức trần. |
| FR-076-02 | **Tự phát tập kế**: bật hoặc tắt. Mặc định: bật. Lưu theo máy. Áp dụng cho:<br>Phim bộ (F-099) và phim ngắn mở ngoài tab Shorts (F-060).<br>Chương trình xem lại (F-033).<br>Highlight và chương trình thể thao (F-058), tin thể thao (F-055).<br>Không áp dụng cho kênh trực tiếp và luồng Shorts. |
| FR-076-03 | **Tự thu nhỏ**: bật hoặc tắt. Mặc định: bật. Lưu theo máy. Áp dụng khi rời app lúc đang phát (F-102), và khi rời tab Truyền hình lúc kênh đang phát (F-031). Dưới tên mục có dòng giải thích TB-076-12. Tắt thì hai lúc đó nội dung dừng. |

**Tải xuống**

| Mã | Yêu cầu |
|---|---|
| FR-076-04 | **Chỉ tải bằng Wi-Fi**: bật hoặc tắt. Mặc định: bật. Lưu theo máy. Tắt thì app tải cả bằng dữ liệu di động mà không hỏi. Khi đang bật mà không có Wi-Fi thì theo F-043. Bật lại lúc đang tải bằng dữ liệu di động thì bản đang tải dừng và chờ Wi-Fi. |
| FR-076-05 | **Chất lượng tải**: 480p, 720p, Full HD. Mặc định: 720p. Lưu theo máy. Đây là mức chọn sẵn khi tải nội dung mới (F-043); bản đã tải không đổi. |
| FR-076-06 | **Dung lượng đang dùng**: tổng dung lượng bản tải xuống của mọi hồ sơ trên máy này, kèm chỗ trống còn lại của máy. Có nút Xoá tất cả, xoá bản tải của mọi hồ sơ trên máy và huỷ bản đang tải; số nội dung và dung lượng trong hộp hỏi tính cả bản đang tải. Chưa có bản tải nào thì nút tắt. Xoá riêng của một hồ sơ thì làm ở trang Tải xuống (F-043). Tính theo máy. |

**Thông báo**

| Mã | Yêu cầu |
|---|---|
| FR-076-07 | Ba công tắc, mỗi loại một công tắc, lưu theo máy:<br>**Nhắc lịch** (F-037), mặc định: bật.<br>**Phim mới, tập mới** (F-029), mặc định: bật.<br>**Khuyến mãi** (F-029), mặc định: tắt.<br>Tắt loại nào thì máy này không hiện thông báo iOS của loại đó; mục trong danh sách thông báo (F-029) vẫn có. Tắt Nhắc lịch thì dải báo nhắc lịch trong app cũng không hiện (F-037).<br>Loại khác của F-029 không có công tắc và luôn được gửi. |
| FR-076-08 | Quyền thông báo của iOS đang tắt thì đầu nhóm có dải báo kèm nút Mở Cài đặt; hai công tắc "Phim mới, tập mới" và "Khuyến mãi" mờ đi, không bấm được, giữ giá trị cũ. Công tắc Nhắc lịch luôn bấm được, vì dải báo trong app vẫn chạy theo nó (FR-037-08). Chưa hỏi quyền lần nào thì dải báo có nút Cho phép, bấm vào mới hỏi. Từ Cài đặt của iOS quay lại thì màn tự cập nhật. |

**Tài khoản, dữ liệu, phiên bản**

| Mã | Yêu cầu |
|---|---|
| FR-076-09 | **Khoá theo độ tuổi**: hiện Đang tắt, hoặc mức đang khoá, ví dụ "Từ T16". Mặc định: tắt. Lưu theo tài khoản. Bấm vào thì theo F-017. |
| FR-076-10 | **Xoá lịch sử xem**: chỉ của hồ sơ đang dùng, trên mọi thiết bị, có ghi tên hồ sơ. Xoá xong thì Xem tiếp trống, nội dung xem dở phát lại từ đầu. Lượt xem trước lúc xoá mà máy khác gửi lên sau cũng bị bỏ; nội dung đang phát lúc xoá thì được ghi như lượt xem mới (FR-044-05). Danh sách của tôi, lượt thích, bản tải xuống, lịch sử tìm và hồ sơ khác không đổi. Lưu theo hồ sơ. |
| FR-076-11 | **Xoá bộ nhớ đệm**: hiện dung lượng đang chiếm. Chỉ xoá ảnh và dữ liệu tạm. Không đăng xuất, không mất bản tải xuống, lịch sử hay cài đặt. Tính theo máy. |
| FR-076-12 | **Phiên bản**: hiện số phiên bản app. Có bản mới thì hiện nút Cập nhật, mở trang MyTV trên App Store. Tính theo máy. |

**Cả màn**

| Mã | Yêu cầu |
|---|---|
| FR-076-13 | Mục lưu theo máy đổi được khi mất mạng và giữ nguyên sau khi tắt app, cập nhật app, đổi hồ sơ, đăng xuất hay đổi tài khoản. Xoá app rồi cài lại thì về mặc định. |
| FR-076-14 | Khách thấy nhóm Phát, nhóm Thông báo, Xoá bộ nhớ đệm và Phiên bản; các mục còn lại ẩn. Tài khoản chưa có gói thấy đủ mọi mục. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-076-01 | Dưới mục Chỉ tải bằng Wi-Fi khi đang tắt | Chữ dưới ô | Tải bằng dữ liệu di động có thể tốn nhiều dung lượng mạng. | Không có |
| TB-076-02 | Mục Dung lượng khi chưa có bản tải nào | Chữ dưới ô | Chưa có nội dung tải xuống. | Không có |
| TB-076-03 | Bấm Xoá tất cả bản tải | Hộp hỏi | Xoá tất cả bản tải xuống? 12 nội dung, 8,4 GB của mọi hồ sơ trên máy này sẽ bị xoá. | Xoá tất cả, Huỷ |
| TB-076-04 | Xoá xong bản tải | Thông báo ngắn, tự ẩn sau 3 giây | Đã xoá tất cả bản tải xuống. | Không có |
| TB-076-05 | Bấm Xoá lịch sử xem | Hộp hỏi | Xoá lịch sử xem của hồ sơ Lan? Xem tiếp sẽ trống và không lấy lại được. Danh sách của tôi vẫn còn. | Xoá lịch sử, Huỷ |
| TB-076-06 | Xoá xong lịch sử xem | Thông báo ngắn, tự ẩn sau 3 giây | Đã xoá lịch sử xem của hồ sơ Lan. | Không có |
| TB-076-07 | Quyền thông báo của iOS đang tắt | Dải báo | Thông báo của MyTV đang tắt trong Cài đặt của máy. | Mở Cài đặt |
| TB-076-08 | Chưa hỏi quyền thông báo lần nào | Dải báo | Cho phép thông báo để MyTV nhắc lịch và báo phim mới cho bạn. | Cho phép |
| TB-076-09 | Bấm Xoá bộ nhớ đệm | Hộp hỏi | Xoá bộ nhớ đệm? Ảnh sẽ được tải lại khi cần. Bản tải xuống và lịch sử xem vẫn còn. | Xoá, Huỷ |
| TB-076-10 | Xoá xong bộ nhớ đệm | Thông báo ngắn, tự ẩn sau 3 giây | Đã xoá bộ nhớ đệm. | Không có |
| TB-076-11 | Có bản app mới | Chữ dưới ô | Đã có bản mới. | Cập nhật |
| TB-076-12 | Dưới mục Tự thu nhỏ | Chữ dưới ô | Khi rời app, và khi rời tab Truyền hình lúc kênh đang phát. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-076-01 | Xoá lịch sử xem không được vì mất mạng hoặc hệ thống lỗi | Chưa xoá được lịch sử xem. | Thử lại; lịch sử còn nguyên |
| ER-076-02 | Có bản tải không xoá được | Chưa xoá hết bản tải xuống. | Thử lại; dung lượng hiện đúng phần còn lại |

Không kiểm được bản app mới thì chỉ hiện số phiên bản, không báo lỗi. Lỗi của mã khoá theo F-017.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Cài đặt | Khách, đã đăng nhập, hồ sơ thường khi mất mạng |
| Nhóm Phát | Giá trị mặc định, đã đổi |
| Nhóm Tải xuống | Có bản tải, chưa có bản tải, đang xoá, xoá không hết |
| Nhóm Thông báo | Đã cho quyền, chưa hỏi quyền, quyền đang tắt |
| Khoá theo độ tuổi | Đang tắt, đang khoá từ một mức |
| Phiên bản | Bản mới nhất, có bản mới |
| Hộp hỏi | Xoá tất cả bản tải, xoá lịch sử xem, xoá bộ nhớ đệm |

Trên iPad, danh sách nhóm nằm bên trái, các mục của nhóm nằm bên phải. Chia đôi màn hình mà hẹp thì hiện một cột như iPhone.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-076-01 | 01, 02, 03, 04, 05, 07, 09 | Cài app mới, đăng nhập tài khoản mới, cho quyền thông báo, mở Cài đặt | Chất lượng Tự động; Tự phát tập kế, Tự thu nhỏ, Chỉ tải bằng Wi-Fi bật; Chất lượng tải 720p; Nhắc lịch và Phim mới bật, Khuyến mãi tắt; Khoá theo độ tuổi ghi Đang tắt |
| AC-076-02 | 01 | Chọn tối đa 480p; phát một phim bằng dữ liệu di động, rồi bằng Wi-Fi | Bằng dữ liệu di động thì hình không quá 480p; bằng Wi-Fi thì không bị giới hạn |
| AC-076-03 | 02 | Tắt Tự phát tập kế; xem tới cuối một tập phim bộ, một tập phim ngắn mở từ Xem tiếp, một chương trình xem lại, một highlight, một số của chương trình thể thao, một tin thể thao | Không cái nào tự sang nội dung sau |
| AC-076-04 | 03 | Tắt Tự thu nhỏ, đang phát phim thì về màn hình chính của iOS | Không có cửa sổ nhỏ, phim dừng |
| AC-076-05 | 04 | Tắt Wi-Fi của máy, bấm tải một phim; rồi tắt Chỉ tải bằng Wi-Fi và bấm tải phim khác | Lần đầu app hỏi chờ Wi-Fi hay tải ngay; lần sau tải luôn bằng dữ liệu di động |
| AC-076-06 | 05 | Đã có một phim tải ở 720p; đổi sang Full HD rồi bấm tải phim khác | Phim mới chọn sẵn Full HD; dung lượng phim cũ không đổi |
| AC-076-07 | 06 | Hai hồ sơ đều có bản tải trên máy, một phim đang tải dở; bấm Xoá tất cả và xác nhận | Hộp hỏi ghi đúng số nội dung và dung lượng của cả hai hồ sơ; xoá xong thì Tải xuống của cả hai trống, phim đang tải bị huỷ, nút Xoá tất cả tắt |
| AC-076-08 | 07 | Tắt Phim mới, tập mới, để Nhắc lịch bật, tắt hẳn app; gửi một thông báo phim mới và có một lời nhắc tới giờ | Chỉ lời nhắc hiện ra |
| AC-076-09 | 08 | Tắt quyền thông báo của MyTV trong Cài đặt của iOS, mở màn; bấm Mở Cài đặt, bật lại, quay về app | Thấy dải báo, hai công tắc Phim mới và Khuyến mãi mờ, Nhắc lịch thì không; quay về thì dải báo mất, ba công tắc như cũ, không phải mở lại màn |
| AC-076-10 | 08 | Cài app mới, mở Cài đặt khi chưa từng được hỏi quyền; bấm Cho phép | iOS chỉ hỏi sau khi bấm Cho phép, không hỏi lúc mở màn |
| AC-076-11 | 09 | Đặt khoá từ T16 trên iPhone, mở Cài đặt trên iPad cùng tài khoản | iPad cũng ghi "Từ T16" |
| AC-076-12 | 10 | Hồ sơ Lan và Minh đều có phim xem dở; ở hồ sơ Lan, xoá lịch sử xem; xem Lan trên máy khác, rồi đổi sang Minh | Xem tiếp của Lan trống trên cả hai máy, Danh sách của tôi còn nguyên; Xem tiếp của Minh còn đủ |
| AC-076-13 | 10 | Tắt mạng, xoá lịch sử xem; bật mạng, bấm Thử lại | Thấy ER-076-01, Xem tiếp còn nguyên; sau đó xoá được |
| AC-076-14 | 06 | Làm cho một bản tải không xoá được, bấm Xoá tất cả | Thấy ER-076-02, dung lượng còn lại bằng đúng bản tải đó |
| AC-076-15 | 11 | Bấm Xoá bộ nhớ đệm và xác nhận | Dung lượng giảm; vẫn đang đăng nhập; bản tải xuống, Xem tiếp và các mục đã đổi còn nguyên |
| AC-076-16 | 12 | Mở màn trên bản app cũ, rồi trên bản mới nhất | Bản cũ có nút Cập nhật mở đúng trang MyTV trên App Store; bản mới nhất chỉ có số phiên bản |
| AC-076-17 | 13 | Tắt mạng, đổi năm mục lưu theo máy; tắt app, đổi hồ sơ, đăng xuất, đăng nhập tài khoản khác; cuối cùng xoá app và cài lại | Năm mục giữ nguyên qua mọi bước; sau khi cài lại thì về mặc định |
| AC-076-18 | 14 | Mở Cài đặt khi là khách, rồi khi dùng tài khoản chưa có gói | Khách chỉ thấy Phát, Thông báo, Xoá bộ nhớ đệm, Phiên bản; tài khoản chưa có gói thấy đủ các mục |
| AC-076-19 | 04 | Tắt Chỉ tải bằng Wi-Fi, tải một phim bằng dữ liệu di động; khi được một nửa thì bật lại; sau đó bật Wi-Fi của máy | Bật lại thì phim dừng ở phần đã tải và ghi đang chờ Wi-Fi; có Wi-Fi thì tải tiếp, không tải lại từ đầu |
| AC-076-20 | 07 | Tắt cả ba công tắc, tắt hẳn app; gửi một thông báo phim mới, một khuyến mãi, đặt lại mã khoá trên máy khác; rồi mở app và để một lời nhắc tới giờ | App tắt thì chỉ có thông báo iOS về mã khoá; app mở thì không có dải báo nhắc lịch; danh sách thông báo vẫn có phim mới và khuyến mãi vừa gửi |
| AC-076-21 | 02 | Tắt Tự phát tập kế; xem hết một video trong tab Shorts; xem một kênh lúc đổi chương trình | Video phát lại từ đầu và vuốt lên thì video kế tự phát, như khi đang bật; kênh chạy tiếp |
| AC-076-22 | 03 | Đang phát một kênh ở tab Truyền hình thì sang tab Phim truyện; tắt Tự thu nhỏ rồi làm lại | Dưới mục có TB-076-12; lần đầu kênh thu nhỏ, lần sau kênh dừng và không có cửa sổ nhỏ |
| AC-076-23 | 08 | Quyền thông báo của iOS đang tắt; tắt công tắc Nhắc lịch, để app mở tới giờ một lời nhắc; bật lại công tắc, làm lại | Công tắc gạt được cả hai lần; lần đầu không có dải báo trong app, lần sau có |
| AC-076-24 | 10 | Hồ sơ Lan trên iPad đang mất mạng, xem một phim đã tải tới phút 10; trên iPhone, Lan thu nhỏ một phim khác và xoá lịch sử xem trong lúc phim đó vẫn phát; iPad có mạng lại | Phim xem trên iPad không trở lại Xem tiếp; phim đang phát trên iPhone có trong Xem tiếp như vừa xem |

## F-077 Hỗ trợ dịch vụ

Người dùng tự tìm câu trả lời, gọi tổng đài, hoặc đọc thông tin máy cho tổng đài. Dùng được cả khi chưa đăng nhập và khi mất mạng.

### Luồng chính

Bắt đầu khi người dùng bấm Hỗ trợ dịch vụ ở trang Tài khoản, hoặc bấm Gọi tổng đài trong một câu báo lỗi.

1. App mở màn **Hỗ trợ dịch vụ**. Trên cùng là nút Gọi tổng đài và ô tìm câu hỏi.
2. Người dùng gõ từ khoá hoặc mở một nhóm câu hỏi, rồi đọc câu trả lời. Câu trả lời có nút dẫn tới đúng chỗ trong app.
3. Chưa xong thì người dùng bấm Gọi tổng đài, mở Thông tin máy và đọc cho tổng đài.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Tài khoản, bấm Hỗ trợ dịch vụ"] --> A1{"Ai đang dùng?"}
  A1 -->|"Hồ sơ trẻ em"| A2["Không có mục này (F-016)"]
  A1 -->|"Khách, đã đăng nhập"| B{"Có mạng?"}
  L["Bấm Gọi tổng đài trong câu báo lỗi"] --> G
  B -->|"Có"| C["Lấy bản mới nhất"]
  C -->|"Hệ thống lỗi"| E2["ER-077-02, hiện bản lưu sẵn"] --> M
  B -->|"Không"| O["Bản lưu sẵn, dải báo TB-077-05"] --> M
  C -->|"Được"| M["Màn Hỗ trợ dịch vụ"]
  M -->|"Tìm hoặc mở nhóm câu hỏi"| Q{"Có câu trả lời?"}
  Q -->|"Không"| Q1["Màn trống TB-077-01"] -->|"Gọi tổng đài"| G
  Q -->|"Có"| R["Đọc câu trả lời"]
  R -->|"Bấm nút dẫn đường"| R1{"Cần tài khoản?"}
  R1 -->|"Không, hoặc đã đăng nhập"| R2["Mở đúng màn đó"]
  R1 -->|"Cần, đang là khách"| R3["Đăng nhập (F-002)"] --> R2
  M -->|"Gọi tổng đài"| G{"Máy gọi được không?"}
  G -->|"Được"| G1["iOS hỏi, rồi gọi"]
  G -->|"Không"| E1["ER-077-01, sao chép số"]
  M -->|"Thông tin máy"| I["Phiên bản, iOS, loại máy, ID, mã lỗi; sao chép"]
  M -->|"Điều khoản, chính sách, giới thiệu"| V["Đọc trong app"]
  V -->|"Không mở được"| E3["ER-077-03"] -->|"Thử lại"| V
```

### Yêu cầu

**Vào màn**

| Mã | Yêu cầu |
|---|---|
| FR-077-01 | Mở được từ trang Tài khoản khi đã đăng nhập và khi là khách, không phần nào trong màn bắt đăng nhập. Hồ sơ trẻ em theo F-016. |
| FR-077-02 | Thứ tự trên màn: Gọi tổng đài, ô tìm câu hỏi, các nhóm câu hỏi thường gặp, Thông tin máy, Điều khoản sử dụng, Chính sách bảo mật, Giới thiệu MyTV. |
| FR-077-03 | Mở câu trả lời hoặc văn bản rồi quay lại thì từ khoá, kết quả và vị trí cuộn còn nguyên. |

**Câu hỏi thường gặp**

| Mã | Yêu cầu |
|---|---|
| FR-077-04 | Câu hỏi chia theo nhóm, ví dụ Đăng nhập, Gói và thanh toán, Xem và chất lượng hình, Tải xuống, Thiết bị. Nhóm và nội dung lấy từ hệ thống. Chạm câu hỏi thì câu trả lời mở ra ngay bên dưới, viết theo từng bước đánh số. |
| FR-077-05 | Tìm được theo từ khoá, trong cả câu hỏi lẫn câu trả lời, không phân biệt dấu và chữ hoa, chữ thường. Kết quả hiện trong lúc gõ, từ khớp được tô đậm. Ô trống hoặc chỉ có dấu cách thì hiện lại các nhóm. |
| FR-077-06 | Câu trả lời về một việc làm được trong app thì có nút dẫn thẳng tới màn làm việc đó, ví dụ Quản lý thiết bị, Quản lý gói, Đổi mật khẩu. Khách bấm nút tới màn cần tài khoản thì đăng nhập trước (F-002), xong thì tới đúng màn đó. |

**Gọi tổng đài**

| Mã | Yêu cầu |
|---|---|
| FR-077-07 | Nút Gọi tổng đài hiện sẵn số và giờ phục vụ, lấy từ hệ thống và có bản lưu sẵn trong app. Bấm thì iOS hỏi rồi gọi. Ngoài giờ phục vụ thì nút vẫn bấm được, có ghi giờ mở lại; còn hơn 24 giờ mới mở thì ghi thêm thứ, ví dụ "từ 07:00 Thứ Hai". |
| FR-077-08 | Máy không gọi được, ví dụ iPad, thì app hiện số bằng chữ lớn, có nút sao chép số. |
| FR-077-09 | Bấm Gọi tổng đài trong câu báo lỗi ở bất kỳ đâu thì gọi được ngay, không phải tìm trong màn Hỗ trợ dịch vụ. Gọi xong quay lại app thì về đúng màn đang có lỗi. |

**Thông tin máy**

| Mã | Yêu cầu |
|---|---|
| FR-077-10 | Hiện phiên bản app, bản iOS, loại máy, ID tài khoản, mã lỗi gần nhất trên máy này kèm giờ và ngày. Khách thì ID ghi "Chưa đăng nhập". Chưa có lỗi nào thì ghi "Chưa có". Mã lỗi vẫn còn sau khi tắt app mở lại. |
| FR-077-11 | Nút Sao chép lấy cả khối trong một lần chạm. Trong màn và trong phần sao chép không có số điện thoại, email, tên tài khoản hay tên hồ sơ. |

**Văn bản và khi mất mạng**

| Mã | Yêu cầu |
|---|---|
| FR-077-12 | Điều khoản sử dụng, Chính sách bảo mật, Giới thiệu MyTV đọc trọn trong app, có ngày cập nhật, không mở cửa sổ web. |
| FR-077-13 | App cài xong là có sẵn câu hỏi, các văn bản và số tổng đài. Có mạng thì app tự lấy bản mới. Mất mạng hoặc hệ thống lỗi thì hiện bản lưu gần nhất, ghi ngày của bản đó; vẫn tìm câu hỏi, sao chép và bấm gọi được. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-077-01 | Tìm câu hỏi không ra | Màn trống | Không tìm thấy câu trả lời cho "khôi phục gói". Thử từ khác hoặc gọi tổng đài. | Gọi tổng đài |
| TB-077-02 | Bấm Sao chép ở Thông tin máy | Thông báo ngắn, tự ẩn sau 3 giây | Đã sao chép thông tin máy. | Không có |
| TB-077-03 | Phía trên khối Thông tin máy | Chữ dưới ô | Đọc phần này cho tổng đài để được hỗ trợ nhanh hơn. | Sao chép |
| TB-077-04 | Bấm sao chép số tổng đài | Thông báo ngắn, tự ẩn sau 3 giây | Đã sao chép số tổng đài. | Không có |
| TB-077-05 | Mất mạng | Dải báo | Không có kết nối mạng. Đang hiện bản lưu ngày 30/12. | Không có |
| TB-077-06 | Ngoài giờ phục vụ của tổng đài | Chữ dưới ô | Tổng đài đang ngoài giờ phục vụ. Gọi lại từ 07:00. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-077-01 | Bấm gọi trên máy không gọi được | Máy này không gọi điện được. Dùng điện thoại khác gọi tới số bên dưới. | Sao chép số |
| ER-077-02 | Hệ thống lỗi, không lấy được bản mới | Chưa lấy được nội dung mới nhất. Đang hiện bản lưu ngày 30/12. | Thử lại; vẫn đọc và tìm được |
| ER-077-03 | Không mở được một văn bản | Chưa mở được nội dung này. | Thử lại, Gọi tổng đài |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Hỗ trợ dịch vụ | Đang tải, có mạng, mất mạng, bản lưu sẵn vì hệ thống lỗi, tổng đài ngoài giờ |
| Câu hỏi thường gặp | Các nhóm, một câu đang mở có nút dẫn đường, đang tìm có kết quả, không có kết quả |
| Gọi tổng đài | iPhone, máy không gọi được |
| Thông tin máy | Đã đăng nhập có mã lỗi, khách, chưa có mã lỗi, đã sao chép |
| Văn bản | Đang tải, đã mở, không mở được |

Trên iPad, các mục nằm bên trái, nội dung đang đọc nằm bên phải với bề rộng dòng chữ vừa mắt. Nút Gọi tổng đài và số tổng đài phóng theo cỡ chữ của iOS, không bị cắt.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-077-01 | 01 | Là khách, mở Hỗ trợ dịch vụ và mở lần lượt mọi phần | Phần nào cũng mở được, không có lời mời đăng nhập |
| AC-077-02 | 02, 07 | Mở màn trên iPhone, không cuộn; bấm Gọi tổng đài | Nút gọi nằm trên cùng, có số và giờ phục vụ; iOS hỏi đúng số đó rồi gọi |
| AC-077-03 | 03 | Tìm "thiết bị", cuộn xuống, mở câu thứ năm rồi quay lại | Từ khoá, kết quả và vị trí cuộn như cũ |
| AC-077-04 | 04 | Mở một nhóm, chạm một câu hỏi | Câu trả lời mở ngay bên dưới, có các bước đánh số |
| AC-077-05 | 05 | Tìm "dang xuat", rồi tìm một cụm chỉ có trong câu trả lời, rồi "abcxyz" | Hai lần đầu ra đúng câu, từ khớp được tô đậm; lần ba thấy câu báo không tìm thấy và nút Gọi tổng đài |
| AC-077-06 | 06 | Mở câu trả lời về gỡ thiết bị khi đã đăng nhập, bấm nút dẫn đường; làm lại khi là khách | Lần đầu mở ngay màn Thiết bị đăng nhập; lần sau đăng nhập xong thì tới đúng màn đó |
| AC-077-07 | 07 | Trên hệ thống thử, đặt giờ phục vụ sao cho lúc này là ngoài giờ, mở màn | Có câu báo ngoài giờ kèm giờ mở lại; nút vẫn bấm được |
| AC-077-08 | 08 | Bấm Gọi tổng đài trên iPad không gọi được, bấm sao chép số, dán vào Ghi chú | Thấy ER-077-01 và số bằng chữ lớn; dán ra đúng số |
| AC-077-09 | 09 | Nhập sai tên tài khoản ở màn đăng nhập, bấm gọi tổng đài trong câu báo lỗi, gọi xong quay lại app | iOS hỏi gọi ngay; quay lại thì vẫn ở màn đăng nhập, nội dung đã nhập còn nguyên |
| AC-077-10 | 10 | Mở một nội dung bị lỗi phát, tắt app, mở lại rồi mở Thông tin máy; đăng xuất và mở lại | Thấy đủ năm dòng, mã lỗi và giờ khớp với lần lỗi đó; khi là khách thì ID ghi "Chưa đăng nhập" |
| AC-077-11 | 10 | Cài app mới, mở Thông tin máy | Mã lỗi gần nhất ghi "Chưa có" |
| AC-077-12 | 11 | Bấm Sao chép rồi dán vào Ghi chú | Có đủ năm dòng; không có số điện thoại, email, tên tài khoản, tên hồ sơ |
| AC-077-13 | 12 | Mở lần lượt Điều khoản sử dụng, Chính sách bảo mật, Giới thiệu MyTV | Đọc được tới cuối, có ngày cập nhật, không thấy cửa sổ web |
| AC-077-14 | 13 | Cài app mới, bật chế độ máy bay trước khi mở lần đầu, vào Hỗ trợ dịch vụ, tìm "mật khẩu", mở Điều khoản sử dụng | Có dải báo kèm ngày của bản lưu; tìm và đọc được; số tổng đài vẫn hiện |
| AC-077-15 | 13 | Tắt mạng Wi-Fi và dữ liệu di động nhưng còn sóng, bấm Gọi tổng đài | Gọi được |
| AC-077-16 | 13 | Làm cho hệ thống trả lỗi rồi mở màn; sửa lại và bấm Thử lại | Thấy ER-077-02 kèm bản lưu; sau đó hiện bản mới, câu báo mất |
| AC-077-17 | 12 | Làm hỏng bản lưu của một văn bản và chặn hệ thống, mở văn bản đó | Thấy ER-077-03, có Thử lại và Gọi tổng đài |
| AC-077-18 | 05 | Tìm "thiết bị", xoá hết, gõ ba dấu cách | Hiện lại các nhóm câu hỏi, không có câu báo không tìm thấy |
