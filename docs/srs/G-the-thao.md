# SRS nhóm G: Thể thao

Nhóm này gồm trang Thể thao, trang của từng sự kiện, lịch thi đấu và highlight. Trình phát theo nhóm F, quyền xem theo F-072, xem thử theo F-103, quảng cáo theo F-073. Hồ sơ trẻ em không có tab Thể thao (F-016). Trạng thái đang tải, trống, lỗi và mất mạng theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-055 Trang thể thao

Người xem thể thao mở một tab là thấy trận đang diễn ra, trận sắp tới, highlight, chương trình và tin tức.

### Luồng chính

Bắt đầu khi người xem bấm tab Thể thao (F-018).

1. App hiện các dải theo thứ tự: Đang diễn ra, Sắp diễn ra, Highlight mới, Chương trình thể thao, Tin tức.
2. Người xem chọn một giải ở hàng lọc nếu muốn. Mọi dải chỉ còn nội dung của giải đó.
3. Người xem bấm một thẻ. Trận thì mở trang sự kiện (F-056). Highlight và chương trình thì theo F-058. Tin tức thì phát ngay, hết tin thì sang tin kế.
4. Quay lại thì về đúng chỗ đang đứng.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở app"] --> K{"Hồ sơ trẻ em?"}
  K -->|"Có"| AN["Không có tab Thể thao (F-016)"]
  K -->|"Không, kể cả khách"| T{"Bấm tab Thể thao, tải được không?"}
  T -->|"Cả trang hỏng"| E1["ER-055-01, Thử lại"] --> T
  T -->|"Mất mạng"| E3["ER-055-03, có mạng thì tự tải lại"] --> T
  T -->|"Một dải hỏng"| E2["ER-055-02, Thử lại riêng dải đó"] --> D
  T -->|"Được"| C{"Có trận đang diễn ra?"}
  C -->|"Có"| D1["Dải Đang diễn ra đứng đầu"] --> D
  C -->|"Không"| D2["Dải Sắp diễn ra đứng đầu"] --> D
  C -->|"Không có gì"| TR2["TB-055-02, Tải lại"] --> T
  D["Trang Thể thao"] -->|"Chọn giải"| L{"Giải có nội dung?"}
  L -->|"Có"| D
  L -->|"Không"| TR["TB-055-01, Xem tất cả giải"] --> D
  D -->|"Lịch thi đấu"| LI["F-057"]
  D -->|"Thẻ trận"| SK["Trang sự kiện (F-056)"]
  SK -->|"Đang diễn ra, có quyền xem"| PH["Phát ngay"]
  SK -->|"Chưa có quyền xem"| QX["Nút chính theo F-072"]
  D -->|"Highlight, chương trình"| HL["F-058"]
  D -->|"Tin tức"| TT["Phát video tin (F-044)"]
  TT -->|"Hết tin, còn tin kế"| DN["TB-055-03, đếm ngược 5 giây"] -->|"Hết giờ, Xem ngay"| TT
  TT & DN -->|"Hết tin cuối, Huỷ"| DU["Dừng ở hình cuối, có Xem từ đầu"]
  D -->|"Nội dung vừa bị gỡ"| E4["ER-055-04, thẻ biến mất"] --> D
  LI & SK & HL & TT & DU -->|"Quay lại"| D
