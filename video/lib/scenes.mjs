// Các kiểu cảnh dùng chung và hàm build(id, kịch bản). Kịch bản nằm ở scripts/d1..d5.mjs.
// Nhịp trong kịch bản: [tiếng Việt, tiếng Anh, n] với n là tổng số mục đã hiện khi hết nhịp (mặc định: mỗi nhịp thêm một mục).
// marks: [[mục, nhịp, "x" | "v" | "!"], …] từ nhịp đó: gạch chéo, đánh dấu, hoặc tô đỏ (cột đối chiếu) một mục.
import { C, W, anim, text, box, wrap, warnings, font } from "./engine.mjs";
import { tick, cross, line, arrow, heading, cards, question, lesson, topic, EN, BOTTOM } from "./kit.mjs";
import { say, unknown } from "./say.mjs";

/* ---------- biểu tượng, vẽ trong ô 100 x 100 ---------- */
const P = {
  fill(g, c) { g.fillStyle = c; g.fill(); }, r(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); },
  c(g, x, y, r, c) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); },
  l(g, pts, c, w = 5) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.stroke(); },
  p(g, pts, c) { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = c; g.fill(); },
};
const K = "#1D3A33", M = "#2F5549", A = C.act, L = "#7FD3B2", R = C.red, Y = "#F2B632", S = "#F0C9A4", Z = "#FFFFFF", G = "#B9CBBE";
const I = {
  server: (g) => { P.r(g, 22, 8, 56, 84, K); for (let i = 0; i < 4; i++) { P.r(g, 27, 13 + i * 20, 46, 14, M); P.c(g, 66, 20 + i * 20, 2.6, L); } },
  person: (g) => { P.c(g, 50, 28, 17, S); g.beginPath(); g.arc(50, 92, 34, Math.PI, 0); P.fill(g, A); },
  people: (g) => { [[26, 34], [74, 34]].forEach(([x, y]) => { P.c(g, x, y, 12, S); g.beginPath(); g.arc(x, 84, 22, Math.PI, 0); P.fill(g, M); }); P.c(g, 50, 30, 15, S); g.beginPath(); g.arc(50, 92, 29, Math.PI, 0); P.fill(g, A); },
  boss: (g) => { I.person(g); P.p(g, [[50, 60], [57, 72], [50, 90], [43, 72]], R); },
  auditor: (g) => { I.person(g); P.r(g, 58, 56, 32, 38, Z); P.l(g, [[65, 74], [71, 82], [83, 64]], R, 4.5); },
  laptop: (g) => { P.r(g, 18, 20, 64, 46, K); P.r(g, 23, 25, 54, 36, L); P.p(g, [[8, 78], [92, 78], [84, 67], [16, 67]], M); },
  doc: (g) => { P.p(g, [[24, 8], [62, 8], [78, 24], [78, 92], [24, 92]], Z); P.l(g, [[24, 8], [62, 8], [78, 24], [78, 92], [24, 92], [24, 8]], K, 3); [36, 50, 64, 78].forEach((y, i) => P.l(g, [[34, y], [i === 3 ? 54 : 68, y]], G, 5)); },
  list: (g) => { I.doc(g); [36, 52, 68].forEach((y) => P.l(g, [[32, y], [36, y + 5], [43, y - 6]], R, 4)); },
  db: (g) => { P.r(g, 20, 22, 60, 58, A); [[80, A], [60, A], [41, A], [22, L]].forEach(([y, c]) => { g.beginPath(); g.ellipse(50, y, 30, 11, 0, 0, 7); P.fill(g, c); g.strokeStyle = K; g.lineWidth = 2.5; g.stroke(); }); },
  lock: (g) => { g.beginPath(); g.arc(50, 42, 20, Math.PI, 0); g.strokeStyle = M; g.lineWidth = 9; g.stroke(); P.r(g, 22, 42, 56, 46, Y); P.c(g, 50, 61, 7, K); P.r(g, 47, 62, 6, 15, K); },
  key: (g) => { P.c(g, 28, 50, 19, Y); P.c(g, 28, 50, 8, C.card); P.r(g, 44, 45, 46, 10, Y); P.r(g, 72, 54, 7, 13, Y); P.r(g, 84, 54, 6, 10, Y); },
  cloud: (g) => { [[34, 58, 20], [54, 44, 25], [73, 58, 17]].forEach(([x, y, r]) => P.c(g, x, y, r, "#8FB8CC")); P.r(g, 34, 56, 40, 22, "#8FB8CC"); },
  clock: (g) => { P.c(g, 50, 50, 41, K); P.c(g, 50, 50, 34, Z); P.l(g, [[50, 50], [50, 25]], R, 5); P.l(g, [[50, 50], [34, 58]], K, 6); },
  coin: (g) => { [78, 64, 50].forEach((y) => { g.beginPath(); g.ellipse(50, y, 32, 12, 0, 0, 7); P.fill(g, Y); g.strokeStyle = "#8A6410"; g.lineWidth = 3; g.stroke(); }); g.beginPath(); g.ellipse(50, 36, 32, 12, 0, 0, 7); P.fill(g, "#FFD874"); g.strokeStyle = "#8A6410"; g.stroke(); },
  alert: (g) => { P.p(g, [[50, 8], [95, 88], [5, 88]], Y); P.r(g, 45, 34, 10, 30, K); P.c(g, 50, 75, 6, K); },
  bell: (g) => { g.beginPath(); g.moveTo(16, 74); g.bezierCurveTo(30, 60, 24, 18, 50, 18); g.bezierCurveTo(76, 18, 70, 60, 84, 74); g.closePath(); P.fill(g, Y); P.c(g, 50, 82, 9, K); P.c(g, 50, 14, 6, Y); },
  phone: (g) => { P.r(g, 28, 6, 44, 88, K); P.r(g, 33, 16, 34, 62, L); P.c(g, 50, 86, 4, Z); },
  building: (g) => { P.r(g, 20, 14, 60, 80, M); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) P.r(g, 28 + c * 17, 22 + r * 15, 10, 9, "#FFE9A8"); P.r(g, 43, 80, 14, 14, K); },
  cable: (g) => { P.l(g, [[4, 70], [30, 70], [40, 30], [60, 30], [70, 70], [96, 70]], K, 10); P.l(g, [[4, 70], [30, 70], [40, 30], [60, 30], [70, 70], [96, 70]], L, 4); },
  robot: (g) => { P.r(g, 22, 30, 56, 46, A); P.l(g, [[50, 30], [50, 14]], K, 5); P.c(g, 50, 12, 6, R); P.c(g, 38, 48, 6, Z); P.c(g, 62, 48, 6, Z); P.r(g, 36, 62, 28, 5, Z); P.r(g, 32, 78, 10, 14, K); P.r(g, 58, 78, 10, 14, K); },
  mail: (g) => { P.r(g, 10, 24, 80, 54, Z); P.l(g, [[10, 24], [90, 24], [90, 78], [10, 78], [10, 24], [50, 56], [90, 24]], K, 4); },
  disk: (g) => { P.r(g, 18, 14, 64, 72, G); P.c(g, 50, 44, 24, Z); P.c(g, 50, 44, 7, K); P.l(g, [[74, 78], [56, 50]], K, 5); },
  gear: (g) => { g.save(); g.translate(50, 50); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.fillStyle = M; g.fillRect(-8, -43, 16, 20); } g.restore(); P.c(g, 50, 50, 31, M); P.c(g, 50, 50, 13, C.card); },
  shield: (g) => { g.beginPath(); g.moveTo(50, 6); g.lineTo(86, 20); g.bezierCurveTo(86, 60, 72, 82, 50, 95); g.bezierCurveTo(28, 82, 14, 60, 14, 20); g.closePath(); P.fill(g, A); P.l(g, [[32, 50], [46, 64], [70, 34]], Z, 8); },
  lens: (g) => { P.l(g, [[64, 64], [90, 90]], K, 12); P.c(g, 42, 42, 33, K); P.c(g, 42, 42, 25, "#DDF1EA"); },
  sheet: (g) => { P.r(g, 10, 16, 80, 68, Z); P.r(g, 10, 16, 80, 15, A); for (let i = 0; i < 4; i++) P.l(g, [[10, 31 + i * 17.6], [90, 31 + i * 17.6]], G, 2.5); [36, 63].forEach((x) => P.l(g, [[x, 16], [x, 84]], G, 2.5)); P.l(g, [[10, 16], [90, 16], [90, 84], [10, 84], [10, 16]], K, 3); },
  flame: (g) => { for (const [m, c] of [[1, "#E4572E"], [0.56, "#FFB238"]]) { g.save(); g.translate(50, 92); g.scale(m, m); g.beginPath(); g.moveTo(0, -86); g.bezierCurveTo(13, -52, 43, -43, 36, -10); g.bezierCurveTo(31, 8, -31, 8, -36, -10); g.bezierCurveTo(-40, -36, -10, -43, 0, -86); P.fill(g, c); g.restore(); } },
  chart: (g) => { [[16, 30], [38, 46], [60, 62], [82, 78]].forEach(([x, h], i) => P.r(g, x - 8, 88 - h, 17, h, i === 3 ? R : A)); P.l(g, [[4, 90], [96, 90]], K, 4); },
  scale: (g) => { P.l(g, [[50, 12], [50, 86]], K, 6); P.l(g, [[16, 26], [84, 26]], K, 5); P.l(g, [[30, 90], [70, 90]], K, 7); [16, 84].forEach((x) => { P.l(g, [[x, 26], [x - 13, 56]], M, 3); P.l(g, [[x, 26], [x + 13, 56]], M, 3); g.beginPath(); g.arc(x, 56, 15, 0, Math.PI); P.fill(g, Y); }); },
  hacker: (g) => { P.p(g, [[50, 4], [80, 44], [88, 94], [12, 94], [20, 44]], K); g.beginPath(); g.ellipse(50, 44, 17, 20, 0, 0, 7); P.fill(g, "#0C1814"); P.c(g, 43, 42, 3.5, R); P.c(g, 57, 42, 3.5, R); },
  bug: (g) => { [[-1], [1]].forEach(([s]) => [36, 54, 72].forEach((y, i) => P.l(g, [[50, 54], [50 + s * 38, y + (i - 1) * 10]], K, 4.5))); g.beginPath(); g.ellipse(50, 56, 21, 29, 0, 0, 7); P.fill(g, R); P.c(g, 50, 25, 12, K); },
  box: (g) => { P.p(g, [[50, 10], [90, 28], [50, 46], [10, 28]], "#E2B77C"); P.p(g, [[10, 28], [50, 46], [50, 92], [10, 72]], "#C9965A"); P.p(g, [[90, 28], [50, 46], [50, 92], [90, 72]], "#B07F45"); },
  trash: (g) => { P.r(g, 18, 20, 64, 9, K); P.r(g, 40, 11, 20, 10, K); P.p(g, [[24, 33], [76, 33], [70, 92], [30, 92]], M); [40, 50, 60].forEach((x) => P.l(g, [[x, 43], [x, 82]], L, 4)); },
  code: (g) => { P.r(g, 8, 16, 84, 68, K); P.l(g, [[34, 36], [20, 50], [34, 64]], L, 6); P.l(g, [[66, 36], [80, 50], [66, 64]], L, 6); P.l(g, [[56, 30], [44, 70]], Y, 5); },
  door: (g) => { P.r(g, 22, 6, 56, 88, K); P.r(g, 29, 13, 42, 81, "#C9965A"); P.c(g, 62, 54, 5, Y); },
  camera: (g) => { P.p(g, [[14, 30], [72, 18], [78, 46], [20, 58]], K); P.c(g, 76, 32, 12, L); P.l(g, [[38, 56], [38, 82], [16, 82]], M, 7); },
  card: (g) => { P.r(g, 8, 24, 84, 54, A); P.r(g, 8, 34, 84, 11, K); P.r(g, 18, 58, 30, 8, L); },
  globe: (g) => { P.c(g, 50, 50, 41, "#8FB8CC"); g.strokeStyle = K; g.lineWidth = 3; g.beginPath(); g.arc(50, 50, 41, 0, 7); g.stroke(); g.beginPath(); g.ellipse(50, 50, 17, 41, 0, 0, 7); g.stroke(); P.l(g, [[9, 50], [91, 50]], K, 3); P.l(g, [[16, 29], [84, 29]], K, 3); P.l(g, [[16, 71], [84, 71]], K, 3); },
  finger: (g) => { [34, 26, 18, 10].forEach((r, i) => { g.beginPath(); g.ellipse(50, 52, r * 0.85, r * 1.2, 0, Math.PI * 0.75, Math.PI * 2.3 - i * 0.2); g.strokeStyle = A; g.lineWidth = 4.5; g.lineCap = "round"; g.stroke(); }); },
  plug: (g) => { P.r(g, 32, 34, 36, 34, K); P.r(g, 38, 14, 7, 20, M); P.r(g, 55, 14, 7, 20, M); P.l(g, [[50, 68], [50, 92]], K, 7); },
  hand: (g) => { P.p(g, [[6, 46], [36, 34], [64, 46], [94, 36], [94, 62], [62, 78], [36, 72], [6, 70]], S); P.r(g, 0, 40, 12, 36, A); P.r(g, 88, 30, 12, 38, M); },
  tree: (g) => { P.l(g, [[50, 26], [50, 50]], K, 4); P.l(g, [[20, 50], [80, 50]], K, 4); [20, 50, 80].forEach((x) => P.l(g, [[x, 50], [x, 66]], K, 4)); P.r(g, 34, 8, 32, 20, A); [20, 50, 80].forEach((x) => P.r(g, x - 13, 66, 26, 20, M)); },
  q: (g) => { g.font = '84px "DV Bold"'; g.fillStyle = R; g.textAlign = "center"; g.fillText("?", 50, 80); },
};
export function icon(ctx, name, x, y, s, alpha = 1) {
  if (!I[name]) { warnings.add("thiếu biểu tượng: " + name); return; }
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(s / 100, s / 100); I[name](ctx); ctx.restore();
}

