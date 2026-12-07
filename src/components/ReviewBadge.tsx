"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { readQueue } from "@/lib/review";
import { track } from "@/lib/progress";

/** Header link to the review queue; shown only once this device has questions in it. */
export default function ReviewBadge({ className = "" }: { className?: string }) {
  const [state, setState] = useState<{ due: number; total: number } | null>(null);
  useEffect(() => {
    const update = () => {
      const q = readQueue();
      setState({ due: q.due.length, total: q.due.length + q.upcoming });
    };
    update();
    window.addEventListener("tpg-review-change", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("tpg-review-change", update);
      window.removeEventListener("storage", update);
    };
  }, []);
  if (!state || state.total === 0) return null;
  return (
    <Link
      href="/review"
      onClick={() => track("review_badge_click", { due: state.due })}
      className={`inline-flex items-center gap-1.5 font-medium text-brand-navy hover:text-brand-orange transition-colors ${className}`}
      aria-label={state.due ? `Review: ${state.due} questions due` : "My review queue"}
    >
      Review
      {state.due > 0 && (
        <span className="bg-brand-orange text-white text-xs font-bold rounded-full min-w-5 h-5 px-1.5 inline-flex items-center justify-center">{state.due}</span>
      )}
    </Link>
  );
}
