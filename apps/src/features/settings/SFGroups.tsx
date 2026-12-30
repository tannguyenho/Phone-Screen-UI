import Constants from 'expo-constants';
import { useState } from 'react';
import { Linking, Platform, View } from 'react-native';
import { clearDownloads, clearHistory, hasNewVersion } from '@/api/account';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSheet } from '@/components/ELGlassSheet';
import { ELGlassSwitch } from '@/components/ELGlassSwitch';
import { showToast } from '@/components/ELGlassToast';
import { ELOptionRow } from '@/components/ELOptionRow';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { SFNote } from '@/features/login/SFNote';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { ask } from '@/stores/ask';
import { size, useDownloads } from '@/stores/downloads';
import { askPasscode, usePasscode, WHY_EDIT } from '@/stores/passcode';
import { usePlayPrefs } from '@/stores/playPrefs';
import { useSession } from '@/stores/session';
import { useSettings, type DownloadQuality, type MaxQuality } from '@/stores/settings';
import { useTv } from '@/stores/tv';
import { space } from '@/theme';

const LABEL: Record<MaxQuality, string> = { AUTO: 'Tự động', 480: '480p', 720: '720p', 1080: 'Full HD' };
const say = (title: string) => showToast({ title, kind: 'success' });
const toSettings = () => (Platform.OS === 'web' ? useTv.setState({ permission: 'granted' }) : void Linking.openSettings());

/** Dòng chọn một giá trị trong bảng trượt lên. */
function Choice<T extends string>({ label, hint, value, options, onPick }: { label: string; hint?: string; value: T; options: { id: T; label: string }[]; onPick: (id: T) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <MCRow label={label} description={hint} value={options.find((o) => o.id === value)?.label} onPress={() => setOpen(true)} />
      <ELGlassSheet visible={open} title={label} onClose={() => setOpen(false)}>
        <View accessibilityRole="radiogroup" accessibilityLabel={label}>
          {options.map((o) => <ELOptionRow key={o.id} label={o.label} selected={o.id === value} onPress={() => (onPick(o.id), setOpen(false))} />)}
        </View>
      </ELGlassSheet>
    </>
  );
}

export function SFPlayGroup() {
  const { cellularMaxQuality, autoPip } = useSettings();
  const autoNext = usePlayPrefs((s) => s.autoNext);
  return (
    <MCRowGroup title="Phát">
      <Choice<MaxQuality>
        label="Chất lượng khi dùng dữ liệu di động"
        value={cellularMaxQuality}
        options={(['AUTO', '480', '720', '1080'] as const).map((id) => ({ id, label: id === 'AUTO' ? LABEL[id] : `Tối đa ${LABEL[id]}` }))}
        onPick={(id) => useSettings.setState({ cellularMaxQuality: id })}
      />
      <ELGlassSwitch label="Tự phát tập kế" checked={autoNext} onChange={(on) => usePlayPrefs.setState({ autoNext: on })} />
      <ELGlassSwitch label="Tự thu nhỏ" description="Khi rời app, và khi rời tab Truyền hình lúc kênh đang phát." checked={autoPip} onChange={(on) => useSettings.setState({ autoPip: on })} />
    </MCRowGroup>
  );
}

export function SFDownloadGroup() {
  const { downloadWifiOnly, downloadQuality } = useSettings();
  const { items, freeMb } = useDownloads();
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle');
  const used = items.reduce((sum, x) => sum + x.sizeMb, 0);
  const clear = async () => {
    setState('busy');
    const all = await clearDownloads();
    setState(all ? 'idle' : 'failed');
    if (all) say('Đã xoá tất cả bản tải xuống.');
  };
  const askClear = () =>
    ask({ title: 'Xoá tất cả bản tải xuống?', text: `${items.length} nội dung, ${size(used)} của mọi hồ sơ trên máy này sẽ bị xoá.`, confirmLabel: 'Xoá tất cả', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => void clear() });
  return (
    <View style={{ gap: space[3] }}>
      <MCRowGroup title="Tải xuống">
        <ELGlassSwitch label="Chỉ tải bằng Wi-Fi" description={downloadWifiOnly ? undefined : 'Tải bằng dữ liệu di động có thể tốn nhiều dung lượng mạng.'} checked={downloadWifiOnly} onChange={(on) => useSettings.setState({ downloadWifiOnly: on })} />
        <Choice<DownloadQuality> label="Chất lượng tải" value={downloadQuality} options={(['480', '720', '1080'] as const).map((id) => ({ id, label: LABEL[id] }))} onPick={(id) => useSettings.setState({ downloadQuality: id })} />
        <MCRow label="Dung lượng đang dùng" description={items.length ? `Máy còn trống ${size(freeMb)}` : 'Chưa có nội dung tải xuống.'} value={size(used)} />
        <MCRow label={state === 'busy' ? 'Đang xoá' : 'Xoá tất cả bản tải'} inPlace destructive disabled={!items.length || state === 'busy'} onPress={askClear} />
      </MCRowGroup>
      {state === 'failed' && <SFNote text="Chưa xoá hết bản tải xuống." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void clear() }]} />}
    </View>
  );
}

