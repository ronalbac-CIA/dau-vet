// Dùng: node render.mjs <mã bài… | d4> [--stills | --draft | --voice | --check]
//   Kịch bản: scripts/d1..d5.mjs (dùng cảnh chung) hoặc lessons/<mã>.mjs (vẽ riêng, được ưu tiên).
//   --draft xuất ảnh mỗi nhịp, không cần giọng đọc.
//   --check soát kịch bản, không cần mạng. --voice chỉ tải giọng đọc. --stills xuất mỗi nhịp một ảnh. Không cờ: dựng ../videos/<mã>.mp4 và .jpg.
//   File tạm (giọng đọc, ảnh soát) nằm ở thư mục CISA-Video trong thư mục người dùng, ngoài OneDrive.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { render, stills, voices, ready, probe } from "./lib/engine.mjs";
import { build } from "./lib/scenes.mjs";

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, "..", "videos"), WORK = path.join(os.homedir(), "CISA-Video");
const args = process.argv.slice(2), has = (f) => args.includes(f), S = {};
for (let i = 1; i <= 5; i++) { const f = path.join(here, "scripts", `d${i}.mjs`); if (fs.existsSync(f)) Object.assign(S, (await import(pathToFileURL(f).href)).default); }
const ids = args.filter((a) => !a.startsWith("--")).flatMap((a) => (/^d\d$/.test(a) ? Object.keys(S).filter((k) => k[0] === a[1]) : [a]));
if (!ids.length) { console.error("Dùng: node render.mjs <mã bài… | d4> [--stills | --draft | --voice | --check]"); process.exit(1); }
let bad = 0; const all = []; // --voice: gộp mọi bài vào một hàng tải; --ready: mã thoát 0 nếu đã đủ giọng đọc
for (const id of ids) try {
  const own = path.join(here, "lessons", id + ".mjs"), L = fs.existsSync(own) ? (await import(pathToFileURL(own).href)).default : build(id, S[id]), work = path.join(WORK, id);
  if (L.missing?.length) console.log(`  ? ${id} chưa có phiên âm: ${L.missing.join(" ")}`);
  fs.mkdirSync(work, { recursive: true });
  if (has("--draft")) { const d = path.join(work, "stills"); fs.mkdirSync(d, { recursive: true }); fs.readdirSync(d).filter((f) => f.endsWith(".png")).forEach((f) => fs.unlinkSync(path.join(d, f))); probe(L, d).forEach((w) => console.log(`  ! ${id} ${w}`)); continue; }
  if (has("--check")) { probe(L).forEach((w) => console.log(`  ! ${id} ${w}`)); continue; }
  if (has("--voice")) { all.push(...L.scenes); if (id === ids.at(-1)) await voices({ scenes: all }, work); continue; }
  if (has("--ready")) { if (!ready(L, work)) bad++; continue; }
  if (has("--stills")) { const { dir, total, warnings } = await stills(L, work); warnings.forEach((w) => console.log(`  ! ${id} ${w}`)); console.log(`${id}: ${dir} (${total.toFixed(0)} giây)`); continue; }
  fs.mkdirSync(out, { recursive: true }); const t0 = Date.now(), { mp4, total } = await render(L, work, path.join(out, id + ".mp4"));
  console.log(`${id}: ${total.toFixed(0)} giây, dựng ${((Date.now() - t0) / 1000).toFixed(0)} giây, ${(fs.statSync(mp4).size / 1e6).toFixed(1)} MB`);
} catch (e) { bad++; console.error(`${id} LỖI: ${e.stack || e}`); }
process.exit(bad ? 1 : 0);
