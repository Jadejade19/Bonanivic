const CACHE = "jadmathsl-v20";
const FILES = ["./", "./index.html", "./style.css", "./app.js", "./phys-data.js", "./maths-data.js", "./theoremes-hyp.js", "./maths-qcm.js", "./si-data.js", "./katex.min.js", "./katex.min.css", "./KaTeX_AMS-Regular.woff2", "./KaTeX_Caligraphic-Bold.woff2", "./KaTeX_Caligraphic-Regular.woff2", "./KaTeX_Fraktur-Bold.woff2", "./KaTeX_Fraktur-Regular.woff2", "./KaTeX_Main-Bold.woff2", "./KaTeX_Main-BoldItalic.woff2", "./KaTeX_Main-Italic.woff2", "./KaTeX_Main-Regular.woff2", "./KaTeX_Math-BoldItalic.woff2", "./KaTeX_Math-Italic.woff2", "./KaTeX_SansSerif-Bold.woff2", "./KaTeX_SansSerif-Italic.woff2", "./KaTeX_SansSerif-Regular.woff2", "./KaTeX_Script-Regular.woff2", "./KaTeX_Size1-Regular.woff2", "./KaTeX_Size2-Regular.woff2", "./KaTeX_Size3-Regular.woff2", "./KaTeX_Size4-Regular.woff2", "./KaTeX_Typewriter-Regular.woff2", "./packs-index.js", "./corps-art.js", "./accessoires-art.js", "./animals-data.js", "./animals-data2.js", "./animals-data3.js", "./animals-art.js", "./animals-rates.js", "./rigolos-enfants.js", "./rigolos-enfants2.js", "./rigolos-enfants3.js", "./rigolos.js", "./enfants-nouveaux.js", "./enfants-histoires.js", "./enfants-jumeaux.js", "./enfants-jumeaux2.js", "./enfants-jumeaux3.js", "./enfants-victor.js", "./totor.js", "./animaux-nouveaux.js", "./compagnon-art.js", "./tableaux-data.js", "./cadeaux-art.js", "./garde-robe-art.js", "./garde-robe2.js", "./garcon.js", "./accessoires-garcon.js", "./tableau-19-ans.jpg", "./formules.js", "./ingenieur-art.js", "./parc.js", "./parc2.js", "./gamif.js",
  "./manifest.json", "./nunito.woff2", "./icon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(new Request(f, { cache: "reload" }))))));
  self.skipWaiting();
});

// nouvelle version : on garde les images du cours et les tableaux déjà téléchargés
const KEEP = /\.bin$|\/tableaux-\d+\.js$/, MOVE = /\/tableaux-\d+\.js$/; // les paquets d'images ne sont pas recopiés d'une version à l'autre
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("jadmathsl-") && k !== CACHE).map(async k => {
        const old = await caches.open(k), now = await caches.open(CACHE);
        for (const r of await old.keys()) if (MOVE.test(new URL(r.url).pathname)) { const x = await old.match(r); if (x) await now.put(r, x); }
        return caches.delete(k);
      })))
      .then(() => self.clients.claim())
  );
});

const put = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };

// Images du cours et tableaux (lourds, jamais modifiés) : cache d'abord, gardés une fois vus.
// Le reste : réseau d'abord (pour recevoir les mises à jour), cache en secours hors ligne.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  const hit = () => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }));
  if (KEEP.test(url.pathname)) { e.respondWith(hit().then(h => h || fetch(e.request).then(r => put(e.request, r)))); return; }
  e.respondWith(
    fetch(e.request).then(r => put(e.request, r))
      .catch(() => hit().then(h => h || (e.request.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
