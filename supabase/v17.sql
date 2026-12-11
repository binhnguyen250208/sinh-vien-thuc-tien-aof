-- =====================================================================
-- Sinh viên Thực tiễn: bản cập nhật v17
--   1. Thêm chuyên mục mới "Đời sống sinh viên" (doi-song) cho bài viết và bài gửi
--   2. Chuyển 4 bài về nhập học, khai giảng, sức khỏe, ký túc xá sang chuyên mục mới
--   3. Thêm 5 bài mới tóm tắt từ website Phân hiệu (có ghi nguồn, ảnh bìa lấy từ bài gốc)
-- Cách dùng: chạy SAU schema.sql, v13.sql và v16.sql.
--   Supabase → SQL Editor → New query → dán toàn bộ file → Run.
-- Chạy lại nhiều lần vẫn an toàn (không xóa dữ liệu, không tạo trùng bài).
-- =====================================================================

-- ---------- 1. Cho phép chuyên mục doi-song ----------
do $$
declare r record;
begin
  for r in
    select c.conrelid::regclass as t, c.conname
    from pg_constraint c
    where c.contype = 'c'
      and c.conrelid in ('public.posts'::regclass, 'public.submissions'::regclass)
      and pg_get_constraintdef(c.oid) like '%cat%hoc-thuat%'
  loop
    execute format('alter table %s drop constraint %I', r.t, r.conname);
  end loop;
end $$;
alter table public.posts       add constraint posts_cat_check
  check (cat in ('hoc-thuat', 'clb-doan-hoi', 'kien-tap', 'doi-song'));
alter table public.submissions add constraint submissions_cat_check
  check (cat in ('hoc-thuat', 'clb-doan-hoi', 'kien-tap', 'doi-song'));

-- ---------- 2. Chuyển bài sang chuyên mục Đời sống sinh viên ----------
update public.posts set cat = 'doi-song'
 where id in ('chu-nhat-xanh-ky-tuc-xa', 'kham-suc-khoe-cq64', 'khai-giang-2026-2027', 'le-nhap-hoc-khoa-64')
   and cat <> 'doi-song';

-- ---------- 3. 5 bài mới (bài đã có cùng đường dẫn được giữ nguyên) ----------
insert into public.posts (id, cat, title, summary, body, author, tags, cover_url, source_url, source_name, published, created_at, updated_at) values
('tong-ket-tinh-nguyen-he-2026', 'clb-doan-hoi', 'Tổng kết Chiến dịch Thanh niên tình nguyện hè 2026: 18 đội hình, 607 tình nguyện viên',
 'Đoàn Thanh niên – Hội Sinh viên Học viện Tài chính tổng kết chiến dịch “Đưa Tài Chính đi muôn nơi” tại 11 tỉnh, thành phố, có công trình “Thắp sáng đường quê” ở Vĩnh Long.',
 'Chiều 19/11/2026, tại hội trường D201, cơ sở 69 Đức Thắng (Hà Nội), Đoàn Thanh niên – Hội Sinh viên Học viện Tài chính tổ chức hội nghị tổng kết Chiến dịch Thanh niên tình nguyện hè 2026 với thông điệp “Đưa Tài Chính đi muôn nơi”.

## Chiến dịch qua những con số
- 18 đội hình tình nguyện với 607 tình nguyện viên.
- Hoạt động tại 11 tỉnh, thành phố trên cả nước.
- Tổng nguồn lực huy động khoảng 492 triệu đồng, chưa tính chi phí đi lại, lưu trú và sinh hoạt của tình nguyện viên.

## Những phần việc tiêu biểu
Các đội hình tập trung vào việc thiết thực cho địa phương: thắp sáng đường tuần tra biên giới ở Lạng Sơn, thắp sáng đường nông thôn mới ở xã Trà Côn (Vĩnh Long), làm đường hoa, tủ sách, sân chơi thể thao, trồng cây, lắp máy lọc nước và trao quà cho gia đình chính sách, học sinh khó khăn. Năm nay chiến dịch mở rộng địa bàn xuống miền Nam, với các hoạt động tại Vĩnh Long.

## Khen thưởng
- Cấp Trung ương: Hội Sinh viên Học viện và 2 cá nhân.
- Cấp Thành phố: 4 tập thể và 21 cá nhân.
- Cấp Đoàn Thanh niên – Hội Sinh viên Học viện: 13 tập thể và 42 cá nhân.

## Phát động Chiến dịch Mùa Xuân 2027
Hội nghị cũng phát động Chiến dịch Thanh niên tình nguyện Mùa Xuân 2027 với các chương trình “Kết nối sức trẻ” tại xã biên giới Lóng Phiên (Sơn La), “Xuân Yêu thương – Cùng về quê hương”, “Khăn ấm tình thương 2027”, “Đông Yêu thương 2027” và chương trình đón Tết “Sum vầy 2027”.

Phát biểu tại hội nghị, TS. Nguyễn Văn Bình, Phó Giám đốc Học viện, cho rằng điều đáng quý nhất của chiến dịch là sự trưởng thành của mỗi sinh viên khi rời giảng đường, cùng ăn, cùng ở, cùng làm với người dân; các hoạt động tới cần đi vào chiều sâu, bền vững và luôn đặt an toàn của sinh viên lên hàng đầu.',
 'Ban biên tập tổng hợp', array['Tình nguyện', 'Đoàn - Hội', 'Mùa hè xanh']::text[], 'https://phanhieuhcm.hvtc.edu.vn/Uploads/TinTuc/2026/12/2/CDTNTNH%203_d8d02584_20261202105051.jpg', 'https://phanhieuhcm.hvtc.edu.vn/x_148.html', 'Website Phân hiệu HVTC tại TP.HCM (tin của Đoàn Thanh niên Học viện)', true, '2026-12-02T10:52:00+07:00', '2026-12-02T10:52:00+07:00'),
