// Bộ dựng clip của Dấu Vết: giọng đọc tiếng Việt (Edge neural TTS), phụ đề Việt lớn và Anh nhỏ, hình vẽ bằng @napi-rs/canvas, ghép bằng ffmpeg.
// Phát triển từ YLE-Prep/video/lib/engine.mjs. Mỗi nhịp (beat): { vi, en, say?, after?, hold? }; say là cách viết để máy đọc đúng, phụ đề vẫn dùng vi.
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import ffmpegPath from "ffmpeg-static";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { spawn, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const W = 1280;
export const H = 720;
export const FPS = 30;

const FONTS = "C:/Windows/Fonts";
GlobalFonts.registerFromPath(`${FONTS}/segoeui.ttf`, "DV Regular");
GlobalFonts.registerFromPath(`${FONTS}/seguisb.ttf`, "DV Semibold");
GlobalFonts.registerFromPath(`${FONTS}/segoeuib.ttf`, "DV Bold");

GlobalFonts.registerFromPath(`${FONTS}/georgia.ttf`, "DV Serif");

export const C = {
  bg: "#E2ECDF", ink: "#14302A", soft: "#4A655B", line: "#B4CFB8", card: "#FAFDF8", band: "#EEF5EA",
  green: "#124436", act: "#176350", ok: "#DCF0E2", red: "#BF2C27", redbg: "#FBE7E4", mark: "#FFEA8A", pen: "#FF8A7A", grey: "#C9D6CB",
};

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
export const anim = (t, delay = 0, dur = 0.5) => ease((t - delay) / dur);

export function font(size, weight = 400) {
  const fam = weight === "serif" ? "DV Serif" : weight >= 700 ? "DV Bold" : weight >= 600 ? "DV Semibold" : "DV Regular";
  return `${size}px "${fam}"`;
}
export function text(ctx, str, x, y, { size = 28, weight = 400, color = C.ink, align = "left", alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = font(size, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
  ctx.restore();
}
export function wrap(ctx, str, maxW, size, weight = 400) {
  ctx.save();
  ctx.font = font(size, weight);
  const lines = [];
  let cur = "";
  for (const w of String(str).split(/\s+/)) {
    const next = cur ? cur + " " + w : w;
    if (ctx.measureText(next).width > maxW && cur) { lines.push(cur); cur = w; } else cur = next;
  }
  if (cur) lines.push(cur);
  ctx.restore();
  return lines;
}
export function para(ctx, str, x, y, maxW, opts = {}) {
  const size = opts.size ?? 28, lh = opts.lineHeight ?? size * 1.32;
  const lines = wrap(ctx, str, maxW, size, opts.weight);
  lines.forEach((l, i) => text(ctx, l, x, y + i * lh, { ...opts, size }));
  return lines.length * lh;
}
export function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function box(ctx, x, y, w, h, { fill = C.card, stroke = C.line, r = 4, alpha = 1, lineWidth = 2 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rrect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.lineWidth = lineWidth; ctx.strokeStyle = stroke; ctx.stroke(); }
  ctx.restore();
}

// ---------- subtitles: Vietnamese (large) + English (small) ----------
export const warnings = new Set();
const sentences = (s) => String(s).split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ"'‘“(0-9])/u).filter(Boolean);
function partAt(str, t, dur, n) { // n: chỉ số câu của phụ đề Việt, để dòng tiếng Anh chuyển cùng lúc
  const parts = sentences(str);
  if (n) return n.of === parts.length ? parts[n.i] : partAt(str, t, dur);
  const total = parts.reduce((s, p) => s + p.length, 0);
  let acc = 0;
  for (const p of parts) { acc += p.length; if (t < (acc / total) * dur) return p; }
  return parts[parts.length - 1];
}
function drawSubtitle(ctx, b, t) {
  if (!b.audioDur || t > b.audioDur + 0.4) return;
  const all = sentences(b.vi), vi = partAt(b.vi, t, b.audioDur), en = partAt(b.en, t, b.audioDur, { i: all.indexOf(vi), of: all.length });
  const viAll = wrap(ctx, vi, W - 220, 27, 700), enAll = wrap(ctx, en, W - 220, 20, 400);
  if (enAll.length > 2 || viAll.length > 2) warnings.add(`${b.si}.${b.bi} phụ đề quá dài: ${vi}`);
  const viL = viAll.slice(0, 2), enL = enAll.slice(0, 2), h = viL.length * 35 + enL.length * 26 + 22, y0 = H - h - 12;
  box(ctx, 70, y0, W - 140, h, { fill: "#0C1814", stroke: null, r: 6, alpha: 0.9 });
  let y = y0 + 36;
  viL.forEach((l) => { text(ctx, l, W / 2, y, { size: 27, weight: 700, color: "#FFFFFF", align: "center" }); y += 35; });
  enL.forEach((l) => { text(ctx, l, W / 2, y - 3, { size: 20, color: "#A9C8B8", align: "center" }); y += 26; });
}

// ---------- giọng đọc ----------
const VOICES = { T: { name: "vi-VN-HoaiMyNeural", rate: "-4%" }, M: { name: "vi-VN-NamMinhNeural", rate: "-4%" } };
// Máy chủ giọng đọc hay ngắt giữa chừng: chỉ ghi file khi nhận đủ, bỏ kết nối treo quá 30 giây, thử lại nhiều lần.
function speakOnce(str, file, v) {
  return new Promise((res, rej) => {
    const tts = new MsEdgeTTS(), buf = [];
    const end = (e) => { clearTimeout(timer); try { tts.close(); } catch {} e ? rej(e) : res(); };
    const timer = setTimeout(() => end(new Error("quá 30 giây")), 30000);
    tts.setMetadata(v.name, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3).then(() => {
      const { audioStream } = tts.toStream(str, { rate: v.rate });
      audioStream.on("data", (d) => buf.push(d));
      audioStream.on("error", end);
      audioStream.on("end", () => { const b = Buffer.concat(buf); if (b.length < 1000) return end(new Error("không có tiếng")); fs.writeFileSync(file, b); end(); });
    }).catch(end);
  });
}
async function speak(str, file, v) {
  const safe = str.replace(/&/g, " và ").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim();
  for (let k = 1; ; k++) {
    try { return await speakOnce(safe, file, v); } catch (e) {
      if (k >= 15) throw new Error(`Không lấy được giọng đọc "${str.slice(0, 50)}…": ${e?.message || e}`);
      await new Promise((r) => setTimeout(r, Math.min(8000, 1000 * k)));
    }
  }
}
// Tải trước mọi câu còn thiếu, 3 câu một lúc.
const voiceOf = (beat) => {
  const v = VOICES[beat.voice ?? "T"], spoken = beat.say ?? beat.vi;
  return { v, spoken, name: crypto.createHash("sha1").update(JSON.stringify(v) + spoken).digest("hex").slice(0, 14) + ".mp3" };
};
async function fetchVoices(lesson, audioDir) {
  const todo = lesson.scenes.flatMap((s) => s.beats).filter((b) => b.vi).map(voiceOf).filter((x) => !fs.existsSync(path.join(audioDir, x.name)));
  let done = 0; const n = todo.length;
  await Promise.all([0, 1, 2].map(async () => { for (let x; (x = todo.shift()); ) { await speak(x.spoken, path.join(audioDir, x.name), x.v); console.log(`giọng đọc ${++done}/${n}`); } }));
}
function duration(file) {
  // ffmpeg đôi khi không khởi động được khi máy đang bận: thử lại vài lần
  for (let k = 1; ; k++) {
    const r = spawnSync(ffmpegPath, ["-hide_banner", "-i", file], { encoding: "utf8" });
    const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr || "");
    if (m) return +m[1] * 3600 + +m[2] * 60 + +m[3];
    if (k >= 5) throw new Error(`cannot read duration of ${file}: ${r.error || r.stderr}`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500 * k);
  }
}

// ---------- timeline & render ----------
async function timeline(lesson, outDir) {
  const audioDir = path.join(outDir, "..", "_audio");
  fs.mkdirSync(audioDir, { recursive: true });
  await fetchVoices(lesson, audioDir);
  const beats = [];
  let clock = 0;
  for (const [si, scene] of lesson.scenes.entries()) {
    for (const [bi, beat] of scene.beats.entries()) {
      const b = { ...beat, scene, si, bi, start: clock };
      if (beat.vi) {
        b.audio = path.join(audioDir, voiceOf(beat).name);
        b.audioDur = duration(b.audio);
        b.dur = b.audioDur + (beat.after ?? 0.6);
      } else b.dur = beat.hold ?? 3;
      b.dur = Math.max(b.dur, beat.min ?? 0);
      clock += b.dur;
      beats.push(b);
    }
  }
  console.log(`timeline: ${beats.length} beats, ${clock.toFixed(1)} s`);
  return { beats, total: clock };
}
function drawFrame(ctx, lesson, b, t, time, total) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  lesson.frame(ctx, { scene: b.scene, si: b.si, bi: b.bi, t, T: b.dur, beat: b, time, total });
  drawSubtitle(ctx, b, t);
}
export async function stills(lesson, outDir) {
  const { beats, total } = await timeline(lesson, outDir);
  const dir = path.join(outDir, "stills");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const canvas = createCanvas(W, H), ctx = canvas.getContext("2d");
  for (const b of beats) {
    const t = Math.max(0, (b.audioDur ?? b.dur) - 0.4);
    drawFrame(ctx, lesson, b, t, b.start + t, total);
    fs.writeFileSync(path.join(dir, `${String(b.si).padStart(2, "0")}-${String(b.bi).padStart(2, "0")}.png`), canvas.toBuffer("image/png"));
  }
  return { dir, total, warnings: [...warnings].splice(0) };
}
export async function render(lesson, outDir, mp4) {
  fs.mkdirSync(outDir, { recursive: true });
  const { beats, total } = await timeline(lesson, outDir);
  const audioOut = path.join(outDir, "narration.m4a");
  const voiced = beats.filter((b) => b.audio);
  const args = ["-y", "-hide_banner", "-loglevel", "error"];
  voiced.forEach((b) => args.push("-i", b.audio));
  const filt = voiced.map((b, i) => `[${i}:a]adelay=${Math.round(b.start * 1000)}:all=1[a${i}]`).join(";")
    + ";" + voiced.map((_, i) => `[a${i}]`).join("") + `amix=inputs=${voiced.length}:normalize=0:duration=longest,apad=whole_dur=${total.toFixed(3)}[out]`;
  args.push("-filter_complex", filt, "-map", "[out]", "-c:a", "aac", "-b:a", "96k", audioOut);
  const ar = spawnSync(ffmpegPath, args, { encoding: "utf8" });
  if (ar.status !== 0) throw new Error("audio mix failed: " + ar.stderr);

  const partial = mp4.replace(/\.mp4$/, ".partial.mp4");
  const ff = spawn(ffmpegPath, [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "pipe:0",
    "-i", audioOut,
    "-c:v", "libx264", "-preset", "medium", "-crf", "25", "-tune", "stillimage", "-pix_fmt", "yuv420p",
    "-c:a", "copy", "-shortest", "-movflags", "+faststart", partial,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((res, rej) => ff.on("close", (code) => (code === 0 ? res() : rej(new Error("ffmpeg exit " + code)))));
  const canvas = createCanvas(W, H), ctx = canvas.getContext("2d");
  const nFrames = Math.ceil(total * FPS);
  let bi = 0, key = "", frame = null;
  for (let f = 0; f < nFrames; f++) {
    const time = f / FPS;
    while (bi < beats.length - 1 && time >= beats[bi].start + beats[bi].dur) bi++;
    const b = beats[bi];
    // Chỉ vẽ lại khi hình có thể đổi: hiệu ứng đầu mỗi đoạn (3,3 s), đồng hồ đếm ngược, phụ đề, thanh tiến độ.
    const t = time - b.start, sub = b.audioDur && t <= b.audioDur + 0.4 ? partAt(b.vi, t, b.audioDur) : "";
    const k = [bi, t < (b.anim ?? 3.3) || !b.audio || b.live ? f : "", sub, Math.round((W * time) / total)].join("|");
    if (k !== key) {
      key = k;
      drawFrame(ctx, lesson, b, t, time, total);
      const px = ctx.getImageData(0, 0, W, H).data;
      frame = Buffer.from(px.buffer, px.byteOffset, px.byteLength);
    }
    if (!ff.stdin.write(frame)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % (FPS * 30) === 0) console.log(`frame ${f}/${nFrames}`);
  }
  ff.stdin.end();
  await done;
  fs.renameSync(partial, mp4);
  // poster frame at 3 s
  spawnSync(ffmpegPath, ["-y", "-hide_banner", "-loglevel", "error", "-ss", "3", "-i", mp4, "-frames:v", "1", "-vf", "scale=640:-2", "-q:v", "4", mp4.replace(/\.mp4$/, ".jpg")]);
  return { mp4, total };
}

export async function voices(lesson, outDir) { const d = path.join(outDir, "..", "_audio"); fs.mkdirSync(d, { recursive: true }); await fetchVoices(lesson, d); }
// Vẽ thử mọi nhịp với thời lượng ước lượng để bắt cảnh báo bố cục, không cần giọng đọc. dir: lưu ảnh nếu có.
export function probe(lesson, dir) {
  const ctx = createCanvas(W, H).getContext("2d");
  lesson.scenes.forEach((scene, si) => scene.beats.forEach((beat, bi) => {
    const d = beat.vi ? beat.vi.length / 14 : beat.hold; const b = { ...beat, scene, si, bi, start: 0, audioDur: beat.vi && d, dur: d + 0.6 };
    for (const t of beat.vi ? [...sentences(beat.vi).keys()].map((i, _, a) => ((i + 0.5) * d) / a.length).concat(d) : [d / 2]) drawFrame(ctx, lesson, b, t, 1, 2);
    if (dir) fs.writeFileSync(path.join(dir, `${String(si).padStart(2, "0")}-${String(bi).padStart(2, "0")}.png`), ctx.canvas.toBuffer("image/png"));
  }));
  return [...warnings].splice(0).concat((warnings.clear(), []));
}
