/* generato da tools/build.mjs */
const CACHE = "basketverse-dev-vmxxt701s";
const ASSETS = [
  "./index.html",
  "./vendor/three.min.js",
  "./manifest.webmanifest",
  "./icon/icon-64.png",
  "./icon/icon-192.png",
  "./icon/icon-256.png",
  "./icon/icon-512.png",
  "./models/mani_metahuman.glb?h=c1b77793f2",
  "./models/palestra_cotta.glb?h=69862d9ff5",
  "./models/cotta_garage.glb?h=9ae479f422",
  "./models/cotta_secret.glb?h=5893e8814d",
  "./models/cotta_shop.glb?h=511b735f9f",
  "./models/cotta_techno.glb?h=b2d830aa6a",
  "./models/alieno_pelle.glb?h=37ce412953",
  "./models/balestra_pelle.glb?h=1b57c99225",
  "./models/ballerini_pelle.glb?h=e4898a8f85",
  "./models/braccio_pelle.glb?h=db2840eda5",
  "./models/dominique_pelle.glb?h=fa599f4095",
  "./models/drago_pelle.glb?h=f28204aa9e",
  "./models/fumo_pelle.glb?h=6b667f3f80",
  "./models/fuoco_pelle.glb?h=63ca23130a",
  "./models/giostraio_pelle.glb?h=11e47916be",
  "./models/ivo_pelle.glb?h=b145ca036e",
  "./models/ruota_pelle.glb?h=093578a64d",
  "./models/soldato_pelle.glb?h=c1663bed45",
  "./models/stregone_pelle.glb?h=45cd884ecc",
  "./models/tifosi_pelle.glb?h=4b2dd63fcd",
  "./ui/statscard.jpg?h=347e4b3afb",
  "./ui/minigun-tv.png?h=42a7642d30",
  "./ui/gemma.png?h=2daf26dfa4",
  "./ui/menu-verticale.jpg?h=de24f7ee50",
  "./ui/menu-orizzontale.jpg?h=d724713fd7",
  "./portali/mare.jpg?h=ddd35c1652",
  "./portali/medioevo.jpg?h=d2d93c0650",
  "./portali/galassia.jpg?h=cd7615ade7",
  "./portali/palestra.jpg?h=3a1009c789",
  "./portali/potenziamenti.jpg?h=e961f74af7"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("basketverse-dev-")).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // Le Range request (audio/video streaming) richiedono 206 Partial Content:
  // il cache API restituisce 200 intero, Chrome puo' rifiutare di riprodurre.
  // Le passiamo direttamente alla rete cosi' il server risponde correttamente.
  if (e.request.headers.get("range")) return;
  // La PAGINA DEL GIOCO (index.html) va presa PRIMA DALLA RETE: con la cache
  // davanti, dopo ogni aggiornamento del sito il telefono apriva ancora la
  // versione vecchia e quella nuova arrivava solo all'apertura successiva.
  // Senza rete (offline) si ripiega sulla copia in cache.
  const url = new URL(e.request.url);
  const isPage = e.request.mode === "navigate" || url.pathname.endsWith("/index.html");
  if (isPage) {
    e.respondWith(fetch(e.request.url, { cache: "no-cache" })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put("./index.html", copy)); }
        return res;
      })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
