# Luồng tổng thể của app

Trang mở đầu của bộ tài liệu: app có những màn nào, đi từ đâu tới đâu, ai xem được gì. Trang này chỉ vẽ đường đi. Luật, câu báo và lỗi nằm ở SRS của mã `F-…` ghi trong từng nút. Trang này khác SRS thì theo SRS.

Màn đã vẽ theo từng luồng: file Figma, link từng nhóm ở `apps/docs/giao-dien-dot-1/TASKS.md`.

## 1. Bản đồ màn hình

App có những màn nào, và từ màn này mở được màn nào?

```mermaid
flowchart LR
  APP["Năm tab (F-018)"] --> T1 & T2 & T3 & T4 & T5
  APP --> DT["Đầu trang của bốn tab đầu (F-018)"]
  T1["Trang chủ: banner, Xem tiếp, dải nội dung, Top 10 (F-019, F-021, F-022, F-023)"]
  T2["Truyền hình: danh sách kênh, kênh đã lưu, xem kênh; kênh bấm ở chỗ khác cũng mở tại đây (F-030, F-036, F-031)"]
  T3["Phim truyện: dải phim, bộ lọc (F-022, F-027)"]
  T4["Thể thao (F-055)"]
  T5["Shorts (F-059)"]
  T1 -->|"Tất cả danh mục (F-020)"| CM["Trang chuyên mục (F-028), kết quả lọc (F-027)"] --> PH & PN
  T1 & T3 --> PH["Trang phim: các tập, bộ sưu tập, trailer, tương tự (F-038, F-039, F-108, F-040)"]
  T1 -->|"Sự kiện (F-024)"| SK["Trang sự kiện (F-056)"]
  T2 --> LP["Lịch phát sóng, xem lại, lời nhắc của bạn (F-032, F-033, F-037)"]
  T4 --> LT["Lịch thi đấu (F-057)"] --> SK
  T4 --> SK
  T4 --> HL["Highlight, chương trình thể thao (F-058)"]
  T5 --> PN["Phim ngắn nhiều tập (F-060)"]
  T5 -->|"Phim gốc, trận gốc (F-061)"| PH & SK & HL
  T2 & PH & SK & HL --> TP["Trình phát toàn màn hình và các nút điều khiển (F-044 đến F-052)"]
  DT & T5 --> TK["Tìm kiếm, bằng chữ hoặc giọng nói: mở đúng nội dung tìm thấy (F-025, F-026)"]
  DT --> TB["Thông báo: mở đúng chỗ được báo (F-029)"]
  DT --> MG["Các gói (F-066)"] --> XN["Mua gói (F-067)"]
  DT -->|"Ảnh đại diện; khách là nút Đăng nhập"| TA["Trang Tài khoản (F-015, F-011)"]
  TA --> MG
  TA --> HS["Chọn, tạo, sửa hồ sơ (F-015, F-013, F-014)"]
  TA --> TT["Thông tin tài khoản (F-008)"] --> TC["Mật khẩu, thiết bị, xoá tài khoản (F-007, F-010, F-012)"]
  TA --> QG["Quản lý gói (F-068)"] --> HG["Huỷ gia hạn (F-069)"]
  TA --> DS["Danh sách của tôi (F-042), Tải xuống (F-043)"]
  TA --> CD["Cài đặt (F-076)"] --> KT["Khoá theo độ tuổi (F-017)"]
  TA --> KH["Quét mã cho TV (F-006), Hỗ trợ (F-077), Đăng xuất, Chuyển tài khoản (F-009)"]
```

Đọc tiếp: [Trang chủ và khám phá](C-trang-chu-kham-pha.md) (F-018), [Tài khoản và đăng nhập](A-tai-khoan-dang-nhap.md) (khách thấy mục nào: F-011), [Hồ sơ](B-ho-so.md) (hồ sơ trẻ em thấy mục nào: F-016), [Cài đặt và hỗ trợ](K-cai-dat-ho-tro.md).

## 2. Mở app

Mở app thì người dùng tới màn nào?

