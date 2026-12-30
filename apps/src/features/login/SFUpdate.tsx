import { Linking, StyleSheet, View } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSurface } from '@/components/ELGlassSurface';
import { ELImage } from '@/components/ELImage';
import { ELText } from '@/components/ELText';
import { useLayout } from '@/hooks/useLayout';
import { colors, MAX_FORM, space } from '@/theme';
import { SFPosterWall } from './SFPosterWall';
import { callHotline } from './useSignInFlow';

/** Màn chặn cả app khi bản đang cài quá cũ (NFR-28). Không có lối đóng. */
export function SFUpdate() {
  const { height } = useLayout();
  return (
    <View style={styles.page}>
      <SFPosterWall height={height * 0.7} />
      <ELGlassSurface kind="panel" rounded="sheet" style={styles.panel}>
        <ELImage source="brand/mytv-mark" ratio={100 / 96} fit="contain" alt="MyTV" style={styles.logo} />
        <ELText variant="title3" align="center" heading>{'Bản MyTV này đã quá\u00a0cũ. Cập\u00a0nhật\u00a0để\u00a0xem\u00a0tiếp.'}</ELText>
        <View style={styles.actions}>
          <ELGlassButton label="Cập nhật" material="tinted" size="lg" fullWidth onPress={() => void Linking.openURL('itms-apps://apps.apple.com')} />
          <ELGlassButton label="Gọi tổng đài" icon="phone" size="lg" quiet fullWidth onPress={callHotline} />
        </View>
      </ELGlassSurface>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space[4], backgroundColor: colors['bg-layer-1'] },
  panel: { width: '100%', maxWidth: MAX_FORM - space[12], alignItems: 'center', gap: space[5], padding: space[6] },
  logo: { height: 72 },
  actions: { alignSelf: 'stretch', gap: space[3] },
});
