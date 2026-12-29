# API nhóm C: Trang chủ và khám phá

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/C-trang-chu-kham-pha.md). Mất mạng thì app tự biết, không có mã lỗi từ API.

**Hồ sơ trẻ em**: ở mọi API đọc dưới đây, hệ thống tự lọc nội dung, mục và từ khoá theo `X-Profile-Id` (F-016). Không lọc được thì hệ thống trả `500`, không trả danh sách chung (FR-016-05).

**Thẻ nội dung**: mọi dải, lưới, kết quả tìm ở nhóm này dùng mẫu ContentCard. App chọn nhãn quyền xem trên thẻ từ hai trường có sẵn, không phải hỏi từng thẻ (FR-072-10):

| `entitlementState` | `access` | Nhãn trên thẻ |
|---|---|---|
| Bất kỳ | `FREE` | Miễn phí với người chưa có gói; đã có gói thì không có nhãn |
| `PLAYABLE` | `PLAN`, `MIXED` | Không có nhãn |
| Khác `PLAYABLE` | `MIXED` | Có tập miễn phí với người chưa có gói; đã có gói thấp hơn thì Cần gói |
| Khác `PLAYABLE` | `PLAN` | Cần gói |

Trên thẻ của phim bộ, `entitlementState` tính cho các tập cần gói, không tính cho tập miễn phí. Người xem đã có gói hay chưa thì app đọc từ `GET /me/subscription` (F-068) đã lưu.

Thẻ kênh có thêm các trường của `GET /channels` (F-030), thẻ sự kiện dùng mẫu EventCard của nhóm G (F-055). Bấm một thẻ mà API của trang đích trả `404 NOT_FOUND` thì app báo theo ER của nơi vừa bấm và bỏ thẻ đó: ER-019-03, ER-021-01, ER-022-05, ER-023-02, ER-024-02, ER-025-05.

## F-018 Thanh điều hướng đáy

Không gọi API: năm tab và chỗ đang đứng đều do app giữ. Tab nào hồ sơ trẻ em được mở thì app theo F-016, đọc từ `isKids` của hồ sơ.

**Dùng lại**

- Dùng lại API-022-01 khi tải lại Trang chủ và Phim truyện. Tab khác thì dùng API của F-030, F-055, F-059.
- Dùng lại API-029-01 cho số ở chuông, theo Thứ tự gọi của F-029.
- Dùng lại API-014-01, lấy ảnh đại diện của hồ sơ đang dùng.

Tải lại không được thì theo ER-018-01, mở tab lần đầu không được thì theo ER-018-02. Mất mạng thì theo ER-018-03.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `tabState`, theo từng tab: trang đang mở, vị trí cuộn, vị trí của từng dải, danh mục phụ, bộ lọc | Rời app quá 30 phút, đổi hồ sơ, đăng xuất, tắt hẳn app | Quay lại đúng chỗ, FR-018-08 đến FR-018-10 |
| `leftAppAt` | Lần mở app kế tiếp | Tính 30 phút, từ lúc app xuống nền |

- Mở nội dung từ đường dẫn, thông báo của iOS hoặc dải báo nhắc lịch thì `tabState` còn nguyên, nên bấm quay lại là về đúng chỗ. App vừa mở thì chưa có `tabState`, quay lại là Trang chủ (FR-018-02).
- Nhận `401` với `DEVICE_REMOVED`, hoặc không làm mới được phiên: app bỏ các trang cần tài khoản khỏi `tabState`, phần còn lại giữ nguyên (FR-018-10).

## F-019 Banner đầu trang

Dùng lại API-022-01 với `slug` là `home`: mảng `banner`, tối đa 10 mục, đã đúng thứ tự (FR-019-01).

| Cần gì | Lấy ở đâu |
|---|---|
| Ảnh, tên, năm, độ tuổi, thể loại, giờ bắt đầu | Các trường của `banner[]` |
| Chữ trên nút chính | `banner[].entitlement` và `banner[].playTarget`, theo F-072 |
| Đã lưu hay chưa | Dùng lại API của F-042: `GET /me/watchlist/ids`. Kênh thì `GET /me/favorite-channels` (F-036). Sự kiện sắp diễn ra thì danh sách nhắc trên máy (F-037) |
| Bấm nút lưu | `PUT` hoặc `DELETE` của chính các API trên |
| Nhãn Top 10 | `banner[].top10`, xem F-084 |

`banner` là mảng rỗng, hoặc cả API-022-01 lỗi mà trang còn dữ liệu cũ không có banner, thì theo ER-019-01. Ảnh lỗi thì theo ER-019-02.

## F-020 Thanh danh mục phụ

**Thứ tự gọi**

1. Mở app: gọi cùng lúc API-020-01 và API-022-01 với `slug` là `home`. Trang chủ hiện ngay khi có API-022-01, không chờ API-020-01.
2. Chọn một mục: gọi API-022-01 với `slug` của mục. Chọn liên tiếp nhiều mục thì app bỏ kết quả của các mục trước (FR-020-10).
3. Kéo xuống để tải lại, hoặc quay lại app sau 30 phút: gọi lại API-020-01, gửi kèm `If-None-Match`.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Bản trả về gần nhất của API-020-01, riêng cho khách và từng hồ sơ | Đăng xuất, có bản mới | ER-020-01 |

### API-020-01 `GET /app/config`

