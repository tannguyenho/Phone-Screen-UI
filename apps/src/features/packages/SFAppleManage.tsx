import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { openPlan, planOf, priceOf } from '@/api/plans';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { ELIcon } from '@/components/ELIcon';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELText } from '@/components/ELText';
import { SFNote, type Note } from '@/features/login/SFNote';
import { callHotline } from '@/features/login/useSignInFlow';
import { fullDate, price } from '@/lib/format';
import { demo } from '@/stores/demo';
import { buyDemo, usePurchase } from '@/stores/purchase';
import { colors, radius, space } from '@/theme';
import type { Period, Subscription } from '@/types/plans';
import { EACH, mid } from './words';

const CHOICES: [planId: string, period: Period][] = [['plan_vip_max', 'MONTH_1'], ['plan_vip', 'MONTH_1'], ['plan_vip', 'DAY_7'], ['plan_basic', 'MONTH_1']];

/**
 * Phần Gói đăng ký của Apple (F-069), bản mô phỏng.
 * Chỗ này sẽ thay bằng StoreKit: `AppStore.showManageSubscriptions(in:)` mở phần thật của Apple ngay trên app.
 * Lý do không mở được thì hiện thành bảng có Thử lại (ER-069-01, 02, 04).
 */
export function SFAppleManage({ item, visible, onOpen, onClose, reload }: { item: Subscription; visible: boolean; onOpen: () => void; onClose: () => void; reload: () => Promise<void> }) {
  const { set } = usePurchase();
  const [note, setNote] = useState<Note | null>(null);
  const until = fullDate(item.expiresAt);
  const retry = { label: 'Thử lại', icon: 'refresh', onPress: onOpen } as const;
  const failed: Note | null =
    demo.net === 'offline' ? { text: 'Không có kết nối mạng. Cần có mạng để mở phần Gói đăng ký.', actions: [retry] }
    : buyDemo.state === 'noopen' ? { text: 'Chưa mở được phần Gói đăng ký của Apple. Bạn cũng huỷ được trong Cài đặt của iOS: bấm tên bạn, chọn Gói đăng ký, chọn MyTV.', actions: [retry] }
    : buyDemo.state === 'otherapple' ? { text: 'Gói này mua bằng một Tài khoản Apple khác. Huỷ trên máy đang dùng Tài khoản Apple đó.', actions: [{ label: 'Gọi tổng đài', icon: 'phone', onPress: callHotline }] }
    : null;

  /** Phần của Apple đóng lại: lấy trạng thái mới rồi báo kết quả (FR-069-04). */
  const change = async (apply: () => void, message: string) => {
    onClose();
    setNote({ kind: 'busy', text: 'Đang cập nhật trạng thái gói.' });
    await new Promise((done) => setTimeout(done, 900));
    if (buyDemo.state === 'stale') return setNote({ text: 'Chưa cập nhật được trạng thái gói. Thay đổi bạn vừa làm với Apple vẫn được giữ.', actions: [{ label: 'Thử lại', icon: 'refresh', onPress: () => void ((buyDemo.state = ''), change(apply, message)) }] });
    apply();
    await reload();
    setNote(null);
    showToast({ title: message });
  };
  const pick = (planId: string, period: Period) => {
    const plan = planOf(planId)!;
    const up = plan.rank > (planOf(item.planId)?.rank ?? 0);
    void change(() => openPlan(planId, period), up ? `Đã mở ${mid(plan.name)}.` : `Đã đổi. ${plan.name} bắt đầu từ ngày ${until}.`);
  };

  return (
    <>
      {note && <SFNote {...note} />}
      <ELGlassSheet visible={visible} title="Gói đăng ký" onClose={onClose}>
        <View style={styles.body}>
          {failed ? <SFNote {...failed} /> : (
            <>
              <View style={styles.apple}>
                <ELIcon name="apple" size={16} filled tone="object-secondary" />
                <ELText variant="footnote" tone="object-secondary" style={styles.text}>Đây là phần của Apple. Bản xem thử chỉ mô phỏng, không đổi gói thật.</ELText>
              </View>
              <View style={styles.box}>
                {CHOICES.map(([id, period]) => {
                  const now = id === item.planId && period === item.period;
                  return <ELOptionRow key={id + period} label={planOf(id)!.name} description={`${price(priceOf(id, period)!)} ${EACH[period]}`} selected={now} disabled={now} onPress={() => pick(id, period)} />;
                })}
              </View>
              <View style={styles.box}>
                {item.autoRenew
                  ? <ELOptionRow label="Huỷ gói" destructive onPress={() => void change(() => set({ autoRenew: false, next: null }), `Đã tắt gia hạn, dùng tới ngày ${until}.`)} />
                  : <ELOptionRow label="Bật lại gia hạn" icon="refresh" onPress={() => void change(() => set({ autoRenew: true }), `Đã bật lại gia hạn. Kỳ kế tiếp trừ tiền ngày ${until}.`)} />}
              </View>
            </>
          )}
        </View>
      </ELGlassSheet>
    </>
  );
}

const styles = StyleSheet.create({
  body: { gap: space[3] },
  apple: { flexDirection: 'row', gap: space[2] },
  text: { flex: 1 },
  box: { paddingHorizontal: space[4], paddingVertical: space[1], borderRadius: radius.card, backgroundColor: colors['bg-layer-3'] },
});
