import { create } from 'zustand';
import type { NextPlan, PendingPurchase, Period, Transaction } from '@/types/plans';
import { useSession } from './session';

const query = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);

/**
 * Kịch bản xem thử của phần gói, đọc từ địa chỉ của bản web như src/stores/demo.ts:
 *   result=  kết quả từ Apple: ok, pending (chờ duyệt), cancel, error, blocked (máy chặn mua), offline (mất mạng lúc trả tiền),
 *            late (MyTV ghi nhận chậm), long (chậm quá 10 phút)
 *   state=   gói:       basic, top (gói cao nhất), noprice, nochannels, changed (gói vừa đổi)
 *            Apple:     other (giữ gói của tài khoản khác), deleted (của tài khoản đã xoá), found (có gói để khôi phục)
 *            quản lý:   off (đã tắt gia hạn), soon (còn 3 ngày), grace (chờ thanh toán), refunded, pending, processing, next (sắp đổi gói),
 *                       website, store, contract, many, nohistory (lịch sử lỗi)
 *            huỷ:       noopen (không mở được phần của Apple), otherapple, stale (chưa cập nhật được)
 */
export const buyDemo = { result: query.get('result') ?? 'ok', state: query.get('state') ?? '' };

type Purchase = {
  autoRenew: boolean;
  period: Period;
  next: NextPlan | null;
  pending: PendingPurchase | null;
  /** Giao dịch mới trong lần mở app này. */
  history: Transaction[];
  set: (next: Partial<Omit<Purchase, 'set'>>) => void;
};

const FRESH = { autoRenew: true, period: 'MONTH_1', next: null, pending: null, history: [] } as const;

export const usePurchase = create<Purchase>((set) => ({ ...FRESH, history: [], set: (next) => set(next) }));

// Đổi tài khoản thì bỏ mọi thứ của tài khoản cũ.
useSession.subscribe((now, before) => {
  if (now.account?.id !== before.account?.id) usePurchase.setState({ ...FRESH, history: [] });
});