/* ---------- nhịp và lượt hiện ---------- */
function prep(beats, total) {
  let last = 0;
  return beats.map(([vi, en, n], i) => { const to = Math.min(total, n ?? i + 1), b = { vi, en, from: last, to }; if (to - last > 1) b.live = true; last = to; return b; });
}
const shown = (bs, i, bi, t) => { // 0..1: mục i đã hiện tới đâu
  for (let k = 0; k <= bi; k++) { const b = bs[k]; if (i < b.from || i >= b.to) continue; if (k < bi) return 1; const n = b.to - b.from, span = (b.T ?? 4) * 0.72; return anim(t, 0.15 + ((i - b.from) * span) / n, 0.45); }
  return 0;
};
const fresh = (bs, i, bi) => i >= bs[bi].from && i < bs[bi].to;
const scene = (label, items, beats, paint) => { const bs = prep(beats, items); return { label, beats: bs, draw(ctx, bi, t, T) { bs[bi].T = T; paint(ctx, (i) => shown(bs, i, bi, t), bi, t, (i) => fresh(bs, i, bi)); } }; };
const fitText = (ctx, s, w, maxL, sizes, weight = 700) => { for (const z of sizes) { const l = wrap(ctx, s, w, z, weight); if (l.length <= maxL && l.every((x) => wrap(ctx, x, w, z, weight).length === 1)) { ctx.save(); ctx.font = `${z}px "DV Bold"`; const ok = l.every((x) => ctx.measureText(x).width <= w + 4); ctx.restore(); if (ok) return [l, z]; } } warnings.add("chữ quá dài: " + s); const z = sizes.at(-1); return [wrap(ctx, s, w, z, weight).slice(0, maxL), z]; };

