import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import KanaChart from "@/components/KanaChart";
import { BASIC, DAKUTEN, YOON, EXTENDED, FIRST_WORDS } from "@/data/katakana";
import { fitDescription } from "@/lib/meta";

const jp = Noto_Sans_JP({ weight: ["400", "700"], display: "swap", preload: false, variable: "--font-jp" });

const URL = "https://www.thepractiseground.in/japanese/katakana-chart";
const TITLE = "Katakana Chart with Romaji: All 46 Characters + Free Printable PDF";

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(
    "Free katakana chart with romaji: all 46 basic characters, dakuten (ガ, パ), combinations (キャ, ショ) and extra sounds for foreign words (ファ, ティ). Tap to hear each sound, hide the romaji to test yourself, and download a printable A4 chart."
  ),
  keywords: [
    "katakana chart", "katakana chart with romaji", "katakana chart pdf", "printable katakana chart",
    "learn katakana", "katakana practice", "katakana quiz", "japanese alphabet", "jlpt n5 katakana",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: fitDescription("All 46 katakana with romaji, plus dakuten, combinations and extra sounds for foreign words. Tap to hear each sound. Free printable A4 PDF."),
    url: URL,
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.thepractiseground.in/posters/thumbnails/katakana-chart-poster.png", width: 600, height: 848, alt: "Printable katakana chart with romaji" }],
  },
};

const faqs: { q: string; a: string }[] = [
  { q: "What is katakana?", a: "Katakana is one of the three scripts used to write Japanese. Like hiragana, each character stands for a sound: カ is “ka”, サ is “sa”. Katakana is mainly used for words borrowed from other languages, foreign names, and sound effects. Learners usually study it straight after hiragana." },
  { q: "How many katakana characters are there?", a: "There are 46 basic katakana. The marks ゛ and ゜ add 25 voiced sounds, such as ガ “ga” and パ “pa”, and a small ャ, ュ or ョ makes 33 combinations, such as キャ “kya”. Katakana also has extra combinations for foreign sounds, such as ファ “fa” and ティ “ti”. This chart shows all of them." },
  { q: "What is the difference between katakana and hiragana?", a: "They stand for the same sounds but look different. Hiragana is rounded (か) and is used for Japanese words and grammar. Katakana is angular (カ) and is used mainly for foreign words and names, such as インド “Indo” (India) and コーヒー “kōhī” (coffee)." },
  { q: "What does the dash ー mean in katakana?", a: "The long dash ー makes the vowel before it long. For example, コーヒー is read “kō-hī”, with both vowels held twice as long. In hiragana, long vowels are usually written with an extra vowel character instead." },
  { q: "How do I tell シ and ツ, or ソ and ン, apart?", a: "Look at the direction of the long stroke and where the short strokes sit. シ (shi) has two dots on the left and its long stroke sweeps upward. ツ (tsu) has two dots along the top and its long stroke sweeps downward. In the same way, ン (n) sweeps up and ソ (so) sweeps down." },
  { q: "How long does it take to learn katakana?", a: "If you already know hiragana, katakana usually takes about a week or two of short daily practice, because the sounds are the same. Practise reading loanwords you already know, such as テレビ (terebi, television) and バス (basu, bus)." },
  { q: "Is ヲ still used?", a: "Very rarely. In modern Japanese the particle “o” is written in hiragana as を, so ヲ almost never appears in everyday text. It is still part of the standard katakana chart." },
  { q: "Do I need katakana for JLPT N5?", a: "Yes. JLPT N5 questions are written in Japanese script, and many everyday N5 words are loanwords written in katakana, so you need to read it along with hiragana." },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "Katakana Chart with Romaji",
    url: URL,
    inLanguage: ["en", "ja"],
    learningResourceType: "Reference chart",
    educationalLevel: "Beginner",
    teaches: "Reading the Japanese katakana script",
    isAccessibleForFree: true,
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
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thepractiseground.in" },
      { "@type": "ListItem", position: 2, name: "Japanese", item: "https://www.thepractiseground.in/japanese" },
      { "@type": "ListItem", position: 3, name: "Katakana Chart", item: URL },
    ],
  },
];

const VOWELS = ["a", "i", "u", "e", "o"];

