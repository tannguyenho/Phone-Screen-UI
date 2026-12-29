# API nhóm G: Thể thao

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/G-the-thao.md). Mọi API ở đây khách gọi được. Hồ sơ trẻ em không có tab Thể thao (F-016), nên app không gọi; vẫn gọi thì hệ thống trả `403 PROFILE_RESTRICTED`.

**EventCard**: thẻ của một sự kiện, dùng ở trang Thể thao, lịch, trang sự kiện và trang chủ (F-024). Gồm mọi trường của ContentCard với `type` là `event`, thêm các trường dưới đây.

```json
{
  "id": "evt_2001",
  "type": "event",
  "title": "Hà Nội gặp Hải Phòng",
  "posterUrl": "https://api.example/img/evt_2001.jpg",
  "ageRating": "P",
  "access": "PLAN",
  "badges": [],
  "progress": null,
  "rank": null,
  "kind": "MATCH",
  "status": "UPCOMING",
  "isBroadcast": true,
  "startAt": "2026-12-30T19:30:00+07:00",
  "matchDay": "2026-12-30",
  "competition": { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
  "home": { "name": "Hà Nội", "logoUrl": "https://api.example/img/team_1.png" },
  "away": { "name": "Hải Phòng", "logoUrl": "https://api.example/img/team_2.png" }
}
```

- `kind`: `MATCH` là trận đấu; `SHOW` là chương trình trực tiếp, khi đó `home` và `away` là `null`, app dùng `title` và `posterUrl` (FR-056-02).
- `isBroadcast` là `false` thì MyTV không phát: `access` là `null`, app ghi "Không phát trên MyTV" (FR-057-06).
- Nhãn quyền xem trên mọi thẻ của nhóm này: Dùng lại API-072-02 `GET /entitlements`, gửi `id` của các thẻ đang hiện, bỏ trận MyTV không phát (FR-072-10).
- `startAt` là `null` khi chưa có giờ; `matchDay` luôn có, theo ngày bắt đầu ở giờ Việt Nam (FR-057-03).
- `status`, đổi ra trạng thái của SRS:

| status | Trạng thái trên trang sự kiện | Chữ trong lịch |
|---|---|---|
| `UPCOMING` | Sắp diễn ra, kể cả khi quá giờ mà luồng phát chưa mở | Sắp diễn ra |
| `LIVE` | Đang diễn ra: hệ thống đã mở luồng phát, kể cả sớm hơn `startAt` | Trực tiếp |
| `ENDED` | Vừa kết thúc, chưa có bản xem lại hay highlight | Đã kết thúc |
| `REPLAY` | Đã có bản xem lại hoặc highlight, là trạng thái cuối | Đã kết thúc |
| `POSTPONED` | Đã hoãn | Đã hoãn |
| `CANCELLED` | Đã huỷ | Đã huỷ |

Trận MyTV không phát thì `LIVE` nghĩa là trận đang đá.

**Giờ và nhịp cập nhật**: API nào có `refreshAfterSec` thì có `serverTime`. App tính đếm ngược và ngày hôm nay theo `serverTime`, không theo đồng hồ máy (NFR-26). `refreshAfterSec` là số giây app chờ rồi gọi lại khi màn đang mở, gửi kèm `If-None-Match`; app ở nền thì không gọi, quay lại thì gọi ngay.

## F-055 Trang thể thao

**Thứ tự gọi**

1. API-055-01 lấy cả trang, API-055-03 lấy hàng lọc, hai API gọi cùng lúc. Có thẻ thì gọi API-072-02 lấy nhãn quyền xem.
2. Chọn giải thì gọi lại API-055-01 với `competitionId`.
3. Một dải có `state` là `ERROR`, hoặc người xem bấm Xem tất cả ở ba dải dưới, thì gọi API-055-02. Xem tất cả ở hai dải trận thì mở lịch, dùng API-057-01.
4. Bấm tin tức: Dùng lại API của F-044, `POST /playback/sessions` với `contentId` là `id` của tin. Tin kế là mục đứng sau trong dải `news`; hết phần đang giữ thì gọi API-055-02 với `cursor`, `nextCursor` là `null` thì đó là tin cuối (FR-055-06). Vị trí của tin không được ghi (API-044-02), nên tin luôn phát từ đầu.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Bản trả về gần nhất của API-055-01, không lọc giải | Hệ thống trả bản mới | Hiện nội dung lần trước khi mất mạng, ER-055-03 |

