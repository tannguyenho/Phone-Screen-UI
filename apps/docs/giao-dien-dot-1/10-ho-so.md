# 10 Hồ sơ và mã khoá

Chọn hồ sơ khi mở app, tạo, sửa, xoá hồ sơ, hồ sơ trẻ em, khoá theo độ tuổi, màn Nhập mã khoá.

Đọc [HUONG-DAN-CHUNG.md](HUONG-DAN-CHUNG.md) trước. Kiểm theo [CHECKLIST-CHUNG.md](CHECKLIST-CHUNG.md) và bảng cuối file này.

## File của nhóm

- Route: `src/app/who-is-watching.tsx`, `(tabs)/(home,tv,movies,sports,shorts)/profiles/index`, `profiles/[id]`, `profiles/passcode`, `settings/age-lock`
- `src/features/profiles/*`
- `src/components/MCPasscodeHost.tsx` (đang là khung rỗng, đã nằm ở layout gốc), `src/stores/passcode.ts` (giữ `askPasscode`, `passAge`, `usePasscode`)
- `src/api/profiles.ts`, `src/types/profiles.ts`

File khác chỉ đọc.

## Đọc trước khi làm

- `docs/srs/B-ho-so.md`: F-013, F-014, F-015, F-016, F-017. Đọc hết các mục Yêu cầu, Thông báo trong app, Lỗi và ngoại lệ của từng tính năng.
- `docs/api/B-ho-so.md`: dạng dữ liệu của các tính năng trên.
- `docs/srs/00-luong-tong-the.md`: vị trí của các màn này trong cả app.

## Figma

