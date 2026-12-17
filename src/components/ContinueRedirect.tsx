"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { readProgress, track } from "@/lib/progress";

/**
 * Sends the visitor to the quiz list they used most recently (its page shows
 * "next up" for them). Reads on-device progress only. With no history yet,
 * goes to the home page.
 */
export default function ContinueRedirect() {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    let latest: { path: string; ts: number } | null = null;
    for (const [path, e] of Object.entries(readProgress())) {
      if (path === "/review" || path.split("/").filter(Boolean).length < 2) continue;
      if (!latest || e.ts > latest.ts) latest = { path, ts: e.ts };
    }
    const to = latest ? latest.path.replace(/\/[^/]+$/, "") || "/" : "/";
    track("shortcut_continue", { has_history: !!latest });
    setTarget(to);
    window.location.replace(to);
  }, []);

  return (
    <p>
      Taking you back to your quizzes…{" "}
      {target && (
        <Link href={target} className="text-brand-navy underline">
          Open
        </Link>
      )}
    </p>
  );
}
