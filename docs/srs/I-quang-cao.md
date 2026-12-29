# SRS nhóm I: Quảng cáo

Nhóm này giữ mọi luật về quảng cáo: ai thấy, hiện ở đâu, tắt thế nào, báo cáo ra sao. Tính năng khác chỉ dẫn về đây. Quyền xem theo F-072, điều khiển trình phát theo F-044. Trạng thái đang tải, lỗi và mất mạng theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-073 Quảng cáo

Người xem gặp quảng cáo đúng chỗ, tắt được bằng một lần chạm và luôn xem được nội dung. Ai có gói không quảng cáo thì không thấy.

**Ai thấy quảng cáo**

| Người xem hoặc nội dung | Quảng cáo video | Banner |
|---|---|---|
| Khách | Có | Có |
| Đã đăng nhập, chưa có gói | Có, kể cả khi xem thử (F-103) | Có |
| Đang dùng gói có quảng cáo | Có | Có |
| Đang dùng gói không quảng cáo | Không | Không |
| Hồ sơ trẻ em, dù tài khoản có gói nào | Không | Không |
| Nội dung đã tải xuống (F-043), ai xem cũng vậy | Không | Không |
| Shorts (F-059, F-060) và trailer (F-040), ai xem cũng vậy | Không | Không |

Quảng cáo do đài phát sẵn trong tín hiệu kênh là một phần của chương trình. Ai xem kênh cũng thấy, app không gắn nhãn và không có nút Bỏ qua cho phần này.

### Luồng chính

**Quảng cáo video**, bắt đầu khi người xem bấm phát, hoặc nội dung chạy tới điểm ngắt.

1. App kiểm gói và hồ sơ đang xem. Không được có quảng cáo thì phát nội dung luôn.
2. App gọi quảng cáo và phát trong trình phát, có nhãn "Quảng cáo", số giây còn lại và thứ tự.
3. Chậm nhất sau 5 giây, nút Bỏ qua hiện ra. Người xem bấm Bỏ qua hoặc xem hết.
4. Nội dung phát từ đúng giây đang xem.

**Banner**, bắt đầu khi người xem mở trang chủ, trang truyền hình hoặc trang phim.

1. App kiểm gói và hồ sơ như trên, rồi giữ sẵn chỗ cho banner giữa các dải.
2. Banner hiện vào đúng chỗ đó. Người xem cuộn qua, hoặc bấm để mở trang của người quảng cáo.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm phát, hoặc tới điểm ngắt"] --> T{"Nội dung đã tải, Shorts (F-059, F-060), trailer?"}
  T -->|"Phải"| P["Nội dung phát từ đúng giây đang xem"]
  T -->|"Không phải"| Q{"Gói và hồ sơ?"}
  Q -->|"Gói không quảng cáo, hồ sơ trẻ em, không kiểm được: ER-073-04"| P
  Q -->|"Khách, chưa có gói, gói có quảng cáo"| D{"Lúc này được có quảng cáo?"}
  D -->|"Đầu nội dung mà vừa có quảng cáo trong 5 phút; giữa nội dung dưới 10 phút; đang thu nhỏ"| P
  D -->|"Đang xem trực tiếp, ngoài điểm ngắt của kênh"| P
  D -->|"Được; lần đầu thì iOS hỏi quyền theo dõi, trả lời sao cũng đi tiếp"| G{"Có hình trong 3 giây?"}
  G -->|"Không: ER-073-01"| P
  G -->|"Có"| R["Quảng cáo chạy: nhãn, số giây, thứ tự"]
  R -->|"Bấm Bỏ qua, hiện sau tối đa 5 giây"| P
  R -->|"Hết quảng cáo, thu nhỏ, chương trình trực tiếp trở lại, vừa có gói không quảng cáo"| P
  R -->|"Đứng hình quá 3 giây: ER-073-02"| P
  R -->|"Mất mạng: ER-073-03"| N["Chờ, hoặc mở Tải xuống (NFR-10)"] -->|"Có mạng lại"| P
  R -->|"Chạm nhãn Quảng cáo"| I["Thông tin và báo cáo (F-110)"]
  R -->|"Tìm hiểu thêm"| W["Trang của người quảng cáo"]
  W -->|"Đóng, hoặc không mở được: ER-073-06"| R
  B["Mở trang chủ, trang truyền hình, trang phim"] --> BQ{"Gói và hồ sơ?"}
  BQ -->|"Gói không quảng cáo, hồ sơ trẻ em, không kiểm được: ER-073-04"| BK["Trang không có banner"]
  BQ -->|"Khách, chưa có gói, gói có quảng cáo"| BT{"Banner tải được?"}
  BT -->|"Không: ER-073-05"| BX["Chỗ banner để trống, các dải đứng yên"]
  BT -->|"Được"| BH["Banner hiện ở chỗ giữ sẵn"]
  BH -->|"Chạm nhãn Quảng cáo"| I
  BH -->|"Bấm Đóng, khi banner che nội dung"| BD["Banner tắt ngay"]
  BH -->|"Bấm vào banner"| BW["Trang của người quảng cáo; đóng, hay không mở được ER-073-06, thì về đúng chỗ cũ"]
