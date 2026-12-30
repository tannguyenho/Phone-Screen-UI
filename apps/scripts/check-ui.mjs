// Chụp màn hình và soi lỗi giao diện của app bản web. Không cần cài thêm gói nào.
//
//   node scripts/check-ui.mjs /                              một route, cỡ iphone
//   node scripts/check-ui.mjs /tv /movies --size all          nhiều route, mọi cỡ
//   node scripts/check-ui.mjs /login --as guest --do "tap:Tiếp tục; wait:400; shot:loi"
//
// Cờ:
//   --size  se | iphone | max | land | ipad | ipad-land | all, nhiều cỡ cách nhau dấu phẩy (mặc định iphone)
//   --as    kịch bản người xem, ghi vào ?as= (guest, free, vip, max, kids, expired). Xem src/stores/demo.ts
//   --net   offline | error | slow | empty, ghi vào ?net=
//   --text  hệ số cỡ chữ, ví dụ 1.5 (mặc định 1)
//   --do    các bước cách nhau dấu ;  tap:<nhãn> | type:<nhãn>=<chữ> | scroll:<px> | hscroll:<nhãn>=<px>
//           | wait:<ms> | key:<phím> | back | shot:<tên> | expect:<chữ> | absent:<chữ>
//           | eval:<js> hoặc eval:@<file js>, in kết quả ra
//   --out   thư mục ảnh (mặc định .checks)   --base  địa chỉ (mặc định http://localhost:8090)
//   --glass Linux không có GPU nên mặc định tắt WebGL, kính hiện bản dự phòng bằng CSS. Cờ này vẽ kính thật
//           bằng CPU, chậm hơn khoảng mười lần: chỉ dùng để nhìn kính ở lần chụp cuối, mỗi lệnh một route.
//   --full  chụp thêm phần cuối trang        --quiet chỉ in lỗi
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SIZES = {
  se: [375, 667, 2, true, 20, 0],
  iphone: [390, 844, 2, true, 47, 34],
  max: [440, 956, 2, true, 62, 34],
  land: [844, 390, 2, true, 0, 21],
  ipad: [820, 1180, 1, true, 24, 20],
  'ipad-land': [1180, 820, 1, true, 24, 20],
};
// Chữ có trên màn hay không. Tab khác vẫn nằm trong trang, ở lớp z-index -1 phía sau, nên trừ chữ của các tab đó ra.
const SEEN = `(want) => {
  const count = (el) => el.innerText.replace(/\\s+/g, ' ').split(want).length - 1;
  const back = [...document.querySelectorAll('div')].filter((el) => getComputedStyle(el).zIndex === '-1' && el.offsetWidth > innerWidth * 0.9 && el.offsetHeight > innerHeight * 0.9);
  return count(document.body) > back.filter((el) => !back.some((p) => p !== el && p.contains(el))).reduce((sum, el) => sum + count(el), 0);
}`;
const argv = process.argv.slice(2);
const routes = [];
const opt = { text: '1', size: 'iphone', out: '.checks', base: process.env.MYTV_WEB || 'http://localhost:8090' };
for (let i = 0; i < argv.length; i++) {
  if (argv[i].startsWith('--')) {
    const key = argv[i].slice(2);
    if (key === 'full' || key === 'quiet' || key === 'glass') opt[key] = true;
    else opt[key] = argv[++i];
    // Git Bash đổi "/tv" thành "C:/Program Files/Git/tv": bỏ phần nó thêm vào.
  } else routes.push(argv[i].replace(/^[A-Za-z]:\/Program Files\/Git/, '') || '/');
}
if (!routes.length) routes.push('/');
const sizes = opt.size === 'all' ? Object.keys(SIZES) : opt.size.split(',');
fs.mkdirSync(opt.out, { recursive: true });

// Tối đa 6 Chrome cùng lúc trên máy, để nhiều người kiểm một lượt không làm máy quá tải.
const SLOTS = 6;
const lockDir = path.join(os.tmpdir(), 'mytv-check-ui');
fs.mkdirSync(lockDir, { recursive: true });
let slot = null;
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
async function takeSlot() {
  for (;;) {
    for (let i = 0; i < SLOTS; i++) {
      const file = path.join(lockDir, `${i}.lock`);
      try {
        fs.writeFileSync(file, String(process.pid), { flag: 'wx' });
        slot = file;
        return;
      } catch {
        try { if (!alive(Number(fs.readFileSync(file, 'utf8')))) fs.unlinkSync(file); } catch { /* người khác vừa dọn */ }
      }
    }
    await sleep(400);
  }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/opt/pw-browsers/chromium',
].find((p) => p && fs.existsSync(p));

