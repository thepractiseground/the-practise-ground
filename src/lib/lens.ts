/**
 * Audience "lens": how the quiz experience speaks to the visitor.
 * Chosen from the page being visited (grade / course), never by asking age.
 * See docs/RETENTION.md "Audience groups".
 */
export type Lens = "junior" | "middle" | "senior" | "language";

const LANGUAGE_PATHS = ["french/", "german/", "spanish/", "english/"];

export function lensFor(grade?: number, subjectPath = ""): Lens {
  if (grade === undefined || Number.isNaN(grade)) {
    return LANGUAGE_PATHS.some((p) => subjectPath.startsWith(p)) ? "language" : "junior";
  }
  if (grade >= 11) return "senior";
  if (grade >= 8) return "middle";
  return "junior";
}

/** Playful extras (mascot, confetti) are for the youngest group only. */
export function isPlayfulLens(lens: Lens): boolean {
  return lens === "junior";
}
