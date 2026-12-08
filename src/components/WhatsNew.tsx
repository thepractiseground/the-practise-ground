"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { readProgress, track } from "@/lib/progress";

/**
 * "What's new" card for returning visitors only (this device has finished at
 * least one quiz). Shown once per release, as a small non-blocking card, never
 * to first-time visitors from search. Bump VERSION when the list changes.
 */
const VERSION = "2026-12-09";
const SEEN_KEY = "tpg_whatsnew_seen";

const ITEMS: { title: string; text: string; href?: string }[] = [
  { title: "New: challenge a friend", text: "Finish any quiz and send it with your score. Your friend gets the same questions, and you both see who won." },
  { title: "Review queue", text: "Questions you miss come back after 1, 3, 7 and 16 days until they stick.", href: "/review" },
  { title: "Class 11 and 12 Maths, rewritten", text: "Matched to the CBSE/NCERT 2025–26 syllabus, with an explanation for every answer.", href: "/quiz/maths/12" },
  { title: "Class 10 board readiness", text: "See your Maths and Science readiness by unit marks, and which week gains you the most.", href: "/quiz/maths/10" },
];
const COMING = "";

export default function WhatsNew() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(SEEN_KEY) === VERSION) return;
      if (Object.keys(readProgress()).length === 0) return; // new visitor: nothing is "new" to them
      const t = setTimeout(() => {
        setOpen(true);
        localStorage.setItem(SEEN_KEY, VERSION);
        track("whats_new_shown", { version: VERSION });
      }, 2500);
      return () => clearTimeout(t);
    } catch {
      /* storage blocked: skip */
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        track("whats_new_dismiss", { version: VERSION, how: "escape" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const close = () => {
    setOpen(false);
    track("whats_new_dismiss", { version: VERSION, how: "button" });
  };

  return (
    <div
      role="dialog"
      aria-labelledby="whats-new-title"
      className="fixed z-[60] bottom-16 inset-x-3 sm:inset-x-auto sm:right-6 sm:bottom-20 sm:w-96 bg-white border-2 border-brand-navy rounded-2xl shadow-2xl p-5 animate-slide-up"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h2 id="whats-new-title" className="text-lg font-bold text-brand-navy">New on The Practise Ground</h2>
        <button onClick={close} aria-label="Close" className="text-gray-400 hover:text-gray-700 p-1 -m-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <ul className="space-y-1.5 sm:space-y-2.5 mb-3 list-disc pl-4 sm:list-none sm:pl-0">
        {ITEMS.map((it) => (
          <li key={it.title} className="text-sm text-gray-700 leading-snug">
            {it.href ? (
              <Link
                href={it.href}
                onClick={() => {
                  track("whats_new_click", { version: VERSION, item: it.title });
                  setOpen(false);
                }}
                className="font-semibold text-brand-navy underline hover:text-brand-orange"
              >
                {it.title}
              </Link>
            ) : (
              <span className="font-semibold text-brand-navy">{it.title}</span>
            )}
            <span className="hidden sm:inline">{": "}{it.text}</span>
          </li>
        ))}
      </ul>
      {COMING && <p className="text-sm text-brand-orange font-semibold mb-4">{COMING}</p>}
      <button onClick={close} className="w-full bg-brand-navy text-white py-2.5 rounded-xl font-semibold hover:opacity-90">
        Got it
      </button>
    </div>
  );
}
