// Dấu Vết: điều hướng, bài học, luyện đề, thi thử, thẻ thuật ngữ, lộ trình. Không cần build.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const main = $('#main'), DOM = CISA.domains;
const TOPICS = DOM.flatMap(d => d.topics.map(t => Object.assign(t, { d }))), TOP = Object.fromEntries(TOPICS.map(t => [t.id, t]));
// Câu hỏi: "1A1.0" tới "1A1.2" là câu luyện, "1A1.x" là câu để dành cho thi thử. Lựa chọn số 0 luôn là đáp án đúng, thứ tự được xáo khi hiển thị.
const Q = {};
for (const t of TOPICS) {
  t.qs.forEach((q, i) => { Q[`${t.id}.${i}`] = { id: `${t.id}.${i}`, t, q: q[0], o: q[1], e: q[2] }; });
  Q[`${t.id}.x`] = { id: `${t.id}.x`, t, q: t.x[0], o: t.x[1], e: t.x[2], x: true };
}
for (const t of TOPICS) { const e = CISA_EN.t[t.id].e; [0, 1, 2, 'x'].forEach((k, i) => { Q[`${t.id}.${k}`].ee = e[i]; }); }
const QS = Object.values(Q), TERMS = TOPICS.flatMap(t => t.terms.map(([en, vi], i) => ({ en, vi, def: CISA_EN.t[t.id].d[i], t })));
// Ngôn ngữ: L(tiếng Việt, tiếng Anh) chọn theo S.lang tại lúc vẽ. redraw vẽ lại màn hình đang mở khi đổi ngôn ngữ.
const isEN = () => S.lang === 'en', L = (vi, en) => isEN() ? en : vi, nm = x => L(x.vi, x.t), pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const body = t => { const e = CISA_EN.t[t.id]; return isEN() ? { sum: e.s, pts: e.p, tb: e.tb, look: e.l, trap: e.x } : t; };
let redraw = () => {};
const NAME = { short: ['Đề 60 câu', '60-question test'], full: ['Đề 150 câu', '150-question test'] }, MIN = { short: 96, full: 240 }, QUOTA = [27, 27, 18, 39, 39];

/* ---------- lưu trữ ---------- */
const KEY = 'dauvet.v1';
const okRun = r => !!(r && NAME[r.type] && Array.isArray(r.ids) && r.ids.length && r.ids.every(i => Q[i]) && [r.perm, r.ans, r.flag].every(a => Array.isArray(a) && a.length === r.ids.length) && Number.isFinite(r.left) && Number.isInteger(r.cur) && r.cur >= 0 && r.cur < r.ids.length);
const okMock = m => !!(m && NAME[m.type] && [m.at, m.s, m.m, m.used].every(Number.isFinite) && Array.isArray(m.dom) && m.dom.length === 5 && m.dom.every(x => Array.isArray(x) && x.length === 2 && x.every(Number.isFinite)) && [m.ids, m.ans, m.perm].every(Array.isArray));
function clean(o) {
  const obj = k => (o && typeof o[k] === 'object' && o[k] && !Array.isArray(o[k]) ? o[k] : {});
  return { read: obj('read'), ans: obj('ans'), cards: obj('cards'), mocks: Array.isArray(o?.mocks) ? o.mocks.filter(okMock) : [], exam: /^\d{4}-\d\d-\d\d$/.test(o?.exam) ? o.exam : '', run: okRun(o?.run) ? o.run : null, theme: ['light', 'dark'].includes(o?.theme) ? o.theme : '', lang: o?.lang === 'en' ? 'en' : 'vi' };
}
// SY = { owner, rev, base }: lần đồng bộ gần nhất với tài khoản, luôn ghi cùng lúc với S để hai thứ không lệch nhau. ME: người đang đăng nhập (cloud.js đặt).
let S, SY = null, ME = null;
function load() { let o = {}; try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {} S = clean(o); SY = typeof o.sync?.owner === 'string' ? { owner: o.sync.owner, rev: +o.sync.rev || 0, base: String(o.sync.base || '') } : null; }
load();
let warned = false;
// save(true): chỉ lưu trong trình duyệt, không báo đồng bộ (dùng cho đồng hồ thi và cho cloud.js).
const save = local => { if (local !== true) window.cloudPush?.(); try { localStorage.setItem(KEY, JSON.stringify(SY ? { ...S, sync: SY } : S)); } catch { if (!warned) { warned = true; ask(L('Trình duyệt không cho lưu tiến độ. Kiểm tra chế độ ẩn danh hoặc dung lượng lưu trữ.', 'The browser will not save your progress. Check private browsing mode or storage space.'), L('Đã hiểu', 'Got it')); } } };
const record = (id, ok) => { const a = S.ans[id] || { n: 0, r: 0 }; a.n++; if (ok) a.r++; a.ok = ok; a.t = Date.now(); S.ans[id] = a; };

