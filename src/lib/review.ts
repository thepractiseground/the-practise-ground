/**
 * On-device review queue (spaced review of missed questions).
 *
 * A question answered wrongly is saved here with a copy of its text, so it
 * can be practised again from any page. It comes back after 1 day; each
 * correct review pushes it further out (3, 7, 16 days) until it is mastered
 * and leaves the queue. Everything stays in this browser (localStorage).
 */
import type { Question } from "@/lib/quiz-data";
import type { Lens } from "@/lib/lens";

export const REVIEW_KEY = "tpg_review_v1";
const STATS_KEY = "tpg_review_stats_v1";
const MAX_ITEMS = 400;
/** Days until the next review, by box (box 0 = just missed). */
const INTERVALS = [1, 3, 7, 16];

export interface ReviewItem {
  id: string; // `${path}#${index}`
  path: string; // quiz page the question came from
  label: string; // e.g. "Grade 10 Maths · Quadratic Equations"
  lens: Lens;
  q: string;
  o: string[];
  a: string; // "A".."D"
  e?: string;
  box: number;
  due: number; // local day number
  added: number; // local day number
  prac?: number; // day it was last answered correctly in early practice (schedule unchanged)
}

type Store = Record<string, ReviewItem>;

/** Whole local days since 1970 (local calendar, not UTC). */
export function dayNumber(d = new Date()): number {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}

function read(): Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(REVIEW_KEY);
    return raw ? (JSON.parse(raw) as Store) : {};
  } catch {
    return {};
  }
}

function write(s: Store) {
  try {
    const items = Object.values(s);
    if (items.length > MAX_ITEMS) {
      items.sort((x, y) => x.added - y.added);
      for (const it of items.slice(0, items.length - MAX_ITEMS)) delete s[it.id];
    }
    window.localStorage.setItem(REVIEW_KEY, JSON.stringify(s));
    window.dispatchEvent(new Event("tpg-review-change"));
  } catch {
    /* storage full or blocked: ignore */
  }
}

export function itemId(path: string, index: number): string {
  return `${path}#${index}`;
}

/** Record a first-attempt answer from a normal quiz. Only misses enter the queue. */
export function recordQuizAnswer(
  path: string,
  index: number,
  question: Question,
  correct: boolean,
  label: string,
  lens: Lens
) {
  if (typeof window === "undefined") return;
  const s = read();
  const id = itemId(path, index);
  const today = dayNumber();
  if (!correct) {
    s[id] = {
      id, path, label, lens,
      q: question.question, o: question.options, a: question.answer, e: question.explanation,
      box: 0, due: today + INTERVALS[0], added: s[id]?.added ?? today,
    };
    write(s);
  } else if (s[id]) {
    promote(s, id, today);
    write(s);
  }
}

function promote(s: Store, id: string, today: number) {
  const it = s[id];
  const box = it.box + 1;
  if (box >= INTERVALS.length) {
    delete s[id];
    bumpMastered();
  } else {
    s[id] = { ...it, box, due: today + INTERVALS[box] };
  }
}

/**
 * Record an answer given during a review session. Before its due day a right
 * answer leaves the schedule as it is (the gap is what makes it stick); a
 * wrong answer always sends the question back to "tomorrow".
 */
export function recordReviewAnswer(id: string, correct: boolean) {
  if (typeof window === "undefined") return;
  const s = read();
  if (!s[id]) return;
  const today = dayNumber();
  if (correct && s[id].due > today) {
    // Early practice: note it for the page, but keep the spaced schedule.
    s[id] = { ...s[id], prac: today };
    write(s);
    return;
  }
  if (correct) promote(s, id, today);
  else s[id] = { ...s[id], box: 0, due: today + INTERVALS[0] };
  write(s);
}

function bumpMastered() {
  try {
    const raw = window.localStorage.getItem(STATS_KEY);
    const st = raw ? (JSON.parse(raw) as { mastered: number }) : { mastered: 0 };
    window.localStorage.setItem(STATS_KEY, JSON.stringify({ mastered: st.mastered + 1 }));
  } catch {
    /* ignore */
  }
}

export interface QueueSummary {
  due: ReviewItem[];
  later: ReviewItem[];
  upcoming: number;
  nextDueIn: number | null; // days until the next item becomes due, if none due now
  mastered: number;
}

export function readQueue(): QueueSummary {
  const s = read();
  const today = dayNumber();
  const items = Object.values(s);
  const due = items.filter((it) => it.due <= today).sort((x, y) => x.due - y.due);
  const later = items.filter((it) => it.due > today);
  let mastered = 0;
  try {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(STATS_KEY) : null;
    mastered = raw ? (JSON.parse(raw) as { mastered: number }).mastered : 0;
  } catch {
    /* ignore */
  }
  const nextDueIn = later.length ? Math.min(...later.map((it) => it.due)) - today : null;
  later.sort((x, y) => x.due - y.due);
  return { due, later, upcoming: later.length, nextDueIn, mastered };
}

/** Turn queue items back into quiz questions (with their ids alongside). */
export function toQuestions(items: ReviewItem[]): { questions: Question[]; ids: string[] } {
  return {
    questions: items.map((it) => ({ question: it.q, options: it.o, answer: it.a, explanation: it.e }) as Question),
    ids: items.map((it) => it.id),
  };
}
