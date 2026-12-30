# `_EL_GlassPopover`

ID: `ELGlassPopover`. Bọc `GlassPopover` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Nhắc tôi` | Nhãn của nút |
| `title` | Chữ | `Nhắc tôi` | Tiêu đề trong khung; để trống thì ẩn |
| `text` | Chữ | `Chọn lúc nhận thông báo.` | Lời dẫn; để trống thì ẩn |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 160 × 48.

Giá trị cố định bên trong: icon chuông, ba lựa chọn mẫu, lựa chọn chính dùng `bg-brand-primary` với chữ `object-onbrand`, kính `hybrid`.

## PLATFORM-HANDLED

- **Builder Studio:** mở, đóng và tự tránh mép màn; chọn xong thì khung đóng.
- **iOS:** `GlassView` của `expo-glass-effect`, khung mở có `accessibilityViewIsModal`.

## RULES

- Danh sách lựa chọn sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Khung chỉ mở trong preview và bản export.
- Nhiều nhất một lựa chọn chính.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
