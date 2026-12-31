# 03 Truyền hình

Tab Truyền hình, trang kênh, lịch phát sóng, xem lại, tua lại, kênh yêu thích, nhắc lịch.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `(tabs)/(tv)/tv`, `(tabs)/(home,tv,movies,sports,shorts)/channel/[id]`, `channel-schedule/[id]`, `favorite-channels`
- `src/features/tv/*`
- `src/components/MCChannelList.tsx`, `src/components/MCProgramList.tsx` (khung đã có sẵn prop; nhóm 05 dùng lại trong trình phát nên giữ nguyên prop)
- `src/api/channels.ts`, `src/api/schedule.ts`, `src/types/tv.ts`, `src/stores/tv.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/D-truyen-hinh.md`: F-030, F-031, F-032, F-033, F-034, F-036, F-037, F-106, F-107. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/D-truyen-hinh.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 03 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-4). Flow dùng các màn này: [nhóm D](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-9). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Truyền hình": trang kênh `40417:19136`, `40417:22501`, `40417:18180`; lịch phát sóng `40417:24810`, `40417:25337`; xem lại `40417:25483`, `40417:26061`, `40417:26653`; Kênh của bạn `40417:28269`; nhắc lịch `40808:4758`; mất tín hiệu `38443:4`; icon trực tiếp `40265:438`.
- Ảnh có sẵn: `.checks/figma/tv-channel.png`, `tv-channel2.png`, `tv-kenhcuaban.png`.

## Màn