```

### Yêu cầu

**Các dải**

| Mã | Yêu cầu |
|---|---|
| FR-055-01 | Thứ tự dải là Đang diễn ra, Sắp diễn ra, Highlight mới, Chương trình thể thao, Tin tức. Dải không có gì thì ẩn, nên khi không có trận đang diễn ra thì dải Sắp diễn ra đứng đầu trang. |
| FR-055-02 | Dải Đang diễn ra xếp trận bắt đầu trước đứng trước. Thẻ có nhãn Trực tiếp, hai đội, giải và giờ bắt đầu. |
| FR-055-03 | Dải Sắp diễn ra gồm trận trong 7 ngày tới, tối đa 20 trận, trận gần giờ nhất đứng trước. Thẻ có ngày, giờ, hai đội, giải và nút nhắc (F-037). Trận đã hoãn hoặc đã huỷ không nằm trong dải này. |
| FR-055-04 | Trang chỉ đưa ra trận MyTV có phát. Mỗi thẻ có nhãn quyền xem theo F-072, đọc được trước khi bấm. Khách và người chưa có gói thấy cùng danh sách như người có gói. |
| FR-055-05 | Dải Highlight mới và Chương trình thể thao có tối đa 20 mục mỗi dải. Thẻ và cách mở theo F-058. |
| FR-055-06 | Dải Tin tức gồm các video tin ngắn, mới nhất đứng trước. Thẻ có ảnh, tiêu đề và giờ đăng. Bấm thì phát trong trình phát (F-044). Hết một tin thì app đếm ngược 5 giây rồi sang tin cũ hơn liền sau, vẫn theo giải đang lọc. Bấm Huỷ, tắt tự phát tập kế (F-076) và câu hỏi còn xem không thì như highlight (FR-058-06). Hết tin cuối thì dừng ở hình cuối, có nút Xem từ đầu. Tin không lưu vị trí đang xem và không vào Xem tiếp (F-021). |
| FR-055-07 | Đầu trang có nút Lịch thi đấu. Xem tất cả ở hai dải trận mở lịch của hôm nay (F-057). Xem tất cả ở ba dải còn lại mở danh sách đầy đủ, cuộn tới đâu tải tới đó. Lịch và danh sách mở ra vẫn giữ giải đang lọc. |

**Vào trận**

| Mã | Yêu cầu |
|---|---|
| FR-055-08 | Bấm thẻ trận đang diễn ra mà người xem có quyền xem thì trận phát ngay, không phải bấm thêm. Người còn phút xem thử (F-103) bấm thêm một lần nút Xem thử. Tính từ lúc trang hiện ra, tối đa hai lần chạm là có hình. |

**Lọc và cập nhật**

| Mã | Yêu cầu |
|---|---|
| FR-055-09 | Hàng lọc có Tất cả và các giải đang có nội dung, danh sách lấy từ hệ thống. Chọn một giải thì mọi dải đổi theo, giải đang chọn được đánh dấu. |
| FR-055-10 | Trận bắt đầu, kết thúc, đổi giờ, hoãn hoặc huỷ thì thẻ tự đổi nhãn và sang đúng dải, chậm nhất 1 phút, không phải tải lại. Người xem đang kéo trang thì app chờ thả tay rồi mới đổi. |
| FR-055-11 | Rời tab hoặc mở nội dung rồi quay lại thì còn đúng vị trí cuộn và giải đang lọc. Đóng hẳn app rồi mở lại thì về Tất cả. Kéo trang xuống thì tải lại. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-055-01 | Giải đang chọn không có nội dung | Màn trống | Giải này chưa có trận hay video nào. | Xem tất cả giải |
| TB-055-02 | Mọi dải đều trống | Màn trống | Hiện chưa có nội dung thể thao nào. | Tải lại, Xem lịch thi đấu |
| TB-055-03 | Hết một tin, còn tin kế | Dải báo | Tin kế tiếp sau 5 giây.<br>Đang tắt tự phát: Tin kế tiếp. | Xem ngay, Huỷ |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-055-01 | Không tải được cả trang | Chưa tải được trang Thể thao. | Thử lại |
| ER-055-02 | Không tải được một dải | Chưa tải được mục này. | Thử lại riêng dải đó; các dải khác vẫn dùng được |
| ER-055-03 | Mất mạng | Không có kết nối mạng. Đang hiện nội dung của lần trước. | Chờ app tự tải lại khi có mạng, mở Tải xuống (NFR-10) |
| ER-055-04 | Nội dung vừa bấm đã bị gỡ | Nội dung này không còn trên MyTV. | Chọn nội dung khác; thẻ đó biến mất |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang Thể thao | Đang tải, có trận đang diễn ra, không có trận đang diễn ra, đang lọc theo giải, giải không có nội dung, chưa có nội dung nào, một dải hỏng, cả trang hỏng, mất mạng |
| Thẻ trận | Đang diễn ra, sắp diễn ra chưa đặt nhắc, sắp diễn ra đã đặt nhắc, miễn phí, cần gói |
| Danh sách đầy đủ của một dải | Đang tải, có nội dung, đang tải thêm, không tải được |
| Trình phát tin tức | Đang phát, đếm ngược sang tin kế, không đếm ngược, hết tin cuối |

Trên iPad, mỗi dải hiện nhiều thẻ hơn theo bề rộng; cầm ngang thì trận đang diễn ra và trận sắp diễn ra nằm cạnh nhau.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-055-01 | 01 | Mở tab khi đang có trận, rồi khi không có trận nào đang diễn ra | Lần đầu dải Đang diễn ra đứng đầu; lần sau không thấy dải này, dải Sắp diễn ra đứng đầu |
| AC-055-02 | 02 | Có hai trận cùng diễn ra, một trận bắt đầu 18:00, một trận 19:15 | Trận 18:00 đứng trước; cả hai có nhãn Trực tiếp |
| AC-055-03 | 03 | Có một trận ngày mai, một trận 10 ngày nữa, một trận đã hoãn | Dải Sắp diễn ra chỉ có trận ngày mai, kèm nút nhắc |
| AC-055-04 | 04 | Mở trang bằng khách, rồi bằng tài khoản có gói | Cùng danh sách trận; nhìn thẻ chỉ ra được trận miễn phí và trận cần gói mà không bấm |
| AC-055-05 | 05 | Hôm nay có 25 highlight mới | Dải Highlight mới có 20 mục, đủ 25 mục khi bấm Xem tất cả |
| AC-055-06 | 01, 05 | Làm hỏng riêng dải Highlight mới trên hệ thống rồi mở trang | Dải đó có ER-055-02 và nút Thử lại; các dải khác vẫn bấm được |
| AC-055-07 | 06 | Bấm một tin tức | Video tin phát ngay; quay lại thì về đúng dải Tin tức |
| AC-055-08 | 07 | Bấm nút Lịch thi đấu, rồi bấm Xem tất cả ở dải Đang diễn ra | Cả hai lần mở lịch của hôm nay |
| AC-055-09 | 08 | Tài khoản có gói phù hợp; mở tab, bấm thẻ trận đang diễn ra | Có hình trận sau đúng một lần chạm vào thẻ |
| AC-055-10 | 08 | Tài khoản chưa có gói, còn phút xem thử; mở tab, bấm thẻ trận đang diễn ra, bấm nút Xem thử | Có hình trận sau đúng hai lần chạm |
| AC-055-11 | 09 | Chọn một giải đang có nội dung | Mọi dải chỉ còn nội dung của giải đó, giải được đánh dấu trên hàng lọc |
| AC-055-12 | 09 | Đang mở trang, gỡ hết nội dung của một giải trên hệ thống, rồi chọn giải đó | Thấy TB-055-01; bấm Xem tất cả giải thì các dải hiện lại |
| AC-055-13 | 10 | Để trang mở qua giờ bắt đầu của một trận, không chạm máy | Trong 1 phút trận sang dải Đang diễn ra, vị trí cuộn không nhảy |
| AC-055-14 | 11 | Lọc một giải, cuộn xuống giữa trang, mở một highlight rồi quay lại; sang tab khác rồi về | Cả hai lần còn đúng giải và đúng vị trí cuộn |
| AC-055-15 | 11 | Đang lọc một giải, đóng hẳn app rồi mở lại | Hàng lọc về Tất cả |
| AC-055-16 | 04, 11 | Tắt mạng rồi mở tab, sau đó bật mạng | Thấy nội dung lần trước và câu báo mất mạng; có mạng thì trang tự tải lại |
| AC-055-17 | 07 | Lọc một giải, bấm Xem tất cả ở dải Highlight mới; quay lại, bấm Lịch thi đấu | Danh sách và lịch đều chỉ có nội dung của giải đó |
| AC-055-18 | 06 | Dải có ba tin; mở tin đầu, không chạm máy; làm lại, bấm Huỷ khi đang đếm ngược | Hết mỗi tin thì đếm ngược 5 giây rồi sang tin cũ hơn liền sau, hết tin thứ ba thì dừng; lần sau dừng ở cuối tin đầu |
| AC-055-19 | 06 | Tắt tự phát tập kế trong Cài đặt, xem hết một tin; xem dở một tin khác, thoát rồi mở lại | Thấy tin kế nhưng không đếm ngược và không tự sang; tin xem dở phát lại từ đầu; dải Xem tiếp không có tin nào |

## F-056 Xem trực tiếp sự kiện

Mỗi trận đấu hoặc chương trình trực tiếp có trang riêng. Người xem vào một chỗ để chờ, xem trực tiếp và xem lại, không phải dò kênh.

### Luồng chính

Bắt đầu khi người xem bấm vào một sự kiện ở bất kỳ đâu trong app.

1. App mở trang sự kiện, đúng trạng thái lúc đó: Sắp diễn ra, Đang diễn ra, Vừa kết thúc, Đã có bản xem lại hoặc highlight, Hoãn hoặc huỷ.
2. Chưa tới giờ thì người xem thấy đồng hồ đếm ngược và đặt nhắc được.
3. Tới giờ thì trang tự chuyển sang Đang diễn ra. Người có quyền xem thấy trận phát ngay.
4. Hết trận thì trang báo đã kết thúc. Có bản xem lại hoặc highlight thì trang tự hiện ra để xem.

### Sơ đồ luồng

```mermaid
stateDiagram-v2
  state "Không mở được trang" as LOI
  state "Sắp diễn ra" as SAP
  state "Đang diễn ra" as DANG
  state "Đang phát" as PHAT
  state "Vừa kết thúc" as HET
  state "Đã có bản xem lại hoặc highlight" as LAI
  state "Hoãn hoặc huỷ" as HOAN
  [*] --> LOI : ER-056-01, ER-056-02, ER-056-08
  [*] --> SAP : Chưa tới giờ
  [*] --> DANG : Luồng phát đang mở
  [*] --> HET : Hết trận, chưa có bản nào
  [*] --> LAI : Hết trận, đã có bản xem lại hoặc highlight
  [*] --> HOAN : Đã hoãn hoặc huỷ
  LOI --> [*] : Thử lại, hoặc về trang Thể thao
  SAP --> SAP : Đặt nhắc (F-037), mua gói trước (F-072), đổi giờ, quá giờ chưa có hình thì ER-056-03
  SAP --> DANG : Hệ thống mở luồng phát
  SAP --> HOAN : Hoãn, huỷ, báo người đã đặt nhắc
  HOAN --> SAP : Trận hoãn có giờ mới
  DANG --> PHAT : Có quyền thì phát ngay, chưa có gói thì xem thử hoặc mua (F-072), khách thì đăng nhập (F-011)
  PHAT --> DANG : ER-056-04, ER-056-05, ER-056-06, hết phút xem thử (F-103), xử lý xong thì phát lại
  DANG --> HOAN : Hoãn, huỷ giữa trận, dừng phát
  DANG --> HET : Hết trận, ai đang xem thì xem tới hết luồng phát
  HET --> LAI : Hệ thống có bản xem lại hoặc highlight
  LAI --> LAI : Phát theo F-072, đang xem mà hết hạn thì xem nốt, mở lại thì ER-056-07 và còn highlight