```mermaid
flowchart TD
  A["Mở app (F-018)"] --> V{"Bản app còn dùng được? (NFR-28)"}
  V -->|"Bắt buộc cập nhật"| V1["Màn che cả app: Cập nhật, Gọi tổng đài (F-077)"]
  V -->|"Nhắc nhẹ"| V2["Hộp hỏi: Cập nhật, Để sau (NFR-28)"] -->|"Để sau"| W
  V -->|"Dùng được, hoặc không kiểm được"| W{"Máy đã đăng nhập? (F-002)"}
  W -->|"Hết phiên hoặc bị gỡ khi đang ở hồ sơ trẻ em"| TE["Màn Nhập tài khoản, không có Đóng, kể cả khi mất mạng hay bấm đường dẫn (F-002)"]
  TE -->|"Đăng nhập xong"| TC["Chọn hồ sơ; đã đặt mã khoá thì vào hồ sơ không phải trẻ em phải nhập mã (F-015, F-017)"] --> T
  W -->|"Chưa, hoặc hết phiên ở hồ sơ thường"| K["Khách (F-011)"] --> D
  W -->|"Rồi"| H{"Hồ sơ dùng gần nhất trên máy này? (F-015)"}
  H -->|"Còn, kể cả hồ sơ trẻ em"| GN["Vào thẳng hồ sơ đó, không hỏi lại (F-015, F-016)"] --> D
  H -->|"Chưa có, tài khoản có một hồ sơ"| HS["Vào hồ sơ đó (F-015)"] --> D
  H -->|"Chưa có, tài khoản có từ hai hồ sơ; hoặc đã bị xoá trên thiết bị khác"| C["Màn Những ai đang xem? (F-015)"] --> D
  D{"Mở bằng gì? (F-018)"}
  D -->|"Biểu tượng app"| M{"Có mạng? (NFR-10)"}
  M -->|"Có"| T["Trang chủ; hồ sơ trẻ em chỉ có ba tab (F-018, F-016)"]
  M -->|"Không"| M1["Trang chủ của lần trước kèm dải báo; chưa có dữ liệu thì màn mất mạng (F-022)"]
  M1 -->|"Đã đăng nhập"| TX["Mở được Tải xuống (F-043)"]
  M1 -->|"Có mạng lại, tự tải"| T
  D -->|"Đường dẫn, thông báo của iOS"| L{"Mở được không? (F-101, F-029)"}
  L -->|"Hồ sơ trẻ em, nội dung không phù hợp"| CH["Màn chặn (F-016)"] -->|"Về trang chủ"| T
  L -->|"Mất mạng, nội dung không còn"| E["Báo lỗi, có lối đi tiếp (F-101, F-029)"]
  L -->|"Đường dẫn"| N1["Trang nội dung, chờ bấm phát; video ngắn của Shorts thì phát luôn (F-101)"]
  L -->|"Thông báo"| N2["Phim, kênh, sự kiện, gói, trang Tài khoản hoặc chi tiết thông báo (F-029, F-037)"]
  N1 & N2 -->|"Quay lại"| QL["App vừa mở: về Trang chủ. App đang chạy sẵn: về chỗ đang đứng (F-018)"]
```

Đọc tiếp: [Yêu cầu chung](00-yeu-cau-chung.md) (NFR-10, NFR-28), [Hồ sơ](B-ho-so.md) (F-015, F-016), [Trang chủ và khám phá](C-trang-chu-kham-pha.md) (F-018; bấm trong danh sách thông báo của app thì quay lại là về danh sách: F-029), [Trình phát](F-trinh-phat.md) (F-101).

## 3. Bấm phát thì chuyện gì xảy ra

Bấm phát rồi, app kiểm những gì, theo thứ tự nào, trước khi có hình?

```mermaid
flowchart TD
  A["Bấm phát, mở thẳng kênh, tập, trận, hoặc app tự sang nội dung kế (F-072)"] --> DL{"Có bản tải còn hạn? (F-043)"}
  DL -->|"Có: phát bản trong máy, không kiểm quyền xem và số máy"| K
  DL -->|"Không"| NH{"Phim đã có nhãn độ tuổi? (F-053)"}
  NH -->|"Chưa"| CN["Báo phim đang được cập nhật, không phát (F-053)"]
  NH -->|"Rồi, hoặc không phải phim"| Q{"Quyền xem? (F-072)"}
  Q -->|"Không kiểm được"| E["Báo lỗi, có Thử lại, không hiện nút mua (F-072)"]
  Q -->|"Miễn phí, hoặc có gói phù hợp"| K
  Q -->|"Khách: nội dung cần gói, hoặc nhãn T16, T18"| DN["Mời đăng nhập (F-011)"]
  DN -->|"Để sau"| X["Về chỗ cũ (F-011, F-017)"]
  DN -->|"Đăng nhập xong"| DX["Kiểm lại từ đầu; chưa có gói phù hợp mà còn phút thì vào xem thử luôn, không phải bấm (F-002)"]
  Q -->|"Chưa có gói phù hợp, còn phút"| XT["Nút Xem thử (F-103)"] -->|"Bấm Xem thử"| K
  Q -->|"Hồ sơ thường, chưa có gói phù hợp, hết phút"| MG["Nút Mua gói, Nâng cấp gói; mua xong thì kiểm lại từ đầu (F-072, F-067)"]
  Q -->|"Hồ sơ trẻ em, chưa có gói phù hợp, hết phút"| TE["Báo cần gói, không có nút mua (F-016)"]
  K{"Phải nhập mã khoá? (F-017)"}
  K -->|"Phải"| N["Nhập mã khoá (F-017)"] -->|"Đúng"| M
  N -->|"Đóng"| X
  K -->|"Không"| M{"Đủ số máy xem cùng lúc? (F-074)"}
  PT["Phát tiếp sau khi dừng hoặc mất mạng quá 2 phút (F-074)"] --> M
  M -->|"Đủ rồi"| G["Chọn máy phải dừng, hoặc mua, nâng cấp gói (hồ sơ trẻ em không có nút gói); đóng thì về chỗ cũ (F-074)"] -->|"Máy kia đã dừng"| AD
  M -->|"Còn chỗ, không kiểm được; nội dung miễn phí và bản tải không tính"| AD{"Có quảng cáo? (F-073)"}
  AD -->|"Có: khách, chưa có gói, gói có quảng cáo"| QC["Quảng cáo, có nút Bỏ qua (F-073)"] --> P
  AD -->|"Không: Shorts, phim ngắn, trailer, gói không quảng cáo, hồ sơ trẻ em, bản tải, vừa có quảng cáo trong 5 phút, quảng cáo hỏng"| P["Phát (F-044)"]
```