('le-cong-bo-thanh-lap-phan-hieu', 'doi-song', 'Lễ công bố Quyết định thành lập Phân hiệu và chào năm học mới 2026–2027',
 'Sáng 20/9/2026, Học viện Tài chính công bố quyết định thành lập và quyết định cho phép đào tạo của Phân hiệu tại TP.HCM, có sự tham dự của sinh viên Khóa 64.',
 'Sáng 20/9/2026, Học viện Tài chính tổ chức Lễ công bố Quyết định thành lập Phân hiệu Học viện Tài chính tại TP. Hồ Chí Minh và chào mừng năm học mới 2026–2027. Buổi lễ có đại diện Bộ Tài chính, Bộ Giáo dục và Đào tạo, lãnh đạo Học viện, các trường, doanh nghiệp, ngân hàng đối tác, cùng cán bộ, giảng viên, học viên cao học, nghiên cứu sinh và sinh viên CQ64 của Phân hiệu.

## Hai quyết định được công bố
- Quyết định số 3169/QĐ-BGDĐT ngày 14/11/2025 của Bộ trưởng Bộ Giáo dục và Đào tạo về việc thành lập Phân hiệu.
- Quyết định số 490/QĐ-BGDĐT ngày 05/3/2026 của Bộ Giáo dục và Đào tạo cho phép Phân hiệu tổ chức hoạt động đào tạo.

## Ý nghĩa với sinh viên
Phân hiệu đặt tại một trung tâm kinh tế, tài chính lớn của cả nước, giúp Học viện kết nối gần hơn với cơ quan quản lý, ngân hàng, doanh nghiệp và tổ chức nghề nghiệp ở phía Nam. Nhờ vậy, việc học và nghiên cứu có thêm cơ hội gắn với thực tiễn.

Ngay trong năm học đầu tiên, Phân hiệu đào tạo cả ba trình độ đại học, thạc sĩ và tiến sĩ với gần 200 người học. Các chương trình đại học theo định hướng chuẩn mực quốc tế, tập trung vào tài chính – ngân hàng, kế toán và kiểm toán.',
 'Ban biên tập tổng hợp', array['Sự kiện', 'Phân hiệu', 'Tân sinh viên']::text[], 'https://phanhieuhcm.hvtc.edu.vn/Uploads/TinTuc/2026/9/21/l%E1%BB%85%20c%C3%B4ng%20b%E1%BB%91%2010_5a22aa8e_20260921224943.jpg', 'https://phanhieuhcm.hvtc.edu.vn/x_87.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-09-29T10:07:00+07:00', '2026-09-29T10:07:00+07:00'),
('hop-tac-vietcombank-tay-sai-gon', 'kien-tap', 'Vietcombank Tây Sài Gòn và Phân hiệu bàn hợp tác kiến tập, thực tập cho sinh viên',
 'Ngày 28/7/2026, hai bên thống nhất tăng cường hướng nghiệp, kiến tập, thực tập, tham quan chi nhánh và tọa đàm chuyên đề tài chính – ngân hàng.',
 'Ngày 28/7/2026, Phân hiệu Học viện Tài chính tại TP. Hồ Chí Minh làm việc với Vietcombank Chi nhánh Tây Sài Gòn. Đoàn ngân hàng do ông Trần Hải Thanh Sơn, Phó Giám đốc Chi nhánh, dẫn đầu; phía Phân hiệu có PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, cùng lãnh đạo các phòng, khoa.

## Những nội dung hai bên thống nhất
- Phối hợp hướng nghiệp, kiến tập và thực tập nghề nghiệp cho sinh viên.
- Tổ chức chương trình tham quan thực tế tại chi nhánh ngân hàng.
- Phối hợp hội thảo, tọa đàm về tài chính – ngân hàng, quản trị rủi ro, ngân hàng số và chuyển đổi số.

Hai bên cũng trao đổi khả năng phối hợp trong tuyển dụng, chương trình học bổng và mời chuyên gia của ngân hàng chia sẻ kinh nghiệm thực tiễn với sinh viên. Theo lãnh đạo Phân hiệu, mở rộng mạng lưới hợp tác với ngân hàng và doanh nghiệp lớn là định hướng quan trọng để xây dựng hệ sinh thái doanh nghiệp đồng hành cùng sinh viên.',
 'Ban biên tập tổng hợp', array['Ngân hàng', 'Hợp tác', 'Thực tập']::text[], 'https://phanhieuhcm.hvtc.edu.vn/Uploads/TinTuc/2026/7/30/pic12_2_807faad2_20260730070012.jpg', 'https://phanhieuhcm.hvtc.edu.vn/x_48.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-07-30T07:00:00+07:00', '2026-07-30T07:00:00+07:00'),
