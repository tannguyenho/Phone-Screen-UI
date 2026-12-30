# `_EL_GlassToast`

ID: `ELGlassToast`. Bọc `GlassToast` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Thêm vào danh sách` | Nhãn của nút mẫu |
| `title` | Chữ | `Đã thêm vào danh sách` | Việc vừa xảy ra |
| `text` | Chữ | Trống | Dòng phụ; để trống thì ẩn |
| `kind` | `success`, `info`, `warning`, `error` | `success` | Loại, quyết định icon và màu của icon |
| `actionLabel` | Chữ | `Hoàn tác` | Nút trong thông báo; để trống thì ẩn |
| `side` | `top`, `bottom` | `top` | Cạnh màn mà thông báo hiện ra |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 220 × 48.

Giá trị cố định bên trong: tự ẩn sau 5 giây, căn giữa, các chữ `Thông báo`, `Thu gọn`, `Xoá hết` của danh sách khi có nhiều thông báo; màu của icon là của thư viện, chưa gắn token.

## PLATFORM-HANDLED

- **Builder Studio:** hiện, tự ẩn, xếp chồng, vuốt để bỏ.
- **iOS:** `GlassView` của `expo-glass-effect`, đọc cho VoiceOver bằng `accessibilityLiveRegion` hoặc `AccessibilityInfo.announceForAccessibility`.

## RULES

- Nút chỉ để gọi thử thông báo. Trong app, thông báo hiện sau một việc, không có nút này.
- Thông báo chỉ hiện trong preview và bản export.
- Việc hoàn tác được thì luôn có `actionLabel`.
- `side` bằng `bottom` thì thông báo phải nằm trên tab bar.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
