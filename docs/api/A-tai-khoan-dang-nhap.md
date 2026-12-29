# API nhóm A: Tài khoản và đăng nhập

Cách gọi, header, lỗi chung và mẫu dữ liệu theo [quy ước chung](00-quy-uoc-chung.md). Hành vi của app theo [đặc tả](../srs/A-tai-khoan-dang-nhap.md). Số điện thoại trong ví dụ có chữ x thay cho chữ số.

## Dùng chung trong nhóm

**Tính năng nào gọi API nào**

| Tính năng | API riêng | Dùng lại trong nhóm |
|---|---|---|
| F-001 Đăng ký | API-001-01 tới API-001-06 | API-002-01, API-002-05 |
| F-002 Đăng nhập | API-002-01 tới API-002-05 | API-001-01 |
| F-003 Google, Apple | API-003-01, API-003-02 | API-001-02, API-001-04, API-001-05 |
| F-004 4G/5G | API-004-01, API-004-02 | API-001-02 |
| F-005 Đăng nhập điện thoại bằng QR | API-005-01, API-005-02 | Không có |
| F-006 Đăng nhập TV bằng QR | API-006-01 tới API-006-03 | API-005-01 |
| F-007 Mật khẩu | API-007-01 tới API-007-03 | API-001-03 tới API-001-05 |
| F-008 Thông tin tài khoản | API-008-01, API-008-02 | Không có |
| F-009 Đăng xuất, chuyển | API-009-01 | API của cách đăng nhập được chọn |
| F-010 Thiết bị | API-010-01 tới API-010-03 | API-002-03, API-006-01 |
| F-011 Khách | Không có | Không có |
| F-012 Xoá tài khoản | API-012-01 tới API-012-04 | API-001-04, API-001-05, API-002-03, API-007-03 |

**Luật chung**

- Số điện thoại gửi đi và nhận về luôn ở dạng `+84…`. App tự đổi từ `0…`, `84…` và bỏ dấu cách, dấu chấm trước khi gửi (FR-002-03).
- Mọi `POST`, `PUT`, `PATCH` trong nhóm gửi kèm `Idempotency-Key`. Một lần bấm nút là một khoá; app tự thử lại (NFR-09) hay người dùng bấm Thử lại sau lỗi thì dùng lại khoá cũ. Hệ thống nhận khoá cũ mà đã xử lý xong thì trả lại đúng kết quả cũ: không tính thêm lần nhập sai, không gửi thêm tin nhắn.
- Đồng hồ đếm ngược tính bằng `retryAt` trừ giờ trong header `Date` của chính câu trả lời, không dùng giờ của máy (NFR-26).
- Khi chuyển tài khoản (F-009), các lời gọi `/auth/*` không kèm `Authorization` của tài khoản cũ.
- Sự kiện Đăng nhập của NFR-25 lấy lý do thất bại từ `code`, không ghi nội dung người dùng gõ.
- Mất mạng thì app báo ER-002-08, `SERVER_ERROR` thì báo ER-002-09, trừ API ghi khác.

**LoginResult**: kết quả của mọi cách đăng nhập và đăng ký.

```json
{
  "status": "SIGNED_IN",
  "outcome": "EXISTING",
  "session": {
    "accessToken": "at_8c1f",
    "accessTokenExpiresInSec": 3600,
    "refreshToken": "rt_5d20",
    "refreshTokenExpiresInSec": 7776000,
    "logoutToken": "lo_77ab"
  },
  "account": {
    "id": "acc_20418",
    "username": "mytv_20418",
    "phone": "+84xxxxxx456",
    "displayName": "Lan",
    "email": null,
    "hasPassword": true,
    "linkedProviders": ["GOOGLE"]
  }
}
```

- `outcome` chọn câu báo: `EXISTING` vào tài khoản đã có, `CREATED` vừa tạo tài khoản, `LINKED` vừa liên kết Google hoặc Apple vào tài khoản đã có.
- `account` là cùng mẫu với API-008-01.
- `logoutToken` chỉ dùng được để đăng xuất máy này, cho trường hợp đăng xuất khi mất mạng (API-009-01).
- Nhận xong thì app gọi API-014-01 `GET /profiles`: có từ hai hồ sơ, hoặc vào lại theo FR-015-14, thì mở màn chọn hồ sơ (F-015), rồi làm tiếp việc đang dở (FR-002-19).

**Phiếu đăng nhập, `loginTicket`**: mã tạm khi người dùng đã chứng minh đúng tài khoản nhưng chưa vào được. Dùng cho hai việc: gửi ở `Authorization: Bearer <loginTicket>` để gọi các API thiết bị của F-010, và gửi trong thân của API-002-03 để vào tiếp mà không nhập lại gì.

**Lỗi chung khi đăng nhập**: mọi API trả về LoginResult đều có thể trả các lỗi này.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `ACCOUNT_LOCKED` | Tài khoản bị khoá | ER-002-07 |
| 409 | `DEVICE_LIMIT_REACHED` | Đúng tài khoản nhưng đã đủ thiết bị. `details` có `loginTicket`, `ticketExpiresInSec`, `removeCount` | ER-002-06, mở danh sách thiết bị (F-010), gỡ đủ thì gọi API-002-03 |
| 409 | `ACCOUNT_PENDING_DELETION` | Tài khoản đang chờ xoá hẳn. `details` có `loginTicket`, `ticketExpiresInSec`, `deletionDate` | TB-012-07; chọn Giữ tài khoản thì gọi API-002-03 |
| 403 | `CAPTCHA_REQUIRED` | Hệ thống yêu cầu captcha | Gọi API-002-05, hiện captcha trong màn đang dùng (FR-002-15), rồi gửi lại lời gọi vừa rồi kèm `captcha` và một khoá mới |
| 400 | `CAPTCHA_INVALID` | Sai captcha hoặc captcha đã hết hạn | ER-002-04, app tự gọi API-002-05 lấy mã mới |

```json
{
  "error": {
    "code": "DEVICE_LIMIT_REACHED",
    "message": "Device limit reached",
    "details": { "loginTicket": "lt_4b90", "ticketExpiresInSec": 600, "removeCount": 1 },
    "traceId": "c21e07"
  }
}
```

## F-001 Đăng ký bằng số điện thoại

**Thứ tự gọi**

1. API-002-01 trả `kind` là `PHONE`, `exists` là `false`: lấy các mục cần đồng ý bằng API-001-02, đọc từng văn bản bằng API-001-01.
2. Bấm Đồng ý: API-001-04 gửi OTP. Gõ đủ 6 số: API-001-05.
3. Mở màn Đặt mật khẩu: API-001-03 lấy quy tắc. Bấm Hoàn tất: API-001-06.

**Dữ liệu lưu trên máy**, chỉ trong bộ nhớ, mất khi tắt app: `otpId`, `resendAt`, `expiresAt` của mã đang chờ. Nhờ đó rời màn Nhập OTP rồi quay lại thì đồng hồ chạy tiếp (FR-001-07), hoặc app báo hết hạn mà không tự xin mã (FR-001-19). Không lưu OTP và mật khẩu.

### API-001-01 `GET /legal/{doc}`

Dùng để: đọc trọn một văn bản trong app. Ai gọi được: khách, đã đăng nhập. F-002, F-066, F-067, F-077 dùng lại.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| doc | path | string | Có | `terms` Điều khoản sử dụng, `privacy` Chính sách bảo mật, `service-contract` hợp đồng cung cấp dịch vụ, `customer-data` chính sách bảo vệ thông tin khách hàng |

Trả về `200`:

```json
{
  "doc": "service-contract",
  "title": "Hợp đồng cung cấp dịch vụ",
  "version": "2026-11",
  "updatedAt": "2026-11-01T00:00:00+07:00",
  "bodyMarkdown": "## Điều 1. Dịch vụ\n\nNội dung điều 1.\n\n## Điều 2. Quyền của khách hàng\n\nNội dung điều 2."
}
```

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Không có văn bản này | ER-001-08 ở màn Thoả thuận; nơi khác theo NFR-09 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Như trên, có Tải lại |

### API-001-02 `GET /auth/register/consents`

Dùng để: biết màn Thoả thuận có những văn bản nào và những mục nào phải tích (FR-001-01, FR-001-02). Ai gọi được: khách. Không có tham số.

Trả về `200`:

