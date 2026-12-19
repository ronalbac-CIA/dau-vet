// Khung clip Dấu Vết: đầu trang, thẻ ý chính, câu hỏi có đếm ngược, màn kết. Bài học tự vẽ các cảnh riêng của mình.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { C, W, H, anim, text, box, wrap, warnings } from "./engine.mjs";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const site = { console }; site.window = site; vm.createContext(site);
for (const k of ["d", "en"]) for (let i = 1; i <= 5; i++) vm.runInContext(fs.readFileSync(path.join(root, "data", `${k}${i}.js`), "utf8"), site);
export const topic = (id) => { const d = site.CISA.domains.find((x) => x.topics.some((t) => t.id === id)); return { ...d.topics.find((t) => t.id === id), d }; };

export const EN = (id) => site.CISA_EN.t[id];

export const BOTTOM = 590; // dưới mức này là chỗ của phụ đề

export function tick(ctx, x, y, s, color = C.red, p = 1) { // dấu tick bút đỏ, vẽ dần theo p
  if (p <= 0) return;
  const pts = [[0, 0.55], [0.3, 0.95], [1, 0]], l1 = 0.4, q = Math.min(1, p / l1), r = Math.max(0, (p - l1) / (1 - l1));
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = s * 0.15; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath();
  ctx.moveTo(x + pts[0][0] * s, y + pts[0][1] * s);
  ctx.lineTo(x + (pts[0][0] + (pts[1][0] - pts[0][0]) * q) * s, y + (pts[0][1] + (pts[1][1] - pts[0][1]) * q) * s);
  if (r) ctx.lineTo(x + (pts[1][0] + (pts[2][0] - pts[1][0]) * r) * s, y + (pts[1][1] + (pts[2][1] - pts[1][1]) * r) * s);
  ctx.stroke(); ctx.restore();
}
export function cross(ctx, x, y, s, color = C.red, p = 1) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = color; ctx.lineWidth = s * 0.16; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y); ctx.lineTo(x, y + s); ctx.stroke(); ctx.restore();
}
export function line(ctx, x1, y1, x2, y2, { color = C.ink, w = 3, dash = [], alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}
export function arrow(ctx, x1, y1, x2, y2, o = {}) {
  line(ctx, x1, y1, x2, y2, o); const a = Math.atan2(y2 - y1, x2 - x1), s = 13;
  for (const k of [2.5, -2.5]) line(ctx, x2, y2, x2 + Math.cos(a + k) * s, y2 + Math.sin(a + k) * s, { ...o, dash: [] });
}
export const heading = (ctx, s, a = 1) => text(ctx, s, 80, 122, { size: 38, weight: 700, alpha: a });

// Các ý hiện lần lượt, mỗi nhịp một ý. first: nhịp mà ý đầu tiên xuất hiện.
export function cards(ctx, items, bi, t, { first = 0, x = 80, y = 160, w = W - 160, h = 104, gap = 18, size = 30 } = {}) {
  items.forEach((s, i) => {
    const on = first + i; if (bi < on) return;
    const a = bi === on ? anim(t, 0.1, 0.45) : 1, yy = y + i * (h + gap);
    box(ctx, x, yy, w, h, { stroke: bi === on ? C.act : C.line, lineWidth: bi === on ? 3 : 2, alpha: a });
    tick(ctx, x + 26, yy + h / 2 - 15, 32, C.red, bi === on ? anim(t, 0.35, 0.5) : 1);
    const ls = wrap(ctx, s, w - 120, size, 600), lh = size * 1.28;
    if (ls.length * lh > h - 8) warnings.add("thẻ quá dài: " + s);
    ls.forEach((l, k) => text(ctx, l, x + 86, yy + h / 2 - ((ls.length - 1) * lh) / 2 + size * 0.35 + k * lh, { size, weight: 600, alpha: a }));
  });
}

// Câu hỏi: đề tiếng Anh đúng như trên web. order: thứ tự hiển thị 4 lựa chọn (0 là đáp án đúng trong dữ liệu).
export function question({ q, order, ask, wait = 8, answer, why }) {
  const beats = [...ask, { hold: wait, live: true }, answer, ...why], holdAt = ask.length, ansAt = holdAt + 1, right = order.indexOf(0);
  return {
    label: "Câu hỏi", beats,
    draw(ctx, bi, t, T) {
      const a = bi ? 1 : anim(t, 0.1, 0.5), key = /\b(MOST|BEST|FIRST|GREATEST|PRIMARY|NEXT|LEAST|HIGHEST|MAIN)\b/;
      let y = 124;
      for (const l of wrap(ctx, q[0], W - 180, 30, "serif")) {
        let x = 84; ctx.save();
        for (const w of l.split(" ")) { // từ viết hoa trong đề được tô bút dạ
          ctx.font = '30px "DV Serif"'; const ww = ctx.measureText(w + " ").width;
          if (key.test(w)) box(ctx, x - 5, y - 27, ww + 3, 37, { fill: C.mark, stroke: null, r: 2, alpha: a });
          text(ctx, w, x, y, { size: 30, weight: "serif", alpha: a }); x += ww;
        }
        ctx.restore(); y += 42;
      }
      y += 4;
      const w = 800, h = Math.min(82, (BOTTOM - 8 - y) / 4 - 10);
      order.forEach((o, i) => {
        const yy = y + i * (h + 10), aa = bi ? 1 : anim(t, 0.3 + i * 0.12, 0.4), done = bi >= ansAt, good = done && i === right;
        box(ctx, 80, yy, w, h, { fill: good ? C.ok : C.card, stroke: good ? C.act : C.line, lineWidth: good ? 3 : 2, alpha: aa * (done && !good ? 0.6 : 1) });
        text(ctx, "ABCD"[i], 104, yy + h / 2 + 10, { size: 27, weight: 700, color: C.act, alpha: aa });
        const ls = wrap(ctx, q[1][o], w - 150, 26, 600); if (ls.length > 2) warnings.add("lựa chọn quá dài: " + q[1][o]);
        ls.forEach((l, k) => text(ctx, l, 148, yy + h / 2 + 9 - ((ls.length - 1) * 30) / 2 + k * 30, { size: 26, weight: 600, alpha: aa * (done && !good ? 0.6 : 1) }));
        if (good) tick(ctx, w + 20, yy + h / 2 - 20, 42, C.red, bi === ansAt ? anim(t, 0.2, 0.6) : 1);
      });
      if (bi === holdAt) {
        const cx = 1060, cy = y + 130, left = Math.max(1, Math.ceil(T - t));
        ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = C.line; ctx.fillStyle = C.card; ctx.beginPath(); ctx.arc(cx, cy, 84, 0, 7); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = C.act; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(cx, cy, 84, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t / T)); ctx.stroke(); ctx.restore();
        text(ctx, String(left), cx, cy + 26, { size: 74, weight: 700, color: C.act, align: "center" });
        text(ctx, "Bạn chọn gì?", cx, cy + 136, { size: 27, weight: 700, align: "center" });
      }
    },
  };
}

