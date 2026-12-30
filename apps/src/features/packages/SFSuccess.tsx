import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { findEvent } from '@/api/events';
import { planOf } from '@/api/plans';
import { sourceOf, titleOfClip } from '@/api/playback';
import { ELGlassButton } from '@/components/ELGlassButton';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { TPPage } from '@/components/TPPage';
import { useOpen } from '@/hooks/useOpen';
import { fullDate } from '@/lib/format';
import { usePurchase } from '@/stores/purchase';
import { useSession } from '@/stores/session';
import { colors, radius, space } from '@/theme';
import { SFGate } from './SFGate';
import { mid } from './words';

/** Mua xong (TB-067-07, TB-067-08). Mua từ một nội dung thì Xem ngay phát đúng nội dung đó (FR-067-08). */
export function SFSuccess({ planId, contentId }: { planId?: string; contentId?: string }) {
  const open = useOpen();
  const router = useRouter();
  const plan = useSession((s) => s.account?.plan);
  const next = usePurchase((s) => s.next);
  const later = next && next.planId === planId ? next : null;
  const name = later?.planName ?? plan?.name ?? planOf(planId ?? '')?.name ?? 'Gói';
  const id = contentId && (titleOfClip(contentId) ?? contentId);
  const content = id ? sourceOf(id) : null;
  const event = id ? findEvent(id) : undefined;
  const upcoming = event && event.status !== 'LIVE' && event.status !== 'ENDED';

  /** Đóng mọi màn mua, về đúng trang đang dở. */
  const leave = () => {
    if (!id || !content) return router.dismissTo('/');
    const page = id.startsWith('chn_') ? '/channel/[id]' : event ? '/event/[id]' : '/title/[id]';
    router.dismissTo({ pathname: page, params: { id } } as never);
  };
  const watch = () => {
    leave();
    if (!content || upcoming || later) return;
    open.player(contentId!);
    showToast({ title: `Đã mở ${mid(name)}.` });
  };

  return (
    <SFGate title="Mua gói" invite="Đăng nhập để xem gói của bạn.">
      <TPPage
        closes
        onBack={leave}
        width="form"
        ambient={content?.image ?? 'wide/khanh-khanh-nhat-thuong'}
        footer={
          <View style={styles.actions}>
            <ELGlassButton label={later ? 'Xong' : upcoming ? 'Về trang sự kiện' : 'Xem ngay'} icon={later || upcoming ? undefined : 'play'} iconFilled size="lg" material="tinted" fullWidth onPress={watch} />
            <ELGlassButton label="Quản lý gói" size="lg" fullWidth onPress={() => open.push('/subscription')} />
          </View>
        }
      >
        <View accessibilityLiveRegion="polite" style={styles.page}>
          <ELIcon name="check-circle" size={72} filled tone="object-success" />
          <ELText variant="title1" heading align="center">{later ? 'Đã ghi nhận.' : `Đã mở ${mid(name)}.`}</ELText>
          <ELText tone="object-secondary" align="center">{later ? `Thay đổi có hiệu lực từ ${fullDate(later.startsAt)}.` : plan ? `Gói gia hạn ngày ${fullDate(plan.expiresAt)}.` : ''}</ELText>
          {content && !later && (
            <View style={styles.content}>
              <ELText variant="footnote" tone="object-secondary" align="center">{upcoming ? 'Sự kiện bạn vừa chọn' : 'Xem tiếp nội dung bạn vừa chọn'}</ELText>
              <ELText variant="headline" align="center">{content.title}</ELText>
            </View>
          )}
        </View>
      </TPPage>
    </SFGate>
  );
}

const styles = StyleSheet.create({
  page: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: space[3], paddingVertical: space[8] },
  content: { alignSelf: 'stretch', gap: space[1], marginTop: space[4], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  actions: { gap: space[2] },
});