// Hàng thẻ có biểu tượng. items: [biểu tượng, nhãn, chú thích?]; arrows: nối thành quy trình.
export const row = ({ h, items, arrows, beats, marks = [], label }) => scene(label ?? h, items.length, beats, (ctx, a, bi, t, now) => {
  heading(ctx, h);
  const n = items.length, per = n > 5 ? Math.ceil(n / 2) : n, two = n > per, gap = arrows ? 46 : 22, w = Math.min(290, (1120 - gap * (per - 1)) / per), big = items.some((m) => m[2]), hh = two ? 198 : big ? 348 : 300, y0 = two ? 148 : big ? 178 : 200;
  items.forEach(([ic, lb, sub], i) => {
    const r = Math.floor(i / per), c = i % per, cnt = r ? n - per : per, x = (W - (cnt * w + (cnt - 1) * gap)) / 2 + c * (w + gap), y = y0 + r * (hh + 20), p = a(i); if (p <= 0) return;
    const mk = marks.find(([k, b]) => k === i && bi >= b), mp = mk ? (bi === mk[1] ? anim(t, 0.5, 0.5) : 1) : 0;
    ctx.save(); ctx.globalAlpha = p; ctx.translate(0, (1 - p) * 18);
    box(ctx, x, y, w, hh, { stroke: mk?.[2] === "x" ? C.red : now(i) || mk ? C.act : C.line, lineWidth: now(i) || mk ? 3 : 2, fill: mk?.[2] === "x" ? C.redbg : mk ? C.ok : C.card });
    const s = two ? 80 : 136; icon(ctx, ic, x + w / 2 - s / 2, y + (two ? 14 : 28), s);
    const [ls, z] = fitText(ctx, lb, w - 22, two ? 2 : 3, two ? [23, 21, 19, 17] : [28, 25, 22, 20, 18]); const ty = y + (two ? 120 : 210);
    ls.forEach((l, k) => text(ctx, l, x + w / 2, ty + k * z * 1.22, { size: z, weight: 700, align: "center" }));
    if (sub) { const yy = ty + ls.length * z * 1.22 + (two ? 0 : 6), [sl, sz] = fitText(ctx, sub, w - 22, two ? 2 : 3, two ? [18, 16] : [21, 19, 17], 400); if (yy + (sl.length - 1) * sz * 1.25 > y + hh - 6) warnings.add("chú thích tràn thẻ: " + sub); sl.forEach((l, k) => text(ctx, l, x + w / 2, yy + k * sz * 1.25, { size: sz, color: C.soft, align: "center" })); }
    ctx.restore();
    if (arrows && c) arrow(ctx, x - gap + 7, y + hh / 2, x - 9, y + hh / 2, { color: C.act, w: 5, alpha: p });
    if (mk) mk[2] === "x" ? cross(ctx, x + w / 2 - 38, y + (two ? 18 : 58), 76, C.red, mp) : tick(ctx, x + w - 46, y - 22, 54, C.red, mp);
  });
});

