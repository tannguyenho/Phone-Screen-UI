# `_MC_ProgramList`

ID: `MCProgramList`. Chỉ có trong code. Lịch phát sóng của một kênh: dải ngày rồi các chương trình theo giờ (F-032). Tự cuộn khi nằm trong khung có chiều cao cố định.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `channelId` | `string` | Bắt buộc |  |
| `onSelect` | `(program: Program) => void` | Bắt buộc | Bấm chương trình đang phát hoặc xem lại được. |
| `current` | `string \| null` | — | Chương trình đang xem lại; null là đang xem trực tiếp. |
| `onMedia` | `boolean` | — |  |
| `end` | `ReactNode` | — | Nút đứng yên ở cuối dải ngày: chọn kênh, Lời nhắc. |
| `onLive` | `() => void` | — | Có thì nút Về trực tiếp nổi trên lịch khi dòng đang phát ra khỏi tầm nhìn (FR-032-12). |
| `isOther` | `boolean` | — | Đang xem lịch của kênh khác kênh ở đầu trang: nút Về trực tiếp luôn nổi. |
| `onPickChannel` | `() => void` | — | Có thì màn trống của kênh chưa có lịch kèm nút Chọn kênh khác (TB-032-05). |
