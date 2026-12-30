import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { getHelp, getLegalDoc } from '@/api/support';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSearch } from '@/components/ELGlassSearch';
import { ELIcon, type IconName } from '@/components/ELIcon';
import { ELSkeleton } from '@/components/ELSkeleton';
import { ELText } from '@/components/ELText';
import { MCLoad } from '@/components/MCLoad';
import { MCRow, MCRowGroup } from '@/components/MCRow';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { SFGate } from '@/features/account/SFGate';
import { SFSplit } from '@/features/settings/SFSplit';
import { useLayout } from '@/hooks/useLayout';
import { useLoad, type Load } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useTextScale } from '@/hooks/useTextScale';
import { plain } from '@/lib/format';
import { colors, radius, space } from '@/theme';
import type { Article, ArticleGroup, Help } from '@/types/account';
import { SFAnswer, SFMatch, SFQuestions } from './SFAnswer';
import { SFCall, useCanCall } from './SFCall';
import { SFDeviceInfo } from './SFDeviceInfo';
import { SFFeedback } from './SFFeedback';
import { LEGAL, SFLegalBody } from './SFLegal';
import { SFSaved } from './SFSaved';

const ICON: Record<string, IconName> = { hlp_login: 'key', hlp_plan: 'crown', hlp_play: 'quality', hlp_download: 'download', hlp_device: 'phone-device', hlp_profile: 'users' };

/** Hỗ trợ dịch vụ (F-077). Khách mở được, không phần nào bắt đăng nhập. */
export function SFSupport() {
  return <SFGate title="Hỗ trợ dịch vụ"><Support /></SFGate>;
}

function Support() {
  const { wide } = useLayout();
  const load = useLoad(getHelp, []);
  const [query, setQuery] = useState('');
  const [writing, setWriting] = useState(false);
  const search = <ELGlassSearch value={query} onChangeText={setQuery} placeholder="Tìm câu hỏi" />;
  return (
    <>
      <TPPage title="Hỗ trợ dịch vụ" width={wide ? 'full' : 'form'} onReload={load.reload}>
        <MCLoad load={load} skeleton={<Skeleton />} errorText="Chưa mở được nội dung này.">
          {(help) => (wide ? <Wide help={help} load={load} query={query} search={search} onClear={() => setQuery('')} onWrite={() => setWriting(true)} /> : <Narrow help={help} load={load} query={query} search={search} onWrite={() => setWriting(true)} />)}
        </MCLoad>
      </TPPage>
      <SFFeedback visible={writing} onClose={() => setWriting(false)} />
    </>
  );
}

type Props = { help: Help; load: Load<Help>; query: string; search: React.ReactNode; onWrite: () => void };

function Narrow({ help, load, query, search, onWrite }: Props) {
  const open = useOpen();
  return (
    <View style={styles.page}>
      <SFSaved source={help.source} updatedAt={help.updatedAt} onRetry={load.reload} />
      <SFCall contact={help.contact} />
      {search}
      {query.trim() ? (
        <Results groups={help.groups} query={query.trim()} phone={help.contact.phone} />
      ) : (
        <>
          <Topics groups={help.groups} onOpen={(id) => open.push('/support/[topic]', { topic: id })} />
          <View style={styles.section}>
            <ELText variant="title3" heading>Câu hỏi thường gặp</ELText>
            <SFQuestions articles={help.groups.map((g) => g.articles[0])} />
          </View>
          <SFDeviceInfo />
          <MCRowGroup>
            {LEGAL.map((d) => <MCRow key={d.id} icon={d.icon} label={d.label} onPress={() => open.push('/legal/[doc]', { doc: d.id })} />)}
          </MCRowGroup>
          <MCRowGroup>
            <MCRow icon="chat" label="Gửi góp ý" inPlace onPress={onWrite} />
          </MCRowGroup>
        </>
      )}
    </View>
  );
}

function Wide({ help, load, query, search, onWrite, onClear }: Props & { onClear: () => void }) {
  const [picked, setPicked] = useState(help.groups[0].id);
  const searching = !!query.trim();
  const topic = help.groups.find((g) => g.id === picked);
  const items = [...help.groups.map((g) => ({ id: g.id, icon: ICON[g.id] ?? 'help', label: g.name })), { id: 'device', icon: 'tablet' as const, label: 'Thông tin máy' }, ...LEGAL];
  return (
    <SFSplit
      items={items}
      selected={searching ? null : picked}
      onSelect={(id) => (setPicked(id), onClear())}
      above={
        <>
          <SFCall contact={help.contact} />
          {search}
        </>
      }
    >
      <View style={styles.reading}>
        <SFSaved source={help.source} updatedAt={help.updatedAt} onRetry={load.reload} />
        {searching ? (
          <Results groups={help.groups} query={query.trim()} phone={help.contact.phone} />
        ) : topic ? (
          <View key={topic.id} style={styles.section}>
            <ELText variant="title3" heading>{topic.name}</ELText>
            <SFQuestions articles={topic.articles} />
          </View>
        ) : picked === 'device' ? (
          <SFDeviceInfo />
        ) : (
          <Legal key={picked} id={picked} />
        )}
        <ELGlassButton label="Gửi góp ý" icon="chat" quiet style={styles.write} onPress={onWrite} />
      </View>
    </SFSplit>
  );
}

