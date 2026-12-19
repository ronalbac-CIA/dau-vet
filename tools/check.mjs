// Kiểm tra dữ liệu: node tools/check.mjs
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
globalThis.window = globalThis;
for (let n = 1; n <= 5; n++) for (const f of ['d', 'en']) (0, eval)(readFileSync(join(dir, `${f}${n}.js`), 'utf8'));
(0, eval)(readFileSync(join(dir, 'videos.js'), 'utf8'));
const err = [], seen = new Map(), terms = new Map(); let q = 0, longest = 0, t = 0;
const want = { 1: [4, 6], 2: [7, 4], 3: [4, 4], 4: [11, 5], 5: [9, 6] };
// Bản tiếng Anh phải khớp từng mục với bản tiếng Việt và không còn sót chữ Việt.
const nums = s => (s.match(/\d+/g) || []).sort().join(' ');
function en(x) {
  const e = CISA_EN.t[x.id]; if (!e) return err.push(`${x.id} thiếu bản tiếng Anh`);
  for (const [k, a, b] of [['pts', x.pts, e.p], ['look', x.look, e.l], ['terms', x.terms, e.d], ['giải thích', [1, 2, 3, 4], e.e]]) if (a.length !== b?.length) err.push(`${x.id} EN lệch số mục ${k}: ${a.length}/${b?.length}`);
  if (!e.s || !e.x) err.push(`${x.id} EN thiếu tóm tắt hoặc bẫy`);
  if (!!x.tb !== !!e.tb) err.push(`${x.id} EN lệch bảng`);
  else if (x.tb) { if (e.tb.h.length !== x.tb.h.length || e.tb.r.length !== x.tb.r.length || e.tb.r.some(r => r.length !== x.tb.h.length)) err.push(`${x.id} EN bảng sai cỡ`); if (nums(JSON.stringify(x.tb)) !== nums(JSON.stringify(e.tb))) err.push(`${x.id} EN bảng khác số liệu`); }
  for (const p of [e.s, e.x, ...e.p, ...e.l]) if ((p.match(/\*\*/g) || []).length % 2) err.push(`${x.id} EN lệch dấu đậm`);
  const vi = JSON.stringify(e).match(/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i); if (vi) err.push(`${x.id} EN còn chữ Việt: ${vi[0]}`);
}
for (const d of CISA.domains) {
  if (!CISA_EN.about[d.n] || !CISA_EN.parts[d.n]?.A || !CISA_EN.parts[d.n]?.B) err.push(`Domain ${d.n} thiếu phần giới thiệu tiếng Anh`);
  for (const [i, p] of ['A', 'B'].entries()) {
    const ids = d.topics.filter(x => x.id[1] === p).map(x => x.id);
    for (let k = 1; k <= want[d.n][i]; k++) if (ids[k - 1] !== `${d.n}${p}${k}`) err.push(`Thiếu hoặc sai thứ tự ${d.n}${p}${k}`);
    if (ids.length !== want[d.n][i]) err.push(`Domain ${d.n}${p}: ${ids.length} bài`);
  }
  for (const x of d.topics) {
    t++;
    for (const k of ['t', 'vi', 'sum', 'trap']) if (!x[k]) err.push(`${x.id} thiếu ${k}`);
    if (x.pts.length < 4 || !x.look.length || x.qs.length !== 3 || !x.x) err.push(`${x.id} thiếu phần`);
    en(x);
    if (x.tb) for (const r of x.tb.r) if (r.length !== x.tb.h.length) err.push(`${x.id} bảng lệch cột`);
    for (const p of [...x.pts, x.sum, x.trap]) if ((p.match(/\*\*/g) || []).length % 2) err.push(`${x.id} lệch dấu đậm`);
    for (const [k] of x.terms) { if (terms.has(k)) err.push(`Trùng thuật ngữ ${k}: ${terms.get(k)}, ${x.id}`); terms.set(k, x.id); }
    for (const y of [...x.qs, x.x]) {
      q++;
      if (y.length !== 3 || y[1].length !== 4 || new Set(y[1]).size !== 4 || !y[2]) err.push(`${x.id} câu sai định dạng: ${y[0]}`);
      if (seen.has(y[0])) err.push(`Trùng đề: ${y[0]}`); seen.set(y[0], 1);
      const L = y[1].map(o => o.length); if (L[0] > 1.15 * Math.max(...L.slice(1))) longest++;
    }
  }
}
const ids = new Set(CISA.domains.flatMap(d => d.topics.map(x => x.id)));
for (const [id, sec] of Object.entries(CISA_VIDEO)) if (!ids.has(id) || !(sec > 60 && sec < 600) || ['mp4', 'jpg'].some(e => !existsSync(join(dir, '..', 'videos', `${id}.${e}`)))) err.push(`Clip ${id} sai hoặc thiếu file`);
console.log(`${Object.keys(CISA_VIDEO).length} clip.`);
console.log(`${t} bài, ${q} câu, ${terms.size} thuật ngữ. Đáp án đúng dài nổi bật: ${longest}/${q}`);
if (err.length) { console.error(err.join('\n')); process.exit(1); }
console.log('Dữ liệu hợp lệ.');
