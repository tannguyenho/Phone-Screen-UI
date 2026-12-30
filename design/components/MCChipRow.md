# `_MC_ChipRow`

ID: `MCChipRow`. Chỉ có trong code. Hàng nút kính chọn một trong nhiều mục, vuốt ngang được. Mục đang chọn tự cuộn vào tầm nhìn.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `items` | `readonly { key: K; label: string }[]` | Bắt buộc |  |
| `value` | `K \| null` | Bắt buộc |  |
| `onChange` | `(key: K) => void` | Bắt buộc | Gọi cả khi chạm mục đang chọn. |
| `accessibilityLabel` | `string` | Bắt buộc |  |
| `onMedia` | `boolean` | — |  |
| `end` | `ReactNode` | — | Nút đứng yên ở cuối hàng. |
