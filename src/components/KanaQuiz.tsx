"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { QuizItem, QuizSet } from "@/data/kana-quiz";
import { useJapaneseVoice } from "@/lib/useJapaneseVoice";
import { track } from "@/lib/progress";

type Mode = "read" | "find"; // read: kana → romaji. find: romaji → kana.
type Question = { target: QuizItem; options: QuizItem[]; answer: number };

const BEST_KEY = "tpg_kana_best_v1";
const MAX_QUESTIONS = 20;

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Three wrong options with a different romaji from the answer and from each other. */
function distractors(target: QuizItem, set: QuizSet, fallback: QuizItem[]): QuizItem[] {
  const group = set.confusables?.find((g) => g.includes(target.kana)) ?? [];
  const byKana = new Map(fallback.map((i) => [i.kana, i]));
  const ordered = [
    ...shuffle(group.filter((k) => k !== target.kana).map((k) => byKana.get(k)).filter((x): x is QuizItem => !!x)),
    ...shuffle(set.items),
    ...shuffle(fallback),
  ];
  const out: QuizItem[] = [];
  const used = new Set([target.romaji]);
  for (const c of ordered) {
    if (out.length === 3) break;
    if (used.has(c.romaji) || c.kana === target.kana) continue;
    used.add(c.romaji);
    out.push(c);
  }
  return out;
}

function makeQuestions(set: QuizSet, fallback: QuizItem[], pool?: QuizItem[]): Question[] {
  const targets = shuffle(pool ?? set.items).slice(0, MAX_QUESTIONS);
  return targets.map((target) => {
    const options = shuffle([target, ...distractors(target, set, fallback)]);
    return { target, options, answer: options.indexOf(target) };
  });
}

function readBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function KanaQuiz({ script, sets, chartHref }: { script: "hiragana" | "katakana"; sets: QuizSet[]; chartHref: string }) {
  const fallback = sets.find((s) => s.id === "all")!.items;
  const [mode, setMode] = useState<Mode>("read");
  const [set, setSet] = useState<QuizSet | null>(null);
  const [qs, setQs] = useState<Question[]>([]);
  const [i, setI] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<QuizItem[]>([]);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState<Record<string, number>>({});
  const [newBest, setNewBest] = useState(false);
  const { hasVoice, speak } = useJapaneseVoice();
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => setBest(readBest()), []);

  const key = (s: QuizSet, m: Mode) => `${script}:${s.id}:${m}`;

  const start = (s: QuizSet, pool?: QuizItem[]) => {
    setSet(s);
    setQs(makeQuestions(s, fallback, pool));
    setI(0);
    setChosen(null);
    setScore(0);
    setMissed([]);
    setDone(false);
    setNewBest(false);
    track("quiz_start", { subject: `japanese-${script}`, grade: "", week: s.id, mode, retry: !!pool });
    window.setTimeout(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  const q = qs[i];

  const finish = useCallback(
    (finalScore: number) => {
      if (!set) return;
      const pct = Math.round((finalScore / qs.length) * 100);
      setDone(true);
      const all = readBest();
      const k = key(set, mode);
      if (pct > (all[k] ?? -1)) {
        all[k] = pct;
        setNewBest(true);
        try {
          localStorage.setItem(BEST_KEY, JSON.stringify(all));
        } catch {}
      }
      setBest(all);
      track("quiz_complete", { subject: `japanese-${script}`, grade: "", week: set.id, score_pct: pct, mode });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [set, qs.length, mode, script]
  );

  const next = useCallback(
    (s: number) => {
      if (i + 1 >= qs.length) finish(s);
      else {
        setI(i + 1);
        setChosen(null);
      }
    },
    [i, qs.length, finish]
  );

  const choose = useCallback(
    (n: number) => {
      if (!q || chosen !== null) return;
      setChosen(n);
      speak(q.target.kana);
      if (n === q.answer) {
        const s = score + 1;
        setScore(s);
        window.setTimeout(() => next(s), 650);
      } else {
        setMissed((m) => [...m, q.target]);
      }
    },
    [q, chosen, score, next, speak]
  );

  // Keys 1–4 choose an answer; Enter moves on after a wrong answer.
  useEffect(() => {
    if (!set || done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const n = Number(e.key);
      if (n >= 1 && n <= 4) choose(n - 1);
      else if (e.key === "Enter" && chosen !== null && chosen !== q?.answer) next(score);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [set, done, choose, chosen, q, next, score]);

  const show = (item: QuizItem, as: "kana" | "romaji", big = false) =>
    as === "kana" ? (
      <span lang="ja" className={big ? "text-7xl sm:text-8xl" : "text-4xl"}>{item.kana}</span>
    ) : (
      <span className={big ? "text-6xl sm:text-7xl font-bold" : "text-2xl font-bold"}>{item.romaji}</span>
    );

  // ── Set picker ──
  if (!set) {
    return (
      <div ref={topRef} className="space-y-5 scroll-mt-20">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-gray-700">Question type:</span>
          {([
            ["read", script === "hiragana" ? "あ → a" : "ア → a", "See the character, pick the sound"],
            ["find", script === "hiragana" ? "a → あ" : "a → ア", "See the sound, pick the character"],
          ] as const).map(([m, label, help]) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              title={help}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                mode === m ? "bg-brand-navy text-white border-brand-navy" : "bg-white text-brand-navy border-gray-300 hover:border-brand-navy"
              }`}
            >
              <span lang="ja">{label}</span>
            </button>
          ))}
          <span className="text-sm text-gray-500">{mode === "read" ? "See the character, pick the sound." : "See the sound, pick the character."}</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {sets.map((s) => {
            const b = best[key(s, mode)];
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => start(s)}
                className="text-left bg-white border border-gray-200 hover:border-brand-orange hover:bg-orange-50 rounded-2xl p-4 transition-colors"
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="font-bold text-brand-navy">{s.title}</span>
                  {b !== undefined && (
                    <span className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${b === 100 ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}`}>
                      Best {b}%
                    </span>
                  )}
                </span>
                <span className="block text-sm text-gray-600 mt-1">{s.sub}</span>
                <span className="block text-xs text-gray-400 mt-2">
                  {Math.min(s.items.length, MAX_QUESTIONS)} questions
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ── Results ──
  if (done) {
    const pct = Math.round((score / qs.length) * 100);
    return (
      <div ref={topRef} className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 scroll-mt-20">
        <p className="text-sm font-semibold text-gray-500">{set.title}</p>
        <p className="text-5xl font-bold text-brand-navy mt-1">
          {score} / {qs.length}
        </p>
        <p className="text-gray-700 mt-2">
          {pct === 100 ? "Perfect score. Try the next set, or switch the question type." : pct >= 80 ? "Great work. A little more practice on the ones below." : "Keep going: practise the ones below, then try again."}
          {newBest && <span className="ml-2 inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full">New best</span>}
        </p>

        {missed.length > 0 && (
          <div className="mt-5">
            <h3 className="font-bold text-brand-navy mb-2">To practise ({missed.length})</h3>
            <div className="flex flex-wrap gap-2">
              {missed.map((m) => (
                <button
                  key={m.kana}
                  type="button"
                  onClick={() => speak(m.kana)}
                  className="bg-orange-50 border border-orange-200 rounded-xl px-3 py-2 flex items-baseline gap-2"
                  aria-label={`${m.kana}, ${m.romaji}`}
                >
                  <span lang="ja" className="text-2xl text-brand-navy">{m.kana}</span>
                  <span className="text-sm font-bold text-brand-orange">{m.romaji}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-6">
          {missed.length > 0 && (
            <button type="button" onClick={() => start(set, missed)} className="bg-brand-orange hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl">
              {missed.length === 1 ? "Retry the one I missed" : `Retry the ${missed.length} I missed`}
            </button>
          )}
          <button type="button" onClick={() => start(set)} className="bg-brand-navy text-white font-semibold px-5 py-2.5 rounded-xl">
            New round
          </button>
          <button type="button" onClick={() => setSet(null)} className="bg-white border border-gray-300 text-brand-navy font-semibold px-5 py-2.5 rounded-xl">
            Pick another set
          </button>
          <Link href={chartHref} className="self-center text-sm font-semibold text-brand-orange hover:underline">
            Open the chart
          </Link>
        </div>
      </div>
    );
  }

  // ── Question ──
  const promptAs = mode === "read" ? "kana" : "romaji";
  const optionAs = mode === "read" ? "romaji" : "kana";
  const wrong = chosen !== null && chosen !== q.answer;
  return (
    <div ref={topRef} className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 scroll-mt-20">
      <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
        <span className="font-semibold">{set.title}</span>
        <span>
          {i + 1} / {qs.length} · Score {score}
        </span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-6">
        <div className="h-full bg-brand-orange transition-all" style={{ width: `${(i / qs.length) * 100}%` }} />
      </div>

      <p className="text-center text-sm text-gray-500 mb-2">
        {mode === "read" ? "What sound does this make?" : "Which character makes this sound?"}
      </p>
      <div className="text-center text-brand-navy py-4 min-h-[7rem] flex items-center justify-center">{show(q.target, promptAs, true)}</div>

      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mt-4" role="group" aria-label="Answer options">
        {q.options.map((o, n) => {
          const state =
            chosen === null ? "idle" : n === q.answer ? "right" : n === chosen ? "wrong" : "dim";
          return (
            <button
              key={o.kana}
              type="button"
              onClick={() => choose(n)}
              disabled={chosen !== null}
              className={`relative h-20 rounded-2xl border-2 flex items-center justify-center transition-colors ${
                state === "right"
                  ? "bg-emerald-500 border-emerald-700 text-white"
                  : state === "wrong"
                  ? "bg-red-500 border-red-700 text-white"
                  : state === "dim"
                  ? "bg-white border-gray-200 text-gray-300 opacity-50"
                  : "bg-white border-gray-200 text-brand-navy hover:border-brand-orange hover:bg-orange-50"
              }`}
            >
              <span className="absolute top-1.5 left-2.5 text-[11px] font-bold opacity-40" aria-hidden="true">{n + 1}</span>
              {show(o, optionAs)}
            </button>
          );
        })}
      </div>

      <div className="min-h-[4.5rem] mt-5 text-center" aria-live="polite">
        {wrong && (
          <>
            <p className="text-gray-700">
              <span lang="ja" className="text-xl font-bold text-brand-navy">{q.target.kana}</span> is{" "}
              <b className="text-brand-orange">{q.target.romaji}</b>
              {hasVoice && (
                <button type="button" onClick={() => speak(q.target.kana)} className="ml-2 text-sm text-brand-navy underline">
                  hear it
                </button>
              )}
            </p>
            <button type="button" onClick={() => next(score)} className="mt-3 bg-brand-navy text-white font-semibold px-6 py-2.5 rounded-xl">
              Next →
            </button>
          </>
        )}
        {chosen !== null && !wrong && <p className="text-emerald-700 font-semibold">Correct!</p>}
      </div>

      <button type="button" onClick={() => setSet(null)} className="block mx-auto mt-2 text-xs text-gray-400 hover:text-gray-600 underline">
        Stop and pick another set
      </button>
    </div>
  );
}