function Legal({ id }: { id: string }) {
  const load = useLoad(() => getLegalDoc(id), [id]);
  return (
    <View>
      <ELText variant="title2" heading>{LEGAL.find((d) => d.id === id)?.label}</ELText>
      <SFLegalBody load={load} />
    </View>
  );
}

/** Chủ đề dạng ô hai cột; chữ lớn thì một cột. */
function Topics({ groups, onOpen }: { groups: ArticleGroup[]; onOpen: (id: string) => void }) {
  const one = useTextScale() >= 1.4;
  return (
    <View style={styles.tiles}>
      {groups.map((g) => (
        <Pressable key={g.id} accessibilityRole="button" accessibilityLabel={`${g.name}, ${g.articles.length} câu hỏi`} onPress={() => onOpen(g.id)} style={({ pressed }) => [styles.tile, { flexBasis: one ? '100%' : '45%' }, pressed && styles.pressed]}>
          <ELIcon name={ICON[g.id] ?? 'help'} tone="object-secondary" />
          <View>
            <ELText weight="600">{g.name}</ELText>
            <ELText variant="footnote" tone="object-secondary">{g.articles.length} câu hỏi</ELText>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

function Results({ groups, query, phone }: { groups: ArticleGroup[]; query: string; phone: string }) {
  const canCall = useCanCall();
  const [opened, setOpened] = useState<string | null>(null);
  const words = plain(query).split(/\s+/);
  const found = groups.flatMap((g) => g.articles).filter((a: Article) => {
    const text = plain([a.question, ...a.steps].join(' '));
    return words.every((w) => text.includes(w));
  });
  if (!found.length) {
    return <MCState inline icon="help" text={`Không tìm thấy câu trả lời cho "${query}". Thử từ khác hoặc gọi tổng đài.`} action={canCall ? { label: 'Gọi tổng đài', onPress: () => void Linking.openURL(`tel:${phone}`) } : undefined} />;
  }
  return (
    <View style={styles.section}>
      <ELText variant="subheadline" tone="object-secondary" accessibilityLiveRegion="polite">{found.length} câu trả lời</ELText>
      <View style={styles.results}>
        {found.map((a, i) => (
          <View key={a.id} style={[styles.result, i > 0 && styles.line]}>
            <Pressable accessibilityRole="button" accessibilityLabel={a.question} accessibilityState={{ expanded: opened === a.id }} onPress={() => setOpened(opened === a.id ? null : a.id)} style={styles.question}>
              <ELText style={styles.text}><SFMatch text={a.question} query={query} /></ELText>
              <ELIcon name={opened === a.id ? 'up' : 'down'} size={20} tone="object-secondary" />
            </Pressable>
            {opened === a.id && <View style={styles.answer}><SFAnswer article={a} query={query} /></View>}
          </View>
        ))}
      </View>
    </View>
  );
}

function Skeleton() {
  const { gutter, wide } = useLayout();
  return (
    <View style={[styles.page, wide && { paddingHorizontal: gutter }]}>
      <ELSkeleton height={176} rounded="panel" />
      <ELSkeleton height={48} rounded="pill" />
      <View style={styles.tiles}>{[1, 2, 3, 4, 5, 6].map((i) => <View key={i} style={{ flexGrow: 1, flexBasis: '45%' }}><ELSkeleton height={96} rounded="panel" /></View>)}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { gap: space[6], paddingTop: space[2], paddingBottom: space[4] },
  reading: { gap: space[5] },
  section: { gap: space[3] },
  tiles: { flexDirection: 'row', flexWrap: 'wrap', gap: space[3] },
  tile: { flexGrow: 1, gap: space[3], padding: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  pressed: { backgroundColor: colors['bg-hover_press'] },
  results: { paddingHorizontal: space[4], borderRadius: radius.panel, backgroundColor: colors['bg-layer-2'] },
  result: { paddingVertical: space[1] },
  line: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors['border-default'] },
  question: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[2] },
  text: { flex: 1 },
  answer: { paddingBottom: space[3] },
  write: { alignSelf: 'flex-start' },
});
