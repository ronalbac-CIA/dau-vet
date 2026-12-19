// Lập danh sách clip cho trang web từ thư mục videos/: node tools/videos.mjs
import { readdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dir = join(root, 'videos'), out = {};
export const seconds = file => { const b = readFileSync(file), i = b.indexOf('mvhd'); if (i < 0) throw new Error('Clip hỏng: ' + file); return b[i + 4] ? Number(b.readBigUInt64BE(i + 28)) / b.readUInt32BE(i + 24) : b.readUInt32BE(i + 20) / b.readUInt32BE(i + 16); };
const key = f => f.replace(/\d+(?=\.)/, n => n.padStart(2, '0'));
for (const f of readdirSync(dir).filter(f => /^\d[AB]\d+\.mp4$/.test(f)).sort((a, b) => key(a) < key(b) ? -1 : 1)) {
  const id = f.slice(0, -4); if (!existsSync(join(dir, id + '.jpg'))) throw new Error('Thiếu ảnh bìa ' + id);
  out[id] = Math.round(seconds(join(dir, f)));
}
writeFileSync(join(root, 'data', 'videos.js'), `// Tạo tự động bởi tools/videos.mjs: mã bài và số giây của clip.\nwindow.CISA_VIDEO = ${JSON.stringify(out)};\n`);
console.log(Object.keys(out).length + ' clip');
