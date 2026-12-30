import { StyleSheet, View } from 'react-native';
import { ELGlassAccordion } from '@/components/ELGlassAccordion';
import { ELGlassButton } from '@/components/ELGlassButton';
import { ELText } from '@/components/ELText';
import { useOpen } from '@/hooks/useOpen';
import { plain } from '@/lib/format';
import { space } from '@/theme';
import type { Article, HelpTarget } from '@/types/account';

const PATH: Record<HelpTarget, string> = {
  DEVICES: '/account/devices',
  CHANGE_PASSWORD: '/account/password',
  ACCOUNT: '/account/info',
  SUBSCRIPTION: '/subscription',
  PLANS: '/packages',
  DOWNLOADS: '/downloads',
  PROFILES: '/profiles',
  SETTINGS: '/settings',
};

/** Các từ khớp với ô tìm được tô đậm (FR-077-05). `plain` giữ nguyên độ dài nên vị trí dùng chung được. */
export function SFMatch({ text, query }: { text: string; query: string }) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  const from = plain(text);
  const bold = new Array<boolean>(text.length).fill(false);
  if (from.length === text.length) for (const w of words) for (let i = from.indexOf(w); i >= 0; i = from.indexOf(w, i + 1)) bold.fill(true, i, i + w.length);
  const parts: { text: string; bold: boolean }[] = [];
  [...text].forEach((c, i) => (parts.length && parts[parts.length - 1].bold === bold[i] ? (parts[parts.length - 1].text += c) : parts.push({ text: c, bold: bold[i] })));
  return parts.map((p, i) => (p.bold ? <ELText key={i} weight="600">{p.text}</ELText> : p.text));
}

/** Câu trả lời theo từng bước, kèm nút dẫn tới màn làm việc đó. */
export function SFAnswer({ article: { steps, action }, query = '' }: { article: Article; query?: string }) {
  const open = useOpen();
  const go = () => {
    if (!action) return;
    const then = () => open.push(PATH[action.target]);
    if (action.requiresLogin) open.withLogin('Đăng nhập để mở mục này.', then);
    else then();
  };
  return (
    <View style={styles.answer}>
      {steps.map((step, i) => (
        <View key={step} style={styles.step}>
          <ELText tone="object-secondary">{i + 1}.</ELText>
          <ELText style={styles.text}><SFMatch text={step} query={query} /></ELText>
        </View>
      ))}
      {action && <ELGlassButton label={action.label} dense style={styles.go} onPress={go} />}
    </View>
  );
}

export function SFQuestions({ articles }: { articles: Article[] }) {
  return <ELGlassAccordion items={articles.map((article) => ({ key: article.id, title: article.question, content: <SFAnswer article={article} /> }))} />;
}

const styles = StyleSheet.create({
  answer: { gap: space[3] },
  step: { flexDirection: 'row', gap: space[2] },
  text: { flex: 1 },
  go: { alignSelf: 'flex-start', marginTop: space[1] },
});
