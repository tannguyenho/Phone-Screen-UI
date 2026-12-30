import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GlassToaster, toast } from '@/vendor/liquid-glass/glass-toast';
import type { ToastOptions } from './glass.types';
import './ELGlassSurface';

export function showToast({ title, text, kind = 'success', actionLabel, onAction }: ToastOptions) {
  // Mỗi lúc một thông báo, như trên iPhone: chồng hai cái thì hàng "Xoá hết" đè lên đầu trang.
  toast.dismiss();
  toast[kind](title, { description: text, duration: 5000, ...(actionLabel && { action: { label: actionLabel, onAction: () => onAction?.() } }) });
}

export function ELGlassToastHost() {
  const { top } = useSafeAreaInsets();
  // 60: nằm dưới đầu trang, để nút quay lại vẫn bấm được.
  return <GlassToaster side="top" align="center" title="Thông báo" labels={{ less: 'Thu gọn', clear: 'Xoá hết' }} gather={false} offset={top + 60} className="mytv-toast" />;
}
