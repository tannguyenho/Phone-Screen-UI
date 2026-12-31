/**
 * Test của bộ rule cấu trúc component Figma.
 * Cách chạy, từ gốc repo: node --test "scripts/figma/*.test.mjs"
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { check } from './rules.mjs';
import { restAdapter } from './rest.mjs';

const five = (more = '') => `Nó là gì: a\nMô tả chi tiết: b.${more}\nDùng khi nào: c\nKhông dùng khi nào: d\nKeyword: e`;
const auto = { layoutMode: 'VERTICAL' };
const use = (componentId, extra = {}) => ({ type: 'INSTANCE', name: 'x', componentId, ...extra });
const one = (id, name, children = [], extra = {}) => ({ type: 'COMPONENT', id, name, children, ...auto, ...extra });
const set = (id, name, property, variants, extra = {}) => ({
  type: 'COMPONENT_SET', id, name, children: variants,
  componentPropertyDefinitions: { [property]: { type: 'VARIANT', variantOptions: variants.map((v) => v.name.split('=')[1]) }, ...extra },
});

/** Một file nhỏ đúng mọi rule; mỗi test sửa một chỗ. */
function sample() {
  const parts = {
    el: one('e', '_EL_Text', [{ type: 'TEXT', name: 'Chữ', componentPropertyReferences: { characters: 'Chữ#1' } }], { componentPropertyDefinitions: { 'Chữ#1': { type: 'TEXT' } } }),
    mc: set('m', '_MC_Row', 'Kiểu', [one('m1', 'Kiểu=Thường', [use('e')]), one('m2', 'Kiểu=Hai dòng', [use('e'), use('e')])]),
    sf: one('s', '_SF_List', [use('m1'), use('m2')]),
    tp: one('t', '_TP_List', [use('e')]),
    sc: set('c', '_SC_Home', 'Trạng thái', [one('c1', 'Trạng thái=mac-dinh', [use('t', { children: [use('s')] })])]),
  };
  const page = (name, ...children) => ({ type: 'CANVAS', name, children });
  const file = {
    document: {
      type: 'DOCUMENT',
      children: [page('→ A Mở app', { type: 'FRAME', name: 'F-001', children: [use('c1')] }), page('🍀 ELEMENT', parts.el), page('🍀 MAIN COMPONENT', parts.mc), page('🍀 TEMPLATE', parts.tp), page('→ SF 01 Trang chủ', parts.sf), page('→ SC 01 Trang chủ', parts.sc)],
    },
    components: { e: { name: '_EL_Text', description: 'Chữ.' }, s: { name: '_SF_List', description: five(' Ghép từ _MC_Row.') }, t: { name: '_TP_List', description: 'Trang danh sách.' } },
    componentSets: { m: { name: '_MC_Row', description: five(' Ghép từ _EL_Text.') }, c: { name: '_SC_Home', description: five() } },
  };
  return { file, ...parts };
}
const run = (file) => { const a = restAdapter(file); return check(a.root, a.mainOf, a.descriptionOf); };
const rules = (file) => [...new Set(run(file).map((f) => f.rule))];

test('file đúng rule thì không báo gì', () => assert.deepEqual(run(sample().file), []));

