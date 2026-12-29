# API nhóm E: Phim và nội dung theo yêu cầu

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/E-phim-tai-xuong.md). Với hồ sơ trẻ em, hệ thống tự lọc nội dung theo `X-Profile-Id` ở mọi API đọc dưới đây (F-016, FR-040-08, FR-042-10). Mất mạng thì app tự biết, không có mã lỗi từ API: ER-038-02, ER-039-02, ER-040-02, ER-041-01, ER-042-01, ER-042-04, ER-108-02, ER-109-01.

## F-038 Trang chi tiết

**Thứ tự gọi**

1. Mở trang: gọi cùng lúc API-038-01, API-041-01 và API quyền xem của F-072. Trang hiện khi có API-038-01, không chờ hai API kia.
2. Mở một tab lần đầu mới gọi API của tab đó: API-039-01, API-108-01, API-040-01, API-040-02.
3. Bấm phát: API của F-044. Quay lại trang phim sau khi phát thì gọi lại API-038-01 để có `playTarget` mới.

**Dùng lại**

- Dùng lại API của F-072: `GET /entitlements/{contentId}`, lấy cả mẫu Entitlement cho nút chính. Phim lẻ thì `contentId` là mã phim; phim bộ là `playTarget.episodeId` (FR-072-09).
- Dùng lại API của F-044: API-044-01 `POST /playback/sessions` để phát, API-044-05 `POST /me/progress` để ghi vị trí.
- Nút lưu theo API-042-01, nút tải theo dữ liệu trên máy của F-043.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Bản trả về gần nhất của API-038-01, theo phim và hồ sơ | Đăng xuất, hoặc hệ thống trả bản mới | Hiện thông tin lần trước khi mất mạng, ER-038-02 |
| `guestProgress` của F-044 | Theo F-044 | Khách: tập sẽ phát và thời gian còn lại, vì hệ thống không biết |

### API-038-01 `GET /titles/{id}`

Dùng để: hiện trang phim. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim |
| episodeId | query | string | Không | Gửi khi mở từ đường dẫn hoặc thông báo của một tập |

Trả về `200`:

```json
{
  "id": "ttl_1024",
  "type": "series",
  "title": "Tên phim",
  "status": "RELEASED",
  "releaseAt": "2026-10-02T00:00:00+07:00",
  "year": 2026,
  "countries": ["Việt Nam"],
  "genres": [{ "id": "gen_3", "name": "Tâm lý" }],
  "ageRating": "T13",
  "description": "Mô tả đầy đủ của phim.",
  "posterUrl": "https://api.example/img/ttl_1024.jpg",
  "backdropUrl": "https://api.example/img/ttl_1024_wide.jpg",
  "durationSec": null,
  "episodeCount": { "released": 12, "total": 16 },
  "nextEpisode": { "number": 13, "releaseAt": "2027-01-02T20:00:00+07:00" },
  "directors": [{ "id": "per_11", "name": "Đạo diễn Mẫu" }],
  "cast": [
    { "id": "per_21", "name": "Diễn viên Mẫu Một" },
    { "id": "per_22", "name": "Diễn viên Mẫu Hai" }
  ],
  "badges": ["AI_DUB", "MULTI_LANGUAGE", "SUBTITLE"],
  "maxQuality": "2160",
  "access": "PLAN",
  "canDownload": true,
  "tabs": { "episodes": true, "collection": true, "clips": true, "related": true, "shorts": false },
  "playTarget": {
    "state": "IN_PROGRESS",
    "episodeId": "ep_5",
    "episodeNumber": 5,
    "positionSec": 1500,
    "durationSec": 2700
  }
}
```

- `type`: `movie` hoặc `series`. Phim lẻ thì `durationSec` có số, còn `episodeCount`, `nextEpisode` là `null`, và `playTarget.episodeId`, `episodeNumber` là `null` (FR-038-02).
- `status`: `RELEASED` hoặc `UPCOMING`. Hệ thống đổi giá trị đúng lúc `releaseAt`, app không tự so giờ. `UPCOMING` thì `playTarget` là `null`, `canDownload` là `false`; `releaseAt` là `null` khi chưa có ngày (FR-038-09, TB-038-01, TB-038-02). Có trailer hay không xem ở `tabs.clips`.
- `episodeCount.total` là `null` khi chưa biết tổng số tập. `released` chỉ đếm tập đã phát hành.
- `directors`, `cast` rỗng, hoặc trường khác là `null`, thì app ẩn cả dòng (FR-038-04).
- `badges`: theo F-081. `maxQuality`: theo F-082, là `null` khi không biết.
- `canDownload`: phim này có cho tải không, chưa xét gói của người xem (FR-043-02). Phim bộ thì là `true` khi có ít nhất một tập cho tải.
- `tabs`: tab nào có nội dung với hồ sơ đang gọi; `false` thì app ẩn tab (FR-038-11).
- `playTarget`: tập sẽ phát, hệ thống tính theo FR-038-06 từ vị trí của hồ sơ.