Giải đang lọc và vị trí cuộn chỉ giữ trong bộ nhớ, đóng hẳn app là mất (FR-055-11).

### API-055-01 `GET /sports`

Dùng để: lấy năm dải của trang Thể thao. Ai gọi được: khách, đã đăng nhập; hai bên nhận cùng danh sách (FR-055-04).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| competitionId | query | string | Không | Lọc mọi dải theo giải. Bỏ trống là Tất cả |

Trả về `200`:

```json
{
  "serverTime": "2026-12-30T19:42:10+07:00",
  "refreshAfterSec": 30,
  "sections": [
    {
      "id": "live",
      "title": "Đang diễn ra",
      "state": "OK",
      "items": [
        {
          "id": "evt_2001", "type": "event", "title": "Hà Nội gặp Hải Phòng",
          "posterUrl": "https://api.example/img/evt_2001.jpg", "ageRating": "P", "access": "PLAN",
          "badges": [], "progress": null, "rank": null,
          "kind": "MATCH", "status": "LIVE", "isBroadcast": true,
          "startAt": "2026-12-30T19:30:00+07:00", "matchDay": "2026-12-30",
          "competition": { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
          "home": { "name": "Hà Nội", "logoUrl": "https://api.example/img/team_1.png" },
          "away": { "name": "Hải Phòng", "logoUrl": "https://api.example/img/team_2.png" }
        }
      ]
    },
    { "id": "upcoming", "title": "Sắp diễn ra", "state": "OK", "items": [] },
    { "id": "highlights", "title": "Highlight mới", "state": "ERROR", "items": [] },
    {
      "id": "shows",
      "title": "Chương trình thể thao",
      "state": "OK",
      "items": [
        {
          "id": "ttl_3001", "type": "series", "title": "Góc nhìn thể thao",
          "posterUrl": "https://api.example/img/ttl_3001.jpg", "ageRating": "P", "access": "FREE",
          "badges": [], "progress": null, "rank": null
        }
      ]
    },
    {
      "id": "news",
      "title": "Tin tức",
      "state": "OK",
      "items": [
        {
          "id": "clp_4001", "type": "clip", "title": "Đội tuyển tập trung chuẩn bị giải mới",
          "posterUrl": "https://api.example/img/clp_4001.jpg", "ageRating": "P", "access": "FREE",
          "badges": [], "progress": null, "rank": null,
          "durationSec": 95, "publishedAt": "2026-12-30T18:05:00+07:00"
        }
      ]
    }
  ]
}
```

- Hệ thống đã xếp thứ tự và giới hạn số mục: `live` theo `startAt` tăng dần; `upcoming` tối đa 20 trận trong 7 ngày, không có trận hoãn hay huỷ; ba dải sau tối đa 20 mục (FR-055-02, 03, 05, 06).
- `state` là `OK` mà `items` rỗng thì ẩn dải; `ERROR` thì dải hiện ER-055-02. Mọi dải `OK` và rỗng: có `competitionId` thì TB-055-01, không có thì TB-055-02.
- Chỉ có sự kiện `isBroadcast` là `true`. Thẻ không kèm tỷ số. Mục của `highlights` theo HighlightCard ở F-058.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Cả trang lỗi | Chưa có gì trên màn thì ER-055-01; đang gọi lại theo nhịp thì giữ nội dung cũ, không báo |

Bấm một mục mà API của nội dung đó trả `404 NOT_FOUND` thì app hiện ER-055-04 và bỏ thẻ.

### API-055-02 `GET /sports/sections/{id}`

Dùng để: tải lại riêng một dải, và mở danh sách đầy đủ của một dải. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `live`, `upcoming`, `highlights`, `shows`, `news` |
| competitionId | query | string | Không | Giải đang lọc |
| cursor | query | string | Không | Trang kế |
| limit | query | integer | Không | Mặc định 20, tối đa 50 |

