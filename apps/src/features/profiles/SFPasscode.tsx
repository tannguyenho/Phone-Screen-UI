import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { resetMethod, saveLock } from '@/api/profiles';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELText } from '@/components/ELText';
import { MCPasscodeNew } from '@/components/MCPasscodeNew';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { editLock, setLock, usePasscode, type LockLevel } from '@/stores/passcode';
import { space } from '@/theme';
import { SFGate } from './SFGate';
import { SFLevels } from './SFLevels';

export function SFPasscode({ level, invited }: { level?: LockLevel; /** Mở từ lời mời ngay sau khi hồ sơ đang dùng thành hồ sơ trẻ em (FR-016-12). */ invited?: boolean }) {
  return (
    <SFGate title="Mã khoá" invite="Đăng nhập để đặt mã khoá." kids={invited && !usePasscode.getState().code}>
      <Passcode level={level} />
    </SFGate>
  );
}

/** Đặt mã lần đầu (chọn mức, nhập mã, nhập lại), hoặc đổi mã khi khoá đang bật. */
function Passcode({ level: given }: { level?: LockLevel }) {
  const { push, back } = useOpen();
  const [changing] = useState(() => !!usePasscode.getState().code);
  const [open, setOpen] = useState(!changing && usePasscode.getState().known);
  const [picked, setPicked] = useState<LockLevel | null>(null);
  const [level, setLevel] = useState<LockLevel | null>(given ?? null);
  useEffect(() => {
    if (!open) editLock(() => setOpen(true), back);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasPassword = resetMethod() === 'password';
  const save = async (code: string) => {
    await saveLock();
    setLock(changing ? { code } : { code, level: level! });
    // Vừa đặt mã xong thì đổi tiếp được trong lượt này mà không hỏi lại (FR-017-11).
    usePasscode.setState({ editUntil: Date.now() + 1_800_000 });
    back();
    showToast({ title: changing ? 'Đã đổi mã khoá.' : `Đã đặt mã khoá. Nội dung từ ${level} trở lên sẽ hỏi mã.`, kind: 'success' });
  };
  const choosing = !changing && !level;
  return (
    <TPPage
      title={changing ? 'Đổi mã khoá' : 'Đặt mã khoá'}
      closes
      width="form"
      footer={open && choosing ? <ELGlassButton label="Tiếp tục" material="tinted" size="lg" fullWidth disabled={!picked} onPress={() => setLevel(picked)} /> : undefined}
    >
      {!open ? null : choosing ? (
        <View style={styles.part}>
          <ELText variant="title3" heading>Mức bắt đầu khoá</ELText>
          <SFLevels value={picked} onChange={setPicked} />
          <ELText variant="footnote" tone="object-secondary">Muốn mở nội dung từ mức này, hoặc rời hồ sơ trẻ em, thì phải nhập mã.</ELText>
        </View>
      ) : (
        <View style={styles.pad}>
          <MCPasscodeNew text={hasPassword ? 'Mã này dùng chung cho cả tài khoản. Quên mã thì cần mật khẩu tài khoản để đặt lại.' : 'Mã này dùng chung cho cả tài khoản. Đặt mật khẩu tài khoản để trẻ không tự đặt lại được mã.'} onSave={save}>
            {!hasPassword && <ELGlassButton label="Đặt mật khẩu" quiet onPress={() => push('/account/password')} />}
          </MCPasscodeNew>
        </View>
      )}
    </TPPage>
  );
}

const styles = StyleSheet.create({ part: { gap: space[2], paddingTop: space[2] }, pad: { flexGrow: 1, justifyContent: 'center' } });
