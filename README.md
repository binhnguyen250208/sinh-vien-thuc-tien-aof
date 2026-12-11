# Sinh viên Thực tiễn

Trang tin về hoạt động thực tiễn của sinh viên Học viện Tài chính, Phân hiệu TP.HCM (dự án nhóm sinh viên): cuộc thi học thuật & NCKH, CLB & Đoàn - Hội, kiến tập và tham quan doanh nghiệp.

## Cấu trúc

- `index.html`: khung trang (HTML), chạy trên GitHub Pages, không cần build.
- `assets/site.css`: toàn bộ giao diện (CSS). `assets/app.js`: toàn bộ chức năng (JS). Khi sửa hai file này, tăng số `?v=` trong `index.html` để trình duyệt tải bản mới.
- `assets/`: logo, ảnh, favicon, ảnh chia sẻ mạng xã hội.
- `supabase/schema.sql`: cơ sở dữ liệu và phân quyền (chạy một lần trong Supabase, mục SQL Editor).
- `supabase/v13.sql`: bản cập nhật thêm bình luận, thả tim, nguồn bài viết và 25 bài hoạt động thật (chạy sau `schema.sql`).
- `supabase/v16.sql`: bộ đếm lượt truy cập trên Supabase (bảng `site_stats`, `site_visits_daily`, hàm `site_visit`) và thêm số lượt truy cập vào thống kê quản trị (chạy sau `v13.sql`). Chưa chạy thì trang vẫn dùng bộ đếm countapi cũ; lần đầu chạy, số cũ được chuyển sang tự động.

## Máy chủ (Supabase)

- Tài khoản: đăng ký, đăng nhập, xác nhận email, quên mật khẩu (Supabase Auth).
- Bảng dữ liệu: `registrations` (đăng ký hoạt động), `saved_posts`, `follows`, `submissions` (bài sinh viên gửi), `posts` (bài đã đăng), `admins`, `comments` (bình luận), `post_likes` (thả tim).
- Phân quyền bằng Row Level Security: mỗi sinh viên chỉ đọc và sửa dữ liệu của mình; họ tên, MSSV, email trong danh sách đăng ký được lấy từ tài khoản phía máy chủ nên không giả mạo được; chỉ quản trị viên được duyệt bài, đăng bài và xem danh sách đăng ký.
- Bình luận và thả tim: cần đăng nhập; tên người bình luận lấy từ tài khoản phía máy chủ, mỗi người chỉ thả tim một lần cho một bài, chặn gửi bình luận dồn dập (15 giây). Người viết và quản trị viên được xóa bình luận.
- Trang quản trị: `#quan-tri` (duyệt bài, soạn và đăng bài, kiểm duyệt bình luận, danh sách đăng ký kèm tải file Excel, thống kê).

Trang chỉ dùng khóa công khai (publishable key) của Supabase. Không đưa khóa bí mật (service_role) vào mã nguồn.

### Cấp quyền quản trị

Sau khi chạy `schema.sql`, chạy riêng câu lệnh sau trong SQL Editor, thay bằng email tài khoản đã đăng ký trên trang:

```sql
insert into public.admins (user_id) select id from auth.users where email = 'email_cua_ban@gmail.com' on conflict do nothing;
```

## Nội dung bài viết

25 bài trên trang là bản tóm tắt do nhóm viết lại từ website Phân hiệu (phanhieuhcm.hvtc.edu.vn) và fanpage Facebook AOF.HCMC, mỗi bài có link về bài gốc. Khi đã chạy `v13.sql`, bài viết được lấy từ bảng `posts` và có thể sửa trong trang quản trị.

Ảnh bìa của 25 bài nằm trong `assets/posts/` (`<id>.webp` rộng tối đa 960px, `<id>-s.webp` 480px cho thẻ bài). Ảnh lấy từ bài gốc của Phân hiệu và được ghi nguồn dưới mỗi ảnh. Bài có trường `cover_url` trong cơ sở dữ liệu sẽ dùng ảnh đó; bài không có ảnh dùng hình minh họa theo chuyên mục. Nên xin phép bộ phận truyền thông của Phân hiệu trước khi đưa trang đi thi.

Cơ hội (`OPP`), lịch (`EVENTS`) và câu lạc bộ (`CLUBS`) trong `assets/app.js` chỉ chứa thông tin có thật: Hội thảo khoa học sinh viên 2026–2027 (hạn gửi bài trước 17/12/2026), các hoạt động đã đăng trên website Phân hiệu và 5 CLB ra mắt ngày 09/11/2026. Cơ hội không có `slot` sẽ dẫn tới thể lệ và thông báo gốc thay vì cho đăng ký trên trang.

## Trợ lý hỏi đáp

Nút **Hỏi đáp** (linh vật robot sinh viên đội mũ cử nhân, nhóm tự vẽ bằng SVG) mở trợ lý trả lời về Phân hiệu: địa chỉ, chỉ đường, liên hệ, năm thành lập, quy mô, ngành đào tạo, mã tuyển sinh, lãnh đạo, đối tác, ký túc xá, cơ hội đang mở, lịch hoạt động, câu lạc bộ, cách gửi bài và tài khoản.

- Hỏi gì đáp nấy: câu hỏi cụ thể có câu trả lời riêng (chỉ hỏi số điện thoại thì chỉ trả lời số điện thoại; hỏi "thành lập năm nào" thì trả lời ngày thành lập). Câu hỏi gồm hai ý (ví dụ "địa chỉ và số điện thoại") được trả lời cả hai.
- Hiểu tiếng Việt không dấu, từ viết tắt (sdt, ko, j, ntn, clb, ktx, hp…) và lỗi gõ sai một ký tự ở từ dài.
- Hỏi về một sự kiện ("giải thể thao ở đâu", "khai giảng khi nào") thì trả lời đúng địa điểm hoặc thời gian, và nhớ sự kiện đó cho câu hỏi tiếp theo ("mấy giờ?").
- Hiểu khoảng thời gian: hôm nay, tuần này, tuần sau, tháng này, tháng 11…
- Không khớp câu nào thì tìm trong 25 bài viết và tóm tắt bài phù hợp nhất. Không chắc thì nói không biết và chỉ tới nguồn chính thức.
- Chạy hoàn toàn trên trình duyệt, không gọi AI hay máy chủ, câu hỏi không được lưu.
- Thông tin cố định nằm trong `BR` và `QA` ở `assets/app.js`, lấy từ website Phân hiệu (chân trang, bài x_126 "Một năm nhìn lại", banner Tuyển sinh 2026). Khi thông tin đổi, sửa ở đó.
- Học phí, điểm chuẩn, học bổng thay đổi theo năm nên trợ lý luôn dẫn về trang tuyển sinh chính thức, không tự trả lời.
- Muốn nâng lên chatbot AI sau này: gọi qua Supabase Edge Function giữ khóa API ở máy chủ, không đặt khóa trong mã trang.

## Ảnh trang chủ

`assets/hero.webp` (1200px) và `assets/hero-s.webp` (640px) là ảnh tòa nhà chính của Phân hiệu, lấy từ album "Phân hiệu" trong Thư viện ảnh trên website Phân hiệu. `assets/og.jpg` là ảnh hiện khi chia sẻ link trang.