Trả về `200`:

```json
{
  "id": "news",
  "title": "Tin tức",
  "items": [
    {
      "id": "clp_4001", "type": "clip", "title": "Đội tuyển tập trung chuẩn bị giải mới",
      "posterUrl": "https://api.example/img/clp_4001.jpg", "ageRating": "P", "access": "FREE",
      "badges": [], "progress": null, "rank": null,
      "durationSec": 95, "publishedAt": "2026-12-30T18:05:00+07:00"
    }
  ],
  "nextCursor": "c_20"
}
```

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Trên trang Thể thao: ER-055-02. Trong danh sách đầy đủ: báo lỗi theo NFR-09, phần đã tải vẫn còn |

### API-055-03 `GET /sports/competitions`

Dùng để: lấy hàng lọc theo giải của trang Thể thao và của lịch. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| scope | query | string | Có | `HOME`: giải đang có nội dung ở trang Thể thao (FR-055-09). `SCHEDULE`: giải có trận trong khoảng ngày của lịch (FR-057-04) |

Trả về `200`:

```json
{
  "items": [
    { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
    { "id": "cmp_2", "name": "Cúp Quốc gia", "logoUrl": "https://api.example/img/cmp_2.png" }
  ]
}
```

App tự thêm mục Tất cả ở đầu.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Ẩn hàng lọc, các dải và lịch vẫn dùng được; gọi lại ở lần tải trang kế tiếp |

## F-056 Xem trực tiếp sự kiện

**Thứ tự gọi**

1. API-056-01 lấy trang sự kiện, và API-058-01 lấy highlight của trận, gọi cùng lúc.
2. Dùng lại API-072-01 `GET /entitlements/{contentId}` với `contentId` là `id` của sự kiện, lấy cả mẫu Entitlement cho nút chính. Gọi lại khi `status` đổi. Trực tiếp và bản xem lại dùng chung quyền xem và chung 15 phút xem thử (FR-103-01).
3. Phát: Dùng lại API-044-01 `POST /playback/sessions` với `contentId` là `id` của sự kiện, cho cả trực tiếp và bản xem lại; hệ thống chọn theo `status`. Trailer thì gửi `trailer.contentId`. `state` là `PLAYABLE` và `status` là `LIVE` thì app gọi ngay, trừ khi trang mở từ đường dẫn chia sẻ (FR-056-07).

   | Kết quả | App làm gì |
   |---|---|
   | `409 NOT_RELEASED` | Luồng phát chưa mở: TB-056-02 |
   | Mất tín hiệu giữa trận, hoặc `409 CHANNEL_NO_SIGNAL` | ER-056-04 |
   | `409 STREAM_LIMIT_REACHED` | ER-056-06 |
   | `404 NOT_FOUND` khi phát bản xem lại | Gọi lại API-056-01; `replay.state` là `EXPIRED` thì ER-056-07 |
   | Lỗi khác | ER-056-05 |

   Bản xem lại đang phát mà `replay.state` đổi sang `EXPIRED` thì app không dừng: `streamUrl` của phiên đang mở dùng được tới hết. Đóng phiên rồi thì không mở phiên mới được (FR-056-11).

4. Khi trang đang mở, gọi lại API-056-01 theo `refreshAfterSec`.
5. Đặt hoặc bỏ nhắc trận theo F-037, gọi API-037-02.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `revealedScoreEventIds`, theo hồ sơ | Đăng xuất hoặc xoá app | Không che lại tỷ số của trận đã bấm Hiện tỷ số, FR-056-12 |
| Lời nhắc của trận | Theo F-037 | Nút nhắc, giờ nhắc |

### API-056-01 `GET /events/{id}`

Dùng để: lấy mọi thứ trên trang sự kiện, và theo dõi trạng thái. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã sự kiện, có trong thẻ, lời nhắc và đường dẫn chia sẻ |

Trả về `200`, gồm mọi trường của EventCard và thêm các trường từ `serverTime` trở xuống:

```json
{
  "id": "evt_2001",
  "type": "event",
  "title": "Hà Nội gặp Hải Phòng",
  "posterUrl": "https://api.example/img/evt_2001.jpg",
  "ageRating": "P",
  "access": "PLAN",
  "badges": [],
  "progress": null,
  "rank": null,
  "kind": "MATCH",
  "status": "LIVE",
  "isBroadcast": true,
  "startAt": "2026-12-30T19:30:00+07:00",
  "matchDay": "2026-12-30",
  "competition": { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
  "home": { "name": "Hà Nội", "logoUrl": "https://api.example/img/team_1.png" },
  "away": { "name": "Hải Phòng", "logoUrl": "https://api.example/img/team_2.png" },
  "serverTime": "2026-12-30T20:05:00+07:00",
  "refreshAfterSec": 10,
  "previousStartAt": null,
  "statusReason": null,
  "endedAt": null,
  "hideScoreUntil": null,
  "venue": "Sân vận động Mẫu",
  "channelName": "Kênh Mẫu",
  "trailer": { "contentId": "clp_5001", "posterUrl": "https://api.example/img/clp_5001.jpg", "durationSec": 45 },
  "replay": { "state": "PENDING", "durationSec": null, "expiresAt": null },
  "highlightState": "PENDING",
  "score": { "home": 1, "away": 0 },
  "timeline": [
    { "id": "tl_1", "type": "PERIOD", "minute": 0, "team": null, "label": "Bắt đầu hiệp 1", "score": { "home": 0, "away": 0 }, "occurredAt": "2026-12-30T19:31:00+07:00" },
    { "id": "tl_2", "type": "GOAL", "minute": 27, "team": "HOME", "label": "Cầu thủ số 9", "score": { "home": 1, "away": 0 }, "occurredAt": "2026-12-30T19:58:20+07:00" }
  ],
  "otherEvents": []
}
```

- **Đổi giờ, hoãn, huỷ**: `previousStartAt` có giá trị thì hiện TB-056-11. `statusReason` là lý do hoãn hoặc huỷ, `null` thì không hiện lý do (FR-056-13).
- **Quá giờ chưa có hình**: `status` vẫn là `UPCOMING` mà `serverTime` đã qua `startAt` thì TB-056-02; qua `startAt` 15 phút thì ER-056-03. App tự tính, hệ thống không trả lỗi.
- **Sau trận**: `replay.state` và `highlightState` là `PENDING` sẽ có, `AVAILABLE` đang có, `NONE` không có; riêng `replay.state` còn có `EXPIRED` đã hết hạn.

| replay.state | highlightState | App hiện |
|---|---|---|
| `AVAILABLE` | Bất kỳ | Nút phát bản xem lại; có `expiresAt` thì TB-056-07 |
| `PENDING` | `AVAILABLE` | Dải highlight đứng đầu, và TB-056-04 |
| `PENDING` | `NONE`, `PENDING` | TB-056-04 |
| `NONE`, `EXPIRED` | `AVAILABLE` | Dải highlight đứng đầu, và TB-056-06 |
| `NONE`, `EXPIRED` | `PENDING` | TB-056-04 |
| `NONE`, `EXPIRED` | `NONE` | TB-056-05 |

- **Tỷ số**: `score` và `timeline` là số mới nhất hệ thống có. App che cả hai khi đang tua lại, hoặc khi `serverTime` còn trước `hideScoreUntil` (24 giờ sau `endedAt`), trừ trận có trong `revealedScoreEventIds`. Đang phát trực tiếp thì app chỉ hiện các mục `timeline` có `occurredAt` không muộn hơn giờ của khung hình đang phát (thẻ `EXT-X-PROGRAM-DATE-TIME` trong luồng HLS), và lấy tỷ số từ mục cuối cùng được hiện (FR-056-12).
- `timeline[].type`: `PERIOD` thay đổi hiệp, `GOAL` bàn thắng, `RED_CARD` thẻ đỏ. Loại khác thì app bỏ qua. `score`, `venue` là `null` hoặc `timeline` rỗng thì ẩn mục đó (FR-057-10).
- `otherEvents`: tối đa ba EventCard đang hoặc sắp diễn ra mà MyTV có phát. `trailer` là `null` thì chỉ hiện `posterUrl`.
- `isBroadcast` là `false` thì `trailer` là `null`, `replay.state` và `highlightState` là `NONE`; app theo FR-057-11, không gọi API quyền xem.
- Đường dẫn chia sẻ do app tự ghép từ `id` (F-101).
- `refreshAfterSec` là 10 từ trước giờ bắt đầu 15 phút tới khi có bản xem lại hoặc highlight, để trang đổi trong 15 giây (FR-056-03); ngoài khoảng đó cũng không quá 15.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Hồ sơ không được xem sự kiện này | ER-056-08, không hiện tên hay ảnh |
| 404 | `NOT_FOUND` | Sự kiện đã bị gỡ | Mở từ nơi khác thì ER-056-02; bấm từ lịch thì ER-057-04; bấm từ trang Thể thao thì ER-055-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Chưa có gì trên trang thì ER-056-01; đang gọi lại theo nhịp thì giữ trạng thái cũ, trận đang phát không dừng |

