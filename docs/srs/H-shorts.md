# SRS nhóm H: Shorts

Nhóm này gồm tab Shorts: luồng video ngắn xem dọc, phim ngắn nhiều tập, và lối sang phim gốc. Âm thanh khi có cuộc gọi hoặc rút tai nghe theo F-044, chất lượng hình theo F-098, quảng cáo theo F-073. Hồ sơ trẻ em không có tab Shorts (F-016). Trạng thái đang tải, trống, lỗi và mất mạng theo `00-yeu-cau-chung.md`. Cột Kiểm ghi hai số cuối của mã yêu cầu thuộc chính tính năng đó.

## F-059 Luồng video ngắn

Người xem lướt các video ngắn đầy màn hình theo chuyên mục. Rời đi rồi quay lại thì vẫn đúng video đang xem.

### Luồng chính

Bắt đầu khi người xem bấm tab Shorts (F-018), hoặc bấm một video ngắn trong trang phim (F-040).

1. App phát ngay video đầu của chuyên mục New, hoặc video đang xem dở nếu vừa rời Shorts.
2. Người xem vuốt lên để sang video kế, vuốt xuống để về video trước.
3. Người xem chạm vào hình để dừng, chạm lần nữa để phát tiếp.
4. Người xem đổi chuyên mục ở đầu màn hình nếu muốn.
5. Rời tab thì video dừng. Quay lại thì phát tiếp từ đúng chỗ đó.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Bấm tab Shorts, mở lại app"] --> Q{"Còn chỗ đang xem, rời app không quá 30 phút?"}
  Q -->|"Còn"| V["Đúng video, đúng giây"] --> P
  Q -->|"Không"| T{"Tải chuyên mục?"}
  T -->|"Không tải được"| E1["ER-059-01, Thử lại"] --> T
  T -->|"Chưa có video"| R["TB-059-05, chọn mục khác"] --> T
  T -->|"Được, khách cũng xem"| P["Video tự phát, hết thì lặp lại"]
  P -->|"Gặp video bị khoá theo độ tuổi"| KH["Nút Nhập mã (F-017), vuốt qua được"] --> P
  P -->|"Vuốt lên, vuốt xuống"| K{"Còn video?"}
  K -->|"Còn"| P
  K -->|"Hết"| H["TB-059-04, xem từ đầu hoặc mục khác"] --> T
  P -->|"Đổi chuyên mục"| Q
  P -->|"Chạm vào hình"| D["Dừng, chạm lần nữa thì phát"] --> P
  P -->|"Tắt hoặc bật tiếng"| TI["App nhớ lựa chọn"] --> P
  P -->|"Video hỏng, mạng yếu"| E2["ER-059-02, ER-059-03, Thử lại hoặc vuốt tiếp"] --> P
  P -->|"Mất mạng"| E4["ER-059-04, có mạng thì tự phát tiếp"] --> P
  P -->|"Thích, lưu"| L{"Khách?"}
  L -->|"Không"| P
  L -->|"Có"| M["Mời đăng nhập (F-011)"] --> P
  P -->|"Phim ngắn nhiều tập, phim gốc"| G["F-060, F-061"] --> P
  P -->|"Rời tab, mở trang khác, rời app"| X["Dừng, không thu nhỏ"] --> Q
  U["Mở từ đường dẫn chia sẻ"] --> Y{"Xem được không?"}
  Y -->|"Được, tự phát"| P
  Y -->|"Không còn, không được xem"| E5["ER-059-05, ER-059-06"] --> P
