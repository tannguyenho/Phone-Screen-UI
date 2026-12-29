# SRS nhóm C: Trang chủ và khám phá

Nhóm này gồm khung chung của app (thanh điều hướng, đầu trang), trang chủ và các cách tìm nội dung: danh mục, tìm kiếm, bộ lọc, chuyên mục, thông báo. Thẻ nội dung và trang chủ theo từng người xem nằm ở F-022, việc giữ đúng chỗ đang đứng nằm ở F-018. Quyền xem theo F-072, khách theo F-011, hồ sơ trẻ em theo F-016. Trạng thái đang tải, trống, lỗi, mất mạng và trợ năng theo `00-yeu-cau-chung.md`. Chữ trong ngoặc vuông như [tên phim] là chỗ app điền nội dung thật.

## F-018 Thanh điều hướng đáy

Người xem chuyển giữa năm phần chính của app bằng một chạm, quay lại phần nào cũng đúng chỗ đang đứng.

### Luồng chính

Bắt đầu khi app mở xong.

1. App mở ở tab Trang chủ. Thanh đáy có năm tab, tab đang mở được đánh dấu.
2. Người xem chạm tab khác. App mở tab đó ở đúng chỗ đã đứng lần trước.
3. Chạm tab đang mở thì trang cuộn lên đầu. Chạm lần nữa thì trang tải lại.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở app, vào Trang chủ"] --> B{"Ai đang xem?"}
  B -->|"Khách"| C["Năm tab; góc trên là nút Đăng nhập"]
  B -->|"Hồ sơ thường"| D["Năm tab; góc trên là ảnh đại diện"]
  B -->|"Hồ sơ trẻ em"| E["Tab và nút theo F-016, không có chuông"]
  C & D & E --> T{"Người xem làm gì?"}
  T -->|"Chạm tab khác"| K{"Tab đã có dữ liệu?"}
  K -->|"Có"| K1["Mở đúng chỗ cũ"]
  K -->|"Chưa có, tải được"| K2["Mở từ đầu trang"]
  K -->|"Chưa có, tải hỏng"| E2["ER-018-02"]
  K -->|"Chưa có, mất mạng"| E3["ER-018-03"]
  E2 -->|"Thử lại"| K
  E3 -->|"Thử lại, hoặc có mạng lại"| K
  E3 -->|"Mở Tải xuống (NFR-10)"| O["F-043"]
  T -->|"Chạm tab đang mở"| G{"Đang ở đâu trong tab?"}
  G -->|"Trang con"| G1["Về trang gốc, đúng vị trí cuộn"]
  G -->|"Đang cuộn dở"| G2["Cuộn lên đầu"]
  G -->|"Đầu trang"| R{"Tải lại được?"}
  R -->|"Được"| R1["Hiện nội dung mới"]
  R -->|"Không"| E1["ER-018-01, giữ nội dung cũ"] --> T
  T -->|"Mở nội dung rồi quay lại"| V["Đúng tab, đúng vị trí cuộn"]
  T -->|"Mở toàn màn hình"| F["Thanh đáy ẩn"] -->|"Thoát"| V
  P["Bấm đường dẫn, thông báo, dải báo nhắc lịch"] --> N["Mở thẳng nội dung"]
  N -->|"Quay lại, app đang chạy sẵn"| V
  N -->|"Quay lại, app vừa mở"| A
```

### Yêu cầu

**Thanh đáy**

| Mã | Yêu cầu |
|---|---|
| FR-018-01 | Thanh có năm tab theo thứ tự Trang chủ, Truyền hình, Phim truyện, Thể thao, Shorts. Mỗi tab có biểu tượng và tên. Tab đang mở khác tab còn lại ở hình biểu tượng và độ đậm của chữ, không chỉ ở màu. |
| FR-018-02 | Mở app từ biểu tượng thì vào Trang chủ. Bấm đường dẫn, thông báo của iOS hoặc dải báo nhắc lịch thì vào thẳng nội dung đó. Bấm quay lại thì về chỗ đang đứng trước khi bấm; app vừa mở từ lần bấm đó thì về Trang chủ (FR-101-07). Máy đang dừng ở màn đăng nhập theo FR-002-25 thì chỉ tới màn đó (FR-002-26). |
| FR-018-03 | Chạm tab đang mở: đang ở trang con thì về trang gốc của tab, đang cuộn dở thì cuộn lên đầu, đã ở đầu trang thì tải lại. |
| FR-018-04 | Đang phát mà chuyển tab: kênh theo F-031, Shorts theo F-059, phim thì dừng và ghi vị trí đang xem (F-044). Cửa sổ thu nhỏ đang mở thì vẫn phát (F-102), trừ khi sang tab Shorts, lúc đó cửa sổ đóng (FR-102-07). |
| FR-018-05 | Thanh đáy luôn thấy ở trang gốc và trang con của năm tab. Thanh ẩn khi trình phát toàn màn hình và khi bàn phím đang mở. |
| FR-018-06 | Trên iPad, năm tab nằm ngang ở cạnh trên màn hình. Cửa sổ hẹp như iPhone thì thanh về đáy. Tên, thứ tự và cách chạm không đổi. |
| FR-018-07 | Hồ sơ trẻ em chỉ có các tab mà F-016 cho phép. Đổi sang hồ sơ trẻ em khi đang ở tab không được phép thì app về Trang chủ. |

**Giữ chỗ đang đứng**

| Mã | Yêu cầu |
|---|---|
| FR-018-08 | Mỗi tab nhớ trang đang mở, vị trí cuộn dọc, vị trí vuốt ngang của từng dải, danh mục phụ và bộ lọc đang chọn. Đổi tab rồi về, hoặc bấm quay lại từ trang nội dung, đều về đúng chỗ đó. |
| FR-018-09 | Rời app không quá 30 phút thì quay lại còn nguyên chỗ. Quá 30 phút thì trang gốc của tab tải nội dung mới và về đầu trang; trang phim và trình phát đang mở thì giữ nguyên. Tắt hẳn app thì lần sau mở ở Trang chủ. |
| FR-018-10 | Đổi hồ sơ, đăng xuất hoặc chuyển tài khoản thì app xoá chỗ đã nhớ của mọi tab và về đầu Trang chủ. Đăng nhập thì giữ chỗ cũ (F-002). Máy bị gỡ hoặc hết phiên (FR-002-22) mà đang ở trang cần tài khoản, ví dụ Quản lý gói, thì về Trang chủ; đang ở trang khác thì đứng yên. |

**Đầu trang**

| Mã | Yêu cầu |
|---|---|
| FR-018-11 | Trang chủ, Truyền hình, Phim truyện, Thể thao dùng chung đầu trang: logo, Mua gói (F-066), tìm kiếm (F-025), chuông thông báo (F-029), ảnh đại diện. Shorts chỉ có nút tìm kiếm. Đầu trang luôn thấy khi cuộn và đọc được trên mọi ảnh nền. |
| FR-018-12 | Chạm ảnh đại diện thì mở trang Tài khoản; đổi hồ sơ theo F-015. Khách thì chỗ đó là nút Đăng nhập, mở trang Tài khoản của khách (F-011). |
| FR-018-13 | Hồ sơ trẻ em có logo, tìm kiếm và ảnh đại diện. Không có Mua gói và chuông. |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-018-01 | Chạm để tải lại nhưng không tải được | Chưa tải được nội dung mới. | Xem tiếp nội dung đang có, chạm lại tab để thử lần nữa |
| ER-018-02 | Mở tab chưa có dữ liệu mà hệ thống lỗi | Chưa tải được trang này. | Thử lại, chuyển tab khác |
| ER-018-03 | Mở tab chưa có dữ liệu khi mất mạng | Không có kết nối mạng. | Thử lại, mở Tải xuống (NFR-10); có mạng lại thì app tự tải |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Thanh đáy | Từng tab đang mở, hồ sơ trẻ em; iPhone dọc |
| Thanh trên iPad | Cầm dọc, cầm ngang, chia đôi rộng, chia đôi hẹp |
| Đầu trang | Khách, hồ sơ thường, hồ sơ trẻ em, có số thông báo chưa đọc, nằm trên ảnh sáng, nằm trên ảnh tối |
| Trang gốc của tab | Đang tải, đang tải lại, lỗi hệ thống, mất mạng chưa có dữ liệu |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-018-01 | 01 | Mở app, chạm lần lượt năm tab; làm lại khi máy bật chế độ màu xám | Đúng tên, đúng thứ tự; luôn chỉ ra được tab đang mở |
| AC-018-02 | 02 | Tắt hẳn app, bấm vào đường dẫn tới một phim, rồi bấm quay lại | Mở thẳng trang phim; quay lại thì về Trang chủ |
| AC-018-03 | 03 | Ở Trang chủ, cuộn xuống, mở một phim, rồi chạm tab Trang chủ ba lần, mỗi lần chờ trang đứng yên | Lần một về Trang chủ đúng vị trí cũ, lần hai lên đầu trang, lần ba tải lại |
| AC-018-04 | 04 | Đang phát phim ở phút 10, chuyển sang Truyền hình, rồi quay lại | Phim đã dừng; bấm phát thì tiếp ở quanh phút 10 |
| AC-018-05 | 05 | Mở phim toàn màn hình rồi thoát; mở tìm kiếm và gõ chữ | Toàn màn hình và lúc gõ không thấy thanh đáy; thoát ra thì thấy lại |
| AC-018-06 | 06 | Trên iPad, chạm năm tab khi cầm ngang, rồi thu cửa sổ còn hẹp như iPhone | Thanh ở cạnh trên rồi chuyển xuống đáy; tab đang mở không đổi |
| AC-018-07 | 07, 13 | Đang ở tab Thể thao, đổi sang hồ sơ trẻ em | Về Trang chủ; không thấy Mua gói, chuông và các tab F-016 không cho phép |
| AC-018-08 | 08 | Ở Trang chủ, cuộn tới dải thứ sáu, vuốt tới thẻ thứ tám, mở phim đó rồi bấm quay lại | Vẫn ở Trang chủ, đúng dải thứ sáu, đúng thẻ thứ tám |
| AC-018-09 | 08 | Đang cuộn dở ở Phim truyện, sang Thể thao, mở một nội dung, rồi về Phim truyện | Phim truyện ở đúng vị trí đã rời; về Thể thao thì thấy nội dung vừa mở |
| AC-018-10 | 09 | Rời app 5 phút rồi quay lại; rời app 35 phút rồi quay lại; tắt hẳn app rồi mở | Lần một còn nguyên chỗ; lần hai cùng tab nhưng ở đầu trang, nội dung mới; lần ba ở Trang chủ |
| AC-018-11 | 10 | Cuộn sâu ở ba tab rồi đổi hồ sơ | Về đầu Trang chủ; hai tab kia cũng ở đầu trang |
| AC-018-12 | 11 | Bấm lần lượt Mua gói, tìm kiếm, chuông từ bốn tab đầu; mở Shorts | Mở đúng trang gói, tìm kiếm, thông báo; ở Shorts chỉ có nút tìm kiếm |
| AC-018-13 | 12 | Là khách, bấm nút Đăng nhập ở đầu trang; đăng nhập rồi chạm ảnh đại diện | Lần đầu thấy trang Tài khoản có nút Đăng nhập, Cài đặt và Hỗ trợ; lần sau thấy trang Tài khoản của mình |
| AC-018-14 | 03 | Tắt mạng, chạm tab đang mở để tải lại | Có câu báo, nội dung cũ vẫn còn và cuộn được |
| AC-018-15 | 02 | Đang cuộn dở ở Phim truyện, bấm một thông báo của iOS rồi bấm quay lại; làm lại với một đường dẫn | Mở thẳng nội dung; quay lại thì về Phim truyện, đúng vị trí cuộn |
| AC-018-16 | 10 | Gỡ máy này từ một máy khác: lần một khi đang ở Quản lý gói, lần hai khi đang ở trang một phim miễn phí | Lần một app về Trang chủ; lần hai vẫn ở trang phim đó |
| AC-018-17 | 04 | Đang có cửa sổ thu nhỏ, chuyển sang Phim truyện, rồi sang Shorts | Ở Phim truyện cửa sổ vẫn phát; sang Shorts thì cửa sổ đóng |

## F-019 Banner đầu trang

Người xem thấy ngay nội dung nổi bật khi mở trang chủ, xem hoặc lưu bằng một chạm.

### Luồng chính

Bắt đầu khi trang chủ hiện phần đầu.

1. App hiện nội dung đầu tiên của banner.
2. Sau 5 giây app chuyển sang nội dung kế. Người xem cũng vuốt để đổi được.
3. Bấm nút chính thì xem, bấm nút lưu thì lưu, bấm vào ảnh thì mở trang của nội dung.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trang chủ hiện phần đầu"] --> B{"Tải banner được không?"}
  B -->|"Không, hoặc không có nội dung"| E1["ER-019-01, ẩn banner"] --> Z["Dải đầu tiên lên đầu trang"]
  B -->|"Được"| C["Hiện nội dung đầu; ảnh hỏng thì ER-019-02"]
  C --> D{"Được tự chuyển không?"}
  D -->|"Có một nội dung, Giảm chuyển động, VoiceOver"| D1["Đứng yên, chờ người xem vuốt"]
  D -->|"Được"| D2["Chuyển sau 5 giây, hết thì quay vòng"]
  D2 -->|"Chạm, vuốt, cuộn khuất, rời trang"| D3["Dừng; thả tay hoặc quay lại thì đếm lại 5 giây"] --> D2
  D1 & D2 --> T{"Người xem bấm gì?"}
  T -->|"Nút chính"| G{"Nội dung còn không?"}
  T -->|"Ảnh hoặc tên"| G
  G -->|"Đã gỡ"| E3["ER-019-03, bỏ khỏi banner"] --> C
  G -->|"Còn, bấm nút chính"| P["Theo quyền xem (F-072); khách theo F-011"]
  G -->|"Còn, bấm ảnh"| Q["Trang chi tiết, kênh hoặc sự kiện"]
  T -->|"Nút lưu"| L{"Ai đang xem?"}
  L -->|"Khách"| L1["Lời mời đăng nhập (F-011)"]
  L -->|"Đã đăng nhập"| L2["Lưu hoặc bỏ lưu (F-042)"]
  P & Q & L1 & L2 -->|"Quay lại"| C
```

### Yêu cầu

**Nội dung**

