# 05 Trình phát

Trình phát toàn màn hình, các bảng chọn, cử chỉ, tập kế tiếp, kênh trong trình phát, xem thử, quảng cáo, thu nhỏ.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `src/app/player/[id].tsx`
- `src/features/player/*`
- `src/components/MCVideoStage.tsx`, `ELTimeline.tsx`, `MCPlayOptions.tsx`, `src/stores/playback.ts`, `src/api/playback.ts`: được sửa và thêm, giữ nguyên mọi prop và hàm đang có vì nhóm 03, 04, 06 đang dùng cùng lúc
- `src/components/MCStageTouch.tsx`, `MCStageStrip.tsx`, `MCNextEpisode.tsx`, `MCTrial.tsx`, `MCSidePanel.tsx`, `MCAdBreak.tsx`, `MCAdPanel.tsx`, `MCAdBanner.tsx`
- `src/stores/playPrefs.ts` (tốc độ, âm thanh, phụ đề, chất lượng đã chọn), `src/api/ads.ts`, `src/types/player.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/F-trinh-phat.md`: F-044, F-045, F-046, F-047, F-048, F-049, F-050, F-051, F-052, F-053, F-083, F-098, F-099, F-101, F-102. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/F-trinh-phat.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/D-truyen-hinh.md`: F-035. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/D-truyen-hinh.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/I-quang-cao.md`: F-073, F-110. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/I-quang-cao.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/J-goi-cuoc.md`: F-103. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/J-goi-cuoc.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 05 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-6). Flow dùng các màn này: [nhóm F](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-11), [nhóm D](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-9), [nhóm I](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-14), [nhóm B](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-7), [nhóm J](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-15). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Phim": trình phát ngang `39224:2855`, `38450:2446`; phụ đề `39585:1023`, `38450:2989`; danh sách tập `38450:2768`; độ sáng `38450:2802`; âm lượng `38450:2825`; tốc độ `38450:2848`; tuỳ chọn khác `38450:3052`; xem thử `38524:7072`.
- Kênh toàn màn hình, file Figma "Truyền hình": `40417:28501`, `40417:28539`; phụ đề `40386:757`; phóng to `40549:4578`.
- Ảnh có sẵn: `.checks/figma/player-land.png`, `tv-land.png`.

## Màn

- `/player/[id]`: nền đen, `MCVideoStage full`. Nội dung đang phát ở `usePlayback.now` có cùng id thì tiếp tục đúng giây; khác thì lấy `sourceOf(id, episode)` rồi qua `usePlayGate().play` (`trial=1` là vào xem thử luôn; có phần đã xem thì từ chỗ dừng kèm TB-044-01 và nút Xem từ đầu). Nguồn không có trong `sourceOf` (trailer, highlight) thì nơi gọi đã `start` trước. Thoát thì về trang trước và phim vẫn phát tiếp tại chỗ nếu trang trước là trang của nội dung đó.
- iPhone cầm dọc thì hình xoay ngang trong app thật. Trên web hãy kiểm bằng `--size land`; ở cỡ dọc hình nằm giữa, các nút vẫn dùng được.
- Lớp điều khiển ngang: hàng trên có nút Thoát, tên nội dung và dòng phụ, bên phải là Khoá màn hình, Phóng to, PiP, Tuỳ chọn; giữa là lùi 10, phát, tới 10; dưới là thanh thời gian rồi hàng nút có chữ: Âm thanh và phụ đề, Tốc độ, Chất lượng, Tập kế tiếp, Danh sách tập; kênh thì là Kênh trước, Kênh sau, Danh sách kênh, Lịch phát sóng, Về trực tiếp (F-035). Hàng dưới dùng nút kính `dense`, cách mép an toàn `space[4]`, đọc được trên cảnh sáng nhờ `ELScrim` trên và dưới thay cho màng tối phủ cả hình.
- Mỗi bảng chọn là `ELGlassSheet`; ở ngang thì mở ở cạnh phải, cao hết màn, rộng tối đa 380: tốc độ (0,5x tới 2x), chất lượng (mức gói không có thì bấm vào hiện TB-072-07), âm thanh và phụ đề hai cột có Cài đặt phụ đề, danh sách tập dùng `MCEpisodeList onMedia`, kênh dùng `MCChannelList onMedia`, lịch dùng `MCProgramList onMedia`. Hai component sau và `MCEpisodeList` do nhóm khác viết cùng lúc: dùng đúng prop, chúng tự có nội dung khi nhóm kia xong. Nếu `ELGlassSheet` chưa mở được ở cạnh phải thì viết `SFSidePanel` trong `features/player` dựa trên `ELGlassSurface`.
- `MCPlayOptions`: nút ba chấm dùng khi xem tại chỗ, mở bảng "Tuỳ chọn" gồm bốn dòng: Âm thanh và phụ đề, Tốc độ, Chất lượng, Chia sẻ, mỗi dòng ghi giá trị đang chọn. Nhóm 03, 04, 06 gọi component này.
- Độ tuổi và cảnh báo nội dung (F-053): đầu phim hiện tag độ tuổi cùng chữ cảnh báo 5 giây ở góc trái trên rồi mờ đi; sau đó tag hiện cùng các nút. Đây là nơi duy nhất trong app có tag độ tuổi.
- Khoá màn hình (F-047): mọi nút ẩn, chỉ còn nút Mở khoá, chạm hai lần để mở.
- Cử chỉ (F-045) bằng `react-native-gesture-handler`: chạm đúp hai bên để tua, kéo dọc trái chỉnh độ sáng, phải chỉnh âm lượng, có thanh chỉ báo; mọi cử chỉ đều có nút thay thế.
- Tập kế tiếp (F-099): gần hết tập thì có thẻ đếm ngược; màn hết phim có gợi ý; hỏi "Bạn còn xem không?" theo SRS.
- Xem thử (F-103): dải nhỏ "Xem thử, còn 8 phút" ở góc, gần hết thì nhắc, hết thì `MCAccessPanel` với câu TB-072-02 và nút tới thẳng gói.
- Quảng cáo (F-073, F-110): lớp quảng cáo trước phim cho người chưa có gói, có "Quảng cáo 1/2", đếm ngược, nút Bỏ qua, nút Thông tin quảng cáo mở bảng và luồng báo cáo. Mở được bằng `?ad=1`; mặc định tắt để không vướng nhóm khác.
- PiP (F-102): khung thu nhỏ là của iOS, app chỉ cần nút PiP, trạng thái đang thu nhỏ trên trang và các câu báo theo SRS.
- Lỗi phát, mạng yếu, mất mạng, chất lượng tự giảm theo bảng ER-044, TB-044. Kiểm bằng `--net error|offline|slow`.
- Bàn phím rời theo SRS chỉ làm trên web nếu gọn; bỏ được thì ghi vào báo cáo.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/player/ttl_hau-due-mat-troi?episode=5` `--as vip`: phát, nút tự ẩn sau 3 giây, chạm thì hiện lại, tua, đổi tốc độ, đổi phụ đề, thoát.
2. Danh sách tập → Tập 6 → phát Tập 6 → Tập kế tiếp → Tập 7.
3. `/player/chn_vtv3` → Danh sách kênh → HTV7 → phát HTV7; Kênh trước, Kênh sau; Lùi 10 giây → Về trực tiếp.
4. `--as free` `/player/ttl_khanh-khanh-nhat-thuong?trial=1` → dải xem thử; hết giờ (dùng `eval` để đặt `position`) → Màn quyền xem → Mua gói → trang gói.
5. Khoá màn hình → mọi nút mất → mở khoá.
6. Tua tới gần hết bằng thanh thời gian → thẻ tập kế tiếp đếm ngược → Huỷ → màn hết tập.
7. `?ad=1` → Bỏ qua → vào phim; Thông tin quảng cáo → Báo cáo → gửi.
8. Chia sẻ → câu "Đã sao chép đường dẫn." trên web.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-044 Điều khiển cơ bản

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 044-1 | Trình phát trên trang (dọc) | Đang tải, đang phát, đang dừng, lớp điều khiển, bảng Tuỳ chọn, đang kéo thanh thời gian, mạng yếu, mất mạng còn phần tải sẵn, lỗi | Chưa: đã thấy mọi trạng thái, trừ mất mạng còn phần tải sẵn vì bản mẫu không có phần tải sẵn | Đạt |
| 044-2 | Trình phát toàn màn hình (ngang) | Như trên, thêm nút Xem từ đầu, hết nội dung; mỗi loại nội dung ở FR-044-13 một bản lớp điều khiển | Chưa: các trạng thái đều đã thấy với phim và kênh; chưa chụp riêng lớp điều khiển của sự kiện, trailer, highlight | Đạt (đã sửa: chữ 1,5 lần trên iPhone SE, dải báo và hàng nút đè lên nút giữa hình) |
| 044-3 | Màn khoá của iOS | Đang phát, đang dừng, đang có quảng cáo | Chưa: màn khoá của iOS, cần chạy trên iPhone thật | Chưa: màn khoá của iOS, cần iPhone thật |
| 044-iPad | Bản iPad | Trên iPad, nút và chữ giữ cỡ như iPhone, thanh thời gian kéo dài theo bề rộng. | Đạt | Đạt |

