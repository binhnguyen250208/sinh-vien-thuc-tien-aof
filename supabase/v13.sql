-- =====================================================================
-- Sinh viên Thực tiễn: bản cập nhật v13
--   1. Bình luận và thả tim cho bài viết
--   2. Ghi nguồn cho bài viết (link bài gốc)
--   3. Đưa 25 bài hoạt động thật của Phân hiệu vào bảng posts
-- Cách dùng: chạy SAU schema.sql.
--   Supabase → SQL Editor → New query → dán toàn bộ file → Run.
-- Chạy lại nhiều lần vẫn an toàn (không xóa dữ liệu, không tạo trùng bài).
-- =====================================================================

-- ---------- 1. Cột mới cho bài viết ----------
alter table public.posts add column if not exists source_url  text;
alter table public.posts add column if not exists source_name text not null default '';
alter table public.posts add column if not exists likes       integer not null default 0;
alter table public.posts add column if not exists comments    integer not null default 0;
alter table public.posts drop constraint if exists posts_source_chk;
alter table public.posts add constraint posts_source_chk
  check ((source_url is null or source_url ~ '^https://') and char_length(source_name) <= 120);
alter table public.posts drop constraint if exists posts_counts_chk;
alter table public.posts add constraint posts_counts_chk check (likes >= 0 and comments >= 0);

-- Ngày cập nhật chỉ đổi khi sửa nội dung (không đổi khi có lượt xem, tim, bình luận)
create or replace function public.posts_touch_fn() returns trigger
language plpgsql as $$
begin
  if (new.title, new.summary, new.body, new.cat, new.author, new.tags, new.cover_url, new.published, new.source_url, new.source_name)
     is distinct from
     (old.title, old.summary, old.body, old.cat, old.author, old.tags, old.cover_url, old.published, old.source_url, old.source_name) then
    new.updated_at := now();
  end if;
  return new;
end $$;
drop trigger if exists posts_touch on public.posts;
create trigger posts_touch before update on public.posts
  for each row execute function public.posts_touch_fn();

-- ---------- 2. Thả tim ----------
create table if not exists public.post_likes (
  post_id    text not null references public.posts(id) on delete cascade on update cascade,
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index if not exists post_likes_user_idx on public.post_likes (user_id);
alter table public.post_likes enable row level security;

drop policy if exists "likes_select_own" on public.post_likes;
drop policy if exists "likes_insert_own" on public.post_likes;
drop policy if exists "likes_delete_own" on public.post_likes;
create policy "likes_select_own" on public.post_likes for select to authenticated
  using (user_id = auth.uid());
create policy "likes_insert_own" on public.post_likes for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.posts p where p.id = post_id and p.published));
create policy "likes_delete_own" on public.post_likes for delete to authenticated
  using (user_id = auth.uid());

-- ---------- 3. Bình luận ----------
create table if not exists public.comments (
  id          bigint generated always as identity primary key,
  post_id     text not null references public.posts(id) on delete cascade on update cascade,
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  author_name text not null default '',
  body        text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at  timestamptz not null default now()
);
create index if not exists comments_post_idx on public.comments (post_id, created_at);
create index if not exists comments_user_idx on public.comments (user_id, created_at desc);
alter table public.comments enable row level security;

-- Tự điền người viết và thời gian (không giả mạo được), chặn gửi dồn dập
create or replace function public.comment_fill() returns trigger
language plpgsql security definer set search_path = public
as $$
declare md jsonb;
begin
  new.user_id    := auth.uid();
  new.created_at := now();
  new.body       := btrim(new.body);
  if exists (select 1 from public.comments c
             where c.user_id = new.user_id and c.created_at > now() - interval '15 seconds') then
    raise exception 'Bạn gửi bình luận quá nhanh. Vui lòng đợi vài giây.' using errcode = 'P0001';
  end if;
  select raw_user_meta_data into md from auth.users where id = new.user_id;
  new.author_name := left(coalesce(nullif(btrim(md->>'full_name'), ''), 'Sinh viên'), 120);
  return new;
end $$;
drop trigger if exists comments_fill on public.comments;
create trigger comments_fill before insert on public.comments
  for each row execute function public.comment_fill();

drop policy if exists "cmt_read" on public.comments;
drop policy if exists "cmt_insert" on public.comments;
drop policy if exists "cmt_delete" on public.comments;
create policy "cmt_read" on public.comments for select to anon, authenticated
  using (exists (select 1 from public.posts p where p.id = post_id and p.published) or public.is_admin());
create policy "cmt_insert" on public.comments for insert to authenticated
  with check (user_id = auth.uid() and exists (select 1 from public.posts p where p.id = post_id and p.published));
create policy "cmt_delete" on public.comments for delete to authenticated
  using (user_id = auth.uid() or public.is_admin());

-- ---------- 4. Đếm tim và bình luận ngay trên bảng posts ----------
create or replace function public.post_counter() returns trigger
language plpgsql security definer set search_path = public
as $$
declare
  d   integer := case when tg_op = 'INSERT' then 1 else -1 end;
  pid text    := case when tg_op = 'INSERT' then new.post_id else old.post_id end;
begin
  if tg_table_name = 'post_likes' then
    update public.posts set likes = greatest(0, likes + d) where id = pid;
  else
    update public.posts set comments = greatest(0, comments + d) where id = pid;
  end if;
  return null;
end $$;
drop trigger if exists post_likes_count on public.post_likes;
create trigger post_likes_count after insert or delete on public.post_likes
  for each row execute function public.post_counter();
drop trigger if exists comments_count on public.comments;
create trigger comments_count after insert or delete on public.comments
  for each row execute function public.post_counter();

-- ---------- 5. Thống kê cho quản trị viên (thêm tim, bình luận) ----------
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
    'comments',            (select count(*) from public.comments)
  );
end $$;