Ô trong bảng là nút chính của trang phim và trang sự kiện. Bấm thẳng một kênh, một tập, thẻ Xem tiếp hay highlight mà chưa có gói phù hợp thì vẫn các nút này, nhưng nằm trong Màn quyền xem hiện trên hình; khách thì được mời đăng nhập (FR-072-13, F-011). "Kèm tên gói" là gói rẻ nhất xem được nội dung đó trên máy đang dùng.

| Người xem | Nội dung miễn phí | Nội dung cần gói | Sự kiện cần gói, chưa diễn ra | Theo |
|---|---|---|---|---|
| Khách | "Xem ngay", "Xem tiếp"; nhãn T16, T18 thì "Đăng nhập để xem" | "Đăng nhập để xem", không có nút phụ | "Mua gói" kèm tên gói; bấm thì đăng nhập trước | FR-072-01, FR-072-02, FR-072-03 |
| Chưa có gói, còn phút xem thử | "Xem ngay", "Xem tiếp" | "Xem thử 15 phút", đã dùng một phần thì ghi số phút còn lại; nút phụ "Mua gói" | "Mua gói" kèm tên gói | FR-072-01, FR-072-02, FR-072-04 |
| Chưa có gói, hết phút xem thử | "Xem ngay", "Xem tiếp" | "Mua gói" kèm tên gói, không có nút phụ | "Mua gói" kèm tên gói | FR-072-01, FR-072-02, FR-072-05 |
| Có gói, nhưng gói thiếu nội dung này hoặc không xem được trên máy này | "Xem ngay", "Xem tiếp" | Còn phút: "Xem thử", nút phụ "Nâng cấp gói". Hết phút: "Nâng cấp gói" kèm tên gói | "Nâng cấp gói" kèm tên gói | FR-072-01, FR-072-02, FR-072-06 |
| Có gói phù hợp | "Xem ngay", "Xem tiếp" | "Xem ngay", "Xem tiếp" | Không có nút phát hay nút mua, chỉ có câu báo (F-056) và nút nhắc (F-037) | FR-072-01, FR-072-02, FR-072-07 |
| Hồ sơ có bản tải còn hạn của nội dung này | "Xem ngay", "Xem tiếp", phát bản trong máy | "Xem ngay", "Xem tiếp", phát bản trong máy, kể cả khi gói đã hết hạn hoặc mất mạng | Không có bản tải | FR-072-07 |
| Hồ sơ trẻ em | "Xem ngay", "Xem tiếp" | Có gói phù hợp: "Xem ngay", "Xem tiếp". Chưa có: "Xem thử", hết phút thì "Cần gói để xem". Không có nút phụ | Không có phần sự kiện (F-016, F-024) | FR-072-01, FR-072-08 |

- Sự kiện miễn phí chưa diễn ra: ai cũng chỉ thấy câu báo và nút nhắc (FR-072-02).
- Phim bộ: quyền xem tính theo tập mà nút sẽ phát, "Xem ngay" và "Xem tiếp" ghi thêm số tập. Phim ngắn nhiều tập: số phút xem thử là của cả bộ (FR-072-09).
- Gói đã tắt gia hạn mà còn hạn, hoặc đang chờ thanh toán: vẫn là có gói. Gói chờ duyệt hoặc hết hạn: là chưa có gói (FR-072-07).
- Gói hết hạn giữa lúc đang xem: xem hết phim, tập, trận, chương trình đang chiếu rồi mới kiểm lại (FR-072-12).

Đọc tiếp: [Gói cước](J-goi-cuoc.md) (F-072, F-074, F-103), [Hồ sơ](B-ho-so.md) (F-016, F-017), [Quảng cáo](I-quang-cao.md) (F-073), [Trình phát](F-trinh-phat.md) (F-044, F-053).

## 4. Đăng ký, đăng nhập

Có những cách nào để vào tài khoản, và vào xong thì đi đâu?

