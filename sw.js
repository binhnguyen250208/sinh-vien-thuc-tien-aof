/* Sinh viên Thực tiễn: service worker cho bản cài trên điện thoại và đọc khi mất mạng.
   Luôn lấy bản mới từ mạng trước; mất mạng mới dùng bản đã lưu. Không lưu dữ liệu từ máy chủ khác (Supabase, Google Fonts…). */
const VER='svtt-v25';
const CORE=['./','index.html','assets/site.css?v=25','assets/app.js?v=25','assets/logo.webp','assets/hero.webp','assets/hero-s.webp','assets/hero-m.webp','assets/favicon-32.png','assets/icon-192.png','assets/feed.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VER).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const nav=r.mode==='navigate',img=/\/assets\/posts\//.test(u.pathname);
 if(img){/* Ảnh bài viết không đổi: dùng bản đã lưu nếu có */
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VER).then(c=>c.put(r,cp))}return res})));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(VER).then(c=>c.put(nav?'index.html':r,cp))}return res})
  .catch(()=>caches.match(nav?'index.html':r,{ignoreSearch:/feed\.json$/.test(u.pathname)}).then(hit=>hit||(nav?caches.match('./'):Response.error()))))});
/* Bấm vào thông báo tin mới thì mở bài gốc hoặc Bảng tin */
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data&&e.notification.data.url)||'#thong-bao',self.registration.scope).href;e.waitUntil(self.clients.openWindow(u))});
