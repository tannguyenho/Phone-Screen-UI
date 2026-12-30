const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);
config.resolver.blockList = [config.resolver.blockList, /[\\/]\.checks[\\/].*/].flat().filter(Boolean);

// NATIVE_UI=1: bản web dùng file của iPhone (X.tsx) thay cho X.web.tsx, trừ mảnh kính nền, để soi bố cục
// của bản iPhone ngay trên trình duyệt.
if (process.env.NATIVE_UI) {
  const KEEP = new Set(['ELGlassSurface', 'SafeArea']);
  const dir = path.join(__dirname, 'src', 'components');
  config.resolver.resolveRequest = (context, name, platform) => {
    const id = /(?:^\.\/|^@\/components\/)(\w+)$/.exec(name)?.[1];
    if (platform === 'web' && id && !KEEP.has(id)) {
      const file = path.join(dir, `${id}.tsx`);
      if (require('fs').existsSync(file) && require('fs').existsSync(path.join(dir, `${id}.web.tsx`))) return { type: 'sourceFile', filePath: file };
    }
    return context.resolveRequest(context, name, platform);
  };
}

module.exports = config;
