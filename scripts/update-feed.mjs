// Lấy tin và thông báo mới đăng trên website Phân hiệu (phanhieuhcm.hvtc.edu.vn) vào assets/feed.json.
// Chỉ lưu tiêu đề, ngày phát hành, đoạn mô tả và đường dẫn bài gốc; không viết lại nội dung.
// Chạy bởi .github/workflows/feed.yml theo lịch. Chạy tay: node scripts/update-feed.mjs
import fs from 'node:fs';

const SITE = 'https://phanhieuhcm.hvtc.edu.vn';
const FILE = new URL('../assets/feed.json', import.meta.url);
const AHEAD = 25;   // số mã bài thử phía sau mã lớn nhất đã biết
const BACK = 12;    // thử lại vài mã ngay trước đó (bài có thể được đăng muộn)
const RECHECK = 20; // đọc lại bấy nhiêu bài gần nhất để bắt kịp chỉnh sửa
const KEEP = 80;    // giữ tối đa bấy nhiêu mục

const feed = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : { base: 149, items: [] };
const known = new Set(feed.items.map(x => x.n));
const maxId = Math.max(feed.base, ...feed.items.map(x => x.n));

const ent = s => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const meta = (h, p) => {
  const m = h.match(new RegExp(`<meta[^>]+property="${p}"[^>]*content="([^"]*)"`, 'i'));
  return m ? ent(m[1]).replace(/\s+/g, ' ').trim() : '';
};

// Tiêu đề viết hoa toàn bộ thì đổi về dạng câu, giữ nguyên chữ viết tắt và từ có chữ số
const KEEP_UP = new Set(['HVTC', 'AOF', 'TP.HCM', 'HCM', 'TP', 'CLB', 'NCKH', 'THPT', 'ACCA', 'ICAEW', 'CFAB', 'FIATA', 'KTX', 'QĐ', 'TB', 'BGDĐT', 'BGD&ĐT', 'UEH', 'I', 'II', 'III', 'IV', 'V', 'VI', 'ĐH', 'CĐ', 'MTTQ', 'TNCS', 'HSSV', 'SV', 'AI']);
const tidy = t => {
  const letters = t.replace(/[^\p{L}]/gu, '');
  const up = letters.replace(/[^\p{Lu}]/gu, '').length;
  if (!letters.length || up / letters.length < 0.8) return t;
  let out = t.split(/(\s+)/).map(w => {
    const bare = w.replace(/[():,;.!?“”"–-]+$/u, '').replace(/^[(“"]+/u, '');
    if (KEEP_UP.has(bare) || /\d/.test(w)) return w;
    return w.toLocaleLowerCase('vi');
  }).join('');
  out = out.replace(/^(\P{L}*)(\p{L})/u, (_, a, b) => a + b.toLocaleUpperCase('vi'));
  return out.replace(/([:.!?]\s+)(\p{Ll})/gu, (_, a, b) => a + b.toLocaleUpperCase('vi'));
};

const kindOf = t => {
  const s = t.toLocaleLowerCase('vi');
  if (/lịch thi|thi kết thúc|học phần|thời khóa biểu|giờ tự học|kế hoạch học tập|giảng dạy và học tập|học vụ|điểm thi/.test(s)) return 'Học vụ';
  if (/tuyển sinh|trúng tuyển|xét tuyển|thạc sĩ|tiến sĩ|nghiên cứu sinh/.test(s)) return 'Tuyển sinh';
  if (/nhập học|tân sinh viên/.test(s)) return 'Nhập học';
  if (/học bổng|khám sức khỏe|ký túc xá|bảo hiểm y tế/.test(s)) return 'Sinh viên';
  if (/^(thông báo|quyết định|kế hoạch)|nghỉ lễ|nghỉ tết/.test(s)) return 'Hành chính';
  return 'Tin tức';
};
const cut = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)) + '…';

const get = async n => {
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(`${SITE}/x_${n}.html`, { signal: ctl.signal, headers: { 'user-agent': 'Mozilla/5.0 (sinh-vien-thuc-tien feed)' } });
    if (!r.ok) return null;
    const h = await r.text();
    if (!new RegExp(`id="postId"\\s+value="${n}"`).test(h)) return null;   // mã chưa có bài: website trả về trang chủ
    const title = meta(h, 'og:title');
    const dm = h.match(/Ngày phát hành:\s*(\d{2}\/\d{2}\/\d{4})(?:\s*-\s*(\d{2}:\d{2}))?/);
    if (!title || !dm) return null;
    let desc = meta(h, 'og:description');
    if (desc.toLocaleLowerCase('vi') === title.toLocaleLowerCase('vi')) desc = '';
    const t = tidy(title);
    return { n, id: 'x' + n, k: kindOf(t), t, d: dm[1], h: dm[2] || '', s: cut(desc, 220), u: `${SITE}/x_${n}.html` };
  } catch (e) { return null } finally { clearTimeout(tm) }
};

const ids = [];
for (let n = Math.max(feed.base + 1, maxId - BACK); n <= maxId + AHEAD; n++) if (!known.has(n)) ids.push(n);
const found = [];
for (let i = 0; i < ids.length; i += 5) {
  const part = await Promise.all(ids.slice(i, i + 5).map(get));
  part.forEach(x => x && found.push(x));
}
// Phân hiệu có khi sửa tiêu đề, ngày đăng sau khi đăng: đọc lại vài bài gần nhất để danh sách khớp bản gốc
let fixed = 0;
const recent = [...feed.items].sort((a, b) => b.n - a.n).slice(0, RECHECK);
for (let i = 0; i < recent.length; i += 5) {
  const part = await Promise.all(recent.slice(i, i + 5).map(x => get(x.n)));
  part.forEach((x, j) => {
    const old = recent[i + j];
    if (x && JSON.stringify(x) !== JSON.stringify(old)) { feed.items[feed.items.indexOf(old)] = x; fixed++; }
  });
}
const items = [...feed.items, ...found].sort((a, b) => b.n - a.n).slice(0, KEEP);
const changed = found.length > 0 || fixed > 0;
if (changed) {
  fs.writeFileSync(FILE, JSON.stringify({ base: feed.base, updated: new Date().toISOString(), items }, null, 1) + '\n');
}
console.log(`Thử ${ids.length} mã, sửa ${fixed} mục, thêm ${found.length} mục: ${found.map(x => x.id + ' ' + x.t.slice(0, 50)).join(' | ') || 'không có'}`);
