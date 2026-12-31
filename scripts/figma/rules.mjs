/**
 * Bộ rule cấu trúc component của file Figma "Update Phone IOS".
 *
 * Làm gì: nhận cây node của file, trả về danh sách chỗ sai rule. Thuần JavaScript,
 * không import gì, nên chạy được cả trong Node lẫn ngay trong Figma.
 * Cách chạy: không chạy trực tiếp. Xem check.mjs.
 * Rule gốc: design/.rules/MAIN-COMPONENT-RULE.md, SNOWFLAKE-RULE.md, SCREEN-RULE.md.
 */

const TIERS = {
  EL: { page: /ELEMENT$/, uses: ['EL'] },
  MC: { page: /MAIN COMPONENT$/, uses: ['EL', 'MC'] },
  SF: { page: /^→ SF \d\d /, uses: ['EL', 'MC', 'SF'] },
  TP: { page: /TEMPLATE$/, uses: ['EL', 'MC'] },
  SC: { page: /^→ SC \d\d /, uses: ['TP', 'SF'] },
};
const FLOW_PAGE = /^→ (00|[A-K]) /;
const SECTIONS = ['Nó là gì', 'Mô tả chi tiết', 'Dùng khi nào', 'Không dùng khi nào', 'Keyword'];
const DRAWN = new Set(['TEXT', 'RECTANGLE', 'ELLIPSE', 'LINE', 'VECTOR', 'STAR', 'POLYGON', 'REGULAR_POLYGON', 'BOOLEAN_OPERATION', 'GROUP']);

/** Số lớp được bỏ qua auto layout trong một variant: huy hiệu đè góc ảnh, lớp phủ, vạch Home. */
const ABSOLUTE_LIMIT = { EL: 3, MC: 3, SF: 2, TP: 2, SC: 0 };

/** Màn iPhone rộng 402. Lề hai bên 20; danh sách có hàng tự đệm 8 thì lề 12, chữ vẫn cách mép 20. */
const PHONE = 402;
const PAGE_MARGIN = 20;
const ROW_INSET = 8;
/** Bảng trượt nổi cách mép màn 8, không theo lề trang. */
const SHEET = /(Sheet|Panel)$/;

const tierOf = (name) => (/^_(EL|MC|SF|TP|SC)_/.exec(name) || [])[1];
const layoutOf = (node) => node.layoutMode || 'NONE';
const widthOf = (node) => node.width ?? node.size?.x ?? node.absoluteBoundingBox?.width ?? 0;
const isPainted = (list) => Array.isArray(list) && list.some((paint) => paint.visible !== false);

/** Lớp rộng bằng lòng khung cha mà lại đặt cố định: khung cha đổi bề rộng thì nó không co theo. */
function isStuck(node, parent) {
  if (!['HORIZONTAL', 'VERTICAL'].includes(layoutOf(parent)) || parent.layoutSizingHorizontal === 'HUG') return false;
  if (node.layoutPositioning === 'ABSOLUTE' || node.layoutSizingHorizontal !== 'FIXED') return false;
  const inner = widthOf(parent) - (parent.paddingLeft || 0) - (parent.paddingRight || 0);
  return widthOf(node) >= 100 && Math.abs(widthOf(node) - inner) < 1;
}

/** Lề của khung rộng hết màn. Trả về null khi đúng. */
function wrongMargin(node) {
  if (Math.round(widthOf(node)) !== PHONE || layoutOf(node) === 'NONE') return null;
  const left = Math.round(node.paddingLeft || 0);
  if (!left || left === PAGE_MARGIN - ROW_INSET) return null;
  if (left !== PAGE_MARGIN) return `lề trái ${left}, phải là ${PAGE_MARGIN}`;
  return node.boundVariables?.paddingLeft ? null : `lề ${PAGE_MARGIN} chưa gắn biến lề/trang`;
}

/** Template đang bật lớp phủ trong khi vùng lớp phủ không có gì. */
function hasEmptyOverlay(node) {
  const on = Object.entries(node.componentProperties || {}).some(([key, p]) => key.split('#')[0] === 'Có lớp phủ' && p.value === true);
  if (!on) return false;
  const find = (n) => (n.name === 'Lớp phủ' ? n : (n.children || []).map(find).find(Boolean));
  const slot = find(node);
  return Boolean(slot) && !(slot.children || []).length;
}

/** Đi qua mọi lớp thuộc chính component, dừng ở instance (bên trong nó là việc của component khác). */
function walk(node, visit) {
  for (const child of node.children || []) {
    visit(child, node);
    if (child.type !== 'INSTANCE') walk(child, visit);
  }
}