```mermaid
flowchart TD
  A["Bấm Đăng nhập, hoặc khách bấm việc cần tài khoản (F-011)"] --> B["Màn Nhập tài khoản (F-002)"]
  A2["Hết phiên hoặc bị gỡ khi đang ở hồ sơ trẻ em: không đóng được, đăng nhập xong mới ra khỏi đây (F-002)"] --> B
  B -->|"Đóng"| X["Về chỗ cũ, vẫn là khách (F-011)"]
  B -->|"Số chưa có tài khoản"| R["Thoả thuận, OTP, đặt mật khẩu (F-001)"] -->|"Hoàn tất"| H
  B -->|"Tài khoản đã có"| P["Nhập mật khẩu (F-002)"]
  P -->|"Đúng"| V
  P -->|"Quên mật khẩu"| Q["OTP, đặt mật khẩu mới (F-007)"] --> V
  B -->|"Google, Apple"| G{"Đã liên kết với MyTV? (F-003)"}
  G -->|"Rồi"| V
  G -->|"Chưa"| G1["Nhập số điện thoại, OTP (F-003)"]
  G1 -->|"Số đã có tài khoản: liên kết. Chưa có: thoả thuận, tạo tài khoản"| V
  B -->|"4G/5G"| D{"Số của SIM có tài khoản? (F-004)"}
  D -->|"Có"| V
  D -->|"Chưa"| D1["Thoả thuận, tạo tài khoản, không cần OTP (F-004)"] --> H
  B -->|"Quét mã trên TV"| TV["Vào cùng tài khoản với TV (F-005)"] --> V
  V{"Tài khoản vào được không? (F-002)"}
  V -->|"Bị khoá"| TD["Gọi tổng đài (F-077)"]
  V -->|"Đủ số máy đăng nhập (F-074)"| TB["Gỡ bớt thiết bị (F-010)"] -->|"Gỡ xong"| H
  TB -->|"Đóng, không gỡ"| X
  V -->|"Đang chờ xoá"| CX["Hỏi giữ tài khoản hay vẫn xoá (F-012)"] -->|"Giữ tài khoản"| H
  CX -->|"Vẫn xoá"| VX["Không vào tài khoản, vẫn là khách (F-012)"]
  V -->|"Được"| H{"Mấy hồ sơ? (F-015)"}
  H -->|"Từ hai, hoặc vừa hết phiên ở hồ sơ trẻ em"| CH["Chọn hồ sơ; vừa hết phiên ở hồ sơ trẻ em mà đã đặt mã khoá thì vào hồ sơ không phải trẻ em phải nhập mã (F-015)"] --> Z
  H -->|"Một"| Z{"Đang dở việc gì? (F-002)"}
  Z -->|"Không"| CU["Về chỗ cũ (F-018); vừa hết phiên ở hồ sơ trẻ em thì vào Trang chủ (F-002)"]
  Z -->|"Mở nội dung"| PH["Phát theo phần 3; chưa có gói phù hợp thì xem thử luôn (F-103)"]
  Z -->|"Lưu, thích, tải xuống, tạo hồ sơ, khôi phục giao dịch"| LT["Làm tiếp việc đó (F-042, F-041, F-043, F-013, F-067)"]
  Z -->|"Mua gói"| MG["Mở lại đúng gói, chờ bấm mua (F-066)"]
  Z -->|"Hồ sơ trẻ em không được làm việc đó"| CB["Màn chặn (F-016); đổi hồ sơ thì chỉ mở lại nội dung, việc khác bỏ"]
```

Đọc tiếp: [Tài khoản và đăng nhập](A-tai-khoan-dang-nhap.md) (F-001 đến F-012), [Hồ sơ](B-ho-so.md) (F-015, F-016), [Gói cước](J-goi-cuoc.md) (F-074).

## 5. Một lượt xem

Từ lúc có hình tới lúc rời đi, những chuyện gì có thể xen vào?