class Page {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.wait = new Map(); this.logs = [];
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id) { const w = this.wait.get(m.id); this.wait.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); return; }
      if (m.method === 'Runtime.exceptionThrown') this.logs.push('EXCEPTION ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).slice(0, 400));
      if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) this.logs.push(m.params.type.toUpperCase() + ' ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 400));
      if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) this.logs.push(`HTTP ${m.params.response.status} ${m.params.response.url}`);
    };
  }
  send(method, params = {}) { const id = ++this.id; this.ws.send(JSON.stringify({ id, method, params })); return new Promise((ok, no) => this.wait.set(id, { ok, no })); }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  }
}

// Chạy trong trang: tìm phần tử người dùng đang thấy theo nhãn hoặc chữ.
const FIND = `window.__find = (label) => {
  const seen = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !el.closest('[aria-hidden=true],[inert]'); };
  const all = [...document.querySelectorAll('button,a,input,textarea,[role],[tabindex]')].filter(seen);
  const name = (el) => (el.getAttribute('aria-label') || el.placeholder || el.innerText || '').replace(/\\s+/g, ' ').trim();
  const hit = all.filter((el) => name(el) === label);
  const some = hit.length ? hit : all.filter((el) => name(el).startsWith(label));
  const more = some.length ? some : [...document.querySelectorAll('div,span,p')].filter((el) => seen(el) && el.children.length === 0 && el.textContent.trim() === label);
  // Lớp trên cùng thắng khi hai màn cùng có một nhãn; trùng nhau thì lấy cái chạm tới được.
  const inView = more.filter((el) => { const r = el.getBoundingClientRect(); const x = Math.min(innerWidth - 1, Math.max(0, r.x + r.width / 2)), y = Math.min(innerHeight - 1, Math.max(0, r.y + r.height / 2)); const t = document.elementFromPoint(x, y); return t && (el.contains(t) || t.contains(el)); });
  return inView[0] || more[0] || null;
};`;

