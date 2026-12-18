import { getMathsGradeWeeks } from "@/lib/maths-quiz-data";
import { getPhysicsGradeWeeks } from "@/lib/physics-quiz-data";
import { getChemistryGradeWeeks } from "@/lib/chemistry-quiz-data";
import { getBiologyGradeWeeks } from "@/lib/biology-quiz-data";
import { getScienceGradeWeeks } from "@/lib/science-quiz-data";

/** One NCERT chapter: its practice weeks and (for Class 12 sciences) its revision week. */
export interface RevisionChapter {
  name: string;
  weeks: number[];
  revisions?: number[];
}

export interface RevisionBundle {
  slug: string;
  subject: string;
  grade: 10 | 12;
  /** Quiz URL prefix, e.g. "/quiz/maths/10". */
  base: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  chapters: RevisionChapter[];
  /** Six-week plan: weeks 1–5 name chapters; week 6 lists the mixed papers. */
  plan: { chapters: string[] }[];
  finalWeeks: number[];
  tips: string[];
  faqs: { q: string; a: string }[];
}

type Week = { week: number; topic: string; questions: unknown[] };

const WEEKS: Record<string, (g: number) => Week[]> = {
  maths: getMathsGradeWeeks,
  physics: getPhysicsGradeWeeks,
  chemistry: getChemistryGradeWeeks,
  biology: getBiologyGradeWeeks,
  science: getScienceGradeWeeks,
};

