# API nhóm B: Hồ sơ

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/B-ho-so.md). Mọi API ở đây cần đăng nhập. Khách không có hồ sơ và không có mã khoá.

**Đang ở hồ sơ trẻ em**: khi `X-Profile-Id` là hồ sơ trẻ em, hệ thống trả `403 PROFILE_RESTRICTED` cho mọi API thêm, sửa, xoá hồ sơ và mọi API đổi mã khoá, trừ API-017-05 và API-017-06 (đặt lại mã khi quên). App không có lối gọi các API đó trong hồ sơ trẻ em (FR-016-08), nên gặp lỗi này thì hiện ER-016-03.

**Hồ sơ đang dùng không còn**: mọi API của mọi nhóm nhận `X-Profile-Id` của một hồ sơ đã xoá thì trả `404 PROFILE_NOT_FOUND`, kể cả API-044-02, lời gọi báo đang xem. App dừng phát và theo ER-015-04 (FR-015-13). Mã này khác `NOT_FOUND`, là nội dung không còn.

## F-013 Tạo hồ sơ

**Thứ tự gọi**

1. Mở màn Tạo hồ sơ: API-013-01 và danh sách thể loại, gọi cùng lúc. Một cái lỗi không chặn cái kia.
2. Bấm Hoàn tất: API-013-02.
3. Tạo xong: API-014-01, làm mới danh sách hồ sơ. Bấm Dùng hồ sơ này thì theo F-015.

**Dùng lại**

- Dùng lại API-014-01 để biết đang có mấy hồ sơ, `limit` là mấy, tên và ảnh nào đã dùng. App tự kiểm tên trùng khi đang gõ (FR-013-07); hệ thống kiểm lại khi lưu.
- Dùng lại API-027-01 `GET /catalog/filters`, lấy danh sách thể loại ở trường `genres`, mỗi mục có `id` và `name`. Lỗi thì ER-013-04, người dùng thử lại hoặc bỏ qua.
- Hồ sơ mặc định do hệ thống tạo cùng lúc với tài khoản (FR-013-02), app không gọi gì.

**Lỗi app tự phát hiện, không từ API**: ER-013-01, ER-013-06.

### API-013-01 `GET /avatars`

Dùng để: lấy bộ ảnh đại diện. Ai gọi được: đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "items": [
    { "id": "ava_default", "name": "Hình tròn xanh", "imageUrl": "https://api.example/img/ava_default.png" },
    { "id": "ava_panda", "name": "Gấu trúc", "imageUrl": "https://api.example/img/ava_panda.png" },
    { "id": "ava_rocket", "name": "Tên lửa", "imageUrl": "https://api.example/img/ava_rocket.png" }
  ]
}
```

- `name` là câu VoiceOver đọc (FR-013-05).
- App chọn sẵn ảnh đầu tiên mà chưa hồ sơ nào dùng.
- `ava_default` luôn có và được đóng sẵn trong app, dùng khi API này lỗi.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-013-03; dùng ảnh `ava_default`, vẫn tạo được hồ sơ |

### API-013-02 `POST /profiles`

Dùng để: tạo hồ sơ. Ai gọi được: đã đăng nhập, có gói hay chưa đều được. Gửi kèm `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| name | body | string | Có | 1 tới 20 ký tự, đã bỏ dấu cách thừa (FR-013-06) |
| avatarId | body | string | Có | Lấy từ API-013-01 |
| isKids | body | boolean | Có | Công tắc Hồ sơ trẻ em |
| genreIds | body | array | Có | Đúng 3 mã. Rỗng khi là hồ sơ trẻ em, hoặc khi không tải được danh sách thể loại (FR-013-10) |

Thân gửi đi:

```json
{
  "name": "Bé Na",
  "avatarId": "ava_panda",
  "isKids": false,
  "genreIds": ["gen_animation", "gen_comedy", "gen_family"]
}
```

Trả về `201`:

