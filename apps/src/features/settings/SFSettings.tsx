import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { IconName } from '@/components/ELIcon';
import { TPPage } from '@/components/TPPage';
import { SFGate } from '@/features/account/SFGate';
import { useLayout } from '@/hooks/useLayout';
import { useViewer } from '@/stores/session';
import { space } from '@/theme';
import { SFAboutGroup, SFAgeLockGroup, SFDataGroup, SFDownloadGroup, SFNotifyGroup, SFPlayGroup } from './SFGroups';
import { SFSplit } from './SFSplit';

type Group = { id: string; icon: IconName; label: string; View: () => React.JSX.Element; member?: boolean };
const GROUPS: Group[] = [
  { id: 'play', icon: 'tv', label: 'Phát', View: SFPlayGroup },
  { id: 'download', icon: 'download', label: 'Tải xuống', View: SFDownloadGroup, member: true },
  { id: 'notify', icon: 'bell', label: 'Thông báo', View: SFNotifyGroup },
  { id: 'age', icon: 'lock', label: 'Khoá theo độ tuổi', View: SFAgeLockGroup, member: true },
  { id: 'data', icon: 'history', label: 'Dữ liệu', View: SFDataGroup },
  { id: 'about', icon: 'info', label: 'Phiên bản', View: SFAboutGroup },
];

/** Cài đặt (F-076). Khách chỉ thấy các mục của máy (FR-076-14). */
export function SFSettings() {
  return <SFGate title="Cài đặt"><Settings /></SFGate>;
}

function Settings() {
  const { wide } = useLayout();
  const guest = useViewer() === 'guest';
  const [open, setOpen] = useState('play');
  const groups = GROUPS.filter((g) => !guest || !g.member);
  const current = groups.find((g) => g.id === open) ?? groups[0];
  if (wide) {
    return (
      <TPPage title="Cài đặt">
        <SFSplit items={groups} selected={current.id} onSelect={setOpen}><current.View key={current.id} /></SFSplit>
      </TPPage>
    );
  }
  return (
    <TPPage title="Cài đặt" width="form">
      <View style={styles.page}>{groups.map((g) => <g.View key={g.id} />)}</View>
    </TPPage>
  );
}

const styles = StyleSheet.create({ page: { gap: space[8], paddingTop: space[2], paddingBottom: space[4] } });
