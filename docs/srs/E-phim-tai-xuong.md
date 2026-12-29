# SRS nhóm E: Phim và nội dung theo yêu cầu

Nhóm này gồm trang phim, các tab trong trang phim, danh sách lưu và tải xuống. "Trang phim" là trang chi tiết ở F-038, dùng cho cả phim bộ, phim lẻ và phim sắp phát hành. Quyền xem và nút chính theo F-072, thẻ nội dung theo F-022, trình phát theo F-044. Trạng thái đang tải, trống, lỗi, mất mạng và trợ năng theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-038 Trang chi tiết

Trang phim cho người xem biết phim này là gì, xem được không, và xem tiếp từ đâu.

### Luồng chính

Bắt đầu khi người xem bấm một thẻ phim, một thông báo hoặc một đường dẫn chia sẻ.

1. App mở trang phim: ảnh ở trên, dưới là thông tin, nút chính, hàng nút và các tab.
2. Người xem bấm nút chính. Được xem thì phim phát ngay ở đầu trang.
3. Người xem cuộn xuống để đổi tập, xem trailer hoặc mở phim khác.
4. Bấm quay lại thì về đúng chỗ đã mở trang phim.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm thẻ phim, thông báo hoặc đường dẫn"] --> B{"Tải trang?"}
  B -->|"Hệ thống lỗi"| E1["ER-038-01"] -->|"Thử lại"| B
  B -->|"Mất mạng"| E2["ER-038-02"] -->|"Thử lại"| B
  E2 -->|"Mở Tải xuống (NFR-10)"| TX["F-043"]
  B -->|"Phim không còn"| E3["ER-038-03"] --> KH["Phim tương tự, hoặc trang trước"]
  B -->|"Hồ sơ trẻ em không được xem"| E4["ER-038-04"] --> KH
  B -->|"Được"| P{"Loại phim?"}
  P -->|"Sắp phát hành"| SP["TB-038-01, TB-038-02, nút lưu"] -->|"Có trailer"| TR["Xem trailer ở đầu trang"]
  P -->|"Phim lẻ"| N["Nút chính theo F-072"]
  P -->|"Phim bộ"| T{"Hồ sơ xem tới đâu?"}
  T -->|"Chưa xem"| T1["Tập 1"] --> N
  T -->|"Xong tập cuối đang có"| T5["Tập 1, kèm TB-038-03, TB-038-04"] --> N
  T -->|"Đang dở"| T2["Tập đó, từ chỗ dừng"] --> N
  T -->|"Xong một tập"| T3["Tập kế"] --> N
  T -->|"Mở từ đường dẫn của một tập"| T4["Tập trong đường dẫn"] --> N
  N -->|"Bấm"| Q{"Quyền xem?"}
  Q -->|"Được xem trọn"| PH["Phát ở đầu trang (F-044)"]
  Q -->|"Khách, phim cần gói hoặc T16, T18"| DN["Mời đăng nhập (F-011)"]
  Q -->|"Chưa có gói phù hợp"| XT["Xem thử (F-103) hoặc mua gói (F-066)"]
  PH -->|"Quay lại"| CU["Ghi vị trí, về đúng chỗ cũ"]
```

### Yêu cầu

**Phim này là gì**

| Mã | Yêu cầu |
|---|---|
| FR-038-01 | Mở trang thì thấy ảnh phim ở trên cùng, app không tự phát. Dưới ảnh có tên, năm, quốc gia, thể loại, nhãn độ tuổi, biểu tượng chất lượng (F-082) và nhãn âm thanh, phụ đề (F-081). |
| FR-038-02 | Phim lẻ ghi thời lượng. Phim bộ ghi số tập đã phát hành trên tổng số tập, ví dụ "12/16 tập"; chưa biết tổng thì ghi "12 tập". |
| FR-038-03 | Mô tả hiện 3 dòng. Dài hơn thì có nút Xem thêm, mở bảng mô tả đầy đủ ở phần dưới trình phát; phim đang phát không dừng. |
| FR-038-04 | Có dòng đạo diễn và dòng diễn viên, bấm được từng tên (F-109). Thông tin nào hệ thống không có thì ẩn cả dòng, không để chỗ trống. |

**Xem được không, xem tiếp từ đâu**

| Mã | Yêu cầu |
|---|---|
| FR-038-05 | Nút chính, nút phụ và chữ trên nút theo F-072. Phim bộ thì nút phát ghi thêm tập sẽ phát, ví dụ "Xem ngay Tập 1", "Xem tiếp Tập 5". |
| FR-038-06 | Tập sẽ phát là tập hồ sơ xem gần nhất; tập đó đã xem xong (F-044) thì là tập kế. Chưa xem tập nào, hoặc vừa xem xong tập cuối đang có, thì là tập 1. Mở từ đường dẫn hay thông báo của một tập thì là tập đó; tập đó không còn hoặc chưa phát hành thì bỏ qua, tính như mở trang bình thường. |
| FR-038-07 | Đang xem dở thì dưới nút chính có thanh phần đã xem và thời gian còn lại, ví dụ "Còn 20 phút". |
| FR-038-08 | Bấm nút phát thì phim phát ngay ở đầu trang; bấm hai lần liên tiếp vẫn chỉ có một lượt phát. Đang phát mà cuộn xuống thì trình phát đứng yên ở đầu màn hình. |
| FR-038-09 | Phim sắp phát hành ghi ngày phát hành, chỗ nút chính là nút Xem trailer, không có nút tải xuống. Không có trailer thì chỉ còn ngày và nút lưu. Tới giờ phát hành do hệ thống trả về thì lần mở trang kế tiếp hiện như phim đã có. |

**Nút, tab và quay lại**

| Mã | Yêu cầu |
|---|---|
| FR-038-10 | Dưới nút chính là hàng nút: lưu (F-042), thích và không thích (F-041), tải xuống (F-043), chia sẻ (F-101). |
| FR-038-11 | Các tab theo thứ tự: Các tập (F-039), Bộ sưu tập (F-108), Trailer và Best cut, Tương tự, Shorts (F-040). Tab không có nội dung thì ẩn. Trang mở ở tab đầu tiên còn hiện; không còn tab nào thì ẩn cả hàng tab. |
| FR-038-12 | Bấm quay lại thì phim dừng, vị trí được ghi (F-044), và về đúng chỗ đã mở trang, đúng vị trí cuộn. Từ phim này mở phim khác rồi quay lại thì về phim này, đúng tab đang xem. Đang xem thu nhỏ thì theo F-102. |
| FR-038-13 | iPad cầm dọc: trình phát hết bề rộng, tab nằm dưới. iPad cầm ngang: trình phát và thông tin ở cột trái, tab ở cột phải, hai cột cuộn riêng. Chia đôi màn hình mà cửa sổ hẹp thì xếp như iPhone. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-038-01 | Phim sắp phát hành, đã có ngày | Dải báo, trên nút Xem trailer | Phát hành ngày 02/01. | Xem trailer |
| TB-038-02 | Phim sắp phát hành, chưa có ngày | Dải báo, trên nút Xem trailer | Sắp phát hành. | Xem trailer |
| TB-038-03 | Vừa xem xong tập cuối đang có, phim còn ra tiếp | Dải báo, dưới nút chính | Bạn đã xem hết các tập đang có. Tập 13 phát hành ngày 02/01. | Không có |
| TB-038-04 | Như trên, tập kế chưa có ngày | Dải báo, dưới nút chính | Bạn đã xem hết các tập đang có. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-038-01 | Hệ thống lỗi hoặc quá 15 giây không tải xong | Chưa tải được thông tin phim. | Thử lại, quay lại trang trước |
| ER-038-02 | Mất mạng khi mở trang | Không có kết nối mạng. Kiểm tra Wi-Fi hoặc dữ liệu di động. | Thử lại, mở Tải xuống (NFR-10); đã mở phim này trước đó thì thấy thông tin lần trước |
| ER-038-03 | Phim không còn trên MyTV | Nội dung này không còn trên MyTV. | Xem phim tương tự bên dưới, quay lại trang trước |
| ER-038-04 | Hồ sơ trẻ em mở phim ngoài phạm vi | Theo F-016 | Theo F-016 |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trang phim, phim bộ | Đang tải, chưa xem, đang xem dở, đã xem hết các tập đang có, đang phát và đã cuộn xuống, không còn trên MyTV, lỗi, mất mạng |
| Trang phim, phim lẻ | Chưa xem, đang xem dở, đang phát |
| Trang phim, phim sắp phát hành | Có trailer, không có trailer, chưa có ngày |
| Nút chính | Mọi trường hợp ở F-072 |
| Bảng mô tả đầy đủ | Khi chưa phát, khi đang phát |

Trên iPad vẽ thêm bản cầm dọc và bản cầm ngang hai cột. Chỗ đặt banner quảng cáo theo F-073.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-038-01 | 01, 02, 04 | Mở một phim lẻ, một phim bộ đang ra tiếp, rồi một phim không có tên đạo diễn | Phim không tự phát. Phim lẻ có thời lượng; phim bộ ghi số tập đã ra trên tổng số; phim thứ ba không có dòng đạo diễn và không có khoảng trống |
| AC-038-02 | 03 | Đang phát một phim có mô tả dài, bấm Xem thêm rồi đóng | Đọc được trọn mô tả ngay dưới trình phát; phim không dừng lúc nào |
| AC-038-03 | 05 | Mở cùng một phim cần gói khi là khách, khi đăng nhập mà chưa có gói, khi có gói | Nút chính đổi đúng theo F-072 ở cả ba lần |
| AC-038-04 | 05, 06, 07 | Xem tập 5 tới phút 25 rồi quay ra; mở lại trang phim và bấm nút chính | Nút ghi "Xem tiếp Tập 5", có thanh phần đã xem và số phút còn lại; phim phát từ phút 25 |
| AC-038-05 | 06 | Xem xong tập 5, mở lại trang; sau đó xem xong tập cuối đang có, mở lại lần nữa | Lần đầu nút ghi Tập 6; lần sau nút ghi Tập 1 và có câu báo ngày ra tập kế |
| AC-038-06 | 06 | Đang dở tập 5, mở đường dẫn chia sẻ của tập 8 | Nút chính ghi Tập 8 |
| AC-038-07 | 08 | Bấm nút phát hai lần thật nhanh, rồi cuộn xuống cuối trang | Chỉ nghe một tiếng; trình phát vẫn ở đầu màn hình |
| AC-038-08 | 09 | Mở một phim sắp phát hành có trailer, một phim không có trailer; mở lại phim đầu vào ngày phát hành | Phim đầu có ngày và nút Xem trailer, bấm thì trailer phát; phim sau chỉ có ngày và nút lưu; cả hai không có nút tải. Tới ngày thì nút chính theo F-072 |
| AC-038-09 | 10 | Bấm lần lượt từng nút trong hàng nút | Mở đúng tính năng của nút đó, trang phim vẫn ở nguyên chỗ |
| AC-038-10 | 11 | Mở một phim lẻ không thuộc bộ sưu tập nào và không có video ngắn | Không có tab Các tập, Bộ sưu tập, Shorts; tab đầu tiên còn lại được mở sẵn |
| AC-038-11 | 12 | Cuộn trang chủ tới dải thứ năm, mở phim A, mở tab Tương tự, mở phim B; bấm quay lại hai lần | Lần đầu về phim A ở tab Tương tự; lần sau về trang chủ, đúng dải thứ năm |
| AC-038-12 | 13 | Mở trang phim trên iPad, xoay ngang, rồi chia đôi màn hình | Cầm ngang có hai cột cuộn riêng; cửa sổ hẹp thì về một cột; phim đang phát không dừng |
| AC-038-13 | 01 | Đã đăng nhập, tắt mạng, mở một phim chưa từng mở; bật mạng, bấm Thử lại | Thấy câu báo mất mạng và lối tới Tải xuống; sau đó trang hiện đủ |
| AC-038-14 | 01 | Mở đường dẫn tới một phim đã bị gỡ | Thấy câu báo phim không còn và danh sách phim tương tự, không phải trang trắng |
| AC-038-15 | 06 | Đang dở tập 5, mở đường dẫn của một tập đã bị gỡ, rồi đường dẫn của một tập chưa phát hành | Cả hai lần trang phim mở bình thường, nút ghi "Xem tiếp Tập 5", không báo lỗi |

## F-039 Danh sách tập

Người xem tìm đúng tập cần xem, kể cả khi phim có hàng trăm tập.

### Luồng chính

Bắt đầu khi người xem mở tab Các tập trong trang phim bộ.

1. App mở danh sách ở đúng khoảng có tập đang xem.
2. Người xem đổi khoảng, đổi thứ tự hoặc gõ số tập để tới tập cần xem.
3. Bấm một tập thì tập đó phát ở đầu trang.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở tab Các tập"] --> B{"Tải danh sách?"}
  B -->|"Hệ thống lỗi"| E1["ER-039-01"] -->|"Thử lại"| B
  B -->|"Mất mạng"| E2["ER-039-02"] -->|"Có mạng lại"| B
  B -->|"Được"| C{"Trên 30 tập?"}
  C -->|"Không"| L["Danh sách tập, có đánh dấu tập đang xem"]
  C -->|"Có"| K["Hàng khoảng tập, mở khoảng có tập đang xem"] --> L
  L -->|"Chọn khoảng khác"| B
  L -->|"Trên 100 tập, gõ số vào ô Tới tập"| G{"Có tập đó?"}
  G -->|"Không"| E3["ER-039-03"] --> L
  G -->|"Có"| G2["Mở khoảng và cuộn tới tập đó"] --> L
  L -->|"Đổi thứ tự"| D["Cũ trước hoặc mới trước"] --> L
  L -->|"Bấm mũi tên"| TT["Mở tóm tắt, không phát"]
  L -->|"Bấm một tập"| H{"Tập này?"}
  H -->|"Chưa phát hành"| N["TB-039-01, TB-039-02"] --> L
  H -->|"Không còn"| E4["ER-039-04"] --> B
  H -->|"Khách, tập cần gói hoặc T16, T18"| DN["Mời đăng nhập (F-011)"]
  H -->|"Chưa có gói phù hợp"| XT["Theo F-072 và F-103"]
  H -->|"Được xem"| P["Phát ở đầu trang (F-044)"] --> L
```

