# `_EL_GlassTabs`

ID: `ELGlassTabs`. Bọc `GlassTabs` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `selected` | Số | `1` | Mục đang chọn, đếm từ trái |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 340 × 48.

Giá trị cố định bên trong: ba mục mẫu Hôm nay, Ngày mai, Tuần này, dải cao 40 giãn hết chiều rộng, kính `hybrid`, tên đọc cho VoiceOver `Khoảng thời gian`.

## PLATFORM-HANDLED

- **Builder Studio:** bấm hoặc kéo để đổi mục, khối kính trượt theo.
- **iOS:** `GlassView` của `expo-glass-effect`, dải và khối chọn bọc trong `GlassContainer`.

## RULES

- Danh sách mục sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Hai đến bốn mục, nhãn một đến hai từ để các mục rộng bằng nhau.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
