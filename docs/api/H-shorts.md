# API nhóm H: Shorts

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/H-shorts.md). Mọi API ở đây khách gọi được. Hồ sơ trẻ em không có tab Shorts (F-016): app không gọi, vẫn gọi thì hệ thống trả `403 PROFILE_RESTRICTED`.

**ShortCard**: một video trong luồng. Gồm mọi trường của ContentCard, thêm các trường dưới đây. `type` là `short` với video ngắn lẻ, `shortSeries` với phim ngắn nhiều tập.

```json
{
  "id": "sht_7001",
  "type": "short",
  "title": "Cảnh gặp lại sau mười năm",
  "posterUrl": "https://api.example/img/sht_7001.jpg",
  "ageRating": "P",
  "access": "FREE",
  "badges": [],
  "progress": null,
  "rank": null,
  "description": "Hai người gặp lại nhau ở sân ga, đúng nơi họ đã chia tay.",
  "durationSec": 48,
  "streamUrl": "https://api.example/stream/sht_7001.m3u8",
  "streamUrlExpiresAt": "2026-12-30T22:30:00+07:00",
  "likeCount": 1290,
  "reaction": null,
  "source": { "contentId": "ttl_1024", "type": "series", "title": "Tên phim" },
  "episode": null
}
```

- `streamUrl` có sẵn với video ngắn lẻ, vì loại này luôn miễn phí (FR-059-05): app phát thẳng và tải trước được, không mở phiên phát, không tính số máy. Phim ngắn nhiều tập thì `streamUrl` là `null`, app phát bằng API-044-01. Quá `streamUrlExpiresAt` thì gọi API-059-03 lấy địa chỉ mới.
- `reaction` là `LIKE`, `DISLIKE` hoặc `null`, cùng nghĩa với `value` của API-041-01; khách thì luôn là `null`.
- `source`: nội dung gốc, dùng ở F-061. `episode`: tập sẽ phát, chỉ có khi `type` là `shortSeries`, xem F-060.

## F-059 Luồng video ngắn

**Thứ tự gọi**

1. Mở tab lần đầu: API-059-01 lấy chuyên mục và API-059-02 với `category` là `new`, gọi cùng lúc.
2. Đang phát video nào thì tải trước đoạn đầu `streamUrl` của video kế. Còn 5 video là hết thì gọi API-059-02 với `cursor` (FR-059-04).
3. Đổi chuyên mục: đã mở rồi thì dùng danh sách đang giữ, chưa mở thì API-059-02 với `category` đó. Vuốt xuống ở video đầu thì gọi API-059-02 không có `cursor`.
4. Mở từ trang phim: danh sách của API-059-02 với `titleId`, lấy ở F-040. Mở từ tìm kiếm, thẻ nội dung, đường dẫn: API-059-03, rồi API-059-02 với `category` là `new` cho các video sau; bỏ qua video trùng. Cách mở nào thì video cũng tự phát, kể cả từ đường dẫn (FR-059-03).
5. Thích: Dùng lại API-041-02, API-041-03, với `contentId` là `id` của ShortCard. Lưu: Dùng lại API-042-03, API-042-04; trạng thái nút lưu lấy từ `watchlistIds` trên máy (API-042-01). Chia sẻ: app tự ghép đường dẫn từ `id` (F-101).

Video khoá theo độ tuổi: app so `ageRating` với `minRating` của API-017-01 `GET /me/parental-lock`. Bị khoá thì không tải trước và không tự phát, dù đã có `streamUrl`; nhập đúng mã thì phát.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `shortsState`, theo hồ sơ: chuyên mục đang mở; với mỗi chuyên mục là các video đã tải, video đang xem, giây, đang phát hay dừng, `nextCursor`; và giờ rời app | Rời app quá 30 phút, dù app có bị đóng hẳn hay không; đổi hồ sơ; đăng xuất | Về đúng video, đúng giây, FR-059-11, FR-059-12 |
| `shortsMuted` | Xoá app | Nhớ tắt tiếng, FR-059-08 |
| `shortsGuideSeen` | Xoá app | Hướng dẫn chỉ hiện lần đầu, TB-059-01 |

### API-059-01 `GET /shorts/categories`