/* ---------- số liệu ---------- */
const right = t => [0, 1, 2].filter(i => S.ans[`${t.id}.${i}`]?.ok).length;
const weak = t => ['0', '1', '2', 'x'].some(i => S.ans[`${t.id}.${i}`]?.ok === false);
const stat = t => weak(t) ? 'weak' : right(t) === 3 ? 'full' : S.read[t.id] ? 'read' : '';
const TXT = { weak: ['Có câu cần ôn lại', 'Has questions to review'], full: ['Đúng cả 3 câu luyện', 'All 3 practice questions correct'], read: ['Đã học', 'Studied'] }, txt = k => L(...TXT[k]);
const PATH = { read: 'M8 12c3 2 5 5 6 8C17 13 23 6 30 3', full: 'M3 12c3 2 5 5 6 8C12 13 17 6 23 3M14 13c2 2 4 4 5 7C22 13 28 6 34 3', weak: 'M21 3C10 2 4 7 6 14s21 9 27 2S30 3 17 5' };
const tick = (s, draw) => s ? `<svg class="tick ${draw ? 'draw' : ''}" viewBox="0 0 38 24" role="img" aria-label="${txt(s)}"><path d="${PATH[s]}"/></svg>` : `<span class="small mute" role="img" aria-label="${L('Chưa có dấu', 'No mark yet')}">–</span>`;
const legend = () => `<div class="legend" aria-hidden="true">${['read', 'full', 'weak'].map(k => `<span>${tick(k)} ${txt(k)}</span>`).join('')}</div>`;
const sub = x => isEN() ? '' : `<small lang="en">${x.t}</small>`;
const days = () => S.exam ? Math.round((new Date(S.exam + 'T00:00') - new Date(new Date().toDateString())) / 864e5) : null;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const loc = () => L('vi-VN', 'en-GB'), vnDate = ts => new Date(ts).toLocaleDateString(loc());
const clock = s => `${Math.floor(s / 3600)}:${String(Math.floor(s % 3600 / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function ask(text, ok, cancel = false) {
  const d = $('#dlg'); if (d.open) d.close();
  $('#dlg-t').textContent = text; $('#dlg-ok').textContent = ok; $('#dlg-no').hidden = !cancel;
  return new Promise(res => {
    // Trả kết quả ngay khi bấm, không chờ sự kiện close (có trình duyệt bắn rất trễ). Phím Esc đi qua cancel.
    const end = v => { if (d.open) d.close(); res(v); };
    $('#dlg-ok').onclick = () => end(true); $('#dlg-no').onclick = () => end(false); d.oncancel = e => { e.preventDefault(); end(false); };
    d.showModal();
  });
}
const page = (title, html) => { document.title = `${title} – Dấu Vết`; main.innerHTML = `<div class="wrap page">${html}</div>`; };
const nf = () => page(L('Không tìm thấy', 'Not found'), L('<h1>Không tìm thấy trang này</h1><p>Đường dẫn có thể đã gõ sai.</p><a class="btn" href="#/">Về trang chủ</a>', '<h1>This page does not exist</h1><p>The address may be mistyped.</p><a class="btn" href="#/">Go to the home page</a>'));

/* ---------- trang chủ ---------- */
function home() {
  const n = TOPICS.find(t => !S.read[t.id]), last = S.mocks[0], dl = days();
  const rows = DOM.map((d, k) => {
    const r = d.topics.filter(t => S.read[t.id]).length, c = d.topics.reduce((a, t) => a + right(t), 0), N = d.topics.length;
    return `<tr><td class="ref">D${d.n}</td><td><a href="#/hoc/${d.n}">${nm(d)}</a>${sub(d)}</td><td class="num">${d.w}%</td><td class="num">${r}/${N}</td><td class="num opt-col">${c}/${N * 3}</td><td class="num opt-col">${last ? pct(...last.dom[k]) + '%' : '–'}</td><td class="tcell">${tick(d.topics.some(weak) ? 'weak' : c === N * 3 ? 'full' : r === N ? 'read' : '', true)}</td></tr>`;
  }).join('');
  const read = TOPICS.filter(t => S.read[t.id]).length, cor = TOPICS.reduce((a, t) => a + right(t), 0), wk = Math.ceil((60 - read) / Math.max(1, dl / 7 * .8));
  const pace = dl === null ? L('Chọn ngày thi để tính', 'Set an exam date') : dl <= 0 ? L('Đã tới ngày thi', 'Exam date reached') : read === 60 ? L('Đã học hết, tập trung thi thử', 'All studied, focus on mock exams') : L(`${wk} bài mỗi tuần`, `${pl(wk, 'lesson')} a week`);
  const done = S.run ? S.run.ans.filter(a => a != null).length : 0;
  const next = S.run ? [L('Bài thi thử đang làm dở', 'Mock exam in progress'), L(`Đã trả lời ${done}/${S.run.ids.length} câu`, `${done}/${S.run.ids.length} questions answered`), '#/thi/lam', L('Làm tiếp bài thi', 'Continue the exam')]
    : n ? [read ? L('Bài tiếp theo', 'Next lesson') : L('Bắt đầu từ đây', 'Start here'), `${n.id} ${nm(n)}`, `#/bai/${n.id}`, read ? L('Học tiếp', 'Continue studying') : L('Học bài đầu tiên', 'Open the first lesson')]
    : [L('Bạn đã học hết 60 bài', 'You have studied all 60 lessons'), L('Kiểm tra lại bằng đề thi thử', 'Check yourself with a mock exam'), '#/thi', L('Chọn đề thi thử', 'Choose a mock exam')];
  page(L('Ôn thi CISA bằng tiếng Việt', 'CISA exam prep'), `<h1>${L('Ôn thi CISA theo đúng đề cương, biết rõ mình còn hổng chỗ nào', 'Study for CISA by the official outline and see exactly where your gaps are')}</h1>
    <p class="lead">${L('60 bài học bằng tiếng Việt, 240 câu hỏi tiếng Anh có giải thích, thi thử tính giờ. Bảng dưới đây là hồ sơ làm việc của bạn.', '60 lessons, 240 questions with explanations, and timed mock exams. The sheet below is your working paper.')}</p>
    <section class="sheet" style="margin-top:26px" aria-labelledby="ls"><div class="sheet-h"><h2 id="ls">${L('Bảng tổng hợp tiến độ', 'Progress summary')}</h2>
      <dl class="facts"><div><dt><label for="exam" style="font-weight:400">${L('Ngày thi', 'Exam date')}</label></dt><dd><input type="date" id="exam" value="${S.exam}"></dd></div><div><dt>${L('Còn lại', 'Time left')}</dt><dd>${dl === null ? L('Chưa đặt', 'Not set') : dl > 0 ? L(dl + ' ngày', pl(dl, 'day')) : dl === 0 ? L('Hôm nay', 'Today') : L('Đã qua', 'Passed')}</dd></div><div><dt>${L('Nhịp học cần giữ', 'Pace needed')}</dt><dd>${pace}</dd></div></dl></div>
      <div class="scroll"><table class="lead-sheet"><thead><tr><th>${L('Mã', 'Ref')}</th><th>Domain</th><th class="num">${L('Tỷ trọng đề', 'Exam weight')}</th><th class="num">${L('Bài đã học', 'Studied')}</th><th class="num opt-col">${L('Câu luyện đúng', 'Practice correct')}</th><th class="num opt-col">${L('Thi thử gần nhất', 'Latest mock')}</th><th class="tcell">${L('Dấu', 'Mark')}</th></tr></thead><tbody>${rows}</tbody>
      <tfoot><tr><td></td><td>${L('Tổng cộng', 'Total')}</td><td class="num">100%</td><td class="num">${read}/60</td><td class="num opt-col">${cor}/180</td><td class="num opt-col">${last ? pct(last.s, last.m) + '%' : '–'}</td><td class="tcell"></td></tr></tfoot></table></div>${legend()}</section>
    <div class="next"><p>${next[0]}<b>${next[1]}</b></p><a class="btn" href="${next[2]}">${next[3]}</a></div>
    <section class="sect"><h2>${L('Cách học với trang này', 'How to study with this site')}</h2><ol class="read pts">${L(`
      <li><b>Học bài và làm ngay 3 câu luyện.</b> Đọc giải thích cả khi trả lời đúng, vì đề CISA kiểm tra cách chọn phương án tốt nhất trong nhiều phương án đều hợp lý.</li>
      <li><b>Ôn lại câu sai.</b> Phần Luyện đề gom sẵn các câu bạn từng trả lời sai.</li>
      <li><b>Thi thử khi đã học xong.</b> Đề 60 câu dùng toàn câu chưa xuất hiện trong bài học, nên kết quả lần đầu sát với sức của bạn nhất.</li>`, `
      <li><b>Read a lesson and answer its 3 questions straight away.</b> Read the explanation even when you are right, because CISA tests how you pick the best of several reasonable options.</li>
      <li><b>Go back over your mistakes.</b> The Practice section collects the questions you got wrong.</li>
      <li><b>Take a mock exam once you have finished.</b> The 60-question test uses only questions that do not appear in the lessons, so your first result is the closest to your real level.</li>`)}</ol></section>`);
  $('#exam').onchange = e => { S.exam = e.target.value; save(); home(); $('#exam').focus(); };
}