```mermaid
flowchart LR
  A["Có hình (F-044)"] --> B{"Đang trực tiếp? (F-044)"}
  B -->|"Phải"| B1["Vào trực tiếp, không ghi vị trí (F-044)"] --> P
  B -->|"Không"| B2["Từ chỗ dừng hoặc từ đầu, ghi vị trí mỗi 10 giây (F-044)"] --> P
  P["Đang phát (F-044)"]
  P -->|"Tới điểm ngắt"| QC["Quảng cáo, xong thì phát tiếp; trailer không có (F-073)"]
  P -->|"Khoá máy, cuộc gọi, rút tai nghe"| D["Dừng; hết cuộc gọi hoặc bấm phát thì xem tiếp (F-044). Nội dung cần gói mà dừng quá 2 phút thì kiểm lại số máy trước (F-074)"]
  P -->|"Mạng yếu"| Y["Giữ hình cuối, tự tải tiếp (F-044)"]
  P -->|"Máy mất mạng"| O["Phát nốt phần tải sẵn; có mạng lại thì tự phát tiếp (F-044). Nội dung cần gói mà mất mạng quá 2 phút thì kiểm lại số máy trước (F-074). Đã đăng nhập thì mở được Tải xuống (F-043)"]
  P -->|"Máy khác vào xem thay"| M["Dừng, báo máy nào vừa xem; bấm Xem tiếp ở đây thì kiểm lại số máy (F-074)"]
  P -->|"Hết phiên, thiết bị bị gỡ"| KH["Dừng thứ khách không được xem, gồm cả phim miễn phí nhãn T16, T18, báo lý do, về chế độ khách. Hồ sơ trẻ em thì dừng mọi thứ, về màn đăng nhập (F-002)"]
  P -->|"Gói hết hạn"| GH["Xem hết phim, tập, trận, chương trình đang chiếu; kênh hết chương trình thì kiểm lại, không còn quyền thì Màn quyền xem (F-072)"]
  P -->|"Nội dung chuyển từ miễn phí sang cần gói"| CG["Dừng; khách được mời đăng nhập (F-011), chưa có gói phù hợp thì Màn quyền xem (F-072)"]
  P -->|"Hết phút xem thử"| XT["Màn chọn gói (F-103); hồ sơ trẻ em thì báo cần gói (F-016)"]
  P -->|"Bấm Thu nhỏ, rời app; kênh thì cả khi quay lại, sang tab khác trừ Shorts"| T{"Thu nhỏ được? (F-102)"}
  T -->|"Được"| W["Cửa sổ nhỏ, không có quảng cáo; quay lại app thì phát tiếp đúng chỗ (F-102)"]
  T -->|"Không, vẫn ở trong app"| VP["Vẫn phát trong app (F-102)"]
  T -->|"Không, đã rời app; hoặc mục tự thu nhỏ đang tắt"| R["Dừng, ghi vị trí; kênh và trận trực tiếp thì không ghi (F-044)"]
  W -->|"Hết nội dung"| WH["Tự phát tập kế đang bật thì phát phần kế ngay tại đây; hết hẳn, đang tắt, hoặc cần trả lời thì dừng ở hình cuối, quay lại app mới thấy màn kế (F-102)"]
  W -->|"Đóng, nội dung khác bắt đầu phát, đổi hồ sơ, đăng xuất"| R
  P -->|"Phim, sự kiện: quay lại, đổi tab. Kênh: sang tab Shorts"| R
  P -->|"Phim: tới đoạn chạy chữ cuối"| K{"Còn tập sau? (F-099)"}
  K -->|"Không: phim lẻ, tập cuối, tập sau chưa phát hành"| HP["Nội dung tương tự (F-040)"]
  K -->|"Còn"| TH["Thẻ Tập kế tiếp (F-099)"]
  TH -->|"Bấm thẻ, hoặc hết giờ đếm mà chưa tự sang đủ ba tập"| TS["Kiểm như phần 3 rồi phát tập sau; nhãn cao hơn tập đang xem và từ mức khoá thì hỏi mã (F-099, F-017)"]
  TH -->|"Hết giờ đếm, đã tự sang ba tập"| HOI["Hỏi còn xem không (F-099)"] -->|"Xem tiếp"| TS
  HOI -->|"Bấm Dừng, hoặc 60 giây không trả lời"| R2["Dừng, ghi vị trí (F-099, F-044)"]
  TH -->|"Huỷ, hoặc tự phát đang tắt mà không bấm"| HT["Hết tập: Xem tập sau, Xem từ đầu (F-099)"]
```

Đọc tiếp: [Trình phát](F-trinh-phat.md) (F-044, F-099, F-102), [Quảng cáo](I-quang-cao.md) (F-073), [Gói cước](J-goi-cuoc.md) (F-074, F-103). Shorts và phim ngắn có trình phát riêng, không có quảng cáo: [Shorts](H-shorts.md) (F-059, F-060).

## 6. Truyền hình

Kênh đang ở trạng thái nào, và về trực tiếp bằng cách nào?

```mermaid
stateDiagram-v2
  state "Chưa phát, có nút Phát (F-031)" as CHO
  state "Trực tiếp, đổi kênh vẫn là trực tiếp (F-031, F-035)" as TT
  state "Tua lại, trong vòng 2 giờ (F-034)" as TL
  state "Xem lại, 1 hoặc 3 ngày tuỳ kênh (F-033)" as XL
  state "Kênh mất tín hiệu (F-107)" as MT
  state "Máy mất mạng (F-107)" as MM
  state "Màn quyền xem (F-072)" as QX
  [*] --> CHO : Mở tab Truyền hình, mở đường dẫn (F-101)
  [*] --> TT : Bấm kênh trong lưới, banner, tìm kiếm, lời nhắc (F-031)
  CHO --> TT : Bấm Phát, được xem theo F-072
  CHO --> XL : Bấm Phát, đường dẫn tới chương trình đã phát
  TT --> TL : Tua lùi, bấm dừng
  TL --> TT : Về trực tiếp, đổi kênh
  TT --> XL : Bấm chương trình đã phát (F-032)
  TL --> XL : Bấm chương trình đã phát (F-032)
  XL --> TT : Về trực tiếp, đổi kênh, chương trình kế đang phát
  TT --> MT : Kênh không có hình
  TT --> MM : Máy không có mạng
  TT --> QX : Gói hết hạn, hết chương trình đang chiếu
  note right of TL : Về trực tiếp bằng nút Về trực tiếp, kéo hết sang phải, hoặc tới cho kịp. Tự bấm dừng rồi sang tab khác, app khác thì vẫn giữ chỗ dừng, quá 2 giờ thì phát từ mốc xa nhất (F-034)
  note right of MT : Có tín hiệu lại hoặc đổi kênh thì về trực tiếp, bấm chương trình đã phát thì xem lại. Đang tua lại hoặc xem lại thì phần đang xem vẫn chạy (F-107)
  note right of MM : Có mạng lại thì tự phát tiếp, đang trực tiếp thì ở trực tiếp, đang tua lại hoặc xem lại thì từ chỗ đang xem (F-107)
  note right of QX : Mua gói xong thì về trực tiếp (F-067)
  note right of XL : Hết chương trình thì kiểm lại quyền xem và nhãn độ tuổi rồi sang chương trình kế. Gói hết hạn hoặc đang tắt Tự phát tập kế thì không tự sang (F-033)
```

