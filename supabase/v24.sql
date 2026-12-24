-- =====================================================================
-- Sinh viên Thực tiễn: bản cập nhật v24
--   1. Thêm 6 bài mới tháng 12/2026 (tóm tắt từ website Phân hiệu, có ghi nguồn)
--   2. Bảng xếp hạng game "Hứng quà Giáng sinh" (bảng game_scores, hàm game_submit, game_top)
-- Cách dùng: chạy SAU schema.sql, v13.sql, v16.sql và v17.sql.
--   Supabase → SQL Editor → New query → dán toàn bộ file → Run.
-- Chạy lại nhiều lần vẫn an toàn (không xóa dữ liệu, không tạo trùng bài).
-- =====================================================================

-- ---------- 1. Bài mới ----------
insert into public.posts (id, cat, title, summary, body, author, tags, cover_url, source_url, source_name, published, created_at, updated_at) values
('tap-huan-pccc-cnch-2026', 'doi-song', 'Tập huấn phòng cháy, chữa cháy: sinh viên tự tay dùng bình chữa cháy',
 'Chiều 21/12/2026, cán bộ, bảo vệ và sinh viên Phân hiệu học kỹ năng phòng cháy, thoát nạn cùng cảnh sát PC07 và ghi nhớ nguyên tắc “3 phút an toàn”.',
 'Chiều 21/12/2026, Phân hiệu tổ chức huấn luyện, tập huấn phương án phòng cháy, chữa cháy (PCCC) và cứu nạn, cứu hộ (CNCH) năm 2026 cho viên chức, người lao động, lực lượng bảo vệ và sinh viên. Báo cáo viên là Đại úy Nguyễn Thái Luân, Phòng Cảnh sát PCCC và CNCH (PC07), Công an TP.HCM.

## Nguyên tắc “3 phút an toàn”
- 1 phút trước khi ra khỏi nhà.
- 1 phút trước khi đi ngủ.
- 1 phút trước khi rời nơi học tập, làm việc.

Mỗi lần dành một phút kiểm tra và tắt các thiết bị điện không dùng.

## Sinh viên được thực hành gì?
- Nhận diện nguy cơ cháy, nổ khi dùng điện và trong sinh hoạt hằng ngày, nhất là với sinh viên ở ký túc xá.
- Nhận biết mối nguy từ khói, khí độc và những lưu ý khi thoát nạn.
- Phân biệt các loại bình chữa cháy theo vật liệu cháy, rồi lần lượt tập thao tác tại khuôn viên trường.
- Quan sát cách xử lý tình huống cháy khí gas giả định.

Buổi tập huấn cũng nhắc mọi người giữ bình tĩnh, ưu tiên tính mạng và làm theo hướng dẫn của lực lượng chức năng. Bài này chỉ tóm tắt hoạt động, không thay cho hướng dẫn PCCC chính thức.',
 'Ban biên tập tổng hợp', array['Kỹ năng', 'An toàn', 'Ký túc xá']::text[], null, 'https://phanhieuhcm.hvtc.edu.vn/x_165.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-12-23T09:35:00+07:00', '2026-12-23T09:35:00+07:00'),
