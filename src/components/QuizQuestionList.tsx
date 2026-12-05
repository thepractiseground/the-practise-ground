"use client";

import { useRef } from "react";
import { readProgress, normalisePath, quizFinishedHere, track } from "@/lib/progress";

/**
 * Answer key: list of quiz questions with answers, placed below the quiz.
 * It is a client component only so it can report when it is opened; its HTML
 * is still rendered on the server, so search engines index the full list.
 * Google can index this static HTML even though the interactive
 * QuizEngine is a client component that renders client-side.
 * When options + answer are supplied, the correct answer is shown for each
 * question so every quiz page carries unique, readable study content.
 */

const LABELS = ["A", "B", "C", "D", "E"];

interface QuizQuestionListProps {
  questions: { question: string; options?: string[]; answer?: string; explanation?: string }[];
  topic: string;
  subject?: string;
  grade?: number;
}

export default function QuizQuestionList({
  questions,
  topic,
  subject = "English",
  grade,
}: QuizQuestionListProps) {
  const reported = useRef(false);

  // GA4: did the visitor open the answer key before or after finishing the quiz?
  // Sends only quiz-level facts; nothing about the visitor.
  function handleToggle(e: React.SyntheticEvent<HTMLDetailsElement>) {
    if (!e.currentTarget.open || reported.current) return;
    reported.current = true;
    const path = window.location.pathname;
    track("answer_key_open", {
      subject,
      grade: grade ?? "",
      finished_this_visit: quizFinishedHere(path),
      done_before: Boolean(readProgress()[normalisePath(path)]),
    });
  }

  return (
    <details onToggle={handleToggle} className="bg-white rounded-xl border border-gray-100 shadow-sm mt-6">
      <summary className="cursor-pointer px-5 sm:px-6 py-4 flex items-center justify-between text-sm font-semibold text-gray-700 hover:text-brand-navy transition-colors">
        <span>
          Answer key: check your answers after you finish ({questions.length} questions, {topic})
        </span>
        <svg
          className="w-4 h-4 text-gray-400 transition-transform [[open]>&]:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </summary>
      <div className="px-5 sm:px-6 pb-5 border-t border-gray-100">
        <p className="text-xs text-gray-500 mt-3 mb-3">
          {grade ? `Grade ${grade} ` : ""}{subject} — {topic}: {questions.length} practice questions with answers. Try the quiz above first, then use this key to check your answers.
        </p>
        <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
          {questions.map((q, i) => (
            <li key={i} className="leading-relaxed">
              {q.question}
              {q.options && q.answer && q.options[LABELS.indexOf(q.answer)] !== undefined && (
                <span className="block ml-5 mt-0.5 text-gray-500">
                  Answer: <span className="font-medium text-gray-700">{q.answer}) {q.options[LABELS.indexOf(q.answer)]}</span>
                  {q.explanation && <span className="block text-gray-500">{q.explanation}</span>}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </details>
  );
}
