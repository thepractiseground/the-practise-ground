"use client";

import { useEffect, useState } from "react";
import type { KanaRow } from "@/data/hiragana";
import { track } from "@/lib/progress";

type Section = { id: string; title: string; intro: string; rows: KanaRow[]; cols: string[] };

export default function KanaChart({ sections, script }: { sections: Section[]; script: "hiragana" | "katakana" }) {
  const [showRomaji, setShowRomaji] = useState(true);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [active, setActive] = useState<string | null>(null);

  // Only offer audio when the device has a real Japanese voice.
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const pick = () => {
      const ja = window.speechSynthesis.getVoices().filter((x) => x.lang.toLowerCase().startsWith("ja"));
      // Prefer a standard voice over the novelty ones some systems list first.
      const v =
        ja.find((x) => /kyoko|otoya|o-ren|google|microsoft|haruka|ayumi|nanami|keita/i.test(x.name)) ??
        ja.find((x) => x.default) ??
        ja[0];
      setVoice(v ?? null);
    };
    pick();
    window.speechSynthesis.addEventListener("voiceschanged", pick);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", pick);
  }, []);

  const say = (text: string) => {
    setActive(text);
    window.setTimeout(() => setActive((a) => (a === text ? null : a)), 600);
    if (!voice) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.8;
    window.speechSynthesis.speak(u);
    track("kana_play", { script, kana: text });
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-3 bg-white border border-gray-200 rounded-2xl p-4">
        <button
          type="button"
          onClick={() => setShowRomaji((s) => !s)}
          aria-pressed={!showRomaji}
          className={`px-4 py-2 rounded-xl font-semibold text-sm border transition-colors ${
            showRomaji ? "bg-white text-brand-navy border-brand-navy hover:bg-gray-50" : "bg-brand-navy text-white border-brand-navy"
          }`}
        >
          {showRomaji ? "Hide romaji (test yourself)" : "Show romaji"}
        </button>
        <p className="text-sm text-gray-600">
          {voice ? "Tap any character to hear it." : "Tip: hide the romaji and try to read each row aloud."}
        </p>
      </div>

      {sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-20">
          <h2 className="text-2xl font-bold text-brand-navy mb-1">{s.title}</h2>
          <p className="text-gray-600 mb-4">{s.intro}</p>
          <div className={`overflow-x-auto ${s.cols.length > 3 ? "max-w-2xl" : "max-w-md"}`}>
            <table className="w-full border-separate border-spacing-1.5 sm:border-spacing-2 min-w-[300px]">
              <thead>
                <tr>
                  <th className="w-8" aria-label="Row" />
                  {s.cols.map((c, i) => (
                    <th key={i} className="text-xs font-bold uppercase text-gray-400 pb-1">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((row, ri) => (
                  <tr key={ri}>
                    <th className="text-xs font-bold uppercase text-gray-400 text-right pr-1">{row.label}</th>
                    {row.cells.map((cell, ci) =>
                      cell ? (
                        <td key={ci} className="p-0">
                          <button
                            type="button"
                            onClick={() => say(cell.kana)}
                            title={cell.note}
                            aria-label={`${cell.kana}, ${cell.romaji}${cell.note ? `, ${cell.note}` : ""}`}
                            className={`relative w-full aspect-square sm:aspect-[6/5] flex flex-col items-center justify-center rounded-xl border transition-colors ${
                              active === cell.kana ? "bg-orange-100 border-brand-orange" : "bg-white border-gray-200 hover:border-brand-orange hover:bg-orange-50"
                            }`}
                          >
                            {cell.note && <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400" />}
                            <span lang="ja" className="text-3xl sm:text-4xl text-brand-navy leading-none">{cell.kana}</span>
                            <span className={`text-xs sm:text-sm font-semibold text-brand-orange mt-1.5 ${showRomaji ? "" : "invisible"}`}>{cell.romaji}</span>
                          </button>
                        </td>
                      ) : (
                        <td key={ci} aria-hidden="true" />
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.rows.some((r) => r.cells.some((c) => c?.note)) && (
            <ul className="mt-3 text-sm text-gray-600 space-y-1">
              {s.rows.flatMap((r) => r.cells).filter((c): c is NonNullable<typeof c> => !!c?.note).map((c) => (
                <li key={c.kana}>
                  <span lang="ja" className="font-bold text-brand-navy">{c.kana}</span> ({c.romaji}): {c.note}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