```json
{
  "documents": [
    { "doc": "service-contract", "title": "Hợp đồng cung cấp dịch vụ", "version": "2026-11" },
    { "doc": "customer-data", "title": "Chính sách bảo vệ thông tin khách hàng", "version": "2026-09" }
  ],
  "items": [
    { "id": "cst_contract", "version": "2026-11", "text": "Tôi đồng ý với hợp đồng cung cấp dịch vụ.", "required": true },
    { "id": "cst_data", "version": "2026-09", "text": "Tôi đồng ý với chính sách bảo vệ thông tin khách hàng.", "required": true },
    { "id": "cst_promo", "version": "2026-09", "text": "Tôi muốn nhận tin khuyến mãi qua tin nhắn.", "required": false }
  ]
}
```

Nút Đồng ý bật khi mọi mục có `required` là `true` đã được tích. Không mục nào tích sẵn.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-001-08, nút Đồng ý tắt |

### API-001-03 `GET /auth/password-policy`

Dùng để: hiện quy tắc mật khẩu trước khi gõ và đánh dấu từng điều khi đạt (FR-001-10). Ai gọi được: khách, đã đăng nhập. Không có tham số.

Trả về `200`:

```json
{
  "rules": [
    { "id": "length", "text": "Từ 8 tới 32 ký tự", "pattern": "^.{8,32}$" },
    { "id": "letter", "text": "Có ít nhất một chữ cái", "pattern": "[A-Za-z]" },
    { "id": "digit", "text": "Có ít nhất một chữ số", "pattern": "[0-9]" }
  ],
  "applePasswordRules": "minlength: 8; maxlength: 32; required: lower; required: digit;"
}
```

`applePasswordRules` đưa cho iOS để mật khẩu mạnh do iOS gợi ý luôn đạt quy tắc (FR-001-12). Con số trong ví dụ chỉ để minh hoạ.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-002-09 hoặc ER-002-08 ngay trong màn, có Thử lại; nút Hoàn tất tắt cho tới khi có quy tắc |

### API-001-04 `POST /auth/otp`

Dùng để: gửi OTP qua tin nhắn. Ai gọi được: tuỳ `purpose`, xem bảng dưới. F-003, F-007, F-012, F-017 dùng lại.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| purpose | body | string | Có | Xem bảng dưới |
| identifier | body | string | Không | Số điện thoại hoặc tên tài khoản. Bắt buộc với khách |
| resend | body | boolean | Có | `true` khi người dùng bấm Gửi lại hoặc Xin mã mới; còn lại là `false` |
| captcha | body | object | Không | `id`, `text`, khi hệ thống yêu cầu captcha |

| purpose | Tính năng | Ai gọi được | Gửi tới số nào |
|---|---|---|---|
| `REGISTER` | F-001 | Khách | `identifier` |
| `LINK_SOCIAL` | F-003 | Khách | `identifier` |
| `RESET_PASSWORD` | F-007, quên mật khẩu | Khách, đã đăng nhập | Số của tài khoản |
| `SET_PASSWORD` | F-007, đặt mật khẩu lần đầu | Đã đăng nhập | Số của tài khoản |
| `DELETE_ACCOUNT` | F-012 | Đã đăng nhập | Số của tài khoản |
| `PIN_RESET` | F-017, tài khoản chưa có mật khẩu | Đã đăng nhập | Số của tài khoản |

Thân gửi đi:

```json
{ "purpose": "REGISTER", "identifier": "+84xxxxxx456", "resend": false }
```

Trả về `200`:

```json
{
  "otpId": "otp_91f3",
  "phoneLast3": "456",
  "codeLength": 6,
  "isNewCode": true,
  "resendAt": "2026-12-30T20:31:00+07:00",
  "expiresAt": "2026-12-30T20:35:00+07:00"
}
```

- `resendAt` cho đồng hồ của TB-001-03; tới giờ thì hiện TB-001-04 và bật nút Gửi lại. Số lấy từ tài khoản thì app chỉ có `phoneLast3`, hiện theo TB-001-02.
- `resend` là `false` mà mã trước còn hạn thì hệ thống không gửi tin mới, trả lại mã đang chờ với `isNewCode` là `false` (FR-001-07).
- `resend` là `true` thì mã cũ hết dùng được ngay (FR-001-17). App báo TB-001-05.

Gọi hai lần: cùng `Idempotency-Key` thì chỉ có một tin nhắn và một lượt xin mã. App không tự thử lại lời gọi này (NFR-09).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 429 | `OTP_LIMIT_REACHED` | Hết lượt xin mã, có `retryAt` | ER-001-04, ghi giờ từ `retryAt` |
| 429 | `OTP_RESEND_TOO_SOON` | Gửi lại khi chưa tới `resendAt`, có `retryAt` | Giữ nút Gửi lại tắt, chỉnh đồng hồ theo `retryAt` (FR-001-06) |
| 502 | `OTP_SEND_FAILED` | Tin nhắn không gửi được | ER-001-05, không mất lượt (FR-001-18) |
| 400 | `PHONE_INVALID` | Số sai dạng | ER-003-03 |
| 409 | `PHONE_ALREADY_REGISTERED` | `REGISTER` với số vừa có tài khoản | ER-001-10 |
| 409 | `ACCOUNT_HAS_NO_PHONE` | Tài khoản không có số điện thoại | F-007: ER-007-03. F-012: xác thực bằng mật khẩu, API-007-03 |
| 403 | `ACCOUNT_LOCKED` | Tài khoản bị khoá | ER-002-07 |
| 403 | `RESET_METHOD_NOT_ALLOWED` | `PIN_RESET` mà tài khoản đã có mật khẩu | Không có tin nhắn nào được gửi. Gọi lại API-008-01 rồi hỏi mật khẩu, như API-017-05 |

`CAPTCHA_REQUIRED` và `CAPTCHA_INVALID` xử lý như lỗi chung khi đăng nhập.

### API-001-05 `POST /auth/otp/{otpId}/verify`

Dùng để: kiểm mã người dùng vừa gõ. Ai gọi được: khách, đã đăng nhập. App gọi ngay khi đủ 6 số (FR-001-05).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| otpId | path | string | Có | Lấy từ lần gọi API-001-04 mới nhất |
| code | body | string | Có | 6 chữ số |

Thân gửi đi:

```json
{ "code": "482913" }
```

Trả về `200`:

```json
{ "verificationToken": "vt_3e7d", "expiresInSec": 600 }
```

`verificationToken` chỉ dùng được cho đúng `purpose` và đúng số đã nhận mã, trong `expiresInSec` giây kể từ lúc nhập đúng (FR-001-21).

Gọi hai lần: mã đúng gửi lại khi còn hạn thì trả cùng `verificationToken`. Mã sai gửi lại với cùng `Idempotency-Key` chỉ tính một lần sai.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `OTP_INVALID` | Sai mã, hoặc là mã của tin nhắn cũ | ER-001-01, xoá các số đã gõ |
| 410 | `OTP_EXPIRED` | Mã đã hết hạn | ER-001-02 |
| 410 | `OTP_ATTEMPTS_EXCEEDED` | Sai quá số lần; từ đó mã đúng cũng trả lỗi này | ER-001-03, phải xin mã mới (FR-001-09) |

### API-001-06 `POST /auth/register`

Dùng để: tạo tài khoản và đăng nhập luôn (FR-001-14). Ai gọi được: khách.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| phone | body | string | Có | Số đã nhận OTP |
| verificationToken | body | string | Có | Lấy từ API-001-05 |
| password | body | string | Có | Đạt quy tắc ở API-001-03 |
| referralCode | body | string | Không | Mã giới thiệu; để trống thì không gửi |
| consents | body | array | Có | `id` và `version` của các mục đã tích, lấy từ API-001-02 |

Thân gửi đi:

```json
{
  "phone": "+84xxxxxx456",
  "verificationToken": "vt_3e7d",
  "password": "<mật khẩu>",
  "referralCode": "BANBE",
  "consents": [
    { "id": "cst_contract", "version": "2026-11" },
    { "id": "cst_data", "version": "2026-09" }
  ]
}
```

Trả về `201`: LoginResult, `outcome` là `CREATED`. App báo TB-001-07.

