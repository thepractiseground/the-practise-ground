import Link from "next/link";
import type { Metadata } from "next";
import { fitDescription } from "@/lib/meta";
import CopyBox from "@/components/CopyBox";

const SITE = "https://www.thepractiseground.in";

export const metadata: Metadata = {
  title: "For Schools: Free CBSE Practice Link for Students",
  description: fitDescription(
    "Add The Practise Ground to your school's e-learning page: free CBSE MCQs with explanations for Classes 5–12. No sign-up, no ads, no student data collected."
  ),
  alternates: { canonical: `${SITE}/for-schools` },
};

const DESCRIPTION =
  "The Practise Ground – free weekly practice quizzes for Classes 5–12 (English, Maths, Science, Physics, Chemistry, Biology), aligned with CBSE 2026-27, plus Hindi and Kannada (third language) and French, German and Spanish (A1–C1). 39,000+ questions with explanations. No sign-up, no ads, no student data collected.";

const SNIPPET = `<a href="${SITE}/quiz/cbse">The Practise Ground – free CBSE practice quizzes, Classes 5–12</a>`;

const QUICK_LINKS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Classes 5–10",
    links: [
      { label: "English", href: "/quiz/10" },
      { label: "Maths", href: "/quiz/maths/10" },
      { label: "Science", href: "/quiz/science/10" },
      { label: "NCERT Class 9 chapter MCQs", href: "/ncert/class-9" },
    ],
  },
  {
    title: "Classes 11–12",
    links: [
      { label: "Physics", href: "/quiz/physics/12" },
      { label: "Chemistry", href: "/quiz/chemistry/12" },
      { label: "Biology", href: "/quiz/biology/12" },
      { label: "Maths and Maths Higher (JEE level)", href: "/quiz/maths-higher" },
    ],
  },
  {
    title: "Languages",
    links: [
      { label: "Hindi and Kannada (CBSE third language)", href: "/third-language" },
      { label: "French (A1–C1)", href: "/quiz/french" },
      { label: "German (A1–C1)", href: "/quiz/german" },
      { label: "Spanish (A1–C1)", href: "/quiz/spanish" },
    ],
  },
  {
    title: "For teachers",
    links: [
      { label: "Board exam revision bundles", href: "/board-exam-revision" },
      { label: "Printable noticeboard posters", href: "/posters-printables" },
      { label: "Fun general-knowledge quizzes", href: "/fun" },
      { label: "All CBSE quizzes", href: "/quiz/cbse" },
    ],
  },
];

const PROMISES = [
  { h: "No sign-up", p: "Students open a quiz and start. There are no accounts and no passwords to manage." },
  { h: "No student data", p: "We never ask a child for a name, email or phone number, and we never sell data to anyone. Progress is saved only on the student's own device." },
  { h: "No ads", p: "Students never see advertising, and no quiz is ever behind a paywall." },
  { h: "Checked content", p: "Every question has one correct answer and an explanation, written to the current CBSE and NCERT syllabus." },
];

export default function ForSchoolsPage() {
  return (
    <div className="bg-theme-gradient min-h-screen">
      <section className="bg-gradient-to-r from-brand-navy to-blue-800 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">For Schools</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            A free, safe practice link for your students. Add it to your school&apos;s e-learning or
            useful-links page in two minutes.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="bg-white rounded-2xl border-2 border-gray-900 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-brand-navy mb-3">What students get</h2>
          <ul className="space-y-2 text-gray-700 leading-relaxed list-disc pl-5">
            <li>52 weekly quizzes per class and subject, 25 questions each, for Classes 5–12.</li>
            <li>An explanation after every answer, and an answer key on every quiz page.</li>
            <li>Content aligned with the CBSE 2026-27 syllabus and the new NCERT books.</li>
            <li>Harder JEE-level practice for Class 11–12 Maths, and board exam revision bundles.</li>
            <li>Beyond the core subjects: Hindi and Kannada for the CBSE third language, and French, German and Spanish from beginner (A1) to advanced (C1).</li>
            <li>For classrooms: printable noticeboard posters, colouring books and fun general-knowledge quizzes.</li>
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-brand-navy">Add us to your school website</h2>
          <p className="text-gray-700">
            Copy the description and the link below into your e-learning, library or useful-links page.
          </p>
          <CopyBox label="Description" text={DESCRIPTION} />
          <CopyBox label="Link (HTML)" text={SNIPPET} />
          <p className="text-sm text-gray-600">
            Plain web address: <span className="font-mono break-all">{SITE}/quiz/cbse</span>
          </p>
        </div>

        <div className="bg-white rounded-2xl border-2 border-gray-900 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Useful starting points</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {QUICK_LINKS.map((g) => (
              <div key={g.title}>
                <h3 className="font-semibold text-brand-navy mb-2">{g.title}</h3>
                <ul className="space-y-1.5 text-sm">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-blue-700 hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-gray-900 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-brand-navy mb-4">Our promises to schools</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {PROMISES.map((x) => (
              <div key={x.h}>
                <h3 className="font-semibold text-brand-navy">{x.h}</h3>
                <p className="text-gray-600 text-sm mt-1">{x.p}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border-2 border-gray-900 p-6 sm:p-8 text-center">
          <h2 className="text-xl font-bold text-brand-navy mb-2">Questions, or found a mistake?</h2>
          <p className="text-gray-700">
            Write to{" "}
            <a href="mailto:hello@thepractiseground.in" className="text-blue-700 hover:underline">
              hello@thepractiseground.in
            </a>
            . Teachers&apos; corrections and topic requests go straight into the next update.
          </p>
        </div>
      </section>
    </div>
  );
}