| state của `playTarget` | Nghĩa | App hiện |
|---|---|---|
| `NOT_STARTED` | Chưa xem | Tập 1, từ đầu |
| `IN_PROGRESS` | Đang xem dở | Thanh phần đã xem và thời gian còn lại, FR-038-07 |
| `NEXT` | Tập gần nhất đã xem xong | Tập kế, từ đầu |
| `ALL_WATCHED` | Tập gần nhất là tập cuối đang có, và đã xem xong | Tập 1. `nextEpisode` có `releaseAt` thì TB-038-03, `releaseAt` là `null` thì TB-038-04, `nextEpisode` là `null` thì không có câu nào |
| `REQUESTED` | Đúng tập trong `episodeId` gửi lên | Tập đó, từ chỗ đang dở nếu có |

`episodeId` gửi lên không còn hoặc chưa phát hành thì hệ thống bỏ qua, vẫn trả `200` với `playTarget` như khi không gửi (FR-038-06). Khách thì `state` là `NOT_STARTED` hoặc `REQUESTED`; máy có vị trí đã lưu thì app dùng vị trí đó.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Phim không còn trên MyTV | ER-038-03, gọi API-040-02 với cùng mã phim để có phim tương tự |
| 403 | `PROFILE_RESTRICTED` | Hồ sơ trẻ em mở phim ngoài phạm vi | ER-038-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-038-01 |

## F-039 Danh sách tập

**Dùng lại**: khi bấm một tập, dùng lại API-044-01 `POST /playback/sessions`. Nhận `404 NOT_FOUND` thì theo ER-039-04 và gọi lại API-039-01 cho khoảng đang mở.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `episodeOrder`, theo phim và hồ sơ | Đăng xuất, xoá hồ sơ | Thứ tự cũ trước hay mới trước, FR-039-05 |
| Các khoảng đã mở | Rời trang phim | Xem lại khi mất mạng, ER-039-02 |
| `guestProgress` của F-044 | Theo F-044 | Khách: tập xem dở và tập đã xem, FR-039-08 |

### API-039-01 `GET /titles/{id}/episodes`

Dùng để: lấy các tập của một khoảng. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim bộ |
| from | query | integer | Không | Số tập đầu khoảng, mặc định 1 |
| to | query | integer | Không | Số tập cuối khoảng, mặc định `from` cộng 29. Mỗi lần tối đa 30 tập |

Trả về `200`:

```json
{
  "titleId": "ttl_1024",
  "firstNumber": 1,
  "lastNumber": 125,
  "from": 121,
  "to": 125,
  "items": [
    {
      "id": "ep_121",
      "number": 121,
      "name": "Tên tập",
      "synopsis": "Tóm tắt của tập này.",
      "thumbnailUrl": "https://api.example/img/ep_121.jpg",
      "durationSec": 2700,
      "status": "RELEASED",
      "releaseAt": "2026-12-26T20:00:00+07:00",
      "access": "PLAN",
      "entitlementState": "TRIAL_AVAILABLE",
      "canDownload": true,
      "progress": { "positionSec": 1200, "durationSec": 2700, "isCompleted": false }
    },
    {
      "id": "ep_125",
      "number": 125,
      "name": null,
      "synopsis": null,
      "thumbnailUrl": "https://api.example/img/ep_125.jpg",
      "durationSec": null,
      "status": "UPCOMING",
      "releaseAt": "2027-01-02T20:00:00+07:00",
      "access": "PLAN",
      "entitlementState": "UPCOMING",
      "canDownload": false,
      "progress": null
    }
  ]
}
```

- `items` luôn xếp theo số tập tăng dần. Chọn Mới trước thì app tự đảo, không gọi lại (FR-039-05).
- `firstNumber`, `lastNumber` tính cả tập chưa phát hành. App dùng để dựng hàng khoảng tập, để biết có ô Tới tập không, và để kiểm số vừa gõ (FR-039-01, FR-039-03, ER-039-03). Số nằm trong khoảng mà không có trong `items` thì cũng theo ER-039-03.
- `name`, `synopsis` là `null` thì theo FR-039-06, FR-039-07. Ví dụ trên bỏ bớt tập 122 tới 124 cho gọn.
- `entitlementState`: giá trị `state` của mẫu Entitlement cho tập đó. App dùng cùng `access` để chọn nhãn quyền xem theo FR-072-10.
- `progress` là `null` khi chưa xem. Khách thì luôn là `null`, app lấy phần đã xem từ `guestProgress` trên máy (FR-039-08). `isCompleted` theo FR-044-07; với khách, app tự tính theo cùng luật.
- `status` là `UPCOMING` thì hiện mờ, bấm vào theo TB-039-01; `releaseAt` là `null` thì theo TB-039-02.
- Chương trình thể thao (F-058) dùng cùng API này, lấy `releaseAt` làm ngày của từng số.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `from` lớn hơn `to`, hoặc xin quá 30 tập | Lỗi của app. Báo như ER-039-01 |
| 404 | `NOT_FOUND` | Phim không còn, hoặc là phim lẻ | ER-038-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-039-01 |

## F-040 Nội dung liên quan

**Dùng lại**

