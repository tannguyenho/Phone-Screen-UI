# `_MC_ChannelList`

ID: `MCChannelList`. Chỉ có trong code. Nhóm kênh và lưới kênh. Tự cuộn khi nằm trong khung có chiều cao cố định.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `current` | `string \| null` | Bắt buộc | Id kênh đang phát. |
| `onSelect` | `(channelId: string) => void` | Bắt buộc |  |
| `onMedia` | `boolean` | — | Nằm trong bảng kênh của trình phát toàn màn hình (F-035). |
