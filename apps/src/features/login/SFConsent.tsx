import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { loadTerms, register } from '@/api/auth';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useSignIn } from '@/stores/signin';
import { colors, radius, space } from '@/theme';
import type { ConsentTerms } from '@/types/auth';
import { SFNote, type Note } from './SFNote';
import { SFStep } from './SFStep';
import { codeOf, commonError, spell, useSignInFlow } from './useSignInFlow';

const NAME = { google: 'Google', apple: 'Apple' };

/** Màn Thoả thuận: trước khi gửi OTP (đăng ký), hoặc bước cuối khi tạo tài khoản bằng Google, Apple, 4G/5G. */
export function SFConsent({ from }: { from: 'phone' | 'link' | 'carrier' }) {
  const { push, back } = useOpen();
  const { finish } = useSignInFlow();
  const { identity, provider, set } = useSignIn();
  const terms = useLoad(loadTerms, []);
  const [agreed, setAgreed] = useState<string[]>([]);
  const [reading, setReading] = useState<ConsentTerms['documents'][number] | null>(null);
  const [showing, setShowing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note | null>(null);
  const ready = !!terms.data && terms.data.items.every((item) => !item.required || agreed.includes(item.id));
  const failed = terms.status === 'error' || terms.status === 'offline';

  const accept = async () => {
    if (from === 'phone') return push('/login/otp', { for: 'register' });
    setBusy(true);
    setNote(null);
    try {
      await register(identity, '');
      return finish(from === 'link' ? `Đã tạo tài khoản MyTV và liên kết với ${NAME[provider]}.` : `Đã tạo tài khoản MyTV cho số có đuôi ${identity.slice(-3)}.`, true);
    } catch (error) {
      if (codeOf(error) === 'VERIFICATION_EXPIRED') {
        const renew = () => {
          set({ resume: () => void accept() });
          push('/login/otp', { for: 'link' });
        };
        setNote({ text: 'Đã quá lâu từ lúc bạn nhập mã. Xin mã mới để tiếp tục.', actions: [{ label: 'Xin mã mới', onPress: renew }] });
      } else setNote(commonError(error, accept));
    }
    setBusy(false);
  };

  return (
    <SFStep title={'Thoả thuận sử dụng dịch\u00a0vụ'}>
      <SFNote kind="info" text={`Số ${from === 'phone' ? spell(identity) : `có đuôi ${identity.slice(-3)}`} chưa có tài khoản MyTV. Đồng ý với thoả thuận dưới đây để đăng ký.`} />
      {terms.data ? (
        <>
          <View style={styles.docs}>
            {terms.data.documents.map((doc, i) => (
              <View key={doc.id} style={i > 0 && styles.line}>
                <ELOptionRow
                  icon="file"
                  label={doc.title}
                  onPress={() => {
                    setReading(doc);
                    setShowing(true);
                  }}
                />
              </View>
            ))}
          </View>
          <View>
            {terms.data.items.map((item) => (
              <ELGlassCheckbox key={item.id} label={item.label} description={item.required ? undefined : 'Không bắt buộc'} checked={agreed.includes(item.id)} onChange={(on) => setAgreed(on ? [...agreed, item.id] : agreed.filter((id) => id !== item.id))} />
            ))}
          </View>
        </>
      ) : failed ? (
        <SFNote text="Chưa tải được nội dung thoả thuận." actions={[{ label: 'Tải lại', icon: 'refresh', onPress: () => void terms.reload() }, { label: 'Quay lại', onPress: back }]} />
      ) : (
        <View accessible accessibilityLabel="Đang tải" style={styles.wait}>
          <ELSkeleton height={105} rounded="card" />
          {[0, 1, 2].map((i) => <ELSkeleton key={i} height={28} />)}
        </View>
      )}
      {note && <SFNote {...note} />}
      <ELGlassButton label="Đồng ý" material="tinted" size="lg" fullWidth disabled={!ready} loading={busy} onPress={accept} />
      <ELGlassSheet visible={showing} title={reading?.title ?? ''} onClose={() => setShowing(false)}>
        <View style={styles.body}>{reading?.body.map((text) => <ELText key={text} variant="callout">{text}</ELText>)}</View>
      </ELGlassSheet>
    </SFStep>
  );
}

const styles = StyleSheet.create({
  docs: { paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
  wait: { gap: space[4] },
  body: { gap: space[3], paddingBottom: space[4] },
});
