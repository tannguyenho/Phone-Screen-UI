# SRS nhóm D: Truyền hình

Tab Truyền hình: tìm kênh, xem trực tiếp, xem lịch phát sóng, xem lại, tua lại, đổi kênh, lưu kênh, đặt nhắc. Trình phát dùng chung theo nhóm F; nhóm này chỉ ghi phần riêng của kênh. Quảng cáo theo F-073, nhãn độ tuổi theo F-053, mã khoá theo F-017, số máy xem cùng lúc theo F-074, phóng to theo F-051, chia sẻ kênh theo F-101. Trạng thái đang tải, trống, lỗi và mất mạng theo NFR-07 đến NFR-10; lỗi của hệ thống có thêm mã lỗi ở cuối câu báo theo NFR-09. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-030 Danh sách kênh

Người xem tìm kênh trong lưới logo, lọc theo nhóm, và biết kênh đang phát gì trước khi bấm.

### Luồng chính

Bắt đầu khi người xem mở tab Truyền hình, mục Danh sách kênh.

1. App mở nhóm kênh chọn lần trước. Lần đầu thì mở nhóm Tất cả.
2. Người xem vuốt thanh nhóm để đổi nhóm, hoặc cuộn lưới để tìm kênh.
3. Người xem bấm một kênh. Kênh phát ở đầu trang (F-031).

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở tab Truyền hình"] --> B{"Tải được danh sách kênh?"}
  B -->|"Hệ thống lỗi"| E1["ER-030-01"] -->|"Thử lại"| B
  B -->|"Mất mạng"| E2["ER-030-02, hiện danh sách lần trước nếu có"] -->|"Có mạng lại"| B
  B -->|"Hồ sơ không có kênh nào"| T1["TB-030-01"] -->|"Đổi hồ sơ (F-015)"| B
  B -->|"Được"| C{"Hồ sơ đã chọn nhóm lần trước?"}
  C -->|"Có, nhóm còn"| G["Mở đúng nhóm đó"]
  C -->|"Chưa, hoặc nhóm không còn"| TC["Mở nhóm Tất cả"]
  G --> L["Lưới thẻ kênh"]
  TC --> L
  L -->|"Thiếu tên chương trình hoặc logo"| E3["ER-030-03, ER-030-04, thẻ vẫn bấm được"] --> L
  L -->|"Đổi nhóm"| N["Lưới về đầu nhóm mới, kênh đang phát không ngắt"] --> L
  L -->|"Bấm dấu cộng"| F36["Lưu kênh (F-036)"]
  L -->|"Bấm kênh miễn phí, hoặc kênh có trong gói"| P["Phát ở đầu trang (F-031)"]
  L -->|"Khách bấm kênh không miễn phí"| M1["Mời đăng nhập (F-011)"]
  L -->|"Chưa có gói, bấm kênh cần gói"| M2["Theo quyền xem (F-072)"]
  M1 -->|"Để sau"| L
  M2 -->|"Đóng"| L
```

### Yêu cầu

**Nhóm kênh**

| Mã | Yêu cầu |
|---|---|
| FR-030-01 | Thanh nhóm nằm trên lưới, vuốt ngang được, theo thứ tự: Kênh truyền hình của bạn (F-036), Tất cả, Dành cho bạn, SCTV, SPOTV, rồi các nhóm khác. Danh sách nhóm và thứ tự các nhóm sau Tất cả lấy từ hệ thống. |
| FR-030-02 | Nhóm không có kênh nào thì không hiện. Khách và hồ sơ chưa xem kênh nào thì không có nhóm Dành cho bạn. |
| FR-030-03 | App nhớ nhóm vừa chọn trên từng máy, riêng cho mỗi hồ sơ và cho khách, kể cả sau khi tắt app. Lần đầu, hoặc nhóm đã nhớ không còn, thì mở Tất cả. |
| FR-030-04 | Đổi nhóm thì lưới về kênh đầu của nhóm mới. Kênh đang phát không bị ngắt. |
| FR-030-05 | Trong một nhóm, kênh xếp theo thứ tự của hệ thống và không kênh nào hiện hai lần. Riêng Kênh truyền hình của bạn xếp theo F-036. |

**Thẻ kênh**

| Mã | Yêu cầu |
|---|---|
| FR-030-06 | Thẻ kênh có logo, tên chương trình đang phát, biểu tượng đồng hồ nếu kênh xem lại được (F-033), nhãn quyền xem (F-072) và nút lưu kênh (F-036). |
| FR-030-07 | Tới giờ đổi chương trình thì tên trên thẻ tự đổi trong vòng 1 phút, không phải tải lại trang. |
| FR-030-08 | Thẻ của kênh đang ở đầu trang có dấu đang chọn. Kênh đang chạy hình thì dấu này chuyển động, theo NFR-15. |
| FR-030-09 | VoiceOver đọc tên kênh, tên chương trình đang phát, có xem lại được không và quyền xem, vì logo chỉ là ảnh. |
| FR-030-10 | Kênh cần gói vẫn nằm đúng thứ tự trong danh sách của mọi người xem, kể cả khách. Bấm vào thì theo F-031. |
| FR-030-11 | Hồ sơ trẻ em thấy những kênh nào thì theo F-016. |

**Lưới**

| Mã | Yêu cầu |
|---|---|
| FR-030-12 | Lưới cuộn mượt khi có từ 200 kênh trở lên (NFR-05). Logo chưa tải xong thì có khung chờ đúng cỡ, lưới không nhảy. |
| FR-030-13 | Sang tab khác rồi quay lại thì vẫn đúng nhóm, đúng vị trí cuộn. Kéo xuống ở đầu lưới thì tải lại danh sách. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-030-01 | Hồ sơ đang xem không có kênh nào | Màn trống | Chưa có kênh nào cho hồ sơ này. | Đổi hồ sơ |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-030-01 | Không tải được danh sách kênh | Chưa tải được danh sách kênh. | Thử lại; kênh đang phát không bị dừng |
| ER-030-02 | Mất mạng khi mở tab | Không có kết nối mạng. | Xem danh sách lần trước, mở Tải xuống (NFR-10); có mạng thì app tự tải lại |
| ER-030-03 | Không lấy được tên chương trình đang phát | Thẻ kênh có logo và tên kênh, không có tên chương trình | Bấm vào kênh để xem như thường |
| ER-030-04 | Logo kênh không tải được | Tên kênh bằng chữ thay cho logo | Bấm vào kênh để xem như thường |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Danh sách kênh | Đang tải, có đủ kênh, có nhóm Kênh truyền hình của bạn, khách, hồ sơ trẻ em, hồ sơ không có kênh, không tải được, mất mạng có danh sách cũ |
| Thẻ kênh | Miễn phí, cần gói, xem lại được, đã lưu, đang chọn, đang chạy hình, không có tên chương trình, không có logo |

iPhone xếp ba cột. iPad cầm dọc và khi chia đôi màn hình thì số cột tăng theo bề rộng. iPad cầm ngang thì trình phát và lưới kênh ở bên trái, lịch phát sóng (F-032) ở bên phải, thấy cùng lúc.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-030-01 | 01, 02 | Mở tab Truyền hình khi là khách trên app mới cài; rồi đăng nhập bằng hồ sơ đã lưu và đã xem vài kênh | Khách: nhóm đầu tiên là Tất cả, không có Dành cho bạn. Hồ sơ: Kênh truyền hình của bạn đứng đầu, có Dành cho bạn |
| AC-030-02 | 02, 11 | Đổi sang hồ sơ trẻ em, mở lần lượt từng nhóm | Nhóm nào cũng có kênh; không thấy kênh ngoài phần dành cho trẻ em |
| AC-030-03 | 03 | Chọn nhóm SCTV, tắt hẳn app rồi mở lại; sau đó đổi sang hồ sơ khác | Hồ sơ cũ mở lại ở SCTV; hồ sơ kia ở nhóm của chính nó |
| AC-030-04 | 04, 05 | Đang phát một kênh, cuộn tới giữa lưới rồi đổi nhóm | Hình và tiếng không ngắt; lưới ở đầu nhóm mới; không kênh nào hiện hai lần |
| AC-030-05 | 06, 08 | Tìm trong Tất cả một kênh xem lại được và một kênh cần gói, rồi bấm một kênh | Chỉ ra đúng hai kênh đó mà không cần bấm; kênh vừa bấm có dấu trên thẻ |
| AC-030-06 | 07 | Để mở lưới từ 1 phút trước tới 1 phút sau giờ đổi chương trình | Tên trên thẻ tự đổi sang chương trình mới |
| AC-030-07 | 09 | Bật VoiceOver, chạm vào một thẻ kênh cần gói | Nghe đủ tên kênh, tên chương trình, xem lại được không, cần gói |
| AC-030-08 | 10 | Là khách, tìm một kênh cần gói trong Tất cả rồi bấm; bấm Để sau | Kênh có trong lưới; thấy lời mời đăng nhập; đóng lại thì vẫn đúng chỗ cũ |
| AC-030-09 | 12 | Trên iPhone 11, vuốt nhanh từ đầu tới cuối nhóm Tất cả | Cuộn không khựng, thẻ không nhảy chỗ |
| AC-030-10 | 13 | Cuộn tới giữa nhóm SCTV, sang tab Phim truyện rồi quay lại; sau đó kéo xuống ở đầu lưới | Về đúng nhóm, đúng chỗ; kéo xuống thì danh sách tải lại |
| AC-030-11 | 13 | Mở tab một lần, tắt mạng, tắt app rồi mở lại tab; bật mạng | Thấy ER-030-02 và danh sách lần trước; có mạng thì danh sách tự cập nhật |
| AC-030-12 | 06 | Làm cho hệ thống không trả tên chương trình và một logo | Thấy tên kênh bằng chữ; bấm vào vẫn xem được |

## F-031 Xem kênh trực tiếp

Người xem bấm một kênh là xem ngay ở đầu trang, và lúc nào cũng biết mình đang xem trực tiếp, tua lại hay xem lại.

### Luồng chính

**Xem một kênh**, bắt đầu khi người xem bấm kênh trong danh sách (F-030), hoặc mở kênh từ banner, dải trang chủ (F-019, F-022), kết quả tìm kiếm (F-025), thông báo (F-029, F-037).

1. App kiểm quyền xem kênh (F-072).
2. Kênh phát ở đầu trang Truyền hình, có nhãn Trực tiếp. Danh sách kênh vẫn nằm bên dưới.
3. Người xem cuộn danh sách và bấm kênh khác để đổi kênh.

**Mở lại tab Truyền hình**, bắt đầu khi chưa có kênh nào đang phát.

1. Đầu trang hiện kênh xem gần nhất, kèm nút Phát. Hình chưa chạy.
2. Người xem bấm Phát để xem trực tiếp.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở tab Truyền hình"] -->|"Đang thu nhỏ một kênh"| TT
  A -->|"Chưa phát kênh nào"| C["Kênh gần nhất, chưa có thì kênh miễn phí đầu tiên; nút Phát, chưa tự chạy"]
  C -->|"Bấm Phát"| K{"Kênh còn trên MyTV?"}
  B["Bấm kênh trong lưới; hoặc ở banner, dải trang chủ, tìm kiếm, thông báo: sang tab Truyền hình, có nút quay lại"] --> K
  DD["Mở đường dẫn tới kênh (F-101); tới chương trình thì theo F-033"] -->|"Hiện kênh đó và nút Phát, chưa tự chạy"| K
  K -->|"Không còn"| E3["ER-031-03"] --> DS["Chọn kênh khác ngay bên dưới"]
  K -->|"Còn"| Q{"Quyền xem (F-072)?"}
  Q -->|"Khách, kênh không miễn phí"| M1["TB-031-02, mở từ thông báo hay đường dẫn thì bấm nút chính mới hiện; đăng nhập xong mà chưa có gói thì xem thử luôn"] -->|"Để sau"| CU["Kênh phát trước đó vẫn phát; không có thì đầu trang giữ kênh này, nút theo F-072"]
  Q -->|"Chưa có gói phù hợp"| M2["Màn quyền xem (F-072)"] -->|"Đóng"| CU
  M2 -->|"Còn phút, bấm Xem thử"| XT["Xem thử (F-103)"] --> M
  Q -->|"Hồ sơ không được xem"| TE["Theo F-016, F-017"] --> CU
  Q -->|"Quá số máy xem cùng lúc"| E4["ER-031-04"] --> CU
  Q -->|"Miễn phí, hoặc có gói"| M{"Có hình?"}
  M -->|"Lỗi phát, sai khu vực"| E1["ER-031-01"] --> DS
  M -->|"Mất tín hiệu, mất mạng"| E2["ER-031-02, theo F-107"] -->|"Có hình lại"| TT
  M -->|"Có"| TT["Trực tiếp: nhãn có chấm đỏ"]
  TT -->|"Kéo lùi, dừng"| TL["Tua lại (F-034): nhãn ghi thời gian chậm"] -->|"Về trực tiếp"| TT
  TT -->|"Bấm chương trình đã phát"| XL["Xem lại (F-033): nhãn ghi giờ phát sóng"] -->|"Về trực tiếp"| TT
  TT -->|"Mạng yếu, chậm quá 30 giây"| T1["TB-031-01, tự về trực tiếp"] --> TT
  TT -->|"Bấm kênh khác"| K
  TT -->|"Gói hết hạn, hết chương trình đang chiếu"| M2
  TT -->|"Rời tab, quay lại, rời app"| R{"Tự thu nhỏ đang bật, và không sang tab Shorts?"}
  R -->|"Đúng"| TN["Thu nhỏ (F-102)"] -->|"Quay lại"| TT
  R -->|"Không"| C
```

### Yêu cầu

**Đầu trang**

| Mã | Yêu cầu |
|---|---|
| FR-031-01 | Mở tab mà chưa có kênh nào đang phát thì đầu trang hiện kênh hồ sơ xem gần nhất: logo, tên chương trình đang phát, nút Phát. App không tự phát và không tải hình của kênh. Mở từ đường dẫn chia sẻ cũng vậy, nhưng là kênh trong đường dẫn (F-101); đường dẫn tới một chương trình xem lại thì theo FR-033-12. |
| FR-031-02 | Hồ sơ chưa xem kênh nào, hoặc kênh gần nhất không còn, thì đầu trang hiện kênh miễn phí đầu tiên trong nhóm Tất cả. Kênh gần nhất của khách lưu trên máy. |
| FR-031-03 | Bấm một kênh trong lưới thì kênh phát ngay ở đầu trang, không mở trang mới. Kênh đầu tiên có hình trong 3 giây (NFR-02), đổi sang kênh khác thì có hình trong 2 giây (NFR-03). Trong lúc chờ, chỗ hình có logo và tên kênh vừa chọn.<br>Mở kênh từ banner, dải trang chủ, kết quả tìm kiếm hoặc thông báo thì app chuyển sang tab Truyền hình và kênh cũng phát ngay, quyền xem theo FR-031-06. Đầu trang có thêm nút quay lại: bấm thì về đúng chỗ cũ (FR-018-02), kênh thu nhỏ theo FR-031-12. Riêng mở từ đường dẫn chia sẻ thì chưa tự phát, theo FR-031-01. |
| FR-031-04 | Trình phát đứng yên ở đầu trang. Ngay bên dưới là hai mục Danh sách kênh và Lịch phát sóng (F-032), mỗi mục cuộn riêng. Đổi kênh thì vẫn ở mục đang mở. |
| FR-031-05 | Bấm nhanh nhiều kênh liên tiếp thì chỉ kênh bấm sau cùng được phát. Bấm lại kênh đang trực tiếp thì hình không ngắt; đang tua lại hoặc xem lại thì kênh về trực tiếp. |
| FR-031-06 | Bấm kênh cần gói mà chưa có gói phù hợp thì Màn quyền xem (F-072) hiện trên hình; còn phút xem thử thì phải bấm Xem thử mới bắt đầu xem và tính phút. Khách thì theo F-011; đăng nhập xong mà chưa có gói phù hợp thì vào xem thử luôn (FR-002-20). Đóng lại thì kênh phát trước đó vẫn phát. Gói hết hạn khi đang xem kênh thì xem hết chương trình đang chiếu rồi mới hiện Màn quyền xem (FR-072-12). |
| FR-031-07 | Lớp điều khiển theo F-044, thêm nút lưu kênh (F-036), và nút phụ đề ở kênh có phụ đề (F-106). |

