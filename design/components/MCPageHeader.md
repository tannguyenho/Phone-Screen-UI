# `_MC_PageHeader`

ID: `MCPageHeader`. Chỉ có trong code. Đầu của trang con: nút quay lại, tên trang, nút phụ.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `title` | `string` | — |  |
| `right` | `ReactNode` | — | Một tới hai nút kính ở bên phải. |
| `closes` | `boolean` | — | Màn mở chồng lên thì dùng dấu nhân, trang con thì dùng mũi tên. |
| `onBack` | `() => void` | — |  |
| `locked` | `boolean` | — | Ẩn lối ra, ví dụ màn đăng nhập của hồ sơ trẻ em (FR-002-25). |
| `onMedia` | `boolean` | — |  |