export default function KatakanaChartPage() {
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
            <Link href="/japanese" className="text-brand-orange hover:underline">Japanese</Link>
            <span>→</span>
            <span className="text-gray-800 font-medium">Katakana Chart</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Katakana Chart <span className="text-brand-orange">with Romaji</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            All 46 basic katakana, plus the voiced sounds, combinations and the extra sounds used for foreign words. Tap a character to hear it, hide the romaji to test yourself, and print the free A4 chart.
          </p>
          <p lang="ja" className="mt-5 inline-block bg-white/10 text-white rounded-xl px-4 py-2 text-2xl tracking-widest">
            アイウエオ
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Printable */}
        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-5 sm:p-7 grid sm:grid-cols-[170px_1fr] gap-6 items-center">
          <Image src="/posters/thumbnails/katakana-chart-poster.png" alt="Printable katakana chart with romaji, A4 PDF" width={600} height={848} className="w-40 mx-auto rounded-lg shadow-md border border-gray-200" />
          <div>
            <h2 className="text-2xl font-bold text-brand-navy mb-2">Free printable katakana chart (A4 PDF)</h2>
            <p className="text-gray-700 mb-4">
              One page with all 46 basic characters in large type, the voiced sounds, the combinations and the extra sounds for foreign words, each with its romaji. Print it for your desk or wall, or pin it on the classroom noticeboard.
            </p>
            <a href="/posters/katakana-chart-poster.pdf" download className="inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
              Download the PDF <span aria-hidden="true">↓</span>
            </a>
            <p className="text-sm text-gray-600 mt-3">
              New to Japanese? Start with the <Link href="/japanese/hiragana-chart" className="text-brand-orange font-semibold hover:underline">hiragana chart</Link>: it has the same sounds.
            </p>
          </div>
        </section>

        <div>
          <KanaChart
            script="katakana"
            sections={[
              { id: "basic", title: "The 46 basic katakana", intro: "Read across each row: the vowel sounds a, i, u, e, o, then the same vowels with k, s, t and so on. Characters with an amber dot have a note below the chart, including the look-alikes シ and ツ, and ソ and ン.", rows: BASIC, cols: VOWELS },
              { id: "dakuten", title: "Dakuten and handakuten: 25 voiced sounds", intro: "The same two marks as in hiragana. ゛ (dakuten) turns k into g, s into z, t into d and h into b. ゜ (handakuten) turns h into p.", rows: DAKUTEN, cols: VOWELS },
              { id: "yoon", title: "Combinations (yōon): 33 sounds", intro: "A character from the i-column plus a small ャ, ュ or ョ makes one blended sound: キ + ャ = キャ “kya”.", rows: YOON, cols: ["ya", "yu", "yo"] },
              { id: "extended", title: "Extra sounds for foreign words", intro: "Katakana adds a small ァ, ィ, ゥ, ェ or ォ to write sounds Japanese does not otherwise have, such as “fa” in ファン (fan) and “ti” in パーティー (party).", rows: EXTENDED, cols: ["", "", "", ""] },
            ]}
          />
        </div>

        <section className="bg-brand-navy rounded-2xl p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Test yourself: katakana quiz</h2>
            <p className="text-blue-100 mt-1">Practise one row at a time or all mixed, with instant answers. Free, no sign-up.</p>
          </div>
          <Link href="/japanese/katakana-quiz" className="bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
            Start the quiz →
          </Link>
        </section>

        {/* Long vowel */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-2">
            The long-vowel dash <span lang="ja">ー</span>
          </h2>
          <p className="text-gray-700 leading-relaxed">
            In katakana, a dash <span lang="ja" className="font-bold">ー</span> after a character makes its vowel long. Hold the sound for twice as long:{" "}
            <span lang="ja" className="font-bold text-brand-navy">ノート</span> is “nōto” (notebook), not “noto”. In vertical writing the dash is drawn as a vertical line.
          </p>
        </section>

        {/* First words */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-1">Your first 10 words to read</h2>
          <p className="text-gray-600 mb-5">Most katakana words come from English or other languages, so you may guess them once you sound them out. Cover the romaji and try.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {FIRST_WORDS.map((w) => (
              <div key={w.kana} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
                <span lang="ja" className="text-3xl text-brand-navy shrink-0 min-w-[5.5rem]">{w.kana}</span>
                <div>
                  <p className="font-semibold text-gray-900">{w.romaji} <span className="font-normal text-gray-600">· {w.meaning}</span></p>
                  {w.shows && <p className="text-xs text-brand-orange font-semibold mt-0.5">{w.shows}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How to learn */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">How to learn katakana: 3 steps</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              ["1", "Learn hiragana first", "Katakana has the same sounds, so once you know hiragana you only need to learn new shapes."],
              ["2", "Sort the look-alikes", "Practise シ/ツ and ソ/ン side by side. Watch the direction of the long stroke."],
              ["3", "Read loanwords", "Sound out menus, brand names and words like テレビ. Hide the romaji on this page to test yourself."],
            ].map(([n, t, d]) => (
              <div key={n} className="bg-white border border-gray-200 rounded-2xl p-5">
                <span className="w-9 h-9 rounded-full bg-brand-orange text-white font-bold inline-flex items-center justify-center mb-3">{n}</span>
                <h3 className="font-bold text-brand-navy mb-1">{t}</h3>
                <p className="text-gray-700 text-sm">{d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-xl font-bold text-brand-navy mb-4">More language practice</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            <Link href="/japanese/hiragana-chart" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Hiragana chart with romaji</Link>
            <Link href="/quiz/french" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Free French quizzes (A1–C1)</Link>
            <Link href="/quiz/german" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Free German quizzes (A1–C1)</Link>
            <Link href="/quiz/spanish" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Free Spanish quizzes (A1–C1)</Link>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-gray-200 rounded-xl p-4 group">
                <summary className="font-bold text-brand-navy cursor-pointer">{f.q}</summary>
                <p className="text-gray-700 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