**Nhãn trạng thái**

| Mã | Yêu cầu |
|---|---|
| FR-031-08 | Kênh luôn ở một trong ba trạng thái, nhãn chữ nằm cùng một chỗ: "Trực tiếp" kèm chấm đỏ; "Tua lại" kèm thời gian chậm (F-034); "Xem lại" kèm giờ và ngày phát sóng (F-033). |
| FR-031-09 | Trên trang, nhãn nằm ở hàng ngay dưới hình, cùng tên kênh và tên chương trình, lúc nào cũng thấy. Khi toàn màn hình, nhãn Trực tiếp hiện trong 5 giây đầu và mỗi khi có lớp điều khiển; nhãn Tua lại và Xem lại không tự ẩn. |
| FR-031-10 | Không ở trực tiếp thì cạnh nhãn luôn có nút Về trực tiếp, kể cả khi lớp điều khiển đã ẩn, trừ lúc khoá màn hình (F-047). Bấm một lần là kênh đó phát trực tiếp, có hình trong 2 giây. |
| FR-031-11 | Ở trạng thái Trực tiếp, hình chậm hơn hình mới nhất của hệ thống không quá 30 giây. Mạng yếu làm chậm hơn mức này thì khi hình chạy lại, app tự về trực tiếp. |

**Rời đi và quay lại**

| Mã | Yêu cầu |
|---|---|
| FR-031-12 | Rời tab, bấm quay lại hoặc rời app khi kênh đang phát thì kênh thu nhỏ theo F-102. Mục tự thu nhỏ trong Cài đặt đang tắt, hoặc sang tab Shorts (FR-102-07), thì kênh dừng, không thu nhỏ. |
| FR-031-13 | Quay lại tab khi kênh đang thu nhỏ thì về đúng trình phát, không ngắt hình. Kênh đang phát mà bị dừng vì rời tab thì đầu trang hiện kênh đó và nút Phát; bấm Phát thì xem trực tiếp, không xem từ chỗ đã rời. Người xem tự bấm dừng trước khi rời tab thì theo FR-034-08. |
| FR-031-14 | Kênh bị dừng mà không phải do người xem bấm dừng, như khoá máy hay có cuộc gọi (F-044), thì lúc chạy lại: đang trực tiếp thì vào trực tiếp, đang tua lại hoặc xem lại thì từ chỗ đang xem. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-031-01 | Mạng yếu làm hình chậm quá 30 giây, app tự về trực tiếp | Thông báo ngắn, tự ẩn sau 3 giây | Mạng vừa bị chậm. Kênh đã về trực tiếp. | Không có |
| TB-031-02 | Khách bấm kênh không miễn phí; mở từ thông báo hoặc đường dẫn thì khi bấm nút chính (FR-011-11) | Hộp hỏi | Theo TB-011-01 | Đăng nhập, Để sau |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-031-01 | Kênh không phát được, hoặc không xem được ở khu vực này | Câu báo và mã lỗi theo F-044, hiện ở chỗ hình | Thử lại, chọn kênh khác ngay bên dưới, gọi tổng đài (F-077) |
| ER-031-02 | Kênh mất tín hiệu, hoặc máy mất mạng | Theo F-107 | Theo F-107 |
| ER-031-03 | Kênh không còn, khi mở từ lời nhắc, đường dẫn hoặc danh sách cũ | Kênh này không còn trên MyTV. | Chọn kênh khác; app bỏ kênh này khỏi danh sách |
| ER-031-04 | Quá số máy xem cùng lúc | Theo F-074 | Theo F-074 |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Đầu trang Truyền hình | Kênh gần nhất chưa phát, có nút quay lại khi mở từ ngoài tab, kênh miễn phí cho người mới, đang tải kênh, trực tiếp, tua lại, xem lại, xem thử, lời mời đăng nhập, Màn quyền xem còn và hết phút xem thử, lỗi phát |
| Trình phát kênh toàn màn hình | Trực tiếp có và không có lớp điều khiển, tua lại có và không có lớp điều khiển, xem lại có và không có lớp điều khiển |

Trên iPad cầm ngang, trình phát ở phía trên cột bên trái, không chiếm cả bề ngang màn hình. Toàn màn hình trên iPad theo F-052.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-031-01 | 01 | Xem một kênh, tắt hẳn app, mở lại và vào tab Truyền hình | Đầu trang là kênh đó kèm nút Phát; không có hình hay tiếng cho tới khi bấm |
| AC-031-02 | 02 | Cài app mới, mở tab Truyền hình khi là khách | Đầu trang là một kênh miễn phí kèm nút Phát; bấm là xem được |
| AC-031-03 | 03 | Trên Wi-Fi mạnh, bấm lần lượt 10 kênh, quay bằng máy khác để đo | Từ kênh thứ hai, lần nào cũng có hình trong 2 giây (NFR-03); trong lúc chờ thấy đúng logo kênh vừa bấm |
| AC-031-04 | 04 | Đang xem một kênh, cuộn hết danh sách; sang mục Lịch phát sóng rồi đổi kênh | Hình đứng yên ở đầu trang; đổi kênh xong vẫn ở mục Lịch phát sóng, lịch là của kênh mới |
| AC-031-05 | 05 | Bấm thật nhanh năm kênh; sau đó bấm lại kênh đang phát; lùi 5 phút rồi bấm lại kênh đó | Chỉ kênh thứ năm phát; bấm lại thì hình không ngắt; đang tua lại thì về trực tiếp |
| AC-031-06 | 06 | Đang xem kênh miễn phí, bấm một kênh cần gói. Làm khi là khách, rồi khi đã đăng nhập mà hết phút xem thử. Mỗi lần đóng lời mời | Khách thấy TB-031-02; người đã đăng nhập thấy lời mời mua gói; đóng lại thì kênh miễn phí vẫn phát |
| AC-031-07 | 07 | Mở lớp điều khiển ở một kênh có phụ đề và một kênh không có | Cả hai có nút lưu kênh; chỉ kênh có phụ đề có nút phụ đề |
| AC-031-08 | 08, 09 | Trên trang, xem trực tiếp, rồi lùi 5 phút, rồi mở một chương trình hôm qua | Nhãn lần lượt là Trực tiếp có chấm đỏ, Tua lại có thời gian chậm, Xem lại có giờ và ngày; cả ba ở cùng một chỗ |
| AC-031-09 | 09, 10 | Toàn màn hình, lùi 5 phút, chờ lớp điều khiển ẩn, bấm Về trực tiếp; làm lại khi đang xem lại | Nhãn và nút vẫn còn khi lớp điều khiển ẩn; bấm một lần là về trực tiếp trong 2 giây |
| AC-031-10 | 11 | Hai máy cùng xem một kênh. Bóp mạng của một máy trong 1 phút rồi trả lại | Máy bị bóp mạng tự về trực tiếp, có TB-031-01; hai máy lệch nhau không quá 30 giây |
| AC-031-11 | 12, 13 | Bật tự thu nhỏ, đang xem thì sang tab Phim truyện rồi quay lại | Kênh thu nhỏ và phát tiếp; quay lại thì về trình phát ở đầu trang |
| AC-031-12 | 12, 13 | Tắt tự thu nhỏ, đang xem thì sang tab khác 5 phút rồi quay lại, bấm Phát | Kênh dừng khi rời tab; bấm Phát thì hình là trực tiếp |
| AC-031-13 | 02 | Mở đường dẫn tới một kênh đã bị gỡ | Thấy ER-031-03; danh sách kênh bên dưới vẫn dùng được |
| AC-031-14 | 14 | Đang trực tiếp thì khoá máy 5 phút, mở lại và bấm phát; làm lại khi đang xem lại ở phút 10 | Lần đầu là trực tiếp; lần sau chạy tiếp quanh phút 10 |
| AC-031-15 | 01 | Mở đường dẫn tới một kênh khi app đang tắt, rồi khi app đang phát kênh khác | Cả hai lần đầu trang là kênh trong đường dẫn kèm nút Phát, chưa có hình; bấm Phát thì xem trực tiếp |
| AC-031-16 | 06 | Chưa có gói, còn đủ phút xem thử, bấm một kênh cần gói, để yên 1 phút rồi bấm Xem thử | Trong 1 phút đó chỉ có Màn quyền xem, kênh không phát; bấm rồi mới có hình, số phút còn đủ 15 |
| AC-031-17 | 06 | Là khách, bấm một kênh cần gói, bấm Đăng nhập rồi đăng nhập bằng tài khoản chưa có gói, còn phút xem thử | Vào thẳng kênh vừa bấm và xem thử luôn, không phải bấm lại |
| AC-031-18 | 06 | Có gói, đang xem một kênh cần gói; cho gói hết hạn giữa chương trình đang chiếu rồi xem tiếp | Chương trình đang chiếu xem được tới hết, không ngắt; hết chương trình thì kênh dừng, hiện Màn quyền xem |
| AC-031-19 | 12, 13 | Bật tự thu nhỏ, đang xem một kênh thì sang tab Shorts 1 phút rồi quay lại | Kênh dừng, không có cửa sổ nhỏ; quay lại thì thấy kênh đó và nút Phát |
| AC-031-20 | 03, 12 | App đang mở, lần lượt mở một kênh miễn phí từ banner, một dải trang chủ, kết quả tìm kiếm và danh sách thông báo; mỗi lần xem 10 giây rồi bấm quay lại | Lần nào cũng sang tab Truyền hình và kênh phát ngay; quay lại thì về đúng chỗ cũ, kênh phát tiếp trong cửa sổ nhỏ |

## F-032 Lịch phát sóng

Người xem biết kênh đã phát gì, đang phát gì, sắp phát gì, và mở thẳng từ đó.

### Luồng chính

Bắt đầu khi người xem chọn mục Lịch phát sóng ở tab Truyền hình, hoặc bấm nút lịch khi toàn màn hình (F-035).

1. App mở lịch hôm nay của kênh đang ở đầu trang, cuộn sẵn tới chương trình đang phát.
2. Người xem cuộn, chọn ngày khác, hoặc chọn kênh khác để xem lịch.
3. Người xem bấm một chương trình. App xem lại, phát trực tiếp, đặt nhắc hoặc nói lý do, tuỳ trạng thái của chương trình.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở Lịch phát sóng, kể cả khi là khách"] --> B{"Tải được lịch?"}
  B -->|"Hệ thống lỗi"| E1["ER-032-01"] -->|"Thử lại"| B
  B -->|"Mất mạng, có lịch đã lưu"| E2["ER-032-02"] --> C
  B -->|"Mất mạng, chưa có lịch"| E3["ER-032-03"] -->|"Có mạng lại"| B
  B -->|"Ngày không có lịch"| T4["TB-032-04"] -->|"Về hôm nay"| B
  B -->|"Kênh không có lịch"| T5["TB-032-05"] -->|"Chọn kênh khác"| B
  B -->|"Có"| C["Hôm nay, cuộn sẵn tới chương trình đang phát"]
  C -->|"Đổi ngày, đổi kênh của lịch"| B
  C -->|"Về trực tiếp"| TT["Phát trực tiếp (F-031)"]
  C -->|"Bấm chương trình"| D{"Trạng thái?"}
  D -->|"Đã phát, xem lại được"| XL["Xem lại (F-033)"] -->|"Về trực tiếp"| TT
  D -->|"Đã phát, quá hạn"| T1["TB-032-01"] --> C
  D -->|"Đã phát, kênh không có xem lại"| T2["TB-032-02"] --> C
  D -->|"Đã phát, không được phép vì bản quyền"| T3["TB-032-03"] --> C
  D -->|"Đang phát"| TT
  D -->|"Sắp phát"| N["Đặt nhắc hoặc bỏ nhắc (F-037)"] --> C
