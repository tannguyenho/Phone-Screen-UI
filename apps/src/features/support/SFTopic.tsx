import { StyleSheet, View } from 'react-native';
import { getHelp } from '@/api/support';
import { ELSkeleton } from '@/components/ELSkeleton';
import { MCLoad } from '@/components/MCLoad';
import { MCState } from '@/components/MCState';
import { TPPage } from '@/components/TPPage';
import { useLoad } from '@/hooks/useLoad';
import { useOpen } from '@/hooks/useOpen';
import { space } from '@/theme';
import { SFQuestions } from './SFAnswer';
import { SFSaved } from './SFSaved';

/** Các câu hỏi của một chủ đề. */
export function SFTopic({ id }: { id: string }) {
  const open = useOpen();
  const load = useLoad(getHelp, []);
  const topic = load.data?.groups.find((g) => g.id === id);
  return (
    <TPPage title={topic?.name ?? 'Câu hỏi thường gặp'} width="text" onReload={load.reload}>
      <MCLoad load={load} skeleton={<View style={styles.page}>{[1, 2, 3].map((i) => <ELSkeleton key={i} height={56} rounded="panel" />)}</View>} errorText="Chưa mở được nội dung này.">
        {(help) =>
          topic ? (
            <View style={styles.page}>
              <SFSaved source={help.source} updatedAt={help.updatedAt} onRetry={load.reload} />
              <SFQuestions articles={topic.articles} />
            </View>
          ) : (
            <MCState icon="help" text="Không có chủ đề này." action={{ label: 'Về Hỗ trợ dịch vụ', onPress: open.back }} />
          )
        }
      </MCLoad>
    </TPPage>
  );
}

const styles = StyleSheet.create({ page: { gap: space[4], paddingTop: space[2], paddingBottom: space[4] } });