**Báo cho người đã đặt nhắc** (FR-056-14)

- Dùng lại API-037-02 `PUT /me/event-reminders`: app gửi danh sách sự kiện máy này đang nhắc, khách cũng gọi. Hệ thống dựa vào đó để gửi thông báo iOS.
- Dùng lại API của F-029: `POST /me/push-token` để đăng ký mã nhận thông báo.
- Dữ liệu kèm trong thông báo:

```json
{
  "type": "EVENT_CHANGED",
  "change": "RESCHEDULED",
  "eventId": "evt_2001",
  "startAt": "2027-01-02T19:30:00+07:00",
  "previousStartAt": "2026-12-30T19:30:00+07:00"
}
```

| change | App hiện | Lời nhắc trên máy |
|---|---|---|
| `RESCHEDULED`, cả khi trận hoãn có giờ mới | TB-056-12 | Hẹn lại theo `startAt` |
| `POSTPONED`, `startAt` là `null` | TB-056-13 | Bỏ hẹn, giữ lời nhắc (FR-037-13) |
| `CANCELLED`, `startAt` là `null` | TB-056-14 | Xoá |

App sửa lời nhắc khi đang mở mà thông báo tới, khi người xem bấm thông báo, hoặc ở lần mở app kế tiếp (F-037). App đã đóng hẳn thì chưa sửa được, nên lời nhắc theo giờ cũ có thể vẫn tới (FR-056-14). Bấm thông báo hay lời nhắc cũ đều mở trang sự kiện `eventId`; app gọi API-056-01 và hiện trạng thái mới.

## F-057 Lịch thi đấu và thông tin trận

Hàng lọc theo giải: API-055-03 với `scope` là `SCHEDULE`. Thông tin trận (giờ, sân, giải, tỷ số, diễn biến) nằm trong API-056-01.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Bản trả về gần nhất của API-057-01, theo từng ngày đã mở | Hệ thống trả bản mới, hoặc quá 7 ngày | Xem lịch khi mất mạng; giờ trong ER-057-02 lấy từ `scoreUpdatedAt` |

### API-057-01 `GET /events`

Dùng để: lấy các trận của một ngày, hoặc trạng thái mới nhất của một nhóm sự kiện. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| date | query | string | Không | Dạng `2026-12-30`, theo giờ Việt Nam. Bỏ trống là hôm nay |
| competitionId | query | string | Không | Chỉ một giải |
| ids | query | string | Không | Tối đa 50 mã, cách nhau bằng dấu phẩy. Có `ids` thì bỏ qua hai tham số trên. Dùng khi so lời nhắc của nhiều sự kiện trong một lần gọi (F-037) |

Trả về `200`:

```json
{
  "serverTime": "2026-12-30T20:45:00+07:00",
  "refreshAfterSec": 30,
  "today": "2026-12-30",
  "date": "2026-12-30",
  "firstDay": "2026-12-16",
  "lastDay": "2027-01-29",
  "nearestDay": null,
  "scoreUpdatedAt": "2026-12-30T20:44:40+07:00",
  "items": [
    {
      "id": "evt_2001", "type": "event", "title": "Hà Nội gặp Hải Phòng",
      "posterUrl": "https://api.example/img/evt_2001.jpg", "ageRating": "P", "access": "PLAN",
      "badges": [], "progress": null, "rank": null,
      "kind": "MATCH", "status": "LIVE", "isBroadcast": true,
      "startAt": "2026-12-30T19:30:00+07:00", "matchDay": "2026-12-30",
      "competition": { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
      "home": { "name": "Hà Nội", "logoUrl": "https://api.example/img/team_1.png" },
      "away": { "name": "Hải Phòng", "logoUrl": "https://api.example/img/team_2.png" },
      "score": { "home": 1, "away": 0 }
    },
    {
      "id": "evt_2090", "type": "event", "title": "Nam Định gặp Bình Dương",
      "posterUrl": "https://api.example/img/evt_2090.jpg", "ageRating": "P", "access": null,
      "badges": [], "progress": null, "rank": null,
      "kind": "MATCH", "status": "UPCOMING", "isBroadcast": false,
      "startAt": null, "matchDay": "2026-12-30",
      "competition": { "id": "cmp_2", "name": "Cúp Quốc gia", "logoUrl": "https://api.example/img/cmp_2.png" },
      "home": { "name": "Nam Định", "logoUrl": "https://api.example/img/team_3.png" },
      "away": { "name": "Bình Dương", "logoUrl": "https://api.example/img/team_4.png" },
      "score": null
    }
  ]
}
```

- `items` là EventCard thêm `score`; `score` là `null` thì để trống, không ghi 0 - 0 (FR-057-05). Hệ thống xếp theo giải rồi theo giờ, trận chưa có giờ đứng cuối giải; app gom các mục liền nhau có cùng `competition.id`. Không phân trang.
- Khi `date` là hôm nay, `items` có thêm trận của hôm trước còn đang diễn ra; `matchDay` khác `date` thì app đặt ở đầu lịch (FR-057-02).
- `firstDay`, `lastDay`: hai đầu của dải ngày (FR-057-01). `today` khác ngày app đang coi là hôm nay thì app đổi chỗ của nút Hôm nay, không đổi ngày đang xem.
- `nearestDay`: ngày gần `date` nhất có trận, tính theo giải đang chọn; chỉ có khi `items` rỗng. Hai ngày cách đều thì lấy ngày sau. Rỗng khi lọc theo giải thì TB-057-02, không lọc thì TB-057-01; `nearestDay` cũng là `null` thì ẩn nút Xem ngày có trận gần nhất.
- `refreshAfterSec` là 30 khi có trận đang diễn ra, 60 khi không có (FR-057-08).
- Có trận đang diễn ra mà `scoreUpdatedAt` cũ hơn `serverTime` quá 3 phút, hoặc app gọi lại không được trong 3 phút, thì ER-057-03.
- Gọi với `ids`: `items` theo đúng thứ tự mã gửi lên, mã không còn thì không có trong `items`; `date`, `firstDay`, `lastDay`, `nearestDay` là `null`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `date` ngoài khoảng `firstDay` tới `lastDay`, hoặc sai dạng | Về hôm nay |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Chưa có lịch của ngày đó thì ER-057-01; đang có thì giữ lịch cũ, quá 3 phút thì ER-057-03 |

## F-058 Highlight và chương trình thể thao

**HighlightCard**: ContentCard với `type` là `clip`, thêm các trường ở ví dụ của API-058-01. Từ lúc trận bắt đầu tới 24 giờ sau trận, `title` và `posterUrl` đã là tên và ảnh trung tính; hệ thống không gửi tên riêng trong thời gian này (FR-058-04). Mọi API có highlight, gồm tìm kiếm, Shorts và thông báo, đều trả cùng một cặp tên và ảnh.

**Thứ tự gọi khi xem highlight**