-- ---------- 6. Quyền truy cập qua API ----------
grant select on public.comments to anon, authenticated;
grant insert, delete on public.comments to authenticated;
grant select, insert, delete on public.post_likes to authenticated;
grant usage on all sequences in schema public to authenticated;
revoke execute on function public.comment_fill(), public.post_counter() from public, anon, authenticated;
revoke execute on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;

-- ---------- 7. 25 bài hoạt động thật (tóm tắt lại, có ghi nguồn) ----------
-- Bài đã có (trùng đường dẫn) sẽ được giữ nguyên, không ghi đè.
insert into public.posts (id, cat, title, summary, body, author, tags, source_url, source_name, published, created_at, updated_at) values
('hoi-thao-khsv-2026-2027', 'hoc-thuat', 'Hội thảo khoa học sinh viên 2026–2027: mời gửi bài đến 17/12',
 'Phân hiệu tổ chức hội thảo về phương pháp học tập và nghiên cứu khoa học trong bối cảnh chuyển đổi số. Hạn gửi bài trước ngày 17/12/2026.',
 'Phân hiệu Học viện Tài chính tại TP.HCM thông báo tổ chức Hội thảo khoa học sinh viên năm học 2026–2027, chủ đề “Phương pháp học tập và nghiên cứu khoa học dành cho sinh viên trong bối cảnh chuyển đổi số”.

## Hội thảo hướng tới điều gì
- Tạo diễn đàn để sinh viên chia sẻ cách học và cách làm nghiên cứu.
- Giúp sinh viên năm nhất làm quen sớm với phương pháp nghiên cứu khoa học.
- Bàn về cách dùng AI có trách nhiệm và giữ liêm chính học thuật.
- Rèn kỹ năng viết, trình bày và phản biện.

## Ai được tham gia
Hội thảo dành cho sinh viên Phân hiệu. Sinh viên trường khác cũng có thể tham gia nếu nhóm tác giả có ít nhất một sinh viên Phân hiệu.

## Mốc thời gian
- Hạn gửi bài: trước ngày 17/12/2026.
- Hội thảo dự kiến diễn ra giữa tháng 1/2027 tại Phòng Hội thảo nhà B.

Thể lệ chi tiết và cách nộp bài xem trong bài đăng gốc trên fanpage của Phân hiệu.',
 'Ban biên tập tổng hợp', array['NCKH','Hội thảo','Chuyển đổi số']::text[], 'https://www.facebook.com/AOF.HCMC/posts/pfbid02yxWNTwwtSLSbdo4TcQoj6ZU5dXkLXhcvcHGbtb6echJi2vfEDp7WRDxGVyRcdhNWl', 'Fanpage Phân hiệu HVTC tại TP.HCM', true, '2026-12-09 08:00:00+07', '2026-12-09 08:00:00+07'),
