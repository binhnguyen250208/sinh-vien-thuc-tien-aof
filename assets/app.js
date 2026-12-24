{
const CATS={
 'hoc-thuat':{name:'Cuộc thi học thuật & NCKH',short:'Học thuật & NCKH',desc:'Olympic, giải thưởng nghiên cứu khoa học và hội thảo khoa học sinh viên.'},
 'clb-doan-hoi':{name:'CLB & Hoạt động Đoàn - Hội',short:'CLB & Đoàn - Hội',desc:'Câu lạc bộ học thuật, tình nguyện, văn nghệ và phong trào Đoàn - Hội.'},
 'kien-tap':{name:'Kiến tập, tham quan doanh nghiệp',short:'Kiến tập',desc:'Chuyến đi thực tế, kiến tập tại doanh nghiệp và gặp gỡ chuyên gia.'},
 'doi-song':{name:'Đời sống sinh viên',short:'Đời sống',desc:'Nhập học, khai giảng, sức khỏe, ký túc xá và những tiện ích dành cho sinh viên Phân hiệu.'}
};
/* Bài hoạt động thật, ban biên tập tóm tắt lại từ website và fanpage của Phân hiệu (có link nguồn).
   Khi máy chủ đã chạy supabase/v13.sql, bài lấy từ bảng posts sẽ thay cho bản dựng sẵn này. */
const P=[
 {id:"tap-huan-pccc-cnch-2026",cat:"doi-song",t:"Tập huấn phòng cháy, chữa cháy: sinh viên tự tay dùng bình chữa cháy",s:"Chiều 21/12/2026, cán bộ, bảo vệ và sinh viên Phân hiệu học kỹ năng phòng cháy, thoát nạn cùng cảnh sát PC07 và ghi nhớ nguyên tắc “3 phút an toàn”.",d:"23/12/2026",ts:1797993300000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Kỹ năng", "An toàn", "Ký túc xá"],src:"https://phanhieuhcm.hvtc.edu.vn/x_165.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Chiều 21/12/2026, Phân hiệu tổ chức huấn luyện, tập huấn phương án phòng cháy, chữa cháy (PCCC) và cứu nạn, cứu hộ (CNCH) năm 2026 cho viên chức, người lao động, lực lượng bảo vệ và sinh viên. Báo cáo viên là Đại úy Nguyễn Thái Luân, Phòng Cảnh sát PCCC và CNCH (PC07), Công an TP.HCM.\n\n## Nguyên tắc “3 phút an toàn”\n- 1 phút trước khi ra khỏi nhà.\n- 1 phút trước khi đi ngủ.\n- 1 phút trước khi rời nơi học tập, làm việc.\n\nMỗi lần dành một phút kiểm tra và tắt các thiết bị điện không dùng.\n\n## Sinh viên được thực hành gì?\n- Nhận diện nguy cơ cháy, nổ khi dùng điện và trong sinh hoạt hằng ngày, nhất là với sinh viên ở ký túc xá.\n- Nhận biết mối nguy từ khói, khí độc và những lưu ý khi thoát nạn.\n- Phân biệt các loại bình chữa cháy theo vật liệu cháy, rồi lần lượt tập thao tác tại khuôn viên trường.\n- Quan sát cách xử lý tình huống cháy khí gas giả định.\n\nBuổi tập huấn cũng nhắc mọi người giữ bình tĩnh, ưu tiên tính mạng và làm theo hướng dẫn của lực lượng chức năng. Bài này chỉ tóm tắt hoạt động, không thay cho hướng dẫn PCCC chính thức."},
 {id:"tong-ket-cong-tac-phan-hieu-2026",cat:"doi-song",t:"Phân hiệu tổng kết năm 2026: 121 sinh viên khóa đầu, 11 đơn vị hợp tác",s:"Hội nghị ngày 18/12/2026 nhìn lại năm hoạt động đầu tiên và đặt mục tiêu 2027: hoàn thành phòng máy tính, cải thiện ký túc xá, tăng quy mô tuyển sinh.",d:"20/12/2026",ts:1797764640000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Phân hiệu", "Sự kiện", "Số liệu"],src:"https://phanhieuhcm.hvtc.edu.vn/x_163.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Sáng 18/12/2026, tại Phòng Hội thảo B005, Phân hiệu tổ chức Hội nghị viên chức, người lao động và tổng kết công tác năm 2026, triển khai nhiệm vụ năm 2027. PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, trình bày báo cáo tổng kết.\n\n## Năm 2026 qua những con số\n- 121 sinh viên đại học chính quy khóa đầu tiên, thuộc 3 ngành và 5 chương trình chất lượng cao.\n- 42 người học sau đại học tuyển trong đợt 2 năm 2026, gồm 36 nghiên cứu sinh và 6 học viên cao học.\n- 5 buổi báo cáo thực tế cho sinh viên 5 chuyên ngành.\n- Liên chi đoàn với 7 chi đoàn và 5 câu lạc bộ sinh viên.\n- Trình ký thỏa thuận hợp tác với 11 đơn vị.\n\n## Còn khó khăn gì?\nBáo cáo nêu thẳng một số hạn chế: hai phòng máy tính, hạ tầng công nghệ thông tin, thiết bị dạy học và kết nối thư viện điện tử chưa hoàn tất; quy mô tuyển sinh còn khiêm tốn so với tiềm năng.\n\n## Mục tiêu năm 2027 liên quan tới sinh viên\n- Hoàn thành các phòng máy tính, nâng cấp hạ tầng công nghệ thông tin.\n- Cải thiện cơ sở vật chất và ký túc xá.\n- Nâng cao chất lượng đào tạo và quản lý người học.\n- Tăng kết nối với doanh nghiệp, ngân hàng ở phía Nam.\n- Phấn đấu tăng tối thiểu 100% quy mô tuyển sinh đại học chính quy so với năm 2026."},
 {id:"hop-tac-gs-nazim-hussain",cat:"hoc-thuat",t:"Học viện hợp tác nghiên cứu với GS. Nazim Hussain, sinh viên có thể tham gia nhóm",s:"Giáo sư từ Đại học Groningen (Hà Lan) sẽ chủ trì nhóm nghiên cứu về kế toán, quản trị công ty và phát triển bền vững trong giai đoạn 2027–2029.",d:"21/12/2026",ts:1797821700000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["NCKH", "Hợp tác", "ESG"],src:"https://phanhieuhcm.hvtc.edu.vn/x_164.html",srcn:"Website Phân hiệu HVTC tại TP.HCM (nguồn: Khoa Kế toán)",nw:1,body:"Học viện Tài chính ký hợp đồng hợp tác chuyên môn giai đoạn 2027–2029 với GS. Nazim Hussain, giảng viên cao cấp về kế toán bền vững và quản trị doanh nghiệp của Đại học Groningen (Hà Lan). PGS.TS Nguyễn Đào Tùng, Giám đốc Học viện, đại diện ký kết.\n\n## Hợp đồng gồm những gì?\n- Giáo sư chủ trì nhóm nghiên cứu về kế toán – kiểm toán, quản lý tài chính, quản trị công ty và phát triển bền vững.\n- Hỗ trợ các nhóm nghiên cứu có thành viên là giảng viên, học viên và sinh viên: tìm dữ liệu, góp ý bản thảo, giới thiệu tạp chí và hội thảo quốc tế.\n- Tham gia giảng dạy, hướng dẫn từ bậc cử nhân đến tiến sĩ theo phân công của Học viện.\n- Hướng tới công bố trên tạp chí thuộc danh mục Web of Science hoặc Scopus.\n\nKhoa Kế toán là đầu mối xây dựng kế hoạch hằng năm và kết nối người học tham gia.\n\n## Chủ đề đáng tìm hiểu: “tẩy xanh”\nSau lễ ký, Giáo sư trình bày chuyên đề về minh bạch thông tin ESG, hành vi “tẩy xanh” và trái phiếu doanh nghiệp. Câu hỏi đặt ra: khi doanh nghiệp vừa phát hành trái phiếu vừa cam kết về môi trường, nhà đầu tư dựa vào bằng chứng nào để biết cam kết được thực hiện? Đây là gợi ý hay cho bạn nào đang tìm đề tài NCKH."},
 {id:"hop-tac-vien-cfa-2026",cat:"hoc-thuat",t:"Học viện làm việc với Viện CFA: hướng tới đào tạo theo nội dung CFA từ năm 2027",s:"Ngày 11/12/2026, Học viện đề xuất lộ trình tham gia chương trình đối tác đại học của Viện CFA. Ba suất học bổng CFA được trao cho sinh viên.",d:"17/12/2026",ts:1797492480000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Chứng chỉ quốc tế", "Hợp tác", "Học bổng"],src:"https://phanhieuhcm.hvtc.edu.vn/x_160.html",srcn:"Website Phân hiệu HVTC tại TP.HCM (nguồn: Ban Hợp tác quốc tế)",nw:1,body:"Ngày 11/12/2026, Học viện Tài chính làm việc với Viện CFA Hoa Kỳ và Smart Train Academy về đào tạo gắn với chứng chỉ nghề nghiệp quốc tế CFA. PGS.TS Nguyễn Đào Tùng, Giám đốc Học viện, chủ trì buổi làm việc.\n\n## Học viện đề xuất\n- Nghiên cứu lộ trình tham gia Chương trình đối tác đại học của Viện CFA (University Affiliation Program).\n- Định hướng một số chương trình chính quy về tài chính doanh nghiệp, tài chính quốc tế, ngân hàng và bảo hiểm theo nội dung CFA, phấn đấu có chương trình đầu tiên từ năm 2027.\n- Phối hợp phát triển giảng viên, học liệu, hội thảo và cuộc thi học thuật cho sinh viên.\n\nĐây mới là đề xuất và định hướng. Kế hoạch cụ thể, bạn chờ thông báo chính thức của Học viện.\n\n## Hội thảo và học bổng\nCùng ngày, hội thảo “Tương lai ngành Tài chính” thu hút hơn 200 sinh viên ba khoa Tài chính doanh nghiệp, Tài chính quốc tế và Ngân hàng – Bảo hiểm. Smart Train Academy trao 3 suất học bổng học CFA, mỗi suất trị giá 48.083.000 đồng.\n\n## Kỹ năng được diễn giả nhấn mạnh\n- Năng lực công nghệ và kỹ năng phân tích.\n- Tư duy phản biện, khả năng thích ứng.\n- Đạo đức nghề nghiệp và tinh thần học tập suốt đời."},
 {id:"thoi-hoa-lua-2026",cat:"clb-doan-hoi",t:"“Thời hoa lửa”: sinh viên Học viện nghe cựu chiến binh kể chuyện tuổi trẻ",s:"Ngày 15/12/2026, Học viện Tài chính tổ chức sinh hoạt chuyên đề nhân 80 năm Ngày Toàn quốc kháng chiến và 82 năm Ngày thành lập Quân đội nhân dân Việt Nam.",d:"16/12/2026",ts:1797412560000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Đoàn - Hội", "Truyền thống", "Sự kiện"],src:"https://phanhieuhcm.hvtc.edu.vn/x_158.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Ngày 15/12/2026, Học viện Tài chính tổ chức lễ kỷ niệm kết hợp sinh hoạt chuyên đề “Thời hoa lửa”, nhân 80 năm Ngày Toàn quốc kháng chiến (19/12), 82 năm Ngày thành lập Quân đội nhân dân Việt Nam và 37 năm Ngày hội Quốc phòng toàn dân (22/12).\n\n## Những người kể chuyện\n- Thiếu tướng, GS.TS, NGND Nguyễn Văn Tài.\n- Thiếu tướng Nguyễn Công Sơn.\n- Đại tá Lê Tiến Hạt.\n- Đại tá Nguyễn Đức Nghinh.\n- TS.BS Đàm Duy Thiên.\n\nQua phim tư liệu và lời kể của nhân chứng, sinh viên hiểu thêm về những người lính trẻ từng gác lại giảng đường để lên đường, rồi đặt câu hỏi giao lưu trực tiếp với khách mời.\n\n## Thông điệp gửi sinh viên\nPGS.TS Nguyễn Đào Tùng, Giám đốc Học viện, nhắn rằng thế hệ hôm nay có “trận địa” riêng trên giảng đường, trong nghiên cứu và trong công việc. Với sinh viên tài chính, kế toán, lòng yêu nước còn thể hiện ở sự trung thực trong từng con số và sự liêm chính trong mỗi quyết định."},
 {id:"hoi-nghi-hoi-doanh-nghiep-tang-nhon-phu-12-2026",cat:"kien-tap",t:"Phân hiệu tìm thêm nơi kiến tập, thực tập qua Hội Doanh nghiệp Tăng Nhơn Phú",s:"Chiều 08/12/2026, Giám đốc Phân hiệu dự hội nghị Ban Chấp hành Hội Doanh nghiệp phường, mở thêm kênh tham quan, kiến tập và thực tập gần trường.",d:"15/12/2026",ts:1797318600000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Doanh nghiệp", "Hợp tác", "Thực tập"],src:"https://phanhieuhcm.hvtc.edu.vn/x_157.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Chiều 08/12/2026, PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, dự Hội nghị Ban Chấp hành Hội Doanh nghiệp phường Tăng Nhơn Phú mở rộng lần thứ IV, tổ chức tại Agribank Chi nhánh 9.\n\n## Vì sao sinh viên nên quan tâm?\nTheo Phân hiệu, quan hệ với doanh nghiệp quanh trường giúp mở rộng nơi tiếp nhận sinh viên tham quan, kiến tập và thực tập. Doanh nghiệp cũng có dịp giới thiệu nhu cầu tuyển dụng và góp ý về kỹ năng mà người học cần.\n\n## Hội nghị bàn gì?\n- Đánh giá hoạt động của Hội năm 2026 và chương trình công tác năm 2027.\n- Tiếp tục phát triển “Cafe Doanh nhân Tăng Nhơn Phú”, nơi doanh nghiệp gặp gỡ, chia sẻ kinh nghiệm.\n- Hoạt động an sinh xã hội, trong đó có sáng kiến lập bếp ăn từ thiện.\n\nHiện bài gốc chưa công bố đợt tuyển thực tập cụ thể. Khi có thông báo, tin sẽ hiện ở Bảng tin."},
 {id:"tong-ket-tinh-nguyen-he-2026",cat:"clb-doan-hoi",t:"Tổng kết Chiến dịch Thanh niên tình nguyện hè 2026: 18 đội hình, 607 tình nguyện viên",s:"Đoàn Thanh niên – Hội Sinh viên Học viện Tài chính tổng kết chiến dịch “Đưa Tài Chính đi muôn nơi” tại 11 tỉnh, thành phố, có công trình “Thắp sáng đường quê” ở Vĩnh Long.",d:"02/12/2026",ts:1796183520000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tình nguyện", "Đoàn - Hội", "Mùa hè xanh"],src:"https://phanhieuhcm.hvtc.edu.vn/x_148.html",srcn:"Website Phân hiệu HVTC tại TP.HCM (tin của Đoàn Thanh niên Học viện)",nw:1,body:"Chiều 19/11/2026, tại hội trường D201, cơ sở 69 Đức Thắng (Hà Nội), Đoàn Thanh niên – Hội Sinh viên Học viện Tài chính tổ chức hội nghị tổng kết Chiến dịch Thanh niên tình nguyện hè 2026 với thông điệp “Đưa Tài Chính đi muôn nơi”.\n\n## Chiến dịch qua những con số\n- 18 đội hình tình nguyện với 607 tình nguyện viên.\n- Hoạt động tại 11 tỉnh, thành phố trên cả nước.\n- Tổng nguồn lực huy động khoảng 492 triệu đồng, chưa tính chi phí đi lại, lưu trú và sinh hoạt của tình nguyện viên.\n\n## Những phần việc tiêu biểu\nCác đội hình tập trung vào việc thiết thực cho địa phương: thắp sáng đường tuần tra biên giới ở Lạng Sơn, thắp sáng đường nông thôn mới ở xã Trà Côn (Vĩnh Long), làm đường hoa, tủ sách, sân chơi thể thao, trồng cây, lắp máy lọc nước và trao quà cho gia đình chính sách, học sinh khó khăn. Năm nay chiến dịch mở rộng địa bàn xuống miền Nam, với các hoạt động tại Vĩnh Long.\n\n## Khen thưởng\n- Cấp Trung ương: Hội Sinh viên Học viện và 2 cá nhân.\n- Cấp Thành phố: 4 tập thể và 21 cá nhân.\n- Cấp Đoàn Thanh niên – Hội Sinh viên Học viện: 13 tập thể và 42 cá nhân.\n\n## Phát động Chiến dịch Mùa Xuân 2027\nHội nghị cũng phát động Chiến dịch Thanh niên tình nguyện Mùa Xuân 2027 với các chương trình “Kết nối sức trẻ” tại xã biên giới Lóng Phiên (Sơn La), “Xuân Yêu thương – Cùng về quê hương”, “Khăn ấm tình thương 2027”, “Đông Yêu thương 2027” và chương trình đón Tết “Sum vầy 2027”.\n\nPhát biểu tại hội nghị, TS. Nguyễn Văn Bình, Phó Giám đốc Học viện, cho rằng điều đáng quý nhất của chiến dịch là sự trưởng thành của mỗi sinh viên khi rời giảng đường, cùng ăn, cùng ở, cùng làm với người dân; các hoạt động tới cần đi vào chiều sâu, bền vững và luôn đặt an toàn của sinh viên lên hàng đầu."},
 {id:"le-cong-bo-thanh-lap-phan-hieu",cat:"doi-song",t:"Lễ công bố Quyết định thành lập Phân hiệu và chào năm học mới 2026–2027",s:"Sáng 20/9/2026, Học viện Tài chính công bố quyết định thành lập và quyết định cho phép đào tạo của Phân hiệu tại TP.HCM, có sự tham dự của sinh viên Khóa 64.",d:"29/09/2026",ts:1790651220000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Sự kiện", "Phân hiệu", "Tân sinh viên"],src:"https://phanhieuhcm.hvtc.edu.vn/x_87.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Sáng 20/9/2026, Học viện Tài chính tổ chức Lễ công bố Quyết định thành lập Phân hiệu Học viện Tài chính tại TP. Hồ Chí Minh và chào mừng năm học mới 2026–2027. Buổi lễ có đại diện Bộ Tài chính, Bộ Giáo dục và Đào tạo, lãnh đạo Học viện, các trường, doanh nghiệp, ngân hàng đối tác, cùng cán bộ, giảng viên, học viên cao học, nghiên cứu sinh và sinh viên CQ64 của Phân hiệu.\n\n## Hai quyết định được công bố\n- Quyết định số 3169/QĐ-BGDĐT ngày 14/11/2025 của Bộ trưởng Bộ Giáo dục và Đào tạo về việc thành lập Phân hiệu.\n- Quyết định số 490/QĐ-BGDĐT ngày 05/3/2026 của Bộ Giáo dục và Đào tạo cho phép Phân hiệu tổ chức hoạt động đào tạo.\n\n## Ý nghĩa với sinh viên\nPhân hiệu đặt tại một trung tâm kinh tế, tài chính lớn của cả nước, giúp Học viện kết nối gần hơn với cơ quan quản lý, ngân hàng, doanh nghiệp và tổ chức nghề nghiệp ở phía Nam. Nhờ vậy, việc học và nghiên cứu có thêm cơ hội gắn với thực tiễn.\n\nNgay trong năm học đầu tiên, Phân hiệu đào tạo cả ba trình độ đại học, thạc sĩ và tiến sĩ với gần 200 người học. Các chương trình đại học theo định hướng chuẩn mực quốc tế, tập trung vào tài chính – ngân hàng, kế toán và kiểm toán."},
 {id:"hop-tac-vietcombank-tay-sai-gon",cat:"kien-tap",t:"Vietcombank Tây Sài Gòn và Phân hiệu bàn hợp tác kiến tập, thực tập cho sinh viên",s:"Ngày 28/7/2026, hai bên thống nhất tăng cường hướng nghiệp, kiến tập, thực tập, tham quan chi nhánh và tọa đàm chuyên đề tài chính – ngân hàng.",d:"30/07/2026",ts:1785369600000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Ngân hàng", "Hợp tác", "Thực tập"],src:"https://phanhieuhcm.hvtc.edu.vn/x_48.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Ngày 28/7/2026, Phân hiệu Học viện Tài chính tại TP. Hồ Chí Minh làm việc với Vietcombank Chi nhánh Tây Sài Gòn. Đoàn ngân hàng do ông Trần Hải Thanh Sơn, Phó Giám đốc Chi nhánh, dẫn đầu; phía Phân hiệu có PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, cùng lãnh đạo các phòng, khoa.\n\n## Những nội dung hai bên thống nhất\n- Phối hợp hướng nghiệp, kiến tập và thực tập nghề nghiệp cho sinh viên.\n- Tổ chức chương trình tham quan thực tế tại chi nhánh ngân hàng.\n- Phối hợp hội thảo, tọa đàm về tài chính – ngân hàng, quản trị rủi ro, ngân hàng số và chuyển đổi số.\n\nHai bên cũng trao đổi khả năng phối hợp trong tuyển dụng, chương trình học bổng và mời chuyên gia của ngân hàng chia sẻ kinh nghiệm thực tiễn với sinh viên. Theo lãnh đạo Phân hiệu, mở rộng mạng lưới hợp tác với ngân hàng và doanh nghiệp lớn là định hướng quan trọng để xây dựng hệ sinh thái doanh nghiệp đồng hành cùng sinh viên."},
 {id:"hop-tac-benh-vien-le-van-viet",cat:"doi-song",t:"Phân hiệu hợp tác với Bệnh viện Lê Văn Việt chăm lo sức khỏe sinh viên",s:"Ngày 05/8/2026, hai bên thống nhất khám sức khỏe định kỳ, sơ cấp cứu tại trường, đăng ký khám chữa bệnh ban đầu và hướng dẫn kỹ năng sơ cứu cho sinh viên.",d:"05/08/2026",ts:1785874620000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Sức khỏe", "Hợp tác", "Đời sống"],src:"https://phanhieuhcm.hvtc.edu.vn/x_57.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Ngày 05/8/2026, lãnh đạo Phân hiệu do PGS.TS Vũ Văn Ninh dẫn đầu làm việc với Bệnh viện Lê Văn Việt, bệnh viện công lập hạng II trực thuộc Sở Y tế TP.HCM, hướng tới hợp tác lâu dài trong chăm sóc sức khỏe người học, cán bộ và người lao động.\n\n## Những nội dung được thống nhất\n- Khám sức khỏe định kỳ hằng năm và tư vấn y tế.\n- Đăng ký nơi khám chữa bệnh ban đầu tại Bệnh viện Lê Văn Việt.\n- Sơ cấp cứu, chăm sóc sức khỏe ban đầu ngay tại Phân hiệu; phối hợp cấp cứu và chuyển tuyến khi cần.\n- Tổ chức chuyên đề phòng chống dịch bệnh.\n- Hướng dẫn kỹ năng sơ cấp cứu cho sinh viên trong các buổi học chính trị đầu khóa.\n\nMột trong những hoạt động đầu tiên là đợt khám sức khỏe đầu khóa cho sinh viên CQ64 ngay tại trường vào chiều 23/9/2026."},
 {id:"hop-tac-dao-tao-lai-xe-thu-duc",cat:"doi-song",t:"Thêm kênh học và thi bằng lái xe cho sinh viên nhờ hợp tác với Đào tạo Lái xe Thủ Đức",s:"Phân hiệu triển khai hợp tác với Công ty Cổ phần Đào tạo Lái xe Thủ Đức về đào tạo, tổ chức học và thi sát hạch giấy phép lái xe mô tô, ô tô.",d:"11/11/2026",ts:1794369960000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tiện ích", "Hợp tác", "Đời sống"],src:"https://phanhieuhcm.hvtc.edu.vn/x_117.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",nw:1,body:"Phân hiệu Học viện Tài chính tại TP. Hồ Chí Minh đã triển khai hợp tác với Công ty Cổ phần Đào tạo Lái xe Thủ Đức trong lĩnh vực đào tạo, tổ chức học và thi sát hạch cấp giấy phép lái xe mô tô và ô tô.\n\n## Sinh viên được gì?\nQua chương trình hợp tác, cán bộ, viên chức, người lao động và sinh viên được tư vấn, hướng dẫn đăng ký các khóa học lái xe mô tô và ô tô, đồng thời dễ tiếp cận thông tin về chương trình đào tạo.\n\nTheo Phân hiệu, có giấy phép lái xe giúp sinh viên chủ động hơn trong đi lại, học tập và chuẩn bị cho công việc sau khi tốt nghiệp. Cách đăng ký cụ thể, bạn theo dõi thông báo chính thức của Phân hiệu."},
 {id:"hoi-thao-khsv-2026-2027",cat:"hoc-thuat",t:"Hội thảo khoa học sinh viên 2026–2027: mời gửi bài đến 17/12",s:"Phân hiệu tổ chức hội thảo về phương pháp học tập và nghiên cứu khoa học trong bối cảnh chuyển đổi số. Hạn gửi bài trước ngày 17/12/2026.",d:"09/12/2026",ts:1796778000000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["NCKH", "Hội thảo", "Chuyển đổi số"],src:"https://www.facebook.com/AOF.HCMC/posts/pfbid02yxWNTwwtSLSbdo4TcQoj6ZU5dXkLXhcvcHGbtb6echJi2vfEDp7WRDxGVyRcdhNWl",srcn:"Fanpage Phân hiệu HVTC tại TP.HCM",body:"Phân hiệu Học viện Tài chính tại TP.HCM thông báo tổ chức Hội thảo khoa học sinh viên năm học 2026–2027, chủ đề “Phương pháp học tập và nghiên cứu khoa học dành cho sinh viên trong bối cảnh chuyển đổi số”.\n\n## Hội thảo hướng tới điều gì\n- Tạo diễn đàn để sinh viên chia sẻ cách học và cách làm nghiên cứu.\n- Giúp sinh viên năm nhất làm quen sớm với phương pháp nghiên cứu khoa học.\n- Bàn về cách dùng AI có trách nhiệm và giữ liêm chính học thuật.\n- Rèn kỹ năng viết, trình bày và phản biện.\n\n## Ai được tham gia\nHội thảo dành cho sinh viên Phân hiệu. Sinh viên trường khác cũng có thể tham gia nếu nhóm tác giả có ít nhất một sinh viên Phân hiệu.\n\n## Mốc thời gian\n- Hạn gửi bài: trước ngày 17/12/2026.\n- Hội thảo dự kiến diễn ra giữa tháng 1/2027 tại Phòng Hội thảo nhà B.\n\nThể lệ chi tiết và cách nộp bài xem trong bài đăng gốc trên fanpage của Phân hiệu."},
 {id:"nckh-cap-bo-2026",cat:"hoc-thuat",t:"7 đề tài sinh viên vào vòng cấp Bộ, mang về 1 giải Nhất",s:"Tại Giải thưởng Khoa học và Công nghệ dành cho sinh viên năm 2026, sinh viên Học viện Tài chính giành 1 giải Nhất, 3 giải Ba và 1 giải Khuyến khích.",d:"12/11/2026",ts:1794458220000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["NCKH", "Giải thưởng"],src:"https://phanhieuhcm.hvtc.edu.vn/x_119.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Năm 2026, Học viện Tài chính có 7 đề tài nghiên cứu khoa học sinh viên được chọn vào vòng thẩm định Giải thưởng Khoa học và Công nghệ dành cho sinh viên của Bộ Giáo dục và Đào tạo. Kết quả: 1 giải Nhất, 3 giải Ba và 1 giải Khuyến khích.\n\n## Đề tài giải Nhất\nGiải Nhất thuộc về sinh viên Nguyễn Mạnh Hoàng (lớp CQ61/01.03). Đề tài tìm hiểu các nhân tố ảnh hưởng đến ý định khởi nghiệp của thanh niên Việt Nam, trong đó xem xét vai trò điều tiết của hỗ trợ tài chính từ Chính phủ.\n\n## Sinh viên nghiên cứu những gì\nCác đề tài được chọn xuất phát từ hoạt động nghiên cứu ở các khoa, viện và Đoàn thanh niên, xoay quanh những vấn đề vừa có ý nghĩa lý luận vừa sát thực tiễn như chính sách tài khóa hay bất bình đẳng.\n\nĐây là tin chung của toàn Học viện. Với sinh viên Phân hiệu, danh sách đề tài đạt giải là gợi ý tốt về hướng nghiên cứu nếu bạn định tham gia hội thảo khoa học sinh viên sắp tới."},
 {id:"philosophy-olympiad-2026",cat:"hoc-thuat",t:"AOF Philosophy Olympiad 2026: đội Praxis giành ngôi Quán quân",s:"Bốn đội Praxis, Logos, Sophia và Dialectics so tài kiến thức triết học, tư duy logic và phản biện tại cơ sở Tăng Nhơn Phú.",d:"03/11/2026",ts:1793652840000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Olympic", "Triết học"],src:"https://phanhieuhcm.hvtc.edu.vn/x_111.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Sáng 03/11/2026, Phòng Hội thảo cơ sở Tăng Nhơn Phú trở thành sân chơi trí tuệ của sinh viên Phân hiệu với cuộc thi AOF Philosophy Olympiad 2026.\n\n## Bốn đội, một ngôi vị\nBốn đội Praxis, Logos, Sophia và Dialectics lần lượt vượt qua các phần trả lời câu hỏi, lập luận và phản biện. Sau nhiều lượt đối đáp sát nút, đội Praxis giành ngôi Quán quân.\n\n## Đưa triết học ra khỏi giáo trình\nCuộc thi biến những nguyên lý, phạm trù và quy luật vốn bị xem là khô khan thành các vấn đề gần gũi để sinh viên tranh luận. Mỗi đội phải vận dụng cùng lúc kiến thức, tư duy logic, khả năng phản biện và tinh thần đồng đội."},
 {id:"tiet-hoc-triet-hoc-cq64",cat:"hoc-thuat",t:"Một tiết Triết học “không khô” của sinh viên CQ64",s:"TS. Dương Quốc Quân kết hợp thuyết trình với làm việc nhóm, giúp những khái niệm trừu tượng trở nên gần gũi với tân sinh viên.",d:"28/10/2026",ts:1793138940000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Triết học", "Lớp học"],src:"https://phanhieuhcm.hvtc.edu.vn/x_107.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Triết học thường bị xem là môn nhiều lý thuyết và khó nhớ. Một tiết học của lớp CQ64 tại Phân hiệu cho thấy điều ngược lại.\n\n## Cách học khác đi\nLớp học do TS. Dương Quốc Quân, Trưởng khoa Lý luận chính trị của Học viện, giảng dạy. Thầy kết hợp phần giảng giải với hoạt động làm việc nhóm, để sinh viên tự thảo luận và trình bày cách hiểu của mình.\n\n## Vì sao điều này quan trọng\nTriết học cung cấp thế giới quan và phương pháp luận, nền tảng cho tư duy độc lập và khả năng phân tích. Khi sinh viên được trao đổi, đặt câu hỏi và liên hệ với đời sống, kiến thức không còn dừng ở trang giáo trình.\n\nÍt lâu sau, tinh thần này tiếp tục lan tỏa qua cuộc thi AOF Philosophy Olympiad 2026 tại Phân hiệu."},
 {id:"sr-icyreb-2026",cat:"hoc-thuat",t:"Sinh viên AOF báo cáo 5 công trình tại hội thảo quốc tế SR-ICYREB 2026",s:"Ngày 09–10/10/2026 tại UEH, đoàn giảng viên và sinh viên Học viện Tài chính tham dự hội thảo khoa học quốc tế dành cho sinh viên khối kinh tế, kinh doanh.",d:"10/10/2026",ts:1791584700000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["NCKH", "Hội thảo", "Quốc tế"],src:"https://phanhieuhcm.hvtc.edu.vn/x_94.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"SR-ICYREB 2026 là hội thảo quốc tế lần thứ 5 dành cho sinh viên nghiên cứu khoa học của các trường đại học kinh tế và kinh doanh, do Đại học Kinh tế TP.HCM (UEH) đăng cai trong hai ngày 09 và 10/10/2026. Chủ đề năm nay là phát triển bền vững, chuyển đổi số và chuyển dịch kinh tế toàn cầu.\n\n## Vài con số\n- Hơn 350 bài nghiên cứu gửi về.\n- 293 công trình được đăng trong kỷ yếu có mã ISBN.\n- 62 công trình được trình bày tại 12 phiên song song.\n\n## Dấu ấn của Học viện Tài chính\nĐoàn sinh viên Học viện có 5 bài được chọn báo cáo trực tiếp. Các bạn trình bày kết quả nghiên cứu và trả lời câu hỏi phản biện trước cộng đồng học thuật trong và ngoài nước.\n\nVới sinh viên, đây là dịp học cách đặt vấn đề, xây dựng lập luận và bảo vệ kết quả nghiên cứu, những kỹ năng cần cho bất kỳ đề tài nào sau này."},
 {id:"buoi-hoc-dau-tien-cq64",cat:"hoc-thuat",t:"Buổi học đầu tiên của tân sinh viên CQ64",s:"Trong tuần sinh hoạt công dân đầu khóa, Giám đốc Phân hiệu PGS.TS Vũ Văn Ninh giới thiệu tổng quan ngành Tài chính và truyền thống Học viện.",d:"09/09/2026",ts:1788901980000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tân sinh viên", "Lớp học"],src:"https://phanhieuhcm.hvtc.edu.vn/x_81.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Ngày 09/09/2026, sinh viên CQ64 của Phân hiệu có buổi học đầu tiên, nằm trong tuần sinh hoạt công dân – sinh viên đầu khóa.\n\n## Nội dung buổi học\nPGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, trực tiếp giảng chuyên đề về tổng quan ngành Tài chính, lịch sử hình thành và phát triển của Học viện Tài chính, cùng định hướng hợp tác quốc tế thời gian tới.\n\n## Hơn cả một buổi làm quen\nBuổi học giúp tân sinh viên hiểu điểm khác giữa đại học và phổ thông, biết thêm về hoạt động Đoàn – Hội và cơ hội nghiên cứu khoa học trong bốn năm tới. Không khí vừa hồi hộp vừa quyết tâm, mở đầu hành trình của khóa sinh viên đầu tiên tại Phân hiệu."},
 {id:"nhay-hien-dai-cq64",cat:"clb-doan-hoi",t:"Thi Nhảy hiện đại CQ64: “Dân chơi Dân ca” giành giải Nhất",s:"Cuộc thi chào mừng Ngày Nhà giáo Việt Nam 20/11 và Ngày Văn hóa Việt Nam 24/11, nơi sinh viên CQ64 kết hợp vũ đạo hiện đại với chất liệu truyền thống.",d:"24/11/2026",ts:1795481100000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Văn nghệ", "CQ64"],src:"https://phanhieuhcm.hvtc.edu.vn/x_139.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Hướng tới Ngày Nhà giáo Việt Nam 20/11 và Ngày Văn hóa Việt Nam 24/11, Phân hiệu tổ chức cuộc thi “Nhảy hiện đại” dành cho sinh viên khóa CQ64.\n\n## Từ ý tưởng đến sân khấu\nCác đội tự chọn chủ đề, xây dựng ý tưởng, biên đạo và tập luyện. Nhiều tiết mục pha trộn nét trẻ trung, hiện đại với thông điệp về truyền thống và lòng biết ơn thầy cô.\n\n## Kết quả\nTiết mục “Dân chơi Dân ca” giành giải Nhất. PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, trao giải cho đội thắng cuộc.\n\nCuộc thi là dịp để sinh viên năm nhất thể hiện cá tính, gắn kết với lớp và làm quen với phong trào văn nghệ của Phân hiệu."},
 {id:"khai-mac-giai-the-thao-truyen-thong",cat:"clb-doan-hoi",t:"Khai mạc Giải thể thao truyền thống chào mừng 20/11",s:"Chiều 18/11 tại nhà thi đấu đa năng, sáu đội với những cái tên đầy khí thế bước vào giải, mở màn bằng các trận chung kết pickleball.",d:"23/11/2026",ts:1795404960000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Thể thao", "Pickleball"],src:"https://phanhieuhcm.hvtc.edu.vn/x_132.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Chiều 18/11/2026, Phân hiệu khai mạc Giải thể thao truyền thống tại nhà thi đấu đa năng, trong chuỗi hoạt động chào mừng Ngày Nhà giáo Việt Nam 20/11. Giải có sự tham gia của cán bộ, giảng viên, người lao động và sinh viên.\n\n## Sáu đội, sáu cái tên\nCác đội gồm: Ai không hét, Victory, Odyssey, Về nhất, Yeah và Win-Won-Won. Chỉ nhìn tên đội đã thấy tinh thần thi đấu hào hứng.\n\n## Mở màn bằng pickleball\nPGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, phát biểu khai mạc. Ngay sau đó là các trận chung kết pickleball đôi nam – nữ và đôi nam với nhiều pha bóng đẹp.\n\nTheo ban tổ chức, giải nhằm nâng cao đời sống tinh thần, rèn luyện sức khỏe và thắt chặt tinh thần đoàn kết trong toàn Phân hiệu."},
 {id:"ngay-van-hoa-viet-nam-24-11",cat:"clb-doan-hoi",t:"Ngày Văn hóa Việt Nam 24/11: tôn vinh bản sắc trong giảng đường",s:"Học viện Tài chính tổ chức nhiều hoạt động văn hóa, trong đó có màn múa tập thể “Vũ điệu kết đoàn” của thầy cô và sinh viên.",d:"23/11/2026",ts:1795372260000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Văn hóa", "Văn nghệ"],src:"https://phanhieuhcm.hvtc.edu.vn/x_136.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Hướng tới Ngày Văn hóa Việt Nam 24/11, Học viện Tài chính tổ chức chuỗi hoạt động tôn vinh giá trị văn hóa dân tộc và xây dựng văn hóa học đường.\n\n## Những hoạt động nổi bật\n- Màn múa tập thể “Vũ điệu kết đoàn” của đại biểu, thầy cô và sinh viên tại lễ kỷ niệm chung các ngày 18/11, 20/11 và 24/11.\n- Con đường văn hóa với các trò chơi dân gian.\n- Sinh viên mặc trang phục của các dân tộc anh em.\n\n## Văn hóa trong môi trường đại học\nCộng đồng Học viện gồm thầy cô và sinh viên đến từ nhiều vùng miền, nhiều dân tộc. Theo Học viện, văn hóa học đường được vun đắp từ truyền thống tôn sư trọng đạo, tinh thần hiếu học và cách ứng xử văn minh trong từng hoạt động."},
 {id:"giai-the-thao-ngay-dau-tien",cat:"clb-doan-hoi",t:"Ngày thi đấu đầu tiên: kéo co, tiếp sức và pickleball",s:"Chiều 16/11, giải thể thao cán bộ, viên chức và sinh viên Phân hiệu chính thức khởi tranh với ba nội dung sôi nổi.",d:"16/11/2026",ts:1794782700000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Thể thao", "Pickleball"],src:"https://phanhieuhcm.hvtc.edu.vn/x_130.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Chiều 16/11/2026, giải thể thao dành cho cán bộ, viên chức, sinh viên và người học của Phân hiệu chính thức khởi tranh, hướng tới Ngày Nhà giáo Việt Nam 20/11.\n\n## Ba nội dung mở màn\n- Kéo co giữa các đội.\n- Chạy tiếp sức 200m nam – nữ và 200m nữ – nữ.\n- Pickleball đôi nam – nữ giữa sinh viên và cán bộ, giảng viên.\n\n## Không khí sân đấu\nKhuôn viên Phân hiệu rộn ràng từ đầu giờ chiều. Phần kéo co diễn ra kịch tính nhờ sự phối hợp và quyết tâm của các đội, còn pickleball cho thấy môn thể thao này đang ngày càng được yêu thích trong trường.\n\nGiải tiếp tục với lễ khai mạc chính thức và các trận chung kết vào chiều 18/11."},
 {id:"lien-chi-doan-phan-hieu",cat:"clb-doan-hoi",t:"Liên chi đoàn Phân hiệu: kết nối sức trẻ, lấy sinh viên làm trung tâm",s:"Giới thiệu vai trò, sứ mệnh và định hướng hoạt động của Liên chi đoàn Phân hiệu nhiệm kỳ 2026–2027.",d:"14/11/2026",ts:1794607500000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Đoàn - Hội", "CLB"],src:"https://phanhieuhcm.hvtc.edu.vn/x_125.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Liên chi đoàn Phân hiệu được thành lập và chỉ định Ban Chấp hành nhiệm kỳ 2026–2027. PGS.TS Vũ Văn Ninh, Giám đốc Phân hiệu, và TS. Phạm Minh Việt, Phó Giám đốc, trao quyết định.\n\n## Vai trò\nLiên chi đoàn là nơi tập hợp, định hướng và phát huy sức trẻ của sinh viên, với phương châm lấy sinh viên làm trung tâm và lấy sự trưởng thành của đoàn viên làm thước đo hiệu quả.\n\n## Định hướng sắp tới\n- Đổi mới cách giáo dục chính trị, truyền thống theo hướng gần gũi, dùng nền tảng số và hình thức tương tác.\n- Đẩy mạnh học tập và nghiên cứu khoa học: tọa đàm, cuộc thi chuyên môn, kết nối chuyên gia và doanh nghiệp; khuyến khích dùng AI có trách nhiệm.\n- Phát triển các câu lạc bộ theo hướng chuyên nghiệp, có kế hoạch hoạt động theo từng học kỳ.\n\nTinh thần Liên chi đoàn chọn cho tuổi trẻ Phân hiệu: “Bản lĩnh – Tiên phong – Sáng tạo – Cống hiến”."},
 {id:"ra-mat-lien-chi-doan-5-clb",cat:"clb-doan-hoi",t:"Ra mắt Liên chi đoàn và 5 câu lạc bộ sinh viên của Phân hiệu",s:"Chiều 09/11, Phân hiệu công bố quyết định thành lập Liên chi đoàn, 5 câu lạc bộ trực thuộc và giao nhiệm vụ nghiên cứu khoa học cho sinh viên.",d:"10/11/2026",ts:1794274920000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["CLB", "Đoàn - Hội", "NCKH"],src:"https://phanhieuhcm.hvtc.edu.vn/x_113.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Chiều 09/11/2026, Phân hiệu tổ chức hội nghị công bố quyết định thành lập Liên chi đoàn, các câu lạc bộ trực thuộc và giao nhiệm vụ nghiên cứu khoa học cho sinh viên. Đây là bước mở đầu cho phong trào sinh viên tại Phân hiệu.\n\n## 5 câu lạc bộ đầu tiên\n- CLB Sinh viên Nghiên cứu khoa học\n- CLB Văn nghệ – Thể thao\n- CLB Kế toán – Kiểm toán\n- CLB AI – Truyền thông\n- CLB Tài chính – Ngân hàng\n\n## Ban Chấp hành Liên chi đoàn\nBan Chấp hành gồm 9 thành viên ra mắt tại hội nghị. Tham dự có PGS.TS Vũ Văn Ninh (Giám đốc Phân hiệu), TS. Phạm Minh Việt (Phó Giám đốc) và ThS. Trần Thị Hương (giảng viên khoa Kế toán – Quản lý).\n\nBạn quan tâm câu lạc bộ nào? Hãy theo dõi fanpage Phân hiệu để cập nhật thông báo tuyển thành viên."},
 {id:"chu-nhat-xanh-ky-tuc-xa",cat:"doi-song",t:"“Chủ nhật Xanh”: sinh viên cùng làm đẹp ký túc xá",s:"Mỗi sáng Chủ nhật, sinh viên ở ký túc xá Phân hiệu cùng dọn dẹp, phân loại rác và chăm cây với khẩu hiệu “Ký túc xá là nhà – sinh viên là chủ”.",d:"01/11/2026",ts:1793506500000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tình nguyện", "Môi trường"],src:"https://phanhieuhcm.hvtc.edu.vn/x_110.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Phong trào “Chủ nhật Xanh” được duy trì vào sáng Chủ nhật hằng tuần tại ký túc xá Phân hiệu, với khẩu hiệu “Ký túc xá là nhà – sinh viên là chủ”.\n\n## Những việc nhỏ mỗi tuần\n- Quét dọn hành lang, cầu thang và khu sinh hoạt chung.\n- Thu gom, phân loại rác thải.\n- Chăm sóc cây xanh, sắp xếp lại khuôn viên.\n\n## Ý nghĩa\nNhững việc này không cần nhiều công sức hay kinh phí, nhưng tạo ra không gian sống sạch, thoáng và thân thiện. Điều đáng quý nhất là tinh thần tự giác: sinh viên xem ký túc xá như ngôi nhà thứ hai và tự tay giữ gìn nó."},
 {id:"kham-suc-khoe-cq64",cat:"doi-song",t:"Khám sức khỏe đầu khóa cho sinh viên CQ64",s:"Chiều 23/9, Phân hiệu phối hợp Bệnh viện Lê Văn Việt khám sức khỏe cho tân sinh viên ngay tại trường.",d:"29/09/2026",ts:1790654520000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tân sinh viên", "Sức khỏe"],src:"https://phanhieuhcm.hvtc.edu.vn/x_89.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Chiều 23/9/2026, Phân hiệu phối hợp cùng Bệnh viện Lê Văn Việt tổ chức khám sức khỏe đầu năm cho sinh viên CQ64 ngay trong khuôn viên trường.\n\n## Các hạng mục khám\n- Đo huyết áp, chiều cao, cân nặng.\n- Xét nghiệm máu cơ bản.\n- Kiểm tra thị lực, tim mạch, tai – mũi – họng, răng hàm mặt.\n- Tư vấn dinh dưỡng và thói quen sinh hoạt.\n\n## Vì sao cần khám đầu khóa\nKhám sớm giúp phát hiện và phòng ngừa các vấn đề sức khỏe tiềm ẩn, đồng thời giúp sinh viên có kế hoạch ăn uống, nghỉ ngơi hợp lý để học tập lâu dài."},
 {id:"hoc-bong-thap-sang-duong-que",cat:"clb-doan-hoi",t:"Trao học bổng và bàn giao công trình “Thắp sáng đường quê hương”",s:"Ngày 18/9, Học viện Tài chính cùng Tỉnh đoàn và chính quyền địa phương trao học bổng cho học sinh khó khăn và bàn giao hệ thống đèn đường ở xã Vĩnh Xuân, Trà Côn.",d:"29/09/2026",ts:1790651280000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tình nguyện", "Học bổng"],src:"https://phanhieuhcm.hvtc.edu.vn/x_88.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Ngày 18/9/2026, Ban Thường vụ Tỉnh đoàn phối hợp với Học viện Tài chính và chính quyền địa phương trao học bổng cho học sinh có hoàn cảnh khó khăn tại hai xã Vĩnh Xuân và Trà Côn.\n\n## Tiếp sức đến trường\nNhững suất học bổng vừa hỗ trợ vật chất, vừa động viên các em tiếp tục cố gắng trong học tập và giảm bớt gánh nặng cho gia đình.\n\n## Thắp sáng đường quê\nCùng ngày, công trình thanh niên “Thắp sáng đường quê hương” được bàn giao cho địa phương. Các tuyến đường ấp có thêm hệ thống đèn điện, giúp người dân đi lại an toàn hơn vào ban đêm và góp phần xây dựng nông thôn mới. NGƯT.PGS.TS Nguyễn Đào Tùng cùng đoàn công tác của Học viện trực tiếp trao công trình."},
 {id:"khai-giang-2026-2027",cat:"doi-song",t:"Phân hiệu hòa chung Lễ khai giảng năm học 2026–2027",s:"Sáng 05/9, cán bộ, giảng viên và sinh viên theo dõi Lễ khai giảng toàn quốc tại điểm cầu Phân hiệu.",d:"05/09/2026",ts:1788580020000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tân sinh viên", "Sự kiện"],src:"https://phanhieuhcm.hvtc.edu.vn/x_78.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Sáng 05/9/2026, Phân hiệu Học viện Tài chính tại TP.HCM tham dự Lễ khai giảng năm học 2026–2027 toàn quốc qua điểm cầu tại trường.\n\n## Không khí tại điểm cầu\nCán bộ, giảng viên và sinh viên cùng theo dõi chương trình trong không khí trang trọng mà vẫn đầy hứng khởi của ngày đầu năm học.\n\n## Thông điệp năm học\nTừ điểm cầu TP.HCM, tinh thần “Đổi mới – Sáng tạo – Hội nhập – Phát triển” được gửi tới từng thầy cô và sinh viên. Với khóa sinh viên đầu tiên của Phân hiệu, đây là lễ khai giảng đầu tiên trên giảng đường đại học."},
 {id:"le-nhap-hoc-khoa-64",cat:"doi-song",t:"Lễ nhập học của sinh viên chính quy Khóa 64",s:"Ngày 23/8 tại Hội trường A, tân sinh viên Khóa 64 chính thức bắt đầu hành trình tại Phân hiệu Học viện Tài chính ở TP.HCM.",d:"23/08/2026",ts:1787444280000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tân sinh viên", "Sự kiện"],src:"https://phanhieuhcm.hvtc.edu.vn/x_71.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Ngày 23/8/2026, Phân hiệu tổ chức Lễ nhập học cho sinh viên chính quy Khóa 64 tại Hội trường A, với sự tham dự của lãnh đạo Phân hiệu, cán bộ, giảng viên, tân sinh viên và phụ huynh.\n\n## Đón tiếp chu đáo\nNgay từ đầu giờ, các bộ phận phối hợp hướng dẫn thủ tục để tân sinh viên hoàn tất hồ sơ nhanh và làm quen với môi trường mới.\n\n## Lời nhắn gửi\nLãnh đạo Phân hiệu chúc mừng các bạn trở thành thành viên của cộng đồng Học viện Tài chính và nhắn nhủ rằng bậc đại học đòi hỏi không chỉ tích lũy kiến thức, mà còn chủ động hình thành phương pháp học, bản lĩnh nghề nghiệp và khả năng thích ứng.\n\nCùng ngày, tân sinh viên còn được dự tọa đàm định hướng nghề nghiệp với chuyên gia ngân hàng, logistics, kế toán và công nghệ."},
 {id:"bao-cao-thuc-te-5-hai-quan-logistics",cat:"kien-tap",t:"Báo cáo thực tế số 5: gặp chuyên gia Hải quan và Logistics",s:"Đại diện Chi cục Hải quan khu vực II và Giám đốc điều hành Terra Logistics chia sẻ về nghề, khép lại chuỗi 5 buổi báo cáo thực tế.",d:"14/11/2026",ts:1794609600000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Báo cáo thực tế", "Logistics", "Hải quan"],src:"https://phanhieuhcm.hvtc.edu.vn/x_127.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Buổi báo cáo thực tế số 5 với chủ đề “Hải quan và Logistics” khép lại chuỗi 5 buổi báo cáo thực tế của Phân hiệu trong học kỳ này.\n\n## Khách mời\n- Ông Đinh Đức Giang, đại diện Chi cục Hải quan khu vực II.\n- Ông Võ Thanh Tùng, Giám đốc điều hành Công ty TNHH Terra Logistics.\n\nVề phía Phân hiệu có TS. Phạm Minh Việt (Phó Giám đốc), PGS.TS Nguyễn Thế Anh (Chủ tịch Công đoàn) và ThS. Trần Thị Hương (Bí thư Liên chi đoàn).\n\n## Sinh viên học được gì\n- Về hải quan: quy trình làm thủ tục, ứng dụng công nghệ thông tin trong quản lý, quy định với hàng hóa xuất nhập khẩu và yêu cầu năng lực của người làm nghề.\n- Về logistics: hoạt động của một doanh nghiệp logistics, vai trò của logistics trong nền kinh tế và mối liên hệ chặt chẽ giữa logistics với hải quan.\n\nCuối buổi, sinh viên giao lưu, đặt câu hỏi trực tiếp với hai khách mời."},
 {id:"ngay-hoi-tuyen-dung-2026",cat:"kien-tap",t:"Ngày hội tuyển dụng và Văn hóa nghề nghiệp 2026",s:"Học viện Tài chính tổ chức ngày hội kết nối sinh viên với doanh nghiệp trong chuỗi hoạt động tháng 11, kèm lời khuyên để chuẩn bị đi tìm việc.",d:"13/11/2026",ts:1794509760000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Tuyển dụng", "Hướng nghiệp"],src:"https://phanhieuhcm.hvtc.edu.vn/x_123.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Trong chuỗi hoạt động tháng 11/2026, Học viện Tài chính tổ chức Ngày hội tuyển dụng và Văn hóa nghề nghiệp, cầu nối giữa nhà trường, doanh nghiệp và sinh viên.\n\n## Doanh nghiệp cần gì ở sinh viên\nNgoài bằng cấp và điểm số, nhà tuyển dụng quan tâm đến khả năng vận dụng kiến thức, tư duy phân tích, giao tiếp, làm việc nhóm, giải quyết vấn đề và sử dụng công nghệ.\n\n## Chuẩn bị trước khi đến ngày hội\n- Chuẩn bị hồ sơ xin việc phù hợp với vị trí muốn ứng tuyển.\n- Tìm hiểu trước về doanh nghiệp và yêu cầu công việc.\n- Chuẩn bị sẵn vài câu hỏi để trao đổi với nhà tuyển dụng.\n- Đầu tư ngoại ngữ, kỹ năng số và tư duy phản biện.\n\nTheo bài viết, giảng đường là nơi khởi đầu tri thức, còn sự chủ động của người học là chìa khóa mở ra cơ hội nghề nghiệp."},
 {id:"bao-cao-thuc-te-4-ke-toan-kiem-toan",cat:"kien-tap",t:"Báo cáo thực tế số 4: nghề Kế toán – Kiểm toán nhìn từ người trong cuộc",s:"Ông Nguyễn Ngọc Thắng, Giám đốc Công ty TNHH Kiểm toán T.L.C, chia sẻ đặc thù công việc, yêu cầu chuyên môn và kỹ năng cần có.",d:"11/11/2026",ts:1794349080000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Báo cáo thực tế", "Kế toán", "Kiểm toán"],src:"https://phanhieuhcm.hvtc.edu.vn/x_118.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Đằng sau mỗi báo cáo tài chính là câu chuyện về hoạt động kinh doanh và trách nhiệm nghề nghiệp. Đó là tinh thần của buổi báo cáo thực tế số 4, chủ đề “Kế toán – Kiểm toán”.\n\n## Báo cáo viên\nÔng Nguyễn Ngọc Thắng, Giám đốc Công ty TNHH Kiểm toán T.L.C, cùng cán bộ của công ty. Về phía Phân hiệu có PGS.TS Vũ Văn Ninh, TS. Phạm Minh Việt, PGS.TS Nguyễn Thế Anh và ThS. Trần Thị Hương.\n\n## Nội dung chính\n- Đặc thù công việc của kế toán và kiểm toán viên.\n- Yêu cầu chuyên môn và kỹ năng sinh viên cần chuẩn bị.\n- Cơ hội nghề nghiệp trong lĩnh vực kiểm toán.\n\nPhần hỏi đáp diễn ra sôi nổi. Những bạn có câu hỏi hay được công ty tặng quà."},
 {id:"bao-cao-thuc-te-3-ai-chuyen-doi-so",cat:"kien-tap",t:"Báo cáo thực tế số 3: AI và chuyển đổi số trong doanh nghiệp",s:"ThS. Nguyễn Việt Cường, Trưởng phòng AI và Chuyển đổi số của Công ty Việt Phát, giúp sinh viên bắt nhịp xu hướng công nghệ mới.",d:"10/11/2026",ts:1794280260000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Báo cáo thực tế", "AI", "Chuyển đổi số"],src:"https://phanhieuhcm.hvtc.edu.vn/x_115.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Sáng 09/11/2026, Phân hiệu tổ chức buổi báo cáo thực tế số 3, chủ đề “AI và Chuyển đổi số”. Báo cáo viên là ThS. Nguyễn Việt Cường, Trưởng phòng AI và Chuyển đổi số, Công ty Cổ phần Thiết kế Xây dựng Việt Phát.\n\n## Lời mở đầu của Giám đốc Phân hiệu\nPGS.TS Vũ Văn Ninh nhấn mạnh việc đưa kiến thức thực tiễn vào đào tạo, nhất là khi AI đang thay đổi thị trường lao động. Thầy khuyến khích sinh viên chủ động cập nhật kiến thức, đổi mới tư duy và học tập suốt đời.\n\n## Nội dung chính\n- Vai trò của AI trong nền kinh tế số và những thay đổi trong quản lý, vận hành doanh nghiệp.\n- Các giải pháp chuyển đổi số giúp tối ưu quy trình và nâng cao năng lực cạnh tranh.\n- Cách dùng AI trong học tập và công việc một cách hiệu quả, chủ động và có trách nhiệm.\n\nSinh viên đặt nhiều câu hỏi về tình huống ứng dụng AI thực tế, kỹ năng cần có trong thời đại số và các cơ hội nghề nghiệp mới."},
 {id:"bao-cao-thuc-te-1-ngan-hang",cat:"kien-tap",t:"Báo cáo thực tế số 1: nghề ngân hàng qua chia sẻ của VietinBank Thủ Đức",s:"Ba cán bộ VietinBank Chi nhánh Thủ Đức giới thiệu các vị trí phổ biến trong ngân hàng và hành trang sinh viên cần chuẩn bị từ năm nhất.",d:"05/11/2026",ts:1793825400000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Báo cáo thực tế", "Ngân hàng"],src:"https://phanhieuhcm.hvtc.edu.vn/x_112.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Sáng 05/11/2026, Phân hiệu mở đầu chuỗi báo cáo thực tế với buổi 01, chủ đề “Lĩnh vực Ngân hàng”, cùng đại diện Ngân hàng TMCP Công Thương Việt Nam (VietinBank) Chi nhánh Thủ Đức.\n\n## Báo cáo viên\n- Bà Phan Thị Trang, Phó Trưởng phòng Khách hàng doanh nghiệp.\n- Ông Đỗ Quang Sinh, Trưởng phòng Giao dịch Hiệp Phú.\n- Bà Trần Thị Thu Hà, cán bộ phòng Bán lẻ.\n\n## Nội dung chính\nBà Phan Thị Trang giới thiệu các vị trí công việc phổ biến trong ngân hàng, kỹ năng cần có trong môi trường chuyên nghiệp và kinh nghiệm từ thực tế công tác. Nhờ vậy, sinh viên hình dung được mình muốn đảm nhận vị trí nào sau khi ra trường để đặt mục tiêu học tập ngay từ năm nhất.\n\nPhần hỏi đáp sôi nổi với nhiều câu hỏi về nghiệp vụ ngân hàng, kỹ năng nghề nghiệp và cơ hội phát triển trong ngành."},
 {id:"hoi-doanh-nghiep-tang-nhon-phu",cat:"kien-tap",t:"Phân hiệu kết nối Hội Doanh nghiệp phường Tăng Nhơn Phú",s:"Chiều 23/9, Phân hiệu dự hội nghị gặp gỡ doanh nghiệp nhân 1 năm thành lập Hội Doanh nghiệp phường, mở rộng mạng lưới đối tác cho sinh viên.",d:"24/10/2026",ts:1792787160000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Doanh nghiệp", "Hợp tác"],src:"https://phanhieuhcm.hvtc.edu.vn/x_101.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Chiều 23/9/2026, nhân dịp kỷ niệm 1 năm thành lập Hội Doanh nghiệp phường Tăng Nhơn Phú, Phân hiệu tham dự hội nghị gặp gỡ doanh nghiệp do UBND phường tổ chức. TS. Phạm Minh Việt, Phó Giám đốc Phân hiệu, dự và giao lưu cùng các doanh nghiệp trên địa bàn.\n\n## Vì sao điều này liên quan đến sinh viên\nKết nối với doanh nghiệp quanh trường là cơ sở để hai bên trao đổi nhu cầu nhân lực, phối hợp đào tạo, nghiên cứu và mở thêm cơ hội tham quan, kiến tập, thực tập cho sinh viên.\n\n## Điểm mới\nTại hội nghị, Hội Doanh nghiệp phường ra mắt văn phòng trên đường Hồ Thị Tư, cùng phường Tăng Nhơn Phú với cơ sở của Phân hiệu."},
 {id:"toa-dam-nghe-nghiep-ngay-nhap-hoc",cat:"kien-tap",t:"Tọa đàm nghề nghiệp ngay trong ngày nhập học Khóa 64",s:"Chuyên gia từ Agribank, ICD Tân Cảng Sóng Thần, Kế toán Đồng Hưng và TADA LABS chia sẻ cơ hội nghề nghiệp tài chính, kế toán, kiểm toán trong kỷ nguyên số.",d:"24/08/2026",ts:1787528880000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Hướng nghiệp", "Tân sinh viên", "Chuyển đổi số"],src:"https://phanhieuhcm.hvtc.edu.vn/x_73.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Sáng 23/8/2026, ngay sau khi hoàn tất thủ tục nhập học, tân sinh viên Khóa 64 dự tọa đàm “Cơ hội và triển vọng nghề nghiệp lĩnh vực Tài chính, Kế toán, Kiểm toán trong kỷ nguyên số”.\n\n## Diễn giả\n- Ông Hồ Viết Đông Lâm, Phó Giám đốc Agribank Chi nhánh TP.HCM.\n- Ông Đỗ Thanh Tùng, Phó Trưởng phòng Kế hoạch kinh doanh, Công ty CP ICD Tân Cảng Sóng Thần.\n- Ông Chung Thành Tiến, Chủ tịch HĐTV Công ty TNHH Dịch vụ Kế toán Đồng Hưng.\n- Ông Hà Vĩnh Phú, Giám đốc Công ty TNHH TADA LABS.\n\n## Những điều đáng nhớ\n- Ngân hàng cần người trẻ thích ứng nhanh với công nghệ, có tư duy dữ liệu và biết gắn kiến thức chuyên môn với quy trình số.\n- Logistics mở ra nhiều cơ hội nhưng đòi hỏi nghiệp vụ, ngoại ngữ và khả năng làm việc trong môi trường quốc tế.\n- Với kế toán – kiểm toán, AI tự động hóa nhiều việc lặp lại, nên người làm nghề cần chuyển từ thực hiện nghiệp vụ sang phân tích, kiểm soát và tạo giá trị.\n\nNội dung tọa đàm gắn với các chương trình tân sinh viên đang học, gồm Hải quan và Logistics (định hướng FIATA), Phân tích tài chính và Kiểm toán (định hướng ICAEW CFAB), Tài chính doanh nghiệp và Kế toán doanh nghiệp (định hướng ACCA)."},
 {id:"hop-tac-doanh-nghiep-cho-sinh-vien",cat:"kien-tap",t:"Mở rộng hợp tác doanh nghiệp, xây hệ sinh thái đồng hành cùng sinh viên",s:"Ngay từ khi thành lập, Phân hiệu ký kết hợp tác với Agribank, Sagonap và nhiều đơn vị để mở thêm cơ hội tham quan, kiến tập và thực tập.",d:"03/07/2026",ts:1783036440000,a:"Ban biên tập tổng hợp",v:0,lk:0,cm:0,tags:["Doanh nghiệp", "Hợp tác", "Kiến tập"],src:"https://phanhieuhcm.hvtc.edu.vn/x_41.html",srcn:"Website Phân hiệu HVTC tại TP.HCM",body:"Ngay sau khi được thành lập, Phân hiệu xác định hợp tác đối ngoại là một nhiệm vụ trọng tâm: mở rộng kết nối với doanh nghiệp, tổ chức nghề nghiệp và cơ quan quản lý để đào tạo gắn với thực tiễn.\n\n## Một số đối tác\n- Hợp tác chiến lược toàn diện với Agribank Chi nhánh TP.HCM.\n- Hợp tác chiến lược với Công ty CP Giám định Thẩm định Sài Gòn (Sagonap).\n- Làm việc với Trường Đại học Công nghệ Kỹ thuật TP.HCM.\n\n## Sinh viên được gì\nDoanh nghiệp không chỉ là nơi tuyển dụng mà còn cùng tham gia vào quá trình đào tạo. Các hoạt động dự kiến gồm tọa đàm chuyên đề, giao lưu doanh nhân, tham quan doanh nghiệp, kiến tập, thực tập và kết nối việc làm."}
];
const today=new Date();today.setHours(0,0,0,0);
const addD=n=>{const d=new Date(today);d.setDate(d.getDate()+n);return d};
const OPP=[
 /* Chỉ đưa lên cơ hội có thông báo chính thức. slot/got chỉ dùng khi nhóm tự mở đăng ký trên trang;
    cơ hội không có slot sẽ dẫn tới thể lệ và thông báo gốc. */
 {id:'hoi-thao-khsv-2026-2027',t:'Hội thảo khoa học sinh viên năm học 2026–2027',k:'Hội thảo NCKH',cat:'hoc-thuat',org:'Phân hiệu HVTC tại TP.HCM',s:'Chủ đề: phương pháp học tập và nghiên cứu khoa học trong bối cảnh chuyển đổi số. Hội thảo dự kiến diễn ra giữa tháng 01/2027.',d:new Date(2026,11,16),dll:'Hạn nhận bài',dlt:'trước 17/12/2026',post:'hoi-thao-khsv-2026-2027',src:'https://www.facebook.com/AOF.HCMC/posts/pfbid02yxWNTwwtSLSbdo4TcQoj6ZU5dXkLXhcvcHGbtb6echJi2vfEDp7WRDxGVyRcdhNWl'}
];
const EVENTS=[
 /* Hoạt động thật, lấy từ các bài viết (post) trên trang. time để trống nếu bài gốc không ghi giờ. */
 {id:'tap-huan-pccc',t:'Tập huấn phòng cháy, chữa cháy và cứu nạn, cứu hộ',d:new Date(2026,11,21),time:'Chiều',w:'Hội trường và khuôn viên Phân hiệu',cat:'doi-song',org:'Phân hiệu và Phòng PC07, Công an TP.HCM',post:'tap-huan-pccc-cnch-2026'},
 {id:'tong-ket-2026',t:'Hội nghị tổng kết công tác năm 2026 của Phân hiệu',d:new Date(2026,11,18),time:'Sáng',w:'Phòng Hội thảo B005',cat:'doi-song',org:'Phân hiệu HVTC tại TP.HCM',post:'tong-ket-cong-tac-phan-hieu-2026'},
 {id:'thoi-hoa-lua',t:'Sinh hoạt chuyên đề “Thời hoa lửa”',d:new Date(2026,11,15),time:'',w:'Học viện Tài chính',cat:'clb-doan-hoi',org:'Học viện Tài chính',post:'thoi-hoa-lua-2026'},
 {id:'hoi-thao-cfa',t:'Hội thảo “Tương lai ngành Tài chính” cùng Viện CFA',d:new Date(2026,11,11),time:'',w:'Học viện Tài chính',cat:'hoc-thuat',org:'Học viện, Viện CFA và Smart Train Academy',post:'hop-tac-vien-cfa-2026'},
 {id:'han-bai-hoi-thao-khsv',t:'Hạn cuối gửi bài Hội thảo khoa học sinh viên',d:new Date(2026,11,16),time:'',w:'Nộp theo thể lệ trên fanpage Phân hiệu',cat:'hoc-thuat',org:'Phân hiệu HVTC tại TP.HCM',post:'hoi-thao-khsv-2026-2027',opp:'hoi-thao-khsv-2026-2027'},
 {id:'tong-ket-tntn-he-2026',t:'Hội nghị tổng kết Chiến dịch Thanh niên tình nguyện hè 2026',d:new Date(2026,10,19),time:'Chiều',w:'Hội trường D201, cơ sở 69 Đức Thắng, Hà Nội',cat:'clb-doan-hoi',org:'Đoàn Thanh niên – Hội Sinh viên Học viện',post:'tong-ket-tinh-nguyen-he-2026'},
 {id:'khai-mac-the-thao',t:'Khai mạc Giải thể thao truyền thống chào mừng 20/11',d:new Date(2026,10,18),time:'Chiều',w:'Nhà thi đấu đa năng',cat:'clb-doan-hoi',org:'Phân hiệu HVTC tại TP.HCM',post:'khai-mac-giai-the-thao-truyen-thong'},
 {id:'the-thao-ngay-dau',t:'Giải thể thao: kéo co, tiếp sức và pickleball',d:new Date(2026,10,16),time:'Chiều',w:'Phân hiệu HVTC tại TP.HCM',cat:'clb-doan-hoi',org:'Phân hiệu HVTC tại TP.HCM',post:'giai-the-thao-ngay-dau-tien'},
 {id:'ra-mat-lcd',t:'Ra mắt Liên chi đoàn và 5 câu lạc bộ sinh viên',d:new Date(2026,10,9),time:'Chiều',w:'Phân hiệu HVTC tại TP.HCM',cat:'clb-doan-hoi',org:'Phân hiệu HVTC tại TP.HCM',post:'ra-mat-lien-chi-doan-5-clb'},
 {id:'bctt-3',t:'Báo cáo thực tế số 3: AI và chuyển đổi số',d:new Date(2026,10,9),time:'Sáng',w:'Phân hiệu HVTC tại TP.HCM',cat:'kien-tap',org:'Phân hiệu HVTC tại TP.HCM',post:'bao-cao-thuc-te-3-ai-chuyen-doi-so'},
 {id:'bctt-1',t:'Báo cáo thực tế số 1: lĩnh vực Ngân hàng',d:new Date(2026,10,5),time:'Sáng',w:'Phân hiệu HVTC tại TP.HCM',cat:'kien-tap',org:'Phân hiệu và VietinBank Thủ Đức',post:'bao-cao-thuc-te-1-ngan-hang'},
 {id:'olympiad-triet',t:'AOF Philosophy Olympiad 2026',d:new Date(2026,10,3),time:'Sáng',w:'Phòng Hội thảo, cơ sở Tăng Nhơn Phú',cat:'hoc-thuat',org:'Phân hiệu HVTC tại TP.HCM',post:'philosophy-olympiad-2026'},
 {id:'sr-icyreb-1',t:'Hội thảo quốc tế SR-ICYREB 2026 (ngày 1)',d:new Date(2026,9,9),time:'',w:'Đại học Kinh tế TP.HCM (UEH)',cat:'hoc-thuat',org:'Học viện Tài chính tham dự',post:'sr-icyreb-2026'},
 {id:'sr-icyreb-2',t:'Hội thảo quốc tế SR-ICYREB 2026 (ngày 2)',d:new Date(2026,9,10),time:'',w:'Đại học Kinh tế TP.HCM (UEH)',cat:'hoc-thuat',org:'Học viện Tài chính tham dự',post:'sr-icyreb-2026'},
 {id:'le-cong-bo-qd',t:'Lễ công bố Quyết định thành lập Phân hiệu và chào năm học mới',d:new Date(2026,8,20),time:'Sáng',w:'',cat:'doi-song',org:'Học viện Tài chính',post:'le-cong-bo-thanh-lap-phan-hieu'},
 {id:'kham-suc-khoe',t:'Khám sức khỏe đầu khóa cho sinh viên CQ64',d:new Date(2026,8,23),time:'Chiều',w:'Khuôn viên Phân hiệu',cat:'doi-song',org:'Phân hiệu và Bệnh viện Lê Văn Việt',post:'kham-suc-khoe-cq64'},
 {id:'hoi-dn-tnp',t:'Gặp gỡ Hội Doanh nghiệp phường Tăng Nhơn Phú',d:new Date(2026,8,23),time:'Chiều',w:'Phường Tăng Nhơn Phú',cat:'kien-tap',org:'UBND phường Tăng Nhơn Phú',post:'hoi-doanh-nghiep-tang-nhon-phu'},
 {id:'thap-sang-duong-que',t:'Trao học bổng, bàn giao công trình “Thắp sáng đường quê”',d:new Date(2026,8,18),time:'',w:'Xã Vĩnh Xuân và xã Trà Côn',cat:'clb-doan-hoi',org:'Học viện Tài chính và Tỉnh đoàn',post:'hoc-bong-thap-sang-duong-que'},
 {id:'buoi-hoc-dau',t:'Buổi học đầu tiên của tân sinh viên CQ64',d:new Date(2026,8,9),time:'',w:'Phân hiệu HVTC tại TP.HCM',cat:'hoc-thuat',org:'Phân hiệu HVTC tại TP.HCM',post:'buoi-hoc-dau-tien-cq64'},
 {id:'khai-giang',t:'Lễ khai giảng năm học 2026–2027',d:new Date(2026,8,5),time:'Sáng',w:'Điểm cầu Phân hiệu',cat:'doi-song',org:'Phân hiệu HVTC tại TP.HCM',post:'khai-giang-2026-2027'},
 {id:'toa-dam-nhap-hoc',t:'Tọa đàm nghề nghiệp cho tân sinh viên Khóa 64',d:new Date(2026,7,23),time:'Sáng',w:'Phân hiệu HVTC tại TP.HCM',cat:'kien-tap',org:'Phân hiệu HVTC tại TP.HCM',post:'toa-dam-nghe-nghiep-ngay-nhap-hoc'},
 {id:'bv-le-van-viet',t:'Làm việc với Bệnh viện Lê Văn Việt về chăm sóc sức khỏe sinh viên',d:new Date(2026,7,5),time:'',w:'',cat:'doi-song',org:'Phân hiệu HVTC tại TP.HCM',post:'hop-tac-benh-vien-le-van-viet'},
 {id:'vcb-tay-sai-gon',t:'Làm việc với Vietcombank Chi nhánh Tây Sài Gòn',d:new Date(2026,6,28),time:'',w:'Phân hiệu HVTC tại TP.HCM',cat:'kien-tap',org:'Phân hiệu và Vietcombank Tây Sài Gòn',post:'hop-tac-vietcombank-tay-sai-gon'},
 {id:'nhap-hoc-k64',t:'Lễ nhập học sinh viên chính quy Khóa 64',d:new Date(2026,7,23),time:'',w:'Hội trường A',cat:'doi-song',org:'Phân hiệu HVTC tại TP.HCM',post:'le-nhap-hoc-khoa-64'}
];
const CLUBS=[
 /* 5 CLB đầu tiên trực thuộc Liên chi đoàn Phân hiệu, ra mắt chiều 09/11/2026 (bài ra-mat-lien-chi-doan-5-clb).
    Chưa có số thành viên chính thức nên trang không hiện con số. */
 {id:'clb-nckh',ab:'NCKH',n:'CLB Sinh viên Nghiên cứu khoa học',type:'Học thuật',s:'Dành cho sinh viên quan tâm đến nghiên cứu khoa học, đề tài sinh viên và hội thảo khoa học.'},
 {id:'clb-ke-toan-kiem-toan',ab:'KT',n:'CLB Kế toán – Kiểm toán',type:'Học thuật',s:'Dành cho sinh viên quan tâm đến chuyên môn kế toán, kiểm toán.'},
 {id:'clb-tai-chinh-ngan-hang',ab:'TC',n:'CLB Tài chính – Ngân hàng',type:'Học thuật',s:'Dành cho sinh viên quan tâm đến lĩnh vực tài chính, ngân hàng.'},
 {id:'clb-ai-truyen-thong',ab:'AI',n:'CLB AI – Truyền thông',type:'Công nghệ - Truyền thông',s:'Dành cho sinh viên quan tâm đến trí tuệ nhân tạo, công nghệ số và truyền thông.'},
 {id:'clb-van-nghe-the-thao',ab:'VN',n:'CLB Văn nghệ – Thể thao',type:'Văn nghệ - Thể thao',s:'Dành cho sinh viên yêu thích văn nghệ, thể thao và các phong trào của Phân hiệu.'}
];

/* ===== Thông tin chính thức về Phân hiệu (dùng cho Cẩm nang, Thông báo, tìm kiếm và trợ lý) =====
   Mọi mục đều có link nguồn trên website Phân hiệu (phanhieuhcm.hvtc.edu.vn). Khi Phân hiệu cập nhật, sửa ở đây. */
const PH='https://phanhieuhcm.hvtc.edu.vn/';
const NOTICES=[
 {id:'x149',k:'Học vụ',t:'Lịch thi và hình thức thi kết thúc học phần các môn học giai đoạn 3 & 4, học kỳ I năm học 2026–2027',d:'02/12/2026',u:PH+'x_149.html'},
 {id:'x143',k:'Hành chính',t:'Thông báo về tên gọi của một số đơn vị thuộc Học viện Tài chính theo Quy chế tổ chức và hoạt động của Học viện',d:'29/11/2026',u:PH+'x_143.html'},
 {id:'x102',k:'Học vụ',t:'Lịch thi và hình thức thi kết thúc môn học CQ64 giai đoạn 1 & 2, học kỳ I năm học 2026–2027',d:'27/10/2026',u:PH+'x_102.html'},
 {id:'x98',k:'Học vụ',t:'Thông báo xác định thời gian tổ chức hoạt động giảng dạy và học tập năm học 2026–2027',d:'22/10/2026',u:PH+'x_98.html'},
 {id:'x100',k:'Học vụ',t:'Quyết định về việc xác định giờ tự học của các môn học trong chương trình đào tạo trình độ đại học',d:'22/10/2026',u:PH+'x_100.html'},
 {id:'x86',k:'Sinh viên',t:'Lịch tổ chức khám sức khỏe nhập trường cho sinh viên CQ64',d:'21/09/2026',u:PH+'x_86.html'},
 {id:'x84',k:'Tuyển sinh',t:'Tuyển sinh trình độ thạc sĩ năm 2026, đợt 3, tại Phân hiệu TP.HCM',d:'15/09/2026',u:PH+'x_84.html'},
 {id:'x77',k:'Tuyển sinh',t:'Kết quả trúng tuyển bổ sung hệ đại học chính quy năm 2026 (mã HTS)',d:'04/09/2026',u:PH+'x_77.html'},
 {id:'x74',k:'Học vụ',t:'Kế hoạch học tập và “Tuần sinh hoạt công dân – sinh viên” đầu khóa, hệ đại học chính quy Khóa 64',d:'29/08/2026',u:PH+'x_74.html'},
 {id:'x70',k:'Nhập học',t:'Cẩm nang cho tân sinh viên Khóa 64 nhập học trực tiếp tại Học viện Tài chính',d:'20/08/2026',u:PH+'x_70.html'},
 {id:'x67',k:'Tuyển sinh',t:'Tuyển sinh bổ sung hệ đại học chính quy năm 2026 tại TP. Hồ Chí Minh',d:'15/08/2026',u:PH+'x_67.html'},
 {id:'x64',k:'Tuyển sinh',t:'Kết quả trúng tuyển hệ đại học chính quy năm 2026 tại Phân hiệu TP.HCM',d:'13/08/2026',u:PH+'x_64.html'},
 {id:'x62',k:'Nhập học',t:'Thông báo nhập học đối với thí sinh trúng tuyển hệ đại học chính quy Khóa 64',d:'13/08/2026',u:PH+'x_62.html'},
 {id:'x63',k:'Hành chính',t:'Thông báo nghỉ lễ Quốc khánh năm 2026',d:'13/08/2026',u:PH+'x_63.html'},
 {id:'x60',k:'Nhập học',t:'Thư chúc mừng tân sinh viên Khóa 64 của Giám đốc Học viện Tài chính',d:'11/08/2026',u:PH+'x_60.html'}
];
/* Ngành, chương trình, mã xét tuyển: bài x_67 (tuyển sinh bổ sung 2026); chỉ tiêu: bài x_44 (tư vấn nguyện vọng 2026) */
const PROGS=[
 {n:'Hải quan và Logistics',o:'FIATA',ng:'Tài chính – Ngân hàng',ma:'HS0106QT',ct:100},
 {n:'Phân tích tài chính',o:'ICAEW CFAB',ng:'Tài chính – Ngân hàng',ma:'HS0109QT',ct:50},
 {n:'Tài chính doanh nghiệp',o:'ACCA',ng:'Tài chính – Ngân hàng',ma:'HS0111QT',ct:100},
 {n:'Kế toán doanh nghiệp',o:'ACCA',ng:'Kế toán',ma:'HS0201QT',ct:80},
 {n:'Kiểm toán',o:'ICAEW CFAB',ng:'Kiểm toán',ma:'HS1001QT',ct:50}
];
/* Mốc phát triển: trang Giới thiệu chung, bài x_87 (lễ công bố) và x_126 (Một năm nhìn lại) */
const MILES=[
 ['14/11/2025','Bộ Giáo dục và Đào tạo ban hành Quyết định số 3169/QĐ-BGDĐT thành lập Phân hiệu',PH+'gioi-thieu.html'],
 ['12/12/2025','Học viện ban hành Quy chế tổ chức và hoạt động của Phân hiệu (Quyết định số 1750/QĐ-HVTC)',PH+'gioi-thieu.html'],
 ['05/03/2026','Quyết định số 490/QĐ-BGDĐT cho phép Phân hiệu tổ chức hoạt động đào tạo',PH+'gioi-thieu.html'],
 ['24/03/2026','Thành lập Chi bộ Phân hiệu',PH+'x_126.html'],
 ['23/08/2026','Lễ nhập học của sinh viên chính quy Khóa 64, khóa đầu tiên','#bai-le-nhap-hoc-khoa-64'],
 ['05/09/2026','Hòa chung Lễ khai giảng năm học 2026–2027','#bai-khai-giang-2026-2027'],
 ['20/09/2026','Lễ công bố Quyết định thành lập Phân hiệu','#bai-le-cong-bo-thanh-lap-phan-hieu'],
 ['09/11/2026','Ra mắt Liên chi đoàn và 5 câu lạc bộ sinh viên','#bai-ra-mat-lien-chi-doan-5-clb'],
 ['14/11/2026','Tròn một năm thành lập Phân hiệu',PH+'x_126.html'],
 ['18/12/2026','Hội nghị tổng kết năm hoạt động đầu tiên','#bai-tong-ket-cong-tac-phan-hieu-2026']
];
/* Cơ cấu tổ chức và Ban Giám đốc: trang Giới thiệu chung và trang Ban Giám đốc */
const UNITS=[
 {n:'Phòng Đào tạo và Công tác sinh viên',k:'Phòng',s:'Đầu mối đào tạo và công tác sinh viên; nơi nhận hồ sơ xét tuyển trực tiếp (theo thông báo tuyển sinh bổ sung 2026).'},
 {n:'Phòng Hành chính – Tổng hợp',k:'Phòng',s:'Phụ trách công tác hành chính, tổng hợp của Phân hiệu.'},
 {n:'Khoa Cơ bản',k:'Khoa',s:''},{n:'Khoa Tài chính – Kinh doanh',k:'Khoa',s:''},{n:'Khoa Kế toán – Quản lý',k:'Khoa',s:''}
];
const LEADERS=[
 {n:'PGS.TS Vũ Văn Ninh',r:'Giám đốc Phân hiệu',s:'Chỉ đạo chung; phụ trách tổ chức cán bộ, hành chính – tổng hợp, cơ sở vật chất, PCCC, thi đua – khen thưởng, kỷ luật, quan hệ đối ngoại; phụ trách Phòng Hành chính – Tổng hợp.'},
 {n:'TS Phạm Minh Việt',r:'Phó Giám đốc Phân hiệu',s:'Phụ trách đào tạo, khảo thí và đảm bảo chất lượng, nghiên cứu khoa học, công tác sinh viên, phục vụ cộng đồng; phụ trách Phòng Đào tạo và Công tác sinh viên.'}
];
const VALUES=[['Sứ mệnh','Cung cấp các sản phẩm đào tạo và nghiên cứu khoa học tài chính – kế toán chất lượng cao cho xã hội.'],['Giá trị cốt lõi','Chất lượng – Uy tín – Hiệu quả – Chuyên nghiệp và Hiện đại.'],['Triết lý giáo dục','Công dân toàn cầu trong thế giới thay đổi.'],['Định hướng phát triển','“Ổn định – chuẩn hóa – đột phá”; cung cấp nguồn nhân lực chất lượng cao về kinh tế, tài chính, kế toán, kiểm toán đáp ứng chuẩn mực của thị trường toàn cầu.']];
const LINKS=[
 ['Website Phân hiệu',PH,'Tin tức, thông báo, tuyển sinh'],
 ['Tin tức mới nhất',PH+'tin-tuc.html','Toàn bộ tin của Phân hiệu'],
 ['Lịch công tác tuần',PH+'lich-tuan.html','Lịch công khai hằng tuần'],
 ['Tuyển sinh đại học chính quy',PH+'Tuyen-sinh-Dai-hoc-chinh-quy_77.html','Thông báo tuyển sinh, kết quả xét tuyển'],
 ['Đào tạo đại học chính quy',PH+'Dao-tao-Dai-hoc-chinh-quy_149.html','Lịch thi, kế hoạch học tập'],
 ['Văn bản công khai',PH+'tai-nguyen.html','Văn bản, tài liệu công khai'],
 ['Cổng xét tuyển Học viện','https://xettuyen.hvtc.edu.vn','Đăng ký xét tuyển trực tuyến'],
 ['Cổng thông tin Học viện Tài chính','https://hvtc.edu.vn/','Website chính của Học viện'],
 ['Liên hệ, góp ý',PH+'lien-he.html','Gửi góp ý tới Phân hiệu'],
 ['Fanpage AOF.HCMC','https://www.facebook.com/AOF.HCMC','Tin nhanh, hình ảnh hoạt động']
];
/* Số liệu có nguồn: x_163 (121 SV chính quy, 42 người học SĐH tuyển đợt 2/2026; báo cáo tổng kết 18/12/2026, thay số ước lượng ở x_126), x_44 (380 chỉ tiêu, 5 chương trình), x_87 (gần 200 người học) */
const FACTS=[['14/11/2025','ngày quyết định thành lập',PH+'gioi-thieu.html'],['121','sinh viên chính quy khóa đầu tiên (CQ64)',PH+'x_163.html'],['5','chương trình chất lượng cao theo chứng chỉ quốc tế',PH+'x_44.html'],['380','chỉ tiêu đại học chính quy năm 2026',PH+'x_44.html']];
/* Ảnh bìa bài viết: assets/posts/<id>.webp (rộng tối đa 960px) và <id>-s.webp (480px cho thẻ bài).
   Ảnh thuộc Phân hiệu HVTC tại TP.HCM, lấy từ bài gốc của từng bài. */
const PIMG={"tap-huan-pccc-cnch-2026":[960,720],"tong-ket-cong-tac-phan-hieu-2026":[960,540],"hop-tac-gs-nazim-hussain":[930,455],"hop-tac-vien-cfa-2026":[960,641],"thoi-hoa-lua-2026":[960,650],"hoi-nghi-hoi-doanh-nghiep-tang-nhon-phu-12-2026":[960,720],"tong-ket-tinh-nguyen-he-2026":[960,641],"le-cong-bo-thanh-lap-phan-hieu":[960,640],"hop-tac-vietcombank-tay-sai-gon":[960,763],"hop-tac-benh-vien-le-van-viet":[960,707],"hop-tac-dao-tao-lai-xe-thu-duc":[960,720],"bao-cao-thuc-te-1-ngan-hang":[960,667],"bao-cao-thuc-te-3-ai-chuyen-doi-so":[960,813],"bao-cao-thuc-te-4-ke-toan-kiem-toan":[960,720],"bao-cao-thuc-te-5-hai-quan-logistics":[720,960],"buoi-hoc-dau-tien-cq64":[960,480],"chu-nhat-xanh-ky-tuc-xa":[720,960],"giai-the-thao-ngay-dau-tien":[960,720],"hoc-bong-thap-sang-duong-que":[960,685],"hoi-doanh-nghiep-tang-nhon-phu":[960,494],"hoi-thao-khsv-2026-2027":[600,800],"hop-tac-doanh-nghiep-cho-sinh-vien":[960,728],"khai-giang-2026-2027":[960,635],"khai-mac-giai-the-thao-truyen-thong":[960,720],"kham-suc-khoe-cq64":[960,720],"le-nhap-hoc-khoa-64":[960,720],"lien-chi-doan-phan-hieu":[960,638],"nckh-cap-bo-2026":[960,719],"ngay-hoi-tuyen-dung-2026":[960,582],"ngay-van-hoa-viet-nam-24-11":[960,640],"nhay-hien-dai-cq64":[960,719],"philosophy-olympiad-2026":[960,651],"ra-mat-lien-chi-doan-5-clb":[960,640],"sr-icyreb-2026":[960,782],"tiet-hoc-triet-hoc-cq64":[960,540],"toa-dam-nghe-nghiep-ngay-nhap-hoc":[960,720]};
const pimg=id=>PIMG[id]?'assets/posts/'+id+'.webp':'';
P.forEach(p=>{if(!p.cover)p.cover=pimg(p.id)});
const TAGS=['NCKH','Báo cáo thực tế','Hội thảo','Thể thao','Tân sinh viên','Tình nguyện','CLB','Chuyển đổi số'];
/* ===== Tiện ích chung ===== */
const SITE='Sinh viên Thực tiễn';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'d').toLowerCase();
const fmtV=n=>n>=1000?(n/1000).toFixed(1).replace('.',',')+'k':String(n);
const left=d=>Math.round((d-today)/864e5);
const dlTag=d=>{const n=left(d);return n<0?'<span class="dl off">Đã đóng</span>':n===0?'<span class="dl hot">Hết hạn hôm nay</span>':n<=3?`<span class="dl hot">Còn ${n} ngày</span>`:`<span class="dl">Còn ${n} ngày</span>`};
const vn=d=>`${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;
const pd=s=>{const[d,m,y]=s.split('/');return new Date(+y,m-1,+d)};
const newN=n=>Date.now()-pd(n.d)<7*864e5;
const WD=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'];
const store={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let me=null,pendingReg=null;
const nameOf=u=>(u&&u.user_metadata&&u.user_metadata.full_name)||(u&&u.email?u.email.split('@')[0]:'');
const initials=s=>String(s).trim().split(/\s+/).slice(-2).map(w=>w[0]||'').join('').toUpperCase()||'SV';
const uk=k=>'svtt-'+k+'-'+(me?me.id:'guest');
const CLOUD={on:false,loading:false,admin:false,reg:{},saved:[],follow:[],subs:[],counts:{},countsOk:false,postsOk:false,likes:[],likesOk:false,social:false};
const getSaved=()=>CLOUD.on?CLOUD.saved:store.get(uk('saved'),[]);
const getRegs=()=>CLOUD.on?CLOUD.reg:store.get(uk('reg'),{});
const getFollow=()=>CLOUD.on?CLOUD.follow:store.get(uk('follow'),[]);
let likes=store.get('sv-likes',{});
const G='#0f7a3d';
const ICON={
 'hoc-thuat':c=>`<path d="M14 18h36v6c0 12-8 20-18 20S14 36 14 24z" fill="${c}"/><path d="M14 22H6c0 8 4 12 10 12M50 22h8c0 8-4 12-10 12" fill="none" stroke="${c}" stroke-width="4"/><rect x="28" y="44" width="8" height="8" fill="${c}"/><rect x="20" y="52" width="24" height="7" rx="2" fill="${c}"/><path d="M32 22l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z" fill="#f5b81c"/>`,
 'clb-doan-hoi':c=>`<rect x="12" y="8" width="4" height="50" fill="${c}"/><path d="M16 10h34l-6 10 6 10H16z" fill="${c}"/><path d="M31 14l2 5h5l-4 3 1.5 5-4.5-3-4.5 3 1.5-5-4-3h5z" fill="#f5b81c"/>`,
 'kien-tap':c=>`<path d="M6 56V30l14 8v-8l14 8v-8l14 8V14h10v42z" fill="${c}"/><rect x="14" y="44" width="6" height="6" fill="#f5b81c"/><rect x="28" y="44" width="6" height="6" fill="#fff"/><rect x="42" y="44" width="6" height="6" fill="#fff"/>`,
 'doi-song':c=>`<path d="M8 30L32 10l24 20" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 28v26h36V28" fill="${c}"/><rect x="27" y="38" width="10" height="16" rx="2" fill="#fff"/><circle cx="32" cy="27" r="4" fill="#f5b81c"/>`
};
const icon=(k,sz)=>`<svg viewBox="0 0 64 64" width="${sz||40}" height="${sz||40}" aria-hidden="true">${ICON[k](G)}</svg>`;
const SVG={
 search:'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 save:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 share:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.6 10.6l6.8-4M8.6 13.4l6.8 4" stroke="currentColor" stroke-width="2"/></svg>',
 heart:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20s-7-4.4-9-9C1.6 7.6 4 4 7.4 4 9.6 4 11 5.4 12 7c1-1.6 2.4-3 4.6-3C20 4 22.4 7.6 21 11c-2 4.6-9 9-9 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 cmt:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
 spk:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
 cal:'<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2"/></svg>'
};
const BG={'hoc-thuat':['#eef7f1','#d6eedd'],'clb-doan-hoi':['#f6f9ea','#e6f0c9'],'kien-tap':['#edf6f4','#d3ebe5'],'doi-song':['#f3f8ee','#e1efd4']};
const hsh=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const thumb=p=>{const [a,b]=BG[p.cat],h=hsh(p.id);return `<svg class="th" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ảnh minh họa chuyên mục ${esc(CATS[p.cat].short)}"><rect width="320" height="180" fill="${a}"/><circle cx="${200+h%100}" cy="${10+(h>>4)%50}" r="${60+(h>>7)%35}" fill="${b}"/><circle cx="${(h>>9)%110}" cy="${150+(h>>12)%30}" r="${40+(h>>14)%30}" fill="${b}"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${20+i*40}" cy="${(i+h)%2?150:30}" r="3" fill="#bfe0ca"/>`).join('')}<circle cx="162" cy="92" r="46" fill="#fff"/><g transform="translate(130 60)">${ICON[p.cat](G)}</g></svg>`};
const isLocal=p=>!!PIMG[p.id]&&p.cover===pimg(p.id);
const pic=(p,sz)=>{if(!p.cover)return thumb(p);if(isLocal(p)){const[w,h]=PIMG[p.id],b='assets/posts/'+p.id;return `<img class="th${h>w?' tall':''}" src="${b}-s.webp" srcset="${b}-s.webp 480w, ${b}.webp ${w}w" sizes="${sz||'(max-width: 700px) 92vw, 380px'}" width="480" height="${Math.round(h*480/w)}" alt="" loading="lazy" decoding="async">`}return `<img class="th" src="${esc(p.cover)}" alt="" loading="lazy" data-pid="${esc(p.id)}" referrerpolicy="no-referrer">`};
/* Ảnh từ website khác không tải được thì thay bằng hình minh họa của chuyên mục */
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.dataset.pid){const p=P.find(x=>x.id===t.dataset.pid);if(p){const d=document.createElement('div');d.innerHTML=thumb(p);t.replaceWith(d.firstChild)}}},true);
const card=(p,anim)=>`<a class="post${anim?' rv':''}" href="#bai-${p.id}">${pic(p)}<div class="bd"><span class="tag" style="align-self:flex-start">${esc(CATS[p.cat].short)}</span><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p><span class="meta">${esc(p.d)} · ${esc(p.a)}${pstat(p)}</span></div></a>`;
const app=document.getElementById('app');
const crumb=xs=>`<nav class="crumb" aria-label="Đường dẫn"><a href="#trang-chu">Trang chủ</a>${xs.map(([t,h])=>`<span aria-hidden="true">/</span>${h?`<a href="${h}">${esc(t)}</a>`:`<span aria-current="page">${esc(t)}</span>`}`).join('')}</nav>`;
const pageHead=(xs,title,lead)=>`<section class="band pagehead"><div class="wrap">${crumb(xs)}<h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div></section>`;
const setTitle=t=>{document.title=t?`${t} · ${SITE}`:`${SITE} · Học viện Tài chính, Phân hiệu TP.HCM`};
const pts=p=>p.ts||+pd(p.d);let byNew,top;
const sortP=()=>{byNew=[...P].sort((a,b)=>pts(b)-pts(a));top=[...P].sort((a,b)=>b.v-a.v||(b.lk||0)-(a.lk||0)||pts(b)-pts(a))};sortP();
const pstat=p=>{const xs=[p.v?fmtV(p.v)+' lượt xem':'',p.lk?p.lk+' lượt thích':'',p.cm?p.cm+' bình luận':''].filter(Boolean);return xs.length?' · '+xs.join(' · '):''};
const openOpps=()=>OPP.filter(o=>left(o.d)>=0);
const upcoming=()=>EVENTS.filter(e=>left(e.d)>=0).sort((a,b)=>a.d-b.d);

/* ===== Danh sách bài viết ===== */
let state={q:'',cat:'all',lock:false,sort:'new',n:6,paged:false};
const filtered=()=>{const q=norm(state.q.trim());let xs=(state.sort==='view'?top:byNew).filter(p=>(state.cat==='all'||p.cat===state.cat)&&(!q||norm(p.t+' '+p.s+' '+p.tags.join(' ')+' '+p.a).includes(q)));return xs};
const listHTML=()=>{const xs=filtered();const shown=state.paged?xs.slice(0,state.n):xs;
 return {html:shown.length?shown.map(p=>card(p)).join(''):`<div class="empty">Không tìm thấy bài viết phù hợp với “${esc(state.q)}”. Thử từ khóa khác hoặc <button type="button" class="link" data-clear>xem tất cả bài viết</button>.</div>`,total:xs.length,shown:shown.length}};
const chips=()=>[['all','Tất cả'],...Object.entries(CATS).map(([k,c])=>[k,c.short])].map(([k,n])=>`<button type="button" data-cat="${k}" aria-pressed="${state.cat===k}">${esc(n)}</button>`).join('');
const listBlock=()=>`<div class="tools">${state.lock?'<span></span>':`<div class="chips" id="chips">${chips()}</div>`}<div class="tools-r"><label class="sr-only" for="sort">Sắp xếp</label><select class="sort" id="sort"><option value="new"${state.sort==='new'?' selected':''}>Mới nhất</option><option value="view"${state.sort==='view'?' selected':''}>Xem nhiều</option></select><label class="search"><span class="sr-only">Tìm bài viết</span><input id="q" type="search" placeholder="Tìm bài viết…" value="${esc(state.q)}"></label></div></div><p class="count" id="count" aria-live="polite"></p><h2 class="sr-only">Danh sách bài viết</h2><div class="grid" id="list"></div><div class="morewrap" id="more"></div>`;
const drawList=()=>{const l=document.getElementById('list');if(!l)return;const r=listHTML();l.innerHTML=r.html;
 document.getElementById('count').textContent=state.q?`${r.total} kết quả cho “${state.q}”`:`${r.total} bài viết`;
 document.getElementById('more').innerHTML=state.paged&&r.total>r.shown?`<button class="btn" type="button" id="morebtn">Xem thêm ${Math.min(6,r.total-r.shown)} bài</button>`:'';
 const mb=document.getElementById('morebtn');if(mb)mb.addEventListener('click',()=>{state.n+=6;drawList()});
 const ch=document.getElementById('chips');if(ch)ch.innerHTML=chips()};

/* ===== Thẻ cơ hội ===== */
const oppCard=o=>{if(!o.slot){const closed=left(o.d)<0;return `<div class="opp${closed?' closed':''}" data-oid="${o.id}"><div class="row">${dlTag(o.d)}<span class="tag">${esc(o.k)}</span></div><h3>${esc(o.t)}</h3><p>${esc(o.s)}</p><p class="org">${esc(o.org)}</p><p>${esc(o.dll||'Hạn đăng ký')}: <strong style="color:var(--ink)">${esc(o.dlt||vn(o.d))}</strong></p><div class="oacts">${o.post?`<a class="btn sm fill" href="#bai-${o.post}">Xem thể lệ</a>`:''}${/^https:\/\//.test(o.src||'')?`<a class="btn sm" href="${esc(o.src)}" target="_blank" rel="noopener noreferrer">Thông báo gốc ↗</a>`:''}</div></div>`}
 const reg=!!getRegs()[o.id],closed=left(o.d)<0,got=Math.min(o.slot,o.got+(CLOUD.countsOk?(CLOUD.counts[o.id]||0):(reg?1:0))),full=!reg&&got>=o.slot;
 const btn=closed?'<button class="btn sm" type="button" disabled>Đã đóng đăng ký</button>':reg?`<button class="btn sm on" type="button" data-reg="${o.id}" title="Bấm để hủy đăng ký">✓ Đã đăng ký</button>`:full?'<button class="btn sm" type="button" disabled>Đã đủ chỗ</button>':`<button class="btn sm fill" type="button" data-reg="${o.id}">Đăng ký tham gia</button>`;
 return `<div class="opp${closed?' closed':''}" data-oid="${o.id}"><div class="row">${dlTag(o.d)}<span class="tag">${esc(o.k)}</span></div><h3>${esc(o.t)}</h3><p>${esc(o.s)}</p><p class="org">${esc(o.org)}</p><p>Hạn đăng ký: <strong style="color:var(--ink)">${vn(o.d)}</strong></p><div class="bar" role="progressbar" aria-label="Số chỗ đã đăng ký" aria-valuemin="0" aria-valuemax="${o.slot}" aria-valuenow="${got}"><i style="width:${Math.round(got/o.slot*100)}%"></i></div><p>${got}/${o.slot} bạn đã đăng ký</p>${btn}</div>`};
const oppNote=()=>`<div class="opp onote"><span class="tag" style="align-self:flex-start">Đang cập nhật</span><h3>Cơ hội mới sẽ có ở đây</h3><p>Ban biên tập đưa lên cuộc thi, hội thảo và hoạt động ngay khi Phân hiệu thông báo chính thức.</p><div class="oacts"><a class="btn sm" href="https://www.facebook.com/AOF.HCMC" target="_blank" rel="noopener noreferrer">Fanpage Phân hiệu ↗</a></div></div>`;
const refreshOpp=id=>{const o=OPP.find(x=>x.id===id);document.querySelectorAll(`[data-oid="${id}"]`).forEach(el=>el.outerHTML=oppCard(o))};
const doReg=async id=>{const o=OPP.find(x=>x.id===id);if(!o)return;
 if(!me){pendingReg=id;openForm('login');say('Đăng nhập để đăng ký “'+o.t+'”. Chưa có tài khoản? Bấm Đăng ký ở dưới.');return}
 await waitUser();const was=!!getRegs()[id];
 if(!was&&left(o.d)<0){toast('Cơ hội này đã đóng đăng ký.');return}
 if(CLOUD.on){document.querySelectorAll(`[data-oid="${id}"] [data-reg]`).forEach(b=>{b.disabled=true;b.classList.add('wait')});
  try{if(was){const{error}=await sb.from('registrations').delete().eq('opp_id',id).eq('user_id',me.id);if(error)throw error;delete CLOUD.reg[id];if(CLOUD.countsOk)CLOUD.counts[id]=Math.max(0,(CLOUD.counts[id]||1)-1)}
   else{const{error}=await sb.from('registrations').insert({opp_id:id});if(error&&error.code!=='23505')throw error;CLOUD.reg[id]=Date.now();if(CLOUD.countsOk&&!error)CLOUD.counts[id]=(CLOUD.counts[id]||0)+1}}
  catch(e){refreshOpp(id);toast(viErr(e));return}}
 else{const r=getRegs();if(was)delete r[id];else r[id]=Date.now();store.set(uk('reg'),r)}
 toast(was?'Đã hủy đăng ký “'+o.t+'”.':'Đăng ký thành công “'+o.t+'”. Xem lại trong Trang cá nhân.');
 refreshOpp(id);const nb=document.querySelector(`[data-oid="${id}"] [data-reg]`);if(nb&&document.activeElement===document.body)nb.focus()};

/* ===== Sự kiện, lịch ===== */
const p2=n=>String(n).padStart(2,'0');
const allDay=e=>!/^\d{1,2}:\d{2}$/.test(e.time||'');
const evStart=e=>{const s=new Date(e.d);if(!allDay(e)){const[h,m]=e.time.split(':');s.setHours(+h,+m,0,0)}return s};
const ymd=d=>`${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}`;
const evWhen=e=>[e.time,e.w].filter(Boolean).map(esc).join(' · ')||'Cả ngày';
const recentEv=()=>EVENTS.filter(e=>left(e.d)<0).sort((a,b)=>b.d-a.d);
const icsT=d=>`${d.getFullYear()}${p2(d.getMonth()+1)}${p2(d.getDate())}T${p2(d.getHours())}${p2(d.getMinutes())}00`;
const gcal=e=>{const s=evStart(e),en=new Date(s.getTime()+2*36e5),ad=allDay(e),nx=new Date(s);nx.setDate(nx.getDate()+1);return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.t)}&dates=${ad?ymd(s)+'/'+ymd(nx):icsT(s)+'/'+icsT(en)}&ctz=Asia/Ho_Chi_Minh&location=${encodeURIComponent(e.w)}&details=${encodeURIComponent('Tổ chức: '+e.org+' · Sinh viên Thực tiễn')}`};
const dlIcs=id=>{const e=EVENTS.find(x=>x.id===id);if(!e)return;const s=evStart(e),en=new Date(s.getTime()+2*36e5),ad=allDay(e),nx=new Date(s);nx.setDate(nx.getDate()+1);
 const body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SinhVienThucTien//VI','BEGIN:VEVENT','UID:'+e.id+'@svtt','DTSTAMP:'+icsT(new Date()),...(ad?['DTSTART;VALUE=DATE:'+ymd(s),'DTEND;VALUE=DATE:'+ymd(nx)]:['DTSTART:'+icsT(s),'DTEND:'+icsT(en)]),'SUMMARY:'+e.t,'LOCATION:'+e.w,'DESCRIPTION:Tổ chức: '+e.org,'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/calendar'}));a.download=e.id+'-su-kien.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Đã tải file lịch. Mở file để thêm vào lịch của bạn.')};
const evItem=e=>`<div class="evx"><div class="day"><b>${e.d.getDate()}</b><small>Th${e.d.getMonth()+1}</small></div><div><strong>${esc(e.t)}</strong><span>${WD[e.d.getDay()]}${e.time?', '+esc(e.time.toLowerCase()):''}${e.w?' · '+esc(e.w):''}</span><span class="org"><i class="dotc c-${e.cat}"></i>${esc(e.org)}</span>${e.post?`<a class="rd" href="#bai-${e.post}">Đọc bài →</a>`:''}${left(e.d)>=0?`<div class="acts2"><a class="chip" href="${gcal(e)}" target="_blank" rel="noopener">${SVG.cal} Google Calendar</a><button class="chip" type="button" data-ics="${e.id}">Tải file .ics</button></div>`:'<span class="dl off" style="align-self:flex-start;margin-top:6px">Đã diễn ra</span>'}</div></div>`;
let calM=new Date(today.getFullYear(),today.getMonth(),1),calSel=null;
const same=(a,b)=>a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
const evOn=d=>EVENTS.filter(e=>same(e.d,d));
const drawCal=()=>{const y=calM.getFullYear(),m=calM.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();let cells='';
 for(let i=0;i<first;i++)cells+='<span class="cd blank" aria-hidden="true"></span>';
 for(let d=1;d<=n;d++){const dt=new Date(y,m,d),es=evOn(dt);cells+=`<button type="button" class="cd${same(dt,today)?' today':''}${calSel&&same(dt,calSel)?' sel':''}${es.length?' has':''}" data-day="${d}" aria-pressed="${!!(calSel&&same(dt,calSel))}" aria-label="Ngày ${d} tháng ${m+1}${es.length?', '+es.length+' sự kiện':''}"><span>${d}</span>${es.length?`<em>${es.map(e=>`<i class="dotc c-${e.cat}"></i>`).join('')}</em>`:''}</button>`}
 document.getElementById('cal').innerHTML=`<div class="calh"><button type="button" data-cm="-1" aria-label="Tháng trước">‹</button><h2 aria-live="polite">Tháng ${m+1}, ${y}</h2><button type="button" data-cm="1" aria-label="Tháng sau">›</button></div><div class="dow">${['T2','T3','T4','T5','T6','T7','CN'].map(x=>`<span>${x}</span>`).join('')}</div><div class="days">${cells}</div><div class="legend">${Object.entries(CATS).map(([k,c])=>`<span><i class="dotc c-${k}"></i>${esc(c.short)}</span>`).join('')}<button type="button" class="link" data-cm="0">Về hôm nay</button></div>`;
 const xs=calSel?evOn(calSel):upcoming();
 const rc=calSel?[]:recentEv().slice(0,5);
 document.getElementById('calList').innerHTML=`<h3>${calSel?`${WD[calSel.getDay()]}, ${vn(calSel)}`:'Sắp diễn ra'}</h3>${xs.length?xs.map(evItem).join(''):calSel?`<p class="muted">Không có sự kiện trong ngày này. <button type="button" class="link" data-unsel>Xem các sự kiện sắp tới</button></p>`:'<p class="muted">Chưa có sự kiện mới được công bố.</p>'}${rc.length?`<h3 class="calsub">Vừa diễn ra</h3>${rc.map(evItem).join('')}`:''}`};

/* ===== Trang chủ ===== */
const QICON={
 opp:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 20.5a2.2 2.2 0 004 0" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4 20.5A2.5 2.5 0 016.5 18H20v3H6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
 club:'<circle cx="9" cy="8.5" r="3.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="16.5" cy="9.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 19.5c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3M14.5 14.6c2.8-.4 5.6 1 6.3 4.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 chat:'<path d="M4 5.5h16v10.5H11l-5 4v-4H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'
};
const qi=k=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${QICON[k]}</svg>`;
const home=()=>{const opps=openOpps().sort((a,b)=>a.d-b.d),evs=upcoming(),nextOpp=opps[0],hasViews=top.filter(p=>p.v>=5).length>=5;
 state.paged=true;
 const land=p=>{const d=PIMG[p.id];return !d||d[0]>d[1]},oppPosts=openOpps().map(o=>o.post);
 const sp=top.find(p=>p!==byNew[0]&&!oppPosts.includes(p.id)&&land(p)&&isLocal(p))||top.find(p=>p!==byNew[0])||top[0];
 const rp=recentPosts().slice(0,4);
 const Q=[...(opps.length?[['opp','Cơ hội đang mở','#co-hoi',opps.length+' đang nhận hồ sơ']]:[]),['bell','Bảng tin tự động','#thong-bao','Tin mới, theo dõi chủ đề'],['book','Cẩm nang','#cam-nang','Ngành, học phí, liên hệ'],...(evs.length?[['cal','Lịch hoạt động','#lich',evs.length+' sự kiện sắp tới']]:[]),['club','Câu lạc bộ','#cau-lac-bo',CLUBS.length+' CLB sinh viên']];
 const evPanel=evs.length?`<div class="panel rv"><h3>Lịch sắp tới</h3>${evs.slice(0,4).map(e=>`<div class="ev"><div class="day"><b>${e.d.getDate()}</b><small>Th${e.d.getMonth()+1}</small></div><div><a class="rd" href="${e.post?'#bai-'+e.post:'#lich'}"><strong>${esc(e.t)}</strong></a><span>${evWhen(e)}</span></div></div>`).join('')}<a class="more" href="#lich" style="display:inline-block;margin-top:8px">Mở lịch →</a></div>`:'';
 app.innerHTML=`
 <section class="band hero-band"><div class="wrap hero">
  <div class="hero-t"><span class="pill">Cập nhật ${esc(byNew[0]?byNew[0].d:'')} · ${P.length} bài có nguồn</span>
   <h1>Học ngoài giảng đường, <em>lớn lên</em> từ thực tiễn</h1>
   <p>Cổng thông tin hoạt động của sinh viên Học viện Tài chính, Phân hiệu TP.HCM: học thuật, câu lạc bộ, Đoàn - Hội, kiến tập doanh nghiệp và đời sống sinh viên. Mọi thông tin đều dẫn nguồn chính thức.</p>
   <form class="hsearch" id="hsearch" role="search">${SVG.search}<label for="hq" class="sr-only">Tìm kiếm trên trang</label><input id="hq" type="search" placeholder="Tìm bài viết, thông báo, ngành học, CLB…" autocomplete="off"><button class="btn fill sm" type="submit">Tìm kiếm</button></form>
   <div class="hchips"><span>Gợi ý:</span>${POPULAR.slice(0,5).map(t=>`<a href="#tim-kiem?q=${encodeURIComponent(t)}">${esc(t)}</a>`).join('')}</div>
  </div>
  <div class="shot"><img src="assets/hero.webp" srcset="assets/hero-s.webp 640w, assets/hero-m.webp 900w, assets/hero.webp 1200w" sizes="(max-width: 900px) 92vw, 600px" alt="Tòa nhà chính của Phân hiệu Học viện Tài chính tại TP.HCM, nhìn từ sân trường" width="1200" height="720" fetchpriority="high">
   ${nextOpp?`<a class="float f1" href="#co-hoi"><span class="dot">Sắp hết hạn</span><b>${esc(nextOpp.t)}</b><small>Hạn ${esc(nextOpp.dlt||vn(nextOpp.d))}</small></a>`:''}
   ${(fp=>fp?`<a class="float f2" href="#bai-${fp.id}"><span class="dot">Bài mới</span><b>${esc(fp.t)}</b><small>${esc(fp.d)}</small></a>`:'')(byNew.find(x=>!nextOpp||x.id!==nextOpp.post))}
   <span class="credit">Ảnh: website Phân hiệu</span></div>
 </div>
 <div class="wrap"><div class="nums"><div><strong data-n="${P.length}">0</strong><span>bài viết có nguồn</span></div><div><strong data-n="${NOTICES.length}">0</strong><span>thông báo tổng hợp</span></div><div><strong data-n="${CLUBS.length}">0</strong><span>câu lạc bộ</span></div><div><strong data-n="${EVENTS.length}">0</strong><span>hoạt động trên lịch</span></div><div><strong class="vnum">${visits==null?'…':Number(visits).toLocaleString('vi-VN')}</strong><span>lượt truy cập</span></div></div></div></section>

 ${XMAS?`<section class="band tight"><div class="wrap"><a class="xban" href="#tro-choi">${GIFT}<span><b>Giáng sinh an lành! Chơi “Hứng quà Giáng sinh”</b><small>45 giây hứng quà, né deadline và đua bảng xếp hạng cùng bạn bè.</small></span><span class="btn sm fill">Chơi ngay</span></a></div></section>`:''}
 <section class="band tight"><div class="wrap"><nav class="quick" style="--qn:${Q.length+1};--qt:${Q.length===3?4:3}" aria-label="Lối tắt">${Q.map(([k,t,h,s])=>`<a class="qk rv" href="${h}">${qi(k)}<b>${t}</b><small>${s}</small></a>`).join('')}<button class="qk rv" type="button" data-bot="">${qi('chat')}<b>Hỏi trợ lý</b><small>Trả lời ngay, có nguồn</small></button></nav></div></section>

 ${opps.length||evs.length?`<section class="band"><div class="wrap">
  <div class="head rv"><div><span class="eyebrow">Đừng bỏ lỡ</span><h2>${opps.length?'Cơ hội và hạn chót':'Hoạt động sắp tới'}</h2><p>${opps.length?'Cuộc thi, hội thảo đang nhận hồ sơ':'Sự kiện sắp diễn ra'} theo thông báo chính thức của Phân hiệu.</p></div><a class="more" href="${opps.length?'#co-hoi':'#lich'}">Xem tất cả →</a></div>
  ${opps.length&&evPanel?`<div class="hgrid"><div class="opps" id="opps">${opps.map(oppCard).join('')}</div>${evPanel}</div>`:opps.length?`<div class="opps" id="opps">${opps.map(oppCard).join('')}</div>`:evPanel}
 </div></section>`:''}

 <section class="band"><div class="wrap">
  <div class="head rv"><div><span class="eyebrow">Chuyên mục</span><h2>Bạn quan tâm điều gì?</h2></div></div>
  <div class="cats c4">${Object.entries(CATS).map(([k,c])=>`<a class="cat rv" href="#${k}"><div class="ic">${icon(k,34)}</div><h3>${esc(c.short)}</h3><p>${esc(c.desc)}</p><div class="go"><span>${P.filter(p=>p.cat===k).length} bài viết</span><span aria-hidden="true">→</span></div></a>`).join('')}</div>
 </div></section>

 <section class="band"><div class="wrap">
  <div class="head rv"><div><span class="eyebrow">Tiêu điểm</span><h2>Đáng đọc nhất</h2></div></div>
  <a class="spot rv" href="#bai-${sp.id}">${pic(sp,'(max-width: 700px) 92vw, 640px')}<div class="bd"><span class="tag" style="align-self:flex-start">${esc(CATS[sp.cat].short)}</span><h3>${esc(sp.t)}</h3><p>${esc(sp.s)}</p><span class="meta">${esc(sp.d)} · ${esc(sp.a)}${pstat(sp)}</span><span class="more">Đọc bài →</span></div></a>
 </div></section>

 <section class="band" id="bai-viet"><div class="wrap two">
  <div><div class="head rv"><div><span class="eyebrow">Mới cập nhật</span><h2>Bài viết mới</h2></div><a class="more" href="#tim-kiem">Tìm nâng cao →</a></div>${listBlock()}<p class="note">Bài viết do ban biên tập tóm tắt từ website và fanpage của Phân hiệu, mỗi bài đều ghi nguồn.</p></div>
  <aside class="side" aria-label="Thông tin bên lề">
   <div class="panel rv"><h3>Thông báo từ Phân hiệu</h3><ul class="nmini">${NOTICES.filter(n=>n.k!=='Tin tức').slice(0,5).map(n=>`<li><a href="${esc(n.u)}" target="_blank" rel="noopener noreferrer" data-nid="${esc(n.id)}"><span class="tag">${esc(n.k)}</span>${isUnread(n)?'<span class="newb">Mới</span>':''}<b>${esc(n.t)}</b><small>${esc(n.d)} ↗</small></a></li>`).join('')}</ul><a class="more" href="#thong-bao">Tất cả thông báo →</a></div>
   ${rp.length?`<div class="panel rv"><h3>Bạn đã xem gần đây</h3><ul class="nmini">${rp.map(p=>`<li><a href="#bai-${p.id}"><b>${esc(p.t)}</b><small>${esc(CATS[p.cat].short)} · ${esc(p.d)}</small></a></li>`).join('')}</ul></div>`:''}
   ${hasViews?`<div class="panel rv"><h3>Xem nhiều nhất</h3><ol class="rank">${top.slice(0,5).map(p=>`<li><div><a href="#bai-${p.id}">${esc(p.t)}</a><small>${p.v?fmtV(p.v)+' lượt xem':esc(p.d)}</small></div></li>`).join('')}</ol></div>`:''}
   <div class="panel rv"><h3>Chủ đề nổi bật</h3><div class="tags" id="tags">${TAGS.map(t=>`<button type="button" data-tag="${esc(t)}">#${esc(t)}</button>`).join('')}</div></div>
  </aside></div></section>

 <section class="band"><div class="wrap share rv"><div><h2>Bạn có câu chuyện muốn chia sẻ?</h2><p>Gửi bài viết về cuộc thi, CLB hay chuyến kiến tập của bạn cho ban biên tập. Muốn nhận tin sớm nhất, hãy theo dõi fanpage chính thức của Phân hiệu.</p></div>
  <div class="nl"><button class="btn fill" type="button" data-open="submit">Gửi bài viết</button><a class="btn" href="https://www.facebook.com/AOF.HCMC" target="_blank" rel="noopener noreferrer">Theo dõi fanpage ↗</a></div></div></section>`;
 bind();
 document.querySelectorAll('[data-n]').forEach(el=>{const n=+el.dataset.n;let i=0;const st=Math.max(1,Math.ceil(n/30));const t=setInterval(()=>{i=Math.min(n,i+st);el.textContent=i;if(i>=n)clearInterval(t)},35)});
 document.getElementById('hsearch').addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('hq').value.trim();if(!v){openSearch();return}addRecentQ(v);location.hash='tim-kiem?q='+encodeURIComponent(v)});
 document.getElementById('tags').addEventListener('click',e=>{const b=e.target.closest('[data-tag]');if(!b)return;const q=document.getElementById('q');q.value=b.dataset.tag;state.q=b.dataset.tag;state.cat='all';drawList();q.scrollIntoView({block:'center',behavior:'smooth'})});
};

/* ===== Trang chuyên mục ===== */
const catPage=(k,q)=>{const c=CATS[k];state.cat=k;state.lock=true;state.paged=false;state.q=q||'';
 const os=openOpps().filter(o=>o.cat===k);
 app.innerHTML=`<section class="band pagehead"><div class="wrap">${crumb([[c.short]])}<div class="cathero"><div class="ic" style="width:84px;height:84px">${icon(k,56)}</div><div><h1>${esc(c.name)}</h1><p>${esc(c.desc)}</p></div></div></div></section>
 ${os.length?`<section class="band soft" style="padding-bottom:8px"><div class="wrap"><div class="head"><div><h2 style="font-size:24px">Đang mở đăng ký</h2></div><a class="more" href="#co-hoi">Tất cả cơ hội →</a></div><div class="oppgrid">${os.map(oppCard).join('')}</div></div></section>`:''}
 <section class="band"><div class="wrap">${listBlock()}</div></section>`;
 bind();setTitle(c.name)};

/* ===== Trang bài viết ===== */
const article=id=>{const p=P.find(x=>x.id===id);if(!p){if(!CLOUD.postsOk){app.innerHTML='<section class="band"><div class="wrap ploading" role="status">Đang tải bài viết…</div></section>';setTitle('Đang tải bài viết');return}return notFound()}bumpView(p);pushRecentP(p.id);
 const c=CATS[p.cat],i=byNew.indexOf(p),prev=byNew[i+1],next=byNew[i-1],rel=P.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,6),saved=getSaved().includes(p.id);
 app.innerHTML=`<section class="band"><article class="article">
  ${crumb([[c.short,'#'+p.cat],[p.t.length>40?p.t.slice(0,40)+'…':p.t]])}
  <span class="tag">${esc(c.short)}</span>
  <h1>${esc(p.t)}</h1>
  <div class="ameta"><span>${esc(p.a)}</span><span>${esc(p.d)}</span><span id="rt"></span>${p.v?`<span>${fmtV(p.v)} lượt xem</span>`:''}</div>
  <div class="abar"><button class="like" type="button" id="like" aria-pressed="${isLiked(p.id)}">${SVG.heart}<span>${isLiked(p.id)?'Đã thích':'Thích'}</span><b class="lc">${p.lk||''}</b></button><button class="like" type="button" data-tocm>${SVG.cmt}<span>Bình luận</span><b class="lc" id="cmc">${p.cm||''}</b></button><button class="like" type="button" data-save="${p.id}" aria-pressed="${saved}">${SVG.save}<span>${saved?'Đã lưu':'Lưu bài'}</span></button><button class="like" type="button" data-share="${p.id}">${SVG.share}<span>Chia sẻ</span></button><a class="like" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.origin+location.pathname+'#bai-'+p.id)}" target="_blank" rel="noopener">Facebook</a><span class="atools"><span class="fsz" role="group" aria-label="Cỡ chữ bài viết"><button class="like" type="button" data-fstep="-1" title="Giảm cỡ chữ">A−<span class="sr-only"> giảm cỡ chữ</span></button><button class="like" type="button" data-fstep="1" title="Tăng cỡ chữ">A+<span class="sr-only"> tăng cỡ chữ</span></button></span>${'speechSynthesis' in window?`<button class="like" type="button" id="tts" aria-pressed="false">${SVG.spk}<span>Nghe bài</span></button>`:''}</span></div>
  ${isLocal(p)?(([w,h])=>`<figure class="acover${h>w?' tall':''}"><img src="assets/posts/${p.id}.webp" width="${w}" height="${h}" alt="Ảnh hoạt động: ${esc(p.t)}" fetchpriority="high" decoding="async"><figcaption>Ảnh: ${esc(p.srcn||'Phân hiệu HVTC tại TP.HCM')}</figcaption></figure>`)(PIMG[p.id]):p.cover?`<img class="cover" src="${esc(p.cover)}" alt="Ảnh hoạt động: ${esc(p.t)}" data-pid="${esc(p.id)}" referrerpolicy="no-referrer">`:thumb(p)}
  <div class="prose" id="prose">
  <p class="leadp">${esc(p.s)}</p>
  ${renderBody(p.body)}
  <h2>Muốn tham gia hoạt động tương tự?</h2>
  <p>Xem các <a href="#co-hoi">cơ hội đang mở đăng ký</a> hoặc theo dõi <a href="#lich">lịch hoạt động</a> để không bỏ lỡ đợt tiếp theo.</p>
  </div>
  <div class="atags">${p.tags.map(t=>`<button type="button" class="chip" data-gs="${esc(t)}">#${esc(t)}</button>`).join('')}</div>
  ${/^https:\/\//.test(p.src||'')?`<aside class="srcbox" aria-label="Nguồn bài viết"><b>Nguồn</b><p>Bài viết do ban biên tập tóm tắt lại từ ${esc(p.srcn||'bài gốc')}. Nội dung và hình ảnh gốc thuộc về đơn vị đăng tải.</p><a href="${esc(p.src)}" target="_blank" rel="noopener noreferrer">Xem bài gốc →</a></aside>`:''}
  <section class="cmts" id="cmts" aria-labelledby="cmt-h"><h2 id="cmt-h">Bình luận<span id="cmt-n">${p.cm?' ('+p.cm+')':''}</span></h2><div id="cmt-box"><p class="muted">Đang tải bình luận…</p></div></section>
  <nav class="pn" aria-label="Bài trước và bài sau">${prev?`<a href="#bai-${prev.id}"><small>← Bài trước</small><b>${esc(prev.t)}</b></a>`:'<span></span>'}${next?`<a href="#bai-${next.id}"><small>Bài sau →</small><b>${esc(next.t)}</b></a>`:'<span></span>'}</nav>
  ${rel.length?`<div class="rel"><h2 style="font-size:24px;margin-bottom:16px">Cùng chuyên mục</h2><div class="grid">${rel.map(x=>card(x)).join('')}</div></div>`:''}
 </article></section>`;
 const words=document.getElementById('prose').textContent.trim().split(/\s+/).length;document.getElementById('rt').textContent=Math.max(2,Math.round(words/200))+' phút đọc';
 const lk=document.getElementById('like');
 lk.addEventListener('click',()=>likePost(p,lk));
 loadCmts(p);
 setTitle(p.t)};

/* ===== Trang cơ hội ===== */
let oppF={k:'all',hide:true};
const oppPage=()=>{const kinds=[...new Set(OPP.map(o=>o.k))];
 app.innerHTML=`${pageHead([['Cơ hội đang mở']],'Cơ hội đang mở','Cuộc thi, hội thảo và hoạt động đang nhận đăng ký, tổng hợp từ thông báo chính thức của Phân hiệu. Bấm “Xem thể lệ” để biết cách tham gia.')}
 <section class="band"><div class="wrap"><div class="tools"><div class="chips" id="ochips"></div><label class="toggle"><input type="checkbox" id="hideClosed"${oppF.hide?' checked':''}> Ẩn cơ hội đã đóng</label></div><p class="count" id="ocount" aria-live="polite"></p><h2 class="sr-only">Danh sách cơ hội</h2><div class="oppgrid" id="olist"></div></div></section>`;
 const none=!openOpps().length;app.querySelector('.tools').hidden=none;
 const draw=()=>{document.getElementById('ochips').innerHTML=[['all','Tất cả'],...kinds.map(k=>[k,k])].map(([k,n])=>`<button type="button" data-ok="${esc(k)}" aria-pressed="${oppF.k===k}">${esc(n)}</button>`).join('');
  const xs=OPP.filter(o=>(oppF.k==='all'||o.k===oppF.k)&&(none||!oppF.hide||left(o.d)>=0)).sort((a,b)=>(left(a.d)<0)-(left(b.d)<0)||a.d-b.d);
  document.getElementById('ocount').textContent=none?`Hiện chưa có cơ hội nào đang mở.${xs.length?` ${xs.length} mục dưới đây đã đóng, bạn xem lại để chuẩn bị cho lần sau.`:''}`:xs.length+' cơ hội';
  document.getElementById('olist').innerHTML=none?oppNote()+xs.map(oppCard).join(''):(xs.length?xs.map(oppCard).join(''):'<div class="empty">Chưa có cơ hội nào trong mục này.</div>')+(oppF.k==='all'?oppNote():'')};
 draw();
 document.getElementById('ochips').addEventListener('click',e=>{const b=e.target.closest('[data-ok]');if(!b)return;oppF.k=b.dataset.ok;draw()});
 document.getElementById('hideClosed').addEventListener('change',e=>{oppF.hide=e.target.checked;draw()});
 setTitle('Cơ hội đang mở')};

/* ===== Trang lịch ===== */
const calPage=()=>{app.innerHTML=`${pageHead([['Lịch hoạt động']],'Lịch hoạt động','Hoạt động đã và sắp diễn ra tại Phân hiệu, tổng hợp từ website và fanpage chính thức. Bấm vào một ngày để xem chi tiết, hoặc thêm sự kiện sắp tới vào lịch của bạn.')}
 <section class="band"><div class="wrap cal2"><div class="cal" id="cal"></div><div class="panel" id="calList"></div></div></section>`;
 drawCal();setTitle('Lịch hoạt động')};

/* ===== Trang câu lạc bộ ===== */
let clubF='all';
const clubCard=c=>{const f=getFollow().includes(c.id);return `<div class="club" data-cid="${c.id}"><div class="top"><div class="av">${esc(c.ab||initials(c.n.replace(/^(CLB|Đội)\s*/,'')))}</div><div><h3>${esc(c.n)}</h3><div class="row"><span class="tag">${esc(c.type)}</span></div></div></div><p>${esc(c.s)}</p><span class="meta">Ra mắt 09/11/2026 · Trực thuộc Liên chi đoàn Phân hiệu</span><div class="row"><button class="btn sm${f?' on':''}" type="button" data-follow="${c.id}" aria-pressed="${f}">${f?'✓ Đang theo dõi':'+ Theo dõi'}</button><a class="btn sm" href="#bai-ra-mat-lien-chi-doan-5-clb">Đọc bài ra mắt</a></div></div>`};
const clubPage=()=>{const types=[...new Set(CLUBS.map(c=>c.type))];
 app.innerHTML=`${pageHead([['Câu lạc bộ']],'Câu lạc bộ của Phân hiệu','Năm câu lạc bộ đầu tiên trực thuộc Liên chi đoàn Phân hiệu, ra mắt ngày 09/11/2026. Theo dõi câu lạc bộ bạn quan tâm để nhận tin khi có đợt tuyển thành viên.')}
 <section class="band"><div class="wrap"><div class="tools"><div class="chips" id="cchips"></div></div><h2 class="sr-only">Danh sách câu lạc bộ</h2><div class="clubs" id="clist"></div><p class="note">Thông tin theo <a href="#bai-ra-mat-lien-chi-doan-5-clb">bài ra mắt Liên chi đoàn và 5 CLB</a> trên website Phân hiệu. Thông báo tuyển thành viên sẽ được cập nhật khi các CLB công bố trên <a href="https://www.facebook.com/AOF.HCMC" target="_blank" rel="noopener noreferrer">fanpage Phân hiệu</a>.</p></div></section>`;
 const draw=()=>{document.getElementById('cchips').innerHTML=[['all','Tất cả'],...types.map(t=>[t,t])].map(([k,n])=>`<button type="button" data-ct="${esc(k)}" aria-pressed="${clubF===k}">${esc(n)}</button>`).join('');document.getElementById('clist').innerHTML=CLUBS.filter(c=>clubF==='all'||c.type===clubF).map(clubCard).join('')};
 draw();document.getElementById('cchips').addEventListener('click',e=>{const b=e.target.closest('[data-ct]');if(!b)return;clubF=b.dataset.ct;draw()});
 setTitle('Câu lạc bộ')};

/* ===== Giới thiệu ===== */
const aboutPage=()=>{app.innerHTML=`${pageHead([['Giới thiệu']],'Về dự án Sinh viên Thực tiễn','Một cổng thông tin do sinh viên làm cho sinh viên Học viện Tài chính, Phân hiệu TP.HCM, để không ai bỏ lỡ cơ hội học hỏi ngoài giảng đường.')}
 <section class="band"><div class="wrap">
  <div class="head"><div><h2>Vấn đề chúng mình muốn giải quyết</h2></div></div>
  <div class="cats"><div class="cat"><div class="ic">${icon('hoc-thuat',36)}</div><h3>Thông tin phân tán</h3><p>Cuộc thi, CLB, kiến tập được đăng rải rác trên nhiều fanpage và nhóm chat. Sinh viên dễ bỏ lỡ hạn đăng ký.</p></div><div class="cat"><div class="ic">${icon('clb-doan-hoi',36)}</div><h3>Tân sinh viên bỡ ngỡ</h3><p>Năm nhất chưa biết nên tham gia gì, bắt đầu từ đâu và cần chuẩn bị những gì.</p></div><div class="cat"><div class="ic">${icon('kien-tap',36)}</div><h3>Kinh nghiệm bị thất lạc</h3><p>Bài học từ các khóa trước không được lưu lại, mỗi khóa lại bắt đầu từ con số 0.</p></div></div>
 </div></section>
 <section class="band soft"><div class="wrap two half">
  <div><h2 class="h2">Giải pháp</h2><ul class="checks"><li><b>Một nơi cho mọi cơ hội.</b> Cuộc thi, hội thảo, CLB và kiến tập kèm hạn chót và đường dẫn tới thông báo gốc.</li><li><b>Lịch hoạt động chung.</b> Thêm sự kiện vào Google Calendar chỉ với một lần bấm.</li><li><b>Kho kinh nghiệm.</b> Bạn gửi bài kể trải nghiệm, ban biên tập duyệt rồi đăng. Các bài hiện có do ban biên tập tổng hợp từ nguồn chính thức.</li><li><b>Cẩm nang và thông báo.</b> Ngành đào tạo, chỉ tiêu, bộ máy, mốc phát triển và đường dẫn tới thông báo chính thức của Phân hiệu.</li><li><b>Tìm kiếm thông minh.</b> Gõ không dấu, viết tắt hay sai chính tả nhẹ vẫn ra kết quả đúng, có đánh dấu từ khóa.</li><li><b>Trợ lý hỏi đáp.</b> Hỏi nhanh về ngành học, học phí, ký túc xá, lịch thi, CLB và sự kiện; mỗi câu trả lời đều dẫn nguồn.</li><li><b>Hồ sơ cá nhân.</b> Lưu bài viết, theo dõi câu lạc bộ và xem lại các bài bạn đã gửi.</li></ul></div>
  <div><h2 class="h2">Lộ trình phát triển</h2><ol class="timeline"><li class="done"><b>Giai đoạn 1 · Giao diện và nội dung</b><span>Trang chủ, ba chuyên mục, bài viết, lịch hoạt động, câu lạc bộ.</span></li><li class="done"><b>Giai đoạn 2 · Tài khoản và dữ liệu</b><span>Đăng ký, đăng nhập, lưu bài, bình luận, thả tim, trang quản trị duyệt bài gửi.</span></li><li class="done"><b>Giai đoạn 3 · Nội dung thật và trợ lý hỏi đáp</b><span>Bài tổng hợp có nguồn và ảnh hoạt động thật, trợ lý trả lời câu hỏi về Phân hiệu.</span></li><li class="now"><b>Giai đoạn 4 · Cẩm nang, thông báo và tìm kiếm</b><span>Cẩm nang sinh viên, tổng hợp thông báo chính thức, chuyên mục Đời sống sinh viên, tìm kiếm thông minh.</span></li><li><b>Giai đoạn 5 · Kết nối câu lạc bộ</b><span>CLB tự đăng tin tuyển thành viên, sinh viên đăng ký hoạt động ngay trên trang khi Phân hiệu đồng ý.</span></li></ol></div>
 </div></section>
 <section class="band soft"><div class="wrap faq" style="max-width:820px">
  <div class="head"><div><h2>Câu hỏi thường gặp</h2></div></div>
  <details><summary>Đây có phải website chính thức của Học viện Tài chính không?</summary><p>Không. Đây là dự án của một nhóm sinh viên Phân hiệu TP.HCM. Thông tin chính thức vui lòng xem tại website của Học viện.</p></details>
  <details><summary>Tạo tài khoản có mất phí không?</summary><p>Hoàn toàn miễn phí. Bạn chỉ cần email và nên điền mã sinh viên để hồ sơ hoạt động chính xác.</p></details>
  <details><summary>Làm sao để gửi bài viết về hoạt động của mình?</summary><p>Đăng nhập rồi bấm “Gửi bài viết”. Ban biên tập sẽ đọc, góp ý và đăng bài trong vòng một tuần.</p></details>
  <details><summary>CLB của mình muốn đăng tin tuyển thành viên?</summary><p>Bấm “Gửi bài, góp ý cho ban biên tập” ở cuối trang và để lại thông tin CLB. Chúng mình sẽ đăng tin và cập nhật danh bạ miễn phí.</p></details>
  <details><summary>Dữ liệu cá nhân của mình được dùng thế nào?</summary><p>Chỉ dùng để quản lý tài khoản, lưu bài, bình luận và xử lý bài viết bạn gửi. Xem chi tiết tại <a href="#chinh-sach">Chính sách quyền riêng tư</a>.</p></details>
 </div></section>`;setTitle('Giới thiệu')};

/* ===== Chính sách ===== */
const policyPage=()=>{app.innerHTML=`${pageHead([['Chính sách quyền riêng tư']],'Chính sách quyền riêng tư','Cập nhật ngày 24/12/2026. Chúng mình chỉ thu thập những gì thật sự cần.')}
 <section class="band"><div class="wrap prose">
  <h2>1. Thông tin được thu thập</h2><ul><li>Họ tên, mã sinh viên và email khi bạn tạo tài khoản.</li><li>Bài viết bạn lưu hoặc thích, bình luận, câu lạc bộ bạn theo dõi và bài viết bạn gửi.</li><li>Điểm cao nhất ở trò chơi khi bạn đăng nhập. Bảng xếp hạng chỉ hiện tên và chữ cái đầu của họ.</li><li>Số lượt truy cập tổng (không gắn với cá nhân).</li></ul>
  <h2>2. Mục đích sử dụng</h2><p>Quản lý tài khoản, hiển thị bình luận, duyệt và phản hồi bài viết bạn gửi. Chúng mình không bán hay chia sẻ dữ liệu cho bên thứ ba vì mục đích quảng cáo.</p>
  <h2>3. Lưu trữ và bảo mật</h2><p>Tài khoản được quản lý bởi dịch vụ Supabase (máy chủ tại Singapore). Mật khẩu được mã hóa và nhóm thực hiện không thể xem. Một số tùy chọn, gồm chủ đề theo dõi ở Bảng tin, được ghi trên trình duyệt của bạn (localStorage). Trợ lý hỏi đáp chạy ngay trên trình duyệt, câu hỏi của bạn không được gửi đi đâu.</p>
  <h2>4. Quyền của bạn</h2><p>Bạn có thể sửa thông tin trong Trang cá nhân, hoặc gửi yêu cầu xóa tài khoản và toàn bộ dữ liệu qua mục “Gửi bài, góp ý cho ban biên tập”. Yêu cầu được xử lý trong 7 ngày.</p>
  <h2>5. Liên hệ</h2><p>Mọi câu hỏi về quyền riêng tư, bạn gửi cho nhóm thực hiện qua mục “Gửi bài, góp ý cho ban biên tập” ở cuối trang.</p>
 </div></section>`;setTitle('Chính sách quyền riêng tư')};

/* ===== Trang cá nhân ===== */
const profilePage=()=>{
 if(!me){app.innerHTML=`${pageHead([['Trang cá nhân']],'Trang cá nhân','')}<section class="band"><div class="wrap"><div class="gate"><div class="ic" style="margin:0 auto 14px">${icon('hoc-thuat',36)}</div><h2>Đăng nhập để xem hồ sơ hoạt động</h2><p class="muted">Hồ sơ lưu bài viết bạn đã lưu, bài bạn đã gửi và câu lạc bộ bạn theo dõi.</p><div class="acts"><button class="btn fill" type="button" data-open="login">Đăng nhập</button><button class="btn" type="button" data-open="signup">Tạo tài khoản</button></div></div></div></section>`;setTitle('Trang cá nhân');return}
 const md=me.user_metadata||{},regs=getRegs(),saved=getSaved(),fol=getFollow(),lk=getLiked();
 const subs=getSubs().map(x=>({id:x.id,t:x.title||x.t,cat:x.cat,ts:x.created_at?Date.parse(x.created_at):x.ts,st:x.status||'pending',note:x.review_note,n:x.body?x.body.length:0}));
 const rl=Object.entries(regs).map(([id,ts])=>({o:OPP.find(x=>x.id===id),ts})).filter(x=>x.o).sort((a,b)=>b.ts-a.ts);
 app.innerHTML=`<section class="band pagehead"><div class="wrap">${crumb([['Trang cá nhân']])}<div class="prof"><div class="avatar" aria-hidden="true">${esc(initials(nameOf(me)))}</div><div style="flex:1"><h1>${esc(nameOf(me))}</h1><p class="lead" style="margin-top:4px">${md.student_id?'MSSV '+esc(md.student_id)+' · ':''}${md.class_name?'Lớp '+esc(md.class_name)+' · ':''}${esc(me.email||'')}</p>${me.created_at?`<span class="meta">Thành viên từ ${vn(new Date(me.created_at))}</span>`:''}</div>${CLOUD.admin?'<a class="btn sm" href="#quan-tri">Mở trang quản trị</a>':''}</div></div></section>
 <section class="band"><div class="wrap">
  <div class="stats4">${rl.length?`<div class="stat"><b>${rl.length}</b><span>hoạt động đã đăng ký</span></div>`:`<div class="stat"><b>${lk.length}</b><span>bài viết đã thích</span></div>`}<div class="stat"><b>${saved.length}</b><span>bài viết đã lưu</span></div><div class="stat"><b>${subs.length}</b><span>bài viết đã gửi</span></div><div class="stat"><b>${fol.length}</b><span>CLB đang theo dõi</span></div></div>
  <div class="two">
   <div>
    <h2 class="h2">Hồ sơ hoạt động</h2>
    ${rl.length?`<ul class="tl">${rl.map(({o,ts})=>`<li><div><b>${esc(o.t)}</b><span class="meta" style="display:block">${esc(o.k)} · ${esc(o.org)} · Đăng ký ngày ${vn(new Date(ts))}</span></div>${left(o.d)>=0?'<span class="dl">Chờ diễn ra</span>':'<span class="dl off">Đã đóng</span>'}</li>`).join('')}</ul>`:`<div class="empty" style="margin-bottom:28px">Hiện các hoạt động nhận đăng ký qua thông báo gốc của Phân hiệu. <a class="more" href="#co-hoi">Xem cơ hội đang mở →</a></div>`}
    <div class="head" style="margin-bottom:10px"><h2 class="h2" style="margin:0">Bài viết đã gửi</h2><button class="btn sm" type="button" data-open="submit">+ Gửi bài mới</button></div>
    ${subs.length?`<ul class="tl">${subs.map(x=>{const post=x.st==='approved'&&P.find(p=>p.subId===x.id);return `<li><div><b>${post?`<a class="more" href="#bai-${post.id}">${esc(x.t)}</a>`:esc(x.t)}</b><span class="meta" style="display:block">${esc(CATS[x.cat].short)} · Gửi ngày ${vn(new Date(x.ts))}${x.n?' · '+x.n+' ký tự':''}</span>${x.st==='rejected'&&x.note?`<span class="rnote" style="display:block">Phản hồi của ban biên tập: ${esc(x.note)}</span>`:''}</div><span class="dl${ST[x.st][1]}">${x.st==='rejected'?'Chưa được duyệt':ST[x.st][0]}</span></li>`}).join('')}</ul>`:'<div class="empty" style="margin-bottom:28px">Bạn chưa gửi bài nào. Chia sẻ trải nghiệm của bạn để giúp các bạn khóa sau nhé.</div>'}
    <h2 class="h2">Bài viết đã lưu</h2>
    ${saved.length?`<div class="grid">${saved.map(id=>P.find(p=>p.id===id)).filter(Boolean).map(p=>card(p)).join('')}</div>`:'<div class="empty">Chưa có bài nào. Bấm “Lưu bài” khi đọc để xem lại ở đây.</div>'}
    <p class="note">${CLOUD.on?'Dữ liệu của bạn được lưu trên máy chủ: đăng nhập trên thiết bị nào cũng thấy.':CLOUD.loading?'Đang đồng bộ dữ liệu…':'Chưa kết nối được máy chủ dữ liệu, các thao tác tạm lưu trên trình duyệt này.'}</p>
   </div>
   <aside class="side"><form class="panel pform" id="pform"><h3>Thông tin cá nhân</h3>
    <label for="p-name">Họ và tên</label><input id="p-name" value="${esc(md.full_name||'')}" autocomplete="name" required>
    <label for="p-id">Mã sinh viên</label><input id="p-id" value="${esc(md.student_id||'')}" inputmode="numeric">
    <label for="p-class">Lớp</label><input id="p-class" value="${esc(md.class_name||'')}" placeholder="Ví dụ: CQ62/01.01">
    <button class="btn fill sm" type="submit">Lưu thay đổi</button></form>
    ${fol.length?`<div class="panel"><h3>CLB đang theo dõi</h3>${fol.map(id=>CLUBS.find(c=>c.id===id)).filter(Boolean).map(c=>`<p style="margin:6px 0"><a class="more" href="#cau-lac-bo">${esc(c.n)}</a></p>`).join('')}</div>`:''}
   </aside>
  </div></div></section>`;
 document.getElementById('pform').addEventListener('submit',async e=>{e.preventDefault();if(!sb)return toast('Chưa kết nối máy chủ.');const f=e.target;busy(f,true);
  try{const{data,error}=await sb.auth.updateUser({data:{full_name:document.getElementById('p-name').value.trim(),student_id:document.getElementById('p-id').value.trim(),class_name:document.getElementById('p-class').value.trim()}});if(error)throw error;paintUser(data.user);toast('Đã lưu thông tin cá nhân.');profilePage()}catch(err){toast(viErr(err))}finally{busy(f,false)}});
 setTitle('Trang cá nhân')};

/* ===== Trang quản trị ===== */
const ADM={tab:'subs',sf:'pending',opp:'',ed:null,rows:[],seq:0};
const fmtDT=s=>{const d=new Date(s);return vn(d)+' '+p2(d.getHours())+':'+p2(d.getMinutes())};
const slugify=s=>norm(s).replace(/[^a-z0-9]+/g,'-').replace(/^-+/,'').slice(0,70).replace(/-+$/,'');
const ST={pending:['Chờ duyệt',''],approved:['Đã đăng',' ok'],rejected:['Không duyệt',' off']};
const admGate=(t,body)=>`${pageHead([['Quản trị']],'Trang quản trị','')}<section class="band"><div class="wrap"><div class="gate"><h2>${t}</h2>${body}</div></div></section>`;
const adminPage=()=>{setTitle('Quản trị');
 if(!me){app.innerHTML=admGate('Đăng nhập bằng tài khoản ban biên tập','<p class="muted">Trang này dành cho người được cấp quyền quản trị.</p><div class="acts"><button class="btn fill" type="button" data-open="login">Đăng nhập</button></div>');return}
 if(!sb||CLOUD.loading){app.innerHTML=admGate('Đang tải dữ liệu…','<p class="muted">Vui lòng đợi trong giây lát.</p>');return}
 if(!CLOUD.on){app.innerHTML=admGate('Chưa kết nối được cơ sở dữ liệu','<p class="muted">Cần chạy file <code>supabase/schema.sql</code> trong Supabase (mục SQL Editor), sau đó tải lại trang.</p>');return}
 if(!CLOUD.admin){app.innerHTML=admGate('Tài khoản này chưa có quyền quản trị','<p class="muted">Liên hệ trưởng nhóm dự án để được cấp quyền ban biên tập.</p><div class="acts"><a class="btn" href="#trang-chu">Về trang chủ</a></div>');return}
 const T=[['subs','Bài chờ duyệt'],['posts','Bài viết'],['cmts','Bình luận'],['regs','Danh sách đăng ký'],['stats','Thống kê']];
 app.innerHTML=`${pageHead([['Quản trị']],'Trang quản trị','Duyệt bài sinh viên gửi, đăng bài mới, kiểm duyệt bình luận, xem danh sách đăng ký và số liệu của trang.')}
 <section class="band" style="padding-top:28px"><div class="wrap"><div class="atabs" role="tablist" aria-label="Mục quản trị">${T.map(([k,n])=>`<button type="button" role="tab" id="tab-${k}" aria-selected="${ADM.tab===k}" aria-controls="apanel" tabindex="${ADM.tab===k?0:-1}" data-at="${k}">${n}<span class="cnt" id="cnt-${k}"></span></button>`).join('')}</div>
 <div id="apanel" role="tabpanel" aria-labelledby="tab-${ADM.tab}"></div></div></section>`;
 sb.rpc('admin_stats').then(r=>{const c=document.getElementById('cnt-subs');if(c&&!r.error&&r.data&&r.data.submissions_pending)c.textContent=r.data.submissions_pending},()=>{});
 admDraw()};
const admDraw=async()=>{const el=document.getElementById('apanel');if(!el)return;const s=++ADM.seq;
 document.querySelectorAll('[data-at]').forEach(b=>{const on=b.dataset.at===ADM.tab;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});el.setAttribute('aria-labelledby','tab-'+ADM.tab);
 if(ADM.ed){el.innerHTML=edHTML();return}
 el.innerHTML='<p class="muted" style="padding:20px 0">Đang tải…</p>';
 try{const html=await PANE[ADM.tab]();if(s!==ADM.seq||!el.isConnected)return;el.innerHTML=html}
 catch(e){if(s===ADM.seq&&el.isConnected)el.innerHTML=`<div class="empty">${esc(viErr(e))} <button type="button" class="link" data-areload>Thử lại</button></div>`}};
const subItem=x=>`<article class="aitem" data-sid="${x.id}"><div class="row" style="justify-content:space-between"><div class="row"><span class="tag">${esc((CATS[x.cat]||{}).short||x.cat)}</span><span class="dl${ST[x.status][1]}">${ST[x.status][0]}</span></div><span class="meta">Gửi lúc ${fmtDT(x.created_at)}</span></div>
 <h3>${esc(x.title)}</h3><p class="meta">${esc(x.author_name||'Sinh viên')} · ${x.body.length.toLocaleString('vi-VN')} ký tự${x.img_url?` · <a href="${esc(x.img_url)}" target="_blank" rel="noopener noreferrer">Xem ảnh đính kèm</a>`:''}</p>
 <details><summary>Đọc nội dung</summary><div class="prose sm">${renderBody(x.body)}</div></details>
 ${x.review_note?`<p class="rnote"><b>Lý do không duyệt:</b> ${esc(x.review_note)}</p>`:''}
 ${x.status==='pending'?`<div class="row acts3" id="sa-${x.id}"><button class="btn sm fill" type="button" data-approve="${x.id}">Duyệt và biên tập</button><button class="btn sm" type="button" data-reject="${x.id}">Không duyệt</button></div>`:''}</article>`;
const PANE={
 subs:async()=>{const{data,error}=await sb.from('submissions').select('*').order('created_at',{ascending:false}).limit(300);if(error)throw error;ADM.subs=data;
  const n={pending:0,approved:0,rejected:0};data.forEach(x=>n[x.status]++);const c=document.getElementById('cnt-subs');if(c)c.textContent=n.pending||'';
  const xs=data.filter(x=>ADM.sf==='all'||x.status===ADM.sf);
  return `<div class="tools"><div class="chips">${[['pending','Chờ duyệt'],['approved','Đã đăng'],['rejected','Không duyệt'],['all','Tất cả']].map(([k,t])=>`<button type="button" data-sf="${k}" aria-pressed="${ADM.sf===k}">${t} (${k==='all'?data.length:n[k]})</button>`).join('')}</div></div>
  ${xs.length?xs.map(subItem).join(''):`<div class="empty">${ADM.sf==='pending'?'Không có bài nào đang chờ duyệt.':'Không có bài nào trong mục này.'}</div>`}`},
 posts:async()=>{const{data,error}=await sb.from('posts').select('*').order('created_at',{ascending:false}).limit(500);if(error)throw error;
  return `<div class="tools"><p class="count" style="margin:0">${data.length} bài viết</p><button class="btn sm fill" type="button" data-anew>+ Viết bài mới</button></div>
  ${data.length?`<div class="tblw" tabindex="0" role="region" aria-label="Bảng, vuốt ngang để xem hết"><table class="atbl"><caption class="sr-only">Danh sách bài viết</caption><thead><tr><th scope="col">Tiêu đề</th><th scope="col">Chuyên mục</th><th scope="col" class="num">Lượt xem</th><th scope="col">Trạng thái</th><th scope="col"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>${data.map(r=>`<tr><td>${r.published?`<a href="#bai-${r.id}">${esc(r.title)}</a>`:`<b>${esc(r.title)}</b>`}<small>${fmtDT(r.created_at)}${r.author?' · '+esc(r.author):''}</small></td><td>${esc((CATS[r.cat]||{}).short||r.cat)}</td><td class="num">${r.views.toLocaleString('vi-VN')}${'likes' in r?`<small>${r.likes} tim · ${r.comments} bình luận</small>`:''}</td><td>${r.published?'<span class="dl ok">Đang hiện</span>':'<span class="dl off">Đã ẩn</span>'}</td><td class="acts4"><button class="chip" type="button" data-aed="${r.id}">Sửa</button><button class="chip" type="button" data-apub="${r.id}" data-v="${!r.published}">${r.published?'Ẩn':'Hiện'}</button><button class="chip danger" type="button" data-adel="${r.id}">Xóa</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Chưa có bài nào. Bấm “Viết bài mới” hoặc duyệt bài sinh viên gửi.</div>'}`},
 cmts:async()=>{const{data,error}=await sb.from('comments').select('id,post_id,author_name,body,created_at').order('created_at',{ascending:false}).limit(300);if(error)throw error;
  return `<p class="count" style="margin-top:0">${data.length?data.length+' bình luận mới nhất. Bấm Xóa hai lần để gỡ bình luận không phù hợp.':''}</p>${data.length?`<div class="tblw" tabindex="0" role="region" aria-label="Bảng, vuốt ngang để xem hết"><table class="atbl"><caption class="sr-only">Bình luận mới nhất</caption><thead><tr><th scope="col">Bình luận</th><th scope="col">Bài viết</th><th scope="col">Thời gian</th><th scope="col"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>${data.map(c=>{const p=P.find(x=>x.id===c.post_id);return `<tr><td><b>${esc(c.author_name||'Sinh viên')}</b><small class="cbody">${esc(c.body)}</small></td><td>${p?`<a href="#bai-${p.id}">${esc(p.t)}</a>`:esc(c.post_id)}</td><td>${fmtDT(c.created_at)}</td><td class="acts4"><button class="chip danger" type="button" data-cmdel="${c.id}">Xóa</button></td></tr>`}).join('')}</tbody></table></div>`:'<div class="empty">Chưa có bình luận nào.</div>'}`},
 regs:async()=>{if(!OPP.some(o=>o.id===ADM.opp))ADM.opp=(OPP.find(o=>left(o.d)>=0)||OPP[0]).id;
  const [c,r]=await Promise.all([sb.rpc('opp_counts'),sb.from('registrations').select('id,full_name,student_id,email,created_at').eq('opp_id',ADM.opp).order('created_at').limit(5000)]);if(c.error)throw c.error;if(r.error)throw r.error;
  const cnt=Object.fromEntries(c.data.map(x=>[x.opp_id,+x.n])),o=OPP.find(x=>x.id===ADM.opp),data=r.data;ADM.rows=data;
  return `<div class="tools"><div class="row"><label for="a-opp" class="lbl">Hoạt động</label><select class="sort" id="a-opp">${OPP.map(x=>`<option value="${x.id}"${x.id===ADM.opp?' selected':''}>${esc(x.t)} (${cnt[x.id]||0})</option>`).join('')}</select></div><button class="btn sm" type="button" data-axls${data.length?'':' disabled'}>Tải file Excel</button></div>
  <p class="count">${data.length} bạn đã đăng ký qua trang web · Hạn đăng ký ${vn(o.d)} · ${esc(o.org)}</p>
  ${data.length?`<div class="tblw" tabindex="0" role="region" aria-label="Bảng, vuốt ngang để xem hết"><table class="atbl"><caption class="sr-only">Danh sách đăng ký ${esc(o.t)}</caption><thead><tr><th scope="col" class="num">STT</th><th scope="col">Họ và tên</th><th scope="col">MSSV</th><th scope="col">Email</th><th scope="col">Thời gian đăng ký</th><th scope="col"><span class="sr-only">Thao tác</span></th></tr></thead><tbody>${data.map((x,i)=>`<tr><td class="num">${i+1}</td><td>${esc(x.full_name||'—')}</td><td>${esc(x.student_id||'—')}</td><td>${esc(x.email)}</td><td>${fmtDT(x.created_at)}</td><td class="acts4"><button class="chip danger" type="button" data-rdel="${x.id}">Xóa</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Chưa có bạn nào đăng ký hoạt động này.</div>'}`},
 stats:async()=>{const [s,c]=await Promise.all([sb.rpc('admin_stats'),sb.rpc('opp_counts')]);if(s.error)throw s.error;if(c.error)throw c.error;
  const d=s.data,cnt=Object.fromEntries(c.data.map(x=>[x.opp_id,+x.n])),f=n=>Number(n||0).toLocaleString('vi-VN');
  const tiles=[[d.users,'tài khoản sinh viên',d.users_7d?`+${f(d.users_7d)} trong 7 ngày qua`:'Chưa có tài khoản mới trong 7 ngày'],[d.visits!=null?d.visits:visits,'lượt truy cập trang',d.visits_7d!=null?`+${f(d.visits_7d)} trong 7 ngày · hôm nay ${f(d.visits_today)}`:'Đếm theo phiên trình duyệt'],[d.registrations,'lượt đăng ký hoạt động',''],[d.submissions_pending,'bài đang chờ duyệt',`Tổng ${f(d.submissions)} bài sinh viên đã gửi`],[d.posts,'bài đang hiển thị',d.likes!=null?`${f(d.likes)} lượt thả tim · ${f(d.comments)} bình luận`:''],[d.saved,'lượt lưu bài',`${f(d.follows)} lượt theo dõi CLB`]];
  const rows=OPP.map(o=>({o,n:cnt[o.id]||0})).sort((a,b)=>b.n-a.n),mx=Math.max(1,...rows.map(x=>x.n));
  return `<div class="stats4 s6">${tiles.map(([n,l,sub])=>`<div class="stat"><b>${n==null?'…':f(n)}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`).join('')}</div>
  <h2 class="h2">Đăng ký theo hoạt động</h2><p class="muted" style="margin-top:-6px">Chỉ tính đăng ký thật qua trang web.</p>
  <ul class="hbars">${rows.map(({o,n})=>`<li title="${esc(o.t)}: ${n} lượt đăng ký"><span class="lb">${esc(o.t)}${left(o.d)<0?' <span class="dl off">Đã đóng</span>':''}</span><span class="tr" aria-hidden="true"><i style="width:${(n/mx*100).toFixed(1)}%"></i></span><b>${n}</b></li>`).join('')}</ul>`}
};
/* trình soạn bài */
const edFromSub=x=>{const bl=x.body.replace(/\r/g,'').split(/\n{2,}/).map(t=>t.trim()).filter(t=>t&&!/^(##|[-*>])\s?/.test(t)),b=(bl[0]&&bl[0].length>=40?bl[0]:bl.join(' ')||x.body.replace(/^(##|[-*>])\s?/gm,'')).replace(/\s+/g,' ').trim();let s=b.slice(0,220);const k=s.lastIndexOf('. ');s=k>60?s.slice(0,k+1):s.replace(/\s\S*$/,'')+'…';
 return {mode:'new',subId:x.id,id:slugify(x.title),title:x.title,cat:x.cat,summary:s,body:x.body,author:x.author_name||'',tags:'',cover:x.img_url||'',src:'',srcn:'',published:true}};
const edHTML=()=>{const e=ADM.ed,isNew=e.mode==='new';return `<form class="aed" id="aed" data-keep novalidate>
 <div class="head" style="margin-bottom:4px"><h2 class="h2" style="margin:0">${e.subId?'Biên tập bài sinh viên gửi':isNew?'Viết bài mới':'Sửa bài viết'}</h2><button class="btn sm" type="button" data-edcancel>← Quay lại</button></div>
 ${e.subId?'<p class="muted">Nội dung đã điền sẵn từ bài gửi. Sửa chính tả, viết lại tóm tắt nếu cần rồi bấm “Đăng bài”. Bài gửi sẽ được đánh dấu Đã đăng.</p>':''}
 <label for="e-t">Tiêu đề</label><input id="e-t" value="${esc(e.title)}" maxlength="160" required>
 <label for="e-id">Đường dẫn bài viết</label><div class="slug"><span aria-hidden="true">#bai-</span><input id="e-id" value="${esc(e.id)}" maxlength="80" aria-describedby="e-id-h"${isNew?'':' readonly'}></div><small id="e-id-h" class="hint">${isNew?'Tự tạo từ tiêu đề. Chỉ gồm chữ thường không dấu, số và dấu gạch ngang.':'Đường dẫn giữ nguyên sau khi đăng để link cũ không bị hỏng.'}</small>
 <div class="g2"><div><label for="e-c">Chuyên mục</label><select id="e-c">${Object.entries(CATS).map(([k,c])=>`<option value="${k}"${e.cat===k?' selected':''}>${esc(c.short)}</option>`).join('')}</select></div><div><label for="e-a">Tác giả</label><input id="e-a" value="${esc(e.author)}" maxlength="120" placeholder="Ban biên tập"></div></div>
 <label for="e-s">Tóm tắt <span class="hint">(10–400 ký tự, hiện trên thẻ bài viết)</span></label><textarea id="e-s" rows="2" maxlength="400">${esc(e.summary)}</textarea>
 <label for="e-b">Nội dung</label><textarea id="e-b" rows="14" aria-describedby="e-b-h">${esc(e.body)}</textarea>
 <small class="hint" id="e-b-h">Để một dòng trống giữa các đoạn. Dòng bắt đầu bằng <code>## </code> là tiêu đề nhỏ, <code>- </code> là gạch đầu dòng, <code>&gt; </code> là trích dẫn.</small>
 <div class="g2"><div><label for="e-tags">Thẻ <span class="hint">(cách nhau bằng dấu phẩy)</span></label><input id="e-tags" value="${esc(e.tags)}" placeholder="Olympic, NCKH"></div><div><label for="e-img">Ảnh bìa <span class="hint">(link https, không bắt buộc)</span></label><input id="e-img" type="url" value="${esc(e.cover||'')}" placeholder="https://…"></div></div>
 ${CLOUD.social?`<div class="g2"><div><label for="e-srcn">Tên nguồn <span class="hint">(không bắt buộc)</span></label><input id="e-srcn" value="${esc(e.srcn||'')}" maxlength="120" placeholder="Website Phân hiệu HVTC tại TP.HCM"></div><div><label for="e-src">Link bài gốc <span class="hint">(link https, không bắt buộc)</span></label><input id="e-src" type="url" value="${esc(e.src||'')}" placeholder="https://…"></div></div>`:''}
 <label class="toggle"><input type="checkbox" id="e-pub"${e.published?' checked':''}> Hiển thị trên trang ngay</label>
 <p class="emsg" id="e-msg" role="alert" hidden></p>
 <div class="row" style="gap:10px;margin-top:10px"><button class="btn fill" type="submit">${isNew?'Đăng bài':'Lưu thay đổi'}</button><button class="btn" type="button" data-edprev aria-expanded="false" aria-controls="e-prev">Xem trước</button></div>
 <div id="e-prev" class="eprev" hidden></div></form>`};
const edVals=()=>{const g=id=>{const el=document.getElementById(id);return el?el.value.trim():''};return {src:g('e-src'),srcn:g('e-srcn'),id:g('e-id'),title:g('e-t'),cat:g('e-c'),author:g('e-a'),summary:g('e-s'),body:document.getElementById('e-b').value.replace(/\s+$/,''),tags:g('e-tags'),cover:g('e-img'),published:document.getElementById('e-pub').checked}};
const edCheck=v=>v.title.length<5?['e-t','Tiêu đề cần ít nhất 5 ký tự.']:!/^[a-z0-9-]{3,80}$/.test(v.id)?['e-id','Đường dẫn cần 3–80 ký tự, chỉ gồm chữ thường không dấu, số và dấu gạch ngang.']:v.summary.length<10?['e-s','Tóm tắt cần ít nhất 10 ký tự.']:v.body.trim().length<50?['e-b','Nội dung cần ít nhất 50 ký tự.']:v.body.length>30000?['e-b','Nội dung tối đa 30.000 ký tự.']:v.cover&&!/^https:\/\/\S+$/.test(v.cover)?['e-img','Link ảnh bìa cần bắt đầu bằng https://']:v.src&&!/^https:\/\/\S+$/.test(v.src)?['e-src','Link bài gốc cần bắt đầu bằng https://']:null;
const edSave=async f=>{const e=ADM.ed,v=edVals(),m=document.getElementById('e-msg');m.hidden=true;f.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
 const bad=edCheck(v);if(bad){m.textContent=bad[1];m.hidden=false;const i=document.getElementById(bad[0]);i.setAttribute('aria-invalid','true');i.focus();return}
 const row={title:v.title,cat:v.cat,author:v.author,summary:v.summary,body:v.body,tags:v.tags.split(',').map(s=>s.trim().replace(/^#/,'')).filter(Boolean).slice(0,10),cover_url:v.cover||null,published:v.published};if(CLOUD.social){row.source_url=v.src||null;row.source_name=v.srcn}
 busy(f,true);
 try{if(e.mode==='new'){const{error}=await sb.from('posts').insert({...row,id:v.id,submission_id:e.subId||null});if(error)throw error;
   if(e.subId){const{error:e2}=await sb.from('submissions').update({status:'approved',reviewed_at:new Date().toISOString()}).eq('id',e.subId);if(e2)throw e2}}
  else{const{error}=await sb.from('posts').update(row).eq('id',e.id);if(error)throw error}
  ADM.ed=null;ADM.tab='posts';toast(e.mode==='new'?(v.published?'Đã đăng bài “'+v.title+'”.':'Đã lưu bài (đang ẩn).'):'Đã lưu thay đổi.');await loadPublic(true);admDraw()}
 catch(err){m.textContent=err&&err.code==='23505'?'Đường dẫn này đã có bài khác dùng. Hãy sửa lại đường dẫn.':viErr(err);m.hidden=false;busy(f,false)}};
/* xuất Excel (.xlsx tối giản, không cần thư viện) */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=~0;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return ~c>>>0};
const zipBlob=(files,type)=>{const en=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const [name,str] of files){const nb=en.encode(name),db=en.encode(str),crc=crc32(db),h=new DataView(new ArrayBuffer(30)),c=new DataView(new ArrayBuffer(46));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,db.length,true);h.setUint32(22,db.length,true);h.setUint16(26,nb.length,true);
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,db.length,true);c.setUint32(24,db.length,true);c.setUint16(28,nb.length,true);c.setUint32(42,off,true);
  parts.push(new Uint8Array(h.buffer),nb,db);cen.push(new Uint8Array(c.buffer),nb);off+=30+nb.length+db.length}
 const cs=cen.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type})};
const xq=s=>String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const xlsx=(title,head,rows,widths)=>{const col=i=>String.fromCharCode(65+i),NS='http://schemas.openxmlformats.org/';
 const cell=(v,r,i,s)=>typeof v==='number'?`<c r="${col(i)}${r}"${s?' s="1"':''}><v>${v}</v></c>`:`<c r="${col(i)}${r}" t="inlineStr"${s?' s="1"':''}><is><t xml:space="preserve">${xq(v)}</t></is></c>`;
 const all=[[title],[],head,...rows],x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const sheet=`${x}<worksheet xmlns="${NS}spreadsheetml/2006/main"><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${all.map((r,ri)=>`<row r="${ri+1}">${r.map((v,i)=>cell(v,ri+1,i,ri===0||ri===2)).join('')}</row>`).join('')}</sheetData></worksheet>`;
 return zipBlob([['[Content_Types].xml',`${x}<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
  ['_rels/.rels',`${x}<Relationships xmlns="${NS}package/2006/relationships"><Relationship Id="rId1" Type="${NS}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml',`${x}<workbook xmlns="${NS}spreadsheetml/2006/main" xmlns:r="${NS}officeDocument/2006/relationships"><sheets><sheet name="Danh sach" sheetId="1" r:id="rId1"/></sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',`${x}<Relationships xmlns="${NS}package/2006/relationships"><Relationship Id="rId1" Type="${NS}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${NS}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml',`${x}<styleSheet xmlns="${NS}spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
  ['xl/worksheets/sheet1.xml',sheet]],'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')};
const dlRegs=()=>{const o=OPP.find(x=>x.id===ADM.opp);if(!o||!ADM.rows.length)return;
 const b=xlsx('Danh sách đăng ký: '+o.t,['STT','Họ và tên','MSSV','Email','Thời gian đăng ký'],ADM.rows.map((x,i)=>[i+1,x.full_name||'',x.student_id||'',x.email||'',fmtDT(x.created_at)]),[6,28,14,32,20]);
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`dang-ky-${o.id}-${vn(new Date()).replace(/\//g,'-')}.xlsx`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);toast('Đã tải danh sách '+ADM.rows.length+' bạn đăng ký.')};
/* nút xác nhận hai bước cho thao tác xóa */
const armed=b=>{if(b.classList.contains('armed'))return true;document.querySelectorAll('.armed').forEach(x=>{x.classList.remove('armed');x.textContent='Xóa'});b.classList.add('armed');b.textContent='Bấm lần nữa để xóa';setTimeout(()=>{if(b.isConnected&&b.classList.contains('armed')){b.classList.remove('armed');b.textContent='Xóa'}},4000);return false};
const admAct=async(b,fn,ok)=>{b.disabled=true;try{const{error}=await fn();if(error)throw error;if(ok)toast(ok);admDraw()}catch(e){b.disabled=false;toast(viErr(e))}};
const admClick=t=>{
 const at=t.closest('[data-at]');if(at){ADM.tab=at.dataset.at;ADM.ed=null;admDraw();return true}
 if(t.closest('[data-areload]')){admDraw();return true}
 const sf=t.closest('[data-sf]');if(sf){ADM.sf=sf.dataset.sf;admDraw();return true}
 const ap=t.closest('[data-approve]');if(ap){const x=(ADM.subs||[]).find(s=>s.id==ap.dataset.approve);if(x){ADM.ed=edFromSub(x);admDraw();scrollTo(0,0)}return true}
 const rj=t.closest('[data-reject]');if(rj){const id=rj.dataset.reject,box=document.getElementById('sa-'+id);box.outerHTML=`<form class="rform" data-rform="${id}"><label for="rn-${id}">Lý do không duyệt <span class="hint">(sinh viên sẽ thấy trong Trang cá nhân)</span></label><textarea id="rn-${id}" rows="3" maxlength="1000" placeholder="Ví dụ: Bài cần thêm thông tin về thời gian, địa điểm và cảm nhận của bạn."></textarea><div class="row acts3"><button class="btn sm fill" type="submit">Xác nhận không duyệt</button><button class="btn sm" type="button" data-areload>Hủy</button></div></form>`;document.getElementById('rn-'+id).focus();return true}
 if(t.closest('[data-anew]')){ADM.ed={mode:'new',id:'',title:'',cat:'hoc-thuat',summary:'',body:'',author:me?nameOf(me):'',tags:'',cover:'',src:'',srcn:'',published:true};admDraw();return true}
 const ed=t.closest('[data-aed]');if(ed){ed.disabled=true;sb.from('posts').select('*').eq('id',ed.dataset.aed).single().then(({data,error})=>{if(error){ed.disabled=false;return toast(viErr(error))}ADM.ed={mode:'edit',id:data.id,title:data.title,cat:data.cat,summary:data.summary,body:data.body,author:data.author,tags:(data.tags||[]).join(', '),cover:data.cover_url||'',src:data.source_url||'',srcn:data.source_name||'',published:data.published};admDraw();scrollTo(0,0)});return true}
 const pb=t.closest('[data-apub]');if(pb){const on=pb.dataset.v==='true';admAct(pb,()=>sb.from('posts').update({published:on}).eq('id',pb.dataset.apub),on?'Bài viết đã hiện trên trang.':'Đã ẩn bài viết.').then(()=>loadPublic(true));return true}
 const dl=t.closest('[data-adel]');if(dl){if(armed(dl))admAct(dl,()=>sb.from('posts').delete().eq('id',dl.dataset.adel),'Đã xóa bài viết.').then(()=>loadPublic(true));return true}
 const cd=t.closest('[data-cmdel]');if(cd){if(armed(cd))admAct(cd,()=>sb.from('comments').delete().eq('id',cd.dataset.cmdel),'Đã xóa bình luận.');return true}
 const rd=t.closest('[data-rdel]');if(rd){if(armed(rd))admAct(rd,()=>sb.from('registrations').delete().eq('id',rd.dataset.rdel),'Đã xóa lượt đăng ký.');return true}
 if(t.closest('[data-axls]')){dlRegs();return true}
 if(t.closest('[data-edcancel]')){const back=ADM.ed&&ADM.ed.subId?'subs':ADM.tab;ADM.ed=null;ADM.tab=back;admDraw();return true}
 const pv=t.closest('[data-edprev]');if(pv){const v=edVals(),box=document.getElementById('e-prev'),open=box.hidden;box.hidden=!open;pv.setAttribute('aria-expanded',open);pv.textContent=open?'Ẩn xem trước':'Xem trước';
  if(open){box.innerHTML=`<span class="tag">${esc(CATS[v.cat].short)}</span><h2 class="ph1">${esc(v.title||'(Chưa có tiêu đề)')}</h2><div class="prose"><p class="leadp">${esc(v.summary)}</p>${renderBody(v.body)}</div>`;box.scrollIntoView({behavior:'smooth',block:'start'})}return true}
 return false};
app.addEventListener('submit',e=>{const f=e.target;
 if(f.id==='aed'){e.preventDefault();edSave(f);return}
 if(f.dataset.rform){e.preventDefault();const id=f.dataset.rform,note=f.querySelector('textarea').value.trim();if(note.length<5){toast('Hãy ghi lý do (ít nhất 5 ký tự) để sinh viên biết cần sửa gì.');f.querySelector('textarea').focus();return}
  admAct(f.querySelector('[type=submit]'),()=>sb.from('submissions').update({status:'rejected',review_note:note,reviewed_at:new Date().toISOString()}).eq('id',id),'Đã gửi phản hồi không duyệt.')}});
app.addEventListener('change',e=>{if(e.target.id==='a-opp'){ADM.opp=e.target.value;admDraw()}});
app.addEventListener('input',e=>{const t=e.target;if(!ADM.ed)return;
 if(t.id==='e-t'&&ADM.ed.mode==='new'&&!ADM.ed.idTouched){document.getElementById('e-id').value=slugify(t.value)}
 if(t.id==='e-id'){ADM.ed.idTouched=true;const p=t.selectionStart,nv=t.value.toLowerCase().replace(/[^a-z0-9-]/g,'-');if(nv!==t.value){t.value=nv;t.setSelectionRange(p,p)}}});
app.addEventListener('keydown',e=>{const tb=e.target.closest&&e.target.closest('[role=tab]');if(!tb||!/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key))return;e.preventDefault();const xs=[...document.querySelectorAll('[role=tab]')],i=xs.indexOf(tb),n=e.key==='Home'?0:e.key==='End'?xs.length-1:(i+(e.key==='ArrowRight'?1:-1)+xs.length)%xs.length;xs[n].focus();xs[n].click()});

/* ===== Tìm kiếm thông minh (dùng chung cho hộp tìm nhanh Ctrl+K, trang #tim-kiem và trợ lý) =====
   Bỏ dấu, hiểu từ viết tắt (clb, ktx, nckh…), chấp nhận gõ sai 1 ký tự ở từ dài, gõ dở (tiền tố),
   chấm điểm: tiêu đề > thẻ > nội dung; đánh dấu từ khóa trong kết quả. */
const QSTOP=new Set('la cua va cac nhung mot o ve cho voi nay do kia gi nao khong co duoc toi minh em a oi nhe ha vay'.split(' '));
const KINDS=['Bài viết','Thông báo','Cẩm nang','Sự kiện','Cơ hội','Câu lạc bộ','Trang'];
const FAQS=[
 {q:'Phân hiệu có ký túc xá không?',a:'Theo thông tin tuyển sinh năm 2026 của Phân hiệu, Phân hiệu đáp ứng 100% chỗ ở ký túc xá cho sinh viên nếu có nhu cầu. Điều kiện và cách đăng ký cụ thể, bạn hỏi Phòng Đào tạo và Công tác sinh viên.',u:PH+'x_44.html'},
 {q:'Học phí năm 2026 khoảng bao nhiêu?',a:'Thông tin tuyển sinh năm 2026 ghi: học phí khoảng 50–55 triệu đồng/năm học/sinh viên; từ các năm sau học phí có thể thay đổi, nếu tăng thì không quá 10% so với năm trước. Mức áp dụng cho từng khóa, bạn xem thông báo chính thức mới nhất.',u:PH+'x_44.html'},
 {q:'Năm 2026 xét tuyển theo những phương thức nào?',a:'Ba phương thức: xét tuyển thẳng theo quy chế của Bộ Giáo dục và Đào tạo; xét tuyển kết hợp; xét tuyển dựa vào kết quả thi tốt nghiệp THPT năm 2026. Phương thức các năm sau có thể khác.',u:PH+'x_44.html'},
 {q:'Nộp hồ sơ xét tuyển ở đâu?',a:'Theo thông báo tuyển sinh bổ sung năm 2026: nộp trực tiếp tại Phòng Đào tạo và Công tác sinh viên (B2/1A đường 385, phường Tăng Nhơn Phú) hoặc trực tuyến trên cổng xettuyen.hvtc.edu.vn.',u:PH+'x_67.html'},
 {q:'Xem lịch thi kết thúc học phần ở đâu?',a:'Lịch thi được Phân hiệu đăng thành thông báo trên website, mục Đào tạo đại học chính quy. Trang Thông báo của Sinh viên Thực tiễn tổng hợp đường dẫn tới các thông báo đó.',u:PH+'x_149.html'},
 {q:'Phân hiệu có đào tạo thạc sĩ, tiến sĩ không?',a:'Có. Năm học đầu tiên, Phân hiệu tuyển 50 học viên cao học và nghiên cứu sinh, trong đó có 36 nghiên cứu sinh thuộc các ngành Tài chính – Ngân hàng, Kế toán.',u:PH+'x_126.html'},
 {q:'Sinh viên khám sức khỏe đầu khóa ở đâu?',a:'Đợt khám sức khỏe đầu khóa cho sinh viên CQ64 diễn ra chiều 23/9/2026 ngay tại Phân hiệu, phối hợp với Bệnh viện Lê Văn Việt.',u:PH+'x_89.html'},
 {q:'Mã tuyển sinh của Phân hiệu là gì?',a:'Theo banner Tuyển sinh 2026 trên website Phân hiệu, mã là HTS. Mã xét tuyển của từng chương trình xem ở bảng Ngành đào tạo phía trên.',u:PH+'Tuyen-sinh-Dai-hoc-chinh-quy_77.html'}
];
let DOCS=null;
const tset=s=>new Set(tokz(s));
const mkDoc=(g,t,sub,h,body,o)=>Object.assign({g,t,sub,h,body:body||'',T:tset(t),B:tset((sub||'')+' '+(body||'')),nt:' '+tokz(t).join(' ')+' '},o||{});
const buildDocs=()=>{DOCS=[
 ...P.map(p=>mkDoc('Bài viết',p.t,p.s,'#bai-'+p.id,(p.body||'').replace(/^(##|[-*>])\s?/gm,''),{G:tset(p.tags.join(' ')+' '+CATS[p.cat].name),cat:p.cat,ts:pts(p),meta:CATS[p.cat].short+' · '+p.d,p})),
 ...NOTICES.map(n=>mkDoc('Thông báo',n.t,n.k,n.u,'',{ext:1,ts:+pd(n.d),meta:n.k+' · '+n.d+' · website Phân hiệu'})),
 ...PROGS.map(x=>mkDoc('Cẩm nang',`${x.n} (định hướng ${x.o})`,`Ngành ${x.ng} · mã xét tuyển ${x.ma} · ${x.ct} chỉ tiêu năm 2026`,'#cam-nang?muc=nganh','chương trình đào tạo chất lượng cao chứng chỉ quốc tế tuyển sinh ngành học',{meta:'Ngành đào tạo'})),
 ...LEADERS.map(x=>mkDoc('Cẩm nang',`${x.n}, ${x.r}`,x.s,'#cam-nang?muc=bo-may','ban giám đốc lãnh đạo',{meta:'Ban Giám đốc'})),
 ...UNITS.map(x=>mkDoc('Cẩm nang',x.n,x.s||'Đơn vị thuộc Phân hiệu','#cam-nang?muc=bo-may','cơ cấu tổ chức phòng ban khoa',{meta:'Cơ cấu tổ chức'})),
 ...VALUES.map(([a,b])=>mkDoc('Cẩm nang',a,b,'#cam-nang?muc=tong-quan','',{meta:'Tổng quan'})),
 ...MILES.map(([d,t,u])=>mkDoc('Cẩm nang',t,d,'#cam-nang?muc=moc','mốc phát triển lịch sử',{meta:'Mốc phát triển · '+d})),
 ...FAQS.map(f=>mkDoc('Cẩm nang',f.q,f.a,'#cam-nang?muc=hoi-dap','',{meta:'Hỏi đáp'})),
 ...LINKS.map(([t,u,s])=>mkDoc('Cẩm nang',t,s,u,'liên kết website',{ext:/^https?:/.test(u),meta:'Liên kết nhanh'})),
 mkDoc('Cẩm nang','Liên hệ và bản đồ Phân hiệu',`${BR.addr} · ${BR.tel.join(', ')} · ${BR.mail}`,'#cam-nang?muc=lien-he','địa chỉ điện thoại email chỉ đường google maps',{meta:'Liên hệ'}),
 ...EVENTS.map(e=>mkDoc('Sự kiện',e.t,[vn(e.d),e.time,e.w].filter(Boolean).join(' · '),e.post?'#bai-'+e.post:'#lich',e.org,{ts:+e.d,meta:(left(e.d)<0?'Đã diễn ra · ':'Sắp diễn ra · ')+vn(e.d)})),
 ...OPP.map(o=>mkDoc('Cơ hội',o.t,o.s,'#co-hoi',o.k+' '+o.org,{ts:+o.d,meta:o.k+' · '+(left(o.d)<0?'Đã đóng':'Hạn '+(o.dlt||vn(o.d)))})),
 ...CLUBS.map(c=>mkDoc('Câu lạc bộ',c.n,c.s,'#cau-lac-bo',c.type,{meta:c.type+' · ra mắt 09/11/2026'})),
 ...[['Cẩm nang sinh viên','#cam-nang'],['Bảng tin tự động, thông báo từ Phân hiệu','#thong-bao'],['Cơ hội đang mở','#co-hoi'],['Trò chơi Hứng quà Giáng sinh','#tro-choi'],['Lịch hoạt động','#lich'],['Danh bạ câu lạc bộ','#cau-lac-bo'],['Giới thiệu dự án','#gioi-thieu'],['Trang cá nhân','#ca-nhan'],['Chính sách quyền riêng tư','#chinh-sach'],...Object.entries(CATS).map(([k,c])=>[c.name,'#'+k])].map(([t,h])=>mkDoc('Trang',t,'Đi tới trang',h,'',{meta:'Trang'}))];return DOCS};
const qToks=q=>[...new Set(tokz(q).filter(w=>!QSTOP.has(w)))];
/* điểm một từ trong một tập từ: 2 = khớp đúng, 1 = gõ dở hoặc sai 1 ký tự */
const wHit=(S,w,last)=>{if(S.has(w))return 2;for(const x of S){if((last||w.length>=3)&&w.length>=2&&x.startsWith(w))return 1;if(w.length>=4&&near(x,w))return 1}return 0};
const scoreDoc=(d,ts,nq)=>{let sc=0,miss=0,ex=1,tt=1;ts.forEach((w,i)=>{const last=i===ts.length-1,a=wHit(d.T,w,last),b=d.G?wHit(d.G,w,last):0,c=wHit(d.B,w,last);if(!a&&!b&&!c){miss++;return}if(Math.max(a,b,c)<2)ex=0;if(!a)tt=0;sc+=a*3+b*2+c*.6});
 const ph=nq.length>3&&d.nt.includes(' '+nq+' ');if(ph)sc+=8;if(d.g==='Trang')sc+=.5;return{sc,miss,ex,ph,tt}};
const runSearch=(q,o={})=>{const ts=qToks(q);if(!ts.length)return{ts,hits:[],loose:false};const nq=tokz(q).join(' ');const D=DOCS||buildDocs();
 let xs=D.map(d=>({d,...scoreDoc(d,ts,nq)}));let hits=xs.filter(x=>x.miss===0&&x.sc>0),loose=false;
 /* có tài liệu khớp đúng mọi từ thì bỏ các tài liệu chỉ khớp phần đầu từ (tránh “phi” khớp “Philosophy”) */
 if(hits.some(x=>x.ex))hits=hits.filter(x=>x.ex);
 /* nhiều từ: có tài liệu chứa nguyên cụm thì chỉ giữ tài liệu chứa cụm hoặc có đủ các từ trong tiêu đề */
 if(ts.length>1&&hits.some(x=>x.ph))hits=hits.filter(x=>x.ph||x.tt);
 if(!hits.length&&ts.length>1){hits=xs.filter(x=>x.miss<=Math.floor(ts.length/2)&&x.sc>=3);loose=hits.length>0}
 hits.sort(o.sort==='new'?(a,b)=>(b.d.ts||0)-(a.d.ts||0)||b.sc-a.sc:(a,b)=>b.sc-a.sc||(b.d.ts||0)-(a.d.ts||0));return{ts,hits,loose}};
/* Gợi ý sửa chính tả: thay từ không có trong kho bằng từ gần nhất */
const suggestQ=q=>{const D=DOCS||buildDocs(),V=new Set();D.forEach(d=>{d.T.forEach(w=>V.add(w));if(d.G)d.G.forEach(w=>V.add(w))});const ws=tokz(q);let ch=false;
 const out=ws.map(w=>{if(V.has(w)||w.length<3)return w;let best=null;for(const v of V)if(near(v,w)){best=v;break}if(!best)for(const v of V)if(v.length>w.length&&v.startsWith(w)){best=v;break}if(best){ch=true;return best}return w});return ch?out.join(' '):''};
/* Đánh dấu từ khóa: so khớp trên bản bỏ dấu, giữ nguyên chữ có dấu khi hiển thị */
const hl=(raw,ts)=>{raw=String(raw);const n=norm(raw);if(n.length!==raw.length||!ts.length)return esc(raw);const R=[];
 ts.forEach(w=>{if(w.length<2)return;const re=new RegExp('(^|[^a-z0-9])('+w.replace(/[^a-z0-9]/g,'')+')','g');let m;while((m=re.exec(n))){const s=m.index+m[1].length;let e=s+m[2].length;while(e<n.length&&/[a-z0-9]/.test(n[e])&&e-s<w.length+3)e++;R.push([s,e])}});
 if(!R.length)return esc(raw);R.sort((a,b)=>a[0]-b[0]);const M=[];R.forEach(r=>{const l=M[M.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else M.push([...r])});
 let out='',i=0;M.forEach(([s,e])=>{out+=esc(raw.slice(i,s))+'<mark>'+esc(raw.slice(s,e))+'</mark>';i=e});return out+esc(raw.slice(i))};
const snip=(d,ts)=>{const src=(d.sub||'')+(d.body?' · '+d.body:'');const n=norm(src);let at=-1;ts.forEach(w=>{const i=n.indexOf(w);if(i>=0&&(at<0||i<at))at=i});
 if(at<0||at<120)return hl(src.slice(0,200)+(src.length>200?'…':''),ts);const s=src.lastIndexOf(' ',at-60);return '…'+hl(src.slice(s+1,s+1+200)+(src.length>s+201?'…':''),ts)};
const RECENT='svtt-recent-q';const getRecentQ=()=>store.get(RECENT,[]);
const addRecentQ=q=>{q=String(q||'').trim();if(q.length<2)return;store.set(RECENT,[q,...getRecentQ().filter(x=>norm(x)!==norm(q))].slice(0,6))};
const RECENTP='svtt-recent-posts';const pushRecentP=id=>store.set(RECENTP,[id,...store.get(RECENTP,[]).filter(x=>x!==id)].slice(0,8));
const recentPosts=()=>store.get(RECENTP,[]).map(id=>P.find(p=>p.id===id)).filter(Boolean);
const POPULAR=['Lịch thi','Học phí','Ký túc xá','Tình nguyện','Báo cáo thực tế','NCKH','Ngân hàng','Tân sinh viên'];

/* ---- Trang kết quả tìm kiếm ---- */
let SF={k:'all',cat:'all',sort:'rel'};
const srItem=(d,ts)=>`<a class="sitem" href="${esc(d.h)}"${d.ext?' target="_blank" rel="noopener noreferrer"':''}><span class="sk">${esc(d.g)}</span><b>${hl(d.t,ts)}${d.ext?' <i aria-hidden="true">↗</i>':''}</b><p>${snip(d,ts)}</p><small>${esc(d.meta||'')}</small></a>`;
const searchPage=q=>{q=q||'';
 app.innerHTML=`${pageHead([['Tìm kiếm']],'Tìm kiếm','Tìm trong bài viết, thông báo của Phân hiệu, cẩm nang, sự kiện, cơ hội và câu lạc bộ. Gõ không dấu hoặc viết tắt đều được.')}
 <section class="band"><div class="wrap">
  <form class="bigsearch" id="sform" role="search">${SVG.search}<label for="sq" class="sr-only">Từ khóa</label><input id="sq" type="search" value="${esc(q)}" placeholder="Ví dụ: lịch thi, học phí, clb ai, kiem toan…" autocomplete="off"><button class="btn fill sm" type="submit">Tìm</button></form>
  <div id="sbody" aria-live="polite"></div>
 </div></section>`;
 const inp=document.getElementById('sq'),body=document.getElementById('sbody');let tmr;
 const draw=()=>{const v=inp.value.trim();
  if(!v){const rq=getRecentQ();body.innerHTML=`${rq.length?`<h2 class="h3">Tìm gần đây</h2><div class="tags">${rq.map(t=>`<button type="button" data-sq="${esc(t)}">${esc(t)}</button>`).join('')}<button type="button" class="link" data-sqclear>Xóa lịch sử</button></div>`:''}<h2 class="h3">Mọi người hay tìm</h2><div class="tags">${POPULAR.map(t=>`<button type="button" data-sq="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;return}
  const {ts,hits,loose}=runSearch(v,{sort:SF.sort});const cnt={};hits.forEach(h=>cnt[h.d.g]=(cnt[h.d.g]||0)+1);
  if(SF.k!=='all'&&!cnt[SF.k])SF.k='all';
  let xs=hits.filter(h=>SF.k==='all'||h.d.g===SF.k);if(SF.k==='Bài viết'&&SF.cat!=='all')xs=xs.filter(h=>h.d.cat===SF.cat);
  const sug=!hits.length||loose?suggestQ(v):'';
  body.innerHTML=hits.length?`<div class="stools"><div class="chips" role="group" aria-label="Lọc theo loại">${[['all','Tất cả',hits.length],...KINDS.filter(k=>cnt[k]).map(k=>[k,k,cnt[k]])].map(([k,n,c])=>`<button type="button" data-sk="${esc(k)}" aria-pressed="${SF.k===k}">${esc(n)} <span class="cn">${c}</span></button>`).join('')}</div>
   <div class="tools-r">${SF.k==='Bài viết'?`<label class="sort">Chuyên mục <select id="scat"><option value="all">Tất cả</option>${Object.entries(CATS).map(([k,c])=>`<option value="${k}"${SF.cat===k?' selected':''}>${esc(c.short)}</option>`).join('')}</select></label>`:''}<label class="sort">Sắp xếp <select id="ssort"><option value="rel"${SF.sort==='rel'?' selected':''}>Phù hợp nhất</option><option value="new"${SF.sort==='new'?' selected':''}>Mới nhất</option></select></label></div></div>
   ${loose?`<p class="note" style="margin-top:0">Không có kết quả chứa đủ mọi từ khóa, dưới đây là kết quả gần đúng.${sug?` Có phải bạn muốn tìm <button type="button" class="link" data-sq="${esc(sug)}">“${esc(sug)}”</button>?`:''}</p>`:''}
   <p class="count">${xs.length} kết quả cho “${esc(v)}”</p><div class="slist">${xs.slice(0,60).map(h=>srItem(h.d,ts)).join('')}</div>`
  :`<div class="empty"><p style="margin:0 0 8px"><b>Không tìm thấy kết quả cho “${esc(v)}”.</b></p>${sug?`<p>Có phải bạn muốn tìm <button type="button" class="link" data-sq="${esc(sug)}">“${esc(sug)}”</button>?</p>`:''}<p>Thử từ khóa ngắn hơn, hoặc hỏi trợ lý.</p><div class="acts" style="justify-content:center"><button class="btn sm" type="button" data-bot="${esc(v)}">Hỏi trợ lý: “${esc(v.slice(0,40))}”</button></div></div>`;
  const sc=document.getElementById('scat');if(sc)sc.addEventListener('change',()=>{SF.cat=sc.value;draw()});
  const so=document.getElementById('ssort');if(so)so.addEventListener('change',()=>{SF.sort=so.value;draw()})};
 const sync=()=>{const v=inp.value.trim();history.replaceState(null,'','#tim-kiem'+(v?'?q='+encodeURIComponent(v):''));setTitle(v?'Tìm: '+v:'Tìm kiếm')};
 inp.addEventListener('input',()=>{clearTimeout(tmr);tmr=setTimeout(()=>{SF.k='all';draw();sync()},140)});
 document.getElementById('sform').addEventListener('submit',e=>{e.preventDefault();addRecentQ(inp.value);draw();sync();const f=body.querySelector('.sitem');if(f&&innerWidth<700)inp.blur()});
 body.addEventListener('click',e=>{const k=e.target.closest('[data-sk]');if(k){SF.k=k.dataset.sk;SF.cat='all';draw();return}
  const s=e.target.closest('[data-sq]');if(s){inp.value=s.dataset.sq;addRecentQ(s.dataset.sq);SF.k='all';draw();sync();return}
  if(e.target.closest('[data-sqclear]')){store.set(RECENT,[]);draw();return}
  if(e.target.closest('.sitem'))addRecentQ(inp.value)});
 draw();setTitle(q?'Tìm: '+q:'Tìm kiếm');if(!q)setTimeout(()=>inp.focus({preventScroll:true}),50)};

/* ===== Thông báo từ Phân hiệu ===== */
let NF='all';const NSTEP=10;let NL=NSTEP;
/* Bảng tin tự động: gộp tin, thông báo của Phân hiệu với bài tóm tắt trên trang; lọc theo chủ đề người đọc chọn.
   Chủ đề và tùy chọn báo tin chỉ lưu trên máy (localStorage svtt-topics, svtt-push). */
const TPK='svtt-topics',PUSHK='svtt-push';
const TPRE={'Lịch thi':['lịch thi','thi kết thúc','hình thức thi'],'Học bổng':['học bổng'],'Học phí':['học phí'],'Thực tập, việc làm':['thực tập','việc làm','tuyển dụng','kiến tập','hướng nghiệp','tốt nghiệp'],'NCKH, hội thảo':['nghiên cứu khoa học','nckh','hội thảo'],'Doanh nghiệp':['doanh nghiệp','hợp tác'],'Chứng chỉ quốc tế':['chứng chỉ','cfa','acca','icaew'],'Đoàn - Hội, CLB':['đoàn thanh niên','hội sinh viên','câu lạc bộ','liên chi đoàn','tình nguyện'],'Nghỉ lễ, Tết':['nghỉ lễ','nghỉ tết']};
const topicsOf=()=>{const t=store.get(TPK,[]);return Array.isArray(t)?t.filter(x=>typeof x==='string').slice(0,12):[]};
const padT=x=>' '+tokz(x).join(' ')+' ';
const topicHit=(n,ts)=>{const T=padT(n.t+' '+n.k+' '+(n.s||''));return ts.filter(t=>(TPRE[t]||[t]).some(k=>{const p=padT(k);return p.trim()&&T.includes(p)}))};
const newsItems=()=>{const by=new Map();P.forEach(p=>{const m=/x_(\d+)\.html/.exec(p.src||'');if(m)by.set('x'+m[1],p)});const used=new Set();
 const xs=NOTICES.map(n=>{const p=by.get(n.id);if(p)used.add(p.id);return{...n,post:p||null}});
 P.forEach(p=>{if(!used.has(p.id))xs.push({id:'p-'+p.id,k:'Bài tóm tắt',t:p.t,d:p.d,s:p.s,u:'#bai-'+p.id,int:1})});
 return xs.sort((a,b)=>pd(b.d)-pd(a.d)||(+b.id.slice(1)||0)-(+a.id.slice(1)||0))};
const dayGroup=n=>{const k=-left(pd(n.d));return k<=0?'Hôm nay':k===1?'Hôm qua':k<7?'7 ngày qua':`Tháng ${+n.d.slice(3,5)}/${n.d.slice(6)}`};
const hhmm=t=>{const d=new Date(t);return p2(d.getHours())+':'+p2(d.getMinutes())};
const canPush=()=>'Notification' in window&&'serviceWorker' in navigator&&(/\.github\.io$/.test(location.hostname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname));
const pushOn=()=>canPush()&&Notification.permission==='granted'&&store.get(PUSHK,false)===true;
const pushNews=async xs=>{if(!pushOn()||!xs.length)return;const ts=topicsOf(),ys=ts.length?xs.filter(n=>topicHit(n,ts).length):xs;if(!ys.length)return;
 try{const r=await navigator.serviceWorker.ready;await r.showNotification(ys.length===1?'Phân hiệu vừa đăng tin mới':`Có ${ys.length} tin mới từ Phân hiệu`,{body:ys.slice(0,3).map(n=>n.t).join('\n'),icon:'assets/icon-192.png',tag:'svtt-news',data:{url:ys.length===1?ys[0].u:'#thong-bao'}})}catch(e){}};
const digest=()=>{const a=newsItems().filter(n=>-left(pd(n.d))<7),f=new Date(today);f.setDate(f.getDate()-6);if(!a.length)return '';
 return `TIN PHÂN HIỆU HỌC VIỆN TÀI CHÍNH TẠI TP.HCM (${vn(f)} – ${vn(today)})\n\n`+a.map((n,i)=>`${i+1}. ${n.t} (${n.d.slice(0,5)})\n${n.int?location.href.split('#')[0]+n.u:n.u}`).join('\n\n')+`\n\nTổng hợp: ${location.href.split('#')[0]}#thong-bao`};
const copyText=async t=>{try{await navigator.clipboard.writeText(t);return true}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}a.remove();return ok}};
const noticePage=()=>{
 app.innerHTML=`${pageHead([['Bảng tin']],'Bảng tin tự động','Tin tức và thông báo mới của Phân hiệu, tự cập nhật từ website chính thức. Chọn chủ đề bạn quan tâm để không bỏ lỡ lịch thi, học bổng hay cơ hội thực tập.')}
 <section class="band"><div class="wrap narrow">
  <div class="nstat"><span class="ldot" aria-hidden="true"></span><p id="nstat" role="status"></p><button type="button" class="btn sm" id="nnow">Kiểm tra ngay</button></div>
  <details class="panel ntop" id="ntop"><summary><h2 class="h3">Chủ đề của tôi</h2><span id="ntsum" class="muted sm"></span></summary><p class="muted sm">Tin khớp chủ đề được đánh dấu và gom vào mục “Của tôi”. Lựa chọn chỉ lưu trên máy này.</p>
   <div class="chips" id="ntps"></div>
   <form class="ntf" id="ntf"><label class="sr-only" for="ntq">Thêm từ khóa theo dõi</label><input id="ntq" maxlength="30" placeholder="Thêm từ khóa, ví dụ: ký túc xá" autocomplete="off"><button class="btn sm" type="submit">Theo dõi</button></form>
  </details>
  <div class="nacts"><button type="button" class="btn sm" id="npush" hidden></button><button type="button" class="btn sm" id="ndig">Sao chép bản tin 7 ngày</button></div>
  <p class="muted sm" id="npushn" hidden>Trình duyệt báo tin khi trang đang mở, kể cả ở tab khác. Đóng hẳn trang thì không nhận được.</p>
  <div class="tools"><div class="chips" id="nchips"></div><div class="search"><label for="nq" class="sr-only">Lọc bảng tin</label><input id="nq" type="search" placeholder="Lọc bảng tin…" autocomplete="off"></div></div>
  <div class="nbar" id="nbar"></div>
  <div id="nlist"></div>
  <div class="morew" id="nmore"></div>
  <p class="note">Hệ thống tự kiểm tra website Phân hiệu khoảng mỗi giờ và chỉ lấy tiêu đề, ngày đăng, mô tả ngắn, đường dẫn bài gốc. Tin chỉ đăng trên Facebook do ban biên tập thêm tay. Thông báo đầy đủ luôn ở <a class="more" href="${PH}tin-tuc.html" target="_blank" rel="noopener noreferrer">website Phân hiệu ↗</a> và <a class="more" href="https://www.facebook.com/AOF.HCMC" target="_blank" rel="noopener noreferrer">fanpage Phân hiệu ↗</a>.</p>
 </div></section>`;
 const $=id=>document.getElementById(id),all=newsItems();
 const stat=()=>{$('nstat').innerHTML=LIVE.ok&&navigator.onLine!==false?`<b>Đang tự cập nhật.</b> Tin gần nhất ngày ${esc(NOTICES[0].d)}, trang vừa tải tin lúc ${hhmm(LIVE.ok)}.`:LIVE.lastF&&(LIVE.err||navigator.onLine===false)?`<b>Chưa tải được tin mới.</b> Đang hiện tin đã lưu, gần nhất ngày ${esc(NOTICES[0].d)}.`:'Đang tải tin mới…'};
 const tps=()=>{const ts=topicsOf();$('ntsum').textContent=ts.length?ts.join(', '):'Chưa chọn. Bấm để theo dõi lịch thi, học bổng…';const xs=[...Object.keys(TPRE),...ts.filter(t=>!TPRE[t])];$('ntps').innerHTML=xs.map(t=>`<button type="button" data-tp="${esc(t)}" aria-pressed="${ts.includes(t)}">${esc(t)}${TPRE[t]?'':' ×'}</button>`).join('')};
 const push=()=>{const b=$('npush');if(!canPush())return;b.hidden=false;const on=pushOn();b.textContent=on?'Tắt báo tin mới':'Bật báo tin mới';b.setAttribute('aria-pressed',String(on));$('npushn').hidden=!on};
 const draw=()=>{const v=$('nq').value.trim(),q=qToks(v),ts=topicsOf(),mine=new Map(all.map(n=>[n.id,topicHit(n,ts)]));if(NF==='mine'&&!ts.length)NF='all';
  const nm=all.filter(n=>mine.get(n.id).length).length,kinds=[...new Set(all.map(n=>n.k))];
  $('nchips').innerHTML=[['all','Tất cả'],...(ts.length?[['mine','Của tôi']]:[]),...kinds.map(k=>[k,k])].map(([k,n])=>`<button type="button" data-nk="${esc(k)}" aria-pressed="${NF===k}">${esc(n)}${k==='mine'?` <span class="cn">${nm}</span>`:''}</button>`).join('');
  const xs=all.filter(n=>(NF==='all'||(NF==='mine'?mine.get(n.id).length:n.k===NF))&&(!q.length||q.every(w=>wHit(tset(n.t+' '+n.k+' '+(n.s||'')),w,true))));
  const by={};xs.slice(0,NL).forEach(n=>{const g=dayGroup(n);(by[g]=by[g]||[]).push(n)});
  $('nlist').innerHTML=xs.length?Object.entries(by).map(([m,ns])=>`<h2 class="h3 mh">${m}</h2><ul class="nlist">${ns.map(n=>{const un=!n.int&&isUnread(n),h=mine.get(n.id);return `<li${un?' class="un"':''}><a href="${esc(n.u)}"${n.int?'':` target="_blank" rel="noopener noreferrer" data-nid="${esc(n.id)}"`}><span class="nd"><b>${n.d.slice(0,2)}</b><small>Th${+n.d.slice(3,5)}</small></span><span class="nb"><span class="ntg"><span class="tag">${esc(n.k)}</span>${h.map(t=>`<span class="tag mine">${esc(t)}</span>`).join('')}${un?'<span class="newb">Chưa đọc</span>':''}</span><b>${hl(n.t,q)}</b>${n.s?`<span class="nsum">${esc(n.s)}</span>`:''}<small>${n.int?'Tóm tắt trên trang':'Website Phân hiệu'} · ${esc(n.d)}${n.int?'':' ↗'}</small></span></a>${n.post?`<a class="nsm" href="#bai-${esc(n.post.id)}">Đọc bản tóm tắt →</a>`:''}</li>`}).join('')}</ul>`).join(''):`<div class="empty">${NF==='mine'?'Chưa có tin nào khớp chủ đề của bạn. Khi Phân hiệu đăng, tin sẽ hiện ở đây.':'Không có tin phù hợp.'}</div>`;
  const rest=xs.length-NL;$('nmore').innerHTML=rest>0?`<button type="button" class="btn" data-nmore>Xem thêm ${Math.min(NSTEP,rest)} tin</button><span class="muted sm">Đang hiện ${NL}/${xs.length} tin</span>`:''};
 const nbar=()=>{const k=NOTICES.filter(isUnread).length;$('nbar').innerHTML=k?`<span>${k} tin trong 14 ngày qua bạn chưa mở.</span><button type="button" class="link" data-nreadall>Đánh dấu tất cả đã đọc</button>`:''};
 stat();tps();push();draw();nbar();
 $('nnow').addEventListener('click',async()=>{const b=$('nnow');b.disabled=true;b.textContent='Đang kiểm tra…';const n=await loadFeed(true);await checkPosts();const c=$('nnow');if(!c)return;c.disabled=false;c.textContent='Kiểm tra ngay';toast(n<0?'Chưa tải được tin mới. Bạn kiểm tra mạng rồi thử lại nhé.':n?`Có ${n} tin mới.`:'Bạn đang xem tin mới nhất.')});
 const setT=ts=>{store.set(TPK,ts.slice(0,12));tps();draw()};
 $('ntps').addEventListener('click',e=>{const b=e.target.closest('[data-tp]');if(!b)return;const t=b.dataset.tp,ts=topicsOf();setT(ts.includes(t)?ts.filter(x=>x!==t):[...ts,t]);const c=[...$('ntps').children].find(x=>x.dataset.tp===t);if(c)c.focus()});
 $('ntf').addEventListener('submit',e=>{e.preventDefault();const i=$('ntq'),t=i.value.trim().replace(/\s+/g,' '),ts=topicsOf();if(tokz(t).join('').length<2){toast('Nhập từ khóa có ít nhất 2 ký tự.');return}if(ts.length>=12){toast('Theo dõi tối đa 12 chủ đề.');return}i.value='';if(!ts.some(x=>norm(x)===norm(t)))setT([...ts,Object.keys(TPRE).find(x=>norm(x)===norm(t))||t]);toast('Đã theo dõi “'+t+'”.')});
 $('npush').addEventListener('click',async()=>{if(pushOn())store.set(PUSHK,false);else{let p=Notification.permission;if(p==='default')try{p=await Notification.requestPermission()}catch(e){}if(p!=='granted'){toast('Trình duyệt đang chặn thông báo. Bạn mở lại trong cài đặt của trang.');return}store.set(PUSHK,true);toast('Đã bật báo tin mới.')}push()});
 $('ndig').addEventListener('click',async()=>{const t=digest();if(!t){toast('7 ngày qua chưa có tin mới.');return}toast(await copyText(t)?'Đã sao chép. Bạn dán vào nhóm lớp là xong.':'Không sao chép được.')});
 $('nbar').addEventListener('click',e=>{if(!e.target.closest('[data-nreadall]'))return;markRead(NOTICES.filter(isUnread).map(n=>n.id));nbar();draw();$('nq').focus()});
 $('nchips').addEventListener('click',e=>{const b=e.target.closest('[data-nk]');if(!b)return;NF=b.dataset.nk;NL=NSTEP;draw();const c=[...$('nchips').children].find(x=>x.dataset.nk===NF);if(c)c.focus()});
 $('nmore').addEventListener('click',e=>{if(!e.target.closest('[data-nmore]'))return;const k=NL;NL+=NSTEP;draw();const a=$('nlist').querySelectorAll('.nlist li')[k];if(a)a.querySelector('a').focus({preventScroll:true})});
 $('nq').addEventListener('input',()=>{NL=NSTEP;draw()});
 LIVE.stat=()=>{if($('nstat'))stat()};
 setTitle('Bảng tin tự động')};

/* ===== Mùa Giáng sinh: tự bật từ 15/12 đến hết 03/01, hết mùa trang tự về nền thường =====
   Tuyết nằm phía sau nội dung, không che chữ. Máy đặt "giảm chuyển động" thì tuyết đứng yên cho tới khi người xem bấm bật. */
const XMAS=(()=>{const m=today.getMonth(),d=today.getDate();return(m===11&&d>=15)||(m===0&&d<=3)})();
const SNK='svtt-snow',calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const snowOn=()=>{const v=store.get(SNK,null);return typeof v==='boolean'?v:!calm()};
if(XMAS){const H=document.documentElement;H.classList.add('xmas');
 const tr=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-92l20 32H9l20 30H13l24 30h-74l24-30h-16l20-30h-11z"/><path class="tk0" d="M-5 0h10v12h-10z"/></g>`;
 const sc=document.createElement('div');sc.className='xscene';sc.setAttribute('aria-hidden','true');
 sc.innerHTML=`<svg viewBox="0 0 1600 170" preserveAspectRatio="xMidYMax slice"><g class="tr">${tr(70,140,1.2)}${tr(170,150,.8)}${tr(255,146,1)}${tr(1350,148,.9)}${tr(1450,142,1.25)}${tr(1540,150,.85)}${tr(560,158,.55)}${tr(1010,158,.6)}</g><path class="hl" d="M0 142q200-34 420 2t430 4 400-10 350-2v34H0z"/></svg>`;
 const cv=document.createElement('canvas');cv.className='xsnow';cv.setAttribute('aria-hidden','true');document.body.prepend(cv,sc);
 const lt=document.createElement('div');lt.className='xlights';lt.setAttribute('aria-hidden','true');document.querySelector('header').appendChild(lt);
 const c=cv.getContext('2d');let W=0,HH=0,fl=[],last=0,raf=0;
 const paint=()=>{c.clearRect(0,0,W,HH);c.strokeStyle=c.fillStyle='#c4d7e6';fl.forEach(f=>{c.globalAlpha=f.o;if(f.r<3.4){c.beginPath();c.arc(f.x,f.y,f.r,0,7);c.fill();return}
  c.lineWidth=1.3;c.beginPath();for(let i=0;i<6;i++){const a=f.a+i*Math.PI/3,x=Math.cos(a),y=Math.sin(a),b=f.r*.62,t=f.r*.34;c.moveTo(f.x,f.y);c.lineTo(f.x+x*f.r,f.y+y*f.r);c.moveTo(f.x+x*b+Math.cos(a+1)*t,f.y+y*b+Math.sin(a+1)*t);c.lineTo(f.x+x*b,f.y+y*b);c.lineTo(f.x+x*b+Math.cos(a-1)*t,f.y+y*b+Math.sin(a-1)*t)}c.stroke()});c.globalAlpha=1};
 const fit=()=>{const w=innerWidth,h=innerHeight;if(w===W&&Math.abs(h-HH)<120)return;W=cv.width=w;HH=cv.height=h;fl=Array.from({length:Math.min(80,Math.round(w/18)+14)},()=>{const big=Math.random()<.38;return{x:Math.random()*w,y:Math.random()*h,r:big?6+Math.random()*6:1.4+Math.random()*1.8,v:big?22+Math.random()*16:30+Math.random()*26,a:Math.random()*6,s:Math.random()*6,o:.55+Math.random()*.45}});paint()};
 const tick=t=>{raf=requestAnimationFrame(tick);if(t-last<33)return;const dt=Math.min(.1,(t-last)/1000);last=t;fl.forEach(f=>{f.y+=f.v*dt;f.s+=dt;f.x+=Math.sin(f.s)*9*dt;f.a+=dt*.3;if(f.y>HH+12){f.y=-12;f.x=Math.random()*W}});paint()};
 const b=document.createElement('button');b.type='button';b.className='xbtn';b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8M9.5 4l2.5 2.4L14.5 4M9.5 20l2.5-2.4 2.5 2.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const run=()=>{cancelAnimationFrame(raf);const on=snowOn();if(on&&!document.hidden){last=performance.now();raf=requestAnimationFrame(tick)}H.classList.toggle('snowing',on);const t=on?'Dừng tuyết rơi':'Bật tuyết rơi';b.title=t;b.setAttribute('aria-label',t);b.setAttribute('aria-pressed',String(on))};
 b.addEventListener('click',()=>{store.set(SNK,!snowOn());run()});const mq=matchMedia('(max-width:600px)'),place=()=>{const u=document.querySelector('.util .in');if(mq.matches)u.prepend(b);else document.body.appendChild(b)};place();if(mq.addEventListener)mq.addEventListener('change',place);
 addEventListener('resize',fit);document.addEventListener('visibilitychange',run);fit();run()}
const GIFT='<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><rect x="9" y="28" width="46" height="29" rx="4" fill="#0f7a3d"/><rect x="6" y="19" width="52" height="12" rx="3.5" fill="#0b5e2f"/><rect x="27" y="19" width="10" height="38" fill="#fff"/><path d="M32 19c-4-11-17-12-16-4 .5 4 9 4 16 4zm0 0c4-11 17-12 16-4-.5 4-9 4-16 4z" fill="none" stroke="#c8323c" stroke-width="4" stroke-linejoin="round"/></svg>';

/* ===== Trò chơi sinh viên (#tro-choi): phần vẽ ở assets/game.js, chỉ tải khi mở trang này ===== */
const QUIZ=[
 ['Phân hiệu được quyết định thành lập ngày nào?','14/11/2025',['20/09/2026','05/03/2026'],'#cam-nang?muc=moc'],
 ['Khóa chính quy đầu tiên của Phân hiệu có bao nhiêu sinh viên?','121',['380','607'],'#bai-tong-ket-cong-tac-phan-hieu-2026'],
 ['Lúc nào KHÔNG nằm trong nguyên tắc “3 phút an toàn” phòng cháy?','Trước khi ăn sáng',['Trước khi đi ngủ','Trước khi ra khỏi nhà'],'#bai-tap-huan-pccc-cnch-2026'],
 ['Phân hiệu hiện có bao nhiêu câu lạc bộ sinh viên?','5',['3','11'],'#cau-lac-bo'],
 ['Ai là Giám đốc Phân hiệu?','PGS.TS Vũ Văn Ninh',['TS Phạm Minh Việt','PGS.TS Nguyễn Đào Tùng'],'#cam-nang?muc=bo-may'],
 ['Phân hiệu nằm ở phường nào của TP.HCM?','Tăng Nhơn Phú',['Phú Định','Sài Gòn'],'#cam-nang?muc=lien-he'],
 ['Triết lý giáo dục của Phân hiệu là gì?','Công dân toàn cầu trong thế giới thay đổi',['Ổn định – chuẩn hóa – đột phá','Chất lượng – Uy tín – Hiệu quả'],'#cam-nang?muc=tong-quan'],
 ['Chuỗi sự kiện ngày 11/12/2026 gắn với chứng chỉ quốc tế nào?','CFA',['ACCA','ICAEW'],'#bai-hop-tac-vien-cfa-2026']
];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const loadGame=()=>window.SVGame?Promise.resolve(window.SVGame):new Promise((ok,no)=>{const x=document.createElement('script');x.src='assets/game.js?v=25';x.onload=()=>window.SVGame?ok(window.SVGame):no(new Error('game'));x.onerror=()=>{x.remove();no(new Error('game'))};document.head.appendChild(x)});
const gBest=()=>Math.max(0,+store.get(uk('game'),0)||0);
const gamePage=()=>{
 app.innerHTML=`${pageHead([['Trò chơi']],'Hứng quà Giáng sinh','Giúp robot sinh viên hứng quà và điểm A+ trong 45 giây. Nhớ né deadline! Hết lượt có một câu hỏi thưởng 100 điểm.')}
 <section class="band"><div class="wrap ggrid"><div id="gbox"><div class="empty">Đang tải trò chơi…</div></div>
  <aside class="side"><div class="panel"><h2 class="h3">Cách chơi</h2><ul class="gleg" id="gleg"></ul><p class="muted sm">Kéo ngón tay hoặc chuột, hay dùng phím ← →. Hứng liền 6 món được nhân đôi, 12 món nhân ba. Bỏ lỡ quà hoặc sách thì chuỗi về 0.</p></div>
  <div class="panel"><h2 class="h3">Bảng xếp hạng</h2><div id="gtop"><p class="muted sm">Đang tải…</p></div><p class="sm" id="gmine"></p></div></aside></div></section>`;
 setTitle('Hứng quà Giáng sinh');
 const $=id=>document.getElementById(id),root=$('gbox');
 if(me){const g=+store.get('svtt-game-guest',0)||0;if(g>gBest())store.set(uk('game'),g);try{localStorage.removeItem('svtt-game-guest')}catch(e){}}
 const mine=()=>{const el=$('gmine');if(!el)return;const b=gBest();el.innerHTML=(b?`Điểm cao nhất của bạn: <b>${b}</b>. `:'')+(me?'':'<button type="button" class="link" data-open="login">Đăng nhập</button> để ghi tên lên bảng.')};
 const top=async()=>{const el=$('gtop');if(!el)return;let d=null;try{const cl=await Promise.race([sbReady,new Promise(r=>setTimeout(()=>r(null),6000))]);if(cl){const r=await cl.rpc('game_top');if(!r.error)d=r.data}}catch(e){}
  if(!el.isConnected)return;el.innerHTML=!Array.isArray(d)?'<p class="muted sm">Chưa kết nối được bảng xếp hạng. Điểm vẫn được lưu trên máy bạn.</p>':d.length?`<ol class="gtop">${d.map(x=>`<li${x.mine?' class="me"':''}><b>${+x.rank}</b><span>${esc(x.name)}${x.mine?' (bạn)':''}</span><strong>${+x.best}</strong></li>`).join('')}</ol>`:'<p class="muted sm">Chưa có ai ghi điểm. Bạn mở hàng nhé!</p>'};
 const send=async()=>{const b=gBest();if(!me||!sb||!b||b<=(+store.get(uk('game-sent'),0)||0))return;const k=uk('game-sent');try{const r=await sb.rpc('game_submit',{p_score:b});if(!r.error)store.set(k,b)}catch(e){}};
 mine();send().then(top);
 const robot=mascotFull(120).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('</svg>','<path d="M36 37C38 16 58 6 80 12c8 2 12 9 11 17l-5-3c1 5 0 8-2 11z" fill="#c8323c" stroke="#8f1f28" stroke-width="2"/><rect x="31" y="33" width="58" height="10" rx="5" fill="#fff" stroke="#c9d6df" stroke-width="2"/><circle cx="91" cy="30" r="6" fill="#fff" stroke="#c9d6df" stroke-width="2"/></svg>');
 const intro=g=>{g.overlay.innerHTML=`<h2>Sẵn sàng chưa?</h2><p>45 giây, 3 tim. Hứng quà, né deadline.</p><button type="button" class="btn fill" data-gplay>Chơi ngay</button>`;g.overlay.querySelector('[data-gplay]').addEventListener('click',g.start)};
 const finish=r=>{const ov=r.overlay;ov.hidden=false;const Q=mix(QUIZ)[0],done=(sc,note)=>{const old=gBest(),rec=sc>old;if(rec)store.set(uk('game'),sc);mine();if(rec)send().then(top);
   ov.innerHTML=`<p class="gsm">${note}</p><h2>${sc} điểm</h2><p>${rec?'Kỷ lục mới của bạn! ':`Kỷ lục của bạn: ${old}. `}Chuỗi dài nhất: ${r.combo} món.</p><div class="acts"><button type="button" class="btn fill" data-gplay>Chơi lại</button><button type="button" class="btn" data-gshare>Rủ bạn chơi</button></div>${me?'':'<p class="sm"><button type="button" class="link" data-open="login">Đăng nhập</button> để ghi tên lên bảng xếp hạng.</p>'}`;
   const s=ov.querySelector('[data-gplay]');s.addEventListener('click',r.start);s.focus({preventScroll:true});
   ov.querySelector('[data-gshare]').addEventListener('click',async()=>{const u=location.href.split('#')[0]+'#tro-choi',t=`Mình được ${sc} điểm game Hứng quà Giáng sinh. Bạn vượt được không?`;if(navigator.share){try{await navigator.share({title:'Hứng quà Giáng sinh',text:t,url:u})}catch(e){}return}toast(await copyText(t+' '+u)?'Đã sao chép lời mời, bạn dán vào nhóm lớp nhé.':u)})};
  ov.innerHTML=`<p class="gsm">Hết lượt: ${r.score} điểm. Câu hỏi thưởng +100</p><h2 class="gq">${esc(Q[0])}</h2><div class="gans">${mix([Q[1],...Q[2]]).map(a=>`<button type="button" class="btn" data-gans="${esc(a)}">${esc(a)}</button>`).join('')}</div>`;
  /* tránh bấm nhầm khi tay còn đang chơi */
  const bs=[...ov.querySelectorAll('[data-gans]')];bs.forEach(b=>b.disabled=true);setTimeout(()=>{bs.forEach(b=>b.disabled=false);if(bs[0]&&bs[0].isConnected)bs[0].focus({preventScroll:true})},600);
  bs.forEach(b=>b.addEventListener('click',()=>{const ok=b.dataset.gans===Q[1],sc=ok?r.add(100):r.score;done(sc,(ok?'Đúng rồi, +100 điểm! ':`Đáp án là “${esc(Q[1])}”. `)+`<a href="${Q[3]}">Đọc thêm</a>`)}))};
 loadGame().then(G=>{if(!root.isConnected)return;const g=G.mount(root,{robot,onEnd:finish});intro(g);
  const L=[['gift','Hộp quà: +10 điểm'],['book','Sách A+: +20 điểm'],['star','Sao vàng: +50 điểm'],['tea','Trà sữa: +5 điểm, thêm 3 giây'],['dl','Deadline: mất 1 tim']],ul=$('gleg');L.forEach(([k,t])=>{const li=document.createElement('li');li.append(g.icon(k,38),t);ul.appendChild(li)})},
  ()=>{if(root.isConnected)root.innerHTML='<div class="empty">Chưa tải được trò chơi. Bạn kiểm tra mạng rồi mở lại trang nhé.</div>'});
};

/* ===== Cẩm nang sinh viên ===== */
const CNAV=[['tong-quan','Tổng quan'],['nganh','Ngành đào tạo'],['bo-may','Bộ máy'],['moc','Mốc phát triển'],['lien-ket','Liên kết nhanh'],['lien-he','Liên hệ'],['hoi-dap','Hỏi đáp']];
const src=(u,t)=>`<a class="srcl" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t||'Nguồn: website Phân hiệu')} ↗</a>`;
const guidePage=muc=>{
 app.innerHTML=`${pageHead([['Cẩm nang sinh viên']],'Cẩm nang sinh viên Phân hiệu','Những điều sinh viên Học viện Tài chính tại TP.HCM nên biết, tổng hợp từ website chính thức của Phân hiệu. Mỗi mục đều có đường dẫn tới nguồn.')}
 <nav class="subnav" aria-label="Mục trong cẩm nang"><div class="wrap">${CNAV.map(([k,t])=>`<a href="#cam-nang?muc=${k}" data-muc="${k}">${t}</a>`).join('')}</div></nav>
 <section class="band" id="m-tong-quan"><div class="wrap">
  <div class="head"><div><h2>Tổng quan</h2><p>Phân hiệu Học viện Tài chính tại Thành phố Hồ Chí Minh, cơ sở đào tạo của Học viện Tài chính ở phía Nam.</p></div></div>
  <div class="facts4">${FACTS.map(([n,l,u])=>`<a class="fact" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><b>${esc(n)}</b><span>${esc(l)}</span><small>Nguồn ↗</small></a>`).join('')}</div>
  <div class="vals">${VALUES.map(([a,b])=>`<div class="val"><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div>
  <p class="note">${src(PH+'gioi-thieu.html','Nguồn: trang Giới thiệu chung của Phân hiệu')}</p>
 </div></section>
 <section class="band" id="m-nganh"><div class="wrap">
  <div class="head"><div><h2>Ngành và chương trình đào tạo</h2><p>Năm 2026, Phân hiệu tuyển sinh 3 ngành với 5 chương trình chất lượng cao theo định hướng chứng chỉ quốc tế. Mã tuyển sinh của Phân hiệu: <b>${BR.code}</b>.</p></div></div>
  <div class="tblw" tabindex="0" role="region" aria-label="Bảng, vuốt ngang để xem hết"><table class="ptbl pg"><caption class="sr-only">Chương trình đào tạo đại học chính quy năm 2026</caption><thead><tr><th scope="col" class="wo">Ngành</th><th scope="col">Chương trình</th><th scope="col" class="wo">Định hướng</th><th scope="col">Mã xét tuyển</th><th scope="col" class="num">Chỉ tiêu 2026</th></tr></thead><tbody>${PROGS.map(x=>`<tr><td class="wo">${esc(x.ng)}</td><th scope="row">${esc(x.n)}<small class="mo">${esc(x.ng)} · ${esc(x.o)}</small></th><td class="wo"><span class="tag">${esc(x.o)}</span></td><td><code>${esc(x.ma)}</code></td><td class="num">${x.ct}</td></tr>`).join('')}</tbody><tfoot><tr><td colspan="2">Tổng chỉ tiêu</td><td class="wo" colspan="2"></td><td class="num">${PROGS.reduce((a,x)=>a+x.ct,0)}</td></tr></tfoot></table></div>
  <div class="two-eq">
   <div class="panel"><h3>Phương thức xét tuyển năm 2026</h3><ol class="olist"><li>Xét tuyển thẳng theo quy chế của Bộ Giáo dục và Đào tạo</li><li>Xét tuyển kết hợp</li><li>Xét tuyển dựa vào kết quả thi tốt nghiệp THPT năm 2026</li></ol><p class="muted sm">Sinh viên tốt nghiệp nhận bằng cử nhân của Học viện Tài chính và có cơ hội lấy thêm chứng chỉ nghề nghiệp quốc tế (FIATA, ICAEW CFAB, ACCA).</p>${src(PH+'x_44.html')}</div>
   <div class="panel"><h3>Học phí và ký túc xá (thông tin 2026)</h3><p>Học phí khoảng <b>50–55 triệu đồng/năm học/sinh viên</b>; các năm sau nếu tăng thì không quá 10% so với năm trước. Phân hiệu đáp ứng <b>100% chỗ ở ký túc xá</b> cho sinh viên có nhu cầu.</p><p class="muted sm">Điểm chuẩn, học bổng và mức thu từng năm có thể thay đổi: luôn xem thông báo mới nhất của Phân hiệu.</p>${src(PH+'x_44.html')}</div>
  </div>
  <p class="note">Mã xét tuyển theo ${src(PH+'x_67.html','thông báo tuyển sinh bổ sung 2026')}; chỉ tiêu theo ${src(PH+'x_44.html','bài tư vấn nguyện vọng 2026')}.</p>
 </div></section>
 <section class="band" id="m-bo-may"><div class="wrap">
  <div class="head"><div><h2>Bộ máy Phân hiệu</h2><p>Theo Quyết định số 1750/QĐ-HVTC, Phân hiệu có 2 phòng và 3 khoa.</p></div></div>
  <div class="leaders">${LEADERS.map(l=>`<div class="leader"><div class="av" aria-hidden="true">${esc(initials(l.n.replace(/^(PGS\.TS|TS)\s*/,'')))}</div><div><h3>${esc(l.n)}</h3><span class="tag">${esc(l.r)}</span><p>${esc(l.s)}</p></div></div>`).join('')}</div>
  <div class="units">${UNITS.map(u=>`<div class="unit"><span class="uk">${esc(u.k)}</span><h3>${esc(u.n)}</h3>${u.s?`<p>${esc(u.s)}</p>`:''}</div>`).join('')}</div>
  <p class="note">${src(PH+'Ban-Giam-doc.html','Nguồn: trang Ban Giám đốc')} · ${src(PH+'gioi-thieu.html','trang Giới thiệu chung')}</p>
 </div></section>
 <section class="band" id="m-moc"><div class="wrap">
  <div class="head"><div><h2>Mốc phát triển</h2><p>Từ quyết định thành lập đến năm học đầu tiên.</p></div></div>
  <ol class="miles">${MILES.map(([d,t,u])=>`<li><time>${d}</time><div>${/^#/.test(u)?`<a href="${u}">${esc(t)}</a>`:`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`}</div></li>`).join('')}</ol>
 </div></section>
 <section class="band" id="m-lien-ket"><div class="wrap">
  <div class="head"><div><h2>Liên kết nhanh</h2><p>Các trang chính thức sinh viên hay cần.</p></div></div>
  <div class="links">${LINKS.map(([t,u,s])=>`<a class="lk" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><b>${esc(t)} ↗</b><span>${esc(s)}</span><small>${esc(u.replace(/^https?:\/\//,'').replace(/\/$/,'').slice(0,44))}</small></a>`).join('')}</div>
 </div></section>
 <section class="band" id="m-lien-he"><div class="wrap two-eq">
  <div><h2 class="h2">Liên hệ Phân hiệu</h2><ul class="clist2"><li><b>Địa chỉ</b><span>${esc(BR.addr)}</span></li><li><b>Điện thoại</b><span>${telL()}</span></li><li><b>Email</b><span><a href="mailto:${BR.mail}">${BR.mail}</a></span></li><li><b>Website</b><span><a href="${BR.web}" target="_blank" rel="noopener noreferrer">phanhieuhcm.hvtc.edu.vn ↗</a></span></li></ul>
   <div class="acts"><a class="btn sm" href="https://www.google.com/maps/dir/?api=1&destination=${mapQ}" target="_blank" rel="noopener noreferrer">Chỉ đường ↗</a><button class="btn sm" type="button" data-bot="Số điện thoại Phân hiệu">Hỏi trợ lý</button></div>
   <p class="note">Theo chân trang website Phân hiệu.</p></div>
  <div class="mapw"><iframe title="Bản đồ Phân hiệu Học viện Tài chính tại TP.HCM" src="https://maps.google.com/maps?q=${mapQ}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
 </div></section>
 <section class="band" id="m-hoi-dap"><div class="wrap faq">
  <div class="head"><div><h2>Hỏi đáp nhanh</h2><p>Câu trả lời lấy từ thông báo chính thức, có link nguồn.</p></div></div>
  ${FAQS.map(f=>`<details><summary>${esc(f.q)}</summary><p>${esc(f.a)} ${src(f.u,'Nguồn')}</p></details>`).join('')}
  <div class="acts" style="margin-top:18px"><button class="btn sm" type="button" data-bot="">Hỏi trợ lý câu khác</button><a class="btn sm" href="#thong-bao">Xem thông báo</a></div>
 </div></section>`;
 setTitle('Cẩm nang sinh viên');
 const nav=app.querySelector('.subnav');
 const mark=k=>nav.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.muc===k));
 const goSec=(t,sm)=>{const r=t.getBoundingClientRect(),sub=nav.offsetHeight,down=r.top>sub+hdr.offsetHeight;const top=Math.max(0,scrollY+r.top-(down?sub:sub+hdr.offsetHeight)+1);scrollTo({top,behavior:sm?'smooth':'auto'})};
 if(muc){const t=document.getElementById('m-'+muc);if(t){mark(muc);setTimeout(()=>goSec(t,false),30)}}
 if('IntersectionObserver' in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)mark(e.target.id.slice(2))}),{rootMargin:'-45% 0px -50% 0px'});CNAV.forEach(([k])=>{const el=document.getElementById('m-'+k);if(el)ob.observe(el)})}
 nav.addEventListener('click',e=>{const a=e.target.closest('[data-muc]');if(!a)return;e.preventDefault();const t=document.getElementById('m-'+a.dataset.muc);if(t){goSec(t,true);history.replaceState(null,'','#cam-nang?muc='+a.dataset.muc);mark(a.dataset.muc)}})};

const notFound=()=>{app.innerHTML=`<section class="band"><div class="wrap nf"><b>404</b><h1>Không tìm thấy trang</h1><p class="muted">Đường dẫn có thể đã thay đổi hoặc bài viết đã được gỡ.</p><div class="acts" style="justify-content:center"><a class="btn fill" href="#trang-chu">Về trang chủ</a><button class="btn" type="button" data-search>Tìm kiếm</button></div></div></section>`;setTitle('Không tìm thấy trang')};

/* ===== Hiệu ứng, gắn sự kiện ===== */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(){document.querySelectorAll('.rv:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'))}
function bind(){
 const q=document.getElementById('q'),ch=document.getElementById('chips'),so=document.getElementById('sort');
 if(q)q.addEventListener('input',()=>{state.q=q.value;state.n=6;drawList()});
 if(ch)ch.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;state.cat=b.dataset.cat;state.n=6;drawList()});
 if(so)so.addEventListener('change',()=>{state.sort=so.value;drawList()});
 drawList();reveal();
}
const menu=document.getElementById('menu'),burger=document.getElementById('burger'),modal=document.getElementById('modal'),msg=document.getElementById('msg'),prog=document.getElementById('prog');
const ROUTES={'thong-bao':noticePage,'tro-choi':gamePage,'co-hoi':oppPage,'lich':calPage,'cau-lac-bo':clubPage,'gioi-thieu':aboutPage,'chinh-sach':policyPage,'ca-nhan':profilePage,'quan-tri':()=>adminPage()};
const MENUK={'tro-choi':'kham-pha','co-hoi':'kham-pha','lich':'kham-pha','cau-lac-bo':'kham-pha','gioi-thieu':'kham-pha','chinh-sach':'kham-pha','cam-nang':'kham-pha','thong-bao':'kham-pha','tim-kiem':'kham-pha','ca-nhan':'kham-pha'};
let firstRoute=true;
let popY=null;
/* ===== Chuông thông báo: đếm thông báo 14 ngày gần đây mà người đọc chưa mở (lưu trên máy) ===== */
const RDK='svtt-read-n';
const readIds=()=>{const r=store.get(RDK,[]);return Array.isArray(r)?r:[]};
const isUnread=n=>Date.now()-pd(n.d)<14*864e5&&!readIds().includes(n.id);
const bellb=document.getElementById('bellb'),bellp=document.getElementById('bellp'),bdg=document.getElementById('bdg');
const drawBell=()=>{if(!bellp)return;const un=NOTICES.filter(isUnread).length;
 bellp.innerHTML=`<div class="bph"><b>Thông báo mới</b>${un?'<button type="button" class="link" data-readall>Đánh dấu đã đọc</button>':''}</div><ul>${NOTICES.slice(0,7).map(n=>{const u=isUnread(n);return `<li${u?' class="un"':''}><a href="${esc(n.u)}" target="_blank" rel="noopener noreferrer" data-nid="${esc(n.id)}"><span class="tag">${esc(n.k)}</span><b>${esc(n.t)}</b><small>${esc(n.d)}${u?' · <span class="unl">Chưa đọc</span>':''} ↗</small></a></li>`}).join('')}</ul><a class="bpall" href="#thong-bao">Xem tất cả thông báo →</a>`};
const updBell=()=>{if(!bellb)return;const n=NOTICES.filter(isUnread).length;bdg.hidden=!n;bdg.textContent=n>9?'9+':String(n);
 bellb.setAttribute('aria-label',n?`Thông báo từ Phân hiệu, ${bdg.textContent} mục chưa đọc`:'Thông báo từ Phân hiệu');if(!bellp.hidden)drawBell()};
const markRead=ids=>{if(!ids.length)return;const r=readIds();ids.forEach(i=>{if(!r.includes(i))r.unshift(i)});store.set(RDK,r.slice(0,400));updBell()};
const bellOpen=o=>{if(!bellp||bellp.hidden===!o)return;bellp.hidden=!o;bellb.setAttribute('aria-expanded',String(o));if(o)drawBell()};
if(bellb){
 bellb.addEventListener('click',()=>{bellOpen(bellp.hidden);if(!bellp.hidden){const a=bellp.querySelector('a,button');if(a)a.focus()}});
 bellp.addEventListener('click',e=>{if(e.target.closest('[data-readall]')){markRead(NOTICES.filter(isUnread).map(n=>n.id));const a=bellp.querySelector('a');if(a)a.focus();return}
  if(e.target.closest('.bpall'))bellOpen(false)});
 document.addEventListener('pointerdown',e=>{if(!bellp.hidden&&!e.target.closest('.bellw'))bellOpen(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bellp.hidden){bellOpen(false);bellb.focus()}});
 bellp.addEventListener('focusout',e=>{if(!bellp.hidden&&e.relatedTarget&&!e.relatedTarget.closest('.bellw'))bellOpen(false)});
}
/* Mở một thông báo (ở chuông, trang chủ, trang Thông báo) thì coi là đã đọc */
document.addEventListener('click',e=>{const a=e.target.closest('a[data-nid]');if(a)markRead([a.dataset.nid])});
document.addEventListener('auxclick',e=>{const a=e.target.closest('a[data-nid]');if(a)markRead([a.dataset.nid])});

/* ===== Công cụ đọc bài: cỡ chữ và nghe đọc bài (giọng đọc tiếng Việt có sẵn trong trình duyệt, không gửi dữ liệu đi đâu) ===== */
const FSK='svtt-fs';
const setFs=n=>{n=Math.max(0,Math.min(3,n|0));document.documentElement.dataset.fs=n;store.set(FSK,n);return n};
setFs(store.get(FSK,0));
const TTS={on:false,q:[],i:0,v:null};
const ttsBtn=on=>{const b=document.getElementById('tts');if(b){b.setAttribute('aria-pressed',String(on));b.querySelector('span').textContent=on?'Dừng đọc':'Nghe bài'}};
const ttsClear=()=>document.querySelectorAll('.speaking').forEach(x=>x.classList.remove('speaking'));
const ttsStop=()=>{if(!TTS.on)return;TTS.on=false;TTS.q=[];try{speechSynthesis.cancel()}catch(e){}ttsClear();ttsBtn(false)};
const ttsVoices=()=>new Promise(res=>{let v=[];try{v=speechSynthesis.getVoices()}catch(e){}if(v.length)return res(v);
 const t=setTimeout(()=>{try{res(speechSynthesis.getVoices())}catch(e){res([])}},1500);
 try{speechSynthesis.addEventListener('voiceschanged',()=>{clearTimeout(t);res(speechSynthesis.getVoices())},{once:true})}catch(e){}});
const ttsNext=()=>{ttsClear();if(!TTS.on)return;const it=TTS.q[TTS.i++];if(!it){ttsStop();return}
 if(it.el&&it.el.isConnected){it.el.classList.add('speaking');const r=it.el.getBoundingClientRect();if(r.top<90||r.bottom>innerHeight-40)it.el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 const u=new SpeechSynthesisUtterance(it.t);u.lang='vi-VN';if(TTS.v)u.voice=TTS.v;u.rate=1;
 u.onend=()=>{if(TTS.on)ttsNext()};u.onerror=e=>{if(TTS.on&&e.error!=='interrupted'&&e.error!=='canceled')ttsStop()};
 speechSynthesis.speak(u)};
const ttsChunks=t=>{const out=[];let cur='';(t.match(/[^.!?…;:]+[.!?…;:]*\s*/g)||[t]).forEach(s=>{if((cur+s).length>220&&cur){out.push(cur.trim());cur=''}cur+=s});if(cur.trim())out.push(cur.trim());return out};
const ttsStart=async()=>{const pr=document.getElementById('prose');if(!pr)return;
 const vs=await ttsVoices(),v=vs.find(x=>/^vi([-_]|$)/i.test(x.lang))||null;
 if(!v){toast('Trình duyệt này chưa có giọng đọc tiếng Việt. Hãy thử Chrome, Edge hoặc Safari trên điện thoại.');return}
 const all=[app.querySelector('.article h1'),...pr.querySelectorAll('p,h2,h3,li,blockquote')].filter(Boolean);
 const els=all.filter(el=>{const up=el.parentElement&&el.parentElement.closest('li,blockquote');return !(up&&pr.contains(up))});
 TTS.q=[];els.forEach(el=>{const t=el.textContent.replace(/\s+/g,' ').trim();if(t)ttsChunks(t).forEach(c=>TTS.q.push({el,t:c}))});
 if(!TTS.q.length)return;TTS.v=v;TTS.i=0;TTS.on=true;ttsBtn(true);try{speechSynthesis.cancel()}catch(e){}setTimeout(ttsNext,80)};
document.addEventListener('click',e=>{
 const fz=e.target.closest("button[data-fstep]");if(fz){const n=setFs((+document.documentElement.dataset.fs||0)+(+fz.dataset.fstep));toast(['Cỡ chữ: mặc định','Cỡ chữ: lớn','Cỡ chữ: lớn hơn','Cỡ chữ: rất lớn'][n]);return}
 if(e.target.closest('#tts')){if(TTS.on)ttsStop();else ttsStart()}});
addEventListener('pagehide',()=>ttsStop());

/* ===== Cài như ứng dụng (PWA) và đọc khi mất mạng ===== */
const INST={ev:null},instb=document.getElementById('instb'),ioshint=document.getElementById('ioshint');
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if('serviceWorker' in navigator&&(/\.github\.io$/.test(location.hostname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)))
 addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST.ev=e;if(instb)instb.hidden=false});
if(instb)instb.addEventListener('click',async()=>{const ev=INST.ev;if(!ev)return;INST.ev=null;instb.hidden=true;try{ev.prompt();const r=await ev.userChoice;if(r&&r.outcome==='accepted')toast('Đã cài Sinh viên Thực tiễn lên màn hình chính.')}catch(e){}});
addEventListener('appinstalled',()=>{if(instb)instb.hidden=true});
if(ioshint&&!standalone&&/iphone|ipad|ipod/i.test(navigator.userAgent))ioshint.hidden=false;
addEventListener('offline',()=>liveNote('Bạn đang ngoại tuyến. Bài viết và cẩm nang vẫn đọc được; đăng nhập, bình luận tạm dừng.'));
addEventListener('online',()=>{liveNote('Đã có mạng trở lại.');loadFeed()});

function route(silent){
 if(!silent){ttsStop();bellOpen(false)}
 let raw='trang-chu';try{raw=decodeURIComponent(location.hash.slice(1))||'trang-chu'}catch(e){}
 const [h,qs]=raw.split('?'),sp=new URLSearchParams(qs||''),q=sp.get('q');
 closeSearch(false);
 if(/access_token=|error_description=|^error=/.test(raw)){home();setTitle('');firstRoute=false;return}
 if(h==='lien-he'&&!firstRoute){document.getElementById('lien-he').scrollIntoView({behavior:'smooth'});return}
 state.lock=false;
 const isPost=h.startsWith('bai-')&&h!=='bai-viet';
 if(CATS[h])catPage(h,q);
 else if(isPost)article(h.slice(4));
 else if(h==='tim-kiem')searchPage(q);
 else if(h==='cam-nang')guidePage(sp.get('muc'));
 else if(ROUTES[h])ROUTES[h]();
 else if(h==='trang-chu'||h==='bai-viet'||h==='lien-he'){if(h==='trang-chu'){state.cat='all';state.q='';state.n=6}home();setTitle('')}
 else notFound();
 if(!silent&&!(h==='cam-nang'&&sp.get('muc'))){if(h==='bai-viet'||h==='lien-he'){const t=document.getElementById(h);if(t)t.scrollIntoView()}else if(popY!=null){const y=popY;window.scrollTo(0,y);setTimeout(()=>window.scrollTo(0,y),80)}else window.scrollTo(0,0)}
 popY=null;
 const cur=CATS[h]?h:isPost?(P.find(p=>'bai-'+p.id===h)||{}).cat:MENUK[h]||'';
 menu.querySelectorAll(':scope>li').forEach(li=>{const on=li.dataset.k===cur;li.classList.toggle('cur',on);li.classList.remove('open');const b=li.firstElementChild;if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 menu.classList.remove('show');burger.setAttribute('aria-expanded','false');
 prog.style.width='0';document.body.classList.toggle('reading',isPost);
 if(!firstRoute&&!silent&&h!=='bai-viet'&&h!=='lien-he'){const h1=app.querySelector('h1');if(h1){h1.tabIndex=-1;h1.focus({preventScroll:true})}}
 firstRoute=false;
}
const closeDrops=()=>menu.querySelectorAll('li.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')});
burger.addEventListener('click',()=>{const o=menu.classList.toggle('show');burger.setAttribute('aria-expanded',o);if(o){const f=menu.querySelector('button');if(f)f.focus()}});
document.addEventListener('pointerdown',e=>{if(menu.classList.contains('show')&&!e.target.closest('header')){menu.classList.remove('show');burger.setAttribute('aria-expanded','false')}});
/* Rời khỏi một mục menu bằng phím Tab thì đóng phần thả xuống của mục đó */
menu.addEventListener('focusout',e=>{const li=e.target.closest('#menu>li');if(li&&li.classList.contains('open')&&!li.contains(e.relatedTarget)){li.classList.remove('open');li.firstElementChild.setAttribute('aria-expanded','false')}});
menu.addEventListener('click',e=>{
 if(e.target.closest('a')){menu.classList.remove('show');burger.setAttribute('aria-expanded','false');closeDrops();return}
 const b=e.target.closest('li>button');if(!b)return;
 const li=b.parentElement,o=!li.classList.contains('open');
 menu.querySelectorAll('li.open').forEach(x=>{x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false')});
 li.classList.toggle('open',o);b.setAttribute('aria-expanded',o);
});

/* ===== Hộp thoại tài khoản ===== */
let modalOpener=null;
let pendingSubmit=false;
const openForm=k=>{if(me&&(k==='login'||k==='signup')){toast('Bạn đã đăng nhập với tên '+nameOf(me)+'.');return}
 if(k==='submit'&&!me){pendingSubmit=true;openForm('login');say('Đăng nhập để gửi bài viết. Chưa có tài khoản? Bấm Đăng ký ở dưới.');return}
 if(!modal.classList.contains('show'))modalOpener=document.activeElement;
 msg.style.display='none';document.querySelectorAll('[data-form]').forEach(f=>f.hidden=f.dataset.form!==k);modal.classList.add('show');document.body.classList.add('lock');
 const f=modal.querySelector('form:not([hidden])');modal.setAttribute('aria-labelledby',f.querySelector('h2').id||'mt');
 setTimeout(()=>{const i=f.querySelector('input');if(i)i.focus()},30)};
const closeModal=()=>{if(!modal.classList.contains('show'))return;modal.classList.remove('show');document.body.classList.remove('lock');if(modalOpener&&modalOpener.focus)modalOpener.focus();modalOpener=null};
const trap=(box,e)=>{const fs=[...box.querySelectorAll('a[href],button:not([disabled]),input,select,textarea')].filter(x=>x.offsetParent!==null);if(!fs.length)return;const a=fs[0],z=fs[fs.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}};

/* ===== Tìm kiếm toàn trang ===== */
const sov=document.getElementById('sov'),gq=document.getElementById('gq'),gres=document.getElementById('gres');let gAct=0,sOpener=null;
const reindex=()=>{sortP();DOCS=null;drawTick()};
let gNav=false;
const drawSearch=()=>{const v=gq.value.trim();let html='';gAct=0;gNav=false;
 if(!v){const rq=getRecentQ();html=`${rq.length?`<h2>Tìm gần đây</h2><div class="tags" style="padding:4px 8px">${rq.map(t=>`<button type="button" data-gsq="${esc(t)}">${esc(t)}</button>`).join('')}</div>`:''}<h2>Mọi người hay tìm</h2><div class="tags" style="padding:4px 8px">${POPULAR.map(t=>`<button type="button" data-gsq="${esc(t)}">${esc(t)}</button>`).join('')}</div><h2>Lối tắt</h2>${[['Cẩm nang sinh viên','#cam-nang','Ngành, bộ máy, liên hệ, hỏi đáp'],['Thông báo từ Phân hiệu','#thong-bao','Lịch thi, nhập học, tuyển sinh'],['Lịch hoạt động','#lich','Sự kiện đã và sắp diễn ra']].map(([t,h,s],i)=>`<a class="sr" href="${h}" data-i="${i}"><b>${t}</b><small>${s}</small></a>`).join('')}`}
 else{const {ts,hits,loose}=runSearch(v);
  if(!hits.length){const sg=suggestQ(v);html=`<div class="empty">Không có kết quả cho “${esc(v)}”.${sg?` Có phải bạn muốn tìm <button type="button" class="link" data-gsq="${esc(sg)}">“${esc(sg)}”</button>?`:' Thử từ khóa ngắn hơn, ví dụ “olympic” hoặc “lịch thi”.'}<br><button type="button" class="btn sm" style="margin-top:12px" data-bot="${esc(v)}">Hỏi trợ lý</button></div>`}
  else{let i=0;const gs=KINDS.filter(k=>hits.some(h=>h.d.g===k));html=`<p class="count" style="margin:6px 8px">${hits.length} kết quả${loose?' gần đúng':''}</p>`+gs.map(g=>`<h2>${g}</h2>`+hits.filter(r=>r.d.g===g).slice(0,4).map(r=>`<a class="sr" href="${esc(r.d.h)}"${r.d.ext?' target="_blank" rel="noopener noreferrer"':''} data-i="${i++}"><b>${hl(r.d.t,ts)}${r.d.ext?' ↗':''}</b><small>${esc(r.d.meta||'')}</small></a>`).join('')).join('')+`<a class="sr all" href="#tim-kiem?q=${encodeURIComponent(v)}" data-i="${i++}"><b>Xem tất cả ${hits.length} kết quả →</b><small>Lọc theo loại, chuyên mục, sắp xếp</small></a>`}}
 gres.innerHTML=html;markAct()};
const markAct=()=>{const xs=gres.querySelectorAll('.sr');xs.forEach((x,i)=>x.classList.toggle('act',gNav&&i===gAct));const a=xs[gAct];if(a)a.scrollIntoView({block:'nearest'})};
const openSearch=v=>{sOpener=document.activeElement;sov.classList.add('show');document.body.classList.add('lock');gq.value=v||'';drawSearch();setTimeout(()=>gq.focus(),20)};
const closeSearch=(restore=true)=>{if(!sov.classList.contains('show'))return;sov.classList.remove('show');document.body.classList.remove('lock');if(restore&&sOpener&&sOpener.focus)sOpener.focus()};
gq.addEventListener('input',drawSearch);
gq.addEventListener('keydown',e=>{const xs=gres.querySelectorAll('.sr');if(e.key==='ArrowDown'){e.preventDefault();gNav=true;gAct=Math.min(xs.length-1,gAct+1);markAct()}else if(e.key==='ArrowUp'){e.preventDefault();gNav=true;gAct=Math.max(0,gAct-1);markAct()}else if(e.key==='Enter'){e.preventDefault();const v=gq.value.trim(),a=gNav||!v?xs[gAct]:null;addRecentQ(v);
  if(a){const h=a.getAttribute('href');if(/^https?:/.test(h))window.open(h,'_blank','noopener');else location.hash=h.slice(1)}else if(v)location.hash='tim-kiem?q='+encodeURIComponent(v);else if(xs[0])location.hash=xs[0].getAttribute('href').slice(1);closeSearch(false)}});
gres.addEventListener('click',e=>{const b=e.target.closest('[data-gsq]');if(b){gq.value=b.dataset.gsq;drawSearch();gq.focus();return}const a=e.target.closest('a.sr');if(a){addRecentQ(gq.value);closeSearch(false)}});
document.getElementById('sbtn').addEventListener('click',()=>openSearch());

/* ===== Trợ lý hỏi đáp =====
   Chạy hoàn toàn trên trình duyệt, không gọi AI hay máy chủ nào. Chỉ trả lời từ thông tin đã kiểm chứng
   (website Phân hiệu, bài x_126 "Một năm nhìn lại", banner Tuyển sinh 2026) và dữ liệu thật trên trang (bài viết, cơ hội, lịch, CLB).
   Cách hiểu câu hỏi: bỏ dấu, mở rộng từ viết tắt (sdt, ko, j, ntn, clb…), chấp nhận gõ sai 1 ký tự ở từ dài,
   chấm điểm theo cụm từ khóa. Câu hỏi cụ thể (chỉ hỏi số điện thoại, năm thành lập, hạn nộp…) có câu trả lời riêng;
   hỏi về một sự kiện thì trả lời đúng thời gian hoặc địa điểm, và nhớ sự kiện đó cho câu hỏi tiếp theo.
   Học phí, điểm chuẩn thay đổi theo năm nên luôn dẫn về trang tuyển sinh chính thức. */
const BR={addr:'Số B2/1A, đường 385, phường Tăng Nhơn Phú, TP. Hồ Chí Minh',tel:['0983 069 688','0961 767 688'],mail:'phanhieuhcm@hvtc.edu.vn',web:'https://phanhieuhcm.hvtc.edu.vn/',ts:'https://phanhieuhcm.hvtc.edu.vn/Tuyen-sinh-Dai-hoc-chinh-quy_77.html',fb:'https://www.facebook.com/AOF.HCMC',nam:'https://phanhieuhcm.hvtc.edu.vn/x_126.html',code:'HTS'};
/* Linh vật của trợ lý: robot sinh viên đội mũ cử nhân, nhóm tự vẽ bằng SVG */
const MFACE=`<rect x="4.5" y="33" width="8" height="15" rx="4" fill="#d9f0e1" stroke="#0b5e2f" stroke-width="2.6"/><rect x="51.5" y="33" width="8" height="15" rx="4" fill="#d9f0e1" stroke="#0b5e2f" stroke-width="2.6"/><rect x="10" y="21" width="44" height="38" rx="15" fill="#fff" stroke="#0b5e2f" stroke-width="3"/><rect x="16" y="29" width="32" height="22" rx="10" fill="#0b5e2f"/><path class="eye" d="M22.5 41.5q3.5-5.5 7 0M34.5 41.5q3.5-5.5 7 0" stroke="#a6f0c4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M29 45.5q3 2.6 6 0" stroke="#f6cf57" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M19 19.5h26v5.5q-13 4.5-26 0z" fill="#0b5e2f"/><path d="M32 5l26 9.5-26 9.5-26-9.5z" fill="#0f7a3d" stroke="#0b5e2f" stroke-width="2" stroke-linejoin="round"/><path d="M32 14.5l19 3.2v8.3" stroke="#f6cf57" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="51" cy="27.5" r="2.8" fill="#f6cf57"/>`;
const mascot=s=>`<svg class="mascot" viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true" focusable="false">${MFACE}</svg>`;
const mascotFull=s=>`<svg class="mascot full" viewBox="0 0 120 124" width="${s}" height="${Math.round(s*124/120)}" aria-hidden="true" focusable="false"><ellipse cx="60" cy="118" rx="30" ry="4.5" fill="#e8f1eb"/><rect x="9" y="14" width="30" height="21" rx="9" fill="#fff" stroke="#0b5e2f" stroke-width="2.4"/><path d="M26 34.5l-3 6.5 9-6.5" fill="#fff" stroke="#0b5e2f" stroke-width="2.4" stroke-linejoin="round"/><path d="M24 34h4" stroke="#fff" stroke-width="3"/><circle class="d1" cx="17.5" cy="24.5" r="2.4" fill="#0f7a3d"/><circle class="d2" cx="24" cy="24.5" r="2.4" fill="#0f7a3d"/><circle class="d3" cx="30.5" cy="24.5" r="2.4" fill="#0f7a3d"/><path d="M103 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f6cf57"/><path d="M111 36l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z" fill="#f6cf57"/><rect x="54" y="80" width="12" height="7" fill="#0b5e2f"/><path d="M40 94C31 97 28 104 30 110" stroke="#0b5e2f" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="30.5" cy="110" r="5" fill="#fff" stroke="#0b5e2f" stroke-width="2.6"/><g class="wave"><path d="M80 93C90 88 94 79 93 70" stroke="#0b5e2f" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="93" cy="68" r="5" fill="#fff" stroke="#0b5e2f" stroke-width="2.6"/></g><rect x="37" y="85" width="46" height="29" rx="13" fill="#fff" stroke="#0b5e2f" stroke-width="3"/><rect x="49" y="92" width="22" height="14" rx="4.5" fill="#eef7f1"/><path d="M53.5 97h13M53.5 101.5h8" stroke="#0f7a3d" stroke-width="2.2" stroke-linecap="round"/><g transform="translate(28 22)">${MFACE}</g></svg>`;
const xl=(u,t)=>`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`;
const il=(h,t)=>`<a href="${esc(h)}">${esc(t)}</a>`;
const telL=()=>BR.tel.map(t=>`<a href="tel:${t.replace(/\s/g,'')}">${t}</a>`).join(' hoặc ');
const mapQ=encodeURIComponent('Phân hiệu Học viện Tài chính, '+BR.addr);
const rel=d=>{const n=left(d);return n===0?'hôm nay':n===1?'ngày mai':n>0?'còn '+n+' ngày':n===-1?'hôm qua':'đã diễn ra'};
const when=e=>`${e.time?e.time.toLowerCase()+' ':''}${vn(e.d)}`;

/* ---- Hiểu câu hỏi ---- */
const ABBR={j:'gi',gj:'gi',z:'vay',v:'vay',ko:'khong',k:'khong',kh:'khong',hok:'khong',hong:'khong',khg:'khong',kg:'khong',ntn:'nhu the nao',bn:'bao nhieu',bnh:'bao nhieu',sdt:'so dien thoai',sđt:'so dien thoai',dt:'dien thoai',hp:'hoc phi',clb:'cau lac bo',ktx:'ky tuc xa',sv:'sinh vien',gv:'giang vien',hvtc:'hoc vien tai chinh',aof:'hoc vien tai chinh',dk:'dang ky',dki:'dang ky',dky:'dang ky',dkxt:'dang ky xet tuyen',nckh:'nghien cuu khoa hoc',lh:'lien he',fb:'facebook',ib:'nhan tin',dc:'duoc',r:'roi',tks:'cam on',thks:'cam on',thanks:'cam on',thank:'cam on',ty:'cam on',cty:'cong ty',dn:'doanh nghiep',tt:'thuc tap',bctt:'bao cao thuc te',ncs:'nghien cuu sinh',ths:'thac si',ts:'tien si',lcd:'lien chi doan',hcm:'tp hcm',tphcm:'tp hcm',hn:'ha noi',ad:'ban',mk:'mat khau',tk:'tai khoan'};
const tokz=q=>norm(q).replace(/[^a-z0-9]+/g,' ').trim().split(' ').filter(Boolean).flatMap(w=>(ABBR[w]||w).split(' '));
/* gần đúng: sai 1 ký tự (thêm, bớt, thay, đảo chỗ), giữ nguyên 2 chữ đầu; không coi "doan" và "doanh", "thang" và "trang" là một */
const near=(a,b)=>{if(a===b)return true;const la=a.length,lb=b.length;if(Math.abs(la-lb)>1||Math.min(la,lb)<3||Math.max(la,lb)<4||a.slice(0,2)!==b.slice(0,2)||/\d/.test(a+b)||a.startsWith(b)||b.startsWith(a))return false;
 const d=[];for(let i=0;i<=la;i++){d[i]=[i];for(let j=1;j<=lb;j++)d[i][j]=i?0:j}
 for(let i=1;i<=la;i++)for(let j=1;j<=lb;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}
 return d[la][lb]<=1};
const findAt=(T,k)=>{const w=k.split(' ');for(let i=0;i+w.length<=T.length;i++){let ex=0,fz=0,okk=true;for(let j=0;j<w.length;j++){if(T[i+j]===w[j])ex++;else if(near(T[i+j],w[j]))fz++;else{okk=false;break}}
 if(okk&&(fz===0||(w.length>1?fz===1&&ex>=1:w[0].length>=5&&T[i].length>=4)))return i}return -1};
const match=(T,ks)=>{let s=0,w=0;const cov=new Set();ks.forEach(k0=>{const weak=k0[0]==='~',k=weak?k0.slice(1):k0,at=findAt(T,k);if(at<0)return;k.split(' ').forEach((_,i)=>cov.add(at+i));if(weak)w+=k.length;else s+=k.length});return{s,w,cov}};
const hasK=(T,ks)=>ks.some(k=>findAt(T,k)>=0);
const SLOT={where:['o dau','dia diem','cho nao','tai dau','noi nao','phong nao'],when:['khi nao','luc nao','bao gio','ngay nao','may gio','thoi gian','hom nao','ngay may','gio nao','thang may']};
const FILL=new Set('vay the a oi nhi nha nhe ha con thi la co khong ban minh em anh chi ad su kien hoat dong do nay kia day'.split(' '));
const slotOnly=T=>{const rest=T.filter((t,i)=>!FILL.has(t)&&![...SLOT.where,...SLOT.when,'dang ky','tham gia','the nao','nhu the nao','lam sao','link'].some(k=>{const at=findAt(T,k);return at>=0&&i>=at&&i<at+k.split(' ').length}));return T.length>0&&rest.length===0};
const slotOf=T=>hasK(T,SLOT.where)?'where':hasK(T,SLOT.when)?'when':hasK(T,['dang ky','tham gia','lam sao','the nao','nhu the nao','link'])?'how':'';

/* ---- Khoảng thời gian: hôm nay, tuần này, tháng 12… ---- */
const span=T=>{const t=' '+T.join(' ')+' ',d0=new Date(today),D=(y,m,d)=>new Date(y,m,d),y=today.getFullYear(),m=today.getMonth(),wd=(today.getDay()+6)%7;
 if(t.includes(' hom nay '))return['hôm nay',d0,d0];
 if(t.includes(' ngay mai '))return['ngày mai',D(y,m,today.getDate()+1),D(y,m,today.getDate()+1)];
 if(/ tuan (sau|toi) /.test(t))return['tuần sau',D(y,m,today.getDate()-wd+7),D(y,m,today.getDate()-wd+13)];
 if(t.includes(' tuan nay '))return['tuần này',D(y,m,today.getDate()-wd),D(y,m,today.getDate()-wd+6)];
 if(/ tuan truoc /.test(t))return['tuần trước',D(y,m,today.getDate()-wd-7),D(y,m,today.getDate()-wd-1)];
 if(/ thang (sau|toi) /.test(t))return['tháng sau',D(y,m+1,1),D(y,m+2,0)];
 if(t.includes(' thang nay '))return['tháng này',D(y,m,1),D(y,m+1,0)];
 if(t.includes(' thang truoc '))return['tháng trước',D(y,m-1,1),D(y,m,0)];
 const mm=t.match(/ thang (\d{1,2}) /);if(mm&&+mm[1]>=1&&+mm[1]<=12)return['tháng '+mm[1],D(y,+mm[1]-1,1),D(y,+mm[1],0)];
 return null};

/* ---- Câu lạc bộ: nhận ra CLB cụ thể khi câu hỏi có chữ "CLB" ---- */
const CLA={'clb-nckh':['nghien cuu khoa hoc','nghien cuu'],'clb-ke-toan-kiem-toan':['ke toan','kiem toan'],'clb-tai-chinh-ngan-hang':['tai chinh ngan hang','ngan hang','tai chinh'],'clb-ai-truyen-thong':['ai','truyen thong','cong nghe','tri tue nhan tao','media'],'clb-van-nghe-the-thao':['van nghe','the thao','am nhac','ca hat','nhay','bong da','bong chuyen','cau long']};
const clubOf=T=>{if(!hasK(T,['cau lac bo']))return null;let best=null,bs=0;CLUBS.forEach(c=>{const r=match(T,CLA[c.id]||[]);if(r.s>bs){bs=r.s;best=c}});return best};
const clubA=c=>`<b>${esc(c.n)}</b> (${esc(c.type)}): ${esc(c.s)}<br>CLB ra mắt ngày 09/11/2026, trực thuộc Liên chi đoàn Phân hiệu. Bạn bấm <b>Theo dõi</b> ở trang Câu lạc bộ để nhận tin; thông tin tuyển thành viên bạn xem trên ${xl(BR.fb,'fanpage Phân hiệu')}.<br>${il('#cau-lac-bo','Xem trang Câu lạc bộ →')}`;

/* ---- Bài viết và sự kiện ---- */
const STOP=new Set('la gi cua va co khong o cho toi minh ban the nao nhu duoc voi cac nhung mot khi ve tai sao bao nhieu hoi phan hieu hoc vien tai chinh truong sinh vien em anh chi a oi vay thi ma de can muon biet xem nay do hay nhe ha nao dau luc gio ngay thoi gian dia diem ai tp hcm'.split(' '));
const pad=s=>' '+tokz(s).join(' ')+' ';
const PIX=new Map();const pix=p=>{if(!PIX.has(p.id))PIX.set(p.id,{T:pad(p.t),G:pad(p.tags.join(' ')),B:pad(p.s+' '+(p.body||''))});return PIX.get(p.id)};
const findPosts=T=>{const toks=[...new Set(T.filter(w=>w.length>1&&!STOP.has(w)))];if(!toks.length)return[];
 return P.map(p=>{const x=pix(p);let sc=0,hit=0,th=0;toks.forEach(w=>{const k=' '+w+' ';let h=0;if(x.T.includes(k)){sc+=3;h=1;th++}if(x.G.includes(k)){sc+=2;h=1}if(x.B.includes(k)){sc+=1;h=1}hit+=h});return{p,sc,hit,th,n:toks.length}})
  .filter(x=>x.sc>=3&&x.hit>=Math.min(2,x.n)).sort((a,b)=>b.sc-a.sc||pts(b.p)-pts(a.p)).slice(0,3)};
const evOf=p=>EVENTS.filter(e=>e.post===p.id).sort((a,b)=>a.d-b.d)[0];
const postA=(p,slot,more)=>{const e=evOf(p);let h;
 if(e&&slot==='where')h=`${esc(e.t)} diễn ra tại <b>${esc(e.w||'Phân hiệu')}</b>, ${when(e)} (${rel(e.d)}).`;
 else if(e&&slot==='when')h=`${esc(e.t)} diễn ra <b>${when(e)}</b>${e.w?', tại '+esc(e.w):''} (${rel(e.d)}).`;
 else h=`<b>${esc(p.t)}</b><br>${esc(p.s)}${e?`<small>${left(e.d)>=0?'Sắp diễn ra':'Thời gian'}: ${when(e)}${e.w?' · '+esc(e.w):''}</small>`:''}`;
 h+=`<br>${il('#bai-'+p.id,'Đọc bài đầy đủ →')}`;
 if(more&&more.length)h+=`<small>Bài liên quan: ${more.map(x=>il('#bai-'+x.id,x.t)).join(' · ')}</small>`;
 return h};
const evList=xs=>`<ul>${xs.map(e=>`<li><b>${when(e)}</b>: ${e.post?il('#bai-'+e.post,e.t):esc(e.t)}</li>`).join('')}</ul>`;

/* ---- Kho câu trả lời. Từ khóa viết không dấu; "~" là từ khóa yếu, chỉ dùng khi không có gì khớp rõ hơn ---- */
const QA=[
 {id:'chao',k:['xin chao','chao ban','chao','hello','hi','alo','hey','helo','chao buoi sang','chao buoi toi'],soft:1,a:()=>'Chào bạn! Mình là trợ lý hỏi đáp của trang Sinh viên Thực tiễn. Bạn muốn hỏi gì về Phân hiệu: địa chỉ, ngành học, tuyển sinh, CLB hay sự kiện?',next:['Phân hiệu ở đâu?','Đào tạo ngành gì?','Sự kiện sắp tới']},
 {id:'bot',k:['ban la ai','ban ten gi','ten ban','ten gi','la bot','chatbot','chat gpt','chatgpt','tro ly','ban la gi','robot','ai tao ra ban','nguoi that'],soft:1,a:()=>'Mình là trợ lý hỏi đáp của trang Sinh viên Thực tiễn, chạy ngay trên trình duyệt của bạn. Mình chỉ trả lời từ thông tin đã kiểm chứng trên website, fanpage của Phân hiệu và dữ liệu của trang. Câu nào chưa chắc, mình chỉ bạn tới nguồn chính thức thay vì đoán.',next:['Phân hiệu ở đâu?','Học phí, điểm chuẩn','Có những CLB nào?']},
 {id:'diachi',k:['dia chi','duong nao','ban do','di den','di toi','duong di','quan nao','phuong nao','chi duong','huong dan duong','xe buyt','bus','di bang gi','google map','map','~o dau','~dia diem','~cho nao','~nam o','~vi tri','~co so','~tai dau'],
  a:()=>`Phân hiệu Học viện Tài chính tại TP.HCM ở <b>${esc(BR.addr)}</b>.<br>${xl('https://www.google.com/maps/search/?api=1&query='+mapQ,'Xem trên Google Maps')} · ${xl('https://www.google.com/maps/dir/?api=1&destination='+mapQ,'Chỉ đường')}`,
  sub:[{k:['xe buyt','bus','di bang gi','duong di','chi duong','huong dan duong','di den','di toi'],a:()=>`Mình không có dữ liệu tuyến xe buýt nên không đoán. Bạn mở ${xl('https://www.google.com/maps/dir/?api=1&destination='+mapQ,'chỉ đường Google Maps')} tới Phân hiệu (${esc(BR.addr)}), Maps sẽ gợi ý tuyến xe và đường đi phù hợp.`}],
  next:['Số điện thoại Phân hiệu','Có ký túc xá không?','Đào tạo ngành gì?']},
 {id:'lienhe',k:['lien he','so dien thoai','dien thoai','hotline','email','mail','gmail','goi cho','fanpage','facebook','zalo','website','trang web chinh thuc','web chinh thuc','nhan tin','inbox','so may'],
  a:()=>`Liên hệ chính thức của Phân hiệu:<ul><li>Điện thoại: ${telL()}</li><li>Email: <a href="mailto:${BR.mail}">${BR.mail}</a></li><li>${xl(BR.web,'Website Phân hiệu')} · ${xl(BR.fb,'Fanpage AOF.HCMC')}</li></ul>`,
  sub:[{k:['so dien thoai','dien thoai','hotline','goi cho','zalo','so may'],a:()=>`Số điện thoại của Phân hiệu: ${telL()}.`},
   {k:['email','mail','gmail'],a:()=>`Email của Phân hiệu: <a href="mailto:${BR.mail}">${BR.mail}</a>.`},
   {k:['fanpage','facebook','nhan tin','inbox'],a:()=>`Fanpage chính thức của Phân hiệu: ${xl(BR.fb,'facebook.com/AOF.HCMC')}.`},
   {k:['website','trang web chinh thuc','web chinh thuc'],a:()=>`Website chính thức của Phân hiệu: ${xl(BR.web,'phanhieuhcm.hvtc.edu.vn')}.`}],
  next:['Phân hiệu ở đâu?','Học phí, điểm chuẩn','Gửi bài viết thế nào?']},
 {id:'gioithieu',k:['gioi thieu','phan hieu la gi','thanh lap','lich su','ra doi','bao nhieu sinh vien','quy mo','moi thanh lap','nam thu may','khoa dau','khoa 64','cq64','khoa dau tien','so sinh vien','phan hieu co gi','nam hoc dau tien'],
  a:()=>`Phân hiệu Học viện Tài chính tại TP.HCM được Bộ Giáo dục và Đào tạo quyết định thành lập ngày <b>14/11/2025</b>, lễ công bố quyết định diễn ra ngày 20/9/2026.<br>Năm học 2026–2027 là năm học đầu tiên, với 121 sinh viên đại học chính quy Khóa 64 (CQ64).<small>Nguồn: ${xl(BR.nam,'website Phân hiệu')}, ${xl(PH+'x_163.html','tổng kết năm 2026')}</small>`,
  sub:[{k:['thanh lap','ra doi','nam nao','khi nao','tu bao gio','bao lau','cong bo','moi thanh lap'],a:()=>`Phân hiệu được Bộ Giáo dục và Đào tạo quyết định thành lập ngày <b>14/11/2025</b>. Lễ công bố quyết định diễn ra ngày 20/9/2026.<small>Nguồn: ${xl(BR.nam,'website Phân hiệu')}</small>`},
   {k:['bao nhieu sinh vien','so sinh vien','quy mo','bao nhieu ban','so luong','dong khong'],a:()=>`Năm học 2026–2027, Phân hiệu có <b>121 sinh viên</b> đại học chính quy Khóa 64 (CQ64), khóa đầu tiên. Đợt 2 năm 2026 tuyển thêm <b>42 người học</b> sau đại học, gồm 36 nghiên cứu sinh và 6 học viên cao học.<small>Nguồn: ${xl(PH+'x_163.html','tổng kết công tác năm 2026 của Phân hiệu')}</small>`},
   {k:['quyet dinh','so quyet dinh','cho phep dao tao','qd'],a:()=>`Các quyết định quan trọng:<ul>${MILES.slice(0,3).map(([d,t])=>`<li><b>${d}</b>: ${esc(t)}</li>`).join('')}</ul><span class="src">Nguồn: ${xl(PH+'gioi-thieu.html','trang Giới thiệu chung')}</span>`},
   {k:['moc','hanh trinh','cot moc','nam qua'],a:()=>`Các mốc phát triển:<ul>${MILES.map(([d,t])=>`<li><b>${d}</b>: ${esc(t)}</li>`).join('')}</ul>${il('#cam-nang?muc=moc','Xem trong cẩm nang →')}`},
   {k:['khoa dau','khoa 64','cq64','khoa dau tien','khoa may','nam hoc dau tien'],a:()=>`Khóa đầu tiên của Phân hiệu là <b>Khóa 64 (CQ64)</b>, làm lễ nhập học ngày 23/8/2026. Năm học 2026–2027 là năm học đầu tiên. ${il('#bai-le-nhap-hoc-khoa-64','Đọc bài lễ nhập học →')}`}],
  next:['Đào tạo ngành gì?','Ai là Giám đốc Phân hiệu?','Có những CLB nào?']},
 {id:'nganh',k:['lien ket quoc te','nganh','dao tao','chuong trinh','chat luong cao','hoc gi','chuyen nganh','acca','icaew','fiata','cfab','chung chi quoc te','thac si','tien si','sau dai hoc','cao hoc','nghien cuu sinh','clc','khoa hoc gi','logistics','hai quan','phan tich tai chinh','tai chinh doanh nghiep','ke toan doanh nghiep','ma xet tuyen','~ke toan','~kiem toan','~tai chinh ngan hang'],
  a:()=>`Năm 2026, Phân hiệu tuyển sinh <b>3 ngành</b> với <b>5 chương trình chất lượng cao</b> theo định hướng chứng chỉ quốc tế:<ul>${PROGS.map(x=>`<li><b>${esc(x.n)}</b> (${esc(x.o)}), ngành ${esc(x.ng)}</li>`).join('')}</ul>${il('#cam-nang?muc=nganh','Xem bảng mã xét tuyển, chỉ tiêu →')}<span class="src">Nguồn: ${xl(PH+'x_67.html','thông báo tuyển sinh 2026')}</span>`,
  sub:[{k:['acca','icaew','fiata','cfab','chung chi quoc te','quoc te'],a:()=>`Các chương trình năm 2026 đều theo định hướng chứng chỉ quốc tế: ${PROGS.map(x=>`${esc(x.n)} (${esc(x.o)})`).join(', ')}. Tốt nghiệp, sinh viên nhận bằng cử nhân của Học viện và có cơ hội lấy thêm chứng chỉ nghề nghiệp quốc tế.<span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu')}</span>`},
   {k:['ma xet tuyen','ma nganh','ma chuong trinh'],a:()=>`Mã xét tuyển năm 2026:<ul>${PROGS.map(x=>`<li>${esc(x.n)}: <b>${esc(x.ma)}</b></li>`).join('')}</ul>Mã tuyển sinh của Phân hiệu là <b>${BR.code}</b>.<span class="src">Nguồn: ${xl(PH+'x_67.html','thông báo tuyển sinh bổ sung 2026')}</span>`},
   {k:['logistics','hai quan','phan tich tai chinh','tai chinh doanh nghiep','ke toan doanh nghiep'],a:T=>{const xs=PROGS.filter(x=>hasK(T,[tokz(x.n).join(' ')])||(x.n==='Hải quan và Logistics'&&hasK(T,['logistics','hai quan'])));return xs.length?xs.map(x=>`<b>${esc(x.n)}</b> thuộc ngành ${esc(x.ng)}, định hướng ${esc(x.o)}, mã xét tuyển <b>${esc(x.ma)}</b>, ${x.ct} chỉ tiêu năm 2026.`).join('<br>')+`<span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu')}</span>`:''}},
   {k:['thac si','tien si','cao hoc','sau dai hoc','nghien cuu sinh'],a:()=>`Có. Năm học đầu tiên, Phân hiệu tuyển 50 học viên cao học và nghiên cứu sinh, trong đó có 36 nghiên cứu sinh thuộc các ngành Tài chính – Ngân hàng, Kế toán. Thông báo tuyển sinh thạc sĩ mới nhất: ${xl(PH+'x_84.html','đợt 3 năm 2026')}.<span class="src">Nguồn: ${xl(PH+'x_126.html','website Phân hiệu')}</span>`},
   {k:['chat luong cao','clc'],a:()=>`Năm 2026, cả <b>5 chương trình</b> của Phân hiệu đều là chương trình chất lượng cao theo định hướng chứng chỉ quốc tế (FIATA, ICAEW CFAB, ACCA). ${il('#cam-nang?muc=nganh','Xem danh sách →')}`},
   {k:['ke toan','kiem toan','tai chinh ngan hang'],a:T=>{const m=[['tai chinh ngan hang','Tài chính – Ngân hàng'],['kiem toan','Kiểm toán'],['ke toan','Kế toán']].filter(([k])=>findAt(T,k)>=0).map(x=>x[1]);const ps=PROGS.filter(x=>m.includes(x.ng));return `Có. ${m.join(', ')} ${m.length>1?'đều là':'là một trong'} 3 ngành Phân hiệu tuyển sinh năm 2026. Chương trình: ${ps.map(x=>`${esc(x.n)} (${esc(x.o)}, mã ${esc(x.ma)})`).join('; ')}.<span class="src">Nguồn: ${xl(PH+'x_67.html','thông báo tuyển sinh 2026')}</span>`}}],
  next:['Học phí bao nhiêu?','Chỉ tiêu năm 2026','Phương thức xét tuyển']},
 {id:'tuyensinh',k:['tuyen sinh','xet tuyen','diem chuan','diem san','hoc phi','ma truong','ma tuyen sinh','to hop','nguyen vong','ho so','chi tieu','hoc bong','thi vao','vao truong','bao nhieu tien','chi phi','dang ky xet tuyen','phuong thuc','tien hoc','dong tien','bao nhieu diem','nop ho so','~diem'],
  a:()=>`Thông tin tuyển sinh 2026 của Phân hiệu: ${PROGS.reduce((a,x)=>a+x.ct,0)} chỉ tiêu cho 3 ngành, 5 chương trình; 3 phương thức xét tuyển; mã tuyển sinh <b>${BR.code}</b>. Điểm chuẩn và chính sách thay đổi theo năm, bạn luôn kiểm tra ${xl(BR.ts,'trang Tuyển sinh của Phân hiệu')} hoặc gọi ${telL()}.<span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu')}</span>`,
  sub:[{k:['ma truong','ma tuyen sinh'],a:()=>`Theo banner Tuyển sinh 2026 trên website Phân hiệu, mã tuyển sinh của Phân hiệu là <b>${BR.code}</b>. Mã xét tuyển từng chương trình: ${PROGS.map(x=>esc(x.ma)).join(', ')}.<span class="src">Nguồn: ${xl(PH+'x_67.html','thông báo tuyển sinh 2026')}</span>`},
   {k:['hoc phi','bao nhieu tien','chi phi','tien hoc','dong tien'],a:()=>`Theo thông tin tuyển sinh năm 2026: học phí khoảng <b>50–55 triệu đồng/năm học/sinh viên</b>; từ các năm sau có thể thay đổi, nếu tăng thì không quá 10% so với năm học trước. Mức cụ thể của từng khóa, bạn xem thông báo mới nhất hoặc gọi ${telL()}.<span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu, 07/07/2026')}</span>`},
   {k:['chi tieu','bao nhieu ban','tuyen bao nhieu'],a:()=>`Năm 2026, Phân hiệu có <b>${PROGS.reduce((a,x)=>a+x.ct,0)} chỉ tiêu</b>:<ul>${PROGS.map(x=>`<li>${esc(x.n)}: ${x.ct}</li>`).join('')}</ul><span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu')}</span>`},
   {k:['phuong thuc','xet tuyen the nao','cach xet tuyen','to hop'],a:()=>`Năm 2026 có 3 phương thức: (1) xét tuyển thẳng theo quy chế của Bộ Giáo dục và Đào tạo; (2) xét tuyển kết hợp; (3) xét tuyển dựa vào kết quả thi tốt nghiệp THPT năm 2026. Tổ hợp và điều kiện chi tiết xem trên ${xl('https://hvtc.edu.vn/','website Học viện')}.<span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu')}</span>`},
   {k:['ho so','nop ho so','dang ky xet tuyen','nop o dau'],a:()=>`Theo thông báo tuyển sinh bổ sung 2026: nộp trực tiếp tại Phòng Đào tạo và Công tác sinh viên (B2/1A đường 385, phường Tăng Nhơn Phú) hoặc trực tuyến trên ${xl('https://xettuyen.hvtc.edu.vn','cổng xettuyen.hvtc.edu.vn')}. Hồ sơ gồm phiếu đăng ký, học bạ, giấy chứng nhận kết quả thi, giấy tốt nghiệp tạm thời, giấy tờ ưu tiên (nếu có) và căn cước công dân (bản photo).<span class="src">Nguồn: ${xl(PH+'x_67.html','website Phân hiệu')}</span>`},
   {k:['diem chuan','diem san','bao nhieu diem','~diem'],a:()=>`Điểm chuẩn công bố theo từng năm và từng phương thức, mình không tự trả lời để tránh sai. Bạn xem ${xl(BR.ts,'trang Tuyển sinh của Phân hiệu')} (có kết quả trúng tuyển các đợt năm 2026).`},
   {k:['hoc bong'],a:()=>`Chính sách học bổng công bố theo từng năm, mình không tự trả lời để tránh sai. Bạn xem ${xl(BR.ts,'trang Tuyển sinh')} hoặc hỏi ${xl(BR.fb,'fanpage Phân hiệu')}.`}],
  next:['Học phí bao nhiêu?','Mã xét tuyển các ngành','Nộp hồ sơ ở đâu?']},
 {id:'cohoi',k:['co hoi','cuoc thi','dang ky tham gia','hoi thao','nop bai','han chot','deadline','thi gi','tham gia gi','gui bai hoi thao','bai du thi','het han','han nop'],
  a:()=>{const xs=openOpps().sort((a,b)=>a.d-b.d);return xs.length?`Đang có ${xs.length} cơ hội mở:<ul>${xs.map(o=>`<li><b>${esc(o.t)}</b>, ${esc((o.dll||'hạn').toLowerCase())} ${esc(o.dlt||vn(o.d))} (${rel(o.d)}). ${o.post?il('#bai-'+o.post,'Xem thể lệ'):''}</li>`).join('')}</ul>${il('#co-hoi','Xem tất cả cơ hội →')}`:`Hiện chưa có cơ hội nào đang mở. Ban biên tập sẽ cập nhật ngay khi Phân hiệu thông báo, bạn cũng có thể theo dõi ${xl(BR.fb,'fanpage Phân hiệu')}.`},
  sub:[{k:['han chot','deadline','het han','han nop','con may ngay','bao gio het','khi nao het','han cuoi'],a:()=>{const xs=openOpps().sort((a,b)=>a.d-b.d);return xs.length?xs.map(o=>`${esc(o.dll||'Hạn')} <b>${esc(o.t)}</b>: <b>${esc(o.dlt||vn(o.d))}</b> (${rel(o.d)}). ${o.post?il('#bai-'+o.post,'Xem thể lệ →'):''}`).join('<br>'):'Hiện không có cơ hội nào đang nhận hồ sơ.'}}],
  next:['Hạn nộp bài hội thảo?','Sự kiện sắp tới','Gửi bài viết thế nào?']},
 {id:'nhaphoc',k:['nhap hoc','thu tuc nhap hoc','ho so nhap hoc','can mang','mang gi','chuan bi gi','tuan sinh hoat cong dan'],a:()=>`Giấy tờ và thủ tục nhập học được ghi trong thông báo chính thức, mình không tự liệt kê để tránh thiếu sót:<ul><li>${xl(PH+'x_62.html','Thông báo nhập học Khóa 64')}</li><li>${xl(PH+'x_70.html','Cẩm nang cho tân sinh viên Khóa 64')}</li><li>${xl(PH+'x_74.html','Kế hoạch học tập và Tuần sinh hoạt công dân đầu khóa')}</li></ul>Khóa sau sẽ có thông báo mới, bạn xem ${il('#thong-bao','trang Thông báo')}.`,next:['Khám sức khỏe ở đâu?','Có ký túc xá không?','Học phí bao nhiêu?']},
 {id:'chuaco',k:['can tin','canteen','nha an','wifi','gui xe','nha xe','bai xe','gio lam viec','gio mo cua','gio hanh chinh','dong phuc','phong gym','bao ve'],a:T=>`Mình chưa có thông tin chính thức về ${hasK(T,['can tin','canteen','nha an'])?'căn tin':hasK(T,['wifi'])?'wifi':hasK(T,['gui xe','nha xe','bai xe'])?'chỗ gửi xe':hasK(T,['gio lam viec','gio mo cua','gio hanh chinh'])?'giờ làm việc':hasK(T,['dong phuc'])?'đồng phục':'mục này'} của Phân hiệu nên không đoán. Bạn hỏi trực tiếp qua ${telL()} hoặc ${xl(BR.fb,'fanpage Phân hiệu')}.`,next:['Phân hiệu ở đâu?','Có ký túc xá không?']},
 {id:'ngoai',k:['thoi tiet','bong da','gia vang','xo so','ty gia','chung khoan','gia xang','tin tuc the gioi','nau an','cong thuc nau'],a:()=>`Câu này nằm ngoài phạm vi của mình. Mình chỉ trả lời về Phân hiệu Học viện Tài chính tại TP.HCM và hoạt động sinh viên trên trang này, để thông tin luôn có nguồn rõ ràng.`,next:['Đào tạo ngành gì?','Sự kiện sắp tới','Thông báo mới']},
 {id:'sukien',k:['su kien','lich hoat dong','sap toi','sap dien ra','hoat dong gi','hoat dong nao','co gi','~lich','~hoat dong'],
  a:()=>{const up=upcoming().slice(0,3),rc=recentEv().slice(0,3);return `${up.length?`Sắp diễn ra:${evList(up)}`:'Chưa có sự kiện mới được công bố.<br>'}${rc.length?`Vừa diễn ra:${evList(rc)}`:''}${il('#lich','Mở lịch hoạt động →')}`},
  next:['Tháng này có gì?','Cơ hội đang mở','Có những CLB nào?']},
 {id:'moi',k:['tin moi','bai moi','co gi moi','moi nhat','tin tuc','bai viet moi'],a:()=>`3 bài mới nhất trên trang:<ul>${byNew.slice(0,3).map(p=>`<li>${il('#bai-'+p.id,p.t)} <small style="display:inline">(${esc(p.d)})</small></li>`).join('')}</ul>${il('#bai-viet','Xem tất cả bài viết →')}`,next:['Sự kiện sắp tới','Cơ hội đang mở']},
 {id:'clb',k:['cau lac bo','lien chi doan','doan thanh nien','hoi sinh vien','ngoai khoa','~doan'],
  a:()=>`Phân hiệu có ${CLUBS.length} câu lạc bộ trực thuộc Liên chi đoàn, ra mắt ngày 09/11/2026:<ul>${CLUBS.map(c=>`<li>${esc(c.n)}</li>`).join('')}</ul>${il('#cau-lac-bo','Xem và theo dõi câu lạc bộ →')}`,
  sub:[{k:['dang ky','tham gia','gia nhap','tuyen thanh vien','ung tuyen','lam sao','vao clb','vao cau lac bo'],a:()=>`Để tham gia câu lạc bộ: bạn bấm <b>Theo dõi</b> CLB mình thích ở ${il('#cau-lac-bo','trang Câu lạc bộ')} để nhận tin, rồi để ý thông báo tuyển thành viên trên ${xl(BR.fb,'fanpage Phân hiệu')} hoặc hỏi Liên chi đoàn Phân hiệu.`},
   {k:['bao nhieu','may clb','may cau lac bo'],a:()=>`Phân hiệu có <b>${CLUBS.length} câu lạc bộ</b>: ${CLUBS.map(c=>esc(c.n.replace('CLB ',''))).join(', ')}.`}],
  next:['CLB AI – Truyền thông','Cách tham gia CLB?','Sự kiện sắp tới']},
 {id:'nghe',k:['doanh nghiep','thuc tap','kien tap','viec lam','tuyen dung','doi tac','ngan hang nao','ra truong','nghe nghiep','bao cao thuc te','lam o dau','cong ty','chuyen gia'],
  a:()=>`Phân hiệu đã kết nối với nhiều đơn vị như Vietcombank, Agribank, VietinBank, Kiểm toán TLC, Tân cảng Sóng Thần, Terra Logistics và Hội Doanh nghiệp phường Tăng Nhơn Phú. Học kỳ này có chuỗi 5 buổi báo cáo thực tế với chuyên gia ngân hàng, kế toán, AI, hải quan và logistics.<br>${il('#kien-tap','Đọc bài về kiến tập, doanh nghiệp →')}`,
  sub:[{k:['bao cao thuc te','chuyen gia'],a:()=>{const xs=P.filter(p=>p.id.startsWith('bao-cao-thuc-te')).sort((a,b)=>pts(a)-pts(b));return `Chuỗi báo cáo thực tế học kỳ này:<ul>${xs.map(p=>`<li>${il('#bai-'+p.id,p.t)}</li>`).join('')}</ul>`}}],
  next:['Báo cáo thực tế','Sự kiện sắp tới','Đào tạo ngành gì?']},
 {id:'lanhdao',k:['giam doc','lanh dao','hieu truong','ban giam doc','pho giam doc','ai quan ly','hieu pho','phu trach'],
  a:T=>{const g=LEADERS[0],p=LEADERS[1];const one=x=>`<b>${esc(x.n)}</b>, ${esc(x.r)}: ${esc(x.s)}`;return (hasK(T,['pho giam doc','hieu pho'])&&!hasK(T,['ban giam doc','lanh dao'])?one(p):hasK(T,['ban giam doc','lanh dao','ai quan ly','phu trach'])?`Ban Giám đốc Phân hiệu:<ul><li>${one(g)}</li><li>${one(p)}</li></ul>`:`Giám đốc Phân hiệu là <b>${esc(g.n)}</b>. Phó Giám đốc là ${esc(p.n)}.`)+`<span class="src">Nguồn: ${xl(PH+'Ban-Giam-doc.html','trang Ban Giám đốc')}</span>`},
  next:['Phân hiệu có những phòng, khoa nào?','Phân hiệu thành lập khi nào?']},
 {id:'tochuc',k:['may khoa','bao nhieu khoa','may phong','nhung khoa','nhung phong','co cau','to chuc','phong ban','phong nao','khoa nao','cac khoa','bo may','phong dao tao','cong tac sinh vien','hanh chinh','khoa co ban','tai chinh kinh doanh','ke toan quan ly'],
  a:()=>`Theo Quyết định số 1750/QĐ-HVTC, Phân hiệu có <b>2 phòng và 3 khoa</b>:<ul>${UNITS.map(u=>`<li>${esc(u.n)}</li>`).join('')}</ul>Việc học vụ, công tác sinh viên do Phòng Đào tạo và Công tác sinh viên phụ trách. ${il('#cam-nang?muc=bo-may','Xem bộ máy →')}<span class="src">Nguồn: ${xl(PH+'gioi-thieu.html','trang Giới thiệu chung')}</span>`,next:['Ai là Giám đốc Phân hiệu?','Số điện thoại Phân hiệu']},
 {id:'sumenh',k:['su menh','tam nhin','gia tri cot loi','triet ly','slogan','khau hieu','dinh huong phat trien','muc tieu'],
  a:T=>{const pick=VALUES.filter(([a])=>hasK(T,[tokz(a).join(' ')]));return (pick.length?pick:VALUES).map(([a,b])=>`<b>${esc(a)}:</b> ${esc(b)}`).join('<br>')+`<span class="src">Nguồn: ${xl(PH+'gioi-thieu.html','trang Giới thiệu chung')}</span>`},next:['Phân hiệu thành lập khi nào?','Đào tạo ngành gì?']},
 {id:'ktx',k:['ky tuc xa','cho o','noi o','phong tro','o noi tru','luu tru'],a:()=>`Theo thông tin tuyển sinh năm 2026, Phân hiệu <b>đáp ứng 100% chỗ ở ký túc xá</b> cho sinh viên có nhu cầu. Sinh viên ở ký túc xá còn có phong trào ${il('#bai-chu-nhat-xanh-ky-tuc-xa','“Chủ nhật Xanh”')}. Điều kiện, mức phí và cách đăng ký, bạn hỏi Phân hiệu qua số ${telL()}.<span class="src">Nguồn: ${xl(PH+'x_44.html','website Phân hiệu')}</span>`,next:['Phân hiệu ở đâu?','Học phí bao nhiêu?']},
 {id:'thongbao',k:['thong bao','tin tu phan hieu','thong bao moi','co thong bao'],a:()=>`3 thông báo mới nhất của Phân hiệu:<ul>${NOTICES.filter(n=>n.k!=='Tin tức').slice(0,3).map(n=>`<li>${xl(n.u,n.t)} <small style="display:inline">(${esc(n.d)})</small></li>`).join('')}</ul>${il('#thong-bao','Xem tất cả thông báo →')}`,next:['Lịch thi','Sự kiện sắp tới']},
 {id:'suckhoe',k:['suc khoe','kham suc khoe','benh vien','y te','so cuu','bao hiem y te','bhyt','om','kham benh'],a:()=>`Phân hiệu hợp tác với <b>Bệnh viện Lê Văn Việt</b>: khám sức khỏe định kỳ, sơ cấp cứu tại trường, đăng ký khám chữa bệnh ban đầu và hướng dẫn kỹ năng sơ cứu cho sinh viên. Sinh viên CQ64 đã khám sức khỏe đầu khóa chiều 23/9/2026 ngay tại trường.<br>${il('#bai-hop-tac-benh-vien-le-van-viet','Đọc bài hợp tác →')}<span class="src">Nguồn: ${xl(PH+'x_57.html','website Phân hiệu')}</span>`,next:['Có ký túc xá không?','Học lái xe ở đâu?']},
 {id:'laixe',k:['hoc lai xe','hoc bang lai','lai xe','bang lai','giay phep lai xe','thi bang lai','o to','xe may','mo to'],a:()=>`Phân hiệu hợp tác với <b>Công ty Cổ phần Đào tạo Lái xe Thủ Đức</b> về đào tạo, học và thi sát hạch giấy phép lái xe mô tô, ô tô; sinh viên được tư vấn, hướng dẫn đăng ký. ${il('#bai-hop-tac-dao-tao-lai-xe-thu-duc','Đọc bài →')}<span class="src">Nguồn: ${xl(PH+'x_117.html','website Phân hiệu')}</span>`,next:['Khám sức khỏe ở đâu?','Sự kiện sắp tới']},
 {id:'tinhnguyen',k:['tinh nguyen','mua he xanh','chien dich','thien nguyen','thap sang','tu thien'],a:()=>`Chiến dịch Thanh niên tình nguyện hè 2026 của Học viện có 18 đội hình, 607 tình nguyện viên tại 11 tỉnh, thành phố, trong đó có công trình “Thắp sáng đường quê” ở Vĩnh Long. Đoàn Thanh niên – Hội Sinh viên Học viện đã phát động Chiến dịch Mùa Xuân 2027.<br>${il('#bai-tong-ket-tinh-nguyen-he-2026','Đọc bài tổng kết →')} · ${il('#bai-hoc-bong-thap-sang-duong-que','Thắp sáng đường quê →')}<span class="src">Nguồn: ${xl(PH+'x_148.html','website Phân hiệu')}</span>`,next:['Có những CLB nào?','Sự kiện sắp tới']},
 {id:'camnang',k:['cam nang','tan sinh vien','can biet','huong dan','moi vao','nam nhat'],a:()=>`Bạn mở ${il('#cam-nang','Cẩm nang sinh viên')}: ngành đào tạo, học phí, ký túc xá, bộ máy, mốc phát triển, liên kết nhanh và hỏi đáp, đều có nguồn. Tân sinh viên nên đọc thêm ${xl(PH+'x_70.html','cẩm nang nhập học Khóa 64 của Học viện')}.`,next:['Đào tạo ngành gì?','Có ký túc xá không?','Lịch thi']},
 {id:'thanhtich',k:['thanh tich','giai thuong','giai nhat','de tai','nghien cuu khoa hoc','cap bo'],a:()=>`Năm 2026, Học viện có 7 đề tài sinh viên vào vòng cấp Bộ và giành 1 giải Nhất, 3 giải Ba, 1 giải Khuyến khích (${il('#bai-nckh-cap-bo-2026','đọc bài')}). Ở Phân hiệu, bạn có thể tham gia CLB Sinh viên Nghiên cứu khoa học và ${il('#bai-hoi-thao-khsv-2026-2027','Hội thảo khoa học sinh viên 2026–2027')}.`,next:['Hạn nộp bài hội thảo?','CLB Nghiên cứu khoa học']},
 {id:'hocvu',k:['thi cuoi ky','cuoi ky','khi nao thi','thi het mon','thi hoc ky','thoi khoa bieu','lich hoc','lich thi','gio hoc','diem thi','xem diem','hoc lai','nghi hoc','giay xac nhan','the sinh vien','co van hoc tap','ke hoach hoc tap','thi ket thuc','hoc ky'],a:T=>{const ns=NOTICES.filter(n=>n.k==='Học vụ').slice(0,3);return `${hasK(T,['lich thi','thi ket thuc','hoc ky','ke hoach hoc tap','thi cuoi ky','cuoi ky','khi nao thi','thi het mon','thi hoc ky'])?'':'Thời khóa biểu, điểm và giấy xác nhận nằm trên hệ thống quản lý đào tạo riêng, trang này không có dữ liệu đó. '}Thông báo học vụ mới nhất trên website Phân hiệu:<ul>${ns.map(n=>`<li>${xl(n.u,n.t)} <small style="display:inline">(${esc(n.d)})</small></li>`).join('')}</ul>Cần hỏi thêm, bạn liên hệ Phòng Đào tạo và Công tác sinh viên hoặc gọi ${telL()}.`},next:['Thông báo mới','Số điện thoại Phân hiệu']},
 {id:'guibai',k:['gui bai','dang bai','viet bai','chia se bai','dong gop','gop y','cong tac vien','bao loi'],a:()=>`Bạn đăng nhập, rồi bấm <b>Gửi bài viết</b> và điền tiêu đề, chuyên mục, nội dung (ít nhất 200 ký tự). Ban biên tập duyệt xong sẽ đăng lên trang.<br><button class="link" type="button" data-open="submit">Gửi bài viết ngay</button>`,next:['Tạo tài khoản thế nào?','Trang này của ai?']},
 {id:'taikhoan',k:['tai khoan','dang nhap','dang ky tai khoan','tao tai khoan','quen mat khau','mat khau','dang xuat','~dang ky'],a:()=>`Tài khoản giúp bạn lưu bài, thả tim, bình luận, theo dõi CLB và gửi bài viết. Quên mật khẩu thì bấm “Quên mật khẩu?” trong khung đăng nhập.<br><button class="link" type="button" data-open="login">Đăng nhập</button> · <button class="link" type="button" data-open="signup">Tạo tài khoản</button>`,next:['Gửi bài viết thế nào?','Có những CLB nào?']},
 {id:'trangnay',k:['trang nay','website nay','web nay','ai lam','chinh thuc','nhom nao','du an'],a:()=>`Đây là dự án của nhóm sinh viên Phân hiệu, <b>không phải website chính thức</b> của Học viện Tài chính. Bài viết được ban biên tập tóm tắt từ website và fanpage của Phân hiệu, có ghi nguồn. ${il('#gioi-thieu','Tìm hiểu về dự án →')}`,next:['Gửi bài viết thế nào?','Website chính thức của Phân hiệu']},
 {id:'baiviet',k:['tom tat','bai nay','noi dung bai','bai lien quan','lien quan','bai tuong tu'],a:T=>{const p=curPost();if(!p)return `Bạn mở một bài viết rồi hỏi “tóm tắt bài này” hoặc “bài liên quan”, mình sẽ trả lời theo bài đó. Hoặc xem ${il('#bai-viet','bài viết mới')}.`;
  if(hasK(T,['lien quan','tuong tu'])){const r=relPosts(p,3);return `Bài liên quan tới “${esc(p.t)}”:<ul>${r.map(x=>`<li>${il('#bai-'+x.id,x.t)}</li>`).join('')}</ul>`}
  const hs=(p.body||'').split('\n').filter(l=>/^##\s/.test(l)).map(l=>l.replace(/^##\s*/,'')).slice(0,4);return `<b>Tóm tắt:</b> ${esc(p.s)}${hs.length?`<br>Bài gồm các ý: ${hs.map(esc).join(' · ')}.`:''}${p.src?`<span class="src">Nguồn bài gốc: ${xl(p.src,p.srcn||'website Phân hiệu')}</span>`:''}`},next:['Bài liên quan','Sự kiện sắp tới']},
 {id:'camon',k:['cam on','tuyet voi','hay qua','tot qua','ok','oke','duoc roi','hieu roi'],soft:1,a:()=>'Rất vui được giúp bạn! Cần gì cứ hỏi tiếp nhé.',next:['Sự kiện sắp tới','Cơ hội đang mở']}
];
const CSUG=['Đào tạo ngành gì?','Học phí bao nhiêu?','Có ký túc xá không?','Lịch thi','Sự kiện sắp tới','Có những CLB nào?','Phân hiệu ở đâu?'];
const curPost=()=>{const h=decodeURIComponent(location.hash.slice(1));return h.startsWith('bai-')?P.find(p=>'bai-'+p.id===h):null};
const relPosts=(p,n)=>{const tg=new Set(p.tags);return P.filter(x=>x!==p).map(x=>({x,s:x.tags.filter(t=>tg.has(t)).length*2+(x.cat===p.cat?1:0)})).sort((a,b)=>b.s-a.s||pts(b.x)-pts(a.x)).slice(0,n).map(r=>r.x)};
const FALLBACK=T=>{if(T&&T.length){const {hits}=runSearch(T.join(' '));const xs=hits.filter(h=>h.d.g!=='Trang'&&(h.tt||h.ph)).slice(0,3);if(xs.length)return{h:`Mình chưa có câu trả lời soạn sẵn, nhưng tìm thấy nội dung liên quan trên trang:<ul>${xs.map(h=>`<li>${h.d.ext?xl(h.d.h,h.d.t):il(h.d.h,h.d.t)} <small style="display:inline">(${esc(h.d.g)})</small></li>`).join('')}</ul>${il('#tim-kiem?q='+encodeURIComponent(T.join(' ')),'Xem tất cả kết quả tìm kiếm →')}`,next:['Đào tạo ngành gì?','Sự kiện sắp tới']}}return FALLBACK0()};
const FALLBACK0=()=>({h:`Mình chưa có thông tin chắc chắn cho câu này nên không đoán. Bạn thử hỏi ngắn hơn (ví dụ “học phí”, “CLB AI”, “tháng 11 có gì”), hoặc liên hệ Phân hiệu qua ${telL()}, ${xl(BR.fb,'fanpage')}.`,next:['Phân hiệu ở đâu?','Sự kiện sắp tới','Có những CLB nào?']});
const ctx={last:null};
const runQA=(x,T)=>{const subs=(x.sub||[]).filter(s=>match(T,s.k).s>0);return subs.length?subs.map(s=>s.a(T)).join('<br>'):x.a(T)};
const answer=q=>{const T=tokz(q);if(!T.length)return FALLBACK();const r=answer0(T);return r.soft?r:{...r,h:(r.hi?'Chào bạn! ':'')+r.h}};
const answer0=T=>{
 const sc=QA.map(x=>({x,...match(T,x.k)}));
 /* 1. CLB cụ thể */
 const c=clubOf(T);if(c){ctx.last={club:c};return{h:clubA(c),next:['Cách tham gia CLB?','Có những CLB nào?']}}
 /* 2. Ý định rõ ràng; câu hỏi gồm hai ý (ví dụ địa chỉ và số điện thoại) thì trả lời cả hai */
 const strong=sc.filter(r=>r.s>0).sort((a,b)=>b.s-a.s||b.w-a.w);
 const hi=strong.some(r=>r.x.id==='chao'),hard=strong.filter(r=>!r.x.soft),main=hard.length?hard:[];
 const sp=span(T);
 if(main.length&&!(sp&&main[0].x.id==='sukien')){const a=main[0],b=main.find(r=>r!==a&&[...r.cov].every(i=>!a.cov.has(i)));
  ctx.last=null;return{h:runQA(a.x,T)+(b?'<hr>'+runQA(b.x,T):''),next:a.x.next,soft:a.x.soft,hi:!a.x.soft&&strong.some(r=>r.x.id==='chao')}}
 /* 3. Khoảng thời gian: tuần này, tháng 12… */
 if(sp){const [lb,f,t]=sp,xs=EVENTS.filter(e=>e.d>=f&&e.d<=t).sort((a,b)=>a.d-b.d);
  return{hi,h:xs.length?`${lb[0].toUpperCase()+lb.slice(1)} có ${xs.length} hoạt động:${evList(xs)}${il('#lich','Mở lịch hoạt động →')}`:`${lb[0].toUpperCase()+lb.slice(1)} chưa có hoạt động nào được công bố.${upcoming().length?` Sắp tới:${evList(upcoming().slice(0,2))}`:''}`,next:['Sự kiện sắp tới','Cơ hội đang mở']}}
 /* 4. Hỏi tiếp về sự kiện vừa nói: "ở đâu?", "mấy giờ?" */
 const slot=slotOf(T);
 if(ctx.last&&slotOnly(T)){if(ctx.last.post)return{h:postA(ctx.last.post,slot||'when'),next:['Sự kiện sắp tới']};if(ctx.last.club)return{h:clubA(ctx.last.club),next:['Có những CLB nào?']}}
 /* 5. Bài viết, sự kiện cụ thể */
 const softCov=new Set(strong.filter(r=>r.x.soft).flatMap(r=>[...r.cov])),ps=findPosts(T.filter((_,i)=>!softCov.has(i)));
 if(ps.length&&(ps[0].hit>=2||ps[0].th>=1||!sc.some(r=>r.w>0))){ctx.last={post:ps[0].p};return{hi,h:postA(ps[0].p,slot,slot?[]:ps.slice(1).filter(x=>x.hit>=ps[0].hit&&x.sc>=ps[0].sc*.75).map(x=>x.p)),next:evOf(ps[0].p)?['Ở đâu?','Khi nào?','Sự kiện sắp tới']:['Sự kiện sắp tới','Bài viết mới']}}
 /* 6. Từ khóa yếu */
 const weak=sc.filter(r=>r.w>0).sort((a,b)=>b.w-a.w);
 if(weak.length){ctx.last=null;return{hi,h:runQA(weak[0].x,T),next:weak[0].x.next}}
 if(strong.length){const a=strong[0];return{h:runQA(a.x,T),next:a.x.next,soft:1}}
 return FALLBACK(T)};

/* ---- Giao diện ---- */
const chat=document.getElementById('bot'),cbtn=document.getElementById('botbtn'),clog=document.getElementById('botlog'),cform=document.getElementById('botform'),cq=document.getElementById('botq'),csug=document.getElementById('botsug'),nudge=document.getElementById('botnudge');
cbtn.insertAdjacentHTML('afterbegin',`<span class="cface">${mascot(34)}</span>`);
document.getElementById('botav').innerHTML=mascot(40);
const addMsg=(who,html,tools)=>{const row=document.createElement('div');row.className='crow '+who;const d=document.createElement('div');d.className='cmsg '+who;d.innerHTML=html+(tools?'<div class="cmeta"><button type="button" data-cp>Sao chép</button><button type="button" data-fb="1" aria-pressed="false">Hữu ích</button><button type="button" data-fb="0" aria-pressed="false">Chưa đúng</button></div>':'');
 if(who.startsWith('bot')&&!who.includes('wel'))row.innerHTML=`<span class="cav">${mascot(28)}</span>`;row.appendChild(d);clog.appendChild(row);clog.scrollTop=clog.scrollHeight;return row};
const drawSug=xs=>{csug.innerHTML=(xs||CSUG).map(t=>`<button type="button" data-cs="${esc(t)}">${esc(t)}</button>`).join('')};
const TOPICS={'Tuyển sinh':['Đào tạo ngành gì?','Học phí bao nhiêu?','Mã xét tuyển các ngành','Chỉ tiêu năm 2026','Phương thức xét tuyển','Nộp hồ sơ ở đâu?'],'Học tập':['Lịch thi','Thông báo mới','Phân hiệu có những phòng, khoa nào?','Có đào tạo thạc sĩ không?'],'Hoạt động':['Sự kiện sắp tới','Cơ hội đang mở','Có những CLB nào?','Tình nguyện','Báo cáo thực tế'],'Đời sống':['Có ký túc xá không?','Khám sức khỏe ở đâu?','Học lái xe ở đâu?','Phân hiệu ở đâu?'],'Về Phân hiệu':['Phân hiệu thành lập khi nào?','Ai là Giám đốc Phân hiệu?','Sứ mệnh, giá trị cốt lõi','Số điện thoại Phân hiệu']};
const CHK='svtt-chat';const saveChat=()=>{try{sessionStorage.setItem(CHK,JSON.stringify({h:clog.innerHTML.slice(-60000),s:csug.innerHTML}))}catch(e){}};
const welcome=()=>{clog.innerHTML='';ctx.last=null;try{sessionStorage.removeItem(CHK)}catch(e){}const p=curPost();addMsg('bot wel',`<div class="cwel">${mascotFull(84)}<div><b>Chào bạn!</b> Mình là trợ lý hỏi đáp của trang. Hỏi mình về ngành học, học phí, ký túc xá, lịch thi, CLB hay sự kiện. Câu trả lời lấy từ thông tin chính thức và có ghi nguồn.</div></div><div class="ctopics" role="group" aria-label="Chủ đề">${Object.keys(TOPICS).map(t=>`<button type="button" data-topic="${esc(t)}">${esc(t)}</button>`).join('')}</div>`);drawSug(p?['Tóm tắt bài này','Bài liên quan',...CSUG.slice(0,4)]:CSUG)};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ask=q=>{q=String(q||'').trim().slice(0,300);if(!q)return;addMsg('me',esc(q));const ty=addMsg('bot typing','<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr-only">Trợ lý đang trả lời</span>');
 setTimeout(()=>{ty.remove();let r;try{r=answer(q)}catch(e){r={h:'Xin lỗi, mình gặp lỗi khi tìm câu trả lời. Bạn thử lại nhé.'}}addMsg('bot',r.h,true);drawSug((r.next&&r.next.length?r.next:CSUG).filter(t=>norm(t).replace(/[^a-z0-9]/g,'')!==norm(q).replace(/[^a-z0-9]/g,'')))},RM?0:380);setTimeout(saveChat,RM?10:400)};
const openChat=()=>{if(nudge)nudge.hidden=true;if(!clog.childElementCount){let sv=null;try{sv=JSON.parse(sessionStorage.getItem(CHK))}catch(e){}if(sv&&sv.h){clog.innerHTML=sv.h;csug.innerHTML=sv.s||'';clog.querySelectorAll('.typing').forEach(x=>x.remove());setTimeout(()=>{clog.scrollTop=clog.scrollHeight},30)}else welcome()}
 chat.hidden=false;requestAnimationFrame(()=>chat.classList.add('show'));cbtn.setAttribute('aria-expanded','true');setTimeout(()=>cq.focus(),60)};
const closeChat=back=>{chat.classList.remove('show');cbtn.setAttribute('aria-expanded','false');setTimeout(()=>{if(!chat.classList.contains('show'))chat.hidden=true},220);if(back)cbtn.focus()};
const chatOpen=()=>chat.classList.contains('show');
cbtn.addEventListener('click',()=>chatOpen()?closeChat(true):openChat());
document.getElementById('botclose').addEventListener('click',()=>closeChat(true));
document.getElementById('botreset').addEventListener('click',()=>{welcome();cq.focus()});
cform.addEventListener('submit',e=>{e.preventDefault();ask(cq.value);cq.value=''});
/* Nhập bằng giọng nói (nếu trình duyệt hỗ trợ), nhận tiếng Việt, xử lý ngay trên máy */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){const mic=document.createElement('button');mic.type='button';mic.className='mic';mic.setAttribute('aria-label','Hỏi bằng giọng nói');mic.setAttribute('aria-pressed','false');mic.title='Hỏi bằng giọng nói';mic.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
 cform.insertBefore(mic,cform.querySelector('button[type=submit]'));let rec=null;
 mic.addEventListener('click',()=>{if(rec){rec.stop();return}rec=new SR();rec.lang='vi-VN';rec.interimResults=true;mic.setAttribute('aria-pressed','true');cq.placeholder='Đang nghe…';
  rec.onresult=ev=>{const r=[...ev.results].map(x=>x[0].transcript).join(' ');cq.value=r;if(ev.results[ev.results.length-1].isFinal){ask(r);cq.value=''}};
  rec.onerror=ev=>{if(ev.error==='not-allowed')toast('Bạn chưa cho phép dùng micro.')};
  rec.onend=()=>{rec=null;mic.setAttribute('aria-pressed','false');cq.placeholder='Nhập câu hỏi, ví dụ: Học phí bao nhiêu?'};try{rec.start()}catch(e){rec=null;mic.setAttribute('aria-pressed','false')}})}
chat.addEventListener('click',e=>{const s=e.target.closest('[data-cs]');if(s){ask(s.dataset.cs);return}
 const tp=e.target.closest('[data-topic]');if(tp){drawSug(TOPICS[tp.dataset.topic]);tp.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===tp));const f=csug.querySelector('button');if(f)f.focus();return}
 const cp=e.target.closest('[data-cp]');if(cp){const m=cp.closest('.cmsg').cloneNode(true);m.querySelectorAll('.cmeta').forEach(x=>x.remove());const t=m.innerText.trim();if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{cp.textContent='Đã chép';setTimeout(()=>{cp.textContent='Sao chép'},1600)},()=>toast('Không sao chép được.'));return}
 const fb=e.target.closest('[data-fb]');if(fb){const box=fb.parentElement;box.querySelectorAll('[data-fb]').forEach(b=>b.setAttribute('aria-pressed',b===fb));const n=store.get('svtt-chat-fb',{up:0,down:0});n[fb.dataset.fb==='1'?'up':'down']++;store.set('svtt-chat-fb',n);
  if(fb.dataset.fb==='0'){const prev=fb.closest('.crow').previousElementSibling,q=prev&&prev.classList.contains('me')?prev.innerText.trim():'';addMsg('bot',`Cảm ơn bạn đã góp ý. Bạn thử ${q?il('#tim-kiem?q='+encodeURIComponent(q),'tìm “'+q.slice(0,40)+'” trên toàn trang'):il('#tim-kiem','tìm trên toàn trang')}, hoặc liên hệ Phân hiệu qua ${telL()}. Thông tin chính thức luôn ở ${xl(BR.web,'website Phân hiệu')}.`)}else toast('Cảm ơn bạn!');saveChat();return}
 if(e.target.closest('[data-open]'))closeChat(false);
 else if(e.target.closest('a[href^="#"]')&&innerWidth<700)closeChat(false)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-bot]');if(!b)return;e.preventDefault();openChat();if(b.dataset.bot)ask(b.dataset.bot)});
/* Lời chào nhỏ cạnh nút, một lần mỗi phiên, chỉ trên màn hình rộng */
if(nudge&&innerWidth>=700&&!sessionStorage.getItem('svtt_nudge')){setTimeout(()=>{if(chatOpen()||document.querySelector('.modal.show'))return;nudge.hidden=false;sessionStorage.setItem('svtt_nudge','1');setTimeout(()=>{nudge.hidden=true},9000)},6000)}
if(nudge)nudge.addEventListener('click',()=>openChat());

/* ===== Bấm chuột, bàn phím toàn trang ===== */
document.addEventListener('click',e=>{const t=e.target;
 if(!t.closest('#menu'))closeDrops();
 const o=t.closest('[data-open]');if(o){e.preventDefault();openForm(o.dataset.open);return}
 if(t.closest('[data-close]')||t===modal){closeModal();return}
 if(t===sov){closeSearch();return}
 if(admClick(t))return;
 const r=t.closest('[data-reg]');if(r){doReg(r.dataset.reg);return}
 const sv=t.closest('[data-save]');if(sv){const id=sv.dataset.save,on=!getSaved().includes(id);sv.disabled=true;
  setSaved(id,on).then(()=>{sv.setAttribute('aria-pressed',on);sv.querySelector('span').textContent=on?'Đã lưu':'Lưu bài';sv.classList.remove('pop');void sv.offsetWidth;sv.classList.add('pop');toast(on?'Đã lưu bài. Xem lại trong Trang cá nhân.':'Đã bỏ lưu bài viết.')},err=>toast(viErr(err))).finally(()=>{sv.disabled=false});return}
 const sh=t.closest('[data-share]');if(sh){const p=P.find(x=>x.id===sh.dataset.share),url=location.origin+location.pathname+'#bai-'+p.id;
  if(navigator.share)navigator.share({title:p.t,text:p.s,url}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast('Đã sao chép link bài viết.'),()=>toast(url));else toast(url);return}
 const tc=t.closest('[data-tocm]');if(tc){const c=document.getElementById('cmts');if(c){c.scrollIntoView({behavior:'smooth',block:'start'});const ta=document.getElementById('cbody');if(ta)setTimeout(()=>ta.focus({preventScroll:true}),450)}return}
 const ic=t.closest('[data-ics]');if(ic){dlIcs(ic.dataset.ics);return}
 const fo=t.closest('[data-follow]');if(fo){const id=fo.dataset.follow,on=!getFollow().includes(id),c=CLUBS.find(x=>x.id===id);fo.disabled=true;
  setFollow(id,on).then(()=>{const el=document.querySelector(`[data-cid="${id}"]`);if(el)el.outerHTML=clubCard(c);const nb=document.querySelector(`[data-follow="${id}"]`);if(nb)nb.focus();toast(on?'Đang theo dõi '+c.n+'.':'Đã bỏ theo dõi '+c.n+'.')},err=>{fo.disabled=false;toast(viErr(err))});return}
 const gs=t.closest('[data-gs]');if(gs){openSearch(gs.dataset.gs);return}
 if(t.closest('[data-search]')){openSearch();return}
 if(t.closest('[data-clear]')){state.q='';state.cat=state.lock?state.cat:'all';const q=document.getElementById('q');if(q)q.value='';drawList();return}
 const cm=t.closest('[data-cm]');if(cm){const d=+cm.dataset.cm;calM=d?new Date(calM.getFullYear(),calM.getMonth()+d,1):new Date(today.getFullYear(),today.getMonth(),1);calSel=d?null:today;drawCal();return}
 const dy=t.closest('[data-day]');if(dy){const d=new Date(calM.getFullYear(),calM.getMonth(),+dy.dataset.day);calSel=calSel&&same(calSel,d)?null:d;drawCal();const b=document.querySelector(`[data-day="${dy.dataset.day}"]`);if(b)b.focus();return}
 if(t.closest('[data-unsel]')){calSel=null;drawCal();return}
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&chatOpen()&&!modal.classList.contains('show')&&!sov.classList.contains('show')){closeChat(true);return}
 if(e.key==='Escape'&&!modal.classList.contains('show')&&!sov.classList.contains('show')){const ae=document.activeElement,li=ae&&ae.closest?ae.closest('#menu>li'):null;
  if(menu.classList.contains('show')&&getComputedStyle(burger).display!=='none'){closeDrops();menu.classList.remove('show');burger.setAttribute('aria-expanded','false');burger.focus();return}
  if(li){closeDrops();li.firstElementChild.focus();return}}
 if(e.key==='Escape'){if(sov.classList.contains('show'))closeSearch();else closeModal();closeDrops();return}
 if(e.key==='Tab'){if(modal.classList.contains('show'))trap(modal,e);else if(sov.classList.contains('show'))trap(sov,e);return}
 const typing=/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'');
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')||(e.key==='/'&&!typing)){e.preventDefault();openSearch()}
});
document.getElementById('skip').addEventListener('click',()=>{const h=app.querySelector('h1')||app;h.tabIndex=-1;h.focus()});

function drawTick(){const el=document.getElementById('tk');if(!el)return;const it=(p,h)=>`<a href="#bai-${p.id}"${h?' tabindex="-1" aria-hidden="true"':''}><i>${esc(p.d.slice(0,5))}</i>${esc(p.t)}</a>`,xs=byNew.slice(0,6);el.innerHTML=xs.map(p=>it(p)).join('')+xs.map(p=>it(p,1)).join('');requestAnimationFrame(()=>el.style.setProperty('--tkd',Math.max(30,Math.round(el.scrollWidth/2/48))+'s'))}
{const b=document.getElementById('tkp'),tk=document.querySelector('.tk');if(b&&tk)b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);tk.classList.toggle('paused',on);b.setAttribute('aria-label',on?'Chạy tiếp dòng tin':'Tạm dừng dòng tin');b.title=on?'Chạy tiếp':'Tạm dừng'})}
drawTick();
const CK='svtt-aof-hvtc-visits',CAPI='https://countapi.mileshilliard.com/api/v1/';let visits=null,vSrc='';let sbOk;const sbReady=new Promise(r=>sbOk=r);
const showVisits=n=>{const el=document.getElementById('visits');const txt=Number(n).toLocaleString('vi-VN');el.hidden=false;if(visits!==null&&n!==visits){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}el.textContent=txt+' lượt truy cập';document.querySelectorAll('.vnum').forEach(v=>v.textContent=txt);visits=n};
/* Bộ đếm lượt truy cập: ưu tiên Supabase (supabase/v16.sql); nếu máy chủ chưa có hàm site_visit thì dùng countapi như cũ.
   Lần đầu chạy trên Supabase, số cũ từ countapi được chuyển sang một lần để không mất lượt đã đếm. */
const capi=async hit=>{try{const r=await fetch(CAPI+(hit?'hit/':'get/')+CK);if(!r.ok)return null;const j=await r.json();const n=parseInt(j.value,10);return isNaN(n)?null:n}catch(e){return null}};
const sbVisit=async(hit,seed)=>{const r=await sb.rpc('site_visit',seed==null?{p_hit:hit}:{p_hit:hit,p_seed:seed});if(r.error)throw r.error;return r.data==null?null:+r.data};
const getVisits=async hit=>{const cl=await sbReady;let n=null;
 if(cl&&vSrc!=='capi'){try{n=await sbVisit(false);if(n==null){const seed=await capi(false);n=await sbVisit(hit,seed==null?0:seed)}else if(hit)n=await sbVisit(true);vSrc='sb'}catch(e){vSrc='capi'}}
 if(vSrc!=='sb')n=await capi(hit);
 if(n!=null)showVisits(n)};
{let first=true;try{first=!sessionStorage.getItem('svtt-seen');sessionStorage.setItem('svtt-seen','1')}catch(e){}
 getVisits(first&&/github\.io$/.test(location.hostname));setInterval(()=>{if(!document.hidden)getVisits(false)},60000)}
const toastEl=document.getElementById('toast');let tt;
const toast=m=>{toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('show'),3600)};
/* ===== Dữ liệu trên máy chủ (Supabase) ===== */
const getSubs=()=>CLOUD.on?CLOUD.subs:store.get(uk('subs'),[]);
let userReady=Promise.resolve();
const waitUser=async()=>{if(me&&CLOUD.loading)await userReady};
const rerender=()=>{if(modal.classList.contains('show')||app.querySelector('form[data-keep],[data-playing]'))return;const a=document.activeElement;if(a&&app.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;const y=scrollY;route(true);scrollTo(0,y)};
/* ngày đăng hiển thị theo giờ Việt Nam, dù người xem ở múi giờ nào */
const vnDay=x=>{const d=new Date(Date.parse(x)+7*36e5);return p2(d.getUTCDate())+'/'+p2(d.getUTCMonth()+1)+'/'+d.getUTCFullYear()};
const mapPost=r=>({id:r.id,cat:r.cat,t:r.title,s:r.summary,d:vnDay(r.created_at),ts:Date.parse(r.created_at),a:r.author||'Ban biên tập',v:r.views||0,lk:r.likes||0,cm:r.comments||0,tags:r.tags||[],body:r.body,cover:r.cover_url||pimg(r.id),src:r.source_url||'',srcn:r.source_name||'',subId:r.submission_id,db:true});
/* Máy chủ đã chạy v13 (có cột likes): bảng posts là nguồn chính, bỏ bản dựng sẵn. Chưa chạy: giữ bản dựng sẵn và ghép thêm bài trên máy chủ. */
const mergePosts=rows=>{const full=rows.length>0&&'likes' in rows[0],ids=new Set(rows.map(r=>r.id));for(let i=P.length-1;i>=0;i--)if((full&&!P[i].nw)||P[i].db||ids.has(P[i].id))P.splice(i,1);P.unshift(...rows.map(mapPost));if(full)CLOUD.social=true;reindex()};
const loadPublic=async quiet=>{if(!sb)return;try{
 const [c,p]=await Promise.all([sb.rpc('opp_counts'),sb.from('posts').select('*').eq('published',true).order('created_at',{ascending:false}).limit(300)]);
 if(!c.error&&Array.isArray(c.data)){CLOUD.counts=Object.fromEntries(c.data.map(r=>[r.opp_id,+r.n]));CLOUD.countsOk=true}
 if(!p.error&&Array.isArray(p.data))mergePosts(p.data)}catch(e){}
 CLOUD.postsOk=true;if(!quiet)rerender()};
const migrateLocal=async()=>{const lr=store.get(uk('reg'),{}),ls=[...new Set([...store.get(uk('saved'),[]),...store.get('svtt-saved-guest',[])])],lf=[...new Set([...store.get(uk('follow'),[]),...store.get('svtt-follow-guest',[])])],lsub=store.get(uk('subs'),[]);
 const jobs=[];
 Object.keys(lr).filter(id=>!CLOUD.reg[id]&&OPP.some(o=>o.id===id&&left(o.d)>=0)).forEach(id=>jobs.push(sb.from('registrations').insert({opp_id:id}).then(r=>{if(!r.error){CLOUD.reg[id]=lr[id];if(CLOUD.countsOk)CLOUD.counts[id]=(CLOUD.counts[id]||0)+1}})));
 ls.filter(id=>!CLOUD.saved.includes(id)).forEach(id=>jobs.push(sb.from('saved_posts').insert({post_id:id}).then(r=>{if(!r.error)CLOUD.saved.push(id)})));
 lf.filter(id=>!CLOUD.follow.includes(id)).forEach(id=>jobs.push(sb.from('follows').insert({club_id:id}).then(r=>{if(!r.error)CLOUD.follow.push(id)})));
 lsub.filter(x=>x&&x.body&&x.body.length>=200&&x.t&&x.t.length>=5).forEach(x=>jobs.push(sb.from('submissions').insert({title:x.t.slice(0,160),cat:x.cat,body:x.body.slice(0,20000),img_url:/^https:\/\//.test(x.img||'')?x.img:null}).select('id,title,cat,status,review_note,created_at').single().then(r=>{if(!r.error)CLOUD.subs.unshift(r.data)})));
 if(!jobs.length)return;await Promise.all(jobs);
 [uk('reg'),uk('saved'),uk('follow'),uk('subs'),'svtt-saved-guest','svtt-follow-guest'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}})};
let loadSeq=0;
const loadUser=async()=>{const seq=++loadSeq;Object.assign(CLOUD,{on:false,admin:false,reg:{},saved:[],follow:[],subs:[],likes:[],likesOk:false});paintAdmin();
 if(!sb||!me){CLOUD.loading=false;return}CLOUD.loading=true;const uid=me.id;
 try{const [r,s,f,sub,ad,lq]=await Promise.all([sb.from('registrations').select('opp_id,created_at').eq('user_id',uid),sb.from('saved_posts').select('post_id'),sb.from('follows').select('club_id'),sb.from('submissions').select('id,title,cat,status,review_note,created_at').eq('user_id',uid).order('created_at',{ascending:false}),sb.from('admins').select('user_id').eq('user_id',uid),sb.from('post_likes').select('post_id').eq('user_id',uid)]);
  const err=r.error||s.error||f.error||sub.error;if(err)throw err;if(seq!==loadSeq)return;
  CLOUD.reg=Object.fromEntries(r.data.map(x=>[x.opp_id,Date.parse(x.created_at)]));CLOUD.saved=s.data.map(x=>x.post_id);CLOUD.follow=f.data.map(x=>x.club_id);CLOUD.subs=sub.data;CLOUD.admin=!ad.error&&ad.data.length>0;CLOUD.on=true;if(!lq.error){CLOUD.likes=lq.data.map(x=>x.post_id);CLOUD.likesOk=true;CLOUD.social=true}
  await migrateLocal()}catch(e){console.warn('Chưa kết nối được bảng dữ liệu, tạm lưu trên trình duyệt:',e&&e.message)}
 if(seq===loadSeq){CLOUD.loading=false;paintAdmin();rerender()}};
const paintAdmin=()=>{const a=document.getElementById('adminLink');if(a)a.hidden=!(me&&CLOUD.admin)};
const setSaved=async(id,on)=>{await waitUser();if(CLOUD.on){const{error}=await(on?sb.from('saved_posts').insert({post_id:id}):sb.from('saved_posts').delete().eq('post_id',id).eq('user_id',me.id));if(error&&error.code!=='23505')throw error;CLOUD.saved=on?[...new Set([...CLOUD.saved,id])]:CLOUD.saved.filter(x=>x!==id)}else{const s=getSaved();store.set(uk('saved'),on?[...new Set([...s,id])]:s.filter(x=>x!==id))}};
const setFollow=async(id,on)=>{await waitUser();if(CLOUD.on){const{error}=await(on?sb.from('follows').insert({club_id:id}):sb.from('follows').delete().eq('club_id',id).eq('user_id',me.id));if(error&&error.code!=='23505')throw error;CLOUD.follow=on?[...new Set([...CLOUD.follow,id])]:CLOUD.follow.filter(x=>x!==id)}else{const f=getFollow();store.set(uk('follow'),on?[...new Set([...f,id])]:f.filter(x=>x!==id))}};
const bumpView=p=>{if(!p.db||!sb)return;const k='svtt-v-'+p.id;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){}sb.rpc('bump_view',{p_id:p.id}).then(r=>{if(!r.error)p.v++},()=>{})};
/* Định dạng nhẹ: dòng "## " là tiêu đề, "- " là danh sách, "> " là trích dẫn, dòng trống ngắt đoạn.
   Tiêu đề và danh sách có thể nằm ngay dưới nhau, không cần dòng trống. */
const renderBody=src=>{const out=[];
 String(src||'').replace(/\r/g,'').split(/\n{2,}/).forEach(b=>{let cur=null;
  const flush=()=>{if(!cur)return;const xs=cur.xs;
   out.push(cur.k==='ul'?`<ul>${xs.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>`:cur.k==='q'?`<blockquote>${xs.map(esc).join('<br>')}</blockquote>`:`<p>${xs.map(esc).join('<br>')}</p>`);cur=null};
  b.split('\n').map(l=>l.trim()).filter(Boolean).forEach(l=>{
   if(/^#{2,3}\s/.test(l)){flush();out.push(`<h2>${esc(l.replace(/^#{2,3}\s*/,''))}</h2>`);return}
   const k=/^[-*]\s/.test(l)?'ul':/^>\s?/.test(l)?'q':'p',t=k==='ul'?l.replace(/^[-*]\s*/,''):k==='q'?l.replace(/^>\s?/,''):l;
   if(!cur||cur.k!==k){flush();cur={k,xs:[]}}cur.xs.push(t)});
  flush()});
 return out.join('')};
/* ===== Thả tim và bình luận ===== */
let pendingLike=null,cmSeq=0;const CDRAFT={};
const isLiked=id=>CLOUD.likesOk?CLOUD.likes.includes(id):!!likes[id];
const getLiked=()=>CLOUD.likesOk?CLOUD.likes:Object.keys(likes).filter(k=>likes[k]);
const paintLike=(b,p,on)=>{if(!b||!b.isConnected)return;b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Đã thích':'Thích';const c=b.querySelector('.lc');if(c)c.textContent=p.lk||''};
const likePop=b=>{if(!b)return;b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');const pl=document.createElement('span');pl.className='plus';pl.textContent='+1';b.appendChild(pl);setTimeout(()=>pl.remove(),850)};
const likePost=async(p,b,force)=>{
 if(sb&&CLOUD.social&&!(p.nw&&!p.db)){
  if(!me){pendingLike=p.id;openForm('login');say('Đăng nhập để thả tim cho bài viết. Chưa có tài khoản? Bấm Đăng ký ở dưới.');return false}
  await waitUser();if(!CLOUD.likesOk){toast('Chưa kết nối được máy chủ. Vui lòng thử lại sau.');return false}
  const was=CLOUD.likes.includes(p.id),on=force?true:!was;if(on===was)return false;
  if(b)b.disabled=true;CLOUD.likes=on?[...CLOUD.likes,p.id]:CLOUD.likes.filter(x=>x!==p.id);p.lk=Math.max(0,(p.lk||0)+(on?1:-1));paintLike(b,p,on);if(on)likePop(b);
  const{error}=await(on?sb.from('post_likes').insert({post_id:p.id}):sb.from('post_likes').delete().eq('post_id',p.id).eq('user_id',me.id));
  if(b)b.disabled=false;
  if(error&&error.code==='23505'){p.lk=Math.max(0,p.lk-1);paintLike(b,p,true);return true}
  if(error){CLOUD.likes=was?[...CLOUD.likes,p.id]:CLOUD.likes.filter(x=>x!==p.id);p.lk=Math.max(0,p.lk+(on?-1:1));paintLike(b,p,was);toast(viErr(error));return false}
  return true}
 likes[p.id]=force?true:!likes[p.id];store.set('sv-likes',likes);paintLike(b,p,likes[p.id]);if(likes[p.id])likePop(b);return true};
const ago=s=>{const t=Date.parse(s),d=Math.max(0,(Date.now()-t)/1000);return d<60?'vừa xong':d<3600?Math.floor(d/60)+' phút trước':d<86400?Math.floor(d/3600)+' giờ trước':d<7*86400?Math.floor(d/86400)+' ngày trước':vn(new Date(t))};
const cmItem=c=>{const mine=!!me&&c.user_id===me.id,can=mine||CLOUD.admin,n=c.author_name||'Sinh viên';
 return `<li class="cm" id="cm-${c.id}"><span class="cav" aria-hidden="true">${esc(initials(n))}</span><div class="cbd"><div class="chd"><b>${esc(n)}</b>${mine?'<span class="you">Bạn</span>':''}<time datetime="${esc(c.created_at)}" title="${fmtDT(c.created_at)}">${ago(c.created_at)}</time>${can?`<button class="chip danger" type="button" data-cdel="${c.id}" aria-label="Xóa bình luận của ${esc(n)}">Xóa</button>`:''}</div><p>${esc(c.body)}</p></div></li>`};
const drawCmts=(p,xs)=>{const box=document.getElementById('cmt-box');if(!box)return;p.cm=xs.length;
 const n=document.getElementById('cmt-n');if(n)n.textContent=xs.length?' ('+xs.length+')':'';const cc=document.getElementById('cmc');if(cc)cc.textContent=xs.length||'';
 const dr=CDRAFT[p.id]||'';
 box.innerHTML=(me?`<form class="cform" id="cform" novalidate><label for="cbody" class="sr-only">Viết bình luận</label><div class="crow1"><span class="cav" aria-hidden="true">${esc(initials(nameOf(me)))}</span><textarea id="cbody" rows="3" maxlength="1000" placeholder="Chia sẻ cảm nhận hoặc câu hỏi của bạn về hoạt động này…">${esc(dr)}</textarea></div><div class="crow2"><small id="ccount">${dr.length}/1000</small><button class="btn sm fill" type="submit">Gửi bình luận</button></div><p class="emsg" id="cmsg" role="alert" hidden></p></form>`
  :`<div class="clogin"><p>Đăng nhập để bình luận và thả tim cho bài viết.</p><div class="row"><button class="btn sm fill" type="button" data-open="login">Đăng nhập</button><button class="btn sm" type="button" data-open="signup">Tạo tài khoản</button></div></div>`)
  +(xs.length?`<ol class="clist">${xs.map(cmItem).join('')}</ol>`:'<p class="muted cnone">Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ cảm nhận.</p>');
 box.querySelectorAll('[data-cdel]').forEach(b=>b.addEventListener('click',async()=>{if(!armed(b))return;b.disabled=true;const id=+b.dataset.cdel;
  const{data,error}=await sb.from('comments').delete().eq('id',id).select('id');if(error||!data||!data.length){b.disabled=false;toast(error?viErr(error):'Không xóa được bình luận này.');return}
  const i=xs.findIndex(c=>c.id===id);if(i>=0)xs.splice(i,1);drawCmts(p,xs);toast('Đã xóa bình luận.')}));
 const f=document.getElementById('cform');if(!f)return;const ta=document.getElementById('cbody'),cnt=document.getElementById('ccount');
 ta.addEventListener('input',()=>{CDRAFT[p.id]=ta.value;cnt.textContent=ta.value.length+'/1000'});
 f.addEventListener('submit',async e=>{e.preventDefault();const m=document.getElementById('cmsg');m.hidden=true;const body=ta.value.trim();
  if(!body){m.textContent='Bạn chưa nhập nội dung bình luận.';m.hidden=false;ta.focus();return}
  busy(f,true);try{const{data,error}=await sb.from('comments').insert({post_id:p.id,body}).select('id,user_id,author_name,body,created_at').single();if(error)throw error;
   CDRAFT[p.id]='';xs.push(data);drawCmts(p,xs);const li=document.getElementById('cm-'+data.id);if(li)li.classList.add('new');toast('Đã đăng bình luận.')}
  catch(err){busy(f,false);m.textContent=viErr(err);m.hidden=false;ta.focus()}})};
const loadCmts=async p=>{const box=document.getElementById('cmt-box');if(!box)return;const s=++cmSeq;
 if(p.nw&&!p.db){box.innerHTML='<p class="muted">Bình luận cho bài mới sẽ mở khi ban biên tập đồng bộ bài lên máy chủ. Bạn vẫn có thể lưu bài và chia sẻ.</p>';return}
 if(!sb){if(CLOUD.postsOk)box.innerHTML='<p class="muted">Chưa kết nối được máy chủ nên chưa xem được bình luận. Hãy tải lại trang.</p>';return}
 const{data,error}=await sb.from('comments').select('id,user_id,author_name,body,created_at').eq('post_id',p.id).order('created_at',{ascending:true}).limit(300);
 if(s!==cmSeq||!box.isConnected)return;
 if(error){box.innerHTML=`<p class="muted">${/PGRST205|42P01|schema cache/.test((error.code||'')+' '+(error.message||''))?'Chức năng bình luận sắp ra mắt, bạn quay lại sau nhé.':esc(viErr(error))}</p>`;return}
 CLOUD.social=true;drawCmts(p,data)};
/* ===== Đăng nhập / Đăng ký (Supabase Auth) ===== */
const SB_URL='https://edpszedpvnfozrjluree.supabase.co', SB_KEY='sb_publishable_dvDVLbCClmrwUKuTcWWM1w_vNVyClZN';
const AUTH_H=/access_token=|error_description=|[?&#]error=/.test(location.hash)?location.hash:'';
if(AUTH_H)try{sessionStorage.setItem('svtt-h',AUTH_H)}catch(e){}
let sb=null;
const say=(t,err)=>{msg.textContent=t;msg.className='msg'+(err?' err':'');msg.style.display='block'};
const VI={'Invalid login credentials':'Email hoặc mật khẩu không đúng.','Email not confirmed':'Bạn chưa xác nhận email. Hãy mở hộp thư và bấm link xác nhận.','User already registered':'Email này đã có tài khoản. Hãy đăng nhập.','Password should be at least 6 characters':'Mật khẩu cần ít nhất 6 ký tự.','Unable to validate email address: invalid format':'Email không hợp lệ.','New password should be different from the old password.':'Mật khẩu mới phải khác mật khẩu cũ.','Link ảnh cần bắt đầu bằng https://':'Link ảnh cần bắt đầu bằng https://','Bạn gửi bình luận quá nhanh. Vui lòng đợi vài giây.':'Bạn gửi bình luận quá nhanh. Vui lòng đợi vài giây.'};
const viErr=e=>{const m=(e&&e.message)||'',c=e&&e.code;if(VI[m])return VI[m];if(c==='23514'&&/cat_check/.test(m))return 'Chuyên mục Đời sống sinh viên đang được cập nhật trên máy chủ. Bạn chọn tạm chuyên mục khác, ban biên tập sẽ chuyển lại khi duyệt.';if(c==='23514'||c==='22001')return 'Dữ liệu chưa hợp lệ (độ dài hoặc định dạng). Vui lòng kiểm tra lại.';if(c==='42501'||/row-level security|permission denied|Không có quyền/i.test(m))return 'Bạn không có quyền thực hiện thao tác này.';if(/JWT expired|invalid JWT/i.test(m))return 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.';if(c==='42P01'||c==='PGRST205'||c==='PGRST202'||/schema cache/i.test(m))return 'Máy chủ chưa được cài đặt bảng dữ liệu.';if(/rate limit|security purposes/i.test(m))return 'Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.';if(/fetch|network/i.test(m))return 'Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.';return 'Có lỗi xảy ra: '+m};
const REDIR=location.origin+location.pathname;
const paintUser=u=>{const was=me?me.id:null;me=u||null;document.getElementById('guest').hidden=!!me;document.getElementById('user').hidden=!me;
 const w=document.getElementById('who');w.textContent=me?nameOf(me):'';document.getElementById('uav').textContent=me?initials(nameOf(me)):'';
 if((me?me.id:null)!==was){userReady=loadUser();const y=scrollY;route(true);scrollTo(0,y)}};
const busy=(f,on)=>{const b=f.querySelector('[type=submit]');b.disabled=on;b.classList.toggle('wait',on);if(on){b.dataset.t=b.textContent;b.textContent='Đang xử lý...'}else if(b.dataset.t)b.textContent=b.dataset.t};
const v=id=>document.getElementById(id).value.trim();
const afterLogin=()=>{if(pendingLike){const id=pendingLike;pendingLike=null;setTimeout(async()=>{await waitUser();const p=P.find(x=>x.id===id);if(p&&await likePost(p,document.getElementById('like'),true))toast('Đã thả tim cho bài viết.')},300)}if(pendingReg){const id=pendingReg;pendingReg=null;setTimeout(()=>doReg(id),250)}if(pendingSubmit){pendingSubmit=false;setTimeout(()=>openForm('submit'),300)}};
const ACT={
 login:async()=>{const{data,error}=await sb.auth.signInWithPassword({email:v('l-email'),password:document.getElementById('l-pass').value});if(error)throw error;paintUser(data.user);closeModal();toast('Đăng nhập thành công. Chào '+nameOf(data.user)+'!');afterLogin()},
 signup:async()=>{const{data,error}=await sb.auth.signUp({email:v('s-email'),password:document.getElementById('s-pass').value,options:{data:{full_name:v('s-name'),student_id:v('s-id')},emailRedirectTo:REDIR}});if(error)throw error;
  if(data.user&&data.user.identities&&data.user.identities.length===0)throw{message:'User already registered'};
  if(data.session){paintUser(data.user);closeModal();toast('Tạo tài khoản thành công!');afterLogin()}else say('Đã tạo tài khoản. Hãy mở email '+v('s-email')+' và bấm link xác nhận để kích hoạt (kiểm tra cả mục Spam).')},
 forgot:async()=>{const{error}=await sb.auth.resetPasswordForEmail(v('f-email'),{redirectTo:REDIR});if(error)throw error;say('Nếu email có tài khoản, link đặt lại mật khẩu đã được gửi. Hãy kiểm tra hộp thư (cả mục Spam).')},
 submit:async()=>{const x={title:v('sub-t'),cat:document.getElementById('sub-c').value,body:document.getElementById('sub-b').value.trim(),img_url:v('sub-img')||null};
  if(x.img_url&&!/^https:\/\/\S+$/.test(x.img_url))throw{message:'Link ảnh cần bắt đầu bằng https://'};
  await waitUser();
  if(CLOUD.on){const{data,error}=await sb.from('submissions').insert(x).select('id,title,cat,status,review_note,created_at').single();if(error)throw error;CLOUD.subs.unshift(data)}
  else{const xs=store.get(uk('subs'),[]);xs.unshift({t:x.title,cat:x.cat,body:x.body,img:x.img_url||'',ts:Date.now()});store.set(uk('subs'),xs)}
  document.querySelector('form[data-form=submit]').reset();document.getElementById('sub-cc').textContent='0/200 ký tự';closeModal();toast('Đã gửi bài. Ban biên tập sẽ phản hồi trong 7 ngày.');if(location.hash==='#ca-nhan')profilePage()},
 reset:async()=>{const{error}=await sb.auth.updateUser({password:document.getElementById('r-pass').value});if(error)throw error;closeModal();toast('Đã đổi mật khẩu.')}
};
document.querySelectorAll('[data-form]').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();
 if(!sb&&f.dataset.form!=='submit'){say('Chưa kết nối được máy chủ tài khoản. Kiểm tra mạng rồi tải lại trang.',true);return}
 busy(f,true);msg.style.display='none';
 try{await ACT[f.dataset.form]()}catch(err){say(viErr(err),true)}finally{busy(f,false)}}));
document.getElementById('sub-b').addEventListener('input',e=>{const n=e.target.value.trim().length,c=document.getElementById('sub-cc');c.textContent=n+'/200 ký tự';c.classList.toggle('ok',n>=200)});
document.querySelectorAll('.pw').forEach(b=>b.addEventListener('click',()=>{const i=b.previousElementSibling,s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Ẩn':'Hiện';b.setAttribute('aria-pressed',s)}));
document.getElementById('logout').addEventListener('click',async()=>{if(sb)await sb.auth.signOut();paintUser(null);toast('Bạn đã đăng xuất.')});
const initAuth=()=>{if(sb)return;if(!window.supabase){sbOk(null);CLOUD.postsOk=true;rerender();return}sb=window.supabase.createClient(SB_URL,SB_KEY);sbOk(sb);loadPublic();
 sb.auth.onAuthStateChange((ev,ses)=>{const u=ses&&ses.user;if((u?u.id:null)!==(me?me.id:null))setTimeout(()=>paintUser(u),0);
  if(ev==='PASSWORD_RECOVERY')setTimeout(()=>openForm('reset'),50);
  if(ev==='SIGNED_IN'&&/type=signup/.test(sessionStorage.getItem('svtt-h')||'')){sessionStorage.removeItem('svtt-h');toast('Xác nhận email thành công. Bạn đã đăng nhập!')}});
 sb.auth.getSession().then(({data})=>{paintUser(data.session&&data.session.user);
  if(AUTH_H){history.replaceState(null,'',location.pathname+'#trang-chu');
   if(/error/.test(AUTH_H)&&!/access_token/.test(AUTH_H)){sessionStorage.removeItem('svtt-h');toast('Link xác nhận không hợp lệ hoặc đã hết hạn. Vui lòng thử lại.')}}});
};
{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js';sc.async=true;sc.onload=initAuth;sc.onerror=()=>{sbOk(null);CLOUD.postsOk=true;rerender()};document.head.appendChild(sc);setTimeout(()=>{sbOk(sb);if(!CLOUD.postsOk){CLOUD.postsOk=true;rerender()}},9000)}

document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.chips button,.tags button,.like,.arrows button,.chip');if(!b)return;const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)});
const totop=document.getElementById('totop'),hdr=document.querySelector('header');
const setHH=()=>document.documentElement.style.setProperty('--hh',hdr.offsetHeight+'px');setHH();addEventListener('resize',setHH);
addEventListener('scroll',()=>{const y=scrollY;totop.classList.toggle('on',y>600);hdr.classList.toggle('scrolled',y>10);
 if(document.body.classList.contains('reading')){const a=app.querySelector('.article');if(a){const r=a.getBoundingClientRect(),tot=r.height-innerHeight+hdr.offsetHeight;prog.style.width=Math.max(0,Math.min(100,(-r.top+hdr.offsetHeight)/Math.max(1,tot)*100))+'%'}}},{passive:true});
totop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
/* Cuộn xuống thì thu đầu trang để đọc rộng hơn, cuộn lên thì hiện lại */
{const fv=el=>{try{return el.matches(':focus-visible')}catch(e){return true}};let lastY=scrollY,tk=false,up=false;const setUp=v=>{if(v===up)return;up=v;hdr.classList.toggle('up',v);document.documentElement.classList.toggle('hdr-up',v)};
 addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tk=false;const y=scrollY,d=y-lastY;
  const keep=y<hdr.offsetHeight+60||menu.classList.contains('show')||(hdr.contains(document.activeElement)&&fv(document.activeElement))||document.body.classList.contains('lock');
  if(keep)setUp(false);else if(d>8)setUp(true);else if(d<-8)setUp(false);lastY=y})},{passive:true});
 hdr.addEventListener('focusin',e=>{if(fv(e.target))setUp(false)})}
window.addEventListener('hashchange',()=>{app.classList.remove('swap');void app.offsetWidth;app.classList.add('swap')});
/* Quay lại trang trước thì về đúng chỗ đang đọc */
let svT=0;try{history.scrollRestoration='manual'}catch(e){}
const saveY=()=>{try{history.replaceState(Object.assign({},history.state,{y:Math.round(scrollY)}),'')}catch(e){}};
addEventListener('scroll',()=>{clearTimeout(svT);svT=setTimeout(saveY,250)},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(a){clearTimeout(svT);saveY()}},true);
addEventListener('popstate',e=>{popY=e.state&&typeof e.state.y==='number'?e.state.y:null});
window.addEventListener('hashchange',()=>route());
/* ===== Tự cập nhật =====
   1) Tin, thông báo mới trên website Phân hiệu: tác vụ GitHub (.github/workflows/feed.yml) ghi vào assets/feed.json khoảng mỗi giờ.
   2) Bài viết mới đăng trên máy chủ (Supabase): trang tự kiểm tra 3 phút một lần.
   Có nội dung mới thì hiện ngay, không cần tải lại trang. */
const LIVE={k:'svtt-seen-feed',ok:0,err:false,stat:null,lastF:0,lastP:0,el:null,t:0};
const liveNote=(msg,href)=>{let el=LIVE.el;if(!el){el=LIVE.el=document.createElement('div');el.className='livenote';el.setAttribute('role','status');document.body.appendChild(el);
  el.addEventListener('click',e=>{if(e.target.closest('[data-lx]')||e.target.closest('a'))el.classList.remove('show')})}
 el.innerHTML=`<span class="ldot" aria-hidden="true"></span><span>${esc(msg)}</span>${href?`<a href="${esc(href)}">Xem</a>`:''}<button type="button" data-lx aria-label="Đóng thông báo">×</button>`;
 requestAnimationFrame(()=>el.classList.add('show'));clearTimeout(LIVE.t);LIVE.t=setTimeout(()=>el.classList.remove('show'),15000)};
const curRoute=()=>{try{return decodeURIComponent(location.hash.slice(1)).split('?')[0]||'trang-chu'}catch(e){return ''}};
const softRefresh=()=>{const h=curRoute();if(h==='trang-chu'||h==='bai-viet'||h==='thong-bao'||h==='tim-kiem'||CATS[h])rerender()};
const NIDS=new Set(NOTICES.map(n=>n.id));
const loadFeed=async now=>{LIVE.lastF=Date.now();try{const r=await fetch('assets/feed.json?t='+(now?Date.now():Math.floor(Date.now()/3e5)),{cache:'no-store'});if(!r.ok)throw new Error('feed '+r.status);const j=await r.json();LIVE.ok=Date.now();LIVE.err=false;
 const add=[];(j.items||[]).forEach(x=>{if(!x||!x.id||NIDS.has(x.id)||!/^https:\/\/phanhieuhcm\.hvtc\.edu\.vn\//.test(x.u||'')||!/^\d{2}\/\d{2}\/\d{4}$/.test(x.d||''))return;NIDS.add(x.id);const n={id:x.id,k:x.k||'Tin tức',t:String(x.t||'').slice(0,300),d:x.d,u:x.u,s:x.s||'',auto:1};NOTICES.push(n);add.push(n)});
 if(!add.length){if(LIVE.stat)LIVE.stat();return 0}NOTICES.sort((a,b)=>pd(b.d)-pd(a.d)||(+b.id.slice(1)||0)-(+a.id.slice(1)||0));DOCS=null;
 const seen=store.get(LIVE.k,null),autos=NOTICES.filter(n=>n.auto).map(n=>n.id);
 if(seen===null)store.set(LIVE.k,autos);else{const fresh=NOTICES.filter(n=>n.auto&&!seen.includes(n.id));store.set(LIVE.k,autos);
  if(fresh.length)liveNote(fresh.length===1?'Phân hiệu vừa đăng: '+fresh[0].t.slice(0,90)+(fresh[0].t.length>90?'…':''):`Có ${fresh.length} tin, thông báo mới từ Phân hiệu`,'#thong-bao');pushNews(fresh)}
 softRefresh();updBell();return add.length}catch(e){LIVE.err=true;LIVE.ok=0;if(LIVE.stat)LIVE.stat();return -1}};
const checkPosts=async()=>{if(!sb||!CLOUD.postsOk)return;LIVE.lastP=Date.now();try{const{data,error}=await sb.from('posts').select('id,title').eq('published',true).order('created_at',{ascending:false}).limit(15);if(error||!Array.isArray(data))return;
 const fresh=data.filter(r=>!P.some(p=>p.id===r.id));if(!fresh.length)return;await loadPublic(true);
 liveNote(fresh.length===1?'Bài viết mới: '+fresh[0].title:`Có ${fresh.length} bài viết mới`,fresh.length===1?'#bai-'+fresh[0].id:'#bai-viet');softRefresh()}catch(e){}};
updBell();loadFeed();
setInterval(()=>{if(!document.hidden||pushOn())loadFeed()},10*6e4);/* đã bật báo tin thì tab ẩn vẫn kiểm tra */
setInterval(()=>{if(!document.hidden)checkPosts()},3*6e4);
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;const n=Date.now();if(n-LIVE.lastF>5*6e4)loadFeed();if(n-LIVE.lastP>6e4)checkPosts()});
route();
}
