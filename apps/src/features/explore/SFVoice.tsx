import { useEffect, useRef, useState } from 'react';
import { Animated, Linking, Platform, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon } from '@/components/ELIcon';
import { ELText } from '@/components/ELText';
import { useReduceMotion } from '@/hooks/useA11y';
import { ask } from '@/stores/ask';
import { exploreDemo, useMic } from '@/stores/search';
import { colors, radius, space } from '@/theme';

type State = 'listening' | 'silent' | 'offline' | 'call' | 'error';
const PROBLEMS: Record<Exclude<State, 'listening'>, string> = {
  silent: 'Chưa nghe rõ. Bạn nói lại nhé.',
  offline: 'Không có kết nối mạng nên chưa nghe được.',
  call: 'Micro đang dùng cho cuộc gọi.',
  error: 'Chưa tìm bằng giọng nói được lúc này.',
};
/** Chưa nối dịch vụ nhận giọng nói: nghe giả 2 giây rồi ra từng chữ này. */
const SAMPLE = ['hậu', 'duệ', 'mặt', 'trời'];

/** Một lượt tìm bằng giọng nói (F-026): giải thích lần đầu, nghe, im lặng 2 giây thì tìm. */
export function useVoice({ onWords, onSubmit }: { onWords: (text: string) => void; onSubmit: (text: string) => void }) {
  const [state, setState] = useState<State | null>(null);
  const [heard, setHeard] = useState('');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = () => timers.current.splice(0).forEach(clearTimeout);
  useEffect(() => stop, []);

  const finish = (text: string) => {
    stop();
    // Chưa nghe được chữ nào mà bấm Xong thì coi như không nghe rõ (FR-026-10).
    if (!text) return setState('silent');
    setState(null);
    onSubmit(text);
  };
  const listen = () => {
    stop();
    setHeard('');
    const { mic } = exploreDemo;
    if (mic === 'offline' || mic === 'call' || mic === 'error') return setState(mic);
    setState('listening');
    const later = (ms: number, then: () => void) => timers.current.push(setTimeout(then, ms));
    if (mic === 'silent') return later(5000, () => setState('silent'));
    SAMPLE.forEach((_, at) => later(2000 + at * 350, () => setHeard(SAMPLE.slice(0, at + 1).join(' '))));
    later(2000 + SAMPLE.length * 350 + 2000, () => finish(SAMPLE.join(' ')));
  };
  const start = () => {
    if (exploreDemo.mic === 'denied') return ask({ title: 'MyTV cần micro và nhận giọng nói để tìm bằng giọng nói.', confirmLabel: 'Mở Cài đặt', cancelLabel: 'Đóng', onConfirm: () => void (Platform.OS !== 'web' && Linking.openSettings()) });
    if (useMic.getState().isAllowed) return listen();
    ask({
      title: 'Tìm bằng giọng nói',
      text: 'MyTV cần dùng micro và nhận giọng nói để nghe từ khoá bạn muốn tìm. MyTV không lưu đoạn ghi âm.',
      confirmLabel: 'Tiếp tục',
      onConfirm: () => {
        useMic.setState({ isAllowed: true });
        listen();
      },
    });
  };
  // Huỷ thì không tìm, chữ đã nghe được vẫn nằm trong ô (FR-026-08).
  const cancel = () => {
    stop();
    setState(null);
    if (heard) onWords(heard);
  };
  return { state, heard, start, listen, cancel, finish: () => finish(heard) };
}

export function SFVoice({ state, heard, listen, cancel, finish }: ReturnType<typeof useVoice>) {
  // Giữ nội dung cũ trong lúc bảng trượt xuống.
  const last = useRef<State>('listening');
  if (state) last.current = state;
  const shown = last.current;
  const isListening = shown === 'listening';
  return (
    <ELGlassSheet
      visible={!!state}
      title="Tìm bằng giọng nói"
      onClose={cancel}
      footer={
        <View style={styles.foot}>
          <View style={styles.half}><ELGlassButton label={isListening ? 'Huỷ' : 'Đóng'} size="lg" fullWidth onPress={cancel} /></View>
          {shown !== 'call' && <View style={styles.half}><ELGlassButton label={isListening ? 'Xong' : 'Thử lại'} size="lg" material="tinted" fullWidth onPress={isListening ? finish : listen} /></View>}
        </View>
      }
    >
      <View style={styles.box}>
        {isListening ? <Wave isLoud={!!heard} /> : <View style={styles.mark}><ELIcon name={shown === 'offline' ? 'offline' : 'mic'} size={40} tone="object-secondary" /></View>}
        <View accessibilityLiveRegion="polite" style={styles.words}>
          {isListening && heard ? <ELText variant="title2" align="center">{heard}</ELText> : <ELText align="center">{isListening ? 'Đang nghe. Nói tên phim, kênh hoặc diễn viên.' : PROBLEMS[shown]}</ELText>}
        </View>
      </View>
    </ELGlassSheet>
  );
}

const BARS = [18, 34, 56, 40, 64, 40, 56, 34, 18];

/** Sóng âm theo tiếng nói. Bật Giảm chuyển động thì là biểu tượng micro đứng yên (FR-026-04). */
function Wave({ isLoud }: { isLoud: boolean }) {
  const still = useReduceMotion();
  const [beat] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (still) return;
    const loop = Animated.loop(Animated.sequence([Animated.timing(beat, { toValue: 1, duration: 420, useNativeDriver: true }), Animated.timing(beat, { toValue: 0, duration: 420, useNativeDriver: true })]));
    loop.start();
    return () => loop.stop();
  }, [still, beat]);
  if (still) return <View style={styles.mark}><ELIcon name="mic" size={40} filled /></View>;
  const low = isLoud ? 0.45 : 0.2;
  const high = isLoud ? 1 : 0.4;
  return (
    <View aria-hidden style={styles.mark}>
      {BARS.map((height, at) => <Animated.View key={at} style={[styles.bar, { height, transform: [{ scaleY: beat.interpolate({ inputRange: [0, 1], outputRange: at % 2 ? [high, low] : [low, high] }) }] }]} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', gap: space[4], paddingVertical: space[5] },
  mark: { height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  bar: { width: 6, borderRadius: radius.pill, backgroundColor: colors['object-primary'] },
  words: { minHeight: 60, justifyContent: 'center', paddingHorizontal: space[4] },
  foot: { flexDirection: 'row', flexWrap: 'wrap', gap: space[2] },
  half: { flexGrow: 1, flexBasis: 140 },
});