| Mã | Yêu cầu |
|---|---|
| FR-019-01 | Banner có tối đa 10 nội dung. Nội dung và thứ tự lấy từ hệ thống. Dãy chấm cho biết đang ở nội dung thứ mấy. |
| FR-019-02 | Mỗi nội dung có ảnh, tên, năm, nhãn độ tuổi, tối đa ba thể loại, nút chính và nút lưu. Ở các cỡ chữ của phần Trợ năng, tên xuống dòng cho đủ và banner cao thêm, theo NFR-12. Kênh và sự kiện đang diễn ra có nhãn Trực tiếp; sự kiện sắp diễn ra có giờ bắt đầu. |
| FR-019-03 | Nút chính ghi chữ và hoạt động theo F-072. Bấm vào ảnh hoặc tên thì phim mở F-038, kênh mở F-031, sự kiện mở F-056. |
| FR-019-04 | Nút lưu theo F-042 và cho thấy ngay đã lưu hay chưa. Với kênh, nút này là kênh yêu thích (F-036). Với sự kiện sắp diễn ra, nút này là nhắc lịch (F-037). |

**Tự chuyển**

| Mã | Yêu cầu |
|---|---|
| FR-019-05 | Mỗi nội dung hiện 5 giây rồi chuyển, hết nội dung cuối thì về nội dung đầu. Vuốt trái, phải cũng quay vòng. |
| FR-019-06 | Người xem đang chạm hoặc vuốt thì banner dừng. Thả tay thì đếm lại từ 5 giây. |
| FR-019-07 | Banner dừng khi bị cuộn khuất quá nửa, khi mở trang khác, chuyển tab hoặc rời app. Quay lại thì vẫn ở nội dung đang dừng. |
| FR-019-08 | Bật Giảm chuyển động hoặc VoiceOver của iOS thì banner không tự chuyển, vẫn vuốt được. Chỉ có một nội dung thì không tự chuyển và không có dãy chấm. |

**Người xem và thiết bị**

| Mã | Yêu cầu |
|---|---|
| FR-019-09 | Khách và mọi hồ sơ thường thấy cùng một banner, chỉ khác nút chính. Hồ sơ trẻ em chỉ thấy nội dung mà F-016 cho phép. |
| FR-019-10 | iPad dùng ảnh khổ ngang, rộng hết màn, cao không quá nửa màn hình ở cỡ chữ thường. Tên và nút nằm bên trái, không bị cắt khi chia đôi màn hình. |

### Thông báo trong app

Không có thông báo riêng. Lưu theo F-042, nhắc lịch theo F-037, mời đăng nhập theo F-011.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-019-01 | Không tải được banner, hoặc không có nội dung nào | Không hiện banner, dải đầu tiên lên đầu trang | Xem các dải khác, kéo xuống để tải lại |
| ER-019-02 | Ảnh của một nội dung không tải được | Nền trơn, tên và các nút vẫn hiện | Bấm nút chính, nút lưu như thường |
| ER-019-03 | Bấm vào nội dung vừa bị gỡ | Nội dung này không còn trên MyTV. | Xem nội dung khác; app bỏ nội dung đó khỏi banner |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Banner | Đang tải, phim miễn phí, phim cần gói, đang xem dở, kênh trực tiếp, sự kiện sắp diễn ra, đã lưu, chỉ có một nội dung, ảnh không tải được, có nhãn Top 10 (F-084) |
| Banner trên iPad | Cầm dọc, cầm ngang, chia đôi màn hình |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-019-01 | 01, 05 | Mở trang chủ, để yên và đếm | Mỗi 5 giây đổi một nội dung, không quá 10 nội dung, hết thì quay về nội dung đầu; dãy chấm khớp |
| AC-019-02 | 02, 03 | Với một phim, một kênh và một sự kiện, bấm vào ảnh | Thấy đủ tên, nhãn, nút; mở đúng trang phim, kênh, sự kiện |
| AC-019-03 | 03 | Là khách, rồi là tài khoản có gói, bấm nút chính của cùng một phim cần gói | Khách được mời đăng nhập; tài khoản có gói thì phim phát ngay |
| AC-019-04 | 04 | Bấm nút lưu ở một phim, mở Danh sách của tôi; quay lại bấm lần nữa | Phim vào danh sách, nút đổi trạng thái; bấm lần nữa thì phim ra khỏi danh sách |
| AC-019-05 | 04 | Là khách, bấm nút lưu | Thấy lời mời đăng nhập; đóng lại thì vẫn ở đúng nội dung đó của banner |
| AC-019-06 | 06 | Giữ tay trên banner 10 giây rồi thả | Đang giữ thì không đổi; thả tay 5 giây sau mới đổi |
| AC-019-07 | 07 | Đang ở nội dung thứ ba, cuộn xuống cho khuất banner, chờ 20 giây, cuộn lên | Vẫn là nội dung thứ ba |
| AC-019-08 | 08 | Bật Giảm chuyển động, để yên 20 giây; vuốt sang trái | Không tự đổi; vuốt thì đổi |
| AC-019-09 | 09 | So banner của khách, của hồ sơ thường và của hồ sơ trẻ em | Hai người đầu giống nhau; hồ sơ trẻ em chỉ có nội dung cho trẻ em |
| AC-019-10 | 10 | Mở trang chủ trên iPad cầm dọc, cầm ngang, chia đôi | Ảnh khổ ngang, không quá nửa màn hình, tên và nút thấy trọn |
| AC-019-11 | 03 | Gỡ một nội dung trên hệ thống khi app đang mở, rồi bấm vào nó | Thấy câu báo; sau đó banner không còn nội dung đó |
| AC-019-12 | 02 | Đặt cỡ chữ lớn nhất trong phần Trợ năng của iOS, mở trang chủ | Tên hiện đủ, banner cao thêm; nút chính và nút lưu xếp dọc, chữ trên nút không bị cắt |

## F-020 Thanh danh mục phụ

Người xem đổi nhanh giữa các mảng nội dung ngay trên trang chủ, hoặc mở toàn bộ danh mục.

### Luồng chính

Bắt đầu khi trang chủ mở, mục Đề xuất đang được chọn.

1. Người xem chọn một mục trên thanh. Nội dung bên dưới đổi tại chỗ.
2. Muốn thấy hết thì bấm nút Tất cả danh mục ở cuối thanh.
3. Chọn một mục trong bảng. Bảng đóng và app mở mục đó.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trang chủ mở, chọn sẵn Đề xuất"] --> B{"Tải được danh sách mục?"}
  B -->|"Không"| E1["ER-020-01, dùng danh sách lần trước"] --> C
  B -->|"Được, hồ sơ trẻ em"| C2["Chỉ các mục theo F-016"] --> C
  B -->|"Được, khách và hồ sơ thường"| C["Thanh danh mục phụ"]
  C -->|"Chọn một mục"| D{"Nội dung của mục?"}
  C -->|"Chạm mục đang chọn"| D0["Cuộn lên đầu"]
  C -->|"Tất cả danh mục"| M["Bảng danh mục"]
  M -->|"Mục có trên thanh"| D
  M -->|"Chuyên mục"| F28["Trang chuyên mục (F-028)"]
  M -->|"Thể loại, quốc gia"| F27["Kết quả lọc (F-027)"]
  M -->|"Đóng"| C
  D -->|"Có"| N["Đổi tại chỗ; lần sau quay lại đúng vị trí cuộn"] --> C
  D -->|"Trống"| T1["TB-020-01"] -->|"Về Đề xuất"| A
  D -->|"Tải hỏng"| E2["ER-020-02"] -->|"Thử lại"| D
  D -->|"Mục vừa ngừng"| T2["TB-020-02"] --> A
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-020-01 | Thanh nằm ngay dưới đầu trang của Trang chủ. Các mục và thứ tự lấy từ hệ thống, ví dụ Đề xuất, Phim bộ, Phim lẻ, Galaxy Play, Thiếu nhi. Mục đầu luôn là Đề xuất. |
| FR-020-02 | Thanh vuốt ngang được. Nút Tất cả danh mục đứng yên ở cuối thanh, lúc nào cũng thấy. |
| FR-020-03 | Chọn một mục thì nội dung bên dưới đổi tại chỗ, không mở trang mới. Mục đang chọn được đánh dấu và tự cuộn vào tầm nhìn. |
| FR-020-04 | Cuộn trang xuống thì thanh vẫn thấy, nằm sát dưới đầu trang. |
| FR-020-05 | Mục Đề xuất là trang chủ ở F-022. Phim bộ, Phim lẻ, Thiếu nhi gồm các dải thuộc mục đó. Mục là chuyên mục thì hiện nội dung của F-028. |
| FR-020-06 | Mỗi mục nhớ vị trí cuộn riêng khi chuyển qua lại. Chạm mục đang chọn thì cuộn lên đầu. |
| FR-020-07 | Bảng danh mục chia bốn nhóm: Danh mục, Chuyên mục (F-028), Thể loại, Quốc gia. Chạm thể loại hoặc quốc gia thì mở F-027 với lựa chọn đó đã bật. |
| FR-020-08 | Mục đã ngừng thì mất khỏi thanh và bảng ở lần tải kế tiếp, không cần cập nhật app. Đang mở đúng mục đó thì app về Đề xuất. |
| FR-020-09 | Khách và mọi hồ sơ thường thấy cùng các mục. Hồ sơ trẻ em chỉ có các mục mà F-016 cho phép; chỉ còn một mục thì ẩn thanh. |
| FR-020-10 | Chọn liên tiếp nhiều mục thì app chỉ hiện nội dung của mục chọn sau cùng, kể cả khi nội dung của mục trước về muộn hơn. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-020-01 | Mục chưa có nội dung nào | Màn trống | Mục này chưa có nội dung. Xem các mục khác trong lúc chờ. | Về Đề xuất |
| TB-020-02 | Mục đang mở vừa ngừng | Thông báo ngắn | Mục này không còn trên MyTV. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-020-01 | Không tải được danh sách mục | Thanh giữ các mục của lần trước; chưa có lần nào thì chỉ có Đề xuất | Xem Đề xuất, kéo xuống để tải lại |
| ER-020-02 | Không tải được nội dung của mục | Chưa tải được mục này. | Thử lại, chọn mục khác |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Thanh danh mục phụ | Ở đầu trang, khi đã cuộn, mục đang chọn ở giữa và ở cuối, hồ sơ trẻ em |
| Nội dung của mục | Đang tải, có nội dung, trống, lỗi |
| Bảng danh mục | Đủ bốn nhóm, danh sách dài phải cuộn; iPad hiện thành khung cạnh nút |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-020-01 | 01, 02 | Mở Trang chủ, vuốt thanh sang hết bên phải | Mục đầu là Đề xuất; nút Tất cả danh mục luôn thấy |
| AC-020-02 | 03, 05 | Chọn Phim lẻ, rồi chọn Galaxy Play | Nội dung đổi tại chỗ, đầu trang đứng yên; Phim lẻ chỉ có phim lẻ; Galaxy Play giống trang chuyên mục |
| AC-020-03 | 04 | Ở mục Phim bộ, cuộn xuống năm màn hình | Vẫn thấy thanh và đổi mục được |
| AC-020-04 | 06 | Cuộn sâu ở Phim bộ, sang Phim lẻ, về Phim bộ, rồi chạm Phim bộ lần nữa | Về đúng vị trí cũ; chạm lần nữa thì lên đầu |
| AC-020-05 | 06 | Ở mục Phim lẻ, mở một phim rồi bấm quay lại | Vẫn ở mục Phim lẻ, đúng vị trí cuộn |
| AC-020-06 | 07 | Mở bảng danh mục, chọn thể loại Hành động | Mở trang kết quả lọc, Hành động đã bật sẵn |
| AC-020-07 | 08 | Ngừng một mục trên hệ thống, kéo xuống để tải lại khi đang mở mục đó | Có câu báo, về Đề xuất; mục đó không còn trên thanh và trong bảng |
| AC-020-08 | 09 | Đổi sang hồ sơ trẻ em | Chỉ còn các mục cho trẻ em |
| AC-020-09 | 03 | Chặn hệ thống rồi chọn một mục; mở lại và bấm Thử lại | Thấy câu báo lỗi, các mục khác vẫn chọn được; sau đó nội dung hiện ra |
| AC-020-10 | 10 | Giảm tốc độ mạng, chạm nhanh Phim bộ, Phim lẻ, rồi Thiếu nhi | Mục đang chọn là Thiếu nhi và nội dung bên dưới là của Thiếu nhi, không đổi sang mục khác sau đó |

## F-021 Xem tiếp

Hồ sơ đang xem dở phim nào thì mở app là thấy và xem tiếp bằng một chạm.

### Luồng chính

**Xem tiếp**, bắt đầu khi hồ sơ có ít nhất một nội dung đang xem dở.

1. App hiện dải Xem tiếp ngay dưới banner, nội dung xem gần nhất đứng trước.
2. Người xem bấm vào thẻ. Nội dung phát ngay từ chỗ dừng.
3. Rời trình phát thì dải cập nhật theo chỗ vừa dừng.

**Bỏ khỏi dải**, bắt đầu khi bấm nút ba chấm trên thẻ.

1. Người xem chọn Bỏ khỏi Xem tiếp. Thẻ biến mất ngay.
2. Bấm Hoàn tác trong 5 giây thì thẻ trở lại chỗ cũ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Rời trình phát hoặc hết tập"] --> B{"Ai xem, xem gì?"}
  B -->|"Khách; kênh, sự kiện, chương trình xem lại, trailer, video ngắn lẻ"| K["Không vào dải"]
  B -->|"Hồ sơ xem phim, phim ngắn nhiều tập"| D{"Đã xem tới đâu?"}
  D -->|"Chưa tới 30 giây"| K
  D -->|"Từ 30 giây tới 95%"| V["Đứng đầu dải, giữ chỗ dừng"]
  D -->|"Quá 95%"| E{"Còn tập sau?"}
  E -->|"Không"| R["Rời dải; dải trống thì ẩn"]
  E -->|"Có"| V2["Thẻ chuyển sang tập kế"]
  E -->|"Chưa phát hành"| W["Tạm rời dải"] -->|"Tập mới phát hành"| V2
  V & V2 --> T{"Bấm gì trên thẻ?"}
  T -->|"Thẻ"| Q{"Phát được không?"}
  Q -->|"Được"| P["Phát ngay từ chỗ dừng"] --> A
  Q -->|"Chưa đủ quyền xem"| G["Màn quyền xem theo FR-072-13, thẻ vẫn còn"]
  Q -->|"Đã gỡ"| E1["ER-021-01"] --> R
  Q -->|"Mất mạng, đã tải xuống"| P
  Q -->|"Mất mạng, chưa tải"| E3["ER-021-03, thẻ vẫn còn"] -->|"Thử lại"| Q
  T -->|"Bỏ khỏi Xem tiếp"| X["TB-021-01"]
  X -->|"Hoàn tác"| U{"Hệ thống nhận không?"}
  U -->|"Có"| V
  U -->|"Không"| E4["ER-021-04"] --> R
  X -->|"Hệ thống không nhận"| E2["ER-021-02, thẻ trở lại"] --> V
  X -->|"Hết 5 giây"| R
