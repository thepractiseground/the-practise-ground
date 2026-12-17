import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { fitDescription } from "@/lib/meta";

const jp = Noto_Sans_JP({ weight: ["400", "700"], display: "swap", preload: false, variable: "--font-jp" });

const BASE = "https://www.thepractiseground.in";
const URL = `${BASE}/japanese`;
const TITLE = "Learn Japanese for Beginners: Hiragana and Katakana Charts, Quizzes and Printables";

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(
    "Start learning Japanese for free: hiragana and katakana charts with romaji and audio, practice quizzes with instant answers, and printable A4 charts. No sign-up."
  ),
  keywords: [
    "learn japanese", "japanese for beginners", "japanese alphabet", "hiragana and katakana",
    "learn hiragana", "learn katakana", "japanese practice", "free japanese lessons",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: fitDescription("Hiragana and katakana charts, quizzes and printables. Free, no sign-up."),
    url: URL,
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
    images: [{ url: `${BASE}/posters/thumbnails/hiragana-chart-poster.png`, width: 600, height: 848, alt: "Hiragana chart with romaji" }],
  },
};

type Step = { n: number; href: string; kana: string; title: string; desc: string; tag: string };

const steps: Step[] = [
  { n: 1, href: "/japanese/hiragana-chart", kana: "あ", title: "Hiragana chart", desc: "Learn the 46 basic characters, one row at a time. Tap each one to hear it.", tag: "Start here" },
  { n: 2, href: "/japanese/hiragana-quiz", kana: "あ?", title: "Hiragana quiz", desc: "Test yourself row by row, then all mixed. Retry the ones you miss.", tag: "Then practise" },
  { n: 3, href: "/japanese/katakana-chart", kana: "ア", title: "Katakana chart", desc: "The same sounds in the script used for foreign words, like インド (India).", tag: "Next script" },
  { n: 4, href: "/japanese/katakana-quiz", kana: "ア?", title: "Katakana quiz", desc: "Practise katakana, including look-alikes such as シ and ツ.", tag: "Then practise" },
];

const faqs: { q: string; a: string }[] = [
  { q: "Where should a beginner start with Japanese?", a: "Start with hiragana, the 46 basic characters used for Japanese words and grammar. Once you can read them, learn katakana, which covers the same sounds and is used mainly for foreign words. Most learners take a week or two for each script with short daily practice." },
  { q: "How many scripts does Japanese use?", a: "Three, often in the same sentence. Hiragana and katakana each stand for sounds. Kanji are characters that came from Chinese and carry meaning as well as sound. Beginners learn hiragana and katakana first, then add kanji gradually." },
  { q: "Can I learn Japanese with romaji only?", a: "Romaji (Japanese written in English letters) helps at the very start, but real Japanese text, textbooks and the JLPT exam use Japanese script. Learning hiragana and katakana early makes everything after it easier." },
  { q: "Is this free? Do I need an account?", a: "Everything here is free and needs no sign-up. Quiz scores are saved only on your own device." },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Learn Japanese for Beginners",
    url: URL,
    inLanguage: ["en", "ja"],
    isAccessibleForFree: true,
    hasPart: steps.map((s) => ({ "@type": "LearningResource", name: s.title, url: `${BASE}${s.href}` })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE },
      { "@type": "ListItem", position: 2, name: "Japanese", item: URL },
    ],
  },
];

// Example sentence showing all three scripts. 私はインドの学生です = "I am a student from India."
const SENTENCE: { text: string; script: "kanji" | "hiragana" | "katakana"; romaji: string }[] = [
  { text: "私", script: "kanji", romaji: "watashi" },
  { text: "は", script: "hiragana", romaji: "wa" },
  { text: "インド", script: "katakana", romaji: "Indo" },
  { text: "の", script: "hiragana", romaji: "no" },
  { text: "学生", script: "kanji", romaji: "gakusei" },
  { text: "です", script: "hiragana", romaji: "desu" },
];
const SCRIPT_STYLE = {
  hiragana: "bg-orange-100 text-orange-800 border-orange-300",
  katakana: "bg-sky-100 text-sky-800 border-sky-300",
  kanji: "bg-emerald-100 text-emerald-800 border-emerald-300",
};

