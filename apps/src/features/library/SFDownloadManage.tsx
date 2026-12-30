import { StyleSheet, View } from 'react-native';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELText } from '@/components/ELText';
import { downloadStatus, isExpired, size, type Download } from '@/stores/downloads';
import { space } from '@/theme';
import { expiredText, nameOf, useDownloadActions } from './useDownloadActions';

/** Bảng các việc làm được với một bản tải: tạm dừng, tiếp tục, huỷ, gia hạn, xoá. */
export function SFDownloadManage({ item, onClose }: { item: Download | null; onClose: () => void }) {
  const { actionsOf } = useDownloadActions();
  return (
    <ELGlassSheet visible={!!item} title={item ? nameOf(item) : ''} onClose={onClose}>
      {item && (
        <>
          <View style={styles.words}>
            <ELText variant="subheadline">{isExpired(item) ? expiredText(item) : downloadStatus(item)}</ELText>
            <ELText variant="footnote" tone="object-secondary">{[item.episode && item.title, `${item.height}p`, size(item.sizeMb)].filter(Boolean).join(' · ')}</ELText>
          </View>
          {actionsOf(item).map(({ key, label, icon, destructive, onPress }) => (
            <ELOptionRow key={key} label={label} icon={icon} destructive={destructive} onPress={() => (onClose(), onPress())} />
          ))}
        </>
      )}
    </ELGlassSheet>
  );
}

const styles = StyleSheet.create({ words: { gap: space[1], paddingBottom: space[2] } });
