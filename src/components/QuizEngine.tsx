"use client";
import { useState, useCallback, useRef, useEffect } from "react";
import type { Question } from "@/lib/quiz-data";
import Link from "next/link";
import { saveResult, track, markQuizFinished } from "@/lib/progress";
import { confetti, cheer, badgeFor } from "@/lib/celebrate";
import Mascot from "@/components/Mascot";
import { lensFor, isPlayfulLens, type Lens } from "@/lib/lens";
import { recordQuizAnswer, recordReviewAnswer, readQueue, dayNumber } from "@/lib/review";
import ReminderPrompt from "@/components/ReminderPrompt";
import ChallengeCard from "@/components/ChallengeCard";
import UnlockedStrip from "@/components/UnlockedStrip";
import { readChallenge, fmtTime, type Challenge } from "@/lib/challenge";

interface Props {
  questions: Question[];
  grade?: number;
  week?: number;
  topic: string;
  subject?: string;
  subjectPath?: string;
  quizLabel?: string;
  sharePath?: string;
  nextQuiz?: { href: string; label: string };
  hubHref?: string;
  bridgeCTA?: { text: string; description: string; links: { label: string; href: string }[] };
  /** "review": questions come from the review queue (ids given); no per-quiz progress is saved. */
  mode?: "quiz" | "review";
  reviewIds?: string[];
  lens?: Lens;
}

/** Fires `learner_week` once per device per Monday-based week (Weekly Active Learners). */
function markLearnerWeek(lens: Lens) {
  try {
    const wk = Math.floor((dayNumber() + 3) / 7);
    const prev = window.localStorage.getItem("tpg_lw_v1");
    if (prev !== String(wk)) {
      window.localStorage.setItem("tpg_lw_v1", String(wk));
      track("learner_week", { lens });
    }
  } catch { /* ignore */ }
}

