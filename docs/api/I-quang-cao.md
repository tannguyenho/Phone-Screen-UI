# API nhóm I: Quảng cáo

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/I-quang-cao.md). Mọi API ở đây khách gọi được; hệ thống nhận ra khách bằng `X-Device-Id`.

## F-073 Quảng cáo

**Thứ tự gọi**

1. Kiểm gói và hồ sơ. Không được có quảng cáo thì dừng ở đây, không gọi API nào của nhóm này.
2. Khi mở app: API-073-01, lấy chỗ đặt banner. Khi bấm phát: API-073-02, lấy điểm ngắt của nội dung.
3. Tới lúc cần quảng cáo: API-073-03. Banner thì gọi một lần mỗi lần mở trang.
4. Trong lúc quảng cáo hiện: API-073-04, ghi nhận.

Với quảng cáo video, các bước 1 tới 3 cộng lại không quá 3 giây, tính từ lúc bấm phát hoặc tới điểm ngắt. Quá thì vào nội dung (FR-073-13).

**Kiểm gói và hồ sơ**

- Dùng lại API của F-068: `GET /me/subscription`, lấy trường `adFree` (`true` nếu có ít nhất một gói không quảng cáo). App dùng lại kết quả trong lần mở app này tối đa 15 phút, và gọi lại ngay sau khi mua hoặc khôi phục xong (F-067). Khách thì không gọi, coi là `false`.
- Dùng lại API của nhóm B (F-015, F-016): `GET /profiles`, lấy trường `isKids` của hồ sơ đang xem.
- Một trong hai API lỗi, trả lời quá chậm hoặc thiếu trường thì không có quảng cáo (ER-073-04).

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `lastVideoAdAt` | Xoá app | Ghi lúc quảng cáo video có hình, ghi lại lúc kết thúc. Không có quảng cáo đầu trong 5 phút sau đó, FR-073-05 |
| `passedBreakIds` | Hết lần xem đó | Không chạy lại điểm ngắt đã qua, FR-073-05 |
| `closedAnchoredSlotIds` | Tắt app | Không hiện lại banner đã đóng, FR-073-12 |

### API-073-01 `GET /ads/slots`

Dùng để: biết trước mỗi trang có banner ở đâu, cỡ nào, để giữ sẵn chỗ khi trang mở. Ai gọi được: khách, đã đăng nhập. Gọi khi mở app, lưu lại theo `ETag`.

Không có tham số.

Trả về `200`:

```json
{
  "slots": [
    { "id": "slot_home_1", "page": "HOME", "style": "INLINE", "afterBlock": 3, "aspectRatio": 5.0, "aspectRatioWide": 5.0 },
    { "id": "slot_channels_1", "page": "CHANNELS", "style": "INLINE", "afterBlock": 1, "aspectRatio": 5.0, "aspectRatioWide": 5.0 },
    { "id": "slot_title_1", "page": "TITLE", "style": "ANCHORED", "afterBlock": null, "aspectRatio": 3.2, "aspectRatioWide": 8.1 }
  ]
}
```

- `page`: `HOME` trang chủ, `CHANNELS` trang truyền hình, `TITLE` trang phim. Giá trị khác thì app bỏ qua (FR-073-11).
- `style`: `INLINE` nằm giữa các dải, đứng sau khối thứ `afterBlock` của trang; `ANCHORED` ghim ở đáy, luôn có nút Đóng (FR-073-12).
- `aspectRatio`: bề rộng chia bề cao. Màn rộng từ 700 điểm thì dùng `aspectRatioWide`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, và máy chưa có bản đã lưu | Trang mở ra không có chỗ banner, không báo lỗi. Tải được sau đó thì chỉ dùng cho lần mở trang kế tiếp, để nội dung không nhảy (FR-073-12) |

### API-073-02 `GET /ads/breaks`

