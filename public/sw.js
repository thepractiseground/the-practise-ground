/* The Practise Ground service worker.
 * Shows the weekly practice reminder and refreshes the home-screen icon
 * number (review questions due). It does not cache pages.
 * Reminders are sent without any payload; the link to open comes from
 * the topics this device chose (stored here on the device by the page). */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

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