```

### Yêu cầu

**Lướt video**

| Mã | Yêu cầu |
|---|---|
| FR-059-01 | Mở tab Shorts mà chưa có chỗ đang xem thì video đầu của chuyên mục New phát ngay, đầy màn hình dọc. Xoay iPhone sang ngang thì hình vẫn dọc. |
| FR-059-02 | Vuốt lên thì sang video kế, vuốt xuống thì về video trước, mỗi lần vuốt đúng một video. Đang ở video đầu mà vuốt xuống thì app tải danh sách mới. |
| FR-059-03 | Các chuyên mục New, Hot Dramas, Best Scenes, Sports, Shows nằm ở đầu màn hình, danh sách lấy từ hệ thống. Chạm vào tên thì đổi. Mỗi chuyên mục nhớ riêng video đang xem. Shorts mở từ trang phim (F-040), tìm kiếm (F-025), thẻ nội dung (F-022) hoặc đường dẫn (F-101) thì có nút quay lại thay cho hàng chuyên mục, và không làm mất chỗ đang xem trong tab. Vuốt tiếp thì gặp video của New; mở từ trang phim thì chỉ gặp video của phim đó. Mở từ đường dẫn thì video cũng tự phát (FR-101-07). |
| FR-059-04 | App tải sẵn đoạn đầu của video kế. Mạng đủ thì vuốt xong có hình trong 1 giây. Còn 5 video là hết danh sách thì app tải thêm. |
| FR-059-05 | Video ngắn lẻ luôn miễn phí. Danh sách của khách không có video nhãn T16, T18, nên khách lướt mà không gặp lời mời đăng nhập (F-011). Người đã đặt khoá theo độ tuổi gặp video bị khoá thì theo F-017. |

**Phát và tiếng**

| Mã | Yêu cầu |
|---|---|
| FR-059-06 | Video tự phát, hết thì phát lại từ đầu, không tự sang video kế. Phim ngắn nhiều tập theo F-060. |
| FR-059-07 | Chạm vào hình thì dừng, chạm lần nữa thì phát tiếp. Thanh thời gian ở đáy hình kéo được để tua, thả tay mới tua. |
| FR-059-08 | Có nút tắt tiếng. App nhớ lựa chọn cho mọi video sau và cho lần mở app sau. Lần đầu dùng thì tiếng bật. Đang tắt tiếng mà bấm nút tăng âm lượng của máy thì tiếng bật lại. |
| FR-059-09 | Trên hình có tên video, mô tả hai dòng kèm Xem thêm, nhãn độ tuổi (F-053), các nút thích kèm số lượt (F-041), lưu (F-042), chia sẻ (F-101), xem phim gốc (F-061), tìm kiếm (F-025). |
| FR-059-10 | Bấm thích hoặc lưu thì video vẫn phát. Khách bấm thì được mời đăng nhập (F-011). Đăng nhập xong hay bấm Để sau đều về đúng video, đúng giây. |

**Rời đi và quay lại**

| Mã | Yêu cầu |
|---|---|
| FR-059-11 | Đổi tab, mở trang khác, mở bảng chia sẻ, khoá máy hoặc rời app thì video dừng ngay, không thu nhỏ. Quay lại thì đúng chuyên mục, đúng video, đúng giây và phát tiếp; trước đó đang dừng thì vẫn dừng. Rời app lâu thì theo FR-059-12. |
| FR-059-12 | Rời app không quá 30 phút thì tab Shorts vẫn về đúng video đó, kể cả khi app đã bị đóng hẳn. Quá 30 phút, hoặc đã đổi hồ sơ, thì mở danh sách mới từ chuyên mục New, dù app có bị đóng hẳn hay không. Shorts mở từ nơi khác (FR-059-03) thì theo FR-018-09. |

**iPad và trợ năng**

| Mã | Yêu cầu |
|---|---|
| FR-059-13 | Trên iPad, hình nằm giữa màn hình theo tỷ lệ dọc, không kéo giãn, không cắt. Tên và mô tả ở một bên, các nút ở bên kia. Chia đôi màn hình mà bề ngang hẹp như iPhone thì xếp như iPhone. |
| FR-059-14 | Khi bật VoiceOver thì có nút Video trước và Video kế thay cho vuốt. Dùng bàn phím rời thì phím mũi tên lên, xuống đổi video, phím cách để dừng hoặc phát. |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-059-01 | Lần đầu mở tab Shorts trên máy | Dải báo, tự ẩn khi vuốt hoặc sau 5 giây | Vuốt lên để xem video kế. | Không có |
| TB-059-02 | Bấm tắt tiếng | Thông báo ngắn, tự ẩn sau 2 giây | Đã tắt tiếng. | Không có |
| TB-059-03 | Bật tiếng lại | Thông báo ngắn, tự ẩn sau 2 giây | Đã bật tiếng. | Không có |
| TB-059-04 | Vuốt qua video cuối của chuyên mục | Màn trống | Bạn đã xem hết video của mục này. | Xem từ đầu, Xem mục khác |
| TB-059-05 | Chuyên mục chưa có video | Màn trống | Mục này chưa có video nào. | Xem mục khác |

Khi không có hàng chuyên mục (FR-059-03) thì nút Xem mục khác đổi thành Quay lại.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-059-01 | Không tải được danh sách video | Chưa tải được Shorts. | Thử lại, đổi chuyên mục |
| ER-059-02 | Một video không phát được | Chưa phát được video này. Mã lỗi: … | Thử lại, vuốt sang video kế |
| ER-059-03 | Mạng yếu, hình đứng quá 15 giây | Mạng đang yếu. | Chờ app tự nối lại, Thử lại, vuốt sang video kế |
| ER-059-04 | Mất mạng | Mất kết nối mạng. | Xem nốt phần đã tải; có mạng thì video tự phát tiếp; mở Tải xuống (NFR-10) |
| ER-059-05 | Video đang quay lại hoặc mở từ đường dẫn đã bị gỡ | Video này không còn trên MyTV. | Vuốt sang video kế |
| ER-059-06 | Mở từ đường dẫn một video mà người xem không được xem | Theo F-011, F-016 hoặc F-017 | Đăng nhập, nhập mã khoá, đổi hồ sơ, hoặc đóng để xem video khác |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Luồng Shorts trên iPhone | Đang tải, đang phát có tiếng, đang phát tắt tiếng, đang dừng, đang kéo thanh thời gian, mô tả mở rộng, đã thích, đã lưu, hướng dẫn lần đầu, có nút phim gốc, không có nút phim gốc |
| Luồng Shorts khi có chuyện | Không tải được danh sách, một video hỏng, mạng yếu, mất mạng, video đã bị gỡ, video bị khoá theo độ tuổi, hết video, chuyên mục trống |
| Luồng Shorts trên iPad | Dọc, ngang, chia đôi màn hình |

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-059-01 | 01 | Cài app mới, mở tab Shorts, xoay máy sang ngang | Video đầu của New tự phát, đầy màn hình; hình vẫn dọc |
| AC-059-02 | 02 | Vuốt lên thật mạnh ba lần, vuốt xuống ba lần; ở video đầu vuốt xuống thêm lần nữa | Mỗi lần sang đúng một video và về lại video đầu; lần cuối có danh sách mới |
| AC-059-03 | 03 | Mở một video ngắn từ trang phim | Có nút quay lại, không có hàng chuyên mục; quay lại thì về đúng trang phim |
| AC-059-04 | 03 | Xem tới video thứ 4 của New, sang Sports xem 2 video, quay lại New | New vẫn ở video thứ 4 |
| AC-059-05 | 04 | Trên Wi-Fi, vuốt liên tục 30 video, mỗi video dừng 3 giây | Mỗi lần có hình trong 1 giây; không gặp chỗ hết danh sách giữa chừng |
| AC-059-06 | 05 | Là khách, lướt hết một chuyên mục có video nhãn T16, T18 | Không thấy các video đó, không gặp lời mời đăng nhập nào |
| AC-059-07 | 05 | Tài khoản đặt khoá từ T16, chưa nhập mã, lướt cùng chuyên mục | Video T16, T18 không tự phát, có nút Nhập mã, vuốt qua được |
| AC-059-08 | 06 | Để một video 20 giây chạy hết mà không chạm | Video phát lại từ đầu, không sang video khác |
| AC-059-09 | 07 | Chạm vào hình, chờ 10 giây, chạm lần nữa; kéo thanh thời gian về giữa | Hình dừng rồi phát tiếp từ đúng chỗ; thả tay thì phát từ giữa |
| AC-059-10 | 08 | Tắt tiếng, vuốt sang ba video, đóng hẳn app, mở lại Shorts, rồi bấm nút tăng âm lượng của máy | Tiếng tắt suốt cho tới khi bấm nút âm lượng thì bật lại |
| AC-059-11 | 09 | Mở một video có mô tả dài | Thấy hai dòng và Xem thêm; bấm thì đọc được hết; đủ các nút thích, lưu, chia sẻ, tìm kiếm |
| AC-059-12 | 10 | Đã đăng nhập, bấm thích và lưu khi đang phát | Nút đổi trạng thái, video không ngắt |
| AC-059-13 | 10 | Là khách, bấm lưu ở giây 12, đăng nhập xong; lặp lại và bấm Để sau | Cả hai lần về đúng video đó, quanh giây 12 |
| AC-059-14 | 11 | Xem một video tới giây 15, sang tab Trang chủ, chờ 1 phút rồi về Shorts | Rời tab là tắt tiếng, không có cửa sổ nhỏ; quay lại phát tiếp từ giây 15 |
| AC-059-15 | 11 | Dừng video, về màn hình chính của iOS rồi mở lại app | Đúng video đó, vẫn đang dừng |
| AC-059-16 | 12 | Đang ở video thứ 6 của Hot Dramas, đóng hẳn app, mở lại sau 5 phút; lặp lại, mở sau 40 phút; lặp lại, chỉ về màn hình chính của iOS rồi mở lại sau 40 phút | Lần đầu về đúng video thứ 6; hai lần sau mở video đầu của New |
| AC-059-17 | 13 | Mở Shorts trên iPad cầm dọc, cầm ngang, rồi chia đôi màn hình | Hình luôn giữ tỷ lệ dọc, không méo; tên và nút nằm hai bên khi đủ chỗ |
| AC-059-18 | 14 | Bật VoiceOver, đổi video và dừng video; làm lại bằng bàn phím rời trên iPad | Làm được hết mà không cần vuốt |
| AC-059-19 | 02, 03, 05 | Là khách, mở đường dẫn tới một video đã bị gỡ, tới một video T18, rồi tới một video nhãn P | Lần đầu thấy ER-059-05 và vuốt sang video kế được; lần hai thấy lời mời đăng nhập, video không phát; lần ba video tự phát |
| AC-059-20 | 04, 11 | Tắt mạng khi đang phát, vuốt sang video kế, chờ 20 giây rồi bật mạng | Phần đã tải vẫn chạy, sau đó thấy ER-059-04; có mạng thì video đó tự phát tiếp |
| AC-059-21 | 03 | Mở một video ngắn từ trang phim, vuốt tới khi hết video của phim đó | Chỉ gặp video của phim đó; hết thì thấy TB-059-04, nút là Quay lại chứ không phải Xem mục khác |
| AC-059-22 | 03 | Đang ở video thứ 4 của New, bấm tìm kiếm, mở một video ngắn trong kết quả, vuốt lên hai lần, bấm quay lại, rồi về Shorts | Video trong kết quả phát trước, sau đó là video của New; quay lại thì về trang kết quả; Shorts vẫn ở video thứ 4 |

## F-060 Phim ngắn nhiều tập

Người xem theo dõi một phim ngắn nhiều tập ngay trong Shorts, chọn tập được và không mất tập đang xem.

### Luồng chính

Bắt đầu khi video đang phát thuộc một phim ngắn nhiều tập, hoặc khi người xem mở phim đó từ nơi khác, ví dụ Xem tiếp (F-021).

1. App hiện tên phim, số tập đang xem trên tổng số tập và nút Danh sách tập.
2. Hết tập thì tập sau tự phát.
3. Người xem bấm Danh sách tập để chọn một tập khác.
4. Rời đi thì app nhớ tập và vị trí. Mở lại thì xem tiếp từ đó.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Gặp phim trong luồng Shorts"] --> C{"Đang xem dở?"}
  B["Mở từ Xem tiếp, Danh sách của tôi, chuyên mục, tìm kiếm, thông báo, đường dẫn"] --> C
  C -->|"Phim không còn, hồ sơ trẻ em"| E5["ER-060-05, ER-060-07, về chỗ cũ"]
  C -->|"Có"| D["Tập đang dở, TB-060-01"] --> Q
  C -->|"Chưa, hoặc mở đúng một tập"| D1["Tập 1; từ thông báo, đường dẫn thì đúng tập đó, đường dẫn thì bấm mới phát"] --> Q
  Q{"Có quyền xem tập này?"} -->|"Có, hoặc miễn phí"| P["Phát tập"]
  Q -->|"Đang xem thử, cả bộ còn phút (F-103)"| P
  Q -->|"Chưa có gói, khách"| M["Dừng ở ảnh của tập, nút chính theo F-072"]
  M -->|"Mua gói, đăng nhập, bấm Xem thử"| P
  M -->|"Đóng"| T0["Tập vừa xem, nếu còn quyền xem"]
  P -->|"Hết 15 phút xem thử của cả bộ"| CG["Màn chọn gói (F-103)"] --> M
  P -->|"Không phát được, bị gỡ"| E3["ER-060-03, ER-060-04, Thử lại hoặc chọn tập khác"] --> L
  P -->|"Mất mạng"| E6["ER-060-06, theo F-059"] --> P
  P -->|"Danh sách tập"| L{"Tải danh sách?"}
  L -->|"Không tải được"| E1["ER-060-01, tập vẫn phát"] --> P
  L -->|"Chọn tập"| Q
  P -->|"Hết tập"| K{"Có tập sau?"}
  K -->|"Có, ở luồng Shorts hoặc tự phát bật"| Q
  K -->|"Có, ở màn riêng và tự phát tắt"| N["TB-060-02, nút Tập kế tiếp"] --> Q
  K -->|"Đã tự phát 30 phút"| H["TB-060-03, hỏi còn xem không"] -->|"Xem tiếp"| Q
  K -->|"Chưa phát hành"| E2["ER-060-02, xem phim ngắn khác"]
  K -->|"Hết phim"| Z["TB-060-04, xem từ Tập 1 hoặc phim ngắn khác"]
  P -->|"Vuốt lên trong luồng Shorts"| F["Video kế của luồng"]
  P -->|"Vuốt lên ở màn phim riêng"| K
```

