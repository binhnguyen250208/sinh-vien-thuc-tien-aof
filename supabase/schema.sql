-- =====================================================================
-- Sinh viên Thực tiễn: bảng dữ liệu cho Supabase
-- Cách dùng: Supabase → SQL Editor → New query → dán toàn bộ file → Run.
-- Chạy lại nhiều lần vẫn an toàn (không xóa dữ liệu đã có).
-- =====================================================================

-- ---------- 1. Quản trị viên ----------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

drop policy if exists "admins_select" on public.admins;
create policy "admins_select" on public.admins for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- ---------- 2. Tự điền thông tin người dùng (chống giả mạo tên, email) ----------
create or replace function public.fill_user_snapshot() returns trigger
language plpgsql security definer set search_path = public
as $$
declare u record;
begin
  select email, raw_user_meta_data as md into u from auth.users where id = auth.uid();
  new.user_id := auth.uid();
  if tg_table_name = 'registrations' then
    new.email      := coalesce(u.email, '');
    new.full_name  := left(coalesce(u.md->>'full_name', ''), 120);
    new.student_id := left(coalesce(u.md->>'student_id', ''), 30);
  elsif tg_table_name = 'submissions' then
    new.author_name := left(coalesce(nullif(u.md->>'full_name', ''), split_part(u.email, '@', 1), ''), 120);
  end if;
  return new;
end $$;

-- ---------- 3. Đăng ký hoạt động ----------
create table if not exists public.registrations (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  opp_id     text not null check (char_length(opp_id) between 1 and 80),
  full_name  text not null default '',
  student_id text not null default '',
  email      text not null default '',
  created_at timestamptz not null default now(),
  unique (user_id, opp_id)
);
create index if not exists registrations_opp_idx on public.registrations (opp_id);
alter table public.registrations enable row level security;
drop trigger if exists registrations_fill on public.registrations;
create trigger registrations_fill before insert on public.registrations
  for each row execute function public.fill_user_snapshot();

drop policy if exists "reg_select" on public.registrations;
drop policy if exists "reg_insert" on public.registrations;
drop policy if exists "reg_delete" on public.registrations;
create policy "reg_select" on public.registrations for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "reg_insert" on public.registrations for insert to authenticated
  with check (user_id = auth.uid());
create policy "reg_delete" on public.registrations for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- Số người đăng ký mỗi hoạt động (ai cũng xem được, không lộ tên)
create or replace function public.opp_counts() returns table (opp_id text, n bigint)
language sql stable security definer set search_path = public
as $$ select opp_id, count(*) from public.registrations group by opp_id $$;

-- ---------- 4. Bài đã lưu, CLB theo dõi ----------
create table if not exists public.saved_posts (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  post_id    text not null check (char_length(post_id) between 1 and 120),
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);
alter table public.saved_posts enable row level security;
drop policy if exists "saved_own" on public.saved_posts;
create policy "saved_own" on public.saved_posts for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.follows (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  club_id    text not null check (char_length(club_id) between 1 and 80),
  created_at timestamptz not null default now(),
  primary key (user_id, club_id)
);
alter table public.follows enable row level security;
drop policy if exists "follows_own" on public.follows;
create policy "follows_own" on public.follows for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- 5. Bài sinh viên gửi (chờ duyệt) ----------
create table if not exists public.submissions (
  id          bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null default '',
  title       text not null check (char_length(title) between 5 and 160),
  cat         text not null check (cat in ('hoc-thuat', 'clb-doan-hoi', 'kien-tap')),
  body        text not null check (char_length(body) between 200 and 20000),
  img_url     text check (img_url is null or img_url ~ '^https://'),
  status      text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  review_note text check (review_note is null or char_length(review_note) <= 1000),
  created_at  timestamptz not null default now(),
  reviewed_at timestamptz
);
create index if not exists submissions_status_idx on public.submissions (status, created_at desc);
create index if not exists submissions_user_idx on public.submissions (user_id);
alter table public.submissions enable row level security;
drop trigger if exists submissions_fill on public.submissions;
create trigger submissions_fill before insert on public.submissions
  for each row execute function public.fill_user_snapshot();

