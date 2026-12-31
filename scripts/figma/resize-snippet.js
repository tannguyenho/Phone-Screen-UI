/**
 * Thử co giãn: đặt từng màn _SC_ dọc vào một bề rộng khác 402, tìm lớp tràn mép hoặc không co theo.
 *
 * Cách chạy: đổi WIDTH rồi dán cả file vào Console của Figma, hoặc đưa cho agent chạy bằng use_figma
 * (khi đó bỏ dòng console.log và dùng return). Script tạo bản sao tạm của từng màn rồi xoá ngay.
 * Bề rộng nên thử: 375 (iPhone nhỏ) và 440 (iPhone lớn nhất).
 */
(async () => {
  const WIDTH = 375;
  const PHONE = 402;
  // Ảnh nền và lớp phủ được phép tràn; dải tab và tường poster là vùng cuộn hoặc trang trí.
  const FREE = /^(_EL_Image|_EL_Ambient|_EL_Scrim|_EL_Backdrop|Liquid)/;
  const isScroll = (node, owner) => (owner === '_MC_TextTabs' && node.name === 'Chữ') || owner === '_SF_LoginPosterWall'
    || (node.layoutMode === 'HORIZONTAL' && /^Hàng( nút)?$/.test(node.name) && node.width > WIDTH);

  figma.skipInvisibleInstanceChildren = true;
  const wrong = [];
  let total = 0;
  for (const page of figma.root.children.filter((p) => /^→ SC \d\d /.test(p.name))) {
    await page.loadAsync();
    for (const set of page.findAllWithCriteria({ types: ['COMPONENT_SET'] })) for (const variant of set.children) {
      if (Math.round(variant.width) !== PHONE) continue;
      total += 1;
      const copy = variant.createInstance();
      try {
        page.appendChild(copy);
        copy.x = -9000;
        copy.resize(WIDTH, copy.height);
        const left = copy.absoluteBoundingBox.x;
        const look = (node, owner) => {
          for (const child of node.children || []) {
            const box = child.visible && child.absoluteBoundingBox;
            if (!box || FREE.test(child.name) || isScroll(child, owner)) continue;
            const over = box.x + box.width - left > WIDTH + 1;
            const short = WIDTH > PHONE && child.type === 'INSTANCE' && Math.round(box.width) === PHONE;
            if (over || short) wrong.push(`${set.name} / ${variant.name}: ${owner} > ${child.name} rộng ${Math.round(box.width)}`);
            else look(child, child.type === 'INSTANCE' && /^_/.test(child.name) ? child.name : owner);
          }
        };
        look(copy, set.name);
      } finally {
        copy.remove();
      }
    }
  }
  console.log([`${total} màn ở bề rộng ${WIDTH}, ${wrong.length} chỗ sai`, ...wrong].join('\n'));
})();