Gọi hai lần: cùng `Idempotency-Key` thì trả lại cùng tài khoản, không tạo tài khoản thứ hai.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `REFERRAL_INVALID` | Mã giới thiệu sai | ER-001-07; tài khoản chưa được tạo |
| 400 | `PASSWORD_POLICY` | Mật khẩu chưa đạt; `details.rules` ghi điều nào | Bỏ dấu đạt ở điều đó, nút Hoàn tất tắt (FR-001-10) |
| 410 | `VERIFICATION_EXPIRED` | Quá thời hạn xác thực | ER-001-09, xin mã mới rồi về lại màn này, nội dung còn nguyên |
| 409 | `PHONE_ALREADY_REGISTERED` | Số vừa có tài khoản từ thiết bị khác | ER-001-10, mở màn Nhập mật khẩu (FR-001-22) |

ER-001-06 (hai mật khẩu khác nhau) do app tự kiểm, không gọi API.

## F-002 Đăng nhập bằng tài khoản MyTV

**Thứ tự gọi**

1. Bấm Tiếp tục: API-002-01. Bấm Đăng nhập: API-002-02.
2. Đủ thiết bị thì mở F-010, gỡ xong gọi API-002-03.
3. Nhận LoginResult thì gọi API-014-01 `GET /profiles`, chọn hồ sơ (F-015), rồi làm tiếp việc đang dở.

**Dữ liệu lưu trên máy**

| Tên | Ở đâu, giữ tới khi | Dùng cho |
|---|---|---|
| `session` | Keychain, chỉ trên máy này; tới khi đăng xuất hoặc phiên hết hạn | FR-002-21, FR-002-23 |
| `installMarker` | Bộ nhớ thường của app; tới khi xoá app | iOS giữ lại Keychain sau khi xoá app. Mở app mà không thấy dấu này thì app xoá `session` cũ, nên cài lại phải đăng nhập lại (FR-002-21) |
| `termsAccepted` | Bộ nhớ thường của app; tới khi xoá app | Giữ ô đồng ý đã tích (FR-002-05) |
| `lastIdentifier` | Keychain; ghi khi phiên hết hạn hoặc thiết bị bị gỡ, xoá khi đăng nhập xong hoặc đăng xuất | Điền sẵn tài khoản (FR-002-22, FR-002-25) |
| `kidsSignInRequired` | Keychain; ghi trước khi xoá `session`, khi phiên kết thúc mà hồ sơ đang dùng là hồ sơ trẻ em; giá trị là lý do, `SESSION_EXPIRED` hoặc `DEVICE_REMOVED`. Xoá khi đăng nhập xong, hoặc khi không thấy `installMarker` | Mở app mà còn dấu này thì vào thẳng màn Nhập tài khoản không có Đóng, câu báo theo lý do đã ghi (FR-002-26) |
| `pendingAction` | Chỉ trong bộ nhớ; tới khi làm xong hoặc đóng màn đăng nhập | Làm tiếp việc vừa bấm (FR-002-19), xem bảng ở F-011 |

Dùng lại API-001-01 để đọc Điều khoản sử dụng (`terms`) và Chính sách bảo mật (`privacy`). Tự điền mật khẩu của website (FR-002-13) do iOS làm, không gọi API; website MyTV phải khai báo app này là app của mình.

### API-002-01 `POST /auth/identify`

Dùng để: biết tài khoản vừa gõ đã có hay chưa, để mở Nhập mật khẩu hay Đăng ký. Ai gọi được: khách.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| identifier | body | string | Có | Đã bỏ dấu cách ở đầu và cuối (FR-002-24) |
| captcha | body | object | Không | `id`, `text` |

Thân gửi đi:

```json
{ "identifier": "+84xxxxxx456" }
```

Trả về `200`:

```json
{
  "kind": "PHONE",
  "exists": true,
  "passwordRetryAt": null
}
```

- `kind`: `PHONE` hoặc `USERNAME`. `PHONE` với `exists` là `false` thì sang Đăng ký (FR-002-04).
- `passwordRetryAt` khác `null` khi tài khoản đang bị chặn vì nhập sai nhiều lần: màn Nhập mật khẩu mở ra với nút tắt và đồng hồ chạy tiếp, kể cả sau khi tắt app (FR-002-11).

Gọi hai lần: không đổi gì.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `ACCOUNT_NOT_FOUND` | Không có tên tài khoản này, hoặc số điện thoại sai dạng | ER-002-01 |

`CAPTCHA_REQUIRED` và `CAPTCHA_INVALID` xử lý như lỗi chung khi đăng nhập.

### API-002-02 `POST /auth/login`

Dùng để: đăng nhập bằng mật khẩu. Ai gọi được: khách.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| identifier | body | string | Có | Như API-002-01 |
| password | body | string | Có | Gửi đúng như đã gõ, không bỏ dấu cách |
| captcha | body | object | Không | `id`, `text` |

Thân gửi đi:

```json
{
  "identifier": "+84xxxxxx456",
  "password": "<mật khẩu>",
  "captcha": { "id": "cap_19", "text": "7KXQ2" }
}
```

Trả về `200`: LoginResult, `outcome` là `EXISTING`. App báo TB-002-02.

Gọi hai lần: cùng `Idempotency-Key` thì chỉ có một phiên và một lần tính sai (FR-002-14). Máy này đăng nhập lại cùng tài khoản thì phiên mới thay phiên cũ, không tính thêm thiết bị; hệ thống nhận ra máy bằng `X-Device-Id`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `WRONG_PASSWORD` | Sai mật khẩu, kể cả khi tài khoản chưa đặt mật khẩu | ER-002-02 |
| 429 | `PASSWORD_ATTEMPTS_EXCEEDED` | Sai quá số lần, có `retryAt` | ER-002-03, nút tắt và đếm ngược |
| 404 | `ACCOUNT_NOT_FOUND` | Tài khoản vừa bị xoá sau bước trước | ER-002-01, về màn Nhập tài khoản |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, quá 15 giây | ER-002-09, không bao giờ báo sai mật khẩu (FR-002-17) |

### API-002-03 `POST /auth/login/resume`

Dùng để: vào tiếp sau khi gỡ đủ thiết bị (FR-002-12), hoặc sau khi chọn Giữ tài khoản đang chờ xoá (FR-012-11). Ai gọi được: khách có `loginTicket`. Dùng cho mọi cách đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| loginTicket | body | string | Có | Lấy từ `details` của lỗi vừa nhận |
| keepAccount | body | boolean | Không | `true` khi bấm Giữ tài khoản. Bấm Vẫn xoá thì app không gọi API nào |

Thân gửi đi:

```json
{ "loginTicket": "lt_4b90", "keepAccount": true }
```

Trả về `200`: LoginResult, `outcome` như khi đăng nhập không gặp lỗi. Với `keepAccount`, yêu cầu xoá bị huỷ; hồ sơ, danh sách và gói còn hạn trở lại như cũ.

Gọi hai lần: phiếu đã dùng xong thì trả lại cùng phiên, trong thời hạn của phiếu.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 409 | `DEVICE_LIMIT_REACHED` | Vẫn chưa đủ chỗ, `details` có phiếu mới | Ở lại danh sách thiết bị, ghi số máy còn phải gỡ theo `removeCount` (FR-010-08) |
| 410 | `LOGIN_TICKET_EXPIRED` | Quá thời hạn của phiếu | ER-010-04, về màn Nhập tài khoản |

### API-002-04 `POST /auth/token/refresh`

Dùng để: đổi `accessToken` hết hạn lấy cặp mới, người dùng không thấy gì. Ai gọi được: máy đang giữ `refreshToken`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| refreshToken | body | string | Có | Mỗi mã dùng một lần |

Thân gửi đi:

```json
{ "refreshToken": "rt_5d20" }
```

Trả về `200`:

```json
{
  "accessToken": "at_9d34",
  "accessTokenExpiresInSec": 3600,
  "refreshToken": "rt_6e81",
  "refreshTokenExpiresInSec": 7776000
}
```

Gọi hai lần: mã cũ gửi lại trong 60 giây thì nhận đúng cặp mới đã cấp, phòng khi câu trả lời đầu bị mất. Nhiều lời gọi cùng gặp `TOKEN_EXPIRED` thì app chỉ làm mới một lần, các lời gọi khác chờ.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `SESSION_EXPIRED` | `refreshToken` hết hạn hoặc không hợp lệ, tài khoản đã bị xoá hoặc đang chờ xoá | FR-002-22, TB-002-03. Máy đang ở hồ sơ trẻ em: FR-002-25, TB-002-05 |
| 401 | `DEVICE_REMOVED` | Máy này bị gỡ từ máy khác, gồm cả khi máy kia đổi mật khẩu và chọn Đăng xuất khỏi các thiết bị khác | FR-002-22, TB-002-04. Máy đang ở hồ sơ trẻ em: FR-002-25, TB-002-06 |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Vẫn giữ phiên, không đăng xuất (NFR-10) |