// Bảng hiện từng dòng. big: cột được tô đậm.
export const table = ({ h, head, rows, beats, marks = [], label }) => scene(label ?? h, rows.length, beats, (ctx, a, bi, t, now) => {
  heading(ctx, h);
  const n = head.length, len = head.map((s, j) => { ctx.font = '25px "DV Bold"'; return Math.min(560, Math.max(150, ctx.measureText(s).width + 40, ...rows.map((q) => ctx.measureText(q[j]).width + 44))); }), sum = len.reduce((q, v) => q + v, 0), cw = len.map((v) => v / sum), X = cw.map((_, i) => 80 + 1120 * cw.slice(0, i).reduce((s, v) => s + v, 0)), y0 = 150, hd = 46, rh = Math.min(96, (BOTTOM - 10 - y0 - hd) / rows.length);
  box(ctx, 80, y0, 1120, hd, { fill: C.green, stroke: null, r: 0 }); head.forEach((s, i) => text(ctx, s, X[i] + 18, y0 + 32, { size: 22, weight: 600, color: "#CFE3D7" }));
  rows.forEach((r, i) => {
    const p = a(i), y = y0 + hd + i * rh; if (p <= 0) return;
    const mk = marks.find(([k, b]) => k === i && bi >= b);
    ctx.save(); ctx.globalAlpha = p; box(ctx, 80, y, 1120, rh, { fill: mk ? C.mark : now(i) ? "#FFFFFF" : i % 2 ? C.band : C.card, stroke: C.line, r: 0 });
    if (now(i)) box(ctx, 80, y, 8, rh, { fill: C.red, stroke: null, r: 0 });
    r.forEach((s, j) => { const [ls, z] = fitText(ctx, s, 1120 * cw[j] - 30, rh > 72 ? 2 : rh > 56 ? 2 : 1, rh > 72 ? [27, 25, 23, 21] : [24, 22, 20, 18]); ls.forEach((l, k) => text(ctx, l, X[j] + 18, y + rh / 2 + z * 0.36 - ((ls.length - 1) * z * 1.2) / 2 + k * z * 1.2, { size: z, weight: j ? 400 : 700 })); });
    ctx.restore();
  });
});

