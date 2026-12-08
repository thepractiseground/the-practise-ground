"use client";
import { useEffect, useState } from "react";
import type { Lens } from "@/lib/lens";
import { readProgress, track } from "@/lib/progress";
import { pushAvailable, topicFor, followedTopics, followTopic } from "@/lib/push";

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

  const remindText =
    lens === "junior"
      ? `Parents: get one practice reminder a week for ${label}. No sign-up, and no name, email or phone number is collected.`
      : lens === "language"
      ? `One reminder a week to keep your ${label} going. No sign-up, and nothing that identifies you is stored.`
      : `Get one reminder a week to practise ${label} and go over the questions you missed. No sign-up, and nothing that identifies you is stored.`;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 text-center shadow-sm">
      {remind === "offer" && (
        <div className={install ? "mb-5" : ""}>
          <p className="text-brand-navy font-semibold mb-3">{remindText}</p>
          <button
            onClick={async () => {
              const hub = window.location.pathname.replace(/\/[^/]+\/?$/, "");
              const ok = await followTopic(topic, hub || "/review", label);
              track("reminder_follow", { lens, topic, ok });
              setRemind(ok ? "done" : null);
            }}
            className="bg-brand-orange text-white px-6 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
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