('hop-tac-benh-vien-le-van-viet', 'doi-song', 'Phân hiệu hợp tác với Bệnh viện Lê Văn Việt chăm lo sức khỏe sinh viên',
 'Ngày 05/8/2026, hai bên thống nhất khám sức khỏe định kỳ, sơ cấp cứu tại trường, đăng ký khám chữa bệnh ban đầu và hướng dẫn kỹ năng sơ cứu cho sinh viên.',
 'Ngày 05/8/2026, lãnh đạo Phân hiệu do PGS.TS Vũ Văn Ninh dẫn đầu làm việc với Bệnh viện Lê Văn Việt, bệnh viện công lập hạng II trực thuộc Sở Y tế TP.HCM, hướng tới hợp tác lâu dài trong chăm sóc sức khỏe người học, cán bộ và người lao động.

## Những nội dung được thống nhất
- Khám sức khỏe định kỳ hằng năm và tư vấn y tế.
- Đăng ký nơi khám chữa bệnh ban đầu tại Bệnh viện Lê Văn Việt.
- Sơ cấp cứu, chăm sóc sức khỏe ban đầu ngay tại Phân hiệu; phối hợp cấp cứu và chuyển tuyến khi cần.
- Tổ chức chuyên đề phòng chống dịch bệnh.
- Hướng dẫn kỹ năng sơ cấp cứu cho sinh viên trong các buổi học chính trị đầu khóa.

Một trong những hoạt động đầu tiên là đợt khám sức khỏe đầu khóa cho sinh viên CQ64 ngay tại trường vào chiều 23/9/2026.',
 'Ban biên tập tổng hợp', array['Sức khỏe', 'Hợp tác', 'Đời sống']::text[], 'https://phanhieuhcm.hvtc.edu.vn/Uploads/TinTuc/2026/8/5/3_1f15c317_20260805151626.jpg', 'https://phanhieuhcm.hvtc.edu.vn/x_57.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-08-05T03:17:00+07:00', '2026-08-05T03:17:00+07:00'),
('hop-tac-dao-tao-lai-xe-thu-duc', 'doi-song', 'Thêm kênh học và thi bằng lái xe cho sinh viên nhờ hợp tác với Đào tạo Lái xe Thủ Đức',
 'Phân hiệu triển khai hợp tác với Công ty Cổ phần Đào tạo Lái xe Thủ Đức về đào tạo, tổ chức học và thi sát hạch giấy phép lái xe mô tô, ô tô.',
 'Phân hiệu Học viện Tài chính tại TP. Hồ Chí Minh đã triển khai hợp tác với Công ty Cổ phần Đào tạo Lái xe Thủ Đức trong lĩnh vực đào tạo, tổ chức học và thi sát hạch cấp giấy phép lái xe mô tô và ô tô.

## Sinh viên được gì?
Qua chương trình hợp tác, cán bộ, viên chức, người lao động và sinh viên được tư vấn, hướng dẫn đăng ký các khóa học lái xe mô tô và ô tô, đồng thời dễ tiếp cận thông tin về chương trình đào tạo.

Theo Phân hiệu, có giấy phép lái xe giúp sinh viên chủ động hơn trong đi lại, học tập và chuẩn bị cho công việc sau khi tốt nghiệp. Cách đăng ký cụ thể, bạn theo dõi thông báo chính thức của Phân hiệu.',
 'Ban biên tập tổng hợp', array['Tiện ích', 'Hợp tác', 'Đời sống']::text[], 'https://phanhieuhcm.hvtc.edu.vn/Uploads/TinTuc/2026/11/10/10.11.1_4de64716_20261110221818.jpg', 'https://phanhieuhcm.hvtc.edu.vn/x_117.html', 'Website Phân hiệu HVTC tại TP.HCM', true, '2026-11-11T11:06:00+07:00', '2026-11-11T11:06:00+07:00')
on conflict (id) do nothing;