```

### Yêu cầu

**Ai thấy quảng cáo**

| Mã | Yêu cầu |
|---|---|
| FR-073-01 | Quảng cáo hiện đúng theo bảng Ai thấy quảng cáo. App kiểm gói và hồ sơ trước mỗi lần gọi quảng cáo; gói nào có quảng cáo thì lấy từ hệ thống. Có nhiều gói thì chỉ cần một gói không quảng cáo là không thấy. Không kiểm được thì không gọi quảng cáo. |
| FR-073-02 | Mua hoặc khôi phục xong gói không quảng cáo (F-067) thì hết quảng cáo ngay, không phải mở lại app: quảng cáo đang chạy tắt, banner biến mất. Gói hết hạn thì quảng cáo chỉ trở lại từ nội dung mở sau đó. |
| FR-073-03 | App hỏi quyền theo dõi của iOS (NFR-24) một lần, ngay trước quảng cáo video đầu tiên, không hỏi lúc vừa mở app. Từ chối thì vẫn có quảng cáo, chỉ không chọn theo sở thích. Người không thấy quảng cáo thì không bị hỏi. |

**Quảng cáo video**

| Mã | Yêu cầu |
|---|---|
| FR-073-04 | Quảng cáo video chỉ có ở hai chỗ: trước nội dung và ở điểm ngắt do hệ thống đánh dấu. Mỗi lượt tối đa 2 quảng cáo. Nội dung dưới 10 phút không có quảng cáo giữa. Xem lại chương trình đã phát (F-033) tính như phim. Shorts (F-059, F-060) và trailer (F-040) không có quảng cáo. |
| FR-073-05 | Vừa có quảng cáo video trong 5 phút trở lại, kể cả đã bỏ qua, thì mở nội dung khác không có quảng cáo đầu. Tua qua nhiều điểm ngắt thì chỉ có một lượt quảng cáo; điểm ngắt đã qua thì không chạy lại trong lần xem đó. |
| FR-073-06 | Kênh, trận đấu và chương trình đang trực tiếp (F-031, F-056) chỉ có quảng cáo ở hai lúc: trước khi vào xem, và trong điểm ngắt của chính kênh. Ngoài hai lúc đó thì không chèn, kể cả giờ nghỉ giữa hiệp, khi dừng rồi phát tiếp, khi đang tua lại (F-034) hay bấm Về trực tiếp. Chương trình trở lại thì quảng cáo tự tắt, dù chưa hết. |
| FR-073-07 | Suốt thời gian quảng cáo có nhãn "Quảng cáo", số giây còn lại của quảng cáo đang chạy, và thứ tự khi lượt có 2 quảng cáo. Không tua được; vẫn dừng, thoát và mở toàn màn hình được. Âm lượng không to hơn nội dung. |
| FR-073-08 | Nút Bỏ qua hiện chậm nhất 5 giây sau khi lượt quảng cáo có hình; trước đó có đếm ngược. Một lần chạm là tắt cả lượt và vào nội dung, kể cả khi còn quảng cáo thứ hai. |
| FR-073-09 | Xem hết hoặc bỏ qua thì nội dung phát từ đúng giây trước khi có quảng cáo, hoặc đúng điểm vừa tua tới. Đang xem trực tiếp thì về hình trực tiếp. Thời gian quảng cáo không tính vào vị trí đang xem và thời gian xem thử (F-103). |
| FR-073-10 | Cửa sổ nhỏ (F-102) không bao giờ có quảng cáo: thu nhỏ khi quảng cáo đang chạy thì bỏ cả lượt, nội dung phát từ đúng giây đang xem; đang thu nhỏ mà tới điểm ngắt thì nội dung chạy tiếp. Rời app mà không thu nhỏ thì quảng cáo dừng, quay lại thì chạy tiếp từ giây đó. Đang khoá màn hình thì theo F-047. |

**Banner**

| Mã | Yêu cầu |
|---|---|
| FR-073-11 | Banner chỉ có ở trang chủ, trang truyền hình (F-030) và trang phim (F-038), có nhãn "Quảng cáo". Banner nằm ở một chỗ cố định giữa các dải, hoặc ghim ở đáy trang, ngay trên thanh điều hướng đáy, tuỳ hệ thống. Không có banner trên hình của trình phát, ở màn đăng nhập, mua gói, cài đặt và mọi màn khác. |
| FR-073-12 | Chỗ của banner giữa các dải được giữ sẵn đúng cỡ từ lúc trang mở, nên banner hiện chậm hay không hiện thì nội dung cũng không nhảy. Banner ghim ở đáy, và mọi banner che nội dung, thì nút Đóng hiện cùng lúc với banner, không chờ; một lần chạm là tắt và không hiện lại cho tới lần mở app sau. |

**Khi hỏng và khi bấm vào quảng cáo**

| Mã | Yêu cầu |
|---|---|
| FR-073-13 | Quảng cáo không bao giờ chặn nội dung. Quá 3 giây từ lúc bấm phát hoặc tới điểm ngắt mà quảng cáo chưa có hình (không tính lúc hỏi quyền theo dõi), hoặc đang chạy mà đứng hình quá 3 giây, thì app bỏ cả lượt và phát nội dung. App chuẩn bị sẵn nội dung trong lúc quảng cáo để phát được ngay. |
| FR-073-14 | Bấm Tìm hiểu thêm trên quảng cáo video, hoặc bấm vào banner, thì trang của người quảng cáo mở ngay trong app, nội dung và quảng cáo dừng. Đóng trang thì về đúng chỗ cũ, quảng cáo chạy tiếp từ giây đang dở rồi vào nội dung. Chạm chỗ khác trên hình thì không mở trang. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-073-01 | Quảng cáo video đang chạy, lượt có 2 quảng cáo | Dải báo trên hình | Quảng cáo 1 trên 2. Còn 12 giây. | Tìm hiểu thêm; Bỏ qua khi đã tới lúc |
| TB-073-02 | Quảng cáo video đang chạy, lượt có 1 quảng cáo | Dải báo trên hình | Quảng cáo. Còn 12 giây. | Tìm hiểu thêm; Bỏ qua khi đã tới lúc |
| TB-073-03 | Chưa tới lúc bỏ qua được | Dải báo trên hình, ở chỗ nút Bỏ qua | Bỏ qua sau 5 giây. | Không có |
| TB-073-04 | Trên banner | Dải báo trên banner | Quảng cáo | Đóng, chỉ khi banner che nội dung |
| TB-073-05 | Trước quảng cáo video đầu tiên | Thông báo iOS, hỏi quyền theo dõi | MyTV dùng quyền này để chọn quảng cáo hợp với bạn hơn. Bạn vẫn dùng app bình thường nếu từ chối. | Yêu cầu ứng dụng không theo dõi, Cho phép |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-073-01 | Quảng cáo không tải được, hoặc quá 3 giây chưa có hình | Không báo gì, nội dung phát luôn | Xem bình thường |
| ER-073-02 | Quảng cáo đang chạy thì đứng hình quá 3 giây | Không báo gì, nội dung phát luôn | Xem tiếp từ đúng giây đang xem |
| ER-073-03 | Mất mạng khi đang có quảng cáo | Mất kết nối mạng. | Chờ app tự nối lại, mở Tải xuống (NFR-10). Có mạng lại thì hiện "Đã có mạng lại." và vào thẳng nội dung, không xem lại quảng cáo |
| ER-073-04 | Không kiểm được gói hoặc hồ sơ | Không báo gì, không có quảng cáo | Xem bình thường |
| ER-073-05 | Banner không tải được, hoặc không có quảng cáo để hiện | Chỗ banner để trống, không có khung lỗi | Dùng trang bình thường |
| ER-073-06 | Không mở được trang của người quảng cáo | Chưa mở được trang này. | Đóng để quay lại; quảng cáo video chạy tiếp, vẫn có Bỏ qua |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Trình phát trên trang (dọc) | Đang chờ quảng cáo, quảng cáo đang đếm ngược tới Bỏ qua, đã có nút Bỏ qua, quảng cáo 1 trên 2, quảng cáo đang dừng, mất mạng |
| Trình phát toàn màn hình (ngang) | Như trên |
| Cửa sổ nhỏ | Nội dung đang phát, không có quảng cáo |
| Trang chủ, trang truyền hình, trang phim | Chỗ banner đang chờ, có banner, chỗ banner để trống, banner ghim ở đáy có nút Đóng, không có banner |
| Trang của người quảng cáo, mở trong app | Đang tải, đã mở, không mở được |

Trên iPad, banner rộng theo cột nội dung, giữ đúng tỷ lệ ảnh. Xoay máy hoặc chia đôi màn hình thì banner đổi cỡ theo, nút Bỏ qua và nút Đóng luôn nằm trọn trong màn hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-073-01 | 01 | Lần lượt là khách, tài khoản chưa có gói, tài khoản đang dùng gói có quảng cáo: mở trang chủ rồi phát một nội dung được xem hoặc xem thử | Cả ba lần đều thấy banner và quảng cáo video |
| AC-073-02 | 01 | Dùng tài khoản có gói không quảng cáo: mở trang chủ, trang truyền hình, trang phim, phát hai phim và một kênh | Không thấy banner, không thấy chỗ trống của banner, không có quảng cáo video; iOS không hỏi quyền theo dõi; app không gửi yêu cầu nào tới máy chủ quảng cáo |
| AC-073-03 | 01 | Tài khoản đang thấy quảng cáo, đổi sang hồ sơ trẻ em rồi phát hai nội dung | Không có quảng cáo ở bất kỳ đâu |
| AC-073-04 | 01 | Tài khoản đang thấy quảng cáo, phát một phim đã tải xuống, cả khi có mạng và khi tắt mạng | Phim phát ngay, không có quảng cáo đầu hay giữa |
| AC-073-05 | 01 | Cho hệ thống trả lỗi khi app kiểm gói, rồi phát phim | Phim phát, không có quảng cáo |
| AC-073-06 | 02 | Đang xem một phim có quảng cáo, mua gói không quảng cáo, quay lại phim rồi về trang chủ; không tắt app | Phim chạy qua các điểm ngắt mà không có quảng cáo; trang chủ không còn banner |
| AC-073-07 | 02 | Cho gói không quảng cáo hết hạn khi đang xem phim, xem hết phim rồi mở phim khác | Phim đang xem không bị chen quảng cáo; phim mở sau có quảng cáo |
| AC-073-08 | 03 | Cài app mới, xem trang chủ, rồi phát một phim có quảng cáo; chọn không cho theo dõi; phát phim khác sau 5 phút | Hộp hỏi của iOS chỉ hiện khi bấm phát, và chỉ một lần; phim vẫn phát, quảng cáo vẫn có |
| AC-073-09 | 04 | Phát một nội dung 9 phút, rồi một phim 45 phút, đều có điểm ngắt | Nội dung 9 phút không bị ngắt giữa chừng; phim 45 phút có quảng cáo đúng điểm ngắt, mỗi lượt không quá 2 |
| AC-073-10 | 04 | Lướt 10 video Shorts, xem liền ba tập của một phim ngắn nhiều tập, mở một trailer | Không có quảng cáo |
| AC-073-11 | 05 | Phát phim A có quảng cáo, 1 phút sau mở phim B, hơn 5 phút sau quảng cáo gần nhất thì mở phim C | Phim B vào ngay; phim C có quảng cáo đầu |
| AC-073-12 | 05, 09 | Đang ở phút 5, tua tới phút 40, qua ba điểm ngắt; sau đó tua lùi về phút 5 và xem qua điểm ngắt đầu tiên | Chỉ có một lượt quảng cáo, rồi phim phát từ phút 40; xem lại qua điểm ngắt cũ thì không có thêm |
| AC-073-13 | 06 | Vào một trận đang diễn ra, xem trọn một hiệp và giờ nghỉ; dừng rồi phát tiếp, tua lại, bấm Về trực tiếp | Quảng cáo chỉ có trước khi vào xem và trong điểm ngắt của kênh |
| AC-073-14 | 06 | Cho kênh có điểm ngắt 30 giây, quảng cáo dài 45 giây | Đúng lúc chương trình trở lại thì quảng cáo tắt, thấy hình trực tiếp |
| AC-073-15 | 07 | Phát một lượt có 2 quảng cáo, thử kéo và chạm hai lần để tua; bấm dừng rồi phát | Thấy nhãn, số giây giảm dần, "1 trên 2" rồi "2 trên 2"; không tua được; dừng và phát được |
| AC-073-16 | 07 | Đo độ to trung bình của quảng cáo và của 1 phút nội dung ngay trước đó, cùng mức âm lượng máy | Quảng cáo không to hơn nội dung |
| AC-073-17 | 08 | Bấm giờ từ lúc quảng cáo có hình, cầm dọc rồi cầm ngang | Nút Bỏ qua hiện trong 5 giây; chạm một lần thì vào nội dung, không gặp quảng cáo thứ hai |
| AC-073-18 | 08 | Chạm Bỏ qua hai lần thật nhanh | Nội dung phát; lần chạm thứ hai không làm nội dung dừng hay tua |
| AC-073-19 | 09 | Ghi lại giây đang xem khi quảng cáo giữa phim bắt đầu; lần đầu xem hết, lần sau bấm Bỏ qua | Cả hai lần phim chạy tiếp từ đúng giây đó |
| AC-073-20 | 09 | Tắt hẳn app khi đang có quảng cáo giữa phim, mở lại phim đó ngay | Phim phát từ đúng giây trước khi có quảng cáo |
| AC-073-21 | 09 | Đang xem thử, ghi số phút còn lại trước và sau một lượt quảng cáo | Số phút xem thử không giảm |
| AC-073-22 | 10 | Thu nhỏ phim trước điểm ngắt và để phim chạy qua điểm ngắt | Cửa sổ nhỏ không có quảng cáo, phim không bị ngắt |
| AC-073-23 | 10 | Khoá màn hình trong trình phát trước điểm ngắt | Khi quảng cáo chạy thì chạm Bỏ qua được ngay, không phải mở khoá |
| AC-073-24 | 11 | Mở trang chủ, trang truyền hình, trang phim; rồi màn đăng nhập, mua gói, cài đặt; phát rồi dừng một phim | Ba trang đầu có banner kèm nhãn; các màn còn lại và hình trong trình phát không có |
| AC-073-25 | 12 | Làm chậm mạng, mở trang chủ và nhìn các dải quanh chỗ banner; làm lại khi chặn máy chủ quảng cáo | Các dải không dời chỗ trước và sau khi banner hiện; khi bị chặn thì chỗ đó để trống, không có khung lỗi |
| AC-073-26 | 12 | Mở trang có banner ghim ở đáy | Nút Đóng có ngay cùng banner; chạm một lần là tắt; chuyển trang rồi quay lại không thấy banner đó |
| AC-073-27 | 08, 12 | Trên iPad, chia đôi màn hình rồi xoay máy khi đang có quảng cáo video, rồi khi đang có banner ghim ở đáy | Nhãn, nút Bỏ qua và nút Đóng luôn thấy trọn và chạm được |
| AC-073-28 | 13 | Chặn máy chủ quảng cáo, rồi làm nó trả lời chậm 10 giây; mỗi lần phát một phim | Phim phát sau tối đa 3 giây chờ, không có thông báo lỗi |
| AC-073-29 | 13 | Chặn máy chủ quảng cáo khi quảng cáo giữa phim đang chạy | Hình đứng không quá 3 giây rồi phim phát từ đúng giây đang xem |
| AC-073-30 | 13 | Tắt mạng khi đang có quảng cáo, 20 giây sau bật lại; làm khi đã đăng nhập, rồi khi là khách | Thấy "Mất kết nối mạng.", rồi "Đã có mạng lại." và vào thẳng nội dung; chỉ người đã đăng nhập có lối mở Tải xuống |
| AC-073-31 | 14 | Bấm Tìm hiểu thêm ở quảng cáo giữa phim, đóng trang; sau đó chạm vào chỗ trống trên hình | Trang mở trong app, phim và quảng cáo dừng; đóng thì quảng cáo chạy tiếp, rồi phim phát từ đúng giây; chạm chỗ trống không mở trang |
| AC-073-32 | 14 | Cuộn trang chủ tới banner, bấm vào banner rồi đóng trang; làm lại với một đường dẫn hỏng | Cả hai lần về đúng vị trí cuộn cũ; đường dẫn hỏng thì thấy câu báo |
| AC-073-33 | 10 | Thu nhỏ khi quảng cáo giữa phim đang chạy, một lần trước và một lần sau khi có nút Bỏ qua; sau đó mở lại app | Cửa sổ nhỏ phát phim ngay từ đúng giây trước khi có quảng cáo; mở lại app không thấy quảng cáo đó |
| AC-073-34 | 10 | Tắt tự thu nhỏ trong Cài đặt, rời app khi quảng cáo còn 12 giây, 1 phút sau quay lại | Quảng cáo chạy tiếp từ giây 12, rồi vào phim |

## F-110 Thông tin và báo cáo quảng cáo

Người xem biết ai đứng sau một quảng cáo, và báo cáo được khi quảng cáo đó vi phạm.

### Luồng chính

Bắt đầu khi người xem chạm nhãn "Quảng cáo" trên quảng cáo video hoặc banner (F-073).

1. App dừng quảng cáo video và mở bảng có hai mục: Đơn vị quảng cáo, Báo cáo quảng cáo.
2. Chọn Đơn vị quảng cáo thì thấy tên đơn vị và quốc gia.
3. Chọn Báo cáo quảng cáo thì chọn một hoặc nhiều lý do, rồi bấm Gửi báo cáo.
4. App cảm ơn, tắt quảng cáo đó và không cho hiện lại.
5. MyTV xử lý xong thì người báo cáo nhận kết quả trong mục Thông báo (F-029).

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Chạm nhãn Quảng cáo trên video hoặc banner"] --> B["Bảng hai mục; quảng cáo video dừng, số giây đứng yên"]
  B -->|"Đóng"| Z["Quảng cáo video chạy tiếp từ giây đó; banner còn nguyên"]
  B -->|"Đơn vị quảng cáo"| D{"Có thông tin?"}
  D -->|"Có"| D1["Tên đơn vị, quốc gia"] -->|"Đóng"| Z
  D -->|"Không: ER-110-01"| B
  B -->|"Báo cáo quảng cáo"| R["Chọn một hoặc nhiều lý do"]
  R -->|"Đóng khi chưa gửi"| Z
  R -->|"Có chọn Lý do khác"| O["Nhập mô tả"] --> G["Bấm Gửi báo cáo"]
  R -->|"Chỉ chọn lý do có sẵn"| G
  G --> K{"Gửi được không?"}
  K -->|"Mất mạng: ER-110-02"| R
  K -->|"Hệ thống lỗi: ER-110-03"| R
  K -->|"Đã báo cáo từ trước: ER-110-04"| T
  K -->|"Được"| C["Cảm ơn"] --> T["Quảng cáo tắt: vào nội dung, hoặc chỗ banner để trống"]
  T --> U{"Ai báo cáo?"}
  U -->|"Đã đăng nhập"| U1["Không hiện lại với tài khoản, trên mọi máy"] --> V["Kết quả ở Thông báo (F-029) của tài khoản"]
  U -->|"Khách"| U2["Không hiện lại trên máy này"] --> V2["Kết quả ở Thông báo (F-029) trên máy này"]
```

