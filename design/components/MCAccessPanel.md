# `_MC_AccessPanel`

ID: `MCAccessPanel`. Chỉ có trong code. Màn quyền xem: nằm trong `cover` của MCVideoStage khi người đã đăng nhập bấm phát mà gói chưa đủ (FR-072-13). Khách không thấy màn này: khách được mời đăng nhập bằng open.withLogin.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `id` | `string` | Bắt buộc |  |
| `access` | `Access` | Bắt buộc |  |
| `ageRating` | `AgeRating \| null` | `null` |  |
| `onTrial` | `() => void` | Bắt buộc |  |
| `onClose` | `() => void` | Bắt buộc |  |

## RULES

- Khách không thấy màn này: khách được mời đăng nhập.
- Hồ sơ trẻ em không có nút mua.
