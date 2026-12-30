# `_EL_GlassDropdownMenu`

ID: `ELGlassDropdownMenu`. Bọc `GlassDropdownMenu` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Tuỳ chọn` | Nhãn của nút |
| `opens` | `center`, `edge`, `below` | `center` | Nơi danh sách mở ra: `center` nở quanh nút, `edge` nở từ mép nút, `below` nằm dưới nút |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 160 × 48.

Giá trị cố định bên trong: ba thao tác mẫu Lưu, Chia sẻ, Xoá, cỡ chữ của nút 15, kính `hybrid`; chữ đỏ của thao tác xoá là màu của thư viện, chưa gắn token.

## PLATFORM-HANDLED

- **Builder Studio:** nút nở thành danh sách và thu lại; danh sách tự tránh mép màn.
- **iOS:** `GlassView` của `expo-glass-effect`; _chưa chốt_ dùng menu của iOS hay tự vẽ.

## RULES

- Danh sách thao tác sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Danh sách chỉ mở trong preview và bản export.
- Thao tác xoá đứng cuối, có vạch ngăn phía trên.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