Dùng để: lấy các mục của thanh danh mục phụ và bảng Tất cả danh mục. Ai gọi được: khách, đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "homeTabs": [
    { "slug": "home", "name": "Đề xuất", "kind": "HOME" },
    { "slug": "phim-bo", "name": "Phim bộ", "kind": "CATEGORY" },
    { "slug": "phim-le", "name": "Phim lẻ", "kind": "CATEGORY" },
    { "slug": "galaxy-play", "name": "Galaxy Play", "kind": "SECTION" },
    { "slug": "thieu-nhi", "name": "Thiếu nhi", "kind": "CATEGORY" }
  ],
  "catalogMenu": [
    { "group": "CATEGORY", "items": [{ "id": "phim-bo", "name": "Phim bộ", "imageUrl": null }] },
    { "group": "SECTION", "items": [{ "id": "galaxy-play", "name": "Galaxy Play", "imageUrl": "https://api.example/img/sec_galaxy.png" }] },
    { "group": "GENRE", "items": [{ "id": "gen_1", "name": "Hành động", "imageUrl": null }] },
    { "group": "COUNTRY", "items": [{ "id": "cty_kr", "name": "Hàn Quốc", "imageUrl": null }] }
  ]
}
```

- Thứ tự trong hai mảng là thứ tự hiện trên màn. Mục đầu của `homeTabs` luôn là `home` (FR-020-01). Chỉ còn một mục thì app ẩn thanh (FR-020-09).
- `group`: `CATEGORY` và `SECTION` có `id` là `slug` để gọi API-022-01; `GENRE` và `COUNTRY` có `id` là mã dùng cho API-027-02 (FR-020-07). Nhóm rỗng thì hệ thống không trả.
- Mục hoặc chuyên mục đã ngừng thì không còn trong cả hai mảng. Đang mở đúng mục đó thì app hiện TB-020-02 và về `home` (FR-020-08).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-020-01 |

Nội dung của mục lấy bằng API-022-01: trả `500` thì theo ER-020-02; `rails` và `banner` cùng rỗng thì hiện TB-020-01; `404` thì hiện TB-020-02 và về `home`.

## F-021 Xem tiếp

**Thứ tự gọi**

1. API-022-01 cho biết có dải Xem tiếp hay không. Có thì gọi API-021-01 lấy thẻ. Khách không gọi API nào ở đây.
2. Rời trình phát: app tự sửa dải theo vị trí vừa ghi (F-044), để dải đúng ngay (FR-021-12). Sau đó gọi lại API-021-01 trong nền, chỉ thay dải khi `watchedAt` của hệ thống bằng hoặc muộn hơn.
3. Bấm thẻ: dùng lại API của F-072 `GET /entitlements/{contentId}`, rồi API của F-044 `POST /playback/sessions`, lấy `resumePositionSec`. `state` khác `PLAYABLE` thì app chưa gọi API thứ hai mà hiện Màn quyền xem theo FR-072-13; bấm Xem thử thì mới gọi, với `allowTrial` là `true` (FR-021-09).
4. Bỏ khỏi dải: API-021-02. Hoàn tác: API-021-03.

Mất mạng thì app dùng bản đã lưu; bấm thẻ chưa tải xuống thì theo ER-021-03. API-021-01 lỗi thì theo ER-022-01.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Bản trả về gần nhất của API-021-01, theo hồ sơ | Đăng xuất, có bản mới | Hiện dải khi mất mạng, FR-022-14 |

### API-021-01 `GET /me/continue-watching`

Dùng để: lấy các nội dung hồ sơ đang xem dở. Ai gọi được: đã đăng nhập, có `X-Profile-Id`. Không phân trang vì dải có tối đa 20 nội dung (FR-021-06).

Không có tham số.

Trả về `200`:

```json
{
  "items": [
    {
      "watchedAt": "2026-12-30T20:10:00+07:00",
      "remainingSec": 1440,
      "episode": { "id": "ep_5", "number": 5 },
      "card": {
        "id": "ttl_1024",
        "type": "series",
        "title": "Tên phim",
        "posterUrl": "https://api.example/img/ttl_1024.jpg",
        "ageRating": "T13",
        "access": "MIXED",
        "entitlementState": "PLAYABLE",
        "badges": ["AI_DUB"],
        "progress": { "positionSec": 1260, "durationSec": 2700, "episodeId": "ep_5" },
        "rank": null
      }
    }
  ]
}
```

- Hệ thống tính nội dung nào ở trong dải theo FR-021-02 đến FR-021-07, xếp theo `watchedAt`, mới nhất trước. Tập mới phát hành làm phim trở lại dải thì `watchedAt` là giờ phát hành của tập đó.
- `episode` là tập sẽ phát, `null` với phim lẻ. Đã chuyển sang tập kế thì `progress.positionSec` là 0 và `remainingSec` là cả thời lượng tập (FR-021-04).
- `remainingSec` hiện thành phút, làm tròn lên: 1440 là "còn 24 phút".
- `card.type` là `shortSeries` thì bấm thẻ mở F-060 và nút ba chấm không có Thông tin phim (FR-021-10).
- `items` rỗng thì app ẩn dải, kể cả tên dải (FR-021-01).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-022-01, riêng dải này |

### API-021-02 `DELETE /me/continue-watching/{contentId}`

Dùng để: bỏ một nội dung khỏi dải mà không xoá vị trí đang xem (FR-021-10). Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Mã phim lẻ, phim bộ hoặc phim ngắn nhiều tập. Không nhận mã tập |

Trả về `200`:

```json
{ "contentId": "ttl_1024", "removedAt": "2026-12-30T20:31:00+07:00" }
```

- App bỏ thẻ ngay khi bấm rồi mới gọi, không đợi hết 5 giây của nút Hoàn tác. Nhờ vậy rời app giữa chừng thì nội dung vẫn bị bỏ (FR-021-13).
- Có vị trí đang xem ghi sau `removedAt` thì nội dung tự trở lại dải.

Gọi hai lần: lần sau vẫn trả `200`, `removedAt` giữ giờ của lần đầu.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Gửi mã tập | Lỗi của app. Báo như ER-021-02 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây, mất mạng | ER-021-02, thẻ trở lại chỗ cũ |

### API-021-03 `PUT /me/continue-watching/{contentId}`

Dùng để: Hoàn tác, đưa nội dung vừa bỏ trở lại dải. Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| contentId | path | string | Có | Mã vừa gửi ở API-021-02 |

Thân gửi đi: `{}`.

Trả về `200`:

```json
{ "contentId": "ttl_1024", "watchedAt": "2026-12-30T20:10:00+07:00" }
```

`watchedAt` không đổi nên thẻ về đúng chỗ cũ. API-021-02 chưa trả lời thì app đợi xong mới gọi API này.

Gọi hai lần: kết quả như gọi một lần.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Nội dung vừa bị gỡ, hoặc hồ sơ không có vị trí đang xem | ER-021-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây, mất mạng | ER-021-04 |

## F-022 Dải nội dung đề xuất

**Thứ tự gọi**

1. Mở Trang chủ: API-022-01 với `slug` là `home`. Banner và hai dải đầu có sẵn thẻ, để thấy trang chủ trong 3 giây (NFR-01).
2. Dải có `items` là `null`: gọi API-022-02 khi người xem cuộn tới cách dải đó một màn hình. Riêng dải `continue-watching` gọi API-021-01.
3. Xem tất cả: API-022-02 của dải đó với `limit` là 30, rồi theo `nextCursor`. Hai dải riêng thì mở lưới của F-021 và F-042.
4. Kéo xuống: gọi lại API-022-01, nội dung cũ giữ nguyên tới khi có bản mới.
5. Lưu một phim khi trang chưa có dải Danh sách của tôi: app gọi API-022-02 với `id` là `watchlist` và chèn dải vào ngay sau Xem tiếp (FR-022-05).

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Bản trả về gần nhất của API-022-01 và các dải đã tải, riêng cho khách và từng hồ sơ | Đăng xuất, có bản mới | Trang chủ khi mất mạng, ER-022-03. Chưa có bản nào thì ER-022-04 |

### API-022-01 `GET /pages/{slug}`

Dùng để: lấy bố cục và phần đầu của Trang chủ, một mục danh mục, tab Phim truyện, một chuyên mục. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| slug | path | string | Có | `home` là Trang chủ, `movies` là tab Phim truyện. Còn lại lấy từ API-020-01 |

Trả về `200`:

```json
{
  "slug": "home",
  "kind": "HOME",
  "title": "Đề xuất",
  "section": null,
  "banner": [
    {
      "id": "ttl_1024",
      "type": "series",
      "title": "Tên phim",
      "imageUrl": "https://api.example/img/ttl_1024_tall.jpg",
      "imageWideUrl": "https://api.example/img/ttl_1024_wide.jpg",
      "year": 2026,
      "ageRating": "T13",
      "genres": ["Tâm lý", "Gia đình"],
      "status": null,
      "startAt": null,
      "top10": { "list": "SERIES", "rank": 1, "weekStart": "2026-12-28" },
      "entitlement": {
        "contentId": "ep_5",
        "state": "PLAYABLE",
        "trialRemainingSec": null,
        "requiredPlans": [],
        "isUpgrade": false
      },
      "playTarget": { "state": "IN_PROGRESS", "episodeId": "ep_5", "episodeNumber": 5, "positionSec": 1260, "durationSec": 2700 }
    },
    {
      "id": "evt_2001",
      "type": "event",
      "title": "Hà Nội gặp Hải Phòng",
      "imageUrl": "https://api.example/img/evt_2001_tall.jpg",
      "imageWideUrl": "https://api.example/img/evt_2001_wide.jpg",
      "year": null,
      "ageRating": null,
      "genres": [],
      "status": "UPCOMING",
      "startAt": "2026-12-30T20:30:00+07:00",
      "top10": null,
      "entitlement": {
        "contentId": "evt_2001",
        "state": "UPCOMING",
        "trialRemainingSec": null,
        "requiredPlans": [{ "id": "plan_vip", "name": "VIP" }],
        "isUpgrade": false
      },
      "playTarget": null
    }
  ],
  "rails": [
    { "id": "continue-watching", "kind": "CONTINUE_WATCHING", "title": "Xem tiếp", "items": null },
    { "id": "watchlist", "kind": "WATCHLIST", "title": "Danh sách của tôi", "items": null },
    { "id": "live-events", "kind": "LIVE_EVENTS", "title": "Sự kiện trực tiếp", "items": null },
    { "id": "trending", "kind": "TRENDING", "title": "Thịnh hành", "items": null },
    { "id": "top10-series", "kind": "TOP10", "title": "Top 10 Phim bộ", "items": null },
    { "id": "top10-movies", "kind": "TOP10", "title": "Top 10 Phim lẻ", "items": null },
    { "id": "because-ttl_2050", "kind": "BECAUSE_WATCHED", "title": "Vì bạn đã xem Tên phim khác", "items": null },
    { "id": "for-you", "kind": "FOR_YOU", "title": "Có thể bạn sẽ thích", "items": null },
    { "id": "edt_77", "kind": "EDITORIAL", "title": "Phim Tết", "items": null }
  ]
}
```

Ví dụ trên để `items` là `null` cho gọn. Thật ra hai dải đầu có sẵn tối đa 20 thẻ, cùng dạng với API-022-02. Riêng `continue-watching` luôn là `null`.

- `kind` của trang: `HOME`, `CATEGORY`, `MOVIES`, `SECTION`. `section` chỉ có giá trị khi là `SECTION`, xem F-028. `banner` chỉ có ở `home`; trang khác là mảng rỗng.
- `rails` đã đúng thứ tự cho người đang gọi và **chỉ gồm dải có nội dung**, nên app không vẽ dải rỗng (FR-022-04, FR-022-09). Khách, hồ sơ mới, hồ sơ đang xem và hồ sơ trẻ em nhận danh sách dải khác nhau theo FR-022-11 đến FR-022-13.
- `kind` của dải: các giá trị trong ví dụ, thêm `RECOMMENDED` cho MyTV đề xuất. App gặp `kind` lạ thì vẽ như `EDITORIAL`.
- `banner[].status`: với `event` là trạng thái như ở `GET /events/{id}`, `LIVE` thì có nhãn Trực tiếp, `UPCOMING` thì hiện `startAt`. Kênh thì luôn là `LIVE`. Phim thì `null`.
- `banner[].entitlement`: với phim bộ thì `contentId` là tập sẽ phát (FR-072-09). `playTarget` theo mẫu của API-038-01, là `null` với kênh và sự kiện.
- `banner` và `rails` cùng rỗng thì hiện TB-022-02 ở `home`, TB-020-01 ở mục khác, TB-028-01 ở chuyên mục.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Mục danh mục không còn | TB-020-02, về `home` |
| 404 | `SECTION_ENDED` | Chuyên mục đã ngừng, hoặc chưa từng có | ER-028-01, xem F-028 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | `home` thì ER-022-02, tab Phim truyện thì ER-018-02, mục khác thì ER-020-02, chuyên mục thì ER-028-02. Đang có nội dung thì ER-018-01 |

### API-022-02 `GET /rails/{id}`

Dùng để: lấy thẻ của một dải, và lưới Xem tất cả của dải đó. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Lấy từ `rails[].id` của API-022-01 |
| cursor | query | string | Không | Lấy từ `nextCursor` |
| limit | query | integer | Không | Trong dải là 20, trong lưới là 30 |

Trả về `200`:

```json
{
  "id": "top10-series",
  "kind": "TOP10",
  "title": "Top 10 Phim bộ",
  "updatedAt": "2026-12-28T06:00:00+07:00",
  "serverTime": "2026-12-30T20:29:40+07:00",
  "refreshAfterSec": null,
  "items": [
    {
      "id": "ttl_1024",
      "type": "series",
      "title": "Tên phim",
      "posterUrl": "https://api.example/img/ttl_1024.jpg",
      "ageRating": "T13",
      "access": "MIXED",
      "entitlementState": "PLAN_REQUIRED",
      "badges": ["AI_DUB", "MULTI_LANGUAGE"],
      "progress": null,
      "rank": 1
    }
  ],
  "nextCursor": null
}
```

- Một dải không lặp nội dung, kể cả qua nhiều trang của lưới. `cursor` giữ nguyên thứ tự lúc gọi trang đầu, dù bảng xếp hạng vừa đổi.
- `badges` có tối đa hai nhãn, hệ thống chọn và xếp sẵn theo F-081. `progress` là `null` thì không vẽ thanh phần đã xem.
- Khách thì `progress` luôn là `null`; app lấy phần đã xem từ `guestProgress` trên máy (F-044) và vẽ thanh trên mọi thẻ, kể cả thẻ ở kết quả tìm và bộ lọc (FR-022-02).
- `rank` và `updatedAt` chỉ có giá trị với `TOP10`. `refreshAfterSec` chỉ có giá trị với `LIVE_EVENTS`.
- `items` rỗng, ví dụ vừa bỏ lưu phim cuối cùng, thì app ẩn dải.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `cursor` đã quá 30 phút | App tải lại lưới từ đầu, không báo |
| 404 | `NOT_FOUND` | Dải vừa hết thời gian hiện | Ẩn dải, không báo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | Dải thường ER-022-01, Top 10 ER-023-01, sự kiện ER-024-01. Các dải khác không đổi |

Ảnh của thẻ tải không được thì theo ER-022-06.

## F-023 Top 10

Dùng lại API-022-02 với `id` là `top10-series` và `top10-movies`. Lấy `items` đã xếp theo `rank`, và `updatedAt` cho dòng "Cập nhật 28/12" (FR-023-03).

- Hệ thống trả từ 3 tới 10 phim, `rank` liền nhau từ 1. Dưới 3 phim thì API-022-01 không trả dải (FR-023-04). App vẫn kiểm: nhận dưới 3 phim thì ẩn dải.
- Khách và mọi hồ sơ thường nhận cùng thứ hạng. Hồ sơ trẻ em thì API-022-01 không trả hai dải này (FR-023-05).

Lỗi thì theo ER-023-01. Bấm phim vừa bị gỡ thì theo ER-023-02, và app gọi lại API-022-02 để lấy bảng mới.

## F-024 Sự kiện trực tiếp trên trang chủ

Dùng lại API-022-02 với `id` là `live-events`. `items` là EventCard của nhóm G, gồm sự kiện có `status` là `LIVE`, và `UPCOMING` có `startAt` trong 7 ngày tới, chỉ lấy sự kiện có `isBroadcast` là `true`. Hệ thống xếp theo FR-024-02 và bỏ sự kiện đã kết thúc, hoãn hoặc huỷ (FR-024-07).

- `refreshAfterSec` là 30. Dải đang thấy trên màn thì app gọi lại sau mỗi 30 giây, gửi kèm `If-None-Match`, nên đổi trạng thái chậm nhất 60 giây (FR-024-06). Dải khuất, chuyển tab hoặc rời app thì ngừng gọi; thấy lại thì gọi ngay.
- App chọn "hôm nay", "ngày mai" hay ngày tháng theo `serverTime`, không theo đồng hồ máy (NFR-26).
- Quá `startAt` mà `status` vẫn là `UPCOMING`, hoặc gọi lại không được, thì thẻ giữ giờ bắt đầu, không tự gắn nhãn Trực tiếp (ER-024-03).
- Nút Nhắc tôi: đặt và bỏ trên máy theo F-037. Dùng lại API của F-037 để hệ thống biết máy này đang nhắc sự kiện nào.
- Bấm thẻ thì mở trang sự kiện bằng API của F-056 `GET /events/{id}`. Trả `404` thì theo ER-024-02.

## F-025 Tìm kiếm

**Thứ tự gọi**

1. Mở màn: API-025-01, và API-025-04 nếu đã đăng nhập. Hai phần này lỗi thì ẩn, không báo; ô tìm vẫn dùng được.
2. Gõ từ 2 ký tự và ngừng 0,3 giây: API-025-02. Gõ tiếp thì app huỷ lời gọi cũ; kết quả có `q` khác chữ đang có trong ô thì bỏ (FR-025-05).
3. Bấm Tìm, chạm gợi ý, từ khoá hot hay lịch sử: API-025-03, đồng thời API-025-05 để ghi lịch sử.
4. Một nhóm có `state` là `ERROR`, hoặc bấm Xem tất cả: API-025-03 với `group`.
5. Không có kết quả: dùng lại API-022-02 với `id` là `trending`, và từ khoá hot đã có từ bước 1 (FR-025-10).

App bỏ dấu cách ở đầu và cuối, gộp nhiều dấu cách thành một rồi mới đếm ký tự và gửi. Còn dưới 2 ký tự thì không gọi API, hiện TB-025-02 khi bấm Tìm (FR-025-13).

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `guestSearchHistory`, tối đa 10 từ khoá | Khách xoá, xoá app | Lịch sử tìm của khách, không gửi lên hệ thống (FR-025-04) |
| `searchHistory`, theo hồ sơ, bản trả về gần nhất của API-025-04 | Đăng xuất, có bản mới | Hiện lịch sử ngay khi mở màn |

### API-025-01 `GET /search/trending`

Dùng để: lấy từ khoá hot. Ai gọi được: khách, đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{ "items": [{ "text": "phim hài" }, { "text": "bóng đá" }] }
```

