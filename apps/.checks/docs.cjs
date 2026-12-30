// Sinh design doc và COMPONENT-MAP từ code. node docs.cjs <apps dir>
const path = require('path'), fs = require('fs');
const APP = process.argv[2], ts = require(path.join(APP, 'node_modules/typescript'));
const RULES = require('./rules.cjs');
const cfg = ts.parseJsonConfigFileContent(ts.readConfigFile(path.join(APP, 'tsconfig.json'), ts.sys.readFile).config, ts.sys, APP);
const prog = ts.createProgram(cfg.fileNames, cfg.options), ck = prog.getTypeChecker();
const norm = (p) => p.replace(/\\/g, '/');
const files = prog.getSourceFiles().filter((f) => norm(f.fileName).includes('/apps/src/') && /\/(EL|MC|TP|SF)[A-Z]\w*\.tsx$/.test(norm(f.fileName)) && !/TPSoon/.test(f.fileName));
const comps = {};
for (const f of files) {
  const id = path.basename(f.fileName, '.tsx');
  const c = { id, tier: id.slice(0, 2), file: norm(f.fileName).split('/apps/')[1], doc: '', props: [], uses: new Set() };
  f.forEachChild((n) => {
    if (ts.isImportDeclaration(n)) { const m = /\/((?:EL|MC|TP|SF)[A-Z]\w*)$/.exec(n.moduleSpecifier.text); if (m && m[1] !== id) c.uses.add(m[1]); }
    let fn = null, name = null;
    if (ts.isFunctionDeclaration(n) && n.name) { fn = n; name = n.name.text; }
    if (!fn || name !== id) return;
    const sym = ck.getSymbolAtLocation(n.name);
    c.doc = ts.displayPartsToString(sym.getDocumentationComment(ck)).replace(/\s+/g, ' ').trim();
    const p = fn.parameters[0]; if (!p) return;
    const def = {}; if (ts.isObjectBindingPattern(p.name)) for (const e of p.name.elements) if (e.initializer) def[(e.propertyName ?? e.name).getText()] = e.initializer.getText();
    for (const s of ck.getPropertiesOfType(ck.getTypeAtLocation(p))) {
      const d = s.declarations?.[0]; if (!d || !norm(d.getSourceFile().fileName).includes('/apps/src/')) continue;
      const own = d.type ? d.type.getText().replace(/\s+/g, ' ') : ck.typeToString(ck.getTypeOfSymbolAtLocation(s, p));
      c.props.push({ name: s.name, type: own, need: !(s.flags & ts.SymbolFlags.Optional), def: def[s.name], doc: ts.displayPartsToString(s.getDocumentationComment(ck)).replace(/\s+/g, ' ').trim() });
    }
  });
  comps[id] = c;
}
const usedIn = (id) => Object.values(comps).filter((c) => c.uses.has(id)).map((c) => c.id).sort();
const esc = (s) => String(s).replace(/\|/g, '\\|');
const show = (id) => `_${id.slice(0, 2)}_${id.slice(2)}`;
const ROOT = path.join(APP, '..'), DOCS = path.join(ROOT, 'design/components');
let made = 0;
for (const c of Object.values(comps).filter((x) => x.tier !== 'SF')) {
  const out = path.join(DOCS, c.id + '.md'), r = RULES[c.id] ?? {};
  if (/^ELGlass/.test(c.id) && fs.existsSync(out) && !fs.readFileSync(out, 'utf8').includes('Chỉ có trong code.')) continue;
  const o = [`# \`${show(c.id)}\``, '', `ID: \`${c.id}\`. Chỉ có trong code. ${c.doc || r.doc || ''}`.trim(), '', '## PROPS', ''];
  if (c.props.length) { o.push('| Prop | Giá trị | Mặc định | Tác dụng |', '|---|---|---|---|'); for (const p of c.props) o.push(`| \`${p.name}\` | \`${esc(p.type)}\` | ${p.def ? '`' + esc(p.def) + '`' : p.need ? 'Bắt buộc' : '—'} | ${esc(p.doc || (r.props ?? {})[p.name] || '')} |`); }
  else o.push('Không có prop.');
  if (r.platform) o.push('', '## PLATFORM-HANDLED', '', ...r.platform.map((x) => '- ' + x));
  if (r.rules) o.push('', '## RULES', '', ...r.rules.map((x) => '- ' + x));
  fs.writeFileSync(out, o.join('\n') + '\n'); made++;
}
const MAP = path.join(APP, 'docs/COMPONENT-MAP.md'); let m = fs.readFileSync(MAP, 'utf8');
const list = (a) => a.length ? a.map((x) => '`' + x + '`').join(', ') : '—';
const tier = (t) => Object.values(comps).filter((c) => c.tier === t).sort((a, b) => a.id.localeCompare(b.id));
const first = (s) => s.split(/(?<=\.)\s/)[0].replace(/\.$/, '');
const row = (c) => { const r = RULES[c.id] ?? {}; const link = c.tier === 'SF' ? `\`${show(c.id)}\`` : `[\`${show(c.id)}\`](../../design/components/${c.id}.md)`; return `| ${link} | \`${c.id}\` | ${esc(first(c.doc || r.doc || ''))} | ${esc(r.when ?? '')} | ${list([...c.uses].sort())} | ${list(usedIn(c.id))} |`; };
const HEAD = '| Component | ID | Mô tả | Dùng khi | Dựng từ | Dùng trong |\n|---|---|---|---|---|---|';
const section = (title, body) => { const re = new RegExp(`(## ${title}[^\\n]*\\n)([\\s\\S]*?)(?=\\n## )`); if (!re.test(m)) throw new Error(title); m = m.replace(re, (_, h) => body(h)); };
const rowsOf = (t, keep) => tier(t).filter((c) => !keep?.has(c.id));
// Element: giữ các dòng sẵn có của Builder Studio, chỉ điền cột Dùng trong; thêm element chỉ có trong code.
{
  const lines = m.split('\n'); const have = new Set();
  m = lines.map((l) => { const k = /^\| \[`_EL_\w+`\][^|]*\| `(EL\w+)` \|/.exec(l); if (!k) return l; const cells = l.split(' | '); if (cells.length < 6) return l; have.add(k[1]); const c = comps[k[1]]; if (!c) return l; cells[5] = list(usedIn(k[1])) + ' |'; return cells.slice(0, 6).join(' | '); }).join('\n');
  const extra = rowsOf('EL', have);
  section('Element · `_EL_`', () => `## Element · \`_EL_\` (${have.size + extra.length})\n\n${HEAD}\n` + [...m.matchAll(/^\| \[`_EL_\w+`\].*$/gm)].map((x) => x[0]).filter((l) => l.split(' | ').length >= 6).concat(extra.map(row)).sort((a, b) => a.localeCompare(b)).join('\n') + '\n');
  const total = have.size + extra.length;
  m = m.replace(/_EL_ \(\d+\) →  _MC_ \(\d+\)( *)→  _SF_ \(\d+\)( *)→  _TP_ \(\d+\)/, () => `_EL_ (${total}) →  _MC_ (${tier('MC').length})       →  _SF_ (${tier('SF').length}) →  _TP_ (${tier('TP').length})`);
}
section('Main Component · `_MC_`', () => `## Main Component · \`_MC_\` (${tier('MC').length})\n\n${HEAD}\n${tier('MC').map(row).join('\n')}\n`);
section('Snowflake · `_SF_`', () => `## Snowflake · \`_SF_\` (${tier('SF').length})\n\nMỗi flow một folder trong \`apps/src/features/\`. \`_SF_\` chỉ có trong code; mô tả ở bảng này thay cho design doc.\n\n${[...new Set(tier('SF').map((c) => c.file.split('/')[2]))].sort().map((f) => `### ${f}\n\n${HEAD}\n${tier('SF').filter((c) => c.file.split('/')[2] === f).map(row).join('\n')}`).join('\n\n')}\n`);
section('Template · `_TP_`', () => `## Template · \`_TP_\` (${tier('TP').length})\n\n\`_TP_\` là Template của Builder Studio. ID là tên folder của nó, ví dụ \`(_TP_Home)\`. Trong app, template là component ở \`apps/src/components/\`.\n\n${HEAD}\n${tier('TP').map(row).join('\n')}\n`);
const sfsf = tier('SF').filter((c) => [...c.uses].some((u) => u.startsWith('SF')));
fs.writeFileSync(MAP, m);
console.log('doc', made, 'EL', tier('EL').length, 'MC', tier('MC').length, 'SF', tier('SF').length, 'TP', tier('TP').length, 'SF dùng SF', sfsf.length, 'thiếu mô tả', Object.values(comps).filter((c) => !c.doc && !RULES[c.id]?.doc).map((c) => c.id).join(' '));
