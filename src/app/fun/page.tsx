import Link from "next/link";
import FeatureIcon from "@/components/FeatureIcon";
import type { Metadata } from "next";
import { funQuizzes } from "@/data/fun-quizzes";
import HeroImage from "@/components/HeroImage";
import RandomQuizButton from "@/components/RandomQuizButton";
import { fitDescription } from "@/lib/meta";

const faqs = [
  {
    q: "Are these fun quizzes really free?",
    a: "Yes. Every quiz is completely free to play, with no sign-up, no email and no app to install. Just pick a quiz and start.",
  },
  {
    q: "How long does a fun quiz take?",
    a: "Each quiz has 15 multiple-choice questions and takes about 5 minutes. You see whether you got each answer right as you go, and your score at the end.",
  },
  {
    q: "Who are these quizzes for?",
    a: "Anyone who enjoys a quick test for fun: students, parents, teachers and quiz lovers of all ages. They also work well as a classroom warm-up or a family quiz night.",
  },
  {
    q: "What topics can I take a quiz on?",
    a: "Geography, space, animals, the human body, ancient history, inventions, sports, food, idioms, word origins, books and authors, number puzzles and brain teasers.",
  },
  {
    q: "Can I take a random quiz?",
    a: "Yes. Press the \"Take a random quiz\" button and we will pick one of the quizzes for you.",
  },
];

export const metadata: Metadata = {
  title: "Fun Quizzes: 15 Free Online Quizzes, No Sign-Up",
  description: fitDescription(
    "Play 15 free fun quizzes online: world capitals, space facts, inventions, flags, idioms and brain teasers. Instant results, no sign-up. Challenge your friends!"
  ),
  openGraph: {
    title: "Fun Quizzes — Test Your General Knowledge",
    description: fitDescription(
      "Free fun quizzes on geography, science, history, language and more. 15 questions, instant results, no sign-up."
    ),
    url: "https://www.thepractiseground.in/fun",
    siteName: "The Practise Ground",
    type: "website",
  },
  alternates: { canonical: "https://www.thepractiseground.in/fun" },
};

const categoryColors: Record<string, { bg: string; text: string; border: string; badge: string; tint: string }> = {
  "General Knowledge": { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200", badge: "bg-cyan-100 text-cyan-700", tint: "#8fd3ff" },
  "Science & Nature": { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", badge: "bg-violet-100 text-violet-700", tint: "#c9b6ff" },
  "History & Culture": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", badge: "bg-rose-100 text-rose-700", tint: "#ff9f8f" },
  Geography: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", badge: "bg-amber-100 text-amber-700", tint: "#ffb36b" },
  "Language & Words": { bg: "bg-lime-50", text: "text-lime-700", border: "border-lime-200", badge: "bg-lime-100 text-lime-700", tint: "#a8ec9c" },
  "Fun Maths": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", badge: "bg-emerald-100 text-emerald-700", tint: "#7ee8d0" },
};

export default function FunQuizzesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Fun Quizzes",
    description: fitDescription("Free fun quizzes on general knowledge, science, geography, history and language."),
    numberOfItems: funQuizzes.length,
    itemListElement: funQuizzes.map((quiz, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `https://www.thepractiseground.in/fun/${quiz.slug}`,
      name: quiz.title,
    })),
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <div className="bg-theme-gradient min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20 text-center">
        <HeroImage
          src="/images/og/og-fun.png"
          alt="Fun quizzes illustration"
          overlay={0.5}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-5xl sm:text-6xl mb-4">🎯</div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Fun Quizzes &amp; Tests to Take for Free
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-3 max-w-2xl mx-auto">
            Test your knowledge beyond the classroom. Quick, fun, and completely free!
          </p>
          <p className="text-white/70 mb-6">
            {funQuizzes.length} quizzes &middot; {funQuizzes.reduce((n, q) => n + q.questions.length, 0)} questions &middot; No sign-up needed
          </p>
          <RandomQuizButton slugs={funQuizzes.map((q) => q.slug)} />
        </div>
      </section>

      {/* Quiz Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {funQuizzes.map((quiz) => {
            const colors = categoryColors[quiz.category] || categoryColors["General Knowledge"];
            return (
              <Link
                key={quiz.slug}
                href={`/fun/${quiz.slug}`}
                className="tpg-funq group flex flex-col rounded-2xl p-6 transition-all hover:-translate-y-1"
                style={{ ["--card" as string]: colors.tint }}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <FeatureIcon emoji={quiz.emoji} className="transition-transform group-hover:rotate-3 group-hover:scale-105" />
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors.badge}`}>
                    {quiz.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-brand-navy mb-2">
                  {quiz.title}
                </h2>
                <p className="text-gray-600 text-sm mb-5 leading-relaxed flex-1">
                  {quiz.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500">{quiz.questions.length} questions</span>
                  <span className="tpg-funq-btn inline-flex items-center gap-1.5 text-sm font-bold">
                    Start Quiz
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* About + FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-2xl font-bold text-brand-navy mb-4">Quizzes for fun, not for marks</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Looking for a quiz to take just for fun? These quick online quizzes and tests cover
          everything from world capitals and flags to space, animals, inventions, idioms and
          brain teasers. There are no marks, no timers and no sign-up. Pick a topic you love, or
          try a random quiz and see how much you really know.
        </p>
        <p className="text-gray-700 leading-relaxed mb-10">
          Want a guide to every quiz before you start? Read{" "}
          <Link
            href="/blog/fun-quizzes-for-students-general-knowledge"
            className="text-brand-orange font-semibold hover:underline"
          >
            our walkthrough of all {funQuizzes.length} fun quizzes for students
          </Link>
          .
        </p>

        <h2 className="text-2xl font-bold text-brand-navy mb-4">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-xl border border-gray-200 bg-white p-4">
              <summary className="cursor-pointer font-semibold text-brand-navy list-none flex justify-between items-center">
                {faq.q}
                <span className="text-gray-400 group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
              </summary>
              <p className="text-gray-700 mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Bridge CTA to Academic Quizzes */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 sm:p-10 text-center">
          <div className="text-3xl mb-3">📝</div>
          <h2 className="text-2xl font-bold text-brand-navy mb-2">Looking for academic practice?</h2>
          <p className="text-gray-600 mb-6 max-w-xl mx-auto">
            We have 39,000+ curriculum-aligned quiz questions across English, Maths, Science, Physics, Chemistry and Biology for Grades 5 to 12.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/quiz/5"
              className="bg-brand-orange text-white px-5 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
            >
              English Quizzes
            </Link>
            <Link
              href="/quiz/maths/5"
              className="bg-emerald-500 text-white px-5 py-3 rounded-xl font-semibold hover:bg-emerald-600 transition-colors"
            >
              Maths Quizzes
            </Link>
            <Link
              href="/quiz/science/5"
              className="bg-purple-500 text-white px-5 py-3 rounded-xl font-semibold hover:bg-purple-600 transition-colors"
            >
              Science Quizzes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
