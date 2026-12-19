// 4B5 Kế hoạch khôi phục sau thảm họa. Trục chính: vụ cháy lúc 9 giờ → RTO → bốn loại địa điểm trên trục thời gian → chọn nơi rẻ nhất còn kịp.
import { C, W, anim, clamp, text, box } from "../lib/engine.mjs";
import { tick, cross, line, arrow, heading, cards, question, lesson, topic } from "../lib/kit.mjs";

const T = topic("4B5");

/* ---------- hình vẽ ---------- */
function rack(ctx, x, y, w, h, { on = true, empty = false, alpha = 1 } = {}) {
  if (empty) { ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = C.soft; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.strokeRect(x, y, w, h); ctx.restore(); return; }
  box(ctx, x, y, w, h, { fill: "#1D3A33", stroke: null, r: 3, alpha });
  const n = 5, rh = h / n;
  for (let i = 0; i < n; i++) {
    box(ctx, x + 4, y + 4 + i * rh, w - 8, rh - 6, { fill: "#2F5549", stroke: null, r: 1, alpha });
    ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = on ? "#7FD3B2" : "#7B8B84"; ctx.beginPath(); ctx.arc(x + w - 12, y + 1 + (i + 0.5) * rh, 3, 0, 7); ctx.fill(); ctx.restore();
  }
}
function flame(ctx, x, y, s, t, k) {
  const f = 1 + 0.14 * Math.sin(t * 9 + k * 2);
  for (const [c, m] of [["#E4572E", 1], ["#FFB238", 0.58]]) {
    ctx.save(); ctx.translate(x, y); ctx.scale(m, m * f); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.15, -s * 0.6, s * 0.5, -s * 0.5, s * 0.42, -s * 0.12); ctx.bezierCurveTo(s * 0.36, s * 0.1, -s * 0.36, s * 0.1, -s * 0.42, -s * 0.12);
    ctx.bezierCurveTo(-s * 0.46, -s * 0.42, -s * 0.12, -s * 0.5, 0, -s); ctx.fill(); ctx.restore();
  }
}
function clock(ctx, cx, cy, r, h, m, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = C.card; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  const hand = (a, l, w, c) => line(ctx, cx, cy, cx + Math.sin(a) * l, cy - Math.cos(a) * l, { w, color: c, alpha });
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; line(ctx, cx + Math.sin(a) * r * 0.82, cy - Math.cos(a) * r * 0.82, cx + Math.sin(a) * r * 0.9, cy - Math.cos(a) * r * 0.9, { w: 3, color: C.soft, alpha }); }
  hand(((h + m / 60) * Math.PI) / 6, r * 0.5, 7, C.ink); hand((m * Math.PI) / 30, r * 0.74, 5, C.red);
}