### Yêu cầu

**Trong luồng Shorts**

| Mã | Yêu cầu |
|---|---|
| FR-060-01 | Video thuộc phim ngắn nhiều tập có tên phim, số tập dạng "Tập 3/40" và nút Danh sách tập. Video khác thì không có. |
| FR-060-02 | Danh sách tập mở ở nửa dưới màn hình, tập đang xem vẫn phát. Danh sách mở đúng chỗ tập đang phát và phân biệt tập đang phát, tập đã xem, tập cần gói, tập chưa phát hành. Từ 31 tập trở lên thì chia khoảng như F-039. |
| FR-060-03 | Chọn một tập thì danh sách đóng và tập đó phát ngay, từ chỗ đang dở nếu có. |
| FR-060-04 | Hết tập thì tập sau phát ngay, không lặp lại, không đếm ngược. Ở màn riêng (FR-060-07) mà tự phát tập kế đang tắt thì app dừng ở cuối tập và hiện nút Tập kế tiếp; trong luồng Shorts thì luôn sang tập sau, dù công tắc tắt (FR-076-02). |
| FR-060-05 | App tự sang tập liên tục 30 phút mà không ai chạm máy thì dừng và hỏi còn xem không. Câu hỏi sau ba tập của F-099 không dùng cho phim ngắn. |
| FR-060-06 | Vuốt lên trong luồng Shorts luôn sang video kế của luồng, không phải tập kế. |

