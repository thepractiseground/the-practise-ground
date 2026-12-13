import Link from "next/link";
import type { Metadata } from "next";
import HeroImage from "@/components/HeroImage";
import FeatureIcon from "@/components/FeatureIcon";
import { fitDescription } from "@/lib/meta";

export const metadata: Metadata = {
  title: "Free CBSE Quizzes, Class 5-12 Maths, Science, English",
  description: fitDescription(
    "Free CBSE-aligned quizzes for Class 5 to 12. 36,000+ questions in English, Maths, Science, Physics, Chemistry and Biology. Weekly practice, instant scores, no sign-up."
  ),
  keywords: [
    "CBSE quiz practice",
    "CBSE class 8 English quiz",
    "CBSE class 9 maths quiz",
    "CBSE class 10 science quiz",
    "free CBSE practice questions",
    "CBSE board exam preparation",
    "CBSE English grammar questions",
    "CBSE maths practice online",
    "CBSE science MCQ",
    "free CBSE quiz online",
    "class 5 CBSE quiz",
    "class 6 CBSE practice",
    "class 7 CBSE questions",
    "CBSE class 11 physics quiz",
    "CBSE class 12 chemistry MCQ",
    "CBSE class 12 biology MCQ",
  ],
  openGraph: {
    title: "Free CBSE Quiz Practice — Class 5-12 | The Practise Ground",
    description: fitDescription(
      "36,000+ free CBSE-aligned quiz questions for Class 5-12 in English, Maths, Science, Physics, Chemistry and Biology. Instant scoring, no sign-up."
    ),
    url: "https://www.thepractiseground.in/quiz/cbse",
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thepractiseground.in/quiz/cbse",
  },
};

const grades = [5, 6, 7, 8, 9, 10, 11, 12];

const subjects = [
  {
    name: "English",
    emoji: "📝",
    color: "from-orange-500 to-amber-500",
    bgColor: "bg-orange-500",
    hoverBg: "hover:bg-orange-600",
    grades: [5, 6, 7, 8, 9, 10, 11, 12],
    path: (g: number) => `/quiz/${g}`,
    topics: "Grammar, Vocabulary, Comprehension, Writing, Sentence Structure",
  },
  {
    name: "Maths",
    emoji: "🔢",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500",
    hoverBg: "hover:bg-emerald-600",
    grades: [5, 6, 7, 8, 9, 10, 11, 12],
    path: (g: number) => `/quiz/maths/${g}`,
    topics: "Arithmetic, Algebra, Geometry, Trigonometry, Statistics",
  },
  {
    name: "Science",
    emoji: "🔬",
    color: "from-purple-500 to-indigo-500",
    bgColor: "bg-purple-500",
    hoverBg: "hover:bg-purple-600",
    grades: [5, 6, 7, 8, 9, 10],
    path: (g: number) => `/quiz/science/${g}`,
    topics: "Physics, Chemistry, Biology, Environmental Science",
  },
  {
    name: "Physics",
    emoji: "⚛️",
    color: "from-sky-500 to-blue-600",
    bgColor: "bg-sky-600",
    hoverBg: "hover:bg-sky-700",
    grades: [11, 12],
    path: (g: number) => `/quiz/physics/${g}`,
    topics: "Mechanics, Electricity, Magnetism, Optics, Modern Physics",
  },
  {
    name: "Chemistry",
    emoji: "⚗️",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-600",
    hoverBg: "hover:bg-amber-700",
    grades: [11, 12],
    path: (g: number) => `/quiz/chemistry/${g}`,
    topics: "Physical, Inorganic and Organic Chemistry",
  },
  {
    name: "Biology",
    emoji: "🧬",
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-600",
    hoverBg: "hover:bg-green-700",
    grades: [11, 12],
    path: (g: number) => `/quiz/biology/${g}`,
    topics: "Cell Biology, Physiology, Genetics, Evolution, Ecology",
  },
];