```

### Yêu cầu

**Mọi trạng thái**

| Mã | Yêu cầu |
|---|---|
| FR-056-01 | Mỗi sự kiện có một trang riêng. Mở từ trang Thể thao (F-055), lịch (F-057), trang chủ (F-024), tìm kiếm (F-025), lời nhắc (F-037) hay đường dẫn chia sẻ (F-101) đều vào đúng trang này. |
| FR-056-02 | Trang luôn có hai đội, giải, giờ và ngày bắt đầu, nhãn trạng thái, nhãn quyền xem (F-072), nút chia sẻ (F-101), thông tin trận (F-057) và tối đa ba trận khác đang hoặc sắp diễn ra. Nút Xem trận khác trong các câu báo đưa tới phần trận khác này. Sự kiện không phải trận đấu thì có tên và ảnh thay cho hai đội. Tên kênh phát chỉ ghi ở phần thông tin phụ, xem ngay tại trang này, không phải sang trang kênh. |
| FR-056-03 | Hệ thống đổi trạng thái thì trang đổi theo, chậm nhất 15 giây, không phải tải lại, vị trí cuộn giữ nguyên. Quay lại app từ nền thì trang kiểm trạng thái ngay. |

**Sắp diễn ra**

| Mã | Yêu cầu |
|---|---|
| FR-056-04 | Trang hiện ảnh hoặc trailer nếu có, và đồng hồ đếm ngược. Còn từ 24 giờ trở lên thì ghi số ngày và số giờ, dưới 24 giờ thì ghi giờ, phút, giây. Đồng hồ tính theo giờ hệ thống (NFR-26). |
| FR-056-05 | Bấm được: nút nhắc (F-037), phát trailer (khách cũng xem được), mua gói trước trận nếu chưa có gói phù hợp (F-072). Chưa có nút phát trận. |
| FR-056-06 | Chuyển sang Đang diễn ra khi hệ thống mở luồng phát, kể cả sớm hơn giờ ghi. Đếm ngược hết mà luồng phát chưa mở thì trang báo trận sắp bắt đầu và tiếp tục tự kiểm. |

**Đang diễn ra**

| Mã | Yêu cầu |
|---|---|
| FR-056-07 | Trang có nhãn Trực tiếp. Người có quyền xem mở trang là trận phát ngay, riêng mở từ đường dẫn chia sẻ thì chờ bấm theo F-101; đang mở sẵn trang lúc trận bắt đầu cũng vậy, trailer đang chạy thì dừng. Người khác thấy nút chính theo F-072. |
| FR-056-08 | Bấm được: tua lại và về trực tiếp theo F-034, các nút còn lại của trình phát theo F-044. Rời trang mà không thu nhỏ (F-102) thì trận dừng; mở lại trang thì vào đúng lúc trực tiếp. |
| FR-056-09 | Chuyển sang Vừa kết thúc khi hệ thống báo hết trận. Ai đang xem, kể cả đang tua lại, thì được xem tiếp tới hết trận rồi mới thấy màn kết thúc. |

**Vừa kết thúc**

| Mã | Yêu cầu |
|---|---|
| FR-056-10 | Trang có nhãn Đã kết thúc và câu báo có hay không có bản xem lại. Bấm được: Hiện tỷ số và các trận khác. Không còn nút phát trực tiếp và nút nhắc. Chuyển sang trạng thái kế khi hệ thống có bản xem lại hoặc highlight. |

**Đã có bản xem lại hoặc highlight**

| Mã | Yêu cầu |
|---|---|
| FR-056-11 | Nút chính phát bản xem lại từ đầu trận, đang xem dở thì xem tiếp (F-044); quyền xem theo F-072. Dưới là dải highlight của trận (F-058). Chỉ có highlight thì dải này đứng đầu và không có nút phát bản xem lại. Bản xem lại có hạn thì trang ghi ngày hết hạn; hết hạn thì trang chỉ còn highlight. Đang xem mà hết hạn thì vẫn xem nốt lượt đó, rời ra rồi mở lại mới không xem được nữa; thế nào là rời ra thì theo FR-033-07. Đây là trạng thái cuối; không còn cả hai thì trang báo trận này không có bản xem lại. |
| FR-056-12 | Tỷ số và diễn biến trên trang được che khi người xem đang tua lại, và trong 24 giờ sau khi trận kết thúc. Bấm Hiện tỷ số thì trang hiện ra và không che lại cho trận đó. Đang phát trực tiếp thì tỷ số và diễn biến trên trang không đi trước hình. |

**Hoãn, huỷ, đổi giờ**

| Mã | Yêu cầu |
|---|---|
| FR-056-13 | Trận hoãn hoặc huỷ thì trang có nhãn Đã hoãn hoặc Đã huỷ, và lý do nếu hệ thống có. Chỉ bấm được các trận khác và chia sẻ. Không có đếm ngược, nút phát, nút nhắc; đang phát thì dừng. Trận hoãn có giờ mới thì về Sắp diễn ra. Trận huỷ thì giữ nguyên trạng thái này. |
| FR-056-14 | Trận đổi giờ thì đếm ngược chạy theo giờ mới, trang ghi thêm giờ cũ. Người đã đặt nhắc, kể cả khách, nhận thông báo của iOS ngay khi trận đổi giờ, hoãn hoặc huỷ; trận hoãn có giờ mới thì được báo thêm lần nữa. App đã đóng hẳn thì các thông báo này vẫn tới, nhưng lời nhắc theo giờ cũ có thể vẫn tới; bấm vào thì trang mở ở trạng thái mới. Sửa giờ nhắc, bỏ lời nhắc và câu báo khi mở app cho người đã tắt thông báo đều theo F-037. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-056-01 | Sắp diễn ra, người xem đã có gói phù hợp | Dải báo | Gói của bạn xem được trận này. | Không có |
| TB-056-02 | Đếm ngược hết mà luồng phát chưa mở | Dải báo | Trận sắp bắt đầu. Bạn không cần tải lại trang. | Không có |
| TB-056-03 | Người xem xem tới hết trận | Màn trống | Trận đấu đã kết thúc. | Xem trận khác, Đóng |
| TB-056-04 | Vừa kết thúc, sẽ có bản xem lại hoặc highlight | Dải báo | Bản xem lại hoặc highlight sẽ có tại trang này. | Không có |
| TB-056-05 | Sau trận, hệ thống báo không có bản nào hoặc không còn bản nào | Dải báo | Trận này không có bản xem lại. | Xem trận khác |
| TB-056-06 | Chỉ có highlight | Dải báo | Trận này chỉ có highlight, không có bản xem lại. | Không có |
| TB-056-07 | Bản xem lại có ngày hết hạn | Dải báo | Bản xem lại có tới hết ngày 06/01. | Không có |
| TB-056-08 | Tỷ số đang được che | Dải báo | Tỷ số đang được che để bạn xem trọn trận. | Hiện tỷ số |
| TB-056-09 | Trận hoãn, chưa có giờ mới | Dải báo | Trận này đã hoãn, chưa có giờ mới. | Xem trận khác |
| TB-056-10 | Trận huỷ | Dải báo | Trận này đã huỷ. | Xem trận khác |
| TB-056-11 | Trận đổi giờ | Dải báo | Trận đổi sang 19:30 ngày 02/01. Giờ cũ là 19:30 ngày 30/12. | Không có |
| TB-056-12 | Trận đã đặt nhắc đổi giờ | Thông báo iOS | Hà Nội gặp Hải Phòng đổi sang 19:30 ngày 02/01. Mở MyTV để cập nhật lời nhắc. | Bấm thì mở trang sự kiện |
| TB-056-13 | Trận đã đặt nhắc bị hoãn | Thông báo iOS | Hà Nội gặp Hải Phòng đã hoãn. MyTV sẽ báo khi có giờ mới. | Bấm thì mở trang sự kiện |
| TB-056-14 | Trận đã đặt nhắc bị huỷ | Thông báo iOS | Hà Nội gặp Hải Phòng đã huỷ. Bấm để xem chi tiết. | Bấm thì mở trang sự kiện |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-056-01 | Không tải được trang | Chưa tải được trang sự kiện. | Thử lại, quay lại trang trước |
| ER-056-02 | Sự kiện đã bị gỡ | Sự kiện này không còn trên MyTV. | Về trang Thể thao |
| ER-056-03 | Quá giờ bắt đầu 15 phút mà luồng phát chưa mở | Trận này chưa có hình. MyTV đang xử lý. | Chờ trang tự chuyển, xem trận khác, gọi tổng đài (F-077) |
| ER-056-04 | Luồng phát của trận mất tín hiệu | Theo F-107 | Theo F-107, gợi ý là trận khác thay cho kênh khác |
| ER-056-05 | Không phát được, mất mạng, hoặc không được xem ở khu vực này | Theo F-044 | Theo F-044 |
| ER-056-06 | Đủ số máy xem cùng lúc | Theo F-074 | Theo F-074 |
| ER-056-07 | Bản xem lại đã hết hạn lúc bấm phát | Bản xem lại này đã hết hạn. | Xem highlight của trận, xem trận khác |
| ER-056-08 | Hồ sơ đang dùng không được xem sự kiện này | Theo F-016, F-017 | Đổi hồ sơ, nhập mã khoá, quay lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang sự kiện, sắp diễn ra | Đang tải, còn trên 24 giờ, còn dưới 24 giờ, có trailer, đã đặt nhắc, đã có gói, chưa có gói, đã đổi giờ, hết đếm ngược mà chưa có hình |
| Trang sự kiện, đang diễn ra | Đang phát trực tiếp, đang tua lại và che tỷ số, khách, còn phút xem thử, cần mua gói, mất tín hiệu |
| Trang sự kiện, sau trận | Vừa kết thúc, không có bản xem lại, có bản xem lại, chỉ có highlight, đang che tỷ số, đã hiện tỷ số |
| Trang sự kiện, hoãn hoặc huỷ | Hoãn chưa có giờ mới, huỷ, có lý do, không có lý do |
| Trang sự kiện, lỗi | Không tải được, không còn sự kiện |
| Thông báo iOS | Đổi giờ, hoãn, huỷ |

Trên iPad cầm ngang, trình phát và thông tin nằm bên trái, highlight và các trận khác nằm bên phải. Cầm dọc thì xếp như iPhone.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-056-01 | 01, 02 | Mở cùng một trận từ trang Thể thao, lịch, trang chủ, tìm kiếm và một đường dẫn chia sẻ | Lần nào cũng vào đúng một trang, đủ hai đội, giải, giờ, nhãn trạng thái, nhãn quyền xem |
| AC-056-02 | 02, 07 | Có gói phù hợp, mở một trận đang diễn ra từ lịch | Trận phát ngay trên trang sự kiện, không phải bấm nút phát, không bị chuyển sang trang kênh |
| AC-056-03 | 03, 06 | Mở trang trước giờ bắt đầu 1 phút, cuộn xuống phần thông tin, không chạm nữa; hệ thống mở luồng phát | Trong 15 giây nhãn đổi thành Trực tiếp, vị trí cuộn không đổi |
| AC-056-04 | 03 | Mở trang trước trận, về màn hình chính của iOS, mở lại app sau khi trận đã bắt đầu | Trang ở trạng thái Đang diễn ra, không phải kéo để tải lại |
| AC-056-05 | 04 | Chỉnh giờ trên máy chậm 1 tiếng rồi mở trang một trận còn 3 giờ nữa | Đếm ngược ghi khoảng 3 giờ, chạy từng giây |
| AC-056-06 | 04 | Mở trang một trận còn 3 ngày nữa | Đếm ngược ghi số ngày và số giờ |
| AC-056-07 | 05 | Là khách, mở trang một trận cần gói sắp diễn ra; bấm trailer, bấm nút nhắc | Trailer phát được, đặt nhắc được; không thấy nút phát trận |
| AC-056-08 | 06 | Hệ thống giữ luồng phát đóng qua giờ bắt đầu, rồi mở sau 5 phút | Thấy TB-056-02, sau đó trang tự chuyển sang Đang diễn ra |
| AC-056-09 | 06 | Giữ luồng phát đóng quá 15 phút sau giờ bắt đầu | Thấy ER-056-03 và lối sang trận khác, trang không trắng |
| AC-056-10 | 07 | Mở cùng một trận đang diễn ra bằng khách, tài khoản chưa có gói, tài khoản có gói | Khách và người chưa có gói thấy nút theo F-072, trận chưa phát; người có gói thấy trận phát |
| AC-056-11 | 08 | Đang xem trực tiếp, tua lại 20 phút, bấm về trực tiếp; rời trang rồi mở lại | Về đúng lúc trực tiếp; mở lại cũng vào lúc trực tiếp |
| AC-056-12 | 09 | Tua lại 30 phút rồi để tới lúc hệ thống báo hết trận | Vẫn xem được 30 phút còn lại, sau đó mới thấy màn kết thúc |
| AC-056-13 | 10 | Mở trang ngay sau khi trận kết thúc | Thấy nhãn Đã kết thúc, câu báo về bản xem lại và các trận khác; không có nút phát trực tiếp hay nút nhắc |
| AC-056-14 | 03, 10, 11 | Để trang mở ở Vừa kết thúc, đưa một highlight lên hệ thống, sau đó đưa bản xem lại | Lần đầu dải highlight tự hiện ở đầu; lần sau có thêm nút phát bản xem lại, bấm thì phát từ đầu trận |
| AC-056-15 | 11 | Mở trang một trận có bản xem lại vừa hết hạn, bấm phát | Thấy ER-056-07, highlight vẫn xem được |
| AC-056-16 | 12 | Mở trang một trận kết thúc 2 giờ trước, bấm Hiện tỷ số, rời đi rồi mở lại | Ban đầu không thấy tỷ số ở đâu trên trang; bấm thì hiện và lần sau vẫn hiện |
| AC-056-17 | 12 | Đang xem trực tiếp, tua lại 10 phút, rồi về trực tiếp | Tỷ số trên trang bị che khi tua lại, hiện lại khi về trực tiếp |
| AC-056-18 | 13 | Chuyển một trận sang hoãn khi đang có người xem; sau đó nhập giờ mới | Trận dừng, trang có nhãn Đã hoãn và lý do; có giờ mới thì trang về Sắp diễn ra với đếm ngược mới |
| AC-056-19 | 13 | Chuyển một trận sắp diễn ra sang huỷ | Trang có nhãn Đã huỷ, không còn đếm ngược và nút nhắc, có trận khác để bấm |
| AC-056-20 | 14 | Đặt nhắc một trận bằng tài khoản và bằng khách trên hai máy, đổi giờ trận, bấm thông báo trên từng máy | Cả hai máy nhận TB-056-12; trang ghi giờ mới và giờ cũ; lời nhắc báo theo giờ mới |
| AC-056-21 | 14 | Đặt nhắc hai trận, đóng hẳn app, hoãn một trận, huỷ một trận; tới giờ cũ mà có lời nhắc thì bấm vào | Nhận TB-056-13 và TB-056-14; bấm lời nhắc cũ thì trang mở ra có nhãn Đã hoãn hoặc Đã huỷ, không có nút phát |
| AC-056-22 | 13, 14 | Nhập giờ mới cho trận đã hoãn ở trên | Nhận TB-056-12 với giờ mới; mở app rồi thì lời nhắc báo theo giờ mới |
| AC-056-23 | 14 | Đặt nhắc, tắt quyền thông báo của MyTV trong iOS, đổi giờ trận, rồi mở app | Thấy câu báo đổi giờ theo F-037, lời nhắc có giờ mới |
| AC-056-24 | 11 | Xem bản xem lại tới phút 30, rời trang, mở lại | Nút chính là Xem tiếp, bấm thì phát từ quanh phút 30 |
| AC-056-25 | 12 | Đang xem trực tiếp, so lúc tỷ số trên trang đổi với lúc bàn thắng hiện trên hình | Tỷ số đổi cùng lúc hoặc sau hình, không lần nào trước |
| AC-056-26 | 07 | Có gói phù hợp, mở đường dẫn chia sẻ của một trận đang diễn ra | Trang ở Đang diễn ra, trận chưa phát; bấm một lần thì vào đúng lúc trực tiếp |
| AC-056-27 | 11 | Đang xem bản xem lại thì tới giờ hết hạn; dừng, tua, xem tới hết; rời trang rồi mở lại | Hình không bị ngắt, dừng và tua vẫn được; mở lại thì không còn nút phát bản xem lại, highlight vẫn xem được |

## F-057 Lịch thi đấu và thông tin trận

Người xem tra lịch bóng đá theo ngày và theo giải, biết trận nào xem được trên MyTV, và đọc thông tin của từng trận.

### Luồng chính

Bắt đầu khi người xem bấm Lịch thi đấu trên trang Thể thao (F-055).

1. App mở lịch của hôm nay, cuộn sẵn tới trận đang diễn ra hoặc trận gần giờ nhất.
2. Người xem đổi ngày hoặc chọn một giải.
3. Người xem bấm một trận để mở trang sự kiện (F-056), trong đó có phần thông tin trận.
4. Quay lại thì lịch còn đúng ngày, đúng giải, đúng chỗ đang đứng.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Lịch thi đấu"] --> T{"Tải lịch hôm nay?"}
  T -->|"Không tải được"| E1["ER-057-01, Thử lại"] --> T
  T -->|"Mất mạng"| E2["ER-057-02, có mạng thì tự tải lại"] --> T
  T -->|"Được"| C{"Ngày và giải đang chọn có trận?"}
  C -->|"Ngày không có trận"| TR1["TB-057-01, tới ngày có trận gần nhất"] --> T
  C -->|"Giải không có trận"| TR2["TB-057-02, xem tất cả giải"] --> C
  C -->|"Có"| D["Danh sách trận theo giải, theo giờ"]
  D -->|"Đổi ngày, đổi giải"| T
  D -->|"Không cập nhật được tỷ số"| E3["ER-057-03, app tự thử lại"] --> D
  D -->|"Bấm nút nhắc"| N["F-037"] --> D
  D -->|"Bấm trận"| P{"MyTV có phát trận này?"}
  P -->|"Trận vừa bị bỏ khỏi lịch"| E4["ER-057-04, tải lại lịch"] --> T
  P -->|"Không"| K["Trang chỉ có thông tin trận, TB-057-03"]
  P -->|"Có"| S["Trang sự kiện theo trạng thái (F-056)"]
  S -->|"Miễn phí"| X1["Khách cũng xem được"]
  S -->|"Cần gói"| X2["Theo F-072; khách theo F-011"]
  K -->|"Xem trận khác"| S
  S & K -->|"Quay lại"| D
```

