# `_EL_GlassSurface`

ID: `ELGlassSurface`. Chỉ có trong code. Một mảnh kính. Máy không có kính hoặc bật Giảm độ trong suốt thì là nền đặc, chữ vẫn đủ tương phản.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `style` | `StyleProp<ViewStyle>` | — | Khoảng cách và vị trí của component. Cỡ chữ, màu, bo góc không đổi ở đây. |
| `onMedia` | `boolean` | — | Kính nằm trên ảnh hoặc video: chữ và icon luôn sáng ở cả hai chế độ. |
| `kind` | `'control' \| 'panel'` | `'control'` | `control` là kính trong cho nút, thanh. `panel` là kính mờ cho bảng, card nhiều chữ. |
| `material` | `'clear' \| 'tinted'` | `'clear'` |  |
| `tint` | `'brand' \| 'error'` | `'brand'` |  |
| `rounded` | `keyof typeof radius` | `'pill'` |  |
| `interactive` | `boolean` | — | Kính phản hồi khi chạm (iOS). |

## PLATFORM-HANDLED

- **iOS:** `GlassView`; máy không có kính hoặc bật Giảm độ trong suốt thì là nền đặc.
- **Web:** kính của Liquid Glass UI, lớp kính phải là phần tử con đầu tiên.
