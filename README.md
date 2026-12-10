# Sinh viên Thực tiễn

Trang tin về hoạt động thực tiễn của sinh viên Học viện Tài chính, Phân hiệu TP.HCM (dự án nhóm sinh viên): cuộc thi học thuật & NCKH, CLB & Đoàn - Hội, kiến tập và tham quan doanh nghiệp.

## Cấu trúc

- `index.html`: toàn bộ giao diện (HTML/CSS/JS, không cần build), chạy trên GitHub Pages.
- `assets/`: logo, ảnh, favicon, ảnh chia sẻ mạng xã hội.
- `supabase/schema.sql`: cơ sở dữ liệu và phân quyền (chạy một lần trong Supabase, mục SQL Editor).
- `supabase/v13.sql`: bản cập nhật thêm bình luận, thả tim, nguồn bài viết và 25 bài hoạt động thật (chạy sau `schema.sql`).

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

Cơ hội (`OPP`), lịch (`EVENTS`) và câu lạc bộ (`CLUBS`) trong `index.html` chỉ chứa thông tin có thật: Hội thảo khoa học sinh viên 2026–2027 (hạn gửi bài trước 17/12/2026), các hoạt động đã đăng trên website Phân hiệu và 5 CLB ra mắt ngày 09/11/2026. Cơ hội không có `slot` sẽ dẫn tới thể lệ và thông báo gốc thay vì cho đăng ký trên trang.

## Trợ lý hỏi đáp

Nút **Hỏi đáp** ở góc phải mở trợ lý trả lời nhanh về Phân hiệu (địa chỉ, liên hệ, ngành đào tạo, lãnh đạo, đối tác), cơ hội đang mở, lịch hoạt động, câu lạc bộ, cách gửi bài và tài khoản. Câu nào không khớp, trợ lý tìm trong 25 bài viết và đưa link bài liên quan.

- Chạy hoàn toàn trên trình duyệt, không gọi AI hay máy chủ, câu hỏi không được lưu.
- Thông tin cố định nằm trong `BR` và `QA` ở `index.html`, lấy từ website Phân hiệu (chân trang và bài x_126 "Một năm nhìn lại"). Khi thông tin đổi, sửa ở đó.
- Học phí, điểm chuẩn, học bổng thay đổi theo năm nên trợ lý luôn dẫn về trang tuyển sinh chính thức, không tự trả lời.
- Muốn nâng lên chatbot AI sau này: gọi qua Supabase Edge Function giữ khóa API ở máy chủ, không đặt khóa trong `index.html`.
