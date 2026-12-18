import Link from "next/link";
import type { Metadata } from "next";
import { BUNDLES, totalQuestions } from "@/data/board-revision";
import { fitDescription } from "@/lib/meta";

const URL = "https://www.thepractiseground.in/board-exam-revision";
const TITLE = "CBSE Board Exam Revision: Class 10 and Class 12 Chapter-wise MCQs";
const DESC =
  "Free CBSE board exam revision bundles: chapter-wise MCQs with explanations and a printable 6-week plan for Class 10 Maths and Science and Class 12 Maths, Physics, Chemistry and Biology.";

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(DESC),
  keywords: [
    "cbse board exam revision", "class 10 board exam preparation", "class 12 board exam preparation",
    "chapter wise mcq class 10", "chapter wise mcq class 12", "board exam revision plan",
  ],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, siteName: "The Practise Ground", locale: "en_IN", type: "website" },
};

export default function BoardRevisionHub() {
  return (
    <div className="bg-theme-gradient min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thepractiseground.in" },
              { "@type": "ListItem", position: 2, name: "Board Exam Revision", item: URL },
            ],
          }),
        }}
      />
      <header className="bg-brand-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight">
            Board Exam <span className="text-brand-orange">Revision</span>
          </h1>
          <p className="text-lg text-blue-100 mt-4 max-w-3xl">
            Chapter-wise MCQs with an explanation for every answer, revision tests, practice papers and a printable 6-week plan. Built on the current NCERT books used by CBSE. Free, with no sign-up.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        <section className="grid sm:grid-cols-2 gap-5">
          {BUNDLES.map((b) => (
            <Link
              key={b.slug}
              href={`/board-exam-revision/${b.slug}`}
              className="block bg-white hover:bg-orange-50 border border-gray-200 rounded-2xl p-6 shadow-sm transition-colors"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-brand-orange mb-1">Class {b.grade}</p>
              <h2 className="text-2xl font-bold text-brand-navy">{b.title}</h2>
              <p className="text-gray-700 mt-2">
                {b.chapters.length} chapters · {totalQuestions(b).toLocaleString("en-IN")} questions · 6-week plan
              </p>
              <p className="text-brand-orange font-semibold mt-3">Open the revision bundle →</p>
            </Link>
          ))}
        </section>

        <section className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
          <h2 className="text-2xl font-bold text-brand-navy mb-3">How to use a revision bundle</h2>
          <ol className="space-y-2 text-gray-800 leading-relaxed list-decimal list-inside">
            <li>Print the 6-week plan, or keep the page open on your phone.</li>
            <li>Each week, take the chapter quizzes in the plan. Two or three a day is enough.</li>
            <li>Read the explanation for every question you get wrong, then note the idea you missed.</li>
            <li>Finish each group of chapters with its revision test, where there is one.</li>
            <li>In the last week, take the mixed papers and retake any quiz where you scored under 70%.</li>
          </ol>
          <p className="text-gray-600 mt-4">
            Your scores are saved only on your own device, so you can see at a glance which quizzes you have done.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-brand-navy mb-3">More practice</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            <Link href="/quiz/maths/10" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">All Class 10 Maths quizzes</Link>
            <Link href="/quiz/10" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Class 10 English quizzes</Link>
            <Link href="/physics-numericals" className="block bg-gray-50 hover:bg-orange-50 border border-gray-200 rounded-xl p-4 font-semibold text-brand-navy">Physics numericals with solutions</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
