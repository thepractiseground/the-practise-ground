"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import QuizEngine from "@/components/QuizEngine";
import { readQueue, toQuestions, type QueueSummary } from "@/lib/review";
import { track } from "@/lib/progress";
import type { Lens } from "@/lib/lens";

const SESSION_SIZE = 10;

export default function ReviewSession() {
  const [queue, setQueue] = useState<QueueSummary | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setQueue(readQueue());
  }, []);

  if (!queue) return <p className="text-gray-500">Loading your queue…</p>;

  if (started) {
    const items = queue.due.slice(0, SESSION_SIZE);
    const { questions, ids } = toQuestions(items);
    // Use the lens most of these questions came from.
    const counts = new Map<Lens, number>();
    items.forEach((it) => counts.set(it.lens, (counts.get(it.lens) ?? 0) + 1));
    const lens = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "middle";
    return <QuizEngine questions={questions} reviewIds={ids} mode="review" lens={lens} topic="Review" subject="Review" quizLabel="My review queue" />;
  }

  const due = queue.due.length;
  const bySource = new Map<string, number>();
  queue.due.forEach((it) => bySource.set(it.label, (bySource.get(it.label) ?? 0) + 1));

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
      <div className="grid grid-cols-3 gap-3 mb-6 text-center">
        <div className="rounded-xl border border-gray-200 p-3"><p className="text-xs uppercase tracking-wide text-gray-500">Due now</p><p className="text-3xl font-bold text-brand-orange">{due}</p></div>
        <div className="rounded-xl border border-gray-200 p-3"><p className="text-xs uppercase tracking-wide text-gray-500">Coming up</p><p className="text-3xl font-bold text-brand-navy">{queue.upcoming}</p></div>
        <div className="rounded-xl border border-gray-200 p-3"><p className="text-xs uppercase tracking-wide text-gray-500">Mastered</p><p className="text-3xl font-bold text-green-600">{queue.mastered}</p></div>
      </div>

      {due > 0 ? (
        <>
          <ul className="text-sm text-gray-700 mb-6 space-y-1">
            {[...bySource.entries()].slice(0, 6).map(([label, n]) => (
              <li key={label}>• {label}: {n} {n === 1 ? "question" : "questions"}</li>
            ))}
          </ul>
          <button
            onClick={() => { track("review_start", { due }); setStarted(true); }}
            className="bg-brand-orange text-white px-8 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
          >
            Start review ({Math.min(due, SESSION_SIZE)} questions)
          </button>
        </>
      ) : queue.upcoming > 0 ? (
        <p className="text-brand-navy font-semibold">
          Nothing due right now. Your next {queue.upcoming === 1 ? "question comes" : "questions come"} back in {queue.nextDueIn} {queue.nextDueIn === 1 ? "day" : "days"}. Come back then: the gap is what makes it stick.
        </p>
      ) : (
        <p className="text-brand-navy">
          Your queue is empty. Take any quiz: questions you miss will be saved here for practice. <Link href="/" className="underline font-semibold">Choose a quiz</Link>
        </p>
      )}
      <p className="text-xs text-gray-400 mt-6">Saved on this device only. If you clear your browser data, your review queue will be reset.</p>
    </div>
  );
}
