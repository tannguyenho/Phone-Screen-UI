import { useCallback, useEffect } from 'react';
import { isSettled, openPlan } from '@/api/plans';
import { showToast } from '@/components/ELGlassToast';
import { SFNote } from '@/features/login/SFNote';
import { callHotline } from '@/features/login/useSignInFlow';
import { timeOnDate } from '@/lib/format';
import { buyDemo } from '@/stores/purchase';
import type { PendingPurchase } from '@/types/plans';
import { mid } from './words';

const TEN_MINUTES = 600_000;

/** Lượt mua chưa xong: chờ duyệt, MyTV chưa ghi nhận, hoặc chưa rõ kết quả. Hai loại sau tự kiểm lại mỗi 5 giây (FR-067-11). */
export function SFWaiting({ pending, onDone }: { pending: PendingPurchase; onDone?: () => void }) {
  const { status, planId, planName, period, createdAt, transactionCode } = pending;
  const approval = status === 'PENDING_APPROVAL';
  const check = useCallback(async () => {
    if (!(await isSettled().catch(() => false))) return;
    openPlan(planId, period);
    showToast({ title: `MyTV đã nhận thanh toán. ${planName} đã mở.` });
    onDone?.();
  }, [planId, planName, period, onDone]);
  useEffect(() => {
    if (approval) return;
    const timer = setInterval(() => void check(), 5000);
    return () => clearInterval(timer);
  }, [approval, check]);

  if (approval) return <SFNote kind="info" text={`Chờ duyệt: yêu cầu mua ${mid(planName)} gửi lúc ${timeOnDate(createdAt)}. Người quản lý gia đình duyệt xong thì gói tự mở.`} />;
  if (status === 'UNKNOWN') return <SFNote kind="busy" text="Chưa rõ thanh toán đã xong chưa. App đang kiểm tra với Apple, bạn đừng mua lại." />;
  const long = buyDemo.result === 'long' || Date.now() - Date.parse(createdAt) > TEN_MINUTES;
  return (
    <SFNote
      kind="busy"
      text={`Apple đã nhận thanh toán. MyTV đang mở gói, bạn không cần mua lại.${long ? ` Mã giao dịch: ${transactionCode}.` : ''}`}
      actions={[{ label: 'Kiểm tra lại', icon: 'refresh', onPress: () => void check() }, ...(long ? [{ label: 'Gọi tổng đài', icon: 'phone', onPress: callHotline } as const] : [])]}
    />
  );
}