Đang phát thì app biết mình bị gỡ qua lời gọi `heartbeat` của nhóm F: nhận `401 DEVICE_REMOVED`, hoặc nhận `401 TOKEN_EXPIRED` rồi làm mới phiên bị `SESSION_EXPIRED`, thì dừng nội dung mà khách không được xem (FR-002-22); máy đang ở hồ sơ trẻ em thì dừng mọi nội dung (FR-002-25).

App biết máy đang ở hồ sơ trẻ em bằng `isKids` của hồ sơ đang dùng, lấy từ API-014-01 và lưu trên máy, không hỏi lại hệ thống vì lúc này phiên đã hết.

Sau khi thành khách, app đang ở trang gọi API cần đăng nhập thì về Trang chủ (FR-002-27).

### API-002-05 `POST /auth/captcha`

Dùng để: lấy một captcha mới, khi hệ thống yêu cầu hoặc khi bấm đổi mã (FR-002-15). Ai gọi được: khách, đã đăng nhập. Không có tham số, thân rỗng.

Trả về `200`:

```json
{
  "id": "cap_19",
  "imageUrl": "https://api.example/captcha/cap_19.png",
  "audioUrl": "https://api.example/captcha/cap_19.m4a",
  "expiresInSec": 120
}
```

`audioUrl` là bản đọc mã, để người dùng VoiceOver vẫn đăng nhập được (NFR-11). Gọi hai lần: mỗi lần bấm đổi mã là một mã mới, mã cũ hết dùng được.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng, hoặc ảnh không tải được | ER-002-05 |

## F-003 Đăng nhập bằng Google, Apple

**Thứ tự gọi**

1. Cửa sổ của Google hoặc Apple trả `idToken`: API-003-01.
2. `status` là `LINK_REQUIRED`: API-001-04 và API-001-05 với `purpose` là `LINK_SOCIAL`, rồi API-003-02 không kèm `consents`.
3. `status` là `CONSENT_REQUIRED`: số chưa có tài khoản. App lấy các mục bằng API-001-02, mở màn Thoả thuận, bấm Đồng ý thì gọi lại API-003-02 kèm `consents`.

Người dùng đóng cửa sổ của Google hoặc Apple thì app không gọi gì và không báo lỗi (FR-003-09).

### API-003-01 `POST /auth/social`

Dùng để: đăng nhập bằng tài khoản Google hoặc Apple. Ai gọi được: khách.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| provider | body | string | Có | `GOOGLE`, `APPLE` |
| idToken | body | string | Có | Do Google hoặc Apple cấp cho app |
| nonce | body | string | Có | Chuỗi app tạo khi mở cửa sổ, chống dùng lại `idToken` |

Thân gửi đi:

```json
{ "provider": "APPLE", "idToken": "eyJ.example.token", "nonce": "n_5519" }
```

Đã liên kết thì trả về `200`: LoginResult, `outcome` là `EXISTING`. Chưa liên kết thì trả về `200`:

```json
{ "status": "LINK_REQUIRED", "linkToken": "lk_c307", "expiresInSec": 1800 }
```

Google hoặc Apple không cho biết email thì vẫn vào được; app không hỏi email (FR-003-08). Gọi hai lần: cùng `Idempotency-Key` thì trả cùng kết quả.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `SOCIAL_TOKEN_INVALID` | Google hoặc Apple từ chối, `idToken` hết hạn | ER-003-01 |

### API-003-02 `POST /auth/social/link`

Dùng để: gắn tài khoản Google hoặc Apple vào số điện thoại vừa xác thực, tạo tài khoản mới nếu số đó chưa có. Ai gọi được: khách có `linkToken`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| linkToken | body | string | Có | Lấy từ API-003-01 |
| verificationToken | body | string | Có | Lấy từ API-001-05 |
| consents | body | array | Không | Chỉ gửi sau khi bấm Đồng ý ở màn Thoả thuận |

Thân gửi đi:

```json
{
  "linkToken": "lk_c307",
  "verificationToken": "vt_3e7d",
  "consents": [
    { "id": "cst_contract", "version": "2026-11" },
    { "id": "cst_data", "version": "2026-09" }
  ]
}
```

Trả về `200` khi số đã có tài khoản: LoginResult, `outcome` là `LINKED`, báo TB-003-02. Trả về `201` khi tạo tài khoản mới: LoginResult, `outcome` là `CREATED`, `account.hasPassword` là `false`, báo TB-003-03.

Số chưa có tài khoản mà thiếu `consents` thì trả về `200`, chưa tạo gì (FR-003-13):

```json
{ "status": "CONSENT_REQUIRED" }
```

Gọi hai lần: liên kết đã xong thì trả lại LoginResult, không tạo tài khoản thứ hai.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 409 | `PHONE_LINKED_TO_OTHER` | Số đã liên kết với tài khoản khác cùng loại | ER-003-02; liên kết cũ giữ nguyên |
| 410 | `VERIFICATION_EXPIRED` | Quá thời hạn xác thực | ER-001-09. Có mã mới thì gửi lại kèm `consents` đã chọn (FR-003-14) |
| 410 | `LINK_EXPIRED` | `linkToken` hết hạn | ER-003-01, về màn Nhập tài khoản |

ER-003-03 do app kiểm trước khi xin OTP; hệ thống cũng trả `PHONE_INVALID` ở API-001-04.

## F-004 Đăng nhập nhanh bằng 4G/5G

**Thứ tự gọi**

1. App kiểm máy có mạng di động (FR-004-01) và dữ liệu di động đang chạy cho MyTV. Không thì ER-004-01, không gọi API.
2. API-004-01, gửi **qua mạng di động** kể cả khi đang bật Wi-Fi (FR-004-03). Trong lúc chờ hiện TB-004-03.
3. `hasAccount` là `true`: gọi luôn API-004-02. Là `false`: lấy các mục bằng API-001-02, mở màn Thoả thuận, bấm Đồng ý mới gọi API-004-02 kèm `consents`.

### API-004-01 `POST /auth/mobile/recognize`

Dùng để: nhận ra số thuê bao từ kết nối mạng di động. Ai gọi được: khách. Không có tham số, thân rỗng.

Trả về `200`:

```json
{
  "mobileToken": "mb_a810",
  "expiresInSec": 600,
  "phoneLast3": "456",
  "hasAccount": true
}
```

`phoneLast3` cho TB-001-08 ở màn Thoả thuận và cho câu báo khi vào xong; app không nhận được số đầy đủ ở bước này. Máy hai SIM thì hệ thống thấy số của SIM đang chạy dữ liệu (FR-004-05). Gọi hai lần: chỉ cấp mã mới, không tạo gì.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 403 | `NOT_VINAPHONE` | Kết nối không phải của VinaPhone | ER-004-02 |
| 422 | `NUMBER_NOT_RECOGNIZED` | Đúng VinaPhone nhưng không nhận ra số | ER-004-03 |

### API-004-02 `POST /auth/mobile/login`

Dùng để: vào tài khoản của số vừa nhận ra, hoặc tạo tài khoản cho số đó. Ai gọi được: khách có `mobileToken`. Gửi qua mạng nào cũng được.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| mobileToken | body | string | Có | Lấy từ API-004-01 |
| consents | body | array | Không | Bắt buộc khi `hasAccount` là `false` |

Thân gửi đi:

```json
{ "mobileToken": "mb_a810" }
```

Trả về `200` với tài khoản đã có: `outcome` là `EXISTING`, báo TB-004-01. Trả về `201` khi tạo mới: `outcome` là `CREATED`, `account.hasPassword` là `false`, báo TB-004-02. Cả hai là LoginResult.

Gọi hai lần: cùng `mobileToken` thì trả lại cùng tài khoản, không tạo thêm.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 410 | `MOBILE_TOKEN_EXPIRED` | Để màn Thoả thuận quá lâu | Tự gọi lại API-004-01 một lần rồi gửi lại; vẫn không được thì ER-004-03 |

