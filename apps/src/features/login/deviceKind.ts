import type { IconName } from '@/components/ELIcon';
import type { DeviceType } from '@/types/auth';

/** Icon và tên loại máy. Máy không có tên thì gọi theo loại (FR-010-09). */
export const deviceKind: Record<DeviceType, { icon: IconName; label: string }> = {
  PHONE: { icon: 'phone-device', label: 'Điện thoại' },
  TABLET: { icon: 'tablet', label: 'Máy tính bảng' },
  TV: { icon: 'tv', label: 'TV' },
  WEB: { icon: 'laptop', label: 'Website' },
};