Tối đa 10 từ khoá, đã đúng thứ tự. Rỗng thì ẩn cả phần (FR-025-01).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | Ẩn phần Từ khoá hot, không báo |

### API-025-02 `GET /search/suggest`

Dùng để: gợi ý trong lúc gõ. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| q | query | string | Có | Từ 2 tới 100 ký tự |

Trả về `200`:

```json
{
  "q": "tien nu",
  "items": [
    { "text": "Tiên nữ cử tạ", "matches": [{ "start": 0, "length": 7 }] }
  ]
}
```

- Tối đa 10 gợi ý. `matches` là các đoạn cần in đậm trong `text`, tính theo ký tự. Hệ thống tính sẵn vì phần trùng có thể khác dấu với chữ đã gõ (FR-025-06).
- Chạm gợi ý thì `text` vào ô và app gọi API-025-03.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-025-04 |

### API-025-03 `GET /search`

Dùng để: tìm, và lấy đủ một nhóm kết quả. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| q | query | string | Có | Từ 2 tới 100 ký tự |
| group | query | string | Không | `TITLE`, `CHANNEL`, `SPORT`, `SHORT`, `PERSON`. Có thì chỉ trả nhóm đó |
| personId | query | string | Không | Mã người, dùng cho F-109. Có thì chỉ trả nội dung người đó đóng hoặc đạo diễn |
| cursor | query | string | Không | Chỉ dùng khi có `group` |
| limit | query | integer | Không | Không có `group` thì mỗi nhóm có tối đa 10; có `group` thì app gửi 30 |