**Mở từ nơi khác**

| Mã | Yêu cầu |
|---|---|
| FR-060-07 | Mở từ Xem tiếp (F-021), Danh sách của tôi (F-042), trang chuyên mục (F-028), tìm kiếm (F-025), thông báo tập mới (F-029) hoặc đường dẫn (F-101) thì phim phát ở màn riêng, đầy màn hình dọc, có nút quay lại. Thông báo và đường dẫn mở đúng tập được nhắc tới. Riêng mở từ đường dẫn thì chờ bấm mới phát, theo F-101. Ở màn này vuốt lên là tập kế, vuốt xuống là tập trước. |

**Nhớ tập đang xem**

| Mã | Yêu cầu |
|---|---|
| FR-060-08 | App nhớ tập và vị trí đang xem theo hồ sơ, dùng được trên mọi thiết bị, và phim có trong Xem tiếp (F-021). Khách thì vị trí lưu trên máy, theo FR-044-06. Riêng video đang xem trong tab Shorts thì theo FR-059-12. |
| FR-060-09 | Gặp lại phim đang xem dở trong luồng Shorts thì app phát tiếp tập đang dở và cho bấm Xem từ Tập 1. |
| FR-060-10 | Bấm lưu thì lưu cả phim (F-042), không lưu từng tập. Thích cũng tính cho cả phim, theo F-041: tập nào cũng hiện cùng trạng thái và cùng số lượt. Chia sẻ (F-101) gửi đúng tập đang xem. |