export default function CbseLandingPage() {
  return (
    <div className="bg-theme-gradient min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <HeroImage
          src="/images/og/og-english.png"
          alt="CBSE quiz practice for Class 5 to 12"
          overlay={0.65}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white text-sm font-medium px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            CBSE-Aligned Content
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Free CBSE Practice Quizzes
          </h1>
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-4">
            36,000+ questions aligned with the CBSE curriculum for Class 5 to 12. English, Maths, Science, Physics, Chemistry &amp; Biology — all free, no sign-up required.
          </p>
          <p className="text-white/60 text-sm max-w-xl mx-auto mb-8">
            Our questions cover topics from the NCERT books used in CBSE schools and are checked for accuracy, with explanations on many quizzes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#subjects" className="bg-white text-brand-navy font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors">
              Browse by Subject
            </Link>
            <Link href="#grades" className="border-2 border-white text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors">
              Browse by Class
            </Link>
            <Link href="/board-exam-revision" className="bg-brand-orange text-white font-bold px-6 py-3 rounded-xl hover:bg-orange-600 transition-colors">
              Board Exam Revision
            </Link>
          </div>
        </div>
      </section>

      {/* Subject Sections */}
      <section id="subjects" className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy text-center mb-10">
          Choose Your Subject
        </h2>
        <div className="space-y-10">
          {subjects.map((subject) => (
            <div key={subject.name}>
              <div className={`bg-gradient-to-r ${subject.color} rounded-2xl p-6 mb-4`}>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{subject.emoji}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{subject.name}</h3>
                    <p className="text-white/80 text-sm">{subject.topics}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {subject.grades.map((g) => (
                  <Link
                    key={`${subject.name}-${g}`}
                    href={subject.path(g)}
                    className={`${subject.bgColor} ${subject.hoverBg} text-white text-center py-4 rounded-xl font-semibold transition-colors`}
                  >
                    Class {g}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Browse by Grade */}
      <section id="grades" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy text-center mb-3">
            Browse by Class
          </h2>
          <p className="text-gray-500 text-center mb-10 max-w-lg mx-auto">
            Select your class to see all available subjects and weekly quizzes.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {grades.map((g) => (
              <div key={g} className="bg-gray-50 rounded-2xl p-5 text-center border border-gray-200">
                <p className="text-2xl font-bold text-brand-navy mb-3">Class {g}</p>
                <div className="space-y-2">
                  <Link href={`/quiz/${g}`} className="block text-sm text-brand-orange hover:underline font-medium">English</Link>
                  <Link href={`/quiz/maths/${g}`} className="block text-sm text-emerald-600 hover:underline font-medium">Maths</Link>
                  {g <= 10 ? (
                    <Link href={`/quiz/science/${g}`} className="block text-sm text-purple-600 hover:underline font-medium">Science</Link>
                  ) : (
                    <>
                      <Link href={`/quiz/physics/${g}`} className="block text-sm text-sky-700 hover:underline font-medium">Physics</Link>
                      <Link href={`/quiz/chemistry/${g}`} className="block text-sm text-amber-700 hover:underline font-medium">Chemistry</Link>
                      <Link href={`/quiz/biology/${g}`} className="block text-sm text-green-700 hover:underline font-medium">Biology</Link>
                    </>
                  )}
                  {(g === 10 || g === 12) && (
                    <Link href="/board-exam-revision" className="block text-sm text-brand-orange hover:underline font-semibold">Board revision</Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why CBSE Students Use TPG */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy text-center mb-10">
          Why CBSE Students Use The Practise Ground
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "📖", title: "NCERT-Aligned", desc: "Questions cover topics from the NCERT syllabus followed by CBSE schools across India" },
            { icon: "🆓", title: "100% Free", desc: "No sign-up, no fees, no hidden costs — just open and start practising" },
            { icon: "📊", title: "Instant Feedback", desc: "See your score immediately after each quiz and learn from your mistakes" },
            { icon: "📱", title: "Mobile-Friendly", desc: "Practice on any device — phone, tablet, or computer. Works everywhere" },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm text-center">
              <FeatureIcon emoji={item.icon} className="mb-3" />
              <h3 className="font-bold text-brand-navy mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Content */}
      <section className="bg-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-brand-navy mb-4">About CBSE Practice on The Practise Ground</h2>
          <p className="text-gray-600 mb-4">
            The Central Board of Secondary Education (CBSE) is India&apos;s largest education board, with over 25,000 affiliated schools. Our quizzes are designed to supplement CBSE classroom learning by covering key topics from the NCERT syllabus: English, Maths and Science for Class 5 to 10, and English, Maths, Physics, Chemistry and Biology for Class 11 and 12.
          </p>
          <p className="text-gray-600 mb-4">
            Each subject has 52 weeks of content per class — that&apos;s a full year of structured practice. Whether your child is preparing for periodic tests, half-yearly exams, or the CBSE board examinations, consistent weekly practice builds the confidence and knowledge they need to succeed.
          </p>
          <p className="text-gray-600">
            All content is checked for accuracy against the NCERT books and is completely free. No sign-up required — just pick a class, choose a subject, and start practising.
          </p>
        </div>
      </section>

      {/* Also Try */}
      <section className="bg-gradient-to-r from-brand-navy to-blue-800 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Also Available</h2>
          <p className="text-blue-200 mb-8">
            We also offer CEFR-aligned language quizzes for Spanish, French, German, and English as a second language.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
            <Link href="/quiz/english" className="bg-brand-orange text-white font-bold px-8 py-3 rounded-xl hover:opacity-85 transition-all">English (CEFR)</Link>
            <Link href="/quiz/spanish" className="bg-red-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-600 transition-colors">Spanish (CEFR)</Link>
            <Link href="/quiz/french" className="bg-blue-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-600 transition-colors">French (CEFR)</Link>
          </div>
        </div>
      </section>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Free CBSE Practice Quizzes — Class 5-12",
            description:
              "36,000+ free CBSE-aligned quiz questions for Class 5-12 in English, Maths, Science, Physics, Chemistry and Biology. Aligned with the NCERT syllabus.",
            url: "https://www.thepractiseground.in/quiz/cbse",
            provider: {
              "@type": "EducationalOrganization",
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
              { "@type": "ListItem", position: 2, name: "CBSE Quizzes", item: "https://www.thepractiseground.in/quiz/cbse" },
            ],
          }),
        }}
      />
    </div>
  );
}