### Yêu cầu

**Bảng thông tin**

| Mã | Yêu cầu |
|---|---|
| FR-110-01 | Mọi quảng cáo video và banner đều có nhãn "Quảng cáo" chạm được. Chạm vào thì mở bảng có hai mục: Đơn vị quảng cáo, Báo cáo quảng cáo. |
| FR-110-02 | Mục Đơn vị quảng cáo ghi tên đơn vị quảng cáo hoặc đơn vị được uỷ quyền, và quốc gia của đơn vị đó. |
| FR-110-03 | Bảng đang mở thì quảng cáo video dừng, số giây còn lại và đếm ngược tới Bỏ qua đứng yên. Đóng bảng thì chạy tiếp từ giây đó. Đang trực tiếp mà chương trình trở lại thì hình về chương trình, bảng vẫn mở để gửi xong. |

**Gửi báo cáo**

| Mã | Yêu cầu |
|---|---|
| FR-110-04 | Có năm lý do, chọn được nhiều: Nội dung phản cảm; Sai sự thật hoặc lừa đảo; Không phù hợp với trẻ em; Quảng cáo hàng cấm; Lý do khác. Chọn Lý do khác thì hiện ô nhập, bắt buộc, tối đa 500 ký tự; đủ 500 thì ô không nhận thêm. |
| FR-110-05 | Nút Gửi báo cáo chỉ bật khi đã chọn ít nhất một lý do và đã nhập ô Lý do khác nếu có chọn; chỉ có dấu cách thì chưa tính là đã nhập. Trong lúc gửi, nút hiện đang tải và bấm thêm không gửi lần hai. |
| FR-110-06 | Khách báo cáo được như người đã đăng nhập, không bị mời đăng nhập. |
| FR-110-07 | Rời app khi bảng đang mở thì app không thu nhỏ; quay lại thì bảng, lựa chọn và chữ đã nhập còn nguyên. Tự đóng bảng thì không gửi gì, lần sau mở lại là bảng trống. |