## F-005 Đăng nhập điện thoại bằng mã QR trên TV

Mã QR của MyTV chứa chuỗi `MYTV:1:<code>`. App kiểm mẫu này ngay trên máy: sai mẫu thì ER-005-03, không gửi nội dung mã đi đâu và không mở địa chỉ nằm trong mã (FR-005-05). Lỗi camera (ER-005-01, ER-005-04) cũng do app tự xử lý.

**Thứ tự gọi**: API-005-01 để biết mã dùng làm gì. `PHONE_LOGIN` thì gọi luôn API-005-02. `TV_LOGIN`, `WEB_LOGIN` thì theo F-006.

**Dữ liệu lưu trên máy**: `resumeQrScan`, ghi khi bấm Mở Cài đặt để bật quyền camera, xoá khi màn Quét mã mở lại. Có dấu này và quyền camera đã bật thì mở app là vào lại màn Quét mã (FR-005-10).

### API-005-01 `POST /auth/qr/scan`

Dùng để: biết loại mã và thiết bị đang hiện mã. Ai gọi được: khách, đã đăng nhập. F-006 dùng lại.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| code | body | string | Có | Phần sau `MYTV:1:` |

Thân gửi đi:

```json
{ "code": "q7Hd92LmXz" }
```

Trả về `200`:

```json
{
  "type": "TV_LOGIN",
  "device": { "name": "TV phòng khách", "type": "TV", "browser": null }
}
```

- `type`: `PHONE_LOGIN` mã để đăng nhập điện thoại, `TV_LOGIN` để đăng nhập TV, `WEB_LOGIN` để đăng nhập website.
- `device.name` có thể là `null`, khi đó app ghi theo loại (FR-010-09). `browser` chỉ có với `WEB_LOGIN`.
- Không trả giờ hết hạn, vì app không tự so giờ (FR-005-07).

Gọi hai lần: chỉ xem, không làm mã hết dùng được.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 410 | `QR_EXPIRED` | Mã hết hạn, đã dùng hoặc đã bị từ chối | ER-005-02 |
| 404 | `QR_NOT_FOUND` | Đúng mẫu nhưng hệ thống không cấp mã này | ER-005-03 |

### API-005-02 `POST /auth/qr/login`

Dùng để: vào cùng tài khoản với TV đang hiện mã. Ai gọi được: khách, hoặc người đang chuyển tài khoản (F-009).

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| code | body | string | Có | Mã có `type` là `PHONE_LOGIN` |

Thân gửi đi:

```json
{ "code": "q7Hd92LmXz" }
```

Trả về `200`: LoginResult, `outcome` là `EXISTING`. App báo TB-002-02.

Gọi hai lần: cùng mã, cùng `X-Device-Id` thì trả lại cùng phiên, nên bấm Thử lại sau khi mất mạng không phải quét lại (FR-005-08). Máy khác gửi lại mã đó thì nhận `QR_EXPIRED`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 410 | `QR_EXPIRED` | Mã hết hạn trong lúc gửi, hoặc máy khác đã dùng | ER-005-02, camera vẫn mở |

## F-006 Đăng nhập Smart TV bằng app điện thoại

**Thứ tự gọi**

1. API-005-01. `PHONE_LOGIN` mà máy này đã đăng nhập thì ER-006-03, dừng ở đây.
2. Hỏi lại người dùng (TB-006-02, TB-006-03). Bấm Từ chối: API-006-03. Đóng hộp: không gọi gì (FR-006-09).
3. Bấm Đăng nhập: API-006-01, rồi hỏi API-006-02 mỗi 2 giây.
4. Quá 15 giây kể từ lúc bấm mà TV chưa vào: gọi API-006-03 để huỷ mã rồi báo ER-006-01. API đó trả `SIGNED_IN` thì TV vừa vào kịp, báo TB-006-05.

Khách quét mã `TV_LOGIN` hoặc `WEB_LOGIN` thì app giữ `code` trong `pendingAction` loại `APPROVE_TV`, hiện TB-006-07. Đăng nhập xong thì đi tiếp từ bước 2 với mã đó (FR-006-08). Vừa chọn hồ sơ trẻ em thì xoá `pendingAction`, hiện ER-016-03, không gọi API-006-01 hay API-006-03 (FR-006-16).

### API-006-01 `POST /auth/qr/approve`

Dùng để: cho TV hoặc website vào tài khoản đang dùng. Ai gọi được: đã đăng nhập, không ở hồ sơ trẻ em.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| code | body | string | Có | Mã có `type` là `TV_LOGIN` hoặc `WEB_LOGIN` |

Thân gửi đi:

```json
{ "code": "q7Hd92LmXz" }
```

Trả về `202`:

```json
{ "approvalId": "apv_61", "status": "WAITING", "expiresInSec": 15 }
```

Quá `expiresInSec` mà TV chưa vào thì hệ thống tự huỷ mã, TV có mạng lại cũng không vào được (FR-006-13).

Gọi hai lần: cùng mã, cùng tài khoản thì trả lại cùng `approvalId`, không cho vào hai lần.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 410 | `QR_EXPIRED` | Mã hết hạn trong lúc hỏi lại | ER-006-02 |
| 403 | `PROFILE_RESTRICTED` | `X-Profile-Id` là hồ sơ trẻ em | ER-016-03. Không xảy ra từ app, vì hồ sơ trẻ em không có lối tới đây (FR-006-16) |
| 409 | `DEVICE_LIMIT_REACHED` | Tài khoản đã đủ thiết bị. `details` chỉ có `removeCount`, không có phiếu, vì máy này đã đăng nhập | ER-002-06, mở F-010, gỡ đủ thì gọi lại API này với mã cũ (FR-006-06). Mã đã hết hạn thì nhận `QR_EXPIRED` (FR-006-15) |

### API-006-02 `GET /auth/qr/approvals/{approvalId}`

Dùng để: biết TV đã vào chưa (FR-006-05). Ai gọi được: tài khoản vừa đồng ý.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| approvalId | path | string | Có | Lấy từ API-006-01 |

Trả về `200`:

```json
{ "approvalId": "apv_61", "status": "SIGNED_IN" }
```

`status`: `WAITING` chờ tiếp, TB-006-04; `SIGNED_IN` TV đã vào, TB-006-05; `FAILED` TV không vào được hoặc mã đã bị huỷ, ER-006-01.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Không có lượt đồng ý này | ER-006-01 |
| 500 | `SERVER_ERROR` | Một lần hỏi bị lỗi | Hỏi tiếp cho tới 15 giây; điện thoại mất hẳn mạng thì ER-002-08 |

### API-006-03 `POST /auth/qr/reject`

Dùng để: từ chối, hoặc huỷ mã khi TV không vào kịp. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| code | body | string | Có | Mã vừa quét |

Thân gửi đi:

```json
{ "code": "q7Hd92LmXz" }
```

Trả về `200`:

```json
{ "status": "REJECTED" }
```

`status` là `SIGNED_IN` khi TV đã vào trước lúc huỷ. Người dùng bấm Từ chối thì app báo TB-006-06.

Gọi hai lần, hoặc gọi với mã đã hết hạn: vẫn trả `200` với `REJECTED`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi | ER-002-09, hộp hỏi còn nguyên. Mất mạng thì ER-002-08 (FR-006-14) |

## F-007 Quên và đổi mật khẩu

**Thứ tự gọi**

| Lối vào | Xác thực | Lưu mật khẩu |
|---|---|---|
| Quên mật khẩu, là khách | API-001-04 với `RESET_PASSWORD` kèm `identifier`, rồi API-001-05 | API-007-01 |
| Quên mật khẩu từ màn Đổi mật khẩu | API-001-04 với `RESET_PASSWORD`, không kèm `identifier`, rồi API-001-05 | API-007-02 với `verificationToken` |
| Đặt mật khẩu lần đầu | API-001-04 với `SET_PASSWORD`, rồi API-001-05 | API-007-02 với `verificationToken` |
| Đổi mật khẩu | Mật khẩu cũ | API-007-02 với `oldPassword` |

Mục này tên là Đặt mật khẩu hay Đổi mật khẩu thì theo `hasPassword` của API-008-01 (FR-007-08). Quy tắc mật khẩu lấy từ API-001-03.

### API-007-01 `POST /auth/password/reset`

