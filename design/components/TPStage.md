# `_TP_Stage`

ID: `TPStage`. Chỉ có trong code. Trang có hình ở trên cùng: truyền hình, phim, sự kiện.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `header` | `ReactNode` | — | Đầu trang chung, chỉ có ở tab gốc. |
| `stage` | `ReactNode` | Bắt buộc | MCVideoStage. Đứng yên khi cuộn (FR-031-04, FR-038-08). |
| `pinned` | `ReactNode` | — | Phần đứng yên ngay dưới hình: tên kênh, hàng tab. |
| `children` | `ReactNode` | Bắt buộc | Nội dung cuộn. |
| `side` | `ReactNode` | — | iPad cầm ngang: cột phải, cuộn riêng (FR-038-13). Màn khác: nối tiếp sau `children`. |
| `onReload` | `() => Promise<unknown>` | — |  |
| `ref` | `Ref<ScrollHandle>` | — | Khung cuộn của `children`. |

## RULES

- Hình đứng yên khi cuộn.
- iPad cầm ngang có `side` thì chia hai cột, mỗi cột cuộn riêng.