export function lesson(id, scenes, outro) {
  const T = topic(id);
  scenes.push({
    label: "Ghi nhớ", beats: outro.beats,
    draw(ctx, bi, t) {
      heading(ctx, "Ba điều cần nhớ");
      cards(ctx, outro.keep, bi, t, { h: 84, gap: 14 });
      const a = bi >= outro.keep.length ? anim(t, 0.2, 0.6) : 0;
      text(ctx, "Làm tiếp câu luyện của bài này tại dau-vet.vercel.app", 80, 496, { size: 28, weight: 700, color: C.act, alpha: a });
      text(ctx, "Bài giảng do AI soạn, giọng đọc AI. Không phải tài liệu của ISACA.", 80, 534, { size: 20, color: C.soft, alpha: a });
    },
  });
  return {
    id, topic: T, scenes,
    frame(ctx, { scene, bi, t, T: dur, time, total }) {
      ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
      scene.draw(ctx, bi, t, dur);
      if (bi === 0 && t < 0.3) { ctx.save(); ctx.globalAlpha = 1 - t / 0.3; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H); ctx.restore(); }
      ctx.fillStyle = C.green; ctx.fillRect(0, 0, W, 58);
      tick(ctx, 30, 17, 24, C.pen); text(ctx, "Dấu Vết", 66, 39, { size: 25, weight: 700, color: "#fff" });
      text(ctx, `${id}  ${T.vi}`, 190, 38, { size: 21, weight: 600, color: "#CFE3D7" });
      if (scene.label) text(ctx, scene.label, W - 32, 38, { size: 21, weight: 700, color: "#fff", align: "right" });
      ctx.fillStyle = C.pen; ctx.fillRect(0, 54, (W * time) / total, 4);
    },
  };
}