export default function QuizEngine({ questions: initialQuestions, grade, week, topic, subject = "English", subjectPath = "", quizLabel, sharePath, bridgeCTA, nextQuiz, hubHref, mode = "quiz", reviewIds, lens: lensProp }: Props) {
  const lens: Lens = lensProp ?? lensFor(grade, subjectPath);
  const playful = isPlayfulLens(lens);
  // "redo": practising this quiz's missed questions straight away (nothing saved).
  const [round, setRound] = useState<{ kind: "main" | "redo"; questions: typeof initialQuestions; ids?: string[] }>({ kind: "main", questions: initialQuestions, ids: reviewIds });
  const questions = round.questions;
  const startedAt = useRef<number>(0);
  const [elapsed, setElapsed] = useState(0);
  const [queueInfo, setQueueInfo] = useState<{ added: number; due: number } | null>(null);
  useEffect(() => { startedAt.current = Date.now(); }, [round]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));
  const [finished, setFinished] = useState(false);
  const [inARow, setInARow] = useState(0);
  const [saved, setSaved] = useState<{ best: number; previousBest: number | null; attempts: number; streak: number } | null>(null);
  // A friend's result, when this quiz was opened from a "Challenge a friend" link (#challenge=…).
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  useEffect(() => {
    if (mode !== "quiz") return;
    const c = readChallenge(window.location.hash, initialQuestions.length);
    if (c) {
      setChallenge(c);
      track("challenge_open", { friend_pct: Math.round((c.score / c.total) * 100), lens });
    }
  }, [mode, initialQuestions.length, lens]);

  const q = questions[currentQ];
  const optionLabels = ["A", "B", "C", "D"];
  const correctIdx = optionLabels.indexOf(q?.answer);

  const handleSelect = useCallback((label: string) => {
    if (showResult) return;
    setSelected(label);
  }, [showResult]);

  const handleCheck = useCallback(() => {
    if (!selected) return;
    setShowResult(true);
    const newAnswers = [...answers];
    newAnswers[currentQ] = selected;
    setAnswers(newAnswers);
    const correct = selected === q.answer;
    if (mode === "review" && round.ids) {
      recordReviewAnswer(round.ids[currentQ], correct);
    } else if (round.kind === "main") {
      const label = quizLabel ? `${quizLabel} · ${topic}` : `Grade ${grade} ${subject} · ${topic}`;
      recordQuizAnswer(window.location.pathname.replace(/\/+$/, ""), currentQ, q, correct, label, lens);
    }
    if (correct) {
      setScore((s) => s + 1);
      setInARow((n) => n + 1);
      if (playful) confetti(document.querySelector(".tpg-opt.is-selected, .tpg-qcard"), 18);
    } else {
      setInARow(0);
    }
  }, [selected, currentQ, q, answers, mode, round, quizLabel, topic, grade, subject, lens, playful]);

  const handleNext = useCallback(() => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((c) => c + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      const pct = Math.round((score / questions.length) * 100);
      setElapsed(Math.max(1, Math.round((Date.now() - startedAt.current) / 1000)));
      const missed = questions.length - score;
      if (round.kind === "main" && mode === "quiz") {
        const r = saveResult(window.location.pathname, pct);
        markQuizFinished(window.location.pathname);
        setSaved({ best: r.entry.best, previousBest: r.previousBest, attempts: r.entry.attempts, streak: r.streak });
        track("quiz_complete", {
          subject,
          grade: grade ?? "",
          week: week ?? "",
          score_pct: pct,
          attempt: r.entry.attempts,
          streak: r.streak,
          lens,
        });
        markLearnerWeek(lens);
        setQueueInfo({ added: missed, due: readQueue().due.length });
        if (challenge) {
          track("challenge_complete", { result: score > challenge.score ? "win" : score < challenge.score ? "lose" : "draw", score_pct: pct, lens });
        }
      } else if (mode === "review") {
        const r = saveResult("/review", pct);
        setSaved({ best: r.entry.best, previousBest: null, attempts: r.entry.attempts, streak: r.streak });
        track("review_complete", { questions: questions.length, score_pct: pct, lens });
        markLearnerWeek(lens);
      } else {
        track("redo_complete", { subject, grade: grade ?? "", questions: questions.length, fixed: score, lens });
      }
      setFinished(true);
      if (playful && pct >= 60) window.setTimeout(() => confetti(null, 60), 150);
    }
  }, [currentQ, questions.length, score, subject, grade, week, round, mode, lens, playful, challenge]);

  const startRedo = useCallback(() => {
    const missedQs = round.questions.filter((qq, i) => answers[i] !== qq.answer);
    if (!missedQs.length) return;
    track("redo_start", { subject, grade: grade ?? "", questions: missedQs.length, lens });
    setRound({ kind: "redo", questions: missedQs });
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setAnswers(Array(missedQs.length).fill(null));
    setSaved(null);
    setFinished(false);
    setInARow(0);
    window.setTimeout(() => document.querySelector(".tpg-progress")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }, [round, answers, subject, grade, lens]);

  const handleRestart = useCallback(() => {
    if (round.kind === "redo") setRound({ kind: "main", questions: initialQuestions, ids: reviewIds });
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setAnswers(Array(questions.length).fill(null));
    setSaved(null);
    setFinished(false);
    setInARow(0);
    const n = round.kind === "redo" ? initialQuestions.length : questions.length;
    setAnswers(Array(n).fill(null));
  }, [questions.length, round.kind, initialQuestions.length]);

  const percentage = Math.round((score / questions.length) * 100);

  const missedCount = questions.length - score;
  const redoButton = missedCount > 0 && round.kind !== "redo" ? (
    <button
      onClick={startRedo}
      className="bg-brand-navy text-white px-6 py-3 rounded-xl font-semibold hover:opacity-85 transition-all whitespace-nowrap"
    >
      Redo the {missedCount} I missed
    </button>
  ) : null;

  if (finished && round.kind === "redo") {
    return (
      <div className="max-w-2xl mx-auto">
        <div className={`tpg-result bg-white rounded-2xl shadow-lg p-8 text-center mb-8 tpg-lens-${lens}`}>
          <h2 className="text-2xl font-bold text-brand-navy mb-2">You fixed {score} of {questions.length}</h2>
          <p className="text-gray-600 mb-6">
            {score === questions.length
              ? "All corrected. "
              : "Read the explanations below for the ones that are still tricky. "}
            These questions stay in your review queue and come back tomorrow: answering them again after a gap is what makes them stick.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {nextQuiz && (
              <Link href={nextQuiz.href} onClick={() => track("next_quiz_click", { subject, grade: grade ?? "", week: week ?? "", from: "redo" })} className="bg-brand-orange text-white px-6 py-3 rounded-xl font-semibold hover:opacity-85 transition-all">
                Next quiz: {nextQuiz.label} →
              </Link>
            )}
            <button onClick={handleRestart} className="bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap">
              Retake the full quiz
            </button>
          </div>
          <p className="text-sm mt-4"><Link href="/review" className="text-brand-navy underline hover:text-brand-orange">Open my review queue</Link></p>
        </div>
        <ReviewList questions={questions} answers={answers} />
      </div>
    );
  }

  if (finished) {
    const secsPerQ = elapsed ? Math.round(elapsed / questions.length) : 0;
    const mins = Math.floor(elapsed / 60);
    return (
      <div className="max-w-2xl mx-auto">
        {/* Score Card */}
        <div className={`tpg-result bg-white rounded-2xl shadow-lg p-8 text-center mb-8 tpg-lens-${lens}`}>
          {playful && (
            <>
              <div className="text-6xl mb-4">
                {percentage >= 80 ? "🏆" : percentage >= 60 ? "⭐" : percentage >= 40 ? "💪" : "📚"}
              </div>
              <div className="tpg-badge" aria-hidden="true">
                <div className="tpg-badge-mochi">
                  <Mascot mood={percentage >= 50 ? "cheer" : "happy"} size={110} />
                  <i>{badgeFor(percentage).emoji}</i>
                </div>
                <b>{badgeFor(percentage).title}</b>
              </div>
            </>
          )}
          <h2 className="text-3xl font-bold text-brand-navy mb-2">{mode === "review" ? "Review done" : playful ? "Quiz Complete!" : "Result"}</h2>
          <p className="text-gray-500 mb-6">{mode === "review" ? "Questions from your review queue" : quizLabel || `Grade ${grade} · Week ${week} · ${topic}`}</p>
          {playful ? (
            <>
              <div className="text-5xl font-bold text-brand-orange mb-2">{score}/{questions.length}</div>
              <p className="text-xl text-gray-600 mb-6">{percentage}% correct</p>
            </>
          ) : (
            <dl className="grid grid-cols-3 gap-3 mb-6 text-left">
              <div className="rounded-xl border border-gray-200 p-3"><dt className="text-xs uppercase tracking-wide text-gray-500">Score</dt><dd className="text-2xl font-bold text-brand-navy">{score}/{questions.length}</dd></div>
              <div className="rounded-xl border border-gray-200 p-3"><dt className="text-xs uppercase tracking-wide text-gray-500">Accuracy</dt><dd className="text-2xl font-bold text-brand-navy">{percentage}%</dd></div>
              <div className="rounded-xl border border-gray-200 p-3"><dt className="text-xs uppercase tracking-wide text-gray-500">Time</dt><dd className="text-2xl font-bold text-brand-navy">{mins ? `${mins}m ${elapsed % 60}s` : `${elapsed}s`}</dd><dd className="text-xs text-gray-500">{secsPerQ}s per question</dd></div>
            </dl>
          )}

          <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
            <div
              className={`h-4 rounded-full transition-all duration-1000 ${
                percentage >= 80 ? "bg-green-500" : percentage >= 60 ? "bg-yellow-500" : percentage >= 40 ? "bg-orange-500" : "bg-red-500"
              }`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="text-gray-600 mb-8">
            {percentage >= 80
              ? "Excellent work! You have a strong grasp of this topic."
              : percentage >= 60
              ? "Good effort! Review the questions you missed and try again."
              : percentage >= 40
              ? "Keep practising! Focus on the explanations below to improve."
              : "Don't worry — every expert was once a beginner. Review and try again!"}
          </p>

          {queueInfo && queueInfo.added > 0 && (
            <p className="text-sm text-brand-navy bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 mb-4">
              {queueInfo.added} missed {queueInfo.added === 1 ? "question was" : "questions were"} saved to your <Link href="/review" className="underline font-semibold">review queue</Link>. They come back tomorrow, because practising again after a gap is how they stick.
            </p>
          )}
          {saved && mode === "quiz" && (
            <p className="text-sm text-gray-500 mb-6">
              {saved.previousBest !== null && percentage > saved.previousBest
                ? `New personal best! (previous ${saved.previousBest}%) · `
                : `Your best: ${saved.best}% · `}
              Attempt {saved.attempts}
              {saved.streak >= 2
                ? ` · 🔥 ${saved.streak}-day streak`
                : " · Come back tomorrow to start a streak"}
              <br />
              <span className="text-xs text-gray-400">Progress is saved on this device only. If you clear your browser data, it will be lost and you will start again from the beginning.</span>
            </p>
          )}

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center mb-2">
            {redoButton}
            {nextQuiz && (
              <Link
                href={nextQuiz.href}
                onClick={() => track("next_quiz_click", { subject, grade: grade ?? "", week: week ?? "", from: "result" })}
                className="bg-brand-orange text-white px-6 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
              >
                Next quiz: {nextQuiz.label} →
              </Link>
            )}
            {mode === "review" ? (
              <a href="/review" className="bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap">
                Back to my review queue
              </a>
            ) : (
              <button
                onClick={handleRestart}
                className={nextQuiz || redoButton
                  ? "bg-white text-gray-700 border border-gray-300 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors whitespace-nowrap"
                  : "bg-brand-orange text-white px-6 py-3 rounded-xl font-semibold hover:opacity-85 transition-all whitespace-nowrap"}
              >
                Try Again
              </button>
            )}
          </div>
          {hubHref && (
            <p className="text-sm mt-3 mb-4">
              <Link
                href={hubHref}
                onClick={() => track("hub_click", { subject, from: "result" })}
                className="text-brand-navy underline hover:text-brand-orange"
              >
                See all quizzes in this series
              </Link>
            </p>
          )}
          {mode === "quiz" && <UnlockedStrip lens={lens} grade={grade} subject={subject} subjectPath={subjectPath} />}
        </div>

        {mode === "quiz" && challenge && (
          <ChallengeCard
            mine={{ score, total: questions.length, secs: elapsed, right: questions.map((qq, i) => answers[i] === qq.answer) }}
            theirs={challenge}
            quizPath={sharePath || (subjectPath ? `/quiz/${subjectPath}/${grade}/${week}` : `/quiz/${grade}/${week}`)}
            shareLabel={quizLabel || `Grade ${grade} ${subject}: ${topic}`}
            lens={lens}
            playful={playful}
          />
        )}

        {mode === "quiz" && <ReminderPrompt lens={lens} grade={grade} subject={subject} subjectPath={subjectPath} />}

        {mode === "quiz" && !challenge && (
          <ChallengeCard
            mine={{ score, total: questions.length, secs: elapsed, right: questions.map((qq, i) => answers[i] === qq.answer) }}
            theirs={challenge}
            quizPath={sharePath || (subjectPath ? `/quiz/${subjectPath}/${grade}/${week}` : `/quiz/${grade}/${week}`)}
            shareLabel={quizLabel || `Grade ${grade} ${subject}: ${topic}`}
            lens={lens}
            playful={playful}
          />
        )}

        {/* Bridge CTA */}
        {bridgeCTA && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-6 sm:p-8 mb-8 text-center">
            <p className="text-blue-800 font-bold text-lg sm:text-xl mb-1">{bridgeCTA.text}</p>
            <p className="text-blue-700 text-sm mb-5">{bridgeCTA.description}</p>
            <div className="flex gap-3 justify-center flex-wrap">
              {bridgeCTA.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="bg-brand-navy text-white px-5 py-3 rounded-xl font-semibold hover:opacity-85 transition-all"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}

        <ReviewList questions={questions} answers={answers} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {challenge && round.kind === "main" && (
        <div className="tpg-challenge-bar flex flex-wrap items-center justify-between gap-2 rounded-xl px-4 py-3 mb-4 text-sm" role="status">
          <span className="font-semibold">⚔️ Your friend scored {challenge.score}/{challenge.total} in {fmtTime(challenge.secs)}. Beat them!</span>
          {(currentQ > 0 || showResult) && (
            <span className="text-xs font-semibold">
              You {score} · Friend {challenge.right.slice(0, currentQ + (showResult ? 1 : 0)).filter(Boolean).length}
            </span>
          )}
        </div>
      )}
      {/* Progress */}
      <div className="tpg-progress mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs sm:text-sm text-gray-500">Question {currentQ + 1} of {questions.length}</span>
          <span className="text-xs sm:text-sm font-semibold text-brand-orange">
            {inARow >= 2 && <span className="tpg-inarow">🔥 {inARow} in a row · </span>}
            {score} correct so far
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="tpg-progress-fill bg-brand-orange h-2 rounded-full transition-all duration-300" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
        </div>
      </div>

      {/* Question Card */}
      <div className="tpg-qcard bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        <h3 className="tpg-qtext text-lg sm:text-xl font-semibold text-gray-800 mb-6 leading-relaxed whitespace-pre-line">{q.question}</h3>

        <div className="space-y-3">
          {q.options.map((opt, idx) => {
            const label = optionLabels[idx];
            const isSelected = selected === label;
            const isCorrect = label === q.answer;
            let classes = "tpg-opt w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-3 min-h-14 ";

            if (showResult) {
              if (isCorrect) {
                classes += "is-correct border-green-400 bg-green-50 text-green-800";
              } else if (isSelected && !isCorrect) {
                classes += "is-wrong border-red-400 bg-red-50 text-red-800";
              } else {
                classes += "is-dim border-gray-200 bg-gray-50 text-gray-400";
              }
            } else {
              if (isSelected) {
                classes += "is-selected border-brand-orange bg-brand-orange/10 text-brand-orange ring-2 ring-brand-orange/20";
              } else {
                classes += "border-gray-200 hover:border-brand-orange hover:bg-brand-orange/5 text-gray-700 cursor-pointer";
              }
            }

            return (
              <button key={label} onClick={() => handleSelect(label)} className={classes} disabled={showResult}>
                <span className={`tpg-opt-badge w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                  showResult && isCorrect ? "bg-green-400 text-white" :
                  showResult && isSelected && !isCorrect ? "bg-red-400 text-white" :
                  isSelected ? "bg-brand-orange text-white" :
                  "bg-gray-100 text-gray-600"
                }`}>
                  {showResult && isCorrect ? "✓" : showResult && isSelected && !isCorrect ? "✗" : label}
                </span>
                <span className="pt-1 text-base leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        {showResult && (
          <p className={`tpg-cheer ${selected === q.answer ? "is-good" : "is-try"}`} role="status">
            {playful && <Mascot mood={selected === q.answer ? "cheer" : "think"} size={44} className="tpg-cheer-mochi" />}
            <span>{playful ? cheer(selected === q.answer, currentQ) : selected === q.answer ? "Correct." : "Not quite. The correct answer is in green."}</span>
          </p>
        )}
        {showResult && q.explanation && (
          <p className="tpg-explain mt-3 text-sm sm:text-base text-gray-700 leading-relaxed">
            <b>Why: </b>{q.explanation}
          </p>
        )}

        {/* Action Button */}
        <div className="mt-6 flex justify-end">
          {!showResult ? (
            <button
              onClick={handleCheck}
              disabled={!selected}
              className="tpg-btn tpg-btn-primary bg-brand-orange text-white px-8 py-3 rounded-xl font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-85 transition-all"
            >
              Check Answer
            </button>
          ) : (
            <button onClick={handleNext} className="tpg-btn tpg-btn-dark bg-brand-navy text-white px-8 py-3 rounded-xl font-semibold hover:opacity-85 transition-all">
              {currentQ < questions.length - 1 ? "Next Question →" : "See Results"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewList({ questions, answers }: { questions: Question[]; answers: (string | null)[] }) {
  const optionLabels = ["A", "B", "C", "D"];
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-brand-navy mb-4">Review Your Answers</h3>
      <div className="space-y-4">
        {questions.map((question, idx) => {
          const userAns = answers[idx];
          const isCorrect = userAns === question.answer;
          const correctIndex = optionLabels.indexOf(question.answer);
          return (
            <div key={idx} className={`p-4 rounded-xl border-2 ${isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
              <p className="font-medium text-gray-800 mb-2 whitespace-pre-line">
                <span className="text-gray-400 mr-2">Q{idx + 1}.</span>
                {question.question}
              </p>
              <p className="text-sm">
                {isCorrect ? (
                  <span className="text-green-600 font-semibold">✓ Correct: {question.answer}) {question.options[correctIndex]}</span>
                ) : (
                  <>
                    <span className="text-red-500">✗ Your answer: {userAns}) {question.options[optionLabels.indexOf(userAns || "A")]}</span>
                    <span className="text-green-600 ml-3 font-semibold">✓ Correct: {question.answer}) {question.options[correctIndex]}</span>
                  </>
                )}
              </p>
              {!isCorrect && question.explanation && (
                <p className="text-sm text-gray-700 mt-2"><b>Why: </b>{question.explanation}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
