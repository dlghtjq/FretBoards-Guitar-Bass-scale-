/* FretBoards 서비스 워커: 오프라인 실행용 캐시
 * - 페이지(HTML): 네트워크 우선, 실패하면 캐시 (항상 최신 배포를 먼저 시도)
 * - 그 외 파일(JS, CSS, 폰트, 이미지, CDN): 캐시 우선 + 백그라운드 갱신
 * 배포할 때 CACHE_VERSION을 바꾸면 이전 캐시가 정리됩니다.
 */
const CACHE_VERSION = 'fretboards-20261217-5';
const PRECACHE = [
  './',
  './index.html',
  './app.js?v=20261217-5',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];
// mode는 index.html의 요청 방식과 같아야 합니다 (crossorigin 속성이 있으면 cors)
const CDN_PRECACHE = [
  ['https://cdn.tailwindcss.com', 'no-cors'],
  ['https://unpkg.com/react@18.3.1/umd/react.production.min.js', 'cors'],
  ['https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js', 'cors'],
  ['https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@500;600;700;800&display=swap', 'no-cors']
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(PRECACHE);
    await Promise.all(CDN_PRECACHE.map(async ([url, mode]) => {
      try {
        const res = await fetch(new Request(url, { mode }));
        await cache.put(url, res);
      } catch (e) { /* 오프라인 설치 시 건너뜀 */ }
    }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('fretboards-') && k !== CACHE_VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE_VERSION);
        cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (e) {
        return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(req, { ignoreVary: true });
    const network = fetch(req).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  })());
});