```

### Yêu cầu

**Vào và rời dải**

| Mã | Yêu cầu |
|---|---|
| FR-021-01 | Dải chỉ hiện khi hồ sơ có nội dung đang xem dở. Khách và hồ sơ mới không thấy dải, kể cả tên dải. |
| FR-021-02 | Một nội dung vào dải khi vị trí đang xem (F-044) đã qua giây thứ 30 và chưa quá 95% thời lượng. Nội dung đang xem thử cũng vào dải. |
| FR-021-03 | Dải gồm phim lẻ, phim bộ, chương trình theo số và phim ngắn nhiều tập (F-060). Không gồm kênh trực tiếp, sự kiện, trailer và video ngắn lẻ. Chương trình xem lại (F-033) cũng không vào dải, vì chỉ có hạn 1 hoặc 3 ngày; mở lại từ lịch phát sóng (F-032) thì vẫn xem tiếp đúng chỗ theo F-044. |
| FR-021-04 | Mỗi phim bộ chỉ có một thẻ, là tập xem gần nhất. Xem xong tập đó (F-044) thì thẻ chuyển sang tập kế, bắt đầu từ đầu tập. |
| FR-021-05 | Xem xong phim lẻ hoặc tập cuối thì thẻ rời dải. Tập kế chưa phát hành thì thẻ tạm rời dải, tới khi tập đó phát hành thì trở lại đầu dải. |
| FR-021-06 | Dải có tối đa 20 nội dung, xem gần nhất đứng trước. Thêm nội dung thứ 21 thì nội dung cũ nhất rời dải. |
| FR-021-07 | Nội dung bị gỡ khỏi MyTV thì rời dải ở lần tải kế tiếp. |

**Thẻ và thao tác**

| Mã | Yêu cầu |
|---|---|
| FR-021-08 | Thẻ theo F-022, có thêm số tập với phim bộ, thời gian còn lại và nút ba chấm. Ví dụ: Tập 5, còn 24 phút. |
| FR-021-09 | Bấm thẻ thì mở trang của nội dung và phát ngay từ chỗ dừng, không phải bấm thêm. Phim ngắn nhiều tập mở đúng tập, theo F-060. Chưa đủ quyền xem thì hiện Màn quyền xem theo FR-072-13, thẻ vẫn còn trong dải. |
| FR-021-10 | Nút ba chấm có Thông tin phim (F-038) và Bỏ khỏi Xem tiếp. Thẻ phim ngắn nhiều tập chỉ có Bỏ khỏi Xem tiếp, vì phim ngắn luôn mở ở F-060 (FR-022-03). Bỏ khỏi dải không xoá vị trí đang xem; xem lại nội dung đó thì thẻ trở lại dải. |
| FR-021-11 | Xem tất cả mở lưới đủ các nội dung trong dải, cùng thứ tự, cũng bỏ được từng nội dung. |
| FR-021-12 | Rời trình phát về trang chủ thì dải đã đúng chỗ vừa dừng, không phải tải lại. Máy khác cùng hồ sơ thấy thay đổi khi mở app hoặc tải lại trang chủ. |
| FR-021-13 | Hoàn tác chỉ dùng cho nội dung vừa bỏ sau cùng. Rời trang chủ hoặc rời app trong 5 giây đó thì nội dung vẫn bị bỏ khỏi dải. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-021-01 | Bỏ một nội dung khỏi dải | Thông báo ngắn, tự ẩn sau 5 giây | Đã bỏ khỏi Xem tiếp. | Hoàn tác |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-021-01 | Bấm vào nội dung đã bị gỡ | Nội dung này không còn trên MyTV. | Xem nội dung khác; thẻ rời dải |
| ER-021-02 | Không bỏ được khỏi dải | Chưa bỏ được khỏi Xem tiếp. | Bấm bỏ lần nữa; thẻ trở lại chỗ cũ |
| ER-021-03 | Mất mạng, bấm nội dung chưa tải xuống | Không có kết nối mạng. | Thử lại, mở Tải xuống (NFR-10) |
| ER-021-04 | Bấm Hoàn tác nhưng hệ thống không nhận | Chưa đưa lại được vào Xem tiếp. | Mở trang của nội dung để xem tiếp từ chỗ dừng; xem lại thì thẻ trở lại dải |

Dải không tải được thì theo F-022.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Dải Xem tiếp | Đang tải, một nội dung, nhiều nội dung, có phim bộ, có phim ngắn nhiều tập, có nội dung cần gói |
| Thẻ Xem tiếp | Mới sang tập kế, đang xem dở, menu ba chấm đang mở |
| Lưới Xem tất cả | Có nội dung, bỏ hết thì về trang chủ |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-021-01 | 01 | Mở app là khách; đăng nhập vào một hồ sơ vừa tạo | Cả hai lần không thấy dải Xem tiếp |
| AC-021-02 | 02 | Xem một phim 10 giây rồi thoát; xem một phim khác 2 phút rồi thoát | Chỉ phim thứ hai có trong dải |
| AC-021-03 | 02, 05 | Kéo một phim lẻ tới 96% rồi thoát | Phim không có trong dải |
| AC-021-04 | 03 | Xem 5 phút một kênh trực tiếp, một trailer và một phim ngắn nhiều tập | Chỉ phim ngắn nhiều tập có trong dải |
| AC-021-05 | 03 | Xem 10 phút một chương trình xem lại rồi thoát; về trang chủ; mở lại chương trình đó từ lịch phát sóng khi còn hạn | Chương trình không có trong dải; mở lại thì phát tiếp quanh phút 10 |
| AC-021-06 | 04, 08 | Xem tập 5 tới giữa tập rồi thoát; mở lại, xem tập 5 tới hết rồi thoát | Lần đầu thẻ ghi Tập 5 và thời gian còn lại; lần sau thẻ ghi Tập 6, thanh phần đã xem trống |
| AC-021-07 | 05 | Xem xong tập mới nhất của phim còn ra tiếp; phát hành tập kế trên hệ thống rồi tải lại trang chủ | Phim rời dải; sau khi có tập mới thì trở lại đầu dải, ghi tập mới |
| AC-021-08 | 06 | Xem dở lần lượt 21 phim | Dải có 20 phim, phim xem đầu tiên không còn, phim cuối cùng đứng đầu |
| AC-021-09 | 07 | Gỡ một phim đang có trong dải trên hệ thống, tải lại trang chủ | Phim không còn trong dải |
| AC-021-10 | 09 | Dừng phim ở phút 20, về trang chủ, bấm thẻ | Phim phát ngay quanh phút 20, không phải bấm nút phát |
| AC-021-11 | 10 | Bỏ một phim khỏi dải, bấm Hoàn tác; bỏ lần nữa, rồi mở trang phim đó | Hoàn tác thì phim về đúng chỗ cũ; lần sau phim không còn trong dải, nhưng trang phim vẫn cho xem tiếp từ chỗ dừng |
| AC-021-12 | 11 | Bấm Xem tất cả, bỏ một phim, rồi quay lại | Lưới và dải đều không còn phim đó |
| AC-021-13 | 12 | Xem dở một phim trên iPhone, mở app trên iPad cùng hồ sơ, rồi mở bằng hồ sơ khác | Cùng hồ sơ thì thấy phim ở đầu dải; hồ sơ khác thì không thấy |
| AC-021-14 | 09 | Tắt mạng, bấm một phim đã tải xuống, rồi một phim chưa tải | Phim đã tải phát được; phim kia có câu báo mất mạng, thẻ vẫn còn |
| AC-021-15 | 13 | Bỏ phim A rồi bỏ ngay phim B, bấm Hoàn tác; sau đó bỏ phim C rồi rời app ngay, mở lại | Chỉ phim B trở lại; phim A và phim C không còn trong dải |
| AC-021-16 | 10 | Bỏ một phim, chặn hệ thống rồi bấm Hoàn tác | Thấy câu báo chưa đưa lại được; mở trang phim thì vẫn xem tiếp được từ chỗ dừng |
| AC-021-17 | 09 | Bằng tài khoản chưa có gói, xem thử dở một phim cần gói, về trang chủ rồi bấm thẻ | Thấy Màn quyền xem ngay trên hình, phim chưa chạy; đóng lại thì thẻ vẫn còn trong dải |
| AC-021-18 | 10 | Mở nút ba chấm ở thẻ một phim bộ, rồi ở thẻ một phim ngắn nhiều tập | Phim bộ có Thông tin phim và Bỏ khỏi Xem tiếp; phim ngắn chỉ có Bỏ khỏi Xem tiếp |

## F-022 Dải nội dung đề xuất

Trang chủ gợi ý thứ đáng xem theo từng dải, hợp với người đang xem. Tính năng này giữ định nghĩa thẻ nội dung cho cả app.

### Luồng chính

Bắt đầu khi người xem mở Trang chủ, mục Đề xuất.

1. App hiện banner và các dải đầu. Cuộn tới đâu thì tải tới đó.
2. Người xem vuốt ngang trong dải, hoặc bấm Xem tất cả để mở lưới đầy đủ.
3. Bấm một thẻ thì mở trang của nội dung. Quay lại thì đúng chỗ cũ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở Trang chủ"] --> M{"Tải được không?"}
  M -->|"Mất mạng, có dữ liệu lần trước"| E3["ER-022-03, hiện nội dung của lần trước"]
  M -->|"Mất mạng, chưa có dữ liệu"| E4["ER-022-04"]
  E3 & E4 -->|"Có mạng lại, TB-022-01"| A
  E3 & E4 -->|"Mở Tải xuống (NFR-10)"| O["F-043"]
  M -->|"Hệ thống lỗi cả trang"| E2["ER-022-02"] -->|"Thử lại"| A
  M -->|"Không có dải nào"| T2["TB-022-02"] -->|"Tải lại"| A
  M -->|"Có nội dung"| N{"Ai đang xem?"}
  N -->|"Khách"| K["Sự kiện và dải chung"]
  N -->|"Hồ sơ mới"| P["Như khách, thêm Có thể bạn sẽ thích"]
  N -->|"Hồ sơ đang xem dở"| Q["Đủ các dải, Xem tiếp ngay dưới banner"]
  N -->|"Hồ sơ trẻ em"| R["Chỉ nội dung theo F-016"]
  K & P & Q & R --> D{"Từng dải ra sao?"}
  D -->|"Không có nội dung"| X["Ẩn cả tên dải"]
  D -->|"Tải hỏng"| E1["ER-022-01, dải khác vẫn dùng được"] -->|"Thử lại"| D
  D -->|"Có nội dung"| C["Hiện thẻ; poster hỏng thì ER-022-06"]
  C -->|"Xem tất cả"| L["Lưới đầy đủ, tải dần"]
  C & L -->|"Chạm thẻ"| G{"Nội dung còn không?"}
  G -->|"Còn"| Z["Trang của nội dung"] -->|"Quay lại đúng vị trí"| C
  G -->|"Đã gỡ"| E5["ER-022-05, bỏ thẻ"] --> C
```

### Yêu cầu

**Thẻ nội dung, dùng chung cho mọi dải, lưới và kết quả tìm**

| Mã | Yêu cầu |
|---|---|
| FR-022-01 | Thẻ luôn có poster, tên, và nhãn độ tuổi nếu nội dung có nhãn. Ở cỡ chữ thường, tên tối đa hai dòng. Ở các cỡ chữ của phần Trợ năng, tên xuống dòng cho đủ chữ và thẻ cao thêm, theo NFR-12. Nhãn quyền xem hiện theo F-072. Riêng thẻ kênh theo F-030, thẻ sự kiện theo F-024. |
| FR-022-02 | Thẻ có thêm tối đa hai nhãn phụ trong số các nhãn ở F-081 và F-082. Có nhiều hơn hai thì chọn theo F-081. Nội dung đang xem dở thì có thanh phần đã xem ở đáy poster. Khách cũng thấy thanh này, theo vị trí lưu trên máy (FR-044-06), nhưng không có dải Xem tiếp. |
| FR-022-03 | Chạm đâu trên thẻ cũng mở trang của nội dung: phim F-038, kênh F-031, sự kiện F-056, phim ngắn nhiều tập F-060, video ngắn F-059. Chạm hai lần nhanh chỉ mở một trang. Riêng dải Xem tiếp thì phát luôn (F-021). |

**Các dải trên trang chủ**

| Mã | Yêu cầu |
|---|---|
| FR-022-04 | Thứ tự từ trên xuống: banner (F-019), Xem tiếp (F-021), Danh sách của tôi, Sự kiện trực tiếp (F-024), rồi Thịnh hành, Top 10 (F-023), MyTV đề xuất, Vì bạn đã xem, Có thể bạn sẽ thích và các dải biên tập. Từ Thịnh hành trở xuống, hệ thống đổi thứ tự được. |
| FR-022-05 | Danh sách của tôi đứng ngay sau Xem tiếp, gồm các nội dung hồ sơ đã lưu, mới lưu đứng trước. Danh sách trống hoặc người xem là khách thì ẩn dải. Xem tất cả mở F-042. |
| FR-022-06 | Dải chung giống nhau với khách và mọi hồ sơ thường. Thịnh hành xếp theo lượt xem, nhiều nhất đứng trước. MyTV đề xuất và các dải biên tập do MyTV đặt tên, chọn nội dung, thứ tự và thời gian hiện; hết thời gian thì ẩn. |
| FR-022-07 | Vì bạn đã xem ghi kèm tên phim ở tên dải, hiện khi hồ sơ đã xem xong ít nhất một phim hoặc một tập (F-044). Có tối đa hai dải, theo hai phim xem xong gần nhất. Nội dung giống nhất đứng trước, không gồm nội dung đã xem xong. |
| FR-022-08 | Có thể bạn sẽ thích dựa trên lịch sử xem, lượt thích và không thích (F-041), các thể loại đã chọn khi tạo hồ sơ (F-013). Nội dung hợp nhất đứng trước. Hệ thống chưa có gợi ý cho hồ sơ thì ẩn. |
| FR-022-09 | Mỗi dải có tối đa 20 thẻ, không lặp nội dung trong cùng dải, có Xem tất cả mở lưới đầy đủ cùng thứ tự. Dải không có nội dung thì ẩn cả tên dải, không để khoảng trống. |
| FR-022-10 | Cuộn gần tới dải nào thì app tải dải đó, có khung chờ đúng bố cục và trang không bị nhảy khi tải xong. Kéo xuống ở đầu trang thì tải lại cả trang. |

**Trang chủ theo từng người xem**