- Dùng lại API-059-02 `GET /shorts` với `titleId` là mã phim, cho tab Shorts. Lấy mã, ảnh, tên và thời lượng của video. Bấm một video thì Shorts dùng tiếp đúng danh sách này, nên vuốt chỉ gặp video của phim này (FR-040-06).
- Dùng lại API-044-01 `POST /playback/sessions`, `contentId` là mã của trailer hoặc best cut. App không gửi vị trí của các đoạn này qua API-044-05, nên không vào Xem tiếp (FR-040-04). Lỗi khi phát: `404 NOT_FOUND` thì theo ER-040-04, lỗi khác thì theo ER-040-03.

### API-040-01 `GET /titles/{id}/clips`

Dùng để: lấy trailer và best cut của phim. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim |

Trả về `200`:

```json
{
  "titleId": "ttl_1024",
  "items": [
    {
      "id": "clp_1",
      "kind": "TRAILER",
      "name": "Trailer chính thức",
      "thumbnailUrl": "https://api.example/img/clp_1.jpg",
      "durationSec": 95,
      "ageRating": "P",
      "entitlementState": "PLAYABLE"
    },
    {
      "id": "clp_7",
      "kind": "BEST_CUT",
      "name": "Cảnh gặp lại",
      "thumbnailUrl": "https://api.example/img/clp_7.jpg",
      "durationSec": 210,
      "ageRating": "T18",
      "entitlementState": "LOGIN_REQUIRED"
    }
  ]
}
```

- Hệ thống trả sẵn đúng thứ tự: `TRAILER` trước, `BEST_CUT` sau (FR-040-02). Không phân trang.
- `entitlementState` chỉ là `PLAYABLE` hoặc `LOGIN_REQUIRED`. Giá trị sau chỉ có khi khách gặp đoạn nhãn T16, T18 (FR-040-03).
- Phim sắp phát hành thì nút Xem trailer phát mục `TRAILER` đầu tiên (FR-038-09).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Phim không còn | ER-038-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-040-01 |

### API-040-02 `GET /titles/{id}/related`

Dùng để: lấy phim tương tự. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim. Phim đã bị gỡ vẫn gọi được, để hiện gợi ý ở ER-038-03 |

Trả về `200`:

```json
{
  "titleId": "ttl_1024",
  "items": [
    {
      "id": "ttl_2050",
      "type": "movie",
      "title": "Tên phim khác",
      "posterUrl": "https://api.example/img/ttl_2050.jpg",
      "ageRating": "P",
      "access": "FREE",
      "badges": ["FHD"],
      "progress": null,
      "rank": null
    }
  ]
}
```

`items` là mẫu ContentCard, tối đa 30, không có phim đang mở, không trùng, phim hợp nhất đứng trước (FR-040-05). Không phân trang.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Mã phim chưa từng có | Ẩn phần phim tương tự |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-040-01 |

## F-041 Thích, không thích

`contentId` là mã của thứ được thích:

| Đang xem | `contentId` | Tính cho |
|---|---|---|
| Phim lẻ, phim bộ, ở bất kỳ tập nào | Mã phim, `ttl_…` | Cả phim, FR-041-05 |
| Video ngắn lẻ trong Shorts | Mã video, `sht_…` | Riêng video đó, FR-041-08 |
| Phim ngắn nhiều tập, ở bất kỳ tập nào | Mã phim ngắn, `sse_…` | Cả phim ngắn, FR-041-09 |

Hệ thống dùng lựa chọn này khi trả các dải đề xuất của F-022; app không tự lọc (FR-041-06).

### API-041-01 `GET /me/reactions/{contentId}`

Dùng để: lấy lựa chọn của hồ sơ và số lượt thích. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Theo bảng trên |

Trả về `200`:

```json
{ "contentId": "ttl_1024", "value": "LIKE", "likeCount": 1290 }
```

- `value`: `LIKE`, `DISLIKE`, hoặc `null` khi chưa chọn. Khách thì luôn là `null`.
- `likeCount` là số đầy đủ, app tự rút gọn (FR-041-02). Hệ thống không trả số lượt không thích (FR-041-03).
- Khách bấm Thích, đăng nhập xong thì app gọi API này trước. `value` đã đúng nút vừa bấm thì dừng, chưa đúng thì gọi API-041-02 (FR-041-07).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Nội dung không còn | ER-041-03 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-041-03 |

### API-041-02 `PUT /me/reactions/{contentId}`

Dùng để: chọn Thích hoặc Không thích. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Theo bảng trên |
| value | body | string | Có | `LIKE` hoặc `DISLIKE` |

Thân gửi đi:

```json
{ "value": "LIKE" }
```

Trả về `200`:

```json
{ "contentId": "ttl_1024", "value": "LIKE", "likeCount": 1291 }
```

Hai giá trị loại trừ nhau: gửi `DISLIKE` khi đang là `LIKE` thì hệ thống bỏ lượt thích (FR-041-01). Bấm nhanh nhiều lần thì app chờ lệnh đang gửi xong rồi chỉ gửi lựa chọn cuối (FR-041-04).

Gọi hai lần: kết quả như gọi một lần, `likeCount` không tăng thêm.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách | Mời đăng nhập, FR-041-07 |
| 404 | `NOT_FOUND` | Nội dung không còn | ER-041-02 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-041-02, nút và số về như trước |

