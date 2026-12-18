"use client";
import Link from "next/link";
import Logo from "@/components/Logo";
import ReviewBadge from "@/components/ReviewBadge";
import FeatureIcon from "@/components/FeatureIcon";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const DROPDOWN_SUBJECTS: {
  name: string;
  icon: string;
  iconColor: string;
  prefix: string;
  grades: number[];
  hub?: string;
}[] = [
  { name: "English", icon: "📖", iconColor: "text-orange-500", prefix: "", grades: [5, 6, 7, 8, 9, 10, 11, 12] },
  { name: "Maths", icon: "🔢", iconColor: "text-emerald-500", prefix: "maths", grades: [5, 6, 7, 8, 9, 10, 11, 12], hub: "/quiz/maths" },
  { name: "Science", icon: "⚛️", iconColor: "text-purple-500", prefix: "science", grades: [5, 6, 7, 8, 9, 10], hub: "/quiz/science" },
  { name: "Physics", icon: "⚡", iconColor: "text-sky-500", prefix: "physics", grades: [11, 12], hub: "/quiz/physics" },
  { name: "Chemistry", icon: "🧪", iconColor: "text-teal-500", prefix: "chemistry", grades: [11, 12], hub: "/quiz/chemistry" },
  { name: "Biology", icon: "🧬", iconColor: "text-green-500", prefix: "biology", grades: [11, 12], hub: "/quiz/biology" },
  { name: "Maths Higher (JEE)", icon: "📐", iconColor: "text-rose-500", prefix: "maths-higher", grades: [11, 12], hub: "/quiz/maths-higher" },
];


const grades = (prefix: string, gs: number[]): [string, string][] =>
  gs.map((g) => [String(g), `/quiz/${prefix}${prefix ? "/" : ""}${g}`]);