| Mã | Yêu cầu |
|---|---|
| FR-022-11 | Khách thấy banner, Sự kiện trực tiếp và các dải chung. Không có Xem tiếp, Danh sách của tôi, Vì bạn đã xem, Có thể bạn sẽ thích. |
| FR-022-12 | Hồ sơ mới thấy như khách, thêm Có thể bạn sẽ thích theo các thể loại đã chọn. Có nội dung đang xem dở thì dải Xem tiếp hiện ngay dưới banner. Xem xong phim đầu tiên thì có thêm Vì bạn đã xem. |
| FR-022-13 | Hồ sơ trẻ em chỉ thấy nội dung mà F-016 cho phép. Vẫn có Xem tiếp và Danh sách của tôi của chính hồ sơ đó. Không có Sự kiện trực tiếp và Top 10. |
| FR-022-14 | Mất mạng thì app hiện trang chủ của lần tải gần nhất, đúng hồ sơ đang dùng, kèm câu báo và lối mở Tải xuống (NFR-10). Có mạng lại thì tự tải lại, giữ vị trí cuộn. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-022-01 | Có mạng trở lại sau khi mất mạng | Thông báo ngắn | Đã có mạng lại. | Không có |
| TB-022-02 | Trang chủ không có nội dung nào để hiện | Màn trống | Chưa có nội dung phù hợp. Tải lại trang sau ít phút. | Tải lại |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-022-01 | Một dải không tải được | Chưa tải được mục này. | Thử lại riêng dải đó; các dải khác vẫn dùng được |
| ER-022-02 | Cả trang không tải được | Chưa tải được trang chủ. | Thử lại, chuyển tab khác, mở Tải xuống (F-043) nếu đã đăng nhập |
| ER-022-03 | Mất mạng, có dữ liệu lần trước | Không có kết nối mạng. Đang hiện nội dung của lần trước. | Cuộn xem danh sách, mở Tải xuống (NFR-10) |
| ER-022-04 | Mất mạng, chưa có dữ liệu | Không có kết nối mạng. | Thử lại, mở Tải xuống (NFR-10) |
| ER-022-05 | Bấm vào nội dung vừa bị gỡ | Nội dung này không còn trên MyTV. | Xem nội dung khác; app bỏ thẻ đó khỏi dải |
| ER-022-06 | Poster không tải được | Nền trơn và tên nội dung, các nhãn vẫn hiện | Bấm vào thẻ như thường |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang chủ | Đang tải, khách, hồ sơ mới, hồ sơ đang xem dở, hồ sơ trẻ em, mất mạng có dữ liệu, mất mạng chưa có dữ liệu, lỗi cả trang, trống |
| Thẻ nội dung | Miễn phí, cần gói, có hai nhãn, đang xem dở, tên dài hai dòng, poster không tải được, đang tải; tên dài ở cỡ chữ lớn nhất của phần Trợ năng |
| Dải | Đang tải, ít thẻ, đủ 20 thẻ, không tải được |
| Lưới Xem tất cả | Đang tải, có nội dung, đang tải thêm, tải thêm bị lỗi |

Trên iPad, dải hiện nhiều thẻ hơn và lưới có nhiều cột hơn theo bề rộng cửa sổ, cỡ thẻ không phóng to theo màn hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-022-01 | 01, 02 | Bằng tài khoản chưa có gói, tìm trên trang chủ một phim miễn phí, một phim cần gói, một phim có ba nhãn phụ và một phim đang xem dở | Thẻ nào cũng có tên, nhãn quyền xem, nhãn độ tuổi; phim có ba nhãn phụ chỉ hiện hai nhãn, đúng thứ tự của F-081; phim xem dở có thanh phần đã xem |
| AC-022-02 | 01 | So cùng một phim ở dải, ở lưới Xem tất cả, ở kết quả tìm và ở bộ lọc | Thẻ giống nhau về tên và nhãn |
| AC-022-03 | 03 | Chạm vào poster, vào tên, rồi chạm hai lần thật nhanh | Lần nào cũng mở đúng một trang phim; bấm quay lại một lần là về trang chủ |
| AC-022-04 | 04, 12 | Đăng nhập hồ sơ đang xem dở và đã lưu phim, cuộn từ trên xuống | Dưới banner là Xem tiếp, rồi Danh sách của tôi, rồi Sự kiện trực tiếp |
| AC-022-05 | 05 | Lưu một phim khi danh sách đang trống, về trang chủ; bỏ lưu | Dải Danh sách của tôi hiện ra với phim đó; bỏ lưu thì dải mất |
| AC-022-06 | 06 | So dải Thịnh hành và một dải biên tập giữa khách và hai hồ sơ; đặt dải biên tập hết hạn trên hệ thống rồi tải lại | Ba nơi giống nhau; dải hết hạn không còn |
| AC-022-07 | 07 | Xem xong một phim, tải lại trang chủ | Có dải Vì bạn đã xem ghi tên phim đó, trong dải không có chính phim đó |
| AC-022-08 | 08, 12 | Tạo hồ sơ chọn ba thể loại, mở trang chủ | Có Có thể bạn sẽ thích với phim thuộc ba thể loại; không có Xem tiếp và Vì bạn đã xem |
| AC-022-09 | 09 | Vuốt hết một dải, bấm Xem tất cả, cuộn tới cuối | Không quá 20 thẻ, không phim nào lặp trong dải; lưới tải thêm khi cuộn |
| AC-022-10 | 10 | Giảm tốc độ mạng, cuộn nhanh xuống cuối trang; kéo xuống ở đầu trang | Có khung chờ, trang không nhảy; trang tải lại |
| AC-022-11 | 11 | Mở trang chủ khi là khách | Có Sự kiện trực tiếp, Thịnh hành, Top 10; không có bốn dải riêng |
| AC-022-12 | 13 | Đổi sang hồ sơ trẻ em đang xem dở một phim hoạt hình | Có Xem tiếp với phim đó; mọi thẻ đều là nội dung cho trẻ em; không có Top 10 và Sự kiện trực tiếp |
| AC-022-13 | 14 | Mở trang chủ, tắt mạng, tắt hẳn app rồi mở lại; sau đó bật mạng | Thấy trang chủ lần trước và câu báo; có mạng thì tự tải lại |
| AC-022-14 | 14 | Cài app mới, tắt mạng, mở app | Có câu báo và nút Thử lại, app không văng |
| AC-022-15 | 10 | Làm hỏng riêng một dải trên hệ thống | Chỉ dải đó báo lỗi và có Thử lại, các dải khác dùng bình thường |
| AC-022-16 | 01 | Đặt cỡ chữ lớn nhất trong phần Trợ năng của iOS, mở trang chủ và một lưới Xem tất cả | Tên phim hiện đủ, không có dấu ba chấm; thẻ cao thêm, chữ không đè lên poster |
| AC-022-17 | 02 | Là khách, xem 10 phút một phim miễn phí, về trang chủ, tắt hẳn app rồi mở lại | Thẻ phim đó có thanh phần đã xem ở mọi dải và lưới; không có dải Xem tiếp |

## F-023 Top 10

Người xem biết phim nào đang được xem nhiều nhất và đứng hạng mấy.

### Luồng chính

Bắt đầu khi trang chủ tải tới dải Top 10.

1. App hiện mười phim, mỗi phim có số thứ hạng to cạnh poster.
2. Người xem bấm một phim để mở trang chi tiết.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trang chủ tải tới Top 10"] --> B{"Ai đang xem?"}
  B -->|"Hồ sơ trẻ em"| X["Không có dải này"]
  B -->|"Khách, hồ sơ thường"| C{"Hệ thống trả về?"}
  C -->|"Tải hỏng"| E1["ER-023-01"] -->|"Thử lại"| C
  C -->|"Dưới ba phim"| X2["Ẩn dải"]
  C -->|"Từ ba tới mười phim"| D["Hiện theo thứ hạng, ghi ngày cập nhật"]
  D -->|"Xem tất cả"| L["Lưới có số thứ hạng"]
  D & L -->|"Chạm một phim"| G{"Phim còn không?"}
  G -->|"Còn"| P["Trang chi tiết (F-038)"] -->|"Quay lại"| D
  G -->|"Đã gỡ"| E2["ER-023-02"] --> C
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-023-01 | Có hai dải: Top 10 Phim bộ và Top 10 Phim lẻ. Mỗi dải có mười phim, từ hạng 1 tới hạng 10. |
| FR-023-02 | Số thứ hạng to, nằm cạnh poster, không che tên và các nhãn, đọc được trên nền sáng và nền tối, kể cả khi bật chữ lớn và tên xuống nhiều dòng. Phần còn lại của thẻ theo F-022. |
| FR-023-03 | Thứ hạng và thời điểm cập nhật lấy từ hệ thống. Cạnh tên dải ghi ngày cập nhật, ví dụ Cập nhật 28/12. |
| FR-023-04 | Hệ thống trả về ít hơn mười phim thì hiện đúng số phim đó, thứ hạng liền nhau. Dưới ba phim thì ẩn dải. |
| FR-023-05 | Khách và mọi hồ sơ thường thấy cùng một bảng. Hồ sơ trẻ em không có dải này. |
| FR-023-06 | VoiceOver đọc thứ hạng trước tên phim, ví dụ "Hạng 1", rồi tới phần còn lại của thẻ. |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-023-01 | Không tải được dải | Chưa tải được mục này. | Thử lại riêng dải này |
| ER-023-02 | Bấm vào phim vừa bị gỡ | Nội dung này không còn trên MyTV. | Xem phim khác; dải tải lại thứ hạng mới |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Dải Top 10 | Đang tải, đủ mười phim, ít hơn mười phim, không tải được |
| Thẻ Top 10 | Hạng một chữ số, hạng 10, phim cần gói, có hai nhãn phụ |
| Lưới Xem tất cả | Có số thứ hạng; iPhone, iPad |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-023-01 | 01, 02 | Mở hai dải, vuốt từ đầu tới cuối, ở cả chế độ sáng và tối | Mỗi dải có hạng 1 tới 10, không thiếu số; số không che tên và nhãn |
| AC-023-02 | 01 | Kiểm từng phim trong hai dải | Dải Phim bộ chỉ có phim bộ, dải Phim lẻ chỉ có phim lẻ |
| AC-023-03 | 03 | Đổi bảng trên hệ thống, tải lại trang chủ | Thứ hạng và ngày cập nhật đổi theo |
| AC-023-04 | 04 | Cho hệ thống trả về bảy phim, rồi hai phim | Lần đầu hiện hạng 1 tới 7; lần sau không thấy dải |
| AC-023-05 | 05 | So bảng của khách và của một hồ sơ; đổi sang hồ sơ trẻ em | Hai bảng giống nhau; hồ sơ trẻ em không có dải |
| AC-023-06 | 06 | Bật VoiceOver, chạm vào phim hạng 3 | Nghe "Hạng 3" rồi tới tên phim |
| AC-023-07 | 01 | Vuốt tới hạng 8, mở phim rồi quay lại | Dải vẫn ở hạng 8 |
| AC-023-08 | 02 | Đặt cỡ chữ lớn nhất trong phần Trợ năng của iOS, mở hai dải | Tên hiện đủ; số thứ hạng không che tên và các nhãn |

## F-024 Sự kiện trực tiếp trên trang chủ

Người xem thấy ngay trận đấu, chương trình đang trực tiếp và sắp diễn ra, không phải dò kênh.

### Luồng chính

Bắt đầu khi có ít nhất một sự kiện đang hoặc sắp diễn ra.

1. App hiện dải Sự kiện trực tiếp. Sự kiện đang diễn ra đứng trước, sắp diễn ra đứng sau.
2. Bấm thẻ thì mở trang sự kiện (F-056).
3. Với sự kiện sắp diễn ra, bấm Nhắc tôi để đặt nhắc (F-037).
4. Tới giờ thì thẻ tự chuyển sang đang diễn ra.

### Sơ đồ luồng