export const BUNDLES: RevisionBundle[] = [
  {
    slug: "class-10-maths",
    subject: "maths",
    grade: 10,
    base: "/quiz/maths/10",
    title: "Class 10 Maths",
    metaTitle: "Class 10 Maths Board Exam Revision: Chapter-wise MCQs + 6-Week Plan",
    metaDescription:
      "Free CBSE Class 10 Maths revision: 1,300 MCQs with explanations for all 14 NCERT chapters, a printable 6-week plan and two full practice papers. No sign-up.",
    keywords: [
      "class 10 maths revision", "class 10 maths mcq", "cbse class 10 maths chapter wise mcq",
      "class 10 maths board exam preparation", "class 10 maths revision plan", "class 10 maths practice questions",
    ],
    intro:
      "All 14 chapters of the current NCERT Class 10 Maths book, as short quizzes with a worked explanation for every answer. Topics removed from the rationalised syllabus are left out, so every question is on something you can be examined on.",
    chapters: [
      { name: "Real Numbers", weeks: [1, 2, 3] },
      { name: "Polynomials", weeks: [4, 5, 6] },
      { name: "Pair of Linear Equations in Two Variables", weeks: [7, 8, 9, 10, 11] },
      { name: "Quadratic Equations", weeks: [12, 13, 14, 15, 16] },
      { name: "Arithmetic Progressions", weeks: [17, 18, 19, 20, 21] },
      { name: "Triangles", weeks: [22, 23, 24, 25] },
      { name: "Coordinate Geometry", weeks: [26, 27, 28, 29] },
      { name: "Introduction to Trigonometry", weeks: [30, 31, 32, 33, 34, 35] },
      { name: "Some Applications of Trigonometry", weeks: [36, 37, 38] },
      { name: "Circles", weeks: [39, 40, 41] },
      { name: "Areas Related to Circles", weeks: [42, 43] },
      { name: "Surface Areas and Volumes", weeks: [44, 45] },
      { name: "Statistics", weeks: [46, 47, 48] },
      { name: "Probability", weeks: [49, 50] },
    ],
    plan: [
      { chapters: ["Real Numbers", "Polynomials", "Pair of Linear Equations in Two Variables"] },
      { chapters: ["Quadratic Equations", "Arithmetic Progressions"] },
      { chapters: ["Triangles", "Coordinate Geometry", "Introduction to Trigonometry"] },
      { chapters: ["Some Applications of Trigonometry", "Circles", "Areas Related to Circles"] },
      { chapters: ["Surface Areas and Volumes", "Statistics", "Probability"] },
    ],
    finalWeeks: [51, 52],
    tips: [
      "Write every step. In the board paper, method marks are given even when the final answer slips.",
      "Learn the standard values of sin, cos and tan for 0°, 30°, 45°, 60° and 90° until you can write the table from memory.",
      "In word problems, reject roots that make a length, age or count negative, and say why.",
      "For grouped data, check that the modal class and the median class are found correctly before using the formula.",
      "Use the value of π the question gives (22/7 or 3.14) and keep it the same throughout.",
    ],
    faqs: [
      { q: "Are these questions based on the latest CBSE Class 10 Maths syllabus?", a: "Yes. They follow the rationalised NCERT Class 10 Maths book used by CBSE. Deleted topics, such as Euclid's division lemma, constructions, the frustum and the ogive, are not included." },
      { q: "How many questions are there?", a: "There are 52 quizzes of 25 questions each: 50 chapter quizzes plus a mixed revision quiz and a final practice paper. That is 1,300 questions, each with an explanation." },
      { q: "When should I start the 6-week plan?", a: "Start about six weeks before your Maths paper. If you have about a month or less, use the 30-day plan on this page instead." },
      { q: "Do I need to sign up?", a: "No. Everything is free and needs no account. Your scores are saved only on your own device, so you can see which quizzes you have done." },
    ],
  },
  {
    slug: "class-10-science",
    subject: "science",
    grade: 10,
    base: "/quiz/science/10",
    title: "Class 10 Science",
    metaTitle: "Class 10 Science Board Exam Revision: Chapter-wise MCQs + 6-Week Plan",
    metaDescription:
      "Free CBSE Class 10 Science revision: 1,300 MCQs with explanations for all 13 NCERT chapters, unit revision tests, a printable 6-week plan and a final mixed paper.",
    keywords: [
      "class 10 science revision", "class 10 science mcq", "cbse class 10 science chapter wise mcq",
      "class 10 science board exam preparation", "class 10 science revision plan", "class 10 science practice questions",
    ],
    intro:
      "All 13 chapters of the current NCERT Class 10 Science book, from chemical reactions to our environment, as short quizzes with an explanation for every answer. Revision tests cover each pair of chapters, and the last week is a mixed paper across the whole book.",
    chapters: [
      { name: "Chemical Reactions and Equations", weeks: [1, 2, 3] },
      { name: "Acids, Bases and Salts", weeks: [4, 5, 6, 7], revisions: [45] },
      { name: "Metals and Non-metals", weeks: [8, 9, 10, 11] },
      { name: "Carbon and Its Compounds", weeks: [12, 13, 14, 15], revisions: [46] },
      { name: "Life Processes", weeks: [16, 17, 18, 19, 20], revisions: [47] },
      { name: "Control and Coordination", weeks: [21, 22, 23] },
      { name: "How Do Organisms Reproduce?", weeks: [24, 25, 26], revisions: [48] },
      { name: "Heredity", weeks: [27, 28, 29] },
      { name: "Light", weeks: [30, 31, 32, 33] },
      { name: "The Human Eye", weeks: [34, 35], revisions: [50] },
      { name: "Electricity", weeks: [36, 37, 38, 39] },
      { name: "Magnetic Effects of Electric Current", weeks: [40, 41, 42], revisions: [51] },
      { name: "Our Environment", weeks: [43, 44], revisions: [49] },
    ],
    plan: [
      { chapters: ["Chemical Reactions and Equations", "Acids, Bases and Salts", "Metals and Non-metals"] },
      { chapters: ["Carbon and Its Compounds", "Life Processes"] },
      { chapters: ["Control and Coordination", "How Do Organisms Reproduce?", "Heredity"] },
      { chapters: ["Light", "The Human Eye", "Our Environment"] },
      { chapters: ["Electricity", "Magnetic Effects of Electric Current"] },
    ],
    finalWeeks: [52],
    tips: [
      "Write balanced chemical equations with state symbols, and name the type of reaction when the question asks.",
      "Practise the labelled diagrams the paper often asks for: the human digestive system, the nephron, the human eye, ray diagrams for mirrors and lenses, and a domestic circuit.",
      "In numericals on mirrors, lenses and electricity, write the formula, use the sign convention, and give the answer with its unit.",
      "Learn the pH values and uses of common substances, and the preparation and uses of baking soda, washing soda and plaster of Paris.",
      "For heredity, set out crosses with a clear Punnett square and state the ratio you get.",
    ],
    faqs: [
      { q: "Are these questions based on the latest CBSE Class 10 Science syllabus?", a: "Yes. They follow the rationalised NCERT Class 10 Science book used by CBSE, all 13 chapters. Chapters removed from the syllabus, such as Sources of Energy and Management of Natural Resources, are not included." },
      { q: "How many questions are there?", a: "There are 52 quizzes of 25 questions each: 44 chapter quizzes, 7 revision tests and a final mixed paper. That is 1,300 questions, each with an explanation." },
      { q: "When should I start the 6-week plan?", a: "Start about six weeks before your Science paper. If you have about a month or less, use the 30-day plan on this page instead." },
      { q: "Do I need to sign up?", a: "No. Everything is free and needs no account. Your scores are saved only on your own device." },
    ],
  },
  {
    slug: "class-12-maths",
    subject: "maths",
    grade: 12,
    base: "/quiz/maths/12",
    title: "Class 12 Maths",
    metaTitle: "Class 12 Maths Board Exam Revision: Chapter-wise MCQs + 6-Week Plan",
    metaDescription:
      "Free CBSE Class 12 Maths revision: 1,300 MCQs with explanations for all 13 NCERT chapters, a printable 6-week plan and two mixed revision papers. No sign-up.",
    keywords: [
      "class 12 maths revision", "class 12 maths mcq", "cbse class 12 maths chapter wise mcq",
      "class 12 maths board exam preparation", "class 12 maths revision plan", "class 12 maths practice questions",
    ],
    intro:
      "All 13 chapters of the NCERT Class 12 Maths books, from relations and functions to probability, as short quizzes with a worked explanation for every answer. The last two weeks are mixed revision papers.",
    chapters: [
      { name: "Relations and Functions", weeks: [1, 2, 3] },
      { name: "Inverse Trigonometric Functions", weeks: [4, 5, 6] },
      { name: "Matrices", weeks: [7, 8, 9, 10] },
      { name: "Determinants", weeks: [11, 12, 13, 14] },
      { name: "Continuity and Differentiability", weeks: [15, 16, 17, 18, 19] },
      { name: "Application of Derivatives", weeks: [20, 21, 22, 23, 24] },
      { name: "Integrals", weeks: [25, 26, 27, 28, 29, 30, 31] },
      { name: "Application of Integrals", weeks: [32, 33] },
      { name: "Differential Equations", weeks: [34, 35, 36, 37] },
      { name: "Vector Algebra", weeks: [38, 39, 40, 41] },
      { name: "Three Dimensional Geometry", weeks: [42, 43, 44] },
      { name: "Linear Programming", weeks: [45, 46] },
      { name: "Probability", weeks: [47, 48, 49, 50] },
    ],
    plan: [
      { chapters: ["Relations and Functions", "Inverse Trigonometric Functions", "Matrices", "Determinants"] },
      { chapters: ["Continuity and Differentiability", "Application of Derivatives"] },
      { chapters: ["Integrals", "Application of Integrals"] },
      { chapters: ["Differential Equations", "Vector Algebra", "Three Dimensional Geometry"] },
      { chapters: ["Linear Programming", "Probability"] },
    ],
    finalWeeks: [51, 52],
    tips: [
      "Write every step. Board marking gives method marks, so a clear method can earn most of the marks even if the final answer slips.",
      "Keep a one-page sheet of standard derivatives and integrals, and of the principal value ranges of the inverse trigonometric functions.",
      "In definite integrals, check whether a property such as f(a + b − x) can make the working shorter before you start.",
      "For linear programming, shade the feasible region carefully and check every corner point in the objective function.",
      "In conditional probability and Bayes' theorem questions, name the events first and write down what is given before using a formula.",
    ],
    faqs: [
      { q: "Are these questions based on the current CBSE Class 12 Maths syllabus?", a: "Yes. They follow the rationalised NCERT Class 12 Maths books (Parts 1 and 2) used by CBSE, all 13 chapters." },
      { q: "How many questions are there?", a: "There are 52 quizzes of 25 questions each: 50 chapter quizzes and two mixed revision papers. That is 1,300 questions, each with an explanation." },
      { q: "When should I start the 6-week plan?", a: "Start about six weeks before your Maths paper. If you have about a month or less, use the 30-day plan on this page instead." },
      { q: "Do I need to sign up?", a: "No. Everything is free and needs no account. Your scores are saved only on your own device." },
    ],
  },
  {
    slug: "class-12-physics",
    subject: "physics",
    grade: 12,
    base: "/quiz/physics/12",
    title: "Class 12 Physics",
    metaTitle: "Class 12 Physics Board Exam Revision: Chapter-wise MCQs + 6-Week Plan",
    metaDescription:
      "Free CBSE Class 12 Physics revision: chapter-wise MCQs for all 14 NCERT chapters, chapter revision tests, a printable 6-week plan and a final mixed paper.",
    keywords: [
      "class 12 physics revision", "class 12 physics mcq", "cbse class 12 physics chapter wise mcq",
      "class 12 physics board exam preparation", "class 12 physics revision plan",
    ],
    intro:
      "Every chapter of the NCERT Class 12 Physics books, from electric charges to semiconductor electronics, as short quizzes with explanations. Each group of chapters ends with a revision test, and the final week is a mixed paper.",
    chapters: [
      { name: "Electric Charges and Fields", weeks: [1, 2, 3], revisions: [40] },
      { name: "Electrostatic Potential and Capacitance", weeks: [4, 5, 6], revisions: [41] },
      { name: "Current Electricity", weeks: [7, 8, 9], revisions: [42] },
      { name: "Moving Charges and Magnetism", weeks: [10, 11, 12], revisions: [43] },
      { name: "Magnetism and Matter", weeks: [13, 14], revisions: [43] },
      { name: "Electromagnetic Induction", weeks: [15, 16], revisions: [44] },
      { name: "Alternating Current", weeks: [17, 18, 19, 20], revisions: [45] },
      { name: "Electromagnetic Waves", weeks: [21, 22], revisions: [46] },
      { name: "Ray Optics and Optical Instruments", weeks: [23, 24, 25, 26, 27], revisions: [46, 47] },
      { name: "Wave Optics", weeks: [28, 29, 30], revisions: [48] },
      { name: "Dual Nature of Radiation and Matter", weeks: [31, 32], revisions: [49] },
      { name: "Atoms", weeks: [33, 34], revisions: [49] },
      { name: "Nuclei", weeks: [35, 36], revisions: [50] },
      { name: "Semiconductor Electronics", weeks: [37, 38, 39], revisions: [50] },
    ],
    plan: [
      { chapters: ["Electric Charges and Fields", "Electrostatic Potential and Capacitance"] },
      { chapters: ["Current Electricity", "Moving Charges and Magnetism", "Magnetism and Matter"] },
      { chapters: ["Electromagnetic Induction", "Alternating Current", "Electromagnetic Waves"] },
      { chapters: ["Ray Optics and Optical Instruments", "Wave Optics"] },
      { chapters: ["Dual Nature of Radiation and Matter", "Atoms", "Nuclei", "Semiconductor Electronics"] },
    ],
    finalWeeks: [51, 52],
    tips: [
      "Write the formula, substitute with units, then give the answer with its unit. Each step can earn marks.",
      "Practise the derivations named in the NCERT book, such as the field of a dipole, the capacitance of a parallel-plate capacitor and the lens maker's formula.",
      "Use the Cartesian sign convention consistently in mirror and lens problems.",
      "Draw ray diagrams and circuit diagrams neatly with a pencil and label them.",
      "Learn the values and units of the main constants: e, mₑ, h, c, ε₀ and μ₀.",
    ],
    faqs: [
      { q: "Do these quizzes follow the current CBSE Class 12 Physics syllabus?", a: "Yes. They follow the rationalised NCERT Class 12 Physics books (Parts 1 and 2) used by CBSE, all 14 chapters." },
      { q: "What are the revision weeks?", a: "Weeks 40 to 50 are revision tests that mix questions across one or two chapters. Take them after the chapter quizzes to check what you remember." },
      { q: "When should I start the 6-week plan?", a: "Start about six weeks before your Physics paper. If you have about a month or less, use the 30-day plan on this page instead." },
      { q: "Do I need to sign up?", a: "No. Everything is free and needs no account. Your scores are saved only on your own device." },
    ],
  },
  {
    slug: "class-12-chemistry",
    subject: "chemistry",
    grade: 12,
    base: "/quiz/chemistry/12",
    title: "Class 12 Chemistry",
    metaTitle: "Class 12 Chemistry Board Exam Revision: Chapter-wise MCQs + 6-Week Plan",
    metaDescription:
      "Free CBSE Class 12 Chemistry revision: chapter-wise MCQs for all 10 NCERT chapters, revision tests on named reactions, a printable 6-week plan and a final paper.",
    keywords: [
      "class 12 chemistry revision", "class 12 chemistry mcq", "cbse class 12 chemistry chapter wise mcq",
      "class 12 chemistry board exam preparation", "class 12 chemistry named reactions",
    ],
    intro:
      "All 10 chapters of the NCERT Class 12 Chemistry book, from Solutions to Biomolecules, as short quizzes with explanations. Revision tests group the chapters, and a dedicated quiz covers named reactions and chemical tests.",
    chapters: [
      { name: "Solutions", weeks: [1, 2, 3, 4], revisions: [44] },
      { name: "Electrochemistry", weeks: [5, 6, 7, 8], revisions: [45] },
      { name: "Chemical Kinetics", weeks: [9, 10, 11, 12], revisions: [46] },
      { name: "The d- and f-Block Elements", weeks: [13, 14, 15, 16, 17], revisions: [47] },
      { name: "Coordination Compounds", weeks: [18, 19, 20, 21, 22], revisions: [47] },
      { name: "Haloalkanes and Haloarenes", weeks: [23, 24, 25, 26, 27], revisions: [48] },
      { name: "Alcohols, Phenols and Ethers", weeks: [28, 29, 30, 31, 32], revisions: [48] },
      { name: "Aldehydes, Ketones and Carboxylic Acids", weeks: [33, 34, 35, 36, 37], revisions: [49] },
      { name: "Amines", weeks: [38, 39, 40], revisions: [50] },
      { name: "Biomolecules", weeks: [41, 42, 43], revisions: [50] },
    ],
    plan: [
      { chapters: ["Solutions", "Electrochemistry"] },
      { chapters: ["Chemical Kinetics", "The d- and f-Block Elements"] },
      { chapters: ["Coordination Compounds", "Haloalkanes and Haloarenes"] },
      { chapters: ["Alcohols, Phenols and Ethers", "Aldehydes, Ketones and Carboxylic Acids"] },
      { chapters: ["Amines", "Biomolecules"] },
    ],
    finalWeeks: [51, 52],
    tips: [
      "Make a one-page list of named reactions (such as Reimer–Tiemann, Cannizzaro and Hoffmann bromamide) with the reagent and product for each.",
      "In numericals on solutions, electrochemistry and kinetics, write the formula and keep track of units such as mol L⁻¹, S cm² mol⁻¹ and s⁻¹.",
      "Practise IUPAC names of coordination compounds and organic compounds until you can write them without checking.",
      "Learn the chemical tests that tell compounds apart, for example the iodoform test and Tollens' test.",
      "Write balanced equations with the conditions (temperature, catalyst, solvent) above the arrow.",
    ],
    faqs: [
      { q: "Do these quizzes follow the current CBSE Class 12 Chemistry syllabus?", a: "Yes. They follow the rationalised NCERT Class 12 Chemistry book used by CBSE, all 10 chapters." },
      { q: "Is there a quiz just on named reactions?", a: "Yes. Week 51 is a revision quiz on named reactions and chemical tests from the organic chapters." },
      { q: "When should I start the 6-week plan?", a: "Start about six weeks before your Chemistry paper. If you have about a month or less, use the 30-day plan on this page instead." },
      { q: "Do I need to sign up?", a: "No. Everything is free and needs no account. Your scores are saved only on your own device." },
    ],
  },
  {
    slug: "class-12-biology",
    subject: "biology",
    grade: 12,
    base: "/quiz/biology/12",
    title: "Class 12 Biology",
    metaTitle: "Class 12 Biology Board Exam Revision: Chapter-wise MCQs + 6-Week Plan",
    metaDescription:
      "Free CBSE Class 12 Biology revision: chapter-wise MCQs for all 13 NCERT chapters, unit revision tests, a printable 6-week plan and a final mixed paper.",
    keywords: [
      "class 12 biology revision", "class 12 biology mcq", "cbse class 12 biology chapter wise mcq",
      "class 12 biology board exam preparation", "class 12 biology revision plan",
    ],
    intro:
      "All 13 chapters of the NCERT Class 12 Biology book, from reproduction in flowering plants to biodiversity and conservation, as short quizzes with explanations. Revision tests cover each unit, and the last week is a mixed paper.",
    chapters: [
      { name: "Sexual Reproduction in Flowering Plants", weeks: [1, 2, 3, 4], revisions: [46] },
      { name: "Human Reproduction", weeks: [5, 6, 7, 8], revisions: [46] },
      { name: "Reproductive Health", weeks: [9, 10], revisions: [46] },
      { name: "Principles of Inheritance and Variation", weeks: [11, 12, 13, 14, 15, 16], revisions: [47] },
      { name: "Molecular Basis of Inheritance", weeks: [17, 18, 19, 20, 21, 22, 23, 24], revisions: [48] },
      { name: "Evolution", weeks: [25, 26, 27, 28], revisions: [49] },
      { name: "Human Health and Disease", weeks: [29, 30, 31, 32], revisions: [49] },
      { name: "Microbes in Human Welfare", weeks: [33, 34], revisions: [49] },
      { name: "Biotechnology: Principles and Processes", weeks: [35, 36, 37], revisions: [50] },
      { name: "Biotechnology and its Applications", weeks: [38, 39], revisions: [50] },
      { name: "Organisms and Populations", weeks: [40, 41], revisions: [51] },
      { name: "Ecosystem", weeks: [42, 43], revisions: [51] },
      { name: "Biodiversity and Conservation", weeks: [44, 45], revisions: [51] },
    ],
    plan: [
      { chapters: ["Sexual Reproduction in Flowering Plants", "Human Reproduction", "Reproductive Health"] },
      { chapters: ["Principles of Inheritance and Variation"] },
      { chapters: ["Molecular Basis of Inheritance"] },
      { chapters: ["Evolution", "Human Health and Disease", "Microbes in Human Welfare", "Biotechnology: Principles and Processes"] },
      { chapters: ["Biotechnology and its Applications", "Organisms and Populations", "Ecosystem", "Biodiversity and Conservation"] },
    ],
    finalWeeks: [52],
    tips: [
      "Practise labelled diagrams from the NCERT book, such as the embryo sac, the human reproductive systems, the lac operon and a cloning vector.",
      "Solve monohybrid and dihybrid crosses with a Punnett square and state the phenotypic and genotypic ratios.",
      "Learn the steps of processes in order: gametogenesis, DNA replication, transcription, translation and PCR.",
      "Read the NCERT text closely. Many questions use its exact examples and terms.",
      "Make short comparison tables, such as spermatogenesis vs oogenesis or innate vs acquired immunity.",
    ],
    faqs: [
      { q: "Do these quizzes follow the current CBSE Class 12 Biology syllabus?", a: "Yes. They follow the rationalised NCERT Class 12 Biology book used by CBSE, all 13 chapters." },
      { q: "What are the revision weeks?", a: "Weeks 46 to 51 are unit revision tests, and week 52 is a final mixed paper across the whole book." },
      { q: "When should I start the 6-week plan?", a: "Start about six weeks before your Biology paper. If you have about a month or less, use the 30-day plan on this page instead." },
      { q: "Do I need to sign up?", a: "No. Everything is free and needs no account. Your scores are saved only on your own device." },
    ],
  },
];

