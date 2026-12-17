import Link from "next/link";
import { Noto_Sans_JP } from "next/font/google";
import KanaQuiz from "@/components/KanaQuiz";
import type { QuizSet } from "@/data/kana-quiz";

const jp = Noto_Sans_JP({ weight: ["400", "700"], display: "swap", preload: false, variable: "--font-jp" });

export type FAQ = { q: string; a: string };

export default function KanaQuizPage({
  script,
  name,
  url,
  sample,
  sets,
  faqs,
  intro,
}: {
  script: "hiragana" | "katakana";
  name: string;
  url: string;
  sample: string;
  sets: QuizSet[];
  faqs: FAQ[];
  intro: string;
}) {
  const chartHref = `/japanese/${script}-chart`;
  const otherScript = script === "hiragana" ? "katakana" : "hiragana";
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${name} Quiz`,
      url,
      inLanguage: ["en", "ja"],
      learningResourceType: "Quiz",
      educationalLevel: "Beginner",
      teaches: `Reading the Japanese ${script} script`,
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
        { "@type": "ListItem", position: 3, name: `${name} Chart`, item: `https://www.thepractiseground.in${chartHref}` },
        { "@type": "ListItem", position: 4, name: `${name} Quiz`, item: url },
      ],
    },
  ];

  return (
    <div className={`${jp.variable} bg-theme-gradient min-h-screen [&_[lang=ja]]:font-[family-name:var(--font-jp)]`}>
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <section className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-gray-600" aria-label="Breadcrumb">
            <Link href="/" className="text-brand-orange hover:underline">Home</Link>
            <span>→</span>
            <Link href="/japanese" className="text-brand-orange hover:underline">Japanese</Link>
            <span>→</span>
            <Link href={chartHref} className="text-brand-orange hover:underline">{name} Chart</Link>
            <span>→</span>
            <span className="text-gray-800 font-medium">{name} Quiz</span>
          </nav>
        </div>
      </section>

      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            {name} Quiz: <span className="text-brand-orange">Free Practice</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">{intro}</p>
          <p lang="ja" className="mt-5 inline-block bg-white/10 text-white rounded-xl px-4 py-2 text-2xl tracking-widest">{sample}</p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-1">Choose a set</h2>
          <p className="text-gray-600 mb-4">
            Start with rows 1–3 and work down. Each round mixes up to 20 characters. Your best score for each set is saved on this device only.
          </p>
          <KanaQuiz script={script} sets={sets} chartHref={chartHref} />
        </section>

        <section className="grid sm:grid-cols-3 gap-4">
          {[
            ["Two ways to practise", `“Read” shows a ${script} character and asks for its sound. “Find” shows the sound and asks for the character, which is harder.`],
            ["Learn from mistakes", "Wrong answers show the right one. At the end, retry just the characters you missed until you get them all."],
            ["Keyboard friendly", "On a computer, press 1, 2, 3 or 4 to answer and Enter to move on after a wrong answer."],
          ].map(([t, d]) => (
            <div key={t} className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-brand-navy mb-1">{t}</h3>
              <p className="text-gray-700 text-sm">{d}</p>
            </div>
          ))}
        </section>

        <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-xl font-bold text-brand-navy mb-4">Keep going</h2>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <Link href={chartHref} className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">{name} chart with romaji + free PDF</Link>
            <Link href={`/japanese/${otherScript}-quiz`} className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">{otherScript === "hiragana" ? "Hiragana" : "Katakana"} quiz</Link>
            <Link href={`/japanese/${otherScript}-chart`} className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">{otherScript === "hiragana" ? "Hiragana" : "Katakana"} chart</Link>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="bg-white border border-gray-200 rounded-xl p-4">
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
