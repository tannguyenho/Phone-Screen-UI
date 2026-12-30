import { useLayout } from '@/hooks/useLayout';

/** Bề rộng một thẻ trong lưới cả trang. */
export const useCardWidth = () => useLayout().cell();