### Yêu cầu

**Lịch**

| Mã | Yêu cầu |
|---|---|
| FR-057-01 | Lịch mở ở hôm nay. Đầu lịch có dải ngày để chọn ngày trước và ngày sau, số ngày lấy từ hệ thống. Đang ở ngày khác thì có nút Hôm nay. Lịch đang mở mà qua 0 giờ thì Hôm nay là ngày mới, ngày đang xem không tự đổi. |
| FR-057-02 | Lịch mở ra là cuộn sẵn tới trận đang diễn ra; không có thì tới trận gần giờ nhất. Trận bắt đầu hôm trước mà còn đang diễn ra thì có thêm ở đầu lịch hôm nay. |
| FR-057-03 | Trong một ngày, trận gom theo giải, trong mỗi giải xếp theo giờ. Trận thuộc ngày nó bắt đầu, ví dụ trận 02:00 rạng sáng 31/12 nằm ở ngày 31/12. |
| FR-057-04 | Lọc được theo giải: Tất cả hoặc một giải, danh sách lấy từ hệ thống. Đổi ngày thì giữ giải đang chọn. |

**Mỗi trận trong lịch**

| Mã | Yêu cầu |
|---|---|
| FR-057-05 | Mỗi trận có tên và biểu tượng hai đội, giờ, giải, trạng thái, tỷ số nếu có. Trạng thái là một trong: Sắp diễn ra, Trực tiếp, Đã kết thúc, Đã hoãn, Đã huỷ. Chưa có tỷ số thì để trống, không ghi 0 - 0. Chưa có giờ thì ghi "Chưa có giờ". |
| FR-057-06 | Trước khi bấm đã phân biệt được ba loại: trận miễn phí và trận cần gói theo nhãn của F-072, trận MyTV không phát thì ghi "Không phát trên MyTV" và không có nút nhắc. |
| FR-057-07 | Trận sắp diễn ra mà MyTV có phát thì có nút nhắc ngay trên dòng (F-037). |
| FR-057-08 | Trạng thái và tỷ số tự cập nhật, chậm nhất 1 phút sau hệ thống. Lịch hiện tỷ số ngay, kể cả trận vừa kết thúc. |