### Yêu cầu

**Tìm tập**

| Mã | Yêu cầu |
|---|---|
| FR-039-01 | Phim trên 30 tập thì chia khoảng 30 tập: "Tập 1 đến 30", "Tập 31 đến 60"; khoảng cuối dừng ở tập cuối trong danh sách, kể cả tập chưa phát hành. Từ 30 tập trở xuống thì không có hàng khoảng. |
| FR-039-02 | Mỗi lần app chỉ tải và hiện một khoảng. Hàng khoảng cuộn ngang được, khoảng đang mở luôn nằm trong tầm nhìn. Cuối danh sách có nút sang khoảng kế. |
| FR-039-03 | Phim trên 100 tập có thêm ô Tới tập: gõ số rồi bấm Tới thì danh sách mở khoảng có tập đó và cuộn tới nó. Ô chỉ nhận chữ số; ô trống thì nút Tới tắt. |
| FR-039-04 | Danh sách mở ở khoảng có tập đang phát; chưa phát thì ở khoảng có tập ghi trên nút chính (F-038). Tập đó nằm sẵn trong tầm nhìn. |
| FR-039-05 | Có nút đổi thứ tự: Cũ trước (mặc định) hoặc Mới trước. Đổi thứ tự thì cả hàng khoảng và các tập trong khoảng đảo theo, khoảng đang mở giữ nguyên. App nhớ lựa chọn theo từng phim của hồ sơ. |

**Mỗi tập**

| Mã | Yêu cầu |
|---|---|
| FR-039-06 | Mỗi tập có ảnh, số tập, tên tập, thời lượng, nhãn quyền xem (F-072) và nút tải xuống (F-043). Tập không có tên thì chỉ ghi số tập. |
| FR-039-07 | Tóm tắt hiện 2 dòng, bấm mũi tên thì mở hết, bấm lần nữa thì thu lại; việc này không làm phim phát. Tập không có tóm tắt thì không có mũi tên. |
| FR-039-08 | Tập đang phát có biểu tượng sóng và chữ "Đang phát". Tập xem dở có thanh phần đã xem. Tập đã xem xong (F-044) có dấu tích và chữ "Đã xem". Khách cũng thấy phần đã xem, theo vị trí lưu trên máy (FR-044-06). |
| FR-039-09 | Bấm một tập thì tập đó phát ở đầu màn hình, quyền xem theo F-072, danh sách không nhảy chỗ. Tự sang tập kế (F-099) thì dấu "Đang phát" chuyển theo; qua khoảng khác thì danh sách mở khoảng đó. |
| FR-039-10 | Tập chưa phát hành mà hệ thống đã có thông tin thì vẫn nằm trong danh sách, hiện mờ, ghi ngày phát hành, không phát được và không có nút tải. |
| FR-039-11 | Phim lẻ không có tab này. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-039-01 | Bấm tập chưa phát hành, đã có ngày | Thông báo ngắn, tự ẩn sau 3 giây | Tập 13 phát hành ngày 02/01. | Không có |
| TB-039-02 | Bấm tập chưa phát hành, chưa có ngày | Thông báo ngắn, tự ẩn sau 3 giây | Tập này chưa có ngày phát hành. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-039-01 | Hệ thống lỗi hoặc quá 15 giây không tải xong | Chưa tải được danh sách tập. | Thử lại; phim đang phát không dừng |
| ER-039-02 | Mất mạng khi mở tab hoặc đổi khoảng | Không có kết nối mạng. | Chờ app tự tải lại; các khoảng đã mở vẫn xem được |
| ER-039-03 | Gõ số tập không có | Phim này có từ Tập 1 đến Tập 125. | Gõ lại; câu này hiện ngay dưới ô |
| ER-039-04 | Tập vừa bấm không còn | Tập này không còn trên MyTV. | Chọn tập khác; app tải lại danh sách |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Tab Các tập | Đang tải, dưới 30 tập, có hàng khoảng, trên 100 tập có ô Tới tập, lỗi, mất mạng |
| Một tập | Chưa xem, xem dở, đã xem, đang phát, cần gói, chưa phát hành, tóm tắt thu gọn, tóm tắt mở hết, không có tên và tóm tắt |

Trên iPad cầm ngang, danh sách nằm ở cột phải của trang phim và cuộn riêng.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-039-01 | 01, 02 | Mở phim 25 tập, rồi phim 125 tập và bấm từng khoảng | Phim đầu không có hàng khoảng. Phim sau có 5 khoảng, khoảng cuối là "Tập 121 đến 125"; mỗi khoảng hiện đúng các tập của nó |
| AC-039-02 | 03 | Ở phim 125 tập, gõ 88 vào ô Tới tập; sau đó gõ 300 | Danh sách mở khoảng 61 đến 90 và dừng ở tập 88; lần sau thấy câu báo ngay dưới ô |
| AC-039-03 | 04 | Xem dở tập 97, thoát ra, mở lại trang phim | Khoảng 91 đến 120 mở sẵn, thấy ngay tập 97 mà không phải cuộn |
| AC-039-04 | 05 | Chọn Mới trước, tắt app, mở lại phim đó, rồi mở một phim khác | Phim đó vẫn mới trước; phim khác là cũ trước |
| AC-039-05 | 06, 07 | Bấm mũi tên ở một tập có tóm tắt dài, rồi xem một tập không có tóm tắt | Tóm tắt mở hết, phim không phát; tập kia không có mũi tên |
| AC-039-06 | 08 | Xem xong tập 1, xem tập 2 tới giữa, đang phát tập 3 | Tập 1 ghi "Đã xem"; tập 2 có thanh phần đã xem; tập 3 ghi "Đang phát" |
| AC-039-07 | 08 | Là khách, xem xong tập 1, xem tập 2 tới giữa, tắt hẳn app rồi mở lại danh sách | Tập 1 ghi "Đã xem"; tập 2 có thanh phần đã xem; nút chính ghi "Xem tiếp Tập 2" |
| AC-039-08 | 09 | Cuộn tới tập 20, bấm tập 20; sau đó để tập 30 tự sang tập 31 | Tập 20 phát, danh sách đứng nguyên chỗ; tới tập 31 thì danh sách mở khoảng 31 đến 60 |
| AC-039-09 | 09 | Có tập cần gói, tài khoản chưa có gói; bấm tập đó | App xử lý theo F-072; tập đang phát trước đó vẫn xem tiếp được từ chỗ dừng |
| AC-039-10 | 10 | Bấm một tập chưa phát hành | Thấy câu báo ngày phát hành; không có gì phát; tập đó không có nút tải |
| AC-039-11 | 11 | Mở một phim lẻ | Không có tab Các tập |
| AC-039-12 | 02 | Đang phát phim, tắt mạng, bấm khoảng chưa mở; bật mạng | Thấy câu báo mất mạng trong tab; có mạng thì khoảng đó tự tải |
| AC-039-13 | 03 | Ở phim 125 tập, để trống ô Tới tập; dán chữ "abc" vào ô; gõ 125 rồi bấm Tới | Ô trống thì nút Tới tắt; chữ không vào được ô; lần cuối danh sách dừng ở tập 125 |

