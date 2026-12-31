/**
 * Tìm và lấy từng icon trong bộ Solar (480 Design, CC BY 4.0) để thêm vào trang 🍀 ICON của file Figma.
 *
 * Cách chạy (Node 20 trở lên, có mạng và npm), từ gốc repo:
 *   node scripts/figma/icon.mjs find wallet              Liệt kê icon có chữ "wallet" trong tên.
 *   node scripts/figma/icon.mjs find wallet --preview    Như trên, ghi thêm trang HTML để xem hình.
 *   node scripts/figma/icon.mjs svg wallet-2             In SVG, dán thẳng vào Figma được. Thêm --bold để lấy kiểu Bold.
 *   node scripts/figma/icon.mjs add wallet-2=wallet --group "Tài khoản và gói"
 *                                                        In đoạn mã tạo component Icon/wallet trong Figma.
 *
 * Tham số:
 *   Từ khoá tìm là tiếng Anh, theo tên của Solar. Nhiều từ khoá thì ra icon khớp một trong các từ.
 *   add nhận nhiều cặp <tên Solar>=<tên trong file>. Tên trong file có đuôi -fill thì lấy kiểu Bold, còn lại lấy Outline.
 *   --group "Tên nhóm" là nhóm trên trang 🍀 ICON, bắt buộc với add. Gõ sai thì đoạn mã báo các nhóm đang có.
 *
 * Bộ icon tải một lần vào thư mục tạm của máy, không lưu vào repo.
 * Icon tải về lần đầu cần vài giây, các lần sau chạy ngay.
 * Đoạn mã của add dán vào Console của Figma (Plugins > Development > Show/Hide console),
 * hoặc đưa cho agent chạy bằng công cụ use_figma. Icon trùng tên đã có thì bỏ qua.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const PACKAGE = '@iconify-json/solar@1';

function loadSolar() {
  const dir = join(tmpdir(), 'mytv-solar-icons');
  const file = join(dir, 'package', 'icons.json');
  if (!existsSync(file)) {
    mkdirSync(dir, { recursive: true });
    const tarball = execFileSync('npm', ['pack', PACKAGE, '--silent', '--pack-destination', dir], { encoding: 'utf8' }).trim().split('\n').pop();
    execFileSync('tar', ['xzf', join(dir, tarball), '-C', dir]);
  }
  return JSON.parse(readFileSync(file, 'utf8')).icons;
}

/** Tên icon không kèm kiểu, khớp ít nhất một từ khoá. */
export function find(icons, words) {
  return Object.keys(icons)
    .filter((name) => name.endsWith('-outline'))
    .map((name) => name.slice(0, -'-outline'.length))
    .filter((name) => words.some((word) => name.includes(word.toLowerCase())))
    .sort((a, b) => a.length - b.length || a.localeCompare(b));
}

export function svg(icons, solar, bold = false, color = '#ffffff') {
  const icon = icons[`${solar}-${bold ? 'bold' : 'outline'}`];
  if (!icon) throw new Error(`Solar không có icon "${solar}". Tìm tên bằng lệnh find.`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${icon.body.replaceAll('currentColor', color)}</svg>`;
}

/** Đổi "wallet-2=wallet" thành { name, solar, svg }. */
export function parsePair(icons, pair) {
  const [solar, name = solar] = pair.split('=');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) throw new Error(`Tên "${name}" phải là chữ thường, nối bằng gạch ngang.`);
  return { name: `Icon/${name}`, solar, svg: svg(icons, solar, name.endsWith('-fill')) };
}

/** Chạy trong Figma. Trả về dòng báo cáo. */
export async function addToFigma(figma, items, group) {
  const page = figma.root.children.find((p) => p.name === '🍀 ICON');
  if (!page) return 'Không thấy trang 🍀 ICON';
  await page.loadAsync();
  const color = (await figma.variables.getLocalVariablesAsync('COLOR')).find((v) => v.name === 'màu/object-primary');
  const groups = page.findAll((n) => n.type === 'FRAME' && n.name.startsWith('Nhóm '));
  const row = groups.find((n) => n.name === `Nhóm ${group}`)?.findOne((n) => n.name === 'Các icon');
  if (!row) return `Không thấy nhóm "${group}". Đang có: ${groups.map((n) => n.name.slice(5)).join(', ')}`;
  const cellSample = row.children[0];
  const out = [];
  for (const item of items) {
    if (page.findOne((n) => n.type === 'COMPONENT' && n.name === item.name)) { out.push(`${item.name}: đã có`); continue; }
    const drawing = figma.createNodeFromSvg(item.svg);
    const shape = figma.flatten(drawing.children.slice(), drawing);
    const paint = { type: 'SOLID', color: { r: 1, g: 1, b: 1 } };
    shape.fills = [color ? figma.variables.setBoundVariableForPaint(paint, 'color', color) : paint];
    shape.strokes = [];
    shape.name = 'Hình';
    shape.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
    const icon = figma.createComponent();
    icon.resize(24, 24);
    icon.fills = [];
    icon.name = item.name;
    icon.description = `Solar: ${item.solar}`;
    const { x, y } = shape;
    icon.appendChild(shape);
    shape.x = x;
    shape.y = y;
    drawing.remove();
    // Ô mẫu có icon và tên: nhân ô rồi thay icon, để ô mới giống các ô cũ.
    const cell = cellSample.clone();
    row.appendChild(cell);
    cell.children.filter((n) => n.type !== 'TEXT').forEach((n) => n.remove());
    cell.insertChild(0, icon);
    const label = cell.children.find((n) => n.type === 'TEXT');
    await figma.loadFontAsync(label.fontName);
    label.characters = item.name.slice('Icon/'.length);
    cell.name = `Ô ${label.characters}`;
    out.push(`${item.name}: đã thêm`);
  }
  return out.join('\n');
}

function preview(icons, names) {
  const file = join(tmpdir(), 'mytv-solar-icons', 'preview.html');
  const cells = names.map((n) => `<div>${svg(icons, n)}${svg(icons, n, true)}<p>${n}</p></div>`).join('');
  writeFileSync(file, `<!doctype html><meta charset="utf-8"><title>Solar</title><style>body{background:#161616;color:#aaa;font:13px system-ui;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:24px;padding:24px}div{text-align:center}svg{width:32px;height:32px;margin:0 6px}</style>${cells}`);
  return file;
}

function main([command, ...rest]) {
  const at = rest.indexOf('--group');
  const group = at >= 0 ? rest.splice(at, 2)[1] : '';
  const words = rest.filter((w) => !w.startsWith('--'));
  if (!['find', 'svg', 'add'].includes(command) || !words.length || (command === 'add' && !group)) {
    console.error('Dùng: node scripts/figma/icon.mjs find|svg|add <...>. Xem comment đầu file.');
    process.exit(1);
  }
  const icons = loadSolar();
  if (command === 'find') {
    const names = find(icons, words);
    console.log(names.length ? names.join('\n') : 'Không có icon nào khớp.');
    if (rest.includes('--preview')) console.log(`\nXem hình: ${preview(icons, names)}`);
  } else if (command === 'svg') {
    console.log(svg(icons, words[0], rest.includes('--bold')));
  } else {
    const items = words.map((pair) => parsePair(icons, pair));
    console.log(`(async () => {\n${addToFigma}\nconsole.log(await addToFigma(figma, ${JSON.stringify(items)}, ${JSON.stringify(group)}));\n})();`);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exit(1); }
}
