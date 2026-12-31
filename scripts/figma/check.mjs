/**
 * Kiểm tra cấu trúc component của file Figma "Update Phone IOS" theo rule ở design/.rules/.
 *
 * Cách chạy (Node 20 trở lên), từ gốc repo:
 *   node scripts/figma/check.mjs                Tải file qua Figma REST API rồi kiểm tra.
 *   node scripts/figma/check.mjs file.json      Kiểm tra một file JSON đã tải sẵn (kết quả của GET /v1/files/:key).
 *   node scripts/figma/check.mjs --snippet      In đoạn mã chạy ngay trong Figma, không cần token.
 *   node --test "scripts/figma/*.test.mjs"    Chạy test của chính bộ rule.
 *
 * Tham số:
 *   FIGMA_TOKEN  biến môi trường, chỉ cần khi tải qua REST API. Token đọc file là đủ. Không ghi token vào repo.
 *   FIGMA_FILE   biến môi trường, mã file khác nếu cần. Mặc định là file của dự án.
 *
 * Đoạn mã của --snippet dán vào Console của Figma (Plugins > Development > Show/Hide console),
 * hoặc đưa cho agent chạy bằng công cụ use_figma. Nó chỉ đọc, không sửa file.
 *
 * Mã thoát: 0 khi không có lỗi, 1 khi có lỗi, 2 khi không đọc được file.
 */
import { readFile } from 'node:fs/promises';
import { check, collectSets, report } from './rules.mjs';
import { restAdapter } from './rest.mjs';

const FILE = process.env.FIGMA_FILE || 'PlRv3SQ5yzU6Rul2RR7NFk';

async function snippet() {
  const source = await readFile(new URL('./rules.mjs', import.meta.url), 'utf8');
  return `(async () => {
${source.replace(/^export /gm, '')}
figma.skipInvisibleInstanceChildren = true;
for (const page of figma.root.children) if (!page.isPageDivider) await page.loadAsync();
const mains = new Map();
for (const page of figma.root.children) for (const i of page.findAllWithCriteria({ types: ['INSTANCE'] })) {
  // Trang flow chỉ xét màn đặt ngoài cùng. Bỏ lớp lồng bên trong để không quá giờ.
  if (FLOW_PAGE.test(page.name) && i.id.startsWith('I')) continue;
  const m = await i.getMainComponentAsync();
  if (m) mains.set(i.id, { set: m.parent?.type === 'COMPONENT_SET' ? m.parent.name : m.name, variant: m.name, id: m.id });
}
const text = report(check(figma.root, (i) => mains.get(i.id) || null), collectSets(figma.root).length);
console.log(text);
return text;
})()`;
}

async function load(path) {
  if (path) return JSON.parse(await readFile(path, 'utf8'));
  if (!process.env.FIGMA_TOKEN) throw new Error('Thiếu FIGMA_TOKEN. Đặt biến này, truyền một file JSON, hoặc dùng --snippet.');
  const res = await fetch(`https://api.figma.com/v1/files/${FILE}`, { headers: { 'X-Figma-Token': process.env.FIGMA_TOKEN } });
  if (!res.ok) throw new Error(`Figma trả về ${res.status} ${res.statusText}`);
  return res.json();
}

const arg = process.argv[2];
if (arg === '--snippet') console.log(await snippet());
else {
  try {
    const { root, mainOf, descriptionOf } = restAdapter(await load(arg));
    const found = check(root, mainOf, descriptionOf);
    console.log(report(found, collectSets(root).length));
    process.exitCode = found.some((f) => f.level === 'lỗi') ? 1 : 0;
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
