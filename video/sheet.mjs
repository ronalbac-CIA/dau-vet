// Ghép ảnh soát: node sheet.mjs <mã bài…> [--last]. Mỗi bài một hoặc nhiều tờ 2 cột; --last chỉ lấy nhịp cuối mỗi cảnh, 3 cột, một tờ.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import fs from "node:fs";
import os from "node:os";
const last = process.argv.includes("--last");
for (const id of process.argv.slice(2).filter((a) => a !== "--last")) {
  const dir = `${os.homedir().replaceAll("\\", "/")}/CISA-Video/${id}/stills`; let f = fs.readdirSync(dir).filter((x) => /^\d\d-\d\d\.png$/.test(x));
  if (last) f = f.filter((x, i) => f[i + 1]?.slice(0, 2) !== x.slice(0, 2));
  const K = last ? 3 : 2, N = last ? 99 : 10, w = last ? 640 : 758, h = (w * 9) / 16;
  for (let p = 0; p * N < f.length; p++) {
    const part = f.slice(p * N, p * N + N), c = createCanvas(K * (w + 4), Math.ceil(part.length / K) * (h + 4)), g = c.getContext("2d");
    for (const [i, n] of part.entries()) g.drawImage(await loadImage(`${dir}/${n}`), (i % K) * (w + 4), Math.floor(i / K) * (h + 4), w, h);
    const o = `${dir}/${last ? "last" : "sheet" + p}.png`; fs.writeFileSync(o, c.toBuffer("image/png")); console.log(o);
  }
}
