# `_EL_GlassSearch`

ID: `ELGlassSearch`. Bọc `GlassSearch` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `placeholder` | Chữ | `Tìm kênh, phim` | Chữ gợi ý, nói tìm được những gì |
| `emptyText` | Chữ | `Không có kết quả` | Chữ hiện khi không có kết quả |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 340 × 48.

Giá trị cố định bên trong: hai nhóm mẫu Kênh và Phim, tên đọc cho VoiceOver `Tìm kiếm`, kính `hybrid`.

## PLATFORM-HANDLED

- **Builder Studio:** mở khung kết quả, lọc theo chữ đang nhập, đổi nhóm.
- **iOS:** `GlassView` của `expo-glass-effect` bọc ngoài `TextInput`, kết quả lấy từ máy chủ.

## RULES

- Nhóm và kết quả sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Khung kết quả đè lên nội dung bên dưới và chỉ mở trong preview, bản export.
- `emptyText` nói không tìm thấy gì, kèm việc làm tiếp nếu có chỗ.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
