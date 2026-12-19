// Dấu Vết: tài khoản và đồng bộ tiến độ (Supabase Auth + bảng dauvet_progress, mỗi người chỉ đọc/ghi dòng của mình).
// Không đăng nhập thì web vẫn chạy như cũ, tiến độ nằm trong trình duyệt. Dùng S, SY, ME, L, page, redraw... của app.js.
{
const API = 'https://bvxdetnedbxxquefphfj.supabase.co', PUB = 'sb_publishable_asbYM_Kir2escaPL_TzV7Q_B2ZzRBxE'; // khóa công khai, dữ liệu được bảo vệ bằng RLS
const SITE = location.origin + location.pathname, fromLink = /[?&](code|error|error_code)=/.test(location.search);
let sb = null, state = '', timer2 = null, busy = false, dirty = false, recovery = false, flash = '', tab = 'in', mail = '';
try { if (window.supabase) sb = window.supabase.createClient(API, PUB, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } }); } catch { sb = null; }

/* ---------- gộp ba bên ---------- */
// base là bản cả máy lẫn tài khoản cùng có ở lần đồng bộ trước. So với nó mới biết bên nào vừa thêm, vừa xóa.
const canon = v => JSON.stringify(v, (_, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x);
const eq = (a, b) => canon(a) === canon(b);
const pay = () => ({ read: S.read, ans: S.ans, cards: S.cards, mocks: S.mocks, exam: S.exam, run: S.run }); // theme và lang là của từng máy
function map3(b = {}, l = {}, r = {}, both) {
  const o = {};
  for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
    const v = eq(l[k], r[k]) || eq(r[k], b[k]) ? l[k] : eq(l[k], b[k]) ? r[k] : l[k] === undefined ? r[k] : r[k] === undefined ? l[k] : both(b[k], l[k], r[k]);
    if (v !== undefined) o[k] = v;
  }
  return o;
}
const addAns = (b = { n: 0, r: 0 }, l, r) => ({ ...((r.t || 0) > (l.t || 0) ? r : l), n: Math.max(l.n, r.n, l.n + r.n - b.n), r: Math.max(l.r, r.r, l.r + r.r - b.r) });
function run3(b, l, r) {
  if (l && timer) return l; // đang làm bài trên máy này
  if (eq(l, r) || eq(r, b)) return l;
  if (eq(l, b)) return r;
  if (l && r) return l.left <= r.left ? l : r;
  const x = l || r; return x && !eq(x.ids, b?.ids) ? x : null; // bên kia đã nộp hoặc bỏ đúng bài này
}
function merge3(b, l, r) {
  const by = m => Object.fromEntries((m || []).map(x => [x.at, x])), pick = (_, x) => x;
  return {
    read: map3(b.read, l.read, r.read, pick), ans: map3(b.ans, l.ans, r.ans, addAns), cards: map3(b.cards, l.cards, r.cards, pick),
    mocks: Object.values(map3(by(b.mocks), by(l.mocks), by(r.mocks), pick)).sort((x, y) => y.at - x.at).slice(0, 12),
    exam: (l.exam || '') === (b.exam || '') ? r.exam || '' : l.exam, run: run3(b.run ?? null, l.run ?? null, r.run ?? null),
  };
}

