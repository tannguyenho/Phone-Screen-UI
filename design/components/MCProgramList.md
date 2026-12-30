# `_MC_ProgramList`

ID: `MCProgramList`. Chỉ có trong code. Lịch phát sóng của một kênh theo ngày, dùng ở tab Truyền hình (F-032) và trong trình phát (F-035).

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `channelId` | `string` | Bắt buộc |  |
| `onSelect` | `(program: Program) => void` | Bắt buộc | Bấm chương trình đang phát hoặc xem lại được. |
| `current` | `string \| null` | — | Chương trình đang xem lại; null là đang xem trực tiếp. |
| `onMedia` | `boolean` | — |  |
