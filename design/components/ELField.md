# `_EL_Field`

ID: `ELField`. Chỉ có trong code. Khung chung của ô nhập và ô chọn: nhãn phía trên, câu lỗi hoặc gợi ý phía dưới.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | `string` | — |  |
| `error` | `string` | — |  |
| `hint` | `string` | — |  |
| `onMedia` | `boolean` | — |  |
| `style` | `StyleProp<ViewStyle>` | — |  |
| `children` | `ReactNode` | Bắt buộc |  |

## RULES

- Câu lỗi nằm dưới ô, có icon, và được VoiceOver đọc.