drop policy if exists "sub_select" on public.submissions;
drop policy if exists "sub_insert" on public.submissions;
drop policy if exists "sub_update" on public.submissions;
drop policy if exists "sub_delete" on public.submissions;
create policy "sub_select" on public.submissions for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "sub_insert" on public.submissions for insert to authenticated
  with check (user_id = auth.uid() and status = 'pending' and review_note is null and reviewed_at is null);
create policy "sub_update" on public.submissions for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy "sub_delete" on public.submissions for delete to authenticated
  using ((user_id = auth.uid() and status = 'pending') or public.is_admin());

-- ---------- 6. Bài viết do ban biên tập đăng ----------
create table if not exists public.posts (
  id            text primary key check (id ~ '^[a-z0-9-]{3,80}$'),
  cat           text not null check (cat in ('hoc-thuat', 'clb-doan-hoi', 'kien-tap')),
  title         text not null check (char_length(title) between 5 and 160),
  summary       text not null check (char_length(summary) between 10 and 400),
  body          text not null check (char_length(body) between 50 and 30000),
  author        text not null default '' check (char_length(author) <= 120),
  tags          text[] not null default '{}',
  cover_url     text check (cover_url is null or cover_url ~ '^https://'),
  published     boolean not null default true,
  views         integer not null default 0 check (views >= 0),
  submission_id bigint references public.submissions(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists posts_pub_idx on public.posts (published, created_at desc);
alter table public.posts enable row level security;

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts
  for each row execute function public.touch_updated_at();

drop policy if exists "posts_read" on public.posts;
drop policy if exists "posts_insert" on public.posts;
drop policy if exists "posts_update" on public.posts;
drop policy if exists "posts_delete" on public.posts;
create policy "posts_read" on public.posts for select to anon, authenticated
  using (published or public.is_admin());
create policy "posts_insert" on public.posts for insert to authenticated with check (public.is_admin());
create policy "posts_update" on public.posts for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "posts_delete" on public.posts for delete to authenticated using (public.is_admin());

-- Tăng lượt xem (chỉ bài đã đăng)
create or replace function public.bump_view(p_id text) returns void
language sql volatile security definer set search_path = public
as $$ update public.posts set views = views + 1 where id = p_id and published $$;

-- ---------- 7. Thống kê cho quản trị viên ----------
create or replace function public.admin_stats() returns json
language plpgsql stable security definer set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Không có quyền' using errcode = '42501';
  end if;
  return json_build_object(
    'users',               (select count(*) from auth.users),
    'users_7d',            (select count(*) from auth.users where created_at > now() - interval '7 days'),
    'registrations',       (select count(*) from public.registrations),
    'submissions_pending', (select count(*) from public.submissions where status = 'pending'),
    'submissions',         (select count(*) from public.submissions),
    'posts',               (select count(*) from public.posts where published),
    'saved',               (select count(*) from public.saved_posts),
    'follows',             (select count(*) from public.follows)
  );
end $$;

-- ---------- 8. Quyền truy cập qua API ----------
grant usage on schema public to anon, authenticated;
grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;
grant select, insert, delete on public.registrations to authenticated;
grant select, insert, delete on public.saved_posts, public.follows to authenticated;
grant select, insert, update, delete on public.submissions to authenticated;
grant select on public.admins to authenticated;
grant usage on all sequences in schema public to authenticated;

revoke execute on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
grant execute on function public.opp_counts(), public.bump_view(text), public.is_admin() to anon, authenticated;
revoke execute on function public.fill_user_snapshot() from public, anon, authenticated;

-- ---------- 9. Cấp quyền quản trị (sửa email rồi chạy riêng dòng dưới) ----------
-- insert into public.admins (user_id) select id from auth.users where email = 'EMAIL_CUA_BAN@gmail.com' on conflict do nothing;
