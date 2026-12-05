"use client";

import { useEffect, useState } from "react";
import { readProgress } from "@/lib/progress";

/**
 * "3 of 52 done" chip for a grade card, read from on-device progress
 * (localStorage only). Shown only in the playful preview designs via CSS.
 */
export default function CardProgress({ base, total }: { base: string; total: number }) {
  const [done, setDone] = useState<number | null>(null);

  useEffect(() => {
    const prefix = base.replace(/\/+$/, "") + "/";
    const n = Object.keys(readProgress()).filter((p) => p.startsWith(prefix) && /^\d+$/.test(p.slice(prefix.length))).length;
    setDone(n);
  }, [base]);

  if (done === null) return null;
  return (
    <span className="tpg-kid tpg-chip">
      {done > 0 ? `✓ ${done} of ${total} done` : "✨ New — start week 1"}
    </span>
  );
}
