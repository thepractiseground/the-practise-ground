import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import HeroImage from "@/components/HeroImage";
import ProgressMark from "@/components/ProgressMark";
import ContinueBanner from "@/components/ContinueBanner";
import { NCERT_BOOKS, NCERT_SUBJECTS, isNcertSubject, getPublishedChapters, chapterPath } from "@/lib/ncert-class9";
import { fitDescription } from "@/lib/meta";

const BASE = "https://www.thepractiseground.in";

interface Props {
  params: Promise<{ subject: string }>;
}

export async function generateStaticParams() {
  return NCERT_SUBJECTS.filter((s) => getPublishedChapters(s).length > 0).map((subject) => ({ subject }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject } = await params;
  if (!isNcertSubject(subject)) return { title: "Not Found" };
  const book = NCERT_BOOKS[subject];
  return {
    title: `Class 9 ${book.subjectName} ${book.bookTitle}: Chapter-wise MCQs with Answers`,
    description: fitDescription(`Free MCQ practice for every chapter of the new Class 9 NCERT ${book.subjectName} textbook ${book.bookTitle} (2026-27). Instant scoring and an explanation for each answer.`),
    keywords: [
      `class 9 ${book.subjectName.toLowerCase()} ${book.bookTitle.toLowerCase()} mcq`,
      `class 9 ${book.subjectName.toLowerCase()} new ncert book questions`,
      `${book.bookTitle.toLowerCase()} class 9 chapter wise questions`,
    ],
    alternates: { canonical: `${BASE}/ncert/class-9/${subject}` },
  };
}

const HERO: Record<string, string> = {
  science: "/images/og/og-science.png",
  maths: "/images/og/og-maths.png",
  english: "/images/og/og-english.png",
};

export default async function NcertSubjectPage({ params }: Props) {
  const { subject } = await params;
  if (!isNcertSubject(subject)) notFound();
  const book = NCERT_BOOKS[subject];
  const published = new Map(getPublishedChapters(subject).map((c) => [c.week, c]));
  if (published.size === 0) notFound();

  return (
    <div className="bg-theme-gradient min-h-screen pb-16">
      <section className="relative overflow-hidden py-12 sm:py-16">
        <HeroImage src={HERO[subject]} alt={`Class 9 ${book.subjectName} illustration`} overlay={0.6} />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <nav className="text-white/70 text-sm mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/ncert/class-9" className="hover:text-white">Class 9 NCERT</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{book.subjectName}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Class 9 {book.subjectName}: <i>{book.bookTitle}</i>
          </h1>
          <p className="text-white/90 text-lg">
            {book.chapters.length} chapters &middot; {published.size} ready to practise &middot; 25 questions each
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <ContinueBanner
            series="quizzes"
            weeks={[...published.values()].map((c) => ({ path: chapterPath(subject, c.week), label: `Chapter ${c.week}: ${c.topic}` }))}
          />
          {book.chapters.map((ch) => {
            const ready = published.has(ch.n);
            const inner = (
              <>
                <span className="text-xs text-gray-400">Chapter {ch.n}</span>
                <h2 className="text-sm font-semibold text-gray-800 leading-tight mt-0.5">{ch.title}</h2>
                <p className="text-xs text-gray-500 mt-2">{ready ? "25 questions" : "Coming soon"}</p>
                {ready && <ProgressMark path={chapterPath(subject, ch.n)} />}
              </>
            );
            return ready ? (
              <Link key={ch.n} href={chapterPath(subject, ch.n)} className="tpg-card block bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                {inner}
              </Link>
            ) : (
              <div key={ch.n} className="tpg-card bg-white/70 rounded-xl p-4 border border-gray-100 opacity-70">{inner}</div>
            );
          })}
        </div>
        <p className="text-sm text-gray-600 mt-8">
          Read the textbook free on{" "}
          <a href="https://ncert.nic.in/textbook.php" className="underline" target="_blank" rel="noopener noreferrer">ncert.nic.in</a>.
          Questions here are original practice written from each chapter&apos;s ideas.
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
              { "@type": "ListItem", position: 3, name: book.subjectName, item: `${BASE}/ncert/class-9/${subject}` },
            ],
          }),
        }}
      />
    </div>
  );
}