```json
{
  "id": "prf_03",
  "name": "Bé Na",
  "avatar": { "id": "ava_panda", "name": "Gấu trúc", "imageUrl": "https://api.example/img/ava_panda.png" },
  "isKids": false,
  "isDefault": false,
  "genreIds": ["gen_animation", "gen_comedy", "gen_family"],
  "createdAt": "2026-12-30T20:30:00+07:00"
}
```

Đây cũng là dạng của một hồ sơ ở mọi API trong nhóm này.

Gọi hai lần: cùng `Idempotency-Key` thì trả đúng hồ sơ đã tạo, không tạo hồ sơ thứ hai (FR-013-11). App giữ một khoá cho cả lần bấm Hoàn tất và các lần Thử lại sau đó; người dùng sửa nội dung thì đổi khoá mới.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `details.field` là `name`: tên trống hoặc dài quá | ER-013-01 dưới ô tên |
| 400 | `INVALID_INPUT` | `details.field` là `genreIds` hoặc `avatarId`: thể loại, ảnh vừa bị bỏ khỏi hệ thống | ER-013-07; Thử lại thì tải lại bộ ảnh và thể loại trước khi gửi |
| 409 | `PROFILE_NAME_TAKEN` | Tên trùng, máy khác vừa tạo | ER-013-02 dưới ô tên |
| 409 | `PROFILE_LIMIT_REACHED` | Đã đủ 4 hồ sơ, máy khác vừa tạo | ER-013-05, mở màn Quản lý hồ sơ |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-013-07 |

## F-014 Sửa, xoá hồ sơ

**Thứ tự gọi**

1. Mở màn Quản lý hồ sơ: API-014-01.
2. Gạt tắt Hồ sơ trẻ em của một hồ sơ đã lưu là hồ sơ trẻ em, tài khoản có mã khoá: hỏi mã rồi gọi API-017-04 lấy `lockToken`.
3. Bấm Lưu: API-014-02. Bấm Xoá hồ sơ và xác nhận: API-014-03.
4. Xoá xong: app xoá bản tải xuống của hồ sơ đó trên máy, rồi gọi API-043-04 cho từng bản.

**Dùng lại**: ảnh đại diện dùng lại API-013-01, thể loại dùng lại API-027-01 như F-013.

**Bản tải trên máy khác**: mỗi lần mở app và có mạng, app gọi API-014-01 rồi xoá mọi bản tải của hồ sơ không còn trong danh sách (FR-014-11).

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `profilesCache` | Đăng xuất | Danh sách của lần trước, hiện khi mất mạng kèm TB-014-07 (FR-014-03), và để đổi hồ sơ khi mất mạng (FR-015-12) |

### API-014-01 `GET /profiles`

Dùng để: lấy các hồ sơ của tài khoản. Ai gọi được: đã đăng nhập, kể cả hồ sơ trẻ em. Gọi khi đăng nhập xong, khi mở app, khi mở màn Quản lý hồ sơ, khi đổi hồ sơ, sau mỗi lần thêm, sửa, xoá.

Không có tham số.

Trả về `200`:

```json
{
  "items": [
    {
      "id": "prf_01",
      "name": "Lan",
      "avatar": { "id": "ava_rocket", "name": "Tên lửa", "imageUrl": "https://api.example/img/ava_rocket.png" },
      "isKids": false,
      "isDefault": true,
      "genreIds": ["gen_drama", "gen_romance", "gen_family"],
      "createdAt": "2026-10-02T09:15:00+07:00"
    },
    {
      "id": "prf_02",
      "name": "Tí",
      "avatar": { "id": "ava_panda", "name": "Gấu trúc", "imageUrl": "https://api.example/img/ava_panda.png" },
      "isKids": true,
      "isDefault": false,
      "genreIds": [],
      "createdAt": "2026-11-20T19:40:00+07:00"
    }
  ],
  "limit": 4
}
```

