/* 舊網址已停用：這個 service worker 會清掉舊的離線快取、自我移除，並讓開著的頁面重新載入（載入後就會轉到新網址） */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
})()));
