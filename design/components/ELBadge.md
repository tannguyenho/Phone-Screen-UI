# `_EL_Badge`

ID: `ELBadge`. Chỉ có trong code. Nhãn trạng thái nhỏ, nền đặc, không bấm được.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `label` | `string` | Bắt buộc |  |
| `kind` | `keyof typeof LOOK` | `'dark'` |  |
| `icon` | `IconName` | — |  |

## RULES

- Tag độ tuổi (P, K, T13, T16, T18) chỉ hiện ở trình phát.
- Không dùng cho quyền xem: không có nhãn "Cần gói", "Miễn phí" trên thẻ hay trang.
- Không bấm được.