**Mở trận**

| Mã | Yêu cầu |
|---|---|
| FR-057-09 | Bấm một trận thì mở trang sự kiện (F-056). Quay lại thì lịch còn đúng ngày, đúng giải, đúng vị trí cuộn. |
| FR-057-10 | Thông tin trận trên trang sự kiện chỉ gồm giờ, sân, giải, tỷ số và diễn biến chính (phút, bàn thắng, thẻ đỏ, thay đổi hiệp). Mục nào hệ thống không có thì ẩn. |
| FR-057-11 | Trận MyTV không phát thì trang chỉ có thông tin trận, câu báo và các trận khác MyTV có phát. Không có nút phát, nút nhắc, nút mua gói. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-057-01 | Ngày đang chọn không có trận nào | Màn trống | Ngày 30/12 không có trận nào. | Xem ngày có trận gần nhất |
| TB-057-02 | Giải đang chọn không có trận trong ngày | Màn trống | Giải này không có trận nào trong ngày 30/12. | Xem tất cả giải, Xem ngày có trận gần nhất |
| TB-057-03 | Mở trận MyTV không phát | Dải báo | MyTV không phát trận này. | Xem trận khác |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-057-01 | Không tải được lịch | Chưa tải được lịch thi đấu. | Thử lại |
| ER-057-02 | Mất mạng | Không có kết nối mạng. Lịch cập nhật lúc 20:45. | Xem lịch lần trước, chờ app tự tải lại khi có mạng, mở Tải xuống (NFR-10) |
| ER-057-03 | Không cập nhật được tỷ số quá 3 phút khi có trận đang diễn ra | Tỷ số cập nhật lúc 20:45. | Kéo xuống để tải lại; app vẫn tự thử |
| ER-057-04 | Trận vừa bấm đã bị bỏ khỏi lịch | Trận này không còn trong lịch. | Đóng; lịch tự tải lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Lịch thi đấu | Đang tải, hôm nay có trận đang diễn ra, ngày khác, đang lọc một giải, ngày không có trận, giải không có trận, không tải được, mất mạng, tỷ số cập nhật chậm |
| Dòng trận | Sắp diễn ra, trực tiếp, đã kết thúc, đã hoãn, đã huỷ, chưa có giờ, miễn phí, cần gói, không phát trên MyTV, đã đặt nhắc |
| Thông tin trận trên trang sự kiện | Đủ mục, thiếu sân, chưa có diễn biến, trận MyTV không phát |

