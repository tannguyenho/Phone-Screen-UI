import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { getPlanChannels } from '@/api/plans';
import { ELGlassSearch } from '@/components/ELGlassSearch';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELIcon } from '@/components/ELIcon';
import { ELImage } from '@/components/ELImage';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { plain } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { Plan, PlanChannel } from '@/types/plans';
import { mid } from './words';

/** Danh sách kênh đầy đủ của gói, tìm được không cần dấu (FR-066-09). */
export function SFChannels({ plan, contentId, visible, onClose }: { plan: Plan; contentId?: string; visible: boolean; onClose: () => void }) {
  const open = useOpen();
  const [text, setText] = useState('');
  const load = useLoad(() => getPlanChannels(plan.id), [plan.id]);
  const wanted = plain(text.trim());
  const match = (channel: PlanChannel) => plain(channel.name).includes(wanted);
  return (
    <ELGlassSheet visible={visible} title={`${plan.channelCount} kênh của ${mid(plan.name)}`} onClose={onClose}>
      <View style={styles.body}>
        <ELGlassSearch value={text} onChangeText={setText} placeholder="Tìm kênh" />
        <MCLoad load={load} inline errorText="Chưa tải được danh sách kênh của gói này." skeleton={<View style={styles.body}>{[1, 2, 3, 4, 5].map((key) => <ELSkeleton key={key} height={40} />)}</View>}>
          {({ groups, notIncluded }) => {
            const found = groups.map((group) => ({ ...group, channels: group.channels.filter(match) })).filter((group) => group.channels.length);
            const elsewhere = found.length ? undefined : notIncluded.find(match)?.plans[0];
            if (elsewhere) return <MCState inline icon="tv" text={`${plan.name} không có kênh này. Kênh có trong ${mid(elsewhere.name)}.`} action={{ label: `Xem ${mid(elsewhere.name)}`, onPress: () => (onClose(), open.push('/packages/[id]', { id: elsewhere.id, ...(contentId && { for: contentId }) })) }} />;
            if (!found.length) return <MCState inline icon="search" text="Không có gói nào có kênh này. Kiểm tra lại tên kênh." action={{ label: 'Xoá từ khoá', onPress: () => setText('') }} />;
            return found.map((group) => (
              <View key={group.name}>
                <ELText variant="headline" heading style={styles.group}>{group.name}</ELText>
                {group.channels.map((channel) => (
                  <View key={channel.id} style={styles.channel}>
                    <View style={styles.logo}>{channel.logoUrl ? <ELImage source={channel.logoUrl} fit="contain" style={styles.image} /> : <ELIcon name="tv" size={20} tone="object-secondary" />}</View>
                    <ELText style={styles.text}>{channel.name}</ELText>
                  </View>
                ))}
              </View>
            ));
          }}
        </MCLoad>
      </View>
    </ELGlassSheet>
  );
}

const styles = StyleSheet.create({
  body: { gap: space[3] },
  group: { paddingBottom: space[1] },
  channel: { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: 48 },
  logo: { width: 56, height: 36, padding: space[1], alignItems: 'center', justifyContent: 'center', borderRadius: radius.poster, backgroundColor: colors['bg-layer-3'] },
  image: { width: '100%', height: '100%' },
  text: { flex: 1 },
});
