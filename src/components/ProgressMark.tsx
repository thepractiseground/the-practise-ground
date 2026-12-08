"use client";
import { useEffect, useState } from "react";
import { readProgress, normalisePath } from "@/lib/progress";

/** Small "done" tick + best score on a quiz card, read from this device only. */
export default function ProgressMark({ path, compact = false }: { path: string; compact?: boolean }) {
  const [best, setBest] = useState<number | null>(null);

  useEffect(() => {
    const e = readProgress()[normalisePath(path)];
    setBest(e ? e.best : null);
  }, [path]);

  if (best === null) return null;
  if (compact)
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-green-50 text-green-700 font-semibold px-2 py-0.5">
        <span aria-hidden="true">✓</span> Best {best}%
      </span>
    );
  return (
    <p className="text-xs font-semibold text-green-600 mt-1">
      <span aria-hidden="true">✓</span> Done · best {best}%
    </p>
  );
}