('nckh-cap-bo-2026', 'hoc-thuat', '7 đề tài sinh viên vào vòng cấp Bộ, mang về 1 giải Nhất',
 'Tại Giải thưởng Khoa học và Công nghệ dành cho sinh viên năm 2026, sinh viên Học viện Tài chính giành 1 giải Nhất, 3 giải Ba và 1 giải Khuyến khích.',
 'Năm 2026, Học viện Tài chính có 7 đề tài nghiên cứu khoa học sinh viên được chọn vào vòng thẩm định Giải thưởng Khoa học và Công nghệ dành cho sinh viên của Bộ Giáo dục và Đào tạo. Kết quả: 1 giải Nhất, 3 giải Ba và 1 giải Khuyến khích.

## Đề tài giải Nhất
Giải Nhất thuộc về sinh viên Nguyễn Mạnh Hoàng (lớp CQ61/01.03). Đề tài tìm hiểu các nhân tố ảnh hưởng đến ý định khởi nghiệp của thanh niên Việt Nam, trong đó xem xét vai trò điều tiết của hỗ trợ tài chính từ Chính phủ.

## Sinh viên nghiên cứu những gì
Các đề tài được chọn xuất phát từ hoạt động nghiên cứu ở các khoa, viện và Đoàn thanh niên, xoay quanh những vấn đề vừa có ý nghĩa lý luận vừa sát thực tiễn như chính sách tài khóa hay bất bình đẳng.

Đây là tin chung của toàn Học viện. Với sinh viên Phân hiệu, danh sách đề tài đạt giải là gợi ý tốt về hướng nghiên cứu nếu bạn định tham gia hội thảo khoa học sinh viên sắp tới.',
 'Ban biên tập tổng hợp', array['NCKH','Giải thưởng']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_119.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-12 11:37:00+07', '2026-11-12 11:37:00+07'),
('philosophy-olympiad-2026', 'hoc-thuat', 'AOF Philosophy Olympiad 2026: đội Praxis giành ngôi Quán quân',
 'Bốn đội Praxis, Logos, Sophia và Dialectics so tài kiến thức triết học, tư duy logic và phản biện tại cơ sở Tăng Nhơn Phú.',
 'Sáng 03/11/2026, Phòng Hội thảo cơ sở Tăng Nhơn Phú trở thành sân chơi trí tuệ của sinh viên Phân hiệu với cuộc thi AOF Philosophy Olympiad 2026.

## Bốn đội, một ngôi vị
Bốn đội Praxis, Logos, Sophia và Dialectics lần lượt vượt qua các phần trả lời câu hỏi, lập luận và phản biện. Sau nhiều lượt đối đáp sát nút, đội Praxis giành ngôi Quán quân.

## Đưa triết học ra khỏi giáo trình
Cuộc thi biến những nguyên lý, phạm trù và quy luật vốn bị xem là khô khan thành các vấn đề gần gũi để sinh viên tranh luận. Mỗi đội phải vận dụng cùng lúc kiến thức, tư duy logic, khả năng phản biện và tinh thần đồng đội.',
 'Ban biên tập tổng hợp', array['Olympic','Triết học']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_111.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-03 03:54:00+07', '2026-11-03 03:54:00+07'),
('tiet-hoc-triet-hoc-cq64', 'hoc-thuat', 'Một tiết Triết học “không khô” của sinh viên CQ64',
 'TS. Dương Quốc Quân kết hợp thuyết trình với làm việc nhóm, giúp những khái niệm trừu tượng trở nên gần gũi với tân sinh viên.',
 'Triết học thường bị xem là môn nhiều lý thuyết và khó nhớ. Một tiết học của lớp CQ64 tại Phân hiệu cho thấy điều ngược lại.

## Cách học khác đi
Lớp học do TS. Dương Quốc Quân, Trưởng khoa Lý luận chính trị của Học viện, giảng dạy. Thầy kết hợp phần giảng giải với hoạt động làm việc nhóm, để sinh viên tự thảo luận và trình bày cách hiểu của mình.

## Vì sao điều này quan trọng
Triết học cung cấp thế giới quan và phương pháp luận, nền tảng cho tư duy độc lập và khả năng phân tích. Khi sinh viên được trao đổi, đặt câu hỏi và liên hệ với đời sống, kiến thức không còn dừng ở trang giáo trình.

Ít lâu sau, tinh thần này tiếp tục lan tỏa qua cuộc thi AOF Philosophy Olympiad 2026 tại Phân hiệu.',
 'Ban biên tập tổng hợp', array['Triết học','Lớp học']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_107.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-10-28 05:09:00+07', '2026-10-28 05:09:00+07'),
('sr-icyreb-2026', 'hoc-thuat', 'Sinh viên AOF báo cáo 5 công trình tại hội thảo quốc tế SR-ICYREB 2026',
 'Ngày 09–10/10/2026 tại UEH, đoàn giảng viên và sinh viên Học viện Tài chính tham dự hội thảo khoa học quốc tế dành cho sinh viên khối kinh tế, kinh doanh.',
 'SR-ICYREB 2026 là hội thảo quốc tế lần thứ 5 dành cho sinh viên nghiên cứu khoa học của các trường đại học kinh tế và kinh doanh, do Đại học Kinh tế TP.HCM (UEH) đăng cai trong hai ngày 09 và 10/10/2026. Chủ đề năm nay là phát triển bền vững, chuyển đổi số và chuyển dịch kinh tế toàn cầu.

## Vài con số
- Hơn 350 bài nghiên cứu gửi về.
- 293 công trình được đăng trong kỷ yếu có mã ISBN.
- 62 công trình được trình bày tại 12 phiên song song.

## Dấu ấn của Học viện Tài chính
Đoàn sinh viên Học viện có 5 bài được chọn báo cáo trực tiếp. Các bạn trình bày kết quả nghiên cứu và trả lời câu hỏi phản biện trước cộng đồng học thuật trong và ngoài nước.

Với sinh viên, đây là dịp học cách đặt vấn đề, xây dựng lập luận và bảo vệ kết quả nghiên cứu, những kỹ năng cần cho bất kỳ đề tài nào sau này.',
 'Ban biên tập tổng hợp', array['NCKH','Hội thảo','Quốc tế']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_94.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-10-10 05:25:00+07', '2026-10-10 05:25:00+07'),
('buoi-hoc-dau-tien-cq64', 'hoc-thuat', 'Buổi học đầu tiên của tân sinh viên CQ64',
 'Trong tuần sinh hoạt công dân đầu khóa, Giám đốc Phân hiệu PGS.TS Vũ Văn Ninh giới thiệu tổng quan ngành Tài chính và truyền thống Học viện.',
 'Ngày 09/09/2026, sinh viên CQ64 của Phân hiệu có buổi học đầu tiên, nằm trong tuần sinh hoạt công dân – sinh viên đầu khóa.

## Nội dung buổi học
PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, trực tiếp giảng chuyên đề về tổng quan ngành Tài chính, lịch sử hình thành và phát triển của Học viện Tài chính, cùng định hướng hợp tác quốc tế thời gian tới.

## Hơn cả một buổi làm quen
Buổi học giúp tân sinh viên hiểu điểm khác giữa đại học và phổ thông, biết thêm về hoạt động Đoàn – Hội và cơ hội nghiên cứu khoa học trong bốn năm tới. Không khí vừa hồi hộp vừa quyết tâm, mở đầu hành trình của khóa sinh viên đầu tiên tại Phân hiệu.',
 'Ban biên tập tổng hợp', array['Tân sinh viên','Lớp học']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_81.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-09-09 04:13:00+07', '2026-09-09 04:13:00+07'),
('nhay-hien-dai-cq64', 'clb-doan-hoi', 'Thi Nhảy hiện đại CQ64: “Dân chơi Dân ca” giành giải Nhất',
 'Cuộc thi chào mừng Ngày Nhà giáo Việt Nam 20/11 và Ngày Văn hóa Việt Nam 24/11, nơi sinh viên CQ64 kết hợp vũ đạo hiện đại với chất liệu truyền thống.',
 'Hướng tới Ngày Nhà giáo Việt Nam 20/11 và Ngày Văn hóa Việt Nam 24/11, Phân hiệu tổ chức cuộc thi “Nhảy hiện đại” dành cho sinh viên khóa CQ64.

## Từ ý tưởng đến sân khấu
Các đội tự chọn chủ đề, xây dựng ý tưởng, biên đạo và tập luyện. Nhiều tiết mục pha trộn nét trẻ trung, hiện đại với thông điệp về truyền thống và lòng biết ơn thầy cô.

## Kết quả
Tiết mục “Dân chơi Dân ca” giành giải Nhất. PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, trao giải cho đội thắng cuộc.

Cuộc thi là dịp để sinh viên năm nhất thể hiện cá tính, gắn kết với lớp và làm quen với phong trào văn nghệ của Phân hiệu.',
 'Ban biên tập tổng hợp', array['Văn nghệ','CQ64']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_139.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-24 07:45:00+07', '2026-11-24 07:45:00+07'),
('khai-mac-giai-the-thao-truyen-thong', 'clb-doan-hoi', 'Khai mạc Giải thể thao truyền thống chào mừng 20/11',
 'Chiều 18/11 tại nhà thi đấu đa năng, sáu đội với những cái tên đầy khí thế bước vào giải, mở màn bằng các trận chung kết pickleball.',
 'Chiều 18/11/2026, Phân hiệu khai mạc Giải thể thao truyền thống tại nhà thi đấu đa năng, trong chuỗi hoạt động chào mừng Ngày Nhà giáo Việt Nam 20/11. Giải có sự tham gia của cán bộ, giảng viên, người lao động và sinh viên.

## Sáu đội, sáu cái tên
Các đội gồm: Ai không hét, Victory, Odyssey, Về nhất, Yeah và Win-Won-Won. Chỉ nhìn tên đội đã thấy tinh thần thi đấu hào hứng.

## Mở màn bằng pickleball
PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, phát biểu khai mạc. Ngay sau đó là các trận chung kết pickleball đôi nam – nữ và đôi nam với nhiều pha bóng đẹp.

Theo ban tổ chức, giải nhằm nâng cao đời sống tinh thần, rèn luyện sức khỏe và thắt chặt tinh thần đoàn kết trong toàn Phân hiệu.',
 'Ban biên tập tổng hợp', array['Thể thao','Pickleball']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_132.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-23 10:36:00+07', '2026-11-23 10:36:00+07'),
('ngay-van-hoa-viet-nam-24-11', 'clb-doan-hoi', 'Ngày Văn hóa Việt Nam 24/11: tôn vinh bản sắc trong giảng đường',
 'Học viện Tài chính tổ chức nhiều hoạt động văn hóa, trong đó có màn múa tập thể “Vũ điệu kết đoàn” của thầy cô và sinh viên.',
 'Hướng tới Ngày Văn hóa Việt Nam 24/11, Học viện Tài chính tổ chức chuỗi hoạt động tôn vinh giá trị văn hóa dân tộc và xây dựng văn hóa học đường.

## Những hoạt động nổi bật
- Màn múa tập thể “Vũ điệu kết đoàn” của đại biểu, thầy cô và sinh viên tại lễ kỷ niệm chung các ngày 18/11, 20/11 và 24/11.
- Con đường văn hóa với các trò chơi dân gian.
- Sinh viên mặc trang phục của các dân tộc anh em.

## Văn hóa trong môi trường đại học
Cộng đồng Học viện gồm thầy cô và sinh viên đến từ nhiều vùng miền, nhiều dân tộc. Theo Học viện, văn hóa học đường được vun đắp từ truyền thống tôn sư trọng đạo, tinh thần hiếu học và cách ứng xử văn minh trong từng hoạt động.',
 'Ban biên tập tổng hợp', array['Văn hóa','Văn nghệ']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_136.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-23 01:31:00+07', '2026-11-23 01:31:00+07'),
('giai-the-thao-ngay-dau-tien', 'clb-doan-hoi', 'Ngày thi đấu đầu tiên: kéo co, tiếp sức và pickleball',
 'Chiều 16/11, giải thể thao cán bộ, viên chức và sinh viên Phân hiệu chính thức khởi tranh với ba nội dung sôi nổi.',
 'Chiều 16/11/2026, giải thể thao dành cho cán bộ, viên chức, sinh viên và người học của Phân hiệu chính thức khởi tranh, hướng tới Ngày Nhà giáo Việt Nam 20/11.

## Ba nội dung mở màn
- Kéo co giữa các đội.
- Chạy tiếp sức 200m nam – nữ và 200m nữ – nữ.
- Pickleball đôi nam – nữ giữa sinh viên và cán bộ, giảng viên.

## Không khí sân đấu
Khuôn viên Phân hiệu rộn ràng từ đầu giờ chiều. Phần kéo co diễn ra kịch tính nhờ sự phối hợp và quyết tâm của các đội, còn pickleball cho thấy môn thể thao này đang ngày càng được yêu thích trong trường.

Giải tiếp tục với lễ khai mạc chính thức và các trận chung kết vào chiều 18/11.',
 'Ban biên tập tổng hợp', array['Thể thao','Pickleball']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_130.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-16 05:45:00+07', '2026-11-16 05:45:00+07'),
('lien-chi-doan-phan-hieu', 'clb-doan-hoi', 'Liên chi đoàn Phân hiệu: kết nối sức trẻ, lấy sinh viên làm trung tâm',
 'Giới thiệu vai trò, sứ mệnh và định hướng hoạt động của Liên chi đoàn Phân hiệu nhiệm kỳ 2026–2027.',
 'Liên chi đoàn Phân hiệu được thành lập và chỉ định Ban Chấp hành nhiệm kỳ 2026–2027. PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, và TS. Phạm Minh Việt, Phó Giám đốc, trao quyết định.

## Vai trò
Liên chi đoàn là nơi tập hợp, định hướng và phát huy sức trẻ của sinh viên, với phương châm lấy sinh viên làm trung tâm và lấy sự trưởng thành của đoàn viên làm thước đo hiệu quả.

## Định hướng sắp tới
- Đổi mới cách giáo dục chính trị, truyền thống theo hướng gần gũi, dùng nền tảng số và hình thức tương tác.
- Đẩy mạnh học tập và nghiên cứu khoa học: tọa đàm, cuộc thi chuyên môn, kết nối chuyên gia và doanh nghiệp; khuyến khích dùng AI có trách nhiệm.
- Phát triển các câu lạc bộ theo hướng chuyên nghiệp, có kế hoạch hoạt động theo từng học kỳ.

Tinh thần Liên chi đoàn chọn cho tuổi trẻ Phân hiệu: “Bản lĩnh – Tiên phong – Sáng tạo – Cống hiến”.',
 'Ban biên tập tổng hợp', array['Đoàn - Hội','CLB']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_125.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-14 05:05:00+07', '2026-11-14 05:05:00+07'),
('ra-mat-lien-chi-doan-5-clb', 'clb-doan-hoi', 'Ra mắt Liên chi đoàn và 5 câu lạc bộ sinh viên của Phân hiệu',
 'Chiều 09/11, Phân hiệu công bố quyết định thành lập Liên chi đoàn, 5 câu lạc bộ trực thuộc và giao nhiệm vụ nghiên cứu khoa học cho sinh viên.',
 'Chiều 09/11/2026, Phân hiệu tổ chức hội nghị công bố quyết định thành lập Liên chi đoàn, các câu lạc bộ trực thuộc và giao nhiệm vụ nghiên cứu khoa học cho sinh viên. Đây là bước mở đầu cho phong trào sinh viên tại Phân hiệu.

## 5 câu lạc bộ đầu tiên
- CLB Sinh viên Nghiên cứu khoa học
- CLB Văn nghệ – Thể thao
- CLB Kế toán – Kiểm toán
- CLB AI – Truyền thông
- CLB Tài chính – Ngân hàng

## Ban Chấp hành Liên chi đoàn
Ban Chấp hành gồm 9 thành viên ra mắt tại hội nghị. Tham dự có PGS.TS Vũ Văn Ninh (Giám đốc Phân hiệu), TS. Phạm Minh Việt (Phó Giám đốc) và ThS. Trần Thị Hương (giảng viên khoa Kế toán – Quản lý).

Bạn quan tâm câu lạc bộ nào? Hãy theo dõi fanpage Phân hiệu để cập nhật thông báo tuyển thành viên.',
 'Ban biên tập tổng hợp', array['CLB','Đoàn - Hội','NCKH']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_113.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-10 08:42:00+07', '2026-11-10 08:42:00+07'),
('chu-nhat-xanh-ky-tuc-xa', 'clb-doan-hoi', '“Chủ nhật Xanh”: sinh viên cùng làm đẹp ký túc xá',
 'Mỗi sáng Chủ nhật, sinh viên ở ký túc xá Phân hiệu cùng dọn dẹp, phân loại rác và chăm cây với khẩu hiệu “Ký túc xá là nhà – sinh viên là chủ”.',
 'Phong trào “Chủ nhật Xanh” được duy trì vào sáng Chủ nhật hằng tuần tại ký túc xá Phân hiệu, với khẩu hiệu “Ký túc xá là nhà – sinh viên là chủ”.

## Những việc nhỏ mỗi tuần
- Quét dọn hành lang, cầu thang và khu sinh hoạt chung.
- Thu gom, phân loại rác thải.
- Chăm sóc cây xanh, sắp xếp lại khuôn viên.

## Ý nghĩa
Những việc này không cần nhiều công sức hay kinh phí, nhưng tạo ra không gian sống sạch, thoáng và thân thiện. Điều đáng quý nhất là tinh thần tự giác: sinh viên xem ký túc xá như ngôi nhà thứ hai và tự tay giữ gìn nó.',
 'Ban biên tập tổng hợp', array['Tình nguyện','Môi trường']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_110.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-01 11:15:00+07', '2026-11-01 11:15:00+07'),
('kham-suc-khoe-cq64', 'clb-doan-hoi', 'Khám sức khỏe đầu khóa cho sinh viên CQ64',
 'Chiều 23/9, Phân hiệu phối hợp Bệnh viện Lê Văn Việt khám sức khỏe cho tân sinh viên ngay tại trường.',
 'Chiều 23/9/2026, Phân hiệu phối hợp cùng Bệnh viện Lê Văn Việt tổ chức khám sức khỏe đầu năm cho sinh viên CQ64 ngay trong khuôn viên trường.

## Các hạng mục khám
- Đo huyết áp, chiều cao, cân nặng.
- Xét nghiệm máu cơ bản.
- Kiểm tra thị lực, tim mạch, tai – mũi – họng, răng hàm mặt.
- Tư vấn dinh dưỡng và thói quen sinh hoạt.

## Vì sao cần khám đầu khóa
Khám sớm giúp phát hiện và phòng ngừa các vấn đề sức khỏe tiềm ẩn, đồng thời giúp sinh viên có kế hoạch ăn uống, nghỉ ngơi hợp lý để học tập lâu dài.',
 'Ban biên tập tổng hợp', array['Tân sinh viên','Sức khỏe']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_89.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-09-29 11:02:00+07', '2026-09-29 11:02:00+07'),
('hoc-bong-thap-sang-duong-que', 'clb-doan-hoi', 'Trao học bổng và bàn giao công trình “Thắp sáng đường quê hương”',
 'Ngày 18/9, Học viện Tài chính cùng Tỉnh đoàn và chính quyền địa phương trao học bổng cho học sinh khó khăn và bàn giao hệ thống đèn đường ở xã Vĩnh Xuân, Trà Côn.',
 'Ngày 18/9/2026, Ban Thường vụ Tỉnh đoàn phối hợp với Học viện Tài chính và chính quyền địa phương trao học bổng cho học sinh có hoàn cảnh khó khăn tại hai xã Vĩnh Xuân và Trà Côn.

## Tiếp sức đến trường
Những suất học bổng vừa hỗ trợ vật chất, vừa động viên các em tiếp tục cố gắng trong học tập và giảm bớt gánh nặng cho gia đình.

## Thắp sáng đường quê
Cùng ngày, công trình thanh niên “Thắp sáng đường quê hương” được bàn giao cho địa phương. Các tuyến đường ấp có thêm hệ thống đèn điện, giúp người dân đi lại an toàn hơn vào ban đêm và góp phần xây dựng nông thôn mới. NGƯT.PGS.TS Nguyễn Đào Tùng cùng đoàn công tác của Học viện trực tiếp trao công trình.',
 'Ban biên tập tổng hợp', array['Tình nguyện','Học bổng']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_88.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-09-29 10:08:00+07', '2026-09-29 10:08:00+07'),
('khai-giang-2026-2027', 'clb-doan-hoi', 'Phân hiệu hòa chung Lễ khai giảng năm học 2026–2027',
 'Sáng 05/9, cán bộ, giảng viên và sinh viên theo dõi Lễ khai giảng toàn quốc tại điểm cầu Phân hiệu.',
 'Sáng 05/9/2026, Phân hiệu Học viện Tài chính tại TP.HCM tham dự Lễ khai giảng năm học 2026–2027 toàn quốc qua điểm cầu tại trường.

## Không khí tại điểm cầu
Cán bộ, giảng viên và sinh viên cùng theo dõi chương trình trong không khí trang trọng mà vẫn đầy hứng khởi của ngày đầu năm học.

## Thông điệp năm học
Từ điểm cầu TP.HCM, tinh thần “Đổi mới – Sáng tạo – Hội nhập – Phát triển” được gửi tới từng thầy cô và sinh viên. Với khóa sinh viên đầu tiên của Phân hiệu, đây là lễ khai giảng đầu tiên trên giảng đường đại học.',
 'Ban biên tập tổng hợp', array['Tân sinh viên','Sự kiện']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_78.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-09-05 10:47:00+07', '2026-09-05 10:47:00+07'),
('le-nhap-hoc-khoa-64', 'clb-doan-hoi', 'Lễ nhập học của sinh viên chính quy Khóa 64',
 'Ngày 23/8 tại Hội trường A, tân sinh viên Khóa 64 chính thức bắt đầu hành trình tại Phân hiệu Học viện Tài chính ở TP.HCM.',
 'Ngày 23/8/2026, Phân hiệu tổ chức Lễ nhập học cho sinh viên chính quy Khóa 64 tại Hội trường A, với sự tham dự của lãnh đạo Phân hiệu, cán bộ, giảng viên, tân sinh viên và phụ huynh.

## Đón tiếp chu đáo
Ngay từ đầu giờ, các bộ phận phối hợp hướng dẫn thủ tục để tân sinh viên hoàn tất hồ sơ nhanh và làm quen với môi trường mới.

## Lời nhắn gửi
Lãnh đạo Phân hiệu chúc mừng các bạn trở thành thành viên của cộng đồng Học viện Tài chính và nhắn nhủ rằng bậc đại học đòi hỏi không chỉ tích lũy kiến thức, mà còn chủ động hình thành phương pháp học, bản lĩnh nghề nghiệp và khả năng thích ứng.

Cùng ngày, tân sinh viên còn được dự tọa đàm định hướng nghề nghiệp với chuyên gia ngân hàng, logistics, kế toán và công nghệ.',
 'Ban biên tập tổng hợp', array['Tân sinh viên','Sự kiện']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_71.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-08-23 07:18:00+07', '2026-08-23 07:18:00+07'),
('bao-cao-thuc-te-5-hai-quan-logistics', 'kien-tap', 'Báo cáo thực tế số 5: gặp chuyên gia Hải quan và Logistics',
 'Đại diện Chi cục Hải quan khu vực II và Giám đốc điều hành Terra Logistics chia sẻ về nghề, khép lại chuỗi 5 buổi báo cáo thực tế.',
 'Buổi báo cáo thực tế số 5 với chủ đề “Hải quan và Logistics” khép lại chuỗi 5 buổi báo cáo thực tế của Phân hiệu trong học kỳ này.

## Khách mời
- Ông Đinh Đức Giang, đại diện Chi cục Hải quan khu vực II.
- Ông Võ Thanh Tùng, Giám đốc điều hành Công ty TNHH Terra Logistics.

Về phía Phân hiệu có TS. Phạm Minh Việt (Phó Giám đốc), PGS.TS Nguyễn Thế Anh (Chủ tịch Công đoàn) và ThS. Trần Thị Hương (Bí thư Liên chi đoàn).

## Sinh viên học được gì
- Về hải quan: quy trình làm thủ tục, ứng dụng công nghệ thông tin trong quản lý, quy định với hàng hóa xuất nhập khẩu và yêu cầu năng lực của người làm nghề.
- Về logistics: hoạt động của một doanh nghiệp logistics, vai trò của logistics trong nền kinh tế và mối liên hệ chặt chẽ giữa logistics với hải quan.

Cuối buổi, sinh viên giao lưu, đặt câu hỏi trực tiếp với hai khách mời.',
 'Ban biên tập tổng hợp', array['Báo cáo thực tế','Logistics','Hải quan']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_127.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-14 05:40:00+07', '2026-11-14 05:40:00+07'),
('ngay-hoi-tuyen-dung-2026', 'kien-tap', 'Ngày hội tuyển dụng và Văn hóa nghề nghiệp 2026',
 'Học viện Tài chính tổ chức ngày hội kết nối sinh viên với doanh nghiệp trong chuỗi hoạt động tháng 11, kèm lời khuyên để chuẩn bị đi tìm việc.',
 'Trong chuỗi hoạt động tháng 11/2026, Học viện Tài chính tổ chức Ngày hội tuyển dụng và Văn hóa nghề nghiệp, cầu nối giữa nhà trường, doanh nghiệp và sinh viên.

## Doanh nghiệp cần gì ở sinh viên
Ngoài bằng cấp và điểm số, nhà tuyển dụng quan tâm đến khả năng vận dụng kiến thức, tư duy phân tích, giao tiếp, làm việc nhóm, giải quyết vấn đề và sử dụng công nghệ.

## Chuẩn bị trước khi đến ngày hội
- Chuẩn bị hồ sơ xin việc phù hợp với vị trí muốn ứng tuyển.
- Tìm hiểu trước về doanh nghiệp và yêu cầu công việc.
- Chuẩn bị sẵn vài câu hỏi để trao đổi với nhà tuyển dụng.
- Đầu tư ngoại ngữ, kỹ năng số và tư duy phản biện.

Theo bài viết, giảng đường là nơi khởi đầu tri thức, còn sự chủ động của người học là chìa khóa mở ra cơ hội nghề nghiệp.',
 'Ban biên tập tổng hợp', array['Tuyển dụng','Hướng nghiệp']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_123.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-13 01:56:00+07', '2026-11-13 01:56:00+07'),
('bao-cao-thuc-te-4-ke-toan-kiem-toan', 'kien-tap', 'Báo cáo thực tế số 4: nghề Kế toán – Kiểm toán nhìn từ người trong cuộc',
 'Ông Nguyễn Ngọc Thắng, Giám đốc Công ty TNHH Kiểm toán T.L.C, chia sẻ đặc thù công việc, yêu cầu chuyên môn và kỹ năng cần có.',
 'Đằng sau mỗi báo cáo tài chính là câu chuyện về hoạt động kinh doanh và trách nhiệm nghề nghiệp. Đó là tinh thần của buổi báo cáo thực tế số 4, chủ đề “Kế toán – Kiểm toán”.

## Báo cáo viên
Ông Nguyễn Ngọc Thắng, Giám đốc Công ty TNHH Kiểm toán T.L.C, cùng cán bộ của công ty. Về phía Phân hiệu có PGS.TS Vũ Văn Ninh, TS. Phạm Minh Việt, PGS.TS Nguyễn Thế Anh và ThS. Trần Thị Hương.

## Nội dung chính
- Đặc thù công việc của kế toán và kiểm toán viên.
- Yêu cầu chuyên môn và kỹ năng sinh viên cần chuẩn bị.
- Cơ hội nghề nghiệp trong lĩnh vực kiểm toán.

Phần hỏi đáp diễn ra sôi nổi. Những bạn có câu hỏi hay được công ty tặng quà.',
 'Ban biên tập tổng hợp', array['Báo cáo thực tế','Kế toán','Kiểm toán']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_118.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-11 05:18:00+07', '2026-11-11 05:18:00+07'),
('bao-cao-thuc-te-3-ai-chuyen-doi-so', 'kien-tap', 'Báo cáo thực tế số 3: AI và chuyển đổi số trong doanh nghiệp',
 'ThS. Nguyễn Việt Cường, Trưởng phòng AI và Chuyển đổi số của Công ty Việt Phát, giúp sinh viên bắt nhịp xu hướng công nghệ mới.',
 'Sáng 09/11/2026, Phân hiệu tổ chức buổi báo cáo thực tế số 3, chủ đề “AI và Chuyển đổi số”. Báo cáo viên là ThS. Nguyễn Việt Cường, Trưởng phòng AI và Chuyển đổi số, Công ty Cổ phần Thiết kế Xây dựng Việt Phát.

## Lời mở đầu của Giám đốc Phân hiệu
PGS.TS Vũ Văn Ninh nhấn mạnh việc đưa kiến thức thực tiễn vào đào tạo, nhất là khi AI đang thay đổi thị trường lao động. Thầy khuyến khích sinh viên chủ động cập nhật kiến thức, đổi mới tư duy và học tập suốt đời.

## Nội dung chính
- Vai trò của AI trong nền kinh tế số và những thay đổi trong quản lý, vận hành doanh nghiệp.
- Các giải pháp chuyển đổi số giúp tối ưu quy trình và nâng cao năng lực cạnh tranh.
- Cách dùng AI trong học tập và công việc một cách hiệu quả, chủ động và có trách nhiệm.

Sinh viên đặt nhiều câu hỏi về tình huống ứng dụng AI thực tế, kỹ năng cần có trong thời đại số và các cơ hội nghề nghiệp mới.',
 'Ban biên tập tổng hợp', array['Báo cáo thực tế','AI','Chuyển đổi số']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_115.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-10 10:11:00+07', '2026-11-10 10:11:00+07'),
('bao-cao-thuc-te-1-ngan-hang', 'kien-tap', 'Báo cáo thực tế số 1: nghề ngân hàng qua chia sẻ của VietinBank Thủ Đức',
 'Ba cán bộ VietinBank Chi nhánh Thủ Đức giới thiệu các vị trí phổ biến trong ngân hàng và hành trang sinh viên cần chuẩn bị từ năm nhất.',
 'Sáng 05/11/2026, Phân hiệu mở đầu chuỗi báo cáo thực tế với buổi 01, chủ đề “Lĩnh vực Ngân hàng”, cùng đại diện Ngân hàng TMCP Công Thương Việt Nam (VietinBank) Chi nhánh Thủ Đức.

## Báo cáo viên
- Bà Phan Thị Trang, Phó Trưởng phòng Khách hàng doanh nghiệp.
- Ông Đỗ Quang Sinh, Trưởng phòng Giao dịch Hiệp Phú.
- Bà Trần Thị Thu Hà, cán bộ phòng Bán lẻ.

## Nội dung chính
Bà Phan Thị Trang giới thiệu các vị trí công việc phổ biến trong ngân hàng, kỹ năng cần có trong môi trường chuyên nghiệp và kinh nghiệm từ thực tế công tác. Nhờ vậy, sinh viên hình dung được mình muốn đảm nhận vị trí nào sau khi ra trường để đặt mục tiêu học tập ngay từ năm nhất.

Phần hỏi đáp sôi nổi với nhiều câu hỏi về nghiệp vụ ngân hàng, kỹ năng nghề nghiệp và cơ hội phát triển trong ngành.',
 'Ban biên tập tổng hợp', array['Báo cáo thực tế','Ngân hàng']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_112.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-05 03:50:00+07', '2026-11-05 03:50:00+07'),
('hoi-doanh-nghiep-tang-nhon-phu', 'kien-tap', 'Phân hiệu kết nối Hội Doanh nghiệp phường Tăng Nhơn Phú',
 'Chiều 23/9, Phân hiệu dự hội nghị gặp gỡ doanh nghiệp nhân 1 năm thành lập Hội Doanh nghiệp phường, mở rộng mạng lưới đối tác cho sinh viên.',
 'Chiều 23/9/2026, nhân dịp kỷ niệm 1 năm thành lập Hội Doanh nghiệp phường Tăng Nhơn Phú, Phân hiệu tham dự hội nghị gặp gỡ doanh nghiệp do UBND phường tổ chức. TS. Phạm Minh Việt, Phó Giám đốc Phân hiệu, dự và giao lưu cùng các doanh nghiệp trên địa bàn.

## Vì sao điều này liên quan đến sinh viên
Kết nối với doanh nghiệp quanh trường là cơ sở để hai bên trao đổi nhu cầu nhân lực, phối hợp đào tạo, nghiên cứu và mở thêm cơ hội tham quan, kiến tập, thực tập cho sinh viên.

## Điểm mới
Tại hội nghị, Hội Doanh nghiệp phường ra mắt văn phòng trên đường Hồ Thị Tư, cùng phường Tăng Nhơn Phú với cơ sở của Phân hiệu.',
 'Ban biên tập tổng hợp', array['Doanh nghiệp','Hợp tác']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_101.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-10-24 03:26:00+07', '2026-10-24 03:26:00+07'),
('toa-dam-nghe-nghiep-ngay-nhap-hoc', 'kien-tap', 'Tọa đàm nghề nghiệp ngay trong ngày nhập học Khóa 64',
 'Chuyên gia từ Agribank, ICD Tân Cảng Sóng Thần, Kế toán Đồng Hưng và TADA LABS chia sẻ cơ hội nghề nghiệp tài chính, kế toán, kiểm toán trong kỷ nguyên số.',
 'Sáng 23/8/2026, ngay sau khi hoàn tất thủ tục nhập học, tân sinh viên Khóa 64 dự tọa đàm “Cơ hội và triển vọng nghề nghiệp lĩnh vực Tài chính, Kế toán, Kiểm toán trong kỷ nguyên số”.

## Diễn giả
- Ông Hồ Viết Đông Lâm, Phó Giám đốc Agribank Chi nhánh TP.HCM.
- Ông Đỗ Thanh Tùng, Phó Trưởng phòng Kế hoạch kinh doanh, Công ty CP ICD Tân Cảng Sóng Thần.
- Ông Chung Thành Tiến, Chủ tịch HĐTV Công ty TNHH Dịch vụ Kế toán Đồng Hưng.
- Ông Hà Vĩnh Phú, Giám đốc Công ty TNHH TADA LABS.

## Những điều đáng nhớ
- Ngân hàng cần người trẻ thích ứng nhanh với công nghệ, có tư duy dữ liệu và biết gắn kiến thức chuyên môn với quy trình số.
- Logistics mở ra nhiều cơ hội nhưng đòi hỏi nghiệp vụ, ngoại ngữ và khả năng làm việc trong môi trường quốc tế.
- Với kế toán – kiểm toán, AI tự động hóa nhiều việc lặp lại, nên người làm nghề cần chuyển từ thực hiện nghiệp vụ sang phân tích, kiểm soát và tạo giá trị.

Nội dung tọa đàm gắn với các chương trình tân sinh viên đang học, gồm Hải quan và Logistics (định hướng FIATA), Phân tích tài chính và Kiểm toán (định hướng ICAEW CFAB), Tài chính doanh nghiệp và Kế toán doanh nghiệp (định hướng ACCA).',
 'Ban biên tập tổng hợp', array['Hướng nghiệp','Tân sinh viên','Chuyển đổi số']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_73.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-08-24 06:48:00+07', '2026-08-24 06:48:00+07'),
('hop-tac-doanh-nghiep-cho-sinh-vien', 'kien-tap', 'Mở rộng hợp tác doanh nghiệp, xây hệ sinh thái đồng hành cùng sinh viên',
 'Ngay từ khi thành lập, Phân hiệu ký kết hợp tác với Agribank, Sagonap và nhiều đơn vị để mở thêm cơ hội tham quan, kiến tập và thực tập.',
 'Ngay sau khi được thành lập, Phân hiệu xác định hợp tác đối ngoại là một nhiệm vụ trọng tâm: mở rộng kết nối với doanh nghiệp, tổ chức nghề nghiệp và cơ quan quản lý để đào tạo gắn với thực tiễn.

## Một số đối tác
- Hợp tác chiến lược toàn diện với Agribank Chi nhánh TP.HCM.
- Hợp tác chiến lược với Công ty CP Giám định Thẩm định Sài Gòn (Sagonap).
- Làm việc với Trường Đại học Công nghệ Kỹ thuật TP.HCM.

## Sinh viên được gì
Doanh nghiệp không chỉ là nơi tuyển dụng mà còn cùng tham gia vào quá trình đào tạo. Các hoạt động dự kiến gồm tọa đàm chuyên đề, giao lưu doanh nhân, tham quan doanh nghiệp, kiến tập, thực tập và kết nối việc làm.',
 'Ban biên tập tổng hợp', array['Doanh nghiệp','Hợp tác','Kiến tập']::text[], 'https://phanhieuhcm.hvtc.edu.vn/x_41.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-07-03 06:54:00+07', '2026-07-03 06:54:00+07')
on conflict (id) do nothing;

-- Đồng bộ lại số tim, bình luận (an toàn khi chạy lại)
update public.posts p set
  likes    = (select count(*) from public.post_likes l where l.post_id = p.id),
  comments = (select count(*) from public.comments  c where c.post_id = p.id);
