# API nhóm K: Cài đặt và hỗ trợ

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/K-cai-dat-ho-tro.md). Phần lớn cài đặt nằm trên máy, nên đổi được khi mất mạng. Mọi API ở đây khách gọi được, trừ API-076-02.

## F-076 Cài đặt ứng dụng

**Thứ tự gọi**

1. Mở màn: mọi giá trị đọc từ máy. Gọi API-076-03 để biết có bản app mới không, và API-017-01 để ghi mức khoá (FR-076-09).
2. Đổi một mục: ghi vào máy trước, có hiệu lực ngay. Chỉ hai công tắc Phim mới, tập mới và Khuyến mãi gọi thêm API-076-01.
3. Xoá lịch sử xem: API-076-02, sau khi người dùng xác nhận.

**Dùng lại**

- Dùng lại API-017-01 của F-017: `enabled`, `minRating`. Mất mạng thì dùng bản đã lưu trên máy.
- Dùng lại API-043-04 của F-043: xoá tất cả bản tải thì app xoá file của mọi hồ sơ trước, rồi báo từng bản khi có mạng.
- Dùng lại API-029-04 `POST /me/push-token`: gọi lại mỗi khi quyền thông báo của iOS đổi, kể cả khi vừa bấm Cho phép (FR-076-08).

**Cài đặt lưu trên máy** (FR-076-13). Tất cả giữ tới khi xoá app, không đổi khi đổi hồ sơ, đăng xuất, đổi tài khoản, cập nhật app.

| Tên | Giá trị | Mặc định | Dùng cho |
|---|---|---|---|
| `cellularMaxQuality` | `AUTO`, `480`, `720`, `1080` | `AUTO` | Mức trần khi không có Wi-Fi, F-098. App hiện `1080` là Full HD |
| `autoplayNext` | `true`, `false` | `true` | F-033, F-055, F-058, F-060, F-099. App tự quyết, không có API nào trả giá trị này. Luồng Shorts và kênh trực tiếp không đọc (FR-076-02) |
| `autoPip` | `true`, `false` | `true` | Mục Tự thu nhỏ: F-102 khi rời app, F-031 khi rời tab Truyền hình |
| `downloadWifiOnly` | `true`, `false` | `true` | F-043 |
| `downloadQuality` | `480`, `720`, `1080` | `720` | Mức chọn sẵn ở bảng Tải xuống, F-043 |
| `notifyReminder` | `true`, `false` | `true` | Lời nhắc đặt trên máy, F-037. Không gửi lên hệ thống. Đổi được cả khi quyền thông báo của iOS đang tắt (FR-076-08) |
| `notifyNewContent` | `true`, `false` | `true` | Gửi lên bằng API-076-01 |
| `notifyPromotion` | `true`, `false` | `false` | Gửi lên bằng API-076-01 |
| `settingsSynced` | `true`, `false` | `false` | `false` thì còn phải gọi API-076-01 |

**App tính trên máy, không cần API**: dung lượng bản tải của mọi hồ sơ, chỗ trống của máy (FR-076-06); dung lượng bộ nhớ đệm (FR-076-11); quyền thông báo của iOS (FR-076-08); số phiên bản app.

**Lỗi app tự phát hiện, không từ API**: ER-076-02.

### API-076-01 `PUT /me/settings`

Dùng để: cho hệ thống biết máy này nhận loại thông báo iOS nào, để hệ thống không gửi loại đã tắt. Ai gọi được: khách, đã đăng nhập. Gọi ở lần mở app đầu tiên sau khi cài, và mỗi lần đổi một trong hai công tắc.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| X-Device-Id | header | string | Có | Cài đặt lưu theo máy, không theo tài khoản hay hồ sơ |
| notifications.newContent | body | boolean | Có | Phim mới, tập mới: `NEW_TITLE`, `NEW_EPISODE` |
| notifications.promotion | body | boolean | Có | Khuyến mãi: `PROMOTION` |

Thân gửi đi:

```json
{
  "notifications": {
    "newContent": true,
    "promotion": false
  }
}
```

Trả về `200`:

```json
{
  "notifications": {
    "newContent": true,
    "promotion": false
  },
  "updatedAt": "2026-12-30T20:30:00+07:00"
}
```

- Tắt chỉ chặn thông báo iOS tới máy này. Mục trong API-029-01 vẫn có và số ở chuông vẫn tăng (FR-076-07, FR-029-10).
- Các `type` khác của API-029-01 luôn được gửi, API này không có trường cho chúng.
- `X-Device-Id` nằm trong Keychain nên còn sau khi xoá app. Vì vậy app mới cài phải gửi giá trị mặc định lên ngay ở lần mở đầu, để thay giá trị cũ của máy này (FR-076-13).

