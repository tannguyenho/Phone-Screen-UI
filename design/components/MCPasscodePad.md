# `_MC_PasscodePad`

ID: `MCPasscodePad`. Chỉ có trong code. Bốn chấm và bàn phím số kính. Màn nằm ngang thì chữ ở bên trái, bàn phím ở bên phải.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `title` | `string` | Bắt buộc |  |
| `text` | `string` | — |  |
| `error` | `string` | — |  |
| `disabled` | `boolean` | — | Đang chờ hết giờ hoặc đang lưu: không nhận số. |
| `onFull` | `(code: string) => boolean` | Bắt buộc | Gõ đủ bốn số thì tự gọi, không có nút xác nhận (FR-017-04). Trả về false là sai: rung nhẹ và xoá các ô. |
| `children` | `ReactNode` | — | Nút phụ dưới bàn phím. |
