import { useState, type ReactNode } from 'react';
import { ApiError } from '@/api/mock';
import { ELGlassButton } from './ELGlassButton';
import { MCPasscodePad } from './MCPasscodePad';

/** Nhập mã mới hai lần rồi lưu. Dùng cho đặt mã, đổi mã và đặt lại mã. */
export function MCPasscodeNew({ text, onSave, children }: { text?: string; onSave: (code: string) => Promise<void>; children?: ReactNode }) {
  const [first, setFirst] = useState<string | null>(null);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);
  /** Mã đã nhập đủ hai lần mà chưa lưu được: Thử lại thì không phải gõ lại. */
  const [unsaved, setUnsaved] = useState<string | null>(null);

  const save = async (code: string) => {
    setBusy(true);
    setError(undefined);
    setUnsaved(null);
    try {
      await onSave(code);
    } catch (failed) {
      setError(failed instanceof ApiError && failed.code === 'OFFLINE' ? 'Cần có mạng để thay đổi mã khoá.' : 'Chưa lưu được thay đổi.');
      setUnsaved(code);
    }
    setBusy(false);
  };

  return (
    <MCPasscodePad
      key={first ? 'again' : 'first'}
      title={first ? 'Nhập lại mã' : 'Nhập mã 4 số'}
      text={text}
      error={error}
      disabled={busy || !!unsaved}
      onFull={(code) => {
        setError(undefined);
        if (!first) setFirst(code);
        else if (first === code) void save(code);
        else {
          setFirst(null);
          setError('Hai mã chưa giống nhau. Nhập lại từ đầu.');
        }
        return true;
      }}
    >
      {busy ? <ELGlassButton label="Đang lưu" loading /> : unsaved ? <ELGlassButton label="Thử lại" icon="refresh" onPress={() => save(unsaved)} /> : children}
    </MCPasscodePad>
  );
}
