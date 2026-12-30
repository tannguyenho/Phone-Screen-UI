# `_EL_Skeleton`

ID: `ELSkeleton`. Chỉ có trong code. Khung chờ, đứng yên và giữ đúng chỗ của nội dung thật (NFR-07, NFR-15).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `width` | `DimensionValue` | `'100%'` |  |
| `height` | `DimensionValue` | — |  |
| `ratio` | `number` | — |  |
| `rounded` | `keyof typeof radius` | `'poster'` |  |
| `style` | `StyleProp<ViewStyle>` | — |  |

## RULES

- Đứng yên, không nhấp nháy.
- Cùng kích thước với nội dung thật để trang không nhảy.