export function getBundle(slug: string): RevisionBundle | undefined {
  return BUNDLES.find((b) => b.slug === slug);
}

/**
 * Topic of one quiz week. When the topic starts with the chapter's own name it is dropped
 * ("Polynomials - Degree…" under Polynomials → "Degree…"); otherwise the full topic is kept.
 */
export function weekLabel(bundle: RevisionBundle, week: number, chapter?: string): string {
  const w = WEEKS[bundle.subject](bundle.grade).find((x) => x.week === week);
  if (!w) return `Week ${week}`;
  const parts = w.topic.split(/ [–-] /);
  const p = parts[0].trim();
  // "Pair of Linear Equations" is the short form of "Pair of Linear Equations in Two Variables".
  if (chapter && parts.length > 1 && (p === chapter || chapter.startsWith(`${p} in `))) return parts.slice(1).join(" – ");
  return w.topic.replace(/ - /g, " – ");
}

export function weekExists(bundle: RevisionBundle, week: number): boolean {
  return WEEKS[bundle.subject](bundle.grade).some((x) => x.week === week && x.questions.length > 0);
}

export function totalQuestions(bundle: RevisionBundle): number {
  return WEEKS[bundle.subject](bundle.grade).reduce((s, w) => s + w.questions.length, 0);
}

