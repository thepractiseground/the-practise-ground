"use client";

import { useEffect, useState } from "react";

/**
 * Preview-only design switcher (Current / A Notebook / B Bold & bright).
 * Never shows or applies on the production domain. The choice is a display
 * preference kept in localStorage on this device only.
 */
const KEY = "tpg-design";
type Design = "current" | "a" | "b";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap";

/** Loads the preview fonts once, only when a preview design is switched on. */
function loadFonts() {
  if (document.getElementById("tpg-design-fonts")) return;
  const l = document.createElement("link");
  l.id = "tpg-design-fonts";
  l.rel = "stylesheet";
  l.href = FONT_HREF;
  document.head.appendChild(l);
}

export const DESIGN_INIT_SCRIPT = `(function(){try{if(/(^|\\.)thepractiseground\\.in$/.test(location.hostname))return;var k='${KEY}';var p=new URLSearchParams(location.search).get('design');if(p){if(p==='a'||p==='b')localStorage.setItem(k,p);else localStorage.removeItem(k);}var d=localStorage.getItem(k);if(d==='a'||d==='b'){document.documentElement.setAttribute('data-design',d);var l=document.createElement('link');l.id='tpg-design-fonts';l.rel='stylesheet';l.href='${FONT_HREF}';document.head.appendChild(l);}}catch(e){}})();`;

export default function DesignSwitcher() {
  const [enabled, setEnabled] = useState(false);
  const [design, setDesign] = useState<Design>("current");

  useEffect(() => {
    if (/(^|\.)thepractiseground\.in$/.test(window.location.hostname)) return;
    setEnabled(true);
    const d = document.documentElement.getAttribute("data-design");
    setDesign(d === "a" || d === "b" ? d : "current");
  }, []);

  if (!enabled) return null;

  const choose = (d: Design) => {
    setDesign(d);
    try {
      if (d === "current") {
        localStorage.removeItem(KEY);
        document.documentElement.removeAttribute("data-design");
      } else {
        loadFonts();
        localStorage.setItem(KEY, d);
        document.documentElement.setAttribute("data-design", d);
      }
    } catch {
      /* storage blocked: still switch for this page view */
      if (d === "current") document.documentElement.removeAttribute("data-design");
      else document.documentElement.setAttribute("data-design", d);
    }
  };

  const opts: { id: Design; label: string }[] = [
    { id: "current", label: "Current" },
    { id: "a", label: "A · Notebook" },
    { id: "b", label: "B · Bold" },
  ];

  return (
    <div
      className="fixed left-3 bottom-3 z-[70] flex items-center gap-1 rounded-full bg-black/85 p-1 text-xs font-semibold text-white shadow-lg"
      role="group"
      aria-label="Preview design switcher"
    >
      <span className="px-2 opacity-70">Design</span>
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => choose(o.id)}
          aria-pressed={design === o.id}
          className={`rounded-full px-3 py-1.5 ${design === o.id ? "bg-white text-black" : "hover:bg-white/15"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