const AUDIT = `(() => {
  const out = []; const W = innerWidth, H = innerHeight;
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); if (r.width < 1 || r.height < 1 || s.visibility === 'hidden' || +s.opacity === 0) return false; return !el.closest('[aria-hidden=true],[inert]'); };
  const on = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < H && r.right > 0 && r.left < W; };
  const text = (el) => (el.getAttribute('aria-label') || el.innerText || el.placeholder || el.tagName).replace(/\\s+/g, ' ').trim().slice(0, 60);
  const topmost = (el) => { const r = el.getBoundingClientRect(); const x = Math.min(W - 1, Math.max(0, r.x + r.width / 2)), y = Math.min(H - 1, Math.max(0, r.y + r.height / 2)); const t = document.elementFromPoint(x, y); return t && (el.contains(t) || t.contains(el)); };
  const scroller = (el, axis) => { for (let p = el.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); const o = axis === 'x' ? s.overflowX : s.overflowY; if ((o === 'auto' || o === 'scroll' || o === 'hidden') && (axis === 'x' ? p.scrollWidth > p.clientWidth + 1 : p.scrollHeight > p.clientHeight + 1)) return p; } return null; };
  if (Math.max(document.documentElement.scrollWidth, W) > window.__w + 1) out.push('TRAN_NGANG trang rộng ' + Math.max(document.documentElement.scrollWidth, W) + ' > ' + window.__w);
  // Tương phản của chữ với nền đặc ngay sau nó. Chữ trên ảnh, dải màu hoặc kính thì bỏ qua, phải nhìn bằng mắt.
  const rgba = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const luma = (c) => { const f = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
  const contrast = (el, r, s) => {
    if (el.closest('[aria-disabled=true],:disabled')) return null;
    for (const under of document.elementsFromPoint(Math.min(W - 1, Math.max(0, r.x + r.width / 2)), Math.min(H - 1, Math.max(0, r.y + r.height / 2)))) {
      const u = getComputedStyle(under);
      if (/^(IMG|CANVAS|VIDEO)$/.test(under.tagName) || u.backgroundImage !== 'none' || under.matches('[data-glass-host],[data-liquid-glass]') || under.closest('[data-glass-host]') !== el.closest('[data-glass-host]')) return null;
      if (el.closest('[data-glass-host]')) return null;
      const bg = rgba(u.backgroundColor);
      if (bg.length < 3 || bg[3] === 0) continue;
      if (bg[3] !== undefined && bg[3] < 1) return null;
      const fg = rgba(s.color); const a = luma(fg), b = luma(bg);
      // Chữ trắng trên nền cam là quyết định của chủ dự án.
      if (bg.slice(0, 3).join() === '243,121,32' && fg.slice(0, 3).join() === '255,255,255') return null;
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    }
    return null;
  };
  // Nhãn bị cắt bằng dấu ba chấm, kể cả nhãn đánh dấu aria-hidden.
  for (const el of document.querySelectorAll('*')) if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) && on(el) && el.closest('[aria-hidden=true]') && getComputedStyle(el).textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1) out.push('CHU_BI_CAT "' + el.textContent.trim() + '"');
  const active = [...document.querySelectorAll('*')].filter((el) => vis(el) && on(el));
  for (const el of active) {
    const r = el.getBoundingClientRect(); const s = getComputedStyle(el);
    const leaf = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (leaf && topmost(el)) {
      if ((r.right > W + 1 || r.left < -1) && !scroller(el, 'x')) out.push('CHU_RA_NGOAI "' + text(el) + '"');
      if (s.overflow !== 'visible' && el.scrollWidth > el.clientWidth + 1 && s.textOverflow === 'ellipsis' && s.display !== 'inline') out.push('CHU_BI_CAT "' + text(el) + '"');
      if (s.webkitLineClamp !== 'none' && el.scrollHeight > el.clientHeight + 2) out.push('CHU_BI_CAT_DONG "' + text(el) + '"');
      const size = Math.round((parseFloat(s.fontSize) / (window.__fontScale || 1)) * 10) / 10;
      // Chữ cố định cỡ (thanh tab) không lớn theo cài đặt chữ.
      const known = [11, 12, 13, 15, 16, 17, 20, 22, 28, 34];
      if (!known.includes(size) && !known.includes(parseFloat(s.fontSize))) out.push('CO_CHU_LA ' + size + ' "' + text(el) + '"');
      const ratio = contrast(el, r, s);
      if (ratio && ratio < (parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 600) ? 3 : 4.5)) out.push('TUONG_PHAN ' + ratio.toFixed(2) + ' "' + text(el) + '"');
      if (parseFloat(s.fontSize) < 11) out.push('CHU_QUA_NHO ' + s.fontSize + ' "' + text(el) + '"');
    }
  }
  const hits = [...document.querySelectorAll('button,a[href],input,textarea,[role=button],[role=link],[role=tab],[role=switch],[role=checkbox],[role=radio],[role=menuitem],[role=slider]')].filter((el) => vis(el) && on(el) && topmost(el));
  for (const el of hits) {
    // Công tắc, ô đánh dấu nằm trong <label> thì cả dòng nhãn là vùng chạm.
    const r = (el.closest('label') || el).getBoundingClientRect();
    if (el.closest('[data-small-ok]') || el.type === 'hidden' || el.type === 'radio' || el.type === 'checkbox') continue;
    // Vùng chạm nới rộng (hitSlop) ghi ở data-hit="ngang,dọc".
    const [hx, hy] = (el.getAttribute('data-hit') || '0,0').split(',').map(Number);
    if ((r.width + hx < 43.5 || r.height + hy < 43.5) && !(el.parentElement && el.parentElement.closest('button,[role=button]'))) out.push('VUNG_CHAM ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + text(el) + '"');
    const name = (el.getAttribute('aria-label') || el.innerText || el.getAttribute('title') || (el.labels && [...el.labels].map((l) => l.innerText).join(' ')) || el.placeholder || (el.getAttribute('aria-labelledby') || '').split(' ').map((id) => document.getElementById(id)?.innerText || '').join(' ') || '').trim();
    if (!name) out.push('THIEU_NHAN ' + el.tagName + ' ' + Math.round(r.x) + ',' + Math.round(r.y));
  }
  // Phần còn thấy của một chỗ chạm, sau khi khung cuộn cắt bớt.
  const clip = (el) => {
    const r = el.getBoundingClientRect(); const box = { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
    for (let up = el.parentElement; up; up = up.parentElement) {
      const o = getComputedStyle(up); if (o.overflowX === 'visible' && o.overflowY === 'visible') continue;
      const u = up.getBoundingClientRect();
      box.left = Math.max(box.left, u.left); box.right = Math.min(box.right, u.right); box.top = Math.max(box.top, u.top); box.bottom = Math.min(box.bottom, u.bottom);
    }
    return box;
  };
  // Hai chỗ chạm cùng cấp nằm đè lên nhau.
  for (let i = 0; i < hits.length; i++) for (let j = i + 1; j < hits.length; j++) {
    const a = hits[i], b = hits[j]; if (a.contains(b) || b.contains(a) || a.matches('[data-under]') || b.matches('[data-under]') || (a.parentElement.contains(b) && a.tagName === 'INPUT') || (b.closest('.mytv-input') && a.closest('.mytv-input')) || a.closest('[data-float],[data-glass-popup]') !== b.closest('[data-float],[data-glass-popup]')) continue;
    const p = clip(a), q = clip(b);
    const w = Math.min(p.right, q.right) - Math.max(p.left, q.left), h = Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top);
    if (w > 4 && h > 4 && w * h > 0.25 * Math.min(p.width * p.height, q.width * q.height)) out.push('DE_NHAU "' + text(a) + '" và "' + text(b) + '"');
  }
  for (const img of document.images) if (vis(img) && on(img) && img.complete && img.naturalWidth === 0) out.push('ANH_HONG ' + (img.currentSrc || img.src).slice(-60));
  const body = document.body.innerText;
  for (const bad of ['undefined', 'NaN', '[object', 'null', 'Invalid Date', 'Lorem']) if (new RegExp('(^|[^A-Za-z])' + bad.replace('[', '\\\\[')).test(body)) out.push('CHU_LA "' + bad + '"');
  if (/[!！]/.test(body)) out.push('CHAM_THAN "' + body.split('\\n').find((l) => /[!！]/.test(l)).slice(0, 60) + '"');
  if (body.trim().length < 3) out.push('MAN_TRONG');
  const glass = [...document.querySelectorAll('[data-glass-host],[data-liquid-glass]')].filter((el) => vis(el) && on(el)).length;
  return { issues: [...new Set(out)], glass, h: [...document.querySelectorAll('[role=heading],h1,h2,h3')].filter((el) => vis(el) && on(el)).length };
})()`;

