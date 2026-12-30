import { useAsk } from '@/stores/ask';
import { ELGlassDialog } from './ELGlassDialog';

/** Đặt một lần ở layout gốc: vẽ hộp hỏi mở bằng `ask()` (src/stores/ask.ts). */
export function MCAskHost() {
  const { question } = useAsk();
  const close = (then?: () => void) => () => {
    useAsk.setState({ question: null });
    then?.();
  };
  return (
    <ELGlassDialog
      visible={!!question}
      title={question?.title ?? ''}
      text={question?.text}
      cancelLabel={question?.cancelLabel}
      confirmLabel={question?.confirmLabel ?? 'Đóng'}
      confirmKind={question?.confirmKind}
      onConfirm={close(question?.onConfirm)}
      onCancel={close(question?.onCancel)}
    />
  );
}
