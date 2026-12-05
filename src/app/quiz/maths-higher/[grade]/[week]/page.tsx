import { notFound } from "next/navigation";
import Link from "next/link";
import { MATHS_HIGHER_GRADES, MATHS_HIGHER_GRADE_INFO, getMathsHigherGradeWeeks, getMathsHigherWeek, getAllMathsHigherGradeWeekPairs } from "@/lib/maths-higher-quiz-data";
import { getQuizEnrichment } from "@/lib/quiz-enrichment";
import QuizEngine from "@/components/QuizEngine";
import QuizQuestionList from "@/components/QuizQuestionList";
import HeroImage from "@/components/HeroImage";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ grade: string; week: string }>;
}

export async function generateStaticParams() {
  return getAllMathsHigherGradeWeekPairs().map((p) => ({
    grade: String(p.grade),
    week: String(p.week),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { grade: g, week: w } = await params;
  const grade = parseInt(g);
  const weekNum = parseInt(w);
  const weekData = getMathsHigherWeek(grade, weekNum);

  if (!weekData) return { title: "Quiz Not Found" };

  const topic = weekData.topic || "Maths Higher Practice";
  const enrichment = getQuizEnrichment("maths-higher", grade, weekNum);
  const metaDesc = enrichment
    ? `${enrichment.introduction.split('.').slice(0, 2).join('.')}. ${weekData.questions.length} free practice questions with instant scoring.`
    : `Take this free Grade ${grade} Maths Higher quiz on ${topic}. ${weekData.questions.length} multiple-choice questions with instant scoring. Perfect for students aged ${MATHS_HIGHER_GRADE_INFO[grade]?.ageRange}.`;
  return {
    title: `${topic} Quiz – Grade ${grade} Maths Higher Practice`,
    description: metaDesc,
    keywords: [
      `grade ${grade} maths higher quiz week ${weekNum}`,
      `${topic.toLowerCase()} quiz`,
      `class ${grade} maths practice`,
      `maths ${topic.toLowerCase()} questions`,
    ],
    alternates: { canonical: `https://www.thepractiseground.in/quiz/maths-higher/${grade}/${weekNum}` },
  };
}

export default async function MathsHigherQuizPage({ params }: Props) {
  const { grade: g, week: w } = await params;
  const grade = parseInt(g);
  const weekNum = parseInt(w);

  if (!MATHS_HIGHER_GRADES.includes(grade as typeof MATHS_HIGHER_GRADES[number])) notFound();

  const weekData = getMathsHigherWeek(grade, weekNum);
  if (!weekData || weekData.questions.length === 0) notFound();

  const info = MATHS_HIGHER_GRADE_INFO[grade];
  const allWeeks = getMathsHigherGradeWeeks(grade);
  const currentIdx = allWeeks.findIndex((wk) => wk.week === weekNum);
  const prevWeek = currentIdx > 0 ? allWeeks[currentIdx - 1] : null;
  const nextWeek = currentIdx < allWeeks.length - 1 ? allWeeks[currentIdx + 1] : null;

  const topic = weekData.topic || "Maths Higher Practice";
  const enrichment = getQuizEnrichment("maths-higher", grade, weekNum);

  return (
    <div className="bg-theme-gradient min-h-screen pb-16">
      {/* Breadcrumb & Header */}
      <section className="relative overflow-hidden py-8">
        <HeroImage
          src="/images/og/og-maths.png"
          alt="Maths Higher quiz illustration"
          overlay={0.65}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <nav className="text-white/70 text-sm mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/quiz/maths-higher" className="hover:text-white">Maths Higher</Link>
            <span className="mx-2">/</span>
            <Link href={`/quiz/maths-higher/${grade}`} className="hover:text-white">Grade {grade}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Week {weekNum}</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{topic}</h1>
          <p className="text-white/80">
            Maths Higher &middot; Grade {grade} &middot; Week {weekNum} &middot; {weekData.questions.length} questions
          </p>
        </div>
      </section>

      {/* Topic Introduction & Learning Objectives */}
      {enrichment && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
          <div className="bg-white rounded-xl border border-gray-100 p-5 sm:p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">{enrichment.introduction}</p>
            {enrichment.learningObjectives.length > 0 && (
              <div className="mt-4">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">What you&apos;ll practise</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {enrichment.learningObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Server-rendered question list for SEO */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <QuizQuestionList
          questions={weekData.questions}
          topic={topic}
          subject="Maths Higher"
          grade={grade}
        />
      </div>

      {/* Quiz Engine */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <QuizEngine
          questions={weekData.questions}
          grade={grade}
          week={weekNum}
          topic={topic}
          subject="Maths Higher"
          subjectPath="maths-higher"
          nextQuiz={nextWeek ? { href: `/quiz/maths-higher/${grade}/${nextWeek.week}`, label: `Week ${nextWeek.week}: ${nextWeek.topic}` } : undefined}
          hubHref={`/quiz/maths-higher/${grade}`}
        />

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          {prevWeek ? (
            <Link href={`/quiz/maths-higher/${grade}/${prevWeek.week}`} className="text-brand-navy hover:text-emerald-600 transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="flex flex-col"><span className="text-xs uppercase tracking-wide text-gray-500">Previous week</span><span>Week {prevWeek.week}: {prevWeek.topic}</span></span>
            </Link>
          ) : <div />}
          {nextWeek ? (
            <Link href={`/quiz/maths-higher/${grade}/${nextWeek.week}`} className="text-brand-navy hover:text-emerald-600 transition-colors flex items-center gap-2">
              <span className="flex flex-col items-end text-right"><span className="text-xs uppercase tracking-wide text-gray-500">Next week</span><span>Week {nextWeek.week}: {nextWeek.topic}</span></span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : <div />}
        </div>
      </div>

      {/* Quiz Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: `Grade ${grade} Maths Higher Quiz - Week ${weekNum}: ${topic}`,
            about: {
              "@type": "Thing",
              name: topic,
            },
            educationalLevel: `Grade ${grade}`,
            numberOfQuestions: weekData.questions.length,
            provider: {
              "@type": "Organization",
              name: "The Practise Ground",
              url: "https://www.thepractiseground.in",
            },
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
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.thepractiseground.in" },
              { "@type": "ListItem", position: 2, name: "Maths Higher", item: "https://www.thepractiseground.in/quiz/maths-higher" },
              { "@type": "ListItem", position: 3, name: `Grade ${grade}`, item: `https://www.thepractiseground.in/quiz/maths-higher/${grade}` },
              { "@type": "ListItem", position: 4, name: `Week ${weekNum}`, item: `https://www.thepractiseground.in/quiz/maths-higher/${grade}/${weekNum}` },
            ],
          }),
        }}
      />
    </div>
  );
}
