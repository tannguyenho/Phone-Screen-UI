import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { sendFeedback } from '@/api/support';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { showToast } from '@/components/ELGlassToast';
import { SFNote } from '@/features/login/SFNote';
import { space } from '@/theme';

/** Bảng Gửi góp ý. Gửi hỏng thì chữ đã gõ còn nguyên. */
export function SFFeedback({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [text, setText] = useState('');
  const [withDevice, setWithDevice] = useState(true);
  const [state, setState] = useState<'idle' | 'empty' | 'busy' | 'failed'>('idle');
  const send = async () => {
    if (!text.trim()) return setState('empty');
    setState('busy');
    try {
      await sendFeedback(text.trim(), withDevice);
    } catch {
      return setState('failed');
    }
    setText('');
    setState('idle');
    onClose();
    showToast({ title: 'Đã gửi góp ý. Cảm ơn bạn.', kind: 'success' });
  };
  return (
    <ELGlassSheet visible={visible} title="Gửi góp ý" onClose={onClose} footer={<ELGlassButton label="Gửi" material="tinted" size="lg" fullWidth loading={state === 'busy'} onPress={() => void send()} />}>
      <View style={styles.form}>
        <ELGlassInput label="Góp ý của bạn" value={text} onChangeText={(t) => (setText(t), setState('idle'))} placeholder="Ví dụ phụ đề bị trễ" maxLength={500} error={state === 'empty' ? 'Nhập góp ý trước khi gửi.' : undefined} disabled={state === 'busy'} />
        <ELGlassCheckbox label="Kèm thông tin máy" description="Phiên bản app, bản iOS, loại máy và mã lỗi gần nhất." checked={withDevice} onChange={setWithDevice} />
        {state === 'failed' && <SFNote text="Chưa gửi được góp ý. Kiểm tra mạng rồi bấm Gửi lại." />}
      </View>
    </ELGlassSheet>
  );
}

const styles = StyleSheet.create({ form: { gap: space[4] } });
