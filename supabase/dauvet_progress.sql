-- Bảng lưu tiến độ của Dấu Vết (dùng chung dự án Supabase với Cất Cánh và web ôn CIA).
-- Mỗi người một dòng, chỉ đọc/ghi dòng của mình. rev tăng 1 mỗi lần ghi để hai máy không ghi đè nhau.
-- Đăng ký từ Dấu Vết gắn user_metadata app=dauvet; hàm handle_new_user bỏ qua các tài khoản này.
create table public.dauvet_progress (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 200000),
  rev integer not null default 1,
  updated_at timestamptz not null default now()
);
alter table public.dauvet_progress enable row level security;
revoke all on public.dauvet_progress from anon, authenticated;
grant select, insert, update, delete on public.dauvet_progress to authenticated;
create policy "dauvet own select" on public.dauvet_progress for select to authenticated using ((select auth.uid()) = user_id);
create policy "dauvet own insert" on public.dauvet_progress for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "dauvet own update" on public.dauvet_progress for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "dauvet own delete" on public.dauvet_progress for delete to authenticated using ((select auth.uid()) = user_id);
