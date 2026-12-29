# SRS nhóm F: Trình phát

Trình phát dùng chung cho phim, kênh truyền hình, sự kiện thể thao và nội dung đã tải xuống. Nhóm khác chỉ ghi phần khác đi. Shorts có trình phát riêng ở F-059. Trạng thái đang tải, lỗi và mất mạng theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó, hoặc bước trong luồng chính.

Trong nhóm này, **trên trang** là lúc trình phát nằm ở đầu trang phim, trang kênh hoặc trang sự kiện. **Nội dung trực tiếp** là kênh đang phát, kể cả lúc tua lại (F-034), và sự kiện đang diễn ra. Mỗi tính năng có dòng **Dùng cho** để biết loại nội dung nào có tính năng đó.

## F-044 Điều khiển cơ bản

Người xem phát, dừng, tua và xem toàn màn hình. Mở lại thì xem tiếp từ chỗ dừng.

**Dùng cho**: phim, kênh, sự kiện, nội dung đã tải xuống. Phần khác nhau giữa các loại ở FR-044-13.

### Luồng chính

Bắt đầu khi người xem bấm phát một nội dung được xem (F-072).

1. App phát nội dung. Đang xem dở thì phát tiếp từ chỗ dừng.
2. Người xem chạm vào hình để hiện lớp điều khiển, rồi dừng, tua hoặc mở toàn màn hình.
3. Rời trình phát thì app ghi lại vị trí đang xem.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm phát"] --> Q{"Phát được không?"}
  Q -->|"Chưa đủ quyền xem"| K["Theo F-072; khách F-011; hồ sơ F-016, F-017"]
  Q -->|"Không có mạng"| E2
  Q -->|"Sai khu vực, đã bị gỡ"| E34["ER-044-03, ER-044-04: xem nội dung khác"]
  Q -->|"Đủ số máy, bản tải hết hạn hay hỏng"| E59["ER-044-05 theo F-074, ER-044-09 theo F-043"]
  Q -->|"Kênh, sự kiện đang mất tín hiệu"| E10["ER-044-10, theo F-107"]
  Q -->|"Hệ thống không trả lời"| E7["ER-044-07"] -->|"Thử lại"| A
  Q -->|"Được"| D{"Loại nội dung?"}
  D -->|"Kênh, sự kiện trực tiếp"| TT["Vào trực tiếp, không ghi vị trí"] --> P
  D -->|"Loại khác"| XT["Xem dở: từ chỗ dừng, có nút Xem từ đầu; còn lại: từ đầu"] --> P
  P["Đang phát"] -->|"Chạm, dừng, tua, toàn màn hình"| DK["Lớp điều khiển, tự ẩn sau 3 giây"] --> P
  P -->|"Mạng yếu, hình đứng"| Y["Giữ hình cuối, tự tải tiếp"] -->|"Có hình"| P
  Y -->|"Quá 15 giây"| NN{"Nguyên nhân? Kênh, sự kiện trực tiếp thì tách theo F-107"}
  NN -->|"Kênh, sự kiện mất tín hiệu"| E10
  NN -->|"Máy mất mạng"| E2
  NN -->|"Mạng yếu"| E6["ER-044-06"] -->|"Thử lại, Giảm chất lượng, hoặc tự có hình"| P
  P -->|"Máy mất mạng"| OFF["Dải báo, phát nốt phần tải sẵn"] -->|"Có mạng lại"| P
  OFF -->|"Hết phần tải sẵn"| E2["ER-044-02, trực tiếp thì theo F-107; mở Tải xuống theo NFR-10"]
  E2 -->|"Có mạng lại thì tự phát tiếp"| P
  E2 -->|"Mất mạng quá 2 phút, nội dung cần gói mà đã đủ số máy"| E59
  P -->|"Luồng phát lỗi"| E1["ER-044-01 kèm mã lỗi, gọi tổng đài được"] -->|"Thử lại"| P
  P -->|"Phiên hết hạn, thiết bị bị gỡ"| E8["ER-044-08, về chế độ khách; hồ sơ trẻ em thì về màn đăng nhập (F-002)"]
  P -->|"Nội dung chuyển từ miễn phí sang cần gói"| E11["Dừng; khách thấy ER-011-01, chưa có gói thì Màn quyền xem (F-072)"]
  P -->|"Cuộc gọi, khoá máy, rút tai nghe"| DUNG["Dừng"] -->|"Hết cuộc gọi, hoặc bấm phát; quá 2 phút với nội dung cần gói thì kiểm số máy trước (FR-074-04)"| P
  P -->|"Rời trình phát, rời app"| G["Ghi vị trí; thu nhỏ theo F-102"]
  P -->|"Có quảng cáo, hết giờ xem thử, hết nội dung"| H["Theo F-073, F-103, F-099"]
