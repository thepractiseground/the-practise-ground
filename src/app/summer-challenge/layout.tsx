import type { Metadata } from "next";
import { fitDescription } from "@/lib/meta";

export const metadata: Metadata = {
  title: "Free 8-Week Study Plan for Grades 5-12",
  description: fitDescription(
    "Structured 8-week revision plan — English, Maths & Science quizzes for Grades 5-12, plus Physics, Chemistry & Biology for Grades 11-12. 5,600 practice questions. Use it in school holidays, before exams or any time. Free, no sign-up needed."
  ),
  keywords: [
    "8 week study plan",
    "revision plan grade 5",
    "revision plan grade 6",
    "revision plan grade 7",
    "revision plan grade 8",
    "revision plan grade 9",
    "revision plan grade 10",
    "revision plan class 11",
    "revision plan class 12",
    "holiday study plan for students",
    "exam revision schedule",
    "CBSE revision practice",
    "free practice quizzes for students",
    "summer vacation study plan",
    "winter break study plan",
  ],
  openGraph: {
    title: "Free 8-Week Study Challenge — Grades 5-12 | The Practise Ground",
    description: fitDescription(
      "8 weeks of structured quizzes for holidays, exam prep or any time of year. English, Maths, Science, Physics, Chemistry & Biology — 5,600 questions, completely free."
    ),
    url: "https://www.thepractiseground.in/summer-challenge",
    type: "website",
  },
  alternates: {
    canonical: "https://www.thepractiseground.in/summer-challenge",
  },
};

export default function SummerChallengeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