**Quyền xem và hết phim**

| Mã | Yêu cầu |
|---|---|
| FR-060-11 | Chọn hoặc tự sang tới một tập cần gói mà người xem chưa có quyền thì app dừng, hiện ảnh của tập đó và nút chính theo F-072, trừ khi đang xem thử bộ này và còn phút thì chạy tiếp, không hỏi lại (FR-103-12). Có quyền xem thì đúng tập đó phát. Đóng lại thì về tập vừa xem; tập đó cũng không còn quyền xem thì không có nút Đóng. Trong luồng Shorts, vuốt lên thì vẫn sang video kế. |
| FR-060-12 | Hết tập cuối thì app không lặp lại, hiện màn hết phim và gợi ý tối đa ba phim ngắn khác. Không có phim nào để gợi ý thì nút Xem phim ngắn khác mở chuyên mục Hot Dramas. |
| FR-060-13 | Xem thử 15 phút tính cho cả bộ, không cho từng tập, theo FR-103-12. Hết phút giữa tập thì màn chọn gói hiện trên hình (F-103). Đóng màn đó thì app ở lại ảnh của tập, nút chính theo F-072. |
| FR-060-14 | Phim ngắn không có quảng cáo video, trong luồng Shorts hay ở màn riêng (FR-073-04). Hồ sơ trẻ em không có phim ngắn ở bất kỳ lối vào nào, kể cả phim nhãn P, K (F-016). |

### Thông báo trong app