const NAV_MENUS: {
  label: string;
  rows: { name: string; icon: string; iconColor: string; hub?: string; links: [string, string][] }[];
}[] = [
  {
    label: "English",
    rows: [
      { name: "English", icon: "📖", iconColor: "text-orange-500", links: grades("", [5, 6, 7, 8, 9, 10, 11, 12]) },
      { name: "English by Level", icon: "🔤", iconColor: "text-amber-500", hub: "/quiz/english", links: [["A2 Elementary", "/quiz/english/a2"], ["B1 Intermediate", "/quiz/english/b1"]] },
    ],
  },
  {
    label: "Maths",
    rows: [
      { name: "Maths", icon: "🔢", iconColor: "text-emerald-500", hub: "/quiz/maths", links: grades("maths", [5, 6, 7, 8, 9, 10, 11, 12]) },
      { name: "Maths Higher (JEE)", icon: "📐", iconColor: "text-rose-500", hub: "/quiz/maths-higher", links: grades("maths-higher", [11, 12]) },
    ],
  },
  {
    label: "Science",
    rows: [
      { name: "Science", icon: "⚛️", iconColor: "text-purple-500", hub: "/quiz/science", links: grades("science", [5, 6, 7, 8, 9, 10]) },
      { name: "Physics", icon: "⚡", iconColor: "text-sky-500", hub: "/quiz/physics", links: grades("physics", [11, 12]) },
      { name: "Chemistry", icon: "🧪", iconColor: "text-teal-500", hub: "/quiz/chemistry", links: grades("chemistry", [11, 12]) },
      { name: "Biology", icon: "🧬", iconColor: "text-green-500", hub: "/quiz/biology", links: grades("biology", [11, 12]) },
    ],
  },
  {
    label: "Languages",
    rows: [
      { name: "Foreign languages", icon: "🌍", iconColor: "text-sky-500", links: [["French", "/quiz/french"], ["German", "/quiz/german"], ["Spanish", "/quiz/spanish"], ["Japanese", "/japanese"]] },
      { name: "Third language (CBSE)", icon: "🔤", iconColor: "text-amber-500", hub: "/third-language", links: [["Hindi", "/third-language/hindi/class-6"], ["Kannada", "/third-language/kannada/class-6"]] },
    ],
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // Desktop/tablet dropdowns: hover works with a mouse, but touch screens
  // (iPad) have no hover and Safari does not focus a tapped button, so the
  // menus also open and close on tap.
  const [openNav, setOpenNav] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  useEffect(() => setOpenNav(null), [pathname]);
  useEffect(() => {
    if (!openNav) return;
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenNav(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenNav(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openNav]);

  return (
    <header className="tpg-header bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2" aria-label="The Practise Ground — home">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <nav ref={navRef} className="tpg-nav hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_MENUS.map((menu) => (
              <div key={menu.label} className="relative group">
                <button
                  type="button"
                  aria-expanded={openNav === menu.label}
                  aria-haspopup="true"
                  onClick={() => setOpenNav(openNav === menu.label ? null : menu.label)}
                  className="text-gray-700 hover:text-brand-orange transition-colors font-medium flex items-center gap-1"
                >
                  {menu.label}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className={`absolute top-full ${menu.label === "English" ? "left-0" : menu.label === "Languages" ? "right-0" : "left-1/2 -translate-x-1/2"} mt-1 bg-white rounded-xl shadow-lg border p-3 w-max min-w-[260px] ${openNav === menu.label ? "opacity-100 visible" : "opacity-0 invisible"} group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all`}>
                  {menu.rows.map((row) => (
                    <div key={row.name} className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-50">
                      <span className="flex items-center gap-2 w-40 shrink-0 text-sm font-semibold text-gray-800">
                        <FeatureIcon emoji={row.icon} size="bare" className={row.iconColor} />
                        {row.hub ? (
                          <Link href={row.hub} className="hover:text-brand-orange">{row.name}</Link>
                        ) : (
                          row.name
                        )}
                      </span>
                      <span className="flex flex-wrap gap-1">
                        {row.links.map(([label, href]) => (
                          <Link
                            key={href}
                            href={href}
                            aria-label={/^\d+$/.test(label) ? `${row.name} Grade ${label}` : undefined}
                            className={`${/^\d+$/.test(label) ? "min-w-7 px-1.5" : "px-2.5"} h-7 inline-flex items-center justify-center rounded-md bg-gray-100 text-xs font-semibold text-gray-700 hover:bg-brand-orange hover:text-white transition-colors whitespace-nowrap`}
                          >
                            {label}
                          </Link>
                        ))}
                      </span>
                    </div>
                  ))}
                  {menu.label !== "Languages" && (
                    <div className="mt-2 pt-2 border-t flex items-center gap-4 px-2 text-xs">
                      <span className="font-bold text-gray-400 uppercase tracking-wider">More practice</span>
                      <Link href="/summer-challenge" className="font-semibold text-brand-orange hover:text-orange-600">8-Week Challenge</Link>
                      <Link href="/fun" className="font-semibold text-gray-600 hover:text-brand-orange">Fun Quizzes</Link>
                    </div>
                  )}
                </div>
              </div>
            ))}
            <ReviewBadge />
          </nav>

          <ReviewBadge className="md:hidden ml-auto mr-3 text-sm text-white" />

          {/* Mobile menu button */}
          <button
            className="tpg-menu-btn md:hidden p-3 min-h-11 min-w-11 flex items-center justify-center text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav — full-screen scrollable overlay */}
      {menuOpen && (
        <div className="md:hidden fixed left-0 right-0 top-16 bottom-0 z-40 bg-white overflow-y-auto overscroll-contain" style={{ height: 'calc(100dvh - 4rem)' }}>
          <div className="px-5 pt-4 pb-1 text-xs font-bold text-gray-400 uppercase tracking-wider">Pick a subject and grade</div>
          <div className="px-3">
            {DROPDOWN_SUBJECTS.map((s) => (
              <div key={s.name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-2 py-2.5 border-b border-gray-100">
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <FeatureIcon emoji={s.icon} size="bare" className={s.iconColor} />
                  {s.hub ? (
                    <Link href={s.hub} onClick={closeMenu}>{s.name}</Link>
                  ) : (
                    s.name
                  )}
                </span>
                <span className="flex flex-wrap gap-1.5">
                  {s.grades.map((g) => (
                    <Link
                      key={g}
                      href={`/quiz/${s.prefix}${s.prefix ? "/" : ""}${g}`}
                      onClick={closeMenu}
                      aria-label={`${s.name} Grade ${g}`}
                      className="w-9 h-10 inline-flex items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-700 active:bg-brand-orange active:text-white hover:bg-brand-orange hover:text-white transition-colors"
                    >
                      {g}
                    </Link>
                  ))}
                </span>
              </div>
            ))}
            <div className="px-2 py-3 border-b border-gray-100">
              <span className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
                <FeatureIcon emoji="🌍" size="bare" className="text-sky-500" />
                Languages
              </span>
              <span className="flex flex-wrap gap-1.5">
                {[
                  ["French", "/quiz/french"],
                  ["German", "/quiz/german"],
                  ["Spanish", "/quiz/spanish"],
                  ["Japanese", "/japanese"],
                  ["Hindi", "/third-language/hindi/class-6"],
                  ["Kannada", "/third-language/kannada/class-6"],
                ].map(([label, href]) => (
                  <Link key={href} href={href} onClick={closeMenu} className="h-10 px-3 inline-flex items-center rounded-lg bg-gray-100 text-sm text-gray-700 hover:bg-brand-orange hover:text-white transition-colors">
                    {label}
                  </Link>
                ))}
              </span>
            </div>
            <div className="px-2 py-3">
              <span className="flex items-center gap-2 text-sm font-semibold text-gray-800 mb-2">
                <FeatureIcon emoji="🔤" size="bare" className="text-amber-500" />
                English by Level
              </span>
              <span className="flex flex-wrap gap-1.5">
                <Link href="/quiz/english/a2" onClick={closeMenu} className="h-10 px-3 inline-flex items-center rounded-lg bg-gray-100 text-sm text-gray-700 hover:bg-brand-orange hover:text-white transition-colors">A2 Elementary</Link>
                <Link href="/quiz/english/b1" onClick={closeMenu} className="h-10 px-3 inline-flex items-center rounded-lg bg-gray-100 text-sm text-gray-700 hover:bg-brand-orange hover:text-white transition-colors">B1 Intermediate</Link>
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="border-t border-gray-200 mt-2">
            <Link href="/summer-challenge" onClick={closeMenu} className="flex items-center gap-3 px-5 py-3.5 text-brand-orange hover:bg-orange-50 font-semibold text-sm min-h-12">
              <FeatureIcon emoji="📅" size="bare" /> 8-Week Challenge
            </Link>
            <Link href="/fun" onClick={closeMenu} className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-gray-50 font-medium text-sm min-h-12">
              <FeatureIcon emoji="🧠" size="bare" className="text-gray-500" /> Fun Quizzes
            </Link>
            <Link href="/posters-printables" onClick={closeMenu} className="flex items-center gap-3 px-5 py-3.5 text-gray-700 hover:bg-gray-50 font-medium text-sm min-h-12">
              <FeatureIcon emoji="🖨️" size="bare" className="text-gray-500" /> Printables
            </Link>
          </div>

          {/* Bottom padding for safe area on notched phones */}
          <div className="h-20" />
        </div>
      )}
    </header>
  );
}
