# Sinh viên Thực tiễn

Trang tin về hoạt động thực tiễn của sinh viên Học viện Tài chính, Phân hiệu TP.HCM (dự án nhóm sinh viên): cuộc thi học thuật & NCKH, CLB & Đoàn - Hội, kiến tập và tham quan doanh nghiệp, đời sống sinh viên. Kèm cẩm nang sinh viên, thông báo của Phân hiệu, tìm kiếm toàn trang và trợ lý hỏi đáp.

## Các trang

- `#trang-chu` (mặc định): ô tìm kiếm, số liệu, lối tắt, cơ hội và lịch, 4 chuyên mục, bài mới, thông báo, bài đã xem gần đây.
- `#hoc-thuat`, `#clb-doan-hoi`, `#kien-tap`, `#doi-song`: 4 chuyên mục bài viết.
- `#cam-nang` (`?muc=tong-quan|nganh|bo-may|moc|lien-ket|lien-he|hoi-dap`): tổng quan, ngành và chỉ tiêu 2026, bộ máy, mốc phát triển, liên kết nhanh, bản đồ, hỏi đáp. Mỗi mục có nguồn.
- `#thong-bao`: Bảng tin tự động, gộp tin và thông báo trên website Phân hiệu với bài tóm tắt trên trang; lọc theo loại, theo chủ đề người đọc chọn.
- `#tro-choi`: game "Hứng quà Giáng sinh" (`assets/game.js`, chỉ tải khi mở trang này).
- `#tim-kiem?q=...`: tìm trong bài viết, thông báo, cẩm nang, sự kiện, cơ hội, CLB; hiểu không dấu, gõ sai nhẹ, gợi ý sửa chính tả, lọc theo loại và chuyên mục. `Ctrl+K` mở ô tìm nhanh.
- `#co-hoi`, `#lich`, `#cau-lac-bo`, `#gioi-thieu`, `#ca-nhan`, `#chinh-sach`, `#quan-tri`.

## Cấu trúc

- `index.html`: khung trang (HTML), chạy trên GitHub Pages, không cần build.
- `assets/site.css`: toàn bộ giao diện (CSS). `assets/app.js`: toàn bộ chức năng (JS). Khi sửa hai file này, tăng số `?v=` trong `index.html` để trình duyệt tải bản mới.
- `assets/`: logo, ảnh, favicon, ảnh chia sẻ mạng xã hội.
- `supabase/schema.sql`: cơ sở dữ liệu và phân quyền (chạy một lần trong Supabase, mục SQL Editor).
- `supabase/v13.sql`: bản cập nhật thêm bình luận, thả tim, nguồn bài viết và 25 bài hoạt động thật (chạy sau `schema.sql`).
- `supabase/v16.sql`: bộ đếm lượt truy cập trên Supabase (bảng `site_stats`, `site_visits_daily`, hàm `site_visit`) và thêm số lượt truy cập vào thống kê quản trị (chạy sau `v13.sql`). Chưa chạy thì trang vẫn dùng bộ đếm countapi cũ; lần đầu chạy, số cũ được chuyển sang tự động.
- `supabase/v17.sql`: thêm chuyên mục `doi-song` (Đời sống sinh viên) vào ràng buộc của `posts` và `submissions`, chuyển 4 bài sang chuyên mục này và thêm 5 bài mới (chạy sau `v16.sql`, chạy lại nhiều lần vẫn an toàn). Chưa chạy thì 5 bài mới vẫn hiện từ mã trang nhưng chưa bình luận được.

## Bản 25: gọn trên điện thoại

- Trang chủ chỉ hiện "Cơ hội", "Lịch" khi có mục đang mở hoặc sắp diễn ra; "Xem nhiều nhất" chỉ hiện khi có ít nhất 5 bài từ 5 lượt xem. Số liệu Phân hiệu nằm ở `#cam-nang`.
- Bảng tin hiện 10 tin mỗi lần (`NSTEP` trong `assets/app.js`).
- Điện thoại: nút trợ lý ẩn khi cuộn xuống, nút tuyết nằm ở thanh trên cùng, bảng ngành học vừa khổ màn hình.

## Bản 24: Bảng tin tự động, Giáng sinh, trò chơi