| Mã | Lúc nào | Kiểu | Nguyên văn | Nút |
|---|---|---|---|---|
| TB-060-01 | Mở lại phim đang xem dở | Thông báo ngắn, tự ẩn sau 5 giây | Đang xem tiếp Tập 5. | Xem từ Tập 1 |
| TB-060-02 | Hết một tập ở màn riêng khi tự phát tập kế đang tắt | Dải báo | Đã hết Tập 5. | Tập kế tiếp, Xem từ đầu |
| TB-060-03 | Tự sang tập liên tục 30 phút | Hộp hỏi | Bạn còn xem không? | Xem tiếp, Dừng |
| TB-060-04 | Hết tập cuối | Màn trống | Bạn đã xem hết 40 tập. | Xem từ Tập 1, Xem phim ngắn khác |

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-060-01 | Không tải được danh sách tập | Chưa tải được danh sách tập. | Thử lại; tập đang xem vẫn phát |
| ER-060-02 | Tập sau chưa phát hành | Tập 13 phát hành ngày 02/01. | Xem phim ngắn khác, vuốt sang video kế |
| ER-060-03 | Tập không phát được | Chưa phát được Tập 6. Mã lỗi: … | Thử lại, chọn tập khác |
| ER-060-04 | Tập đã bị gỡ | Tập này không còn trên MyTV. | Chọn tập khác |
| ER-060-05 | Cả phim đã bị gỡ, mở từ nơi khác | Nội dung này không còn trên MyTV. | Quay lại chỗ cũ, xem phim ngắn khác |
| ER-060-06 | Mất mạng | Theo ER-059-04 | Theo ER-059-04 |
| ER-060-07 | Mở từ thông báo hoặc đường dẫn khi đang ở hồ sơ trẻ em | Theo ER-016-03 | Đổi hồ sơ, Về trang chủ |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Video phim ngắn trong luồng Shorts | Đang phát, xem tiếp tập đang dở, tập cần gói với khách, tập cần gói với người chưa có gói, đang xem thử, hết phút xem thử của cả bộ, hỏi còn xem không, hết phim, tập sau chưa phát hành |
| Danh sách tập | Đang tải, dưới 31 tập, từ 31 tập, có tập cần gói, có tập chưa phát hành, không tải được |
| Màn phim ngắn mở từ nơi khác | Đang tải, đang phát, hết tập khi tự phát tắt, tập không phát được, phim đã bị gỡ |

Trên iPad, Danh sách tập nằm ở bên phải hình, không che hình.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-060-01 | 01 | Lướt tới một phim ngắn 40 tập, rồi tới một video lẻ | Phim ngắn ghi "Tập 1/40" và có nút Danh sách tập; video lẻ không có |
| AC-060-02 | 02, 03 | Đang ở Tập 34 của phim 40 tập, mở Danh sách tập, chọn Tập 20 | Danh sách mở đúng khoảng có Tập 34, tập đó được đánh dấu, hình vẫn chạy; bấm thì Tập 20 phát ngay |
| AC-060-03 | 04 | Xem hết Tập 1 mà không chạm; sau đó tắt tự phát tập kế, xem hết một tập ở màn riêng, rồi một tập trong luồng Shorts | Tập 2 phát ngay; màn riêng thì dừng ở cuối tập và có nút Tập kế tiếp; luồng Shorts thì tập sau vẫn phát ngay |
| AC-060-04 | 05 | Để phim tự chạy 30 phút không chạm máy | App dừng và hỏi còn xem không; không gặp câu hỏi này sau ba tập |
| AC-060-05 | 06 | Đang ở Tập 3 trong luồng Shorts, vuốt lên, rồi vuốt xuống | Sang video khác của luồng; vuốt xuống thì về đúng Tập 3 |
| AC-060-06 | 07 | Mở phim đó từ Xem tiếp, vuốt lên, rồi bấm quay lại | Vuốt lên thì sang tập kế; quay lại thì về trang chủ đúng chỗ cũ |
| AC-060-07 | 08 | Xem Tập 5 tới giây 40, đóng hẳn app, mở Xem tiếp trên máy khác cùng hồ sơ; lặp lại bằng hồ sơ khác | Cùng hồ sơ thì Tập 5 phát tiếp quanh giây 40; hồ sơ khác không thấy phim trong Xem tiếp |
| AC-060-08 | 08 | Là khách, xem tới Tập 3, sang tab khác rồi quay lại; sau đó đóng hẳn app, mở phim đó từ tìm kiếm | Cả hai lần vẫn ở Tập 3, đúng chỗ |
| AC-060-09 | 09 | Đang xem dở Tập 5, tải danh sách mới và gặp lại phim đó | Tập 5 phát tiếp, có TB-060-01; bấm Xem từ Tập 1 thì Tập 1 phát |
| AC-060-10 | 07, 10 | Ở Tập 7 bấm thích, bấm lưu, bấm chia sẻ và mở đường dẫn trên máy khác; sang Tập 8 | Tập 8 cũng đã thích, cùng số lượt; Danh sách của tôi có một mục là cả phim; đường dẫn mở đúng Tập 7, bấm mới phát |
| AC-060-11 | 11 | Tài khoản chưa có gói và chưa bấm Xem thử, để phim tự chạy tới tập cần gói; bấm Đóng; lặp lại rồi mua gói | Dừng ở ảnh của tập đó, có nút theo F-072; đóng thì về tập vừa xem; mua xong thì đúng tập đó phát |
| AC-060-12 | 11 | Là khách, chọn một tập cần gói trong Danh sách tập | Thấy nút đăng nhập theo F-072; đăng nhập bằng tài khoản có gói thì đúng tập đó phát |
| AC-060-13 | 12 | Xem hết tập cuối | Không phát lại, thấy TB-060-04 và tối đa ba phim ngắn khác |
| AC-060-14 | 02 | Ngắt danh sách tập trên hệ thống rồi bấm Danh sách tập | Thấy ER-060-01 và nút Thử lại, tập đang xem không dừng |
| AC-060-15 | 11, 13 | Chưa có gói; phim có Tập 1 và 2 miễn phí, còn lại cần gói, mỗi tập 2 phút. Bấm Xem thử ở Tập 3, để tự chạy hết Tập 4, chọn Tập 1 xem hết, rồi chọn Tập 5 | Tập 4 phát luôn, không hỏi lại; Tập 1 không trừ phút; Tập 5 bắt đầu khi còn khoảng 11 phút |
| AC-060-16 | 11, 13 | Để hết 15 phút giữa một tập, đóng màn chọn gói, rồi chọn một tập cần gói chưa xem | Hình dừng ngay khi hết phút; đóng thì ở lại ảnh của tập, không có nút Đóng; tập kia cũng không phát, nút chính là mua gói |
| AC-060-17 | 07 | Lưu phim, xem dở Tập 5, mở phim từ Danh sách của tôi; sau đó phát hành Tập 41 và bấm thông báo tập mới | Cả hai lần phim tự phát ở màn riêng: lần đầu ở Tập 5, đúng chỗ dở, lần sau đúng Tập 41 |
| AC-060-18 | 14 | Tài khoản có gói kèm quảng cáo, xem liền 10 tập trong luồng Shorts, rồi 3 tập ở màn riêng | Không gặp quảng cáo video nào trước, giữa hay sau tập |
| AC-060-19 | 14 | Ở hồ sơ trẻ em, tìm tên một phim ngắn nhãn P, rồi mở đường dẫn của một tập | Tìm không ra phim; đường dẫn hiện ER-016-03, không có tên hay ảnh của phim |