// Bốn địa điểm, xếp theo thời gian sẵn sàng trên trục.
const SITES = [
  { en: "Mirrored site", time: "Gần như ngay", cost: 4, racks: 3, sync: true },
  { en: "Hot site", time: "Vài giờ", cost: 3, racks: 3 },
  { en: "Warm site", time: "Vài ngày", cost: 2, racks: 1 },
  { en: "Cold site", time: "Vài tuần", cost: 1, racks: 0 },
];
const X = (i) => 80 + i * 285, SW = 265;
function site(ctx, i, a, { dim = 0, pick = 0 } = {}) {
  if (a <= 0) return;
  const s = SITES[i], x = X(i), y = 150, al = a * (1 - dim * 0.62);
  box(ctx, x, y, SW, 300, { stroke: pick ? C.act : C.line, lineWidth: pick ? 5 : 2, alpha: al });
  text(ctx, s.en, x + SW / 2, y + 40, { size: 27, weight: 700, align: "center", alpha: al });
  line(ctx, x + 20, y + 188, x + SW - 20, y + 188, { color: C.soft, w: 3, alpha: al });
  for (let k = 0; k < 3; k++) rack(ctx, x + 32 + k * 70, y + 70, 58, 116, { empty: k >= s.racks, alpha: al });
  if (s.sync) { arrow(ctx, x + 92, y + 206, x + 40, y + 206, { color: C.act, w: 3, alpha: al }); arrow(ctx, x + 174, y + 206, x + 226, y + 206, { color: C.act, w: 3, alpha: al }); text(ctx, "dữ liệu", x + SW / 2, y + 212, { size: 18, weight: 600, color: C.act, align: "center", alpha: al }); }
  else text(ctx, ["", "chờ dữ liệu và người", "thiếu một phần thiết bị", "chỉ có phòng, điện, máy lạnh"][i], x + SW / 2, y + 213, { size: 18, color: C.soft, align: "center", alpha: al });
  text(ctx, "Chi phí", x + 24, y + 262, { size: 19, color: C.soft, alpha: al });
  for (let k = 0; k < 4; k++) box(ctx, x + 104 + k * 34, y + 244, 27, 22, { fill: k < s.cost ? C.act : "transparent", stroke: k < s.cost ? C.act : C.line, r: 2, alpha: al });
  if (pick) tick(ctx, x + 4, y - 24, 56, C.red, pick);
}
function axis(ctx, a, shown) {
  arrow(ctx, 80, 500, 80 + (W - 150) * a, 500, { w: 4 });
  SITES.forEach((s, i) => { if (!shown(i)) return; const cx = X(i) + SW / 2; line(ctx, cx, 490, cx, 510, { w: 4 }); text(ctx, s.time, cx, 545, { size: 25, weight: 700, align: "center" }); });
}
// Vạch RTO; phần bên phải là quá trễ.
function rto(ctx, x, label, a = 1) {
  ctx.save(); ctx.globalAlpha = 0.16 * a; ctx.fillStyle = C.red; ctx.fillRect(x, 136, W - 40 - x, 440); ctx.restore();
  line(ctx, x, 136, x, 576, { color: C.red, w: 5, alpha: a });
  box(ctx, x - 84, 94, 168, 42, { fill: C.red, stroke: null, r: 3, alpha: a }); text(ctx, label, x, 124, { size: 24, weight: 700, color: "#fff", align: "center", alpha: a });
}

