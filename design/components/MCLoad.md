# `_MC_Load`

ID: `MCLoad`. Chỉ có trong code. Chọn đúng một trong các trạng thái: đang tải, tải lâu, lỗi, mất mạng, đã gỡ, trống, có dữ liệu.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `load` | `Load<T>` | Bắt buộc |  |
| `skeleton` | `ReactNode` | Bắt buộc | Khung chờ cùng bố cục với nội dung thật. |
| `errorText` | `string` | `'Chưa tải được trang này. Thử lại sau ít phút.'` | Câu lỗi riêng của phần này. |
| `missingText` | `string` | `'Nội dung này không còn trên MyTV.'` |  |
| `empty` | `(data: T) => Omit<MCStateProps, 'inline' \| 'onMedia'> \| null \| false` | — | Trả về màn trống khi dữ liệu rỗng. |
| `inline` | `boolean` | — |  |
| `onMedia` | `boolean` | — |  |
| `children` | `(data: T) => ReactNode` | Bắt buộc |  |
