# `_MC_Rail`

ID: `MCRail`. Chỉ có trong code. Một dải vuốt ngang có tên. Dải không có gì thì ẩn cả tên (FR-022-09).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `title` | `string` | Bắt buộc |  |
| `items` | `T[]` | Bắt buộc |  |
| `keyOf` | `(item: T) => string` | Bắt buộc |  |
| `renderItem` | `(item: T, index: number) => ReactNode` | Bắt buộc |  |
| `onSeeAll` | `() => void` | — |  |
| `note` | `string` | — | Chữ nhỏ cạnh tên dải. |
| `band` | `boolean` | — | Nền riêng cả bề ngang, tách dải Top 10 khỏi các dải khác. |

## RULES

- Trên iPhone luôn hở mép thẻ kế.
- Dải không có gì thì ẩn cả tên.