**Sau khi gửi**

| Mã | Yêu cầu |
|---|---|
| FR-110-08 | Gửi xong thì quảng cáo đó tắt ngay. Quảng cáo video thì hết cả lượt, nội dung phát từ đúng giây đang xem. Banner thì mất đi, chỗ đó để trống, các dải không nhảy. |
| FR-110-09 | Quảng cáo đã báo cáo không hiện lại với tài khoản đó, trên mọi máy và mọi hồ sơ, bất kể kết quả xử lý. Khách báo cáo thì không hiện lại trên máy đó, kể cả sau khi đăng nhập. |
| FR-110-10 | Có kết quả thì người báo cáo nhận một thông báo trong mục Thông báo (F-029), ghi ngày báo cáo và kết quả; đã cho phép thông báo thì nhận cả thông báo iOS. Khách thấy kết quả trên chính máy đã báo cáo. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-110-01 | Chạm nhãn Quảng cáo | Hộp hỏi | Đây là quảng cáo. Bạn có thể xem đơn vị quảng cáo hoặc báo cáo nếu thấy không phù hợp. | Đơn vị quảng cáo, Báo cáo quảng cáo, Đóng |
| TB-110-02 | Mở Đơn vị quảng cáo | Hộp báo | Đơn vị quảng cáo: [tên đơn vị]. Quốc gia: [tên quốc gia]. | Đóng |
| TB-110-03 | Mở Báo cáo quảng cáo | Hộp hỏi | Quảng cáo này có vấn đề gì? Chọn một hoặc nhiều lý do. | Gửi báo cáo, Đóng |
| TB-110-04 | Chọn Lý do khác mà ô nhập còn trống | Chữ dưới ô | Mô tả ngắn vấn đề bạn thấy, tối đa 500 ký tự. | Không có |
| TB-110-05 | Gửi báo cáo xong | Thông báo ngắn, tự ẩn sau 5 giây | Cảm ơn bạn đã báo cáo. Quảng cáo này sẽ không hiện lại. Kết quả sẽ có trong mục Thông báo. | Không có |
| TB-110-06 | Có kết quả, quảng cáo vi phạm | Thông báo iOS, và một dòng trong mục Thông báo (F-029) | Quảng cáo bạn báo cáo ngày 30/12 đã bị gỡ khỏi MyTV. Cảm ơn bạn. | Bấm vào thì mở chi tiết trong mục Thông báo |
| TB-110-07 | Có kết quả, quảng cáo không vi phạm | Thông báo iOS, và một dòng trong mục Thông báo (F-029) | MyTV đã kiểm tra quảng cáo bạn báo cáo ngày 30/12 và không thấy vi phạm. Quảng cáo này vẫn không hiện lại với bạn. | Bấm vào thì mở chi tiết trong mục Thông báo |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-110-01 | Không tải được hoặc không có thông tin đơn vị quảng cáo | Chưa có thông tin về đơn vị quảng cáo này. | Thử lại, báo cáo quảng cáo, đóng bảng |
| ER-110-02 | Mất mạng khi gửi | Không có kết nối mạng. Báo cáo chưa được gửi. | Thử lại; lý do đã chọn và chữ đã nhập còn nguyên |
| ER-110-03 | Hệ thống lỗi, hoặc quá 15 giây không trả lời | MyTV chưa nhận được báo cáo. | Thử lại, hoặc đóng bảng để quảng cáo chạy tiếp |
| ER-110-04 | Quảng cáo này đã được tài khoản báo cáo từ máy khác hoặc hồ sơ khác | Bạn đã báo cáo quảng cáo này. | Không phải làm gì; quảng cáo tắt ngay |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Bảng Quảng cáo | Mở từ quảng cáo video khi cầm dọc, khi toàn màn hình ngang, mở từ banner |
| Đơn vị quảng cáo | Đang tải, có thông tin, chưa có thông tin |
| Báo cáo quảng cáo | Chưa chọn, đã chọn nhiều lý do, đang nhập Lý do khác có bàn phím (dọc và ngang), đang gửi, lỗi mạng, lỗi hệ thống |
| Sau khi gửi | Câu cảm ơn trên trình phát, câu cảm ơn trên trang có chỗ banner để trống |