- `items` đã xếp sẵn: hồ sơ mặc định đứng đầu, còn lại theo thứ tự tạo (FR-014-01). Không phân trang.
- Số hồ sơ bằng `limit` thì ẩn nút Tạo hồ sơ (FR-013-03). Nhãn Đang dùng do app tự ghi theo `activeProfileId` của máy.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi khi mở màn Quản lý hồ sơ | ER-014-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi ngay sau khi đăng nhập | ER-015-01 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi khi đổi hồ sơ, hoặc quá 15 giây | ER-015-02, vẫn ở hồ sơ cũ |
| 500 | `SERVER_ERROR` | Hệ thống lỗi khi mở lại app | Dùng `profilesCache`, vào thẳng hồ sơ dùng gần nhất, không báo lỗi (FR-015-04) |

### API-014-02 `PATCH /profiles/{id}`

Dùng để: sửa hồ sơ. Ai gọi được: đã đăng nhập, đang ở hồ sơ không phải hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Hồ sơ cần sửa |
| X-Lock-Token | header | string | Không | Bắt buộc khi đổi `isKids` từ `true` sang `false` mà tài khoản có mã khoá. Lấy từ API-017-04 |
| name, avatarId, isKids, genreIds | body | như API-013-02 | Không | Chỉ gửi trường có thay đổi. Tắt `isKids` thì gửi kèm `genreIds` |

Thân gửi đi:

```json
{
  "isKids": false,
  "genreIds": ["gen_animation", "gen_comedy", "gen_family"]
}
```

Trả về `200`: hồ sơ sau khi sửa.

```json
{
  "id": "prf_02",
  "name": "Tí",
  "avatar": { "id": "ava_panda", "name": "Gấu trúc", "imageUrl": "https://api.example/img/ava_panda.png" },
  "isKids": false,
  "isDefault": false,
  "genreIds": ["gen_animation", "gen_comedy", "gen_family"],
  "createdAt": "2026-11-20T19:40:00+07:00"
}
```

Bật hay tắt `isKids` không xoá lịch sử, danh sách hay bản tải nào; hệ thống chỉ lọc lúc trả về (FR-014-06, FR-014-07).

Gọi hai lần: kết quả như gọi một lần.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `details.field` là `name`: tên trống hoặc dài quá | ER-013-01 |
| 400 | `INVALID_INPUT` | `details.field` là `isKids`: bật cho hồ sơ mặc định | App đã chặn (FR-014-09); gặp thì ER-014-02 và tải lại danh sách |
| 403 | `PIN_REQUIRED` | Tắt `isKids` mà thiếu `X-Lock-Token`, hoặc token hết hạn | Hỏi mã khoá với TB-017-04, đúng thì gửi lại |
| 404 | `NOT_FOUND` | Hồ sơ vừa bị xoá từ máy khác | ER-014-04 |
| 409 | `PROFILE_NAME_TAKEN` | Tên trùng | ER-013-02 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-014-02 |

### API-014-03 `DELETE /profiles/{id}`

Dùng để: xoá hồ sơ cùng lịch sử xem, Danh sách của tôi, kênh yêu thích, lịch sử tìm, lượt thích của nó. Ai gọi được: đã đăng nhập, đang ở hồ sơ không phải hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Hồ sơ cần xoá |

Trả về `204`, không có thân. App chỉ xoá dữ liệu trên máy sau khi nhận `204` (ER-014-03).

Gọi hai lần: lần sau vẫn trả `204`. Hồ sơ đã bị xoá từ máy khác cũng vậy, app hiện TB-014-06.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 409 | `PROFILE_NOT_DELETABLE` | Là hồ sơ mặc định | App không có nút này (FR-014-09); gặp thì ER-014-03 và tải lại danh sách |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-014-03 |

## F-015 Chọn hồ sơ đang xem

Không có API riêng. Hồ sơ đang dùng là một giá trị trên máy, gửi kèm mọi lời gọi ở `X-Profile-Id`. Dùng lại API-014-01, API-017-01 và API-029-04.

**Thứ tự gọi khi đăng nhập xong**

1. API-014-01 và API-017-01, gọi cùng lúc.
2. Một hồ sơ thì đi tiếp luôn, từ hai hồ sơ thì hiện màn Những ai đang xem? `lockBeforeSelect` đang bật thì luôn hiện màn này và xét theo API-017-01:
   - `enabled` là `false`: tắt `lockBeforeSelect`, không hỏi mã.
   - `enabled` là `true`: chạm hồ sơ có `isKids` là `false` thì hỏi mã, kiểm ngay trên máy (F-017).
   - Chưa lấy được: ER-017-08, chưa vào hồ sơ đó.