/* ---------- đồng bộ ---------- */
const blank = () => clean({ theme: S.theme, lang: S.lang });
const PASSIVE = /^(#\/?|#\/(hoc(\/\d)?|lo-trinh|thi|tai-khoan))?$/; // trang chỉ xem, vẽ lại không làm mất việc đang dở
function adopt(m) {
  const before = canon(pay()); S = { ...clean(m), theme: S.theme, lang: S.lang }; save(true);
  if (canon(pay()) !== before && PASSIVE.test(location.hash) && !$('#dlg').open && !main.contains(document.activeElement?.closest('input,select'))) { const y = scrollY; redraw(); scrollTo(0, y); }
}
async function sync(pull) {
  if (!sb || !ME) return;
  clearTimeout(timer2); timer2 = null;
  if (busy) { dirty = true; return; }
  const uid = ME.id, gone = () => ME?.id !== uid;
  busy = true; dirty = false; paint('saving');
  try {
    let ok = false;
    for (let i = 0; i < 5 && !ok; i++) {
      if (pull || i || !SY.rev) {
        const { data, error } = await sb.from('dauvet_progress').select('data,rev').eq('user_id', uid).maybeSingle();
        if (error) throw error; if (gone()) return;
        if (data) { adopt(merge3(SY.base ? JSON.parse(SY.base) : {}, pay(), data.data || {})); SY.base = canon(data.data || {}); SY.rev = data.rev; } else SY.rev = 0;
      }
      const out = canon(pay());
      if (SY.rev && out === SY.base) { ok = true; break; }
      const next = SY.rev + 1, row = { data: JSON.parse(out), rev: next, updated_at: new Date().toISOString() }, t = sb.from('dauvet_progress');
      const { data, error } = SY.rev ? await t.update(row).eq('user_id', uid).eq('rev', SY.rev).select('rev') : await t.insert({ user_id: uid, ...row }).select('rev');
      if (gone()) return;
      if (error && error.code !== '23505') throw error; // 23505: máy khác vừa tạo dòng này, đọc lại rồi gộp
      if (!error && data.length) { SY.base = out; SY.rev = next; ok = true; }
    }
    if (!ok) throw new Error('conflict');
    save(true); paint('saved');
  } catch { if (!gone()) { paint('error'); timer2 = setTimeout(() => sync(true), 30000); } } finally {
    busy = false;
    if (dirty && ME && state !== 'error') cloudPush();
    else if (!gone() && state === 'saving') paint('error');
  }
}
window.cloudPush = () => { if (!ME) return; dirty = true; clearTimeout(timer2); timer2 = setTimeout(() => sync(), 1500); };
const unsynced = () => !SY?.base || canon(pay()) !== SY.base;

function setUser(u) {
  if ((u?.id || null) === (ME?.id || null)) return;
  if (!u) { // đăng xuất ở tab khác, hoặc phiên hết hạn: lấy lại đúng những gì đang lưu trong trình duyệt
    ME = null; clearTimeout(timer2); if (!timer) load(); paint(''); if (PASSIVE.test(location.hash)) redraw(); return;
  }
  const keep = id => 'dauvet.giu.' + id;
  if (SY && SY.owner !== u.id) { // trình duyệt đang giữ tiến độ của người khác: cất phần chưa kịp gửi, không trộn vào tài khoản này
    if (unsynced()) try { localStorage.setItem(keep(SY.owner), JSON.stringify({ ...S, sync: SY })); } catch {}
    S = blank(); SY = null;
  }
  if (!SY) { // trả lại phần đã cất của chính người này, gộp với phần vừa học lúc chưa đăng nhập
    let old; try { old = JSON.parse(localStorage.getItem(keep(u.id))); } catch {}
    if (old?.sync?.owner === u.id) { S = { ...clean(merge3({}, pay(), old)), theme: S.theme, lang: S.lang }; SY = old.sync; }
  }
  ME = { id: u.id, email: u.email }; SY ||= { owner: u.id, rev: 0, base: '' }; save(true); try { localStorage.removeItem(keep(u.id)); } catch {}
  if (PASSIVE.test(location.hash)) redraw();
  sync(true);
}

/* ---------- khung trang ---------- */
const STATE = () => ({ saving: L('Đang lưu…', 'Saving…'), saved: L('Đã lưu vào tài khoản.', 'Saved to your account.'), error: L('Chưa lưu được lên tài khoản. Tiến độ vẫn còn trong trình duyệt này và trang sẽ tự thử lại.', 'Not saved to your account yet. Your progress is still in this browser and the site will retry.') }[state] || '');
const text = (x, vi, en) => { if (!x) return; x.dataset.vi = vi; x.dataset.en = en; x.textContent = L(vi, en); };
function paint(s) {
  state = s; const a = $('#acct'); a.hidden = !sb; a.classList.toggle('err', s === 'error');
  ME ? text(a, 'Tài khoản', 'Account') : text(a, 'Đăng nhập', 'Log in');
  ME ? text($('#pg'), 'Tiến độ được lưu vào tài khoản của bạn.', 'Your progress is saved to your account.') : text($('#pg'), 'Tiến độ được lưu trong trình duyệt này.', 'Your progress is kept in this browser.');
  const st = $('#acst'); if (st) { st.textContent = STATE(); st.classList.toggle('bad', s === 'error'); }
}

/* ---------- trang tài khoản ---------- */
const errText = e => {
  const m = `${e?.code || ''} ${e?.message || e}`.toLowerCase(), has = (...x) => x.some(y => m.includes(y));
  if (has('invalid_credentials', 'invalid login')) return L('Email hoặc mật khẩu chưa đúng.', 'Wrong email or password.');
  if (has('not_confirmed', 'not confirmed')) return L('Email chưa được xác nhận. Mở thư xác nhận và bấm đường link trong đó.', 'This email is not confirmed yet. Open the confirmation message and use its link.');
  if (has('already_exists', 'already registered')) return L('Email này đã có tài khoản. Chọn Đăng nhập. Nếu bạn từng đăng ký ở Cất Cánh hoặc web ôn CIA thì dùng mật khẩu của tài khoản đó.', 'This email already has an account. Choose Log in. If you signed up on Cất Cánh or the CIA prep site, use that password.');
  if (has('same_password')) return L('Mật khẩu mới phải khác mật khẩu cũ.', 'The new password must differ from the old one.');
  if (has('weak_password', 'password should')) return L('Mật khẩu quá yếu. Dùng ít nhất 8 ký tự, có cả chữ và số.', 'The password is too weak. Use at least 8 characters with letters and numbers.');
  if (has('rate', 'security purposes')) return L('Gửi quá nhiều lần. Đợi một lúc rồi thử lại.', 'Too many attempts. Wait a while and try again.');
  if (has('email') && has('invalid')) return L('Email chưa đúng dạng.', 'This email address is not valid.');
  if (has('fetch', 'network')) return L('Không kết nối được. Kiểm tra mạng rồi thử lại.', 'Could not connect. Check your network and try again.');
  return L('Có lỗi: ', 'Error: ') + (e?.message || e);
};
const say = (t, ok) => { const p = $('#amsg'); if (p) { p.textContent = t; p.classList.toggle('bad', !ok); } };
function onSubmit(fn) {
  $('#af').onsubmit = async e => {
    e.preventDefault(); const b = $('#af [type=submit]'); b.disabled = true; say(L('Đang xử lý…', 'Working…'), true);
    try { await fn(e.target); } catch (x) { say(errText(x)); }
    b.disabled = false;
  };
}
const pw = (label, auto, min) => `<div><label for="apw">${label}</label><input id="apw" type="password" ${min ? 'minlength="8"' : ''} autocomplete="${auto}" required></div>`;
window.viewAccount = () => {
  const T = L('Tài khoản', 'Account'), note = flash ? `<p class="note">${esc(flash)}</p>` : '', msg = '<p id="amsg" role="status" style="margin:0"></p>';
  if (!sb) return page(T, `<h1>${T}</h1><p>${L('Không kết nối được máy chủ tài khoản. Bạn vẫn học bình thường, tiến độ lưu trong trình duyệt này. Tải lại trang để thử lại.', 'Could not reach the account server. You can keep studying, and your progress stays in this browser. Reload the page to try again.')}</p>`);
  if (recovery && ME) {
    page(T, `<h1>${L('Đặt mật khẩu mới', 'Set a new password')}</h1><form class="sheet form" id="af">${pw(L('Mật khẩu mới, ít nhất 8 ký tự', 'New password, at least 8 characters'), 'new-password', true)}<div><button class="btn" type="submit">${L('Lưu mật khẩu', 'Save password')}</button></div>${msg}</form>`);
    return onSubmit(async () => { const { error } = await sb.auth.updateUser({ password: $('#apw').value }); if (error) throw error; recovery = false; flash = L('Đã đổi mật khẩu.', 'Password changed.'); redraw(); });
  }
  if (ME) {
    page(T, `<h1>${T}</h1>${note}<section class="sheet form"><p style="margin:0">${L('Đang đăng nhập bằng', 'Logged in as')} <b>${esc(ME.email)}</b></p><p id="acst" role="status" style="margin:0"></p>
      <p style="margin:0">${L('Bài đã học, câu trả lời, thẻ thuật ngữ, kết quả thi thử và ngày thi tự lưu vào tài khoản. Đăng nhập trên máy khác là học tiếp được.', 'Lessons, answers, flashcards, mock exam results and your exam date are saved automatically. Log in on another device to carry on.')}</p>
      <div class="row"><a class="btn" href="#/">${L('Về bảng tiến độ', 'Go to my progress')}</a><button class="btn ghost" id="out" type="button">${L('Đăng xuất', 'Log out')}</button></div></section>
      <p class="mute small" style="max-width:68ch;margin-top:18px">${L('Đăng xuất sẽ xóa tiến độ khỏi trình duyệt này, trong tài khoản vẫn còn. Muốn xóa cả trong tài khoản thì dùng nút Xóa tiến độ ở', 'Logging out clears your progress from this browser but keeps it in your account. To erase it from your account too, use Erase progress in')} <a href="#/lo-trinh/sao-luu">${L('Lộ trình', 'Study plan')}</a>.</p>`);
    paint(state);
    $('#out').onclick = async e => {
      e.target.disabled = true; for (let i = 0; busy && i < 50; i++) await new Promise(r => setTimeout(r, 100));
      if (unsynced()) await sync();
      if (unsynced() && !await ask(L('Tiến độ mới nhất chưa lưu được lên tài khoản. Đăng xuất bây giờ sẽ mất phần đó.', 'Your latest progress has not been saved to your account. Logging out now loses it.'), L('Vẫn đăng xuất', 'Log out anyway'), true)) { e.target.disabled = false; return; }
      ME = null; SY = null; S = blank(); clearTimeout(timer2); save(true); // xóa trước rồi mới báo đăng xuất, để tab khác đọc được bản đã xóa
      try { await sb.auth.signOut({ scope: 'local' }); } catch {}
      flash = L('Đã đăng xuất.', 'You are logged out.'); paint(''); redraw();
    };
    return;
  }
  const up = tab === 'up';
  page(T, `<h1>${L('Lưu tiến độ vào tài khoản', 'Save your progress to an account')}</h1><p class="lead">${L('Đăng nhập để học tiếp trên máy khác. Tiến độ đang có trong trình duyệt này sẽ được gộp vào tài khoản.', 'Log in to continue on another device. The progress already in this browser is merged into your account.')}</p>${note}
    <form class="sheet form" id="af"><div class="seg" role="group" aria-label="${T}"><button type="button" data-t="in" aria-pressed="${!up}">${L('Đăng nhập', 'Log in')}</button><button type="button" data-t="up" aria-pressed="${up}">${L('Tạo tài khoản', 'Create account')}</button></div>
    <div><label for="aem">Email</label><input id="aem" type="email" autocomplete="email" value="${esc(mail)}" required></div>
    ${pw(up ? L('Mật khẩu, ít nhất 8 ký tự', 'Password, at least 8 characters') : L('Mật khẩu', 'Password'), up ? 'new-password' : 'current-password', up)}
    <div class="row"><button class="btn" type="submit">${up ? L('Tạo tài khoản', 'Create account') : L('Đăng nhập', 'Log in')}</button>${up ? '' : `<button class="btn ghost" id="forgot" type="button">${L('Quên mật khẩu', 'Forgot password')}</button>`}</div>${msg}</form>
    <p class="mute small" style="max-width:68ch;margin-top:18px">${L('Tài khoản chỉ lưu email, mật khẩu đã mã hóa và tiến độ học. Máy chủ tài khoản dùng chung với Cất Cánh và web ôn CIA của cùng tác giả: đã có tài khoản ở đó thì đăng nhập luôn bằng email và mật khẩu cũ.', 'An account stores only your email, a hashed password and your study progress. The account server is shared with Cất Cánh and the CIA prep site by the same author: if you already have an account there, log in with the same email and password.')}</p>`);
  $('#aem').oninput = e => { mail = e.target.value; };
  $$('.seg button').forEach(b => b.onclick = () => { tab = b.dataset.t; flash = ''; redraw(); $(`.seg [data-t=${tab}]`).focus(); });
  onSubmit(async () => {
    mail = $('#aem').value.trim(); const password = $('#apw').value; flash = '';
    if (!up) { const { error } = await sb.auth.signInWithPassword({ email: mail, password }); if (error) throw error; return; }
    const { data, error } = await sb.auth.signUp({ email: mail, password, options: { emailRedirectTo: SITE, data: { app: 'dauvet' } } });
    if (error) throw error;
    if (data.session) flash = L('Đã tạo tài khoản. Tiến độ của bạn từ giờ tự lưu.', 'Account created. Your progress now saves automatically.');
    else say(L('Đã gửi thư xác nhận. Mở thư, bấm đường link rồi quay lại đây đăng nhập. Không thấy thì xem mục Spam.', 'Confirmation sent. Open the message, use its link, then log in here. Check your spam folder if it is missing.'), true);
  });
  if (!up) $('#forgot').onclick = async () => {
    mail = $('#aem').value.trim(); if (!$('#aem').checkValidity()) { say(L('Nhập email vào ô Email trước, rồi bấm lại Quên mật khẩu.', 'Enter your email above first, then press Forgot password again.')); return $('#aem').focus(); }
    let error; try { ({ error } = await sb.auth.resetPasswordForEmail(mail, { redirectTo: SITE })); } catch (x) { error = x; }
    say(error ? errText(error) : L('Nếu email này có tài khoản, thư đặt lại mật khẩu sẽ tới trong ít phút. Mở link trong thư bằng chính trình duyệt này.', 'If this email has an account, a reset message will arrive in a few minutes. Open its link in this same browser.'), !error);
  };
};

/* ---------- khởi động ---------- */
const here = () => location.hash === '#/tai-khoan', open = () => here() ? redraw() : (location.hash = '#/tai-khoan');
paint('');
if (sb) {
  // Supabase khuyên không gọi API ngay trong callback này, nên luôn lùi lại một nhịp.
  sb.auth.onAuthStateChange((ev, session) => setTimeout(() => {
    const was = ME?.id; if (ev === 'PASSWORD_RECOVERY') recovery = true;
    setUser(session?.user || null);
    if (ev === 'PASSWORD_RECOVERY') open(); else if (ME?.id !== was && here()) redraw();
  }));
  if (fromLink) sb.auth.getSession().then(({ data }) => {
    history.replaceState(null, '', SITE + location.hash);
    if (data.session) return;
    flash = L('Đường link đã hết hạn, đã dùng rồi, hoặc được mở ở trình duyệt khác. Hãy đăng nhập, hoặc bấm Quên mật khẩu để nhận link mới.', 'This link has expired, was already used, or was opened in a different browser. Log in, or press Forgot password to get a new one.'); open();
  });
  document.addEventListener('visibilitychange', () => { if (!ME) return; if (document.visibilityState === 'visible') sync(true); else if (timer2) sync(); });
  addEventListener('online', () => { if (state === 'error') sync(true); });
}
if (here()) redraw();
addEventListener('hashchange', () => { if (!here()) flash = ''; });
}
