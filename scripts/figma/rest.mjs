/**
 * Đổi kết quả của Figma REST API (GET /v1/files/:key) sang dạng mà rules.mjs đọc được.
 * Cách chạy: không chạy trực tiếp. Xem check.mjs.
 */
export function restAdapter(file) {
  const main = new Map();
  const index = (node, parent) => {
    if (node.type === 'COMPONENT') main.set(node.id, { set: parent?.type === 'COMPONENT_SET' ? parent.name : node.name, variant: node.name, id: node.id });
    (node.children || []).forEach((child) => index(child, node));
  };
  index(file.document, null);
  // Component lấy từ thư viện ngoài không có node trong file, chỉ có tên.
  for (const [id, info] of Object.entries(file.components || {})) {
    if (!main.has(id)) main.set(id, { set: file.componentSets?.[info.componentSetId]?.name || info.name, variant: info.name, id });
  }
  return {
    root: file.document,
    mainOf: (instance) => main.get(instance.componentId) || null,
    descriptionOf: (node) => (file.componentSets?.[node.id] || file.components?.[node.id])?.description || '',
  };
}
