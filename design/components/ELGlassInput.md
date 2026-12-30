# `_EL_GlassInput`

ID: `ELGlassInput`. Bọc `GlassInput` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Số điện thoại` | Nhãn phía trên ô; để trống thì ẩn |
| `placeholder` | Chữ | `0912 345 678` | Chữ gợi ý |
| `value` | Chữ | Trống | Chữ có sẵn trong ô |
| `type` | `text`, `tel`, `email`, `password`, `url` | `tel` | Loại nội dung, quyết định bàn phím |
| `icon` | `phone`, `mail`, `lock`, `person`, `search` | `phone` | Icon đầu ô |
| `disabled` | `true`, `false` | `false` | Tắt |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 320 × 76.

Giá trị cố định bên trong: ô cao 48, nhãn cỡ 14, nút xoá chữ tên `Xoá chữ`, kính `hybrid`.

## PLATFORM-HANDLED

- **Builder Studio:** viền sáng khi đang nhập, nút xoá hiện khi có chữ.
- **iOS:** `GlassView` của `expo-glass-effect` bọc ngoài `TextInput`, `type` đổi thành `keyboardType` và `textContentType`.

## RULES

- Luôn có nhãn. Không dùng chữ gợi ý thay cho nhãn.
- Chưa có trạng thái báo lỗi. Màn nào cần thì thêm vào component này trước, viền dùng `border-error`.
- Màu nhãn và viền focus là của thư viện, chưa gắn token.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