Đọc tiếp: [Truyền hình](D-truyen-hinh.md) (F-030 đến F-037, F-107). Rời tab và thu nhỏ: phần 5. Quyền xem kênh: phần 3. Kênh không cho tua thì không có Tua lại: F-034.

## 7. Sự kiện

Trang của một trận đấu đổi thế nào từ trước giờ tới sau khi kết thúc?

```mermaid
stateDiagram-v2
  state "Sắp diễn ra (F-056)" as SAP
  state "Đang diễn ra (F-056)" as DANG
  state "Vừa kết thúc (F-056)" as HET
  state "Đã có bản xem lại hoặc highlight (F-056, F-058)" as LAI
  state "Hoãn hoặc huỷ (F-056)" as HOAN
  [*] --> SAP : Mở trang khi chưa tới giờ (F-055, F-057, F-024)
  [*] --> DANG : Mở trang khi luồng phát đang mở
  [*] --> HET : Mở trang khi hết trận, chưa có bản nào
  [*] --> LAI : Mở trang khi hết trận, đã có bản xem lại hoặc highlight
  [*] --> HOAN : Mở trang khi trận đã hoãn hoặc huỷ
  SAP --> DANG : Hệ thống mở luồng phát, có thể sớm hơn giờ ghi
  SAP --> HOAN : Hoãn, huỷ, người đã đặt nhắc được báo (F-037)
  HOAN --> SAP : Trận hoãn có giờ mới
  DANG --> HOAN : Hoãn, huỷ giữa trận, dừng phát
  DANG --> HET : Hết trận, ai đang xem thì xem tới hết
  HET --> LAI : Hệ thống có bản xem lại hoặc highlight
  note right of SAP : Đặt nhắc (F-037), mua gói trước (F-072). Trận đổi giờ, hoặc quá giờ mà chưa có hình, thì vẫn ở trạng thái này
  note right of LAI : Xem lại từ đầu trận theo quyền xem (F-072), xem highlight (F-058). Đang xem mà bản xem lại hết hạn thì xem nốt, sau đó chỉ còn highlight
  note right of DANG : Có quyền thì phát ngay, mở từ đường dẫn thì chờ bấm (F-101). Chưa có quyền thì theo nút chính (F-072). Tua lại và về trực tiếp theo F-034
```

Đọc tiếp: [Thể thao](G-the-thao.md) (F-055 đến F-058), [Truyền hình](D-truyen-hinh.md) (nhắc lịch: F-037), [Gói cước](J-goi-cuoc.md) (F-072).

## 8. Xem thử tới mua gói

Hết phút xem thử thì mua gói ra sao, và mua xong thì xem tiếp từ đâu?

```mermaid
flowchart TD
  A["Bấm Xem thử; khách thì đăng nhập xong là vào luôn (F-103, F-002)"] --> L{"Còn phút? (F-103)"}
  L -->|"Vừa dùng hết ở máy khác, hồ sơ khác"| H
  L -->|"Còn"| P["Phát, có dải ghi số phút còn lại (F-103)"]
  P -->|"Quảng cáo (F-073), dừng, đang tải, mất mạng"| DG["Đồng hồ xem thử đứng (F-103)"] --> P
  P -->|"Rời đi"| GI["Số phút còn lại giữ theo tài khoản (F-103)"] -->|"Mở lại"| L
  P -->|"Bấm Mua gói trên dải"| G["Các gói; đóng lại mà còn phút thì xem thử tiếp (F-066, F-103)"]
  P -->|"Hết giờ"| H{"Hồ sơ trẻ em? (F-016)"}
  H -->|"Phải"| TE["Báo cần gói, không có màn mua (F-016)"]
  H -->|"Không"| CG["Màn chọn gói trên hình (F-103)"]
  CG -->|"Xem các gói khác"| G
  CG -->|"Đóng"| X["Trang nội dung, hoặc đầu trang giữ kênh vừa xem; nút chính theo F-072 (F-103)"]
  CG -->|"Nút mua có tên gói"| M["Xác nhận mua (F-067)"]
  G -->|"Chọn gói"| M
  M -->|"Đóng, chưa mua"| X
  M -->|"Tài khoản Apple giữ gói của tài khoản MyTV khác"| TK["Không mua được: chuyển tài khoản (F-009), mở Gói đăng ký của Apple (F-069)"]
  M -->|"Mua qua Apple"| K{"Kết quả? (F-067)"}
  K -->|"Người mua huỷ; Apple báo lỗi, máy chặn mua, mất mạng"| E["Chưa trừ tiền, vẫn ở màn Xác nhận mua, mua lại được (F-067)"]
  K -->|"Mất mạng khi đang trả tiền"| E8["App tự hỏi lại Apple (F-067)"] --> K
  K -->|"Chờ duyệt"| CD["Quản lý gói ghi Chờ duyệt; quá 24 giờ thì mua lại được (F-067, F-068)"] -->|"Được duyệt"| GN
  K -->|"Đã trả tiền"| GN{"MyTV đã ghi nhận? (F-067)"}
  GN -->|"Chưa"| CN["App tự kiểm lại, không phải mua lại (F-067)"] --> GN
  GN -->|"Rồi: phim, tập, xem lại, tua lại"| T1["Phát tiếp từ đúng giây đã dừng (F-103)"]
  GN -->|"Rồi: kênh, trận trực tiếp"| T2["Vào thẳng trực tiếp (F-103)"]
  GN -->|"Rồi: mua từ chỗ khác"| T3["Về chỗ cũ (F-067)"]
```