3. Chọn xong thì ghi `activeProfileId`, về chỗ cũ (FR-015-08), tải lại trang đang đứng với `X-Profile-Id` mới, làm tiếp việc đang dở, và gọi API-029-04 trong nền.

**Thứ tự gọi khi đổi hồ sơ**

1. Đang ở hồ sơ trẻ em và có mã khoá: hỏi mã, kiểm ngay trên máy (F-017).
2. Dừng phát, ghi vị trí đang xem bằng `X-Profile-Id` cũ (API-044-02).
3. API-014-01, để biết hồ sơ vừa chọn còn không và `isKids` mới nhất. Không còn trong `items` thì ER-015-03; lỗi thì ER-015-02, vẫn ở hồ sơ cũ.
4. Ghi `activeProfileId`, bỏ dữ liệu trong bộ nhớ của hồ sơ cũ, rồi tải trang chủ với `X-Profile-Id` mới. Các phần ở FR-015-10 tải khi mở tới.
5. API-029-04 trong nền. Hệ thống dựa vào `X-Profile-Id` của lời gọi này để không gửi phim mới, tập mới, khuyến mãi tới máy đang ở hồ sơ trẻ em (FR-016-09).

Việc hỏi mã khi rời hồ sơ trẻ em do app giữ, vì phải làm được cả khi mất mạng (FR-017-14).

**Mất mạng** (FR-015-12): hồ sơ có trong `usedProfileIds` thì vào được, bỏ qua bước 3; có mạng lại thì làm bước 3 và 5 một lần. Hồ sơ không có trong đó thì ER-015-05.

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `activeProfileId` | Đăng xuất, hoặc hồ sơ bị xoá | Mở lại app vào thẳng hồ sơ này (FR-015-04). Chưa có thì mở màn Những ai đang xem? (FR-015-03) |
| `usedProfileIds` | Đăng xuất | Hồ sơ nào đổi sang được khi mất mạng |
| `lockBeforeSelect` | Nhập đúng mã khoá; riêng FR-015-14 thì cả khi vào hồ sơ trẻ em, hoặc tài khoản vừa đăng nhập chưa đặt mã khoá. Hết phiên và đăng nhập lại không xoá giá trị này | Chọn hồ sơ phải nhập mã, ẩn nút Tạo hồ sơ, Quản lý hồ sơ và Đăng xuất. Bật trong hai trường hợp:<br>Hồ sơ trẻ em đang dùng bị xoá từ máy khác và có mã khoá (FR-015-13).<br>Hết phiên khi `activeProfileId` là hồ sơ trẻ em, bật ngay lúc app mở màn đăng nhập của FR-002-25 (FR-015-14) |

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ đang dùng bị xoá từ máy khác, gặp ở bất kỳ API nào | ER-015-04, bật `lockBeforeSelect` nếu cần |

**Lỗi app tự phát hiện, không từ API**: ER-015-03, ER-015-05.

## F-016 Hồ sơ trẻ em

Không có API riêng. Dùng lại API của các nhóm khác với `X-Profile-Id` là hồ sơ trẻ em; **hệ thống lọc**, app không tự lọc danh sách. App biết đang ở hồ sơ trẻ em qua `isKids` của API-014-01.

