import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { Load } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { isPlayable, useDownloads } from '@/stores/downloads';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import { ELText } from './ELText';
import { MCState, type MCStateProps } from './MCState';

export type MCLoadProps<T> = {
  load: Load<T>;
  /** Khung chờ cùng bố cục với nội dung thật. */
  skeleton: ReactNode;
  /** Câu lỗi riêng của phần này. */
  errorText?: string;
  missingText?: string;
  /** Câu mất mạng riêng của phần này. Không có thì cả trang nhắc tới nội dung đã tải khi hồ sơ có bản tải (TB-043-09). */
  offlineText?: string;
  /** Trả về màn trống khi dữ liệu rỗng. */
  empty?: (data: T) => Omit<MCStateProps, 'inline' | 'onMedia'> | null | false;
  inline?: boolean;
  onMedia?: boolean;
  children: (data: T) => ReactNode;
};

/** Chọn đúng một trong các trạng thái: đang tải, tải lâu, lỗi, mất mạng, đã gỡ, trống, có dữ liệu. */
export function MCLoad<T>({ load, skeleton, errorText = 'Chưa tải được trang này. Thử lại sau ít phút.', missingText = 'Nội dung này không còn trên MyTV.', offlineText, empty, inline, onMedia, children }: MCLoadProps<T>) {
  const open = useOpen();
  const guest = useViewer() === 'guest';
  const kept = useDownloads((s) => s.items.some(isPlayable)) && !guest && !inline;
  const retry = { label: 'Thử lại', onPress: () => void load.reload() };
  const downloads = guest || inline ? undefined : { label: 'Mở Tải xuống', onPress: () => open.push('/downloads') };
  if (load.data !== null) {
    const none = empty?.(load.data);
    return none ? <MCState {...none} inline={inline} onMedia={onMedia} /> : children(load.data);
  }
  if (load.status === 'offline') {
    return <MCState icon="offline" text={offlineText ?? (kept ? 'Không có kết nối mạng. Bạn vẫn xem được nội dung đã tải.' : 'Không có kết nối mạng. Kiểm tra Wi-Fi hoặc dữ liệu di động.')} action={retry} secondary={downloads} inline={inline} onMedia={onMedia} />;
  }
  if (load.status === 'error') return <MCState icon="warning" text={errorText} action={retry} secondary={downloads} inline={inline} onMedia={onMedia} />;
  if (load.status === 'missing') return <MCState icon="info" text={missingText} action={{ label: 'Quay lại', onPress: open.back }} inline={inline} onMedia={onMedia} />;
  return (
    <View accessible accessibilityLabel="Đang tải" accessibilityState={{ busy: true }}>
      {load.status === 'slow' && !inline && (
        <View style={{ padding: space[4] }}>
          <ELText variant="footnote" align="center" tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'}>Đang tải lâu hơn bình thường.</ELText>
        </View>
      )}
      {skeleton}
    </View>
  );
}