Màn đã thiết kế lại: [trang SC 10 trong file Update Phone IOS](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=6-11). Flow dùng các màn này: [nhóm B](https://www.figma.com/design/PlRv3SQ5yzU6Rul2RR7NFk/Update-Phone-IOS?node-id=81-7). Các mã node bên dưới thuộc bản Figma cũ, chỉ để tham khảo.

Mở bằng công cụ `get_screenshot` của Figma (nạp qua ToolSearch), chỉ đọc. Figma cho biết màn có gì và xếp ra sao; mọi nút, thanh, bảng trong đó đổi sang component kính.

- file Figma "Tài khoản": hồ sơ `36247:6366`, `36247:5998`, `36245:2234`.
- Ảnh có sẵn: `.checks/figma/acc-profiles.png`, `acc-profile2.png`. Mốc chất lượng: `.checks/mau/chon-ho-so.png`.

## Màn

- `/who-is-watching`: "Những ai đang xem?" `title1` căn giữa trên nền có `ELAmbient` nhẹ, lưới hai cột ảnh đại diện tròn lớn (từ 120), tên dưới ảnh, hồ sơ trẻ em có chữ "Trẻ em", ô Thêm hồ sơ mờ với dấu cộng, nút Sửa hồ sơ ở dưới. iPad một hàng ngang căn giữa. Chọn thì `useSession.selectProfile` rồi về Trang chủ. Rời hồ sơ trẻ em hoặc hồ sơ có khoá thì `askPasscode`.
- `/profiles`: như trên nhưng trong Tài khoản, đang dùng hồ sơ nào thì có dấu và chữ "Đang dùng", chế độ Sửa có bút trên ảnh.
- `/profiles/new` và `/profiles/[id]`: `width="form"`: ảnh đại diện lớn ở giữa, bấm để chọn (bảng `ELGlassSheet` lưới ảnh), ô Tên hồ sơ, công tắc Hồ sơ trẻ em kèm giải thích, nút Lưu ở `footer`, nút Xoá hồ sơ (hỏi lại, nêu mất gì). Đủ lỗi: tên trống, trùng, quá dài, đủ số hồ sơ. Bật Hồ sơ trẻ em thì hỏi TB-016-01.
- `MCPasscodeHost`: đọc `usePasscode().request`; có thì phủ cả màn: tên việc, bốn chấm, bàn phím số bằng nút kính tròn lớn (từ 72), xoá, nút Đóng, Quên mã. Đủ bốn số thì tự kiểm; sai thì rung nhẹ, câu lỗi và số lần còn lại; sai quá số lần thì khoá tạm kèm đếm ngược. Đúng thì chạy `then` và đóng. Nằm trên mọi màn kể cả trình phát, dùng được ở `--size land`.
- `/profiles/passcode`: đặt mã, nhập lại, đổi mã, quên mã (xác minh OTP rồi đặt lại).
- `/settings/age-lock`: công tắc và ba mức T13, T16, T18, không mức nào chọn sẵn; đổi mức, đổi mã, tắt khoá; mở mục này phải nhập mã nếu đã đặt (FR-017-09).
- Để kiểm được, `stores/passcode.ts` đọc `?lock=T13` ở địa chỉ web: mã sẵn là 1234 với mức đó.
- Hồ sơ trẻ em (F-016): kiểm các màn của nhóm bằng `--as kids`; phát hiện nơi khác còn nút mua hay nội dung T13 thì ghi vào báo cáo.

## Nối màn

Các luồng dưới đây phải chạy được bằng `check-ui --do`.

1. `/who-is-watching` `--as vip` → chọn Bố Hùng → Trang chủ, ảnh đại diện ở đầu trang đổi.
2. `/profiles` → Thêm hồ sơ → nhập tên → Lưu → có trong danh sách → sửa → xoá.
3. Tạo hồ sơ trẻ em → hỏi đặt mã → đặt 1234 → chuyển vào hồ sơ trẻ em → thanh tab còn ba mục → rời hồ sơ → nhập mã.
4. `/settings/age-lock` → chọn T13 → đặt mã → mở `/title/ttl_hau-due-mat-troi` → bấm phát → màn Nhập mã khoá → đúng mã → phát.
5. `?lock=T13` → nhập sai nhiều lần → câu lỗi và khoá tạm.

## Checklist của nhóm

Mỗi trạng thái trong cột giữa phải thấy được trên app. Cột Tự kiểm do người dựng ghi, cột Kiểm độc lập do người kiểm ghi: `Đạt`, hoặc `Chưa: <chỗ sai>`.


### F-013 Tạo hồ sơ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 013-1 | Tạo hồ sơ | Mới mở, đang gõ tên, tên trùng, chưa đủ 3 thể loại, đủ 3 thể loại, bật Hồ sơ trẻ em, đang gửi, lỗi mạng hoặc hệ thống, không tải được thể loại | Đạt | Đạt (đã sửa: rời ô tên khi còn trống thì báo "Nhập tên hồ sơ."; nút "Dùng hồ sơ này" qua bước hỏi mã) |
| 013-2 | Chọn ảnh đại diện | Đang tải, có ảnh đang chọn, không tải được | Đạt | Đạt |
| 013-3 | Hộp hỏi khi đóng màn | Mặc định | Đạt | Đạt |
| 013-iPad | Bản iPad | Trên iPad, màn hiện trong một khung ở giữa, bộ ảnh đại diện xếp nhiều cột hơn. Dùng bàn phím rời thì Tab chuyển phần, mũi tên chuyển ảnh và thể loại, Return là Hoàn tất. | Chưa: mũi tên và Return trên bàn phím rời chưa làm, chưa thử Tab; khung ở giữa và bộ ảnh nhiều cột đã xem | Chưa: mũi tên trên bàn phím rời chưa làm; khung giữa, bộ ảnh nhiều cột, Tab và Return đã thử đúng |

### F-014 Sửa, xoá hồ sơ

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 014-1 | Quản lý hồ sơ | Đang tải, chỉ có hồ sơ mặc định, nhiều hồ sơ, đủ 4 hồ sơ, không có mạng, không tải được | Đạt | Đạt |
| 014-2 | Sửa hồ sơ | Hồ sơ thường, hồ sơ trẻ em, hồ sơ mặc định, chưa đổi gì, có thay đổi, lỗi ở ô tên, đang lưu, lưu không được | Đạt | Đạt (đã sửa: lý do hồ sơ mặc định không chuyển được bị mờ khó đọc) |
| 014-3 | Hộp hỏi | Bỏ thay đổi, chuyển thành hồ sơ trẻ em, xoá hồ sơ, đang xoá, xoá không được | Đạt | Đạt |
| 014-iPad | Bản iPad | Trên iPad, danh sách nằm bên trái, màn Sửa hồ sơ nằm bên phải. Chia đôi màn hình mà hẹp thì hiện từng màn như iPhone. | Đạt | Đạt |

### F-015 Chọn hồ sơ đang xem

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 015-1 | Những ai đang xem? | Đang tải, hai hồ sơ, đủ 4 hồ sơ, có hồ sơ trẻ em, đang vào, không tải được, mở vì hồ sơ vừa bị xoá | Đạt | Đạt (đã sửa: hồ sơ trẻ em vừa bị xoá vẫn còn trong danh sách, chọn hồ sơ khác không hỏi mã) |
| 015-2 | Hàng hồ sơ ở đầu trang Tài khoản | Một hồ sơ, nhiều hồ sơ, đang đổi, không đổi được, đang ở hồ sơ trẻ em | Chưa: trang Tài khoản của nhóm 09 không có hàng hồ sơ, chỉ có nút Đổi hồ sơ mở màn đổi | Chưa: trang Tài khoản không có hàng hồ sơ, chỉ có nút Đổi hồ sơ (nhóm 09) |
| 015-3 | Trang chủ | Khung chờ ngay sau khi đổi | Đạt | Đạt |
| 015-iPad | Bản iPad | Trên iPad, màn Những ai đang xem? xếp các hồ sơ trên một hàng ở giữa; cầm dọc hoặc chia đôi màn hình thì xếp hai hàng. Dùng bàn phím rời thì mũi tên chuyển hồ sơ, Return là chọn. | Chưa: mũi tên trên bàn phím rời chưa làm; một hàng khi ngang, hai hàng khi dọc đã xem | Chưa: mũi tên trên bàn phím rời chưa làm; một hàng khi ngang, hai hàng khi dọc đúng |

### F-016 Hồ sơ trẻ em

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 016-1 | Trang chủ | Hồ sơ trẻ em, đang tải, trống, không tải được | Đạt | Đạt: màn trống đúng TB-016-02 sau khi sửa |
| 016-2 | Truyền hình, Phim truyện, Tìm kiếm | Hồ sơ trẻ em có nội dung, không có kết quả | Chưa: chưa xem trạng thái không có kết quả ở ba màn | Đạt: màn trống của Phim truyện đúng TB-016-02 sau khi sửa |
| 016-3 | Thanh đáy | Ba tab | Đạt | Đạt |
| 016-4 | Trang Tài khoản | Hồ sơ trẻ em | Đạt | Đạt |
| 016-5 | Màn chặn | Nội dung không dành cho trẻ em, nội dung cần gói, phần không có trong hồ sơ trẻ em | Chưa: chưa xem màn chặn nội dung cần gói; hai màn chặn kia đã xem | Chưa: màn chặn đúng ở trình phát, lịch kênh sau khi sửa; chưa xem ER-016-02 vì phải hết 15 phút xem thử |
| 016-6 | Hộp hỏi đặt mã khoá | Mặc định | Đạt | Đạt |
| 016-iPad | Bản iPad | Ảnh đại diện ở góc trang chủ có nhãn Trẻ em. Trên iPad, thanh điều hướng cũng chỉ còn ba tab, các tab còn lại dàn đều, không để chỗ trống. | Đạt | Đạt: đã xem lại sau khi thêm nhãn Trẻ em ở đầu trang |

### F-017 Khoá nội dung theo độ tuổi

| Mã | Màn | Trạng thái phải có | Tự kiểm | Kiểm độc lập |
|---|---|---|---|---|
| 017-1 | Đặt mã khoá | Chọn mức, nhập mã, nhập lại mã, hai mã khác nhau, đang lưu, lỗi mạng hoặc hệ thống | Đạt | Đạt |
| 017-2 | Nhập mã khoá | Bốn lý do hỏi mã, đang gõ, sai mã, đang đếm ngược, chưa lấy được thông tin khoá | Đạt | Đạt |
| 017-3 | Khoá theo độ tuổi | Đang tắt, đang bật ở từng mức, hộp hỏi tắt khoá | Đạt | Đạt (đã sửa: công tắc bật mà chữ ghi "Đang tắt" khi chưa đặt mã) |
| 017-4 | Đặt lại mã | Nhập mật khẩu, sai mật khẩu, đang đếm ngược, nhập OTP như F-001, đặt mã mới | Đạt | Đạt |
| 017-5 | Thông báo của iOS | Mã khoá vừa được đặt lại | Chưa: cần máy chủ gửi thông báo đẩy | Chưa: cần máy chủ gửi thông báo đẩy |
| 017-6 | Shorts | Video bị khoá | Đạt | Đạt |
| 017-iPad | Bản iPad | Màn Nhập mã khoá hiện trên trang đang đứng, cả khi trình phát đang nằm ngang. Trên iPad, màn này là một khung ở giữa và nhận số từ bàn phím rời. VoiceOver đọc số ô đã nhập, không đọc số vừa gõ. | Chưa: chưa nghe VoiceOver; khung ở giữa, trình phát nằm ngang và gõ số bằng bàn phím đã xem | Chưa: chưa nghe VoiceOver, chưa kiểm lại trên trình phát nằm ngang; khung giữa và gõ số bằng bàn phím đúng |
