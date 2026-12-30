import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

function useSetting(read: () => Promise<boolean>, event: 'reduceMotionChanged' | 'reduceTransparencyChanged' | 'screenReaderChanged') {
  const [on, setOn] = useState(false);
  useEffect(() => {
    read().then(setOn);
    const sub = AccessibilityInfo.addEventListener(event, setOn);
    return () => sub?.remove();
  }, [read, event]);
  return on;
}

/** iOS đang bật Giảm chuyển động: không gì tự chạy hay trượt, chỉ mờ dần (NFR-15). */
export const useReduceMotion = () => useSetting(AccessibilityInfo.isReduceMotionEnabled, 'reduceMotionChanged');
/** iOS đang bật Giảm độ trong suốt: kính thành nền đặc (NFR-15). */
export const useReduceTransparency = () => useSetting(AccessibilityInfo.isReduceTransparencyEnabled, 'reduceTransparencyChanged');
// Trình duyệt không cho biết có trình đọc màn hình hay không, và react-native-web luôn trả về có.
const readerOn = () => (Platform.OS === 'web' ? Promise.resolve(false) : AccessibilityInfo.isScreenReaderEnabled());
/** VoiceOver đang bật. */
export const useScreenReader = () => useSetting(readerOn, 'screenReaderChanged');
