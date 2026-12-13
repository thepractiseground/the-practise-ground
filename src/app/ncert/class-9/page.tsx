import Link from "next/link";
import type { Metadata } from "next";
import HeroImage from "@/components/HeroImage";
import { NCERT_BOOKS, NCERT_SUBJECTS, getPublishedChapters } from "@/lib/ncert-class9";
import { fitDescription } from "@/lib/meta";

const BASE = "https://www.thepractiseground.in";

export const metadata: Metadata = {
  title: "Class 9 NCERT New Textbooks: Chapter-wise MCQs with Answers",
  description: fitDescription(
    "Free chapter-wise MCQ practice for the new Class 9 NCERT textbooks (2026-27): Science Exploration, Ganita Manjari and Kaveri. Instant scoring and explained answers."
  ),
  keywords: [
    "class 9 ncert mcq",
    "class 9 science exploration mcq",
    "ganita manjari class 9 questions",
    "kaveri class 9 questions",
    "class 9 new ncert book chapter wise questions",
  ],
  alternates: { canonical: `${BASE}/ncert/class-9` },
};

export default function NcertClass9Hub() {
  return (
    <div className="bg-theme-gradient min-h-screen pb-16">
      <section className="relative overflow-hidden py-12 sm:py-16">
        <HeroImage src="/images/og/og-science.png" alt="Class 9 NCERT practice illustration" overlay={0.6} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <nav className="text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Class 9 NCERT</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">Class 9 NCERT: Chapter-wise MCQs</h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Practice questions for every chapter of the new 2026-27 NCERT textbooks, with answers and a short reason for each.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {NCERT_SUBJECTS.map((s) => {
            const book = NCERT_BOOKS[s];
            const done = getPublishedChapters(s).length;
            const total = book.chapters.length;
            const body = (
              <>
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{book.subjectName}</span>
                <h2 className="text-xl font-bold text-brand-navy mt-1">{book.bookTitle}</h2>
                <p className="text-sm text-gray-600 mt-2">{total} chapters</p>
                <p className="text-sm font-semibold mt-3 text-purple-700">
                  {done === 0 ? "Coming soon" : done === total ? "All chapters ready →" : `${done} of ${total} chapters ready →`}
                </p>
              </>
            );
            return done > 0 ? (
              <Link key={s} href={`/ncert/class-9/${s}`} className="tpg-card block bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                {body}
              </Link>
            ) : (
              <div key={s} className="tpg-card bg-white/80 rounded-xl p-5 border border-gray-100 opacity-80">{body}</div>
            );
          })}
        </div>
        <p className="text-sm text-gray-600 mt-8">
          Questions are written by The Practise Ground from each chapter&apos;s ideas. Book and chapter names are from the official NCERT
          textbooks; read the books free at{" "}
          <a href="https://ncert.nic.in/textbook.php" className="underline" target="_blank" rel="noopener noreferrer">ncert.nic.in</a>.
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: BASE },
              { "@type": "ListItem", position: 2, name: "Class 9 NCERT", item: `${BASE}/ncert/class-9` },
            ],
          }),
        }}
      />
    </div>
  );
}
