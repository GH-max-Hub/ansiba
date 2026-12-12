/* أنصبة — عامل الخدمة: يحفظ المنصة للعمل دون اتصال */
const V = 'ansiba-v25';
const CORE = ['./', 'index.html', 'data.json', 'en.html', 'data_en.json', 'ur.html', 'data_ur.json', 'id.html', 'data_id.json', 'sq.html', 'data_sq.json', 'favicon.ico', 'icon-app-512.png', 'manifest.webmanifest', 'about.html', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'tables/p-1.jpg', 'tables/p-2.jpg', 'tables/p-3.jpg', 'tables/p-4.jpg', 'tables/p-5.jpg', 'tables/p-6.jpg', 'tables/p-7.jpg', 'tables/p-8.jpg', 'tables/p-9.jpg', 'tables/poster-1.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === location.origin;
  // الشبكة أولًا للصفحة والبيانات حتى تصل التحديثات، ثم النسخة المحفوظة عند انقطاع الاتصال
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && (same || /fonts\.(googleapis|gstatic)|cdnjs/.test(e.request.url))) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : undefined))));
});