export default function JapanesePage() {
  return (
    <div className={`${jp.variable} bg-theme-gradient min-h-screen [&_[lang=ja]]:font-[family-name:var(--font-jp)]`}>
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <section className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="text-brand-orange hover:underline">Home</Link>
            <span>→</span>
            <span className="text-gray-800 font-medium">Japanese</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Learn Japanese: <span className="text-brand-orange">Start Here</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            Free charts, quizzes and printables for complete beginners. Follow the four steps below: learn hiragana, practise it, then do the same for katakana. No sign-up.
          </p>
          <p lang="ja" className="mt-5 inline-block bg-white/10 text-white rounded-xl px-4 py-2 text-2xl tracking-widest">
            あいうえお・アイウエオ
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Path */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-1">Your path: 4 steps</h2>
          <p className="text-gray-600 mb-5">Do them in order. Each step takes a few short sessions.</p>
          <ol className="grid sm:grid-cols-2 gap-4">
            {steps.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="group bg-white rounded-2xl p-5 flex items-start gap-4 h-full hover:bg-orange-50 transition-colors"
                >
                  <span lang="ja" className="shrink-0 w-16 h-16 rounded-xl bg-brand-navy text-white text-2xl font-bold flex items-center justify-center">
                    {s.kana}
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold uppercase tracking-wide text-brand-orange">Step {s.n} · {s.tag}</span>
                    </span>
                    <span className="block text-lg font-bold text-brand-navy group-hover:underline">{s.title} →</span>
                    <span className="block text-gray-600 text-sm mt-1">{s.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Three scripts */}
        <section className="bg-white rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">Japanese uses three scripts</h2>
          <p className="text-gray-700 mb-5">
            One sentence can mix all three. Here is “I am a student from India”, coloured by script:
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {SENTENCE.map((w, i) => (
              <span key={i} className={`border rounded-xl px-3 py-2 text-center ${SCRIPT_STYLE[w.script]}`}>
                <span lang="ja" className="block text-2xl font-bold">{w.text}</span>
                <span className="block text-xs mt-0.5">{w.romaji}</span>
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-500 mb-6">
            は is read “wa” here because it is a grammar particle.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className={`border rounded-xl p-4 ${SCRIPT_STYLE.hiragana}`}>
              <p className="font-bold">Hiragana <span lang="ja">ひらがな</span></p>
              <p className="text-sm mt-1">Sounds. Used for Japanese words and grammar endings. Learn this first.</p>
            </div>
            <div className={`border rounded-xl p-4 ${SCRIPT_STYLE.katakana}`}>
              <p className="font-bold">Katakana <span lang="ja">カタカナ</span></p>
              <p className="text-sm mt-1">The same sounds, written differently. Used mainly for foreign words and names.</p>
            </div>
            <div className={`border rounded-xl p-4 ${SCRIPT_STYLE.kanji}`}>
              <p className="font-bold">Kanji <span lang="ja">漢字</span></p>
              <p className="text-sm mt-1">Characters from Chinese that carry meaning. Added gradually after the first two.</p>
            </div>
          </div>
        </section>

        {/* Printables */}
        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">Free printable charts (A4 PDF)</h2>
          <p className="text-gray-700 mb-5">For your desk, wall or classroom noticeboard. Each has a QR code that opens its quiz.</p>
          <div className="grid grid-cols-2 gap-5 max-w-md">
            {[
              { file: "hiragana-chart-poster", name: "Hiragana chart" },
              { file: "katakana-chart-poster", name: "Katakana chart" },
            ].map((p) => (
              <a key={p.file} href={`/posters/${p.file}.pdf`} download className="group block text-center">
                <Image
                  src={`/posters/thumbnails/${p.file}.png`}
                  alt={`Printable ${p.name.toLowerCase()} with romaji, A4 PDF`}
                  width={600}
                  height={848}
                  className="w-full rounded-lg shadow-md border border-gray-200"
                />
                <span className="inline-block mt-2 font-bold text-brand-orange group-hover:underline">{p.name} ↓</span>
              </a>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white rounded-xl p-4">
                <summary className="font-semibold text-brand-navy cursor-pointer">{f.q}</summary>
                <p className="text-gray-700 mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