Trên iPad, bảng hiện trong một khung ở giữa. Dùng bàn phím rời thì Tab chuyển lý do, phím cách để chọn, Return để gửi.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-110-01 | 01 | Chạm nhãn trên quảng cáo video khi cầm dọc, khi toàn màn hình, và trên banner ở trang chủ | Lần nào cũng mở cùng một bảng, có đúng hai mục và nút Đóng |
| AC-110-02 | 02 | Mở Đơn vị quảng cáo; làm lại với quảng cáo chưa khai báo đơn vị | Thấy tên đơn vị và quốc gia; quảng cáo chưa khai báo thì thấy câu báo, vẫn báo cáo được |
| AC-110-03 | 03 | Chạm nhãn khi quảng cáo còn 12 giây và chưa có nút Bỏ qua, để bảng mở 30 giây rồi đóng | Quảng cáo chạy tiếp từ giây 12, đếm ngược tới Bỏ qua chạy tiếp từ chỗ dừng |
| AC-110-04 | 03 | Mở bảng khi quảng cáo chạy trong điểm ngắt của kênh trực tiếp, chờ chương trình trở lại rồi gửi | Phía sau bảng là hình trực tiếp; báo cáo vẫn gửi được |
| AC-110-05 | 04 | Chọn cả năm lý do, nhập mô tả, gửi | Gửi được; hệ thống nhận đủ năm lý do và phần mô tả |
| AC-110-06 | 04, 05 | Mở bảng báo cáo, chỉ chọn Lý do khác, rồi nhập mô tả | Nút Gửi báo cáo tắt cho tới khi có chữ trong ô |
| AC-110-07 | 05 | Bấm Gửi báo cáo hai lần thật nhanh | Hệ thống chỉ nhận một báo cáo |
| AC-110-08 | 05, 07 | Tắt mạng rồi gửi; bật mạng, bấm Thử lại | Thấy câu báo chưa gửi được, lựa chọn còn nguyên; sau đó gửi được |
| AC-110-09 | 06 | Là khách, báo cáo một quảng cáo | Gửi được, không thấy lời mời đăng nhập |
| AC-110-10 | 07 | Đang nhập mô tả thì sang app khác 1 phút rồi quay lại; sau đó đóng bảng và mở lại | Không có cửa sổ nhỏ; quay lại thì chữ còn nguyên; đóng rồi mở lại thì bảng trống |
| AC-110-11 | 08 | Báo cáo quảng cáo thứ nhất trong lượt có 2 quảng cáo giữa phim | Thấy câu cảm ơn; phim phát ngay từ đúng giây đang xem, không có quảng cáo thứ hai |
| AC-110-12 | 08 | Báo cáo một banner ở trang chủ | Banner mất, các dải không dời chỗ |
| AC-110-13 | 09 | Cho hệ thống chỉ có một quảng cáo; báo cáo nó, rồi mở nội dung trên máy khác cùng tài khoản và bằng hồ sơ khác | Không thấy lại quảng cáo đó; nội dung phát luôn |
| AC-110-14 | 09 | Là khách, báo cáo một quảng cáo, rồi đăng nhập trên cùng máy | Không thấy lại quảng cáo đó |
| AC-110-15 | 10 | Trên hệ thống, xử lý hai báo cáo của một tài khoản: một vi phạm, một không vi phạm | Mục Thông báo có hai dòng, đúng ngày và đúng kết quả từng báo cáo |
| AC-110-16 | 10 | Là khách, báo cáo, tắt app; xử lý báo cáo trên hệ thống; mở lại app | Kết quả có trong mục Thông báo trên máy đó, không cần đăng nhập |