Dùng để: biết nội dung có quảng cáo đầu không và có điểm ngắt ở giây nào. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | query | string | Có | Phim, chương trình xem lại, kênh hoặc sự kiện |
| episodeId | query | string | Không | Bắt buộc với phim bộ |

Trả về `200`:

```json
{
  "contentId": "ttl_1024",
  "episodeId": "ep_5",
  "mode": "VOD",
  "durationSec": 2700,
  "preroll": true,
  "breaks": [
    { "id": "brk_1", "positionSec": 900 },
    { "id": "brk_2", "positionSec": 1800 }
  ]
}
```

- `mode` là `VOD` với phim và chương trình xem lại, `LIVE` với kênh và sự kiện đang trực tiếp. Shorts (F-059, F-060) và trailer thì app không gọi API này (FR-073-04).
- `durationSec` dưới 600 thì `breaks` rỗng. App cũng tự bỏ mọi điểm ngắt giữa khi `durationSec` dưới 600.
- App chỉ gọi quảng cáo khi hình chạy hoặc tua qua `positionSec`. Mở lại nội dung đúng tại giây đó thì không gọi (FR-073-09).
- `LIVE` thì `durationSec` là `null` và `breaks` rỗng. Lúc vào và ra điểm ngắt của kênh nằm ngay trong luồng phát HLS, ở thẻ `EXT-X-DATERANGE`, có mã điểm ngắt và độ dài. Luồng báo hết điểm ngắt thì app tắt quảng cáo (FR-073-06).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Không có thông tin quảng cáo của nội dung | Phát nội dung không có quảng cáo, ER-073-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Như trên. App không chờ API này mới phát nội dung quá 3 giây (FR-073-13) |

### API-073-03 `POST /ads/decisions`

Dùng để: lấy quảng cáo cho một lượt quảng cáo video hoặc một chỗ banner. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| placement | body | string | Có | `PREROLL`, `MIDROLL`, `LIVE_BREAK`, `BANNER` |
| contentId | body | string | Không | Bắt buộc với quảng cáo video và banner ở trang phim |
| episodeId | body | string | Không | Với phim bộ |
| breakId | body | string | Không | Bắt buộc với `MIDROLL`, `LIVE_BREAK` |
| slotId | body | string | Không | Bắt buộc với `BANNER`, lấy từ API-073-01 |
| maxDurationSec | body | integer | Không | Với `LIVE_BREAK`: số giây còn lại của điểm ngắt |
| widthPt | body | integer | Không | Với `BANNER`: bề rộng chỗ banner, để chọn cỡ ảnh |
| advertisingId | body | string | Không | Chỉ gửi khi người xem đã cho phép theo dõi (NFR-24) |

Thân gửi đi:

```json
{
  "placement": "MIDROLL",
  "contentId": "ttl_1024",
  "episodeId": "ep_5",
  "breakId": "brk_1",
  "advertisingId": null
}
```

Trả về `200` với quảng cáo video:

```json
{
  "decisionId": "adr_7f21",
  "adsAllowed": true,
  "ads": [
    {
      "id": "ad_501",
      "kind": "VIDEO",
      "durationSec": 30,
      "skipAfterSec": 5,
      "videoUrl": "https://api.example/ads/ad_501.m3u8",
      "clickUrl": "https://api.example/go/ad_501"
    },
    {
      "id": "ad_502",
      "kind": "VIDEO",
      "durationSec": 15,
      "skipAfterSec": 5,
      "videoUrl": "https://api.example/ads/ad_502.m3u8",
      "clickUrl": null
    }
  ]
}
```

Trả về `200` với banner:

```json
{
  "decisionId": "adr_7f22",
  "adsAllowed": true,
  "ads": [
    {
      "id": "ad_610",
      "kind": "BANNER",
      "imageUrl": "https://api.example/ads/ad_610.jpg",
      "altText": "Giảm giá đồ gia dụng",
      "clickUrl": "https://api.example/go/ad_610"
    }
  ]
}
```