Trả về `200`:

```json
{
  "q": "tien nu",
  "groups": [
    {
      "group": "TITLE",
      "state": "OK",
      "total": 12,
      "items": [
        {
          "id": "ttl_1024",
          "type": "series",
          "title": "Tiên nữ cử tạ",
          "posterUrl": "https://api.example/img/ttl_1024.jpg",
          "ageRating": "T13",
          "access": "MIXED",
          "entitlementState": "TRIAL_AVAILABLE",
          "badges": [],
          "progress": null,
          "rank": null
        }
      ],
      "nextCursor": "c_10"
    },
    { "group": "SHORT", "state": "ERROR", "total": null, "items": [], "nextCursor": null },
    {
      "group": "PERSON",
      "state": "OK",
      "total": 1,
      "items": [{ "id": "per_21", "name": "Diễn viên Mẫu Một", "photoUrl": null }],
      "nextCursor": null
    }
  ]
}
```

- `groups` đã đúng thứ tự theo FR-025-08, không có nhóm rỗng. `total` là số ghi cạnh tên nhóm.
- `SPORT` gồm EventCard và ContentCard của highlight, chương trình thể thao. `PERSON` không phải ContentCard; chạm vào thì gọi lại API này với `personId`.
- `groups` rỗng thì hiện TB-025-03, hồ sơ trẻ em thì TB-025-04. Hồ sơ trẻ em tìm tên phim không được xem thì hệ thống cũng trả rỗng, không báo là có nội dung bị ẩn. Hồ sơ trẻ em không bao giờ nhận nhóm `SHORT` và `SPORT` (FR-025-12).
- Bỏ dấu, chữ hoa thường do hệ thống xử lý (FR-025-06).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `q` dưới 2 ký tự hoặc quá 100 | TB-025-02. App đã chặn trước |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-025-02. Đang gọi với `group` thì ER-025-03 |

