# `_MC_ScrollFrame`

ID: `MCScrollFrame`. Chỉ có trong code. Khung cuộn chung của mọi trang: thanh nổi, vùng an toàn, tải lại, cuộn lên đầu.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `bar` | `(onMedia: boolean) => ReactNode` | Bắt buộc | Thanh nổi trên cùng. `onMedia` là true khi thanh đang nằm trên ảnh. |
| `mediaHeight` | `number` | `0` | Chiều cao ảnh đầu trang nằm dưới thanh nổi. 0 thì nội dung bắt đầu dưới thanh. |
| `onReload` | `() => Promise<unknown>` | — | Có thì kéo xuống để tải lại, và chạm tab đang mở ở đầu trang cũng tải lại (FR-018-03). |
| `footer` | `ReactNode` | — | Thanh hành động đứng yên ở đáy, trên thanh tab. |
| `onEndReached` | `() => void` | — |  |
| `ambient` | `string` | — | Ảnh cho quầng màu ở đầu trang, thường là ảnh nổi bật đầu tiên của trang. |
| `ref` | `Ref<ScrollHandle>` | — |  |
| `children` | `ReactNode` | Bắt buộc |  |
