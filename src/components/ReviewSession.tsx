"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import QuizEngine from "@/components/QuizEngine";
import { readQueue, toQuestions, dayNumber, type QueueSummary, type ReviewItem } from "@/lib/review";
import { track } from "@/lib/progress";
import type { Lens } from "@/lib/lens";

const SESSION_SIZE = 10;

function groupBySource(items: ReviewItem[]) {
  const today = dayNumber();
  const m = new Map<string, { label: string; path: string; n: number; next: number; practised: number }>();
  for (const it of items) {
    const g = m.get(it.path) ?? { label: it.label, path: it.path, n: 0, next: Infinity, practised: 0 };
    g.n++;
    g.next = Math.min(g.next, it.due - today);
    if (it.prac === today) g.practised++;
    m.set(it.path, g);
  }
  return [...m.values()];
}

function whenText(days: number) {
  return days <= 0 ? "ready to practise now" : days === 1 ? "ready again tomorrow" : `ready again in ${days} days`;
}

export default function ReviewSession() {
  const [queue, setQueue] = useState<QueueSummary | null>(null);
  const [session, setSession] = useState<{ items: ReviewItem[]; early: boolean } | null>(null);

  useEffect(() => {
    setQueue(readQueue());
  }, []);

  if (!queue) return <p className="text-gray-500">Loading your queue…</p>;

  if (session) {
    const { questions, ids } = toQuestions(session.items);
    const counts = new Map<Lens, number>();
    session.items.forEach((it) => counts.set(it.lens, (counts.get(it.lens) ?? 0) + 1));
    const lens = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "middle";
    return (
      <>
        {session.early && (
          <p className="text-sm text-brand-navy bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 mb-6 max-w-2xl mx-auto">
            Early practice: these are not due yet. They will still come back on their review day, because the gap is what makes them stick.
          </p>
        )}
        <QuizEngine questions={questions} reviewIds={ids} mode="review" lens={lens} topic="Review" subject="Review" quizLabel="My review queue" />
      </>
    );
  }

  const start = (items: ReviewItem[], early: boolean) => {
    track("review_start", { questions: items.length, early });
    setSession({ items: items.slice(0, SESSION_SIZE), early });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const due = queue.due.length;
  const sources = groupBySource([...queue.due, ...queue.later]);
  const tile = "rounded-xl border p-3 text-center transition-colors";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
      <div className="grid grid-cols-3 gap-3 mb-6">
        <button
          onClick={() => due && start(queue.due, false)}
          disabled={!due}
          className={`${tile} ${due ? "border-brand-orange hover:bg-orange-50 cursor-pointer" : "border-gray-200 cursor-default"}`}
        >
          <span className="block text-xs uppercase tracking-wide text-gray-500">Due now</span>
          <span className="block text-3xl font-bold text-brand-orange">{due}</span>
          {due > 0 && <span className="block text-xs font-semibold text-brand-orange mt-1">Start →</span>}
        </button>
        <button
          onClick={() => queue.upcoming && start(queue.later, true)}
          disabled={!queue.upcoming}
          className={`${tile} ${queue.upcoming ? "border-brand-navy/40 hover:bg-gray-50 cursor-pointer" : "border-gray-200 cursor-default"}`}
        >
          <span className="block text-xs uppercase tracking-wide text-gray-500">Coming up</span>
          <span className="block text-3xl font-bold text-brand-navy">{queue.upcoming}</span>
          {queue.upcoming > 0 && <span className="block text-xs font-semibold text-brand-navy mt-1">Practise early →</span>}
        </button>
        <div className={`${tile} border-gray-200`}>
          <span className="block text-xs uppercase tracking-wide text-gray-500">Mastered</span>
          <span className="block text-3xl font-bold text-green-600">{queue.mastered}</span>
        </div>
      </div>

      <p className="text-sm text-gray-600 mb-5">
        A question leaves the queue once you get it right on 4 separate review days: tomorrow, then after 3, 7 and 16 days.
        Practising early helps, but it does not skip a step, because the gaps are what make it stick.
      </p>

      {due > 0 ? (
        <button
          onClick={() => start(queue.due, false)}
          className="w-full sm:w-auto bg-brand-orange text-white px-8 py-3 rounded-xl font-semibold hover:opacity-85 transition-all mb-6"
        >
          Start review ({Math.min(due, SESSION_SIZE)} questions)
        </button>
      ) : queue.upcoming > 0 ? (
        <div className="mb-6">
          <p className="text-brand-navy mb-3">
            Nothing is due today. Your next {queue.upcoming === 1 ? "question comes" : "questions come"} back in {queue.nextDueIn} {queue.nextDueIn === 1 ? "day" : "days"}.
            Coming back then works best, but you can practise them now.
          </p>
          <button
            onClick={() => start(queue.later, true)}
            className="w-full sm:w-auto bg-brand-navy text-white px-8 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
          >
            Practise my missed questions now ({Math.min(queue.upcoming, SESSION_SIZE)})
          </button>
        </div>
      ) : (
        <p className="text-brand-navy mb-6">
          Your queue is empty. Take any quiz: questions you miss will be saved here for practice. <Link href="/" className="underline font-semibold">Choose a quiz</Link>
        </p>
      )}

      {sources.length > 0 && (
        <>
          <h2 className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-1">Quizzes with questions you missed</h2>
          <p className="text-xs text-gray-500 mb-3">Each quiz below is where you got these questions wrong. You can retake the whole quiz to try again.</p>
          <ul className="divide-y divide-gray-100 border border-gray-100 rounded-xl">
            {sources.map((g) => (
              <li key={g.path}>
                <Link
                  href={g.path}
                  onClick={() => track("review_source_click", { path: g.path })}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50"
                >
                  <span className="text-sm text-gray-800">
                    {g.label}
                    <span className="block text-xs text-gray-500 mt-0.5">
                      {g.n} missed {g.n === 1 ? "question" : "questions"} · {whenText(g.next)}
                      {g.practised > 0 && <span className="text-green-700 font-semibold"> · ✓ {g.practised} practised today</span>}
                    </span>
                  </span>
                  <span className="text-xs font-semibold text-brand-navy whitespace-nowrap">Retake quiz →</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="text-xs text-gray-400 mt-6">Saved on this device only. If you clear your browser data, your review queue will be reset.</p>
    </div>
  );
}