### F-045 Cử chỉ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 045-1 | Trình phát toàn màn hình | Đang lùi, đang tới có tổng số giây, đang ở trực tiếp, thanh độ sáng, thanh âm lượng, hướng dẫn lần đầu | Đạt | Đạt |
| 045-2 | Trình phát trên trang | Đang lùi, đang tới có tổng số giây | Chưa: đã thấy đang tới 10 giây; chưa chụp đang lùi trên trang | Đạt |

### F-046 Tốc độ phát

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 046-1 | Bảng Tốc độ | Đang ở 1x, đã đổi mức | Đạt | Đạt |
| 046-2 | Lớp điều khiển | Nút Tốc độ ghi mức đang dùng khi khác 1x | Đạt | Đạt |
| 046-iPad | Bản iPad | Trên iPad và khi iPhone nằm ngang, bảng mở cạnh nút, không phủ kín hình. iPhone dọc thì bảng trượt lên từ đáy. | Đạt | Đạt |

### F-047 Khoá màn hình

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 047-1 | Trình phát toàn màn hình | Vừa khoá, đang khoá, hiện nút Mở khoá, đang giữ để mở, đang khoá mà có quảng cáo hoặc lỗi, đang khoá mà có dải nhắc lịch hoặc dải xem thử | Chưa: đã thấy mọi trạng thái, trừ dải nhắc lịch khi đang khoá | Chưa: vừa khoá, nút Mở khoá, dải xem thử, lỗi đạt; chưa thấy đang giữ để mở, dải nhắc lịch, đang khoá mà có quảng cáo |