`state` là `ERROR` thì theo ER-025-03 cho riêng nhóm đó. Mất mạng thì theo ER-025-01.

### API-025-04 `GET /me/search-history`

Dùng để: lấy lịch sử tìm của hồ sơ. Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

Không có tham số.

Trả về `200`:

```json
{ "items": [{ "id": "kw_9", "text": "phim hài", "searchedAt": "2026-12-30T20:05:00+07:00" }] }
```

Tối đa 10 từ khoá, mới nhất trước, không trùng (FR-025-02).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | Dùng bản đã lưu trên máy, không có thì ẩn phần này |

### API-025-05 `POST /me/search-history`

Dùng để: ghi một từ khoá vừa tìm (FR-025-03). Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| text | body | string | Có | Từ khoá đã bỏ dấu cách thừa, từ 2 tới 100 ký tự |

Thân gửi đi:

```json
{ "text": "phim hài" }
```

Trả về `200`:

```json
{ "id": "kw_9", "text": "phim hài", "searchedAt": "2026-12-30T20:05:00+07:00" }
```

Gọi hai lần: từ khoá đã có thì chỉ đổi `searchedAt` và lên đầu, không thêm mục mới. Từ thứ 11 thì hệ thống bỏ từ cũ nhất. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | Không báo, kết quả tìm vẫn hiện. Từ khoá chỉ có trong bản trên máy tới lần tải kế tiếp |

### API-025-06 `DELETE /me/search-history/{id}`

Dùng để: xoá một từ khoá. Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Lấy từ API-025-04 hoặc API-025-05 |

Trả về `204`, không có nội dung.

Gọi hai lần: vẫn trả `204`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây, mất mạng | ER-025-06, từ khoá trở lại chỗ cũ |

### API-025-07 `DELETE /me/search-history`

Dùng để: xoá hết lịch sử tìm của hồ sơ, sau khi người xem xác nhận ở TB-025-01. Ai gọi được: đã đăng nhập, có `X-Profile-Id`.

Không có tham số. Trả về `204`, không có nội dung. Hồ sơ khác không bị ảnh hưởng.

Gọi hai lần: vẫn trả `204`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây, mất mạng | ER-025-06, danh sách trở lại như cũ |

## F-026 Tìm bằng giọng nói

Không gọi API: app dùng dịch vụ nhận giọng nói của iOS để đổi lời nói thành chữ, rồi tìm bằng chữ đó.

- Dùng lại API-025-03 để tìm và API-025-05 để ghi lịch sử, giống như khi gõ. Hệ thống không phân biệt từ khoá gõ hay nói.
- Đoạn ghi âm không gửi tới MyTV và không lưu trên máy (FR-026-09). iOS có thể gửi tiếng nói tới Apple để nhận chữ, nên cần có mạng.

| Việc | App biết từ đâu | App làm gì |
|---|---|---|
| Máy không nhận được tiếng Việt | iOS báo ngôn ngữ không hỗ trợ | Ẩn nút micro, FR-026-01 |
| Chưa hỏi quyền, đã từ chối quyền | Hai trạng thái quyền của iOS: micro và nhận giọng nói | TB-026-01, ER-026-01 |
| Không nghe ra chữ | 5 giây không có chữ, hoặc bấm Xong khi chưa có chữ | ER-026-02 |
| Mất mạng | iOS báo mất mạng trước hoặc trong khi nghe | ER-026-03 |
| Đang có cuộc gọi | iOS không cho dùng micro | ER-026-04 |
| Dịch vụ nhận giọng nói lỗi, hoặc hết lượt | iOS trả lỗi khác | ER-026-05 |

