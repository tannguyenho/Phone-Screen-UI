# `_MC_ChannelList`

ID: `MCChannelList`. Chỉ có trong code. Danh sách kênh theo nhóm, dùng ở tab Truyền hình (F-030) và trong trình phát (F-035).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `current` | `string \| null` | Bắt buộc | Id kênh đang phát. |
| `onSelect` | `(channelId: string) => void` | Bắt buộc |  |
| `onMedia` | `boolean` | — | Nằm trong bảng kênh của trình phát toàn màn hình (F-035). |
