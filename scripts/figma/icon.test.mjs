import assert from 'node:assert/strict';
import test from 'node:test';
import { find, parsePair, svg } from './icon.mjs';

const icons = {
  'wallet-2-outline': { body: '<path fill="currentColor" d="M1 1"/>' },
  'wallet-2-bold': { body: '<path fill="currentColor" d="M2 2"/>' },
  'wallet-outline': { body: '<path/>' },
  'home-outline': { body: '<path/>' },
};

test('tìm theo từ khoá, tên ngắn đứng trước, mỗi icon ra một lần', () => {
  assert.deepEqual(find(icons, ['Wallet']), ['wallet', 'wallet-2']);
  assert.deepEqual(find(icons, ['home', 'wallet-2']), ['home', 'wallet-2']);
});

test('SVG có cỡ 24 và màu thật', () => {
  const out = svg(icons, 'wallet-2');
  assert.match(out, /width="24" height="24"/);
  assert.doesNotMatch(out, /currentColor/);
});

test('đuôi -fill lấy kiểu Bold', () => {
  assert.match(parsePair(icons, 'wallet-2=wallet-fill').svg, /M2 2/);
  assert.match(parsePair(icons, 'wallet-2=wallet').svg, /M1 1/);
  assert.equal(parsePair(icons, 'wallet-2').name, 'Icon/wallet-2');
});

test('tên sai báo lỗi rõ', () => {
  assert.throws(() => svg(icons, 'khong-co'), /không có icon/);
  assert.throws(() => parsePair(icons, 'wallet=Ví tiền'), /chữ thường/);
});
