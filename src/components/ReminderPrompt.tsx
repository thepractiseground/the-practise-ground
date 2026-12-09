"use client";
import { useEffect, useState } from "react";
import type { Lens } from "@/lib/lens";
import { readProgress, track } from "@/lib/progress";
import { pushAvailable, topicFor, followedTopics, followTopic } from "@/lib/push";
import { BellIcon, UnlockedPill } from "@/components/UnlockedStrip";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/**
 * After a finished quiz: offer "Add to Home Screen" (from the 2nd quiz on)
 * and, when enabled, one anonymous weekly reminder for this subject.
 */
export default function ReminderPrompt({ lens, grade, subject, subjectPath }: { lens: Lens; grade?: number; subject: string; subjectPath: string }) {
  const [install, setInstall] = useState<"android" | "ios" | "mac" | null>(null);
  const [remind, setRemind] = useState<"offer" | "done" | null>(null);
  const topic = topicFor(subjectPath, grade, subject);
  const label = grade ? `Grade ${grade} ${subject.replace(/\s*\(.*\)$/, "")}` : subject;

  useEffect(() => {
    const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    const quizzesDone = Object.keys(readProgress()).length;
    let onPrompt: (() => void) | undefined;
    if (!standalone && quizzesDone >= 2) {
      const w = window as unknown as { __tpgInstall?: InstallEvent };
      const ua = navigator.userAgent;
      // iPadOS 13+ reports itself as a Mac; a touch screen gives it away.
      const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
      const macSafari = !apple && /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg|Firefox|OPR/.test(ua);
      const kind = w.__tpgInstall ? "android" : apple ? "ios" : macSafari ? "mac" : null;
      if (kind) {
        setInstall(kind);
        track("install_prompt_shown", { lens, kind });
      } else {
        // Chrome can fire beforeinstallprompt after this component mounts.
        onPrompt = () => setTimeout(() => {
          if ((window as unknown as { __tpgInstall?: InstallEvent }).__tpgInstall) {
            setInstall("android");
            track("install_prompt_shown", { lens, kind: "android" });
          }
        }, 0);
        window.addEventListener("beforeinstallprompt", onPrompt);
      }
    }
    if (pushAvailable() && Notification.permission !== "denied" && !followedTopics().includes(topic)) setRemind("offer");
    return () => { if (onPrompt) window.removeEventListener("beforeinstallprompt", onPrompt); };
  }, [lens, topic]);

  if (!install && !remind) return null;

  const remindHead =
    lens === "junior" ? "Parents: turn on a weekly practice reminder" : lens === "language" ? `Keep your ${label} going` : "Turn on your weekly reminder";
  const remindText =
    lens === "junior"
      ? `One reminder a week for ${label}. No sign-up, and no name, email or phone number is collected.`
      : lens === "language"
      ? "One reminder a week, so you never lose your streak. No sign-up, and nothing that identifies you is stored."
      : `One nudge a week to practise ${label} and redo the questions you missed. No sign-up, and nothing that identifies you is stored.`;

  return (
    <div id="tpg-remind" className={`${remind ? "tpg-unlocked-card tpg-remind-card" : "bg-white border border-gray-200 shadow-sm"} rounded-2xl p-6 sm:p-8 mb-8 text-center`}>
      {remind === "offer" && (
        <div className={install ? "mb-6" : ""}>
          <UnlockedPill />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-2">
            <span className="tpg-unlocked-icon inline-flex items-center justify-center w-10 h-10 rounded-full"><BellIcon className="w-5 h-5" /></span>
            <p className="text-brand-navy font-bold text-xl sm:text-2xl">{remindHead}</p>
          </div>
          <p className="text-gray-700 text-sm sm:text-base mb-4 max-w-xl mx-auto">{remindText}</p>
          <button
            onClick={async () => {
              const hub = window.location.pathname.replace(/\/[^/]+\/?$/, "");
              const ok = await followTopic(topic, hub || "/review", label);
              track("reminder_follow", { lens, topic, ok });
              setRemind(ok ? "done" : null);
            }}
            className="bg-brand-orange text-white px-8 py-3 rounded-xl font-bold text-lg hover:opacity-85 transition-all"
          >
            Remind me weekly
          </button>
          <p className="text-xs text-gray-500 mt-2">Turn it off any time in your browser's site settings.</p>
        </div>
      )}
      {remind === "done" && <p className="text-green-700 font-semibold mb-3">Done. You will get one reminder a week.</p>}
      {install === "android" && (
        <div>
          <p className="text-brand-navy font-semibold mb-3">Keep The Practise Ground on your home screen, like an app.</p>
          <button
            onClick={async () => {
              const w = window as unknown as { __tpgInstall?: InstallEvent };
              const ev = w.__tpgInstall;
              if (!ev) return;
              await ev.prompt();
              const choice = await ev.userChoice;
              track("install_prompt_result", { lens, outcome: choice.outcome });
              w.__tpgInstall = undefined;
              setInstall(null);
            }}
            className="bg-brand-navy text-white px-6 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
          >
            Add to Home Screen
          </button>
        </div>
      )}
      {install === "ios" && (
        <p className="text-brand-navy text-sm">
          <b>Keep The Practise Ground on your home screen:</b> tap the Share button (in Safari, or in the browser menu), then <b>Add to Home Screen</b>. The home-screen app keeps its own progress: use <b>Move my progress</b> on the Review page to bring it across.
        </p>
      )}
      {install === "mac" && (
        <p className="text-brand-navy text-sm">
          <b>Keep The Practise Ground in your Dock:</b> in Safari, choose <b>File → Add to Dock</b>.
        </p>
      )}
    </div>
  );
}
