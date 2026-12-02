// Service worker del Anotador de Truco.
// Este archivo es una plantilla: al hacer `npm run build`, vite.config.js
// completa la versión y la lista de archivos y lo emite como dist/sw.js.
const CACHE = "anotador-truco-__VERSION__";
const ARCHIVOS = __ARCHIVOS__;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;

  // Páginas: primero la red (para recibir versiones nuevas), si no hay conexión, la copia guardada.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((respuesta) => {
          const copia = respuesta.clone();
          caches.open(CACHE).then((cache) => cache.put("./", copia));
          return respuesta;
        })
        .catch(() => caches.match("./")),
    );
    return;
  }

  // Resto (JS, CSS, íconos con hash en el nombre): primero la copia guardada.
  event.respondWith(caches.match(request).then((guardado) => guardado || fetch(request)));
});