Dùng để: đặt mật khẩu mới bằng OTP rồi vào app luôn (FR-007-04). Ai gọi được: khách.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| verificationToken | body | string | Có | Lấy từ API-001-05 |
| newPassword | body | string | Có | Đạt quy tắc ở API-001-03 |
| signOutOtherDevices | body | boolean | Có | Theo ô Đăng xuất khỏi các thiết bị khác, tích sẵn (FR-007-05) |

Thân gửi đi:

```json
{
  "verificationToken": "vt_3e7d",
  "newPassword": "<mật khẩu mới>",
  "signOutOtherDevices": true
}
```

Trả về `200`: LoginResult, `outcome` là `EXISTING`. Tài khoản đang bị chặn vì nhập sai thì hết bị chặn. `signOutOtherDevices` là `true` thì mọi máy khác nhận `DEVICE_REMOVED`, app báo TB-007-03; là `false` thì báo TB-007-01.

Hệ thống thêm một mục `type` là `PASSWORD_RESET` vào danh sách ở API-029-01 và gửi TB-007-06 tới các máy khác còn đăng nhập (FR-007-14). API-007-02 với `verificationToken` xin bằng `RESET_PASSWORD` cũng làm vậy; với `SET_PASSWORD` hoặc `oldPassword` thì không.

Gọi hai lần: cùng `Idempotency-Key` thì trả lại cùng phiên, không báo trùng mật khẩu cũ.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `PASSWORD_SAME_AS_OLD` | Trùng mật khẩu cũ | ER-007-02 |
| 400 | `PASSWORD_POLICY` | Chưa đạt quy tắc | Như API-001-06 |
| 410 | `VERIFICATION_EXPIRED` | Quá thời hạn xác thực | ER-001-09 (FR-007-13) |
| 409 | `DEVICE_LIMIT_REACHED` | Không đăng xuất máy khác mà đã đủ thiết bị | ER-002-06. Mật khẩu mới đã có hiệu lực; gỡ đủ thì gọi API-002-03 (FR-007-12) |

### API-007-02 `PUT /me/password`

Dùng để: đổi mật khẩu, đặt mật khẩu lần đầu, hoặc đặt lại khi đang đăng nhập. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| oldPassword | body | string | Không | Gửi đúng một trong hai: `oldPassword` hoặc `verificationToken` |
| verificationToken | body | string | Không | Như trên |
| newPassword | body | string | Có | Đạt quy tắc ở API-001-03 |
| signOutOtherDevices | body | boolean | Có | Ô này không tích sẵn ở màn Đổi mật khẩu, tích sẵn ở màn Đặt mật khẩu mới |

Thân gửi đi:

```json
{
  "oldPassword": "<mật khẩu cũ>",
  "newPassword": "<mật khẩu mới>",
  "signOutOtherDevices": false
}
```

Trả về `200`:

```json
{ "hasPassword": true, "signedOutDevices": 0 }
```

Máy đang dùng vẫn đăng nhập (FR-007-09). Câu báo: TB-007-04 khi đặt lần đầu mà không đăng xuất máy khác, TB-007-03 khi có đăng xuất các máy khác, còn lại TB-007-02.

Gọi hai lần: cùng `Idempotency-Key` thì trả lại kết quả cũ, không báo sai mật khẩu cũ.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `WRONG_PASSWORD` | Sai mật khẩu cũ | ER-007-01 |
| 429 | `PASSWORD_ATTEMPTS_EXCEEDED` | Sai quá số lần, tính chung với đăng nhập; có `retryAt` | ER-002-03, nút Cập nhật tắt (FR-007-06) |
| 400 | `PASSWORD_SAME_AS_OLD` | Trùng mật khẩu cũ | ER-007-02 |
| 400 | `PASSWORD_POLICY` | Chưa đạt quy tắc | Như API-001-06 |
| 410 | `VERIFICATION_EXPIRED` | Quá thời hạn xác thực | ER-001-09 |

### API-007-03 `POST /me/password/verify`

Dùng để: xác thực bằng mật khẩu đang dùng thay cho OTP. Ai gọi được: đã đăng nhập. F-012 dùng khi tài khoản không có số điện thoại (FR-012-04). Quên mã khoá có API riêng ở F-017.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| purpose | body | string | Có | Chỉ có `DELETE_ACCOUNT` |
| password | body | string | Có | Mật khẩu đang dùng |

Thân gửi đi:

```json
{ "purpose": "DELETE_ACCOUNT", "password": "<mật khẩu>" }
```

Trả về `200`:

```json
{ "verificationToken": "vt_8b02", "expiresInSec": 600 }
```

Gọi hai lần: cùng `Idempotency-Key` thì trả lại cùng mã; sai thì chỉ tính một lần sai.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `WRONG_PASSWORD` | Sai mật khẩu | ER-002-02 |
| 429 | `PASSWORD_ATTEMPTS_EXCEEDED` | Sai quá số lần, tính chung với đăng nhập; có `retryAt` | ER-002-03 |

## F-008 Thông tin tài khoản

**Dữ liệu lưu trên máy**: `accountSnapshot`, bản `GET /me` gần nhất, để ở Keychain vì có số điện thoại. Dùng khi mất mạng (FR-008-07, TB-008-04) và để gọi tên tài khoản ở các màn khác. Xoá khi đăng xuất.

**Gọi tên tài khoản** (FR-008-08), app tự ghép từ API-008-01: có `displayName` và tên đó không phải số điện thoại thì dùng tên; không thì "Tài khoản đuôi" kèm ba số cuối của `phone`; `phone` là `null` thì dùng `username`.

Sao chép ID (TB-008-03) và hỏi lại khi rời màn (TB-008-02) không gọi API.

### API-008-01 `GET /me`

Dùng để: hiện màn Thông tin tài khoản và biết tài khoản đã có mật khẩu chưa. Ai gọi được: đã đăng nhập. Không có tham số.

Trả về `200`:

```json
{
  "id": "acc_20418",
  "username": "mytv_20418",
  "phone": "+84xxxxxx456",
  "displayName": "Lan",
  "email": null,
  "hasPassword": true,
  "linkedProviders": ["GOOGLE"]
}
```

`phone`, `displayName`, `email` là `null` thì màn ghi Chưa cập nhật (FR-008-01). `linkedProviders`: `GOOGLE`, `APPLE`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Có `accountSnapshot` thì hiện bản đó, mất mạng thì kèm TB-008-04; chưa có thì ER-008-04 |

### API-008-02 `PATCH /me`

Dùng để: sửa tên hiển thị và email. Ai gọi được: đã đăng nhập.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| displayName | body | string | Không | 1 tới 50 ký tự, đã bỏ dấu cách ở đầu và cuối (FR-008-09, FR-008-12) |
| email | body | string | Không | `null` là xoá email (FR-008-10) |

Chỉ gửi trường đã đổi. Trường khác trong thân bị bỏ qua (FR-008-02).

Thân gửi đi:

```json
{ "displayName": "Lan Anh", "email": null }
```

Trả về `200`: cả tài khoản như API-008-01. App báo TB-008-01 và thay `accountSnapshot`.

Gọi hai lần: kết quả như gọi một lần.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 400 | `INVALID_INPUT` | `details.field` là `email` hoặc `displayName` | ER-008-01 hoặc ER-008-02, ngay dưới ô |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-008-03, nội dung còn nguyên |

## F-009 Đăng xuất, chuyển tài khoản

**Đăng xuất**: app xoá dữ liệu trên máy và về chế độ khách trước, rồi mới gọi API-009-01. Vì vậy mất mạng vẫn đăng xuất được và không có lỗi nào hiện ra (FR-009-03).

**Chuyển tài khoản**: giữ phiên cũ, gọi API của cách đăng nhập được chọn. Nhận LoginResult thì so `account.id`:

- Khác tài khoản cũ: xoá dữ liệu của tài khoản cũ, gọi API-009-01 với `logoutToken` cũ, dùng phiên mới, báo TB-009-06.
- Trùng tài khoản đang dùng: chỉ thay phiên, không xoá gì, không gọi API-009-01, báo TB-009-07 (FR-009-08).

**Dữ liệu trên máy khi rời tài khoản**

| Xoá | Giữ |
|---|---|
| Phiên, `accountSnapshot`, `lastIdentifier` | `X-Device-Id` |
| Nội dung tải xuống, kể cả bản tải dở (F-043) | `termsAccepted` |
| Lịch sử tìm (F-025), dữ liệu trang của lần xem trước (NFR-10), mã khoá lưu trên máy (F-017) | Cài đặt lưu theo máy (F-076) |
| Mọi lời nhắc lịch và thông báo iOS đã hẹn giờ của chúng (F-037) | `pendingLogouts`, cho tới khi hệ thống trả lời |