// Hai hoặc ba cột đối chiếu. cols: { icon, h, r: [dòng…] }. Mục đếm theo cột; each: true thì đếm theo từng dòng (cột trước, dòng sau).
export const versus = ({ h, cols, each, beats, marks = [], label }) => {
  const total = each ? cols.reduce((s, c) => s + c.r.length, 0) : cols.length;
  return scene(label ?? h, total, beats, (ctx, a, bi, t, now) => {
    heading(ctx, h); const n = cols.length, gap = 26, w = (1120 - gap * (n - 1)) / n, Z = n > 2 ? [26, 24, 22, 20] : [31, 29, 27, 24, 22], G = n > 2 ? 24 : 30; let k = 0;
    const H = Math.min(426, Math.max(...cols.map((c) => 178 + c.r.reduce((q, s) => { const [ls, z] = fitText(ctx, s, w - 66, 3, Z, 600); return q + ls.length * z * 1.25 + G; }, 0)))), Y = Math.max(150, Math.min(196, 150 + (426 - H) / 3));
    cols.forEach((c, i) => {
      const first = k, p = each ? Math.max(...c.r.map((_, j) => a(first + j))) : a(i), x = 80 + i * (w + gap), mk = marks.find(([m, b]) => m === i && bi >= b); k += c.r.length; if (p <= 0) return;
      const live = each ? c.r.some((_, j) => now(first + j)) : now(i);
      ctx.save(); ctx.globalAlpha = p; ctx.translate(0, Y - 150); box(ctx, x, 150, w, H, { stroke: mk?.[2] === "!" ? C.red : mk || live ? C.act : C.line, lineWidth: mk || live ? 3 : 2, fill: mk?.[2] === "!" ? C.redbg : mk ? C.ok : C.card });
      icon(ctx, c.icon, x + 20, 166, 86); const [hl, hz] = fitText(ctx, c.h, w - 140, 2, [31, 28, 25, 22, 20]); hl.forEach((l, q) => text(ctx, l, x + 122, 218 + (q - (hl.length - 1) / 2) * hz * 1.2, { size: hz, weight: 700 }));
      line(ctx, x + 20, 268, x + w - 20, 268, { color: C.line, w: 3 });
      let y = 314;
      c.r.forEach((s, j) => { const rp = each ? a(first + j) : 1, [ls, z] = fitText(ctx, s, w - 66, 3, Z, 600); ctx.save(); ctx.globalAlpha = p * rp; box(ctx, x + 22, y - 10, 11, 11, { fill: C.red, stroke: null, r: 0 }); ls.forEach((l, q) => text(ctx, l, x + 46, y + 2 + q * z * 1.25, { size: z, weight: 600 })); ctx.restore(); y += ls.length * z * 1.25 + G; });
      if (y - G > 586) warnings.add("cột quá dài: " + c.h);
      if (mk && mk[2] !== "!") tick(ctx, x + w - 56, 132, 60, C.red, bi === mk[1] ? anim(t, 0.4, 0.6) : 1);
      ctx.restore();
    });
  });
};

