// Màu của app. App chỉ có chế độ tối, nên mỗi token ngữ nghĩa giữ giá trị ở cột Dark của design/DESIGN-TOKEN.md.
// Sửa giá trị thì sửa ở design/ trước.
export const colors = {
  'bg-layer-1': '#121212',
  'bg-layer-2': '#1E1E1E',
  'bg-layer-3': '#232323',
  'bg-layer-4_strong': '#454545',
  'bg-hover_press': '#2C2C2C',
  'bg-selected_strong': '#FFFFFF',
  'bg-inverse': '#FFFFFF',
  'bg-disabled': '#2C2C2C',
  'bg-brand-primary': '#F37920',
  'bg-brand-primary_press': '#FF9B53',
  'bg-brand-primary_subtle': '#4A1F00',
  'bg-error': '#FF5C53',
  'bg-error_subtle': '#550D09',
  'bg-success': '#45D669',
  'bg-success_subtle': '#0A4E1B',
  'bg-warning': '#FFA723',
  'bg-warning_subtle': '#553300',

  'object-primary': '#FFFFFF',
  'object-secondary': '#A0A0A0',
  'object-placeholder': '#A0A0A0',
  'object-disabled': '#666666',
  'object-inverse': '#121212',
  // Chữ trên nền cam là màu trắng theo quyết định của chủ dự án, khác cột Dark trong design/. Trên nền đỏ dùng object-inverse.
  'object-onbrand': '#FFFFFF',
  'object-brand-primary': '#FF9B53',
  'object-error': '#FF807A',
  'object-success': '#5CF883',
  'object-warning': '#FFBB54',

  'border-default': '#3D3D3D',
  'border-default_strong': '#888888',
  'border-selected': '#FFFFFF',
  'border-focus': '#FFFFFF',
  'border-error': '#FF5C53',

  // design/DESIGN-TOKEN.md còn để "?" ở ba token này. Giá trị tạm, theo quy ước bậc của thang màu.
  'bg-selected': '#2C2C2C',
  'bg-skeleton': '#2C2C2C',
  'bg-overlay': 'rgba(0,0,0,0.6)',

  // Chưa có trong design/DESIGN-TOKEN.md: chữ và nền nằm trên poster, video.
  'object-onmedia': '#FFFFFF',
  'object-onmedia_secondary': '#D0D0D0',
  'object-onmedia_inverse': '#121212',
  'object-onmedia_warning': '#FFBB54',
  'bg-media': '#000000',
  'bg-media_scrim': 'rgba(0,0,0,0.72)',
  'bg-media_track': 'rgba(255,255,255,0.32)',
} as const satisfies Record<string, string>;

export type ColorToken = keyof typeof colors;
export type ObjectToken = Extract<ColorToken, `object-${string}`>;
