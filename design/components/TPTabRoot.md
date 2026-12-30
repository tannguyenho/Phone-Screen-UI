# `_TP_TabRoot`

ID: `TPTabRoot`. Chỉ có trong code. Trang gốc của Trang chủ, Truyền hình, Phim truyện, Thể thao: đầu trang chung, thêm được một thanh ngay dưới.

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
| `strip` | `(onMedia: boolean) => ReactNode` | — |  |