## F-061 Từ Shorts sang phim gốc

Người xem thích một trích đoạn thì mở được phim gốc, rồi quay lại đúng chỗ đang lướt.

### Luồng chính

Bắt đầu khi video đang phát được trích từ một phim còn trên MyTV.

1. App hiện nút ghi tên phim gốc trên video.
2. Người xem bấm nút. Video dừng, trang chi tiết của phim mở ra (F-038).
3. Người xem quay lại. App về đúng video, đúng giây, và phát tiếp.

### Sơ đồ luồng

```mermaid
flowchart TD
  A["Video đang phát trong Shorts"] --> B{"Có nội dung gốc còn trên MyTV?"}
  B -->|"Không"| C["Không hiện nút"]
  B -->|"Có"| D["Nút ghi tên phim, chương trình hoặc trận"]
  D -->|"Bấm"| G["Video dừng, app nhớ giây đang xem"]
  G --> T{"Mở được trang gốc?"}
  T -->|"Vừa bị gỡ"| E1["ER-061-01, nút biến mất"] --> V
  T -->|"Không tải được"| E2["ER-061-02, Thử lại"] --> T
  E2 -->|"Quay lại"| V
  T -->|"Được"| P["Trang chi tiết phim (F-038), trang chương trình (F-058) hoặc trang sự kiện (F-056)"]
  P -->|"Bấm phát"| Q{"Xem được không?"}
  Q -->|"Có quyền"| PH["Phát ở đầu trang"] --> P
  Q -->|"Chưa có quyền"| QX["Theo F-072; khách theo F-011"] --> P
  Q -->|"Bị chặn vì độ tuổi"| E3["ER-061-03, đăng nhập hoặc nhập mã"] --> P
  P -->|"Quay lại"| V["Đúng video, đúng giây, đúng chuyên mục"]
  V --> A
```

### Yêu cầu

