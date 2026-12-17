"use client";
import { useEffect } from "react";
import { readQueue } from "@/lib/review";

type BadgeNav = Navigator & {
  setAppBadge?: (n?: number) => Promise<void>;
  clearAppBadge?: () => Promise<void>;
};

/**
 * Shows the number of review questions due today on the home-screen icon
 * (installed app only; iPhone/iPad need reminders switched on). Everything
 * is worked out on the device. The due days are also left in the reminder
 * cache so the weekly reminder can refresh the number without opening TPG.
 */
export default function AppBadge() {
  useEffect(() => {
    const nav = navigator as BadgeNav;
    if (!nav.setAppBadge) return;
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone;
    if (!standalone) return;

    const update = () => {
      const q = readQueue();
      const n = q.due.length;
      (n > 0 ? nav.setAppBadge!(n) : nav.clearAppBadge?.())?.catch(() => {});
      if ("caches" in window) {
        const days = [...q.due, ...q.later].map((it) => it.due);
        caches
          .open("tpg-prefs")
          .then((c) => c.put("/__tpg_badge", new Response(JSON.stringify({ days }))))
          .catch(() => {});
      }
    };
    update();
    const onVisible = () => document.visibilityState === "visible" && update();
    window.addEventListener("tpg-review-change", update);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("tpg-review-change", update);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return null;
}
