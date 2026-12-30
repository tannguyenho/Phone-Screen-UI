# `_EL_GlassDialog`

ID: `ELGlassDialog`. Bọc `GlassDialog` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Xoá khỏi danh sách` | Nhãn của nút mở |
| `showTrigger` | `true`, `false` | `true` | Hiện nút mở |
| `title` | Chữ | `Xoá khỏi danh sách?` | Câu hỏi |
| `text` | Chữ | `Bạn có thể thêm lại sau.` | Hậu quả, hoặc cách làm lại |
| `cancelLabel` | Chữ | `Giữ lại` | Nút giữ nguyên; để trống thì ẩn |
| `confirmLabel` | Chữ | `Xoá` | Nút đồng ý |
| `confirmKind` | `solid`, `quiet`, `destructive` | `destructive` | Kiểu nút đồng ý: `solid` nền màu brand, `quiet` nền nhạt, `destructive` chữ đỏ |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 220 × 48.

Giá trị cố định bên trong: bắt buộc trả lời (chạm ra ngoài không đóng), nút `solid` dùng `bg-brand-primary` với chữ `object-onbrand`; chữ đỏ của `destructive` là màu của thư viện, chưa gắn token.

## PLATFORM-HANDLED

- **Builder Studio:** mở, đóng, lớp phủ phía sau và giữ focus trong hộp.
- **iOS:** `GlassView` của `expo-glass-effect`, hộp có `accessibilityViewIsModal`.

## RULES

- Hộp chỉ hiện trong preview và bản export, canvas chỉ vẽ nút mở.
- Tiêu đề là câu hỏi, hai nút trả lời đúng câu hỏi đó bằng động từ (Giữ lại, Xoá), không dùng Có và Không.
- Việc xoá dùng `destructive`.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
