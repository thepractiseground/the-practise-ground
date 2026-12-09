"use client";
import { useEffect, useState } from "react";
import { exportCode, importCode, hasProgress } from "@/lib/transfer";
import { track } from "@/lib/progress";

/**
 * "Move my progress" for iPhone/iPad only: the home-screen app has its own
 * storage, separate from Safari. In Safari we show only the copy step; in the
 * home-screen app we show only the paste step. The code only travels through
 * the clipboard; nothing is sent to a server.
 */
type Mode = "copy" | "paste";

function isAppleMobile() {
  const ua = navigator.userAgent;
  // iPadOS reports itself as a Mac, so also check for a touch screen.
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
}

export default function ProgressTransfer() {
  const [mode, setMode] = useState<Mode | null>(null);
  const [openByDefault, setOpenByDefault] = useState(false);
  const [canExport, setCanExport] = useState(false);
  const [code, setCode] = useState("");
  const [copyMsg, setCopyMsg] = useState("");
  const [paste, setPaste] = useState("");
  const [pasteMsg, setPasteMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    if (!isAppleMobile()) return; // Not needed on Android or computers.
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    const filled = hasProgress();
    setCanExport(filled);
    setMode(standalone ? "paste" : "copy");
    // A fresh home-screen app is exactly when someone needs this.
    if (standalone && !filled) setOpenByDefault(true);
  }, []);

  if (!mode) return null;

  const copy = async () => {
    try {
      const c = await exportCode();
      setCode(c);
      try {
        await navigator.clipboard.writeText(c);
        setCopyMsg("Copied! Now open The Practise Ground from your home screen, go to My review queue, and paste it there.");
      } catch {
        setCopyMsg("Press and hold the code below, choose Select All, then Copy. Then open the home-screen app and paste it there.");
      }
      track("progress_export", { size: c.length });
    } catch {
      setCopyMsg("Sorry, this browser could not make the code.");
    }
  };

  const add = async () => {
    try {
      const r = await importCode(paste);
      track("progress_import", { quizzes: r.quizzes, questions: r.questions });
      setPasteMsg({ ok: true, text: `Done: ${r.quizzes} ${r.quizzes === 1 ? "quiz" : "quizzes"} and ${r.questions} review ${r.questions === 1 ? "question" : "questions"} added. Reloading…` });
      setTimeout(() => window.location.reload(), 1200);
    } catch {
      setPasteMsg({ ok: false, text: "That code did not work. Go back to Safari, copy it again, and paste the whole thing." });
    }
  };

  return (
    <details open={openByDefault} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mt-8 group">
      <summary className="cursor-pointer font-bold text-brand-navy text-lg list-none flex items-center justify-between gap-4">
        {mode === "copy" ? "Using TPG from your home screen? Bring your progress there" : "Bring your progress from Safari"}
        <span className="text-sm font-semibold text-brand-orange group-open:hidden shrink-0">Open</span>
      </summary>

      {mode === "copy" ? (
        <div className="mt-3">
          <p className="text-sm text-gray-600">
            On iPhone and iPad, the home-screen app does not see your progress from Safari. Copy it here, then paste it in the app.
          </p>
          <button
            onClick={copy}
            disabled={!canExport}
            className="mt-4 bg-brand-navy text-white px-5 py-2.5 rounded-xl font-semibold hover:opacity-90 disabled:opacity-40"
          >
            Copy my progress
          </button>
          {!canExport && <p className="text-xs text-gray-500 mt-2">You have no progress here yet. Do a quiz first.</p>}
          {copyMsg && <p className="text-sm text-brand-navy mt-3">{copyMsg}</p>}
          {code && (
            <textarea
              readOnly
              value={code}
              onFocus={(e) => e.currentTarget.select()}
              className="mt-2 w-full h-20 text-xs font-mono border border-gray-200 rounded-lg p-2"
              aria-label="Your progress code"
            />
          )}
        </div>
      ) : (
        <div className="mt-3">
          <p className="text-sm text-gray-600">
            Done quizzes in Safari? Open this page in Safari, tap <strong>Copy my progress</strong>, then come back and paste it here.
          </p>
          <textarea
            value={paste}
            onChange={(e) => setPaste(e.target.value)}
            placeholder="Paste your progress code here"
            className="mt-4 w-full h-20 text-xs font-mono border border-gray-300 rounded-lg p-2"
            aria-label="Paste your progress code"
          />
          <button
            onClick={add}
            disabled={!paste.trim()}
            className="mt-2 bg-brand-orange text-white px-5 py-2.5 rounded-xl font-semibold hover:opacity-90 disabled:opacity-40"
          >
            Add my progress
          </button>
          {pasteMsg && <p className={`text-sm mt-3 ${pasteMsg.ok ? "text-green-700" : "text-red-600"}`}>{pasteMsg.text}</p>}
          <p className="text-xs text-gray-500 mt-2">This adds to what is already here. Nothing is deleted.</p>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-4">
        Your progress stays on your device. Nothing is sent to us.{" "}
        <button onClick={() => setMode(mode === "copy" ? "paste" : "copy")} className="underline hover:text-gray-600">
          {mode === "copy" ? "I'm in the home-screen app" : "I'm in Safari"}
        </button>
      </p>
    </details>
  );
}