- Thứ tự trong `ads` là thứ tự phát. Quảng cáo video tối đa 2 mục; hơn thì app chỉ dùng 2 mục đầu (FR-073-04). Banner có 1 mục.
- `skipAfterSec` của quảng cáo đầu dùng cho cả lượt, từ 0 tới 5. Lớn hơn 5 hoặc thiếu thì app dùng 5 (FR-073-08).
- `clickUrl` là `null` thì không có nút Tìm hiểu thêm, bấm banner không mở gì.
- `altText` để VoiceOver đọc (NFR-11).
- Hệ thống tự kiểm lại gói và hồ sơ. Không được có quảng cáo thì trả `adsAllowed` là `false` và `ads` rỗng; app bỏ luôn mọi quảng cáo đang có (FR-073-01).
- Hệ thống không trả quảng cáo mà tài khoản này hoặc máy này đã báo cáo (FR-110-09). Âm lượng của quảng cáo đã được chỉnh không to hơn nội dung (FR-073-07).
- Không có quảng cáo phù hợp thì `ads` rỗng: quảng cáo video thì vào nội dung (ER-073-01), banner thì để trống (ER-073-05).

Gọi hai lần: không tạo hay trừ gì, mỗi lần có thể trả quảng cáo khác nhau. App chỉ dùng kết quả của lần gọi gần nhất. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Thiếu trường, hoặc sai `breakId`, `slotId` | Coi như không có quảng cáo: ER-073-01 hoặc ER-073-05 |
| 429 | `TOO_MANY_REQUESTS` | Gọi quá nhiều | Như trên; không gọi lại cho lượt đó |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 3 giây chưa có hình | ER-073-01 hoặc ER-073-05. Không tự thử lại |

### API-073-04 `POST /ads/events`

Dùng để: ghi nhận quảng cáo đã hiện, bị bỏ qua, được bấm hay bị lỗi. Ai gọi được: khách, đã đăng nhập. App gửi gộp, không làm chậm nội dung.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| events | body | array | Có | Tối đa 50 mục |
| events[].eventId | body | string | Có | Mã do app tạo, mỗi sự kiện một mã |
| events[].decisionId | body | string | Có | Lấy từ API-073-03 |
| events[].adId | body | string | Không | Để trống khi lượt không có quảng cáo nào chạy |
| events[].type | body | string | Có | Xem danh sách dưới |
| events[].positionSec | body | integer | Không | Giây đang chạy của quảng cáo |
| events[].at | body | string | Có | Thời điểm trên máy |

`type`: `START` có hình, `COMPLETE` xem hết, `SKIP` bấm Bỏ qua, `CLICK` mở trang người quảng cáo, `CLOSE` đóng banner, `CUT` app tự tắt (thu nhỏ, chương trình trực tiếp trở lại, vừa mua gói, vừa báo cáo), `TIMEOUT` quá 3 giây chưa có hình, `STALL` đứng hình quá 3 giây, `ERROR` lỗi khác.

Thân gửi đi:

```json
{
  "events": [
    { "eventId": "ade_a1", "decisionId": "adr_7f21", "adId": "ad_501", "type": "START", "positionSec": 0, "at": "2026-12-30T20:30:00+07:00" },
    { "eventId": "evt_a2", "decisionId": "adr_7f21", "adId": "ad_501", "type": "SKIP", "positionSec": 6, "at": "2026-12-30T20:30:06+07:00" }
  ]
}
```

Trả về `202`:

```json
{ "accepted": 2 }
```

Gọi hai lần: sự kiện trùng `eventId` chỉ tính một lần, vẫn trả `202`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Sự kiện sai dạng | Bỏ các sự kiện đó, không báo người xem |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Giữ trên máy tối đa 7 ngày rồi gửi lại (NFR-25), không báo người xem |

## F-110 Thông tin và báo cáo quảng cáo

