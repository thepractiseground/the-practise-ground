import { notFound } from "next/navigation";
import Link from "next/link";
import { SPANISH_CEFR_LEVELS, SPANISH_LEVEL_INFO, getSpanishLevelWeeks, getSpanishWeek, getAllSpanishLevelWeekPairs } from "@/lib/cefr-spanish-quiz-data";
import { getCefrEnrichment } from "@/lib/quiz-enrichment";
import QuizEngine from "@/components/QuizEngine";
import QuizQuestionList from "@/components/QuizQuestionList";
import HeroImage from "@/components/HeroImage";
import RelatedGuides from "@/components/RelatedGuides";
import type { Metadata } from "next";
import { fitDescription } from "@/lib/meta";

interface Props {
  params: Promise<{ level: string; week: string }>;
}

export async function generateStaticParams() {
  return getAllSpanishLevelWeekPairs().map((p) => ({
    level: p.level,
    week: String(p.week),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level: rawLevel, week: w } = await params;
  const level = rawLevel.toLowerCase();
  const weekNum = parseInt(w);
  const weekData = getSpanishWeek(level, weekNum);
  const info = SPANISH_LEVEL_INFO[level];

  if (!weekData || !info) return { title: "Quiz Not Found" };

  const topic = weekData.topic;
  const qCount = weekData.questions.length;
  return {
    title: `${topic} — Free ${info.label} Spanish Grammar Quiz (${qCount} Questions)`,
    description: fitDescription(`Practice ${topic.toLowerCase()} with this free ${info.label} (${info.fullName}) Spanish quiz. ${qCount} multiple-choice questions, instant score. Ideal for ${info.fullName.toLowerCase()} learners and DELE prep.`),
    keywords: [
      `${topic.toLowerCase()} spanish quiz`,
      `${topic.toLowerCase()} spanish grammar practice`,
      `${info.label} ${topic.toLowerCase()} test`,
      `free spanish grammar quiz ${topic.toLowerCase()}`,
      `${info.fullName.toLowerCase()} spanish ${topic.toLowerCase()}`,
      `${info.label} spanish practice`,
    ],
    alternates: { canonical: `https://www.thepractiseground.in/quiz/spanish/${level}/${weekNum}` },
  };
}

export default async function SpanishCefrQuizPage({ params }: Props) {
  const { level: rawLevel, week: w } = await params;
  const level = rawLevel.toLowerCase();
  const weekNum = parseInt(w);

  if (!SPANISH_CEFR_LEVELS.includes(level as (typeof SPANISH_CEFR_LEVELS)[number])) notFound();

  const weekData = getSpanishWeek(level, weekNum);
  if (!weekData || weekData.questions.length === 0) notFound();

  const info = SPANISH_LEVEL_INFO[level];
  const allWeeks = getSpanishLevelWeeks(level);
  const currentIdx = allWeeks.findIndex((wk) => wk.week === weekNum);
  const prevWeek = currentIdx > 0 ? allWeeks[currentIdx - 1] : null;
  const nextWeek = currentIdx < allWeeks.length - 1 ? allWeeks[currentIdx + 1] : null;

  const topic = weekData.topic;
  const enrichment = getCefrEnrichment("spanish", level, weekNum);

  return (
    <div className="bg-theme-gradient min-h-screen pb-16">
      {/* Breadcrumb & Header */}
      <section className="relative overflow-hidden py-8">
        <HeroImage
          src="/images/og/og-languages.png"
          alt="Spanish CEFR grammar quiz practice"
          overlay={0.65}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <nav className="text-white/70 text-sm mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/quiz/spanish" className="hover:text-white">Spanish Levels</Link>
            <span className="mx-2">/</span>
            <Link href={`/quiz/spanish/${level}`} className="hover:text-white">{info.label} {info.fullName}</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Week {weekNum}</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{topic}</h1>
          <p className="text-white/80">
            CEFR {info.label} ({info.fullName}) &middot; Week {weekNum} &middot; {weekData.questions.length} questions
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

      {/* Quiz Engine */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <QuizEngine
          questions={weekData.questions}
          week={weekNum}
          topic={topic}
          subject={`Spanish ${info.label}`}
          subjectPath={`spanish/${level}`}
          quizLabel={`CEFR ${info.label}`}
          sharePath={`/quiz/spanish/${level}/${weekNum}`}
          nextQuiz={nextWeek ? { href: `/quiz/spanish/${level}/${nextWeek.week}`, label: `Week ${nextWeek.week}: ${nextWeek.topic}` } : undefined}
          hubHref={`/quiz/spanish/${level}`}
        />

        {/* Answer key: after the quiz; server-rendered so it is indexed */}
        <QuizQuestionList
          questions={weekData.questions}
          topic={topic}
          subject={`Spanish (${info.label})`}
        />

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          {prevWeek ? (
            <Link href={`/quiz/spanish/${level}/${prevWeek.week}`} className="text-brand-navy hover:text-brand-orange transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="flex flex-col"><span className="text-xs uppercase tracking-wide text-gray-500">Previous week</span><span>Week {prevWeek.week}: {prevWeek.topic}</span></span>
            </Link>
          ) : <div />}
          {nextWeek ? (
            <Link href={`/quiz/spanish/${level}/${nextWeek.week}`} className="text-brand-navy hover:text-brand-orange transition-colors flex items-center gap-2">
              <span className="flex flex-col items-end text-right"><span className="text-xs uppercase tracking-wide text-gray-500">Next week</span><span>Week {nextWeek.week}: {nextWeek.topic}</span></span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ) : <div />}
        </div>
      </div>

      <RelatedGuides subject="spanish" seed={weekNum} />

      {/* Quiz Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: `CEFR ${info.label} Spanish Quiz - Week ${weekNum}: ${topic}`,
            about: { "@type": "Thing", name: topic },
            educationalLevel: `CEFR ${info.label}`,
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
              { "@type": "ListItem", position: 2, name: "Spanish Levels", item: "https://www.thepractiseground.in/quiz/spanish" },
              { "@type": "ListItem", position: 3, name: `${info.label} ${info.fullName}`, item: `https://www.thepractiseground.in/quiz/spanish/${level}` },
              { "@type": "ListItem", position: 4, name: `Week ${weekNum}`, item: `https://www.thepractiseground.in/quiz/spanish/${level}/${weekNum}` },
            ],
          }),
        }}
      />
    </div>
  );
}
