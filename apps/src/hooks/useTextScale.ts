import { useWindowDimensions } from 'react-native';
import { type } from '@/theme';

/** Hệ số cỡ chữ người dùng đặt trong iOS. Bản web nhân sẵn vào `type` khi chụp với `--text`. */
export function useTextScale() {
  return useWindowDimensions().fontScale * (type.body.fontSize / 17);
}
