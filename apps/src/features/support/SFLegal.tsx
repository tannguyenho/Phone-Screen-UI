import { useRef } from 'react';
import { Linking, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { getContact, getLegalDoc } from '@/api/support';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import type { ScrollHandle } from '@/components/MCScrollFrame';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLoad, type Load } from '@/hooks/useLoad';
import { fullDate } from '@/lib/format';
import { space } from '@/theme';
import type { LegalDoc } from '@/types/account';
import { SFSaved } from './SFSaved';

export const LEGAL = [
  { id: 'terms', icon: 'file', label: 'Điều khoản sử dụng' },
  { id: 'privacy', icon: 'shield', label: 'Chính sách bảo mật' },
  { id: 'about', icon: 'info', label: 'Giới thiệu MyTV' },
] as const;

/** Văn bản đọc trọn trong app: ngày cập nhật, mục lục, các đoạn (FR-077-12). */
export function SFLegal({ id }: { id: string }) {
  const load = useLoad(() => getLegalDoc(id), [id]);
  const scroll = useRef<ScrollHandle>(null);
  return (
    <TPPage ref={scroll} title={LEGAL.find((d) => d.id === id)?.label ?? 'Văn bản'} width="text" onReload={load.reload}>
      <SFLegalBody load={load} onJump={(y) => scroll.current?.to(y)} />
    </TPPage>
  );
}

export function SFLegalBody({ load, onJump }: { load: Load<LegalDoc>; onJump?: (y: number) => void }) {
  const at = useRef<number[]>([]);
  const top = useRef(0);
  if (load.status === 'error' || load.status === 'offline') {
    return <MCState icon="file" text="Chưa mở được nội dung này." action={{ label: 'Thử lại', onPress: () => void load.reload() }} secondary={{ label: 'Gọi tổng đài', onPress: () => void Linking.openURL(`tel:${getContact().phone}`) }} />;
  }
  return (
    <MCLoad load={load} skeleton={<Skeleton />} errorText="Chưa mở được nội dung này.">
      {(doc) => (
        <View style={styles.page}>
          <SFSaved source={doc.source} updatedAt={doc.updatedAt} onRetry={load.reload} />
          <ELText variant="subheadline" tone="object-secondary">Cập nhật ngày {fullDate(doc.updatedAt)}</ELText>
          {doc.sections.length > 2 && onJump && (
            <MCRowGroup title="Mục lục">
              {doc.sections.map((s, i) => <MCRow key={s.title} label={`${i + 1}. ${s.title}`} inPlace onPress={() => onJump(top.current + at.current[i])} />)}
            </MCRowGroup>
          )}
          <View style={styles.body} onLayout={(e: LayoutChangeEvent) => (top.current = e.nativeEvent.layout.y)}>
            {doc.sections.map((s, i) => (
              <View key={s.title} style={styles.section} onLayout={(e: LayoutChangeEvent) => (at.current[i] = e.nativeEvent.layout.y)}>
                <ELText variant="title3" heading>{i + 1}. {s.title}</ELText>
                {s.body.map((p) => <ELText key={p}>{p}</ELText>)}
              </View>
            ))}
          </View>
        </View>
      )}
    </MCLoad>
  );
}

const Skeleton = () => (
  <View style={styles.page}>
    <ELSkeleton height={20} width="50%" />
    <ELSkeleton height={260} rounded="panel" />
    {[1, 2, 3].map((i) => <ELSkeleton key={i} height={96} rounded="card" />)}
  </View>
);

const styles = StyleSheet.create({
  page: { gap: space[5], paddingTop: space[2], paddingBottom: space[8] },
  body: { gap: space[6] },
  section: { gap: space[2] },
});