Dùng để: lấy hàng chuyên mục ở đầu màn hình. Ai gọi được: khách, đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "items": [
    { "id": "new", "name": "New" },
    { "id": "hot_dramas", "name": "Hot Dramas" },
    { "id": "best_scenes", "name": "Best Scenes" },
    { "id": "sports", "name": "Sports" },
    { "id": "shows", "name": "Shows" }
  ]
}
```

Hệ thống luôn trả `new` ở đầu.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Dùng hàng chuyên mục lần trước; máy chưa có thì ẩn hàng này, video của `new` vẫn phát |

### API-059-02 `GET /shorts`

Dùng để: lấy các video của một chuyên mục, hoặc của một phim. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| category | query | string | Không | `id` của chuyên mục. Bỏ trống là `new` |
| titleId | query | string | Không | Chỉ video trích từ phim này (F-040). Có `titleId` thì bỏ qua `category` |
| cursor | query | string | Không | Trang kế. Bỏ trống thì hệ thống xếp một danh sách mới |
| limit | query | integer | Không | Mặc định 20, tối đa 50 |

Trả về `200`:

```json
{
  "category": "new",
  "items": [
    {
      "id": "sht_7001", "type": "short", "title": "Cảnh gặp lại sau mười năm",
      "posterUrl": "https://api.example/img/sht_7001.jpg", "ageRating": "P", "access": "FREE",
      "badges": [], "progress": null, "rank": null,
      "description": "Hai người gặp lại nhau ở sân ga, đúng nơi họ đã chia tay.",
      "durationSec": 48,
      "streamUrl": "https://api.example/stream/sht_7001.m3u8",
      "streamUrlExpiresAt": "2026-12-30T22:30:00+07:00",
      "likeCount": 1290, "reaction": null,
      "source": { "contentId": "ttl_1024", "type": "series", "title": "Tên phim" },
      "episode": null
    },
    {
      "id": "sse_31", "type": "shortSeries", "title": "Tên phim ngắn",
      "posterUrl": "https://api.example/img/sse_31.jpg", "ageRating": "T13", "access": "PLAN",
      "badges": [], "progress": { "positionSec": 40, "durationSec": 95, "episodeId": "ep_3105" }, "rank": null,
      "description": "Cô gái trở về quê và phát hiện một bí mật.",
      "durationSec": null, "streamUrl": null, "streamUrlExpiresAt": null,
      "likeCount": 8800, "reaction": "LIKE",
      "source": null,
      "episode": { "id": "ep_3105", "number": 5, "total": 40, "durationSec": 95, "entitlementState": "TRIAL_AVAILABLE", "isResumed": true }
    }
  ],
  "nextCursor": "c_20"
}
```

- Hệ thống đã bỏ video nhãn T16, T18 khi người gọi là khách (FR-059-05), và bỏ nội dung đã gỡ. Trong một danh sách không có mục trùng.
- `items` rỗng ở trang đầu thì TB-059-05. `nextCursor` là `null` và đã vuốt qua mục cuối thì TB-059-04.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `cursor` đã hết hạn | Gọi lại không có `cursor`, bỏ qua các video đã xem trong lượt này |
| 404 | `NOT_FOUND` | Không còn chuyên mục đó | Về `new`, gọi lại API-059-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Chưa có video nào thì ER-059-01. Đang tải thêm thì tự thử lại, video đang phát không dừng; vuốt tới cuối mà chưa tải được thì ER-059-01 |

### API-059-03 `GET /shorts/{id}`

Dùng để: mở một video khi app chỉ có mã, hoặc lấy `streamUrl` mới. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã video ngắn lẻ. Phim ngắn nhiều tập thì dùng API-060-01 |

Trả về `200` một ShortCard, như ví dụ ở đầu tài liệu:

```json
{
  "id": "sht_7002", "type": "short", "title": "Pha đi bóng qua bốn người",
  "posterUrl": "https://api.example/img/sht_7002.jpg", "ageRating": "P", "access": "FREE",
  "badges": [], "progress": null, "rank": null,
  "description": null, "durationSec": 31,
  "streamUrl": "https://api.example/stream/sht_7002.m3u8",
  "streamUrlExpiresAt": "2026-12-30T22:30:00+07:00",
  "likeCount": 530, "reaction": null,
  "source": { "contentId": "evt_1988", "type": "event", "title": "Hà Nội gặp Hải Phòng" },
  "episode": null
}
```

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách mở video nhãn T16, T18 | ER-059-06, mời đăng nhập theo F-011 |
| 403 | `PROFILE_RESTRICTED` | Mở đường dẫn khi đang ở hồ sơ trẻ em | ER-059-06, theo F-016 |
| 404 | `NOT_FOUND` | Video đã bị gỡ | ER-059-05 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-059-02 |

Lỗi khi đang phát `streamUrl`: `403` hoặc hết hạn thì app gọi API này một lần rồi phát lại từ giây đang xem; vẫn lỗi thì ER-059-02.

## F-060 Phim ngắn nhiều tập

**Thứ tự gọi**

1. Trong luồng Shorts, ShortCard đã có `episode` và số tập. Mở từ Xem tiếp, Danh sách của tôi, chuyên mục, tìm kiếm: API-060-01. Mở từ thông báo tập mới, đường dẫn: API-060-01 kèm `episodeId`; từ đường dẫn thì chờ bấm mới gọi API-044-01 (FR-060-07).
2. Phát một tập: Dùng lại API-044-01 `POST /playback/sessions` với `contentId` là mã phim ngắn (`sse_…`), `episodeId` là mã tập. Phim ngắn đứng ngay sau một video ngắn lẻ thì app gọi sẵn khi video lẻ đang phát, để vuốt tới là có hình; vuốt đi chỗ khác thì đóng phiên bằng API-044-03.
3. Bấm Danh sách tập: API-060-02 cho khoảng có tập đang phát.
4. Hết tập: đọc `nextEpisode` của API-044-01, cùng cách hiểu như F-099. `null` thì TB-060-04; `UPCOMING` thì ER-060-02 với `releaseAt`; còn lại thì sang tập. Còn 5 giây là hết tập, app gọi API-044-03 với `isCompleted` là `true`, rồi API-044-01 cho tập kế với `AUTO_NEXT`. Phần cuối của tập đang phát đã tải nên vẫn chạy hết, tập kế có hình ngay (FR-060-04). Ở màn riêng mà tự phát tập kế đang tắt thì không gọi trước (FR-076-02).
5. Vị trí được ghi qua API-044-02 và API-044-03. Khách thì lưu trong `guestProgress` theo FR-044-06, và dùng chỗ đó thay cho `episode` hệ thống trả.

**Tập cần gói** (FR-060-11, FR-060-13, FR-103-12)

- `403 PLAN_REQUIRED`: dừng ở ảnh của tập, nút chính theo `details.entitlement`. `401 AUTH_REQUIRED` với khách: nút Đăng nhập để xem.
- Bấm Xem thử: gọi lại API-044-01 với `allowTrial` là `true`. Từ đó tới khi hết phút, sang tập nào của bộ này app cũng gửi `allowTrial` là `true`, nên không hỏi lại.
- `trialRemainingSec` là phút còn lại của cả bộ, vì `trialUnitId` của mọi tập là mã bộ. Tập miễn phí thì trường này là `null` và không trừ phút.
- API-044-02 trả `stopReason` là `TRIAL_ENDED` thì hiện màn chọn gói. Đóng màn thì dùng lại API-072-01 `GET /entitlements/{contentId}` với mã tập để vẽ nút trên ảnh của tập.

**Dùng lại khác**: thích và lưu gửi mã cả phim, `sse_…` (API-041-02, API-041-03, API-042-03, API-042-04). Công tắc Tự phát tập kế lưu trên máy (F-076), app tự quyết định sang tập hay dừng, không gọi API. App không gọi API quảng cáo của F-073 cho phim ngắn (FR-060-14). Phim trong Xem tiếp lấy từ `GET /me/continue-watching` (F-021). Đường dẫn của một tập do app tự ghép (F-101).

### API-060-01 `GET /shorts/series/{id}`

Dùng để: mở một phim ngắn ở màn riêng, và lấy phim ngắn gợi ý khi hết phim. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim ngắn |
| episodeId | query | string | Không | Tập trong đường dẫn chia sẻ hoặc trong thông báo tập mới. Có thì `episode` là đúng tập này |

Trả về `200`, gồm mọi trường của ShortCard và thêm `related`:

```json
{
  "id": "sse_31", "type": "shortSeries", "title": "Tên phim ngắn",
  "posterUrl": "https://api.example/img/sse_31.jpg", "ageRating": "T13", "access": "PLAN",
  "badges": [], "progress": { "positionSec": 40, "durationSec": 95, "episodeId": "ep_3105" }, "rank": null,
  "description": "Cô gái trở về quê và phát hiện một bí mật.",
  "durationSec": null, "streamUrl": null, "streamUrlExpiresAt": null,
  "likeCount": 8800, "reaction": "LIKE",
  "source": null,
  "episode": { "id": "ep_3105", "number": 5, "total": 40, "durationSec": 95, "entitlementState": "TRIAL_AVAILABLE", "isResumed": true },
  "related": [
    {
      "id": "sse_44", "type": "shortSeries", "title": "Tên phim ngắn khác",
      "posterUrl": "https://api.example/img/sse_44.jpg", "ageRating": "P", "access": "FREE",
      "badges": [], "progress": null, "rank": null
    }
  ]
}
```

- `episode`: tập sẽ phát. `isResumed` là `true` khi đó là tập đang xem dở, app hiện TB-060-01; chưa xem thì là Tập 1. `total` là `null` khi chưa biết tổng số tập, app chỉ ghi "Tập 5".
- `episode.entitlementState`: giá trị `state` của mẫu Entitlement cho tập đó. `access` ở ngoài là của cả phim: `PLAN` khi có ít nhất một tập cần gói.
- `related`: tối đa ba phim ngắn khác, không có phim đang xem. Rỗng thì nút Xem phim ngắn khác mở chuyên mục Hot Dramas (FR-060-12).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `AUTH_REQUIRED` | Khách mở phim nhãn T16, T18 | Mời đăng nhập theo F-011 |
| 403 | `PROFILE_RESTRICTED` | Hồ sơ trẻ em | ER-060-07 |
| 404 | `NOT_FOUND` | Phim đã bị gỡ | ER-060-05 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-060-03, không ghi số tập |

`episodeId` gửi lên không còn thì vẫn trả `200` với `episode` là `null`: app hiện ER-060-04 và mở Danh sách tập.

### API-060-02 `GET /shorts/series/{id}/episodes`

Dùng để: hiện Danh sách tập. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã phim ngắn |
| from | query | integer | Không | Số tập đầu khoảng, mặc định 1 |
| to | query | integer | Không | Số tập cuối khoảng, mặc định `from` cộng 29. Mỗi lần tối đa 30 tập |

Trả về `200`:

```json
{
  "seriesId": "sse_31",
  "firstNumber": 1,
  "lastNumber": 40,
  "from": 31,
  "to": 40,
  "items": [
    {
      "id": "ep_3134",
      "number": 34,
      "thumbnailUrl": "https://api.example/img/ep_3134.jpg",
      "durationSec": 95,
      "status": "RELEASED",
      "releaseAt": "2026-12-20T20:00:00+07:00",
      "access": "PLAN",
      "entitlementState": "TRIAL_AVAILABLE",
      "progress": { "positionSec": 95, "durationSec": 95, "isCompleted": true }
    },
    {
      "id": "ep_3140",
      "number": 40,
      "thumbnailUrl": "https://api.example/img/ep_3140.jpg",
      "durationSec": null,
      "status": "UPCOMING",
      "releaseAt": "2027-01-02T20:00:00+07:00",
      "access": "PLAN",
      "entitlementState": "UPCOMING",
      "progress": null
    }
  ]
}
```

- Cách chia khoảng, `status`, `entitlementState`, `progress` cùng nghĩa với API-039-01. Ví dụ trên bỏ bớt các tập ở giữa cho gọn.
- Bấm tập có `status` là `UPCOMING` thì ER-060-02; `releaseAt` là `null` thì câu báo theo TB-039-02.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Phim đã bị gỡ | ER-060-05 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-060-01, tập đang phát không dừng |

**Lỗi khi phát một tập** (từ API-044-01): `404 NOT_FOUND` thì ER-060-04; `409 STREAM_LIMIT_REACHED` thì theo F-074; mất mạng thì ER-060-06; lỗi khác thì ER-060-03.

## F-061 Từ Shorts sang phim gốc

Không có API riêng. Nút phim gốc dùng `source` của ShortCard:

| `source.type` | Nút ghi | Mở trang |
|---|---|---|
| `movie`, `series` | Tên phim hoặc tên chương trình | Dùng lại API của F-038: `GET /titles/{id}`. Chương trình thể thao theo F-058 |
| `event` | Tên trận | Dùng lại API-056-01 `GET /events/{id}` |
| `source` là `null` | Không có nút | Không có |

- Hệ thống trả `source` là `null` khi nội dung gốc đã bị gỡ hoặc hồ sơ không được xem. Danh sách lấy với `titleId` thì `source` cũng là `null` với chính phim đó (FR-061-02).
- Tên trận theo quy tắc không lộ tỷ số của F-058 (FR-058-04).
- `404 NOT_FOUND` khi mở trang gốc thì ER-061-01, app đổi `source` của video đó thành `null` trong danh sách đang giữ. Lỗi khác thì ER-061-02.
- Bấm phát ở trang gốc: Dùng lại API-072-01 và API-044-01. `LOGIN_REQUIRED` vì nhãn độ tuổi, hoặc bị khoá theo F-017, thì ER-061-03.
- Hồ sơ trẻ em không có Shorts nên không có nút này (FR-061-07). Quảng cáo của phim gốc theo F-073; quay lại Shorts thì không gọi quảng cáo.
- Quay lại Shorts: app đóng phiên và ghi vị trí bằng API-044-03 (FR-061-06), rồi phát tiếp video từ `shortsState`.
