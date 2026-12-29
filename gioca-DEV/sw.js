/* generato da tools/build.mjs */
const CACHE = "basketverse-dev-vmy93bq23";
const ASSETS = [
  "./index.html",
  "./vendor/three.min.js",
  "./gioco/gioco.js?h=50358eecb9",
  "./manifest.webmanifest",
  "./icon/icon-64.png",
  "./icon/icon-192.png",
  "./icon/icon-256.png",
  "./icon/icon-512.png",
  "./models/mani_metahuman.glb?h=c1b77793f2",
  "./models/palestra_cotta.glb?h=69862d9ff5",
  "./models/cotta_garage.glb?h=9ae479f422",
  "./models/cotta_shop.glb?h=511b735f9f",
  "./models/cotta_techno.glb?h=b2d830aa6a",
  "./models/alieno_pelle.glb?h=37ce412953",
  "./models/balestra_pelle.glb?h=1b57c99225",
  "./models/ballerini_pelle.glb?h=e4898a8f85",
  "./models/braccio_pelle.glb?h=db2840eda5",
  "./models/cannone_pelle.glb?h=498ae127ec",
  "./models/crono_pelle.glb?h=f0b08d6ba1",
  "./models/dominique_pelle.glb?h=fa599f4095",
  "./models/drago_pelle.glb?h=f28204aa9e",
  "./models/fumo_pelle.glb?h=6b667f3f80",
  "./models/fuoco_pelle.glb?h=63ca23130a",
  "./models/ghennon_pelle.glb?h=ed6603d0eb",
  "./models/giostraio_pelle.glb?h=11e47916be",
  "./models/ivo_pelle.glb?h=b145ca036e",
  "./models/operai_pelle.glb?h=60d32bc103",
  "./models/ruota_pelle.glb?h=f1d699157f",
  "./models/soldato_pelle.glb?h=c1663bed45",
  "./models/stakanov_pelle.glb?h=e501fda775",
  "./models/stregone_pelle.glb?h=45cd884ecc",
  "./models/tifosi_pelle.glb?h=4b2dd63fcd",
  "./ui/scheda-v.webp?h=5b649e21e4",
  "./ui/scheda-v-parti.webp?h=97f0b0560a",
  "./ui/scheda-o.webp?h=f872df553d",
  "./ui/scheda-o-parti.webp?h=a02a4b20d1",
  "./ui/minigun-tv.png?h=42a7642d30",
  "./ui/gemma.png?h=2daf26dfa4",
  "./ui/palla-sonica.png?h=dd54d2bb2c",
  "./ui/menu-verticale.jpg?h=de24f7ee50",
  "./ui/menu-orizzontale.jpg?h=d724713fd7",
  "./portali/mare.jpg?h=ddd35c1652",
  "./portali/medioevo.jpg?h=d2d93c0650",
  "./portali/galassia.jpg?h=cd7615ade7",
  "./portali/palestra.jpg?h=3a1009c789",
  "./portali/potenziamenti.jpg?h=e961f74af7",
  "./portali/shop.jpg?h=fb84f052e4",
  "./medioevo/cielo.jpg?h=e832a48d81",
  "./medioevo/monti.webp?h=74894fddb9",
  "./medioevo/alberi.webp?h=8bcbc36b29",
  "./medioevo/pietra.webp?h=ffb868015e",
  "./medioevo/pietra_n.webp?h=6483a168cf"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.startsWith("basketverse-dev-")).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// La pagina si consegna solo quando è arrivata TUTTA: passandola mentre scaricava,
// una connessione caduta a metà dei suoi 4-5 MB (capita appena si apre l'app) dava
// una pagina rotta, e l'app Android mostrava "Non riesco a scaricare il gioco".
// Se il download si interrompe o il sito risponde con un errore: copia in cache.
async function gamePage(e) {
  try {
    const res = await fetch(e.request.url, { cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const body = await res.arrayBuffer();
    const page = () => new Response(body, { headers: { "Content-Type": res.headers.get("Content-Type") || "text/html; charset=utf-8" } });
    e.waitUntil(caches.open(CACHE).then((c) => c.put("./index.html", page())).catch(() => {}));
    return page();
  } catch (err) {
    return (await caches.match("./index.html")) || fetch(e.request.url);
  }
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // Le Range request (audio/video streaming) richiedono 206 Partial Content:
  // il cache API restituisce 200 intero, Chrome puo' rifiutare di riprodurre.
  // Le passiamo direttamente alla rete cosi' il server risponde correttamente.
  if (e.request.headers.get("range")) return;
  // La PAGINA DEL GIOCO (index.html) va presa PRIMA DALLA RETE: con la cache
  // davanti, dopo ogni aggiornamento del sito il telefono apriva ancora la
  // versione vecchia e quella nuova arrivava solo all'apertura successiva.
  // Senza rete (offline) si ripiega sulla copia in cache (gamePage).
  const url = new URL(e.request.url);
  const isPage = e.request.mode === "navigate" || url.pathname.endsWith("/index.html");
  if (isPage) { e.respondWith(gamePage(e)); return; }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