('tong-ket-cong-tac-phan-hieu-2026', 'doi-song', 'Phân hiệu tổng kết năm 2026: 121 sinh viên khóa đầu, 11 đơn vị hợp tác',
 'Hội nghị ngày 18/12/2026 nhìn lại năm hoạt động đầu tiên và đặt mục tiêu 2027: hoàn thành phòng máy tính, cải thiện ký túc xá, tăng quy mô tuyển sinh.',
 'Sáng 18/12/2026, tại Phòng Hội thảo B005, Phân hiệu tổ chức Hội nghị viên chức, người lao động và tổng kết công tác năm 2026, triển khai nhiệm vụ năm 2027. PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, trình bày báo cáo tổng kết.

## Năm 2026 qua những con số
- 121 sinh viên đại học chính quy khóa đầu tiên, thuộc 3 ngành và 5 chương trình chất lượng cao.
- 42 người học sau đại học tuyển trong đợt 2 năm 2026, gồm 36 nghiên cứu sinh và 6 học viên cao học.
- 5 buổi báo cáo thực tế cho sinh viên 5 chuyên ngành.
- Liên chi đoàn với 7 chi đoàn và 5 câu lạc bộ sinh viên.
- Trình ký thỏa thuận hợp tác với 11 đơn vị.

## Còn khó khăn gì?
Báo cáo nêu thẳng một số hạn chế: hai phòng máy tính, hạ tầng công nghệ thông tin, thiết bị dạy học và kết nối thư viện điện tử chưa hoàn tất; quy mô tuyển sinh còn khiêm tốn so với tiềm năng.

## Mục tiêu năm 2027 liên quan tới sinh viên
- Hoàn thành các phòng máy tính, nâng cấp hạ tầng công nghệ thông tin.
- Cải thiện cơ sở vật chất và ký túc xá.
- Nâng cao chất lượng đào tạo và quản lý người học.
- Tăng kết nối với doanh nghiệp, ngân hàng ở phía Nam.
- Phấn đấu tăng tối thiểu 100% quy mô tuyển sinh đại học chính quy so với năm 2026.',
 'Ban biên tập tổng hợp', array['Phân hiệu', 'Sự kiện', 'Số liệu']::text[], null, 'https://phanhieuhcm.hvtc.edu.vn/x_163.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-12-20T18:04:00+07:00', '2026-12-20T18:04:00+07:00'),
('hop-tac-gs-nazim-hussain', 'hoc-thuat', 'Học viện hợp tác nghiên cứu với GS. Nazim Hussain, sinh viên có thể tham gia nhóm',
 'Giáo sư từ Đại học Groningen (Hà Lan) sẽ chủ trì nhóm nghiên cứu về kế toán, quản trị công ty và phát triển bền vững trong giai đoạn 2027–2029.',
 'Học viện Tài chính ký hợp đồng hợp tác chuyên môn giai đoạn 2027–2029 với GS. Nazim Hussain, giảng viên cao cấp về kế toán bền vững và quản trị doanh nghiệp của Đại học Groningen (Hà Lan). PGS.TS Nguyễn Đào Tùng, Giám đốc Học viện, đại diện ký kết.

## Hợp đồng gồm những gì?
- Giáo sư chủ trì nhóm nghiên cứu về kế toán – kiểm toán, quản lý tài chính, quản trị công ty và phát triển bền vững.
- Hỗ trợ các nhóm nghiên cứu có thành viên là giảng viên, học viên và sinh viên: tìm dữ liệu, góp ý bản thảo, giới thiệu tạp chí và hội thảo quốc tế.
- Tham gia giảng dạy, hướng dẫn từ bậc cử nhân đến tiến sĩ theo phân công của Học viện.
- Hướng tới công bố trên tạp chí thuộc danh mục Web of Science hoặc Scopus.

Khoa Kế toán là đầu mối xây dựng kế hoạch hằng năm và kết nối người học tham gia.

## Chủ đề đáng tìm hiểu: “tẩy xanh”
Sau lễ ký, Giáo sư trình bày chuyên đề về minh bạch thông tin ESG, hành vi “tẩy xanh” và trái phiếu doanh nghiệp. Câu hỏi đặt ra: khi doanh nghiệp vừa phát hành trái phiếu vừa cam kết về môi trường, nhà đầu tư dựa vào bằng chứng nào để biết cam kết được thực hiện? Đây là gợi ý hay cho bạn nào đang tìm đề tài NCKH.',
 'Ban biên tập tổng hợp', array['NCKH', 'Hợp tác', 'ESG']::text[], null, 'https://phanhieuhcm.hvtc.edu.vn/x_164.html', 'Website Phân hiệu HVTC tại TP.HCM (nguồn: Khoa Kế toán)', true, '2026-12-21T09:55:00+07:00', '2026-12-21T09:55:00+07:00'),
