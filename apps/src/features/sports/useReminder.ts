import { showToast } from '@/components/ELGlassToast';
import { useOpen } from '@/hooks/useOpen';
import { startsAt, time } from '@/lib/format';
import { ask } from '@/stores/ask';
import { useLibrary } from '@/stores/library';
import type { MatchEvent } from '@/types/sports';

/** Đặt hoặc bỏ nhắc một trận (F-037). Mọi nút chuông của Thể thao dùng chung trạng thái này. */
export function useReminder(event: MatchEvent) {
  const open = useOpen();
  const on = useLibrary((s) => s.reminders.includes(event.id));
  const change = useLibrary((s) => s.toggle);
  const toggle = () => {
    const left = Math.ceil((new Date(event.startAt).getTime() - Date.now()) / 60_000);
    if (!on && left < 5) return ask({ title: `${event.title} bắt đầu lúc ${time(event.startAt)}, chỉ còn ${Math.max(1, left)} phút.`, confirmLabel: 'Mở trận', cancelLabel: 'Đóng', onConfirm: () => open.content({ id: event.id, type: 'event' }) });
    showToast(change('reminders', event.id) ? { title: 'Đã đặt nhắc.', text: `MyTV báo bạn trước giờ bắt đầu: ${startsAt(event.startAt)}.` } : { title: 'Đã bỏ nhắc.' });
  };
  return { on, toggle };
}
