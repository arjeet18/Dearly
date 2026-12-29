const CACHE_NAME = "dearly-runtime-v9";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith("dearly-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    const page = url.pathname.endsWith("/studio.html") ? "./studio.html" : "./index.html";
    event.respondWith(
      fetch(request).then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(page, response.clone()).catch(() => {});
        }
        return response;
      }).catch(async () => (await caches.match(page)) || Response.error())
    );
    return;
  }

  if (["script", "style", "image", "font"].includes(request.destination) ||
      url.pathname.endsWith(".webmanifest")) {
    event.respondWith(
      caches.match(request).then(async (cached) => {
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) {
          const copy = response.clone();
          await (await caches.open(CACHE_NAME)).put(request, copy);
        }
        return response;
      })
    );
  }
});
