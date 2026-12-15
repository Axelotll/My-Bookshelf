// Membuat build/icon.png (512x512) tanpa dependensi eksternal,
// supaya repo tidak perlu menyimpan file biner.
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const S = 512;
const px = new Uint8Array(S * S * 4);
function set(x, y, [r, g, b, a]) {
  if (x < 0 || y < 0 || x >= S || y >= S) return;
  const i = (y * S + x) * 4;
  px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a;
}
function roundedRect(x0, y0, x1, y1, rad, color) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const cx = Math.max(x0 + rad, Math.min(x, x1 - rad - 1));
    const cy = Math.max(y0 + rad, Math.min(y, y1 - rad - 1));
    if ((x - cx) ** 2 + (y - cy) ** 2 <= rad * rad || (x >= x0 + rad && x < x1 - rad) || (y >= y0 + rad && y < y1 - rad)) set(x, y, color);
  }
}
function rect(x0, y0, x1, y1, color) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) set(x, y, color);
}
roundedRect(16, 16, S - 16, S - 16, 96, [22, 35, 60, 255]);       // latar navy
roundedRect(130, 96, 382, 416, 24, [250, 247, 242, 255]);        // buku broken white
rect(130, 96, 176, 416, [217, 138, 106, 255]);                    // punggung buku
rect(210, 172, 340, 188, [47, 59, 82, 255]);
rect(210, 232, 340, 248, [47, 59, 82, 255]);
rect(210, 292, 300, 308, [47, 59, 82, 255]);

const raw = Buffer.alloc(S * (S * 4 + 1));
for (let y = 0; y < S; y++) {
  raw[y * (S * 4 + 1)] = 0;
  Buffer.from(px.buffer, y * S * 4, S * 4).copy(raw, y * (S * 4 + 1) + 1);
}
const crcTable = [];
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(S, 0); ihdr.writeUInt32BE(S, 4);
ihdr[8] = 8; ihdr[9] = 6; // 8-bit RGBA
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0))
]);
fs.mkdirSync(path.join(__dirname, '..', 'build'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'build', 'icon.png'), png);
console.log('build/icon.png written', png.length, 'bytes');