- `/tv` (tab): `TPStage` với `header` là `MCAppHeader`. Trên cùng là `MCVideoStage` của kênh xem gần nhất, chưa phát, có nút Phát; khách mới thì là kênh miễn phí. Dưới hình là một dòng trạng thái: Trực tiếp có chấm đỏ, Tua lại kèm chậm bao lâu, Xem lại kèm giờ và ngày; tên kênh, tên chương trình, nút yêu thích, nút "Về trực tiếp" khi không ở trực tiếp. Rồi `ELGlassTabs` hai mục "Danh sách kênh" và "Lịch phát sóng", hai phần cuộn riêng.
- Danh sách kênh (`MCChannelList`): hàng chip nhóm kênh (Yêu thích, Tất cả, VTV, Thể thao, Thiếu nhi, Địa phương), lưới ba cột trên iPhone. Ô kênh là khối `bg-layer-2` bo 12, logo căn giữa trong khung cố định; kênh chưa có logo thì tên kênh `headline`. Dưới ô là tên chương trình đang phát một dòng và vạch mảnh phần đã phát. Kênh đang xem có viền và chữ "Đang xem". Giữ hoặc nút sao để thêm yêu thích.
- Bấm kênh thì phát ngay tại chỗ qua `usePlayGate().play`; kênh cần gói thì `cover` hiện trên hình, đóng lại thì kênh trước phát tiếp.
- Lịch phát sóng (`MCProgramList`): hàng chọn ngày (`T4 30/12`), danh sách theo giờ, bốn trạng thái chương trình: đã phát xem lại được, đang phát (đậm, có vạch tiến độ), sắp phát (nút chuông nhắc), không cho xem lại (mờ, có chữ lý do). Mở ra thì cuộn sẵn tới chương trình đang phát.
- Tua lại tới hai giờ bằng thanh thời gian của `MCVideoStage`. Xem lại dùng nguồn `kind: 'replay'` với cùng id kênh. Hết chương trình thì tự sang chương trình kế (FR-033-09).
- `/channel/[id]`: cùng màn như tab, có nút quay lại thay đầu trang chung, dùng khi mở từ ngoài tab. Viết một `SFChannelPage` cho cả hai.
- `/channel-schedule/[id]`: lịch đầy đủ của một kênh, `TPPage`.
- `/favorite-channels`: danh sách kênh yêu thích, sắp lại thứ tự, bỏ yêu thích có Hoàn tác, màn trống. Sắp thứ tự bằng nút lên, xuống trong chế độ Sửa để VoiceOver dùng được.
- Nhắc lịch (F-037): bấm chuông thì hỏi quyền thông báo lần đầu bằng `ask`, rồi `showToast`. Trạng thái từ chối quyền theo SRS.
- Phụ đề AI (F-106) và báo gián đoạn (F-107) theo SRS; gián đoạn mở bằng kênh mẫu "Kênh Thiếu nhi" thêm trạng thái ở `api/channels.ts`.
- `useFocusEffect`: rời trang thì `usePlayback.stop()`, trừ khi vừa mở toàn màn hình.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/tv` → bấm HTV7 → phát, dòng trạng thái ghi Trực tiếp → Lùi 10 giây → ghi Tua lại → Về trực tiếp.
2. `/tv` → tab Lịch phát sóng → bấm chương trình đã phát → ghi Xem lại kèm giờ → Về trực tiếp.
3. `--as free`: `/tv` → bấm SCTV15 → Màn quyền xem → Đóng → kênh trước phát tiếp; bấm lại → Xem thử 15 phút → phát.
4. `--as guest`: bấm SCTV15 → lời mời đăng nhập.
5. Trên hình → Toàn màn hình → `/player/chn_…` → thoát → về đúng chỗ, vẫn đang phát.
6. Yêu thích một kênh → chip Yêu thích có kênh đó → `/favorite-channels` có kênh đó.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-030 Danh sách kênh

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 030-1 | Danh sách kênh | Đang tải, có đủ kênh, có nhóm Kênh truyền hình của bạn, khách, hồ sơ trẻ em, hồ sơ không có kênh, không tải được, mất mạng có danh sách cũ | Đạt | Đạt |
| 030-2 | Thẻ kênh | Miễn phí, cần gói, xem lại được, đã lưu, đang chọn, đang chạy hình, không có tên chương trình, không có logo | Đạt | Đạt |
| 030-iPad | Bản iPad | iPhone xếp ba cột. iPad cầm dọc và khi chia đôi màn hình thì số cột tăng theo bề rộng. iPad cầm ngang thì trình phát và lưới kênh ở bên trái, lịch phát sóng (F-032) ở bên phải, thấy cùng lúc. | Chưa: cầm dọc và cầm ngang đạt; chia đôi màn hình chưa kiểm, cần iPad thật | Chưa: cầm dọc và cầm ngang đạt; chia đôi màn hình cần iPad thật |

### F-031 Xem kênh trực tiếp

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 031-1 | Đầu trang Truyền hình | Kênh gần nhất chưa phát, có nút quay lại khi mở từ ngoài tab, kênh miễn phí cho người mới, đang tải kênh, trực tiếp, tua lại, xem lại, xem thử, lời mời đăng nhập, Màn quyền xem còn và hết phút xem thử, lỗi phát | Đạt | Đạt (đã sửa: dòng trạng thái tràn ở chữ lớn) |
| 031-2 | Trình phát kênh toàn màn hình | Trực tiếp có và không có lớp điều khiển, tua lại có và không có lớp điều khiển, xem lại có và không có lớp điều khiển | Đạt | Đạt |
| 031-iPad | Bản iPad | Trên iPad cầm ngang, trình phát ở phía trên cột bên trái, không chiếm cả bề ngang màn hình. Toàn màn hình trên iPad theo F-052. | Đạt | Đạt |

### F-032 Lịch phát sóng

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 032-1 | Lịch phát sóng | Đang tải, hôm nay, ngày đã qua, ngày sắp tới, ngày không có lịch, kênh không có lịch, lịch của kênh khác, nút Về trực tiếp đang nổi, không tải được, mất mạng có lịch đã lưu | Đạt | Đạt (đã sửa: về Hôm nay cuộn tới chương trình đang phát; câu báo lịch đã lưu không trôi khi cuộn; nút Về trực tiếp không đè ngày trống; hồ sơ trẻ em bị chặn theo ER-016-01) |
| 032-2 | Dòng chương trình | Đã phát xem lại được, đã phát không xem lại được, đang phát, sắp phát chưa đặt nhắc, sắp phát đã đặt nhắc, đang xem, tên dài hai dòng | Đạt | Đạt |
| 032-iPad | Bản iPad | Trên iPad cầm ngang, lịch luôn hiện ở cột bên phải, không phải chọn mục. | Đạt | Đạt |

### F-033 Xem lại chương trình đã phát

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 033-1 | Trình phát kênh, trên trang và toàn màn hình | Mở từ đường dẫn chưa phát, đang xem lại, đang dừng, vừa hết hạn, vừa sang chương trình kế tiếp, vừa về trực tiếp, hỏi còn xem không, bản xem lại chưa có, không phát được | Đạt | Đạt (đã sửa: đường dẫn kênh ngoài danh sách trẻ em bị chặn theo ER-016-01) |
| 033-2 | Đầu lịch phát sóng | Kênh 1 ngày, kênh 3 ngày, kênh không có xem lại | Đạt | Đạt |

### F-034 Tua lại kênh đang phát

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 034-1 | Trình phát kênh, trên trang và toàn màn hình | Trực tiếp, đang kéo có giờ và tên chương trình, tua lại, đang dừng, ở mốc xa nhất, kênh chưa đủ 2 giờ, kênh không cho tua, không tải được đoạn vừa tua tới | Đạt | Đạt |

### F-036 Kênh yêu thích

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 036-1 | Nút lưu kênh, trong trình phát và trên thẻ kênh | Chưa lưu, đã lưu | Đạt | Đạt |
| 036-2 | Nhóm Kênh truyền hình của bạn | Một kênh, nhiều kênh, đang sắp xếp, đang kéo một kênh, đang lưu thứ tự, không lưu được | Chưa: không có trạng thái đang kéo, vì xếp bằng nút lên xuống như mục Màn; các trạng thái còn lại đạt | Chưa: chưa có trạng thái đang kéo vì xếp bằng nút lên xuống; các trạng thái còn lại đạt |

### F-037 Nhắc lịch chương trình

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 037-1 | Nút hình chuông | Chưa đặt, đã đặt; ở dòng chương trình và ở sự kiện | Đạt | Đạt |
| 037-2 | Màn Lời nhắc của bạn | Có một lời nhắc, nhiều lời nhắc, có sự kiện đã hoãn, trống, iOS đang tắt thông báo, mục Nhắc lịch đang tắt, hỏi xoá tất cả | Đạt | Đạt |
| 037-3 | Hộp và dải báo | Nói lý do trước khi iOS hỏi quyền, iOS đang tắt thông báo, mục Nhắc lịch đang tắt, còn dưới 5 phút, tới giờ khi app đang mở, đổi giờ, dời sát giờ, bị bỏ khỏi lịch | Đạt | Đạt |
| 037-4 | Thông báo của iOS | Chương trình, sự kiện | Chưa: cần thư viện thông báo và bản chạy trên iPhone | Chưa: cần bản chạy trên iPhone |
| 037-iPad | Bản iPad | Trên iPad, màn Lời nhắc của bạn mở thành bảng ở giữa màn hình. | Chưa: bảng nằm giữa theo bề ngang nhưng sát đáy màn hình, do ELGlassSheet dùng chung | Đạt: bảng nằm giữa màn, đã xem lại sau khi sửa |

### F-106 Phụ đề AI cho kênh truyền hình

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 106-1 | Bảng Âm thanh và phụ đề của kênh | Đủ ba ngôn ngữ, chỉ một ngôn ngữ, đang Tắt, đang chọn một ngôn ngữ, không bật được | Đạt | Đạt |
| 106-2 | Trình phát kênh, trên trang và toàn màn hình | Phụ đề một dòng, hai dòng, có và không có lớp điều khiển, dải báo do AI tạo, phụ đề tạm ngưng | Đạt | Đạt |

### F-107 Báo tín hiệu kênh gián đoạn

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 107-1 | Chỗ hình trên trang và toàn màn hình | Đang tìm nguyên nhân, kênh mất tín hiệu có đủ gợi ý, kênh mất tín hiệu không có gợi ý, đang thử lại, mất tín hiệu quá 5 phút, kênh nghỉ phát sóng, máy mất mạng, MyTV gặp sự cố | Đạt | Đạt |
| 107-iPad | Bản iPad | Trên trang của iPhone, chỗ hình hẹp nên màn báo chỉ có câu báo và Thử lại; kênh và phim gợi ý nằm ngay dưới hình. Khi toàn màn hình và trên iPad, tất cả nằm trong chỗ hình. | Đạt | Đạt |
