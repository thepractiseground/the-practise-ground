/* The Practise Ground service worker.
 * Only shows the weekly practice reminder. It does not cache pages.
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

self.addEventListener("push", (event) => {
  event.waitUntil(
    readPrefs().then((p) =>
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
