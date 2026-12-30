# `_MC_EpisodeList`

ID: `MCEpisodeList`. Chỉ có trong code. Danh sách tập của phim bộ, dùng ở trang phim (F-039) và trong trình phát (F-048).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `titleId` | `string` | Bắt buộc |  |
| `current` | `number \| null` | Bắt buộc | Tập đang phát hoặc đang xem dở. |
| `onSelect` | `(episode: number) => void` | Bắt buộc |  |
| `onMedia` | `boolean` | — | Nằm trong bảng của trình phát toàn màn hình. |