```mermaid
stateDiagram-v2
  state "Đang tải" as Tai
  state "Ẩn dải" as An
  state "ER-024-01, có Thử lại" as Loi
  state "Sắp diễn ra: giờ bắt đầu, nút Nhắc tôi" as Sap
  state "Đang diễn ra: nhãn Trực tiếp, đứng đầu dải" as Dang
  state "ER-024-03: giữ giờ bắt đầu, chưa gắn Trực tiếp" as Cho
  state "Thẻ rời dải" as Roi
  state "Trang sự kiện (F-056)" as Trang
  state "Đặt nhắc (F-037), khách cũng dùng được" as Nhac
  [*] --> Tai
  Tai --> An: không có sự kiện, hoặc hồ sơ trẻ em
  Tai --> Loi: tải hỏng
  Loi --> Tai: Thử lại
  Tai --> Sap: chưa tới giờ
  Tai --> Dang: đã bắt đầu
  Sap --> Nhac: bấm Nhắc tôi
  Nhac --> Sap: xong hoặc đóng
  Sap --> Dang: tới giờ, tự đổi
  Sap --> Cho: tới giờ, mất kết nối
  Cho --> Dang: kết nối lại
  Sap --> Roi: hoãn hoặc bị huỷ
  Roi --> Sap: hoãn, đã có giờ mới
  Dang --> Roi: kết thúc
  Roi --> An: không còn sự kiện nào
  Sap --> Trang: bấm thẻ
  Dang --> Trang: bấm thẻ
  Trang --> Roi: đã gỡ, ER-024-02
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-024-01 | Dải hiện khi có sự kiện đang diễn ra hoặc bắt đầu trong 7 ngày tới. Không có sự kiện nào thì ẩn cả tên dải. |
| FR-024-02 | Sự kiện đang diễn ra đứng trước, bắt đầu gần đây nhất đứng đầu. Tiếp theo là sự kiện sắp diễn ra, giờ gần nhất đứng trước. |
| FR-024-03 | Thẻ có ảnh, tên, giải hoặc loại chương trình, nhãn quyền xem (F-072). Đang diễn ra thì có nhãn Trực tiếp. Sắp diễn ra thì có giờ bắt đầu: "20:30 hôm nay", "20:30 ngày mai", hoặc "20:30 ngày 02/01". |
| FR-024-04 | Bấm thẻ thì mở trang sự kiện (F-056), dù đang hay sắp diễn ra. Thẻ không ghi tên kênh phát như một lối vào. |
| FR-024-05 | Sự kiện sắp diễn ra có nút Nhắc tôi theo F-037. Đã đặt thì nút cho thấy đã đặt, bấm lần nữa để bỏ. |
| FR-024-06 | Khi dải đang hiện, thẻ tự đổi trạng thái trong vòng 60 giây sau khi sự kiện bắt đầu, kết thúc, hoãn hoặc huỷ, không phải tải lại trang. Đang vuốt dải thì chờ thả tay mới đổi thứ tự. |
| FR-024-07 | Sự kiện kết thúc, hoãn hoặc bị huỷ thì rời dải. Sự kiện hoãn có giờ mới thì trở lại dải theo giờ mới. Người đã đặt nhắc được báo theo F-056. |
| FR-024-08 | Khách và mọi hồ sơ thường thấy cùng các sự kiện. Hồ sơ trẻ em không có dải này. |

### Thông báo trong app

Không có thông báo riêng. Đặt nhắc và xin quyền thông báo theo F-037.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-024-01 | Không tải được dải | Chưa tải được mục này. | Thử lại riêng dải này |
| ER-024-02 | Bấm vào sự kiện vừa bị gỡ | Sự kiện này không còn trên MyTV. | Xem sự kiện khác; thẻ rời dải |
| ER-024-03 | Tới giờ nhưng app không hỏi được hệ thống | Thẻ giữ giờ bắt đầu, không tự gắn nhãn Trực tiếp | Bấm thẻ để mở trang sự kiện, kéo xuống để tải lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Dải Sự kiện trực tiếp | Đang tải, chỉ có đang diễn ra, chỉ có sắp diễn ra, có cả hai, không tải được |
| Thẻ sự kiện | Trực tiếp, sắp diễn ra chưa nhắc, đã đặt nhắc, cần gói |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-024-01 | 01 | Để hệ thống không có sự kiện nào trong 7 ngày tới, tải lại trang chủ | Không thấy dải và tên dải |
| AC-024-02 | 02, 03 | Có hai sự kiện đang diễn ra và ba sự kiện sắp diễn ra | Hai thẻ Trực tiếp đứng đầu; ba thẻ sau có giờ, xếp từ gần tới xa |
| AC-024-03 | 04 | Bấm một thẻ Trực tiếp, quay lại, bấm một thẻ sắp diễn ra | Cả hai mở đúng trang sự kiện; quay lại thì dải ở đúng chỗ |
| AC-024-04 | 05 | Bấm Nhắc tôi, rồi bấm lần nữa | Nút cho thấy đã đặt; bấm lần nữa thì bỏ nhắc |
| AC-024-05 | 06 | Mở trang chủ lúc 20:28 với sự kiện bắt đầu 20:30 và chờ | Trước 20:31 thẻ có nhãn Trực tiếp và lên đầu dải, không phải tải lại |
| AC-024-06 | 07 | Đổi một sự kiện sang hoãn, một sự kiện sang huỷ trên hệ thống; sau đó đặt giờ mới cho sự kiện hoãn | Cả hai thẻ rời dải; sự kiện hoãn trở lại dải với giờ mới |
| AC-024-07 | 08 | So dải của khách và của một hồ sơ; đổi sang hồ sơ trẻ em | Hai dải giống nhau; hồ sơ trẻ em không có dải |
| AC-024-08 | 06 | Tắt mạng trước giờ bắt đầu 1 phút, chờ qua giờ; bật mạng | Thẻ vẫn ghi giờ, chưa có nhãn Trực tiếp; có mạng thì đổi |

## F-025 Tìm kiếm

Người xem gõ vài chữ, kể cả không dấu, là tìm được phim, kênh, thể thao, Shorts hoặc diễn viên.

### Luồng chính

Bắt đầu khi bấm biểu tượng tìm kiếm ở đầu trang.

1. App mở màn Tìm kiếm, bàn phím mở sẵn. Bên dưới là lịch sử tìm và từ khoá hot.
2. Người xem gõ. Từ 2 ký tự thì có gợi ý.
3. Chạm một gợi ý hoặc bấm Tìm. App hiện kết quả theo nhóm.
4. Bấm một kết quả để mở. Quay lại thì từ khoá và kết quả còn nguyên.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm tìm kiếm"] --> B["Lịch sử tìm và từ khoá hot"]
  B -->|"Xoá hết lịch sử"| T1["TB-025-01"] --> B
  B -->|"Xoá từ khoá không được"| E6["ER-025-06"] --> B
  B -->|"Bấm micro"| V["Tìm bằng giọng nói (F-026)"] --> S
  B -->|"Chạm lịch sử, từ khoá hot"| S{"Kết quả?"}
  B -->|"Gõ"| C{"Đủ 2 ký tự?"}
  C -->|"Chưa, mà bấm Tìm"| T2["TB-025-02"] --> B
  C -->|"Đủ, ngừng gõ 0,3 giây"| G["Gợi ý; tải hỏng thì ER-025-04"]
  G -->|"Chạm gợi ý, bấm Tìm"| S
  S -->|"Mất mạng"| E1["ER-025-01"] -->|"Thử lại"| S
  S -->|"Hệ thống lỗi"| E2["ER-025-02"] -->|"Thử lại"| S
  S -->|"Không ra"| T3["TB-025-03; hồ sơ trẻ em TB-025-04"]
  T3 -->|"Sửa từ khoá"| B
  T3 -->|"Chạm nội dung gợi ý"| M
  S -->|"Có"| K["Kết quả theo nhóm; nhóm hỏng thì ER-025-03"]
  K -->|"Xem tất cả"| L["Lưới của một nhóm"] --> M
  K -->|"Diễn viên"| D["Phim của người đó (F-109)"]
  K -->|"Chạm kết quả"| M{"Nội dung còn không?"}
  M -->|"Đã gỡ"| E5["ER-025-05"] --> K
  M -->|"Còn"| P["Mở nội dung; quyền xem F-072, khách F-011"]
  P -->|"Quay lại"| K
  B & K -->|"Đóng"| Z["Về đúng chỗ trước khi tìm"]
```

### Yêu cầu

**Trước khi gõ**

| Mã | Yêu cầu |
|---|---|
| FR-025-01 | Mở màn thì con trỏ nằm sẵn trong ô và bàn phím mở. Bên dưới có Lịch sử tìm và Từ khoá hot. Từ khoá hot lấy từ hệ thống, tối đa 10. Phần nào trống thì ẩn. |
| FR-025-02 | Lịch sử tìm giữ 10 từ khoá gần nhất theo hồ sơ, mới nhất đứng trước, không trùng. Chạm để tìm lại, xoá được từng từ hoặc xoá hết. |
| FR-025-03 | Từ khoá chỉ vào lịch sử khi người xem bấm Tìm, chạm gợi ý hoặc từ khoá hot, hoặc tìm bằng giọng nói. Chữ đang gõ dở không được ghi. |
| FR-025-04 | Khách tìm được như người đã đăng nhập. Lịch sử của khách lưu trên máy và không chuyển vào hồ sơ khi đăng nhập. |

**Gợi ý**

| Mã | Yêu cầu |
|---|---|
| FR-025-05 | Gõ từ 2 ký tự và ngừng 0,3 giây thì hiện tối đa 10 gợi ý. Phần trùng với chữ đã gõ được in đậm. Gõ tiếp thì chỉ hiện gợi ý của chữ mới nhất. |
| FR-025-06 | Gợi ý và kết quả không phân biệt dấu, chữ hoa thường và khoảng trắng thừa. |
| FR-025-07 | Có chữ trong ô thì có nút xoá. Bấm nút thì ô trống và màn trở lại lịch sử tìm, từ khoá hot. |

**Kết quả**

| Mã | Yêu cầu |
|---|---|
| FR-025-08 | Kết quả chia nhóm: Phim, Kênh, Thể thao, Shorts, Diễn viên. Nhóm có kết quả trùng đúng tên đứng đầu, các nhóm còn lại theo thứ tự trên. Nhóm không có kết quả thì ẩn. |
| FR-025-09 | Mỗi nhóm ghi số kết quả, hiện tối đa 10 kết quả và Xem tất cả để mở đủ. Thẻ và nơi mở tới theo F-022. Chạm diễn viên thì hiện các phim của người đó (F-109). |
| FR-025-10 | Không có kết quả thì app nhắc lại từ khoá vừa tìm, rồi gợi ý nội dung Thịnh hành và từ khoá hot. Từ khoá vẫn nằm trong ô để sửa. |
| FR-025-11 | Quay lại từ một nội dung thì còn nguyên từ khoá, kết quả và vị trí cuộn. Đóng màn Tìm kiếm thì về đúng chỗ trước đó; lần sau mở thì ô trống. |
| FR-025-12 | Hồ sơ trẻ em: gợi ý, từ khoá hot và kết quả chỉ có nội dung mà F-016 cho phép. Kết quả không có nhóm Shorts và nhóm Thể thao. |

**Chữ trong ô**

| Mã | Yêu cầu |
|---|---|
| FR-025-13 | Dấu cách ở đầu và cuối không tính là ký tự. Ô chỉ có dấu cách thì coi như chưa đủ chữ: không có gợi ý, bấm Tìm thì hiện TB-025-02. Ô nhận tối đa 100 ký tự, gõ hoặc dán dài hơn thì chỉ giữ 100 ký tự đầu. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-025-01 | Bấm Xoá hết ở lịch sử tìm | Hộp hỏi | Xoá toàn bộ lịch sử tìm? | Xoá, Huỷ |
| TB-025-02 | Bấm Tìm khi mới có một ký tự | Chữ dưới ô | Nhập ít nhất 2 ký tự để tìm. | Không có |
| TB-025-03 | Không có kết quả | Màn trống | Không tìm thấy "[từ khoá]". Kiểm tra lại chính tả, thử từ ngắn hơn, hoặc xem các nội dung dưới đây. | Không có |
| TB-025-04 | Không có kết quả, đang ở hồ sơ trẻ em | Màn trống | Không tìm thấy "[từ khoá]" trong nội dung dành cho trẻ em. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-025-01 | Mất mạng khi tìm | Không có kết nối mạng. | Thử lại; từ khoá còn nguyên |
| ER-025-02 | Hệ thống lỗi hoặc không trả lời | Chưa tìm được lúc này. | Thử lại; từ khoá còn nguyên |
| ER-025-03 | Một nhóm kết quả không tải được | Chưa tải được nhóm này. | Thử lại riêng nhóm đó, xem các nhóm khác |
| ER-025-04 | Gợi ý không tải được | Không hiện gợi ý, không báo lỗi | Gõ tiếp và bấm Tìm như thường |
| ER-025-05 | Bấm vào kết quả vừa bị gỡ | Nội dung này không còn trên MyTV. | Về kết quả, chọn nội dung khác |
| ER-025-06 | Không xoá được từ khoá khỏi lịch sử tìm | Chưa xoá được lịch sử tìm. | Xoá lại; từ khoá trở lại chỗ cũ |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Tìm kiếm, trước khi gõ | Có lịch sử và từ khoá hot, chưa có lịch sử, đang xoá lịch sử |
| Tìm kiếm, đang gõ | Một ký tự, đang tải gợi ý, có gợi ý, không có gợi ý |
| Kết quả | Đang tải, đủ các nhóm, chỉ có một nhóm, một nhóm bị lỗi, không có kết quả, mất mạng, lỗi hệ thống |
| Lưới Xem tất cả của một nhóm | Có nội dung, đang tải thêm |

Trên iPad, kết quả dùng nhiều cột. Có bàn phím rời thì Return là Tìm, mũi tên chọn gợi ý.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-025-01 | 01 | Cài app mới, mở Tìm kiếm | Bàn phím mở sẵn, có từ khoá hot, không có phần Lịch sử tìm |
| AC-025-02 | 02 | Tìm 11 từ khác nhau, tìm lại từ thứ năm, xoá một từ, rồi xoá hết | Có 10 từ, từ thứ năm lên đầu và không lặp; từ bị xoá mất; xoá hết thì có hộp hỏi rồi phần này ẩn |
| AC-025-03 | 02 | Tìm một từ ở hồ sơ này, đổi sang hồ sơ khác | Không thấy từ đó trong lịch sử |
| AC-025-04 | 03 | Gõ "ph" rồi đóng; mở lại, gõ "phim hài" và bấm Tìm | Lịch sử chỉ có "phim hài" |
| AC-025-05 | 04 | Là khách, tìm ba từ, tắt hẳn app rồi mở lại; sau đó đăng nhập | Là khách thì thấy đủ ba từ; vào hồ sơ thì không thấy |
| AC-025-06 | 05 | Gõ một ký tự, rồi gõ thêm; gõ nhanh cả từ khi mạng chậm | Một ký tự chưa có gợi ý; từ hai ký tự thì có; gợi ý cuối cùng khớp với chữ trong ô |
| AC-025-07 | 06 | Tìm một phim có dấu bằng chữ không dấu, bằng chữ hoa, bằng hai dấu cách giữa các từ | Ba lần đều ra phim đó |
| AC-025-08 | 07 | Đang xem kết quả, bấm nút xoá trong ô | Ô trống, thấy lại lịch sử tìm và từ khoá hot |
| AC-025-09 | 08, 09 | Tìm đúng tên một kênh, rồi tìm một từ có ở phim, Shorts và diễn viên | Lần đầu nhóm Kênh đứng đầu; lần sau các nhóm đúng thứ tự, có số kết quả, không có nhóm trống |
| AC-025-10 | 09 | Bấm Xem tất cả ở nhóm Phim, rồi chạm một diễn viên ở nhóm Diễn viên | Thấy đủ phim của nhóm; thấy các phim của người đó |
| AC-025-11 | 10 | Tìm một chuỗi vô nghĩa | Thấy câu báo có đúng chuỗi đó, bên dưới có nội dung bấm vào được; chuỗi vẫn sửa được trong ô |
| AC-025-12 | 11 | Tìm, cuộn xuống giữa kết quả, mở một phim, quay lại; rồi đóng màn | Còn từ khoá, kết quả, vị trí cuộn; đóng thì về đúng tab, đúng vị trí trước khi tìm |
| AC-025-13 | 12 | Ở hồ sơ trẻ em, tìm tên một phim T18 | Không có gợi ý và kết quả phim đó, thấy câu báo dành cho hồ sơ trẻ em |
| AC-025-14 | 10 | Tắt mạng rồi bấm Tìm; bật mạng, bấm Thử lại | Thấy câu mất mạng, không phải câu không tìm thấy; sau đó ra kết quả, không phải gõ lại |
| AC-025-15 | 13 | Gõ ba dấu cách rồi bấm Tìm; dán một đoạn 150 ký tự | Không có gợi ý và kết quả, thấy câu nhắc nhập ít nhất 2 ký tự; ô chỉ giữ 100 ký tự đầu |
| AC-025-16 | 02 | Tắt mạng, xoá một từ trong lịch sử tìm; bật mạng rồi xoá lại | Lần đầu thấy câu báo, từ đó trở lại chỗ cũ; lần sau từ đó mất |
| AC-025-17 | 12 | Ở hồ sơ trẻ em, tìm một từ có trong tên phim cho trẻ em, tên một video Shorts và tên một trận đấu | Có nhóm Phim; không có nhóm Shorts và nhóm Thể thao |

## F-026 Tìm bằng giọng nói

Người xem nói tên phim, kênh hoặc diễn viên thay vì gõ chữ.

### Luồng chính

Bắt đầu khi bấm nút micro trong ô tìm kiếm.

