import Link from "next/link";
import type { Metadata } from "next";
import { SCIENCE_GRADES, SCIENCE_GRADE_INFO, getScienceGradeWeeks } from "@/lib/science-quiz-data";
import { getPostsForGrade } from "@/data/blog-posts";
import HeroImage from "@/components/HeroImage";
import FeatureIcon from "@/components/FeatureIcon";
import { fitDescription } from "@/lib/meta";

export const metadata: Metadata = {
  title: "Free Science Quizzes, Class 5-10, Instant Results",
  description: fitDescription(
    "Free Science quizzes covering Physics, Chemistry, and Biology for Grades 5-10. Aligned with CBSE, ICSE, Cambridge IGCSE, and IB curricula. 7,800+ questions available now!"
  ),
  keywords: [
    "science quiz",
    "physics quiz",
    "chemistry quiz",
    "biology quiz",
    "CBSE science",
    "ICSE science",
    "free science practice",
    "Grade 5-10 science",
  ],
  openGraph: {
    title: "Free Science Quizzes for Grades 5-10 | The Practise Ground",
    description: fitDescription(
      "Free Science quizzes covering Physics, Chemistry, and Biology for students worldwide. 1,300+ questions available now!"
    ),
    url: "https://www.thepractiseground.in/quiz/science",
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thepractiseground.in/quiz/science",
  },
};

const scienceBranches = [
  {
    name: "Physics",
    icon: "⚡",
    color: "from-indigo-500 to-blue-600",
    topics: ["Motion & Forces", "Electricity & Circuits", "Light & Optics", "Sound Waves", "Work & Energy", "Gravitation", "Magnetism"],
  },
  {
    name: "Chemistry",
    icon: "🧪",
    color: "from-amber-500 to-orange-600",
    topics: ["Periodic Table", "Chemical Reactions", "Acids & Bases", "Atomic Structure", "Carbon Compounds", "Metals & Non-Metals"],
  },
  {
    name: "Biology",
    icon: "🧬",
    color: "from-lime-500 to-green-600",
    topics: ["Cell Structure", "Human Body Systems", "Genetics & Evolution", "Ecology & Environment", "Reproduction", "Diversity of Life"],
  },
];

export default function ScienceLandingPage() {
  const sciencePosts = getPostsForGrade(8, "science");

  return (
    <div className="bg-theme-gradient min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <HeroImage
          src="/images/og/og-science.png"
          alt="Science quizzes illustration"
          overlay={0.6}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Science Quizzes
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Physics, Chemistry &amp; Biology practice for Grades 5-10. Aligned with CBSE, ICSE, Cambridge IGCSE, and IB curricula. Grades 11-12 have separate Physics, Chemistry and Biology tracks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz/science/5"
              className="bg-white text-purple-700 font-bold px-6 py-3 rounded-xl hover:bg-purple-50 transition-colors"
            >
              Start Grade 5 Science
            </Link>
            <Link
              href="/blog?category=Physics"
              className="border-2 border-white text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors"
            >
              Read Science Blog Posts
            </Link>
          </div>
        </div>
      </section>

      {/* Available Grade Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCIENCE_GRADES.map((grade) => {
            const info = SCIENCE_GRADE_INFO[grade];
            const weeks = getScienceGradeWeeks(grade);
            const totalQ = weeks.reduce((s, w) => s + w.questions.length, 0);
            return (
              <Link
                key={grade}
                href={`/quiz/science/${grade}`}
                className={`group block rounded-2xl bg-gradient-to-br ${info.color} p-6 shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-200`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-white">Grade {grade} Science</h2>
                  <span className="bg-white/30 text-white text-sm px-3 py-1 rounded-full backdrop-blur-sm whitespace-nowrap">
                    {weeks.length} weeks
                  </span>
                </div>
                <p className="text-white/90 text-sm mb-1">Ages {info.ageRange}</p>
                <p className="text-white/80 text-sm mb-2">{totalQ.toLocaleString()} questions</p>
                <p className="text-white/70 text-xs mb-4">{info.topics}</p>
                <div className="flex items-center gap-2 text-white font-semibold group-hover:gap-3 transition-all">
                  Start Practising
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            );
          })}

        </div>
      </section>

      {/* Science Branches Covered */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy text-center mb-3">
          What&apos;s Covered
        </h2>
        <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">
          Our quizzes cover all three branches of Science across Grades 5-10, building from basics to board-exam level.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {scienceBranches.map((subject) => (
            <div
              key={subject.name}
              className="tpg-glass bg-white rounded-2xl shadow-sm overflow-hidden"
            >
              <div className={`tpg-glass-head bg-gradient-to-r ${subject.color} px-6 py-5 text-white`}>
                <FeatureIcon emoji={subject.icon} className="mb-2" />
                <h3 className="text-xl font-bold">{subject.name}</h3>
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-3 font-semibold">Topics include</p>
                <ul className="space-y-2">
                  {subject.topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-2 text-gray-700 text-sm">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What to Expect */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy text-center mb-10">
          What to Expect
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "🎯", title: "Curriculum-Aligned", desc: "7,800+ questions mapped to CBSE, ICSE, Cambridge IGCSE, and IB syllabi" },
            { icon: "📊", title: "Grades 5-10", desc: "52 weekly quizzes per grade, progressing from fundamentals to board-exam level" },
            { icon: "🔬", title: "Exam-Focused", desc: "Includes numerical problems, diagrams-based questions, and board exam patterns" },
            { icon: "🆓", title: "100% Free", desc: "No sign-up, no payment — just open and start practising" },
          ].map((item) => (
            <div key={item.title} className="tpg-glass bg-white rounded-xl p-6 shadow-sm text-center">
              <FeatureIcon emoji={item.icon} className="mb-3" />
              <h3 className="font-bold text-brand-navy mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Meanwhile, Read Our Science Blog */}
      {sciencePosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-navy text-center mb-3">
            Learn More with Our Blog
          </h2>
          <p className="text-gray-600 text-center mb-8 max-w-xl mx-auto">
            Explore our detailed Science blog posts covering key topics across Physics, Chemistry, and Biology.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sciencePosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="tpg-glass bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 group"
              >
                <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
                  {post.category}
                </span>
                <h3 className="font-bold text-brand-navy mt-2 mb-2 group-hover:text-brand-orange transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/blog?category=Physics"
              className="text-brand-orange font-semibold hover:underline"
            >
              View All Science Posts &rarr;
            </Link>
          </div>
        </section>
      )}

      {/* Existing Quizzes CTA */}
      <section className="bg-gradient-to-r from-brand-navy to-blue-800 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Try Our English &amp; Maths Quizzes Too
          </h2>
          <p className="text-blue-200 mb-8">
            39,000+ questions across English, Maths, Science, Physics, Chemistry and Biology, completely free. No sign-up required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz/8"
              className="bg-brand-orange text-white font-bold px-8 py-3 rounded-xl hover:opacity-85 transition-all"
            >
              English Quizzes
            </Link>
            <Link
              href="/quiz/maths/8"
              className="bg-emerald-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-emerald-600 transition-colors"
            >
              Maths Quizzes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