```

### Yêu cầu

**Kênh và ngày**

| Mã | Yêu cầu |
|---|---|
| FR-032-01 | Lịch mở ra là của kênh đang ở đầu trang. Nút chọn kênh ở đầu lịch cho xem lịch của kênh khác, kể cả kênh cần gói. Bấm một chương trình ở đó thì đầu trang mới chuyển sang kênh đó. Khách xem được lịch của mọi kênh. |
| FR-032-02 | Mở ra là hôm nay, cuộn sẵn tới chương trình đang phát, không phải tìm. Sau nửa đêm mà chương trình đang phát bắt đầu từ hôm qua thì mở Hôm qua, ở dòng đó. Kênh đang nghỉ thì cuộn tới chương trình sắp phát gần nhất. |
| FR-032-03 | Dải ngày ghi Hôm qua, Hôm nay, Ngày mai; ngày khác ghi thứ và ngày, ví dụ "T6 01/01". Số ngày trước và sau lấy từ hệ thống. |
| FR-032-04 | Đổi ngày, đổi kênh của lịch hay cuộn lịch đều không làm ngắt hình đang phát. |
| FR-032-05 | Mỗi dòng có giờ bắt đầu, tên chương trình và trạng thái. Chương trình chạy qua nửa đêm nằm ở ngày nó bắt đầu. |

**Bốn trạng thái của chương trình**

| Mã | Yêu cầu |
|---|---|
| FR-032-06 | Đã phát và xem lại được: có biểu tượng đồng hồ. Bấm thì xem lại (F-033). Chương trình vừa phát xong, bản xem lại chưa sẵn sàng, cũng hiện như vậy. |
| FR-032-07 | Đã phát nhưng không xem lại được: chữ mờ, không có biểu tượng đồng hồ. Bấm thì hình đang phát giữ nguyên và app nói lý do: quá hạn, kênh không có xem lại, hoặc bản quyền. |
| FR-032-08 | Đang phát: dòng nổi bật, có chấm đỏ, chữ "Đang phát" và thanh phần đã qua. Bấm thì kênh phát trực tiếp (F-031). |
| FR-032-09 | Sắp phát: có nút chuông. Bấm vào dòng hoặc nút chuông thì đặt nhắc, bấm lần nữa thì bỏ nhắc (F-037). |

**Luôn đúng giờ**

| Mã | Yêu cầu |
|---|---|
| FR-032-10 | Tới giờ thì các dòng tự đổi trạng thái trong vòng 1 phút, không phải tải lại. Người đang cuộn ở chỗ khác không bị kéo về. |
| FR-032-11 | Chương trình người xem đang xem có chữ "Đang xem", khác với chữ "Đang phát". |
| FR-032-12 | Khi dòng đang phát không còn trong tầm nhìn, hoặc lịch đang ở ngày khác, kênh khác, thì có nút Về trực tiếp nổi trên lịch. Bấm một lần thì lịch về dòng đang phát của kênh ở đầu trang, ngày theo FR-032-02, và kênh đó phát trực tiếp. |
| FR-032-13 | App giữ lịch đã tải gần nhất của từng kênh để xem khi mất mạng, và tải lại lịch mỗi khi mở mục này. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-032-01 | Bấm chương trình đã quá hạn xem lại | Thông báo ngắn, tự ẩn sau 3 giây | Chương trình này đã quá hạn xem lại. | Không có |
| TB-032-02 | Bấm chương trình đã phát của kênh không có xem lại | Thông báo ngắn, tự ẩn sau 3 giây | Kênh này không có xem lại. | Không có |
| TB-032-03 | Bấm chương trình đã phát mà bản quyền không cho xem lại | Thông báo ngắn, tự ẩn sau 3 giây | Chương trình này không xem lại được vì bản quyền. | Không có |
| TB-032-04 | Ngày đang chọn không có lịch | Màn trống | Chưa có lịch phát sóng cho ngày 30/12. Chọn ngày khác. | Về hôm nay |
| TB-032-05 | Kênh không có lịch ngày nào | Màn trống | Kênh này chưa có lịch phát sóng. | Chọn kênh khác |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-032-01 | Không tải được lịch | Chưa tải được lịch phát sóng. | Thử lại; kênh vẫn phát |
| ER-032-02 | Mất mạng, máy có lịch đã lưu | Không có kết nối mạng. Đây là lịch lưu lúc 18:30. | Xem lịch đã lưu; có mạng thì app tự cập nhật |
| ER-032-03 | Mất mạng, máy chưa có lịch của kênh này | Không có kết nối mạng. | Thử lại, mở Tải xuống (NFR-10) |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Lịch phát sóng | Đang tải, hôm nay, ngày đã qua, ngày sắp tới, ngày không có lịch, kênh không có lịch, lịch của kênh khác, nút Về trực tiếp đang nổi, không tải được, mất mạng có lịch đã lưu |
| Dòng chương trình | Đã phát xem lại được, đã phát không xem lại được, đang phát, sắp phát chưa đặt nhắc, sắp phát đã đặt nhắc, đang xem, tên dài hai dòng |

Trên iPad cầm ngang, lịch luôn hiện ở cột bên phải, không phải chọn mục.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-032-01 | 01 | Là khách, đang xem kênh miễn phí, dùng nút chọn kênh để mở lịch một kênh cần gói | Thấy đủ lịch, không có lời mời nào; kênh miễn phí vẫn phát |
| AC-032-02 | 02 | Mở mục Lịch phát sóng lúc 20:00 | Thấy ngay dòng đang phát, không phải cuộn |
| AC-032-03 | 03, 04 | Bấm lần lượt mọi ngày trong dải ngày khi kênh đang phát | Hình và tiếng không ngắt; ngày ghi đúng dạng; ngày không có lịch hiện TB-032-04 |
| AC-032-04 | 01, 08 | Trong lịch của một kênh khác, bấm dòng Đang phát | Đầu trang chuyển sang kênh đó và phát trực tiếp |
| AC-032-05 | 05 | Xem một chương trình bắt đầu lúc 23:30 và kết thúc lúc 00:30 | Nằm ở ngày bắt đầu, không nằm ở ngày hôm sau |
| AC-032-06 | 06, 11 | Bấm một chương trình có biểu tượng đồng hồ | Chương trình đó phát từ đầu; dòng đó ghi Đang xem, dòng Đang phát vẫn ở chỗ của nó |
| AC-032-07 | 07 | Bấm một chương trình quá hạn, một chương trình đã phát ở kênh không có xem lại, một chương trình bị chặn vì bản quyền | Hình đang phát giữ nguyên; thấy lần lượt TB-032-01, TB-032-02, TB-032-03 |
| AC-032-08 | 08 | Đang xem lại, bấm dòng Đang phát | Kênh phát trực tiếp, nhãn đổi thành Trực tiếp |
| AC-032-09 | 09 | Bấm chuông ở một chương trình tối nay, rồi bấm lần nữa | Chuông đổi dạng rồi về như cũ |
| AC-032-10 | 10 | Để lịch mở, cuộn lên đầu ngày, chờ qua giờ đổi chương trình | Chỗ đang cuộn giữ nguyên; cuộn xuống thấy dấu Đang phát đã sang dòng mới |
| AC-032-11 | 12 | Đang xem lại, chọn Hôm qua, bấm Về trực tiếp | Một lần bấm: lịch về hôm nay, đúng dòng đang phát, kênh phát trực tiếp |
| AC-032-12 | 13 | Mở lịch một kênh, tắt mạng, tắt app rồi mở lại lịch kênh đó, rồi mở lịch một kênh chưa xem bao giờ | Kênh đầu có lịch đã lưu và ER-032-02; kênh sau thấy ER-032-03 |
| AC-032-13 | 13 | Làm cho hệ thống lịch trả lỗi khi kênh đang phát, rồi chạy lại và bấm Thử lại | Thấy ER-032-01, kênh vẫn phát; sau đó có lịch |
| AC-032-14 | 02, 12 | Lúc 00:10, mở lịch một kênh có chương trình chạy từ 23:30 tới 00:30; chọn Ngày mai rồi bấm Về trực tiếp | Cả hai lần thấy ngay dòng đang phát, ở ngày Hôm qua |
| AC-032-15 | 02 | Mở lịch một kênh lúc kênh đó đang nghỉ phát sóng | Thấy ngay chương trình sắp phát gần nhất, không dòng nào ghi Đang phát |

## F-033 Xem lại chương trình đã phát

Người xem mở lại một chương trình đã phát xong, trong 1 ngày hoặc 3 ngày tuỳ kênh.

### Luồng chính

Bắt đầu khi người xem bấm một chương trình có biểu tượng đồng hồ trong lịch phát sóng (F-032), hoặc mở đường dẫn chia sẻ của chương trình đó (F-101) rồi bấm Phát.

1. App kiểm quyền xem kênh và hạn xem lại.
2. Chương trình phát từ đầu, có nhãn Xem lại và nút Về trực tiếp.
3. Hết chương trình thì app phát chương trình kế tiếp của kênh, cho tới khi kịp trực tiếp.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm chương trình đã phát trong lịch; đầu lịch có TB-033-01 hoặc TB-033-02"] --> Q{"Quyền xem kênh (F-072)?"}
  DD["Mở đường dẫn tới chương trình (F-101)"] -->|"Hiện tên, giờ phát, chưa tự phát; bấm Phát"| Q
  Q -->|"Khách, kênh không miễn phí"| M1["Mời đăng nhập (F-011)"] -->|"Để sau"| CU["Hình đang phát giữ nguyên"]
  Q -->|"Chưa có gói phù hợp"| M2["Màn quyền xem (F-072)"] -->|"Đóng"| CU
  M2 -->|"Còn phút, bấm Xem thử"| XT["Xem thử (F-103)"] --> H
  Q -->|"Miễn phí, hoặc có gói"| H{"Còn hạn? 24 giờ hoặc 72 giờ, tuỳ kênh"}
  H -->|"Hết hạn"| E1["ER-033-01"] --> CU
  H -->|"Còn, bản xem lại chưa có"| E2["ER-033-02"] -->|"Thử lại"| H
  H -->|"Còn"| P["Phát, nhãn Xem lại, nút Về trực tiếp"]
  P -->|"Không phát được"| E3["ER-033-03"] -->|"Thử lại"| P
  P -->|"Mất mạng"| E4["ER-033-04"] -->|"Có mạng lại"| P
  P -->|"Hết hạn khi đang xem"| T3["TB-033-03, xem nốt"] --> P
  P -->|"Về trực tiếp"| TT["Trực tiếp (F-031)"]
  P -->|"Hết chương trình"| K{"Chương trình kế tiếp?"}
  P -->|"Hết chương trình, đang tắt Tự phát tập kế"| D
  K -->|"Đã phát, xem lại được"| KQ{"Kiểm lại quyền xem, nhãn độ tuổi"} -->|"Được xem"| T4["TB-033-04"] --> P
  KQ -->|"Gói hết hạn, cần mã khoá, khách gặp T16, T18"| CH["Không tự sang: Màn quyền xem, hỏi mã, mời đăng nhập"]
  K -->|"Đã phát, không cho xem lại"| B["Bỏ qua, xét chương trình sau nữa"] --> K
  K -->|"Đang phát, còn quyền xem kênh"| T5["TB-033-05"] --> TT
  K -->|"Không có, kênh nghỉ phát sóng"| D
  K -->|"Đã tự sang ba lần, không ai chạm"| HO["Hỏi còn xem không (F-099)"]
  HO -->|"Còn xem"| P
  HO -->|"Không trả lời"| D["Dừng, còn nút Về trực tiếp"]
```

### Yêu cầu

**Kênh và hạn xem lại**

| Mã | Yêu cầu |
|---|---|
| FR-033-01 | Kênh nào xem lại được, trong 1 ngày hay 3 ngày, lấy từ hệ thống (NFR-27). Hạn tính từ lúc chương trình phát xong: 24 giờ với kênh 1 ngày, 72 giờ với kênh 3 ngày. |
| FR-033-02 | Kênh xem lại được có biểu tượng đồng hồ trên thẻ kênh (F-030). Đầu lịch phát sóng của kênh ghi rõ xem lại được trong mấy ngày. |
| FR-033-03 | Xem lại dùng chung quyền xem với kênh: kênh cần gói theo F-072, khách theo F-011, xem thử theo F-103. Còn phút xem thử thì phải bấm Xem thử trên Màn quyền xem mới bắt đầu, như FR-031-06. |

**Khi đang xem lại**

| Mã | Yêu cầu |
|---|---|
| FR-033-04 | Chương trình phát từ đầu, ở đúng trình phát của kênh, có hình trong 3 giây (NFR-02). Đã xem dở thì xem tiếp theo F-044. |
| FR-033-05 | Nhãn Xem lại ghi giờ và ngày phát sóng, ví dụ "Xem lại, 15:30 ngày 29/12". Nút Về trực tiếp theo F-031. |
| FR-033-06 | Thanh thời gian dài đúng bằng chương trình. Dừng bao lâu cũng được, lùi và tới tự do, đổi tốc độ theo F-046. |
| FR-033-07 | Đang xem mà hết hạn thì vẫn xem nốt, kể cả dừng và tua. Rời chương trình rồi mở lại thì không xem được nữa. Thu nhỏ, khoá máy, sang app khác hay mất mạng rồi xem tiếp thì chưa tính là rời. |
| FR-033-08 | Đang xem lại mà đổi sang kênh khác thì kênh mới phát trực tiếp. |

**Khi hết chương trình**

| Mã | Yêu cầu |
|---|---|
| FR-033-09 | Hết chương trình thì tự phát chương trình kế tiếp của kênh từ đầu, vẫn ở trạng thái Xem lại. Chương trình không cho xem lại thì bỏ qua. Mục Tự phát tập kế trong Cài đặt đang tắt (FR-076-02) thì hình dừng ở cuối chương trình, nút Về trực tiếp vẫn còn.<br>Trước khi tự sang, app kiểm lại chương trình kế như lúc bấm phát. Gói đã hết hạn thì không tự sang, hiện Màn quyền xem (F-072). Nhãn từ mức khoá trở lên thì hỏi mã trước (F-017). Khách gặp nhãn T16, T18 thì được mời đăng nhập (FR-011-04). Trong lúc chờ, hình dừng ở cuối chương trình vừa xem. |
| FR-033-10 | Chương trình kế tiếp là chương trình đang phát thì kênh chuyển sang trực tiếp, nhãn đổi thành Trực tiếp; trước khi chuyển cũng kiểm quyền xem như FR-033-09. Sau đó kênh nghỉ phát sóng thì hình dừng ở cuối chương trình, nút Về trực tiếp vẫn còn. |
| FR-033-11 | Tự sang ba chương trình liên tiếp mà không ai chạm máy thì app hỏi còn xem không, theo FR-099-04. |

**Mở từ đường dẫn chia sẻ**

| Mã | Yêu cầu |
|---|---|
| FR-033-12 | Mở đường dẫn tới một chương trình xem lại (F-101) thì app mở kênh đó ở trạng thái Xem lại: đầu trang có tên, giờ và ngày phát của chương trình, kèm nút Phát, chưa tự phát. Bấm Phát thì chương trình chạy từ đầu, hoặc từ chỗ đang xem dở. Quyền xem theo F-072, khách theo FR-011-11. Chương trình đã hết hạn thì theo ER-101-02. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-033-01 | Mở lịch của kênh xem lại được 1 ngày | Dải báo, ở đầu lịch | Kênh này xem lại được trong 1 ngày. | Không có |
| TB-033-02 | Mở lịch của kênh xem lại được 3 ngày | Dải báo, ở đầu lịch | Kênh này xem lại được trong 3 ngày. | Không có |
| TB-033-03 | Chương trình hết hạn khi đang xem | Thông báo ngắn, tự ẩn sau 5 giây | Chương trình vừa hết hạn xem lại. Bạn vẫn xem nốt được lần này. | Không có |
| TB-033-04 | Tự sang chương trình kế tiếp | Thông báo ngắn, tự ẩn sau 3 giây | Tiếp theo: Thời sự, phát lúc 19:00 ngày 29/12. | Không có |
| TB-033-05 | Xem tới chương trình đang phát | Thông báo ngắn, tự ẩn sau 3 giây | Bạn đã xem kịp giờ phát. Kênh chuyển sang trực tiếp. | Không có |