/* ---------- bài học ---------- */
function learn(dn) {
  const one = dn && DOM.find(d => d.n === +dn); if (dn && !one) return nf();
  const rows = d => Object.entries(d.parts).map(([k, name]) => `<tr><th colspan="3" scope="colgroup">${L(name, CISA_EN.parts[d.n][k])}</th></tr>` + d.topics.filter(t => t.id[1] === k).map(t => `<tr><td class="ref">${t.id}</td><td><a href="#/bai/${t.id}">${nm(t)}</a>${sub(t)}</td><td class="tcell">${tick(stat(t))}</td></tr>`).join('')).join('');
  const head = one ? `<p class="crumb"><a href="#/hoc">${L('Tất cả domain', 'All domains')}</a></p><h1>${nm(one)}</h1><p class="en">Domain ${one.n}${isEN() ? '' : `: <span lang="en">${one.t}</span>`}, ${one.w}% ${L('đề thi', 'of the exam')}</p><p class="lead">${L(one.about, CISA_EN.about[one.n])}</p><p><a class="btn ghost sm" href="#/luyen/${one.n}">${L('Luyện câu hỏi domain này', 'Practice this domain')}</a></p>`
    : L('<h1>Bài học</h1><p class="lead">60 bài, mã số trùng với mục trong đề cương ISACA để bạn tra chéo với sách.</p>', '<h1>Lessons</h1><p class="lead">60 lessons numbered like the ISACA outline, so you can cross-check with your book.</p>');
  page(one ? nm(one) : L('Bài học', 'Lessons'), head + (one ? [one] : DOM).map(d => `<section class="sheet" style="margin-top:26px"><div class="sheet-h"><h2>${one ? L('Các bài trong domain', 'Lessons in this domain') : `<a href="#/hoc/${d.n}" style="color:inherit">D${d.n}. ${nm(d)}</a>`}</h2><span class="mute">${d.topics.filter(t => S.read[t.id]).length}/${d.topics.length} ${L('bài đã học', 'studied')}</span></div><table class="lead-sheet"><tbody>${rows(d)}</tbody></table></section>`).join('') + legend());
}
const clip = id => { const s = (window.CISA_VIDEO || {})[id]; if (!s) return ''; const d = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  return `<figure class="clip"><video controls playsinline preload="none" width="1280" height="720" poster="videos/${id}.jpg" src="videos/${id}.mp4" aria-label="${L('Clip bài giảng', 'Lesson video')}"></video><figcaption>${L(`Clip bài giảng, ${d}. Phụ đề tiếng Việt và tiếng Anh.`, `Lesson video, ${d}. Narrated in Vietnamese with English subtitles.`)}</figcaption></figure>`; };
function lesson(id, sts = [{}, {}, {}]) {
  const t = TOP[id]; if (!t) return nf();
  redraw = () => lesson(id, sts);
  const i = TOPICS.indexOf(t), p = TOPICS[i - 1], n = TOPICS[i + 1], B = body(t);
  page(`${id} ${nm(t)}`, `<div class="lesson"><article>
    <p class="crumb"><a href="#/hoc/${t.d.n}">Domain ${t.d.n}: ${nm(t.d)}</a></p><h1>${nm(t)}</h1><p class="en" lang="en">${isEN() ? `Outline topic ${id}` : `${id}. ${t.t}`}</p>
    <p class="read sum">${md(B.sum)}</p>${clip(id)}
    <h2>${L('Kiến thức cần nắm', 'What you need to know')}</h2><ul class="read pts">${B.pts.map(x => `<li>${md(x)}</li>`).join('')}</ul>
    ${B.tb ? `<div class="scroll"><table><thead><tr>${B.tb.h.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${B.tb.r.map(r => `<tr>${r.map((c, j) => `<td>${j ? esc(c) : `<b>${esc(c)}</b>`}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
    <h2>${L('Kiểm toán viên xem gì', 'What the auditor looks at')}</h2><ul class="read pts">${B.look.map(x => `<li>${md(x)}</li>`).join('')}</ul>
    <h2>${L('Bẫy trong đề thi', 'Exam trap')}</h2><div class="read trap"><p>${md(B.trap)}</p></div>
    <h2>${L('Thuật ngữ', 'Key terms')}</h2><dl class="read terms">${TERMS.filter(x => x.t === t).map(x => `<dt lang="en">${esc(x.en)}</dt><dd>${esc(L(x.vi, x.def))}</dd>`).join('')}</dl>
    <h2>${L('Làm thử 3 câu', 'Try 3 questions')}</h2><div id="qs"></div>
    <div class="next"><button class="btn" id="mark" type="button"></button><div class="row">${p ? `<a class="btn ghost" href="#/bai/${p.id}">${L('Bài trước', 'Previous')}</a>` : ''}${n ? `<a class="btn ghost" href="#/bai/${n.id}">${L('Bài sau', 'Next')}: ${n.id}</a>` : `<a class="btn ghost" href="#/thi">${L('Sang phần thi thử', 'Go to mock exams')}</a>`}</div></div>
  </article><aside aria-label="${L('Các bài trong domain', 'Lessons in this domain')}"><ol></ol></aside></div>`);
  const upd = () => {
    $('#mark').textContent = S.read[id] ? L('Bỏ đánh dấu đã học', 'Unmark as studied') : L('Đánh dấu đã học', 'Mark as studied');
    $('.lesson aside ol').innerHTML = t.d.topics.map(x => `<li><a href="#/bai/${x.id}" ${x === t ? 'aria-current="page"' : ''}><span class="ref">${x.id}</span><span>${nm(x)}</span>${stat(x) ? tick(stat(x)) : ''}</a></li>`).join('');
  };
  $('#mark').onclick = () => { if (S.read[id]) delete S.read[id]; else S.read[id] = Date.now(); save(); upd(); };
  t.qs.forEach((_, k) => $('#qs').append(card(Q[`${id}.${k}`], `${L('Câu', 'Question')} ${k + 1}`, () => { if (sts.every(x => x.pick != null)) S.read[id] ||= Date.now(); save(); upd(); }, sts[k])));
  upd();
}

/* ---------- thẻ câu hỏi, chấm ngay ---------- */
const optBtns = (q, perm) => perm.map((o, k) => `<button class="opt" type="button" data-o="${o}"><i>${'ABCD'[k]}</i><span>${esc(q.o[o])}</span></button>`).join('');
const explain = q => `<p>${esc(L(q.e, q.ee))}</p>` + (location.hash === `#/bai/${q.t.id}` ? "" : `<p class="small">${L('Bài liên quan', 'Related lesson')}: <a href="#/bai/${q.t.id}">${q.t.id} ${nm(q.t)}</a></p>`);
function reveal(box, pick) {
  $$('.opt', box).forEach(b => {
    b.disabled = true; const o = +b.dataset.o;
    if (o === 0) { b.classList.add('good'); b.insertAdjacentHTML('beforeend', `<em lang="${S.lang}">${L('Đáp án đúng', 'Correct answer')}</em>`); }
    else if (o === pick) { b.classList.add('bad'); b.insertAdjacentHTML('beforeend', `<em lang="${S.lang}">${L('Bạn chọn', 'Your answer')}</em>`); }
  });
}
// st giữ thứ tự lựa chọn và câu trả lời, để đổi ngôn ngữ thì vẽ lại đúng như cũ mà không chấm lần nữa.
function card(q, label, onAns, st = {}) {
  st.perm ||= shuffle([0, 1, 2, 3]);
  const el = document.createElement('section'); el.className = 'q';
  el.innerHTML = `<div class="mute small">${label}</div><p class="stem" lang="en">${esc(q.q)}</p><div class="opts" lang="en">${optBtns(q, st.perm)}</div><div aria-live="polite"></div>`;
  const show = () => { reveal(el, st.pick); $('[aria-live]', el).innerHTML = `<div class="exp"><p><b>${st.pick === 0 ? L('Đúng.', 'Correct.') : L('Chưa đúng.', 'Not quite.')}</b></p>${explain(q)}</div>`; };
  $$('.opt', el).forEach(b => b.onclick = () => { st.pick = +b.dataset.o; record(q.id, st.pick === 0); show(); onAns(st.pick === 0); });
  if (st.pick != null) show();
  return el;
}

/* ---------- luyện đề ---------- */
let timer = null, onKey = null;
const pool = (d, kind) => QS.filter(q => (!d || q.t.d.n === +d) && (kind === 'wrong' ? S.ans[q.id]?.ok === false : !q.x && (kind === 'all' || !S.ans[q.id])));
function practice(dn = '', kind = 'new', num = '10') {
  redraw = () => practice($('#pd').value, $('#pk').value, $('#pn').value);
  const kinds = [['new', L('Chưa làm', 'Not answered yet')], ['wrong', L('Lần gần nhất trả lời sai', 'Wrong last time')], ['all', L('Tất cả câu luyện', 'All practice questions')]];
  page(L('Luyện đề', 'Practice'), `<h1>${L('Luyện đề', 'Practice')}</h1><p class="lead">${L('Chọn phạm vi, làm từng câu và xem giải thích ngay. Phím 1 đến 4 để chọn, Enter để sang câu sau.', 'Choose a range, answer one question at a time and see the explanation at once. Keys 1 to 4 choose an option, Enter moves on.')}</p>
    <form class="sheet form"><div><label for="pd">Domain</label><select id="pd"><option value="">${L('Tất cả domain', 'All domains')}</option>${DOM.map(d => `<option value="${d.n}" ${+dn === d.n ? 'selected' : ''}>D${d.n}. ${nm(d)}</option>`).join('')}</select></div>
    <div><label for="pk">${L('Loại câu', 'Questions')}</label><select id="pk">${kinds.map(([v, x]) => `<option value="${v}" ${v === kind ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
    <div><label for="pn">${L('Số câu', 'How many')}</label><select id="pn">${['10', '20', '40', '999'].map(v => `<option value="${v}" ${v === num ? 'selected' : ''}>${v === '999' ? L('Hết', 'All') : v}</option>`).join('')}</select></div>
    <p class="mute" id="pc" aria-live="polite" style="margin:0"></p><div><button class="btn" type="submit">${L('Bắt đầu luyện', 'Start practice')}</button></div></form>`);
  const upd = () => {
    const c = pool($('#pd').value, $('#pk').value).length; $('.form .btn').disabled = !c;
    $('#pc').textContent = c ? L(`Có ${c} câu phù hợp.`, `${pl(c, 'question')} available.`) : $('#pk').value === 'wrong' ? L('Không có câu sai nào trong phạm vi này.', 'No wrong answers in this range.') : L('Bạn đã làm hết câu trong phạm vi này. Chọn “Tất cả câu luyện” để làm lại.', 'You have answered everything in this range. Choose “All practice questions” to go again.');
  };
  $('#pd').onchange = $('#pk').onchange = upd; upd();
  $('.form').onsubmit = e => { e.preventDefault(); drill(shuffle(pool($('#pd').value, $('#pk').value)).slice(0, +$('#pn').value)); };
}
function drill(list) {
  let i = 0, ok = 0; const miss = [], sts = list.map(() => ({}));
  const end = () => {
    onKey = null; if (!i) return practice();
    redraw = end;
    page(L('Kết quả luyện', 'Practice result'), `<h1>${L(`Đúng ${ok}/${i} câu`, `${ok}/${i} correct`)}</h1><p class="lead">${miss.length ? L('Đọc lại các bài dưới đây rồi làm lại câu sai.', 'Reread the lessons below, then retry the questions you missed.') : L('Không sai câu nào. Thử tăng số câu hoặc chuyển domain khác.', 'No mistakes. Try more questions or another domain.')}</p>${miss.length ? `<ul>${[...new Set(miss.map(q => q.t))].map(t => `<li><a href="#/bai/${t.id}">${t.id} ${nm(t)}</a></li>`).join('')}</ul>` : ''}<div class="row" style="margin-top:22px">${miss.length ? `<button class="btn" id="again" type="button">${L('Làm lại câu sai', 'Retry missed questions')}</button>` : ''}<button class="btn ghost" id="new" type="button">${L('Chọn bộ câu khác', 'Choose another set')}</button></div>`);
    if (miss.length) $('#again').onclick = () => drill(shuffle(miss));
    $('#new').onclick = () => practice(); scrollTo(0, 0);
  };
  const show = () => {
    if (i === list.length) return end();
    redraw = show;
    const q = list[i], st = sts[i], done = () => st.pick != null;
    page(L('Luyện đề', 'Practice'), `<div class="row" style="justify-content:space-between"><b>${L('Câu', 'Question')} ${i + 1}/${list.length}</b><button class="btn ghost sm" id="stop" type="button">${L('Kết thúc', 'Finish')}</button></div><div class="bar"><i style="width:${i / list.length * 100}%"></i></div><div id="one"></div><button class="btn" id="go" type="button" ${done() ? '' : 'hidden'}>${i + 1 < list.length ? L('Câu sau', 'Next question') : L('Xem kết quả', 'See result')}</button>`);
    $('#one').append(card(q, `D${q.t.d.n}. ${nm(q.t.d)}`, r => { if (r) ok++; else miss.push(q); save(); $('#go').hidden = false; $('#go').focus({ preventScroll: true }); }, st));
    $('#go').onclick = () => { i++; show(); }; $('#stop').onclick = () => { if (done()) i++; end(); };
    onKey = e => { if (!done() && /^[1-4]$/.test(e.key)) $$('.opt', main)[e.key - 1].click(); };
    scrollTo(0, 0);
  };
  show();
}

/* ---------- thi thử ---------- */
function mocks() {
  page(L('Thi thử', 'Mock exam'), `<h1>${L('Thi thử', 'Mock exam')}</h1><p class="lead">${L('Mỗi câu 1,6 phút, đúng nhịp của đề thật: 150 câu trong 4 giờ. Đáp án chỉ hiện sau khi nộp bài.', '1.6 minutes per question, the pace of the real exam: 150 questions in 4 hours. Answers appear only after you submit.')}</p>
    ${S.run ? `<div class="next sheet" style="padding:16px 18px"><p>${L(`${L(...NAME[S.run.type])} đang làm dở`, `${L(...NAME[S.run.type])} in progress`)}<b>${L('Còn', 'Time left')} ${clock(S.run.left)}</b></p><div class="row"><a class="btn" href="#/thi/lam">${L('Làm tiếp', 'Continue')}</a><button class="btn ghost" id="drop" type="button">${L('Bỏ bài này', 'Discard it')}</button></div></div>` : ''}
    <div class="two"><section class="sheet"><h2>${L(...NAME.short)}</h2>${L('<p>96 phút. Toàn bộ là câu để dành, không có trong bài học và phần luyện. Mỗi mục đề cương một câu, nên số câu từng domain gần đúng tỷ trọng thật.</p><p class="mute">Nên làm khi đã học hết. Làm lần hai thì bạn đã gặp các câu này.</p>', '<p>96 minutes. Every question is reserved and does not appear in the lessons or practice. There is one per outline topic, so the split by domain is close to the real weights.</p><p class="mute">Best taken once you have studied everything. The second time, you will have seen these questions.</p>')}<button class="btn" data-m="short" type="button">${L('Bắt đầu đề 60 câu', 'Start the 60-question test')}</button></section>
    <section class="sheet"><h2>${L(...NAME.full)}</h2>${L('<p>240 phút, đúng số câu và tỷ trọng 18/18/12/26/26 của đề thật. Gồm 60 câu để dành và 90 câu chọn ngẫu nhiên từ phần luyện.</p><p class="mute">Dùng để tập sức bền. Điểm có thể cao hơn thực lực vì có câu đã luyện.</p>', '<p>240 minutes, with the length and 18/18/12/26/26 weights of the real exam. It has the 60 reserved questions and 90 drawn at random from practice.</p><p class="mute">Use it to build stamina. Your score may run high because you have practiced some of the questions.</p>')}<button class="btn" data-m="full" type="button">${L('Bắt đầu đề 150 câu', 'Start the 150-question test')}</button></section></div>
    <section class="sect"><h2>${L('Các lần đã thi', 'Past attempts')}</h2>${S.mocks.length ? `<div class="scroll sheet"><table><thead><tr><th>${L('Ngày', 'Date')}</th><th>${L('Đề', 'Test')}</th><th class="num">${L('Kết quả', 'Result')}</th>${DOM.map(d => `<th class="num opt-col">D${d.n}</th>`).join('')}<th></th></tr></thead><tbody>${S.mocks.map((m, i) => `<tr><td>${vnDate(m.at)}</td><td>${L(...NAME[m.type])}</td><td class="num"><b>${pct(m.s, m.m)}%</b></td>${m.dom.map(x => `<td class="num opt-col">${pct(...x)}%</td>`).join('')}<td><a href="#/thi/ket-qua/${i}">${L('Xem lại', 'Review')}</a></td></tr>`).join('')}</tbody></table></div>` : `<p class="mute">${L('Chưa có lần nào. Kết quả từng domain sẽ hiện ở đây để bạn so giữa các lần.', 'None yet. Results by domain will appear here so you can compare attempts.')}</p>`}</section>`);
  $$('[data-m]').forEach(b => b.onclick = async () => { if (S.run && !await ask(L('Bắt đầu đề mới sẽ bỏ bài đang làm dở.', 'Starting a new test discards the one in progress.'), L('Bắt đầu đề mới', 'Start a new test'), true)) return; start(b.dataset.m); });
  if (S.run) $('#drop').onclick = async () => { if (await ask(L('Bỏ bài đang làm dở? Các câu đã trả lời sẽ không được chấm.', 'Discard the test in progress? The answers you gave will not be scored.'), L('Bỏ bài', 'Discard'), true)) { S.run = null; save(); mocks(); } };
}
function start(type) {
  let ids = TOPICS.map(t => `${t.id}.x`);
  if (type === 'full') DOM.forEach((d, i) => ids.push(...shuffle(QS.filter(q => !q.x && q.t.d === d)).slice(0, QUOTA[i] - d.topics.length).map(q => q.id)));
  ids = shuffle(ids);
  S.run = { type, ids, perm: ids.map(() => shuffle([0, 1, 2, 3])), ans: ids.map(() => null), flag: ids.map(() => 0), cur: 0, left: MIN[type] * 60 };
  save(); location.hash = '#/thi/lam';
}
function exam() {
  const R = S.run; if (!R) { location.replace('#/thi'); return; }
  clearInterval(timer); // đổi ngôn ngữ giữa bài sẽ vẽ lại, không để hai đồng hồ cùng chạy
  page(L(...NAME[R.type]), `<h1 class="skip">${L(...NAME[R.type])}</h1><div class="exam-top"><span class="clock" id="ck" role="timer"></span><span id="cnt"></span><button class="btn sm" id="sub" type="button">${L('Nộp bài', 'Submit')}</button></div><div id="one"></div>
    <div class="row" style="margin-bottom:26px"><button class="btn ghost" id="prev" type="button">${L('Câu trước', 'Previous')}</button><button class="btn" id="nxt" type="button">${L('Câu sau', 'Next question')}</button><button class="btn ghost" id="fl" type="button"></button></div>
    <h2>${L('Danh sách câu', 'All questions')}</h2><p class="mute small">${L('Ô đậm là đã trả lời, gạch đỏ là đã đánh dấu xem lại. Đóng trang thì đồng hồ dừng, mở lại làm tiếp được.', 'Dark boxes are answered, a red line means flagged for review. Closing the page stops the clock, and you can continue later.')}</p><div class="map">${R.ids.map((_, k) => `<button type="button">${k + 1}</button>`).join('')}</div>`);
  const side = () => {
    $('#fl').textContent = R.flag[R.cur] ? L('Bỏ đánh dấu', 'Remove flag') : L('Đánh dấu xem lại', 'Flag for review');
    $('#cnt').textContent = `${L('Đã trả lời', 'Answered')} ${R.ans.filter(a => a != null).length}/${R.ids.length}`;
    $$('.map button').forEach((b, k) => {
      const did = R.ans[k] != null; b.className = `${did ? 'did' : ''} ${R.flag[k] ? 'flag' : ''}`;
      if (k === R.cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      b.setAttribute('aria-label', `${L('Câu', 'Question')} ${k + 1}${did ? L(', đã trả lời', ', answered') : ''}${R.flag[k] ? L(', đánh dấu xem lại', ', flagged for review') : ''}`);
    });
  };
  const draw = () => {
    const i = R.cur, q = Q[R.ids[i]];
    $('#one').innerHTML = `<section class="q"><div class="mute small">${L('Câu', 'Question')} ${i + 1}/${R.ids.length}</div><p class="stem" lang="en">${esc(q.q)}</p><div class="opts" lang="en">${optBtns(q, R.perm[i])}</div></section>`;
    const sel = () => $$('#one .opt').forEach(b => { const on = R.ans[i] === +b.dataset.o; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    $$('#one .opt').forEach(b => b.onclick = () => { R.ans[i] = +b.dataset.o; save(); sel(); side(); });
    $('#prev').disabled = !i; $('#nxt').disabled = i === R.ids.length - 1; sel(); side();
  };
  const go = k => { if (k < 0 || k >= R.ids.length) return; R.cur = k; save(); draw(); scrollTo(0, 0); };
  $$('.map button').forEach((b, k) => b.onclick = () => go(k));
  $('#prev').onclick = () => go(R.cur - 1); $('#nxt').onclick = () => go(R.cur + 1);
  $('#fl').onclick = () => { R.flag[R.cur] = R.flag[R.cur] ? 0 : 1; save(); side(); };
  $('#sub').onclick = async () => { const b = R.ans.filter(a => a == null).length; if (await ask(b ? L(`Còn ${b} câu chưa trả lời. Câu bỏ trống tính là sai. Nộp bài?`, `${pl(b, 'question')} unanswered. Blank answers count as wrong. Submit?`) : L('Nộp bài và xem kết quả?', 'Submit and see your result?'), L('Nộp bài', 'Submit'), true) && S.run === R) finish(R); };
  onKey = e => { if (/^[1-4]$/.test(e.key)) $$('#one .opt')[e.key - 1].click(); else if (e.key === 'ArrowRight') go(R.cur + 1); else if (e.key === 'ArrowLeft') go(R.cur - 1); };
  // Trừ theo thời gian thực để tab bị trình duyệt làm chậm vẫn đúng giờ; máy ngủ lâu thì chỉ trừ tối đa 2 phút.
  let t0 = performance.now(), n = 0;
  const tk = () => {
    const t = performance.now(); R.left = Math.max(0, R.left - Math.min(120, (t - t0) / 1000)); t0 = t;
    $('#ck').textContent = clock(R.left); $('#ck').classList.toggle('low', R.left < 600);
    if (++n % 5 === 0) save(true);
    if (R.left <= 0) finish(R);
  };
  timer = setInterval(tk, 1000); draw(); tk();
}
function finish(R) {
  clearInterval(timer); timer = null;
  const dom = DOM.map(() => [0, 0]); let s = 0;
  R.ids.forEach((id, i) => { const ok = R.ans[i] === 0, k = Q[id].t.d.n - 1; dom[k][1]++; if (ok) { dom[k][0]++; s++; } record(id, ok); });
  S.mocks.unshift({ at: Date.now(), type: R.type, s, m: R.ids.length, dom, used: Math.round(MIN[R.type] * 60 - R.left), ids: R.ids, ans: R.ans, perm: R.perm });
  S.mocks.length = Math.min(S.mocks.length, 12); S.run = null; save(); location.replace('#/thi/ket-qua/0');
}
function result(i, filter = 'w') {
  const m = S.mocks[+i]; if (!m) return nf();
  redraw = () => result(i, $('#f').value);
  const p = pct(m.s, m.m), low = DOM.map((d, k) => [d.n, m.dom[k][0] / (m.dom[k][1] || 1)]).sort((a, b) => a[1] - b[1])[0][0], name = L(...NAME[m.type]);
  page(L('Kết quả thi thử', 'Mock exam result'), `<p class="crumb"><a href="#/thi">${L('Thi thử', 'Mock exam')}</a></p><h1>${L(`Kết quả ${name.toLowerCase()}, ngày ${vnDate(m.at)}`, `${name} result, ${vnDate(m.at)}`)}</h1><p class="score">${p}%</p><p class="lead">${L(`Đúng ${m.s}/${m.m} câu, dùng ${clock(m.used)}.`, `${m.s}/${m.m} correct, time used ${clock(m.used)}.`)} ${p >= 75 ? L('Đạt mốc 75% mà trang này khuyên nên có trước khi thi thật.', 'You reached the 75% this site suggests before taking the real exam.') : L(`Chưa tới mốc 75% mà trang này khuyên nên có trước khi thi thật. Nên ôn trước domain ${low}.`, `Below the 75% this site suggests before taking the real exam. Review domain ${low} first.`)}</p>
    <p class="mute small" style="max-width:80ch">${L('ISACA chấm theo thang quy đổi 200–800, đạt từ 450. Trang không biết cách quy đổi từ số câu đúng, nên chỉ báo phần trăm và không đoán điểm.', 'ISACA uses a scaled score of 200–800, with 450 to pass. This site does not know how correct answers convert to that scale, so it shows a percentage and does not guess a score.')}</p>
    <div class="sheet scroll"><table><thead><tr><th>Domain</th><th class="num">${L('Đúng', 'Correct')}</th><th class="num">${L('Tỷ lệ', 'Percent')}</th></tr></thead><tbody>${DOM.map((d, k) => `<tr><td><a href="#/hoc/${d.n}">D${d.n}. ${nm(d)}</a></td><td class="num">${m.dom[k][0]}/${m.dom[k][1]}</td><td class="num"><b>${pct(...m.dom[k])}%</b></td></tr>`).join('')}</tbody></table></div>
    <section class="sect"><div class="row" style="justify-content:space-between;margin-bottom:14px"><h2 style="margin:0">${L('Xem lại từng câu', 'Review each question')}</h2><label>${L('Hiện', 'Show')} <select id="f"><option value="w">${L('Câu sai', 'Wrong answers')}</option><option value="a" ${filter === 'a' ? 'selected' : ''}>${L('Tất cả', 'All')}</option></select></label></div><div id="rv"></div></section>`);
  const draw = () => {
    const all = $('#f').value === 'a', list = m.ids.map((id, k) => [Q[id], k]).filter(([q, k]) => q && (all || m.ans[k] !== 0));
    $('#rv').innerHTML = list.length ? list.map(([q, k]) => `<section class="q" data-k="${k}"><div class="mute small">${L('Câu', 'Question')} ${k + 1}, D${q.t.d.n}${m.ans[k] == null ? L(', bỏ trống', ', left blank') : ''}</div><p class="stem" lang="en">${esc(q.q)}</p><div class="opts" lang="en">${optBtns(q, m.perm[k])}</div><div class="exp">${explain(q)}</div></section>`).join('') : `<p>${L('Không có câu sai.', 'No wrong answers.')}</p>`;
    $$('#rv .q').forEach(el => reveal(el, m.ans[+el.dataset.k]));
  };
  $('#f').onchange = draw; draw();
}

/* ---------- thuật ngữ ---------- */
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
function glossary(find = '', dn = '') {
  redraw = () => glossary($('#s').value, $('#gd').value);
  page(L('Thuật ngữ', 'Glossary'), `<h1>${L('Thuật ngữ', 'Glossary')}</h1><p class="lead">${L(`${TERMS.length} thuật ngữ tiếng Anh hay gặp trong đề, kèm nghĩa tiếng Việt.`, `${TERMS.length} terms that often appear in the exam, with short definitions.`)}</p><div class="row" style="align-items:end;margin-bottom:22px"><div style="flex:1 1 260px"><label for="s">${L('Tìm thuật ngữ', 'Find a term')}</label><br><input id="s" type="search" style="width:100%" value="${esc(find)}" placeholder="${L('Ví dụ: RTO, chữ ký số', 'For example: RTO, digital signature')}"></div><div><label for="gd">Domain</label><br><select id="gd"><option value="">${L('Tất cả', 'All')}</option>${DOM.map(d => `<option value="${d.n}" ${+dn === d.n ? 'selected' : ''}>D${d.n}</option>`).join('')}</select></div><button class="btn" id="fc" type="button">${L('Học bằng thẻ', 'Study with flashcards')}</button></div><p class="mute small" id="gc" aria-live="polite"></p><div class="sheet"><table class="gl"><tbody></tbody></table></div>`);
  // Tìm trong cả hai ngôn ngữ, đang xem tiếng nào cũng được.
  const list = () => { const k = fold($('#s').value.trim()), d = $('#gd').value; return TERMS.filter(x => (!d || x.t.d.n === +d) && fold(`${x.en} ${x.vi} ${x.def}`).includes(k)); };
  const draw = () => {
    const l = list().sort((a, b) => a.en.localeCompare(b.en)); $('#fc').disabled = !l.length; $('.sheet', main).hidden = !l.length;
    $('#gc').textContent = l.length ? L(`${l.length} thuật ngữ`, pl(l.length, 'term')) : L('Không tìm thấy. Thử từ khác hoặc chọn “Tất cả” domain.', 'Nothing found. Try another word or choose “All” domains.');
    $('.gl tbody').innerHTML = l.map(x => `<tr><td lang="en">${esc(x.en)}</td><td>${esc(L(x.vi, x.def))} <a class="small" href="#/bai/${x.t.id}" aria-label="${L('Bài', 'Lesson')} ${x.t.id}">${x.t.id}</a></td></tr>`).join('');
  };
  $('#s').oninput = $('#gd').onchange = draw; draw();
  $('#fc').onclick = () => flash(shuffle(list()).sort((a, b) => (S.cards[a.en] || 0) - (S.cards[b.en] || 0)).slice(0, 15));
}
function flash(deck) {
  const total = deck.length, T = () => L('Thẻ thuật ngữ', 'Flashcards'); let know = 0, open = false;
  const show = () => {
    redraw = show;
    if (!deck.length) return page(T(), `<h1>${L(`Xong ${total} thẻ`, `${pl(total, 'card')} done`)}</h1><p class="lead">${L('Lượt sau sẽ ưu tiên những thẻ bạn ít nhớ nhất.', 'Next time, the cards you remember least come first.')}</p><button class="btn" id="back" type="button">${L('Về danh sách', 'Back to the list')}</button>`), void ($('#back').onclick = () => glossary());
    const c = deck[0], next = () => { open = false; save(); show(); };
    page(T(), `<div class="row" style="justify-content:space-between"><b>${L('Đã nhớ', 'Remembered')} ${know}/${total}</b><button class="btn ghost sm" id="stop" type="button">${L('Kết thúc', 'Finish')}</button></div><div class="bar"><i style="width:${know / total * 100}%"></i></div><button class="card" type="button" aria-live="polite"><b lang="en">${esc(c.en)}</b><span>${open ? esc(L(c.vi, c.def)) : L('Bấm để xem nghĩa', 'Press to see the meaning')}</span></button><div class="row" id="r" ${open ? '' : 'hidden'} style="margin-top:16px"><button class="btn ghost" id="no" type="button">${L('Chưa nhớ', 'Not yet')}</button><button class="btn" id="yes" type="button">${L('Đã nhớ', 'Remembered')}</button></div>`);
    $('.card').onclick = () => { open = true; $('.card span').textContent = L(c.vi, c.def); $('#r').hidden = false; }; $('.card').focus({ preventScroll: true });
    $('#yes').onclick = () => { S.cards[c.en] = Math.min(5, (S.cards[c.en] || 0) + 1); know++; deck.shift(); next(); };
    $('#no').onclick = () => { S.cards[c.en] = 0; deck.push(deck.shift()); next(); };
    $('#stop').onclick = () => glossary();
  };
  show(); scrollTo(0, 0);
}

/* ---------- lộ trình, sao lưu ---------- */
function plan(sec) {
  redraw = () => plan();
  const dl = days(), todo = TOPICS.filter(t => !S.read[t.id]);
  const W = dl > 0 ? Math.max(1, Math.min(26, Math.floor(dl / 7))) : 12, rev = !todo.length ? W : W < 3 ? 0 : Math.max(1, Math.round(W * .2)), st = W - rev;
  const from = i => new Date(Date.now() + i * 7 * 864e5).toLocaleDateString(loc(), { day: '2-digit', month: isEN() ? 'short' : '2-digit' });
  const go = (h, vi, en) => `<a href="#/${h}">${L(vi, en)}</a>`;
  const weeks = Array.from({ length: W }, (_, i) => {
    const r = i - st, b = r < 0 ? todo.slice(Math.round(i * todo.length / st), Math.round((i + 1) * todo.length / st)).map(t => `<a href="#/bai/${t.id}">${t.id} ${nm(t)}</a>`).join('') || go('luyen', 'Ôn lại câu sai', 'Review wrong answers')
      : r === rev - 1 && rev > 1 ? go('thi', 'Làm đề 150 câu', 'Take the 150-question test') + go('thuat-ngu', 'Rà lại thuật ngữ', 'Go over the glossary')
      : r === 0 ? go('thi', 'Làm đề 60 câu', 'Take the 60-question test') + go('luyen', 'Ôn các câu sai', 'Review wrong answers') : go('luyen', 'Luyện domain yếu nhất', 'Practice your weakest domain') + go('thuat-ngu', 'Học thẻ thuật ngữ', 'Study flashcards');
    return `<li><b>${L(`Tuần ${i + 1}, từ ${from(i)}`, `Week ${i + 1}, from ${from(i)}`)}</b>${b}</li>`;
  }).join('');
  page(L('Lộ trình', 'Study plan'), `<h1>${L('Lộ trình', 'Study plan')}</h1><p class="lead">${dl > 0 ? L(`Còn ${dl} ngày tới ngày thi.`, `${pl(dl, 'day')} until the exam.`) : L('Chưa có ngày thi phía trước, nên lộ trình tạm tính 12 tuần.', 'No upcoming exam date, so the plan assumes 12 weeks.')} ${todo.length ? L(`${todo.length} bài chưa học được chia đều cho các tuần, và tự chia lại mỗi khi bạn học xong một bài.`, `Your ${pl(todo.length, 'remaining lesson')} ${todo.length === 1 ? 'is' : 'are'} spread across the weeks, and the plan adjusts each time you finish one.`) : L('Bạn đã học hết bài, thời gian còn lại dành cho ôn và thi thử.', 'You have studied every lesson, so the remaining time is for review and mock exams.')}</p>
    <p><label for="exam">${L('Ngày thi', 'Exam date')}</label> <input type="date" id="exam" value="${S.exam}"></p>${st && todo.length / st > 12 ? `<p class="trap">${L('Nhịp này hơn 12 bài mỗi tuần, khá gấp. Nếu dời được ngày thi thì nên dời.', 'This is more than 12 lessons a week, which is tight. Move the exam date if you can.')}</p>` : ''}
    <div class="sheet"><ol class="weeks">${weeks}</ol></div>
    <section class="sect" id="bk" tabindex="-1"><h2>${L('Sao lưu tiến độ', 'Back up your progress')}</h2><p style="max-width:68ch">${ME ? L('Tiến độ tự lưu vào tài khoản của bạn. File sao lưu là bản giữ thêm, không bắt buộc.', 'Your progress saves to your account automatically. A backup file is an extra copy and is optional.') : L('Tiến độ nằm trong trình duyệt này. Xóa dữ liệu duyệt web là mất. <a href="#/tai-khoan">Đăng nhập</a> để tự lưu và học tiếp trên máy khác, hoặc tải file sao lưu về giữ.', 'Progress is kept in this browser. Clearing browsing data erases it. <a href="#/tai-khoan">Log in</a> to save it automatically and continue on another device, or download a backup file.')}</p><div class="row"><button class="btn" id="ex" type="button">${L('Tải file sao lưu', 'Download backup')}</button><button class="btn ghost" id="im" type="button">${L('Mở file sao lưu', 'Open a backup')}</button><button class="btn ghost" id="rs" type="button">${L('Xóa tiến độ', 'Erase progress')}</button><input type="file" id="fi" accept="application/json,.json" hidden></div></section>`);
  $('#exam').onchange = e => { S.exam = e.target.value; save(); plan(); $('#exam').focus(); };
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'dauvet', ...S })], { type: 'application/json' })); a.download = `dau-vet-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('#im').onclick = () => $('#fi').click();
  $('#fi').onchange = async e => {
    let o; try { o = JSON.parse(await e.target.files[0].text()); } catch {} e.target.value = '';
    if (o?.app !== 'dauvet') return ask(L('File này không phải bản sao lưu của Dấu Vết. Chọn file có tên bắt đầu bằng “dau-vet”.', 'This file is not a Dấu Vết backup. Choose a file whose name starts with “dau-vet”.'), L('Đã hiểu', 'Got it'));
    if (await ask(ME ? L('Mở file sẽ thay toàn bộ tiến độ hiện có, cả trong tài khoản.', 'Opening the file replaces all current progress, including in your account.') : L('Mở file sẽ thay toàn bộ tiến độ hiện có trong trình duyệt này.', 'Opening the file replaces all progress in this browser.'), L('Thay tiến độ', 'Replace progress'), true)) { S = { ...clean(o), lang: S.lang }; save(); theme(); plan(); }
  };
  $('#rs').onclick = async () => { if (await ask(ME ? L('Xóa toàn bộ tiến độ, kết quả thi thử và thẻ đã học, cả trong tài khoản? Không khôi phục được nếu chưa tải file sao lưu.', 'Erase all progress, mock exam results and flashcards, including in your account? This cannot be undone unless you have downloaded a backup.') : L('Xóa toàn bộ tiến độ, kết quả thi thử và thẻ đã học? Không khôi phục được nếu chưa tải file sao lưu.', 'Erase all progress, mock exam results and flashcards? This cannot be undone unless you have downloaded a backup.'), L('Xóa tiến độ', 'Erase progress'), true)) { S = clean({ theme: S.theme, lang: S.lang }); save(); plan(); } };
  if (sec) { $('#bk').scrollIntoView(); $('#bk').focus({ preventScroll: true }); return true; }
}

/* ---------- về kỳ thi ---------- */
function about() {
  const rows = L([['Số câu', '150 câu trắc nghiệm, chọn một đáp án'], ['Thời gian', '4 giờ (240 phút)'], ['Điểm', 'Thang 200–800, đạt từ 450. Trả lời sai không bị trừ điểm, nên đừng bỏ trống câu nào'], ['Ngôn ngữ', 'Anh, Trung, Tây Ban Nha, Nhật, Pháp, Đức, Hàn. Chưa có tiếng Việt'], ['Hình thức', 'Trên máy tính tại trung tâm PSI hoặc thi từ xa có giám sát'], ['Phí đăng ký thi', '575 USD cho hội viên ISACA, 760 USD cho người ngoài'], ['Hạn dự thi', '6 tháng từ ngày đăng ký. Đổi lịch không mất phí nếu báo trước ít nhất 48 giờ']],
    [['Questions', '150 multiple-choice questions with one answer each'], ['Time', '4 hours (240 minutes)'], ['Score', 'Scale of 200–800, 450 to pass. Wrong answers are not penalized, so never leave a question blank'], ['Languages', 'English, Chinese, Spanish, Japanese, French, German, Korean. Not available in Vietnamese'], ['Format', 'On a computer at a PSI test center, or remotely proctored'], ['Registration fee', 'US $575 for ISACA members, US $760 for nonmembers'], ['Eligibility', '6 months from registration. Rescheduling is free with at least 48 hours’ notice']]);
  const cert = L([['Kinh nghiệm', 'Từ 5 năm làm kiểm toán, kiểm soát, đảm bảo hoặc an ninh hệ thống thông tin, trong 10 năm trước ngày nộp đơn. Có thể được miễn giảm tối đa 3 năm'], ['Nộp đơn', 'Trong vòng 5 năm từ ngày đỗ, phí 50 USD'], ['Cam kết', 'Tuân thủ quy tắc đạo đức, chuẩn mực kiểm toán và chính sách đào tạo liên tục của ISACA'], ['Duy trì', 'Ít nhất 20 giờ CPE mỗi năm và 120 giờ trong 3 năm. Phí hằng năm 45 USD cho hội viên, 85 USD cho người ngoài']],
    [['Experience', 'At least 5 years in information systems audit, control, assurance or security, within the 10 years before you apply. Up to 3 years may be waived'], ['Application', 'Within 5 years of passing, fee US $50'], ['Commitment', 'Follow ISACA’s code of ethics, audit standards and continuing education policy'], ['Maintenance', 'At least 20 CPE hours a year and 120 hours over 3 years. Annual fee US $45 for members, US $85 for nonmembers']]);
  const tb = r => `<div class="sheet"><table class="facts-t"><tbody>${r.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>`;
  const tips = L('<li><b>Chú ý từ in hoa.</b> FIRST hỏi thứ tự, BEST hỏi phương án tốt nhất, GREATEST hỏi mức rủi ro, PRIMARY hỏi mục đích chính.</li><li><b>Trả lời với vai kiểm toán viên.</b> Kiểm toán viên đánh giá, báo cáo, kiến nghị. Việc quyết định và triển khai là của ban quản lý.</li><li><b>Với FIRST, hỏi mình đã đủ thông tin chưa.</b> Chưa đủ thì đáp án thường là tìm hiểu, xác nhận hoặc đánh giá rủi ro.</li><li><b>Kinh doanh đứng trước công nghệ.</b> Phương án gắn với mục tiêu và rủi ro kinh doanh thường thắng phương án kỹ thuật.</li><li><b>An toàn con người đứng trước mọi thứ.</b></li><li><b>Chọn theo ISACA, không theo công ty mình.</b> Cách làm thực tế nơi bạn làm việc có thể khác đáp án.</li><li><b>Giữ nhịp 1,6 phút mỗi câu.</b> Quá 2 phút thì chọn tạm, đánh dấu và đi tiếp.</li>',
    '<li><b>Watch the words in capitals.</b> FIRST asks about order, BEST about the strongest option, GREATEST about the level of risk, PRIMARY about the main purpose.</li><li><b>Answer as an auditor.</b> Auditors evaluate, report and recommend. Deciding and implementing belong to management.</li><li><b>For FIRST, ask whether you have enough information.</b> If not, the answer is usually to understand, confirm or assess risk.</li><li><b>Business comes before technology.</b> An option tied to business goals and risk usually beats a technical one.</li><li><b>Human safety comes before everything.</b></li><li><b>Answer by ISACA, not by your company.</b> Practice where you work may differ from the right answer.</li><li><b>Keep to 1.6 minutes per question.</b> After 2 minutes, pick an answer, flag it and move on.</li>');
  const src = (u, vi, en) => `<li><a href="https://www.isaca.org/credentialing/${u}" rel="noopener" target="_blank">${L(vi, en)}</a></li>`;
  page(L('Về kỳ thi', 'About the exam'), `<h1>${L('Về kỳ thi CISA', 'About the CISA exam')}</h1><p class="lead">${L('Certified Information Systems Auditor là chứng chỉ của ISACA cho người làm kiểm toán, kiểm soát và an ninh hệ thống thông tin.', 'Certified Information Systems Auditor is ISACA’s certification for people who work in information systems audit, control and security.')}</p>
    <section class="sect"><h2>${L('Đề thi', 'The exam')}</h2>${tb(rows)}</section><section class="sect"><h2>${L('Đỗ rồi cần gì để được cấp chứng chỉ', 'After you pass: getting certified')}</h2>${tb(cert)}</section>
    <section class="sect"><h2>${L('Cách đọc câu hỏi', 'How to read the questions')}</h2><ul class="read pts">${tips}</ul></section>
    <section class="sect"><h2>${L('Nguồn', 'Sources')}</h2><p style="max-width:68ch">${L('Số liệu lấy từ trang ISACA và ISACA Exam Candidate Guide 2026, tra ngày 19/12/2026. Phí và quy định có thể đổi, hãy kiểm tra lại trước khi đăng ký.', 'Figures come from the ISACA website and the 2026 ISACA Exam Candidate Guide, checked on 19 December 2026. Fees and rules can change, so check again before you register.')}</p><ul>${src('cisa', 'Trang chứng chỉ CISA', 'CISA certification page')}${src('cisa/cisa-exam-content-outline', 'Đề cương chi tiết', 'Exam content outline')}${src('exam-candidate-guides', 'Hướng dẫn thí sinh', 'Exam candidate guides')}</ul></section>`);
}

/* ---------- điều hướng ---------- */
function theme() { if (S.theme) document.documentElement.dataset.theme = S.theme; else delete document.documentElement.dataset.theme; }
$('#theme').onclick = () => { const dark = S.theme ? S.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; S.theme = dark ? 'light' : 'dark'; save(); theme(); };
// Khung trang trong index.html: chữ Việt nằm sẵn, chữ Anh ở data-en (nội dung) và data-en-label (aria-label).
function frame() {
  document.documentElement.lang = S.lang;
  $$('[data-en]').forEach(x => { x.dataset.vi ??= x.textContent; x.textContent = L(x.dataset.vi, x.dataset.en); });
  $$('[data-en-label]').forEach(x => { x.dataset.viLabel ??= x.getAttribute('aria-label'); x.setAttribute('aria-label', L(x.dataset.viLabel, x.dataset.enLabel)); });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === S.lang));
}
$$('.lang button').forEach(b => b.onclick = () => {
  if (b.dataset.l === S.lang) return;
  const y = scrollY; S.lang = b.dataset.l; save(); frame(); redraw(); scrollTo(0, y); b.focus({ preventScroll: true });
});
$('.skip').onclick = e => { e.preventDefault(); main.focus(); };
// Bấm lại đúng mục đang mở (ví dụ Luyện đề khi đang làm dở một lượt) thì mở lại từ đầu mục đó.
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } });
document.addEventListener('keydown', e => { if (onKey && !$('#dlg').open && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) onKey(e); });
addEventListener('pagehide', () => { if (S.run && timer) save(true); });
function route(first) {
  clearInterval(timer); timer = null; onKey = null; if ($('#dlg').open) $('#dlg').close();
  const [a = '', b, c] = location.hash.replace(/^#\/?/, '').split('/'), sec = a === 'bai' ? 'hoc' : a;
  $$('.nav a').forEach(x => { const on = x.dataset.r === sec; x.classList.toggle('on', on); if (on) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
  const nav = $('.nav'), on = $('.nav .on'); if (on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 60;
  const R = { '': home, hoc: () => learn(b), bai: () => lesson(b), luyen: () => practice(b), thi: () => b === 'lam' ? exam() : b === 'ket-qua' ? result(c) : mocks(), 'thuat-ngu': () => glossary(), 'lo-trinh': () => plan(b), 'ky-thi': about, 'tai-khoan': () => window.viewAccount ? viewAccount() : page(L('Tài khoản', 'Account'), `<p>${L('Đang tải…', 'Loading…')}</p>`) }, h = R[a] || nf;
  redraw = h; // màn hình nào có trạng thái riêng thì tự đặt lại redraw
  if (h() !== true) { scrollTo(0, 0); if (first !== true) main.focus({ preventScroll: true }); }
}
frame(); addEventListener('hashchange', route); route(true);
