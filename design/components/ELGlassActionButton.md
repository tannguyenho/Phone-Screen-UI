# `_EL_GlassActionButton`

ID: `ELGlassActionButton`. Bọc `GlassActionButton` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Thêm vào danh sách` | Nhãn lúc nghỉ |
| `pendingLabel` | Chữ | `Đang thêm` | Nhãn trong lúc chờ |
| `successLabel` | Chữ | `Đã thêm` | Nhãn khi xong |
| `errorLabel` | Chữ | `Thử lại` | Nhãn khi lỗi, bấm lại được |
| `material` | `clear`, `tinted` | `clear` | `clear` là kính trong, `tinted` là kính phủ màu brand |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 248 × 48.

Giá trị cố định bên trong: cao 48, kính `hybrid`, màu phủ `bg-brand-primary` với chữ `object-onbrand`; xong rồi thì giữ nguyên trạng thái xong.

## PLATFORM-HANDLED

- **Builder Studio:** chuyển giữa bốn trạng thái và phần đuôi có icon; trong preview nút tự chờ 1,4 giây rồi báo xong.
- **iOS:** `GlassView` của `expo-glass-effect`, nối trạng thái với kết quả thật của lời gọi máy chủ.

## RULES

- Bốn nhãn nói đúng việc: đang làm, đã xong, làm lại. Nhãn lỗi là một hành động, không phải lời xin lỗi.
- Không thêm variant cho từng trạng thái: nút tự đổi.
- Chừa chiều rộng cho nhãn dài nhất cộng phần đuôi có icon, khoảng 50.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