```

### Yêu cầu

**Lớp điều khiển**

| Mã | Yêu cầu |
|---|---|
| FR-044-01 | Chạm vào hình thì hiện, chạm lần nữa thì ẩn. Đang phát thì tự ẩn sau 3 giây không ai chạm; đang dừng, đang kéo thanh thời gian hoặc đang bật VoiceOver thì không tự ẩn. |
| FR-044-02 | Có nút phát hoặc dừng, lùi 10 giây, tới 10 giây, thanh thời gian, thời gian đã xem và còn lại, toàn màn hình, Thu nhỏ (F-102). Trên trang thì Âm thanh và phụ đề, Tốc độ, Chất lượng, Chia sẻ gom trong nút Tuỳ chọn; toàn màn hình thì các nút này hiện ra ngoài, có thêm Khoá màn hình và Danh sách tập. |
| FR-044-03 | Kéo thanh thời gian thì hiện mốc giờ và hình xem trước ở điểm đang kéo; thả tay mới tua. Nội dung không có hình xem trước thì chỉ hiện mốc giờ. |
| FR-044-04 | Toàn màn hình trên iPhone nằm ngang, trên iPad theo F-052. Thoát ra thì về đúng chỗ cũ trên trang trước, nội dung vẫn phát. |

**Vị trí đang xem**

| Mã | Yêu cầu |
|---|---|
| FR-044-05 | App ghi vị trí mỗi 10 giây khi đang phát, và ghi ngay khi dừng, tua xong, đổi nội dung, rời trình phát hoặc rời app. Vị trí chưa qua giây thứ 30 thì chưa ghi; đã có vị trí cũ mà dừng trước giây thứ 30 thì giữ vị trí cũ. Không có mạng thì ghi trên máy, có mạng lại thì gửi lên hệ thống.<br>Mỗi vị trí gửi lên có kèm giờ xem. Lượt xem diễn ra trước lúc xoá lịch sử (FR-076-10) mà gửi lên sau thì hệ thống bỏ. Nội dung đang phát lúc xoá thì phần xem sau đó ghi như một lượt xem mới. |
| FR-044-06 | Vị trí theo hồ sơ, dùng cho Xem tiếp (F-021) trên mọi thiết bị; các thiết bị khác nhau thì lấy lần xem gần nhất. Xem tiếp từ chỗ dừng thì có nút Xem từ đầu, hiện trong 5 giây đầu.<br>**Khách**: vị trí chỉ lưu trên máy, giữ 90 ngày kể từ lần xem cuối của nội dung đó. Quá hạn hoặc gỡ app thì mất, lần sau mở phát từ đầu. |
| FR-044-07 | Xem quá 95% thời lượng, hoặc sang tập sau từ thẻ Tập kế tiếp (F-099), thì tính là đã xem xong; lần sau mở phát từ đầu. |

**Khi có chuyện xen vào**

| Mã | Yêu cầu |
|---|---|
| FR-044-08 | Mạng yếu làm hình đứng thì app giữ hình cuối, hiện biểu tượng đang tải sau 1 giây và tự tải tiếp. Quá 15 giây thì báo ER-044-06; app vẫn tải ngầm, có hình lại thì câu báo tự mất. Giảm chất lượng là chuyển xuống mức thấp nhất nội dung có; đang ở mức thấp nhất thì không hiện nút này.<br>**Kênh truyền hình và sự kiện đang trực tiếp**: hình đứng quá 15 giây thì app tách nguyên nhân theo F-107 rồi mới báo, mỗi lần một câu. Kênh hoặc sự kiện mất tín hiệu thì hiện ER-044-10, không báo mạng yếu; máy mất mạng thì hiện câu báo của F-107; chỉ khi mạng yếu mới hiện ER-044-06. |
| FR-044-09 | Có cuộc gọi, chuông báo hoặc Siri thì dừng; hết thì phát tiếp nếu trước đó đang phát. Rút tai nghe, tai nghe không dây mất kết nối hoặc app khác phát tiếng thì dừng và không tự phát lại. |
| FR-044-10 | Đang phát thì màn hình không tự tắt, và vẫn có tiếng khi máy để chế độ im lặng. Đang dừng hoặc đang báo lỗi thì màn hình tắt theo cài đặt của iOS. |
| FR-044-11 | Màn khoá, tai nghe và Trung tâm điều khiển của iOS phát, dừng, tua được (trừ lúc có quảng cáo), hiện tên và ảnh nội dung. Khoá máy khi đang phát thì nội dung dừng; bấm phát trên màn khoá thì nghe tiếp phần tiếng, mở khoá máy thì hình hiện lại đúng chỗ. |
| FR-044-12 | Mọi lỗi phát hiện câu báo ngay trên hình, nền là hình cuối hoặc ảnh nội dung, không để màn đen. Câu báo nói rõ chuyện gì và có ít nhất một nút đi tiếp; nút quay lại luôn bấm được. Lỗi từ luồng phát hoặc hệ thống có kèm mã lỗi để đọc cho tổng đài. |
| FR-044-13 | Điều khiển theo loại nội dung:<br>**Phim, chương trình xem lại, sự kiện đã phát xong**: đủ như FR-044-02, có ghi vị trí.<br>**Kênh, sự kiện đang trực tiếp**: thanh thời gian là đoạn tua lại được, có nút về trực tiếp, theo F-034; đang ở trực tiếp thì nút tới 10 giây mờ đi; không có Tốc độ; không ghi vị trí, mở lại thì vào trực tiếp.<br>**Nội dung đã tải xuống**: phát không cần mạng; không có Chất lượng; còn lại như phim. |
| FR-044-14 | Máy mất mạng thì app hiện dải báo và phát nốt phần đã tải sẵn; hết phần đó thì giữ hình cuối và báo ER-044-02. Nội dung đã tải xuống thì phát bình thường, không có dải báo. Có mạng lại thì trong 5 giây app tự phát tiếp đúng chỗ, không phải bấm; kênh và sự kiện đang ở trực tiếp thì phát tiếp ở trực tiếp, đang tua lại thì từ chỗ đang xem.<br>**Ngoại lệ**: mất mạng quá 2 phút khi xem nội dung cần gói thì app kiểm số máy trước khi phát tiếp (FR-074-04). Còn chỗ thì tự phát; đủ máy thì không phát, hiện TB-074-01, gói chỉ xem trên một máy thì TB-074-02. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-044-01 | Mở nội dung đang xem dở | Thông báo ngắn, trong 5 giây đầu | Xem tiếp từ phút 20. | Xem từ đầu |
| TB-044-02 | Máy mất mạng, còn phần tải sẵn | Dải báo, hiện tới khi có mạng | Mất kết nối mạng. Đang phát phần đã tải sẵn. | Không có |
| TB-044-03 | Có mạng lại | Thông báo ngắn, tự ẩn sau 3 giây | Đã có mạng lại. | Không có |
| TB-044-04 | Bấm Giảm chất lượng | Thông báo ngắn, tự ẩn sau 3 giây | Đã giảm chất lượng hình. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-044-01 | Luồng phát lỗi | Chưa phát được nội dung này. Mã lỗi: 103. | Thử lại, gọi tổng đài (F-077) |
| ER-044-02 | Mất mạng và đã hết phần tải sẵn, hoặc bấm phát khi không có mạng | Mất kết nối mạng. Có mạng lại, nội dung sẽ tự phát tiếp. | Chờ, Thử lại, mở Tải xuống (NFR-10) |
| ER-044-03 | Không được xem ở khu vực này | Nội dung này không xem được ở nơi bạn đang đứng. | Xem nội dung khác |
| ER-044-04 | Nội dung đã bị gỡ | Nội dung này không còn trên MyTV. | Xem nội dung tương tự |
| ER-044-05 | Quá số máy xem cùng lúc, khi bắt đầu phát hoặc khi phát tiếp sau hơn 2 phút ngắt | Theo F-074 | Theo F-074 |
| ER-044-06 | Mạng yếu, chờ hình quá 15 giây, lúc mới mở hoặc giữa chừng. Với kênh và sự kiện đang trực tiếp thì chỉ khi F-107 xác định là do mạng yếu | Mạng đang yếu, hình chưa tải kịp. | Thử lại, Giảm chất lượng, hoặc chờ |
| ER-044-07 | Bấm phát mà hệ thống báo lỗi hoặc quá 15 giây không trả lời | MyTV đang gặp sự cố, chưa phát được. Mã lỗi: 500. | Thử lại, gọi tổng đài (F-077) |
| ER-044-08 | Phiên hết hạn hoặc thiết bị bị gỡ khi đang phát | Theo FR-002-22; hồ sơ trẻ em theo FR-002-25 | Đăng nhập lại; hồ sơ thường thì xem tiếp được nội dung dành cho khách |
| ER-044-09 | Bản tải xuống đã hết hạn hoặc bị hỏng | Theo F-043 | Theo F-043 |
| ER-044-10 | Kênh, hoặc sự kiện đang trực tiếp, mất tín hiệu | Kênh theo F-107, sự kiện theo ER-056-04 | Theo F-107, sự kiện thì gợi ý trận khác |

Mã lỗi trong bảng là ví dụ, app hiện mã hệ thống trả về; lỗi của luồng phát thì hiện mã trong bảng mã lỗi phát ở tài liệu API. Mốc 15 giây lúc mới mở tính từ lúc bấm phát, không tính quảng cáo: hệ thống chưa trả lời thì là ER-044-07, đã trả lời mà chưa có hình thì là ER-044-06. Với kênh và sự kiện đang trực tiếp, câu báo khi hết phần tải sẵn và khi có mạng lại theo F-107, thay cho ER-044-02 và TB-044-03. Nội dung đang xem chuyển từ miễn phí sang cần gói thì dừng: khách theo ER-011-01, người đã đăng nhập mà chưa có gói phù hợp thì thấy Màn quyền xem (FR-072-12).

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát trên trang (dọc) | Đang tải, đang phát, đang dừng, lớp điều khiển, bảng Tuỳ chọn, đang kéo thanh thời gian, mạng yếu, mất mạng còn phần tải sẵn, lỗi |
| Trình phát toàn màn hình (ngang) | Như trên, thêm nút Xem từ đầu, hết nội dung; mỗi loại nội dung ở FR-044-13 một bản lớp điều khiển |
| Màn khoá của iOS | Đang phát, đang dừng, đang có quảng cáo |

Trên iPad, nút và chữ giữ cỡ như iPhone, thanh thời gian kéo dài theo bề rộng.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-044-01 | 01 | Đang phát, chạm vào hình rồi không làm gì; lặp lại khi đang dừng | Đang phát thì lớp điều khiển ẩn sau 3 giây; đang dừng thì còn nguyên |
| AC-044-02 | 02, 03 | Bấm lùi, tới, rồi kéo thanh thời gian và giữ | Mỗi lần bấm đổi đúng 10 giây; khi giữ thì thấy mốc giờ, hình chỉ đổi sau khi thả |
| AC-044-03 | 04 | Đang cuộn giữa trang phim, mở toàn màn hình rồi thoát | Về đúng vị trí cuộn cũ, phim vẫn phát |
| AC-044-04 | 05, 06 | Xem tới phút 20, tắt hẳn app, mở phim đó trên máy khác cùng hồ sơ | Phát tiếp quanh phút 20, lệch không quá 10 giây; bấm Xem từ đầu thì về phút 0 |
| AC-044-05 | 07 | Xem hết phim rồi mở lại | Phát từ đầu; phim không còn trong Xem tiếp |
| AC-044-06 | 08 | Đang phát thì bóp mạng còn 50 kbps cho tới khi hình đứng quá 15 giây; sau đó trả lại tốc độ mạng. Làm lại, lần này bấm Giảm chất lượng | Hình cuối giữ nguyên, có biểu tượng đang tải; sau 15 giây có Thử lại và Giảm chất lượng; mạng khoẻ lại thì câu báo tự mất, phim chạy tiếp. Lần sau bảng Chất lượng ghi mức thấp nhất |
| AC-044-07 | 09 | Nhận cuộc gọi rồi cúp máy; sau đó rút tai nghe | Sau cuộc gọi thì phát tiếp; rút tai nghe thì dừng hẳn |
| AC-044-08 | 10 | Để máy ở chế độ im lặng, phát phim 10 phút không chạm máy | Có tiếng; màn hình không tắt |
| AC-044-09 | 11 | Khoá máy khi đang phát, bấm phát rồi dừng trên màn khoá, mở khoá máy | Khoá máy thì phim dừng; màn khoá có tên phim, bấm phát thì có tiếng; mở máy thì hình đúng chỗ vừa nghe |
| AC-044-10 | 12 | Mở một nội dung bị lỗi luồng phát | Thấy câu báo lỗi, mã lỗi và Thử lại, không phải màn đen; bấm quay lại được |
| AC-044-11 | 14 | Đang xem phim ở phút 12 thì bật chế độ máy bay; chờ hết phần tải sẵn; 2 phút sau tắt chế độ máy bay | Thấy dải báo và phim vẫn chạy; hết phần tải sẵn thì thấy ER-044-02 trên hình cuối; có mạng lại thì trong 5 giây phim tự chạy tiếp đúng chỗ |
| AC-044-12 | 14 | Làm như trên với một kênh đang trực tiếp | Có mạng lại thì kênh phát ở trực tiếp, không phải ở lúc mất mạng |
| AC-044-13 | 13, 14 | Mở lần lượt một phim, một kênh trực tiếp, một phim đã tải xuống khi tắt mạng | Phim đủ nút; kênh không có Tốc độ, nút tới 10 giây mờ; phim đã tải phát được, không có Chất lượng, không có dải báo mất mạng |
| AC-044-14 | 05, 06 | Máy A tắt mạng, xem phim đã tải tới phút 30; sau đó máy B xem phim đó tới phút 50; bật mạng ở máy A rồi mở lại phim | Máy A phát tiếp quanh phút 50 |
| AC-044-15 | 05 | Mở một phim mới, xem 10 giây rồi thoát | Phim không có trong Xem tiếp |
| AC-044-16 | 06 | Là khách, xem phim miễn phí tới phút 5, tắt app, mở lại phim đó | Phát tiếp quanh phút 5 |
| AC-044-17 | 12 | Chặn máy chủ MyTV rồi bấm phát một phim | Chậm nhất 15 giây sau thấy ER-044-07; mở lại máy chủ, bấm Thử lại thì phim phát |
| AC-044-18 | 12, 14 | Tắt mạng, bấm phát một phim chưa tải, rồi bật mạng | Thấy ER-044-02 trên ảnh phim; có mạng lại thì phim tự phát |
| AC-044-19 | 02 | Mở lớp điều khiển trên trang, rồi khi toàn màn hình | Trên trang có nút Tuỳ chọn; toàn màn hình có đủ nút, thêm Khoá màn hình |
| AC-044-20 | bước 1 | Trên Wi-Fi, bấm phát 10 phim khác nhau | Lần nào cũng có hình trong 3 giây (NFR-02) |
| AC-044-21 | 08 | Xem một kênh, lần lượt: ngắt luồng của kênh; tắt mạng của máy; bóp mạng còn 50 kbps. Mỗi lần chờ hình đứng quá 15 giây | Lần lượt thấy ER-044-10, câu báo mất mạng của F-107, rồi ER-044-06; mỗi lần chỉ một câu báo |
| AC-044-22 | 05 | Xem một phim tới phút 20 rồi thoát; mở lại, bấm Xem từ đầu, xem tới giây 20 thì thoát; mở lại lần nữa | Lần cuối phát tiếp quanh phút 20 |
| AC-044-23 | 08 | Xem một trận đang trực tiếp thì ngắt luồng của trận, chờ hình đứng quá 15 giây | Thấy câu báo của ER-056-04 kèm gợi ý trận khác; không thấy ER-044-06 |
| AC-044-24 | 05 | Máy A tắt mạng, xem phim đã tải tới phút 30 rồi thoát; trên máy B xoá lịch sử xem của cùng hồ sơ; bật mạng ở máy A, mở lại phim trên cả hai máy | Phim không trở lại Xem tiếp; cả hai máy phát từ đầu |
| AC-044-25 | 05 | Máy A đang phát phim ở phút 20 thì xoá lịch sử xem trên máy B; máy A xem thêm 2 phút rồi thoát | Phim trên máy A không ngắt; phim có lại trong Xem tiếp, mở ra thì tiếp quanh phút 22 |
| AC-044-26 | 06 | Là khách, xem phim miễn phí tới phút 5; mở lại sau 89 ngày; làm lại và mở sau 91 ngày; làm lại, gỡ app rồi cài lại | Lần đầu phát tiếp quanh phút 5; hai lần sau phát từ đầu |
| AC-044-27 | 12 | Là khách, đang xem một phim miễn phí thì hệ thống đổi phim đó sang cần gói | Trong 10 giây phim dừng và thấy ER-011-01 |
| AC-044-28 | 14 | Gói xem cùng lúc 2 máy. Máy A đang xem phim cần gói thì mất mạng 3 phút, trong lúc đó hai máy khác bấm phát, rồi máy A có mạng lại; làm lại khi không có máy nào khác xem; làm lại với máy A xem phim miễn phí và hai máy khác đang xem | Lần đầu máy A không tự phát mà thấy TB-074-01; hai lần sau tự phát trong 5 giây |
| AC-044-29 | 12 | Đã đăng nhập, chưa có gói, đang xem một phim miễn phí thì hệ thống đổi phim đó sang cần gói | Trong 10 giây phim dừng và thấy Màn quyền xem; phút xem thử chưa bị trừ |

## F-045 Cử chỉ

Người xem tua, chỉnh sáng và âm lượng bằng tay, không cần tìm nút.

**Dùng cho**: phim, kênh, sự kiện, nội dung đã tải xuống. Trên kênh và sự kiện trực tiếp, lùi và tới chỉ trong đoạn tua lại được (F-034).

### Luồng chính

Bắt đầu khi trình phát đang mở. Chạm hai lần dùng được cả trên trang lẫn toàn màn hình; vuốt dọc chỉ dùng khi toàn màn hình.

1. Chạm hai lần bên trái để lùi, bên phải để tới.
2. Vuốt dọc cạnh trái để chỉnh độ sáng, cạnh phải để chỉnh âm lượng.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trình phát đang mở"] --> L{"Lần đầu toàn màn hình?"}
  L -->|"Đúng"| H["Hướng dẫn cử chỉ, chạm để bỏ qua"] --> C
  L -->|"Không"| C{"Cử chỉ nào?"}
  C -->|"Chạm hai lần nửa trái"| T["Lùi 10 giây, cộng dồn; quá đầu thì về phút 0"]
  C -->|"Chạm hai lần nửa phải"| P{"Còn tua tới được?"}
  P -->|"Còn"| P1["Tới 10 giây, cộng dồn"]
  P -->|"Quá cuối phim"| HET["Hết nội dung (F-099)"]
  P -->|"Đang ở trực tiếp"| E1["ER-045-01, vẫn phát trực tiếp"]
  C -->|"Vuốt dọc"| TM{"Toàn màn hình?"}
  TM -->|"Không"| CU["Trang cuộn"]
  TM -->|"Có, đang phóng quá đầy màn"| PZ["Di chuyển vùng xem (F-050)"]
  TM -->|"Có, cạnh trái"| S1["Độ sáng"] --> X["Thoát thì về độ sáng cũ"]
  TM -->|"Có, cạnh phải"| V["Âm lượng"]
  C -->|"Vuốt từ mép màn hình"| I["Cử chỉ của iOS"]
  C -->|"Đang có quảng cáo"| Q["Không tua; sáng và âm lượng vẫn chỉnh được"]
  C -->|"Đang khoá màn hình"| K["Không có gì đổi (F-047)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-045-01 | Chạm hai lần nửa trái lùi 10 giây, nửa phải tới 10 giây. Chạm tiếp thì cộng dồn và hiện tổng số giây. |
| FR-045-02 | Vuốt dọc cạnh trái chỉnh độ sáng, cạnh phải chỉnh âm lượng, có thanh hiện mức đang chỉnh. Mỗi cạnh rộng một phần ba màn hình. |
| FR-045-03 | Cử chỉ chỉnh sáng và âm lượng chỉ chạy khi toàn màn hình, để không vướng việc cuộn trang. |
| FR-045-04 | Thoát toàn màn hình, rời app hoặc thoát trình phát thì độ sáng máy về mức trước khi xem. |
| FR-045-05 | Vuốt từ mép màn hình vẫn là cử chỉ của iOS, app không giành. |
| FR-045-06 | Lần đầu mở toàn màn hình trên máy, app chỉ cách dùng cử chỉ một lần, sau khi quảng cáo và cảnh báo nội dung (F-053) đã ẩn. Chạm bất kỳ đâu để bỏ qua, không chạm thì tự ẩn sau 5 giây; nội dung vẫn phát. |
| FR-045-07 | Lùi quá đầu thì về phút 0; tới quá cuối thì tính là hết nội dung (F-099). Trên kênh và sự kiện trực tiếp thì dừng ở giới hạn của F-034. |
| FR-045-08 | Đang phóng to quá đầy màn (F-050) thì kéo một ngón là di chuyển vùng xem, không chỉnh sáng hay âm lượng. |
| FR-045-09 | Bật VoiceOver thì các cử chỉ này tắt, người xem dùng nút lùi và tới. iPad có bàn phím rời: phím cách phát hoặc dừng, mũi tên trái và phải lùi và tới 10 giây, mũi tên lên và xuống chỉnh âm lượng. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-045-01 | Lần đầu mở toàn màn hình | Hộp báo phủ trên hình, tự ẩn sau 5 giây | Chạm hai lần bên trái để lùi, bên phải để tới 10 giây. Vuốt dọc cạnh trái để chỉnh độ sáng, cạnh phải để chỉnh âm lượng. | Không có, chạm bất kỳ đâu để đóng |
| TB-045-02 | Đang lùi hoặc tới bằng chạm hai lần | Thông báo ngắn ở nửa màn vừa chạm, ẩn sau 1 giây | Tới 30 giây | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-045-01 | Đang ở trực tiếp, chạm hai lần để tới | Bạn đang xem trực tiếp. | Xem tiếp trực tiếp, hoặc lùi lại (F-034) |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát toàn màn hình | Đang lùi, đang tới có tổng số giây, đang ở trực tiếp, thanh độ sáng, thanh âm lượng, hướng dẫn lần đầu |
| Trình phát trên trang | Đang lùi, đang tới có tổng số giây |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-045-01 | 01 | Chạm hai lần nửa phải, rồi chạm thêm hai cái | Tới tổng cộng 30 giây; số giây hiện đúng |
| AC-045-02 | 02 | Vuốt lên cạnh trái, rồi cạnh phải | Màn hình sáng hơn; tiếng to hơn; thanh mức khớp |
| AC-045-03 | 03 | Vuốt dọc trên trình phát khi chưa toàn màn hình | Trang cuộn, độ sáng không đổi |
| AC-045-04 | 04 | Giảm độ sáng khi xem rồi thoát toàn màn hình; làm lại rồi về màn hình chính của iOS | Cả hai lần độ sáng về như trước |
| AC-045-05 | 05 | Vuốt từ đáy màn hình lên khi đang xem | Về màn hình chính của iOS |
| AC-045-06 | 06 | Mở toàn màn hình lần đầu với một phim có cảnh báo, rồi lần thứ hai | Hướng dẫn chỉ hiện ở lần đầu, sau khi cảnh báo đã ẩn, không đè lên nhau |
| AC-045-07 | 07 | Ở giây 5 của phim, chạm hai lần nửa trái; ở 5 giây cuối, chạm hai lần nửa phải | Về phút 0; phim kết thúc như khi xem hết |
| AC-045-08 | 07 | Đang ở trực tiếp, chạm hai lần nửa phải, rồi nửa trái | Thấy câu "Bạn đang xem trực tiếp."; sau đó kênh lùi 10 giây |
| AC-045-09 | 08 | Phóng 3 lần rồi kéo dọc ở cạnh trái | Vùng xem di chuyển, độ sáng không đổi |
| AC-045-10 | 09 | Bật VoiceOver rồi tới 10 giây bằng nút; trên iPad bấm phím cách và mũi tên phải | Nút được đọc tên và chạy đúng; bàn phím dừng và tới 10 giây |

## F-046 Tốc độ phát

Người xem đổi tốc độ phát của phim.

**Dùng cho**: phim, chương trình xem lại, sự kiện đã phát xong, highlight, chương trình và tin thể thao, nội dung đã tải xuống. Không dùng cho kênh và sự kiện trực tiếp, kể cả lúc tua lại.

### Luồng chính

Bắt đầu khi bấm Tốc độ trong lớp điều khiển.

1. App hiện các mức tốc độ, mức đang dùng được đánh dấu.
2. Chọn một mức thì phát theo mức đó ngay.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở lớp điều khiển"] --> L{"Loại nội dung?"}
  L -->|"Kênh, sự kiện trực tiếp, đang tua lại"| K["Không có nút Tốc độ"]
  L -->|"Loại khác"| B["Bảng Tốc độ, nội dung vẫn phát"]
  B -->|"Chạm ra ngoài"| G["Đóng bảng, giữ mức cũ"]
  B -->|"Chọn một mức"| C["Phát theo mức mới, bảng tự đóng"]
  C --> S1{"Sau đó?"}
  S1 -->|"Có quảng cáo"| Q["Quảng cáo chạy 1x"] -->|"Hết quảng cáo"| C
  S1 -->|"Sang tập khác, app tự sang phần kế, thu nhỏ, khoá máy"| T["Giữ mức đã chọn"]
  S1 -->|"Tự mở nội dung khác, sang trực tiếp, mở lại trình phát"| V["Về 1x"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-046-01 | Có các mức 0,5x; 0,75x; 1x; 1,25x; 1,5x; 2x. Mức 1x ghi thêm chữ Bình thường. |
| FR-046-02 | Đổi tốc độ không làm đổi cao độ giọng nói, phụ đề vẫn khớp. |
| FR-046-03 | **Giữ mức đã chọn** khi sang tập khác của cùng phim, và khi app tự sang phần kế tiếp: tập sau (F-099), chương trình xem lại (F-033), highlight, số chương trình và tin thể thao (F-055, F-058).<br>**Về 1x** khi người xem tự mở nội dung khác, khi chuyển sang trực tiếp, và khi thoát trình phát rồi mở lại. |
| FR-046-04 | Nội dung trực tiếp không có mục này. Quảng cáo luôn chạy ở tốc độ 1x, hết quảng cáo thì về mức đã chọn. |
| FR-046-05 | Nội dung vẫn phát khi bảng mở. Chọn một mức thì bảng tự đóng; chạm ra ngoài thì đóng và giữ mức cũ. |
| FR-046-06 | Khác 1x thì nút Tốc độ ghi mức đang dùng. Thu nhỏ (F-102) và nghe trên màn khoá vẫn theo mức đó. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-046-01 | Đổi mức xong | Thông báo ngắn, tự ẩn sau 2 giây | Tốc độ 1,5x | Không có |

### Lỗi và ngoại lệ

Không có lỗi riêng.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Bảng Tốc độ | Đang ở 1x, đã đổi mức |
| Lớp điều khiển | Nút Tốc độ ghi mức đang dùng khi khác 1x |

Trên iPad và khi iPhone nằm ngang, bảng mở cạnh nút, không phủ kín hình. iPhone dọc thì bảng trượt lên từ đáy.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-046-01 | 01, 02 | Chọn từng mức khi đang có phụ đề | Phát đúng mức; giọng không bị méo; phụ đề khớp |
| AC-046-02 | 03 | Chọn 1,5x, bấm sang tập sau, rồi mở phim khác | Tập sau ở mức 1,5x; phim khác ở mức 1x |
| AC-046-03 | 04 | Mở một kênh trực tiếp, tua lại 10 phút; sau đó mở một chương trình xem lại | Kênh không có mục Tốc độ cả hai lúc; chương trình xem lại thì có |
| AC-046-04 | 04 | Chọn 2x rồi xem tới lúc có quảng cáo giữa phim | Quảng cáo chạy tốc độ thường; sau quảng cáo phim lại chạy 2x |
| AC-046-05 | 05 | Mở bảng, chạm ra ngoài; mở lại, chọn 1,25x | Lần đầu mức không đổi; lần sau bảng tự đóng và phim chạy 1,25x, không lúc nào bị dừng |
| AC-046-06 | 06 | Chọn 1,5x rồi thu nhỏ | Nút ghi 1,5x; cửa sổ nhỏ vẫn chạy 1,5x |
| AC-046-07 | 03 | Xem lại một chương trình ở 1,5x, chờ app tự sang chương trình kế; bấm Về trực tiếp; rồi tự mở một chương trình xem lại khác | Chương trình kế vẫn 1,5x; trực tiếp chạy 1x; chương trình tự mở chạy 1x |

## F-047 Khoá màn hình

Người xem khoá thao tác chạm để không bấm nhầm khi đang xem.

**Dùng cho**: phim, kênh, sự kiện, nội dung đã tải xuống, khi toàn màn hình.

### Luồng chính

Bắt đầu khi bấm Khoá màn hình trong lớp điều khiển toàn màn hình.

1. App ẩn mọi nút và ngừng nhận cử chỉ.
2. Chạm vào hình thì hiện nút Mở khoá trong 3 giây.
3. Giữ nút Mở khoá để dùng lại bình thường.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Toàn màn hình, bấm Khoá màn hình"] --> K["Đang khoá: nút và cử chỉ tắt, không xoay"]
  K -->|"Chạm vào hình"| N["Hiện nút Mở khoá 3 giây"]
  N -->|"Không làm gì, chạm nhẹ"| K
  N -->|"Giữ 1 giây; VoiceOver thì chạm hai lần"| M["Mở khoá, dùng bình thường"]
  K -->|"Hết tập, hết chương trình"| T["Phát tiếp phần kế, vẫn khoá"] --> K
  K -->|"Quảng cáo, lỗi, màn cần trả lời"| Q["Nút của phần đó bấm được ngay"] -->|"Xử lý xong"| K
  K -->|"Dải nhắc lịch, dải phút cuối xem thử"| DB["Dải vẫn hiện, không bấm được"] --> K
  K -->|"Cuộc gọi, nút âm lượng, nút nguồn"| I["iOS chạy bình thường"] --> K
  K -->|"Rời app rồi quay lại"| K
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-047-01 | Khi khoá, mọi nút và cử chỉ của trình phát đều tắt, hướng màn hình giữ nguyên. Phụ đề, nhãn độ tuổi, logo và cảnh báo vẫn hiện. |
| FR-047-02 | Mở khoá phải giữ nút trong 1 giây, có vòng chạy quanh nút báo tiến độ; chạm nhẹ không mở. |
| FR-047-03 | Đang khoá mà hết tập thì vẫn sang tập kế tiếp và vẫn khoá. Kênh hết chương trình thì phát tiếp chương trình sau, vẫn khoá. |
| FR-047-04 | Có quảng cáo, có lỗi hoặc có màn cần người xem trả lời (F-011, F-017, F-072, F-074, F-099, F-103) thì các nút của phần đó bấm được ngay, không phải mở khoá. Xử lý xong thì trình phát lại khoá. |
| FR-047-05 | Khoá chỉ chặn trình phát. Cuộc gọi, nút âm lượng, nút nguồn và cử chỉ của iOS vẫn dùng được, trên iPad vẫn kéo được đường chia màn hình. Rời app rồi quay lại thì vẫn khoá. |
| FR-047-06 | Bật VoiceOver thì nút Mở khoá luôn hiện và được đọc tên; chạm hai lần là mở, không phải giữ. |
| FR-047-07 | Chỉ toàn màn hình mới có nút Khoá màn hình. Mỗi lần mở trình phát đều bắt đầu ở trạng thái không khoá. |
| FR-047-08 | Dải nhắc lịch (TB-037-07) và dải phút cuối xem thử (TB-103-03) vẫn hiện khi đang khoá nhưng không bấm được; chạm vào thì chỉ hiện nút Mở khoá. Dải nhắc lịch tự ẩn sau 10 giây, dải xem thử ở tới khi hết giờ. Mở khoá khi dải còn đó thì bấm được như thường. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-047-01 | Vừa khoá | Thông báo ngắn, tự ẩn sau 3 giây | Đã khoá màn hình. Chạm vào hình để hiện nút Mở khoá. | Không có |
| TB-047-02 | Chạm nhẹ nút Mở khoá | Thông báo ngắn, tự ẩn sau 2 giây | Giữ nút 1 giây để mở khoá. | Không có |
| TB-047-03 | Mở khoá xong | Thông báo ngắn, tự ẩn sau 2 giây | Đã mở khoá. | Không có |

### Lỗi và ngoại lệ

Không có lỗi riêng.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát toàn màn hình | Vừa khoá, đang khoá, hiện nút Mở khoá, đang giữ để mở, đang khoá mà có quảng cáo hoặc lỗi, đang khoá mà có dải nhắc lịch hoặc dải xem thử |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-047-01 | 01 | Khoá, rồi chạm, vuốt, xoay máy | Không có gì đổi, ngoài nút Mở khoá hiện ra; phụ đề và nhãn độ tuổi vẫn thấy |
| AC-047-02 | 02 | Chạm nhẹ nút Mở khoá, rồi giữ 1 giây | Chạm nhẹ không mở và có câu nhắc; giữ thì mở |
| AC-047-03 | 03 | Khoá khi gần hết tập | Tập sau phát, vẫn khoá |
| AC-047-04 | 04 | Khoá, rồi cắt mạng tới khi báo lỗi; bật mạng và bấm Thử lại | Bấm được Thử lại mà không phải mở khoá; phim chạy lại thì chạm vào hình vẫn chỉ thấy nút Mở khoá |
| AC-047-05 | 05 | Khoá, nhận một cuộc gọi, cúp máy; bấm nút âm lượng; về màn hình chính rồi quay lại | Nghe máy bình thường; âm lượng đổi; quay lại vẫn đang khoá |
| AC-047-06 | 06 | Bật VoiceOver, khoá, đưa con trỏ tới nút Mở khoá và chạm hai lần | Nghe đọc tên nút; mở khoá được mà không phải giữ |
| AC-047-07 | 07 | Mở lớp điều khiển trên trang; khoá khi toàn màn hình, tắt hẳn app rồi mở lại phim | Trên trang không có nút Khoá màn hình; mở lại thì không bị khoá |
| AC-047-08 | 03 | Khoá khi đang xem một kênh trực tiếp gần hết chương trình | Chương trình sau phát tiếp, vẫn khoá |
| AC-047-09 | 08 | Khoá màn hình trước giờ nhắc lịch 5 phút, chạm vào dải nhắc lịch; làm lại khi xem thử còn phút cuối, chạm vào nút trên dải xem thử | Cả hai dải đều hiện, chạm vào chỉ thấy nút Mở khoá; dải nhắc lịch tự ẩn sau 10 giây, dải xem thử vẫn đếm |
| AC-047-10 | 04 | Mức khoá từ T16, chưa nhập mã từ lúc mở app; khoá màn hình khi xem tập nhãn T13, tập sau nhãn T16, chờ hết tập rồi nhập đúng mã | Màn hỏi mã bấm được mà không phải mở khoá; tập sau phát, vẫn khoá màn hình |

## F-048 Chọn tập trong trình phát

Người xem đổi tập mà không rời toàn màn hình.

**Dùng cho**: phim bộ, kể cả bộ đã tải xuống. Không dùng cho phim lẻ, kênh và sự kiện; kênh có danh sách riêng ở F-035.

### Luồng chính

Bắt đầu khi bấm Danh sách tập trong lớp điều khiển của phim bộ.

1. App mở danh sách tập ở một bên, phim vẫn phát.
2. Chọn một tập thì tập đó phát ngay.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Toàn màn hình, bấm Danh sách tập"] --> T{"Tải được danh sách?"}
  T -->|"Không"| E1["ER-048-01, phim vẫn phát"] -->|"Thử lại"| T
  T -->|"Mất mạng"| OFF["Chỉ hiện các tập đã tải xuống"] --> C
  T -->|"Được"| DS["Mở đúng chỗ có tập đang phát"] --> C{"Người xem làm gì?"}
  C -->|"Đóng, chọn lại tập đang phát"| G["Đóng danh sách, tập cũ phát tiếp"]
  C -->|"Chọn tập chưa phát hành"| N["Báo ngày phát hành, danh sách vẫn mở"]
  C -->|"Chọn tập khác"| Q{"Được xem?"}
  Q -->|"Chưa"| K["Theo F-072, tập cũ tạm dừng"]
  K -->|"Đóng"| G
  K -->|"Đã có quyền"| P
  Q -->|"Được"| P["Ghi vị trí tập cũ, phát tập mới, vẫn toàn màn hình"]
  P -->|"Không phát được"| L["Lỗi theo F-044, mở lại được danh sách"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-048-01 | Danh sách mở ra ở đúng tập đang phát, có đánh dấu tập đó. |
| FR-048-02 | Nội dung mỗi tập theo F-039: số tập, thời lượng, phần đã xem, nhãn cần gói. |
| FR-048-03 | Chọn tập khác thì vị trí của tập đang xem được ghi lại trước khi đổi. |
| FR-048-04 | Chọn tập chưa được xem thì theo F-072, tập đang phát vẫn còn: tạm dừng khi màn đó mở, đóng lại thì phát tiếp. |
| FR-048-05 | Phim lẻ không có nút này. |
| FR-048-06 | Danh sách không che nhãn độ tuổi (F-053). Chọn tập xong hoặc chạm ra ngoài thì danh sách đóng. |
| FR-048-07 | Tập mới phát từ chỗ đang xem dở của tập đó, vẫn toàn màn hình. Chọn liên tiếp nhiều tập thì chỉ tập chọn sau cùng được phát. |
| FR-048-08 | Tập chưa phát hành có trong danh sách, ghi ngày phát hành; chọn vào thì báo TB-048-01 và phim vẫn phát. |
| FR-048-09 | Đang mất mạng thì danh sách chỉ hiện các tập đã tải xuống (F-043). |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-048-01 | Chọn tập chưa phát hành | Thông báo ngắn, tự ẩn sau 3 giây | Tập 13 phát hành ngày 02/01. | Không có |
| TB-048-02 | Mở danh sách khi mất mạng | Dải báo ở đầu danh sách | Đang mất mạng. Chỉ hiện các tập đã tải xuống. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-048-01 | Không tải được danh sách | Chưa tải được danh sách tập. | Thử lại; phim vẫn phát |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Danh sách tập trong trình phát | Đang tải, có tập đang phát, có tập cần gói, có tập chưa phát hành, chỉ có tập đã tải, không tải được |

iPhone và iPad đều mở danh sách ở một bên, rộng không quá nửa màn hình; phần còn lại vẫn thấy phim.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-048-01 | 01, 02 | Đang xem tập 25, mở danh sách | Thấy ngay tập 25 được đánh dấu, không phải cuộn |
| AC-048-02 | 03 | Xem tập 25 tới phút 10, chọn tập 26, rồi quay lại tập 25 | Tập 25 phát tiếp từ phút 10 |
| AC-048-03 | 04 | Chọn một tập cần gói khi chưa có gói | Thấy màn theo quyền xem; đóng lại thì tập cũ phát tiếp |
| AC-048-04 | 05 | Mở phim lẻ, rồi mở một kênh | Cả hai không có nút Danh sách tập |
| AC-048-05 | 06 | Mở danh sách khi phim có nhãn T16, rồi chạm ra ngoài | Nhãn T16 vẫn thấy khi danh sách mở; danh sách đóng, phim không ngắt |
| AC-048-06 | 07 | Chọn thật nhanh tập 3, tập 4, tập 5 | Chỉ tập 5 phát, vẫn toàn màn hình |
| AC-048-07 | 08 | Chọn một tập chưa phát hành | Thấy ngày phát hành, tập đang xem không bị ngắt |
| AC-048-08 | 09 | Tải xuống tập 1 và tập 2, tắt mạng, xem tập 1 rồi mở danh sách | Chỉ thấy tập 1 và tập 2; chọn tập 2 thì phát được |
| AC-048-09 | bước 1 | Chặn máy chủ MyTV rồi mở danh sách; sau đó bấm Thử lại khi máy chủ chạy lại | Thấy ER-048-01, phim vẫn phát; Thử lại thì có danh sách |

## F-049 Chọn âm thanh và phụ đề

Người xem chọn tiếng và phụ đề trong một bảng chung.

**Dùng cho**: phim, kênh, sự kiện, nội dung đã tải xuống. Phụ đề AI của kênh theo F-106, hiện ở cột phụ đề của bảng này.

### Luồng chính

Bắt đầu khi bấm Âm thanh và phụ đề trong lớp điều khiển.

1. App mở bảng hai cột: âm thanh, phụ đề. Lựa chọn đang dùng được đánh dấu.
2. Chọn xong thì đổi ngay, phim không quay lại từ đầu.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở lớp điều khiển"] --> C{"Có gì để chọn?"}
  C -->|"Một tiếng, không phụ đề"| AN["Không hiện nút"]
  C -->|"Có"| B["Bảng chung: cột âm thanh, cột phụ đề; phim vẫn phát"]
  B -->|"Chạm ra ngoài"| G["Đóng, giữ lựa chọn cũ"]
  B -->|"Chọn âm thanh"| K{"Đổi được?"}
  B -->|"Chọn phụ đề hoặc Tắt"| P{"Tải được phụ đề?"}
  K -->|"Không"| E1["ER-049-01, giữ tiếng cũ"] -->|"Thử lại"| K
  P -->|"Không"| E2["ER-049-02, giữ phụ đề cũ"] -->|"Thử lại"| P
  K -->|"Được"| OK["Đổi trong 2 giây, giữ vị trí"]
  P -->|"Được"| OK
  OK -->|"Lần đầu chọn giọng AI"| TN["Báo tính năng thử nghiệm"] --> N
  OK -->|"Các lần khác"| N["Nhớ lựa chọn (F-083)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-049-01 | Cột âm thanh liệt kê tiếng gốc, lồng tiếng, thuyết minh và các giọng thuyết minh AI mà nội dung có, ví dụ nam miền Nam, nữ miền Bắc. |
| FR-049-02 | Giọng AI luôn ghi rõ là do AI tạo. Lần đầu chọn, app báo đây là tính năng thử nghiệm; mỗi hồ sơ chỉ báo một lần trên một máy. |
| FR-049-03 | Cột phụ đề có Tắt và các ngôn ngữ mà nội dung có. |
| FR-049-04 | Đổi âm thanh hoặc phụ đề không làm mất vị trí đang xem, gián đoạn không quá 2 giây. Quá 10 giây chưa đổi được thì báo lỗi và giữ lựa chọn cũ. |
| FR-049-05 | Kiểu chữ phụ đề theo cài đặt phụ đề của iOS. |
| FR-049-06 | Lớp điều khiển, thẻ Tập kế tiếp (F-099), dải xem thử (F-103) hay thông báo ngắn hiện ra thì phụ đề dời lên trên, không bị nút, logo hay nhãn độ tuổi che. Những thứ đó ẩn đi thì phụ đề về chỗ cũ. |
| FR-049-07 | Nội dung chỉ có một tiếng và không có phụ đề thì không hiện nút này. Chỉ có một trong hai thì bảng chỉ có cột đó. |
| FR-049-08 | Hồ sơ chưa từng chọn thì dùng âm thanh và phụ đề mặc định của nội dung, lấy từ hệ thống. Máy đang bật phụ đề chi tiết trong cài đặt trợ năng của iOS thì phụ đề Việt bật sẵn nếu có. |
| FR-049-09 | Nội dung đã tải xuống chỉ liệt kê âm thanh và phụ đề tải kèm (F-043). |
| FR-049-10 | Nội dung vẫn phát khi bảng mở; chạm ra ngoài thì đóng. Lựa chọn được nhớ theo F-083, riêng phụ đề của kênh theo F-106. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-049-01 | Lần đầu chọn giọng thuyết minh AI | Thông báo ngắn dưới hàng nhãn độ tuổi và logo, tự ẩn sau 5 giây | Giọng thuyết minh này do AI tạo và đang thử nghiệm, có thể đọc chưa đúng. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-049-01 | Không đổi được âm thanh | Chưa đổi được âm thanh. | Thử lại; giữ lựa chọn cũ |
| ER-049-02 | Không tải được phụ đề | Chưa tải được phụ đề. | Thử lại; phim vẫn phát, giữ lựa chọn cũ |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Bảng Âm thanh và phụ đề | Đủ lựa chọn, chỉ có âm thanh, chỉ có phụ đề, có giọng AI, đang đổi, không đổi được |
| Trình phát | Phụ đề một dòng và hai dòng, khi lớp điều khiển ẩn và khi hiện, khi có thẻ Tập kế tiếp; báo tính năng thử nghiệm |

Bảng không phủ kín hình khi iPhone nằm ngang và trên iPad. iPhone dọc thì bảng trượt lên từ đáy.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-049-01 | 01, 04 | Đang ở phút 15, đổi từ tiếng gốc sang thuyết minh | Nghe thuyết minh trong 2 giây, vẫn ở phút 15 |
| AC-049-02 | 02 | Chọn giọng AI lần đầu, rồi lần thứ hai | Nhãn AI luôn có; thông báo thử nghiệm chỉ hiện lần đầu, không che nhãn độ tuổi |
| AC-049-03 | 03 | Bật phụ đề Việt, rồi chọn Tắt | Phụ đề hiện, rồi mất |
| AC-049-04 | 05 | Đổi cỡ chữ phụ đề trong Cài đặt của iOS | Phụ đề trong app đổi theo |
| AC-049-05 | 06 | Hiện lớp điều khiển khi có phụ đề hai dòng; xem tới lúc có thẻ Tập kế tiếp | Cả hai lúc đọc được trọn phụ đề |
| AC-049-06 | 07 | Mở nội dung một tiếng, không phụ đề; mở một kênh chỉ có phụ đề AI | Nội dung đầu không có nút; kênh có nút, bảng chỉ có cột phụ đề |
| AC-049-07 | 08 | Hồ sơ mới, bật phụ đề chi tiết trong cài đặt trợ năng của iOS, mở phim có phụ đề Việt | Phụ đề Việt bật sẵn |
| AC-049-08 | 09 | Tải một phim kèm thuyết minh và phụ đề Việt, tắt mạng, mở bảng | Chỉ thấy hai loại đã tải kèm, chọn được cả hai |
| AC-049-09 | 10 | Mở bảng rồi chạm ra ngoài | Phim không ngừng lúc nào, lựa chọn cũ còn nguyên |
| AC-049-10 | 04 | Bật phụ đề khi máy chủ phụ đề bị chặn | Thấy ER-049-02, phim vẫn phát |

## F-050 Phóng to hình khi xem phim

Người xem phóng to hình phim cho đầy màn hoặc để nhìn rõ một chỗ.

**Dùng cho**: phim, nội dung đã tải xuống, khi toàn màn hình; iPhone và iPad như nhau. Kênh, chương trình xem lại và sự kiện theo F-051.

### Luồng chính

Bắt đầu khi đang xem phim toàn màn hình.

1. Chụm hai ngón để phóng to hoặc thu nhỏ, hoặc bấm nút Đầy màn trong lớp điều khiển.
2. Kéo một ngón để di chuyển vùng xem.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Toàn màn hình, ở vừa khung"] -->|"Chụm ra, bấm nút Đầy màn"| D["Đầy màn, hiện tên mức"]
  D -->|"Chụm ra tiếp"| Z["Phóng tự do, tối đa 3 lần"]
  Z -->|"Kéo một ngón"| K["Di chuyển vùng xem, dừng ở mép hình"] --> Z
  Z -->|"Chụm vào"| D
  D -->|"Chụm vào, bấm nút Vừa khung"| V["Vừa khung, hiện tên mức"]
  D --> S1{"Sau đó?"}
  Z --> S1
  S1 -->|"Có quảng cáo, thu nhỏ"| Q["Phần đó ở vừa khung, xong thì về mức cũ"]
  S1 -->|"Sang tập sau"| T["Giữ đầy màn"]
  S1 -->|"Mở nội dung khác, thoát trình phát"| V
  S1 -->|"Đang khoá màn hình"| KH["Không đổi mức được (F-047)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-050-01 | Có hai mức dừng: vừa khung (thấy trọn hình) và đầy màn (không còn viền đen). Phóng quá đầy màn thì tối đa 3 lần cỡ vừa khung; khung quá hẹp, phải hơn 3 lần mới đầy màn (iPad chia đôi) thì dừng ở đầy màn. |
| FR-050-02 | Đang phóng to thì kéo để di chuyển, không kéo ra ngoài mép hình. |
| FR-050-03 | App hiện tên mức khi tới vừa khung hoặc đầy màn. |
| FR-050-04 | Phụ đề, nhãn độ tuổi và nút không phóng theo, luôn nằm trọn trong màn hình. |
| FR-050-05 | Sang tập sau thì giữ mức vừa khung hoặc đầy màn, đang phóng quá đầy màn thì về đầy màn; mở nội dung khác thì về vừa khung. |
| FR-050-06 | Toàn màn hình có nút đổi qua lại giữa vừa khung và đầy màn, dùng được bằng VoiceOver. Hình vốn đã kín màn hình thì ẩn nút này. |
| FR-050-07 | Chỉ phóng được khi toàn màn hình; trên trang hình luôn vừa khung. Thoát rồi vào lại toàn màn hình trong cùng lượt xem thì giữ mức cũ. |
| FR-050-08 | Quảng cáo và cửa sổ nhỏ (F-102) luôn ở vừa khung; xong thì về mức đang chọn. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-050-01 | Tới mức vừa khung | Thông báo ngắn giữa hình, tự ẩn sau 1 giây | Vừa khung | Không có |
| TB-050-02 | Tới mức đầy màn | Thông báo ngắn giữa hình, tự ẩn sau 1 giây | Đầy màn | Không có |

### Lỗi và ngoại lệ

Không có lỗi riêng.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát toàn màn hình | Vừa khung, đầy màn, đang phóng to và kéo; mỗi mức có và không có phụ đề |

Trên iPad màn hình cao hơn nên viền đen nằm trên và dưới; đầy màn thì cắt hai bên hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-050-01 | 01, 03 | Chụm ra từ từ | Dừng ở đầy màn và thấy tên mức; phóng tiếp tới 3 lần thì không to thêm |
| AC-050-02 | 02 | Phóng 2 lần rồi kéo hết sang phải | Dừng ở mép hình, không lộ viền đen |
| AC-050-03 | 04 | Phóng 3 lần khi có phụ đề | Phụ đề và nhãn độ tuổi giữ nguyên cỡ và vị trí |
| AC-050-04 | 05 | Chọn đầy màn, sang tập sau, rồi mở phim khác | Tập sau đầy màn; phim khác vừa khung |
| AC-050-05 | 06 | Bật VoiceOver, bấm nút Đầy màn rồi bấm lại | Hình đầy màn, rồi về vừa khung; nút được đọc đúng tên |
| AC-050-06 | 07 | Chọn đầy màn, thoát toàn màn hình, chụm trên hình, vào lại toàn màn hình | Trên trang chụm không có tác dụng; vào lại thì vẫn đầy màn |
| AC-050-07 | 08 | Chọn đầy màn rồi xem tới quảng cáo giữa phim | Thấy trọn quảng cáo; hết quảng cáo thì phim lại đầy màn |
| AC-050-08 | 01, 04 | Làm bước phóng đầy màn trên iPad cầm dọc và cầm ngang | Không còn viền đen; đọc được trọn phụ đề |

## F-051 Phóng to hình khi xem truyền hình

Người xem phóng to hình kênh truyền hình, giống khi xem phim.

**Dùng cho**: kênh trực tiếp, tua lại (F-034), chương trình xem lại (F-033), sự kiện, khi toàn màn hình; iPhone và iPad như nhau.

### Luồng chính

Bắt đầu khi đang xem kênh toàn màn hình. Các bước như F-050.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Kênh toàn màn hình, ở vừa khung"] -->|"Chụm ra, bấm nút Đầy màn"| D["Đầy màn"]
  D -->|"Chụm ra tiếp"| Z["Phóng tự do, kéo để di chuyển"]
  Z -->|"Đổi kênh"| D
  D -->|"Đổi kênh"| D2["Kênh mới vẫn đầy màn"]
  D -->|"Chụm vào"| V["Vừa khung"]
  V -->|"Đổi kênh"| V2["Kênh mới vẫn vừa khung"]
  D -->|"Về trực tiếp, sang chương trình khác"| D
  D -->|"Kênh mất tín hiệu"| L["Câu báo theo F-107, không phóng theo"] -->|"Có tín hiệu lại"| D
  D2 -->|"Thoát trình phát"| X["Lần sau mở kênh ở vừa khung"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-051-01 | Cách phóng, mức dừng, nút đổi mức và cách kéo theo FR-050-01 đến FR-050-04 và FR-050-06 đến FR-050-08. |
| FR-051-02 | Đổi kênh thì giữ mức vừa khung hoặc đầy màn đang chọn. |
| FR-051-03 | Đang phóng quá đầy màn mà đổi kênh thì về đầy màn. |
| FR-051-04 | Tua lại, về trực tiếp, sang chương trình khác của cùng kênh thì giữ nguyên mức. |
| FR-051-05 | Mở kênh từ ngoài trình phát thì luôn bắt đầu ở vừa khung, để thấy trọn logo kênh và dòng chữ chạy. |
| FR-051-06 | Câu báo và nút của app, gồm cả câu báo mất tín hiệu (F-107) và danh sách kênh (F-035), không phóng theo hình. |

### Thông báo trong app

Không có thông báo riêng. Tên mức theo TB-050-01 và TB-050-02.

### Lỗi và ngoại lệ

Không có lỗi riêng.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát kênh toàn màn hình | Vừa khung, đầy màn, đang phóng to và kéo; đầy màn khi mở danh sách kênh |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-051-01 | 01 | Làm các bước của AC-050-01 và AC-050-02 trên một kênh | Kết quả như phim |
| AC-051-02 | 02 | Chọn đầy màn rồi đổi ba kênh liên tiếp | Kênh nào cũng đầy màn |
| AC-051-03 | 03 | Phóng 3 lần rồi đổi kênh | Kênh mới ở mức đầy màn |
| AC-051-04 | 04 | Chọn đầy màn, tua lại 10 phút rồi bấm về trực tiếp | Lúc nào cũng đầy màn |
| AC-051-05 | 05 | Đang đầy màn, thoát trình phát, mở lại kênh và vào toàn màn hình | Hình ở vừa khung, thấy trọn logo kênh và chữ chạy |
| AC-051-06 | 06 | Phóng 3 lần rồi mở danh sách kênh | Danh sách kênh cỡ bình thường, nằm trọn trong màn hình |

## F-052 Xoay ngang tự động

Hình xoay theo chiều cầm máy.

**Dùng cho**: phim, kênh, sự kiện, nội dung đã tải xuống. Không dùng cho Shorts (F-059).

### Luồng chính

Bắt đầu khi trình phát đang mở.

1. Cầm máy ngang thì trình phát tự mở toàn màn hình.
2. Cầm dọc lại thì về trang trước.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trình phát đang phát hoặc đang dừng"] --> M{"Máy nào?"}
  M -->|"iPhone"| K{"Khoá xoay của iOS?"}
  K -->|"Tắt, xoay ngang"| N["Tự mở toàn màn hình"]
  N -->|"Đảo sang chiều ngang kia"| N2["Hình đảo theo"]
  N -->|"Xoay về dọc"| T["Về trang trước, vẫn phát"]
  N -->|"Bấm thoát khi còn cầm ngang"| T2["Về trang dọc, chờ cầm dọc rồi mới tự xoay lại"]
  K -->|"Bật"| KX["Không tự xoay"]
  A -->|"Bấm nút toàn màn hình trên iPhone"| B["Nằm ngang, giữ tới khi bấm thoát"] --> T
  M -->|"iPad, toàn cửa sổ"| P["Xoay máy: hình đổi theo chiều, không tự mở hay thoát"]
  M -->|"iPad, chia đôi màn hình"| C["Toàn màn hình là kín phần của app"]
  C -->|"Kéo đường chia, đóng app bên cạnh"| C2["Hình tự vừa khung mới, vẫn phát"]
  A -->|"Đang khoá màn hình, đang mở bảng, đang thu nhỏ"| G["Không xoay"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-052-01 | Trên iPhone, xoay máy sang ngang thì mở toàn màn hình, xoay về dọc thì thoát. |
| FR-052-02 | Đảo máy từ ngang bên này sang ngang bên kia thì hình đảo theo. |
| FR-052-03 | Máy đang bật khoá xoay của iOS thì app không tự xoay. Bấm nút toàn màn hình thì vẫn sang ngang. |
| FR-052-04 | Vào toàn màn hình bằng nút thì giữ ngang cho tới khi bấm thoát, kể cả khi đang cầm dọc. |
| FR-052-05 | iPad giữ hướng đang cầm, toàn màn hình không bắt xoay ngang. Xoay iPad thì hình đổi theo chiều máy, không tự mở hay tự thoát toàn màn hình. |
| FR-052-06 | Đang cầm iPhone ngang mà bấm thoát thì về trang dọc và ở yên đó; cầm dọc rồi xoay ngang lần nữa mới tự mở lại. |
| FR-052-07 | iPad chia đôi màn hình hoặc mở app trong cửa sổ: toàn màn hình là hình phủ kín phần của app, không che app bên cạnh. Kéo đường chia hay đổi cỡ cửa sổ thì hình tự vừa khung mới trong lúc vẫn phát, lớp điều khiển không bị cắt. |
| FR-052-08 | Chưa bấm phát, đang thu nhỏ (F-102), đang khoá màn hình (F-047) hoặc đang mở bảng, hộp hỏi thì xoay máy không mở hay thoát toàn màn hình. |
| FR-052-09 | Xoay không làm ngắt tiếng, không đổi vị trí đang xem. Máy đặt nằm phẳng thì giữ hướng đang có. |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

Không có lỗi riêng.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát | iPhone dọc, iPhone ngang; iPad dọc, iPad ngang; iPad chia đôi: nửa màn hình, một phần ba màn hình, cửa sổ nhỏ nhất |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-052-01 | 01, 02 | Tắt khoá xoay, cầm ngang, đảo chiều, rồi cầm dọc | Toàn màn hình; hình đảo theo; về trang trước |
| AC-052-02 | 03, 04 | Bật khoá xoay, cầm dọc, bấm toàn màn hình | Hình nằm ngang và giữ nguyên tới khi bấm thoát |
| AC-052-03 | 05 | Mở toàn màn hình trên iPad đang cầm dọc, rồi xoay ngang | Hình đầy bề rộng, màn hình vẫn dọc; xoay ngang thì hình to theo, vẫn toàn màn hình |
| AC-052-04 | 06 | Đang cầm iPhone ngang, bấm thoát, giữ máy 10 giây, cầm dọc rồi xoay ngang | Về trang dọc và ở yên; xoay lần sau mới mở toàn màn hình |
| AC-052-05 | 07 | iPad chia đôi với app Ghi chú, mở toàn màn hình, kéo đường chia sang hai phía | Ghi chú vẫn thấy; phim không ngắt, luôn thấy trọn hình và đủ nút |
| AC-052-06 | 08 | Mở tab Truyền hình mà chưa bấm phát, xoay ngang; sau đó mở bảng Tốc độ khi toàn màn hình rồi cầm dọc | Cả hai lần không có gì đổi |
| AC-052-07 | 09 | Xoay qua lại năm lần khi đang phát; đặt máy nằm phẳng trên bàn | Tiếng không ngắt, vị trí không nhảy; đặt nằm phẳng thì hướng không đổi |

## F-053 Logo, nhãn độ tuổi, cảnh báo nội dung

Logo MyTV, nhãn độ tuổi và cảnh báo nằm đúng chỗ, đúng lúc theo quy định về phổ biến phim trên mạng (Thông tư 05/2023/TT-BVHTTDL).

**Dùng cho**: phim, kể cả phim đã tải xuống. Không dùng cho kênh trực tiếp, chương trình xem lại và sự kiện, vì nhãn và logo của đài đã có sẵn trong hình. Shorts dùng cùng bộ nhãn, chỗ đặt theo F-059.

### Luồng chính

Bắt đầu khi phim phát.

1. Nhãn độ tuổi hiện ở góc trên ngay từ đầu.
2. Câu cảnh báo hiện ngay dưới nhãn, rồi tự ẩn.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm phát"] --> L{"Loại nội dung?"}
  L -->|"Kênh, xem lại, sự kiện"| DAI["Giữ nhãn và logo của đài, app không chèn thêm"]
  L -->|"Phim"| N{"Có nhãn độ tuổi trong hệ thống?"}
  N -->|"Không"| E1["ER-053-01, không phát"] --> KH["Xem nội dung khác"]
  N -->|"Có"| P["Phát, nhãn và logo ở hai góc trên"]
  P --> C{"Phim có cảnh báo?"}
  C -->|"Không"| T["Nhãn và logo hiện suốt thời gian phát"]
  C -->|"Có, kể cả khi xem tiếp từ giữa"| W["Trong 3 giây đầu hiện cảnh báo dưới nhãn, ít nhất 5 giây"] --> T
  T -->|"Hệ thống hẹn hiện lại, tối đa 3 lần"| W
  T -->|"Lớp điều khiển hiện"| DK["Nút nằm giữa nhãn và logo, không đè lên"] --> T
  T -->|"Quảng cáo giữa phim"| Q["Nhãn ẩn, hết quảng cáo thì hiện lại"] --> T
  T -->|"Thu nhỏ"| PN["Cửa sổ nhỏ chỉ có hình, quay lại thì có nhãn ngay"] --> T
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-053-01 | Nhãn độ tuổi (P, K, T13, T16, T18) hiện ở góc trên trong suốt thời gian phát. Mặc định là góc trái; hình đã có logo khác ở góc trái thì nhãn sang góc phải. |
| FR-053-02 | Logo MyTV ngang hàng nhãn độ tuổi, ở góc còn lại; hai thứ không chồng lên nhau và không chồng lên logo kênh hay logo có sẵn trong hình. Góc còn lại đã có logo trong hình thì app không chèn logo MyTV. |
| FR-053-03 | Phim có cảnh báo thì câu cảnh báo và thể loại hiện chậm nhất trong 3 giây đầu của phim, sau quảng cáo đầu nếu có, ngay dưới nhãn độ tuổi, trong ít nhất 5 giây. |
| FR-053-04 | Phim từ 20 phút trở lên thì hệ thống có thể cho hiện lại cảnh báo, tối đa 3 lần trong cả phim. |
| FR-053-05 | Xem tiếp từ giữa phim cũng hiện cảnh báo như khi phát từ đầu. |
| FR-053-06 | Lớp điều khiển hiện ra thì nhãn và logo vẫn đọc được, không bị nút che. |
| FR-053-07 | Nút quay lại, tên phim và các nút phía trên nằm giữa nhãn và logo, trên cùng một hàng, không đè lên câu cảnh báo. Tên phim dài thì xuống dòng, không bị cắt (NFR-12). Phụ đề nằm ở phần dưới của hình (F-049), thông báo ngắn nằm dưới câu cảnh báo. |
| FR-053-08 | Kênh trực tiếp, chương trình xem lại và sự kiện thì app không chèn nhãn hay logo MyTV lên hình. |
| FR-053-09 | Khi có quảng cáo thì nhãn và logo ẩn, phim chạy lại thì hiện lại ngay. Cửa sổ nhỏ (F-102) chỉ có hình; quay lại app thì nhãn có ngay. |
| FR-053-10 | Phim đã tải xuống giữ kèm nhãn và cảnh báo, xem khi mất mạng vẫn hiện đủ. VoiceOver đọc nhãn và câu cảnh báo một lần khi cảnh báo hiện. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-053-01 | Đầu phim T13 có cảnh báo | Dải báo dưới nhãn độ tuổi, 5 giây | Phim dành cho người từ đủ 13 tuổi. Có cảnh bạo lực. Thể loại: Hành động, phiêu lưu. | Không có |
| TB-053-02 | Đầu phim T16 có cảnh báo | Dải báo dưới nhãn độ tuổi, 5 giây | Phim dành cho người từ đủ 16 tuổi. Có cảnh bạo lực, máu me. Thể loại: Kinh dị. | Không có |
| TB-053-03 | Đầu phim T18 có cảnh báo | Dải báo dưới nhãn độ tuổi, 5 giây | Phim dành cho người từ đủ 18 tuổi. Có cảnh bạo lực, tình dục. Thể loại: Tâm lý. | Không có |
| TB-053-04 | Đầu phim K | Dải báo dưới nhãn độ tuổi, 5 giây | Người dưới 13 tuổi xem cùng cha mẹ hoặc người giám hộ. Thể loại: Hoạt hình. | Không có |

Phần nói về cảnh trong phim và thể loại lấy từ hệ thống theo từng phim. Phim nhãn P không có cảnh báo thì chỉ hiện nhãn. Trailer và highlight dùng nhãn của phim gốc nếu có, không có nhãn thì vẫn phát.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-053-01 | Phim chưa có nhãn độ tuổi trong hệ thống | Phim này đang được cập nhật, chưa xem được. | Xem nội dung khác; app tự báo thiếu nhãn về hệ thống |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát | Có nhãn và logo, đang hiện cảnh báo, đang hiện cảnh báo cùng lớp điều khiển, có lớp điều khiển, phim không có cảnh báo, nhãn ở góc phải; dọc và ngang, iPhone và iPad |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-053-01 | 01, 02 | Phát một phim T16 trong 5 phút, cả dọc lẫn ngang | Nhãn luôn thấy ở góc trên; logo ngang hàng, không chồng |
| AC-053-02 | 03 | Bắt đầu phim có cảnh báo | Cảnh báo hiện trong 3 giây đầu, ngay dưới nhãn |
| AC-053-03 | 04 | Xem trọn một phim 90 phút | Cảnh báo hiện không quá 3 lần |
| AC-053-04 | 05 | Mở lại phim đang xem dở ở phút 40 | Cảnh báo hiện trong 3 giây đầu |
| AC-053-05 | 06 | Chạm để hiện lớp điều khiển | Đọc được nhãn và logo |
| AC-053-06 | 07 | Mở phim có tên dài và có phụ đề, chạm vào hình ngay khi cảnh báo đang hiện | Đọc được trọn cảnh báo, nhãn, logo và phụ đề; bấm được nút quay lại; tên phim đọc được trọn |
| AC-053-07 | 08 | Mở một kênh trực tiếp và một chương trình xem lại | Không thấy nhãn hay logo do app chèn thêm; logo đài còn nguyên |
| AC-053-08 | 09 | Phim T16 có quảng cáo giữa phim; sau đó thu nhỏ rồi quay lại | Lúc quảng cáo không có nhãn; phim chạy lại và quay lại app đều thấy nhãn ngay |
| AC-053-09 | 10 | Tải một phim T16, tắt mạng, bật VoiceOver rồi phát | Có nhãn và cảnh báo; nghe đọc nhãn và cảnh báo một lần |
| AC-053-10 | 01 | Phát một phim chưa gắn nhãn độ tuổi trên hệ thống thử nghiệm | Phim không phát, thấy ER-053-01 và lối xem nội dung khác |
| AC-053-11 | 01, 02 | Phát một phim đã in sẵn logo ở góc trái của hình | Nhãn độ tuổi ở góc phải; app không chèn logo MyTV lên logo có sẵn |

## F-083 Giữ âm thanh và phụ đề giữa các tập

Chọn âm thanh và phụ đề một lần, các tập sau giữ nguyên.

**Dùng cho**: phim bộ, phim lẻ (nhớ cho lần xem sau), nội dung đã tải xuống. Không dùng cho kênh và sự kiện; phụ đề của kênh nhớ theo F-106.

### Luồng chính

Bắt đầu khi sang tập khác của cùng một phim.

1. App tìm đúng loại âm thanh và phụ đề đã chọn ở tập trước.
2. Có thì dùng luôn; không có thì dùng loại thay thế và báo một câu ngắn.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Sang tập khác, hoặc mở lại phim"] --> B{"Phim này đã từng chọn?"}
  B -->|"Rồi"| L["Lấy lựa chọn đã nhớ của phim"]
  B -->|"Chưa"| G["Lấy loại hồ sơ chọn gần đây nhất"]
  L --> T{"Tập này có âm thanh đó?"}
  G --> T
  T -->|"Có"| P{"Có phụ đề đã chọn?"}
  T -->|"Không có giọng AI đó, còn giọng AI khác"| E2["ER-083-02, dùng giọng AI khác"] --> P
  T -->|"Không có thuyết minh, lồng tiếng"| E1["ER-083-01, tiếng gốc và phụ đề Việt nếu có"] --> Z
  P -->|"Có, hoặc đã chọn Tắt"| Z["Phát; lựa chọn đã nhớ không đổi"]
  P -->|"Không, có phụ đề Việt"| E3["ER-083-03, dùng phụ đề Việt"] --> Z
  P -->|"Không có phụ đề nào"| E4["ER-083-04, không phụ đề"] --> Z
  Z -->|"Muốn đổi"| BANG["Chọn lại trong bảng (F-049)"]
  Z -->|"Tập sau có lại loại đã chọn"| T
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-083-01 | Sang tập khác bằng cách nào cũng giữ lựa chọn âm thanh và phụ đề, kể cả lựa chọn Tắt phụ đề. |
| FR-083-02 | Tập mới không có loại âm thanh đã chọn thì dùng tiếng gốc, bật phụ đề Việt nếu có, và báo một câu ngắn. Bản tải xuống không kèm loại đó cũng xử lý như vậy. |
| FR-083-03 | Lựa chọn được nhớ theo phim và theo hồ sơ, dùng trên mọi thiết bị; lần sau mở lại phim đó vẫn còn. Khách thì nhớ trên máy. |
| FR-083-04 | Mở phim khác thì dùng loại âm thanh và phụ đề hồ sơ chọn gần đây nhất, nếu phim đó có. Không có thì dùng mặc định theo F-049, không báo. |
| FR-083-05 | Đã chọn một giọng thuyết minh AI mà tập mới không có đúng giọng đó thì dùng giọng thuyết minh AI khác cùng ngôn ngữ, có báo. |
| FR-083-06 | Tập mới không có phụ đề đã chọn thì dùng phụ đề Việt; không có cả phụ đề Việt thì không hiện phụ đề. Cả hai đều có báo. |
| FR-083-07 | Loại thay thế không ghi đè lựa chọn đã nhớ: tập sau có lại loại đã chọn thì dùng lại loại đó. |

### Thông báo trong app

Không có thông báo riêng. Câu báo khi thiếu loại đã chọn nằm ở phần Lỗi, dạng thông báo ngắn, tự ẩn sau 5 giây.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-083-01 | Tập này không có giọng đã chọn | Tập này chưa có thuyết minh, đang phát tiếng gốc. | Chọn lại trong bảng |
| ER-083-02 | Tập này không có giọng AI đã chọn, còn giọng AI khác | Tập này chưa có giọng nam miền Nam, đang dùng giọng nữ miền Bắc. | Chọn lại trong bảng |
| ER-083-03 | Tập này không có phụ đề đã chọn, có phụ đề Việt | Tập này chưa có phụ đề tiếng Anh, đang dùng phụ đề tiếng Việt. | Chọn lại trong bảng |
| ER-083-04 | Tập này không có phụ đề nào | Tập này chưa có phụ đề. | Xem không phụ đề, hoặc đổi âm thanh trong bảng |

Trong câu báo, tên loại âm thanh và ngôn ngữ lấy theo lựa chọn thật.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát | Bốn câu báo khi thiếu loại đã chọn; đặt dưới hàng nhãn độ tuổi, không che phụ đề |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-083-01 | 01 | Chọn thuyết minh và tắt phụ đề ở tập 1, để tự sang tập 2 | Tập 2 thuyết minh, không phụ đề |
| AC-083-02 | 02 | Tập 3 không có thuyết minh | Phát tiếng gốc, có phụ đề Việt, có câu báo |
| AC-083-03 | 03 | Tắt app, hôm sau mở lại phim trên máy khác cùng hồ sơ | Vẫn là thuyết minh, không phụ đề |
| AC-083-04 | 04 | Mở phim khác có thuyết minh | Phát thuyết minh |
| AC-083-05 | 05 | Chọn giọng AI nam miền Nam, sang tập chỉ có giọng AI nữ miền Bắc | Nghe giọng nữ miền Bắc, thấy ER-083-02 |
| AC-083-06 | 06 | Chọn phụ đề Anh, sang tập chỉ có phụ đề Việt, rồi tập không có phụ đề | Lần lượt thấy phụ đề Việt với ER-083-03, rồi không phụ đề với ER-083-04 |
| AC-083-07 | 07 | Tiếp theo dòng tập 3 ở trên, sang tập 4 có thuyết minh | Tập 4 lại là thuyết minh, không phụ đề |

## F-098 Chọn chất lượng hình

Người xem để app tự chọn chất lượng hình, hoặc chọn một mức.

**Dùng cho**: phim, kênh, sự kiện. Không dùng cho nội dung đã tải xuống, vì chất lượng đã chọn lúc tải (F-043). Shorts luôn ở Tự động, theo mức trần ở FR-098-05, không có nút Chất lượng.

### Luồng chính

Bắt đầu khi bấm Chất lượng trong lớp điều khiển.

1. App hiện Tự động và các mức mà nội dung có.
2. Chọn một mức thì hình đổi mà không phát lại từ đầu.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở lớp điều khiển"] --> L{"Có gì để chọn?"}
  L -->|"Đã tải xuống, chỉ có một mức"| AN["Không hiện nút"]
  L -->|"Có"| B["Bảng: Tự động và các mức nội dung có"]
  B -->|"Tự động"| TU["Đổi mức theo tốc độ mạng, ghi mức đang phát"]
  B -->|"Mức gói không có"| K["Theo F-072, vẫn phát mức cũ"]
  B -->|"Vượt giới hạn dữ liệu di động"| GH["Hỏi mở Cài đặt MyTV (F-076), vẫn phát mức cũ"]
  B -->|"Mức cố định"| D{"Đổi được?"}
  D -->|"Không"| E2["ER-098-02, giữ mức cũ"] -->|"Chọn lại"| B
  D -->|"Được"| M["Phát mức mới, đúng vị trí"]
  M -->|"Hình đứng nhiều"| E1["ER-098-01"]
  E1 -->|"Chuyển về Tự động"| TU
  E1 -->|"Giữ nguyên"| M
  E1 -->|"Hình đứng quá 15 giây"| E44["Mạng yếu theo F-044"]
  M -->|"Đổi giữa Wi-Fi và dữ liệu di động"| N["Dùng mức đã nhớ cho mạng đó"]
  M -->|"Sang tập, đổi kênh"| G["Giữ mức; không có thì lấy mức thấp hơn gần nhất"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-098-01 | Mặc định là Tự động, app đổi mức theo tốc độ mạng. |
| FR-098-02 | Khi ở Tự động, bảng ghi rõ mức đang phát, ví dụ Tự động (720p). |
| FR-098-03 | Mức mà gói hiện tại không có, như Full HD và 4K, thì vẫn hiện, kèm nhãn gói cần có; bấm vào thì theo F-072. Mức nào thuộc gói nào lấy từ hệ thống. |
| FR-098-04 | Chọn một mức cố định mà hình đứng quá 5 giây, hoặc đứng 3 lần trong 1 phút, thì app hỏi có chuyển về Tự động không, không tự đổi. Đã chọn Giữ nguyên thì không hỏi lại trong lượt xem đó. |
| FR-098-05 | Nhớ riêng lựa chọn cho Wi-Fi và cho dữ liệu di động, lưu trên máy. Mức trần khi dùng dữ liệu di động lấy theo Cài đặt (F-076). |
| FR-098-06 | Tên mức là Tự động, 480p, 720p, Full HD, 4K, tuỳ nội dung; mức nội dung không có thì không hiện. Nội dung chỉ có một mức thì không hiện nút Chất lượng. |
| FR-098-07 | Đổi mức thì giữ đúng vị trí, hình cũ còn tới khi có hình mới, gián đoạn không quá 2 giây. Quá 10 giây chưa có hình ở mức mới thì báo ER-098-02 và giữ mức cũ. Kênh và sự kiện đang ở trực tiếp thì đổi xong vẫn ở trực tiếp. |
| FR-098-08 | Nội dung mới không có mức đã chọn thì phát mức thấp hơn gần nhất; lựa chọn đã nhớ không đổi. |
| FR-098-09 | Đang dùng dữ liệu di động mà chọn mức cao hơn mức trần thì app báo TB-098-02 và giữ mức cũ. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-098-01 | Đổi mức xong | Thông báo ngắn, tự ẩn sau 2 giây | Đang phát ở 720p. | Không có |
| TB-098-02 | Chọn mức cao hơn mức trần của dữ liệu di động | Hộp hỏi | Cài đặt đang giới hạn 720p khi dùng dữ liệu di động. | Mở Cài đặt MyTV, Để sau |
| TB-098-03 | Đang xem thì máy chuyển từ Wi-Fi sang dữ liệu di động | Thông báo ngắn, tự ẩn sau 3 giây | Đang xem bằng dữ liệu di động. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-098-01 | Mạng không đủ cho mức đã chọn | Mạng đang yếu so với mức này. | Chuyển về Tự động, giữ nguyên |
| ER-098-02 | Không đổi được mức | Chưa đổi được chất lượng, vẫn phát ở mức cũ. | Chọn lại, chọn Tự động |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Bảng Chất lượng | Tự động có ghi mức đang phát, mức cố định, mức cần gói cao hơn, mức vượt giới hạn dữ liệu di động |
| Trình phát | Dải hỏi chuyển về Tự động, câu báo không đổi được |

Bảng không phủ kín hình khi iPhone nằm ngang và trên iPad. iPhone dọc thì bảng trượt lên từ đáy.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-098-01 | 01, 02 | Để Tự động, giảm tốc độ mạng | Hình giảm nét mà không dừng; bảng ghi mức mới |
| AC-098-02 | 03 | Bấm mức 4K khi gói không có 4K | Thấy tên gói cần có, phim vẫn phát ở mức cũ |
| AC-098-03 | 04 | Chọn mức cao nhất rồi giảm tốc độ mạng; bấm Giữ nguyên | App hỏi trước khi đổi; sau đó không hỏi lại trong lượt xem này |
| AC-098-04 | 05 | Chọn mức cao trên Wi-Fi, rồi chuyển sang dữ liệu di động | Dùng mức của dữ liệu di động; về Wi-Fi thì lại mức cao |
| AC-098-05 | 06 | Mở một phim chỉ tới 720p, rồi một phim đã tải xuống | Phim đầu không có Full HD và 4K trong bảng; phim đã tải không có nút Chất lượng |
| AC-098-06 | 07 | Ở phút 15 của phim, đổi từ 480p sang 720p; làm tương tự trên một kênh trực tiếp | Phim không phát lại từ đầu, ngắt không quá 2 giây; kênh vẫn có nhãn Trực tiếp |
| AC-098-07 | 08 | Chọn Full HD, mở một phim chỉ tới 720p, rồi mở phim có Full HD | Lần lượt phát 720p rồi Full HD |
| AC-098-08 | 09 | Đặt mức trần 720p trong Cài đặt, dùng dữ liệu di động, chọn Full HD | Thấy TB-098-02; bấm Để sau thì vẫn phát mức cũ |
| AC-098-09 | 07 | Chặn luồng của một mức rồi chọn mức đó | Thấy ER-098-02, phim vẫn chạy ở mức cũ |

## F-099 Tập kế tiếp

Hết tập thì sang tập sau, không phải tìm.

**Dùng cho**: phim bộ, kể cả bộ đã tải xuống. Phim lẻ chỉ có phần khi hết nội dung. Không dùng cho kênh và sự kiện trực tiếp; xem lại theo F-033, highlight và chương trình thể thao theo F-058, hai tính năng này dùng chung câu hỏi còn xem không ở FR-099-04. Phim ngắn trong Shorts theo F-060.

### Luồng chính

Bắt đầu khi tập phim gần hết.

1. Tới đoạn chạy chữ cuối, app hiện thẻ Tập kế tiếp, đếm ngược 10 giây.
2. Hết giờ hoặc bấm vào thẻ thì tập sau phát.
3. Bấm Huỷ thì xem tiếp phần còn lại.

**Sang tập bất kỳ lúc nào**, bắt đầu khi bấm nút Tập kế tiếp trong lớp điều khiển.

1. App ghi vị trí tập đang xem và phát tập sau.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Tới đoạn chạy chữ cuối"] --> C{"Còn tập sau?"}
  C -->|"Phim lẻ, tập cuối"| H["Hết phim: nội dung tương tự (F-040), Xem từ đầu"]
  C -->|"Chưa phát hành"| E1["ER-099-01, nội dung tương tự"]
  C -->|"Còn"| T{"Tự phát tập kế đang bật?"}
  T -->|"Tắt"| TK["Thẻ không đếm ngược"]
  T -->|"Bật"| TD1["Thẻ đếm ngược 10 giây"]
  TD1 -->|"Dừng phim, mở bảng"| TD2["Đếm ngược dừng"] -->|"Phát tiếp"| TD1
  TK -->|"Không bấm"| HT["Hết tập: Xem tập sau, Xem từ đầu"]
  TD1 -->|"Huỷ"| HT
  TK -->|"Bấm thẻ"| Q
  TD1 -->|"Bấm thẻ"| Q
  TD1 -->|"Hết giờ"| B{"Đã tự sang 3 tập?"}
  B -->|"Rồi"| HOI["Hỏi còn xem không"] -->|"Xem tiếp"| Q
  HOI -->|"Dừng, hoặc 60 giây không trả lời"| DUNG["Dừng, ghi vị trí"]
  B -->|"Chưa"| Q{"Phát được tập sau?"}
  NUT["Bấm nút Tập kế tiếp"] --> Q
  Q -->|"Được"| P["Phát, giữ toàn màn hình và lựa chọn"]
  Q -->|"Cần gói"| K["Theo F-072"]
  Q -->|"Nhãn cao hơn mức khoá"| MK["Hỏi mã theo F-017"] -->|"Đúng mã"| P
  Q -->|"Chưa phát hành"| E1
  Q -->|"Chưa tải, mất mạng"| E2["ER-099-02, mở Tải xuống"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-099-01 | Lớp điều khiển của phim bộ luôn có nút Tập kế tiếp, trừ tập cuối. Tập sau chưa phát hành thì bấm nút hiện ER-099-01, tập đang xem vẫn phát. |
| FR-099-02 | Thẻ Tập kế tiếp hiện khi tới đoạn chạy chữ cuối, hoặc 15 giây trước khi hết nếu phim không đánh dấu đoạn này. Tập hết trước khi đếm xong, ví dụ khi phát 2x hay vừa tua tới cuối, thì sang tập sau luôn. |
| FR-099-03 | Tắt mục tự phát tập kế trong Cài đặt (F-076) thì thẻ vẫn hiện nhưng không đếm ngược. |
| FR-099-04 | Tự sang ba tập liên tiếp mà không ai chạm máy thì app hỏi còn xem không trước khi phát tiếp. 60 giây không trả lời thì dừng. |
| FR-099-05 | Hết tập cuối hoặc hết phim lẻ thì hiện nội dung tương tự (F-040) và nút Xem từ đầu, không tự phát phim khác. |
| FR-099-06 | Tập sau cần gói thì hiện màn theo F-072, không tự mua gì. Tập sau phải nhập mã khoá theo FR-017-08 thì app hỏi mã trước khi phát, kể cả khi tự sang tập. Khách gặp tập nhãn T16, T18 thì được mời đăng nhập (FR-011-04). Đóng màn hỏi mã thì app ở lại tập đang xem; tập đó đã hết thì thấy màn hết tập. |
| FR-099-07 | Bấm Huỷ, hoặc không bấm gì khi thẻ không đếm ngược, thì xem hết phần còn lại rồi dừng ở màn hết tập, có Xem tập sau và Xem từ đầu. |
| FR-099-08 | Người xem dừng phim hoặc mở một bảng thì đếm ngược dừng, phát tiếp thì đếm tiếp. Tua lùi khỏi đoạn cuối thì thẻ ẩn. |
| FR-099-09 | Sang tập sau thì vẫn toàn màn hình, giữ tốc độ (F-046), mức phóng (F-050), âm thanh và phụ đề (F-083). Bấm nhiều lần liên tiếp vào nút hay thẻ thì chỉ sang một tập. |
| FR-099-10 | Đang mất mạng thì chỉ tự sang tập đã tải xuống (F-043). |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-099-01 | Tới đoạn chạy chữ cuối, tự phát tập kế đang bật | Hộp hỏi nhỏ ở góc dưới bên phải | Tập 2 phát sau 10 giây | Phát ngay, Huỷ |
| TB-099-02 | Như trên, tự phát tập kế đang tắt | Hộp hỏi nhỏ ở góc dưới bên phải | Tập kế tiếp: Tập 2 | Phát ngay, Huỷ |
| TB-099-03 | Đã tự sang ba tập liên tiếp | Hộp hỏi | Bạn còn xem không? | Xem tiếp, Dừng |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-099-01 | Tập sau chưa phát hành | Tập 13 phát hành ngày 02/01. | Xem nội dung tương tự |
| ER-099-02 | Đang mất mạng, tập sau chưa tải xuống | Tập sau chưa được tải xuống. Có mạng lại thì xem được. | Thử lại, mở Tải xuống (NFR-10) |

Tập sau chưa có ngày phát hành thì ER-099-01 ghi "Tập 13 chưa có ngày phát hành.". Tập sau bị lỗi phát thì theo F-044.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát | Thẻ có đếm ngược, thẻ không đếm ngược, thẻ khi có phụ đề, hỏi còn xem không, hết tập, hết tập cuối, tập sau chưa phát hành, tập sau chưa tải xuống |

Trên trang, thẻ thu gọn còn tên tập và hai nút.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-099-01 | 01, 02 | Xem tới cuối tập 1 | Có thẻ và đếm ngược 10 giây; hết giờ thì tập 2 phát |
| AC-099-02 | 02 | Bấm Huỷ trên thẻ | Xem hết phần còn lại, không tự sang tập |
| AC-099-03 | 03 | Tắt tự phát tập kế, xem tới cuối tập | Thẻ hiện, không đếm ngược |
| AC-099-04 | 04 | Để máy tự phát qua ba tập | App hỏi còn xem không; không bấm trong 60 giây thì dừng |
| AC-099-05 | 05 | Xem hết tập cuối; xem hết một phim lẻ | Cả hai lần thấy nội dung tương tự và Xem từ đầu, không có phim nào tự phát |
| AC-099-06 | 06 | Tập sau cần gói, tài khoản chưa có | Thấy màn theo quyền xem |
| AC-099-07 | 07 | Bấm Huỷ rồi chờ hết tập, bấm Xem tập sau | Thấy màn hết tập; tập sau phát |
| AC-099-08 | 08 | Khi còn 5 giây đếm ngược thì dừng phim 1 phút rồi phát tiếp; làm lại và tua lùi 2 phút | Lần đầu đếm tiếp từ 5 giây; lần sau thẻ ẩn, tới cuối tập thì hiện lại |
| AC-099-09 | 09 | Đang toàn màn hình ở 1,5x, bấm nút Tập kế tiếp ba lần thật nhanh | Chỉ sang một tập, vẫn toàn màn hình, vẫn 1,5x |
| AC-099-10 | 10 | Tải tập 1 và tập 2, tắt mạng, xem hết tập 1 rồi hết tập 2 | Tập 2 tự phát; hết tập 2 thì thấy ER-099-02 |
| AC-099-11 | 01 | Ở tập mới nhất của phim đang chiếu, bấm nút Tập kế tiếp | Thấy ngày phát hành của tập sau, tập đang xem không ngắt |
| AC-099-12 | 02 | Đặt tốc độ 2x, để tập 1 chạy qua đoạn cuối; làm lại và kéo thanh thời gian hết sang phải | Hết tập 1 thì tập 2 phát ngay, không đứng chờ đếm ngược |
| AC-099-13 | 06 | Mức khoá từ T16, chưa nhập mã từ lúc mở app; xem tập nhãn T13, tập sau nhãn T16, để đếm hết giờ; đóng màn hỏi mã, rồi bấm Xem tập sau và nhập đúng mã | App hỏi mã, tập sau chưa có hình và tiếng; đóng thì thấy màn hết tập; nhập đúng thì tập sau phát |

## F-101 Chia sẻ phim, kênh

Người xem gửi phim hoặc kênh cho người khác.

**Dùng cho**: phim, kênh, chương trình xem lại, sự kiện, Shorts (F-059), nội dung đã tải xuống. Khách cũng chia sẻ được, không cần đăng nhập.

### Luồng chính

Bắt đầu khi bấm Chia sẻ trong trình phát hoặc trang phim.

1. App mở bảng chia sẻ của iOS, kèm tên và đường dẫn.
2. Người nhận bấm vào thì mở đúng nội dung đó.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm Chia sẻ"] --> B["Phim dừng, kênh trực tiếp vẫn phát"]
  B --> S1["Bảng chia sẻ của iOS"]
  S1 -->|"Gửi, sao chép, đóng"| V["Đóng bảng, phim phát tiếp"]
  N["Người nhận bấm đường dẫn"] --> C{"Máy có app MyTV?"}
  C -->|"Chưa"| W["Mở trên website MyTV"]
  C -->|"Có"| M{"Mở được nội dung?"}
  M -->|"Mất mạng"| E3["ER-101-03"] -->|"Thử lại"| M
  M -->|"Không còn"| E1["ER-101-01"] --> TC["Về trang chủ"]
  M -->|"Quá hạn xem lại"| E2["ER-101-02"] --> K["Xem kênh trực tiếp"]
  M -->|"Video ngắn của Shorts"| P
  M -->|"Kênh, phim, trận"| T["Trang nội dung, chờ bấm phát"]
  T -->|"Bấm phát"| Q{"Quyền xem?"}
  Q -->|"Được xem"| P["Phát"]
  Q -->|"Khách, chưa có gói"| G["Theo F-011, F-072"]
  Q -->|"Có mã khoá"| MK["Theo F-017"]
  M -->|"Hồ sơ trẻ em, nội dung không phù hợp"| TE["Màn chặn của F-016"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-101-01 | Dùng bảng chia sẻ của iOS; nội dung gửi đi có tên và đường dẫn tới MyTV, ví dụ "Xem Tiên nữ cử tạ, Tập 5 trên MyTV" kèm đường dẫn. |
| FR-101-02 | Người nhận có app thì mở thẳng nội dung trong app; chưa có thì mở trên website MyTV. |
| FR-101-03 | Mở từ đường dẫn thì quyền xem theo F-072, khách theo F-011. |
| FR-101-04 | Bảng chia sẻ mở thì phim dừng, đóng bảng thì phát tiếp; trước đó đang dừng thì vẫn dừng. Kênh và sự kiện đang trực tiếp thì vẫn phát trong lúc bảng mở. |
| FR-101-05 | Đường dẫn không chứa thông tin tài khoản hay hồ sơ của người gửi. |
| FR-101-06 | Đường dẫn trỏ đúng thứ đang xem: đúng tập của phim bộ, đúng kênh, đúng chương trình xem lại, đúng sự kiện. Không kèm vị trí đang xem. |
| FR-101-07 | Mở từ đường dẫn thì tới trang của nội dung đó. Kênh, phim, chương trình xem lại, trận, phim ngắn nhiều tập thì chờ bấm phát. Riêng video ngắn của Shorts (F-059) thì tự phát như trong luồng Shorts.<br>Nội dung khác đang phát trên trang hoặc toàn màn hình thì dừng và được ghi vị trí; đang ở cửa sổ nhỏ thì theo FR-102-07. Bấm quay lại thì về chỗ cũ, app vừa mở thì về trang chủ. |
| FR-101-08 | Chia sẻ được cả khi mất mạng. Bấm Chia sẻ nhiều lần liên tiếp chỉ mở một bảng. Trên iPad, bảng mở cạnh nút Chia sẻ. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-101-01 | Chọn Sao chép trong bảng chia sẻ | Thông báo ngắn, tự ẩn sau 2 giây | Đã sao chép đường dẫn. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-101-01 | Nội dung trong đường dẫn không còn, hoặc đường dẫn sai | Nội dung này không còn trên MyTV. | Xem nội dung tương tự nếu có, về trang chủ |
| ER-101-02 | Chương trình trong đường dẫn đã quá hạn xem lại | Chương trình này đã quá hạn xem lại. | Xem kênh trực tiếp, về trang chủ |
| ER-101-03 | Mở đường dẫn khi mất mạng | Không có kết nối mạng. | Thử lại, mở Tải xuống (NFR-10) |

Kênh, sự kiện, Shorts đã bị gỡ thì hiện câu báo của F-031, F-056, F-059, F-060. Đường dẫn tới một tập đã bị gỡ hoặc chưa phát hành thì vẫn mở trang phim, theo F-038. Bấm đường dẫn khi app đang ở màn chọn hồ sơ (F-015) thì chọn hồ sơ xong app mới mở nội dung.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang nội dung mở từ đường dẫn | Xem được, cần đăng nhập, cần gói, không còn, quá hạn xem lại, mất mạng |
| Trình phát | Đang mở bảng chia sẻ, iPhone và iPad |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-101-01 | 01, 05 | Chia sẻ một phim qua tin nhắn | Tin có tên phim và đường dẫn; đường dẫn không có mã tài khoản |
| AC-101-02 | 02 | Mở đường dẫn trên máy có app và máy chưa có app | Vào đúng phim trong app; vào đúng phim trên website |
| AC-101-03 | 03 | Khách mở đường dẫn tới phim không miễn phí | Thấy trang phim, bấm phát thì được mời đăng nhập |
| AC-101-04 | 04 | Bấm chia sẻ khi đang xem toàn màn hình rồi đóng; làm lại trên kênh trực tiếp | Phim dừng, sau đó phát tiếp, vẫn toàn màn hình; kênh không dừng và vẫn ở trực tiếp |
| AC-101-05 | 06 | Đang xem tập 5 phút 20, chia sẻ, mở đường dẫn trên máy khác | Mở đúng tập 5; không nhảy tới phút 20 |
| AC-101-06 | 07 | Đang xem phim A tới phút 10, bấm đường dẫn của phim B trong tin nhắn; sau đó mở lại phim A | Thấy trang phim B, chưa tự phát; phim A phát tiếp quanh phút 10 |
| AC-101-07 | 08 | Tắt mạng, bấm Chia sẻ hai lần thật nhanh trên iPad | Chỉ một bảng mở ra, nằm cạnh nút, có đường dẫn |
| AC-101-08 | 02 | Mở đường dẫn của một phim đã bị gỡ, rồi của một chương trình quá hạn xem lại | Lần lượt thấy ER-101-01 và ER-101-02; bấm Xem kênh trực tiếp thì vào đúng kênh |
| AC-101-09 | 07 | Tắt hẳn app, bấm một đường dẫn sai mã phim; rồi đăng nhập tài khoản có hai hồ sơ và bấm đường dẫn đúng khi đang ở màn chọn hồ sơ | Lần đầu thấy ER-101-01; lần sau chọn hồ sơ xong thì mở đúng trang phim |
| AC-101-10 | 07 | Bấm đường dẫn của một video ngắn trong Shorts; rồi đường dẫn của một kênh, một trận đang diễn ra | Video ngắn tự phát ngay; kênh và trận chờ bấm phát |

## F-102 Xem thu nhỏ (PiP)

Người xem thu nhỏ hình để vừa xem vừa dùng app khác.

**Dùng cho**: phim, kênh, sự kiện, nội dung đã tải xuống. Không dùng cho Shorts (F-059).

### Luồng chính

Bắt đầu khi đang phát.

1. Người xem bấm Thu nhỏ hoặc vuốt về màn hình chính.
2. Hình tiếp tục phát trong cửa sổ nhỏ của iOS.
3. Bấm vào cửa sổ nhỏ để quay lại đúng chỗ trong app.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Đang phát"] -->|"Bấm Thu nhỏ"| B{"iOS mở được cửa sổ nhỏ?"}
  A -->|"Rời app; kênh thì cả khi bấm quay lại, sang tab khác trừ Shorts"| T{"Tự thu nhỏ đang bật?"}
  T -->|"Tắt"| D["Dừng, ghi vị trí"]
  A -->|"Phim, sự kiện: đổi tab, bấm quay lại; kênh: sang tab Shorts"| D
  T -->|"Bật"| B
  B -->|"Không"| E1["ER-102-01, vẫn phát trong app; đã rời app thì dừng"]
  B -->|"Được"| Q{"Đang có quảng cáo?"}
  Q -->|"Có"| BO["Bỏ cả lượt quảng cáo"] --> W
  Q -->|"Không"| W["Cửa sổ nhỏ: phát, dừng, tua; trực tiếp thì không tua tới"]
  W -->|"Tới điểm ngắt quảng cáo"| KQ["Không có quảng cáo, phát tiếp"] --> W
  W -->|"Bấm quay lại app"| V["Đúng trình phát, đúng vị trí"]
  W -->|"Đóng cửa sổ nhỏ"| D
  W -->|"Mở trang của nội dung khác, chưa phát"| W
  W -->|"Nội dung khác bắt đầu phát, đổi hồ sơ, đăng xuất"| M["Cửa sổ nhỏ đóng, chỉ một nội dung được phát"]
  W -->|"Hết nội dung, phần kế tự phát được"| W2["Phần kế phát trong cửa sổ nhỏ, không đếm ngược"] --> W
  W -->|"Hết hẳn, đã tắt tự phát"| H["Dừng ở hình cuối"] -->|"Quay lại app"| HP["Màn hết của chính tính năng đó"]
  W -->|"Phần kế cần trả lời"| H2["Dừng ở hình cuối"] -->|"Quay lại app"| HT["Màn cần trả lời"]
  W -->|"Hết 15 phút xem thử"| X["Dừng ở hình cuối"] -->|"Quay lại app"| XG["Màn chọn gói (F-103)"]
  W -->|"Mất mạng, luồng lỗi"| E2["ER-102-02, tự thử lại"] -->|"Có hình lại"| W
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-102-01 | Đang phát mà rời app thì tự thu nhỏ. Tắt được ở mục Tự thu nhỏ trong Cài đặt MyTV (F-076); khi tắt thì rời app là dừng. |
| FR-102-02 | Có nút Thu nhỏ trong lớp điều khiển. |
| FR-102-03 | Cửa sổ nhỏ có phát, dừng, tua; kênh trực tiếp thì không có tua tới. |
| FR-102-04 | Quay lại app thì về đúng trình phát, đúng vị trí, đúng cỡ lúc rời đi (toàn màn hình hay trên trang). |
| FR-102-05 | Đóng cửa sổ nhỏ thì dừng phát và ghi vị trí. |
| FR-102-06 | Thu nhỏ khi quảng cáo đang chạy thì bỏ cả lượt quảng cáo đó, nội dung phát từ đúng giây đang xem. Đang thu nhỏ mà tới điểm ngắt thì không có quảng cáo. Bấm vào quảng cáo để mở trang của người quảng cáo thì không thu nhỏ. Theo F-073. |
| FR-102-07 | Cửa sổ nhỏ chỉ đóng khi một nội dung khác trong app bắt đầu phát, nên không lúc nào có hai nội dung cùng phát. Mới mở trang của nội dung khác mà chưa phát, hoặc nội dung đó không phát được, thì cửa sổ nhỏ vẫn còn. Tab Shorts phát ngay khi mở, nên sang tab này là cửa sổ nhỏ đóng. Đổi hồ sơ hoặc đăng xuất thì cửa sổ nhỏ cũng đóng; máy bị gỡ hoặc hết phiên thì theo FR-002-22, FR-002-25. |
| FR-102-08 | Thu nhỏ được cả khi vẫn ở trong app: bấm Thu nhỏ thì thoát toàn màn hình, chỗ trình phát trên trang hiện TB-102-02, người xem mở được các trang khác của app. Không bấm Thu nhỏ mà đổi tab hoặc quay lại: phim thì dừng, vị trí được ghi theo F-044, quay lại thì chờ bấm phát; sự kiện thì dừng, quay lại theo F-056; kênh thì tự thu nhỏ theo F-031, riêng sang tab Shorts thì kênh dừng. Đang dừng mà rời đi thì không thu nhỏ. |
| FR-102-09 | Hết nội dung khi đang thu nhỏ thì app sang phần kế tiếp ngay trong cửa sổ nhỏ, không đếm ngược: tập sau theo F-099, chương trình xem lại theo F-033, highlight và số chương trình theo F-058, tin thể thao theo F-055. Chỉ tự sang khi mục Tự phát tập kế trong Cài đặt (F-076) đang bật.<br>Hết hẳn, mục đó đang tắt, hoặc phần kế cần người xem trả lời (FR-102-10), thì cửa sổ nhỏ dừng ở hình cuối. Quay lại app thì thấy màn hết của chính tính năng đó; trận trực tiếp thì thấy TB-056-03. |
| FR-102-10 | Hết 15 phút xem thử, hoặc app cần người xem trả lời (F-011, F-017, F-072, F-074, F-099), thì cửa sổ nhỏ dừng ở hình cuối. Bấm quay lại thì app mở đúng màn cần trả lời, nằm trên màn hết của tính năng đó nếu nội dung đã hết; hết xem thử là màn chọn gói của F-103. Khoá máy khi đang thu nhỏ thì theo FR-044-11. |
| FR-102-11 | iPad: cửa sổ nhỏ nổi trên cả hai app khi chia đôi màn hình. MyTV còn thấy trên màn hình mà người xem chạm sang app bên cạnh thì không thu nhỏ, hình vẫn phát tại chỗ. |
| FR-102-12 | Đang bật phụ đề thì cửa sổ nhỏ có phụ đề. Lớp điều khiển, nhãn và thẻ của app không nằm trong cửa sổ nhỏ. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-102-01 | Lần đầu quay lại app sau khi app tự thu nhỏ | Thông báo ngắn, tự ẩn sau 5 giây | MyTV tự thu nhỏ khi bạn rời app. Tắt được trong Cài đặt. | Mở Cài đặt MyTV |
| TB-102-02 | Mở lại trang có trình phát khi nội dung đang ở cửa sổ nhỏ | Màn trống, thay chỗ trình phát | Đang phát trong cửa sổ nhỏ. | Phát ở đây |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-102-01 | iOS không mở được cửa sổ nhỏ | Chưa thu nhỏ được lúc này. | Xem tiếp trong app, bấm Thu nhỏ lại |
| ER-102-02 | Mất mạng hoặc luồng phát lỗi khi đang thu nhỏ | Cửa sổ nhỏ giữ hình cuối và biểu tượng đang tải; quay lại app thì thấy câu báo theo F-044 | Chờ app tự nối lại, quay lại app để bấm Thử lại, đóng cửa sổ nhỏ |

Máy không hỗ trợ thu nhỏ thì nút Thu nhỏ ẩn. Người xem tắt tự thu nhỏ trong Cài đặt của iOS thì rời app là dừng, nút Thu nhỏ vẫn dùng được.

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Cửa sổ nhỏ | Đang phát, đang dừng, có phụ đề, kênh trực tiếp, đang tải lại, dừng ở hình cuối |
| Trang trong app khi có cửa sổ nhỏ | Chỗ trình phát ghi Đang phát trong cửa sổ nhỏ; trang khác có cửa sổ nhỏ nằm trên; iPhone, iPad, iPad chia đôi |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-102-01 | 01, 04 | Đang xem phim, vuốt về màn hình chính, rồi bấm vào cửa sổ nhỏ | Phim không ngắt; về đúng trình phát, đúng cỡ lúc rời đi |
| AC-102-02 | 01 | Tắt mục Tự thu nhỏ trong Cài đặt MyTV, rồi rời app | Phim dừng |
| AC-102-03 | 02, 03 | Bấm Thu nhỏ khi xem phim, rồi khi xem kênh | Phim tua được; kênh không có tua tới |
| AC-102-04 | 05 | Đóng cửa sổ nhỏ ở phút 12, mở lại phim | Phát tiếp quanh phút 12 |
| AC-102-05 | 06 | Quảng cáo giữa phim hiện ở phút 20, thu nhỏ khi quảng cáo đang chạy | Quảng cáo mất, phim chạy tiếp ngay từ phút 20 trong cửa sổ nhỏ |
| AC-102-06 | 07 | Đang thu nhỏ một phim, mở trang phim khác, chờ 10 giây rồi bấm phát; làm lại và mở tab Shorts; làm lại và đổi hồ sơ | Mở trang thì cửa sổ nhỏ vẫn phát, phim mới có hình thì cửa sổ nhỏ mới đóng; hai lần sau cửa sổ nhỏ đóng ngay; không lúc nào có hai nội dung cùng phát |
| AC-102-07 | 06 | Thu nhỏ trước một điểm ngắt quảng cáo và để phim chạy qua điểm đó | Phim chạy liền, không có quảng cáo trong cửa sổ nhỏ |
| AC-102-08 | 06 | Đang có quảng cáo, bấm vào quảng cáo để mở trang của người quảng cáo, rồi quay lại app | Không có cửa sổ nhỏ; quay lại thì theo F-073 |
| AC-102-09 | 08 | Trong app bấm Thu nhỏ rồi mở Tìm kiếm, quay lại trang phim và bấm Phát ở đây | Phim phát trong cửa sổ nhỏ trên trang Tìm kiếm; bấm Phát ở đây thì hình về trang phim, không ngắt |
| AC-102-10 | 08 | Đang xem kênh thì đổi tab; đang xem phim thì đổi tab; đang dừng kênh thì đổi tab | Kênh phát trong cửa sổ nhỏ; phim dừng, quay lại thì chờ bấm phát, bấm thì tiếp đúng chỗ; lần cuối không có cửa sổ nhỏ |
| AC-102-11 | 09 | Thu nhỏ khi gần hết tập 1 với tự phát tập kế đang bật; làm lại với tập cuối | Tập 2 phát trong cửa sổ nhỏ; tập cuối thì dừng ở hình cuối, quay lại app thấy nội dung tương tự |
| AC-102-12 | 10 | Tài khoản chưa có gói, xem thử và thu nhỏ trước khi hết 15 phút | Hết giờ thì cửa sổ nhỏ dừng; bấm quay lại thì thấy màn chọn gói, không xem thêm được |
| AC-102-13 | 11 | iPad chia đôi MyTV và Ghi chú, gõ chữ bên Ghi chú; sau đó về màn hình chính | Lúc gõ hình vẫn phát tại chỗ; về màn hình chính thì có cửa sổ nhỏ |
| AC-102-14 | 12 | Bật phụ đề Việt rồi thu nhỏ | Cửa sổ nhỏ có phụ đề, không có nút hay thẻ của app |
| AC-102-15 | 01 | Đang thu nhỏ thì bật chế độ máy bay tới khi hình đứng, rồi tắt | Cửa sổ nhỏ giữ hình cuối; có mạng lại thì tự chạy tiếp |
| AC-102-16 | 02 | Trên bản thử, cho iOS từ chối mở cửa sổ nhỏ; bấm Thu nhỏ khi phim đang phát, rồi bỏ từ chối và bấm lại | Lần đầu thấy ER-102-01, phim vẫn phát trong app, không ngắt; lần sau cửa sổ nhỏ mở ra |
| AC-102-17 | 10 | Đang thu nhỏ một phim ở màn hình chính thì khoá máy, bấm phát trên màn khoá, rồi mở khoá máy | Khoá máy thì phim dừng; bấm phát thì nghe tiếp; mở khoá máy thì hình chạy đúng chỗ vừa nghe |
| AC-102-18 | 09 | Thu nhỏ khi xem lại một chương trình gần hết; làm lại với một highlight; làm lại cả hai khi đã tắt Tự phát tập kế | Hai lần đầu phần kế phát luôn trong cửa sổ nhỏ, không đếm ngược; khi đã tắt thì dừng ở hình cuối, quay lại app thấy màn hết của tính năng đó |
| AC-102-19 | 09 | Thu nhỏ một trận đang trực tiếp, chờ tới khi hết trận, rồi quay lại app | Cửa sổ nhỏ dừng ở hình cuối; trong app thấy TB-056-03 |
| AC-102-20 | 10 | Mức khoá từ T16, chưa nhập mã từ lúc mở app; thu nhỏ khi xem tập nhãn T13 gần hết, tập sau nhãn T16 | Cửa sổ nhỏ dừng ở hình cuối, tập sau không phát; quay lại app thấy màn hỏi mã |
| AC-102-21 | 07, 08 | Đang xem kênh trên trang thì mở tab Shorts | Kênh dừng, không có cửa sổ nhỏ; chỉ nghe tiếng của Shorts |