App không lưu gì riêng cho tính năng này.

## F-027 Duyệt theo thể loại, quốc gia

**Thứ tự gọi**

1. Mở tab Phim truyện: dùng lại API-022-01 với `slug` là `movies`.
2. Mở bảng Bộ lọc: API-027-01, dùng lại bản đã tải trong cùng phiên dùng app.
3. Mỗi lần chạm một lựa chọn: đợi 0,3 giây rồi gọi API-027-02 với `countOnly` là `true`. Chạm tiếp thì huỷ lời gọi cũ (FR-027-10).
4. Bấm nút xem phim, đổi sắp xếp, bỏ một lựa chọn: API-027-02 từ trang đầu. Cuộn gần cuối thì gọi tiếp với `nextCursor`.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `activeFilter`: lựa chọn đang bật và cách sắp xếp | Xoá bộ lọc, đổi hồ sơ, tắt hẳn app | FR-027-08 |

### API-027-01 `GET /catalog/filters`

Dùng để: lấy các lựa chọn trong bảng Bộ lọc. Ai gọi được: khách, đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "genres": [{ "id": "gen_1", "name": "Hành động" }, { "id": "gen_3", "name": "Tâm lý" }],
  "countries": [{ "id": "cty_vn", "name": "Việt Nam" }, { "id": "cty_kr", "name": "Hàn Quốc" }],
  "years": [2026, 2025, 2024]
}
```

- Đã đúng thứ tự hiện. Chỉ gồm lựa chọn có ít nhất một phim với hồ sơ đang gọi (FR-027-09).
- Hai nhóm Loại và Quyền xem cố định trong app, dùng `type` và `access` của API-027-02.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-027-03 |

### API-027-02 `GET /catalog`

Dùng để: lấy phim khớp bộ lọc, hoặc chỉ đếm số phim. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| type | query | string | Không | `series` hoặc `movie` |
| genreIds | query | string | Không | Nhiều mã thì cách nhau bằng dấu phẩy, khớp một mã là đủ |
| countryIds | query | string | Không | Như `genreIds` |
| year | query | integer | Không | Một năm |
| access | query | string | Không | `FREE` hoặc `PLAN`. Phim bộ có `access` là `MIXED` thì khớp cả hai |
| sort | query | string | Không | `NEWEST` (mặc định) hoặc `POPULAR` |
| countOnly | query | boolean | Không | `true` thì chỉ trả `total`, `items` rỗng |
| cursor | query | string | Không | Lấy từ `nextCursor` |
| limit | query | integer | Không | App gửi 30 |

Trả về `200`:

```json
{
  "total": 128,
  "items": [
    {
      "id": "ttl_2050",
      "type": "movie",
      "title": "Tên phim lẻ",
      "posterUrl": "https://api.example/img/ttl_2050.jpg",
      "ageRating": "P",
      "access": "FREE",
      "entitlementState": "PLAYABLE",
      "badges": ["FHD"],
      "progress": null,
      "rank": null
    }
  ],
  "nextCursor": "c_30"
}
```

- Giữa các tham số thì phải khớp hết (FR-027-03). `total` của lần đếm và của lưới tính theo cùng một cách, nên số trên nút bằng số trên lưới (FR-027-04).
- `NEWEST` xếp theo ngày lên MyTV, `POPULAR` theo lượt xem 30 ngày gần nhất. `cursor` giữ nguyên thứ tự lúc gọi trang đầu, nên không lặp phim (FR-027-07).
- `total` bằng 0: trong bảng thì nút tắt và ghi Không có phim nào; trên lưới thì hiện TB-027-01.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Thể loại hoặc quốc gia không còn; `details` ghi mã nào | App bỏ lựa chọn đó, tải lại API-027-01 rồi gọi lại |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | Trang đầu thì ER-027-01, tải thêm thì ER-027-02, chỉ đếm thì nút ghi Xem phim (FR-027-10) |

Mất mạng thì theo ER-027-04.

## F-028 Trang chuyên mục

Dùng lại API-022-01 với `slug` của chuyên mục. Trang có `kind` là `SECTION`, `rails` là các dải riêng, và `section` như sau:

```json
{
  "slug": "galaxy-play",
  "name": "Galaxy Play",
  "description": "Phim chiếu rạp và phim bộ chọn lọc.",
  "imageUrl": "https://api.example/img/sec_galaxy_tall.jpg",
  "imageWideUrl": "https://api.example/img/sec_galaxy_wide.jpg",
  "access": "PLAN",
  "entitlement": {
    "contentId": "galaxy-play",
    "state": "PLAN_REQUIRED",
    "trialRemainingSec": null,
    "requiredPlans": [{ "id": "plan_vip", "name": "VIP" }],
    "isUpgrade": true
  },
  "currentPlan": { "id": "plan_basic", "name": "Cơ bản" }
}
```

| Trường | App hiện |
|---|---|
| `access` là `FREE` | Miễn phí, không có nút |
| `state` là `LOGIN_REQUIRED` hoặc `PLAN_REQUIRED` | Tên gói từ `requiredPlans`, và nút. `isUpgrade` là `false` thì ghi Mua gói, `true` thì ghi Nâng cấp gói. Nút không kèm tên gói (FR-028-05) |
| `state` là `PLAYABLE` | Đang có gói, tên từ `currentPlan`, không có nút (FR-028-06) |
| `entitlement` là `null` | Hệ thống không lấy được thông tin gói: ẩn dòng quyền xem và nút, ER-028-03 |
| Đang ở hồ sơ trẻ em | Không có nút, dù `state` là gì (FR-028-08) |

- Bấm nút thì mở trang Các gói. Dùng lại API của F-066: `GET /plans`; app đưa các gói trong `requiredPlans` lên đầu (FR-028-07).
- Mua xong: dùng lại API của F-068 `GET /me/subscription`, rồi gọi lại API-022-01 để `entitlement` đổi ngay (FR-028-06).
- Bấm thẻ thì quyền xem kiểm lại bằng API của F-072 `GET /entitlements/{contentId}`.

**Chuyên mục đã ngừng**: API-022-01 trả `404` với `code` là `SECTION_ENDED`. App hiện ER-028-01.

```json
{
  "error": {
    "code": "SECTION_ENDED",
    "message": "Section has ended",
    "retryAt": null,
    "details": { "replacement": { "slug": "cine", "name": "Cine" } },
    "traceId": "c1d7a0"
  }
}
```

`replacement` là `null` thì chỉ có nút Về trang chủ (FR-028-11). Cùng lúc, hệ thống bỏ chuyên mục này khỏi API-020-01, `banner`, `rails`, API-025-01 đến API-025-03, API-027-01 và không gửi thông báo mới về nó (FR-028-09).

Lỗi khác thì theo ER-028-02, mất mạng thì theo ER-028-04.

## F-029 Thông báo trong app

**Thứ tự gọi**

1. Mở app, đăng nhập, đăng xuất, hết phiên hoặc máy bị gỡ, đổi hồ sơ, iOS đổi mã nhận thông báo: API-029-04. Gọi cả khi người xem chưa cho phép thông báo, để số ở chuông tăng được khi app đang mở. Máy dừng ở màn đăng nhập theo FR-002-25 thì chưa gọi, tới khi đăng nhập xong (FR-016-09).
2. Mở app và quay lại app: API-029-01 với `limit` là 1, lấy `unreadCount`. Khách thì app tải lần lượt với `limit` là 50 tới khi hết hoặc đủ 100 mục chưa đọc, rồi tự đếm. Hồ sơ trẻ em không gọi, vì không có chuông (FR-029-13).
3. Nhận thông báo của iOS khi app đang mở: tăng số ở chuông ngay, không gọi thêm.
4. Bấm chuông: API-029-01. Bấm một mục: API-029-03 với `ids`, đồng thời mở nơi đến. Mở trang chi tiết: API-029-02.

**Dùng lại**: hai công tắc Phim mới, tập mới và Khuyến mãi gửi bằng `PUT /me/settings` của F-076. Công tắc Nhắc lịch chỉ nằm trên máy (F-037).

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| Trang đầu của API-029-01, theo tài khoản | Đăng xuất, có bản mới | Xem khi mất mạng, ER-029-03 |
| `pendingReads`: mã đã đọc chưa gửi được, hoặc giờ bấm Đánh dấu đã đọc hết | Gửi xong | Gửi lại khi có mạng, ER-029-04 |
| `guestReadIds` | 30 ngày, xoá app | Dấu đã đọc của khách, FR-029-12 |
| `reminderItems`: lời nhắc đã tới giờ, gồm tên, giờ, mã kênh hoặc sự kiện, đã đọc hay chưa | 30 ngày, đăng xuất | Mục nhắc lịch trong danh sách, chỉ có trên máy đã đặt (FR-029-09) |

Mục nhắc lịch không có trong API. App trộn `reminderItems` với `items` theo giờ và cộng vào số ở chuông. Tắt công tắc Nhắc lịch thì mục vẫn được tạo khi tới giờ nhắc (FR-029-10).

### API-029-01 `GET /me/notifications`

Dùng để: lấy danh sách thông báo và số chưa đọc. Ai gọi được: khách, đã đăng nhập. Khách thì hệ thống nhận ra máy bằng `X-Device-Id`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| cursor | query | string | Không | Lấy từ `nextCursor` |
| limit | query | integer | Không | Mặc định 20 |

Trả về `200`:

```json
{
  "unreadCount": 3,
  "items": [
    {
      "id": "ntf_88",
      "type": "NEW_EPISODE",
      "createdAt": "2026-12-30T20:00:00+07:00",
      "isRead": false,
      "title": "Tên phim đã có Tập 13.",
      "body": "Xem ngay trên MyTV.",
      "imageUrl": "https://api.example/img/ttl_1024.jpg",
      "data": { "contentId": "ttl_1024", "contentType": "series", "episodeId": "ep_13" }
    },
    {
      "id": "ntf_87",
      "type": "AD_REPORT_RESULT",
      "createdAt": "2026-12-30T09:00:00+07:00",
      "isRead": true,
      "title": "Kết quả báo cáo quảng cáo",
      "body": "MyTV đã xem xét báo cáo của bạn.",
      "imageUrl": null,
      "data": { "adId": "ad_501", "reportId": "rpt_31", "reportedAt": "2026-12-28T21:00:00+07:00", "result": "VIOLATION" }
    }
  ],
  "nextCursor": null
}
```

| type | Trường trong `data` | Bấm vào thì mở |
|---|---|---|
| `NEW_TITLE` | `contentId`, `contentType` | F-038; `contentType` là `shortSeries` thì F-060 |
| `NEW_EPISODE` | `contentId`, `contentType`, `episodeId` | Như trên, ở đúng tập |
| `PROMOTION` | `endsAt` | Trang chi tiết, API-029-02 |
| `EVENT_CHANGED` | `eventId`, `change`, `startAt`, `previousStartAt`, theo F-056 | F-056 |
| `PLAN_EXPIRING` | `planId`, `planName`, `expiresAt` | F-068 |
| `PURCHASE_APPROVED`, `PURCHASE_CONFIRMED` | `planId`, `planName`, `contentId` của nội dung đang dở lúc mua, hoặc `null` | Nội dung đó; `null` thì F-068 |
| `AD_REPORT_RESULT` | `adId`, `reportId`, `reportedAt`, `result` | Trang chi tiết |
| `PIN_RESET`, `PASSWORD_RESET` | `resetAt` | Trang Tài khoản (FR-029-06) |

- Đã đăng nhập: danh sách và `isRead` chung cho mọi hồ sơ thường và mọi máy. Riêng `EVENT_CHANGED` chỉ trả cho máy có `X-Device-Id` đã đặt nhắc sự kiện đó (FR-029-09).
- Khách: chỉ có `NEW_TITLE`, `PROMOTION`, và `EVENT_CHANGED`, `AD_REPORT_RESULT` của máy này. `isRead` luôn là `false`, `unreadCount` là `null`; app tự tính theo `guestReadIds`. Hệ thống chỉ trả `NEW_TITLE` và `PROMOTION` tạo sau lần đầu máy này gọi API-029-04, để app mới cài không có sẵn một loạt thông báo cũ (FR-029-12).
- `title` và `body` do hệ thống viết sẵn, giống câu trong thông báo của iOS. Riêng `AD_REPORT_RESULT` thì app dùng câu của F-110 theo `result`.
- Chỉ trả thông báo trong 30 ngày (FR-029-04). `unreadCount` đếm cả mục chưa tải. Rỗng thì hiện TB-029-01.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Đang ở hồ sơ trẻ em | App không có lối gọi. Bấm thông báo của iOS thì theo F-016 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-029-02. Chỉ gọi để lấy số ở chuông thì giữ số cũ, không báo |

### API-029-02 `GET /me/notifications/{id}`

Dùng để: hiện trang chi tiết của khuyến mãi và kết quả báo cáo quảng cáo. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Lấy từ API-029-01, hoặc `notificationId` trong thông báo của iOS |

Trả về `200`:

```json
{
  "id": "ntf_90",
  "type": "PROMOTION",
  "createdAt": "2026-12-29T09:00:00+07:00",
  "title": "Ưu đãi gói năm",
  "content": "Nội dung đầy đủ của ưu đãi.",
  "imageUrl": "https://api.example/img/promo_12.jpg",
  "isEnded": false,
  "action": { "label": "Xem các gói", "target": "PLANS", "contentId": null }
}
```

- `action.target`: `PLANS` mở F-066; `TITLE`, `CHANNEL`, `EVENT` mở nội dung có mã `contentId`. `action` là `null` thì trang không có nút (FR-029-07).
- `isEnded` là `true` thì khuyến mãi đã hết: ER-029-05.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Thông báo đã quá 30 ngày, hoặc bị MyTV gỡ | ER-029-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | Hiện `title`, `body` đã có từ danh sách, kèm Thử lại như ER-029-02 |

Bấm mục mở thẳng nội dung mà API của trang đích trả `404` thì cũng theo ER-029-01.

### API-029-03 `POST /me/notifications/read`

Dùng để: đánh dấu đã đọc một số mục, hoặc đọc hết. Ai gọi được: đã đăng nhập. Khách không gọi, app ghi trên máy.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| ids | body | array | Không | Các mục đã bấm. Bắt buộc khi không có `allBefore` |
| allBefore | body | string | Không | Đánh dấu mọi thông báo có `createdAt` không muộn hơn giờ này. Dùng cho Đánh dấu đã đọc hết |

Thân gửi đi:

```json
{ "allBefore": "2026-12-30T20:30:00+07:00" }
```

Trả về `200`:

```json
{ "unreadCount": 0 }
```

`allBefore` là `createdAt` của thông báo mới nhất app đang có, không phải đồng hồ máy. Nhờ vậy thông báo tới sau khi bấm vẫn là chưa đọc (FR-029-14).

Gọi hai lần: mục đã đọc thì giữ nguyên, vẫn trả `200`. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Thiếu cả `ids` và `allBefore` | Lỗi của app, không báo người xem |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây, mất mạng | ER-029-04: dấu vẫn mất trên máy, ghi vào `pendingReads` |

### API-029-04 `POST /me/push-token`

Dùng để: đăng ký mã nhận thông báo iOS của máy này. Ai gọi được: khách, đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| token | body | string | Có | Mã do iOS cấp cho app trên máy này |
| permission | body | string | Có | Quyền thông báo của iOS: `GRANTED`, `DENIED`, `NOT_ASKED` |

Thân gửi đi:

```json
{ "token": "8f3c0a", "permission": "GRANTED" }
```

Trả về `200`:

```json
{ "updatedAt": "2026-12-30T20:30:00+07:00" }
```

- Hệ thống gắn mã với `X-Device-Id`, và với tài khoản, hồ sơ trong header của lời gọi. Gọi không có `Authorization` thì máy thành máy của khách: không nhận thông báo riêng của tài khoản cũ nữa (FR-009-07).
- `X-Profile-Id` là hồ sơ trẻ em thì hệ thống không gửi phim mới, tập mới và khuyến mãi tới máy này (F-016).

Gọi hai lần: mã mới thay mã cũ của cùng `X-Device-Id`, gửi trùng không tạo thêm gì. Không cần `Idempotency-Key`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Mã sai dạng | Xin lại mã từ iOS rồi gọi lại một lần, không báo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Không báo. Gọi lại ở lần mở app kế tiếp |

**Thông báo iOS gửi về**

```json
{
  "aps": { "alert": { "title": "MyTV", "body": "Tên phim đã có Tập 13." }, "content-available": 1 },
  "notificationId": "ntf_88",
  "type": "NEW_EPISODE",
  "data": { "contentId": "ttl_1024", "contentType": "series", "episodeId": "ep_13" }
}
```

- `type` và `data` như ở API-029-01, nên bấm thông báo thì tới cùng nơi như bấm trong danh sách, kể cả khi app đã tắt hẳn. Bấm quay lại thì theo FR-018-02, không về danh sách. App gọi API-029-03 với `notificationId` (FR-029-08).
- Máy đã tắt loại đó ở F-076, hoặc `permission` khác `GRANTED`, thì hệ thống gửi bản không có `alert`: iOS không hiện gì, app đang mở vẫn tăng số ở chuông (FR-029-01).
- Sáu loại ở FR-029-11 thì hệ thống luôn gửi kèm `alert`, không xét công tắc ở F-076.

## F-084 Nhãn Top 10 trên banner

Dùng lại API-022-01: `banner[].top10` ở trang `home`.

- `list` là `SERIES` hoặc `MOVIES`, `rank` từ 1 tới 10. App ghép thành "Top 1 Phim bộ tuần này" (FR-084-02). `rank` lấy từ cùng bảng với hai dải của F-023.
- `weekStart` là Thứ Hai của tuần, theo giờ Việt Nam. Sang tuần mới mà chưa có bảng mới thì hệ thống trả `top10` là `null` (FR-084-03).
- `top10` là `null` khi phim không ở trong Top 10, khi là kênh hay sự kiện, khi gọi bằng hồ sơ trẻ em, và khi hệ thống không lấy được thứ hạng (ER-084-01). Lỗi phần thứ hạng không làm hỏng cả API-022-01.
- Mẫu ContentCard không có `top10`, nên nhãn không thể hiện ở nơi khác (FR-084-01).