### F-048 Chọn tập trong trình phát

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 048-1 | Danh sách tập trong trình phát | Đang tải, có tập đang phát, có tập cần gói, có tập chưa phát hành, chỉ có tập đã tải, không tải được | Chưa: đã thấy có tập đang phát; chưa thấy đang tải, tập cần gói, tập chưa phát hành, chỉ có tập đã tải, không tải được | Chưa: chưa thấy chỉ có tập đã tải; còn lại đạt |
| 048-iPad | Bản iPad | iPhone và iPad đều mở danh sách ở một bên, rộng không quá nửa màn hình; phần còn lại vẫn thấy phim. | Đạt | Đạt |

### F-049 Chọn âm thanh và phụ đề

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 049-1 | Bảng Âm thanh và phụ đề | Đủ lựa chọn, chỉ có âm thanh, chỉ có phụ đề, có giọng AI, đang đổi, không đổi được | Chưa: đã thấy đủ lựa chọn, có giọng AI, chỉ có phụ đề; chưa thấy chỉ có âm thanh, đang đổi, không đổi được | Chưa: chưa thấy chỉ có âm thanh; còn lại đạt |
| 049-2 | Trình phát | Phụ đề một dòng và hai dòng, khi lớp điều khiển ẩn và khi hiện, khi có thẻ Tập kế tiếp; báo tính năng thử nghiệm | Đạt | Đạt |
| 049-iPad | Bản iPad | Bảng không phủ kín hình khi iPhone nằm ngang và trên iPad. iPhone dọc thì bảng trượt lên từ đáy. | Đạt | Đạt |

### F-050 Phóng to hình khi xem phim

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 050-1 | Trình phát toàn màn hình | Vừa khung, đầy màn, đang phóng to và kéo; mỗi mức có và không có phụ đề | Chưa: đã thấy vừa khung, đầy màn, có và không có phụ đề; chưa thử chụm phóng to rồi kéo | Chưa: vừa khung, đầy màn đạt; chưa thử chụm phóng to rồi kéo |
| 050-iPad | Bản iPad | Trên iPad màn hình cao hơn nên viền đen nằm trên và dưới; đầy màn thì cắt hai bên hình. | Đạt | Đạt |