Câu hỏi còn xem không theo F-099.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-033-01 | Chương trình đã hết hạn, khi mở lại sau lúc rời đi, hoặc bấm từ lịch chưa kịp cập nhật | Chương trình này đã quá hạn xem lại. | Chọn chương trình khác, Về trực tiếp; app cập nhật lịch |
| ER-033-02 | Chương trình vừa phát xong, bản xem lại chưa có | Bản xem lại đang được chuẩn bị. Thử lại sau ít phút. | Thử lại, tua lại trên kênh (F-034) |
| ER-033-03 | Bản xem lại không phát được | Câu báo và mã lỗi theo F-044 | Thử lại, chọn chương trình khác, Về trực tiếp |
| ER-033-04 | Máy mất mạng khi đang xem lại | Theo F-107 | Theo F-107; có mạng thì phát tiếp từ chỗ đang xem |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát kênh, trên trang và toàn màn hình | Mở từ đường dẫn chưa phát, đang xem lại, đang dừng, vừa hết hạn, vừa sang chương trình kế tiếp, vừa về trực tiếp, hỏi còn xem không, bản xem lại chưa có, không phát được |
| Đầu lịch phát sóng | Kênh 1 ngày, kênh 3 ngày, kênh không có xem lại |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-033-01 | 01, 02 | Mở lịch một kênh 1 ngày và một kênh 3 ngày; ở mỗi kênh tìm chương trình phát xong cách đây 23 giờ, 25 giờ, 71 giờ, 73 giờ | Kênh 1 ngày: chỉ chương trình 23 giờ có đồng hồ. Kênh 3 ngày: 23, 25 và 71 giờ có đồng hồ. Đầu lịch ghi đúng 1 ngày, 3 ngày |
| AC-033-02 | 03 | Bấm một chương trình đã phát của kênh cần gói: khi là khách, khi chưa có gói và còn phút xem thử, khi có gói | Lần lượt: lời mời đăng nhập; Màn quyền xem, bấm Xem thử mới phát; phát ngay, xem trọn |
| AC-033-03 | 04 | Xem lại tới phút 10, về trực tiếp, rồi bấm lại chương trình đó | Lần đầu phát từ đầu, có hình trong 3 giây; lần sau phát tiếp quanh phút 10 |
| AC-033-04 | 05 | Mở chương trình phát lúc 15:30 hôm qua, rồi bấm Về trực tiếp | Nhãn ghi Xem lại, đúng giờ và ngày; một lần bấm là về trực tiếp |
| AC-033-05 | 06 | Khi đang xem lại, dừng 5 phút, tua tới cuối, chọn tốc độ 1,5 | Phát tiếp đúng chỗ dừng; tua được cả hai chiều; tốc độ đổi |
| AC-033-06 | 07 | Mở một chương trình còn 2 phút là hết hạn, xem qua giờ hết hạn, dừng rồi phát tiếp, sau đó rời đi và mở lại | Thấy TB-033-03 và vẫn xem được; mở lại thì thấy ER-033-01 |
| AC-033-07 | 08 | Đang xem lại kênh này, bấm một kênh khác trong danh sách | Kênh kia phát trực tiếp |
| AC-033-08 | 09 | Tua tới cuối một chương trình mà ngay sau nó là một chương trình bị chặn vì bản quyền | App bỏ qua chương trình bị chặn, phát chương trình sau đó, có TB-033-04 |
| AC-033-09 | 10 | Xem lại chương trình ngay trước chương trình đang phát, để chạy hết | Kênh sang trực tiếp, có TB-033-05, nhãn là Trực tiếp |
| AC-033-10 | 11 | Để máy tự chạy qua ba chương trình ngắn, không chạm | App hỏi còn xem không; không trả lời thì dừng |
| AC-033-11 | 04 | Bấm một chương trình vừa phát xong 1 phút trước, khi hệ thống chưa có bản xem lại | Thấy ER-033-02; vài phút sau bấm Thử lại thì xem được |
| AC-033-12 | 04 | Đang xem lại ở phút 10, tắt mạng 1 phút rồi bật | Thấy báo mất mạng của F-107; sau đó phát tiếp quanh phút 10, vẫn là Xem lại |
| AC-033-13 | 07 | Khi chương trình còn 1 phút là hết hạn, bấm dừng, sang app khác 10 phút rồi quay lại và bấm phát | Vẫn xem nốt được, không thấy ER-033-01 |
| AC-033-14 | 10 | Xem lại chương trình cuối cùng trước giờ kênh nghỉ, để chạy hết khi kênh đang nghỉ; bấm Về trực tiếp | Hình dừng ở cuối, không tự sang gì khác; bấm Về trực tiếp thì thấy màn kênh nghỉ của F-107 |
| AC-033-15 | 12 | Mở đường dẫn tới một chương trình xem lại còn hạn, bấm Phát; xem tới phút 10 rồi mở lại đường dẫn, bấm Phát | Đầu trang ở trạng thái Xem lại, đúng tên và giờ phát, chưa có hình hay tiếng cho tới khi bấm; lần đầu phát từ đầu, lần sau quanh phút 10 |
| AC-033-16 | 09 | Bật khoá từ T16, xem lại một chương trình nhãn P để chạy hết, chương trình kế có nhãn T16; làm lại khi là khách | Hình dừng ở cuối, chương trình T16 chưa phát; tài khoản có khoá thì hỏi mã, nhập đúng mới phát; khách thì được mời đăng nhập |
| AC-033-17 | 09 | Cho gói hết hạn khi đang xem lại một chương trình của kênh cần gói, để chạy hết | Xem được tới hết chương trình đó; app không tự sang, hiện Màn quyền xem |
| AC-033-18 | 09 | Tắt mục Tự phát tập kế trong Cài đặt, xem lại một chương trình để chạy hết | Hình dừng ở cuối, không sang chương trình kế; nút Về trực tiếp vẫn còn |

## F-034 Tua lại kênh đang phát

Người xem lùi lại trong vòng 2 giờ trên kênh đang phát, hoặc dừng kênh rồi xem tiếp.

### Luồng chính

Bắt đầu khi người xem đang xem trực tiếp một kênh.

1. Người xem kéo thanh thời gian sang trái, bấm lùi 10 giây, hoặc bấm dừng.
2. Kênh chuyển sang trạng thái Tua lại, nhãn ghi đang chậm bao lâu.
3. Người xem bấm Về trực tiếp để xem đúng lúc phát sóng.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở một kênh được xem (F-031, F-072)"] --> Q{"Kênh cho tua lại?"}
  Q -->|"Cho"| TT["Trực tiếp"]
  Q -->|"Không cho"| KT["Trực tiếp, thanh thời gian và nút lùi mờ"]
  KT -->|"Bấm thanh hoặc nút lùi"| E1["ER-034-01"] --> KT
  KT -->|"Bấm dừng"| KD["Đang dừng"] -->|"Phát tiếp"| T3["TB-034-03, phát từ trực tiếp"] --> KT
  TT -->|"Kéo sang trái, lùi 10 giây"| T{"Tải được đoạn đó?"}
  T -->|"Được"| TL["Tua lại: nhãn ghi thời gian chậm, nút Về trực tiếp"]
  T -->|"Không"| E2["ER-034-02, hình giữ ở chỗ cũ"] -->|"Thử lại"| T
  E2 -->|"Về trực tiếp"| TT
  TL -->|"Kéo, lùi, tới"| T
  TL -->|"Lùi khi đã ở mốc xa nhất"| T2["TB-034-02"] --> TL
  TT -->|"Bấm dừng"| DU["Đang dừng, thời gian chậm tăng dần; sang tab khác, app khác hay khoá máy vẫn giữ chỗ dừng"]
  TL -->|"Bấm dừng"| DU
  DU -->|"Phát tiếp"| G{"Chỗ dừng còn trong 2 giờ?"}
  G -->|"Còn"| TL
  G -->|"Không"| XN["Phát từ mốc xa nhất, TB-034-01"] --> TL
  TL -->|"Về trực tiếp, kéo hết sang phải, tới cho kịp"| TT
  TL -->|"Máy mất mạng"| E3["ER-034-03"] -->|"Có mạng lại"| G
  TL -->|"Đổi kênh"| A
  TL -->|"Bấm chương trình đã phát trong lịch"| XL["Xem lại (F-033)"]
  TL -->|"Chưa có gói, hết phút xem thử"| HT["Theo F-103"]
```

### Yêu cầu

**Thanh thời gian**

| Mã | Yêu cầu |
|---|---|
| FR-034-01 | Đầu phải của thanh là trực tiếp, đầu trái là 2 giờ trước. Kênh chưa có đủ 2 giờ thì đầu trái là mốc xa nhất đang có. |
| FR-034-02 | Kéo sang trái hoặc bấm lùi 10 giây là vào tua lại. Trong lúc kéo, app hiện giờ phát sóng ở điểm đang kéo, ví dụ 19:42, và tên chương trình lúc đó; thả tay mới tua. |
| FR-034-03 | Trên thanh có vạch ở chỗ đổi chương trình. Tua qua vạch sang chương trình trước vẫn được, kể cả khi kênh không có xem lại (F-033). |
| FR-034-04 | Nhãn ghi thời gian chậm hơn trực tiếp, ví dụ "Tua lại, chậm 12 phút"; dưới 1 phút thì ghi giây. |
| FR-034-05 | Về trực tiếp bằng một trong ba cách: bấm Về trực tiếp (F-031), kéo thanh hết sang phải, hoặc bấm tới 10 giây cho tới khi kịp. Không tua được quá trực tiếp. |

**Dừng kênh đang phát**

| Mã | Yêu cầu |
|---|---|
| FR-034-06 | Bấm dừng thì hình đứng, nhãn đổi thành Tua lại và thời gian chậm tăng dần. Phát tiếp thì chạy từ chỗ dừng. |
| FR-034-07 | Dừng quá 2 giờ, hoặc dừng khi đang tua lại tới mức chỗ dừng đã cách trực tiếp quá 2 giờ, thì phát tiếp từ mốc xa nhất còn được, và app nói rõ. |
| FR-034-08 | Người xem tự bấm dừng rồi sang tab khác trong app, sang app khác hoặc khoá máy, khi quay lại thì hình vẫn ở chỗ dừng, tính theo FR-034-07. App đã bị tắt hẳn thì theo F-031. |
| FR-034-09 | Đang tua lại hoặc đang dừng mà đổi kênh thì kênh mới phát trực tiếp. Quay về kênh cũ cũng là trực tiếp. |

**Kênh không cho tua**

| Mã | Yêu cầu |
|---|---|
| FR-034-10 | Kênh nào cho tua lấy từ hệ thống. Kênh không cho tua thì thanh thời gian và nút lùi mờ đi; bấm vào thì app nói lý do, hình vẫn trực tiếp. |
| FR-034-11 | Kênh không cho tua vẫn dừng được. Phát tiếp thì từ trực tiếp, và app nói rõ. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-034-01 | Phát tiếp khi chỗ dừng đã cách trực tiếp quá 2 giờ | Thông báo ngắn, tự ẩn sau 5 giây | Chỉ tua lại được trong 2 giờ. Đang phát từ 18:05. | Không có |
| TB-034-02 | Bấm lùi khi đã ở mốc xa nhất | Thông báo ngắn, tự ẩn sau 3 giây | Đây là mốc xa nhất tua lại được. | Không có |
| TB-034-03 | Phát tiếp sau khi dừng ở kênh không cho tua | Thông báo ngắn, tự ẩn sau 3 giây | Kênh này không tua lại được nên phát từ trực tiếp. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-034-01 | Bấm thanh thời gian hoặc nút lùi ở kênh không cho tua | Kênh này không cho tua lại vì bản quyền. | Xem trực tiếp; xem lại từ lịch nếu kênh có (F-033) |
| ER-034-02 | Không tải được đoạn vừa tua tới | Chưa tua được tới 19:42. | Thử lại, Về trực tiếp |
| ER-034-03 | Máy mất mạng khi đang tua lại | Theo F-107 | Theo F-107; có mạng thì phát tiếp từ chỗ đang xem, quá 2 giờ thì theo FR-034-07 |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát kênh, trên trang và toàn màn hình | Trực tiếp, đang kéo có giờ và tên chương trình, tua lại, đang dừng, ở mốc xa nhất, kênh chưa đủ 2 giờ, kênh không cho tua, không tải được đoạn vừa tua tới |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-034-01 | 01, 02 | Lúc 20:00, kéo thanh hết sang trái, giữ rồi thả | Khi giữ thấy giờ quanh 18:00 và tên chương trình lúc đó, hình chưa đổi; thả tay mới đổi |
| AC-034-02 | 03 | Tua về trước một vạch, trên kênh không có xem lại | Chương trình trước đó phát được |
| AC-034-03 | 04, 05 | Bấm lùi 10 giây sáu lần, rồi kéo tới 12 phút trước; bấm Về trực tiếp | Nhãn lần lượt ghi chậm quanh 1 phút, quanh 12 phút; một lần bấm là về trực tiếp |
| AC-034-04 | 05 | Lùi 30 giây rồi bấm tới 10 giây năm lần; làm lại bằng cách kéo hết sang phải | Cả hai lần về trực tiếp, nhãn đổi lại, không tua quá được |
| AC-034-05 | 06 | Dừng kênh 3 phút rồi phát tiếp | Khi dừng, thời gian chậm tăng dần; phát tiếp đúng cảnh lúc dừng, nhãn ghi chậm quanh 3 phút |
| AC-034-06 | 07, 08 | Bấm dừng lúc 18:00, khoá máy, mở lại lúc 20:05 và bấm phát | Phát từ quanh 18:05, có TB-034-01 |
| AC-034-07 | 07 | Lùi về 1 giờ trước, dừng thêm 70 phút rồi phát tiếp | Phát từ quanh 2 giờ trước, có TB-034-01 |
| AC-034-08 | 08 | Bấm dừng, sang app khác 10 phút rồi quay lại | Hình vẫn ở chỗ dừng; phát tiếp thì chậm quanh 10 phút |
| AC-034-09 | 09 | Đang tua lại 20 phút, đổi sang kênh khác rồi quay về | Cả hai lần đều là Trực tiếp |
| AC-034-10 | 10 | Mở một kênh không cho tua, bấm vào thanh thời gian, rồi bấm nút lùi | Hình không ngắt; cả hai lần thấy ER-034-01 |
| AC-034-11 | 11 | Ở kênh không cho tua, dừng 1 phút rồi phát tiếp | Hình là trực tiếp, có TB-034-03 |
| AC-034-12 | 02 | Đang trực tiếp, chặn máy chủ phát rồi kéo về 30 phút trước | Thấy ER-034-02 kèm giờ vừa chọn; bấm Về trực tiếp thì xem tiếp được |
| AC-034-13 | 01 | Đang ở mốc xa nhất thì bấm lùi | Thấy TB-034-02, hình không nhảy |
| AC-034-14 | 08 | Bấm dừng, sang tab Phim truyện 3 phút rồi quay lại; bấm phát | Không có cửa sổ nhỏ; hình vẫn ở chỗ dừng; phát tiếp thì chậm quanh 3 phút, không về trực tiếp |

## F-035 Đổi kênh ngay trong trình phát

Người xem đổi kênh và xem lịch phát sóng mà không phải thoát toàn màn hình.

### Luồng chính

**Chọn trong bảng**, bắt đầu khi đang xem kênh toàn màn hình.

1. Người xem chạm vào hình, bấm Danh sách kênh hoặc Lịch phát sóng.
2. Bảng mở ở một bên. Hình vẫn phát.
3. Người xem chọn một kênh hoặc một chương trình. Nội dung đó phát ngay, vẫn toàn màn hình.

**Chuyển nhanh**, bắt đầu khi đang xem kênh toàn màn hình.

1. Người xem chạm vào hình, bấm Kênh trước hoặc Kênh sau.
2. Kênh liền kề trong nhóm đang chọn phát ngay.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Đang xem kênh toàn màn hình, chạm vào hình"] -->|"Danh sách kênh"| B{"Tải được danh sách?"}
  A -->|"Lịch phát sóng"| C{"Tải được lịch?"}
  A -->|"Kênh trước, Kênh sau"| N{"Nhóm còn kênh khác xem được?"}
  B -->|"Không"| E1["ER-035-01, hình vẫn phát"] -->|"Thử lại"| B
  C -->|"Không"| E2["ER-035-02, hình vẫn phát"] -->|"Thử lại"| C
  B -->|"Được"| BK["Bảng kênh, mở ở kênh đang phát"]
  C -->|"Được"| BL["Bảng lịch của kênh đang phát (F-032)"]
  BL -->|"Đã phát, xem lại được"| XL["Xem lại (F-033)"]
  BL -->|"Đang phát"| P
  BL -->|"Sắp phát"| NH["Đặt nhắc (F-037)"]
  N -->|"Không"| TAT["Hai nút tắt"]
  N -->|"Có, bỏ qua kênh cần gói chưa có"| P
  BK -->|"Bấm một kênh"| Q{"Quyền xem (F-072)?"}
  Q -->|"Khách, kênh không miễn phí"| M1["Mời đăng nhập (F-011)"]
  Q -->|"Chưa có gói phù hợp"| M2["Màn quyền xem (F-072)"]
  M1 -->|"Để sau"| CU["Kênh cũ vẫn phát, vẫn toàn màn hình"]
  M2 -->|"Đóng"| CU
  M2 -->|"Còn phút, bấm Xem thử (F-103)"| P
  Q -->|"Được xem"| P{"Kênh mới có hình?"}
  P -->|"Có, trong 2 giây"| OK["Phát trực tiếp, TB-035-01"]
  P -->|"Lỗi phát"| E3["ER-035-03"] -->|"Chọn kênh khác"| A
  P -->|"Mất tín hiệu, mất mạng"| E4["ER-035-04"] -->|"Chọn kênh khác"| A
```