Trên iPad cầm ngang, dải ngày và danh sách giải nằm bên trái, các trận nằm bên phải.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-057-01 | 01, 02 | Mở lịch lúc có trận đang diễn ra; đổi sang ngày mai, bấm Hôm nay | Lần nào về hôm nay cũng thấy ngay trận đang diễn ra, không phải cuộn |
| AC-057-02 | 03 | Tìm một trận bắt đầu lúc 02:00 ngày 31/12 | Trận nằm ở ngày 31/12, đúng giải của nó, trên các trận muộn hơn |
| AC-057-03 | 04 | Chọn một giải, đổi sang ba ngày khác nhau | Ngày nào cũng chỉ có trận của giải đó; ngày không có thì thấy TB-057-02 |
| AC-057-04 | 05 | Xem các dòng: trận chưa đá, trận đang đá, trận đã xong, trận hoãn, trận chưa có giờ | Mỗi dòng đúng trạng thái; trận chưa đá không có tỷ số; trận chưa có giờ ghi "Chưa có giờ" |
| AC-057-05 | 06, 07 | Đưa cho một người xem lịch có trận miễn phí, trận cần gói, trận không phát | Người đó chỉ ra đúng ba loại mà không bấm; trận không phát không có nút nhắc |
| AC-057-06 | 08 | Để lịch mở khi có bàn thắng và khi trận kết thúc | Tỷ số và trạng thái đổi trong 1 phút, không phải tải lại |
| AC-057-07 | 08 | Chặn cập nhật tỷ số 3 phút | Thấy ER-057-03 với đúng giờ cập nhật gần nhất |
| AC-057-08 | 09 | Chọn ngày hôm qua và một giải, cuộn xuống, mở một trận rồi quay lại | Vẫn ở ngày hôm qua, giải đó, vị trí cuộn đó |
| AC-057-09 | 10 | Mở một trận đủ dữ liệu, rồi một trận không có sân và diễn biến | Trận đầu có đúng năm mục, không có mục nào khác; trận sau không thấy ô trống |
| AC-057-10 | 11 | Bấm một trận ghi "Không phát trên MyTV" | Thấy thông tin trận và TB-057-03; không có nút phát, nút nhắc hay nút mua gói |
| AC-057-11 | 01, 05 | Tắt mạng rồi mở lịch, sau đó bật mạng | Thấy lịch lần trước và giờ cập nhật; có mạng thì lịch tự tải lại |
| AC-057-12 | 01, 02 | Mở lịch lúc 23:58 khi có trận bắt đầu lúc 23:00, để qua 0 giờ, rồi bấm Hôm nay | Qua 0 giờ danh sách không tự đổi; bấm Hôm nay thì sang ngày mới, trận 23:00 nằm ở đầu |

