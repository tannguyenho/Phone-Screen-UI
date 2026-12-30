# `_EL_GlassAccordion`

ID: `ELGlassAccordion`. Bọc `GlassAccordion` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `variant` | `tiles`, `pills` | `tiles` | Kiểu: `tiles` là các ô xếp liền nhau, `pills` là dãy viên thuốc có nút Mục trước, Mục sau và Đóng |
| `openItem` | Số | `1` | Mục mở sẵn, đếm từ trên xuống; `0` là đóng hết |
| `multiple` | `true`, `false` | `false` | Cho mở nhiều mục cùng lúc |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 340 × 260.

Giá trị cố định bên trong: ba mục mẫu, tên đọc cho VoiceOver của ba nút `Mục trước`, `Mục sau`, `Đóng`.

## PLATFORM-HANDLED

- **Builder Studio:** mở, đóng mục và chuyển động của khối kính; chữ đổi sáng hay tối theo nền phía sau.
- **iOS:** `GlassView` của `expo-glass-effect`, mỗi ô một mảnh, các ô liền nhau bọc trong `GlassContainer`.

## RULES

- Danh sách câu hỏi và trả lời sửa trong component gốc, giống nhau ở mọi nơi dùng. Nội dung đang có là chữ mẫu.
- Chiều cao đổi theo mục đang mở: để chỗ trống bên dưới hoặc cho nội dung bên dưới trượt theo.
- Tiêu đề mục trong code có `accessibilityState` khai mục đang mở.
