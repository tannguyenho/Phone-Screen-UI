import { useEffect, useRef, useState } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { getHotWords, search, searchGroup, suggest, tidy } from '@/api/search';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELGlassSearch } from '@/components/ELGlassSearch';
import { ELText } from '@/components/ELText';
import { MCChipRow } from '@/components/MCChipRow';
import { MCGridSkeleton } from '@/components/MCGrid';
import { MCLoad } from '@/components/MCLoad';
import { MCScrollFrame, type ScrollHandle } from '@/components/MCScrollFrame';
import { useLayout } from '@/hooks/useLayout';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { useHistory } from '@/stores/search';
import { useSession } from '@/stores/session';
import { MAX_TEXT, space } from '@/theme';
import type { GroupKey, SearchGroup, SearchItems } from '@/types/explore';
import { GROUP_NAME, SFSearchItems, SFSearchResults } from './SFSearchResults';
import { SFSearchStart } from './SFSearchStart';
import { SFSuggestions } from './SFSuggestions';
import { SFMore } from './SFMore';
import { SFVoice, useVoice } from './SFVoice';
import { usePages } from './usePages';

const ALL = 'ALL';

/** Màn Tìm kiếm: chưa gõ, đang gõ, kết quả (F-025). Quay lại từ một nội dung thì từ khoá và kết quả còn nguyên. */
export function SFSearch() {
  const open = useOpen();
  const { gutter } = useLayout();
  const who = useSession((s) => s.profile?.id);
  const frame = useRef<ScrollHandle>(null);
  const [text, setText] = useState('');
  /** Từ khoá đang hiện kết quả; null là chưa tìm hoặc đang gõ dở. */
  const [query, setQuery] = useState<string | null>(null);
  const [isShort, setShort] = useState(false);
  const [tab, setTab] = useState<GroupKey | typeof ALL>(ALL);
  const hot = useLoad(getHotWords, [who]);

  // Ngừng gõ 0,3 giây mới gợi ý (FR-025-05).
  const typed = tidy(text);
  const [asked, setAsked] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setAsked(typed.length > 1 ? typed : ''), 300);
    return () => clearTimeout(timer);
  }, [typed]);
  const suggestions = useLoad(() => (asked ? suggest(asked) : Promise.resolve([])), [asked, who]);
  const found = useLoad<SearchGroup[]>(() => (query ? search(query) : Promise.resolve([])), [query, who]);
  const pages = usePages<SearchItems[GroupKey][number]>((page) => (query && tab !== ALL ? searchGroup(tab, query, page) : Promise.resolve({ items: [], total: 0, next: null })), [query, tab, who]);

  const change = (next: string) => {
    setText(next);
    setShort(false);
    if (tidy(next) !== query) setQuery(null);
  };
  const submit = (next: string) => {
    const words = tidy(next);
    setText(next);
    setShort(words.length < 2);
    if (words.length < 2) return setQuery(null);
    Keyboard.dismiss();
    useHistory.getState().add(words);
    setText(words);
    setTab(ALL);
    setQuery(words);
    frame.current?.to(0);
  };
  const pick = (next: GroupKey | typeof ALL) => {
    setTab(next);
    frame.current?.to(0);
  };
  const voice = useVoice({ onWords: change, onSubmit: submit });
  const groups = query ? (found.data ?? []) : [];

  return (
    <>
      <MCScrollFrame
        ref={frame}
        onEndReached={query && tab !== ALL ? pages.onEndReached : undefined}
        bar={() => (
          <>
            <View style={[styles.bar, { paddingHorizontal: gutter }]}>
              <ELGlassButton icon="back" accessibilityLabel="Quay lại" onPress={open.back} />
              <View style={styles.field}>
                <ELGlassSearch value={text} onChangeText={change} onSubmit={() => submit(text)} placeholder="Phim, kênh, diễn viên" maxLength={100} autoFocus />
                {!text && (
                  <View {...({ dataSet: { float: '' } } as object)} style={styles.mic}>
                    <ELGlassButton icon="mic" accessibilityLabel="Tìm bằng giọng nói" onPress={voice.start} />
                  </View>
                )}
              </View>
            </View>
            {isShort && <ELText variant="footnote" tone="object-warning" accessibilityLiveRegion="polite" style={{ paddingHorizontal: gutter + 56, paddingBottom: space[1] }}>Nhập ít nhất 2 ký tự để tìm.</ELText>}
            {groups.length > 1 && <MCChipRow accessibilityLabel="Loại nội dung" items={[{ key: ALL, label: 'Tất cả' }, ...groups.map((x) => ({ key: x.group, label: GROUP_NAME[x.group] }))]} value={tab} onChange={pick} />}
          </>
        )}
      >
        {query ? (
          <MCLoad load={found} skeleton={<MCGridSkeleton />} errorText="Chưa tìm được lúc này." offlineText="Không có kết nối mạng.">
            {(data) =>
              tab === ALL || !data.length ? (
                <SFSearchResults groups={data} query={query} hot={hot.data ?? []} onSearch={submit} onSeeAll={pick} />
              ) : (
                <MCLoad load={pages.load} skeleton={<MCGridSkeleton />} errorText="Chưa tải được nhóm này." offlineText="Không có kết nối mạng.">
                  {({ total }) => (
                    <View style={styles.group}>
                      <ELText variant="subheadline" tone="object-secondary" style={{ paddingHorizontal: gutter }}>{total} kết quả</ELText>
                      <SFSearchItems {...({ group: tab, items: pages.items } as Parameters<typeof SFSearchItems>[0])} />
                      <SFMore pages={pages} />
                    </View>
                  )}
                </MCLoad>
              )
            }
          </MCLoad>
        ) : typed.length > 1 ? (
          <View style={[styles.text, { paddingHorizontal: gutter }]}><SFSuggestions query={typed} isWaiting={asked !== typed} load={suggestions} onPick={submit} /></View>
        ) : (
          <SFSearchStart hot={hot.data ?? []} onSearch={submit} />
        )}
      </MCScrollFrame>
      <SFVoice {...voice} />
    </>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: 58, paddingVertical: space[1] },
  field: { flex: 1, justifyContent: 'center' },
  mic: { position: 'absolute', right: 3 },
  text: { width: '100%', maxWidth: MAX_TEXT },
  group: { gap: space[3] },
});