1. Bấm thẻ: Dùng lại API-044-01 `POST /playback/sessions` với `id` của highlight, đồng thời gọi API-058-01 lấy highlight khác của trận. Mở từ tìm kiếm (F-025) thì thẻ chưa có `eventId`: gọi API-058-02 cùng lúc. `403 PLAN_REQUIRED` thì hiện Màn quyền xem theo FR-072-13, vẽ từ `details.entitlement`; `401 AUTH_REQUIRED` thì hiện lời mời đăng nhập theo F-011 (FR-058-05).
2. Tìm cái kế: mục đứng sau trong API-058-01. Không còn thì lấy mục đầu tiên của API-055-02 với `id` là `highlights`, có `eventId` khác và chưa phát trong lượt này; danh sách đã phát chỉ giữ trong bộ nhớ, rời màn là xoá (FR-058-06).
3. Trước khi phát cái kế: Dùng lại API-072-01 `GET /entitlements/{contentId}`. `state` là `LOGIN_REQUIRED` thì dừng và hiện lời mời đăng nhập; khác `PLAYABLE` thì dừng và hiện Màn quyền xem (FR-058-07). `PLAYABLE` mà `ageRating` từ `minRating` của API-017-01 trở lên thì hỏi mã trước (FR-058-06). Highlight cần gói dùng chung số phút xem thử với trận (FR-103-01).

**Chương trình thể thao**: chương trình là một phim bộ, nên Dùng lại API của F-038 và F-039.

- `GET /titles/{id}`: `404 NOT_FOUND` thì ER-055-04, lỗi khác thì ER-058-04. `playTarget.state` là `IN_PROGRESS`, hoặc là `NEXT` mà số đó chưa có `progress.isCompleted` là `true` trong danh sách số, thì nút chính phát `playTarget.episodeId`; còn lại thì phát số mới nhất trong danh sách (FR-058-09). Khách thì app tự tính như vậy từ `guestProgress`.
- `GET /titles/{id}/episodes`: `number` là thứ tự phát hành, app đảo để số mới nhất đứng đầu và ghi `releaseAt` thay cho số tập. Rỗng thì TB-058-03, lỗi thì ER-058-03.
- Ba chương trình gợi ý khi hết số mới nhất: API-055-02 với `id` là `shows`, bỏ chương trình đang xem.

### API-058-01 `GET /events/{id}/highlights`

Dùng để: lấy highlight của một trận, cho trang sự kiện và cho danh sách dưới hình. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã sự kiện |

Trả về `200`:

```json
{
  "eventId": "evt_1988",
  "items": [
    {
      "id": "clp_6001", "type": "clip", "title": "Highlight Hà Nội gặp Hải Phòng, phần 1",
      "posterUrl": "https://api.example/img/evt_1988.jpg", "ageRating": "P", "access": "FREE",
      "badges": [], "progress": null, "rank": null,
      "eventId": "evt_1988", "isAiCut": true, "durationSec": 48, "matchDay": "2026-12-29",
      "competition": { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
      "publishedAt": "2026-12-29T21:40:00+07:00"
    }
  ]
}
```

Thứ tự là lúc diễn ra trong trận. Không phân trang. `isAiCut` là `true` thì có nhãn "AI cắt" (FR-058-03). Trang sự kiện gọi lại API này khi `highlightState` vừa đổi sang `AVAILABLE`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-058-03; video đang phát và phần còn lại của trang vẫn dùng được |

### API-058-02 `GET /sports/highlights/{id}`

Dùng để: lấy trận, giải và nhãn "AI cắt" của một highlight khi app chỉ có thẻ từ tìm kiếm. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Mã highlight |

Trả về `200` một HighlightCard:

```json
{
  "id": "clp_6001", "type": "clip", "title": "Highlight Hà Nội gặp Hải Phòng, phần 1",
  "posterUrl": "https://api.example/img/evt_1988.jpg", "ageRating": "P", "access": "FREE",
  "badges": [], "progress": null, "rank": null,
  "eventId": "evt_1988", "isAiCut": true, "durationSec": 48, "matchDay": "2026-12-29",
  "competition": { "id": "cmp_1", "name": "Giải Vô địch Quốc gia", "logoUrl": "https://api.example/img/cmp_1.png" },
  "publishedAt": "2026-12-29T21:40:00+07:00"
}
```

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Highlight đã bị gỡ | ER-058-02; đang xem liên tiếp thì sang cái kế |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-058-01 |
