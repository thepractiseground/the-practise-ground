import enrichmentData from "@/data/quiz-enrichment.json";
import cefrEnrichmentData from "@/data/cefr-enrichment.json";

export interface QuizEnrichment {
  introduction: string;
  learningObjectives: string[];
}

type EnrichmentData = Record<string, Record<string, Record<string, QuizEnrichment>>>;

const data = enrichmentData as EnrichmentData;
const cefrData = cefrEnrichmentData as EnrichmentData;

/**
 * Get enrichment content (introduction + learning objectives) for a quiz page.
 * @param subject - "english" | "maths" | "science"
 * @param grade - grade number (5-10)
 * @param week - week number (1-52)
 */
export function getQuizEnrichment(
  subject: string,
  grade: number,
  week: number
): QuizEnrichment | null {
  const entry = data[subject]?.[String(grade)]?.[String(week)];
  return entry || null;
}

/**
 * Get enrichment content for a CEFR language quiz page.
 * @param language - "french" | "german" | "spanish"
 * @param level - CEFR level, e.g. "a1" | "b1" | "c1"
 * @param week - week number
 */
export function getCefrEnrichment(
  language: string,
  level: string,
  week: number
): QuizEnrichment | null {
  const entry = cefrData[language]?.[level.toLowerCase()]?.[String(week)];
  return entry || null;
}

/** First n sentences of an intro, for meta descriptions. Splits only at sentence ends, so "5.47" or "e.g." mid-sentence stay intact. */
export function firstSentences(text: string, n = 2): string {
  const parts = text.trim().split(/(?<=[.!?])\s+(?=[A-Z0-9"'‘“(])/);
  let out = parts.slice(0, n).join(" ");
  // Keep search snippets short: drop the second sentence if the pair runs long.
  if (n > 1 && out.length > 200) out = parts[0];
  return /[.!?]$/.test(out) ? out : `${out}.`;
}
