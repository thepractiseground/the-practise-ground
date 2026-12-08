"use client";
import { useEffect, useState } from "react";
import { exportCode, importCode, hasProgress } from "@/lib/transfer";
import { track } from "@/lib/progress";

/**
 * "Move my progress": copy a code in one place (e.g. Safari), paste it in
 * another (e.g. the iPad home-screen app, which has its own storage).
 * The code only travels through the clipboard; nothing is sent to a server.
 */
export default function ProgressTransfer() {
  const [openByDefault, setOpenByDefault] = useState(false);
  const [code, setCode] = useState("");
  const [copyMsg, setCopyMsg] = useState("");
  const [paste, setPaste] = useState("");
  const [pasteMsg, setPasteMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [canExport, setCanExport] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone;
    const filled = hasProgress();
    setCanExport(filled);
    // A fresh home-screen app is exactly when someone needs this.
    if (standalone && !filled) setOpenByDefault(true);
  }, []);

  const copy = async () => {
    try {
      const c = await exportCode();
      setCode(c);
      try {
        await navigator.clipboard.writeText(c);
        setCopyMsg("Copied. Now open The Practise Ground from your home screen, go to Review, and paste it under “Paste a progress code”.");
      } catch {
        setCopyMsg("Select the code below and copy it, then paste it in the other app.");
      }
      track("progress_export", { size: c.length });
    } catch {
      setCopyMsg("Sorry, the code could not be made on this browser.");
    }
  };

  const add = async () => {
    try {
      const r = await importCode(paste);
      track("progress_import", { quizzes: r.quizzes, questions: r.questions });
      setPasteMsg({ ok: true, text: `Done: ${r.quizzes} ${r.quizzes === 1 ? "quiz" : "quizzes"} and ${r.questions} review ${r.questions === 1 ? "question" : "questions"} added. Reloading…` });
      setTimeout(() => window.location.reload(), 1200);
    } catch {
      setPasteMsg({ ok: false, text: "That code did not work. Copy it again and paste the whole thing." });
    }
  };

  return (
    <details open={openByDefault} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mt-8 group">
      <summary className="cursor-pointer font-bold text-brand-navy text-lg list-none flex items-center justify-between">
        Move my progress to another app or browser
        <span className="text-sm font-semibold text-brand-orange group-open:hidden">Open</span>
      </summary>
      <p className="text-sm text-gray-600 mt-3">
        On iPad and iPhone, the home-screen app keeps its own progress, separate from Safari or Chrome. Copy a code in one and
        paste it in the other to bring your quiz history and review queue across. The code stays on your device: nothing is sent to us.
      </p>

      <div className="mt-5">
        <h3 className="font-semibold text-brand-navy mb-2">1. Where your progress is now</h3>
        <button
          onClick={copy}
          disabled={!canExport}
          className="bg-brand-navy text-white px-5 py-2.5 rounded-xl font-semibold hover:opacity-90 disabled:opacity-40"
        >
          Copy my progress
        </button>
        {!canExport && <p className="text-xs text-gray-500 mt-2">No progress on this browser yet.</p>}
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

      <div className="mt-6">
        <h3 className="font-semibold text-brand-navy mb-2">2. Where you want it</h3>
        <textarea
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          placeholder="Paste a progress code (starts with TPG)"
          className="w-full h-20 text-xs font-mono border border-gray-300 rounded-lg p-2"
          aria-label="Paste a progress code"
        />
        <button
          onClick={add}
          disabled={!paste.trim()}
          className="mt-2 bg-brand-orange text-white px-5 py-2.5 rounded-xl font-semibold hover:opacity-90 disabled:opacity-40"
        >
          Add to this device
        </button>
        {pasteMsg && <p className={`text-sm mt-3 ${pasteMsg.ok ? "text-green-700" : "text-red-600"}`}>{pasteMsg.text}</p>}
        <p className="text-xs text-gray-500 mt-2">Adding never deletes anything: it merges with what is already here.</p>
      </div>
    </details>
  );
}