- **Bảng tin tự động**: người đọc chọn chủ đề có sẵn hoặc thêm từ khóa (tối đa 12, lưu ở localStorage `svtt-topics`), xem riêng tin "Của tôi", bấm "Kiểm tra ngay", sao chép bản tin 7 ngày để gửi nhóm lớp. "Bật báo tin mới" dùng thông báo của trình duyệt khi trang còn mở (kể cả ở tab khác), không gửi được khi đã đóng trang.
- **Giáng sinh**: tuyết, hàng thông, dây đèn và khung mời chơi game tự bật từ 15/12 đến hết 03/01 (`XMAS` trong `assets/app.js`), hết mùa tự tắt. Nút bông tuyết góc trái dưới bật hoặc dừng tuyết; máy đặt "giảm chuyển động" thì mặc định tuyết đứng yên.
- **Trò chơi**: 45 giây, 3 tim, một câu hỏi thưởng lấy từ thông tin có nguồn (`QUIZ`). Điểm cao nhất lưu trên máy; đăng nhập thì ghi lên bảng xếp hạng (`supabase/v24.sql`: bảng `game_scores`, hàm `game_submit`, `game_top`). Điểm do trình duyệt gửi lên nên bảng xếp hạng chỉ để vui, không dùng để trao giải có giá trị.
- `supabase/v24.sql` cũng thêm 6 bài mới tháng 12/2026.

## Tiện ích cho người đọc (bản 23)

- **Chuông thông báo** cạnh nút tìm kiếm: đếm thông báo, tin tức của Phân hiệu trong 14 ngày gần đây mà bạn chưa mở. Mở một thông báo (ở chuông, trang chủ hoặc trang Thông báo) thì tự tính là đã đọc; có nút "Đánh dấu đã đọc". Trạng thái lưu trên máy người đọc (localStorage `svtt-read-n`).
- **Trang Thông báo** hiện thêm đoạn tóm tắt của tin (lấy từ `feed.json`) và đánh dấu mục chưa đọc.
- **Công cụ đọc bài**: nút A− / A+ đổi cỡ chữ (4 mức, nhớ cho lần sau); nút **Nghe bài** đọc to bài viết bằng giọng tiếng Việt có sẵn của trình duyệt, tô đoạn đang đọc và tự cuộn theo. Trình duyệt không có giọng tiếng Việt thì trang báo rõ, không đọc bằng giọng tiếng Anh. In bài (Ctrl + P) chỉ in phần nội dung.
- **Cài như ứng dụng**: `manifest.webmanifest` + `sw.js`. Trên Android/Chrome/Edge có nút "Cài ứng dụng trên điện thoại" ở chân trang; trên iPhone có hướng dẫn "Thêm vào MH chính". Service worker luôn lấy bản mới từ mạng trước, mất mạng thì dùng bản đã lưu: bài viết, cẩm nang và ảnh đã xem vẫn mở được. Khi đổi `?v=` trong `index.html`, sửa cả số phiên bản `VER` và danh sách `CORE` trong `sw.js`.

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

36 bài trên trang là bản tóm tắt do nhóm viết lại từ website Phân hiệu (phanhieuhcm.hvtc.edu.vn) và fanpage Facebook AOF.HCMC, mỗi bài có link về bài gốc. Khi đã chạy `v13.sql`, bài viết được lấy từ bảng `posts` (bài có `nw:1` trong mã vẫn hiện cho tới khi có trong bảng) và có thể sửa trong trang quản trị.

Ảnh bìa của 36 bài nằm trong `assets/posts/` (`<id>.webp` rộng tối đa 960px, `<id>-s.webp` 480px cho thẻ bài). Ảnh lấy từ bài gốc của Phân hiệu và được ghi nguồn dưới mỗi ảnh. 5 bài thêm ở bản 17 cũng có ảnh nén trong `assets/posts/`. Bài có ảnh từ đường dẫn ngoài mà không tải được thì trang tự thay bằng hình minh họa. Bài có trường `cover_url` trong cơ sở dữ liệu sẽ dùng ảnh đó; bài không có ảnh dùng hình minh họa theo chuyên mục. Nên xin phép bộ phận truyền thông của Phân hiệu trước khi đưa trang đi thi.

Cơ hội (`OPP`), lịch (`EVENTS`) và câu lạc bộ (`CLUBS`) trong `assets/app.js` chỉ chứa thông tin có thật: Hội thảo khoa học sinh viên 2026–2027 (hạn gửi bài trước 17/12/2026), các hoạt động đã đăng trên website Phân hiệu và 5 CLB ra mắt ngày 09/11/2026. Cơ hội không có `slot` sẽ dẫn tới thể lệ và thông báo gốc thay vì cho đăng ký trên trang.

## Trợ lý hỏi đáp

Nút **Hỏi trợ lý** (linh vật robot sinh viên đội mũ cử nhân, nhóm tự vẽ bằng SVG) mở trợ lý trả lời về Phân hiệu: địa chỉ, chỉ đường, liên hệ, năm thành lập, quy mô, ngành đào tạo, mã tuyển sinh, lãnh đạo, đối tác, ký túc xá, cơ hội đang mở, lịch hoạt động, câu lạc bộ, cách gửi bài và tài khoản.