### F-051 Phóng to hình khi xem truyền hình

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 051-1 | Trình phát kênh toàn màn hình | Vừa khung, đầy màn, đang phóng to và kéo; đầy màn khi mở danh sách kênh | Chưa: đã thấy vừa khung, đầy màn, đầy màn khi mở danh sách kênh; chưa thử chụm phóng to rồi kéo | Chưa: vừa khung, đầy màn, đầy màn có danh sách kênh đạt; chưa thử chụm phóng to rồi kéo |

### F-052 Xoay ngang tự động

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 052-1 | Trình phát | iPhone dọc, iPhone ngang; iPad dọc, iPad ngang; iPad chia đôi: nửa màn hình, một phần ba màn hình, cửa sổ nhỏ nhất | Chưa: bố cục iPhone dọc, ngang, iPad dọc, ngang đã thấy; iPad chia đôi và xoay thật chưa thử | Chưa: iPhone, iPad dọc và ngang đạt; chia đôi iPad và xoay thật không thử được trên web |

### F-053 Logo, nhãn độ tuổi, cảnh báo nội dung

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 053-1 | Trình phát | Có nhãn và logo, đang hiện cảnh báo, đang hiện cảnh báo cùng lớp điều khiển, có lớp điều khiển, phim không có cảnh báo, nhãn ở góc phải; dọc và ngang, iPhone và iPad | Chưa: đã thấy nhãn, logo, cảnh báo ở iPhone và iPad, phim không có cảnh báo; chưa thấy nhãn ở góc phải | Chưa: nhãn, logo, cảnh báo, phim không có cảnh báo đạt; chưa thấy nhãn ở góc phải |

### F-083 Giữ âm thanh và phụ đề giữa các tập

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 083-1 | Trình phát | Bốn câu báo khi thiếu loại đã chọn; đặt dưới hàng nhãn độ tuổi, không che phụ đề | Đạt | Đạt |

### F-098 Chọn chất lượng hình

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 098-1 | Bảng Chất lượng | Tự động có ghi mức đang phát, mức cố định, mức cần gói cao hơn, mức vượt giới hạn dữ liệu di động | Chưa: đã thấy Tự động (720p), mức cần gói cao hơn, câu báo "Đang phát ở 480p."; chưa chụp bảng khi đang chọn mức cố định; mức vượt giới hạn dữ liệu di động cần thư viện đọc loại mạng | Chưa: Tự động, mức cố định, mức cần gói đạt; chưa có mức vượt giới hạn dữ liệu di động (cần đọc loại mạng) |
| 098-2 | Trình phát | Dải hỏi chuyển về Tự động, câu báo không đổi được | Chưa: đã thấy dải hỏi chuyển về Tự động; chưa thấy câu báo không đổi được | Đạt |
| 098-iPad | Bản iPad | Bảng không phủ kín hình khi iPhone nằm ngang và trên iPad. iPhone dọc thì bảng trượt lên từ đáy. | Chưa: đã thấy iPhone ngang và dọc; iPad chưa mở bảng Chất lượng, mới thấy bảng Âm thanh và phụ đề dùng cùng khung | Đạt |

### F-099 Tập kế tiếp

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 099-1 | Trình phát | Thẻ có đếm ngược, thẻ không đếm ngược, thẻ khi có phụ đề, hỏi còn xem không, hết tập, hết tập cuối, tập sau chưa phát hành, tập sau chưa tải xuống | Chưa: đã thấy thẻ có và không đếm ngược, thẻ khi có phụ đề, hỏi còn xem không, hết tập, hết tập cuối; chưa thấy tập sau chưa phát hành, tập sau chưa tải | Chưa: chưa thấy tập sau chưa tải xuống; còn lại đạt |
| 099-iPad | Bản iPad | Trên trang, thẻ thu gọn còn tên tập và hai nút. | Đạt | Đạt |