### Yêu cầu

**Bảng kênh và bảng lịch**

| Mã | Yêu cầu |
|---|---|
| FR-035-01 | Lớp điều khiển toàn màn hình của kênh có bốn nút: Danh sách kênh, Lịch phát sóng, Kênh trước, Kênh sau. Nội dung không phải kênh thì không có. |
| FR-035-02 | Bảng mở ở một bên, chiếm không quá nửa bề ngang màn hình. Hình và tiếng không ngắt. Mỗi lần chỉ mở một bảng. |
| FR-035-03 | Bảng kênh mở ở nhóm đang chọn của F-030, cuộn sẵn tới kênh đang phát. Đổi nhóm trong bảng thì trang Truyền hình cũng đổi theo. |
| FR-035-04 | Chọn một kênh thì có hình trong 2 giây (NFR-03), vẫn toàn màn hình. Bảng còn mở để chọn tiếp, tự đóng sau 5 giây không ai chạm; chạm ra ngoài bảng thì đóng ngay. Đang bật VoiceOver thì bảng không tự đóng. |
| FR-035-05 | Bấm kênh cần gói mà chưa có gói phù hợp thì Màn quyền xem (F-072) hiện ngay trên hình, khách thì thấy lời mời theo F-011. Còn phút xem thử thì phải bấm Xem thử mới bắt đầu, như FR-031-06. Đóng lại thì kênh cũ vẫn phát, vẫn toàn màn hình. |
| FR-035-06 | Bảng lịch là lịch của kênh đang phát, mỗi trạng thái chương trình bấm vào thì theo F-032. Xem lại từ đây vẫn ở toàn màn hình. |

**Kênh trước, Kênh sau**

| Mã | Yêu cầu |
|---|---|
| FR-035-07 | Hai nút đi theo thứ tự kênh của nhóm đang chọn, hết thì vòng lại từ đầu. Kênh đang xem không thuộc nhóm đó thì đi theo nhóm Tất cả. |
| FR-035-08 | Hai nút bỏ qua kênh cần gói mà người xem chưa có gói, để chuyển nhanh không vướng lời mời. Nhóm không còn kênh nào khác xem được thì hai nút tắt. |
| FR-035-09 | Bấm liên tiếp thì tên kênh đổi ngay theo từng lần bấm; app chỉ tải hình của kênh cuối, sau khi ngừng bấm 0,5 giây. |

**Sau khi đổi kênh**

| Mã | Yêu cầu |
|---|---|
| FR-035-10 | Kênh mới luôn phát trực tiếp, kể cả khi kênh cũ đang tua lại hoặc xem lại. |
| FR-035-11 | Thoát toàn màn hình thì bảng đóng, trang Truyền hình đang ở đúng kênh vừa chọn. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-035-01 | Vừa đổi sang kênh mới khi toàn màn hình | Dải báo, tự ẩn sau 3 giây | VTV1. Đang phát: Thời sự. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-035-01 | Không tải được danh sách kênh | Chưa tải được danh sách kênh. | Thử lại ngay trong bảng; hình vẫn phát |
| ER-035-02 | Không tải được lịch | Chưa tải được lịch phát sóng. | Thử lại ngay trong bảng; hình vẫn phát |
| ER-035-03 | Kênh vừa chọn không phát được | Câu báo và mã lỗi theo F-044, vẫn toàn màn hình | Thử lại, Kênh trước, Kênh sau, mở Danh sách kênh |
| ER-035-04 | Kênh vừa chọn mất tín hiệu, hoặc máy mất mạng | Theo F-107, vẫn toàn màn hình | Theo F-107; vẫn đổi được kênh khác |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát kênh toàn màn hình | Lớp điều khiển có bốn nút, hai nút chuyển kênh đang tắt, đang chờ kênh mới có tên và logo, dải tên kênh, lời mời đăng nhập, Màn quyền xem |
| Bảng kênh | Đang tải, có kênh đang phát, có kênh cần gói, không tải được |
| Bảng lịch | Đang tải, đủ bốn trạng thái chương trình, không tải được |

iPad cầm dọc cũng mở bảng ở một bên. Có bàn phím rời thì giữ Command và bấm mũi tên lên là Kênh trước, Command và mũi tên xuống là Kênh sau; bấm riêng mũi tên lên, xuống thì chỉnh âm lượng theo F-045.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-035-01 | 01 | Mở lớp điều khiển toàn màn hình của một kênh, rồi của một phim | Kênh có đủ bốn nút; phim không có |
| AC-035-02 | 02, 03 | Đang xem kênh thứ 40 của nhóm Tất cả, mở Danh sách kênh, rồi mở Lịch phát sóng | Hình và tiếng không ngắt; thấy ngay kênh đang phát, không phải cuộn; mở bảng lịch thì bảng kênh đóng |
| AC-035-03 | 03, 11 | Trong bảng, đổi sang nhóm SCTV, chọn một kênh, thoát toàn màn hình | Trang Truyền hình ở nhóm SCTV, đang phát kênh vừa chọn, không còn bảng |
| AC-035-04 | 04 | Trên Wi-Fi mạnh, chọn lần lượt 10 kênh trong bảng, quay bằng máy khác để đo; rồi không chạm nữa | Lần nào cũng có hình trong 2 giây (NFR-03), không lần nào thoát toàn màn hình; bảng tự đóng sau 5 giây |
| AC-035-05 | 05 | Trong bảng, bấm một kênh cần gói, khi là khách rồi khi đã đăng nhập mà hết phút xem thử; mỗi lần đóng lời mời | Thấy đúng lời mời trên hình; đóng lại thì kênh cũ vẫn phát, vẫn toàn màn hình |
| AC-035-06 | 06 | Mở bảng lịch, bấm lần lượt một chương trình đã phát, chương trình đang phát, một chương trình sắp phát | Xem lại, về trực tiếp, đặt nhắc; cả ba lần vẫn toàn màn hình |
| AC-035-07 | 07 | Ở nhóm có năm kênh miễn phí, bấm Kênh sau năm lần, mỗi lần chờ có hình | Đi đủ năm kênh theo thứ tự rồi về kênh đầu |
| AC-035-08 | 08 | Là khách, ở nhóm Tất cả, bấm Kênh sau hai mươi lần | Không gặp lời mời nào; kênh nào cũng xem được |
| AC-035-09 | 09 | Bấm Kênh sau mười lần thật nhanh | Tên kênh đổi theo từng lần bấm; chỉ kênh cuối phát, có hình trong 2,5 giây sau lần bấm cuối |
| AC-035-10 | 10 | Đang tua lại 20 phút, bấm Kênh sau | Kênh mới là Trực tiếp, có TB-035-01 |
| AC-035-11 | 02 | Làm cho hệ thống không trả danh sách kênh, mở bảng; hệ thống chạy lại thì bấm Thử lại | Thấy ER-035-01, hình vẫn phát; sau đó có danh sách |
| AC-035-12 | 04 | Bật VoiceOver, mở Danh sách kênh, chờ 10 giây rồi chọn một kênh | Bảng vẫn mở; chọn được kênh, vẫn toàn màn hình |
| AC-035-13 | 05 | Chưa có gói, còn phút xem thử, bấm một kênh cần gói trong bảng, chờ 10 giây rồi bấm Xem thử | Trong lúc chờ chỉ có Màn quyền xem, phút xem thử không giảm; bấm rồi kênh mới phát, vẫn toàn màn hình |

## F-036 Kênh yêu thích

Người xem lưu những kênh hay xem vào nhóm Kênh truyền hình của bạn để mở lại nhanh.

### Luồng chính

**Lưu kênh**, bắt đầu khi người xem bấm dấu cộng trong trình phát kênh hoặc trên thẻ kênh.

1. Dấu cộng đổi thành dấu tích. App báo đã lưu.
2. Kênh nằm trong nhóm Kênh truyền hình của bạn, đứng đầu thanh nhóm (F-030).

**Sắp xếp**, bắt đầu khi người xem bấm Sắp xếp trong nhóm Kênh truyền hình của bạn.

1. Người xem kéo kênh lên, xuống, hoặc bỏ kênh.
2. Người xem bấm Xong. App lưu thứ tự mới.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm dấu cộng trong trình phát hoặc trên thẻ kênh"] --> K{"Đang là khách?"}
  K -->|"Khách"| M["TB-036-03"]
  M -->|"Để sau"| CU["Về chỗ cũ, kênh chưa được lưu"]
  M -->|"Đăng nhập xong"| L
  K -->|"Đã đăng nhập, có hay chưa có gói"| D{"Kênh đã lưu chưa?"}
  D -->|"Chưa"| L["Dấu tích hiện ngay, kênh vào cuối nhóm, TB-036-01"]
  D -->|"Rồi"| B["Dấu cộng hiện lại ngay, TB-036-02"]
  B -->|"Hoàn tác"| L2["Kênh về đúng vị trí cũ"]
  B -->|"Vừa bỏ kênh cuối cùng"| T["Nhóm ẩn, danh sách về Tất cả"]
  L -->|"Hệ thống lỗi"| E1["ER-036-01, dấu cộng như trước"] -->|"Thử lại"| D
  L -->|"Mất mạng"| E2["ER-036-02, dấu cộng như trước"] -->|"Có mạng, bấm lại"| D
  B -->|"Hệ thống lỗi, mất mạng"| E1
  N["Mở nhóm Kênh truyền hình của bạn"] -->|"Bấm Sắp xếp"| S["Kéo đổi chỗ, bỏ kênh"]
  S -->|"Xong"| O{"Lưu được?"}
  O -->|"Được"| OK["Thứ tự mới, dùng cả cho Kênh trước, Kênh sau"]
  O -->|"Không"| E3["ER-036-03, giữ bảng đang sửa"] -->|"Thử lại"| O