/** Gom COMPONENT và COMPONENT_SET của file thành một danh sách "bộ". */
export function collectSets(root) {
  const sets = [];
  for (const page of root.children) {
    const visit = (node) => {
      if (node.type === 'COMPONENT_SET' || node.type === 'COMPONENT') {
        if (tierOf(node.name)) {
          sets.push({
            node,
            name: node.name,
            tier: tierOf(node.name),
            page: page.name,
            variants: node.type === 'COMPONENT_SET' ? node.children : [node],
            props: node.componentPropertyDefinitions || {},
          });
        }
      } else if (node.type !== 'INSTANCE') (node.children || []).forEach(visit);
    };
    page.children.forEach(visit);
  }
  return sets;
}

/** Khung chỉ chứa nét vẽ (icon, mặt cười): không có gì để auto layout sắp. */
const isDrawing = (node) => (node.children || []).every((c) => c.type !== 'TEXT' && c.type !== 'INSTANCE' && (DRAWN.has(c.type) || c.type === 'FRAME') && isDrawing(c));

/** Mọi chữ, màu, ảnh nhìn thấy được, kể cả bên trong instance. */
function content(node, out = []) {
  if (node.visible === false) return out;
  if (node.characters) out.push(node.characters);
  if (Array.isArray(node.fills)) for (const f of node.fills) if (f.visible !== false) out.push(JSON.stringify([f.type, f.color, f.opacity, f.imageHash || f.imageRef, f.gradientStops?.map((g) => [g.position, g.color])]));
  (node.children || []).forEach((child) => content(child, out));
  return out;
}

/**
 * Dấu vân tay của một variant. Main component so cấu trúc: hai variant chỉ khác nội dung mẫu là thừa.
 * Snowflake chốt cả nội dung, nên so thêm chữ, màu, ảnh: trùng hết mới là thừa.
 */
function signature(variant, mainOf, withContent) {
  const round = (n) => Math.round(n || 0);
  const box = (n) => [layoutOf(n), n.paddingLeft, n.paddingRight, n.paddingTop, n.paddingBottom, n.itemSpacing, n.primaryAxisAlignItems, n.counterAxisAlignItems].map((x) => x || 0).join();
  const sign = (n) => {
    const shown = n.visible === false ? '-' : '';
    if (n.type === 'INSTANCE') {
      const main = mainOf(n);
      const props = Object.values(n.componentProperties || {}).filter((p) => p.type !== 'TEXT').map((p) => String(p.value));
      return `${shown}${main ? main.set + '/' + main.variant : '?'}(${props.sort()})`;
    }
    return `${shown}${n.type}[${box(n)}](${(n.children || []).map(sign)})`;
  };
  return `${round(variant.width ?? variant.size?.x)}|${sign({ ...pick(variant), visible: true })}|${withContent ? content(variant).join('|') : ''}`;
}
const pick = (n) => ({
  type: 'COMPONENT', layoutMode: n.layoutMode, paddingLeft: n.paddingLeft, paddingRight: n.paddingRight, paddingTop: n.paddingTop,
  paddingBottom: n.paddingBottom, itemSpacing: n.itemSpacing, primaryAxisAlignItems: n.primaryAxisAlignItems,
  counterAxisAlignItems: n.counterAxisAlignItems, children: n.children,
});

/**
 * @param root    figma.root, hoặc `document` của Figma REST API.
 * @param mainOf  (instance) => { set, variant, id } | null
 * @param descriptionOf (node) => string
 * @returns {{ rule: string, level: 'lỗi' | 'cảnh báo', where: string, message: string }[]}
 */