### F-101 Chia sẻ phim, kênh

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 101-1 | Trang nội dung mở từ đường dẫn | Xem được, cần đăng nhập, cần gói, không còn, quá hạn xem lại, mất mạng | Chưa: đã thấy xem được, gói hết hạn, không còn, mất mạng; chưa thấy cần đăng nhập, quá hạn xem lại | Chưa: xem được, cần đăng nhập, không còn, mất mạng đạt; chưa thấy quá hạn xem lại |
| 101-2 | Trình phát | Đang mở bảng chia sẻ, iPhone và iPad | Chưa: web chỉ có câu "Đã sao chép đường dẫn.", đã thấy ở iPhone và iPad; bảng chia sẻ là của iOS, cần chạy trên máy thật | Chưa: web chỉ có câu "Đã sao chép đường dẫn." (đạt); bảng chia sẻ của iOS cần máy thật |

### F-102 Xem thu nhỏ (PiP)

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 102-1 | Cửa sổ nhỏ | Đang phát, đang dừng, có phụ đề, kênh trực tiếp, đang tải lại, dừng ở hình cuối | Chưa: cửa sổ nhỏ là của iOS, cần trình phát thật | Chưa: cửa sổ nhỏ là của iOS, cần trình phát thật |
| 102-2 | Trang trong app khi có cửa sổ nhỏ | Chỗ trình phát ghi Đang phát trong cửa sổ nhỏ; trang khác có cửa sổ nhỏ nằm trên; iPhone, iPad, iPad chia đôi | Chưa: đã thấy chỗ trình phát ghi Đang phát trong cửa sổ nhỏ ở iPhone, iPad; cửa sổ nhỏ nằm trên trang khác là của iOS; iPad chia đôi chưa thử | Chưa: chỗ trình phát ghi Đang phát trong cửa sổ nhỏ đạt ở iPhone, iPad; cửa sổ nhỏ trên trang khác và chia đôi iPad cần máy thật |

### F-035 Đổi kênh ngay trong trình phát

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 035-1 | Trình phát kênh toàn màn hình | Lớp điều khiển có bốn nút, hai nút chuyển kênh đang tắt, đang chờ kênh mới có tên và logo, dải tên kênh, lời mời đăng nhập, Màn quyền xem | Chưa: đã thấy bốn nút, đang chờ kênh mới, dải tên kênh; chưa thấy hai nút chuyển kênh tắt, lời mời đăng nhập, Màn quyền xem của kênh; lúc chờ kênh có tên, chưa có logo | Đạt (đã sửa: Kênh trước, Kênh sau theo nhóm đang chọn; nút Về trực tiếp; nhãn Xem lại có giờ và ngày) |
| 035-2 | Bảng kênh | Đang tải, có kênh đang phát, có kênh cần gói, không tải được | Chưa: đã thấy có kênh đang phát; chưa thấy đang tải, kênh cần gói, không tải được | Đạt |
| 035-3 | Bảng lịch | Đang tải, đủ bốn trạng thái chương trình, không tải được | Chưa: đã thấy đủ chương trình; chưa thấy đang tải, không tải được | Chưa: đang tải, lỗi, đang phát, sắp phát, xem lại được đạt; chưa thấy chương trình quá hạn xem lại |
| 035-iPad | Bản iPad | iPad cầm dọc cũng mở bảng ở một bên. Có bàn phím rời thì giữ Command và bấm mũi tên lên là Kênh trước, Command và mũi tên xuống là Kênh sau; bấm riêng mũi tên lên, xuống thì chỉnh âm lượng theo F-045. | Chưa: bảng ở một bên đã thấy khi cầm dọc và ngang; phím Command với mũi tên chưa thử | Chưa: bảng ở một bên đạt; phím Command với mũi tên chưa thử |