`pendingLogouts`: danh sách `logoutToken` chưa báo được cho hệ thống, để trong Keychain. App gửi ngay khi có mạng, kể cả ở lần mở app sau.

Phiên hết hạn hoặc thiết bị bị gỡ thì chỉ xoá phiên, phần còn lại nằm yên trên máy, gồm cả lời nhắc lịch đã hẹn giờ (FR-009-10). Hệ thống bỏ nối giữa tài khoản và mã nhận thông báo iOS của máy ngay khi phiên kết thúc; app gọi API-029-04 không kèm `Authorization` để thành máy của khách. Máy còn `kidsSignInRequired` thì chưa gọi, tới khi đăng nhập xong. Lần đăng nhập sau so `account.id` với `accountSnapshot`: trùng thì dùng tiếp, khác thì xoá như cột đầu (FR-009-09).

### API-009-01 `POST /auth/logout`

Dùng để: kết thúc phiên trên máy này và bỏ máy khỏi danh sách thiết bị. Ai gọi được: ai có `logoutToken`; không cần `Authorization`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| logoutToken | body | string | Có | Lấy từ LoginResult |

Thân gửi đi:

```json
{ "logoutToken": "lo_77ab" }
```

Trả về `204`, không có nội dung. Hệ thống đồng thời bỏ nối giữa tài khoản và mã nhận thông báo iOS của máy này (`/me/push-token`, F-029), nên máy không nhận thông báo riêng của tài khoản cũ nữa (FR-009-07). Máy vẫn nhận thông báo chung dành cho khách.

Đăng xuất khi mất mạng thì app huỷ nhận thông báo với iOS ngay trên máy, và chỉ đăng ký lại sau khi API này trả lời, bằng `POST /me/push-token` không kèm `Authorization` (F-029). Nhờ vậy thông báo của tài khoản cũ không lọt tới trong khoảng chờ.

Gọi hai lần: vẫn trả `204`.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 401 | `SESSION_EXPIRED` | Phiên đã hết từ trước | Coi như xong, bỏ khỏi `pendingLogouts`, không báo gì |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Giữ trong `pendingLogouts`, gửi lại sau. Mất mạng thì câu báo là TB-009-04 thay cho TB-009-03 |

## F-010 Quản lý thiết bị đăng nhập

Ba API dưới đây nhận `Authorization` là `accessToken` khi mở từ màn Thông tin tài khoản hoặc khi đăng nhập TV (F-006), là `loginTicket` khi mở lúc máy này đang đăng nhập. Phiếu hết hạn thì cả ba trả `410 LOGIN_TICKET_EXPIRED`, app báo ER-010-04 (FR-010-12).

`removeCount` là số thiết bị còn phải gỡ để có chỗ cho thêm một thiết bị. Ví dụ đang có 5, gói cho 3 thì là 3 (FR-010-08): 1 thì hiện TB-010-06, từ 2 thì hiện TB-010-07. Về 0 thì app đăng nhập tiếp: gọi API-002-03, hoặc API-006-01 với TV. Mở từ màn Thông tin tài khoản thì app bỏ qua số này.

### API-010-01 `GET /me/devices`

Dùng để: hiện danh sách thiết bị. Ai gọi được: đã đăng nhập, hoặc có `loginTicket`. Không có tham số, trả hết trong một lần.

Trả về `200`:

```json
{
  "usedDevices": 3,
  "deviceLimit": 5,
  "removeCount": 0,
  "items": [
    { "id": "dev_01", "name": "iPhone 11", "type": "PHONE", "lastUsedAt": "2026-12-30T20:30:00+07:00", "isCurrent": true },
    { "id": "dev_02", "name": null, "type": "TV", "lastUsedAt": "2026-12-29T21:10:00+07:00", "isCurrent": false },
    { "id": "dev_03", "name": "Safari trên Mac", "type": "WEB", "lastUsedAt": "2026-12-20T08:05:00+07:00", "isCurrent": false }
  ]
}
```

- `type`: `PHONE`, `TABLET`, `TV`, `WEB`. `name` là `null` thì app ghi theo loại (FR-010-09).
- Thứ tự: `isCurrent` đứng đầu, rồi `lastUsedAt` mới nhất. Gọi bằng `loginTicket` thì không mục nào có `isCurrent` là `true`, vì máy này chưa vào.
- `deviceLimit` là số thiết bị tối đa của tài khoản, luôn có giá trị, kể cả khi chưa có gói (FR-010-02). Cùng nghĩa với trường cùng tên của `GET /me/subscription` (F-074).
- `items` chỉ có máy này thì hiện TB-010-05.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-010-01 |

### API-010-02 `DELETE /me/devices/{deviceId}`

Dùng để: gỡ một thiết bị. Ai gọi được: như API-010-01.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| deviceId | path | string | Có | Không phải máy đang dùng |

Trả về `200`:

```json
{ "usedDevices": 2, "deviceLimit": 5, "removeCount": 0 }
```

Thiết bị bị gỡ nhận `401 DEVICE_REMOVED` ở lời gọi kế tiếp và làm theo FR-002-22 (FR-010-06). App báo TB-010-02.

Gọi hai lần, hoặc máy khác vừa gỡ trước: vẫn trả `200` (FR-010-10).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 409 | `CURRENT_DEVICE` | Gỡ chính máy đang dùng | Không xảy ra từ app, vì máy này không có nút Gỡ (FR-010-05) |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-010-02, thiết bị còn trong danh sách |

### API-010-03 `DELETE /me/devices`

Dùng để: gỡ mọi thiết bị trừ máy đang gọi (FR-010-04). Ai gọi được: như API-010-01. Không có tham số.

Trả về `200`:

```json
{
  "usedDevices": 2,
  "deviceLimit": 5,
  "removeCount": 0,
  "failed": [{ "id": "dev_02", "name": null, "type": "TV" }]
}
```

`failed` rỗng thì báo TB-010-04. Có mục thì báo ER-010-03 với số thiết bị trong `failed`, các thiết bị đó ở lại danh sách (FR-010-11).

Gọi hai lần: lần sau chỉ gỡ những thiết bị còn lại.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Không gỡ được thiết bị nào, mất mạng | ER-010-02 |

## F-011 Dùng app không cần đăng nhập

Không gọi API: app tự hiện lời mời đăng nhập, dựa vào việc máy không có phiên và dữ liệu trang đang có. Khách gọi các API khác không kèm `Authorization`.

**Dữ liệu dùng lại**

- Dùng lại trường `access` và `ageRating` của ContentCard: `FREE` là miễn phí, `PLAN` là cần gói (FR-011-08); nhãn `T16`, `T18` thì mời đăng nhập dù miễn phí (FR-011-04).
- Dùng lại API của F-072: `GET /entitlements/{contentId}`. Khách nhận `state` là `LOGIN_REQUIRED` khi phải đăng nhập, không bao giờ nhận `TRIAL_AVAILABLE` (FR-011-07).
- Dùng lại API của nhóm F: lời gọi `heartbeat` trả `401 AUTH_REQUIRED` khi nội dung đang xem chuyển sang cần gói. App dừng hình và hiện ER-011-01.
- API nào trả `401 AUTH_REQUIRED` cho khách thì app hiện lời mời đúng với việc vừa bấm, không báo lỗi.

**Việc đang dở**: app giữ `pendingAction` trong bộ nhớ gồm loại việc, mã nội dung hoặc mã gói, và chỗ đang đứng. Đăng nhập xong thì làm tiếp theo FR-002-19; bấm Để sau hoặc đóng màn đăng nhập thì xoá.