('hop-tac-vien-cfa-2026', 'hoc-thuat', 'Học viện làm việc với Viện CFA: hướng tới đào tạo theo nội dung CFA từ năm 2027',
 'Ngày 11/12/2026, Học viện đề xuất lộ trình tham gia chương trình đối tác đại học của Viện CFA. Ba suất học bổng CFA được trao cho sinh viên.',
 'Ngày 11/12/2026, Học viện Tài chính làm việc với Viện CFA Hoa Kỳ và Smart Train Academy về đào tạo gắn với chứng chỉ nghề nghiệp quốc tế CFA. PGS.TS Nguyễn Đào Tùng, Giám đốc Học viện, chủ trì buổi làm việc.

## Học viện đề xuất
- Nghiên cứu lộ trình tham gia Chương trình đối tác đại học của Viện CFA (University Affiliation Program).
- Định hướng một số chương trình chính quy về tài chính doanh nghiệp, tài chính quốc tế, ngân hàng và bảo hiểm theo nội dung CFA, phấn đấu có chương trình đầu tiên từ năm 2027.
- Phối hợp phát triển giảng viên, học liệu, hội thảo và cuộc thi học thuật cho sinh viên.

Đây mới là đề xuất và định hướng. Kế hoạch cụ thể, bạn chờ thông báo chính thức của Học viện.

## Hội thảo và học bổng
Cùng ngày, hội thảo “Tương lai ngành Tài chính” thu hút hơn 200 sinh viên ba khoa Tài chính doanh nghiệp, Tài chính quốc tế và Ngân hàng – Bảo hiểm. Smart Train Academy trao 3 suất học bổng học CFA, mỗi suất trị giá 48.083.000 đồng.

## Kỹ năng được diễn giả nhấn mạnh
- Năng lực công nghệ và kỹ năng phân tích.
- Tư duy phản biện, khả năng thích ứng.
- Đạo đức nghề nghiệp và tinh thần học tập suốt đời.',
 'Ban biên tập tổng hợp', array['Chứng chỉ quốc tế', 'Hợp tác', 'Học bổng']::text[], null, 'https://phanhieuhcm.hvtc.edu.vn/x_160.html', 'Website Phân hiệu HVTC tại TP.HCM (nguồn: Ban Hợp tác quốc tế)', true, '2026-12-17T14:28:00+07:00', '2026-12-17T14:28:00+07:00'),
('thoi-hoa-lua-2026', 'clb-doan-hoi', '“Thời hoa lửa”: sinh viên Học viện nghe cựu chiến binh kể chuyện tuổi trẻ',
 'Ngày 15/12/2026, Học viện Tài chính tổ chức sinh hoạt chuyên đề nhân 80 năm Ngày Toàn quốc kháng chiến và 82 năm Ngày thành lập Quân đội nhân dân Việt Nam.',
 'Ngày 15/12/2026, Học viện Tài chính tổ chức lễ kỷ niệm kết hợp sinh hoạt chuyên đề “Thời hoa lửa”, nhân 80 năm Ngày Toàn quốc kháng chiến (19/12), 82 năm Ngày thành lập Quân đội nhân dân Việt Nam và 37 năm Ngày hội Quốc phòng toàn dân (22/12).

## Những người kể chuyện
- Thiếu tướng, GS.TS, NGND Nguyễn Văn Tài.
- Thiếu tướng Nguyễn Công Sơn.
- Đại tá Lê Tiến Hạt.
- Đại tá Nguyễn Đức Nghinh.
- TS.BS Đàm Duy Thiên.

Qua phim tư liệu và lời kể của nhân chứng, sinh viên hiểu thêm về những người lính trẻ từng gác lại giảng đường để lên đường, rồi đặt câu hỏi giao lưu trực tiếp với khách mời.

## Thông điệp gửi sinh viên
PGS.TS Nguyễn Đào Tùng, Giám đốc Học viện, nhắn rằng thế hệ hôm nay có “trận địa” riêng trên giảng đường, trong nghiên cứu và trong công việc. Với sinh viên tài chính, kế toán, lòng yêu nước còn thể hiện ở sự trung thực trong từng con số và sự liêm chính trong mỗi quyết định.',
 'Ban biên tập tổng hợp', array['Đoàn - Hội', 'Truyền thống', 'Sự kiện']::text[], null, 'https://phanhieuhcm.hvtc.edu.vn/x_158.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-12-16T16:16:00+07:00', '2026-12-16T16:16:00+07:00'),
