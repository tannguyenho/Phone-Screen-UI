# `_EL_GlassSheet`

ID: `ELGlassSheet`. Chỉ có trong code. Bảng kính trượt lên từ đáy; màn rộng thì là khung nằm giữa màn, rộng tối đa 560.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `visible` | `boolean` | Bắt buộc |  |
| `title` | `string` | Bắt buộc |  |
| `onClose` | `() => void` | Bắt buộc |  |
| `children` | `ReactNode` | Bắt buộc |  |
| `footer` | `ReactNode` | — | Nằm dưới phần cuộn, luôn thấy: nút chính của bảng. |
| `onMedia` | `boolean` | — | Bảng mở trên trình phát: kính tối, chữ trắng. |
| `ref` | `Ref<ScrollHandle>` | — | Khung cuộn của bảng, để mở đúng mục đang chọn. |

## PLATFORM-HANDLED

- **iOS:** `GlassView` của `expo-glass-effect`.
- **Web:** kính của Liquid Glass UI.

## RULES

- Có tên bảng và nút đóng.
- Nội dung dài thì cuộn trong bảng.
