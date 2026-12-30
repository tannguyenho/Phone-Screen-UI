import { StyleSheet } from 'react-native';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { deviceKind } from '@/features/login/deviceKind';
import { startsAt } from '@/lib/format';
import { space } from '@/theme';
import { ask } from '@/stores/ask';
import type { Device } from '@/types/account';

/** Các thiết bị đang đăng nhập, máy này đứng đầu và không có nút Gỡ (FR-010-05). `busy` là id đang gỡ, hoặc "all". */
export function SFDeviceList({ items, busy, onRemove }: { items: Device[]; busy: string | null; onRemove: (device: Device, name: string) => void }) {
  return (
    <MCRowGroup>
      {items.map((device) => {
        const kind = deviceKind[device.type];
        const name = device.name ?? kind.label;
        const confirm = () => ask({ title: `Gỡ "${name}" khỏi tài khoản?`, text: 'Thiết bị này phải đăng nhập lại mới xem tiếp được.', confirmLabel: 'Gỡ', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => onRemove(device, name) });
        return (
          <MCRow
            key={device.id}
            icon={kind.icon}
            label={name}
            description={device.isCurrent ? kind.label : `${device.name ? `${kind.label}, dùng` : 'Dùng'} ${startsAt(device.lastUsedAt)}`}
            end={device.isCurrent ? <ELText tone="object-secondary" style={styles.current}>Máy này</ELText> : <ELGlassButton label="Gỡ" accessibilityLabel={`Gỡ ${name}`} dense quiet style={styles.remove} loading={busy === device.id} disabled={!!busy && busy !== device.id} onPress={confirm} />}
          />
        );
      })}
    </MCRowGroup>
  );
}

const styles = StyleSheet.create({ remove: { alignSelf: 'center' }, current: { paddingVertical: space[2] } });