('hoi-nghi-hoi-doanh-nghiep-tang-nhon-phu-12-2026', 'kien-tap', 'Phân hiệu tìm thêm nơi kiến tập, thực tập qua Hội Doanh nghiệp Tăng Nhơn Phú',
 'Chiều 08/12/2026, Giám đốc Phân hiệu dự hội nghị Ban Chấp hành Hội Doanh nghiệp phường, mở thêm kênh tham quan, kiến tập và thực tập gần trường.',
 'Chiều 08/12/2026, PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, dự Hội nghị Ban Chấp hành Hội Doanh nghiệp phường Tăng Nhơn Phú mở rộng lần thứ IV, tổ chức tại Agribank Chi nhánh 9.

## Vì sao sinh viên nên quan tâm?
Theo Phân hiệu, quan hệ với doanh nghiệp quanh trường giúp mở rộng nơi tiếp nhận sinh viên tham quan, kiến tập và thực tập. Doanh nghiệp cũng có dịp giới thiệu nhu cầu tuyển dụng và góp ý về kỹ năng mà người học cần.

## Hội nghị bàn gì?
- Đánh giá hoạt động của Hội năm 2026 và chương trình công tác năm 2027.
- Tiếp tục phát triển “Cafe Doanh nhân Tăng Nhơn Phú”, nơi doanh nghiệp gặp gỡ, chia sẻ kinh nghiệm.
- Hoạt động an sinh xã hội, trong đó có sáng kiến lập bếp ăn từ thiện.

Hiện bài gốc chưa công bố đợt tuyển thực tập cụ thể. Khi có thông báo, tin sẽ hiện ở Bảng tin.',
 'Ban biên tập tổng hợp', array['Doanh nghiệp', 'Hợp tác', 'Thực tập']::text[], null, 'https://phanhieuhcm.hvtc.edu.vn/x_157.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-12-15T14:10:00+07:00', '2026-12-15T14:10:00+07:00')
on conflict (id) do nothing;

-- ---------- 2. Bảng xếp hạng ----------
-- Mỗi tài khoản giữ một dòng: điểm cao nhất. Không ai đọc, ghi trực tiếp; chỉ đi qua hai hàm bên dưới.
create table if not exists public.game_scores (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  best       integer not null check (best between 0 and 9999),
  plays      integer not null default 1 check (plays > 0),
  updated_at timestamptz not null default now()
);
create index if not exists game_scores_best_idx on public.game_scores (best desc, updated_at);
alter table public.game_scores enable row level security;
revoke all on public.game_scores from anon, authenticated;

-- Ghi điểm: cần đăng nhập, mỗi lượt cách nhau ít nhất 15 giây, chỉ giữ điểm cao nhất. Trả về điểm cao nhất.
create or replace function public.game_submit(p_score integer)
returns integer
language plpgsql volatile security definer set search_path = public
as $$
declare v integer; last timestamptz;
begin
  if auth.uid() is null then raise exception 'login_required' using errcode = '42501'; end if;
  if p_score is null or p_score < 0 or p_score > 9999 then raise exception 'bad_score' using errcode = '22023'; end if;
  select updated_at into last from public.game_scores where user_id = auth.uid();
  if last is not null and last > now() - interval '15 seconds' then raise exception 'too_fast' using errcode = 'P0001'; end if;
  insert into public.game_scores (user_id, best) values (auth.uid(), p_score)
  on conflict (user_id) do update
    set best = greatest(public.game_scores.best, excluded.best), plays = public.game_scores.plays + 1, updated_at = now()
  returning best into v;
  return v;
end $$;

-- 10 điểm cao nhất. Tên hiển thị lấy từ tài khoản, chỉ gồm tên và chữ cái đầu của họ (ví dụ "An N.").
create or replace function public.game_top()
returns table (rank bigint, name text, best integer, mine boolean)
language sql stable security definer set search_path = public
as $$
  select row_number() over (order by g.best desc, g.updated_at),
         case when n.w is null then 'Sinh viên'
              when array_length(n.w, 1) = 1 then left(n.w[1], 20)
              else left(n.w[array_length(n.w, 1)], 20) || ' ' || upper(left(n.w[1], 1)) || '.' end,
         g.best, coalesce(g.user_id = auth.uid(), false)
  from public.game_scores g
  join auth.users u on u.id = g.user_id
  cross join lateral (select regexp_split_to_array(nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''), '\s+') as w) n
  order by g.best desc, g.updated_at
  limit 10
$$;

revoke execute on function public.game_submit(integer) from public, anon;
revoke execute on function public.game_top() from public;
grant execute on function public.game_submit(integer) to authenticated;
grant execute on function public.game_top() to anon, authenticated;
