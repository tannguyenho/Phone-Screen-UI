# `_MC_Load`

ID: `MCLoad`. Chỉ có trong code. Chọn đúng một trong các trạng thái: đang tải, tải lâu, lỗi, mất mạng, đã gỡ, trống, có dữ liệu.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `load` | `Load<T>` | Bắt buộc |  |
| `skeleton` | `ReactNode` | Bắt buộc | Khung chờ cùng bố cục với nội dung thật. |
| `errorText` | `string` | `'Chưa tải được trang này. Thử lại sau ít phút.'` | Câu lỗi riêng của phần này. |
| `missingText` | `string` | `'Nội dung này không còn trên MyTV.'` |  |
| `offlineText` | `string` | — | Câu mất mạng riêng của phần này. Không có thì cả trang nhắc tới nội dung đã tải khi hồ sơ có bản tải (TB-043-09). |
| `empty` | `(data: T) => Omit<MCStateProps, 'inline' \| 'onMedia'> \| null \| false` | — | Trả về màn trống khi dữ liệu rỗng. |
| `inline` | `boolean` | — |  |
| `onMedia` | `boolean` | — |  |
| `children` | `(data: T) => ReactNode` | Bắt buộc |  |