// Các lớp chồng từ dưới lên. items: [nhãn, chú thích?]
export const stack = ({ h, items, beats, down, marks = [], label }) => scene(label ?? h, items.length, beats, (ctx, a, bi, t, now) => {
  heading(ctx, h); const n = items.length, rh = Math.min(100, 430 / n), w0 = 1000;
  items.forEach(([s, sub], i) => {
    const p = a(i); if (p <= 0) return; const lv = down ? i : n - 1 - i, y = 148 + lv * rh, w = w0 - (down ? 0 : i * 40), x = (W - w) / 2, mk = marks.find(([k, b]) => k === i && bi >= b);
    ctx.save(); ctx.globalAlpha = p; ctx.translate(0, (p - 1) * 24); box(ctx, x, y, w, rh - 8, { fill: mk ? C.mark : C.card, stroke: now(i) || mk ? C.act : C.line, lineWidth: now(i) ? 3 : 2 });
    text(ctx, String(i + 1), x + 38, y + rh / 2 + 7, { size: Math.min(36, rh * 0.5), weight: 700, color: C.red, align: "center" });
    const z = Math.min(29, rh * 0.42), [ls, lz] = fitText(ctx, s, sub ? w * 0.42 : w - 100, 1, [z, z * 0.88, z * 0.76]); text(ctx, ls[0], x + 76, y + rh / 2 + 6, { size: lz, weight: 700 });
    if (sub) { const [sl, sz] = fitText(ctx, sub, w * 0.58 - 110, rh > 64 ? 2 : 1, [22, 20, 18, 16], 400); sl.forEach((l, k) => text(ctx, l, x + w - 22, y + rh / 2 + 4 - ((sl.length - 1) * sz * 1.2) / 2 + k * sz * 1.2, { size: sz, color: C.soft, align: "right" })); }
    ctx.restore();
  });
});