| `pendingAction` | Lời mời | Đăng nhập xong |
|---|---|---|
| `PLAY` | TB-011-01, TB-011-07, ER-011-01 | Kiểm quyền xem lại (F-072), rồi phát, xem thử hoặc theo ER-002-10 |
| `SAVE` | TB-011-02 | Lưu vào danh sách (F-042) |
| `REACT` | TB-011-03 | Ghi thích hoặc không thích (F-041) |
| `DOWNLOAD` | TB-011-04 | Mở bước tải (F-043) |
| `CREATE_PROFILE` | TB-011-05 | Mở màn Tạo hồ sơ (F-013) |
| `BUY_PLAN` | TB-011-06 | Mở lại đúng gói, chờ bấm mua (F-067) |
| `OPEN_LIBRARY` | TB-011-08 | Mở Danh sách của tôi (F-042) hoặc trang Tải xuống (F-043) |
| `RESTORE_PURCHASE` | TB-011-10 | Khôi phục giao dịch ngay (F-067) |
| `APPROVE_TV` | TB-006-07 | Hỏi lại về TV hoặc website vừa quét (F-006) |

Vừa chọn hồ sơ trẻ em thì app kiểm trước khi làm tiếp (FR-002-19): `BUY_PLAN`, `RESTORE_PURCHASE` thì hiện ER-016-03; `SAVE`, `REACT`, `DOWNLOAD` với nội dung không dành cho trẻ em thì hiện ER-016-01; `CREATE_PROFILE` thì theo FR-013-04; `APPROVE_TV` thì hiện ER-016-03, không duyệt TV (FR-006-16).

TB-011-09 ở đầu trang Tài khoản không kèm việc nào: đăng nhập xong thì về lại chỗ đang đứng.

## F-012 Xoá tài khoản

**Thứ tự gọi**

1. Mở màn Xoá tài khoản: API-012-01.
2. Xác thực theo `verifyBy`: `OTP` thì API-001-04 và API-001-05 với `DELETE_ACCOUNT`; `PASSWORD` thì API-007-03.
3. Bấm Xoá tài khoản ở lần hỏi cuối: API-012-02.
4. Mất mạng hoặc quá 15 giây không có trả lời: API-012-03, **không** gửi lại API-012-02.
5. Đổi ý trong thời gian chờ: đăng nhập lại, nhận `ACCOUNT_PENDING_DELETION`, chọn Giữ tài khoản thì gọi API-002-03.
6. Máy khác của tài khoản: mỗi lần mở app có mạng mà không còn phiên dùng được, gồm cả lần mở vừa nhận `401 SESSION_EXPIRED`, và còn dữ liệu của tài khoản cũ thì gọi API-012-04.

**Dữ liệu lưu trên máy**: `pendingDeletionKey`, chính là `Idempotency-Key` của API-012-02, ghi vào Keychain ngay trước khi gửi, xoá khi đã biết kết quả. Còn dấu này thì mỗi khi có mạng hoặc mở app, app gọi API-012-03 trước mọi API khác, để không báo nhầm là phiên hết hạn (FR-012-08).

### API-012-01 `GET /me/deletion`

Dùng để: biết xoá được không, sẽ mất gì, xác thực bằng gì. Ai gọi được: đã đăng nhập. Không có tham số.

Trả về `200`:

```json
{
  "allowed": true,
  "blockedReason": null,
  "verifyBy": "OTP",
  "mode": "GRACE_PERIOD",
  "deletionDate": "2027-01-29",
  "losses": {
    "profileCount": 2,
    "hasWatchlist": true,
    "hasWatchHistory": true,
    "plans": [
      { "id": "plan_vip", "name": "Gói VIP", "expiresAt": "2027-01-30T23:59:59+07:00", "source": "APPLE" }
    ]
  }
}
```

- `losses` ghép thành TB-012-01, thứ nào không có thì bỏ khỏi câu. Nội dung tải xuống thì app tự biết trên máy. Ngày hết hạn gói ghi đủ năm (NFR-26).
- Có gói mà `source` là `APPLE` thì hiện TB-012-02 (FR-012-03). `source` cùng nghĩa với trường cùng tên của `GET /me/subscription` (F-068).
- `mode`: `IMMEDIATE` xoá ngay, dùng TB-012-03 và TB-012-05, `deletionDate` là `null`; `GRACE_PERIOD` có thời gian chờ, dùng TB-012-04 và TB-012-06 (FR-012-07).
- `allowed` là `false` thì hiện ER-012-01 kèm `blockedReason.text`, ví dụ:

```json
{
  "allowed": false,
  "blockedReason": {
    "code": "HOME_TV_CONTRACT",
    "text": "Tài khoản đang gắn với hợp đồng truyền hình tại nhà."
  },
  "verifyBy": null,
  "mode": null,
  "deletionDate": null,
  "losses": null
}
```

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-012-03 |

### API-012-02 `POST /me/deletion`

Dùng để: xoá tài khoản. Ai gọi được: đã đăng nhập và vừa xác thực. Bắt buộc có `Idempotency-Key`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| verificationToken | body | string | Có | Lấy từ API-001-05 hoặc API-007-03 |

Thân gửi đi:

```json
{ "verificationToken": "vt_8b02" }
```

Trả về `200`:

```json
{ "status": "SCHEDULED", "deletionDate": "2027-01-29" }
```

`status`: `DELETED` đã xoá ngay, `SCHEDULED` sẽ xoá hẳn vào `deletionDate`. Cả hai trường hợp mọi phiên của tài khoản kết thúc ngay; máy khác nhận `401 SESSION_EXPIRED` và làm theo FR-002-22. Máy này xoá dữ liệu và lời nhắc lịch như bảng ở F-009 (FR-012-06), không cần gọi API-009-01; hệ thống tự bỏ nối mã nhận thông báo iOS.

Gọi hai lần: cùng `Idempotency-Key` thì trả lại kết quả cũ, chỉ có một yêu cầu xoá. App không tự thử lại lời gọi này.

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 410 | `VERIFICATION_EXPIRED` | Quá thời hạn xác thực | ER-001-09; xác thực bằng mật khẩu thì hỏi lại mật khẩu (FR-012-12) |
| 409 | `DELETION_NOT_ALLOWED` | Tài khoản vừa thành loại không xoá được trong app; `details.reasonText` | ER-012-01 |
| 500 | `SERVER_ERROR` | Hệ thống trả lời là lỗi | ER-012-02. Không có trả lời thì gọi API-012-03 trước khi báo (FR-012-13) |

### API-012-03 `GET /auth/deletions/{requestKey}`

Dùng để: hỏi yêu cầu xoá đã tới hệ thống chưa. Ai gọi được: ai có khoá, không cần `Authorization`, vì phiên có thể đã kết thúc.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| requestKey | path | string | Có | `Idempotency-Key` đã gửi ở API-012-02 |

Trả về `200`:

```json
{ "status": "SCHEDULED", "deletionDate": "2027-01-29" }
```

| `status` | App làm gì |
|---|---|
| `DELETED`, `SCHEDULED` | Như khi API-012-02 trả về thành công |
| `PROCESSING` | Hỏi lại sau 5 giây, vẫn hiện ER-012-04 |
| `NOT_RECEIVED`, `FAILED` | ER-012-02, tài khoản còn nguyên. Bấm Thử lại thì gửi API-012-02 với khoá cũ |

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | ER-012-04, giữ `pendingDeletionKey` và hỏi lại khi có mạng |

### API-012-04 `GET /auth/accounts/{accountId}/deletion`

Dùng để: biết tài khoản từng dùng trên máy đã bị xoá hẳn chưa, để dọn nội dung tải xuống còn lại (FR-012-06). Ai gọi được: máy từng đăng nhập tài khoản đó, nhận ra bằng `X-Device-Id`; không cần `Authorization`.

| Tham số | Ở đâu | Kiểu | Bắt buộc | Ghi chú |
|---|---|---|---|---|
| accountId | path | string | Có | `id` trong `accountSnapshot` |

Trả về `200`:

```json
{ "status": "DELETED" }
```

| `status` | App làm gì |
|---|---|
| `DELETED` | Xoá nội dung tải xuống và lịch sử tìm của tài khoản đó, xoá `accountSnapshot` và `lastIdentifier`, không báo gì |
| `SCHEDULED`, `NONE` | Giữ nguyên, lần mở app sau hỏi lại |

`kidsSignInRequired` không bị xoá theo: máy vẫn dừng ở màn Nhập tài khoản, ô tài khoản để trống (FR-002-26).

| HTTP | code | Khi nào | App làm gì |
|---|---|---|---|
| 404 | `NOT_FOUND` | Máy này chưa từng đăng nhập tài khoản đó | Giữ nguyên, không báo gì |
| 500 | `SERVER_ERROR` | Hệ thống lỗi, mất mạng | Giữ nguyên, không báo gì, lần mở app sau hỏi lại |
