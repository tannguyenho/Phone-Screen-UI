import { Pressable, StyleSheet, View } from 'react-native';
import { ELAvatar } from '@/components/ELAvatar';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCLoad } from '@/components/MCLoad';
import { useLayout } from '@/hooks/useLayout';
import type { Load } from '@/hooks/useLoad';
import { colors, radius, space } from '@/theme';
import type { Avatar } from '@/types/profiles';

const SIZE = 88;

/** Bảng chọn ảnh đại diện (FR-013-05). */
export function SFAvatarSheet({ visible, load, value, onChange, onClose }: { visible: boolean; load: Load<Avatar[]>; value: number; onChange: (id: number) => void; onClose: () => void }) {
  // iPad xếp nhiều cột hơn iPhone.
  const grid = [styles.grid, !useLayout().wide && styles.narrow];
  return (
    <ELGlassSheet visible={visible} title="Chọn ảnh đại diện" onClose={onClose}>
      <MCLoad load={load} inline errorText="Chưa tải được ảnh đại diện." skeleton={<View style={grid}>{Array.from({ length: 6 }, (_, i) => <ELSkeleton key={i} width={SIZE} height={SIZE} rounded="pill" style={styles.wait} />)}</View>}>
        {(avatars) => (
          <View accessibilityRole="radiogroup" style={grid}>
            {avatars.map(({ id, name }) => (
              <Pressable
                key={id}
                accessibilityRole="radio"
                accessibilityLabel={name}
                accessibilityState={{ checked: id === value }}
                onPress={() => {
                  onChange(id);
                  onClose();
                }}
                style={({ pressed }) => [styles.one, id === value && styles.on, pressed && styles.pressed]}
              >
                <ELAvatar avatar={id} size={SIZE} />
                {id === value && <View style={styles.check}><ELIcon name="check" size={18} tone="object-inverse" /></View>}
              </Pressable>
            ))}
          </View>
        )}
      </MCLoad>
    </ELGlassSheet>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space[2], paddingVertical: space[2] },
  narrow: { maxWidth: 340, alignSelf: 'center' },
  wait: { margin: 6 },
  one: { padding: 3, borderWidth: 3, borderColor: 'transparent', borderRadius: radius.pill },
  on: { borderColor: colors['border-selected'] },
  check: { position: 'absolute', right: 0, bottom: 0, width: 30, height: 30, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors['bg-inverse'] },
  pressed: { opacity: 0.7 },
});
