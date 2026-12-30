import { StyleSheet, View } from 'react-native';
import { ELField } from '@/components/ELField';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import { SFLink } from './SFLink';

/** Ô đồng ý ở màn Nhập tài khoản, và hai tài liệu đọc được trước khi tích. */
export function SFTerms({ checked, onChange, error }: { checked: boolean; onChange: (checked: boolean) => void; error?: string }) {
  const { push } = useOpen();
  return (
    <ELField error={error} style={styles.box}>
      <ELGlassCheckbox label="Tôi đồng ý với điều khoản của MyTV." checked={checked} onChange={onChange} />
      <View style={styles.links}>
        <SFLink small label="Điều khoản sử dụng" onPress={() => push('/legal/[doc]', { doc: 'terms' })} />
        <SFLink small label="Chính sách bảo mật" onPress={() => push('/legal/[doc]', { doc: 'privacy' })} />
      </View>
    </ELField>
  );
}

const styles = StyleSheet.create({
  box: { gap: 0 },
  links: { flexDirection: 'row', flexWrap: 'wrap', columnGap: space[4], paddingLeft: 36, marginTop: -space[3] },
});