| Phần | Dùng lại | Hệ thống trả gì khi là hồ sơ trẻ em |
|---|---|---|
| Trang chủ, dải, Xem tiếp | API của F-018, F-021, F-022 | Chỉ nội dung cho trẻ em; không có dải sự kiện, `rank` là `null` (FR-016-02) |
| Kênh, lịch phát sóng | API của F-030, F-032 | Chỉ kênh thiếu nhi |
| Phim, bộ lọc, trang phim, danh sách tập | API của F-027, F-038, F-039, F-040 | Chỉ phim cho trẻ em; tập nhãn T13 trở lên không có trong danh sách |
| Video ngắn lẻ, phim ngắn nhiều tập | API của F-059, F-060; `type` là `short`, `shortSeries` ở mọi danh sách khác | Không có trong danh sách nào, dù nhãn P, K. Mở thẳng thì `403 PROFILE_RESTRICTED` (FR-016-01) |
| Tìm kiếm, gợi ý, từ khoá hot | API của F-025 | Chỉ nội dung cho trẻ em; không có trường nào cho biết có kết quả bị ẩn (FR-016-03) |
| Danh sách của tôi | API của F-042 | Bỏ nội dung không hợp, không xoá |
| Mở thẳng một nội dung, bấm phát | API của F-038, F-044, F-056, F-072 | `403 PROFILE_RESTRICTED`, hoặc `state` là `PROFILE_RESTRICTED`. Thân lỗi không có tên, ảnh, mô tả của nội dung (FR-016-10) |
| Quảng cáo | API của F-073 | App không gọi, nên không có banner và quảng cáo video (FR-016-06) |

App tự làm, không cần API: ẩn hai tab Thể thao và Shorts; ẩn các mục ở FR-016-08; lọc trang Tải xuống theo nhãn độ tuổi đã lưu cùng bản tải; chặn đường dẫn tới phần không có trong hồ sơ trẻ em (ER-016-03); dải báo nhắc lịch chỉ hiện khi kênh có trong danh sách kênh của hồ sơ trẻ em, còn lời nhắc sự kiện thì không hiện.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Mở nội dung không dành cho trẻ em; vừa đăng nhập xong mà làm tiếp việc lưu, thích, tải nội dung đó | ER-016-01 |
| 403 | `PROFILE_RESTRICTED` | Mở video ngắn, phim ngắn; vừa đăng nhập xong mà làm tiếp việc mua gói, khôi phục giao dịch | ER-016-03. App biết trước thì hiện luôn, không cần gọi |
| 401 | `TOKEN_EXPIRED`, `DEVICE_REMOVED` | Không làm mới được phiên, hoặc máy bị gỡ | Dừng ở màn đăng nhập theo FR-002-25, không gọi lại như khách (FR-016-11) |
| 200 | không có | `state` của Entitlement là `PLAN_REQUIRED` | ER-016-02 thay cho màn chọn gói (FR-016-07) |
| 200 | không có | Danh sách trả về rỗng ở trang chủ hoặc Phim truyện | TB-016-02 |
| 500 | `SERVER_ERROR` | Không tải được danh sách cho trẻ em | ER-016-04; không gọi lại bằng cách bỏ `X-Profile-Id` (FR-016-05) |

## F-017 Khoá nội dung theo độ tuổi

**Kiểm mã ở đâu**

- **Kiểm trên máy** là chính: app so mã vừa nhập với `offlineVerifier` của API-017-01. Cách này dùng cho cả ba lối hỏi mã, có mạng hay không đều như nhau.
- **Kiểm ở hệ thống** thêm một bước khi việc tiếp theo là thay đổi: vào mục Khoá theo độ tuổi, hoặc tắt công tắc Hồ sơ trẻ em. Đúng trên máy rồi thì gọi API-017-04 để lấy `lockToken`.

**Thứ tự gọi trước khi phát**, do người xem bấm hay app tự sang nội dung khác (FR-017-05 tới FR-017-08). Khách thì bỏ bước 2 và 3, không gọi API nào của F-017

