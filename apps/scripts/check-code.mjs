// Soát mã nguồn theo các ranh giới trong ARCHITECTURE.md và rule giao diện.
// Dùng: node scripts/check-code.mjs [thư mục hoặc file trong src…]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = join(import.meta.dirname, '..', 'src');
const only = process.argv.slice(2).map((p) => p.replaceAll('\\', '/').replace(/^(apps\/)?src\//, ''));

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(name) ? [path] : [];
  });

const inside = (file, ...dirs) => dirs.some((dir) => file.startsWith(dir));
const base = (file) => file.split('/').pop();

/** Mỗi luật: mã lỗi, những file phải soát, mẫu cấm, lời giải thích. */
const RULES = [
  ['CO_CHU_VIET_TAY', (f) => !inside(f, 'theme/') && !['ELText.tsx', 'ELGlassInput.tsx', 'ELRankNumber.tsx'].includes(base(f)) && !/\.web\.tsx$/.test(f), /\b(fontSize|lineHeight|fontWeight|fontFamily|letterSpacing)\s*:/, 'Chữ đi qua ELText với một trong 11 kiểu của Apple'],
  ['TEXT_THUONG', (f) => !['ELText.tsx'].includes(base(f)), /import\s*{[^}]*\bText\b[^}]*}\s*from\s*'react-native'/, 'Dùng ELText thay cho Text'],
  ['MAU_VIET_TAY', (f) => !inside(f, 'theme/') && !['ELAvatar.tsx', 'ELScrim.tsx', 'ELRankNumber.tsx', 'ELGlassRangeSlider.tsx', 'OnMedia.web.tsx'].includes(base(f)), /(['"`])#[0-9a-fA-F]{3,8}\1|\brgba?\(/, 'Màu lấy từ theme'],
  ['KINH_NGOAI_EL', (f) => !base(f).startsWith('EL') && !['OnMedia.web.tsx'].includes(base(f)), /from\s*'(expo-glass-effect|expo-blur)'|vendor\/liquid-glass/, 'Kính chỉ dựng trong component EL*'],
  ['TANG_DU_LIEU', (f) => inside(f, 'api/', 'types/', 'lib/'), /from\s*'(react-native|expo-[^']*|expo|react)'/, 'api, types, lib là TypeScript thuần'],
  ['STORE_THUAN', (f) => inside(f, 'stores/'), /from\s*'(react-native|expo-[^']*)'/, 'stores không dùng react-native hay expo-*'],
  ['EL_GOI_LEN_TREN', (f) => inside(f, 'components/') && base(f).startsWith('EL'), /from\s*'(\.\/|@\/components\/)(MC|TP)|@\/features\//, 'EL không gọi MC, TP hay SF'],
  ['COMPONENT_GOI_FEATURE', (f) => inside(f, 'components/'), /@\/features\//, 'components không gọi features'],
  ['GOI_DESIGN', () => true, /design\/builder-studio/, 'apps không import từ design/builder-studio'],
  ['CHUA_DUNG_MAN', () => true, /\bTPSoon\b/, 'Màn còn là khung tạm'],
  ['LINK_TAM', () => true, /figma\.com|figma-alpha-api|s3[.-][a-z0-9-]*\.amazonaws/, 'Ảnh phải nằm trong assets, không để link Figma'],
  ['CHAM_THAN', (f) => !inside(f, 'theme/'), /(['"`>])[^'"`<>{}=]*\p{L}{2,}[^'"`<>{}=]*!\s*(['"`<])/u, 'Câu chữ không dùng dấu chấm than'],
  ['TAG_DO_TUOI', (f) => !inside(f, 'features/player/') && base(f) !== 'MCVideoStage.tsx', /<ELBadge[^>]*ageRating/, 'Tag độ tuổi chỉ có ở trình phát'],
  ['TAG_QUYEN_XEM', (f) => !inside(f, 'lib/', 'api/'), /<ELBadge[^>]*(Cần gói|Miễn phí|Có tập miễn phí)/, 'Thẻ và trang không có tag quyền xem'],
  ['ALERT_HE_THONG', () => true, /\bAlert\.alert\b|\bwindow\.(alert|confirm)\b/, 'Hỏi bằng ask(), báo bằng showToast()'],
];

const errors = [];
for (const path of files(ROOT)) {
  const file = relative(ROOT, path).split(sep).join('/');
  if (inside(file, 'vendor/')) continue;
  if (only.length && !only.some((p) => file.startsWith(p))) continue;
  const lines = readFileSync(path, 'utf8').split('\n');
  for (const [code, applies, pattern, why] of RULES) {
    if (!applies(file)) continue;
    lines.forEach((line, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line) || line.includes('soát-bỏ-qua')) return;
      if (pattern.test(line)) errors.push(`${code}  src/${file}:${i + 1}  ${why}\n     ${line.trim().slice(0, 140)}`);
    });
  }
  // Route mỏng: phần dựng hình nằm ở features.
  if (inside(file, 'app/') && !base(file).startsWith('_') && lines.length > 60) errors.push(`ROUTE_DAY  src/${file}  ${lines.length} dòng, route chỉ đọc tham số rồi gọi SF`);
}
console.log(errors.length ? errors.join('\n') + `\n${errors.length} lỗi` : 'ĐẠT, không có lỗi');
process.exitCode = errors.length ? 1 : 0;