1. Lần đầu, app nói rõ vì sao cần micro, rồi iOS hỏi quyền.
2. App nghe và hiện chữ đang nghe được.
3. Người xem ngừng nói 2 giây. App đưa chữ vào ô tìm kiếm và tìm (F-025).

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm micro"] --> B{"Đã có quyền micro và nhận giọng nói?"}
  B -->|"Chưa hỏi"| C["TB-026-01"] --> D["iOS hỏi: TB-026-02, TB-026-03"]
  D -->|"Cho phép cả hai"| M
  D -->|"Từ chối một trong hai"| G["Về ô tìm kiếm, gõ chữ (F-025)"]
  B -->|"Đã từ chối"| E1["ER-026-01"]
  E1 -->|"Mở Cài đặt, bật quyền"| A
  E1 -->|"Đóng"| G
  B -->|"Có"| M{"Bắt đầu nghe được không?"}
  M -->|"Mất mạng"| E3["ER-026-03"]
  M -->|"Đang có cuộc gọi"| E4["ER-026-04"]
  M -->|"Dịch vụ lỗi"| E5["ER-026-05"]
  M -->|"Được"| N["Đang nghe, TB-026-04; tiếng đang phát dừng lại"]
  N -->|"Có chữ, ngừng nói 2 giây, đủ 15 giây hoặc bấm Xong"| K["Tìm với chữ nghe được (F-025)"]
  N -->|"5 giây không nghe ra chữ, hoặc bấm Xong khi chưa có chữ"| E2["ER-026-02"]
  N -->|"Mất mạng giữa chừng"| E3
  N -->|"Huỷ, cuộc gọi tới, rời app"| H["Dừng nghe, không tìm, giữ chữ đã nghe"] --> G
  E2 & E3 & E5 -->|"Thử lại"| M
  E2 & E3 & E4 & E5 -->|"Đóng"| G
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-026-01 | Nút micro nằm trong ô tìm kiếm khi ô trống; ô có chữ thì chỗ đó là nút xoá. Máy không nhận được giọng nói tiếng Việt thì không có nút này. |
| FR-026-02 | App chỉ xin quyền micro và quyền nhận giọng nói lúc người xem bấm micro lần đầu, sau khi đã giải thích. Đủ hai quyền thì nghe ngay, không phải bấm lại. |
| FR-026-03 | Từ chối một trong hai quyền thì tìm bằng cách gõ vẫn dùng bình thường. Lần sau bấm micro, app chỉ đường tới Cài đặt của iOS. |
| FR-026-04 | App nghe tiếng Việt. Trong lúc nghe có hình động theo tiếng nói, chữ nghe được hiện dần, có nút Xong và Huỷ. Bật Giảm chuyển động thì thay hình động bằng biểu tượng đứng yên. |
| FR-026-05 | Đã nghe được chữ mà im lặng 2 giây thì app dừng nghe và tìm ngay. Bấm Xong thì tìm ngay, không chờ. Mỗi lần nghe tối đa 15 giây. |
| FR-026-06 | Tìm xong thì chữ nghe được nằm trong ô, sửa và tìm lại được. Từ khoá, kết quả, khách và hồ sơ trẻ em theo F-025. |
| FR-026-07 | Đang phát video hoặc nhạc thì app dừng tiếng khi nghe. Nghe xong hoặc huỷ thì phát tiếp. |
| FR-026-08 | Huỷ, có cuộc gọi, khoá máy hoặc rời app thì dừng nghe và không tìm. Chữ đã nghe được vẫn nằm trong ô. |
| FR-026-09 | App không lưu đoạn ghi âm. Chỉ chữ đã tìm được giữ trong lịch sử tìm. |
| FR-026-10 | Bấm Xong khi chưa nghe được chữ nào thì theo ER-026-02. Chỉ nghe được một ký tự thì chữ đó nằm trong ô, app không tìm và nhắc theo TB-025-02. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-026-01 | Bấm micro lần đầu, trước khi iOS hỏi quyền | Hộp báo | MyTV cần dùng micro và nhận giọng nói để nghe từ khoá bạn muốn tìm. MyTV không lưu đoạn ghi âm. | Tiếp tục |
| TB-026-02 | Ngay sau khi bấm Tiếp tục | Thông báo iOS | MyTV dùng micro để nghe từ khoá bạn muốn tìm. | Không cho phép, Cho phép |
| TB-026-03 | Sau khi cho phép micro | Thông báo iOS | MyTV đổi lời bạn nói thành chữ để tìm nội dung. | Không cho phép, Cho phép |
| TB-026-04 | Đang chờ người xem nói | Chữ dưới ô | Đang nghe. Nói tên phim, kênh hoặc diễn viên. | Huỷ, Xong |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-026-01 | Bấm micro khi đã từ chối quyền | MyTV cần micro và nhận giọng nói để tìm bằng giọng nói. | Mở Cài đặt, Đóng rồi gõ chữ |
| ER-026-02 | 5 giây không nghe ra chữ nào | Chưa nghe rõ. Bạn nói lại nhé. | Thử lại, Đóng rồi gõ chữ |
| ER-026-03 | Mất mạng khi bấm hoặc khi đang nghe | Không có kết nối mạng nên chưa nghe được. | Thử lại, Đóng |
| ER-026-04 | Đang có cuộc gọi | Micro đang dùng cho cuộc gọi. | Đóng rồi gõ chữ |
| ER-026-05 | Dịch vụ nhận giọng nói lỗi | Chưa tìm bằng giọng nói được lúc này. | Thử lại, Đóng rồi gõ chữ |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Ô tìm kiếm | Trống có micro, có chữ có nút xoá |
| Giải thích trước khi xin quyền | Lần đầu |
| Màn nghe | Đang chờ nói, đang nghe và hiện chữ, không nghe rõ, mất mạng, đang có cuộc gọi, dịch vụ lỗi |
| Hộp báo chưa có quyền | Có Mở Cài đặt và Đóng |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-026-01 | 01 | Mở Tìm kiếm, gõ một chữ, rồi xoá đi | Micro đổi thành nút xoá, rồi trở lại micro |
| AC-026-02 | 02 | Cài app mới, mở app, mở Tìm kiếm, rồi bấm micro và cho phép cả hai quyền | Trước khi bấm micro không bị hỏi quyền; có câu giải thích trước; cho phép xong thì app nghe ngay |
| AC-026-03 | 03 | Từ chối quyền micro, gõ chữ để tìm, rồi bấm micro lần nữa | Gõ chữ vẫn ra kết quả; bấm micro thì thấy hộp báo, Mở Cài đặt đưa tới đúng trang của MyTV |
| AC-026-04 | 03 | Cho phép micro nhưng từ chối nhận giọng nói | Kết quả như trên, app không văng |
| AC-026-05 | 04, 05 | Nói tên một phim tiếng Việt rồi im lặng | Chữ hiện dần; 2 giây sau app tìm và có phim đó |
| AC-026-06 | 05 | Nói một từ rồi bấm Xong ngay; nói liên tục 20 giây | Lần đầu tìm ngay; lần sau app tự dừng ở giây 15 và tìm |
| AC-026-07 | 06 | Sau khi tìm bằng giọng nói, sửa một chữ trong ô rồi bấm Tìm | Kết quả theo chữ vừa sửa |
| AC-026-08 | 07 | Đang phát một phim trong cửa sổ thu nhỏ, bấm micro và nói | Tiếng phim tắt trong lúc nghe, sau đó phát tiếp |
| AC-026-09 | 08 | Đang nói thì bấm Huỷ; lần khác thì khoá máy | Không có kết quả tìm nào chạy; chữ đã nghe còn trong ô |
| AC-026-10 | 09 | Tìm bằng giọng nói, rồi kiểm dữ liệu app lưu trên máy | Có từ khoá trong lịch sử tìm, không có tệp âm thanh nào |
| AC-026-11 | 05 | Bấm micro rồi không nói gì; bấm Thử lại và nói | Sau 5 giây thấy câu chưa nghe rõ; lần sau nghe được |
| AC-026-12 | 04 | Tắt mạng rồi bấm micro; bật mạng, bấm Thử lại | Thấy câu mất mạng, không phải câu chưa nghe rõ hay câu về quyền; sau đó nghe được |
| AC-026-13 | 10 | Bấm micro rồi bấm Xong ngay khi chưa nói | Thấy câu chưa nghe rõ, không có kết quả tìm nào |

## F-027 Duyệt theo thể loại, quốc gia

Người xem lọc kho phim theo thể loại, quốc gia và vài tiêu chí khác để tìm phim hợp ý.

### Luồng chính

Bắt đầu khi bấm Bộ lọc ở tab Phim truyện, hoặc chọn một thể loại, quốc gia trong bảng danh mục (F-020).

1. App mở bảng Bộ lọc. Người xem chọn, nút ở cuối bảng cho biết có bao nhiêu phim.
2. Bấm nút đó. App hiện lưới phim khớp bộ lọc.
3. Mở một phim rồi quay lại thì bộ lọc và vị trí cuộn còn nguyên.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Bộ lọc ở Phim truyện"] --> B{"Tải được các lựa chọn?"}
  A2["Chọn thể loại, quốc gia ở F-020"] --> R
  B -->|"Không"| E3["ER-027-03"] -->|"Thử lại"| B
  E3 -->|"Đóng"| Z["Về trang trước, bộ lọc cũ giữ nguyên"]
  B -->|"Được"| C["Bảng Bộ lọc, nút ghi số phim"]
  C -->|"Đóng bảng"| Z
  C -->|"Bấm nút xem phim"| R{"Kết quả?"}
  R -->|"Mất mạng"| E4["ER-027-04"] -->|"Thử lại"| R
  R -->|"Hệ thống lỗi"| E1["ER-027-01"] -->|"Thử lại"| R
  R -->|"Không có phim"| T1["TB-027-01"]
  T1 -->|"Xoá bộ lọc, bỏ một lựa chọn"| R
  R -->|"Có phim"| L["Lưới phim, số kết quả, các lựa chọn đang bật"]
  L -->|"Đổi sắp xếp, bỏ một lựa chọn"| R
  L -->|"Mở lại Bộ lọc"| C
  L -->|"Cuộn, tải thêm hỏng"| E2["ER-027-02"] -->|"Thử lại"| L
  L -->|"Chạm phim"| P["Trang chi tiết (F-038)"] -->|"Quay lại, còn nguyên bộ lọc"| L
```

### Yêu cầu

**Bộ lọc**

| Mã | Yêu cầu |
|---|---|
| FR-027-01 | Tab Phim truyện gồm các dải phim theo F-022 và nút Bộ lọc luôn thấy ở đầu trang. |
| FR-027-02 | Bộ lọc có năm nhóm: Loại (phim bộ, phim lẻ), Thể loại, Quốc gia, Năm, Quyền xem (miễn phí, cần gói). Các lựa chọn trong Thể loại, Quốc gia, Năm lấy từ hệ thống. Phim bộ có cả tập miễn phí lẫn tập cần gói thì khớp cả hai lựa chọn của Quyền xem. |
| FR-027-03 | Thể loại và Quốc gia chọn được nhiều, các nhóm khác chọn một. Trong cùng một nhóm thì phim khớp một lựa chọn là đủ; giữa các nhóm thì phải khớp hết. |
| FR-027-04 | Nút ở cuối bảng ghi số phim khớp và đổi theo từng lựa chọn, ví dụ Xem 128 phim. Bằng 0 thì nút tắt và ghi Không có phim nào. Đóng bảng mà không bấm nút thì bộ lọc cũ giữ nguyên. |

**Kết quả**

| Mã | Yêu cầu |
|---|---|
| FR-027-05 | Trên lưới có số kết quả và các lựa chọn đang bật. Chạm một lựa chọn thì bỏ riêng nó. Nút Xoá bộ lọc bỏ hết bằng một chạm. |
| FR-027-06 | Sắp xếp theo Mới nhất hoặc Xem nhiều, mặc định là Mới nhất. Mới nhất tính theo ngày lên MyTV, Xem nhiều tính theo lượt xem 30 ngày gần nhất. Đổi sắp xếp thì lưới về đầu, bộ lọc giữ nguyên. |
| FR-027-07 | Phim hiện bằng thẻ ở F-022, cuộn gần cuối thì tải thêm, không lặp phim. |
| FR-027-08 | Mở một phim rồi quay lại, hoặc sang tab khác rồi về, thì bộ lọc, sắp xếp và vị trí cuộn còn nguyên. Bộ lọc mất khi xoá, khi đổi hồ sơ hoặc khi tắt hẳn app. |
| FR-027-09 | Khách và mọi hồ sơ thường lọc được cả phim cần gói. Hồ sơ trẻ em chỉ thấy phim và các lựa chọn mà F-016 cho phép. |
| FR-027-10 | Chạm liên tiếp nhiều lựa chọn thì số trên nút là số của lần chạm cuối. Trong lúc đếm, hoặc không đếm được, thì nút ghi Xem phim và vẫn bấm được. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-027-01 | Không có phim nào khớp | Màn trống | Không có phim nào khớp bộ lọc. Bỏ bớt một lựa chọn để thấy nhiều phim hơn. | Xoá bộ lọc |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-027-01 | Hệ thống lỗi khi lấy kết quả | Chưa tải được danh sách phim. | Thử lại; bộ lọc giữ nguyên |
| ER-027-02 | Cuộn xuống mà không tải thêm được | Chưa tải thêm được. | Thử lại ở cuối lưới; các phim đã hiện vẫn còn |
| ER-027-03 | Không tải được các lựa chọn của bộ lọc | Chưa tải được bộ lọc. | Thử lại, đóng bảng |
| ER-027-04 | Mất mạng | Không có kết nối mạng. | Thử lại; các phim đã hiện vẫn còn |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Tab Phim truyện | Đang tải, có các dải, bộ lọc đang bật |
| Bảng Bộ lọc | Đang tải, chưa chọn, đã chọn nhiều, không có phim nào, không tải được; iPad hiện thành khung cạnh nút |
| Kết quả | Đang tải, có phim, một lựa chọn, nhiều lựa chọn phải vuốt ngang, đang tải thêm, tải thêm bị lỗi, trống, lỗi, mất mạng |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-027-01 | 01 | Mở tab Phim truyện, cuộn xuống năm màn hình | Có các dải phim; nút Bộ lọc vẫn thấy |
| AC-027-02 | 02, 03 | Chọn phim lẻ, hai thể loại, một quốc gia, một năm, miễn phí | Mọi phim đều là phim lẻ miễn phí, đúng quốc gia, đúng năm, thuộc ít nhất một trong hai thể loại |
| AC-027-03 | 04, 05 | Bật lần lượt từng lựa chọn, nhìn nút, rồi bấm | Số trên nút đổi sau mỗi lần chọn và bằng số kết quả trên lưới |
| AC-027-04 | 04 | Đang có bộ lọc, mở bảng, đổi lựa chọn rồi đóng bảng | Lưới không đổi |
| AC-027-05 | 05 | Bỏ riêng một lựa chọn trên lưới, rồi bấm Xoá bộ lọc | Lựa chọn đó mất, số kết quả không giảm; sau đó mọi lựa chọn mất |
| AC-027-06 | 06 | Đổi từ Mới nhất sang Xem nhiều | Lưới về đầu, thứ tự đổi, bộ lọc còn nguyên |
| AC-027-07 | 07 | Cuộn tới cuối một kết quả trên 100 phim | Tải thêm liên tục, không phim nào lặp |
| AC-027-08 | 08 | Đang lọc, cuộn tới phim thứ 40, mở phim rồi quay lại; sang tab khác rồi về | Bộ lọc còn nguyên, vẫn ở phim thứ 40 |
| AC-027-09 | 09 | Là khách, lọc phim cần gói; ở hồ sơ trẻ em, mở Bộ lọc | Khách thấy phim có nhãn cần gói; hồ sơ trẻ em chỉ có phim cho trẻ em |
| AC-027-10 | 07 | Đang ở lưới kết quả, tắt mạng rồi cuộn xuống cuối; bật mạng, bấm Thử lại | Có câu báo ở cuối lưới, phim cũ còn nguyên; sau đó tải thêm được |
| AC-027-11 | 05 | Từ bảng danh mục, mở một thể loại chưa có phim nào | Thấy màn trống; bấm Xoá bộ lọc thì hiện toàn bộ phim |
| AC-027-12 | 10 | Giảm tốc độ mạng, chạm nhanh bốn lựa chọn; sau đó chặn riêng phần đếm rồi chạm thêm một lựa chọn | Trong lúc chờ, nút ghi Xem phim; có số thì là số của cả bốn lựa chọn; khi bị chặn, bấm nút vẫn mở được lưới |
| AC-027-13 | 02 | Chọn Miễn phí, rồi đổi sang Cần gói, tìm một phim bộ có 2 tập đầu miễn phí | Cả hai lần đều có phim đó trong lưới |

## F-028 Trang chuyên mục

Mỗi kho nội dung có một trang riêng, nói rõ thuộc gói nào và có gì để xem.

### Luồng chính

Bắt đầu khi người xem chọn một chuyên mục ở thanh danh mục phụ, bảng danh mục (F-020), một dải trên trang chủ hoặc một đường dẫn.

1. App mở trang chuyên mục: ảnh đầu trang, tên, mô tả ngắn, thuộc gói nào.
2. Người xem cuộn xem các dải riêng của chuyên mục.
3. Bấm một thẻ để mở nội dung, hoặc bấm Mua gói để xem các gói.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Chọn chuyên mục"] --> B{"Chuyên mục còn hoạt động?"}
  B -->|"Đã ngừng"| E1["ER-028-01"]
  E1 -->|"Có chuyên mục thay thế"| A
  E1 -->|"Về trang chủ"| Z["Trang chủ"]
  B -->|"Còn"| C{"Tải được không?"}
  C -->|"Mất mạng"| E4["ER-028-04"] -->|"Thử lại"| C
  C -->|"Hệ thống lỗi"| E2["ER-028-02"] -->|"Thử lại"| C
  C -->|"Không có nội dung"| T1["TB-028-01"] --> Z
  C -->|"Được"| D{"Ai đang xem, có gói chưa?"}
  D -->|"Chuyên mục miễn phí"| D1["Ghi Miễn phí"]
  D -->|"Khách, hoặc chưa có gói phù hợp"| D2["Ghi thuộc gói nào, có nút mua"]
  D -->|"Có gói phù hợp"| D3["Ghi đang có gói, không có nút mua"]
  D -->|"Hồ sơ trẻ em"| D4["Nội dung theo F-016, không có nút mua"]
  D -->|"Không lấy được thông tin gói"| E3["ER-028-03"]
  D2 -->|"Bấm nút mua"| M["Trang Các gói, gói xem được chuyên mục này đứng đầu (F-066)"]
  M -->|"Mua xong"| D3
  M -->|"Đóng"| D2
  D1 & D2 & D3 & D4 & E3 -->|"Chạm thẻ"| P["Mở nội dung theo F-022, quyền xem F-072"]
```