Gọi hai lần: kết quả như gọi một lần. App luôn gửi đủ hai giá trị đang có trên máy, nên gửi muộn hay gửi lại đều đúng.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Không báo người dùng, công tắc giữ giá trị vừa chọn. Đặt `settingsSynced` là `false` và gửi lại khi có mạng hoặc ở lần mở app kế tiếp. Tới lúc gửi xong, máy vẫn có thể nhận loại vừa tắt |

### API-076-02 `DELETE /profiles/{id}/watch-history`

Dùng để: xoá lịch sử xem và mọi vị trí đang xem của một hồ sơ, trên mọi thiết bị. Ai gọi được: đã đăng nhập, đang ở chính hồ sơ đó và không phải hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| id | path | string | Có | Hồ sơ đang dùng, trùng với `X-Profile-Id` |

Trả về `200`:

```json
{
  "profileId": "prf_01",
  "clearedAt": "2026-12-30T20:45:00+07:00"
}
```

- App xoá mọi vị trí đang lưu trên máy của hồ sơ này, kể cả vị trí của bản tải xuống và vị trí chưa kịp gửi, rồi tải lại Xem tiếp.
- Máy khác gửi lên một vị trí có `watchedAt` trước `clearedAt` (API-044-02, API-044-05) thì hệ thống bỏ, để lịch sử vừa xoá không hiện lại (FR-076-10). Máy khác đọc `clearedAt` ở API-044-04 để xoá vị trí cũ đang lưu trên máy đó.
- Nội dung đang phát lúc xoá, trên máy này hay máy khác: lần báo kế tiếp ở API-044-02 được ghi như một lượt xem mới.
- Danh sách của tôi, lượt thích, lịch sử tìm, bản tải xuống không đổi.

Gọi hai lần: lần sau vẫn trả `200`, `clearedAt` là giờ của lần sau.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `PROFILE_RESTRICTED` | Là hồ sơ trẻ em, hoặc `id` khác `X-Profile-Id` | App không có lối gọi (FR-016-08); gặp thì ER-076-01 |
| 404 | `PROFILE_NOT_FOUND` | Hồ sơ vừa bị xoá từ máy khác | ER-015-04 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | ER-076-01; không xoá gì trên máy, không giữ lại để làm sau |

### API-076-03 `GET /app/version`

Dùng để: biết có bản app mới không, và bản đang dùng có bị bắt cập nhật không (NFR-28). Ai gọi được: khách, đã đăng nhập. Gọi khi bắt đầu một phiên dùng app và khi mở màn Cài đặt.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| X-App-Version | header | string | Có | Hệ thống so với bản này để trả `update` |
| X-OS-Version | header | string | Có | Chỉ báo bản mới khi máy cài được bản đó |

Trả về `200`:

```json
{
  "latestVersion": "4.2.0",
  "minVersion": "4.0.0",
  "update": "OPTIONAL",
  "storeUrl": "https://api.example/app-store"
}
```

| update | App làm gì |
|---|---|
| `NONE` | Màn Cài đặt chỉ có số phiên bản |
| `OPTIONAL` | Màn Cài đặt có TB-076-11 và nút Cập nhật, mở `storeUrl` (FR-076-12). Hộp hỏi nhắc nhẹ theo NFR-28 |
| `REQUIRED` | Màn che bắt buộc cập nhật theo NFR-28 |

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, hoặc mất mạng | Chỉ hiện số phiên bản, không báo lỗi, không che app |

## F-077 Hỗ trợ dịch vụ

**Thứ tự gọi**

1. Mở app: API-077-02, để mọi câu báo lỗi có sẵn số tổng đài (FR-077-09).
2. Mở màn Hỗ trợ dịch vụ: hiện bản đã lưu ngay, đồng thời gọi API-077-01 và API-077-02 với `If-None-Match`. Có bản mới thì thay vào.
3. Mở một văn bản: hiện bản đã lưu, đồng thời gọi API-001-01 với văn bản đó.

Tìm câu hỏi (FR-077-05) làm trên máy, trên bản đã lưu, nên không có API tìm.

**Dùng lại**

- Dùng lại API-001-01 `GET /legal/{doc}`: `terms` Điều khoản sử dụng, `privacy` Chính sách bảo mật, `about` Giới thiệu MyTV. Ngày cập nhật lấy từ `updatedAt`. App vẽ `bodyMarkdown` bằng chữ của app, không mở cửa sổ web (FR-077-12).
- Dùng lại API-008-01 `GET /me`: `id` là ID tài khoản ở Thông tin máy. Mất mạng thì lấy từ bản đã lưu. Khách thì không gọi.

| Lỗi của API-001-01 | App làm gì |
|---|---|
| `500 SERVER_ERROR`, máy có bản đã lưu | Hiện bản đã lưu kèm ER-077-02 |
| `404 NOT_FOUND` hoặc `500 SERVER_ERROR`, bản đã lưu không đọc được | ER-077-03 |
| Mất mạng | Hiện bản đã lưu kèm TB-077-05 |