Đọc tiếp: [Gói cước](J-goi-cuoc.md) (F-103, F-066, F-067, F-068, F-069), [Hồ sơ](B-ho-so.md) (F-016).

## 9. Tải xuống

Một bản tải đi qua những trạng thái nào, từ lúc bấm tải tới lúc bị xoá?

```mermaid
stateDiagram-v2
  state "Chưa tải được (F-043)" as KHONG
  state "Bảng Tải xuống (F-043)" as BANG
  state "Đang chờ (F-043)" as CHO
  state "Đang tải (F-043)" as TAI
  state "Đã tạm dừng (F-043)" as DUNG
  state "Đã tải, còn hạn 48 giờ (F-043)" as XONG
  state "Sắp hết hạn, còn dưới 6 giờ, vẫn xem được (F-043)" as SAP
  state "Đã hết hạn, chưa xem được (F-043)" as HET
  [*] --> KHONG : Khách (F-011), chưa có gói phù hợp hoặc đang xem thử (F-066)
  KHONG --> BANG : Đăng nhập xong, được xem trọn (F-072)
  [*] --> BANG : Bấm tải, được xem trọn (F-072)
  BANG --> CHO : Bấm Tải, dùng dữ liệu di động thì hỏi trước (F-076)
  CHO --> TAI : Tới lượt
  TAI --> CHO : Mất mạng, mất Wi-Fi
  TAI --> DUNG : Bấm Tạm dừng, máy hết chỗ, lỗi
  DUNG --> CHO : Tiếp tục, Thử lại
  TAI --> [*] : Huỷ, kể cả khi đang chờ hay tạm dừng, nội dung thôi cho tải
  TAI --> XONG : Đủ 100%
  XONG --> SAP : Gần hết 48 giờ
  SAP --> XONG : Có mạng và gói còn hạn, gia hạn thêm 48 giờ
  SAP --> HET : Hết giờ, đang xem thì được xem hết lượt
  HET --> XONG : Có mạng và gói còn hạn, gia hạn thêm 48 giờ
  XONG --> [*] : Xoá, kể cả khi sắp hết hạn, đăng xuất (F-009), xoá hồ sơ (F-014), bản tải hỏng
  HET --> [*] : Xoá, nội dung thôi cho tải
  note right of XONG : Xem không cần mạng, không quảng cáo (F-073), mã khoá theo F-017. Hết phiên thì vẫn giữ trên máy, vào lại đúng tài khoản cũ thì xem tiếp, vào tài khoản khác thì bị xoá (F-009)
```

Đọc tiếp: [Phim và tải xuống](E-phim-tai-xuong.md) (F-043), [Tài khoản và đăng nhập](A-tai-khoan-dang-nhap.md) (đăng xuất: F-009), [Cài đặt và hỗ trợ](K-cai-dat-ho-tro.md) (chỉ tải bằng Wi-Fi: F-076).

## 10. Hồ sơ trẻ em và mã khoá

Trẻ vào hồ sơ của mình thì làm được gì, bị chặn ở đâu, và ra bằng cách nào?

```mermaid
flowchart TD
  A["Bật Hồ sơ trẻ em khi tạo hoặc sửa hồ sơ (F-013, F-014)"] --> B{"Tài khoản đã có mã khoá? (F-017)"}
  B -->|"Chưa"| C["Mời đặt mã khoá, chọn Để sau được (F-016)"] --> V
  B -->|"Rồi"| V["Chọn hồ sơ trẻ em (F-015)"]
  V --> H["Ba tab, chỉ có nội dung cho trẻ em, không quảng cáo, không mua gói; tắt app mở lại vẫn ở đây (F-016)"]
  V -->|"Vừa đăng nhập, đang dở việc không dành cho trẻ em (F-002)"| E1
  H -->|"Bấm phát"| Q{"Quyền xem? (F-072)"}
  Q -->|"Miễn phí, hoặc có gói phù hợp"| P["Phát (F-044)"]
  Q -->|"Cần gói, còn phút"| XT["Xem thử (F-103)"] -->|"Hết giờ"| E2
  Q -->|"Cần gói, hết phút"| E2["Báo nội dung này cần gói (F-016)"]
  H -->|"Bấm đường dẫn, thông báo của iOS"| L{"Dẫn tới đâu? (F-016)"}
  L -->|"Nội dung cho trẻ em"| Q
  L -->|"Nội dung khác, Mua gói, Thể thao, Shorts, phim ngắn, Cài đặt"| E1["Màn chặn (F-016)"]
  E1 & E2 -->|"Về trang chủ"| H
  E1 & E2 -->|"Đổi hồ sơ"| M
  H -->|"Hết phiên, máy bị gỡ"| HP["Dừng mọi nội dung, màn Nhập tài khoản không có Đóng (F-002)"]
  HP -->|"Đăng nhập xong, chọn hồ sơ trẻ em"| V
  HP -->|"Đăng nhập xong, chọn hồ sơ khác (F-015)"| M
  H -->|"Chạm ảnh đại diện, chọn hồ sơ khác (F-015)"| M{"Đã đặt mã khoá? (F-017)"}
  M -->|"Chưa"| R["Hồ sơ khác, từ đầu Trang chủ; vừa bị chặn một nội dung thì mở nội dung đó (F-015)"]
  M -->|"Rồi"| N["Nhập mã khoá; sai 5 lần thì chờ 5 phút (F-017)"]
  N -->|"Đúng"| R
  N -->|"Đóng"| CD["Chưa đổi, vẫn ở chỗ cũ (F-015)"]
  N -->|"Quên mã"| QM["Nhập mật khẩu tài khoản, chưa có mật khẩu thì OTP (F-017)"] -->|"Đặt mã mới"| R
```

