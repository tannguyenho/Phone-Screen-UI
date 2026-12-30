import { usePathname, useRouter } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { Modal, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { loadLock } from '@/api/profiles';
import { useLayout } from '@/hooks/useLayout';
import { clock } from '@/lib/format';
import { tryPasscode, usePasscode, WRONG_LIMIT } from '@/stores/passcode';
import { useSession } from '@/stores/session';
import { useSignIn } from '@/stores/signin';
import { colors, MAX_FORM, space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { ELGlassSurface } from './ELGlassSurface';
import { showToast } from './ELGlassToast';
import { MCPageHeader } from './MCPageHeader';
import { MCPasscodePad } from './MCPasscodePad';
import { MCPasscodeReset, useSecondsTo } from './MCPasscodeReset';
import { MCState } from './MCState';

/** Màn Nhập mã khoá, nằm ở layout gốc và phủ lên mọi trang, kể cả trình phát đang nằm ngang (F-017). */
export function MCPasscodeHost() {
  const request = usePasscode((s) => s.request);
  const held = useHeld();
  if (request) return <Ask key={`${request.title}${request.unknown}`} request={request} />;
  return held ? <View style={[StyleSheet.absoluteFill, styles.solid]} /> : null;
}

/**
 * Máy đang phải đăng nhập lại ở hồ sơ trẻ em, hoặc chưa chọn hồ sơ, thì đường dẫn nào cũng chỉ tới đúng màn đó
 * (FR-002-26, FR-015-03). Trả về true khi trang đang mở phải che đi trong lúc chuyển.
 */
function useHeld() {
  const path = usePathname();
  const router = useRouter();
  const kids = useSignIn((s) => !!s.kids);
  const account = useSession((s) => s.account);
  const picked = useSession((s) => !!s.profile);
  // Từ màn chọn hồ sơ còn mở được Tạo hồ sơ và Quản lý hồ sơ, trừ khi phải nhập mã trước (FR-015-13).
  const locked = usePasscode((s) => s.beforeSelect && (!!s.code || !s.known));
  const to = !account ? (kids && !/^\/login/.test(path) ? '/login' : null) : picked || /^\/(login\/|who-is-watching)/.test(path) || (!locked && /^\/profiles/.test(path)) ? null : '/who-is-watching';
  useEffect(() => {
    if (!to) return;
    // Chờ một nhịp: xoá hồ sơ đang dùng thì trang đó tự mở màn chọn hồ sơ.
    const timer = setTimeout(() => router.replace(to), 250);
    return () => clearTimeout(timer);
  }, [to, path, router]);
  return !!to;
}

function Ask({ request }: { request: NonNullable<ReturnType<typeof usePasscode.getState>['request']> }) {
  const { wrong, waitUntil } = usePasscode();
  const wait = useSecondsTo(waitUntil);
  const [failed, setFailed] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [busy, setBusy] = useState(false);

  /** Đóng màn rồi mới làm tiếp việc vừa bấm, để màn kế không mở sau lưng màn này. */
  const close = (then?: () => void) => {
    usePasscode.setState({ request: null });
    then?.();
  };
  const reload = async () => {
    setBusy(true);
    try {
      await loadLock();
      usePasscode.setState({ known: true });
      return close(request.then);
    } catch {
      setBusy(false);
    }
  };

  const error = wait ? `Bạn đã nhập sai ${WRONG_LIMIT} lần. Thử lại sau ${clock(wait)}.` : failed && wrong ? `Mã chưa đúng. Còn ${WRONG_LIMIT - wrong} lần thử.` : undefined;
  return (
    <Frame onClose={() => (forgot ? setForgot(false) : close(request.onCancel))}>
      {request.unknown ? (
        <MCState icon="lock" text={busy ? 'Đang kiểm tra khoá theo độ tuổi.' : 'Chưa kiểm tra được khoá theo độ tuổi.'} action={busy ? undefined : { label: 'Thử lại', onPress: reload }} />
      ) : forgot ? (
        <MCPasscodeReset
          onDone={() => {
            close(request.then);
            showToast({ title: 'Đã đổi mã khoá.', kind: 'success' });
          }}
        />
      ) : (
        <MCPasscodePad
          title="Nhập mã khoá"
          text={request.title}
          error={error}
          disabled={!!wait}
          onFull={(code) => {
            const right = tryPasscode(code);
            setFailed(!right);
            if (right) close(request.then);
            return right;
          }}
        >
          <ELGlassButton label="Quên mã" quiet onPress={() => setForgot(true)} />
        </MCPasscodePad>
      )}
    </Frame>
  );
}

/** iPhone: phủ cả màn. iPad: một khung kính ở giữa, trang đang đứng mờ ở sau. */
function Frame({ onClose, children }: { onClose: () => void; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const { width, height, gutter } = useLayout();
  const card = Math.min(width, height) >= 600;
  const header = <MCPageHeader closes onBack={onClose} />;
  const page = (
    <View accessibilityViewIsModal style={[styles.root, card ? styles.dim : styles.solid]}>
      {card ? (
        <ELGlassSurface kind="panel" rounded="sheet" style={styles.card}>
          {header}
          <ScrollView style={styles.shrink} contentContainerStyle={styles.cardBody} keyboardShouldPersistTaps="handled">{children}</ScrollView>
        </ELGlassSurface>
      ) : (
        <>
          <ScrollView automaticallyAdjustKeyboardInsets style={styles.fill} contentContainerStyle={[styles.body, { paddingHorizontal: gutter, paddingTop: width > height ? space[2] : insets.top + 52, paddingBottom: Math.max(insets.bottom, space[2]) }]} keyboardShouldPersistTaps="handled">
            <View style={width > height ? undefined : styles.form}>{children}</View>
          </ScrollView>
          <View {...({ dataSet: { float: '' } } as object)} pointerEvents="box-none" style={[styles.bar, { paddingTop: insets.top }]}>{header}</View>
        </>
      )}
    </View>
  );
  // Bản web: kính bỏ qua phần tử của Modal khi chụp nền, phím sẽ ám màu trang ở sau. Màn này đã nằm trên cùng ở layout gốc nên vẽ thẳng.
  if (Platform.OS === 'web') return <View style={StyleSheet.absoluteFill}>{page}</View>;
  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose} supportedOrientations={['portrait', 'landscape']}>
      {page}
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  solid: { backgroundColor: colors['bg-layer-1'] },
  dim: { backgroundColor: colors['bg-overlay'], alignItems: 'center', justifyContent: 'center', padding: space[6] },
  fill: { flex: 1 },
  shrink: { flexGrow: 0, flexShrink: 1 },
  card: { width: '100%', maxWidth: 440, maxHeight: '100%', paddingTop: space[3], backgroundColor: `${colors['bg-layer-1']}E6` },
  cardBody: { paddingHorizontal: space[8], paddingBottom: space[8] },
  bar: { position: 'absolute', top: 0, left: 0, right: 0 },
  body: { flexGrow: 1, justifyContent: 'center' },
  form: { width: '100%', maxWidth: MAX_FORM, alignSelf: 'center' },
});