## F-058 Highlight và chương trình thể thao

Người xem coi lại những lúc hay nhất của trận, và theo dõi các chương trình thể thao riêng của MyTV.

### Luồng chính

**Xem highlight**, bắt đầu khi người xem bấm một highlight ở trang Thể thao, trang sự kiện hoặc kết quả tìm kiếm.

1. Highlight phát ngay. Dưới hình là các highlight khác của trận.
2. Hết một highlight thì app đếm ngược 5 giây rồi sang highlight kế.
3. Người xem bấm Xem trang trận nếu muốn mở trang sự kiện (F-056).

**Xem chương trình thể thao**, bắt đầu khi người xem bấm một chương trình ở dải Chương trình thể thao.

1. App mở trang chương trình, có danh sách số phát hành, số mới nhất đứng đầu.
2. Người xem bấm nút chính hoặc chọn một số để xem.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm một highlight"] --> G{"Còn trên MyTV?"}
  G -->|"Không"| E2["ER-058-02, xem highlight khác"] --> A
  G -->|"Còn"| Q{"Có quyền xem?"}
  Q -->|"Chưa"| M["Màn quyền xem (FR-072-13), khách thì mời đăng nhập (F-011)"]
  M -->|"Mua gói, đăng nhập hoặc xem thử"| P
  Q -->|"Có, nhưng bị khoá theo độ tuổi"| MA["Hỏi mã (F-017)"] -->|"Đúng mã"| P
  Q -->|"Có, hoặc miễn phí"| P["Phát highlight"]
  P -->|"Không phát được, mất mạng"| E1["ER-058-01, theo F-044"] --> P
  P -->|"Danh sách không tải được"| E3["ER-058-03, video vẫn phát"] --> P
  P -->|"Xem trang trận"| S["Trang sự kiện (F-056)"] -->|"Quay lại đúng giây"| P
  P -->|"Hết video"| K{"Còn highlight kế?"}
  K -->|"Còn"| D["TB-058-01, đếm ngược 5 giây"]
  D -->|"Hết giờ, Xem ngay"| G
  D -->|"Huỷ"| X["Dừng ở cuối video"]
  K -->|"Hết"| H["TB-058-02"]
  B["Bấm một chương trình"] --> T{"Tải trang?"}
  T -->|"Không tải được"| E4["ER-058-04, Thử lại"] --> T
  T -->|"Chưa có số nào"| R["TB-058-03, xem chương trình khác"]
  T -->|"Được"| C["Trang chương trình, danh sách số"]
  C -->|"Danh sách số hỏng"| E3b["ER-058-03, Thử lại"] --> C
  C -->|"Bấm phát theo F-072"| V["Phát số đó"] -->|"Hết số"| W{"Có số sau?"}
  W -->|"Có"| V
  W -->|"Không"| Y["Gợi ý chương trình khác"]
