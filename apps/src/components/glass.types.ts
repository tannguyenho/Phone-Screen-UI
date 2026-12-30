import type { ReactNode } from 'react';
import type { StyleProp, ViewProps, ViewStyle } from 'react-native';
import type { radius } from '@/theme';
import type { IconName } from './ELIcon';

// Prop chung của hai bản: X.tsx (iPhone, kính của iOS 26) và X.web.tsx (bọc Liquid Glass UI, để xem thử trên máy tính).

type Place = {
  /** Khoảng cách và vị trí của component. Cỡ chữ, màu, bo góc không đổi ở đây. */
  style?: StyleProp<ViewStyle>;
  /** Kính nằm trên ảnh hoặc video: chữ và icon luôn sáng ở cả hai chế độ. */
  onMedia?: boolean;
};

export type ELGlassSurfaceProps = Omit<ViewProps, 'style'> &
  Place & {
    /** `control` là kính trong cho nút, thanh. `panel` là kính mờ cho bảng, card nhiều chữ. */
    kind?: 'control' | 'panel';
    material?: 'clear' | 'tinted';
    tint?: 'brand' | 'error';
    rounded?: keyof typeof radius;
    /** Kính phản hồi khi chạm (iOS). */
    interactive?: boolean;
    children?: ReactNode;
  };

export type ELGlassButtonProps = Place & {
  /** Bỏ trống thì nút chỉ có icon, hình tròn, và phải có accessibilityLabel. */
  label?: string;
  icon?: IconName;
  iconFilled?: boolean;
  iconPosition?: 'start' | 'end';
  material?: 'clear' | 'tinted';
  tint?: 'brand' | 'error';
  /** md cao 44, lg cao 50. */
  size?: 'md' | 'lg';
  /** Lề trái phải hẹp, cho đầu trang và hàng nhiều nút. */
  dense?: boolean;
  /** Chữ thường thay vì đậm, cho nút lọc xếp cạnh nhau. */
  quiet?: boolean;
  /** Rộng hết chỗ chứa. */
  fullWidth?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  /** Đang chờ: có vòng quay, không bấm được, nhãn giữ nguyên. */
  loading?: boolean;
  /** Nút chọn một trong nhiều (chip): nền đặc khi đang chọn. */
  selected?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

export type ELGlassActionButtonProps = Place & {
  label: string;
  pendingLabel: string;
  successLabel: string;
  /** Nhãn lỗi là một hành động, bấm lại được. */
  errorLabel?: string;
  icon?: IconName;
  material?: 'clear' | 'tinted';
  /** Trả về Promise; Promise hỏng thì nút sang trạng thái lỗi. */
  onAction: () => unknown;
};

export type GlassAction = {
  key: string;
  label: string;
  icon: IconName;
  /** Đang bật: icon tô đặc. */
  active?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

export type ELGlassButtonGroupProps = Place & { items: GlassAction[]; accessibilityLabel: string };

export type GlassTabItem<K extends string = string> = { key: K; label: string; icon: IconName };

export type ELGlassTabBarProps<K extends string = string> = Place & {
  items: readonly GlassTabItem<K>[];
  value: K;
  onChange: (key: K) => void;
  /** Bấm lại tab đang chọn. */
  onReselect?: (key: K) => void;
};

export type ELGlassTabsProps<K extends string = string> = Place & {
  /** Hai tới bốn mục, nhãn một tới hai từ. Nhiều hơn thì dùng MCChipRow. */
  options: readonly { key: K; label: string }[];
  value: K;
  onChange: (key: K) => void;
  accessibilityLabel: string;
};

export type ELGlassInputProps = Place & {
  /** Nhãn phía trên ô. Ô tìm kiếm không có nhãn nhìn thấy thì dùng ELGlassSearch. */
  label?: string;
  accessibilityLabel?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  type?: 'text' | 'tel' | 'email' | 'password' | 'code' | 'search';
  icon?: IconName;
  /** Câu lỗi dưới ô, có icon và được VoiceOver đọc. */
  error?: string;
  hint?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  maxLength?: number;
  onSubmit?: () => void;
  onFocus?: () => void;
};

export type ELGlassSelectProps = Place & {
  label: string;
  options: readonly { key: string; label: string }[];
  value: string | null;
  onChange: (key: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

export type ELGlassToggleProps = Place & {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
};

export type ELGlassRangeSliderProps = Place & {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
};

export type ELGlassDialogProps = {
  visible: boolean;
  title: string;
  text?: string;
  /** Bỏ trống thì hộp chỉ có một nút. */
  cancelLabel?: string;
  confirmLabel: string;
  confirmKind?: 'solid' | 'quiet' | 'destructive';
  onConfirm: () => void;
  /** Bấm nút huỷ. */
  onCancel?: () => void;
};

export type GlassMenuItem = { key: string; label: string; icon?: IconName; selected?: boolean; destructive?: boolean; onPress: () => void };

export type ELGlassMenuProps = Place & {
  icon?: IconName;
  accessibilityLabel: string;
  heading?: string;
  items: GlassMenuItem[];
};

export type ToastOptions = {
  title: string;
  text?: string;
  kind?: 'success' | 'info' | 'warning' | 'error';
  actionLabel?: string;
  onAction?: () => void;
};

export type ELGlassAccordionProps = Place & { items: { key: string; title: string; content: ReactNode }[] };

export type ELGlassSlideToConfirmProps = Place & {
  label: string;
  pendingLabel: string;
  successLabel: string;
  errorLabel: string;
  disabled?: boolean;
  onConfirm: () => unknown;
};
