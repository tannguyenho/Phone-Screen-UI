import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { entitlementOf, recheck } from '@/api/entitlement';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { accessButtons, accessMessage } from '@/lib/access';
import { passAge, usePasscode } from '@/stores/passcode';
import { useSession, useViewer } from '@/stores/session';
import { useShorts } from '@/stores/shorts';
import { space } from '@/theme';
import type { Access } from '@/types/content';
import type { ShortCard } from '@/types/shorts';

export type ShortBlock = 'login' | 'plan' | 'age' | null;
const AGES = ['P', 'K', 'T13', 'T16', 'T18'];

/** Vì sao chưa phát được, hỏi theo thứ tự đăng nhập, quyền xem, mã khoá (FR-072-12). */
export function useShortBlock(card: ShortCard, access: Access): ShortBlock {
  const signedIn = useSession((s) => !!s.account);
  useSession((s) => s.account?.plan);
  const hasTrial = useShorts((s) => !!s.trial[card.id]);
  const isLocked = usePasscode(({ code, level, opened }) => !!code && !!level && !opened && AGES.indexOf(card.ageRating ?? 'P') >= AGES.indexOf(level));
  const { state } = entitlementOf(card.id, access, card.ageRating);
  if (state === 'LOGIN_REQUIRED') return 'login';
  if (state !== 'PLAYABLE' && !hasTrial) return 'plan';
  return isLocked && signedIn ? 'age' : null;
}

/**
 * Bảng trên ảnh của video chưa phát được. Khác MCAccessPanel ở chỗ khách cũng thấy bảng này, và nút Đóng chỉ có khi
 * còn tập vừa xem để về (FR-060-11).
 */
export function SFShortGate({ block, card, access, onClose }: { block: NonNullable<ShortBlock>; card: ShortCard; access: Access; onClose?: () => void }) {
  const open = useOpen();
  const viewer = useViewer();
  const left = useShorts((s) => s.trial[card.id]);
  const [shut, setShut] = useState(false);
  const [, redraw] = useState(0);
  const What = card.type === 'short' ? 'Video' : 'Phim';

  if (block === 'age') {
    return <Panel text={`Nội dung này có nhãn ${card.ageRating}. Nhập mã khoá để xem.`} buttons={<ELGlassButton label="Nhập mã" icon="lock" dense material="tinted" onPress={() => passAge(card.ageRating, () => {})} />} />;
  }
  const right = entitlementOf(card.id, access, card.ageRating);
  if (block === 'login') {
    const text = access === 'PLAN' ? `Đăng nhập để xem ${What.toLowerCase()} này. ${What} này cần gói.` : `${What} này dành cho người từ ${card.ageRating!.slice(1)} tuổi. Đăng nhập để xem.`;
    return <Panel text={text} buttons={<><ELGlassButton label="Đăng nhập để xem" dense material="tinted" onPress={open.login} />{onClose && <ELGlassButton label="Đóng" dense onMedia onPress={onClose} />}</>} />;
  }

  // Hết phút xem thử thì là màn chọn gói; đóng màn đó thì còn ảnh của tập và nút chính (FR-060-13).
  const isOver = left === 0;
  const now = isOver ? { ...right, state: 'PLAN_REQUIRED' as const, trialRemainingSec: 0, expiredPlan: null } : right;
  const { primary, secondary } = accessButtons(now, viewer, null);
  const retry = () => (recheck(), redraw((n) => n + 1));
  const press = () => (primary.action === 'retry' ? retry() : primary.action === 'trial' ? useShorts.setState((s) => ({ trial: { ...s.trial, [card.id]: right.trialRemainingSec ?? 0 }, untouched: 0 })) : open.access(primary.action, card.id, primary.planId));
  const close = isOver ? (shut ? undefined : () => setShut(true)) : onClose;
  return (
    <Panel
      text={isOver && shut ? undefined : accessMessage(now)}
      buttons={
        <>
          <ELGlassButton label={primary.label} dense material="tinted" onPress={press} />
          {isOver && !shut && right.isSoldInApp && <ELGlassButton label="Xem các gói khác" dense onMedia onPress={() => open.access('buy', card.id)} />}
          {secondary && <ELGlassButton label={secondary.label} dense onMedia onPress={() => open.access(secondary.action, card.id, secondary.planId)} />}
          {close && <ELGlassButton label="Đóng" dense onMedia onPress={close} />}
        </>
      }
    />
  );
}

function Panel({ text, buttons }: { text?: string; buttons: ReactNode }) {
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.box}>
      {text && <ELText variant="subheadline" weight="600" align="center" tone="object-onmedia" style={styles.text}>{text}</ELText>}
      <View style={styles.row}>{buttons}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[4], paddingHorizontal: space[6] },
  text: { maxWidth: 420 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2] },
});