1. Kiểm quyền xem (F-072). Không được xem thì dừng, không hỏi mã.
2. So nhãn độ tuổi của nội dung với `minRating` của bản đã lưu. Thứ tự nhãn: P, K, T13, T16, T18. Nhãn lấy ở `ageRating` của ContentCard hoặc của trang phim; bản tải xuống thì lấy nhãn đã lưu; kênh trực tiếp thì lấy nhãn của kênh, không lấy của chương trình đang phát. Máy chưa có bản nào mà nhãn từ T13 trở lên thì gọi API-017-01 trước; không được thì ER-017-08.
3. Phải hỏi mã, `unlockedThisRun` đang tắt, và không phải sang tập cùng phim có nhãn không cao hơn tập đang xem: gọi API-017-01 với `If-None-Match` để có mã mới nhất, quá 2 giây thì dùng bản đã lưu, rồi mới hiện màn Nhập mã khoá.
4. API-044-01 `POST /playback/sessions`. Gửi `parentalLockPassed` là `true` khi vừa nhập đúng, khi `unlockedThisRun` đang bật, hoặc khi sang tập cùng phim có nhãn không cao hơn tập đang xem.
5. Nhận `403 PIN_REQUIRED`: khoá vừa được bật hoặc đổi mức từ máy khác. Gọi API-017-01, hỏi mã, đúng thì gọi lại API-044-01.

Hình và tiếng chỉ có sau bước 4, nên không lọt ra trước khi nhập mã. App tải sẵn nội dung kế thì cũng không mở phiên phát của nội dung bị khoá.

**Thứ tự gọi khi quên mã** (FR-017-13)

1. API-008-01 `GET /me`, đọc `hasPassword` và `phone`.
2. `hasPassword` là `true`: API-017-05. App không mở API-001-04 trong trường hợp này; gọi thì API đó cũng từ chối bằng `RESET_METHOD_NOT_ALLOWED`.
3. `hasPassword` là `false`: API-001-04 rồi API-001-05, với `purpose` là `PIN_RESET`. `phone` là `null` thì ER-007-03, không gọi gì.
4. API-017-06 với mã mới và `verificationToken` vừa nhận. App đặt lại số lần sai và thời gian chờ, rồi làm tiếp việc vừa bấm. Việc đó là thay đổi thì gọi API-017-04 với mã mới.

Màn đặt mã cũng đọc `hasPassword`: `true` thì hiện TB-017-01, `false` thì hiện TB-017-13.

**Dữ liệu lưu trên máy**, tất cả trong Keychain, trừ dòng ghi khác

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `parentalLock` | Đăng xuất | Bản mới nhất của API-017-01, để hỏi và kiểm mã khi mất mạng (FR-017-14). App mới cài thì xoá bản còn sót trong Keychain |
| `pinFailCount` | Nhập đúng, đặt lại mã, hoặc hết thời gian chờ | Số lần sai liên tiếp, chung cho mọi chỗ hỏi mã trên máy (FR-017-12) |
| `pinWaitRemainingSec` | Về 0 | Số giây còn phải chờ. Đếm bằng đồng hồ chạy liên tục của máy, không dùng giờ hệ thống, và ghi lại mỗi 5 giây; khởi động lại máy thì đếm tiếp từ số đã ghi |
| `unlockedThisRun` | Đóng app, đặt mã, đổi mức hoặc đổi mã trên máy này | Trong bộ nhớ. Đã nhập đúng khi mở nội dung thì không hỏi lại (FR-017-07) |

**Lỗi app tự phát hiện, không từ API**: ER-017-01, ER-017-02, ER-017-03, ER-017-04.

### API-017-01 `GET /me/parental-lock`

Dùng để: biết khoá đang bật không, từ mức nào, và lấy phần để kiểm mã trên máy. Ai gọi được: đã đăng nhập, kể cả hồ sơ trẻ em. Gọi khi đăng nhập xong, khi mở app, trước khi hiện màn Nhập mã khoá, khi mở Cài đặt.

Không có tham số.

Trả về `200`:

```json
{
  "enabled": true,
  "minRating": "T16",
  "offlineVerifier": {
    "algorithm": "PBKDF2-SHA256",
    "iterations": 210000,
    "salt": "q3Jb0mZ1kQ8=",
    "hash": "Zk1vY2tIYXNoRXhhbXBsZQ=="
  },
  "updatedAt": "2026-12-30T20:00:00+07:00"
}
```

