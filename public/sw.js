/* The Practise Ground service worker.
 * 1. Shows the weekly practice reminder (sent without any payload; the link
 *    to open comes from the topics this device chose).
 * 2. Refreshes the home-screen icon number (review questions due).
 * 3. Offline: keeps a copy of /review, /offline and the last few quiz pages
 *    opened, with the code files they need. Online, pages always load fresh
 *    from the site; a saved copy is used only when the network fails. */
const PAGES = "tpg-pages-v1";
const STATIC = "tpg-static-v1";
const INDEX = "/__tpg_pages_index";
const ALWAYS = ["/review", "/offline"];
const MAX_QUIZ_PAGES = 8; // quiz lists + quiz pages, most recent first
const RESAVE_AFTER = 24 * 60 * 60 * 1000;

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(Promise.all(ALWAYS.map((p) => fetchAndSave(p).catch(() => {}))));
});
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => /^tpg-(pages|static)-/.test(k) && k !== PAGES && k !== STATIC).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
);

function keep(path) {
  return ALWAYS.includes(path) || /^\/quiz\/./.test(path);
}

function assetsIn(html) {
  const found = new Set();
  const re = /(?:\/_next\/)?static\/(?:chunks|css|media)\/[^"'\s\\)]+/g;
  let m;
  while ((m = re.exec(html))) found.add(m[0].startsWith("/") ? m[0] : "/_next/" + m[0]);
  return [...found];
}

async function readIndex(cache) {
  const res = await cache.match(INDEX);
  return res ? res.json() : {};
}

// One save at a time, so the index never loses an update.
let queue = Promise.resolve();
function savePage(path, html) {
  queue = queue.then(() => doSave(path, html)).catch(() => {});
  return queue;
}

async function doSave(path, html) {
  const pages = await caches.open(PAGES);
  const stat = await caches.open(STATIC);
  const assets = assetsIn(html);
  await pages.put(path, new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
  for (const a of assets) {
    if (!(await stat.match(a))) {
      try {
        const r = await fetch(a);
        if (r.ok) await stat.put(a, r);
      } catch {
        /* fetched again next time */
      }
    }
  }
  const index = await readIndex(pages);
  index[path] = { ts: Date.now(), assets };
  const quiz = Object.keys(index)
    .filter((p) => !ALWAYS.includes(p))
    .sort((a, b) => index[b].ts - index[a].ts);
  for (const p of quiz.slice(MAX_QUIZ_PAGES)) {
    delete index[p];
    await pages.delete(p);
  }
  await pages.put(INDEX, new Response(JSON.stringify(index)));
  const used = new Set(Object.values(index).flatMap((v) => v.assets));
  for (const req of await stat.keys()) {
    if (!used.has(new URL(req.url).pathname)) await stat.delete(req);
  }
}

async function fetchAndSave(path) {
  const res = await fetch(path, { credentials: "same-origin" });
  const type = res.headers.get("Content-Type") || "";
  if (res.ok && !res.redirected && type.includes("text/html")) await savePage(path, await res.text());
}

async function offlineCopy(path) {
  const pages = await caches.open(PAGES);
  return (
    (await pages.match(path)) ||
    (await pages.match("/offline")) ||
    new Response("You're offline. Open TPG again when you have internet.", {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    })
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname.replace(/\/+$/, "") || "/";

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const type = res.headers.get("Content-Type") || "";
          if (keep(path) && res.ok && !res.redirected && type.includes("text/html")) {
            const copy = res.clone();
            event.waitUntil(copy.text().then((html) => savePage(path, html)));
          }
          return res;
        })
        .catch(() => offlineCopy(path))
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    // File names change with every release, so a saved copy is never out of date.
    event.respondWith(
      caches
        .open(STATIC)
        .then((c) => c.match(url.pathname))
        .then((hit) => hit || fetch(req))
    );
  }
});

// Pages opened by an in-app link don't pass through "navigate" above; the
// page asks for them to be saved (at most once a day per page).
self.addEventListener("message", (event) => {
  const d = event.data || {};
  if (d.type !== "tpg-save" || typeof d.path !== "string" || !keep(d.path)) return;
  event.waitUntil(
    caches
      .open(PAGES)
      .then(readIndex)
      .then((index) => {
        const seen = index[d.path];
        if (seen && Date.now() - seen.ts < RESAVE_AFTER) return;
        return fetchAndSave(d.path);
      })
      .catch(() => {})
  );
});

async function readPrefs() {
  try {
    const cache = await caches.open("tpg-prefs");
    const res = await cache.match("/__tpg_reminder_prefs");
    return res ? await res.json() : { url: "/review", label: "" };
  } catch {
    return { url: "/review", label: "" };
  }
}

/* Same local-day count as src/lib/review.ts dayNumber(). */
function today() {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

/* Refresh the home-screen icon number (review questions due today). */
async function refreshBadge() {
  try {
    if (!self.navigator.setAppBadge) return;
    const cache = await caches.open("tpg-prefs");
    const res = await cache.match("/__tpg_badge");
    if (!res) return;
    const { days } = await res.json();
    const t = today();
    const n = (days || []).filter((d) => d <= t).length;
    await (n > 0 ? self.navigator.setAppBadge(n) : self.navigator.clearAppBadge());
  } catch {
    /* badge is optional */
  }
}

self.addEventListener("push", (event) => {
  event.waitUntil(
    refreshBadge().then(readPrefs).then((p) =>
      self.registration.showNotification("Your weekly practice is ready", {
        body: p.label
          ? `A new ${p.label} set is waiting, plus any questions due for review.`
          : "A new set is waiting, plus any questions due for review.",
        icon: "/icons/icon-192.png",
        badge: "/icons/icon-192.png",
        tag: "tpg-weekly",
        data: { url: p.url },
      })
    )
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/review";
  event.waitUntil(self.clients.openWindow(url + (url.includes("?") ? "&" : "?") + "utm_source=reminder&utm_medium=push"));
});
