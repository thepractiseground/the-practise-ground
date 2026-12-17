"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Pages opened through an in-app link load without a full page request, so
 * the service worker never sees them. For review and quiz pages, ask it to
 * keep a copy for offline use (it does so at most once a day per page).
 */
export default function OfflineSaver() {
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname || !/^\/(review$|quiz\/.)/.test(pathname)) return;
    const sw = typeof navigator !== "undefined" ? navigator.serviceWorker?.controller : null;
    sw?.postMessage({ type: "tpg-save", path: pathname.replace(/\/+$/, "") });
  }, [pathname]);
  return null;
}