```

### Yêu cầu

**Highlight**

| Mã | Yêu cầu |
|---|---|
| FR-058-01 | Mỗi highlight gắn với một trận và có ở trang sự kiện (F-056), dải Highlight mới (F-055), kết quả tìm kiếm (F-025). Trong một trận, highlight xếp theo lúc diễn ra. Ở dải Highlight mới, cái mới nhất đứng trước. |
| FR-058-02 | Thẻ highlight có ảnh, tên, giải, thời lượng, ngày thi đấu và nhãn quyền xem (F-072). |
| FR-058-03 | Highlight do AI cắt có nhãn "AI cắt" trên thẻ và cạnh tên khi đang phát. Highlight do người cắt thì không có nhãn này. |
| FR-058-04 | Từ lúc trận bắt đầu tới 24 giờ sau khi trận kết thúc, highlight dùng tên dạng "Highlight Hà Nội gặp Hải Phòng, phần 1" và ảnh chung của trận, không lộ tỷ số hay đội thắng. Quy tắc này dùng ở mọi nơi highlight xuất hiện, kể cả tìm kiếm, thông báo và Shorts. Hết thời gian đó thì dùng tên và ảnh riêng. |
| FR-058-05 | Bấm highlight thì phát ngay trong trình phát (F-044), dưới hình có highlight khác của trận và nút Xem trang trận. Chưa đủ quyền xem thì hiện Màn quyền xem theo FR-072-13; khách thì được mời đăng nhập (F-011). Mở trang trận rồi quay lại thì về đúng highlight, đúng giây. Highlight không lưu vị trí, lần sau mở lại thì phát từ đầu. |
| FR-058-06 | Hết một highlight thì app đếm ngược 5 giây rồi sang cái diễn ra ngay sau trong cùng trận; không còn thì sang cái mới nhất của trận khác. Cái đã phát trong lượt xem này thì không tự phát lại, không còn cái nào thì hiện TB-058-02. Bấm Huỷ thì dừng. Tắt tự phát tập kế, và câu hỏi còn xem không, theo F-099. Cái kế có nhãn từ mức khoá thì hỏi mã trước khi phát, theo F-017; khách gặp nhãn T16, T18 thì theo FR-011-04. |
| FR-058-07 | Highlight kế cần gói mà người xem chưa đủ quyền thì app dừng ở highlight đó và hiện Màn quyền xem theo FR-072-13, không tự bỏ qua. |

**Chương trình thể thao**

| Mã | Yêu cầu |
|---|---|
| FR-058-08 | Trang chương trình theo F-038, danh sách số theo F-039. Khác ở chỗ mỗi số ghi ngày phát hành thay cho số tập, và số mới nhất đứng đầu. |
| FR-058-09 | Nút chính phát số đang xem dở. Vừa xem xong một số mà số phát hành liền sau chưa xem thì phát số đó, khớp dải Xem tiếp (FR-021-04). Còn lại, kể cả khi chưa xem số nào, thì phát số mới nhất. |
| FR-058-10 | Hết một số thì sang số phát hành liền sau theo F-099; thoát trước khi sang thì nút chính là số đó (FR-058-09). Hết số mới nhất thì app gợi ý tối đa ba chương trình thể thao khác. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-058-01 | Hết một highlight, còn highlight kế | Dải báo | Highlight kế tiếp sau 5 giây.<br>Đang tắt tự phát: Highlight kế tiếp. | Xem ngay, Huỷ |
| TB-058-02 | Hết highlight cuối cùng | Màn trống | Bạn đã xem hết highlight mới. | Xem từ đầu, Xem lịch thi đấu |
| TB-058-03 | Chương trình chưa có số nào | Màn trống | Chương trình này chưa có số nào. | Xem chương trình khác |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-058-01 | Không phát được, hoặc mất mạng khi đang xem | Theo F-044 | Theo F-044 |
| ER-058-02 | Highlight đã bị gỡ | Video này không còn trên MyTV. | Xem highlight khác; đang xem liên tiếp thì app tự sang cái kế |
| ER-058-03 | Không tải được danh sách highlight hoặc danh sách số | Chưa tải được danh sách. | Thử lại; video đang phát vẫn chạy |
| ER-058-04 | Không tải được trang chương trình | Chưa tải được chương trình này. | Thử lại, quay lại trang trước |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Thẻ highlight | Trong 24 giờ sau trận, sau 24 giờ, có nhãn AI cắt, miễn phí, cần gói |
| Trang xem highlight | Đang phát, đếm ngược sang cái kế, không đếm ngược, hết highlight, highlight cần gói, highlight bị khoá theo độ tuổi, danh sách không tải được |
| Trang chương trình | Đang tải, chưa xem số nào, đang xem dở một số, vừa xem xong một số, chưa có số nào, không tải được |

Trên iPad cầm ngang, danh sách highlight nằm bên phải trình phát.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-058-01 | 01 | Đưa ba highlight của một trận lên hệ thống | Trang sự kiện có đủ ba, đúng thứ tự diễn ra; trang Thể thao và tìm kiếm cũng có |
| AC-058-02 | 02, 03 | Xem thẻ của một highlight do AI cắt và một highlight do người cắt, rồi phát cả hai | Chỉ cái do AI cắt có nhãn "AI cắt", trên thẻ và khi đang phát |
| AC-058-03 | 04 | Mở trang Thể thao, trang sự kiện, tìm kiếm và Shorts một giờ sau khi trận kết thúc | Không đoán được tỷ số hay đội thắng từ tên và ảnh highlight nào |
| AC-058-04 | 04 | Mở lại các chỗ đó sau 25 giờ | Highlight có tên và ảnh riêng |
| AC-058-05 | 05 | Xem highlight tới giây 40, bấm Xem trang trận rồi quay lại | Highlight phát tiếp từ giây 40 |
| AC-058-06 | 06 | Mở highlight thứ nhất của trận có hai highlight, xem mà không chạm máy | Đếm ngược 5 giây rồi sang cái thứ hai; hết cái thứ hai thì sang highlight mới nhất của trận khác |
| AC-058-07 | 06 | Để máy tự sang ba highlight liên tiếp | App hỏi còn xem không như F-099 |
| AC-058-08 | 06 | Bấm Huỷ khi đang đếm ngược; sau đó tắt tự phát tập kế trong Cài đặt và xem hết một highlight | Lần đầu dừng ở cuối video; lần sau thẻ hiện mà không đếm ngược |
| AC-058-09 | 07 | Highlight kế cần gói, tài khoản chưa có gói | App dừng ở highlight đó và hiện Màn quyền xem, không tự xem thử |
| AC-058-10 | 08 | Mở một chương trình có 12 số | Danh sách ghi ngày phát hành, số mới nhất ở đầu |
| AC-058-11 | 09 | Mở chương trình chưa xem lần nào, bấm nút chính; xem dở số thứ hai rồi quay lại trang | Lần đầu phát số mới nhất; lần sau nút chính phát tiếp số đang dở |
| AC-058-12 | 10 | Xem hết một số cũ, rồi xem hết số mới nhất | Lần đầu sang số phát hành liền sau; lần sau thấy gợi ý chương trình khác |
| AC-058-13 | 04 | Đưa một highlight có bàn thắng lên hệ thống khi trận còn đang đá, mở trang Thể thao và Shorts | Tên và ảnh không cho biết đội nào ghi bàn |
| AC-058-14 | 06 | Hệ thống chỉ có ba highlight của hai trận; mở một cái rồi để tự chạy | Mỗi cái phát đúng một lần, sau đó thấy TB-058-02 |
| AC-058-15 | 09, 10 | Chương trình có 12 số; xem hết số 5, thoát trước khi app sang số 6, mở lại trang; sau đó xem hết số 12 và mở lại trang | Lần đầu nút chính và thẻ trong Xem tiếp cùng là số 6, từ đầu; lần sau nút chính là số 12 |
| AC-058-16 | 05 | Chưa có gói, bấm một highlight cần gói ở trang Thể thao | Màn quyền xem hiện ngay trên hình; chưa phát, không tự xem thử |
| AC-058-17 | 06 | Khoá từ T16, chưa nhập mã, highlight kế có nhãn T16; làm lại bằng khách | Đếm ngược xong thì app hỏi mã, chưa có hình và tiếng, nhập đúng thì phát; khách thì thấy lời mời đăng nhập |
