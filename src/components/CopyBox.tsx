"use client";

import { useState } from "react";

// A read-only text block with a Copy button, for snippets people paste elsewhere.
export default function CopyBox({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="bg-white rounded-2xl border-2 border-gray-900 p-4">
      <div className="flex items-center justify-between gap-3 mb-2">
        <p className="text-sm font-semibold text-brand-navy">{label}</p>
        <button
          type="button"
          onClick={copy}
          className="text-sm font-semibold px-3 py-1.5 rounded-lg border-2 border-gray-900 bg-amber-300 hover:bg-amber-200"
          aria-live="polite"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words text-sm text-gray-700 bg-gray-50 rounded-lg p-3 font-mono">{text}</pre>
    </div>
  );
}
