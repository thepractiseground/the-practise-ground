/**
 * Class 9 new NCERT textbooks (2026-27): chapter-wise MCQ practice.
 *
 * Book and chapter titles are copied from the official contents pages
 * (ncert.nic.in prelims PDFs, April 2026). Questions in
 * src/data/ncert-class9.json are original, written from each chapter's
 * concepts. They do not reproduce NCERT text or exercises.
 */
import data from "@/data/ncert-class9.json";
import type { Question } from "@/lib/quiz-data";

export type NcertSubject = "science" | "maths" | "english";

export interface NcertChapterContent {
  week: number; // chapter number (named "week" to match the shared QA script)
  topic: string; // chapter title
  intro: string;
  keyIdeas: string[];
  questions: Question[];
}

export interface NcertBook {
  subject: NcertSubject;
  subjectName: string;
  bookTitle: string;
  /** NCERT chapter PDF code, e.g. iesc1 → https://ncert.nic.in/textbook/pdf/iesc101.pdf */
  chapterPdf: (chapter: number) => string;
  chapters: { n: number; title: string }[];
}

const pdf = (code: string, n: number) => `https://ncert.nic.in/textbook/pdf/${code}${String(n).padStart(2, "0")}.pdf`;

export const NCERT_BOOKS: Record<NcertSubject, NcertBook> = {
  science: {
    subject: "science",
    subjectName: "Science",
    bookTitle: "Exploration",
    chapterPdf: (n) => pdf("iesc1", n),
    chapters: [
      { n: 1, title: "Exploration: Entering the World of Secondary Science" },
      { n: 2, title: "Cell: The Building Block of Life" },
      { n: 3, title: "Tissues in Action" },
      { n: 4, title: "Describing Motion Around Us" },
      { n: 5, title: "Exploring Mixtures and their Separation" },
      { n: 6, title: "How Forces Affect Motion" },
      { n: 7, title: "Work, Energy, and Simple Machines" },
      { n: 8, title: "Journey Inside the Atom" },
      { n: 9, title: "Atomic Foundations of Matter" },
      { n: 10, title: "Sound Waves: Characteristics and Applications" },
      { n: 11, title: "Reproduction: How Life Continues" },
      { n: 12, title: "Patterns in Life: Diversity and Classification" },
      { n: 13, title: "Earth as a System: Energy, Matter, and Life" },
    ],
  },
  maths: {
    subject: "maths",
    subjectName: "Maths",
    bookTitle: "Ganita Manjari",
    chapterPdf: (n) => (n <= 8 ? pdf("iemh1", n) : pdf("iemh2", n - 8)),
    chapters: [
      { n: 1, title: "Orienting Yourself: The Use of Coordinates" },
      { n: 2, title: "Introduction to Linear Polynomials" },
      { n: 3, title: "The World of Numbers" },
      { n: 4, title: "Exploring Algebraic Identities" },
      { n: 5, title: "I’m Up and Down, and Round and Round" },
      { n: 6, title: "Measuring Space: Perimeter and Area" },
      { n: 7, title: "The Mathematics of Maybe: Introduction to Probability" },
      { n: 8, title: "Predicting What Comes Next: Exploring Sequences and Progressions" },
      { n: 9, title: "Propositions and their Converses" },
      { n: 10, title: "How Quantities Combine: Understanding Data" },
      { n: 11, title: "The World of Algorithms" },
      { n: 12, title: "Quadrilaterals" },
      { n: 13, title: "Two Variables, One Line" },
      { n: 14, title: "Math of Space: Surface Area and Volume" },
    ],
  },
  english: {
    subject: "english",
    subjectName: "English",
    bookTitle: "Kaveri",
    chapterPdf: (n) => pdf("iebe1", n),
    chapters: [
      { n: 1, title: "How I Taught My Grandmother to Read" },
      { n: 2, title: "The Pot Maker" },
      { n: 3, title: "Winds of Change" },
      { n: 4, title: "Vitamin-M" },
      { n: 5, title: "The World of Limitless Possibilities" },
      { n: 6, title: "Twin Melodies" },
      { n: 7, title: "Carrier of Words" },
      { n: 8, title: "Follow That Dream" },
    ],
  },
};

export const NCERT_SUBJECTS: NcertSubject[] = ["science", "maths", "english"];

const content = data as unknown as Partial<Record<NcertSubject, NcertChapterContent[]>>;

export function isNcertSubject(s: string): s is NcertSubject {
  return (NCERT_SUBJECTS as string[]).includes(s);
}

/** Chapters of a book that have practice content published. */
export function getPublishedChapters(subject: NcertSubject): NcertChapterContent[] {
  return (content[subject] ?? []).filter((c) => c.questions.length > 0).sort((a, b) => a.week - b.week);
}

export function getChapter(subject: NcertSubject, n: number): NcertChapterContent | undefined {
  return getPublishedChapters(subject).find((c) => c.week === n);
}

export function chapterPath(subject: NcertSubject, n: number) {
  return `/ncert/class-9/${subject}/chapter-${n}`;
}