## F-040 Nội dung liên quan

Người xem xem trước trailer, xem đoạn hay, và tìm phim giống phim đang mở.

### Luồng chính

Bắt đầu khi người xem mở tab Trailer và Best cut, Tương tự hoặc Shorts trong trang phim.

1. App hiện nội dung của tab, phim đang phát không dừng.
2. Bấm một trailer thì phát ngay ở đầu trang; bấm một phim thì mở trang phim đó; bấm một video ngắn thì mở Shorts.
3. Quay lại thì về đúng tab, đúng chỗ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở trang phim"] --> B{"Tab nào có nội dung?"}
  B -->|"Tab trống, hoặc hồ sơ trẻ em không được xem"| X["Ẩn tab đó"]
  B -->|"Có"| C["Hiện tab, người xem bấm vào"] --> D{"Tải nội dung?"}
  D -->|"Hệ thống lỗi"| E1["ER-040-01"] -->|"Thử lại"| D
  D -->|"Mất mạng"| E2["ER-040-02"] -->|"Có mạng lại"| D
  D -->|"Được"| M{"Bấm vào gì?"}
  M -->|"Trailer, best cut"| K{"Người xem?"}
  K -->|"Khách, đoạn nhãn T16, T18"| DN["Mời đăng nhập (F-011)"]
  K -->|"Còn lại, kể cả khách"| P{"Phát được?"}
  P -->|"Không"| E3["ER-040-03"] -->|"Thử lại"| P
  P -->|"Được"| TR["Phát ở đầu trang"] --> H["Hết thì về ảnh phim và nút chính"]
  M -->|"Phim tương tự"| T["Trang phim đó (F-038)"] -->|"Quay lại"| C
  M -->|"Video ngắn"| S["Shorts của phim này (F-059)"] -->|"Quay lại"| C
  M -->|"Nội dung vừa bị gỡ"| E4["ER-040-04"] --> C
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-040-01 | Mỗi tab chỉ hiện khi có nội dung. Đổi tab không làm dừng phim đang phát, mỗi tab nhớ vị trí cuộn của mình. |
| FR-040-02 | Tab Trailer và Best cut: trailer đứng trước, best cut đứng sau; mỗi mục có ảnh, tên, thời lượng. Bấm thì phát ở đầu trang. |
| FR-040-03 | Trailer và best cut là nội dung miễn phí, khách xem được. Đoạn có nhãn T16, T18 thì khách theo F-011. |
| FR-040-04 | Mở trailer khi đang xem phim thì vị trí của phim được ghi lại trước. Hết trailer thì đầu trang về ảnh phim và nút chính, app không tự phát phim. Trailer không tính vào phần đã xem và không vào Xem tiếp (F-021). |
| FR-040-05 | Tab Tương tự: lưới thẻ nội dung (F-022), tối đa 30 phim, không có phim đang mở, không phim nào lặp lại. Bấm thì mở trang phim đó. |
| FR-040-06 | Tab Shorts: các video ngắn cắt từ phim này. Bấm thì mở Shorts (F-059) bắt đầu từ video đó, vuốt tiếp thì chỉ gặp video của phim này. |
| FR-040-07 | Mở phim khác hoặc mở Shorts thì phim đang phát dừng; quay lại thì phát tiếp từ đúng giây đó, ở đúng tab. |
| FR-040-08 | Hồ sơ trẻ em không có tab Shorts; hai tab còn lại chỉ có nội dung phù hợp (F-016). |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-040-01 | Hệ thống lỗi hoặc quá 15 giây không tải xong một tab | Chưa tải được phần này. | Thử lại trong tab; các tab khác và phim đang phát vẫn dùng được |
| ER-040-02 | Mất mạng | Không có kết nối mạng. | Chờ app tự tải lại; tab đã mở vẫn còn nội dung |
| ER-040-03 | Không phát được trailer hoặc best cut | Chưa phát được nội dung này. Mã lỗi: 103. | Thử lại, chọn đoạn khác, về nút chính của phim |
| ER-040-04 | Nội dung vừa bấm không còn | Nội dung này không còn trên MyTV. | Chọn nội dung khác; mục đó biến khỏi tab |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Tab Trailer và Best cut | Đang tải, có nội dung, có đoạn đang phát, lỗi, mất mạng |
| Tab Tương tự | Đang tải, có nội dung, lỗi, mất mạng |
| Tab Shorts | Đang tải, có nội dung, lỗi, mất mạng |
| Đầu trang phim | Đang phát trailer, vừa hết trailer |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-040-01 | 01 | Mở một phim không có video ngắn; đang phát thì đổi qua lại giữa các tab còn lại | Không có tab Shorts; phim không dừng; mỗi tab ở đúng chỗ vừa cuộn |
| AC-040-02 | 02, 03 | Là khách, mở trailer của một phim cần gói | Trailer phát ở đầu trang, không có lời mời đăng nhập |
| AC-040-03 | 03 | Là khách, mở một best cut có nhãn T18 | Thấy lời mời đăng nhập, đoạn đó không phát |
| AC-040-04 | 04 | Xem phim tới phút 12, mở trailer và xem hết | Đầu trang về ảnh phim; nút chính ghi "Xem tiếp"; bấm thì phim phát từ phút 12 |
| AC-040-05 | 04 | Hồ sơ mới, chỉ xem một trailer rồi về trang chủ | Phim đó không có trong Xem tiếp |
| AC-040-06 | 05 | Mở tab Tương tự và cuộn hết | Không thấy phim đang mở, không phim nào xuất hiện hai lần |
| AC-040-07 | 06, 07 | Đang phát phim, mở tab Shorts, bấm video thứ ba, vuốt lên hai lần, rồi quay lại | Các video đều của phim này; quay lại thì ở tab Shorts và phim phát tiếp đúng giây |
| AC-040-08 | 08 | Mở cùng một phim bằng hồ sơ trẻ em | Không có tab Shorts; tab Tương tự chỉ có phim cho trẻ em |
| AC-040-09 | 01 | Đang phát phim, chặn một tab không tải được rồi bấm Thử lại sau khi bỏ chặn | Chỉ tab đó báo lỗi, phim vẫn phát; bấm Thử lại thì tab hiện đủ |

## F-041 Thích, không thích

Người xem cho biết mình thích hay không thích phim, để app gợi ý đúng hơn.

### Luồng chính

Bắt đầu khi người xem bấm Thích hoặc Không thích trong trang phim.