### API-110-01 `GET /ads/{id}`

Dùng để: hiện mục Đơn vị quảng cáo. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `id` của quảng cáo trong API-073-03 |

Trả về `200`:

```json
{
  "id": "ad_501",
  "kind": "VIDEO",
  "advertiser": {
    "name": "Công ty Mẫu",
    "role": "OWNER",
    "countryCode": "VN",
    "countryName": "Việt Nam"
  }
}
```

`role`: `OWNER` là đơn vị quảng cáo, `AUTHORIZED` là đơn vị được uỷ quyền. App hiện tên và quốc gia theo TB-110-02.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `ADVERTISER_NOT_FOUND` | Quảng cáo chưa khai báo đơn vị, hoặc không còn quảng cáo này | ER-110-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-110-01, có Thử lại; vẫn báo cáo được |

### API-110-02 `POST /ads/{id}/reports`

Dùng để: gửi báo cáo một quảng cáo và không cho nó hiện lại. Ai gọi được: khách, đã đăng nhập. Gửi kèm `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | `id` của quảng cáo |
| reasons | body | array | Có | Từ 1 tới 5 lý do, không trùng |
| note | body | string | Không | Từ 1 tới 500 ký tự. Bắt buộc khi có `OTHER` |
| decisionId | body | string | Có | Lượt quảng cáo đang hiện, để người xử lý biết quảng cáo nằm ở đâu |

`reasons`: `OFFENSIVE` nội dung phản cảm, `MISLEADING` sai sự thật hoặc lừa đảo, `NOT_FOR_CHILDREN` không phù hợp với trẻ em, `PROHIBITED` quảng cáo hàng cấm, `OTHER` lý do khác.

Thân gửi đi:

```json
{
  "reasons": ["MISLEADING", "OTHER"],
  "note": "Giá trong quảng cáo khác giá trên trang bán.",
  "decisionId": "adr_7f21"
}
```

Trả về `201`:

```json
{
  "reportId": "rpt_88",
  "adId": "ad_501",
  "status": "RECEIVED",
  "createdAt": "2026-12-30T20:31:00+07:00"
}
```

Quảng cáo vừa bị gỡ thì hệ thống vẫn nhận báo cáo. Nhận xong, hệ thống ghi quảng cáo này vào danh sách không hiện lại: theo tài khoản và theo `X-Device-Id` nếu đã đăng nhập, theo `X-Device-Id` nếu là khách (FR-110-09).

Gọi hai lần: cùng `Idempotency-Key` thì trả lại đúng kết quả lần đầu, chỉ có một báo cáo. Khác khoá nhưng cùng quảng cáo và cùng tài khoản, hoặc cùng máy với khách, thì trả `409`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Không có lý do, có `OTHER` mà thiếu `note`, `note` quá 500 ký tự | Nút Gửi báo cáo đã chặn trước (FR-110-05). Vẫn gặp thì báo như ER-110-03 |
| 409 | `AD_ALREADY_REPORTED` | Đã báo cáo từ máy khác hoặc hồ sơ khác | ER-110-04, tắt quảng cáo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-110-03. Không tự gửi lại; bấm Thử lại thì dùng lại `Idempotency-Key` cũ |

Mất mạng thì app báo ER-110-02, giữ nguyên `Idempotency-Key` cho lần Thử lại.

**Kết quả xử lý báo cáo**

Dùng lại API của F-029: `GET /me/notifications`, mục có `type` là `AD_REPORT_RESULT`. Lấy các trường `adId`, `reportId`, `reportedAt` (ngày báo cáo) và `result`: `VIOLATION` thì hiện TB-110-06, `NO_VIOLATION` thì hiện TB-110-07. Khách gọi không có `Authorization`; hệ thống trả kết quả theo `X-Device-Id`. Thông báo iOS gửi qua mã nhận thông báo đã đăng ký ở `/me/push-token` của F-029.