- `enabled` là `false` thì `minRating` và `offlineVerifier` là `null`.
- `minRating`: `T13`, `T16`, `T18`. Màn Cài đặt ghi "Từ T16" theo trường này (FR-076-09).
- Hệ thống không bao giờ trả về mã.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, máy đã có `parentalLock` | Dùng bản đã lưu, không báo |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, máy chưa có bản nào | ER-017-08 khi bấm phát nội dung nhãn T13 trở lên hoặc khi rời hồ sơ trẻ em |

### API-017-02 `PUT /me/parental-lock`

Dùng để: đặt mã lần đầu, đổi mức, đổi mã. Ai gọi được: đã đăng nhập, đang ở hồ sơ không phải hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| X-Lock-Token | header | string | Không | Bắt buộc khi khoá đang bật. Lấy từ API-017-04 |
| minRating | body | string | Có | `T13`, `T16` hoặc `T18` |
| code | body | string | Không | 4 chữ số. Bắt buộc khi đặt lần đầu; chỉ đổi mức thì bỏ trường này |

Thân gửi đi:

```json
{
  "minRating": "T16",
  "code": "2580"
}
```

Trả về `200`: cùng dạng với API-017-01, đã có `offlineVerifier` mới.

```json
{
  "enabled": true,
  "minRating": "T16",
  "offlineVerifier": {
    "algorithm": "PBKDF2-SHA256",
    "iterations": 210000,
    "salt": "h2Yx9pLw7Ec=",
    "hash": "TmV3TG9ja0hhc2hFeGFtcGxl"
  },
  "updatedAt": "2026-12-30T20:35:00+07:00"
}
```

Gọi hai lần: kết quả như gọi một lần. Đổi mã xong thì mọi `lockToken` đã cấp cho máy khác hết hiệu lực; token của máy vừa gọi vẫn dùng được, nên không hỏi lại trong lượt đó (FR-017-11).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Mã không đủ 4 số, hoặc sai mức | App đã chặn; gặp thì ER-017-05 |
| 403 | `PIN_REQUIRED` | Khoá đang bật mà thiếu token hoặc token hết hạn; cả khi máy khác vừa đặt mã trước | Gọi lại API-017-01, hỏi mã với TB-017-05 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-017-05, giữ mã và mức cũ |

### API-017-03 `DELETE /me/parental-lock`

Dùng để: tắt khoá. Ai gọi được: đã đăng nhập, đang ở hồ sơ không phải hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| X-Lock-Token | header | string | Có | Lấy từ API-017-04 |

Trả về `204`, không có thân. App đặt `enabled` của bản đã lưu thành `false`.

Gọi hai lần: khoá đã tắt thì vẫn trả `204`, không xét token.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PIN_REQUIRED` | Thiếu token hoặc token hết hạn | Hỏi mã với TB-017-05, đúng thì gửi lại |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-017-05, khoá vẫn bật |

### API-017-04 `POST /me/parental-lock/verify`

Dùng để: đổi mã đúng lấy `lockToken`, trước khi thay đổi khoá hoặc tắt công tắc Hồ sơ trẻ em. Ai gọi được: đã đăng nhập, đang ở hồ sơ không phải hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| code | body | string | Có | Mã vừa nhập, đã đúng khi kiểm trên máy |
| purpose | body | string | Có | `SETTINGS`: đổi mức, đổi mã, tắt khoá. `KIDS_OFF`: tắt công tắc Hồ sơ trẻ em |

Thân gửi đi:

```json
{
  "code": "2580",
  "purpose": "SETTINGS"
}
```

Trả về `200`:

```json
{
  "lockToken": "lck_8f2a61",
  "purpose": "SETTINGS",
  "expiresInSec": 1800
}
```

Token chỉ dùng cho đúng `purpose`, trên đúng máy này, giữ trong bộ nhớ, bỏ đi khi rời màn. Mỗi lần dùng thì tính lại 30 phút (FR-017-11).

Gọi hai lần: mỗi lần trả một token mới, không đổi gì khác.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PIN_INCORRECT` | Máy khác vừa đổi mã | Tính một lần sai, ER-017-01, gọi lại API-017-01 |
| 409 | `LOCK_DISABLED` | Máy khác vừa tắt khoá | Gọi lại API-017-01, làm tiếp mà không cần token (FR-017-11) |
| 429 | `TOO_MANY_REQUESTS` | Hệ thống thấy máy này thử sai quá nhiều | ER-017-02, đếm ngược tới `retryAt` |
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-017-05 |

