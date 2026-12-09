"use client";
import { useEffect, useState } from "react";
import { track } from "@/lib/progress";
import { pushAvailable, topicFor, followedTopics } from "@/lib/push";
import type { Lens } from "@/lib/lens";

/** Shared icons for the "Unlocked" cards (SVG, no emoji). */
export function BellIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}
export function FriendsIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
export function UnlockedPill() {
  return (
    <span className="tpg-unlocked-pill inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide rounded-full px-3 py-1 mb-3">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 9.9-1" />
      </svg>
      Unlocked
    </span>
  );
}

/**
 * Inside the result card, under the main buttons: tells the student that
 * finishing the quiz unlocked two things, and jumps to each card below.
 */
export default function UnlockedStrip({ lens, grade, subject, subjectPath }: { lens: Lens; grade?: number; subject: string; subjectPath: string }) {
  const [remind, setRemind] = useState(false);
  const topic = topicFor(subjectPath, grade, subject);

  useEffect(() => {
    setRemind(pushAvailable() && Notification.permission !== "denied" && !followedTopics().includes(topic));
  }, [topic]);

  const go = (id: string, what: string) => {
    track("unlocked_chip_click", { what, lens });
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const chip = "tpg-unlocked-chip inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors";

  return (
    <div className="tpg-unlocked-strip mt-6 rounded-2xl px-4 py-4">
      <p className="text-sm font-bold text-brand-navy mb-3">You unlocked {remind ? "2 new things" : "something new"} by finishing this quiz</p>
      <div className="flex flex-wrap justify-center gap-2">
        {remind && (
          <button type="button" onClick={() => go("tpg-remind", "reminder")} className={chip}>
            <BellIcon /> Weekly reminder ↓
          </button>
        )}
        <button type="button" onClick={() => go("tpg-challenge", "challenge")} className={chip}>
          <FriendsIcon /> Challenge a friend ↓
        </button>
      </div>
    </div>
  );
}