/* ---------- các cảnh ---------- */
const scenes = [
  {
    label: null,
    beats: [
      { vi: "Chín giờ sáng, phòng máy chủ của công ty bốc cháy.", en: "At nine in the morning, the company's server room catches fire.", live: true },
      { vi: "Việc đầu tiên là đưa mọi người ra ngoài an toàn. Con người luôn đứng trước dữ liệu và hệ thống.", en: "The first job is to get everyone out safely. People always come before data and systems.", live: true },
      { vi: "Sau đó, câu hỏi là: hệ thống sẽ chạy lại ở đâu, và trong bao lâu?", en: "After that, the question is: where will the systems run again, and how soon?", live: true },
      { vi: "Đó là việc của kế hoạch khôi phục sau thảm họa.", en: "That is the job of the disaster recovery plan.", after: 1.2 },
    ],
    draw(ctx, bi, t) {
      if (bi < 3) {
        for (let k = 0; k < 4; k++) rack(ctx, 110 + k * 118, 250, 96, 270, { on: false });
        line(ctx, 80, 522, 620, 522, { w: 5 });
        const g = bi ? 1 : anim(t, 0.6, 1.6);
        [[150, 1.1], [262, 1.5], [380, 1.25], [505, 1.6]].forEach(([x, s], k) => flame(ctx, x, 520, 92 * s * g, t, k));
        clock(ctx, 1000, 250, 110, 9, 0, bi ? 1 : anim(t, 0.3, 0.5));
        if (bi === 1) { [0, 1, 2].forEach((k) => { const x = 700 + ((t * 70 + k * 130) % 400), step = Math.sin(t * 8 + k) * 12; ctx.save(); ctx.fillStyle = C.act; ctx.beginPath(); ctx.arc(x, 432, 14, 0, 7); ctx.fill(); ctx.restore(); line(ctx, x, 448, x, 486, { w: 9, color: C.act }); line(ctx, x, 486, x - step, 518, { w: 7, color: C.act }); line(ctx, x, 486, x + step, 518, { w: 7, color: C.act }); }); arrow(ctx, 1130, 470, 1200, 470, { color: C.act, w: 6 }); }
        if (bi === 2) { text(ctx, "Ở đâu?", 1000, 440, { size: 46, weight: 700, color: C.red, align: "center", alpha: anim(t, 0.8, 0.5) }); text(ctx, "Trong bao lâu?", 1000, 505, { size: 46, weight: 700, color: C.red, align: "center", alpha: anim(t, 2, 0.5) }); }
      } else {
        text(ctx, "Kế hoạch khôi phục", 80, 260, { size: 72, weight: 700, alpha: anim(t, 0.1, 0.6) });
        text(ctx, "sau thảm họa", 80, 346, { size: 72, weight: 700, alpha: anim(t, 0.1, 0.6) });
        text(ctx, "Disaster Recovery Plan (DRP)", 80, 410, { size: 34, weight: "serif", color: C.soft, alpha: anim(t, 0.5, 0.6) });
        text(ctx, `Domain 4, chiếm ${T.d.w}% đề thi`, 80, 470, { size: 27, weight: 600, color: C.act, alpha: anim(t, 0.8, 0.6) });
        tick(ctx, 930, 220, 230, C.red, clamp((t - 0.6) / 0.8));
      }
    },
  },
  {
    label: "RTO",
    beats: [
      { vi: "Muốn chọn đúng, trước hết cần một con số: RTO.", say: "Muốn chọn đúng, trước hết cần một con số: R T O.", en: "To choose well, you first need one number: the RTO." },
      { vi: "RTO là thời gian ngừng tối đa mà doanh nghiệp chịu được.", say: "R T O là thời gian ngừng tối đa mà doanh nghiệp chịu được.", en: "The RTO is the longest downtime the business can accept.", anim: 5 },
      { vi: "Con số này do phân tích tác động kinh doanh, gọi là BIA, đưa ra. IT không tự đặt.", say: "Con số này do phân tích tác động kinh doanh, gọi là B I A, đưa ra. Bộ phận ai ti không tự đặt.", en: "It comes from the business impact analysis, the BIA. IT does not set it alone." },
    ],
    draw(ctx, bi, t) {
      heading(ctx, "Recovery Time Objective (RTO)");
      const p = bi === 0 ? 0 : bi === 1 ? anim(t, 0.6, 3) : 1, x0 = 160, x1 = 1000;
      arrow(ctx, 80, 380, 1200, 380, { w: 4 });
      text(ctx, "9:00", x0, 430, { size: 30, weight: 700, align: "center" }); text(ctx, "Sự cố", x0, 462, { size: 22, color: C.soft, align: "center" });
      box(ctx, x0, 320, (x1 - x0) * p, 52, { fill: C.redbg, stroke: C.red, r: 2, alpha: p ? 1 : 0 });
      flame(ctx, x0, 372, 70, bi ? 0 : t, 1);
      if (p > 0.5) text(ctx, "thời gian ngừng chấp nhận được", (x0 + x1) / 2, 355, { size: 25, weight: 600, color: C.red, align: "center", alpha: (p - 0.5) * 2 });
      if (p > 0.9) { line(ctx, x1, 250, x1, 400, { color: C.red, w: 6 }); text(ctx, "RTO", x1, 236, { size: 38, weight: 700, color: C.red, align: "center" }); text(ctx, "phải chạy lại trước mốc này", x1, 430, { size: 22, color: C.soft, align: "center" }); }
      if (bi === 2) { const a = anim(t, 0.2, 0.5); box(ctx, 160, 490, 250, 66, { alpha: a, stroke: C.act, lineWidth: 3 }); text(ctx, "BIA", 285, 535, { size: 34, weight: 700, color: C.act, align: "center", alpha: a }); arrow(ctx, 424, 523, 424 + 420 * anim(t, 0.6, 0.8), 523, { color: C.act, w: 5, alpha: a }); box(ctx, 870, 490, 260, 66, { alpha: a, stroke: C.red, lineWidth: 3 }); text(ctx, "RTO", 1000, 535, { size: 34, weight: 700, color: C.red, align: "center", alpha: a }); }
    },
  },
  {
    label: "Bốn loại địa điểm",
    beats: [
      { vi: "Có bốn loại địa điểm dự phòng hay gặp trong đề. Ta đi từ rẻ nhất.", en: "Four types of alternate site come up often in the exam. We start with the cheapest." },
      { vi: "Cold site chỉ có mặt bằng, điện và máy lạnh. Phải mua và lắp thiết bị, nên mất vài tuần.", say: "Côn sai chỉ có mặt bằng, điện và máy lạnh. Phải mua và lắp thiết bị, nên mất vài tuần.", en: "A cold site has only space, power and air conditioning. You still have to buy and install equipment, so it takes weeks." },
      { vi: "Warm site đã có một phần thiết bị, sẵn sàng sau vài ngày.", say: "Guom sai đã có một phần thiết bị, sẵn sàng sau vài ngày.", en: "A warm site already has some of the equipment and is ready in days." },
      { vi: "Hot site đủ thiết bị, chỉ chờ dữ liệu và người đến vận hành. Vài giờ là chạy được.", say: "Hót sai đủ thiết bị, chỉ chờ dữ liệu và người đến vận hành. Vài giờ là chạy được.", en: "A hot site is fully equipped and waits only for data and staff. It can run within hours." },
      { vi: "Mirrored site giống hệt nơi chính, dữ liệu đồng bộ liên tục. Chuyển sang gần như ngay, và cũng đắt nhất.", say: "Mia rờ sai giống hệt nơi chính, dữ liệu đồng bộ liên tục. Chuyển sang gần như ngay, và cũng đắt nhất.", en: "A mirrored site is identical to the primary, with data kept in sync. You switch over almost at once, and it costs the most." },
    ],
    draw(ctx, bi, t) {
      heading(ctx, "Càng nhanh thì càng đắt", bi ? 1 : anim(t, 0.2, 0.5));
      const shown = (i) => bi >= 4 - i, a = (i) => (bi > 4 - i ? 1 : bi === 4 - i ? anim(t, 0.1, 0.5) : 0);
      axis(ctx, bi ? 1 : anim(t, 0.3, 1.2), shown); SITES.forEach((_, i) => site(ctx, i, a(i)));
    },
  },
  {
    label: "Cách chọn",
    beats: [
      { vi: "Giờ đặt vạch RTO lên trục này. Giả sử hệ thống bán hàng chỉ được ngừng tối đa một ngày.", say: "Giờ đặt vạch R T O lên trục này. Giả sử hệ thống bán hàng chỉ được ngừng tối đa một ngày.", en: "Now place the RTO on this line. Suppose the sales system may be down for one day at most." },
      { vi: "Warm site và cold site nằm bên phải vạch, tức là quá trễ. Loại.", say: "Guom sai và côn sai nằm bên phải vạch, tức là quá trễ. Loại.", en: "Warm and cold sites fall to the right of it, which is too late. Rule them out." },
      { vi: "Còn lại hai nơi đều kịp. Hot site rẻ hơn, nên chọn hot site.", say: "Còn lại hai nơi đều kịp. Hót sai rẻ hơn, nên chọn hót sai.", en: "The two that remain are both in time. The hot site is cheaper, so choose the hot site." },
      { vi: "Quy tắc là: chọn nơi rẻ nhất mà vẫn kịp RTO.", say: "Quy tắc là: chọn nơi rẻ nhất mà vẫn kịp R T O.", en: "The rule is: choose the cheapest site that still meets the RTO.", after: 1.4 },
    ],
    draw(ctx, bi, t) {
      const x = 637 + (bi ? 0 : (1 - anim(t, 0.5, 1.2)) * 520);
      axis(ctx, 1, () => true);
      SITES.forEach((_, i) => site(ctx, i, 1, { dim: i > 1 ? (bi === 1 ? anim(t, 0.2, 0.6) : bi > 1 ? 1 : 0) : i === 0 && bi >= 2 ? (bi === 2 ? anim(t, 2, 0.6) : 1) : 0, pick: i === 1 && bi >= 2 ? (bi === 2 ? anim(t, 2, 0.7) : 1) : 0 }));
      rto(ctx, x, "RTO 1 ngày", bi ? 1 : anim(t, 0.3, 0.4));
      if (bi >= 1) [2, 3].forEach((i) => cross(ctx, X(i) + SW / 2 - 45, 240, 90, C.red, bi === 1 ? anim(t, 0.6 + (i - 2) * 0.4, 0.4) : 1));
      if (bi === 3) { const a = anim(t, 0.2, 0.5); box(ctx, 200, 468, 880, 112, { fill: C.mark, stroke: C.ink, lineWidth: 3, alpha: a }); text(ctx, "Rẻ nhất mà vẫn kịp RTO", W / 2, 542, { size: 50, weight: 700, align: "center", alpha: a }); }
    },
  },
  {
    label: "Thỏa thuận tương hỗ",
    beats: [
      { vi: "Đề cũng hay hỏi về reciprocal agreement: hai công ty hứa cho nhau dùng nhờ hệ thống khi có sự cố.", say: "Đề cũng hay hỏi về thỏa thuận tương hỗ: hai công ty hứa cho nhau dùng nhờ hệ thống khi có sự cố.", en: "The exam also asks about the reciprocal agreement: two companies promise to share their systems in a disaster." },
      { vi: "Cách này rẻ, nhưng khó tin cậy. Lúc cần, bên kia có thể không đủ chỗ, hoặc cấu hình đã khác.", en: "It is cheap, but hard to rely on. When you need it, the other side may lack capacity, or its setup may have changed." },
    ],
    draw(ctx, bi, t) {
      heading(ctx, "Reciprocal agreement");
      [["Công ty A", 130], ["Công ty B", 830]].forEach(([n, x], k) => {
        box(ctx, x, 190, 320, 250, {}); text(ctx, n, x + 160, 234, { size: 29, weight: 700, align: "center" });
        for (let i = 0; i < 4; i++) rack(ctx, x + 30 + i * 67, 262, 56, 150, { on: k || !i, empty: !k && bi === 1 });
      });
      const p = bi ? 1 : anim(t, 0.6, 1);
      arrow(ctx, 470, 290, 470 + 340 * p, 290, { color: C.act, w: 6 }); arrow(ctx, 810, 345, 810 - 340 * p, 345, { color: C.act, w: 6 });
      text(ctx, "cho nhau dùng nhờ", 640, 270, { size: 24, weight: 600, color: C.act, align: "center", alpha: bi ? 1 - anim(t, 1.2, 0.4) : p });
      if (bi) {
        cross(ctx, 600, 282, 78, C.red, anim(t, 1.6, 0.4));
        [["Không đủ chỗ", 2.6], ["Cấu hình đã khác", 4.4]].forEach(([s, d], i) => { const a = anim(t, d, 0.4), x = 250 + i * 420; box(ctx, x, 476, 370, 76, { fill: C.redbg, stroke: C.red, alpha: a }); text(ctx, s, x + 185, 524, { size: 30, weight: 700, color: C.red, align: "center", alpha: a }); });
      }
    },
  },
  {
    label: "Thứ tự khôi phục",
    beats: [
      { vi: "Đến nơi dự phòng rồi, bật cái gì trước? Theo mức quan trọng và sự phụ thuộc trong BIA.", say: "Đến nơi dự phòng rồi, bật cái gì trước? Theo mức quan trọng và sự phụ thuộc trong B I A.", en: "Once at the alternate site, what comes up first? Follow the criticality and dependencies in the BIA." },
      { vi: "Mạng phải có trước. Rồi tới dịch vụ đăng nhập. Sau cùng mới là ứng dụng, vì ứng dụng cần cả hai thứ kia.", en: "The network has to come first. Next is the login service. Applications come last, because they need the other two.", anim: 9 },
    ],
    draw(ctx, bi, t) {
      heading(ctx, "Khôi phục từ nền lên");
      [["1", "Hạ tầng mạng", 0.2], ["2", "Xác thực, đăng nhập", 2.1], ["3", "Ứng dụng, ứng dụng trọng yếu trước", 4.2]].forEach(([n, s, d], i) => {
        const y = 466 - i * 112, x = 160 + i * 60, w = 960 - i * 120, a = bi ? anim(t, d, 0.5) : 0;
        if (!bi) { ctx.save(); ctx.strokeStyle = C.soft; ctx.setLineDash([8, 8]); ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 96); ctx.restore(); text(ctx, "?", W / 2, y + 64, { size: 44, weight: 700, color: C.soft, align: "center", alpha: anim(t, 0.4 + i * 0.2, 0.4) }); }
        else { box(ctx, x, y - (1 - a) * 40, w, 96, { stroke: C.act, lineWidth: 3, alpha: a }); text(ctx, n, x + 44, y + 64 - (1 - a) * 40, { size: 44, weight: 700, color: C.red, align: "center", alpha: a }); text(ctx, s, x + 90, y + 60 - (1 - a) * 40, { size: 33, weight: 700, alpha: a }); }
      });
    },
  },
  {
    label: "Kiểm toán viên xem gì",
    beats: [
      { vi: "Khi kiểm toán, bạn hỏi ba câu. Một: loại địa điểm có kịp RTO trong BIA không?", say: "Khi kiểm toán, bạn hỏi ba câu. Một: loại địa điểm có kịp R T O trong B I A không?", en: "As the auditor, you ask three questions. One: does the type of site meet the RTO in the BIA?" },
      { vi: "Hai: phiên bản phần mềm ở nơi dự phòng có khớp nơi chính không?", en: "Two: do software versions at the alternate site match the primary site?" },
      { vi: "Ba: nhà cung cấp có nhận quá nhiều khách trong cùng khu vực không? Nếu cả vùng gặp nạn, ai cũng cần chỗ cùng lúc.", en: "Three: has the provider signed too many customers in one area? If the whole region is hit, everyone needs space at once." },
    ],
    draw(ctx, bi, t) { heading(ctx, "Ba câu hỏi khi kiểm toán"); cards(ctx, T.look, bi, t); },
  },
  question({
    q: T.qs[0], order: [1, 2, 0, 3],
    ask: [
      { vi: "Đến lượt bạn. Một hệ thống lưu trữ không quan trọng, được phép ngừng tới một tháng. Phương án nào tiết kiệm nhất?", en: "Your turn. A noncritical archive system may be down for up to one month. Which option is the most cost-effective?" },
      { vi: "Để ý chữ viết hoa trong đề: MOST cost-effective, tức là đáng tiền nhất. Bạn có tám giây.", say: "Để ý chữ viết hoa trong đề, tức là đáng tiền nhất. Bạn có tám giây.", en: "Notice the capitals in the question: MOST cost-effective, meaning the best value. You have eight seconds.", after: 0.2 },
    ],
    answer: { vi: "Đáp án là C, cold site. Vài tuần vẫn kịp hạn một tháng, và đây là nơi rẻ nhất.", say: "Đáp án là C, côn sai. Vài tuần vẫn kịp hạn một tháng, và đây là nơi rẻ nhất.", en: "The answer is C, the cold site. A few weeks still fits within a month, and it is the cheapest.", after: 0.8 },
    why: [{ vi: "Ba phương án kia cũng kịp, nhưng trả thêm tiền cho tốc độ không cần tới. Đừng mặc định hot site luôn là tốt nhất.", say: "Ba phương án kia cũng kịp, nhưng trả thêm tiền cho tốc độ không cần tới. Đừng mặc định hót sai luôn là tốt nhất.", en: "The other three would also be in time, but you would pay for speed you do not need. Never assume a hot site is always best.", after: 1 }],
  }),
];

export default lesson("4B5", scenes, {
  keep: ["RTO lấy từ BIA, và RTO quyết định loại địa điểm", "Chọn nơi rẻ nhất mà vẫn kịp RTO", "Khôi phục mạng, rồi đăng nhập, rồi ứng dụng"],
  beats: [
    { vi: "Nhớ ba điều. RTO lấy từ BIA, và RTO quyết định loại địa điểm.", say: "Nhớ ba điều. R T O lấy từ B I A, và R T O quyết định loại địa điểm.", en: "Remember three things. The RTO comes from the BIA, and it decides the type of site." },
    { vi: "Chọn nơi rẻ nhất mà vẫn kịp RTO.", say: "Chọn nơi rẻ nhất mà vẫn kịp R T O.", en: "Choose the cheapest site that still meets the RTO." },
    { vi: "Khôi phục mạng trước, rồi đăng nhập, rồi ứng dụng.", en: "Recover the network first, then login, then applications." },
    { vi: "Bạn làm tiếp các câu luyện của bài này trên Dấu Vết nhé. Hẹn gặp ở bài sau.", en: "Now try this lesson's practice questions on Dấu Vết. See you in the next lesson.", after: 2.5 },
  ],
});