**Dữ liệu lưu trên máy**

| Tên | Giữ tới khi | Dùng cho |
|---|---|---|
| `helpArticles`, `helpContact`, ba văn bản | Có bản mới thay vào | App đóng sẵn một bản kèm ngày của bản đó, nên mở lần đầu khi mất mạng vẫn đọc được (FR-077-13). Dòng "bản lưu ngày" lấy từ `updatedAt` |
| `lastError`: mã lỗi, giờ và ngày | Có lỗi mới hơn, hoặc xoá app | Thông tin máy (FR-077-10). Ghi mỗi khi app hiện một lỗi có mã, ở mọi tính năng |

Phiên bản app, bản iOS, loại máy app tự đọc trên máy.

**Lỗi app tự phát hiện, không từ API**: ER-077-01.

### API-077-01 `GET /help/articles`

Dùng để: lấy câu hỏi thường gặp theo nhóm. Ai gọi được: khách, đã đăng nhập. Có `ETag`, không phân trang.

Không có tham số.

Trả về `200`:

```json
{
  "updatedAt": "2026-12-30T08:00:00+07:00",
  "groups": [
    {
      "id": "hlp_device",
      "name": "Thiết bị",
      "isAboutPlans": false,
      "articles": [
        {
          "id": "hlp_device_1",
          "question": "Gỡ một thiết bị khỏi tài khoản thế nào?",
          "steps": [
            "Vào Tài khoản, chọn Thiết bị đăng nhập.",
            "Chọn thiết bị cần gỡ, bấm Gỡ.",
            "Xác nhận trong hộp hỏi."
          ],
          "action": { "label": "Mở Thiết bị đăng nhập", "target": "DEVICES", "requiresLogin": true }
        }
      ]
    },
    {
      "id": "hlp_plan",
      "name": "Gói và thanh toán",
      "isAboutPlans": true,
      "articles": [
        {
          "id": "hlp_plan_1",
          "question": "Vì sao đã có gói mà vẫn thấy quảng cáo?",
          "steps": ["Mở Quản lý gói để xem gói đang dùng có quảng cáo hay không."],
          "action": null
        }
      ]
    }
  ]
}
```

| target | Mở màn |
|---|---|
| `DEVICES` | Thiết bị đăng nhập, F-010 |
| `CHANGE_PASSWORD` | Đổi mật khẩu, F-007 |
| `ACCOUNT` | Thông tin tài khoản, F-008 |
| `SUBSCRIPTION` | Quản lý gói, F-068 |
| `PLANS` | Xem các gói, F-066 |
| `DOWNLOADS` | Tải xuống, F-043 |
| `PROFILES` | Quản lý hồ sơ, F-014 |
| `SETTINGS` | Cài đặt, F-076 |

- `action` là `null`, hoặc `target` mà bản app này không biết, thì câu trả lời không có nút.
- `requiresLogin` là `true` và đang là khách thì đăng nhập trước, xong mở đúng màn (FR-077-06).
- `isAboutPlans` là `true` thì mở câu hỏi trong nhóm được tính vào sự kiện Tìm hỗ trợ về gói (NFR-25).
- App đánh số các bước theo thứ tự trong `steps`. Chữ trong đó là chữ thường, không có HTML.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-077-02, hiện bản đã lưu |

Mất mạng thì hiện TB-077-05 và bản đã lưu, không gọi API.

### API-077-02 `GET /help/contact`

Dùng để: lấy số và giờ phục vụ của tổng đài. Ai gọi được: khách, đã đăng nhập.

Không có tham số.

Trả về `200`:

```json
{
  "phone": "00000000",
  "timeZone": "Asia/Ho_Chi_Minh",
  "hours": [
    { "weekdays": [1, 2, 3, 4, 5, 6, 7], "open": "07:00", "close": "22:00" }
  ],
  "updatedAt": "2026-12-01T08:00:00+07:00"
}
```

- Số trong ví dụ là số mẫu, không phải số tổng đài. `phone` chỉ gồm chữ số; app tự chèn dấu cách khi hiện.
- `weekdays`: 1 là Thứ Hai, 7 là Chủ Nhật. Ngày không có trong `hours` là ngày nghỉ.
- App tự tính đang trong hay ngoài giờ theo `timeZone`, nên vẫn đúng khi mất mạng hoặc khi máy ở nước khác. Ngoài giờ thì TB-077-06 ghi giờ mở lại gần nhất; còn hơn 24 giờ mới mở thì ghi thêm thứ (FR-077-07).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | Dùng số và giờ đã lưu, nút vẫn gọi được. Đang ở màn Hỗ trợ dịch vụ thì ER-077-02 |
