# `_MC_ContentCard`

ID: `MCContentCard`. Chỉ có trong code. Thẻ nội dung của mọi dải, lưới và kết quả tìm (FR-022-01, FR-022-02). VoiceOver đọc cả thẻ một lượt.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `card` | `ContentCard` | Bắt buộc |  |
| `layout` | `'poster' \| 'wide'` | `'poster'` | poster dọc 2:3, wide ngang 16:9. |
| `width` | `number` | Bắt buộc |  |
| `onPress` | `() => void` | Bắt buộc |  |
| `detail` | `string` | — | Dòng dưới tên, thay cho nhãn phụ. Ví dụ "Tập 5, còn 24 phút". |
| `corner` | `ReactNode` | — | Nút cạnh tên phim, ngoài vùng chạm của thẻ. Ví dụ nút ba chấm. |
| `dimmed` | `boolean` | — |  |
| `style` | `StyleProp<ViewStyle>` | — |  |

## RULES

- Trên ảnh không có tag độ tuổi hay quyền xem.
- Tên tối đa hai dòng, trừ khi cỡ chữ từ 1,4 lần thì hiện đủ; dưới tên tối đa một dòng phụ.
- Cả thẻ là một mục VoiceOver; nút phụ nằm ngoài vùng chạm của thẻ.