// Trục thời gian. items: { at, t, sub?, c? } là mốc; { a, b, t, c? } là khoảng. Vị trí từ 0 đến 1.
export const time = ({ h, items, beats, label }) => { const ends = []; // dải nối tiếp nhau nằm cùng hàng, chồng giờ thì lên hàng trên
  items.forEach((m) => { if (m.a != null) { let k = ends.findIndex((b) => m.a >= b); if (k < 0) k = ends.length; ends[k] = m.b; m.lane = k; } });
  if (ends.length > 3) warnings.add("trục thời gian quá ba hàng"); let seen = []; return scene(label ?? h, items.length, beats, (ctx, a, bi, t, now) => {
  heading(ctx, h); const X = (v) => 110 + v * 1040, y = 440; seen = []; arrow(ctx, 70, y, 1215, y, { w: 5 });
  items.forEach((m, i) => {
    const p = a(i); if (p <= 0) return; const col = C[m.c] ?? C.act;
    if (m.at != null) { line(ctx, X(m.at), y - 20, X(m.at), y + 20, { color: col, w: 7, alpha: p }); if (m.icon) icon(ctx, m.icon, X(m.at) - 34, y - 100, 68, p); const [ls, z] = fitText(ctx, m.t, 230, 2, [25, 23, 21, 19]); ctx.font = font(z, 700); const hw = Math.max(...ls.map((l) => ctx.measureText(l).width)) / 2; if (seen.some(([x, q]) => Math.abs(x - X(m.at)) < q + hw + 8)) warnings.add(`nhãn "${m.t}" đè nhãn khác`); seen.push([X(m.at), hw]); ls.forEach((l, k) => text(ctx, l, X(m.at), y + 54 + k * z * 1.2, { size: z, weight: 700, color: col, align: "center", alpha: p })); if (m.sub) text(ctx, m.sub, X(m.at), y + 54 + ls.length * z * 1.2, { size: 19, color: C.soft, align: "center", alpha: p }); }
    else { const yy = y - 172 - m.lane * 78, x1 = X(m.a), x2 = x1 + (X(m.b) - x1) * p; box(ctx, x1, yy, Math.max(2, x2 - x1), 58, { fill: m.c === "red" ? C.redbg : C.ok, stroke: col, lineWidth: 3, r: 2 }); line(ctx, X(m.a), yy + 58, X(m.a), y - 4, { color: col, w: 2, dash: [5, 6], alpha: p }); line(ctx, x2, yy + 58, x2, y - 4, { color: col, w: 2, dash: [5, 6], alpha: p }); const [ls, z] = fitText(ctx, m.t, X(m.b) - x1 - 16, 2, [25, 22, 20, 18]); ls.forEach((l, k) => text(ctx, l, (X(m.a) + X(m.b)) / 2, yy + 38 - (ls.length - 1) * z * 0.6 + k * z * 1.1, { size: z, weight: 700, color: col, align: "center", alpha: p })); }
  });
}); };

// Một câu chốt trên băng vàng, kèm tối đa ba dòng nhỏ.
export const rule = ({ h, big, lines = [], beats, label }) => scene(label ?? "Quy tắc", 1 + lines.length, beats, (ctx, a) => {
  if (h) heading(ctx, h); const [ls, z] = fitText(ctx, big, 1040, 2, [52, 46, 40, 36]), bh = ls.length * z * 1.25 + 56, y = lines.length ? 168 : 250;
  box(ctx, 80, y, 1120, bh, { fill: C.mark, stroke: C.ink, lineWidth: 3, alpha: a(0) }); ls.forEach((l, k) => text(ctx, l, W / 2, y + 28 + z * 0.92 + k * z * 1.25, { size: z, weight: 700, align: "center", alpha: a(0) }));
  lines.forEach((s, i) => { const yy = y + bh + 62 + i * 66; tick(ctx, 130, yy - 27, 30, C.red, a(i + 1)); const [l, q] = fitText(ctx, s, 960, 1, [29, 26, 23], 600); text(ctx, l[0], 186, yy, { size: q, weight: 600, alpha: a(i + 1) }); if (yy > 585) warnings.add("câu chốt quá nhiều dòng"); });
});

/* ---------- ráp bài ---------- */
const KIND = { row, table, versus, stack, time, rule };
const plain = (s) => s.replace(/\*\*/g, "").replace(/→/g, ", rồi ").replace(/\s*\/\s*/g, (m) => (m.trim() === m ? " hoặc " : m));
const plainE = (s) => s.replace(/\*\*/g, "").replace(/→/g, ", then ");
const two = (vi, en) => { // đoạn dài thì chia hai nhịp để phụ đề và hình theo kịp
  return [[plain(vi), plainE(en)]];
};
const ORD = { A: [0, 1, 2, 3], B: [1, 0, 2, 3], C: [1, 2, 0, 3], D: [3, 1, 2, 0] };
const LOOK = [["Khi kiểm toán, bạn xem ba điều.", "As the auditor, you look at three things."], ["Kiểm toán viên cần xem ba điều.", "The auditor checks three things."], ["Đi kiểm toán phần này, hãy xem ba điều.", "When you audit this area, check three things."]];