### API-017-05 `POST /me/parental-lock/reset-verification`

Dùng để: xác thực bằng mật khẩu tài khoản khi quên mã khoá. Ai gọi được: đã đăng nhập, tài khoản có mật khẩu, kể cả đang ở hồ sơ trẻ em. Gửi kèm `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| password | body | string | Có | Mật khẩu tài khoản. App không lưu, không ghi vào nhật ký (NFR-20) |

Thân gửi đi:

```json
{ "password": "<mật khẩu>" }
```

Trả về `200`:

```json
{ "verificationToken": "vt_8b02", "expiresInSec": 600 }
```

Gọi hai lần: cùng `Idempotency-Key` thì trả lại cùng mã; sai thì chỉ tính một lần sai. Số lần sai tính chung với đăng nhập và đổi mật khẩu (FR-002-11).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `WRONG_PASSWORD` | Sai mật khẩu | ER-017-06 |
| 403 | `RESET_METHOD_NOT_ALLOWED` | Tài khoản không có mật khẩu | Gọi lại API-008-01, chuyển sang OTP |
| 429 | `PASSWORD_ATTEMPTS_EXCEEDED` | Sai quá số lần; có `retryAt` | ER-017-07, đếm ngược tới `retryAt` |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-002-09; mất mạng thì ER-002-08 |

### API-017-06 `POST /me/parental-lock/reset`

Dùng để: đặt mã mới sau khi xác thực. Ai gọi được: đã đăng nhập, kể cả đang ở hồ sơ trẻ em. Gửi kèm `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| verificationToken | body | string | Có | Từ API-017-05, hoặc từ API-001-05 với `purpose` là `PIN_RESET` khi tài khoản chưa có mật khẩu |
| code | body | string | Có | Mã mới, 4 chữ số |

Thân gửi đi:

```json
{
  "verificationToken": "vt_8b02",
  "code": "1379"
}
```

Trả về `200`: cùng dạng với API-017-01. `minRating` giữ nguyên như trước khi đặt lại.

```json
{
  "enabled": true,
  "minRating": "T16",
  "offlineVerifier": {
    "algorithm": "PBKDF2-SHA256",
    "iterations": 210000,
    "salt": "Vb7Kc2nQ0Us=",
    "hash": "UmVzZXRMb2NrSGFzaEV4YW1wbGU="
  },
  "updatedAt": "2026-12-30T20:41:00+07:00"
}
```

Ngay sau đó hệ thống làm hai việc (FR-017-13):

- Gửi thông báo iOS TB-017-12 tới mọi máy khác của tài khoản đã gọi API-029-04, không gửi tới máy vừa đặt lại. Không xét công tắc ở F-076 và không xét máy đó đang ở hồ sơ nào.
- Thêm một mục `type` là `PIN_RESET` vào danh sách ở API-029-01. Bấm vào thì mở nơi nào là theo F-029.

Gọi hai lần: cùng `Idempotency-Key` thì trả kết quả cũ, chỉ gửi một thông báo.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | Mã không đủ 4 số | App đã chặn; gặp thì ER-017-05 |
| 410 | `VERIFICATION_EXPIRED` | Quá thời hạn xác thực | Có mật khẩu thì hỏi lại mật khẩu; dùng OTP thì ER-001-09 |
| 403 | `RESET_METHOD_NOT_ALLOWED` | Token lấy bằng OTP mà tài khoản có mật khẩu | Gọi lại API-008-01, hỏi mật khẩu. Hệ thống phải chặn ở đây, để không ai đặt lại mã bằng OTP |
| 409 | `LOCK_DISABLED` | Máy khác vừa tắt khoá | Gọi lại API-017-01, làm tiếp việc vừa bấm mà không hỏi mã |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc quá 15 giây | ER-017-05, mã cũ vẫn dùng được |
