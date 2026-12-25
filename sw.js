/* Wall Climber 3D - Service Worker: offline spielbar, online immer die neueste Version.
   Vorlage: tools/pwa.ts setzt Speichername und Dateiliste ein und schreibt dist/sw.js.
   Der Name darf NICHT mit "wallclimber-" anfangen: Das 2D-Spiel liegt auf derselben Adresse und raeumt solche Speicher auf. */
const CACHE = 'wc3d-c725ba9', FILES = ["./","./index.html","./manifest.webmanifest","./assets/kiko-Df78rG93.woff","./assets/logo-C-w3WT9-.svg","./assets/bosse-DCl5hVHf.bin","./assets/bosse2-PwI_O2mv.bin","./assets/burg-2UFlJaUt.bin","./assets/dorf-Cm50PhKy.bin","./assets/gegner-BBss0v10.bin","./assets/haus-CC1aDTt3.bin","./assets/haus_schnee-BNfa1p7J.bin","./assets/gegner2-Ds-aZcHe.bin","./assets/klein-_NK0kno8.bin","./assets/kiko-CCwDHcvm.bin","./assets/markt-sVL1T8kb.bin","./assets/requisiten-NU7yPGd9.bin","./assets/natur-Dkf3Zl-o.bin","./assets/sterne-CoskP2Jt.bin","./assets/schatz-DxAlbO7o.bin","./assets/stube-CLJs1Via.bin","./assets/trophaeen-DYZa8l52.bin","./assets/trophaeen2-D5EztYiT.bin","./assets/zucker-CZUVDEUJ.bin","./assets/welt0-CEcWTDbO.webp","./assets/welt2-DFp3xwys.webp","./assets/welt3-B8oovJRP.webp","./assets/welt1-DNM_p9NQ.webp","./assets/index-CMeflIRG.css","./assets/index-Cr3kmHGv.js","./icons/icon-64.png","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable.png"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((u) => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('wc3d-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Netz zuerst (hoechstens 4 s), sonst aus dem Speicher */
async function load(req) {
  const cache = await caches.open(CACHE);
  const saved = async () => (await cache.match(req, { ignoreSearch: true, ignoreVary: true })) || (req.mode === 'navigate' ? cache.match('./index.html') : undefined);
  const net = fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })).then((r) => { if (r.ok) cache.put(req, r.clone()).catch(() => {}); return r; });
  const late = new Promise((ok) => setTimeout(ok, 4000)).then(saved);
  try { return (await Promise.race([net, late])) || (await net); } catch { return (await saved()) || Response.error(); }
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || u.pathname.endsWith('/version.json')) return;
  e.respondWith(load(e.request));
});