### Yêu cầu

**Nội dung trang**

| Mã | Yêu cầu |
|---|---|
| FR-028-01 | Danh sách chuyên mục, tên, ảnh và thứ tự lấy từ hệ thống, ví dụ Cine, Galaxy Play, Anime, Short Dramas, Học cùng MyTV. Thêm hoặc bớt chuyên mục không cần cập nhật app. |
| FR-028-02 | Đầu trang có ảnh, tên, một câu mô tả và dòng quyền xem. Bên dưới là các dải riêng của chuyên mục, thứ tự lấy từ hệ thống, cách hoạt động theo F-022. |
| FR-028-03 | Mở từ thanh danh mục phụ thì chuyên mục hiện tại chỗ (F-020). Mở từ nơi khác thì là trang riêng, có nút quay lại. Hai cách có cùng nội dung. |
| FR-028-04 | Mở một nội dung rồi quay lại thì về đúng chuyên mục, đúng vị trí cuộn (F-018). |

**Gói của chuyên mục**

| Mã | Yêu cầu |
|---|---|
| FR-028-05 | Chuyên mục miễn phí ghi Miễn phí. Chuyên mục cần gói thì ghi tên gói, và có một nút khi người xem là khách hoặc chưa có gói phù hợp. Nút chỉ ghi Mua gói hoặc Nâng cấp gói theo F-072, không kèm tên gói. |
| FR-028-06 | Đã có gói phù hợp thì ghi đang có gói nào và không có nút mua. Mua xong rồi quay lại thì phần này đổi ngay, không phải tải lại. |
| FR-028-07 | Bấm nút đó thì mở trang Các gói (F-066), gói xem được chuyên mục này đứng đầu. App không mở thẳng màn mua. |
| FR-028-08 | Hồ sơ trẻ em chỉ thấy chuyên mục và nội dung mà F-016 cho phép, không có nút mua. |

**Chuyên mục đã ngừng**

| Mã | Yêu cầu |
|---|---|
| FR-028-09 | Chuyên mục hoặc dịch vụ đã ngừng thì mất khỏi mọi lối vào ở lần tải kế tiếp: thanh danh mục phụ, bảng danh mục, banner, các dải, từ khoá hot, gợi ý và kết quả tìm, bộ lọc, thông báo mới. |
| FR-028-10 | HBO GO và K+ đã ngừng. App không có tên, logo, nút hay trang nào của hai dịch vụ này. |
| FR-028-11 | Đường dẫn hoặc thông báo cũ tới chuyên mục đã ngừng thì mở câu báo, kèm nút tới chuyên mục thay thế nếu hệ thống có khai báo. App không mở trang trống hay trang web. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-028-01 | Chuyên mục chưa có nội dung | Màn trống | Chuyên mục này chưa có nội dung. | Về trang chủ |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-028-01 | Chuyên mục đã ngừng | Chuyên mục này không còn trên MyTV. | Mở chuyên mục thay thế nếu có, Về trang chủ |
| ER-028-02 | Không tải được trang | Chưa tải được chuyên mục này. | Thử lại, quay lại |
| ER-028-03 | Không lấy được thông tin gói | Ẩn dòng quyền xem và nút mua | Vẫn mở được nội dung; quyền xem kiểm lại theo F-072 |
| ER-028-04 | Mất mạng, chưa có dữ liệu | Không có kết nối mạng. | Thử lại, mở Tải xuống (NFR-10) |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang chuyên mục | Đang tải, miễn phí, khách, chưa có gói, có gói thấp hơn, có gói phù hợp, hồ sơ trẻ em, trống, lỗi, mất mạng; iPad cầm ngang |
| Câu báo chuyên mục đã ngừng | Có chuyên mục thay thế, không có |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-028-01 | 01 | Thêm một chuyên mục trên hệ thống, tải lại trang chủ | Chuyên mục mới có trong bảng danh mục, không phải cập nhật app |
| AC-028-02 | 02 | Mở lần lượt từng chuyên mục | Trang nào cũng có ảnh, tên, mô tả, dòng quyền xem và các dải riêng |
| AC-028-03 | 03 | Mở Galaxy Play từ thanh danh mục phụ, rồi từ một đường dẫn | Lần đầu đổi tại chỗ; lần sau là trang riêng có nút quay lại; nội dung như nhau |
| AC-028-04 | 04 | Cuộn sâu trong một chuyên mục, mở phim rồi quay lại | Đúng chuyên mục, đúng vị trí cuộn |
| AC-028-05 | 05, 07 | Là khách, rồi là tài khoản chưa có gói, mở chuyên mục cần gói và bấm nút mua | Thấy tên gói và nút mua; trang gói mở ra với đúng gói đó ở đầu |
| AC-028-06 | 06 | Mua gói từ trang chuyên mục rồi quay lại | Nút mua đã mất, ghi đang có gói; phim cần gói phát được |
| AC-028-07 | 08 | Ở hồ sơ trẻ em, mở một chuyên mục | Chỉ có nội dung cho trẻ em, không có nút mua |
| AC-028-08 | 09 | Ngừng một chuyên mục trên hệ thống, mở lại app; tìm tên chuyên mục đó | Không thấy ở thanh danh mục phụ, bảng danh mục, banner, dải và kết quả tìm |
| AC-028-09 | 10 | Đi hết năm tab, bảng danh mục, trang Tài khoản, trang gói; gõ HBO GO và K+ vào tìm kiếm | Không có tên, logo hay nút nào dẫn tới hai dịch vụ này |
| AC-028-10 | 11 | Bấm một đường dẫn cũ tới HBO GO, khi hệ thống khai báo Cine là thay thế | Thấy câu báo và nút mở Cine; bấm thì vào trang Cine |
| AC-028-11 | 05, 07 | Bằng tài khoản có gói thấp hơn, mở chuyên mục cần gói cao hơn rồi bấm nút | Nút ghi Nâng cấp gói, không kèm tên gói; mở trang Các gói, không mở thẳng màn mua |

## F-029 Thông báo trong app

Người xem biết có phim mới, tập mới, lời nhắc hay việc về gói và tài khoản, và bấm là tới đúng chỗ.

### Luồng chính

Bắt đầu khi bấm chuông ở đầu trang.

1. App mở danh sách thông báo, mới nhất đứng trước. Thông báo chưa đọc có dấu.
2. Người xem bấm một thông báo. App đánh dấu đã đọc rồi mở nội dung hoặc trang chi tiết.
3. Bấm Đánh dấu đã đọc hết thì mọi dấu chưa đọc mất.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm chuông"] --> B{"Ai đang xem?"}
  B -->|"Hồ sơ trẻ em"| X["Không có chuông"]
  B -->|"Khách"| C1["Phim mới, khuyến mãi và thông báo riêng của máy này"]
  B -->|"Hồ sơ thường"| C2["Danh sách chung của tài khoản, đủ mười loại"]
  C1 & C2 --> D{"Tải được không?"}
  D -->|"Hệ thống lỗi"| E2["ER-029-02"] -->|"Thử lại"| D
  D -->|"Mất mạng"| E3["ER-029-03, hiện danh sách đã lưu"] -->|"Có mạng lại"| D
  D -->|"Trống"| T1["TB-029-01"] --> Z["Trang chủ"]
  D -->|"Có"| L["Danh sách, mới nhất trước"]
  L -->|"Đánh dấu đã đọc hết"| T2["TB-029-02; gửi hỏng thì ER-029-04"] --> L
  L -->|"Bấm một thông báo"| R["Thành đã đọc, số ở chuông giảm"]
  P["Bấm thông báo của iOS"] --> R
  R --> G{"Loại nào?"}
  G -->|"Phim mới, tập mới"| G1["Trang phim, đúng tập; phim ngắn thì F-060"]
  G -->|"Nhắc lịch, thay đổi của sự kiện"| G2["Kênh hoặc trang sự kiện"]
  G -->|"Gói sắp hết hạn"| G3["Quản lý gói (F-068)"]
  G -->|"Mua đã được duyệt, đã nhận thanh toán"| G6["Nội dung đang dở, không có thì Quản lý gói (F-067)"]
  G -->|"Khuyến mãi, kết quả báo cáo quảng cáo"| G4["Trang chi tiết thông báo"]
  G -->|"Mã khoá, mật khẩu vừa đặt lại"| G7["Trang Tài khoản"]
  G -->|"Nội dung không còn"| E1["ER-029-01"]
  G -->|"Hồ sơ đang dùng không được xem"| G5["Chặn và nói rõ (F-016, F-017)"]
  G4 -->|"Khuyến mãi đã hết"| E5["ER-029-05"]
  G1 & G2 & G3 & G4 & G5 & G6 & G7 & E1 & E5 -->|"Quay lại"| H{"Đã bấm ở đâu?"}
  H -->|"Danh sách trong app"| L
  H -->|"Thông báo của iOS"| Q["Chỗ đang đứng; app vừa mở thì Trang chủ (FR-018-02)"]