```

### Yêu cầu

**Lưu và bỏ lưu**

| Mã | Yêu cầu |
|---|---|
| FR-036-01 | Nút lưu kênh là dấu cộng, có trong lớp điều khiển của kênh và trên thẻ kênh. Đã lưu thì là dấu tích. VoiceOver đọc "Lưu kênh" hoặc "Bỏ lưu kênh". |
| FR-036-02 | Bấm thì dấu đổi ngay, ở cả hai chỗ, không chờ hệ thống. Bấm lại thì bỏ lưu. Hỏng thì dấu về như trước và app báo. |
| FR-036-03 | Kênh lưu theo hồ sơ, có trên mọi máy của hồ sơ đó. Hồ sơ khác trong tài khoản không thấy. |
| FR-036-04 | Kênh cần gói vẫn lưu được khi chưa có gói. Lúc bấm xem thì theo F-072. |
| FR-036-05 | Khách bấm lưu thì theo F-011. Đăng nhập xong thì kênh đó được lưu, không phải bấm lại. |

**Nhóm Kênh truyền hình của bạn**

| Mã | Yêu cầu |
|---|---|
| FR-036-06 | Kênh mới lưu nằm cuối nhóm. Bỏ kênh cuối cùng thì nhóm ẩn, danh sách chuyển về Tất cả. |
| FR-036-07 | Bấm Sắp xếp thì kéo được kênh tới chỗ mới và bỏ được nhiều kênh một lượt. Bấm Xong mới lưu; bấm Huỷ, hoặc rời đi khi chưa bấm Xong, thì như cũ. Kênh vừa được lưu ở máy khác trong lúc đang sắp xếp thì nằm cuối, không bị mất. Dùng VoiceOver thì có lệnh chuyển lên, chuyển xuống. |
| FR-036-08 | Thứ tự này cũng là thứ tự của Kênh trước, Kênh sau (F-035) khi đang ở nhóm này. |
| FR-036-09 | Kênh không còn trên MyTV thì tự mất khỏi nhóm. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-036-01 | Lưu xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã lưu VTV1 vào Kênh truyền hình của bạn. | Không có |
| TB-036-02 | Bỏ lưu xong | Thông báo ngắn, tự ẩn sau 5 giây | Đã bỏ VTV1 khỏi Kênh truyền hình của bạn. | Hoàn tác |
| TB-036-03 | Khách bấm lưu kênh | Hộp hỏi | Theo TB-011-02 | Đăng nhập, Để sau |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-036-01 | Hệ thống lỗi khi lưu hoặc bỏ lưu | Chưa cập nhật được kênh đã lưu. | Thử lại; dấu trên nút về như trước |
| ER-036-02 | Mất mạng khi bấm lưu | Cần có mạng để lưu kênh. | Bấm lại khi có mạng; dấu trên nút về như trước |
| ER-036-03 | Không lưu được thứ tự mới | Chưa lưu được thứ tự kênh. | Thử lại; phần đang sửa còn nguyên |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nút lưu kênh, trong trình phát và trên thẻ kênh | Chưa lưu, đã lưu |
| Nhóm Kênh truyền hình của bạn | Một kênh, nhiều kênh, đang sắp xếp, đang kéo một kênh, đang lưu thứ tự, không lưu được |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-036-01 | 01, 02 | Bấm dấu cộng trong trình phát, nhìn thẻ của kênh đó trong lưới; bấm hai lần liên tiếp thật nhanh ở kênh khác | Cả hai chỗ thành dấu tích ngay; kênh bấm hai lần thì trở lại chưa lưu |
| AC-036-02 | 02 | Làm cho hệ thống trả lỗi rồi bấm lưu | Dấu tích trở lại dấu cộng, thấy ER-036-01 |
| AC-036-03 | 02 | Tắt mạng rồi bấm lưu | Thấy ER-036-02; kênh không có trong nhóm |
| AC-036-04 | 03 | Lưu một kênh, mở máy khác cùng hồ sơ, rồi đổi sang hồ sơ khác | Máy kia có kênh đó; hồ sơ khác không có |
| AC-036-05 | 04 | Chưa có gói, lưu một kênh cần gói rồi bấm vào kênh đó trong nhóm | Lưu được; bấm xem thì theo quyền xem |
| AC-036-06 | 05 | Là khách, bấm lưu một kênh rồi đăng nhập; làm lại và bấm Để sau | Lần đầu kênh đã nằm trong nhóm; lần sau kênh chưa được lưu |
| AC-036-07 | 06 | Lưu ba kênh, rồi bỏ từng kênh khi đang ở nhóm này | Kênh lưu sau nằm cuối; bỏ hết thì nhóm mất, danh sách ở Tất cả |
| AC-036-08 | 06 | Bỏ kênh đứng giữa rồi bấm Hoàn tác | Kênh về đúng vị trí cũ |
| AC-036-09 | 07, 08 | Kéo kênh cuối lên đầu, bấm Xong, mở toàn màn hình và bấm Kênh sau | Đi theo thứ tự mới; tắt app mở lại vẫn thứ tự đó |
| AC-036-10 | 07 | Kéo đổi chỗ rồi bấm Huỷ; làm lại, cắt mạng rồi bấm Xong | Lần đầu thứ tự như cũ; lần sau thấy ER-036-03, phần đang sửa còn nguyên |
| AC-036-11 | 09 | Gỡ một kênh đã lưu khỏi hệ thống, mở lại tab | Kênh không còn trong nhóm, các kênh khác giữ thứ tự |
| AC-036-12 | 07 | Máy A đang sắp xếp thì máy B cùng hồ sơ lưu thêm một kênh; máy A bấm Xong | Hai máy cùng thứ tự máy A vừa xếp, kênh mới nằm cuối |
| AC-036-13 | 07 | Kéo đổi chỗ, chưa bấm Xong thì sang tab khác rồi quay lại | Thứ tự như trước khi kéo, không còn ở màn đang sắp xếp |

## F-037 Nhắc lịch chương trình

Người xem đặt nhắc để không lỡ chương trình hoặc sự kiện sắp phát. Tính năng này giữ luật nhắc lịch cho cả kênh truyền hình và sự kiện (F-024, F-056).

### Luồng chính

**Đặt nhắc**, bắt đầu khi người xem bấm hình chuông ở một chương trình sắp phát (F-032) hoặc một sự kiện sắp diễn ra.

1. Chưa hỏi quyền gửi thông báo lần nào thì app nói lý do rồi iOS hỏi.
2. App lưu lời nhắc. Hình chuông đổi dạng.
3. Trước giờ phát 5 phút, máy hiện thông báo.
4. Người xem bấm thông báo. App mở đúng kênh hoặc đúng trang sự kiện.

**Xem và xoá lời nhắc**, bắt đầu khi người xem bấm Lời nhắc ở đầu mục Lịch phát sóng.

1. App mở màn Lời nhắc của bạn, gần giờ nhất đứng trước.
2. Người xem xoá từng lời nhắc hoặc xoá tất cả.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm chuông, kể cả khi là khách hay chưa có gói"] --> B{"Đặt được không?"}
  B -->|"Đã đặt rồi"| X["Bỏ nhắc, TB-037-02"]
  B -->|"Còn dưới 5 phút"| M["TB-037-05"] -->|"Mở kênh"| Z
  B -->|"Đã đủ 50 lời nhắc"| E1["ER-037-01"] --> DS["Màn Lời nhắc của bạn: xoá từng cái, xoá tất cả (TB-037-11); trống thì TB-037-12"]
  B -->|"Máy không lưu được"| E2["ER-037-02"] -->|"Thử lại"| A
  B -->|"Được"| P{"Quyền thông báo của iOS?"}
  P -->|"Chưa hỏi lần nào"| H["TB-037-03, rồi iOS hỏi quyền"]
  H -->|"Cho phép, mục Nhắc lịch đang bật"| L["Đã lưu, TB-037-01"]
  H -->|"Từ chối, hoặc mục Nhắc lịch đang tắt"| T["Đã lưu. Quyền iOS tắt: TB-037-04, danh sách có TB-037-13. Bật quyền xong mà mục Nhắc lịch còn tắt: TB-037-14, danh sách có TB-037-19"]
  P -->|"Đã cho phép, mục Nhắc lịch đang bật"| L
  P -->|"Đang tắt, hoặc mục Nhắc lịch đang tắt"| T
  L --> K{"Mỗi lần mở app, so với lịch mới; nhiều thay đổi thì TB-037-10"}
  T --> K
  K -->|"Đổi giờ"| K1["Sửa giờ nhắc, TB-037-08; đã sát giờ thì TB-037-18; sự kiện thì TB-037-17"] --> G
  K -->|"Bị bỏ khỏi lịch, sự kiện bị huỷ"| K2["Xoá lời nhắc, TB-037-09; sự kiện thì TB-037-16"]
  K -->|"Sự kiện bị hoãn"| K3["Giữ lời nhắc, TB-037-15"] -->|"Có giờ mới"| K1
  K -->|"Không tải được lịch"| E3["ER-037-03, giữ giờ cũ"] --> G
  K -->|"Không đổi"| G["Trước giờ phát 5 phút"]
  G -->|"App đang đóng, có quyền"| N1["Thông báo iOS TB-037-06"] -->|"Bấm"| O
  G -->|"App đang mở"| N2["Dải báo TB-037-07"] -->|"Xem"| O{"Chương trình lúc này?"}
  O -->|"Sắp phát, đang phát"| Z["Mở kênh (F-031) hoặc trang sự kiện (F-056); quyền xem theo F-072, khách theo FR-011-11"]
  O -->|"Đã phát xong"| E4["ER-037-04"] --> Z2["Xem lại (F-033), hoặc xem kênh"]
  O -->|"Đã dời giờ"| E5["ER-037-05; sự kiện thì trang sự kiện hiện giờ mới, hoặc câu báo hoãn, huỷ"] --> Z
  O -->|"Kênh không còn, hoặc hồ sơ không được xem"| E6["Kênh không còn: ER-037-06. Hồ sơ: theo F-016, F-017"]
```

### Yêu cầu

**Đặt và bỏ nhắc**

| Mã | Yêu cầu |
|---|---|
| FR-037-01 | Mọi chương trình sắp phát và sự kiện sắp diễn ra có nút hình chuông. Khách dùng được, không cần đăng nhập. Kênh cần gói cũng đặt nhắc được khi chưa có gói. |
| FR-037-02 | Bấm một lần là đặt, chuông đổi dạng và có chữ "Đã đặt nhắc". Bấm lần nữa là bỏ. |
| FR-037-03 | Còn dưới 5 phút là tới giờ thì app không đặt nhắc mà mời mở kênh luôn. |
| FR-037-04 | Một máy giữ tối đa 50 lời nhắc chưa tới giờ. |

**Quyền gửi thông báo**

| Mã | Yêu cầu |
|---|---|
| FR-037-05 | App chỉ xin quyền thông báo ở một trong hai lúc, tuỳ lúc nào tới trước: khi người xem đặt lời nhắc đầu tiên, sau một câu nói rõ để làm gì (NFR-23); hoặc khi người xem bấm Cho phép trong Cài đặt (F-076). iOS đã hỏi ở một chỗ thì chỗ kia không hỏi nữa: đã cho phép thì đặt nhắc xong ngay, đã từ chối thì theo FR-037-06. |
| FR-037-06 | Quyền bị từ chối, hoặc mục Nhắc lịch trong Cài đặt (F-076) đang tắt, thì lời nhắc vẫn được lưu; app nói rõ sẽ không có thông báo và có nút để bật. Cả hai cùng tắt thì app báo về quyền của iOS trước; bật quyền xong mà mục Nhắc lịch còn tắt thì mới báo về mục này. Bật lại thì các lời nhắc đang có chạy ngay, không phải đặt lại. |

**Tới giờ**

| Mã | Yêu cầu |
|---|---|
| FR-037-07 | Trước giờ phát đúng 5 phút, iOS hiện thông báo có tên chương trình, giờ và kênh, kể cả khi app đã tắt hẳn hoặc máy không có mạng. |
| FR-037-08 | App đang mở thì hiện dải báo trong app thay cho thông báo của iOS, kể cả khi iOS không cho gửi thông báo. Mục Nhắc lịch trong Cài đặt đang tắt thì không hiện. Nội dung đang xem không ngắt. Nhiều lời nhắc cùng lúc thì dải báo hiện lần lượt. |
| FR-037-09 | Bấm thông báo hoặc dải báo thì mở đúng kênh và phát trực tiếp (F-031); sự kiện thì mở trang sự kiện (F-056). Quyền xem được kiểm lúc này. Chưa có gói phù hợp thì thấy Màn quyền xem của kênh. Khách thì vẫn vào kênh đó, thấy nút chính theo F-072, bấm nút này mới được mời đăng nhập (FR-011-11). |
| FR-037-10 | Mỗi lần mở app và mỗi lần mở lịch, app so lời nhắc với lịch mới. Chương trình hoặc sự kiện đổi giờ thì sửa giờ nhắc; chương trình không còn trong lịch thì xoá lời nhắc. Cả hai trường hợp app đều báo. Giờ mới còn dưới 5 phút hoặc đã tới thì app mời xem luôn và xoá lời nhắc. |

**Danh sách lời nhắc**

| Mã | Yêu cầu |
|---|---|
| FR-037-11 | Màn Lời nhắc của bạn liệt kê tên, kênh hoặc sự kiện, ngày giờ, xếp theo giờ gần nhất. Xoá được từng lời nhắc; xoá tất cả thì app hỏi lại. Chương trình phát xong thì lời nhắc tự mất. |
| FR-037-12 | Lời nhắc lưu trên máy này, dùng chung cho mọi hồ sơ; máy khác không thấy. Đăng nhập hay đổi hồ sơ thì lời nhắc vẫn còn; đăng xuất, chuyển hoặc xoá tài khoản thì mọi lời nhắc bị xoá (F-009, F-012). Máy bị gỡ khỏi tài khoản hoặc hết phiên đăng nhập thì lời nhắc vẫn giữ và vẫn nhắc; sau đó đăng nhập đúng tài khoản cũ thì lời nhắc còn nguyên, đăng nhập tài khoản khác thì mọi lời nhắc bị xoá (FR-009-09). Hồ sơ trẻ em chỉ thấy lời nhắc của phần được xem (F-016). |

**Sự kiện bị hoãn hoặc huỷ**

| Mã | Yêu cầu |
|---|---|
| FR-037-13 | Sự kiện bị hoãn thì app giữ lời nhắc, không nhắc theo giờ cũ (trừ trường hợp ở FR-037-14), và tự nhắc theo giờ mới khi có. Trong danh sách, sự kiện này đứng cuối và ghi "Đã hoãn, chờ giờ mới". Sự kiện bị huỷ thì app xoá lời nhắc. Lần mở app kế tiếp có câu báo riêng cho từng trường hợp, không dùng TB-037-09. Mở app từ chính thông báo của iOS về thay đổi đó (F-056) thì không hiện lại câu báo. Để có thông báo này, app cho hệ thống biết máy đang đặt nhắc những sự kiện nào; bỏ nhắc, đăng xuất, chuyển hoặc xoá tài khoản thì hệ thống xoá. |
| FR-037-14 | Giới hạn: app đã đóng hẳn khi sự kiện đổi giờ, hoãn hoặc huỷ thì lời nhắc theo giờ cũ có thể vẫn tới, vì app chưa mở nên chưa sửa được. Bấm vào thì mở trang sự kiện, trang hiện giờ mới, hoặc câu báo hoãn, huỷ (F-056); lời nhắc được sửa ngay lúc đó. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-037-01 | Đặt nhắc xong, có quyền thông báo | Thông báo ngắn, tự ẩn sau 5 giây | Sẽ nhắc bạn lúc 18:55, trước giờ phát 5 phút. | Xem lời nhắc |
| TB-037-02 | Bỏ nhắc, hoặc xoá một lời nhắc | Thông báo ngắn, tự ẩn sau 5 giây | Đã bỏ nhắc Thời sự, 19:00. | Hoàn tác |
| TB-037-03 | Đặt lời nhắc đầu tiên khi iOS chưa hỏi quyền lần nào | Hộp báo | Cho phép gửi thông báo để MyTV nhắc bạn trước giờ phát 5 phút. | Tiếp tục |
| TB-037-04 | Đặt nhắc khi iOS đang tắt thông báo của app, hoặc vừa từ chối quyền, kể cả khi mục Nhắc lịch cũng đang tắt | Hộp hỏi | Đã lưu lời nhắc. MyTV cần quyền gửi thông báo để nhắc bạn đúng giờ. | Mở Cài đặt, Để sau |
| TB-037-05 | Đặt nhắc khi còn dưới 5 phút | Hộp hỏi | Thời sự phát lúc 19:00, chỉ còn 3 phút. | Mở kênh, Đóng |
| TB-037-06 | Trước giờ phát 5 phút, app không mở | Thông báo iOS | Thời sự phát lúc 19:00 trên VTV1. Còn 5 phút. | Không có, bấm vào thông báo để mở |
| TB-037-07 | Trước giờ phát 5 phút, app đang mở | Dải báo, tự ẩn sau 10 giây | Thời sự phát lúc 19:00 trên VTV1. Còn 5 phút. | Xem, Đóng |
| TB-037-08 | Chương trình truyền hình đã đặt nhắc đổi giờ | Dải báo | Thời sự dời sang 19:30. MyTV đã sửa giờ nhắc. | Xem lời nhắc, Đóng |
| TB-037-09 | Chương trình truyền hình đã đặt nhắc không còn trong lịch | Dải báo | Thời sự 19:00 không còn trong lịch phát sóng. MyTV đã xoá lời nhắc. | Đóng |
| TB-037-10 | Từ hai lời nhắc trở lên thay đổi cùng lúc | Dải báo | 3 lời nhắc có thay đổi theo lịch mới. | Xem lời nhắc, Đóng |
| TB-037-11 | Bấm Xoá tất cả | Hộp hỏi | Xoá tất cả lời nhắc? | Xoá tất cả, Huỷ |
| TB-037-12 | Chưa có lời nhắc nào | Màn trống | Bạn chưa đặt lời nhắc nào. Bấm hình chuông ở chương trình sắp phát để được nhắc. | Mở lịch phát sóng |
| TB-037-13 | Mở màn Lời nhắc của bạn khi iOS đang tắt thông báo của app | Dải báo, ở đầu màn | Thông báo đang tắt nên bạn sẽ không được nhắc. | Mở Cài đặt |
| TB-037-14 | Đặt nhắc khi iOS cho gửi thông báo mà mục Nhắc lịch trong Cài đặt của app đang tắt; hoặc vừa bật quyền từ TB-037-04 xong mà mục này còn tắt | Hộp hỏi | Đã lưu lời nhắc, nhưng mục Nhắc lịch trong Cài đặt đang tắt. Bật để được nhắc. | Bật, Để sau |
| TB-037-15 | Mở app sau khi sự kiện đã đặt nhắc bị hoãn | Dải báo | Theo TB-056-13 | Xem sự kiện, Đóng |
| TB-037-16 | Mở app sau khi sự kiện đã đặt nhắc bị huỷ | Dải báo | Hà Nội gặp Hải Phòng đã huỷ. MyTV đã bỏ lời nhắc này. | Xem sự kiện, Đóng |
| TB-037-17 | Mở app sau khi sự kiện đã đặt nhắc đổi giờ, hoặc sự kiện bị hoãn đã có giờ mới | Dải báo | Hà Nội gặp Hải Phòng đổi sang 19:30 ngày 02/01. MyTV sẽ nhắc bạn theo giờ mới. | Xem sự kiện, Đóng |
| TB-037-18 | Chương trình hoặc sự kiện đã đặt nhắc dời sang giờ còn dưới 5 phút, hoặc đã bắt đầu | Dải báo | Thời sự đã dời sang 18:10 trên VTV1. | Xem, Đóng |
| TB-037-19 | Mở màn Lời nhắc của bạn khi iOS cho gửi thông báo mà mục Nhắc lịch trong Cài đặt của app đang tắt | Dải báo, ở đầu màn | Mục Nhắc lịch đang tắt nên bạn sẽ không được nhắc. | Bật |

