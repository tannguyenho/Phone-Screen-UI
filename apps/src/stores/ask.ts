import { create } from 'zustand';

export type Question = {
  title: string;
  text?: string;
  confirmLabel: string;
  /** Bỏ trống thì hộp chỉ có một nút. */
  cancelLabel?: string;
  confirmKind?: 'solid' | 'quiet' | 'destructive';
  onConfirm?: () => void;
  onCancel?: () => void;
};

export const useAsk = create<{ question: Question | null }>(() => ({ question: null }));

/** Mở hộp hỏi từ bất kỳ đâu. MCAskHost ở layout gốc vẽ hộp. */
export const ask = (question: Question) => useAsk.setState({ question });
