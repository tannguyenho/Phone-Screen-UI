# `_MC_PasscodeNew`

ID: `MCPasscodeNew`. Chỉ có trong code. Nhập mã mới hai lần rồi lưu. Dùng cho đặt mã, đổi mã và đặt lại mã.

## PROPS

| Prop | Giá trị | Mặc định | Tác dụng |
|---|---|---|---|
| `text` | `string` | — |  |
| `onSave` | `(code: string) => Promise<void>` | Bắt buộc |  |
| `children` | `ReactNode` | — |  |
