import { Ellipse, G, Path, Svg } from 'react-native-svg';

/** Mũi tên vòng có số 10 ở giữa, cho nút lùi và tới 10 giây. Phosphor không có hình này. */
function SkipIcon({ size, color, back }: { size?: number | string; color?: unknown; back?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color as string} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <G transform={back ? undefined : 'translate(24 0) scale(-1 1)'}>
        <Path d="M4.6 7.4A9 9 0 1 0 12 3.5H8.4" />
        <Path d="M10.8 1.1 8.2 3.5l2.6 2.4" />
      </G>
      <Path d="m8.6 10.9 1.6-1.1v5.6" />
      <Ellipse cx={14.1} cy={12.6} rx={1.8} ry={2.8} />
    </Svg>
  );
}

type Props = { size?: number | string; color?: unknown };
export const Rewind10Icon = (props: Props) => <SkipIcon {...props} back />;
export const Forward10Icon = (props: Props) => <SkipIcon {...props} />;