export function SFNotifyGroup() {
  const { notifyNewContent, notifyPromotion } = useSettings();
  const { permission, isReminderOn } = useTv();
  const off = permission === 'denied';
  return (
    <View style={{ gap: space[3] }}>
      <MCRowGroup title="Thông báo">
        <ELGlassSwitch label="Nhắc lịch" checked={isReminderOn} onChange={(on) => useTv.setState({ isReminderOn: on })} />
        <ELGlassSwitch label="Phim mới, tập mới" checked={notifyNewContent} disabled={off} onChange={(on) => useSettings.setState({ notifyNewContent: on })} />
        <ELGlassSwitch label="Khuyến mãi" checked={notifyPromotion} disabled={off} onChange={(on) => useSettings.setState({ notifyPromotion: on })} />
      </MCRowGroup>
      {off && <SFNote text="Thông báo của MyTV đang tắt trong Cài đặt của máy." actions={[{ label: 'Mở Cài đặt', icon: 'settings', onPress: toSettings }]} />}
      {permission === 'unasked' && <SFNote kind="info" text="Cho phép thông báo để MyTV nhắc lịch và báo phim mới cho bạn." actions={[{ label: 'Cho phép', icon: 'bell', onPress: () => useTv.setState({ permission: 'granted' }) }]} />}
    </View>
  );
}

export function SFAgeLockGroup() {
  const open = useOpen();
  const { code, level } = usePasscode();
  return (
    <MCRowGroup title="Trẻ em">
      <MCRow label="Khoá theo độ tuổi" value={code && level ? `Từ ${level}` : 'Đang tắt'} onPress={() => askPasscode(WHY_EDIT, () => open.push('/settings/age-lock'))} />
    </MCRowGroup>
  );
}

export function SFDataGroup() {
  const profile = useSession((s) => s.profile);
  const cacheMb = useSettings((s) => s.cacheMb);
  const [failed, setFailed] = useState(false);
  const clear = async () => {
    setFailed(false);
    try {
      await clearHistory();
      say(`Đã xoá lịch sử xem của hồ sơ ${profile!.name}.`);
    } catch {
      setFailed(true);
    }
  };
  const askHistory = () =>
    ask({ title: `Xoá lịch sử xem của hồ sơ ${profile!.name}?`, text: 'Xem tiếp sẽ trống và không lấy lại được. Danh sách của tôi vẫn còn.', confirmLabel: 'Xoá lịch sử', cancelLabel: 'Huỷ', confirmKind: 'destructive', onConfirm: () => void clear() });
  const askCache = () =>
    ask({
      title: 'Xoá bộ nhớ đệm?',
      text: 'Ảnh sẽ được tải lại khi cần. Bản tải xuống và lịch sử xem vẫn còn.',
      confirmLabel: 'Xoá',
      cancelLabel: 'Huỷ',
      confirmKind: 'destructive',
      onConfirm: () => {
        useSettings.setState({ cacheMb: 0 });
        say('Đã xoá bộ nhớ đệm.');
      },
    });
  return (
    <View style={{ gap: space[3] }}>
      <MCRowGroup title="Dữ liệu">
        {profile && <MCRow label="Xoá lịch sử xem" description={`Hồ sơ ${profile.name}`} inPlace onPress={askHistory} />}
        <MCRow label="Xoá bộ nhớ đệm" value={size(cacheMb)} inPlace disabled={!cacheMb} onPress={askCache} />
      </MCRowGroup>
      {failed && <SFNote text="Chưa xoá được lịch sử xem." actions={[{ label: 'Thử lại', icon: 'refresh', onPress: () => void clear() }]} />}
    </View>
  );
}

export function SFAboutGroup() {
  const newer = useLoad(hasNewVersion, []).data;
  const version = Constants.expoConfig?.version;
  return (
    <MCRowGroup title="Phiên bản">
      <MCRow
        label="MyTV"
        description={newer ? 'Đã có bản mới.' : undefined}
        value={newer ? undefined : version}
        end={newer && <ELGlassButton label="Cập nhật" dense style={{ alignSelf: 'center' }} onPress={() => void Linking.openURL('https://apps.apple.com/vn/search?term=mytv')} />}
      />
    </MCRowGroup>
  );
}