### F-073 Quảng cáo

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 073-1 | Trình phát trên trang (dọc) | Đang chờ quảng cáo, quảng cáo đang đếm ngược tới Bỏ qua, đã có nút Bỏ qua, quảng cáo 1 trên 2, quảng cáo đang dừng, mất mạng | Đạt | Chưa: đang chờ, đếm ngược, Bỏ qua, 1 trên 2, đang dừng, mất mạng đạt ở trình phát cầm dọc (đã sửa: khách không có quảng cáo); chưa thử trong khung hình trên trang phim |
| 073-2 | Trình phát toàn màn hình (ngang) | Như trên | Chưa: đã thấy nút Bỏ qua, 1 trên 2, đang dừng, mất mạng, đếm ngược (khi khoá màn hình); chưa thấy đang chờ | Đạt |
| 073-3 | Cửa sổ nhỏ | Nội dung đang phát, không có quảng cáo | Chưa: cửa sổ nhỏ là của iOS | Chưa: cửa sổ nhỏ là của iOS |
| 073-4 | Trang chủ, trang truyền hình, trang phim | Chỗ banner đang chờ, có banner, chỗ banner để trống, banner ghim ở đáy có nút Đóng, không có banner | Chưa: component MCAdBanner đã xem ở trang thử (có banner, để trống, nút Đóng, không có banner); chưa gắn vào trang chủ, truyền hình, phim | Chưa: có banner và để trống đạt; chưa thấy đang chờ, banner ghim đáy có nút Đóng |
| 073-5 | Trang của người quảng cáo, mở trong app | Đang tải, đã mở, không mở được | Chưa: thiếu thư viện mở trang trong app, nút Tìm hiểu thêm đang mở trình duyệt và chưa bấm thử | Chưa: chưa bấm thử Tìm hiểu thêm |
| 073-iPad | Bản iPad | Trên iPad, banner rộng theo cột nội dung, giữ đúng tỷ lệ ảnh. Xoay máy hoặc chia đôi màn hình thì banner đổi cỡ theo, nút Bỏ qua và nút Đóng luôn nằm trọn trong màn hình. | Chưa: đã thấy banner và nút Bỏ qua ở iPad; chia đôi màn hình chưa thử | Chưa: banner, đếm ngược Bỏ qua ở iPad đạt; chia đôi màn hình không thử được |

### F-110 Thông tin và báo cáo quảng cáo

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 110-1 | Bảng Quảng cáo | Mở từ quảng cáo video khi cầm dọc, khi toàn màn hình ngang, mở từ banner | Đạt | Đạt |
| 110-2 | Đơn vị quảng cáo | Đang tải, có thông tin, chưa có thông tin | Chưa: đã thấy có thông tin và chưa có thông tin; chưa thấy đang tải | Chưa: có thông tin đạt; chưa thấy đang tải, chưa có thông tin |
| 110-3 | Báo cáo quảng cáo | Chưa chọn, đã chọn nhiều lý do, đang nhập Lý do khác có bàn phím (dọc và ngang), đang gửi, lỗi mạng, lỗi hệ thống | Chưa: đã thấy chưa đủ và đã chọn nhiều lý do, ô Lý do khác; bàn phím iOS, đang gửi, lỗi mạng, lỗi hệ thống chưa thấy | Chưa: Lý do khác, lỗi hệ thống đạt; chưa thấy đang gửi, lỗi mạng, bàn phím iOS |
| 110-4 | Sau khi gửi | Câu cảm ơn trên trình phát, câu cảm ơn trên trang có chỗ banner để trống | Đạt | Đạt |
| 110-iPad | Bản iPad | Trên iPad, bảng hiện trong một khung ở giữa. Dùng bàn phím rời thì Tab chuyển lý do, phím cách để chọn, Return để gửi. | Chưa: đã thấy khung ở giữa; phím Tab, phím cách, Return chưa thử | Chưa: khung giữa màn đạt; phím Tab, phím cách, Return chưa thử |

### F-103 Xem thử

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 103-1 | Trình phát trên trang (dọc) | Dải xem thử, phút cuối, hết giờ, hết giờ ở hồ sơ trẻ em, kênh sau khi đóng màn chọn gói | Chưa: đã thấy dải xem thử, phút cuối, hết giờ; hồ sơ trẻ em trên trang và kênh sau khi đóng màn chọn gói chưa thấy | Chưa: dải, phút cuối, hết giờ, hồ sơ trẻ em đạt; chưa thấy kênh sau khi đóng màn chọn gói trên trang |
| 103-2 | Trình phát toàn màn hình (ngang) | Dải trong 5 giây đầu, dải cùng lớp điều khiển, phút cuối, hết giờ với phim, hết giờ với kênh | Đạt | Đạt |
| 103-3 | Phim ngắn nhiều tập (dọc, đầy màn hình) | Dải xem thử, sang tập sau, hết giờ giữa tập | Chưa: màn của nhóm Shorts, chưa kiểm ở đây | Chưa: màn của nhóm Shorts |
| 103-4 | Hồ sơ trẻ em | Dải không có nút, hết giờ | Đạt | Đạt |
| 103-iPad | Bản iPad | Trên iPad, màn chọn gói nằm trong một khung giữa hình, không phủ kín hình. | Đạt | Đạt |
