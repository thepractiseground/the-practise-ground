import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import HeroImage from "@/components/HeroImage";
import QuizEngine from "@/components/QuizEngine";
import QuizQuestionList from "@/components/QuizQuestionList";
import { NCERT_BOOKS, NCERT_SUBJECTS, isNcertSubject, getPublishedChapters, getChapter, chapterPath } from "@/lib/ncert-class9";
import { fitDescription } from "@/lib/meta";

const BASE = "https://www.thepractiseground.in";

interface Props {
  params: Promise<{ subject: string; chapter: string }>;
}

export async function generateStaticParams() {
  return NCERT_SUBJECTS.flatMap((subject) =>
    getPublishedChapters(subject).map((c) => ({ subject, chapter: `chapter-${c.week}` })),
  );
}

export const dynamicParams = false;

function resolve(subject: string, chapter: string) {
  if (!isNcertSubject(subject)) return null;
  const m = /^chapter-(\d{1,2})$/.exec(chapter);
  if (!m) return null;
  const n = Number(m[1]);
  const content = getChapter(subject, n);
  if (!content) return null;
  return { subject, n, content, book: NCERT_BOOKS[subject] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject, chapter } = await params;
  const r = resolve(subject, chapter);
  if (!r) return { title: "Not Found" };
  const { book, n, content } = r;
  return {
    title: `Class 9 ${book.subjectName} Chapter ${n} MCQs: ${content.topic}`,
    description: fitDescription(`25 MCQs with answers and explanations for Class 9 ${book.subjectName} (${book.bookTitle}, new NCERT 2026-27) Chapter ${n}, ${content.topic}. Free, instant scoring.`),
    keywords: [
      `class 9 ${book.subjectName.toLowerCase()} chapter ${n} mcq`,
      `${content.topic.toLowerCase()} mcq`,
      `class 9 ${book.bookTitle.toLowerCase()} chapter ${n} questions`,
      `class 9 ${book.subjectName.toLowerCase()} chapter ${n} questions and answers`,
    ],
    alternates: { canonical: `${BASE}${chapterPath(r.subject, n)}` },
  };
}

const HERO: Record<string, string> = {
  science: "/images/og/og-science.png",
  maths: "/images/og/og-maths.png",
  english: "/images/og/og-english.png",
};

export default async function NcertChapterPage({ params }: Props) {
  const { subject: s, chapter } = await params;
  const r = resolve(s, chapter);
  if (!r) notFound();
  const { subject, n, content, book } = r;

  const all = getPublishedChapters(subject);
  const idx = all.findIndex((c) => c.week === n);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;
  const path = chapterPath(subject, n);
  const hub = `/ncert/class-9/${subject}`;
  const label = `Class 9 ${book.subjectName} · Chapter ${n} · ${content.topic}`;

  return (
    <div className="bg-theme-gradient min-h-screen pb-16">
      <section className="relative overflow-hidden py-8">
        <HeroImage src={HERO[subject]} alt={`Class 9 ${book.subjectName} illustration`} overlay={0.65} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <nav className="text-white/70 text-sm mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/ncert/class-9" className="hover:text-white">Class 9 NCERT</Link>
            <span className="mx-2">/</span>
            <Link href={hub} className="hover:text-white">{book.subjectName}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Chapter {n}</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Class 9 {book.subjectName} Chapter {n}: {content.topic} — MCQs with Answers
          </h1>
          <p className="text-white/80">
            {book.bookTitle} (new NCERT, 2026-27) &middot; {content.questions.length} questions
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <div className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6 shadow-sm">
          <p className="text-gray-700 leading-relaxed">{content.intro}</p>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mt-4 mb-2">Key ideas to revise</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {content.keyIdeas.map((k, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {k}
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500 mt-4">
            Read the chapter first:{" "}
            <a href={book.chapterPdf(n)} className="underline" target="_blank" rel="noopener noreferrer">
              {book.bookTitle} Chapter {n} (PDF on ncert.nic.in)
            </a>
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <QuizEngine
          questions={content.questions}
          grade={9}
          week={n}
          topic={content.topic}
          subject={book.subjectName}
          quizLabel={label}
          sharePath={path}
          hubHref={hub}
          nextQuiz={next ? { href: chapterPath(subject, next.week), label: `Chapter ${next.week}: ${next.topic}` } : undefined}
        />

        <div className="flex justify-between items-center gap-4 mt-8 pt-6 border-t border-gray-200">
          {prev ? (
            <Link href={chapterPath(subject, prev.week)} className="text-brand-navy hover:text-purple-600">
              ← Chapter {prev.week}: {prev.topic}
            </Link>
          ) : <div />}
          {next ? (
            <Link href={chapterPath(subject, next.week)} className="text-brand-navy hover:text-purple-600 text-right">
              Chapter {next.week}: {next.topic} →
            </Link>
          ) : <div />}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <QuizQuestionList questions={content.questions} topic={content.topic} subject={book.subjectName} grade={9} />
        <p className="text-xs text-gray-500 mt-4">
          These questions are original practice written by The Practise Ground from the ideas in this chapter. They are not NCERT
          exercises.
        </p>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: `Class 9 ${book.subjectName} Chapter ${n}: ${content.topic}`,
            about: { "@type": "Thing", name: content.topic },
            educationalLevel: "Class 9",
            numberOfQuestions: content.questions.length,
            provider: { "@type": "Organization", name: "The Practise Ground", url: BASE },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: BASE },
              { "@type": "ListItem", position: 2, name: "Class 9 NCERT", item: `${BASE}/ncert/class-9` },
              { "@type": "ListItem", position: 3, name: book.subjectName, item: `${BASE}${hub}` },
              { "@type": "ListItem", position: 4, name: `Chapter ${n}`, item: `${BASE}${path}` },
            ],
          }),
        }}
      />
    </div>
  );
}