```

### Yêu cầu

**Danh sách**

| Mã | Yêu cầu |
|---|---|
| FR-029-01 | Chuông ghi số thông báo chưa đọc, quá 99 thì ghi 99+, không có thì không ghi số. Có thông báo mới khi app đang mở thì số tăng ngay, không che nội dung đang xem. |
| FR-029-02 | Danh sách xếp mới nhất đứng trước. Mỗi thông báo có biểu tượng loại, tiêu đề, một dòng nội dung, ảnh nếu có, và thời gian: trong 24 giờ thì ghi "5 phút trước", lâu hơn thì ghi ngày. |
| FR-029-03 | Có mười loại: phim mới; tập mới của phim mà một hồ sơ trong tài khoản đang xem dở hoặc đã lưu; khuyến mãi; nhắc lịch (F-037); thay đổi của sự kiện đã đặt nhắc (F-056); gói sắp hết hạn (F-068); yêu cầu mua đã được duyệt và MyTV đã nhận thanh toán (F-067); kết quả báo cáo quảng cáo (F-110); bảo mật tài khoản, gồm mã khoá vừa được đặt lại (F-017) và mật khẩu vừa được đặt lại (F-007). |
| FR-029-04 | Thông báo giữ 30 ngày rồi tự mất. Cuộn gần cuối thì tải thêm. |

**Đọc và mở**

| Mã | Yêu cầu |
|---|---|
| FR-029-05 | Thông báo chưa đọc có dấu chấm và chữ đậm. Bấm vào mới tính là đã đọc, chỉ mở danh sách thì chưa. Đánh dấu đã đọc hết bỏ mọi dấu bằng một chạm; không còn thông báo chưa đọc thì nút tắt. |
| FR-029-06 | Bấm phim mới thì mở F-038, tập mới thì mở F-038 ở đúng tập; phim ngắn nhiều tập thì luôn mở F-060, tập mới thì ở đúng tập (FR-022-03). Nhắc lịch thì mở kênh (F-031) hoặc sự kiện (F-056), thay đổi của sự kiện thì mở F-056, gói sắp hết hạn thì mở F-068. Yêu cầu mua đã được duyệt và MyTV đã nhận thanh toán thì mở nội dung đang dở lúc mua, không có thì mở Quản lý gói, theo F-067. Khuyến mãi và kết quả báo cáo quảng cáo thì mở trang chi tiết thông báo. Bảo mật tài khoản thì mở trang Tài khoản. |
| FR-029-07 | Trang chi tiết có tiêu đề, ảnh, nội dung đầy đủ, thời gian và một nút tới nơi liên quan nếu có, ví dụ xem các gói (F-066). Quay lại thì về đúng chỗ trong danh sách. |
| FR-029-08 | Bấm thông báo của iOS thì tới cùng nơi như bấm trong danh sách, và thông báo đó thành đã đọc; bấm quay lại thì theo FR-018-02, không về danh sách. Quyền gửi thông báo theo F-037. Từ chối quyền này thì danh sách trong app vẫn đủ. |

**Ai nhận, loại nào tắt được**

| Mã | Yêu cầu |
|---|---|
| FR-029-09 | Thông báo thuộc về tài khoản, không theo hồ sơ. Mọi hồ sơ thường và mọi máy của tài khoản thấy cùng danh sách, cùng dấu đã đọc. Riêng nhắc lịch và thay đổi của sự kiện chỉ có trên máy đã đặt nhắc (F-037). |
| FR-029-10 | Ba công tắc ở F-076 dùng cho danh sách này: "Nhắc lịch", "Phim mới, tập mới" và "Khuyến mãi". Tắt loại nào thì máy này chỉ không có thông báo iOS của loại đó, mục trong danh sách của app vẫn có, kể cả mục nhắc lịch. Dải báo nhắc lịch khi app đang mở theo F-037. |
| FR-029-11 | Sáu loại luôn được gửi, không có công tắc: gói sắp hết hạn, yêu cầu mua đã được duyệt, MyTV đã nhận thanh toán, kết quả báo cáo quảng cáo, bảo mật tài khoản, thay đổi của sự kiện đã đặt nhắc. |
| FR-029-12 | Khách có phim mới, khuyến mãi và ba loại của riêng máy này: nhắc lịch, thay đổi của sự kiện đã đặt nhắc, kết quả của các báo cáo quảng cáo đã gửi từ máy này. Đã đọc hay chưa được lưu trên máy. Phim mới và khuyến mãi gửi trước khi cài app thì không có trong danh sách của khách. |
| FR-029-13 | Hồ sơ trẻ em không có chuông và danh sách thông báo. Thông báo của iOS khi đang ở hồ sơ trẻ em thì theo F-016. |
| FR-029-14 | Đánh dấu đã đọc hết chỉ tính các thông báo đã có lúc bấm. Thông báo tới sau đó vẫn là chưa đọc. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-029-01 | Danh sách không có gì | Màn trống | Chưa có thông báo nào. Phim mới, khuyến mãi và lời nhắc của bạn sẽ hiện ở đây. | Về trang chủ |
| TB-029-02 | Bấm Đánh dấu đã đọc hết | Thông báo ngắn | Đã đánh dấu đọc tất cả. | Không có |
| TB-029-03 | Có phim mới | Thông báo iOS | Phim mới trên MyTV: [tên phim]. | Không có |
| TB-029-04 | Có tập mới của phim đang theo dõi | Thông báo iOS | [Tên phim] đã có Tập 13. | Không có |
| TB-029-05 | Mã khoá vừa được đặt lại | Thông báo iOS | Theo F-017 | Không có |
| TB-029-06 | Mật khẩu vừa được đặt lại | Thông báo iOS | Theo F-007 | Không có |

Các câu kiểu Thông báo iOS cũng là tiêu đề của thông báo trong danh sách. Câu nhắc lịch theo F-037, câu về thay đổi của sự kiện theo F-056, câu gói sắp hết hạn theo F-068, câu về yêu cầu mua đã được duyệt và về thanh toán theo F-067, câu mã khoá vừa được đặt lại theo F-017, câu mật khẩu vừa được đặt lại theo F-007, câu kết quả báo cáo quảng cáo theo F-110, câu khuyến mãi lấy từ hệ thống.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-029-01 | Nội dung trong thông báo không còn | Nội dung này không còn trên MyTV. | Về danh sách; thông báo vẫn còn, đã đọc |
| ER-029-02 | Không tải được danh sách | Chưa tải được thông báo. | Thử lại |
| ER-029-03 | Mất mạng | Không có kết nối mạng. Đang hiện thông báo đã lưu. | Đọc các thông báo đã lưu; có mạng lại thì app tự tải |
| ER-029-04 | Đánh dấu đã đọc mà chưa gửi được | Dấu vẫn mất trên máy, không báo lỗi | Không phải làm gì; app gửi lại khi có mạng |
| ER-029-05 | Khuyến mãi đã kết thúc | Ưu đãi này đã kết thúc. | Xem các gói (F-066), về danh sách |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Chuông | Không có số, một chữ số, 99+ |
| Danh sách thông báo | Đang tải, có chưa đọc và đã đọc, đã đọc hết, khách, trống, lỗi, mất mạng, đang tải thêm |
| Mục thông báo | Đủ mười loại, có ảnh, không có ảnh, chưa đọc, đã đọc |
| Trang chi tiết thông báo | Khuyến mãi có nút, kết quả báo cáo quảng cáo, khuyến mãi đã kết thúc |

Trên iPad cầm ngang, danh sách nằm bên trái, trang chi tiết nằm bên phải.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-029-01 | 01 | Gửi ba thông báo khi app đang mở và đang phát phim; làm lại với 120 thông báo | Phim không bị che; chuông ghi 3, rồi 99+ |
| AC-029-02 | 02, 03 | Gửi đủ mười loại, trong đó một thông báo từ hôm qua | Mới nhất đứng trước, mỗi loại có biểu tượng riêng; thông báo hôm qua ghi ngày |
| AC-029-03 | 03 | Hồ sơ A đang xem dở một phim, hồ sơ B đã lưu một phim, phim thứ ba chưa ai xem hay lưu; phát hành tập mới của cả ba | Danh sách có tập mới của hai phim đầu, không có phim thứ ba |
| AC-029-04 | 04 | Đặt một thông báo có ngày cách đây 31 ngày, cuộn tới cuối danh sách | Không thấy thông báo đó |
| AC-029-05 | 05 | Mở danh sách rồi đóng; mở lại, bấm một thông báo rồi quay lại; bấm Đánh dấu đã đọc hết | Lần đầu số ở chuông không đổi; bấm một thông báo thì giảm 1; bấm nút thì hết số, nút tắt |
| AC-029-06 | 06, 07 | Bấm lần lượt mười loại, mỗi lần quay lại | Tới đúng phim, đúng tập, đúng kênh, đúng trang sự kiện, Quản lý gói, trang chi tiết, trang Tài khoản; quay lại đúng chỗ trong danh sách |
| AC-029-07 | 08 | Tắt hẳn app, bấm một thông báo tập mới của iOS | App mở thẳng phim ở đúng tập; trong danh sách thông báo đó đã đọc |
| AC-029-08 | 08 | Từ chối quyền thông báo của iOS, gửi một thông báo phim mới | iOS không hiện gì; danh sách trong app có thông báo đó |
| AC-029-09 | 09 | Đọc một thông báo trên iPhone, đổi sang hồ sơ thường khác; mở app trên iPad cùng tài khoản | Hồ sơ kia và iPad thấy cùng danh sách, thông báo đó đã đọc, số ở chuông như nhau |
| AC-029-10 | 09 | Đặt nhắc một sự kiện trên iPhone, đổi giờ sự kiện đó trên hệ thống, rồi mở danh sách trên iPhone và iPad | Chỉ iPhone có thông báo đổi giờ; bấm vào thì mở trang sự kiện |
| AC-029-11 | 10 | Tắt cả hai công tắc Phim mới, tập mới và Khuyến mãi; gửi một phim mới, một tập mới, một khuyến mãi | iOS không hiện thông báo nào; danh sách trong app có đủ ba |
| AC-029-12 | 11 | Vẫn để hai công tắc tắt, đã cho phép thông báo của iOS; tạo lần lượt sáu loại luôn được gửi | iOS hiện đủ sáu thông báo, danh sách có đủ sáu; Cài đặt không có mục tắt các loại này |
| AC-029-13 | 12 | Là khách, mở danh sách | Có phim mới và khuyến mãi, không có thông báo về gói, tập mới hay mã khoá |
| AC-029-14 | 12 | Là khách, báo cáo một quảng cáo; khi hệ thống có kết quả, mở app trên máy này và trên một máy khác cũng là khách | Chỉ máy đã báo cáo có thông báo kết quả; bấm vào thì mở trang chi tiết |
| AC-029-15 | 13 | Đổi sang hồ sơ trẻ em | Không thấy chuông |
| AC-029-16 | 06 | Gỡ một phim trên hệ thống rồi bấm thông báo cũ về phim đó | Thấy câu báo, không phải trang trống; quay lại được danh sách |
| AC-029-17 | 05 | Tắt mạng, bấm Đánh dấu đã đọc hết, bật mạng, mở app trên máy khác | Trên máy này dấu mất ngay; máy kia cũng thấy đã đọc |
| AC-029-18 | 10 | Tắt công tắc Nhắc lịch, đặt nhắc một chương trình, chờ qua giờ nhắc | iOS không hiện thông báo; danh sách trong app có mục nhắc lịch đó, bấm vào thì mở đúng kênh |
| AC-029-19 | 14 | Bấm Đánh dấu đã đọc hết, rồi gửi ngay một thông báo mới | Các thông báo cũ hết dấu; thông báo mới có dấu chưa đọc, chuông ghi 1 |
| AC-029-20 | 06, 11 | Mua gói cần người khác duyệt từ một phim cần gói; được duyệt khi app đã tắt; bấm thông báo của iOS | Mở đúng phim đang dở; trong danh sách có mục đó và đã đọc |
| AC-029-21 | 01, 12 | Trên hệ thống đã có mười thông báo phim mới; cài app mới, mở app là khách | Chuông không có số, danh sách trống; gửi thêm một phim mới thì chuông ghi 1 |
| AC-029-22 | 06, 08 | Phát hành tập mới của một phim ngắn nhiều tập đang xem dở; bấm mục đó trong danh sách rồi quay lại; phát hành tập nữa, đang ở Phim truyện thì bấm thông báo của iOS rồi quay lại | Cả hai lần mở phim ngắn ở đúng tập mới; lần đầu quay lại danh sách, lần sau quay lại Phim truyện |
| AC-029-23 | 03, 06, 11 | Tắt cả ba công tắc trên máy này; trên máy khác, đặt lại mật khẩu mà không đăng xuất các thiết bị khác | iOS vẫn hiện thông báo; danh sách có mục đó, bấm vào thì mở trang Tài khoản |

## F-084 Nhãn Top 10 trên banner

Người xem biết phim trên banner đang đứng hạng mấy trong tuần.

### Luồng chính

Bắt đầu khi banner trang chủ hiện một phim đang có trong Top 10.

1. App gắn nhãn thứ hạng lên phim đó.
2. Người xem bấm banner như bình thường (F-019).

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Banner hiện một nội dung"] --> B{"Ở đâu, ai đang xem?"}
  B -->|"Không phải banner trang chủ"| X["Không có nhãn"]
  B -->|"Hồ sơ trẻ em"| X
  B -->|"Banner trang chủ; khách, hồ sơ thường"| C{"Lấy được thứ hạng tuần này?"}
  C -->|"Không lấy được"| E1["ER-084-01"] --> X
  C -->|"Phim không có trong Top 10"| X
  C -->|"Có"| D["Hiện nhãn, ví dụ Top 1 Phim bộ tuần này"]
  D -->|"Sang tuần mới, hoặc rời Top 10"| X
  D -->|"Đổi thứ hạng"| D
  D & X -->|"Bấm banner"| P["Như F-019"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-084-01 | Nhãn chỉ có trên banner ở mục Đề xuất của Trang chủ. Không có trên thẻ nội dung, trang phim, chuyên mục và các tab khác. |
| FR-084-02 | Nhãn ghi thứ hạng và loại phim: "Top 1 Phim bộ tuần này", "Top 4 Phim lẻ tuần này". Thứ hạng khớp với F-023. |
| FR-084-03 | Phim đổi hạng thì số đổi theo. Phim rời Top 10 hoặc hết tuần thì nhãn mất ở lần tải kế tiếp. Tuần tính từ Thứ Hai tới Chủ Nhật theo giờ Việt Nam. |
| FR-084-04 | Nhãn không che tên phim, nhãn độ tuổi và các nút, đọc được trên ảnh sáng và ảnh tối. VoiceOver đọc nhãn ngay sau tên phim. |
| FR-084-05 | Khách và mọi hồ sơ thường thấy nhãn như nhau. Hồ sơ trẻ em không có nhãn. |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-084-01 | Không lấy được thứ hạng | Không hiện nhãn, banner vẫn chạy bình thường | Không phải làm gì; app thử lại ở lần tải kế tiếp |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Banner | Có nhãn Phim bộ, có nhãn Phim lẻ, hạng 10, ảnh sáng, ảnh tối, không có nhãn; iPhone, iPad |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-084-01 | 01 | Tìm một phim đang có nhãn trên banner ở các dải, trang phim và tab Phim truyện | Chỉ banner trang chủ có nhãn |
| AC-084-02 | 02 | So số trên nhãn với dải Top 10 | Cùng thứ hạng, đúng Phim bộ hoặc Phim lẻ |
| AC-084-03 | 03 | Trên hệ thống, đổi phim từ hạng 1 xuống hạng 3, rồi đưa ra khỏi Top 10; mỗi lần tải lại trang chủ | Nhãn thành Top 3; sau đó mất nhãn, phim vẫn ở banner |
| AC-084-04 | 03 | Để app qua Thứ Hai khi chưa có bảng của tuần mới, tải lại trang chủ | Không còn nhãn của tuần cũ |
| AC-084-05 | 04 | Xem nhãn trên một ảnh rất sáng và một ảnh rất tối; bật VoiceOver | Đọc được cả hai; nghe tên phim rồi tới nhãn |
| AC-084-06 | 05 | Xem banner khi là khách, khi ở hồ sơ thường, khi ở hồ sơ trẻ em | Hai người đầu thấy nhãn giống nhau; hồ sơ trẻ em không có |
| AC-084-07 | 02 | Chặn phần thứ hạng trên hệ thống, mở trang chủ | Banner chạy bình thường, không có nhãn, không có câu lỗi |