1. Nút vừa bấm sáng lên, nút kia tắt.
2. App ghi lựa chọn cho hồ sơ và dùng nó cho phần đề xuất.
3. Bấm lại nút đang sáng thì bỏ lựa chọn.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở trang phim"] --> S{"Lấy được số lượt thích?"}
  S -->|"Không"| E3["ER-041-03, nút không kèm số"] --> N
  S -->|"Được"| N["Hai nút Thích, Không thích"]
  N -->|"Bấm một nút"| B{"Đã đăng nhập?"}
  B -->|"Khách"| K["Mời đăng nhập (F-011)"]
  K -->|"Để sau"| N
  K -->|"Đăng nhập xong"| D["Chọn nút này, bỏ nút kia"]
  B -->|"Rồi"| C{"Nút này đang được chọn?"}
  C -->|"Chưa"| D
  C -->|"Rồi"| G["Bỏ chọn"]
  D --> F["Nút và số đổi ngay"]
  G --> F
  F --> H{"Hệ thống ghi được?"}
  H -->|"Mất mạng"| E1["ER-041-01"] --> Q["Nút và số về như trước"] --> N
  H -->|"Hệ thống lỗi"| E2["ER-041-02"] --> Q
  H -->|"Được"| O["TB-041-01 hoặc TB-041-02, đề xuất đổi theo"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-041-01 | Hai nút loại trừ nhau: chọn nút này thì nút kia tự bỏ. Bấm lại nút đang chọn thì bỏ chọn. |
| FR-041-02 | Cạnh nút Thích có số lượt thích. Dưới 1000 thì ghi đủ. Từ 1000 thì rút gọn và làm tròn xuống, còn một số lẻ khi phần trước dấu phẩy có một hoặc hai chữ số, ví dụ "1,2K", "12,3K", "123K", "1,5M". Bằng 0 thì chỉ có nút. VoiceOver đọc cả số. |
| FR-041-03 | Số lượt không thích không hiện ở đâu. |
| FR-041-04 | Bấm thì nút và số đổi ngay, không chờ hệ thống. Bấm nhanh nhiều lần thì app chỉ giữ lựa chọn cuối. |
| FR-041-05 | Lựa chọn thuộc về hồ sơ, tính cho cả phim, không theo từng tập, và giống nhau trên mọi thiết bị của hồ sơ. |
| FR-041-06 | Phim đã chọn Không thích thì không còn trong dải Vì bạn đã xem và Có thể bạn sẽ thích (F-022) của hồ sơ từ lần tải trang chủ kế tiếp. Tìm kiếm và các dải chung vẫn có phim đó. |
| FR-041-07 | Khách bấm thì theo F-011. Đăng nhập xong mà hồ sơ đã chọn đúng nút đó từ trước thì giữ nguyên, không bị bỏ chọn. |
| FR-041-08 | Nút Thích trong Shorts (F-059) dùng cùng cách này. Video ngắn lẻ thì tính riêng cho từng video, không tính vào phim gốc. |
| FR-041-09 | Phim ngắn nhiều tập (F-060) thì lựa chọn và số lượt thích tính cho cả phim ngắn đó, như FR-041-05: chọn ở một tập thì mọi tập đều sáng, số lượt giống nhau ở mọi tập. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-041-01 | Vừa chọn Thích | Thông báo ngắn, tự ẩn sau 3 giây | Đã thích. MyTV sẽ gợi ý thêm nội dung như thế này. | Không có |
| TB-041-02 | Vừa chọn Không thích | Thông báo ngắn, tự ẩn sau 3 giây | Đã ghi nhận. MyTV sẽ bớt gợi ý nội dung như thế này. | Không có |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-041-01 | Mất mạng khi bấm | Cần có mạng để thích phim. Với nút Không thích: Cần có mạng để ghi lựa chọn này. | Bấm lại khi có mạng; nút và số đã về như trước |
| ER-041-02 | Hệ thống không ghi được | Chưa ghi được lựa chọn của bạn. | Bấm lại; nút và số đã về như trước |
| ER-041-03 | Không lấy được số lượt thích | Nút Thích không kèm số | Vẫn bấm được cả hai nút |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Hai nút Thích, Không thích | Chưa chọn, đã thích, đã không thích, số 0, số rút gọn, không lấy được số |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-041-01 | 01, 03 | Bấm Thích, bấm Không thích, rồi bấm Không thích lần nữa | Nút Thích sáng; sau đó chỉ Không thích sáng; cuối cùng cả hai tắt; không lúc nào thấy số lượt không thích |
| AC-041-02 | 02 | Mở một phim có 999 lượt thích và bấm Thích; bật VoiceOver và chạm vào nút | Số đổi từ 999 thành 1K; VoiceOver đọc tên nút, số lượt và đang được chọn |
| AC-041-03 | 04 | Bấm Thích năm lần thật nhanh, rồi mở lại trang | Nút đang sáng, số chỉ tăng 1 so với ban đầu |
| AC-041-04 | 05 | Thích phim khi đang ở tập 3, mở phim đó trên máy khác bằng cùng hồ sơ, rồi bằng hồ sơ khác | Cùng hồ sơ thì nút đã sáng, ở tập nào cũng vậy; hồ sơ khác thì chưa chọn |
| AC-041-05 | 06 | Chọn Không thích một phim đang có trong Có thể bạn sẽ thích, tải lại trang chủ, rồi tìm tên phim | Dải đó không còn phim; tìm kiếm vẫn ra |
| AC-041-06 | 07 | Hồ sơ đã thích phim từ trước; đăng xuất, là khách bấm Thích, đăng nhập lại | Nút Thích vẫn sáng |
| AC-041-07 | 08 | Thích một video ngắn của phim trong Shorts, rồi mở trang phim | Video đó đã thích; phim thì chưa |
| AC-041-08 | 04 | Tắt mạng rồi bấm Thích | Thấy câu báo mất mạng; nút và số về như trước |
| AC-041-09 | 09 | Mở một phim ngắn nhiều tập trong Shorts, bấm Thích ở tập 3, chuyển sang tập 4, rồi bỏ chọn ở tập 4 và về tập 3 | Sang tập 4 thì nút đã sáng, số lượt bằng tập 3; bỏ chọn xong thì tập 3 cũng tắt; số lượt chỉ tăng 1 rồi giảm 1 |
| AC-041-10 | 02 | Xem lần lượt các phim có 0, 999, 1000, 1290, 99 950, 123 900 và 1 599 999 lượt thích | Lần lượt thấy: không có số, "999", "1K", "1,2K", "99,9K", "123K", "1,5M" |

## F-042 Danh sách của tôi

Người xem lưu phim để xem sau và mở lại ở một chỗ.

### Luồng chính

**Lưu một phim**, bắt đầu khi bấm nút lưu.

1. Nút đổi từ dấu cộng sang dấu tích. App báo đã lưu.
2. Bấm lại thì bỏ lưu.

**Xem và dọn danh sách**, bắt đầu khi mở Danh sách của tôi từ trang chủ hoặc trang Tài khoản.

1. App hiện các phim đã lưu, mới lưu đứng trước.
2. Người xem lọc, mở một phim, hoặc chọn nhiều mục rồi xoá.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm nút lưu"] --> B{"Đã đăng nhập?"}
  B -->|"Khách"| K["Mời đăng nhập (F-011)"] -->|"Đăng nhập xong"| C
  B -->|"Rồi"| C{"Ghi được?"}
  C -->|"Mất mạng"| E1["ER-042-01"] --> V["Nút về như trước"]
  C -->|"Hệ thống lỗi"| E2["ER-042-02"] --> V
  C -->|"Được"| D["TB-042-01 khi lưu, TB-042-02 khi bỏ"]
  M["Mở Danh sách của tôi"] --> T{"Tải danh sách?"}
  T -->|"Hệ thống lỗi"| E3["ER-042-03"] -->|"Thử lại"| T
  T -->|"Mất mạng"| E4["ER-042-04"] --> L
  T -->|"Trống"| R["TB-042-05"] --> PT["Tab Phim truyện"]
  T -->|"Có"| L["Danh sách, lọc phim bộ hoặc phim lẻ"]
  L -->|"Bấm một mục"| N{"Còn trên MyTV?"}
  N -->|"Còn"| P["Trang phim (F-038)"] -->|"Quay lại"| L
  N -->|"Không"| H["TB-042-06"] -->|"Xoá hoặc Huỷ"| L
  L -->|"Chọn nhiều mục, bấm Xoá"| X["TB-042-03"] -->|"Huỷ"| L
  X -->|"Xoá"| Y{"Xoá được?"}
  Y -->|"Được"| Z["TB-042-04"] --> T
  Y -->|"Không"| E5["ER-042-05"] --> L
```

### Yêu cầu

**Lưu và bỏ lưu**

| Mã | Yêu cầu |
|---|---|
| FR-042-01 | Nút lưu là dấu cộng; đã lưu thì là dấu tích. Bấm thì nút đổi ngay, ở mọi chỗ đang hiện nội dung đó: trang phim, banner (F-019), Shorts (F-059). Chưa lấy được trạng thái đã lưu từ hệ thống thì nút theo lần lấy trước, máy chưa có thì là dấu cộng, và không có câu báo. |
| FR-042-02 | Phim bộ lưu cả phim, không lưu từng tập. Bấm nhanh nhiều lần thì app giữ trạng thái cuối, danh sách không có mục trùng. |
| FR-042-03 | Danh sách thuộc về hồ sơ, giống nhau trên mọi thiết bị của hồ sơ. Khách bấm lưu thì theo F-011. |

**Trang Danh sách của tôi**

| Mã | Yêu cầu |
|---|---|
| FR-042-04 | Mở được từ dải Danh sách của tôi trên trang chủ và từ trang Tài khoản. Danh sách trống thì dải trên trang chủ ẩn, mục trong trang Tài khoản vẫn còn. Khách không thấy hai lối này; mở từ nơi khác thì theo F-011. |
| FR-042-05 | Mới lưu đứng trước. Mỗi mục là một thẻ nội dung (F-022). App tải 30 mục một lần, cuộn xuống thì tải tiếp. |
| FR-042-06 | Lọc được Tất cả, Phim bộ, Phim lẻ. Phim ngắn nhiều tập (F-060) tính là phim bộ; loại khác chỉ nằm trong Tất cả. Danh sách không có đủ cả phim bộ lẫn phim lẻ thì ẩn bộ lọc. |
| FR-042-07 | Bấm Chọn thì đánh dấu được nhiều mục hoặc tất cả, rồi xoá một lần. Chọn tất cả là mọi mục của bộ lọc đang mở, kể cả mục chưa cuộn tới. App hỏi lại trước khi xoá. |
| FR-042-08 | Nội dung không còn trên MyTV thì vẫn hiện, ảnh mờ, ghi "Không còn trên MyTV", và xoá được. Phim sắp phát hành thì ghi ngày phát hành. |
| FR-042-09 | Mở một phim rồi quay lại thì về đúng vị trí cuộn và đúng bộ lọc. Bỏ lưu phim đó trong trang phim thì quay lại không còn thấy nó. |
| FR-042-10 | Hồ sơ trẻ em chỉ thấy các mục phù hợp (F-016). |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-042-01 | Lưu xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã lưu vào Danh sách của tôi. | Mở danh sách |
| TB-042-02 | Bỏ lưu xong | Thông báo ngắn, tự ẩn sau 5 giây | Đã bỏ khỏi Danh sách của tôi. | Hoàn tác |
| TB-042-03 | Chọn mục rồi bấm Xoá | Hộp hỏi | Xoá 3 mục khỏi Danh sách của tôi? | Xoá, Huỷ |
| TB-042-04 | Xoá xong | Thông báo ngắn, tự ẩn sau 3 giây | Đã xoá 3 mục. | Không có |
| TB-042-05 | Danh sách trống | Màn trống | Chưa có phim nào trong danh sách. Bấm nút lưu ở trang phim để thêm vào đây. | Tìm phim để lưu (mở tab Phim truyện) |
| TB-042-06 | Bấm một mục không còn trên MyTV | Hộp hỏi | Nội dung này không còn trên MyTV. Xoá khỏi danh sách? | Xoá, Huỷ |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-042-01 | Mất mạng khi lưu, bỏ lưu | Cần có mạng để lưu phim. Khi bỏ lưu: Cần có mạng để bỏ lưu. | Bấm lại khi có mạng; nút đã về như trước |
| ER-042-02 | Hệ thống không ghi được khi lưu, bỏ lưu | Chưa cập nhật được danh sách. | Bấm lại; nút đã về như trước |
| ER-042-03 | Hệ thống lỗi hoặc quá 15 giây không tải xong danh sách | Chưa tải được danh sách. | Thử lại |
| ER-042-04 | Mất mạng khi mở danh sách | Không có kết nối mạng. Đang hiện nội dung của lần trước. | Xem danh sách của lần mở trước, mở Tải xuống (NFR-10); chưa mở lần nào thì hiện màn mất mạng |
| ER-042-05 | Không xoá được các mục đã chọn, do mạng hoặc hệ thống | Chưa xoá được. Các mục vẫn còn trong danh sách. | Thử lại; các mục vẫn đang được chọn |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nút lưu | Chưa lưu, đã lưu |
| Danh sách của tôi | Đang tải, trống, có bộ lọc, không có bộ lọc, đang chọn nhiều mục, có mục không còn, có phim sắp phát hành, lỗi, mất mạng |
| Dải Danh sách của tôi trên trang chủ | Có mục, ẩn khi trống |

Trên iPad, số cột của lưới tăng theo bề rộng.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-042-01 | 01 | Lưu một phim từ banner trang chủ rồi mở trang phim đó | Nút ở trang phim đã là dấu tích |
| AC-042-02 | 01 | Bỏ lưu rồi bấm Hoàn tác trong 5 giây | Phim về lại danh sách, đúng chỗ cũ |
| AC-042-03 | 02 | Ở tập 4 bấm lưu, bấm thêm bốn lần thật nhanh, rồi mở danh sách | Nút là dấu tích; danh sách có đúng một mục là phim đó |
| AC-042-04 | 03 | Lưu phim bằng hồ sơ 1, mở danh sách trên máy khác bằng hồ sơ 1, rồi đổi sang hồ sơ 2 | Hồ sơ 1 thấy phim ở cả hai máy; hồ sơ 2 không thấy |
| AC-042-05 | 03, 04 | Là khách, bấm lưu một phim, chọn Để sau, rồi xem trang chủ và trang Tài khoản | Có lời mời đăng nhập; phim không được lưu; không có lối vào Danh sách của tôi |
| AC-042-06 | 04 | Hồ sơ mới chưa lưu gì: xem trang chủ, rồi mở danh sách từ trang Tài khoản | Trang chủ không có dải này; danh sách hiện màn trống và lối đi tìm phim |
| AC-042-07 | 05 | Lưu lần lượt 40 phim rồi mở danh sách và cuộn hết | Phim lưu sau cùng đứng đầu; đủ 40 phim, không lặp |
| AC-042-08 | 06 | Danh sách có 3 phim bộ và 2 phim lẻ; chọn Phim lẻ; xoá cả hai phim lẻ | Thấy đúng 2 phim; xoá xong thì bộ lọc ẩn và hiện 3 phim bộ |
| AC-042-09 | 07 | Bấm Chọn, chọn 3 mục, bấm Xoá, bấm Huỷ; làm lại và bấm Xoá | Lần đầu danh sách còn nguyên; lần sau mất đúng 3 mục |
| AC-042-10 | 07 | Chọn 3 mục, tắt mạng, bấm Xoá và xác nhận | Thấy câu báo chưa xoá được; 3 mục còn nguyên và vẫn đang được chọn |
| AC-042-11 | 08 | Danh sách có một phim đã bị gỡ; bấm vào phim đó | Phim vẫn hiện, ảnh mờ, có ghi rõ; app hỏi có xoá không |
| AC-042-12 | 09 | Chọn lọc Phim bộ, cuộn xuống, mở một phim, bỏ lưu, quay lại | Vẫn ở lọc Phim bộ, đúng chỗ cuộn; phim đó không còn |
| AC-042-13 | 10 | Hồ sơ đã lưu phim T18, sau đó bật chế độ trẻ em cho hồ sơ này | Danh sách không hiện phim T18 |
| AC-042-14 | 05 | Mở danh sách một lần, tắt mạng, mở lại | Thấy danh sách lần trước, câu báo mất mạng và lối tới Tải xuống |
| AC-042-15 | 07 | Danh sách có 40 phim lẻ và 5 phim bộ; chọn Phim lẻ, không cuộn, bấm Chọn, Chọn tất cả, Xoá rồi xác nhận | Hộp hỏi ghi 40 mục; xoá xong chỉ còn 5 phim bộ |
| AC-042-16 | 01, 02 | Hồ sơ đã lưu một phim; cài lại app, đăng nhập khi hệ thống lỗi ở phần trạng thái đã lưu, mở phim đó, bấm lưu, rồi mở danh sách | Nút là dấu cộng, không có câu báo; bấm thì thành dấu tích; danh sách có đúng một mục là phim đó |

## F-043 Tải xuống xem offline

Người xem tải phim về máy khi có Wi-Fi để xem lúc không có mạng.

### Luồng chính

**Tải xuống**, bắt đầu khi bấm nút tải ở trang phim hoặc ở một tập.

1. App mở bảng Tải xuống. Người xem chọn chất lượng, âm thanh, phụ đề; phim bộ thì chọn thêm tập.
2. Bấm Tải. Nội dung vào hàng chờ và được tải lần lượt.
3. Tải xong thì xem được trong 48 giờ. Mỗi lần mở app có mạng, app tự gia hạn.

**Xem khi không có mạng**, bắt đầu khi mở trang Tải xuống.

1. Người xem bấm một bản tải còn hạn. App phát từ chỗ đang xem dở.
2. Có mạng lại thì vị trí đang xem được gửi lên hệ thống.

### Sơ đồ luồng

```mermaid
stateDiagram-v2
  state "Bảng Tải xuống" as BANG
  state "Đang chờ" as CHO
  state "Đang tải" as TAI
  state "Đã tạm dừng" as DUNG
  state "Đã tải, còn hạn" as XONG
  state "Sắp hết hạn, còn dưới 6 giờ" as SAP
  state "Đã hết hạn" as HET
  state QUYEN <<choice>>
  [*] --> QUYEN : Bấm nút tải
  QUYEN --> [*] : Khách, mời đăng nhập theo F-011
  QUYEN --> [*] : Chưa có gói phù hợp hoặc đang xem thử, TB-043-01
  QUYEN --> [*] : Không có mạng, ER-043-01
  QUYEN --> BANG : Được xem trọn
  BANG --> BANG : Máy không đủ chỗ ER-043-02, lỗi ER-043-06
  BANG --> CHO : Bấm Tải, hỏi TB-043-02 nếu dùng dữ liệu di động
  CHO --> TAI : Tới lượt
  TAI --> CHO : Mất mạng ER-043-04, mất Wi-Fi ER-043-05
  TAI --> DUNG : Bấm Tạm dừng, hết chỗ ER-043-03, lỗi ER-043-06
  DUNG --> CHO : Tiếp tục hoặc Thử lại
  TAI --> [*] : Huỷ (cả khi đang chờ, tạm dừng), hết quyền tải ER-043-07
  TAI --> XONG : Đủ 100%
  XONG --> XONG : Bấm xem, ghi vị trí. Phiên hết hạn ER-043-12
  XONG --> SAP : Gần hết 48 giờ
  SAP --> HET : Hết giờ
  SAP --> XONG : Có mạng, gia hạn thêm 48 giờ
  SAP --> SAP : Chưa gia hạn được, ER-043-08, ER-043-10
  HET --> XONG : Có mạng, gia hạn thêm 48 giờ
  HET --> HET : Không mạng ER-043-09, gói hết hạn ER-043-08, lỗi ER-043-10
  HET --> [*] : Xoá, hoặc hết quyền tải ER-043-07
  XONG --> [*] : Xoá (cả khi sắp hết hạn), bản tải hỏng ER-043-11
```

### Yêu cầu

**Ai tải được, tải những gì**

| Mã | Yêu cầu |
|---|---|
| FR-043-01 | Chỉ người đã đăng nhập và được xem trọn nội dung (F-072) mới tải được. Khách bấm thì được mời đăng nhập (F-011); đăng nhập xong thì app kiểm lại và làm tiếp. Người chưa có gói phù hợp, kể cả đang xem thử, bấm thì app nói vì sao chưa tải được (TB-043-01) và mở được các gói xem trọn nội dung đó (F-066). Hồ sơ trẻ em thì không có nút Xem gói (F-016). |
| FR-043-02 | Nút tải có ở trang phim và ở từng tập (F-039). Nội dung hệ thống không cho tải thì không có nút. Bấm hai lần liên tiếp chỉ tạo một bản tải. |
| FR-043-03 | Bấm tải thì mở bảng Tải xuống để chọn chất lượng, âm thanh, phụ đề, và thấy dung lượng từng mức cùng chỗ trống của máy trước khi tải. Chọn sẵn mức trong Cài đặt (F-076) và âm thanh, phụ đề đang dùng (F-083). Chỉ có những mức gói xem được. Bản tải chỉ có âm thanh và phụ đề đã chọn. |
| FR-043-04 | Phim bộ thì bảng có thêm phần chọn tập: từng tập, hoặc cả một khoảng tập (F-039). Dung lượng là tổng các tập đã chọn. Tập đã có trên máy thì không tính và không tải lại. Tập chưa được xem trọn, chưa phát hành hoặc không cho tải thì hiện mờ, không chọn được. |

**Trong lúc tải**

| Mã | Yêu cầu |
|---|---|
| FR-043-05 | App tải lần lượt theo thứ tự bấm. Bản chưa tới lượt ghi "Đang chờ". Bản đang tải có vòng phần trăm và ghi "Đang tải 62%". Bản nào bị lỗi thì bản kế được tải, không chặn cả hàng. Trạng thái giống nhau ở trang phim, danh sách tập và trang Tải xuống. |
| FR-043-06 | Tạm dừng, tiếp tục, huỷ được từng bản hoặc cả hàng chờ. Tạm dừng thì ghi "Đã tạm dừng 62%", giữ phần đã tải, bản kế trong hàng được tải. Huỷ thì xoá phần đã tải, nút về như chưa tải. |
| FR-043-07 | Sang app khác hoặc khoá máy thì vẫn tải. App bị tắt hẳn hoặc mất mạng thì khi mở lại app hay có mạng lại, app tải tiếp từ phần đang dở, không tải lại từ đầu. |
| FR-043-08 | Mặc định chỉ tải bằng Wi-Fi (F-076). Bấm tải khi đang dùng dữ liệu di động thì app hỏi; chọn Tải ngay chỉ có tác dụng cho lần đó. Đang tải mà mất Wi-Fi thì bản tải dừng và chờ Wi-Fi. |

**Thời hạn**

| Mã | Yêu cầu |
|---|---|
| FR-043-09 | Tải xong thì có dấu tích, dung lượng và thời gian còn lại, bắt đầu từ "Hết hạn sau 48 giờ"; dưới 1 giờ thì ghi số phút. Còn dưới 6 giờ thì ghi "Sắp hết hạn, còn 5 giờ" kèm biểu tượng đồng hồ. Số giờ và số phút làm tròn lên. Đổi giờ của máy không kéo dài được thời hạn. |
| FR-043-10 | Mỗi lần mở app hoặc quay lại app khi có mạng, app tự gia hạn mọi bản tải trên máy, của mọi hồ sơ, kể cả bản đã hết hạn: thời hạn tính lại 48 giờ, không phải tải lại. Bản sắp hết hạn và đã hết hạn có thêm nút Gia hạn. Gói hết hạn hoặc nội dung thôi cho tải thì không gia hạn; bản đó vẫn xem được tới hết giờ còn lại. |
| FR-043-11 | Hết hạn thì bản tải vẫn nằm trong danh sách, ảnh mờ, ghi "Đã hết hạn". Bấm vào không phát mà nói cách làm tiếp: gia hạn, mua gói hoặc xoá. Đang xem mà tới giờ hết hạn thì được xem hết lượt đó. |

**Xem khi không có mạng**

| Mã | Yêu cầu |
|---|---|
| FR-043-12 | Trang Tải xuống mở được khi không có mạng, từ trang Tài khoản và từ mọi màn báo mất mạng (NFR-10). Mở app lúc không có mạng mà hồ sơ có bản tải thì app mời mở trang này. Khách không có lối này ở màn báo mất mạng; mở trang này từ chỗ khác thì theo F-011. Phiên đăng nhập hết hạn thì bản tải vẫn được giữ trên máy, đăng nhập lại đúng tài khoản cũ là xem tiếp được. |
| FR-043-13 | Bản tải còn hạn thì mọi nút phát đều dùng bản trong máy, kể cả khi có mạng, và không có quảng cáo (F-073). Mã khoá theo F-017. Vị trí đang xem ghi trên máy, gửi lên hệ thống ngay khi có mạng và app đang mở. Máy khác đã xem tiếp thì giữ vị trí của lần xem gần nhất. |

**Trang Tải xuống**

| Mã | Yêu cầu |
|---|---|
| FR-043-14 | Mỗi hồ sơ chỉ thấy bản tải của mình, hồ sơ trẻ em chỉ thấy bản phù hợp (F-016). Trang có phần Đang tải và phần Đã tải, các tập gom theo phim, đầu trang ghi dung lượng đã dùng và chỗ trống của máy. Xoá được từng bản, nhiều bản hoặc tất cả; app hỏi lại trước khi xoá. Đổi hồ sơ theo F-015, đăng xuất theo F-009, xoá hồ sơ theo F-014. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-043-01 | Người chưa có gói phù hợp, kể cả đang xem thử, bấm nút tải | Hộp hỏi | Tải xuống cần gói xem trọn nội dung này. Xem thử thì chưa tải được. | Xem gói, Để sau |
| TB-043-02 | Bấm Tải khi đang dùng dữ liệu di động, mục chỉ tải bằng Wi-Fi đang bật | Hộp hỏi | Bạn đang dùng dữ liệu di động. Tải 1,2 GB ngay hay chờ Wi-Fi? | Chờ Wi-Fi, Tải ngay |
| TB-043-03 | Đã vào hàng chờ | Thông báo ngắn, tự ẩn sau 3 giây | Đã thêm 3 tập vào Tải xuống. | Mở Tải xuống |
| TB-043-04 | Tải xong khi app đang mở | Thông báo ngắn, tự ẩn sau 3 giây | Đã tải xong Tập 5. | Mở Tải xuống |
| TB-043-05 | Bấm Huỷ khi đang tải dở | Hộp hỏi | Huỷ tải Tập 5? Phần đã tải sẽ bị xoá. | Huỷ tải, Tải tiếp |
| TB-043-06 | Bấm Gia hạn và gia hạn được | Thông báo ngắn, tự ẩn sau 3 giây | Đã gia hạn thêm 48 giờ. | Không có |
| TB-043-07 | Xoá một hoặc nhiều bản tải | Hộp hỏi | Xoá 3 nội dung đã tải? Máy sẽ trống thêm 2,1 GB. | Xoá, Huỷ |
| TB-043-08 | Xoá tất cả | Hộp hỏi | Xoá mọi nội dung đã tải của hồ sơ này? | Xoá tất cả, Huỷ |
| TB-043-09 | Mở app khi không có mạng, hồ sơ có bản tải; câu này thay cho câu chung ở NFR-10 | Dải báo; không có dữ liệu lần trước thì là Màn trống | Không có kết nối mạng. Bạn vẫn xem được nội dung đã tải. | Mở Tải xuống, Thử lại |
| TB-043-10 | Trang Tải xuống chưa có gì, đang có mạng | Màn trống | Chưa có phim nào đã tải. Bấm nút tải ở trang phim để xem được cả khi không có mạng. | Tìm phim để tải (mở tab Phim truyện) |
| TB-043-11 | Trang Tải xuống chưa có gì, không có mạng | Màn trống | Chưa có phim nào đã tải. Kết nối mạng để tải phim. | Thử lại |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-043-01 | Bấm tải khi không có mạng | Cần có mạng để tải xuống. | Bấm lại khi có mạng |
| ER-043-02 | Máy không đủ chỗ, biết trước khi tải | Máy không đủ chỗ. Cần 1,2 GB, còn trống 800 MB. | Chọn chất lượng thấp hơn, bớt tập, hoặc xoá bản đã tải; nút Tải tắt cho tới khi đủ chỗ |
| ER-043-03 | Hết chỗ trong lúc tải | Máy đã hết chỗ. Việc tải đang tạm dừng. | Xoá bớt rồi bấm Tiếp tục; phần đã tải còn nguyên |
| ER-043-04 | Mất mạng giữa chừng | Đang chờ mạng. Có mạng lại thì app tự tải tiếp. | Chờ, hoặc huỷ |
| ER-043-05 | Đang tải thì mất Wi-Fi, còn dữ liệu di động | Đang chờ Wi-Fi. | Chờ, hoặc bấm Tải bằng dữ liệu di động |
| ER-043-06 | Hệ thống lỗi khi mở bảng hoặc khi đang tải, app đã tự thử lại ba lần | Chưa tải được nội dung này. Mã lỗi: 500. | Thử lại, huỷ, gọi tổng đài (F-077) |
| ER-043-07 | Nội dung bị gỡ hoặc thôi cho tải, khi đang tải hoặc khi gia hạn | Nội dung này không còn được phép tải xuống. | Xoá khỏi danh sách; còn trên MyTV thì xem khi có mạng |
| ER-043-08 | Gói hết hạn nên không gia hạn được | Gói của bạn đã hết hạn nên chưa gia hạn được nội dung này. | Xem gói (F-066), hoặc xoá; có gói lại thì gia hạn được mà không phải tải lại |
| ER-043-09 | Bản tải hết hạn, máy không có mạng | Nội dung này đã hết hạn. Kết nối mạng để gia hạn. | Bấm Thử lại khi có mạng, hoặc xem bản tải còn hạn |
| ER-043-10 | Hệ thống lỗi khi gia hạn | Chưa gia hạn được. | Thử lại; bản tải còn nguyên |
| ER-043-11 | Bản tải bị hỏng, không phát được | Bản tải này bị lỗi. | Xoá và tải lại, hoặc xem bản trên mạng nếu đang có mạng |
| ER-043-12 | Phiên đăng nhập hết hạn hoặc thiết bị bị gỡ (FR-002-22), rồi mở trang Tải xuống | Lời mời đăng nhập theo F-011 | Đăng nhập đúng tài khoản cũ thì xem tiếp được; vào tài khoản khác thì bản tải bị xoá theo F-009 |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nút tải ở trang phim và ở từng tập | Chưa tải, đang chờ, đang tải có phần trăm, đã tạm dừng, đã tải, sắp hết hạn, đã hết hạn, chưa tải được |
| Bảng Tải xuống | Phim lẻ, phim bộ có phần chọn tập, đang tính dung lượng, không đủ chỗ |
| Trang Tải xuống | Trống khi có mạng, trống khi không có mạng, có hàng chờ, chỉ có bản đã tải, nhiều tập của một phim, đang chọn để xoá, cần đăng nhập lại |
| Một bản tải trong trang Tải xuống | Đang chờ, đang chờ mạng, đang chờ Wi-Fi, đang tải, đã tạm dừng, hết chỗ, lỗi, đã tải, xem dở, sắp hết hạn, đã hết hạn |
| Khi bấm bản đã hết hạn | Có mạng, không có mạng, gói hết hạn, không còn được phép tải |
| Màn báo mất mạng | Có bản tải, không có bản tải |

Mã lỗi trong bảng lỗi là ví dụ, app hiện mã hệ thống trả về. Trên iPad, bảng Tải xuống hiện trong một khung ở giữa; trang Tải xuống dùng nhiều cột khi đủ rộng.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-043-01 | 01 | Là khách, bấm nút tải của một phim cần gói rồi đăng nhập bằng tài khoản chưa có gói; làm lại với tài khoản có gói | Lần đầu thấy TB-043-01; lần sau bảng Tải xuống mở ngay, không phải bấm lại |
| AC-043-02 | 01 | Bấm nút tải của một phim cần gói khi là khách, rồi khi đang xem thử, rồi khi có gói | Khách thấy lời mời đăng nhập; người xem thử thấy TB-043-01 và mở được gói phù hợp; người có gói thấy bảng Tải xuống |
| AC-043-03 | 02 | Mở một phim không cho tải; mở một phim cho tải và bấm nút Tải trong bảng hai lần thật nhanh | Phim đầu không có nút tải; phim sau chỉ có một bản tải |
| AC-043-04 | 03 | Mở bảng Tải xuống, đổi từ 720p sang mức cao hơn; chọn thuyết minh và phụ đề Việt, tải xong, tắt mạng, phát | Dung lượng tăng khi đổi mức; phát ra thuyết minh, chỉ có phụ đề Việt để chọn |
| AC-043-05 | 03 | Máy còn trống ít hơn dung lượng cần | Thấy cần bao nhiêu, còn bao nhiêu; nút Tải tắt; chọn mức thấp hơn vừa chỗ thì nút bật |
| AC-043-06 | 04 | Phim 125 tập đã tải tập 3; chọn cả khoảng tập 1 đến 30 | App tải 29 tập, tập 3 không tải lại; tổng dung lượng không gồm tập 3 |
| AC-043-07 | 05 | Tải ba tập, mở trang phim rồi mở trang Tải xuống | Một tập ghi "Đang tải" kèm phần trăm, hai tập ghi "Đang chờ"; hai trang ghi giống nhau |
| AC-043-08 | 05 | Tải hai tập, làm cho tập đầu bị hệ thống báo lỗi; bỏ lỗi rồi bấm Thử lại | Tập đầu có câu báo kèm mã lỗi, tập thứ hai vẫn được tải; bấm Thử lại thì tập đầu tải tiếp |
| AC-043-09 | 06 | Tạm dừng tập đang tải ở 40%, chờ tập kế chạy, bấm Tiếp tục; sau đó huỷ một tập đang tải | Tập kế được tải trong lúc chờ; tập đầu chạy tiếp từ 40%; tập bị huỷ biến khỏi danh sách, nút về như chưa tải |
| AC-043-10 | 07 | Đang tải ở 30%, khoá máy 5 phút; mở lại, tắt hẳn app rồi mở lại; tắt mạng 1 phút rồi bật | Lúc khoá máy phần trăm vẫn tăng; hai lần sau app tự tải tiếp từ phần đang dở |
| AC-043-11 | 08 | Tắt Wi-Fi, bấm Tải, chọn Tải ngay; tải một phim khác | Phim đầu tải bằng dữ liệu di động; phim sau app hỏi lại |
| AC-043-12 | 08 | Đang tải bằng Wi-Fi thì tắt Wi-Fi, chờ, rồi bật lại | Bản tải ghi "Đang chờ Wi-Fi", không dùng dữ liệu di động; có Wi-Fi thì tự tải tiếp |
| AC-043-13 | 07 | Làm đầy bộ nhớ máy khi đang tải, xoá bớt ảnh, bấm Tiếp tục | App báo hết chỗ và tạm dừng; sau đó tải tiếp, không từ đầu |
| AC-043-14 | 09 | Tải xong một phim, tắt mạng, mở trang Tải xuống sau 1 giờ và sau 43 giờ; lùi giờ của máy 1 ngày | Số giờ còn lại giảm dần; dưới 6 giờ thì ghi "Sắp hết hạn"; lùi giờ không làm số giờ tăng |
| AC-043-15 | 10 | Có một bản còn 5 giờ và một bản đã hết hạn; bật mạng, mở app | Cả hai ghi "Hết hạn sau 48 giờ", phát được ngay, không tải lại |
| AC-043-16 | 10 | Gói đã hết hạn, bản tải còn 20 giờ; mở app khi có mạng, rồi mở lại sau khi hết 20 giờ | Lúc đầu vẫn xem được và thời hạn không tăng; sau đó thấy lý do là gói hết hạn, có lối xem gói |
| AC-043-17 | 10, 11 | Thôi cho tải một phim khi bản tải còn 20 giờ; mở app khi có mạng, rồi mở lại sau khi hết 20 giờ | Lúc đầu vẫn xem được; sau đó thấy câu báo không còn được phép tải và nút Xoá |
| AC-043-18 | 11 | Bản tải đã hết hạn, máy không có mạng; bấm vào bản đó | Không phát; thấy câu nói cần kết nối mạng để gia hạn; bản tải vẫn trong danh sách |
| AC-043-19 | 11 | Bắt đầu xem khi còn 10 phút, phim còn 40 phút, không có mạng | Xem được tới hết phim; thoát ra thì bản đó ghi "Đã hết hạn" |
| AC-043-20 | 12 | Tắt mạng, mở app khi có bản tải; làm lại khi không có bản tải nào | Lần đầu có lời mời mở Tải xuống, bấm vào là xem được; lần sau trang Tải xuống nói chưa có nội dung |
| AC-043-21 | 13 | Không có mạng, xem bản tải tới phút 30; bật mạng khi app đang mở; mở phim trên máy khác cùng hồ sơ | Không có quảng cáo; máy kia phát tiếp quanh phút 30 |
| AC-043-22 | 13 | Máy 1 không có mạng xem tới phút 30; sau đó máy 2 xem tới phút 50; bật mạng ở máy 1 | Cả hai máy đều ở phút 50 |
| AC-043-23 | 14 | Hồ sơ 1 tải hai phim; đổi sang hồ sơ 2, rồi sang hồ sơ trẻ em | Hai hồ sơ kia không thấy hai phim đó |
| AC-043-24 | 14 | Xoá một bản, chọn hai bản rồi xoá, rồi xoá tất cả | Lần nào app cũng hỏi lại; dung lượng đã dùng giảm đúng; cuối cùng thấy màn trống |
| AC-043-25 | 14 | Gỡ thiết bị này từ máy khác, mở app, đăng nhập lại đúng tài khoản cũ | Trước khi đăng nhập thì không xem được bản tải; đăng nhập xong thì xem được, không phải tải lại |
| AC-043-26 | 04 | Chưa có gói, mở bảng Tải xuống từ tập 1 miễn phí của phim bộ có 2 tập đầu miễn phí; chọn cả khoảng tập 1 đến 30 | Chỉ tập 1 và tập 2 được chọn, các tập còn lại mờ; dung lượng là tổng của hai tập |
| AC-043-27 | 12 | Là khách, tắt mạng, mở app rồi mở một trang phim; bật mạng, mở trang Tải xuống bằng đường dẫn | Các màn báo mất mạng không có lối mở Tải xuống; lần sau thấy lời mời đăng nhập, không thấy trang trống |

## F-081 Nhãn Thuyết minh AI, Đa ngôn ngữ

Nhìn poster hoặc trang phim là biết phim có giọng thuyết minh AI hay có nhiều ngôn ngữ.

### Luồng chính

Bắt đầu khi app hiện một thẻ nội dung hoặc một trang phim.

1. App hỏi hệ thống xem phim được bật nhãn nào.
2. Nhãn được bật thì hiện trên poster và trong trang phim.
3. Người xem chọn giọng AI trong bảng Âm thanh và phụ đề (F-049) thì app báo đây là tính năng thử nghiệm.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Hiện thẻ nội dung hoặc trang phim"] --> B{"Hệ thống trả về nhãn?"}
  B -->|"Không lấy được"| E1["ER-081-01, hiện phim không có nhãn"]
  B -->|"Không bật nhãn nào"| K["Không hiện gì, không chừa chỗ"]
  B -->|"Nhãn app chưa biết"| E2["ER-081-02, bỏ qua nhãn đó"] --> C
  B -->|"Có nhãn"| C{"Hiện ở đâu?"}
  C -->|"Poster"| P{"Trên hai nhãn?"}
  P -->|"Không"| P1["Hiện đủ"]
  P -->|"Có"| P2["Giữ hai nhãn đứng trước theo thứ tự ưu tiên"]
  C -->|"Trang phim"| T["Hiện mọi nhãn được bật"]
  T -->|"Phát và chọn giọng AI"| N["Báo tính năng thử nghiệm (F-049)"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-081-01 | Nhãn "Thuyết minh AI" và "Đa ngôn ngữ" bật tắt cho từng phim ở hệ thống quản trị nội dung. Đổi ở đó thì app đổi theo từ lần tải kế tiếp, không cần cập nhật app. |
| FR-081-02 | Trên poster có tối đa hai nhãn, tính cả biểu tượng chất lượng (F-082); chỗ đặt theo F-022. Có nhiều hơn hai thì giữ theo thứ tự: Thuyết minh AI, Đa ngôn ngữ, biểu tượng chất lượng. |
| FR-081-03 | Trang phim hiện mọi nhãn được bật, kể cả các nhãn Lồng tiếng, Thuyết minh, Phụ đề. Nhãn nhiều thì xuống dòng, không bị cắt. |
| FR-081-04 | Phim không được bật nhãn nào thì không hiện gì và không chừa chỗ trống. |
| FR-081-05 | Nhãn có biểu tượng kèm chữ. VoiceOver đọc nhãn ngay sau tên phim. |
| FR-081-06 | Nhãn chỉ để đọc: trên poster, bấm vào thì mở trang phim; trong trang phim, bấm vào không có gì xảy ra. Thông báo thử nghiệm chỉ hiện khi chọn giọng AI, theo FR-049-02. |

### Thông báo trong app

Không có thông báo riêng. Câu báo tính năng thử nghiệm theo F-049.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-081-01 | Không lấy được nhãn | Phim không có nhãn | Vẫn mở và xem phim như thường |
| ER-081-02 | Hệ thống trả về nhãn mà bản app này chưa biết | Bỏ qua nhãn đó, các nhãn khác vẫn hiện | Vẫn mở và xem phim như thường |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Poster | Không có nhãn, một nhãn, hai nhãn, có cả ba nhưng chỉ hiện hai |
| Trang phim | Không có nhãn, một nhãn, đủ các nhãn xuống hai dòng, cỡ chữ lớn nhất của iOS |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-081-01 | 01 | Bật nhãn Thuyết minh AI cho một phim ở hệ thống quản trị, tải lại trang chủ; sau đó tắt nhãn và tải lại | Nhãn hiện trên poster và trang phim; sau đó mất ở cả hai chỗ |
| AC-081-02 | 02 | Xem một phim được bật Thuyết minh AI, Đa ngôn ngữ và có 4K | Poster chỉ có Thuyết minh AI và Đa ngôn ngữ; trang phim có đủ cả ba |
| AC-081-03 | 03 | Mở trang của một phim có năm nhãn, đặt cỡ chữ iOS lớn nhất | Đọc được trọn cả năm nhãn |
| AC-081-04 | 04 | Đặt cạnh nhau một phim có nhãn và một phim không có nhãn trong cùng một dải | Phim không nhãn không có ô trống hay viền thừa |
| AC-081-05 | 05 | Bật VoiceOver, chạm vào thẻ một phim có Thuyết minh AI | Nghe tên phim rồi tới "Thuyết minh AI" |
| AC-081-06 | 06 | Bấm vào nhãn trên poster; phát phim và chọn giọng AI lần đầu | Bấm nhãn thì mở trang phim, không có thông báo; chọn giọng AI thì có báo thử nghiệm |

## F-082 Biểu tượng Full HD và 4K

Nhìn biểu tượng là biết nội dung có hình nét tới mức nào, và gói của mình có xem được mức đó không.

### Luồng chính

Bắt đầu khi app hiện một thẻ nội dung hoặc một trang phim.

1. App lấy mức chất lượng cao nhất của nội dung.
2. Là 4K hoặc Full HD thì hiện biểu tượng tương ứng.
3. Ở trang phim, gói hiện tại không xem được mức đó thì app nói rõ.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Hiện thẻ nội dung hoặc trang phim"] --> B{"Mức cao nhất của nội dung?"}
  B -->|"Không biết"| E1["ER-082-01, không có biểu tượng"]
  B -->|"Dưới Full HD"| K["Không hiện gì"]
  B -->|"Full HD"| F["Biểu tượng Full HD"] --> C
  B -->|"4K"| D["Biểu tượng 4K"] --> C{"Đang ở trang phim?"}
  C -->|"Không, là poster"| P["Chỉ có biểu tượng"]
  C -->|"Có"| G{"Người xem?"}
  G -->|"Khách, hoặc chưa được xem trọn"| N["Chỉ có biểu tượng, nút chính theo F-072"]
  G -->|"Được xem trọn, gói có mức này"| O["Chỉ có biểu tượng"]
  G -->|"Được xem trọn, gói không có mức này"| T["TB-082-01"] -->|"Xem gói"| V["F-066"]
  G -->|"Không kiểm được gói"| E2["ER-082-02, chỉ có biểu tượng"]
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-082-01 | Trang phim và poster dùng biểu tượng Full HD hoặc 4K thay cho chữ. Số nhãn trên poster theo F-081. |
| FR-082-02 | Chỉ hiện một biểu tượng, là mức cao nhất nội dung có. Dưới Full HD thì không hiện gì. |
| FR-082-03 | Phim bộ có một biểu tượng chung cho cả phim, không đặt ở từng tập. |
| FR-082-04 | Được xem trọn nhưng gói không có mức cao nhất thì trang phim nói rõ gói xem được tới mức nào, kèm lối xem gói có mức đó (F-066). Biểu tượng vẫn hiện. Khách, người chưa có gói nào và người chưa được xem trọn thì không có câu này; hồ sơ trẻ em thì có câu mà không có lối xem gói (F-016). |
| FR-082-05 | Biểu tượng nói về nội dung, không phải mức đang phát. Mức đang phát xem trong bảng Chất lượng (F-098). |
| FR-082-06 | VoiceOver đọc "Chất lượng 4K" hoặc "Chất lượng Full HD". Biểu tượng to theo cỡ chữ của iOS. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-082-01 | Được xem trọn, nhưng gói không có mức cao nhất của phim | Dải báo, dưới hàng nhãn của trang phim | Phim này có 4K. Gói của bạn xem được tới Full HD. | Xem gói có 4K |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-082-01 | Hệ thống không cho biết mức chất lượng | Không có biểu tượng | Vẫn xem phim như thường |
| ER-082-02 | Không kiểm được gói của tài khoản | Có biểu tượng, không có câu về gói | Vẫn xem phim; mức xem được kiểm lại khi phát (F-098) |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Biểu tượng chất lượng | Full HD, 4K; trên poster và trong trang phim; cỡ chữ thường và cỡ chữ lớn nhất |
| Trang phim | Có câu báo gói không có mức cao nhất |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-082-01 | 01, 02 | Xem lần lượt một phim 4K, một phim Full HD, một phim 720p, ở cả poster và trang phim | Phim đầu chỉ có biểu tượng 4K; phim thứ hai có Full HD; phim thứ ba không có biểu tượng |
| AC-082-02 | 03 | Mở danh sách tập của một phim bộ 4K | Biểu tượng nằm ở phần thông tin phim, không có ở từng tập |
| AC-082-03 | 04 | Mở phim 4K bằng tài khoản có gói xem tới Full HD, bấm Xem gói có 4K | Thấy câu nói gói xem được tới Full HD; mở trang gói có 4K |
| AC-082-04 | 04 | Mở phim đó khi là khách, rồi bằng tài khoản có gói 4K | Cả hai lần có biểu tượng 4K, không có câu về gói |
| AC-082-05 | 05 | Phát phim 4K khi mạng yếu | Biểu tượng vẫn là 4K; bảng Chất lượng ghi mức thấp hơn đang phát |
| AC-082-06 | 06 | Bật VoiceOver và chạm biểu tượng; tăng cỡ chữ iOS | Nghe "Chất lượng 4K"; biểu tượng to theo |
| AC-082-07 | 04 | Mở một phim 4K miễn phí bằng tài khoản chưa từng mua gói | Có biểu tượng 4K, không có câu về gói |

## F-108 Bộ sưu tập

Người xem tìm các phim cùng bộ và biết nên xem phim nào trước.

### Luồng chính

Bắt đầu khi người xem mở tab Bộ sưu tập trong trang phim.

1. App hiện tên bộ và các phim theo thứ tự nên xem, phim đang mở được đánh dấu.
2. Bấm một phim khác thì mở trang phim đó.
3. Quay lại thì về phim trước, vẫn ở tab Bộ sưu tập.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Mở trang phim"] --> B{"Phim thuộc bộ có từ hai phim xem được trở lên?"}
  B -->|"Không"| X["Ẩn tab Bộ sưu tập"]
  B -->|"Có"| C["Hiện tab"] -->|"Bấm tab"| D{"Tải bộ sưu tập?"}
  D -->|"Hệ thống lỗi"| E1["ER-108-01"] -->|"Thử lại"| D
  D -->|"Mất mạng"| E2["ER-108-02"] -->|"Có mạng lại"| D
  D -->|"Được"| L["Tên bộ, các phim theo thứ tự nên xem"]
  L -->|"Bấm phim đang mở"| L
  L -->|"Bấm phim khác"| P{"Phim còn trên MyTV?"}
  P -->|"Không"| E3["ER-108-03"] --> D
  P -->|"Còn"| T["Trang phim đó (F-038), nút chính theo F-072"]
  T -->|"Quay lại"| L
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-108-01 | Tab chỉ hiện khi phim thuộc một bộ có từ hai phim trở lên mà hồ sơ này xem được. Hồ sơ trẻ em tính theo F-016. |
| FR-108-02 | Đầu tab có tên bộ và số phim. Các phim xếp theo thứ tự nên xem do hệ thống trả về, có số thứ tự 1, 2, 3. |
| FR-108-03 | Phim đang mở có viền và chữ "Đang mở"; bấm vào thì không có gì xảy ra. |
| FR-108-04 | Mỗi phim là một thẻ nội dung (F-022), có phần đã xem. Phim chưa phát hành ghi ngày phát hành. |
| FR-108-05 | Bấm phim khác thì mở trang phim đó, phim đang phát dừng lại. Quay lại thì về phim trước, ở tab Bộ sưu tập, phát tiếp từ đúng giây đó. |
| FR-108-06 | Phim thuộc nhiều bộ thì mỗi bộ là một phần có tên riêng, lần lượt từ trên xuống. Bộ trên 30 phim thì cuộn tới đâu tải tới đó. |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-108-01 | Hệ thống lỗi hoặc quá 15 giây không tải xong | Chưa tải được bộ sưu tập. | Thử lại trong tab; phim đang phát không dừng |
| ER-108-02 | Mất mạng | Không có kết nối mạng. | Chờ app tự tải lại; tab đã mở vẫn còn nội dung |
| ER-108-03 | Phim vừa bấm không còn | Nội dung này không còn trên MyTV. | Chọn phim khác; phim đó biến khỏi bộ, số thứ tự dồn lại |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Tab Bộ sưu tập | Đang tải, một bộ, nhiều bộ, có phim chưa phát hành, lỗi, mất mạng |
| Thẻ phim trong bộ | Đang mở, chưa xem, xem dở, đã xem |

Trên iPad cầm ngang, tab nằm ở cột phải của trang phim.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-108-01 | 01 | Mở một phim không thuộc bộ nào, rồi một phim thuộc bộ ba phim | Phim đầu không có tab Bộ sưu tập; phim sau có |
| AC-108-02 | 01 | Dùng hồ sơ trẻ em mở một phim thuộc bộ mà chỉ phim này dành cho trẻ em | Không có tab Bộ sưu tập |
| AC-108-03 | 02, 03 | Mở phim thứ hai của bộ ba phim, vào tab, bấm chính phim đó | Thấy tên bộ, 3 phim đúng thứ tự; phim thứ hai ghi "Đang mở"; bấm vào thì trang không đổi |
| AC-108-04 | 04 | Xem dở phim 1, mở tab từ phim 2; bộ có phim 4 chưa phát hành | Phim 1 có thanh phần đã xem; phim 4 ghi ngày phát hành |
| AC-108-05 | 05 | Đang phát phim 2 ở phút 8, mở phim 1 từ tab, rồi quay lại | Phim 2 dừng lúc mở phim 1; quay lại thì ở tab Bộ sưu tập và phát tiếp từ phút 8 |
| AC-108-06 | 06 | Mở một phim thuộc hai bộ | Thấy hai phần, mỗi phần có tên bộ và thứ tự riêng |

## F-109 Tìm theo diễn viên, đạo diễn

Người xem chạm vào tên diễn viên hoặc đạo diễn để tìm các phim khác của người đó.

### Luồng chính

Bắt đầu khi người xem chạm một tên trong phần thông tin của trang phim.

1. App mở trang kết quả tìm kiếm (F-025), ô tìm đã có sẵn tên đó.
2. Người xem mở một kết quả, hoặc bấm quay lại.
3. Quay lại thì về đúng chỗ trên trang phim.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Trang phim, dòng đạo diễn và diễn viên"] --> B{"Có tên?"}
  B -->|"Không"| X["Ẩn dòng đó"]
  B -->|"Có"| C["Mỗi tên là một nút"] -->|"Chạm một tên"| D["Phim đang phát dừng, mở trang kết quả (F-025)"]
  D --> K{"Kết quả?"}
  K -->|"Mất mạng"| E1["ER-109-01"] -->|"Thử lại"| K
  K -->|"Hệ thống lỗi"| E2["ER-109-02"] -->|"Thử lại"| K
  K -->|"Không có phim nào"| R["Báo và gợi ý phim khác, theo F-025"]
  K -->|"Có"| L["Các nội dung có người đó"]
  L -->|"Mở một phim"| P["Trang phim đó, quyền xem theo F-072"] -->|"Quay lại"| L
  L -->|"Quay lại"| Z["Đúng chỗ cũ trên trang phim, phát tiếp"]
  R -->|"Quay lại"| Z
  E1 -->|"Quay lại"| Z
  E2 -->|"Quay lại"| Z
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-109-01 | Mỗi tên là một nút riêng, nhìn khác chữ thường không chỉ nhờ màu, chạm không nhầm sang tên bên cạnh (NFR-14). VoiceOver đọc tên rồi tới vai trò là diễn viên hay đạo diễn. |
| FR-109-02 | Trang phim hiện tối đa 5 diễn viên; nhiều hơn thì bấm Xem thêm để thấy đủ trong bảng mô tả đầy đủ (F-038). Tên ở cả hai chỗ đều chạm được. |
| FR-109-03 | Chạm tên thì trang kết quả mở với đúng tên đó trong ô tìm và kết quả hiện luôn, không phải bấm tìm. Kết quả là nội dung có người đó đóng hoặc đạo diễn. Lịch sử tìm và cách chia nhóm theo F-025. |
| FR-109-04 | Phim đang phát thì dừng khi mở trang kết quả. Quay lại thì về đúng vị trí cuộn, phát tiếp từ đúng giây đó; chạm tên trong bảng mô tả thì bảng vẫn đang mở. |
| FR-109-05 | Khách dùng được. Hồ sơ trẻ em chỉ thấy kết quả phù hợp (F-016). |

### Thông báo trong app

Không có thông báo riêng. Câu báo không có kết quả theo F-025.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-109-01 | Mất mạng | Không có kết nối mạng. | Thử lại, quay lại trang phim |
| ER-109-02 | Hệ thống lỗi khi tìm | Theo F-025 | Thử lại, quay lại trang phim |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Phần thông tin trong trang phim | Một đạo diễn, nhiều diễn viên, trên 5 diễn viên, không có tên nào |
| Trang kết quả mở từ một tên | Theo F-025, ô tìm có sẵn tên |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-109-01 | 01 | Chạm lần lượt hai tên nằm cạnh nhau; bật VoiceOver và chạm một tên | Mỗi lần mở đúng người vừa chạm; VoiceOver đọc tên và vai trò |
| AC-109-02 | 02 | Mở phim có 12 diễn viên, bấm Xem thêm, chạm tên thứ 10 | Trang chỉ có 5 tên; bảng có đủ 12; mở đúng kết quả của người thứ 10 |
| AC-109-03 | 03 | Chạm một diễn viên có ba phim trên MyTV | Ô tìm có sẵn tên; ba phim hiện ngay, không phải bấm gì thêm |
| AC-109-04 | 03 | Chạm một đạo diễn không có phim nào khác | Vẫn có phim đang mở trong kết quả, không báo lỗi |
| AC-109-05 | 04 | Đang phát ở phút 8, đã cuộn xuống, mở bảng mô tả, chạm một tên rồi quay lại | Bảng mô tả vẫn mở; phim phát tiếp từ phút 8; đóng bảng thì đúng chỗ cuộn cũ |
| AC-109-06 | 05 | Chạm cùng một tên khi là khách, rồi bằng hồ sơ trẻ em | Khách thấy kết quả, không bị mời đăng nhập; hồ sơ trẻ em chỉ thấy phim cho trẻ em |
| AC-109-07 | 03 | Tắt mạng, chạm một tên, bấm quay lại; bật mạng và chạm lại | Thấy câu báo mất mạng; về đúng trang phim; lần sau có kết quả |