Đọc tiếp: [Hồ sơ](B-ho-so.md) (F-013 đến F-017). Tắt Hồ sơ trẻ em và mở mục Khoá theo độ tuổi cũng phải nhập mã: F-014, F-017. Hồ sơ trẻ em bị xoá từ máy khác thì vào hồ sơ khác vẫn phải nhập mã: F-015. Mã khoá khi mở nội dung: phần 3.

## Bộ tài liệu

Mỗi nhóm có bốn file cùng tên. PRD nói vì sao làm, SRS nói app hoạt động ra sao, API nói app gọi hệ thống thế nào, test case nói kiểm ra sao.

| Nhóm | Tính năng | PRD | SRS | API | Test case |
|---|---|---|---|---|---|
| A. Tài khoản và đăng nhập | F-001 đến F-012 | [PRD](../product/prd/A-tai-khoan-dang-nhap.md) | [SRS](A-tai-khoan-dang-nhap.md) | [API](../api/A-tai-khoan-dang-nhap.md) | [Test case](../test-cases/A-tai-khoan-dang-nhap.md) |
| B. Hồ sơ | F-013 đến F-017 | [PRD](../product/prd/B-ho-so.md) | [SRS](B-ho-so.md) | [API](../api/B-ho-so.md) | [Test case](../test-cases/B-ho-so.md) |
| C. Trang chủ và khám phá | F-018 đến F-029 | [PRD](../product/prd/C-trang-chu-kham-pha.md) | [SRS](C-trang-chu-kham-pha.md) | [API](../api/C-trang-chu-kham-pha.md) | [Test case](../test-cases/C-trang-chu-kham-pha.md) |
| D. Truyền hình | F-030 đến F-037, F-106, F-107 | [PRD](../product/prd/D-truyen-hinh.md) | [SRS](D-truyen-hinh.md) | [API](../api/D-truyen-hinh.md) | [Test case](../test-cases/D-truyen-hinh.md) |
| E. Phim và nội dung theo yêu cầu | F-038 đến F-043, F-081, F-082, F-108, F-109 | [PRD](../product/prd/E-phim-tai-xuong.md) | [SRS](E-phim-tai-xuong.md) | [API](../api/E-phim-tai-xuong.md) | [Test case](../test-cases/E-phim-tai-xuong.md) |
| F. Trình phát | F-044 đến F-053, F-083, F-098, F-099, F-101, F-102 | [PRD](../product/prd/F-trinh-phat.md) | [SRS](F-trinh-phat.md) | [API](../api/F-trinh-phat.md) | [Test case](../test-cases/F-trinh-phat.md) |
| G. Thể thao | F-055 đến F-058 | [PRD](../product/prd/G-the-thao.md) | [SRS](G-the-thao.md) | [API](../api/G-the-thao.md) | [Test case](../test-cases/G-the-thao.md) |
| H. Shorts | F-059 đến F-061 | [PRD](../product/prd/H-shorts.md) | [SRS](H-shorts.md) | [API](../api/H-shorts.md) | [Test case](../test-cases/H-shorts.md) |
| I. Quảng cáo | F-073, F-110 | [PRD](../product/prd/I-quang-cao.md) | [SRS](I-quang-cao.md) | [API](../api/I-quang-cao.md) | [Test case](../test-cases/I-quang-cao.md) |
| J. Gói cước và thanh toán | F-066 đến F-069, F-072, F-074, F-103 | [PRD](../product/prd/J-goi-cuoc.md) | [SRS](J-goi-cuoc.md) | [API](../api/J-goi-cuoc.md) | [Test case](../test-cases/J-goi-cuoc.md) |
| K. Cài đặt và hỗ trợ | F-076, F-077 | [PRD](../product/prd/K-cai-dat-ho-tro.md) | [SRS](K-cai-dat-ho-tro.md) | [API](../api/K-cai-dat-ho-tro.md) | [Test case](../test-cases/K-cai-dat-ho-tro.md) |

Dùng chung cho mọi nhóm: [danh mục tính năng](../product/FEATURES.md), [yêu cầu chung](00-yeu-cau-chung.md), [quy ước API](../api/00-quy-uoc-chung.md), [cách kiểm](../test-cases/00-cach-kiem.md).
