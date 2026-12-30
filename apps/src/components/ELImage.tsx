import { Image, type ImageContentFit } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius } from '@/theme';
import { images, type ImageKey } from './images';

export type ELImageProps = {
  /** Khoá ảnh có sẵn (images.ts) hoặc địa chỉ ảnh trên mạng. */
  source: string;
  /** Rộng chia cao. Bỏ trống khi style đã có chiều cao. */
  ratio?: number;
  rounded?: keyof typeof radius | 'none';
  fit?: ImageContentFit;
  /** Có nội dung thì VoiceOver đọc; bỏ trống là ảnh trang trí. */
  alt?: string;
  /** Độ nhoè, cho ảnh làm nền. */
  blur?: number;
  style?: StyleProp<ViewStyle>;
};

// Poster dọc nằm trong khung ngang thì giữ phần trên, nơi có mặt nhân vật.
const FACES = { top: '20%', left: '50%' } as const;

/** Ảnh có nền chờ. Ảnh hỏng thì còn nền trơn, bố cục không nhảy. */
export function ELImage({ source, ratio, rounded = 'none', fit = 'cover', alt, blur, style }: ELImageProps) {
  const [failed, setFailed] = useState(false);
  const local = images[source as ImageKey];
  return (
    <View
      accessible={!!alt}
      accessibilityRole={alt ? 'image' : undefined}
      accessibilityLabel={alt}
      style={[styles.box, fit === 'cover' && styles.fill, ratio ? { aspectRatio: ratio } : null, rounded !== 'none' && { borderRadius: radius[rounded] }, style]}
    >
      {!failed && <Image source={local ?? source} contentFit={fit} contentPosition={source.startsWith('poster/') ? FACES : undefined} transition={local ? 0 : 150} blurRadius={blur} onError={() => setFailed(true)} style={StyleSheet.absoluteFill} accessible={false} />}
    </View>
  );
}

const styles = StyleSheet.create({ box: { overflow: 'hidden' }, fill: { backgroundColor: colors['bg-skeleton'] } });