| Mã | Yêu cầu |
|---|---|
| FR-061-01 | Video trích từ phim còn trên MyTV thì có nút ghi tên phim. Ở cỡ chữ thường, tên dài hiện một dòng rồi rút gọn; ở các cỡ chữ của phần Trợ năng thì xuống dòng, không cắt (NFR-12). VoiceOver luôn đọc trọn tên. |
| FR-061-02 | Phim gốc không còn trên MyTV, hoặc video không trích từ phim nào, thì không có nút. Không hiện nút mờ. Shorts mở từ chính trang phim đó (F-040) cũng không có nút, vì bấm quay lại là về trang phim. |
| FR-061-03 | Video cắt từ một trận đấu hoặc một chương trình thì nút ghi tên trận hoặc tên chương trình, và mở trang sự kiện (F-056) hoặc trang chương trình (F-058). |
| FR-061-04 | Bấm nút thì video dừng và trang chi tiết mở ra (F-038). Khách cũng mở được trang này; bấm phát thì theo F-072. |
| FR-061-05 | Bấm quay lại hoặc vuốt từ mép trái thì về đúng chuyên mục, đúng video, đúng giây, giữ nguyên lựa chọn tắt tiếng. Video phát tiếp; trước đó đang dừng thì vẫn dừng. Đã xem phim, đăng nhập hay mua gói ở trang phim rồi mới quay lại thì cũng vậy. |
| FR-061-06 | Quay lại Shorts thì phim đang phát ở trang chi tiết dừng hẳn, vị trí đang xem được ghi lại theo F-044. |
| FR-061-07 | Hồ sơ trẻ em không có Shorts (F-016), nên không có nút này. Trong Shorts không có quảng cáo video, kể cả lúc quay lại (FR-073-04); phim gốc phát ở trang chi tiết thì quảng cáo theo F-073. |

### Thông báo trong app

Không có thông báo riêng.

### Lỗi và ngoại lệ

| Mã | Tình huống | App hiện | Người dùng làm được gì |
|---|---|---|---|
| ER-061-01 | Phim gốc vừa bị gỡ lúc bấm nút | Nội dung này không còn trên MyTV. | Xem tiếp video; nút phim gốc biến mất |
| ER-061-02 | Không tải được trang chi tiết, hoặc mất mạng | Theo F-038 | Thử lại, hoặc quay lại đúng video |
| ER-061-03 | Bấm phát phim gốc mà bị chặn vì độ tuổi | Theo F-011 hoặc F-017 | Đăng nhập, nhập mã khoá, hoặc quay lại đúng video |

### Màn hình và trạng thái cần vẽ

| Màn | Trạng thái |
|---|---|
| Nút phim gốc trên video | Tên ngắn, tên dài, tên dài ở cỡ chữ Trợ năng, tên trận, tên chương trình, không có nút |
| Trang chi tiết mở từ Shorts | Có nút quay lại Shorts, đang tải, không tải được |

Trên iPad, nút phim gốc nằm cùng phía với tên và mô tả của video.

### Tiêu chí nghiệm thu

| Mã | Kiểm | Khi | Thì |
|---|---|---|---|
| AC-061-01 | 01 | Mở một video trích từ phim có tên dài ở cỡ chữ thường, rồi ở cỡ chữ lớn nhất của phần Trợ năng; bật VoiceOver và chạm vào nút | Cỡ thường: nút có một dòng, tên rút gọn. Cỡ lớn nhất: tên xuống dòng, đọc được hết. VoiceOver đọc trọn tên |
| AC-061-02 | 02 | Gỡ phim gốc khỏi hệ thống, tải danh sách mới và gặp lại video đó | Video vẫn phát, không thấy nút phim gốc |
| AC-061-03 | 02 | Từ trang phim mở một video ngắn của phim đó | Không thấy nút phim gốc; bấm quay lại thì về trang phim |
| AC-061-04 | 03 | Ở chuyên mục Sports và Shows, bấm nút trên một video cắt từ trận và một video cắt từ chương trình | Mở đúng trang sự kiện, đúng trang chương trình |
| AC-061-05 | 04 | Là khách, bấm nút phim gốc của một phim cần gói, rồi bấm phát | Trang phim mở được; bấm phát thì thấy nút đăng nhập theo F-072 |
| AC-061-06 | 05 | Tắt tiếng, xem video thứ 5 tới giây 18, bấm phim gốc, chờ 1 phút rồi quay lại | Đúng video thứ 5, phát tiếp từ giây 18, vẫn tắt tiếng |
| AC-061-07 | 05 | Là khách, bấm phim gốc ở giây 18, đăng nhập trên trang phim, xem phim 2 phút rồi quay lại | Vẫn đúng video đó, từ giây 18 |
| AC-061-08 | 06 | Phát phim ở trang chi tiết tới phút 3 rồi quay lại Shorts; sau đó mở lại phim | Chỉ nghe tiếng của video ngắn; phim mở lại từ quanh phút 3 |
| AC-061-09 | 02, 05 | Gỡ phim gốc khi video đang hiện nút, rồi bấm nút | Thấy ER-061-01, video phát tiếp từ đúng giây, nút biến mất |
| AC-061-10 | 07 | Tài khoản có gói kèm quảng cáo; bấm phim gốc, phát phim, quay lại rồi lướt thêm 5 video | Phim gốc có quảng cáo theo F-073; lúc quay lại và khi lướt không có quảng cáo video |
| AC-061-11 | 07 | Ở hồ sơ trẻ em, mở đường dẫn của một video ngắn có phim gốc dành cho trẻ em | Thấy ER-016-03, không thấy video và nút phim gốc |