Các trường hợp còn lại, nhắc sự kiện dùng cùng câu với chương trình, thay tên chương trình và kênh bằng tên sự kiện.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-037-01 | Đã đủ 50 lời nhắc | Bạn đã đặt đủ 50 lời nhắc. Xoá bớt để đặt thêm. | Mở Lời nhắc của bạn |
| ER-037-02 | Máy không lưu được lời nhắc | Chưa đặt được lời nhắc. | Thử lại; chuông về như trước |
| ER-037-03 | Không tải được lịch mới để so | Không báo; giữ giờ nhắc cũ | App tự so lại lần mở sau, hoặc khi có mạng |
| ER-037-04 | Bấm thông báo khi chương trình đã phát xong | Thời sự đã phát xong. | Xem lại nếu còn hạn (F-033), xem trực tiếp kênh đó |
| ER-037-05 | Bấm thông báo khi chương trình đã dời giờ; sự kiện thì theo FR-037-14 | Thời sự đã dời sang 19:30. MyTV sẽ nhắc lại theo giờ mới. | Xem trực tiếp kênh đó, đóng |
| ER-037-06 | Kênh trong lời nhắc không còn | Theo F-031 | Theo F-031; lời nhắc bị xoá |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nút hình chuông | Chưa đặt, đã đặt; ở dòng chương trình và ở sự kiện |
| Màn Lời nhắc của bạn | Có một lời nhắc, nhiều lời nhắc, có sự kiện đã hoãn, trống, iOS đang tắt thông báo, mục Nhắc lịch đang tắt, hỏi xoá tất cả |
| Hộp và dải báo | Nói lý do trước khi iOS hỏi quyền, iOS đang tắt thông báo, mục Nhắc lịch đang tắt, còn dưới 5 phút, tới giờ khi app đang mở, đổi giờ, dời sát giờ, bị bỏ khỏi lịch |
| Thông báo của iOS | Chương trình, sự kiện |

Trên iPad, màn Lời nhắc của bạn mở thành bảng ở giữa màn hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-037-01 | 01 | Là khách, đặt nhắc một chương trình của kênh cần gói | Đặt được, không thấy lời mời đăng nhập hay mua gói |
| AC-037-02 | 02 | Đặt nhắc, tắt app rồi mở lại lịch; bấm chuông lần nữa | Mở lại vẫn thấy "Đã đặt nhắc"; bấm lần nữa thì về chưa đặt, có TB-037-02 |
| AC-037-03 | 03 | Đặt nhắc một chương trình còn 3 phút là phát | Thấy TB-037-05; bấm Mở kênh thì vào đúng kênh |
| AC-037-04 | 04 | Đặt đủ 50 lời nhắc rồi đặt thêm một | Thấy ER-037-01; xoá một cái thì đặt được |
| AC-037-05 | 05 | Cài app mới, dùng app và mở lịch, rồi đặt nhắc lần đầu, cho phép; đặt nhắc lần hai | Trước khi đặt nhắc không bị hỏi quyền; lần đầu thấy TB-037-03 rồi hộp của iOS; lần hai không hỏi nữa |
| AC-037-06 | 06 | Đặt nhắc lần đầu và từ chối quyền; bấm Mở Cài đặt, bật thông báo, chờ tới giờ | Lời nhắc vẫn có trong danh sách; nút mở đúng Cài đặt; tới giờ có thông báo dù không đặt lại |
| AC-037-07 | 07, 09 | Đặt nhắc một chương trình lúc 19:00, tắt hẳn app; lúc 18:55 bấm vào thông báo | Thông báo tới lúc 18:55, đúng tên, giờ, kênh; bấm vào thì kênh đó phát trực tiếp |
| AC-037-08 | 09 | Chưa có gói, bấm thông báo của một kênh cần gói; làm lại khi là khách, rồi bấm nút chính | Chưa có gói thì thấy Màn quyền xem của kênh đó, chưa tự phát; khách vào đúng kênh đó, thấy nút Đăng nhập để xem, chưa bị mời; bấm nút thì mới được mời đăng nhập |
| AC-037-09 | 08 | Từ chối quyền thông báo, đặt nhắc, đang xem phim trong app lúc tới giờ | Thấy dải báo trong app, phim không ngắt; bấm Xem thì sang đúng kênh |
| AC-037-10 | 06, 08 | Cho phép thông báo nhưng tắt mục Nhắc lịch trong Cài đặt của app, đặt nhắc, chờ tới giờ; bật lại và đặt cái khác | Lần đầu thấy TB-037-14, lời nhắc được lưu, tới giờ không có thông báo hay dải báo; lần sau có |
| AC-037-11 | 10 | Đặt nhắc lúc 19:00, đổi giờ chương trình trên hệ thống thành 19:30, mở app lúc 18:00 | Thấy TB-037-08; thông báo tới lúc 19:25, không tới lúc 18:55 |
| AC-037-12 | 10 | Đặt nhắc, bỏ chương trình khỏi lịch trên hệ thống, mở app | Thấy TB-037-09; lời nhắc không còn, tới giờ không có thông báo |
| AC-037-13 | 10 | Đặt nhắc lúc 19:00, không mở app, đổi giờ thành 19:30; lúc 18:55 bấm thông báo | Thấy ER-037-05; lời nhắc đã sang 19:30 |
| AC-037-14 | 09, 11 | Bấm vào thông báo sau khi chương trình đã phát xong | Thấy ER-037-04, có nút Xem lại nếu còn hạn; lời nhắc không còn trong danh sách |
| AC-037-15 | 11 | Xoá một lời nhắc rồi bấm Hoàn tác; sau đó Xoá tất cả | Lời nhắc trở lại; xoá tất cả thì app hỏi lại, xong thấy TB-037-12 |
| AC-037-16 | 12 | Là khách đặt nhắc, đăng nhập, đổi hồ sơ, rồi đăng xuất | Đăng nhập và đổi hồ sơ xong vẫn còn lời nhắc; máy khác cùng tài khoản không có; đăng xuất xong thì hết, tới giờ không có thông báo |
| AC-037-17 | 12 | Đặt nhắc một chương trình của kênh không dành cho trẻ em, đổi sang hồ sơ trẻ em | Không thấy lời nhắc đó trong danh sách |
| AC-037-18 | 13 | Đặt nhắc một sự kiện, tắt hẳn app, hoãn sự kiện trên hệ thống rồi mở app; sau đó nhập giờ mới và mở app lần nữa | Lần đầu thấy TB-037-15, lời nhắc còn trong danh sách và ghi đã hoãn, tới giờ cũ không có thông báo; lần sau thấy TB-037-17, thông báo tới trước giờ mới 5 phút |
| AC-037-19 | 13 | Đặt nhắc một sự kiện, tắt hẳn app, huỷ sự kiện trên hệ thống rồi mở app | Thấy TB-037-16, không thấy TB-037-09; lời nhắc không còn trong danh sách |
| AC-037-20 | 05, 06 | Cài app mới, vào Cài đặt bấm Cho phép và đồng ý, rồi đặt lời nhắc đầu tiên; cài lại, làm như trên nhưng từ chối | Lần đầu thấy ngay TB-037-01, không thấy TB-037-03 hay hộp của iOS; lần sau thấy TB-037-04, iOS không hỏi lại, lời nhắc vẫn được lưu |
| AC-037-21 | 10 | Đặt nhắc lúc 19:00; lúc 18:08 đổi giờ trên hệ thống thành 18:10 rồi mở app | Thấy TB-037-18; bấm Xem thì vào đúng kênh; lời nhắc không còn trong danh sách |
| AC-037-22 | 08 | Đặt nhắc hai chương trình cùng phát lúc 19:00 ở hai kênh, để app mở | Lúc 18:55 thấy hai dải báo, cái sau hiện khi cái trước đã đóng |
| AC-037-23 | 13 | Đặt nhắc một sự kiện, tắt hẳn app, đổi giờ sự kiện trên hệ thống; khi có thông báo của iOS thì bấm vào | Mở đúng trang sự kiện, không thấy TB-037-17; lời nhắc đã theo giờ mới |
| AC-037-24 | 06 | Tắt cả quyền thông báo trong iOS và mục Nhắc lịch trong app, rồi đặt nhắc; bấm Mở Cài đặt, bật quyền, quay lại app; bấm Bật | Lần đầu chỉ thấy TB-037-04; quay lại app thì thấy TB-037-14; bật xong thì tới giờ có thông báo dù không đặt lại |
| AC-037-25 | 06, 11 | Mở Lời nhắc của bạn khi chỉ iOS tắt thông báo, rồi khi chỉ mục Nhắc lịch tắt | Lần đầu thấy TB-037-13, chỉ có nút Mở Cài đặt; lần sau thấy TB-037-19, chỉ có nút Bật, bấm thì dải báo mất |
| AC-037-26 | 12 | Đặt nhắc, gỡ máy này khỏi tài khoản từ một máy khác, chờ tới giờ; làm lại với phiên hết hạn; rồi đăng nhập, đặt nhắc và xoá tài khoản | Hai lần đầu vẫn có thông báo; xoá tài khoản xong thì danh sách trống, tới giờ không có thông báo |
| AC-037-27 | 14 | Đặt nhắc một sự kiện, đóng hẳn app, dời giờ sự kiện trên hệ thống, không mở app; có thông báo theo giờ cũ thì bấm vào; làm lại với hoãn, rồi huỷ | Lần nào cũng mở trang sự kiện: lần đầu ghi giờ mới, các lần sau có câu báo hoãn, huỷ; danh sách lời nhắc đã sửa theo |

## F-106 Phụ đề AI cho kênh truyền hình

Người xem bật phụ đề do AI tạo cho kênh truyền hình, bằng Tiếng Việt, Tiếng Anh hoặc Tiếng Trung.

### Luồng chính

Bắt đầu khi người xem bấm Âm thanh và phụ đề (F-049) ở một kênh có phụ đề AI.

