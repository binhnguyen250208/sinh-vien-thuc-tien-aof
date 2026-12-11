-- =====================================================================
-- v16: Bộ đếm lượt truy cập chạy trên Supabase (thay dịch vụ countapi miễn phí)
-- Chạy SAU schema.sql và v13.sql. Chạy lại nhiều lần vẫn an toàn.
-- Cách chạy: Supabase > SQL Editor > New query > dán toàn bộ file > Run.
-- =====================================================================

-- ---------- 1. Bảng lưu số liệu ----------
-- Tổng lượt truy cập (một dòng, khóa 'visits')
create table if not exists public.site_stats (
  k          text primary key,
  n          bigint not null default 0 check (n >= 0),
  updated_at timestamptz not null default now()
);

-- Lượt truy cập theo ngày (giờ Việt Nam), dùng cho trang quản trị
create table if not exists public.site_visits_daily (
  day date primary key,
  n   bigint not null default 0 check (n >= 0)
);

-- Bật RLS và không tạo policy nào: không ai đọc/ghi trực tiếp được,
-- chỉ đi qua hàm site_visit() và admin_stats() bên dưới.
alter table public.site_stats enable row level security;
alter table public.site_visits_daily enable row level security;
revoke all on public.site_stats, public.site_visits_daily from anon, authenticated;

-- ---------- 2. Hàm đếm ----------
-- p_hit  = true: cộng 1 lượt (trang chỉ gọi một lần cho mỗi phiên trình duyệt)
-- p_seed: số lượt cũ từ bộ đếm countapi, chỉ dùng MỘT LẦN khi bảng còn trống
--         (giới hạn 1.000.000 để tránh bị ghi số vô lý)
-- Trả về tổng hiện tại, hoặc null nếu chưa có dữ liệu.
create or replace function public.site_visit(p_hit boolean default false, p_seed bigint default null)
returns bigint
language plpgsql volatile security definer set search_path = public
as $$
declare v bigint;
begin
  if p_seed is not null then
    insert into public.site_stats (k, n)
    values ('visits', least(greatest(p_seed, 0), 1000000))
    on conflict (k) do nothing;
  end if;

  if p_hit then
    insert into public.site_stats (k, n) values ('visits', 1)
    on conflict (k) do update set n = public.site_stats.n + 1, updated_at = now()
    returning n into v;
    insert into public.site_visits_daily (day, n)
    values ((now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
    on conflict (day) do update set n = public.site_visits_daily.n + 1;
  else
    select n into v from public.site_stats where k = 'visits';
  end if;

  return v;
end $$;

revoke execute on function public.site_visit(boolean, bigint) from public;
grant execute on function public.site_visit(boolean, bigint) to anon, authenticated;

-- ---------- 3. Thống kê quản trị: thêm lượt truy cập ----------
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
    'follows',             (select count(*) from public.follows),
    'likes',               (select count(*) from public.post_likes),
    'comments',            (select count(*) from public.comments),
    'visits',              (select n from public.site_stats where k = 'visits'),
    'visits_today',        (select coalesce(sum(n), 0) from public.site_visits_daily
                             where day = (now() at time zone 'Asia/Ho_Chi_Minh')::date),
    'visits_7d',           (select coalesce(sum(n), 0) from public.site_visits_daily
                             where day > (now() at time zone 'Asia/Ho_Chi_Minh')::date - 7)
  );
end $$;

revoke execute on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