export function check(root, mainOf, descriptionOf = (n) => n.description || '') {
  const found = [];
  const add = (level, rule, where, message) => found.push({ level, rule, where, message });
  const sets = collectSets(root);
  const names = new Set(sets.map((s) => s.name));
  const usedSets = new Set();
  const usedVariants = new Set();
  const flowUse = new Set();

  // Nơi dùng: mọi instance nằm trực tiếp trong một component hoặc một trang flow.
  const noteUse = (self) => (n) => {
    if (n.type !== 'INSTANCE') return;
    const main = mainOf(n);
    if (!main || main.set === self) return;
    usedSets.add(main.set);
    usedVariants.add(main.id);
  };
  for (const s of sets) for (const v of s.variants) walk(v, noteUse(s.name));

  // Instance swap: component chọn qua property cũng tính là được dùng.
  for (const page of root.children) {
    const deep = (n) => {
      if (n.type === 'INSTANCE') {
        const main = mainOf(n);
        if (main) { usedSets.add(main.set); usedVariants.add(main.id); }
      }
      (n.children || []).forEach(deep);
    };
    if (/^→ (SC|SF) /.test(page.name)) page.children.forEach(deep);
  }

  for (const page of root.children.filter((p) => FLOW_PAGE.test(p.name))) {
    const visit = (n) => {
      if (n.type === 'INSTANCE') {
        const main = mainOf(n);
        if (main && tierOf(main.set) === 'SC') flowUse.add(main.id);
        else if (main && tierOf(main.set)) add('lỗi', 'flow-chi-co-man', page.name, `đặt ${main.set}, flow chỉ dùng _SC_`);
      } else (n.children || []).forEach(visit);
    };
    page.children.forEach(visit);
  }

  const seen = new Set();
  for (const s of sets) {
    const { name, tier, variants, props } = s;
    const rule = TIERS[tier];

    if (!/^_(EL|MC|SF|TP|SC)_[A-Z][A-Za-z0-9]*$/.test(name)) add('lỗi', 'ten-component', name, 'tên phải là tiền tố tầng + PascalCase');
    if (seen.has(name)) add('lỗi', 'ten-component', name, 'trùng tên với component khác');
    seen.add(name);
    if (!rule.page.test(s.page)) add('lỗi', 'dung-trang', name, `nằm ở trang "${s.page}"`);

    // Property
    const refs = new Map();
    for (const v of variants) walk(v, (n) => {
      for (const ref of Object.values(n.componentPropertyReferences || {})) {
        if (!refs.has(ref)) refs.set(ref, new Set());
        refs.get(ref).add(v);
      }
    });
    for (const [key, def] of Object.entries(props)) {
      const label = key.split('#')[0];
      if (/^(Property|Variant|Thuộc tính) ?\d*$/i.test(label)) add('lỗi', 'ten-property', name, `property "${label}" chưa có tên có nghĩa`);
      if (def.type === 'VARIANT') {
        const options = def.variantOptions || [];
        if (options.length < 2 && tier !== 'SC') add('lỗi', 'property-mot-gia-tri', name, `"${label}" chỉ có giá trị "${options[0]}"`);
        for (const value of options) {
          if (/[^\d]-\d+$/.test(value)) add('lỗi', 'ten-gia-tri', name, `"${label}=${value}" đánh số, không nói lên trường hợp`);
          if (/^(co|khong)-(icon|anh|chu|nut)(-|$)/.test(value) && tier !== 'TP') add('lỗi', 'ten-gia-tri', name, `"${label}=${value}" tả lớp bên trong, dùng property bật tắt`);
          if (/^(true|false|on|off|yes|no|default)$/i.test(value)) add('lỗi', 'ten-gia-tri', name, `"${label}=${value}" không phải tiếng Việt có nghĩa`);
          if (['SF', 'TP', 'SC'].includes(tier) && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) add('lỗi', 'ten-gia-tri', name, `"${label}=${value}" phải viết kebab-case không dấu`);
        }
      } else if (def.type !== 'SLOT' && !refs.has(key)) add('lỗi', 'property-khong-gan', name, `"${label}" không điều khiển lớp nào`);
    }
    if (tier === 'SF' && Object.values(props).filter((d) => d.type === 'VARIANT').length > 1) add('lỗi', 'sf-mot-enum', name, 'chỉ được có một property trường hợp');

    // Bên trong
    for (const v of variants) {
      const at = v === s.node ? name : `${name} / ${v.name}`;
      let absolute = 0;
      if (layoutOf(v) === 'NONE' && (v.children || []).length && tier !== 'EL') add('lỗi', 'auto-layout', at, 'khung ngoài không có auto layout');
      const screen = [];
      const margin = tier === 'EL' || SHEET.test(name) ? null : wrongMargin(v);
      if (margin) add('lỗi', 'le-trang', at, margin);
      walk(v, (n, parent) => {
        if (tier !== 'EL' && isStuck(n, parent)) add('lỗi', 'co-gian', at, `"${n.name}" rộng cố định ${Math.round(widthOf(n))}, phải để fill`);
        const inside = tier !== 'EL' && n.type !== 'INSTANCE' && wrongMargin(n);
        if (inside) add('lỗi', 'le-trang', at, `"${n.name}" ${inside}`);
        if (n.type === 'FRAME' && layoutOf(n) === 'NONE' && (n.children || []).length && !(tier === 'EL' && isDrawing(n))) add('lỗi', 'auto-layout', at, `khung "${n.name}" không có auto layout`);
        if (n.layoutPositioning === 'ABSOLUTE') absolute += 1;
        if (tier !== 'EL' && DRAWN.has(n.type)) add('lỗi', 'chi-dung-instance', at, `lớp ${n.type} "${n.name}" vẽ rời`);
        if (['SF', 'SC'].includes(tier) && n.type === 'FRAME' && (isPainted(n.strokes) || (isPainted(n.fills) && n.fills.some((f) => f.type === 'IMAGE')))) add('lỗi', 'chi-dung-instance', at, `khung "${n.name}" tự tô ảnh hoặc viền`);
        if (n.type === 'INSTANCE') {
          const main = mainOf(n);
          const used = main && tierOf(main.set);
          if (!main) add('lỗi', 'mat-component-goc', at, `instance "${n.name}" không còn component gốc`);
          else if (used && !names.has(main.set)) add('lỗi', 'mat-component-goc', at, `"${n.name}" trỏ về ${main.set}, component đã bị xoá`);
          else if (used && !rule.uses.includes(used)) add('lỗi', 'chieu-tang', at, `dùng ${main.set}`);
          if (main && /Button$/.test(main.set) && n.opacity < 1 && n.componentProperties?.['Trạng thái']?.value !== 'Bị tắt') add('lỗi', 'mo-bang-tay', at, `${main.set} giảm độ mờ bằng tay, dùng Trạng thái=Bị tắt`);
          if (used === 'TP') {
            screen.push(main.set);
            if (hasEmptyOverlay(n)) add('lỗi', 'lop-phu-rong', at, '"Có lớp phủ" đang bật mà vùng lớp phủ trống');
          }
        }
      });
      const limit = ABSOLUTE_LIMIT[tier];
      if (absolute > limit) add('lỗi', 'it-absolute', at, `${absolute} lớp bỏ qua auto layout, tối đa ${limit}`);
      if (tier === 'SC' && screen.length !== 1) add('lỗi', 'mot-template', at, `có ${screen.length} template, phải đúng một`);
      if (tier === 'SC' && !flowUse.has(v.id)) add('lỗi', 'trang-thai-trong-flow', at, 'chưa có mặt trong flow nào');
      if (tier === 'SF' && !usedVariants.has(v.id)) add('lỗi', 'khong-dung', at, 'không nơi nào dùng');
    }
    if (tier !== 'SC' && !usedSets.has(name)) add(tier === 'EL' ? 'cảnh báo' : 'lỗi', 'khong-dung', name, 'cả component không nơi nào dùng');

    if (['MC', 'SF'].includes(tier)) {
      const bySign = new Map();
      for (const v of variants) {
        const key = signature(v, mainOf, tier === 'SF');
        if (bySign.has(key)) add('lỗi', 'variant-trung', name, `"${v.name}" giống hệt "${bySign.get(key)}"`);
        else bySign.set(key, v.name);
      }
    }

    // Mô tả
    const text = descriptionOf(s.node);
    if (!text.trim()) add('lỗi', 'mo-ta', name, 'chưa có mô tả');
    else {
      if (['MC', 'SF', 'SC'].includes(tier)) for (const part of SECTIONS) if (!new RegExp(`(^|\\n)${part}: \\S`).test(text)) add('lỗi', 'mo-ta', name, `thiếu mục "${part}"`);
      for (const ref of new Set(text.match(/_(EL|MC|SF|TP|SC)_[A-Za-z0-9]+/g) || [])) if (!names.has(ref)) add('lỗi', 'mo-ta', name, `nhắc ${ref}, component không tồn tại`);
      const built = /Ghép từ ([^\n]*?)\.(?= |\n|$)/.exec(text);
      if (built && ['MC', 'SF'].includes(tier)) {
        const real = new Set();
        for (const v of variants) walk(v, (n) => { const m = n.type === 'INSTANCE' && mainOf(n); if (m && tierOf(m.set)) real.add(m.set); });
        const told = new Set(built[1].match(/_(EL|MC|SF)_[A-Za-z0-9]+/g) || []);
        const off = [...real].filter((x) => !told.has(x)).concat([...told].filter((x) => !real.has(x)));
        if (off.length) add('lỗi', 'mo-ta', name, `mục "Ghép từ" lệch với cấu trúc: ${off.join(', ')}`);
      }
      if (/&(amp|quot|lt|gt);/.test(text)) add('lỗi', 'mo-ta', name, 'còn mã HTML trong mô tả');
    }
  }
  return found;
}

/** Bản tóm tắt để đọc. */
export function report(found, total) {
  const errors = found.filter((f) => f.level === 'lỗi');
  const lines = [`${total} component · ${errors.length} lỗi · ${found.length - errors.length} cảnh báo`];
  const byRule = new Map();
  for (const f of found) byRule.set(f.rule, [...(byRule.get(f.rule) || []), f]);
  for (const [rule, list] of byRule) {
    lines.push('', `${rule} (${list.length})`);
    for (const f of list) lines.push(`  ${f.level === 'lỗi' ? '✗' : '!'} ${f.where}: ${f.message}`);
  }
  return lines.join('\n');
}