const cases = {
  'giá trị đánh số': [(s) => rename(s.mc, 1, 'thuong-2'), 'ten-gia-tri'],
  'giá trị tả lớp bên trong': [(s) => rename(s.mc, 1, 'co-icon'), 'ten-gia-tri'],
  'property chưa đặt tên': [(s) => { s.mc.componentPropertyDefinitions = { 'Property 1': s.mc.componentPropertyDefinitions['Kiểu'] }; }, 'ten-property'],
  'property chỉ một giá trị': [(s) => { s.mc.children.pop(); s.mc.componentPropertyDefinitions['Kiểu'].variantOptions.pop(); s.sf.children.pop(); }, 'property-mot-gia-tri'],
  'property không gắn lớp nào': [(s) => { s.mc.componentPropertyDefinitions['Có icon#2'] = { type: 'BOOLEAN' }; }, 'property-khong-gan'],
  'hai variant cùng cấu trúc': [(s) => s.mc.children[1].children.pop(), 'variant-trung'],
  'chữ vẽ rời trong main component': [(s) => s.mc.children[0].children.push({ type: 'TEXT', name: 'rời' }), 'chi-dung-instance'],
  'khung không có auto layout': [(s) => s.sf.children.push({ type: 'FRAME', name: 'Hàng', children: [use('m1')] }), 'auto-layout'],
  'quá nhiều lớp absolute': [(s) => { s.sf.children.push(use('m1')); s.sf.children.forEach((c) => { c.layoutPositioning = 'ABSOLUTE'; }); }, 'it-absolute'],
  'main component dùng snowflake': [(s) => s.mc.children[0].children.push(use('s')), 'chieu-tang'],
  'mô tả nhắc component đã xoá': [(s) => { s.file.componentSets.m.description += ' _MC_Cu'; }, 'mo-ta'],
  'mô tả thiếu mục': [(s) => { s.file.components.s.description = 'Danh sách.'; }, 'mo-ta'],
  'mô tả ghi sai thành phần': [(s) => s.sf.children.push(use('e')), 'mo-ta'],
  'component đặt sai trang': [(s) => { const p = s.file.document.children; p[1].children.push(p[4].children.pop()); }, 'dung-trang'],
  'trạng thái không có trong flow': [(s) => { s.file.document.children[0].children = []; }, 'trang-thai-trong-flow'],
  'flow đặt main component': [(s) => s.file.document.children[0].children[0].children.push(use('m1')), 'flow-chi-co-man'],
  'snowflake không ai dùng': [(s) => { s.sc.children[0].children[0].children = []; }, 'khong-dung'],
  'khối rộng hết khung mà đặt cố định': [(s) => { Object.assign(s.sf, { width: 402, paddingLeft: 20, paddingRight: 20, boundVariables: { paddingLeft: {} } }); Object.assign(s.sf.children[0], { width: 362, layoutSizingHorizontal: 'FIXED' }); }, 'co-gian'],
  'lề màn khác 20': [(s) => Object.assign(s.sf, { width: 402, paddingLeft: 16, paddingRight: 16 }), 'le-trang'],
  'lề 20 gõ tay, không gắn biến': [(s) => Object.assign(s.sf, { width: 402, paddingLeft: 20, paddingRight: 20 }), 'le-trang'],
  'bật lớp phủ mà không có gì': [(s) => { const t = s.sc.children[0].children[0]; t.componentProperties = { 'Có lớp phủ#1': { type: 'BOOLEAN', value: true } }; t.children.push({ type: 'SLOT', name: 'Lớp phủ', children: [] }); }, 'lop-phu-rong'],
  'nút bị làm mờ bằng tay': [(s) => { s.el.name = '_EL_GlassButton'; s.mc.children[0].children[0].opacity = 0.4; }, 'mo-bang-tay'],
  'instance trỏ về component đã xoá': [(s) => { s.file.components.cu = { name: '_MC_Row/ban-cu' }; s.sf.children.push(use('cu')); }, 'mat-component-goc'],
  'màn có hai template': [(s) => s.sc.children[0].children.push(use('t')), 'mot-template'],
};
test('khối fill, lề gắn biến, hàng tự đệm 8 và nút Bị tắt thì hợp lệ', () => {
  const s = sample();
  Object.assign(s.sf, { width: 402, paddingLeft: 20, paddingRight: 20, boundVariables: { paddingLeft: {} } });
  Object.assign(s.sf.children[0], { width: 362, layoutSizingHorizontal: 'FILL' });
  s.el.name = '_EL_GlassButton';
  s.file.componentSets.m.description = five(' Ghép từ _EL_GlassButton.');
  Object.assign(s.mc.children[0].children[0], { opacity: 0.4, componentProperties: { 'Trạng thái': { type: 'VARIANT', value: 'Bị tắt' } } });
  Object.assign(s.tp, { width: 402, paddingLeft: 12, paddingRight: 12 });
  assert.deepEqual(run(s.file), []);
});
test('khung hình vẽ trong element không cần auto layout', () => {
  const s = sample();
  s.el.children.push({ type: 'FRAME', name: 'Hình vẽ', children: [{ type: 'GROUP', name: 'g', children: [{ type: 'VECTOR', name: 'v' }] }] });
  assert.deepEqual(run(s.file), []);
});
test('hai trường hợp snowflake khác chữ thì hợp lệ, giống hết thì báo', () => {
  const s = sample();
  const text = (t) => use('m1', { children: [{ type: 'TEXT', name: 'Chữ', characters: t }] });
  const list = set('s', '_SF_List', 'Trường hợp', [one('s1', 'Trường hợp=het-han', [text('Hết hạn')]), one('s2', 'Trường hợp=con-han', [text('Còn hạn')])]);
  const pages = s.file.document.children;
  pages[4].children = [list];
  s.file.componentSets.s = s.file.components.s;
  s.sc.children[0].children[0].children = [use('s1'), use('s2'), use('m2')];
  assert.deepEqual(rules(s.file), []);
  list.children[1].children = [text('Hết hạn')];
  assert.deepEqual(rules(s.file), ['variant-trung']);
});
function rename(target, i, value) {
  target.children[i].name = `Kiểu=${value}`;
  target.componentPropertyDefinitions['Kiểu'].variantOptions[i] = value;
}
for (const [name, [breakIt, expected]] of Object.entries(cases)) {
  test(`báo ${expected} khi ${name}`, () => {
    const s = sample();
    breakIt(s);
    assert.ok(rules(s.file).includes(expected), `nhận được: ${rules(s.file)}`);
  });
}
