/**
 * Anonymous, opt-in weekly reminders (web push).
 * The server stores only the browser's push endpoint and the chosen topics,
 * never anything that identifies a person. Off unless
 * NEXT_PUBLIC_PUSH_ENABLED=1 and NEXT_PUBLIC_VAPID_PUBLIC_KEY are set.
 * Both are inlined at build time: they must be linked to the Vercel project
 * before the build, and changing them needs a fresh deploy.
 * See CLAUDE.md rule 4 and docs/RETENTION.md.
 */
const TOPICS_KEY = "tpg_reminder_topics_v1";

export function pushAvailable(): boolean {
  return (
    (process.env.NEXT_PUBLIC_PUSH_ENABLED ?? "").trim() === "1" &&
    !!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY &&
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export function topicFor(subjectPath: string, grade?: number, subject = ""): string {
  const base = (subjectPath || subject || "general").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return grade && !/\d/.test(base) ? `${base}-${grade}` : base;
}

export function followedTopics(): string[] {
  try {
    return JSON.parse(window.localStorage.getItem(TOPICS_KEY) || "[]") as string[];
  } catch {
    return [];
  }
}

function b64urlToBytes(s: string): Uint8Array<ArrayBuffer> {
  const pad = "=".repeat((4 - (s.length % 4)) % 4);
  const raw = atob((s + pad).replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

/** Ask permission, subscribe, and register the topic. Returns true on success. */
export async function followTopic(topic: string, openUrl: string, label: string): Promise<boolean> {
  if (!pushAvailable()) return false;
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return false;
  const reg = await navigator.serviceWorker.register("/sw.js");
  await navigator.serviceWorker.ready;
  const sub =
    (await reg.pushManager.getSubscription()) ||
    (await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: b64urlToBytes(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY as string),
    }));
  const topics = Array.from(new Set([...followedTopics(), topic]));
  const res = await fetch("/api/push/subscribe", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ endpoint: sub.endpoint, topics }),
  });
  if (!res.ok) return false;
  window.localStorage.setItem(TOPICS_KEY, JSON.stringify(topics));
  // The service worker reads this (on the device) to word the reminder and pick the link.
  const cache = await caches.open("tpg-prefs");
  await cache.put("/__tpg_reminder_prefs", new Response(JSON.stringify({ url: openUrl, label })));
  return true;
}

/** Stop all reminders on this device. */
export async function unfollowAll(): Promise<void> {
  try {
    const reg = await navigator.serviceWorker.getRegistration("/sw.js");
    const sub = await reg?.pushManager.getSubscription();
    if (sub) {
      await fetch("/api/push/subscribe", {
        method: "DELETE",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ endpoint: sub.endpoint }),
      });
      await sub.unsubscribe();
    }
  } finally {
    window.localStorage.removeItem(TOPICS_KEY);
  }
}