1. App mở bảng. Cột phụ đề có Tắt và các ngôn ngữ kênh này có, mỗi ngôn ngữ kèm nhãn AI.
2. Người xem chọn một ngôn ngữ. Phụ đề hiện trên hình, app báo phụ đề do AI tạo.
3. Người xem chọn Tắt khi không cần nữa.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở một kênh được xem (F-031)"] --> B{"Kênh có phụ đề AI?"}
  B -->|"Không, và chỉ có một tiếng"| K["Không có nút (F-049)"]
  B -->|"Có"| C{"Hồ sơ hoặc khách đã chọn ngôn ngữ?"}
  C -->|"Chưa, hoặc đang Tắt"| T["Phụ đề tắt, có nút"]
  C -->|"Chưa chọn, iOS đang bật phụ đề chi tiết"| P
  C -->|"Đã chọn, kênh có ngôn ngữ đó"| P["Phụ đề hiện, có nhãn AI"]
  C -->|"Đã chọn, kênh không có ngôn ngữ đó"| N["TB-106-02, không phụ đề, vẫn nhớ lựa chọn"]
  T -->|"Mở bảng, chọn ngôn ngữ"| D{"Bật được?"}
  N -->|"Mở bảng, chọn ngôn ngữ khác"| D
  D -->|"Được"| TB["TB-106-01"] --> P
  D -->|"Không"| E1["ER-106-01, giữ lựa chọn cũ"] -->|"Thử lại"| D
  P -->|"Phụ đề ngừng giữa chừng"| E2["ER-106-02, kênh vẫn phát"] -->|"Có phụ đề lại"| P
  P -->|"Tua lại, xem lại đoạn không có phụ đề"| E3["ER-106-03, kênh vẫn phát"] -->|"Tới đoạn có phụ đề"| P
  P -->|"Chọn Tắt"| T
  P -->|"Đổi kênh"| B
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-106-01 | Kênh nào có phụ đề AI, có ngôn ngữ nào, lấy từ hệ thống. Bảng chỉ liệt kê ngôn ngữ kênh đó có, theo thứ tự: Tắt, Tiếng Việt, Tiếng Anh, Tiếng Trung. |
| FR-106-02 | Mặc định là Tắt cho tới khi người xem tự chọn. Riêng máy đang bật phụ đề chi tiết trong cài đặt trợ năng của iOS thì Tiếng Việt bật sẵn nếu kênh có, theo FR-049-08. |
| FR-106-03 | Mỗi ngôn ngữ trong bảng có nhãn AI. Khi phụ đề đang hiện, nhãn AI luôn nằm ngay cạnh dòng phụ đề, kể cả khi lớp điều khiển đã ẩn. |
| FR-106-04 | Mỗi lần người xem bật phụ đề, app nói phụ đề do AI tạo. Phụ đề tự bật khi đổi kênh thì không nhắc lại. |
| FR-106-05 | Chọn xong thì phụ đề hiện từ câu nói kế tiếp, hình không ngắt. Phụ đề có tối đa hai dòng, chậm hơn lời nói không quá 3 giây. Vị trí và kiểu chữ theo F-049. |
| FR-106-06 | App nhớ lựa chọn trên từng máy, riêng cho mỗi hồ sơ và cho khách. Đổi sang kênh có ngôn ngữ đó thì phụ đề tự hiện; kênh không có thì không hiện và không tự thay bằng ngôn ngữ khác. |
| FR-106-07 | Lựa chọn này chỉ dùng cho kênh truyền hình. Phụ đề của phim theo F-083. |
| FR-106-08 | Tua lại (F-034) và xem lại (F-033) cũng có phụ đề nếu đoạn đó có. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-106-01 | Người xem bật phụ đề | Dải báo, tự ẩn sau 5 giây | Phụ đề do AI tạo, có thể chưa chính xác. | Không có |
| TB-106-02 | Đổi sang kênh không có ngôn ngữ đang chọn | Thông báo ngắn, tự ẩn sau 3 giây | Kênh này không có phụ đề Tiếng Anh. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-106-01 | Không bật được phụ đề | Chưa bật được phụ đề. | Thử lại; giữ lựa chọn cũ, kênh vẫn phát |
| ER-106-02 | Phụ đề ngừng quá 15 giây trong khi kênh vẫn có tiếng nói | Phụ đề AI đang tạm ngưng. | Xem tiếp, hoặc chọn Tắt; có lại thì phụ đề tự hiện |
| ER-106-03 | Đoạn đang tua lại hoặc xem lại không có phụ đề | Đoạn này không có phụ đề. | Xem tiếp; tới đoạn có thì phụ đề tự hiện |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Bảng Âm thanh và phụ đề của kênh | Đủ ba ngôn ngữ, chỉ một ngôn ngữ, đang Tắt, đang chọn một ngôn ngữ, không bật được |
| Trình phát kênh, trên trang và toàn màn hình | Phụ đề một dòng, hai dòng, có và không có lớp điều khiển, dải báo do AI tạo, phụ đề tạm ngưng |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-106-01 | 01 | Mở bảng ở một kênh có ba ngôn ngữ, một kênh chỉ có Tiếng Việt, một kênh không có phụ đề | Bảng đúng như hệ thống khai; kênh thứ ba không có nút nếu chỉ có một tiếng |
| AC-106-02 | 02 | Cài app mới, mở kênh có phụ đề | Không có phụ đề cho tới khi chọn |
| AC-106-03 | 03, 04 | Chọn Tiếng Anh, chờ lớp điều khiển ẩn; sau đó đổi sang kênh khác cũng có Tiếng Anh | Có TB-106-01 lúc chọn; nhãn AI luôn ở cạnh phụ đề; sang kênh mới thì có phụ đề mà không nhắc lại |
| AC-106-04 | 05 | Bật Tiếng Việt ở một bản tin, so chữ với lời nói trong 5 phút | Hình không ngắt khi bật; chữ chậm hơn lời không quá 3 giây; không quá hai dòng |
| AC-106-05 | 06 | Chọn Tiếng Trung, đổi sang kênh chỉ có Tiếng Việt, rồi quay lại kênh đầu; tắt app, mở lại | Kênh giữa không có phụ đề và có TB-106-02; kênh đầu tự hiện Tiếng Trung, kể cả sau khi mở lại app |
| AC-106-06 | 06 | Hồ sơ này chọn Tiếng Anh, đổi sang hồ sơ khác | Hồ sơ kia theo lựa chọn của chính nó |
| AC-106-07 | 07 | Bật Tiếng Anh ở kênh, rồi mở một phim | Phim không bị đổi phụ đề theo kênh |
| AC-106-08 | 08 | Bật phụ đề, lùi 10 phút tới đoạn có phụ đề, rồi mở một chương trình hôm qua không có phụ đề | Đoạn lùi có phụ đề khớp lời; chương trình hôm qua có ER-106-03 và vẫn phát |
| AC-106-09 | 05 | Ngắt luồng phụ đề trên hệ thống 1 phút rồi mở lại | Kênh vẫn phát, thấy ER-106-02; có lại thì phụ đề tự hiện |
| AC-106-10 | 05 | Làm cho hệ thống không trả phụ đề, rồi chọn Tiếng Anh | Thấy ER-106-01, bảng vẫn ở lựa chọn cũ, hình không ngắt |
| AC-106-11 | 02 | Bật phụ đề chi tiết trong cài đặt trợ năng của iOS, cài app mới, mở kênh có phụ đề Tiếng Việt | Phụ đề Tiếng Việt hiện sẵn, có nhãn AI; chọn Tắt thì tắt, đổi kênh vẫn tắt |

## F-107 Báo tín hiệu kênh gián đoạn

Khi kênh không có hình, người xem biết là do kênh hay do mạng của máy mình, và có việc khác để xem.

### Luồng chính

Bắt đầu khi hình của kênh bị đứng hoặc không lên.

1. App giữ hình cuối, hiện biểu tượng đang tải và tìm nguyên nhân.
2. Do kênh thì app thay hình bằng màn Kênh mất tín hiệu, có Thử lại, kênh gợi ý và phim gợi ý. Do mạng của máy thì app báo mất mạng.
3. App tự thử lại. Có hình thì phát tiếp, không cần chạm.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Hình đứng, hoặc mở kênh mà không lên hình"] --> B["Giữ hình cuối, đang tải (F-044)"]
  B -->|"Có hình lại trong 15 giây"| TT["Phát tiếp"]
  B -->|"Chưa có hình"| C{"Nguyên nhân?"}
  C -->|"Máy không có mạng"| E3["ER-107-03, có lối tới Tải xuống (NFR-10)"]
  C -->|"Máy có mạng, không tới được MyTV"| E5["ER-107-05"] -->|"Thử lại"| C
  C -->|"Mạng của máy yếu, máy không phát được"| F["Theo F-044"]
  C -->|"Kênh nghỉ theo lịch"| E4["ER-107-04"]
  C -->|"Tới được MyTV, luồng kênh không có hình"| E1["ER-107-01, màn Kênh mất tín hiệu"]
  E1 -->|"Không tải được gợi ý"| E6["ER-107-06"] --> E1
  E1 -->|"Tự thử lại, bấm Thử lại"| D{"Có tín hiệu?"}
  D -->|"Có"| T1["TB-107-01"] --> TT
  D -->|"Chưa, dưới 5 phút"| E1
  D -->|"Chưa, quá 5 phút"| E2["ER-107-02, thử lại thưa hơn"] --> D
  E1 -->|"Bấm kênh gợi ý"| K["Kênh khác (F-031), ngừng thử kênh cũ"]
  E1 -->|"Rời app mà không thu nhỏ"| NG["Ngừng thử"] -->|"Quay lại app"| D
  E1 -->|"Bấm phim gợi ý"| P["Trang phim (F-038)"]
  E1 -->|"Bấm chương trình đã phát"| X["Xem lại (F-033)"]
  E4 -->|"Tới giờ phát lại"| TT
  E4 -->|"Tới giờ mà chưa có hình"| E1
  E3 -->|"Có mạng lại"| T2["TB-107-02"] --> TT
```

### Yêu cầu

**Tìm đúng nguyên nhân**

| Mã | Yêu cầu |
|---|---|
| FR-107-01 | Hình đứng thì app giữ hình cuối theo F-044 và kiểm xem máy có tới được MyTV không. Chậm nhất 15 giây sau khi hình đứng, app hiện đúng một màn báo. |
| FR-107-02 | Máy tới được MyTV mà luồng của kênh không có hình mới, hoặc hệ thống đã báo kênh gặp sự cố, thì là kênh mất tín hiệu. Hệ thống đã báo trước thì mở kênh là thấy màn báo ngay, không chờ 15 giây. |
| FR-107-03 | Máy không có mạng thì app báo mất mạng, không nói là do kênh, không gợi ý kênh khác. Mạng yếu, hoặc máy không phát được luồng, thì theo F-044. |
| FR-107-04 | Kênh nghỉ phát sóng theo lịch thì app ghi giờ phát trở lại, không báo mất tín hiệu. Tới giờ đó mà chưa có hình thì xử lý như kênh mất tín hiệu. |

**Màn Kênh mất tín hiệu**

| Mã | Yêu cầu |
|---|---|
| FR-107-05 | Màn báo thay đúng chỗ hình, cả trên trang lẫn toàn màn hình, không làm thoát toàn màn hình. Danh sách kênh, lịch phát sóng và nút đổi kênh vẫn dùng được. |
| FR-107-06 | Màn báo có nút Thử lại, tối đa ba kênh gợi ý và một phim gợi ý. Kênh gợi ý cùng nhóm, đang có tín hiệu và người xem được xem. Hồ sơ trẻ em chỉ có gợi ý theo F-016. |
| FR-107-07 | App tự thử lại mỗi 10 giây trong 5 phút đầu, sau đó mỗi 60 giây. Có tín hiệu thì kênh phát trực tiếp ngay, không cần chạm. Kênh cần gói mà ngắt quá 2 phút thì kiểm số máy trước khi phát (FR-074-04). |
| FR-107-08 | Bấm Thử lại thì thử ngay, nút hiện đang tải, bấm thêm không gửi lần hai. |
| FR-107-09 | Sang kênh khác, hoặc rời app mà không thu nhỏ, thì app ngừng thử kênh cũ và không tự kéo người xem về. Mở lại kênh đó thì thử ngay. Đang thu nhỏ thì app vẫn tự nối lại (ER-102-02). |
| FR-107-10 | Đang tua lại hoặc xem lại mà kênh mất tín hiệu thì phần đang xem vẫn chạy. Về trực tiếp mới thấy màn báo. |

**Khi có mạng lại**

| Mã | Yêu cầu |
|---|---|
| FR-107-11 | Máy có mạng lại thì app tự phát tiếp: đang trực tiếp thì từ trực tiếp, đang tua lại hoặc xem lại thì từ chỗ đang xem. Kênh cần gói mà ngắt quá 2 phút thì kiểm số máy trước khi phát (FR-074-04). |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-107-01 | Kênh có tín hiệu trở lại | Thông báo ngắn, tự ẩn sau 3 giây | Kênh đã có tín hiệu trở lại. | Không có |
| TB-107-02 | Máy có mạng trở lại | Thông báo ngắn, tự ẩn sau 3 giây | Đã có mạng lại. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-107-01 | Kênh mất tín hiệu | Tín hiệu kênh đang bị gián đoạn. MyTV đang tự thử lại. | Thử lại, xem kênh gợi ý, Xem phim này, mở chương trình đã phát trong lịch |
| ER-107-02 | Kênh mất tín hiệu quá 5 phút | Kênh vẫn chưa có tín hiệu. Bạn có thể xem kênh khác hoặc xem phim trong lúc chờ. | Như trên; app vẫn tự thử lại |
| ER-107-03 | Máy mất mạng | Mất kết nối mạng. | Chờ app tự nối lại, Thử lại, mở Tải xuống (NFR-10) |
| ER-107-04 | Kênh nghỉ phát sóng theo lịch | Kênh nghỉ phát sóng tới 05:00. | Xem kênh khác, xem phim, xem lại; tới giờ thì kênh tự phát |
| ER-107-05 | Máy có mạng nhưng không tới được MyTV | MyTV đang gặp sự cố. Mã lỗi: 500. | Thử lại, gọi tổng đài (F-077) |
| ER-107-06 | Không tải được kênh hoặc phim gợi ý | Màn báo chỉ có câu báo và Thử lại | Thử lại, chọn kênh trong danh sách |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Chỗ hình trên trang và toàn màn hình | Đang tìm nguyên nhân, kênh mất tín hiệu có đủ gợi ý, kênh mất tín hiệu không có gợi ý, đang thử lại, mất tín hiệu quá 5 phút, kênh nghỉ phát sóng, máy mất mạng, MyTV gặp sự cố |

Trên trang của iPhone, chỗ hình hẹp nên màn báo chỉ có câu báo và Thử lại; kênh và phim gợi ý nằm ngay dưới hình. Khi toàn màn hình và trên iPad, tất cả nằm trong chỗ hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-107-01 | 01, 02 | Đang xem trực tiếp, ngắt luồng của kênh trên hệ thống, máy vẫn có mạng | Trong 15 giây thấy ER-107-01, không thấy báo mất mạng |
| AC-107-02 | 01, 03 | Đang xem trực tiếp, bật chế độ máy bay | Trong 15 giây thấy ER-107-03 và lối tới Tải xuống; không thấy câu về tín hiệu kênh, không có kênh gợi ý |
| AC-107-03 | 02 | Đánh dấu kênh gặp sự cố trên hệ thống, rồi mở kênh đó | Thấy màn báo ngay, không phải chờ |
| AC-107-04 | 03 | Máy có mạng nhưng chặn mọi máy chủ của MyTV | Thấy ER-107-05, không thấy câu về kênh hay về mạng |
| AC-107-05 | 04 | Mở một kênh đang nghỉ phát sóng theo lịch | Thấy ER-107-04 đúng giờ phát trở lại |
| AC-107-06 | 05 | Toàn màn hình, ngắt luồng kênh, rồi mở Danh sách kênh và chọn kênh khác | Vẫn toàn màn hình; chọn được, kênh mới có hình |
| AC-107-07 | 06 | Là khách, ngắt luồng của kênh đang xem; bấm một kênh gợi ý; làm lại và bấm phim gợi ý | Kênh gợi ý xem được ngay, không có lời mời; phim mở đúng trang phim |
| AC-107-08 | 07 | Ngắt luồng kênh 2 phút rồi mở lại, không chạm máy; làm lại với 6 phút | Lần đầu kênh tự phát trong 10 giây sau khi có luồng; lần sau thấy ER-107-02 và kênh tự phát trong 60 giây. Cả hai có TB-107-01 |
| AC-107-09 | 08 | Khi thấy màn báo, bấm Thử lại ba lần thật nhanh | Hệ thống chỉ nhận một yêu cầu; nút hiện đang tải |
| AC-107-10 | 09 | Khi thấy màn báo, sang kênh khác; mở lại luồng của kênh cũ | Kênh mới vẫn phát, app không tự nhảy về |
| AC-107-11 | 10 | Đang tua lại 30 phút thì ngắt luồng kênh; xem tiếp 1 phút rồi bấm Về trực tiếp | Phần tua lại vẫn chạy; bấm Về trực tiếp thì thấy màn báo |
| AC-107-12 | 11 | Tắt mạng 1 phút rồi bật: khi đang trực tiếp, rồi khi đang xem lại ở phút 10 | Lần đầu phát từ trực tiếp; lần sau phát tiếp quanh phút 10. Cả hai có TB-107-02 |
| AC-107-13 | 04 | Để máy ở màn kênh nghỉ, chờ qua giờ phát trở lại; làm lại khi hệ thống chưa mở luồng của kênh | Lần đầu kênh tự phát; lần sau màn đổi sang ER-107-01 |
| AC-107-14 | 09 | Đang thu nhỏ một kênh ở ngoài app, ngắt luồng của kênh 2 phút rồi mở lại; sau đó mở app, ngắt luồng lần nữa, chờ màn báo rồi sang app khác 1 phút và quay lại | Lần đầu cửa sổ nhỏ giữ hình cuối rồi tự phát; lần sau app không thử trong lúc ở ngoài, quay lại thì thử ngay |
| AC-107-15 | 07, 11 | Gói xem 1 máy một lúc. Xem một kênh cần gói, ngắt luồng của kênh 3 phút, trong lúc đó máy khác phát một kênh cần gói khác, rồi mở lại luồng; làm lại bằng cách tắt mạng của máy | Cả hai lần máy thứ nhất không tự phát, thấy danh sách máy đang xem có máy kia |
