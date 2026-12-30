# `_EL_GlassTabBar`

ID: `ELGlassTabBar`. Bọc `GlassTabBar` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `selected` | Số từ 1 đến 8 | `1` | Tab đang chọn, đếm từ trái; lớn hơn số tab thì chọn tab cuối |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 360 × 62. Đặt chiều rộng khác cho instance thì thanh giãn theo.

Giá trị cố định bên trong: kính `hybrid`, màu tab đang chọn `object-brand-primary`, tên đọc cho VoiceOver `Main sections`, bốn tab mẫu Home, Live, Movies, Search.

## PLATFORM-HANDLED

- **Builder Studio:** bấm hoặc kéo để đổi tab, khối kính trượt theo ngón tay, chữ và icon tự đổi sáng hay tối theo nền phía sau.
- **iOS:** `GlassView` của `expo-glass-effect`, các mảnh kính gần nhau bọc trong `GlassContainer`.

## RULES

- Danh sách tab sửa trong component gốc, giống nhau ở mọi nơi dùng.
- Tên, icon và số tab của MyTV: _chưa chốt_. Bốn tab đang có là nội dung mẫu của thư viện.
- Tab đang chọn phân biệt bằng cả khối nền và màu, không chỉ bằng màu.
- Tab đang chọn dùng màu brand, khác rule Đang chọn của `design/.rules/DESIGN-GUIDELINE.md` (trung tính): _chưa chốt_ giữ hay đổi.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
