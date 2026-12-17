import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import KanaChart from "@/components/KanaChart";
import { BASIC, DAKUTEN, YOON, FIRST_WORDS } from "@/data/hiragana";
import { fitDescription } from "@/lib/meta";

const jp = Noto_Sans_JP({ weight: ["400", "700"], display: "swap", preload: false, variable: "--font-jp" });

const URL = "https://www.thepractiseground.in/japanese/hiragana-chart";
const TITLE = "Hiragana Chart with Romaji: All 46 Characters + Free Printable PDF";

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(
    "Free hiragana chart with romaji: all 46 basic characters, dakuten (が, ぱ) and combinations (きゃ, しょ). Tap to hear each sound, hide the romaji to test yourself, and download a printable A4 chart."
  ),
  keywords: [
    "hiragana chart", "hiragana chart with romaji", "hiragana chart pdf", "printable hiragana chart",
    "learn hiragana", "hiragana practice", "japanese alphabet", "jlpt n5 hiragana",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: fitDescription("All 46 hiragana with romaji, plus dakuten and combinations. Tap to hear each sound. Free printable A4 PDF."),
    url: URL,
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.thepractiseground.in/posters/thumbnails/hiragana-chart-poster.png", width: 600, height: 848, alt: "Printable hiragana chart with romaji" }],
  },
};

const faqs: { q: string; a: string }[] = [
  { q: "What is hiragana?", a: "Hiragana is one of the three scripts used to write Japanese. Each character stands for a sound (a syllable), not a single letter: か is “ka”, さ is “sa”. It is used for native Japanese words and for grammar endings, and it is the first script every learner studies." },
  { q: "How many hiragana characters are there?", a: "There are 46 basic hiragana. Adding the two marks ゛ (dakuten) and ゜ (handakuten) gives 25 more sounds, such as が “ga” and ぱ “pa”. Combining a character with a small ゃ, ゅ or ょ gives 33 more, such as きゃ “kya”. This chart shows all 104." },
  { q: "What is the difference between hiragana and katakana?", a: "They cover the same sounds but look different and are used for different words. Hiragana (rounded, like か) is for Japanese words and grammar. Katakana (angular, like カ) is mainly for foreign words and names, such as コーヒー “kōhī” (coffee) and インド “Indo” (India)." },
  { q: "How long does it take to learn hiragana?", a: "Many learners can read all 46 basic characters within one to two weeks of short daily practice. Learn one row at a time (a, ka, sa…), say each sound aloud, and test yourself with the romaji hidden." },
  { q: "Why is は sometimes read “wa”?", a: "When は is used as the topic particle (as in わたしは, “as for me”), it is pronounced “wa”. In the same way, the particle へ is pronounced “e”, and the particle を is pronounced “o”. Everywhere else they keep their normal sounds." },
  { q: "What does a small っ do?", a: "A small っ (tsu) is not pronounced on its own. It doubles the consonant that follows, creating a short pause: きて “kite” (come) becomes きって “kitte” (stamp)." },
  { q: "What is romaji?", a: "Romaji is Japanese written in the English (Latin) alphabet. This chart uses the Hepburn system, which most textbooks use: し is “shi”, ち is “chi”, つ is “tsu” and ふ is “fu”." },
  { q: "Do I need hiragana for JLPT N5?", a: "Yes. JLPT N5 questions are written in Japanese script, not romaji, so you need to read hiragana and katakana before you start N5 vocabulary, kanji and grammar." },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: "Hiragana Chart with Romaji",
    url: URL,
    inLanguage: ["en", "ja"],
    learningResourceType: "Reference chart",
    educationalLevel: "Beginner",
    teaches: "Reading the Japanese hiragana script",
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
      { "@type": "ListItem", position: 3, name: "Hiragana Chart", item: URL },
    ],
  },
];

const VOWELS = ["a", "i", "u", "e", "o"];

export default function HiraganaChartPage() {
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
            <span className="text-gray-800 font-medium">Hiragana Chart</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Hiragana Chart <span className="text-brand-orange">with Romaji</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            All 46 basic hiragana, plus the 25 voiced sounds and 33 combinations. Tap a character to hear it, hide the romaji to test yourself, and print the free A4 chart.
          </p>
          <p lang="ja" className={`mt-5 inline-block bg-white/10 text-white rounded-xl px-4 py-2 text-2xl tracking-widest`}>
            あいうえお
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Printable */}
        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-5 sm:p-7 grid sm:grid-cols-[170px_1fr] gap-6 items-center">
          <Image src="/posters/thumbnails/hiragana-chart-poster.png" alt="Printable hiragana chart with romaji, A4 PDF" width={600} height={848} className="w-40 mx-auto rounded-lg shadow-md border border-gray-200" />
          <div>
            <h2 className="text-2xl font-bold text-brand-navy mb-2">Free printable hiragana chart (A4 PDF)</h2>
            <p className="text-gray-700 mb-4">
              One page with all 46 basic characters in large type, the voiced sounds and the combinations, each with its romaji. Print it for your desk or wall, or pin it on the classroom noticeboard.
            </p>
            <a href="/posters/hiragana-chart-poster.pdf" download className="inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
              Download the PDF <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <div>
          <KanaChart
            script="hiragana"
            sections={[
              { id: "basic", title: "The 46 basic hiragana", intro: "Read across each row: the vowel sounds a, i, u, e, o, then the same vowels with k, s, t and so on. Characters with an amber dot have a special reading, explained below the chart.", rows: BASIC, cols: VOWELS },
              { id: "dakuten", title: "Dakuten and handakuten: 25 voiced sounds", intro: "Two small marks change the sound. ゛ (dakuten) turns k into g, s into z, t into d and h into b. ゜ (handakuten) turns h into p.", rows: DAKUTEN, cols: VOWELS },
              { id: "yoon", title: "Combinations (yōon): 33 sounds", intro: "A character from the i-column plus a small ゃ, ゅ or ょ makes one blended sound: き + ゃ = きゃ “kya”. The small character is written about half size.", rows: YOON, cols: ["ya", "yu", "yo"] },
            ]}
          />
        </div>

        <section className="bg-brand-navy rounded-2xl p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Test yourself: hiragana quiz</h2>
            <p className="text-blue-100 mt-1">Practise one row at a time or all mixed, with instant answers. Free, no sign-up.</p>
          </div>
          <Link href="/japanese/hiragana-quiz" className="bg-brand-orange hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow transition-colors">
            Start the quiz →
          </Link>
        </section>

        {/* First words */}
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-1">Your first 10 words to read</h2>
          <p className="text-gray-600 mb-5">Once you know the chart, try these. Cover the romaji and read them aloud.</p>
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
          <h2 className="text-2xl font-bold text-brand-navy mb-4">How to learn hiragana: 3 steps</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              ["1", "One row a day", "Start with あいうえお. Add one row (か, さ, た…) each day, saying every sound aloud."],
              ["2", "Write it", "Copy each character five times. Writing by hand helps you tell look-alikes apart, such as さ and ち, or ぬ and め."],
              ["3", "Test yourself", "Hide the romaji on this page and read each row. Go back to any character you miss."],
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
            <Link href="/japanese/katakana-chart" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Next: katakana chart with romaji</Link>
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
