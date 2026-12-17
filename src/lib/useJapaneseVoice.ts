"use client";

import { useCallback, useEffect, useState } from "react";

/** A Japanese text-to-speech voice, or null when the device has none. */
export function useJapaneseVoice() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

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

  const speak = useCallback(
    (text: string) => {
      if (!voice) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.8;
      window.speechSynthesis.speak(u);
    },
    [voice]
  );

  return { hasVoice: !!voice, speak };
}