/** One day of the 30-day plan. `quizzes` are week numbers; `revision` marks unit revision tests. */
export interface PlanDay {
  day: number;
  items: { chapter?: string; weeks: number[]; revision?: boolean }[];
  note?: string;
}

/** Days 1–25 cover every chapter quiz once; days 26–30 are papers, retakes and a light last day. */
export const CRASH_STUDY_DAYS = 25;

/**
 * 30-day plan for students who start late. Every chapter quiz is done once, in the order of the
 * 6-week plan, about two a day. A revision test follows the last of its chapters, as in the 6-week plan.
 */
export function thirtyDayPlan(bundle: RevisionBundle): PlanDay[] {
  const byName = Object.fromEntries(bundle.chapters.map((c) => [c.name, c]));
  const order = bundle.plan.flatMap((p) => p.chapters).map((n) => byName[n]).filter(Boolean);
  const lastChapterOf = new Map<number, number>();
  order.forEach((c, i) => (c.revisions ?? []).forEach((r) => lastChapterOf.set(r, i)));

  type Item = { chapter?: string; week: number; revision?: boolean };
  const items: Item[] = [];
  order.forEach((c, i) => {
    c.weeks.forEach((w) => items.push({ chapter: c.name, week: w }));
    [...lastChapterOf].filter(([, j]) => j === i).map(([r]) => r).sort((a, b) => a - b)
      .forEach((r) => items.push({ week: r, revision: true }));
  });

  const days: PlanDay[] = [];
  for (let d = 0; d < CRASH_STUDY_DAYS; d++) {
    const slice = items.slice(Math.floor((d * items.length) / CRASH_STUDY_DAYS), Math.floor(((d + 1) * items.length) / CRASH_STUDY_DAYS));
    const groups: PlanDay["items"] = [];
    for (const it of slice) {
      const last = groups[groups.length - 1];
      if (last && last.chapter === it.chapter && !!last.revision === !!it.revision) last.weeks.push(it.week);
      else groups.push({ chapter: it.chapter, weeks: [it.week], revision: it.revision });
    }
    days.push({ day: d + 1, items: groups });
  }

  const [p1, p2] = bundle.finalWeeks;
  const hasRevisions = lastChapterOf.size > 0;
  days.push({ day: 26, items: [{ weeks: [p1] }], note: "Do it in one sitting, without looking anything up." });
  days.push({ day: 27, items: [], note: "Go back to the chapter behind each question you got wrong in the paper, and redo one quiz from each." });
  days.push(
    p2
      ? { day: 28, items: [{ weeks: [p2] }], note: "Compare your score with day 26." }
      : { day: 28, items: [], note: hasRevisions ? "Retake the two revision tests where you scored lowest." : "Retake the three chapter quizzes where you scored lowest." },
  );
  days.push({ day: 29, items: [], note: "Retake every quiz where you scored under 70%." });
  days.push({ day: 30, items: [], note: "No new quizzes. Read through your notes and formulas, and sleep early." });
  return days;
}