### API-041-03 `DELETE /me/reactions/{contentId}`

Dùng để: bỏ chọn. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Theo bảng trên |

Trả về `200`:

```json
{ "contentId": "ttl_1024", "value": null, "likeCount": 1290 }
```

Gọi hai lần: lần sau vẫn trả `200` với `value` là `null`, số không giảm thêm. Lỗi như API-041-02.

## F-042 Danh sách của tôi

**Thứ tự gọi**

1. Mở app, đổi hồ sơ hoặc đăng nhập xong: API-042-01, để mọi nút lưu biết đã lưu hay chưa (FR-042-01).
2. Bấm lưu: API-042-03. Bấm bỏ lưu: API-042-04. Bấm Hoàn tác: API-042-03 kèm `savedAt` cũ.
3. Mở trang danh sách: API-042-02. Xoá nhiều mục: API-042-05.

**Dùng lại**: dải Danh sách của tôi trên trang chủ dùng API của F-022.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `watchlistIds`, theo hồ sơ | Đăng xuất, đổi hồ sơ | Trạng thái nút lưu ở trang phim, banner, Shorts |
| Các trang đã tải của API-042-02, theo hồ sơ | Đăng xuất | Xem khi mất mạng, ER-042-04 |

### API-042-01 `GET /me/watchlist/ids`

Dùng để: biết nội dung nào đã lưu. Ai gọi được: đã đăng nhập. Khách thì không gọi.

Không có tham số.

Trả về `200`:

```json
{ "ids": ["ttl_1024", "ttl_2050", "sse_31"] }
```

Lưu, bỏ lưu, xoá thành công thì app tự sửa danh sách trên máy, không gọi lại.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Dùng danh sách lần trước, không báo; máy chưa có thì nút là dấu cộng (FR-042-01). Bấm lưu vẫn đúng vì API-042-03 gọi lại nhiều lần được |

### API-042-02 `GET /me/watchlist`

Dùng để: hiện trang Danh sách của tôi. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| type | query | string | Không | `series` hoặc `movie`. Bỏ trống là Tất cả |
| cursor | query | string | Không | Lấy từ `nextCursor` |
| limit | query | integer | Không | App gửi 30 (FR-042-05) |

Trả về `200`:

```json
{
  "counts": { "all": 5, "series": 3, "movie": 2 },
  "items": [
    {
      "savedAt": "2026-12-30T20:30:00+07:00",
      "isAvailable": true,
      "releaseAt": null,
      "card": {
        "id": "ttl_1024",
        "type": "series",
        "title": "Tên phim",
        "posterUrl": "https://api.example/img/ttl_1024.jpg",
        "ageRating": "T13",
        "access": "PLAN",
        "badges": ["AI_DUB", "FHD"],
        "progress": { "positionSec": 1200, "durationSec": 2700, "episodeId": "ep_5" },
        "rank": null
      }
    }
  ],
  "nextCursor": null
}
```

- Xếp theo `savedAt`, mới nhất trước. `type=series` gồm cả `shortSeries`; loại khác chỉ có khi bỏ trống `type` (FR-042-06).
- `counts` đã lọc theo hồ sơ. `series` hoặc `movie` bằng 0 thì app ẩn bộ lọc; `all` bằng 0 thì hiện TB-042-05.
- `isAvailable` là `false` khi nội dung không còn trên MyTV; `card` vẫn có tên và ảnh để hiện mờ (FR-042-08, TB-042-06).
- `releaseAt` chỉ có giá trị với phim sắp phát hành.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách mở trang này từ nơi khác | Mời đăng nhập, FR-042-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-042-03 |

### API-042-03 `PUT /me/watchlist/{contentId}`

Dùng để: lưu một nội dung, và hoàn tác khi vừa bỏ lưu. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Mã phim, video ngắn hoặc phim ngắn. Không nhận mã tập (FR-042-02) |
| savedAt | body | string | Không | Chỉ gửi khi Hoàn tác, lấy từ API-042-04, để mục về đúng chỗ cũ |

Thân gửi đi khi Hoàn tác (lưu bình thường thì gửi `{}`):

```json
{ "savedAt": "2026-12-28T09:15:00+07:00" }
```

Trả về `200`:

```json
{ "contentId": "ttl_1024", "savedAt": "2026-12-28T09:15:00+07:00" }
```

Gọi hai lần: danh sách vẫn có một mục, `savedAt` của lần lưu đầu giữ nguyên.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Gửi mã tập, hoặc `savedAt` ở tương lai | Lỗi của app. Báo như ER-042-02 |
| 401 | `AUTH_REQUIRED` | Khách | Mời đăng nhập, FR-042-03 |
| 404 | `NOT_FOUND` | Nội dung không còn | ER-042-02 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-042-02, nút về như trước |

### API-042-04 `DELETE /me/watchlist/{contentId}`

Dùng để: bỏ lưu một nội dung, hoặc xoá mục không còn trên MyTV (TB-042-06). Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Mã đã lưu |

Trả về `200`:

```json
{ "contentId": "ttl_1024", "savedAt": "2026-12-28T09:15:00+07:00" }
```

App giữ `savedAt` này trong 5 giây để Hoàn tác (TB-042-02).

Gọi hai lần: lần sau vẫn trả `200`, `savedAt` là `null`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-042-02; xoá từ TB-042-06 thì ER-042-05 |

### API-042-05 `POST /me/watchlist/remove`

Dùng để: xoá nhiều mục một lần. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentIds | body | array | Không | Các mục đã chọn. Bắt buộc khi không có `all` |
| all | body | boolean | Không | `true` khi bấm Chọn tất cả; gồm cả mục chưa cuộn tới (FR-042-07) |
| type | body | string | Không | Đi với `all`: bộ lọc đang mở, `series` hoặc `movie` |
| exceptIds | body | array | Không | Đi với `all`: các mục đã bỏ đánh dấu sau khi Chọn tất cả |

Thân gửi đi:

```json
{ "contentIds": ["ttl_1024", "ttl_2050", "ttl_3001"] }
```

Trả về `200`:

```json
{ "removedCount": 3 }
```

Xoá hết hoặc không xoá mục nào, không xoá dở. TB-042-04 ghi theo `removedCount`.

Gọi hai lần: mục đã xoá thì bỏ qua, vẫn trả `200`. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Không có `contentIds` và cũng không có `all` | Nút Xoá đã tắt khi chưa chọn mục nào. Vẫn gặp thì ER-042-05 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-042-05, các mục vẫn đang được chọn |

## F-043 Tải xuống xem offline

**Thứ tự gọi**

1. Bấm nút tải: API-043-01, để biết có được tải không và mở bảng Tải xuống.
2. Bấm Tải: app thêm vào hàng chờ trên máy. Tới lượt bản nào mới gọi API-043-02 cho bản đó, rồi tải file.
3. Mở app, quay lại app khi có mạng, hoặc bấm Gia hạn: API-043-03.
4. Huỷ hoặc xoá: app xoá file ngay, rồi gọi API-043-04 khi có mạng.

Trang Tải xuống đọc hoàn toàn từ máy, không có API lấy danh sách.

**Dùng lại**

- Dùng lại API-044-05 `POST /me/progress`, gửi vị trí đã xem khi không có mạng, kèm `watchedAt` là giờ xem. Hệ thống giữ vị trí của lần xem gần nhất (FR-043-13).
- Phát bản đã tải thì không gọi API-044-01. Mọi thứ trình phát cần nằm trong `playback` của API-043-02, lưu cùng bản tải.
- Dùng lại API của F-066: `GET /plans`, cho nút Xem gói ở TB-043-01 và ER-043-08. Mã gói lấy từ `requiredPlans`.
- Chất lượng tải và mục chỉ tải bằng Wi-Fi lưu trên máy (FR-076-04, FR-076-05), không gọi API.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Hàng chờ và từng bản tải: `downloadId`, mã hồ sơ, mã phim, mã tập, tên, ảnh, chất lượng, dung lượng, trạng thái, phần trăm, và `playback` của API-043-02 | Xoá bản tải, đăng xuất (F-009), xoá hồ sơ (F-014) | Trang Tải xuống, nút tải ở trang phim và danh sách tập |
| `expiresAt` của từng bản | Như trên | Bằng lúc tải đủ 100% hoặc lúc gia hạn, cộng `validForSec`. Tới giờ thì không bắt đầu lượt xem mới (FR-043-11) |
| `lastTrustedAt` | Xoá app | Giờ muộn nhất từng biết, từ `serverTime` và từ đồng hồ máy. Đồng hồ máy chỉ sớm hơn mốc này thì dùng mốc này, nên lùi giờ không kéo dài hạn (FR-043-09) |
| `localProgress`, `pendingProgress` của F-044 | Theo F-044 | Mở lại đúng chỗ khi mất mạng; gửi vị trí khi có mạng |

File tải xuống được mã hoá, chỉ phát được trong app, không nằm trong bản sao lưu iCloud.

**Lỗi app tự phát hiện, không từ API**: ER-043-01, ER-043-02, ER-043-03, ER-043-04, ER-043-05, ER-043-09, ER-043-11.

### API-043-01 `GET /me/downloads/options`

Dùng để: hiện bảng Tải xuống. Ai gọi được: đã đăng nhập. Khách bấm nút tải thì app mời đăng nhập, không gọi (FR-043-01).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| titleId | query | string | Có | Mã phim |
| from | query | integer | Không | Với phim bộ: số tập đầu |
| to | query | integer | Không | Với phim bộ: số tập cuối, mỗi lần tối đa 30 tập |

Trả về `200`:

