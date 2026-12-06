/* TurbulenceWatch offline support: network first, and when there is no network, the last copy
   of the page, map data, radar tiles and any flight already looked up. Sign-in calls are never cached. */
const CACHE = 'tw-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.endsWith('supabase.co')) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => caches.match(r, {ignoreVary: true}).then(hit => hit || (r.mode === 'navigate' ? caches.match('/') : Response.error()))));
});
