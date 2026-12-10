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

25 bài trên trang là bản tóm tắt do nhóm viết lại từ website Phân hiệu (phanhieuhcm.hvtc.edu.vn) và fanpage Facebook AOF.HCMC, mỗi bài có link về bài gốc. Trang không chép ảnh từ bài gốc; ảnh minh họa được vẽ tự động theo chuyên mục. Khi đã chạy `v13.sql`, bài viết được lấy từ bảng `posts` và có thể sửa trong trang quản trị.