```json
{
  "titleId": "ttl_1024",
  "qualities": ["480", "720", "1080"],
  "audioTracks": [
    { "id": "aud_ko", "name": "Tiếng Hàn", "kind": "ORIGINAL", "language": "ko", "voiceName": null, "isDefault": true },
    { "id": "aud_ai_1", "name": "Thuyết minh AI, nữ miền Bắc", "kind": "AI_VOICE_OVER", "language": "vi", "voiceName": "nữ miền Bắc", "isDefault": false }
  ],
  "subtitleTracks": [
    { "id": "sub_vi", "name": "Tiếng Việt", "language": "vi", "isAi": false, "isDefault": false }
  ],
  "requiredPlans": [],
  "items": [
    {
      "contentId": "ep_5",
      "episodeNumber": 5,
      "canDownload": true,
      "entitlementState": "PLAYABLE",
      "videoBytes": { "480": 310000000, "720": 612000000, "1080": 1150000000 },
      "audioBytes": { "aud_ko": 24000000, "aud_ai_1": 24000000 },
      "subtitleBytes": { "sub_vi": 90000 }
    }
  ]
}
```

- Phim lẻ thì `items` có một mục, `contentId` là mã phim, `episodeNumber` là `null`.
- `audioTracks`, `subtitleTracks`: cùng mã và cùng nghĩa với F-049. Chọn sẵn theo lựa chọn đang dùng (F-083); chưa có thì theo `isDefault`.
- `qualities` chỉ gồm mức mà nội dung có và gói xem được (FR-043-03). Dung lượng của một bản là hình theo mức đã chọn cộng các âm thanh, phụ đề đã chọn.
- Tập mà người xem bấm có `entitlementState` khác `PLAYABLE` thì app không mở bảng mà hiện TB-043-01; `requiredPlans` có tên các gói xem trọn được. Hồ sơ trẻ em thì ẩn nút Xem gói.
- Trong bảng, tập có `canDownload` là `false` hoặc `entitlementState` khác `PLAYABLE` thì hiện mờ, không chọn được (FR-043-04).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `DOWNLOAD_NOT_ALLOWED` | Phim vừa thôi cho tải | ER-043-07, ẩn nút tải |
| 404 | `NOT_FOUND` | Phim không còn | ER-043-07 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, app đã tự thử lại ba lần | ER-043-06 kèm mã HTTP |

### API-043-02 `POST /me/downloads`

