import { StyleSheet, View } from 'react-native';
import { space } from '@/theme';
import { ELGlassButton } from './ELGlassButton';
import { ELIcon, type IconName } from './ELIcon';
import { ELText } from './ELText';

type Action = { label: string; onPress: () => void };
export type MCStateProps = {
  icon: IconName;
  /** Nguyên văn câu trong tài liệu. */
  text: string;
  action?: Action;
  secondary?: Action;
  /** Gọn trong một dải, thay vì cả trang. */
  inline?: boolean;
  onMedia?: boolean;
};

/** Màn trống, lỗi, mất mạng. Lỗi được VoiceOver đọc ngay khi hiện. */
export function MCState({ icon, text, action, secondary, inline, onMedia }: MCStateProps) {
  return (
    <View accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.box, inline ? styles.inline : styles.page]}>
      <ELIcon name={icon} size={inline ? 24 : 40} tone={onMedia ? 'object-onmedia_secondary' : 'object-secondary'} />
      <ELText align="center" tone={onMedia ? 'object-onmedia' : 'object-primary'} style={styles.text}>{text}</ELText>
      {(action || secondary) && (
        <View style={styles.row}>
          {action && <ELGlassButton label={action.label} onPress={action.onPress} onMedia={onMedia} />}
          {secondary && <ELGlassButton label={secondary.label} onPress={secondary.onPress} onMedia={onMedia} />}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center', gap: space[3], paddingHorizontal: space[6] },
  page: { flex: 1, minHeight: 320, paddingVertical: space[10] },
  inline: { paddingVertical: space[6] },
  text: { maxWidth: 420 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2], marginTop: space[1] },
});
