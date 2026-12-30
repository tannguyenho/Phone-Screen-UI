import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AD_REASONS, advertiserOf, reportAd } from '@/api/ads';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassCheckbox } from '@/components/ELGlassCheckbox';
import { ELGlassInput } from '@/components/ELGlassInput';
import { ELOptionRow } from '@/components/ELOptionRow';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { useLoad } from '@/hooks/useLoad';
import { space } from '@/theme';
import type { AdReportReason } from '@/types/player';

export type AdView = 'menu' | 'advertiser' | 'report';
export const AD_TITLE: Record<AdView, string> = { menu: 'Quảng cáo', advertiser: 'Đơn vị quảng cáo', report: 'Báo cáo quảng cáo' };

/** Ruột của bảng Quảng cáo: đơn vị đứng sau quảng cáo và báo cáo quảng cáo (F-110). */
export function SFAdPanel({ adId, view, onView, onSent }: { adId: string; view: AdView; onView: (view: AdView) => void; /** Đã nhận báo cáo; `text` là câu báo. */ onSent: (text: string) => void }) {
  if (view === 'advertiser') return <SFAdvertiser adId={adId} />;
  if (view === 'report') return <SFAdReport adId={adId} onSent={onSent} />;
  return (
    <View>
      <ELText variant="subheadline" tone="object-onmedia_secondary" style={styles.lead}>Đây là quảng cáo. Bạn có thể xem đơn vị quảng cáo hoặc báo cáo nếu thấy không phù hợp.</ELText>
      <ELOptionRow icon="info" label="Đơn vị quảng cáo" onMedia onPress={() => onView('advertiser')} />
      <ELOptionRow icon="flag" label="Báo cáo quảng cáo" onMedia onPress={() => onView('report')} />
    </View>
  );
}

function SFAdvertiser({ adId }: { adId: string }) {
  // null là hệ thống chưa có thông tin, khác với chưa tải xong.
  const load = useLoad(async () => ({ who: await advertiserOf(adId) }), [adId]);
  return (
    <MCLoad load={load} inline onMedia skeleton={<ELText tone="object-onmedia_secondary">Đang tải</ELText>}>
      {({ who }) => <ELText tone="object-onmedia">{who ? `Đơn vị quảng cáo: ${who.name}. Quốc gia: ${who.countryName}.` : 'Chưa có thông tin về đơn vị quảng cáo này.'}</ELText>}
    </MCLoad>
  );
}

function SFAdReport({ adId, onSent }: { adId: string; onSent: (text: string) => void }) {
  const [reasons, setReasons] = useState<AdReportReason[]>([]);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'offline' | 'error'>('idle');
  const other = reasons.includes('OTHER');
  const send = async () => {
    setStatus('sending');
    try {
      const answer = await reportAd(adId, { reasons, note: other ? note.trim() : undefined });
      onSent(answer === 'SENT' ? 'Cảm ơn bạn đã báo cáo. Quảng cáo này sẽ không hiện lại. Kết quả sẽ có trong mục Thông báo.' : 'Bạn đã báo cáo quảng cáo này.');
    } catch (error) {
      setStatus((error as { code?: string }).code === 'OFFLINE' ? 'offline' : 'error');
    }
  };
  return (
    <View style={styles.form}>
      <ELText variant="subheadline" tone="object-onmedia_secondary">Quảng cáo này có vấn đề gì? Chọn một hoặc nhiều lý do.</ELText>
      <View>
        {AD_REASONS.map(({ key, label }) => (
          <ELGlassCheckbox key={key} label={label} onMedia checked={reasons.includes(key)} onChange={(on) => setReasons((all) => (on ? [...all, key] : all.filter((r) => r !== key)))} />
        ))}
      </View>
      {other && <ELGlassInput label="Lý do khác" onMedia value={note} onChangeText={setNote} maxLength={500} hint="Mô tả ngắn vấn đề bạn thấy, tối đa 500 ký tự." autoFocus />}
      {(status === 'offline' || status === 'error') && (
        <ELText variant="footnote" tone="object-error" accessibilityRole="alert">{status === 'offline' ? 'Không có kết nối mạng. Báo cáo chưa được gửi.' : 'MyTV chưa nhận được báo cáo.'}</ELText>
      )}
      <ELGlassButton label="Gửi báo cáo" material="tinted" fullWidth disabled={!reasons.length || (other && !note.trim())} loading={status === 'sending'} onPress={() => void send()} />
    </View>
  );
}

const styles = StyleSheet.create({ lead: { marginBottom: space[2] }, form: { gap: space[3] } });
