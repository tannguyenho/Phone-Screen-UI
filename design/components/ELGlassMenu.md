# `_EL_GlassMenu`

ID: `ELGlassMenu`. Bọc `GlassMenu` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `ariaLabel` | Chữ | `Thêm thao tác` | Tên đọc cho VoiceOver của nút |
| `heading` | Chữ | Trống | Dòng tiêu đề trong danh sách; để trống thì ẩn |
| `side` | `bottom`, `top`, `left`, `right` | `bottom` | Phía mở của danh sách so với nút |
| `align` | `start`, `center`, `end` | `end` | Mép căn thẳng với nút |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 48 × 48.

Giá trị cố định bên trong: icon ba chấm, ba thao tác mẫu Lưu, Chia sẻ, Xoá, kính `hybrid`; chữ đỏ của thao tác xoá là màu của thư viện, chưa gắn token.

## PLATFORM-HANDLED

- **Builder Studio:** mở, đóng và tự tránh mép màn.
- **iOS:** `GlassView` của `expo-glass-effect`; _chưa chốt_ dùng menu của iOS hay tự vẽ.

## RULES

- Danh sách thao tác sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Danh sách chỉ mở trong preview và bản export.
- Nút không nhỏ hơn 44 × 44.
- Thao tác xoá đứng cuối, có vạch ngăn phía trên.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
