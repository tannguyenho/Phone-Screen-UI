# `_EL_OptionRow`

ID: `ELOptionRow`. Chỉ có trong code. Một dòng bấm được trong bảng, menu hoặc danh sách chọn.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | `string` | Bắt buộc |  |
| `description` | `string` | — |  |
| `icon` | `IconName` | — |  |
| `selected` | `boolean` | — | Có giá trị thì dòng là một lựa chọn: đang chọn có dấu ✓ và chữ đậm. |
| `destructive` | `boolean` | — |  |
| `disabled` | `boolean` | — |  |
| `onMedia` | `boolean` | — |  |
| `onPress` | `() => void` | Bắt buộc |  |

## RULES

- Cao từ 44.
- Đang chọn thì có dấu check, không chỉ khác màu.