Dùng để: xin tải một nội dung, lấy đường dẫn file và khoá bản quyền. Ai gọi được: đã đăng nhập. Gửi kèm `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | body | string | Có | Mã phim lẻ hoặc mã tập |
| quality | body | string | Có | Một giá trị trong `qualities` |
| audioIds | body | array | Có | Ít nhất một |
| subtitleIds | body | array | Có | Rỗng khi không chọn phụ đề |

Thân gửi đi:

```json
{
  "contentId": "ep_5",
  "quality": "720",
  "audioIds": ["aud_ai_1"],
  "subtitleIds": ["sub_vi"]
}
```

Trả về `201`:

```json
{
  "downloadId": "dl_501",
  "contentId": "ep_5",
  "quality": "720",
  "sizeBytes": 636090000,
  "fileUrl": "https://api.example/dl/dl_501.m3u8",
  "fileUrlExpiresAt": "2026-12-31T20:30:00+07:00",
  "drm": {
    "type": "FAIRPLAY",
    "licenseUrl": "https://api.example/drm/dl_501",
    "certificateUrl": "https://api.example/drm/certificate"
  },
  "validForSec": 172800,
  "serverTime": "2026-12-30T20:30:00+07:00",
  "playback": {
    "durationSec": 2700,
    "isProtected": true,
    "previewImagesUrl": "https://api.example/preview/ep_5.vtt",
    "creditsStartSec": 2580,
    "ageRating": "T13",
    "warning": { "scenes": ["bạo lực"], "genres": ["Hành động"], "durationSec": 5, "repeatAtSec": [1350] },
    "logoCorners": [],
    "audioTracks": [
      { "id": "aud_ai_1", "name": "Thuyết minh AI, nữ miền Bắc", "kind": "AI_VOICE_OVER", "language": "vi", "voiceName": "nữ miền Bắc", "isDefault": false }
    ],
    "subtitleTracks": [
      { "id": "sub_vi", "name": "Tiếng Việt", "language": "vi", "isAi": false, "isDefault": false }
    ],
    "nextEpisode": {
      "episodeId": "ep_6",
      "number": 6,
      "name": "Tên tập",
      "ageRating": "T13",
      "releaseAt": "2026-12-20T20:00:00+07:00",
      "entitlementState": "PLAYABLE"
    }
  }
}
```

- `playback`: các trường cùng tên, cùng nghĩa với API-044-01, để xem khi mất mạng vẫn có nhãn độ tuổi, cảnh báo và thẻ Tập kế tiếp (F-053, F-099). App tải luôn hình xem trước ở `previewImagesUrl`. `audioTracks`, `subtitleTracks` chỉ có những mục đã chọn (FR-043-03).
- `validForSec` là 48 giờ. App tính từ lúc bản tải đủ 100%, không phải từ lúc gọi API (FR-043-09).
- `fileUrl` hết hạn khi đang tải dở thì app gọi lại API này với cùng thân gửi đi, nhận đường dẫn mới và tải tiếp phần còn lại (FR-043-07). App cũng gọi lại trước khi chạy tiếp một bản đang tạm dừng hoặc đang chờ mạng, để biết nội dung còn được tải không (ER-043-07).

Gọi hai lần: cùng hồ sơ, cùng máy, cùng `contentId` thì trả `200` với `downloadId` cũ và đường dẫn mới, không tạo bản thứ hai (FR-043-02).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Sai mức, sai mã âm thanh hoặc phụ đề | ER-043-06 kèm mã HTTP |
| 403 | `PLAN_REQUIRED` | Hết quyền xem trọn trong lúc chờ tới lượt | TB-043-01, FR-043-01 |
| 403 | `DOWNLOAD_NOT_ALLOWED` | Nội dung thôi cho tải | ER-043-07 |
| 404 | `NOT_FOUND` | Nội dung bị gỡ | ER-043-07 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, app đã tự thử lại ba lần | ER-043-06 kèm mã HTTP; bản kế trong hàng vẫn tải (FR-043-05) |

### API-043-03 `POST /me/downloads/renewals`

Dùng để: gia hạn các bản tải trên máy này, của mọi hồ sơ. Ai gọi được: đã đăng nhập. Hệ thống kiểm theo tài khoản và `X-Device-Id`, bỏ qua `X-Profile-Id` (FR-043-10).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| downloadIds | body | array | Có | Các bản đã tải đủ, kể cả đã hết hạn. Mỗi lần tối đa 50, nhiều hơn thì gọi nhiều lần |

Thân gửi đi:

```json
{ "downloadIds": ["dl_501", "dl_377", "dl_204", "dl_190"] }
```

Trả về `200`:

```json
{
  "serverTime": "2026-12-30T20:30:00+07:00",
  "results": [
    { "downloadId": "dl_501", "status": "RENEWED", "validForSec": 172800, "licenseUrl": "https://api.example/drm/dl_501", "requiredPlans": [] },
    { "downloadId": "dl_377", "status": "PLAN_REQUIRED", "validForSec": null, "licenseUrl": null, "requiredPlans": [{ "id": "plan_basic", "name": "Gói Cơ bản" }] },
    { "downloadId": "dl_204", "status": "NOT_ALLOWED", "validForSec": null, "licenseUrl": null, "requiredPlans": [] },
    { "downloadId": "dl_190", "status": "ERROR", "validForSec": null, "licenseUrl": null, "requiredPlans": [] }
  ]
}
```

| status | Nghĩa | App làm gì |
|---|---|---|
| `RENEWED` | Được thêm 48 giờ tính từ `serverTime` | Lấy khoá mới ở `licenseUrl`, sửa `expiresAt`. Bấm nút Gia hạn thì hiện TB-043-06; tự gia hạn thì không báo |
| `PLAN_REQUIRED` | Gói không còn xem được nội dung | Giữ giờ cũ, xem được tới hết giờ. Hết giờ hoặc bấm Gia hạn thì ER-043-08 |
| `NOT_ALLOWED` | Nội dung bị gỡ hoặc thôi cho tải | Giữ giờ cũ, xem được tới hết giờ. Hết giờ hoặc bấm Gia hạn thì ER-043-07 |
| `ERROR` | Hệ thống chưa gia hạn được bản này | Giữ giờ cũ. Bấm Gia hạn thì ER-043-10; tự gia hạn thì không báo, thử lại ở lần mở app sau |

Gọi hai lần: hạn tính lại từ lần gọi sau, không cộng dồn. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `TOKEN_EXPIRED`, `DEVICE_REMOVED` | Phiên hết hạn hoặc thiết bị bị gỡ, không làm mới được | Giữ file, khoá trang Tải xuống theo ER-043-12 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-043-10 khi người xem bấm Gia hạn; tự gia hạn thì không báo |

### API-043-04 `DELETE /me/downloads/{id}`

Dùng để: báo hệ thống bản tải đã bị huỷ hoặc xoá, để thu lại khoá bản quyền. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `downloadId` |

Trả về `204`, không có thân.

App xoá file trên máy trước, không chờ API. Mất mạng hoặc lỗi thì giữ lại lệnh này và gửi khi có mạng, không báo người xem. Xoá nhiều bản thì gọi lần lượt từng bản. Bản chưa tới lượt tải thì chưa có `downloadId`, không cần gọi.

Gọi hai lần: lần sau vẫn trả `204`.

Không có lỗi riêng.

## F-081 Nhãn Thuyết minh AI, Đa ngôn ngữ

Dùng lại API-038-01 cho trang phim, và mẫu ContentCard cho poster ở mọi nơi. Trường cần: `badges`.

| Mã trong `badges` | App hiện | Có ở |
|---|---|---|
| `AI_DUB` | Thuyết minh AI | Trang phim, poster |
| `MULTI_LANGUAGE` | Đa ngôn ngữ | Trang phim, poster |
| `FHD`, `UHD` | Biểu tượng Full HD, 4K (F-082) | Chỉ poster; trang phim dùng `maxQuality` |
| `DUB` | Lồng tiếng | Trang phim |
| `VOICE_OVER` | Thuyết minh | Trang phim |
| `SUBTITLE` | Phụ đề | Trang phim |

- Hệ thống trả nhãn đúng thứ tự ưu tiên của FR-081-02. Với ContentCard, hệ thống trả tối đa hai nhãn; nhiều hơn thì app chỉ lấy hai nhãn đầu mà app biết.
- `badges` rỗng thì không hiện gì (FR-081-04). Thiếu trường, hoặc sai kiểu, thì theo ER-081-01. Mã lạ thì bỏ qua mã đó, ER-081-02.
- Nhãn đổi ở hệ thống quản trị thì `ETag` của trang và của dải cũng đổi, để lần tải kế tiếp thấy ngay (FR-081-01).

## F-082 Biểu tượng Full HD và 4K

**Dùng lại**

- Dùng lại API-038-01: `maxQuality` của phim. `2160` là 4K, `1080` là Full HD; giá trị nhỏ hơn thì không hiện, `null` thì theo ER-082-01. Phim bộ chỉ có một giá trị chung (FR-082-03).
- Trên poster: nhãn `FHD` hoặc `UHD` trong `badges` của ContentCard, theo F-081.
- Dùng lại API của F-068: `GET /me/subscription`, trường `maxQuality` là mức cao nhất của gói. Khách thì không gọi.
- Dùng lại API của F-072: `GET /entitlements/{contentId}`, trường `state`, đã có sẵn từ lúc mở trang phim.
- Dùng lại API của F-066: `GET /plans`, cho nút Xem gói có 4K. App đưa lên đầu các gói xem được phim này và có `maxQuality` đủ mức.

App hiện TB-082-01 khi đủ cả ba: `state` là `PLAYABLE`, `maxQuality` của phim từ `1080` trở lên, và `maxQuality` của gói nhỏ hơn của phim. Tên mức trong câu lấy theo hai giá trị này. Người đã đăng nhập xem phim miễn phí mà chưa có gói nào thì không có câu này. API gói lỗi hoặc thiếu trường thì theo ER-082-02.

## F-108 Bộ sưu tập

### API-108-01 `GET /titles/{id}/collection`

Dùng để: hiện tab Bộ sưu tập. Ai gọi được: khách, đã đăng nhập. App chỉ gọi khi `tabs.collection` của API-038-01 là `true` (FR-108-01).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim đang mở |
| collectionId | query | string | Không | Chỉ gửi khi tải tiếp một bộ dài |
| cursor | query | string | Không | Đi với `collectionId`, lấy từ `nextCursor` của bộ đó |
| limit | query | integer | Không | Số phim mỗi bộ, app gửi 30 |

Trả về `200`:

```json
{
  "titleId": "ttl_3002",
  "collections": [
    {
      "id": "col_8",
      "name": "Tên bộ sưu tập",
      "total": 2,
      "items": [
        {
          "order": 1,
          "isCurrent": false,
          "releaseAt": null,
          "card": {
            "id": "ttl_3001",
            "type": "movie",
            "title": "Tên phim phần một",
            "posterUrl": "https://api.example/img/ttl_3001.jpg",
            "ageRating": "P",
            "access": "FREE",
            "badges": ["UHD"],
            "progress": { "positionSec": 1800, "durationSec": 6600, "episodeId": null },
            "rank": null
          }
        },
        {
          "order": 2,
          "isCurrent": true,
          "releaseAt": null,
          "card": {
            "id": "ttl_3002",
            "type": "movie",
            "title": "Tên phim phần hai",
            "posterUrl": "https://api.example/img/ttl_3002.jpg",
            "ageRating": "P",
            "access": "PLAN",
            "badges": ["UHD"],
            "progress": null,
            "rank": null
          }
        }
      ],
      "nextCursor": null
    }
  ]
}
```

- `items` theo thứ tự nên xem. `order` đánh từ 1, liền nhau, chỉ đếm phim hồ sơ này xem được; phim bị gỡ thì hệ thống tự dồn số (FR-108-02, ER-108-03).
- `isCurrent` là phim đang mở (FR-108-03). `releaseAt` chỉ có giá trị với phim chưa phát hành (FR-108-04).
- Mỗi mục trong `collections` là một phần riêng trong tab (FR-108-06). Gửi `collectionId` thì chỉ trả bộ đó.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Phim không còn, hoặc không còn thuộc bộ nào | Ẩn tab Bộ sưu tập |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-108-01 |

Bấm một phim mà API-038-01 trả `404` thì theo ER-108-03, rồi gọi lại API này.

## F-109 Tìm theo diễn viên, đạo diễn

**Dùng lại**

- Dùng lại API-038-01: `directors`, `cast`, mỗi người có `id` và `name`. App hiện 5 người đầu của `cast`, đủ danh sách trong bảng mô tả (FR-109-02).
- Dùng lại API của F-025: `GET /search` với `personId` là `id` của người đó, và `q` là `name` để hiện trong ô tìm. Có `personId` thì hệ thống chỉ trả nội dung người đó đóng hoặc đạo diễn, nên hai người trùng tên không lẫn nhau (FR-109-03).
- Người xem sửa chữ trong ô tìm thì app bỏ `personId`, tìm như bình thường.
- Lỗi của `GET /search` thì theo ER-109-02; mất mạng thì theo ER-109-01.
