# `_TP_Page`

ID: `TPPage`. Chỉ có trong code. Trang con: nút quay lại, tên trang, nội dung cuộn. `width` là `form` (giữa màn, tối đa 480), `text` (tối đa 700) hoặc `full` (nội dung tự lo lề).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `children` | `ReactNode` | Bắt buộc |  |
| `mediaHeight` | `number` | — | Chiều cao ảnh đầu trang nằm dưới thanh nổi. 0 thì nội dung bắt đầu dưới thanh. |
| `onReload` | `() => Promise<unknown>` | — | Có thì kéo xuống để tải lại, và chạm tab đang mở ở đầu trang cũng tải lại (FR-018-03). |
| `footer` | `ReactNode` | — | Thanh hành động đứng yên ở đáy, trên thanh tab. |
| `onEndReached` | `() => void` | — |  |
| `ambient` | `string` | — | Ảnh cho quầng màu ở đầu trang, thường là ảnh nổi bật đầu tiên của trang. |
| `ref` | `Ref<ScrollHandle>` | — |  |
| `title` | `string` | — |  |
| `right` | `ReactNode` | — | Một tới hai nút kính ở bên phải. |
| `closes` | `boolean` | — | Màn mở chồng lên thì dùng dấu nhân, trang con thì dùng mũi tên. |
| `onBack` | `() => void` | — |  |
| `locked` | `boolean` | — | Ẩn lối ra, ví dụ màn đăng nhập của hồ sơ trẻ em (FR-002-25). |
| `strip` | `(onMedia: boolean) => ReactNode` | — |  |
| `width` | `'form' \| 'text' \| 'full'` | `'full'` |  |