- Hỏi gì đáp nấy: câu hỏi cụ thể có câu trả lời riêng (chỉ hỏi số điện thoại thì chỉ trả lời số điện thoại; hỏi "thành lập năm nào" thì trả lời ngày thành lập). Câu hỏi gồm hai ý (ví dụ "địa chỉ và số điện thoại") được trả lời cả hai.
- Hiểu tiếng Việt không dấu, từ viết tắt (sdt, ko, j, ntn, clb, ktx, hp…) và lỗi gõ sai một ký tự ở từ dài.
- Hỏi về một sự kiện ("giải thể thao ở đâu", "khai giảng khi nào") thì trả lời đúng địa điểm hoặc thời gian, và nhớ sự kiện đó cho câu hỏi tiếp theo ("mấy giờ?").
- Hiểu khoảng thời gian: hôm nay, tuần này, tuần sau, tháng này, tháng 11…
- Không khớp câu nào thì tìm trong 25 bài viết và tóm tắt bài phù hợp nhất. Không chắc thì nói không biết và chỉ tới nguồn chính thức.
- Chạy hoàn toàn trên trình duyệt, không gọi AI hay máy chủ, câu hỏi không gửi đi đâu. Hội thoại được giữ trong phiên (sessionStorage) để mở lại không mất.
- Nút chủ đề (Tuyển sinh, Học tập, Hoạt động, Đời sống, Về Phân hiệu), mỗi câu trả lời có nút Sao chép, Hữu ích, Chưa đúng; hỏi bằng giọng nói trên trình duyệt hỗ trợ (tiếng Việt).
- Đang đọc một bài: hỏi "tóm tắt bài này" hoặc "bài liên quan".
- Ngành, mã xét tuyển, chỉ tiêu, phương thức, nộp hồ sơ, học phí 2026 (khoảng 50–55 triệu đồng/năm), ký túc xá, bộ máy, sứ mệnh, thông báo mới, khám sức khỏe, học lái xe, tình nguyện: trả lời từ thông tin chính thức, có dòng Nguồn.
- Không có câu trả lời soạn sẵn thì tìm trong toàn trang và đưa 3 kết quả gần nhất; câu ngoài phạm vi (thời tiết, giá vàng…) thì nói rõ không trả lời.
- Thông tin cố định nằm trong `BR` và `QA` ở `assets/app.js`, lấy từ website Phân hiệu (chân trang, bài x_126 "Một năm nhìn lại", banner Tuyển sinh 2026). Khi thông tin đổi, sửa ở đó.
- Điểm chuẩn và học bổng thay đổi theo năm nên trợ lý dẫn về trang tuyển sinh chính thức, không tự trả lời. Học phí chỉ nêu mức trong thông tin tuyển sinh 2026 kèm nguồn.
- Muốn nâng lên chatbot AI sau này: gọi qua Supabase Edge Function giữ khóa API ở máy chủ, không đặt khóa trong mã trang.

## Ảnh trang chủ

`assets/hero.webp` (1200px) và `assets/hero-s.webp` (640px) là ảnh tòa nhà chính của Phân hiệu, lấy từ album "Phân hiệu" trong Thư viện ảnh trên website Phân hiệu. `assets/og.jpg` là ảnh hiện khi chia sẻ link trang.

## Tự động cập nhật

- **Tin, thông báo từ website Phân hiệu**: tác vụ GitHub `.github/workflows/feed.yml` chạy mỗi giờ một lần (và khi sửa `scripts/update-feed.mjs`). Nó thử các mã bài `x_<số>.html` mới trên phanhieuhcm.hvtc.edu.vn, lấy tiêu đề, ngày phát hành, mô tả ngắn và đường dẫn bài gốc vào `assets/feed.json`, rồi đẩy lên cả `main` và `gh-pages`. Mỗi lần chạy còn đọc lại 20 bài gần nhất để bắt kịp khi Phân hiệu sửa tiêu đề hoặc ngày đăng. Không có gì mới thì không tạo commit. Chạy tay: tab Actions → "Cap nhat tin tu website Phan hieu" → Run workflow.
- Trang đọc `assets/feed.json` khi mở và 10 phút một lần, đưa tin mới vào trang Thông báo, tìm kiếm và trợ lý, phân loại Học vụ, Tuyển sinh, Nhập học, Sinh viên, Hành chính hoặc Tin tức. Người quay lại trang thấy thông báo nhỏ "Phân hiệu vừa đăng…".
- **Bài viết mới trên máy chủ**: trang tự kiểm tra bảng `posts` 3 phút một lần; có bài mới thì hiện ngay và báo "Bài viết mới".
- Bài viết dạng tóm tắt (chuyên mục Học thuật, CLB, Kiến tập, Đời sống) vẫn do ban biên tập viết và đăng ở `#quan-tri`, vì không tự động viết lại nội dung.
- Khi sửa code trên máy, nhớ `git pull` trước vì tác vụ có thể đã thêm commit cập nhật tin.