async function main() {
  await takeSlot();
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'mytv-chrome-'));
  const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--mute-audio', '--no-proxy-server', '--disable-background-networking', '--disable-component-update', '--ignore-gpu-blocklist', '--enable-gpu', '--force-color-profile=srgb', ...(process.platform === 'linux' ? [...(process.getuid() === 0 ? ['--no-sandbox'] : []), ...(opt.glass ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--disable-3d-apis'])] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  // Sự kiện exit chỉ chạy được việc đồng bộ, nên phải chờ Chrome tắt hẳn rồi mới xoá hồ sơ tạm ở close().
  const close = async () => {
    const gone = chrome.exitCode !== null || chrome.signalCode ? null : new Promise((r) => chrome.once('exit', r));
    chrome.kill();
    await Promise.race([gone, sleep(3000)]);
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  };
  const done = () => { try { chrome.kill(); } catch { /* đã tắt */ } if (slot) try { fs.unlinkSync(slot); } catch { /* đã gỡ */ } try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch { /* Windows còn giữ file */ } };
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(130));
  process.on('exit', done);
  const endpoint = await new Promise((ok, no) => { let buf = ''; chrome.stderr.on('data', (d) => { buf += d; const m = buf.match(/ws:\/\/[^\s]+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error('Chrome không mở được')), 15000); });
  const http = endpoint.replace('ws://', 'http://').replace(/\/devtools.*/, '');
  let bad = 0;
  const summary = [];
  const job = async (route, size) => {
    const [w, h, dpr, mobile, top, bottom] = SIZES[size];
    const t = await (await fetch(`${http}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
    const p = new Page(ws);
    await Promise.all([p.send('Page.enable'), p.send('Runtime.enable'), p.send('Network.enable')]);
    await p.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: process.platform === 'linux' ? 1 : dpr, mobile });
    await p.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await p.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
    await p.send('Page.addScriptToEvaluateOnNewDocument', { source: `{const W=WebSocket;window.WebSocket=function(u,p){return /\\/(hot|message)\\b/.test(u)?Object.assign(new EventTarget(),{readyState:0,send(){},close(){}}):new W(u,p)};Object.assign(window.WebSocket,{CONNECTING:0,OPEN:1,CLOSING:2,CLOSED:3});}window.__w=${w};window.__fontScale=${+opt.text};window.__insets={top:${top},bottom:${bottom},left:0,right:0};${FIND}` });
    const q = new URLSearchParams(); if (opt.as) q.set('as', opt.as); if (opt.net) q.set('net', opt.net);
    const url = opt.base + route + (q.size ? (route.includes('?') ? '&' : '?') + q : '');
    await p.send('Page.navigate', { url });
    for (let i = 0; i < 120; i++) { await sleep(150); if (await p.eval('document.readyState === "complete" && !!document.getElementById("root")?.innerText.trim()').catch(() => false)) break; }
    await sleep(900);
    // Chờ ảnh đang thấy tải xong và bố cục đứng yên hai lần đo liền, tối đa khoảng 10 giây. Máy không có GPU vẽ kính chậm.
    const LAYOUT = `new Promise((r) => requestAnimationFrame(() => setTimeout(() => r([...document.images].every((i) => i.complete || i.getBoundingClientRect().top > innerHeight) && [...document.querySelectorAll('#root *')].filter((e) => e.childElementCount === 0 && e.getBoundingClientRect().top < innerHeight).map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width, b.height].map(Math.round).join(); }).join('|')), 0)))`;
    const settle = async () => { for (let i = 0, before = null; i < (opt.glass ? 25 : 8); i++) { const now = await p.eval(LAYOUT); if (now && now === before) break; before = now; await sleep(300); } };
    await settle();
    await sleep(300);
    const name = `${(decodeURIComponent(route).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/^\//, '').replace(/[^\w-]+/g, '_') || 'home')}${opt.as ? '.' + opt.as : ''}${opt.net ? '.' + opt.net : ''}${opt.text !== '1' ? '.chu' + opt.text : ''}.${size}`;
    const notes = [];
    const shot = async (tag = '') => { const r = await p.send('Page.captureScreenshot', { format: 'png' }); const f = path.join(opt.out, `${name}${tag ? '.' + tag : ''}.png`); fs.writeFileSync(f, Buffer.from(r.data, 'base64')); return f; };
    const audit = async (tag) => { const r = await p.eval(AUDIT); r.issues.forEach((x) => notes.push(`${tag ? '[' + tag + '] ' : ''}${x}`)); return r; };
    const files = [await shot()];
    const first = await audit('');
    for (const raw of (opt.do || '').split(';').map((s) => s.trim()).filter(Boolean)) {
      const cut = raw.indexOf(':'); const cmd = cut < 0 ? raw : raw.slice(0, cut); const arg = cut < 0 ? '' : raw.slice(cut + 1).trim();
      try {
        if (cmd === 'wait') await sleep(+arg);
        else if (cmd === 'tap' || cmd === 'type') {
          const eq = cmd === 'type' ? arg.indexOf('=') : -1; const label = eq < 0 ? arg : arg.slice(0, eq);
          const pos = await p.eval(`(async () => { let el; for (let i = 0; i < 12 && !(el = window.__find(${JSON.stringify(label)})); i++) await new Promise((r) => setTimeout(r, 250)); if (!el) return null; el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); await new Promise((r) => setTimeout(r, 250)); const r = el.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
          if (!pos) { notes.push(`KHONG_THAY "${label}"`); continue; }
          for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await p.send('Input.dispatchMouseEvent', { type, x: pos[0], y: pos[1], button: 'left', clickCount: 1 });
          if (cmd === 'type') await p.send('Input.insertText', { text: arg.slice(eq + 1) });
          await sleep(650);
        } else if (cmd === 'key') { for (const type of ['keyDown', 'keyUp']) await p.send('Input.dispatchKeyEvent', { type, key: arg === 'Space' ? ' ' : arg, code: arg, windowsVirtualKeyCode: { Enter: 13, Escape: 27, Tab: 9, ArrowRight: 39, ArrowLeft: 37, ' ': 32 }[arg === 'Space' ? ' ' : arg] ?? 0, text: type !== 'keyDown' ? undefined : arg === 'Enter' ? '\r' : arg === 'Space' ? ' ' : undefined }); await sleep(350); }
        else if (cmd === 'scroll') { await p.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: w / 2, y: h / 2, deltaX: 0, deltaY: +arg }); await sleep(700); }
        else if (cmd === 'hscroll') { const eq = arg.indexOf('='); await p.eval(`(() => { let el = window.__find(${JSON.stringify(arg.slice(0, eq))}); while (el && !(el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX))) el = el.parentElement; el && el.scrollBy(${+arg.slice(eq + 1)}, 0); })()`); await sleep(500); }
        else if (cmd === 'back') { await p.eval('history.back()'); await sleep(700); }
        else if (cmd === 'shot') { files.push(await shot(arg)); await audit(arg); }
        else if (cmd === 'eval') console.log('     eval: ' + JSON.stringify(await p.eval(arg.startsWith('@') ? fs.readFileSync(arg.slice(1), 'utf8') : arg)));
        else if (cmd === 'expect') { if (!(await p.eval(`(async () => { for (let i = 0; i < 12; i++) { if ((${SEEN})(${JSON.stringify(arg)})) return true; await new Promise((r) => setTimeout(r, 250)); } return false; })()`))) notes.push(`THIEU_CHU "${arg}"`); }
        else if (cmd === 'absent') { if (await p.eval(`(${SEEN})(${JSON.stringify(arg)})`)) notes.push(`THUA_CHU "${arg}"`); }
        else notes.push(`BUOC_LA ${raw}`);
      } catch (e) { notes.push(`BUOC_HONG ${raw}: ${e.message}`); }
    }
    if (opt.full) {
      await p.eval(`(() => { const s = [...document.querySelectorAll('*')].filter((e) => e.clientHeight > innerHeight * 0.5 && e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.getBoundingClientRect().width > 0); s.forEach((e) => (e.scrollTop = e.scrollHeight)); })()`);
      await sleep(900); files.push(await shot('cuoi')); await audit('cuoi');
    }
    const url2 = await p.eval('location.pathname');
    notes.push(...[...new Set(p.logs)].filter((l) => !/Download the React DevTools|useNativeDriver|GPU stall|Liquid glass renderer unavailable|pointerEvents is deprecated|"shadow\*"|textShadow/.test(l)).map((l) => 'CONSOLE ' + l));
    ws.close(); await fetch(`${http}/json/close/${t.id}`).catch(() => {});
    if (notes.length) bad++;
    summary.push({ route, size, issues: notes, glass: first.glass, headings: first.h, files });
    if (!opt.quiet || notes.length) console.log(`${notes.length ? 'LỖI ' : 'ĐẠT '} ${route} [${size}] kính:${first.glass} tiêu đề:${first.h}${url2 !== route.split('?')[0] ? ' → ' + url2 : ''}\n     ảnh: ${files.map((f) => f.replace(/\\/g, '/')).join(', ')}${notes.map((n) => '\n     - ' + n).join('')}`);
  };
  const queue = routes.flatMap((r) => sizes.map((s) => [r, s]));
  await Promise.all(Array.from({ length: Math.min(3, queue.length) }, async () => { while (queue.length) { const [r, s] = queue.shift(); try { await job(r, s); } catch (e) { bad++; console.log(`HỎNG ${r} [${s}] ${e.message}`); } } }));
  console.log(`${summary.length} lượt, ${bad} lượt có lỗi`);
  await close().catch(() => {});
  process.exit(bad ? 1 : 0);
}
main().catch((e) => { console.error(e.message); process.exit(2); });
