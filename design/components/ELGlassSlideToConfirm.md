# `_EL_GlassSlideToConfirm`

ID: `ELGlassSlideToConfirm`. Bọc `GlassSlideToConfirm` của Liquid Glass UI.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | Chữ | `Trượt để thanh toán` | Chữ lúc nghỉ, nói việc sẽ xảy ra |
| `pendingLabel` | Chữ | `Đang thanh toán` | Chữ trong lúc chờ |
| `successLabel` | Chữ | `Đã thanh toán` | Chữ khi xong |
| `errorLabel` | Chữ | `Lỗi, trượt lại` | Chữ khi lỗi, trượt lại được |
| `initialVariant` | `default` (Phone), `variant-1` (Tablet) | `default` | Hai variant hiện giống nhau |

Kích thước mặc định 320 × 56.

Giá trị cố định bên trong: cao 56, phần đã trượt `bg-brand-primary` với chữ `object-onbrand`, có ánh lướt qua chữ.

## PLATFORM-HANDLED

- **Builder Studio:** trượt, bật về khi chưa hết đường, bốn trạng thái; trong preview tự chờ 1,4 giây rồi báo xong.
- **iOS:** `GlassView` của `expo-glass-effect` cho núm trượt.

## RULES

- Người dùng VoiceOver không trượt được: trong code phải xác nhận được bằng `accessibilityActions`.
- Số tiền và nội dung thanh toán hiện ngay phía trên thanh trượt.
- Chữ trên kính phủ màu là `object-onbrand`: ở chế độ sáng chưa đủ tương phản, _chưa chốt_ cách sửa. Số đo: `design/.rules/DESIGN-GUIDELINE.md`, mục Sáng, tối và tương phản.
- Nền thay thế khi máy không có kính hoặc người dùng bật Giảm độ trong suốt: token `bg-*`, _chưa chốt_ token nào.