export function build(id, s) {
  const T = topic(id), E = EN(id), idx = T.d.topics.findIndex((x) => x.id === id), scenes = [];
  scenes.push(row({ label: null, h: s.open.h, ...s.open })); scenes[0].label = null;
  scenes.push({
    label: null, beats: two(T.sum, E.s).map(([vi, en]) => ({ vi, en })),
    draw(ctx, bi, t) {
      const g = bi ? 9 : t, size = T.vi.length > 44 ? 50 : 62, ls = wrap(ctx, T.vi, 820, size, 700);
      ls.forEach((l, k) => text(ctx, l, 80, 220 + k * size * 1.2, { size, weight: 700, alpha: anim(g, 0.1, 0.6) }));
      const y = 220 + ls.length * size * 1.2, es = wrap(ctx, T.t, 820, 31, "serif"); es.forEach((l, k) => text(ctx, l, 80, y + k * 40, { size: 31, weight: "serif", color: C.soft, alpha: anim(g, 0.4, 0.6) }));
      text(ctx, `Domain ${T.d.n}, chiếm ${T.d.w}% đề thi`, 80, y + es.length * 40 + 24, { size: 26, weight: 600, color: C.act, alpha: anim(g, 0.7, 0.6) });
      tick(ctx, 960, 210, 210, C.red, Math.min(1, Math.max(0, (g - 0.5) / 0.8)));
    },
  });
  for (const c of s.core) { const [[k, v]] = Object.entries(c); scenes.push(KIND[k](v)); }
  const lk = LOOK[idx % 3], lb = T.look.map((x, i) => ({ vi: (i ? "" : lk[0] + " ") + plain(x), en: (i ? "" : lk[1] + " ") + plainE(E.l[i]) }));
  scenes.push({ label: "Kiểm toán viên xem gì", beats: lb, draw(ctx, bi, t) { heading(ctx, "Kiểm toán viên xem gì"); cards(ctx, T.look.map(plain), bi, t); } });
  scenes.push({
    label: "Bẫy trong đề thi", beats: two(T.trap, E.x).map(([vi, en]) => ({ vi, en })),
    draw(ctx, bi, t) { heading(ctx, "Bẫy trong đề thi"); const [ls, z] = fitText(ctx, s.trap, 800, 4, [46, 42, 38, 34]), h = Math.max(230, ls.length * z * 1.3 + 70), a = bi ? 1 : anim(t, 0.1, 0.5); box(ctx, 80, 180, 1120, h, { fill: C.mark, stroke: null, alpha: a }); icon(ctx, "alert", 118, 180 + h / 2 - 75, 150, a); ls.forEach((l, k) => text(ctx, l, 320, 180 + h / 2 + z * 0.35 - ((ls.length - 1) * z * 1.3) / 2 + k * z * 1.3, { size: z, weight: 700, alpha: a })); },
  });
  const [qi, vi] = s.q, q = T.qs[qi], pos = "ABCD"[(idx * 3 + qi + T.d.n) % 4];
  const why = plain(q[2]), whyE = plainE(E.e[qi]);
  scenes.push(question({
    q, order: ORD[pos], ask: [{ vi: `Đến lượt bạn. ${vi}`, en: `Your turn. ${q[0]}` }],
    answer: { vi: `Đáp án là ${pos}.`, en: `The answer is ${pos}.`, after: 0.3 }, why: [{ vi: why, en: whyE, after: 1 }],
  }));
  const D = lesson(id, scenes, { keep: s.keep.map((k) => k[0]), beats: [...s.keep.map(([v, e], i) => ({ vi: (i ? "" : "Nhớ ba điều. ") + v + ".", en: (i ? "" : "Remember three things. ") + e + "." })), { vi: "Làm tiếp các câu luyện của bài này trên Dấu Vết nhé.", en: "Now try this lesson's practice questions on Dấu Vết.", after: 2.5 }] });
  const miss = new Set();
  for (const b of D.scenes.flatMap((x) => x.beats)) if (b.vi) { unknown(b.vi).forEach((w) => miss.add(w)); b.say = say(b.vi); }
  D.missing = [...miss];
  return D;
}
