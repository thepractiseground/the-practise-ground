/**
 * CBSE board units, their theory marks, and the TPG quiz weeks that cover them.
 * Marks: CBSE curriculum (Class X, theory paper of 80; unchanged 2025-26 and 2026-27).
 * Revision weeks are left out so readiness reflects chapter practice.
 */
export interface BoardUnit {
  name: string;
  marks: number;
  chapters: string;
  weeks: number[];
}

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const BOARD_UNITS: Record<string, BoardUnit[]> = {
  "maths-10": [
    { name: "Number Systems", marks: 6, chapters: "Real Numbers", weeks: range(1, 3) },
    { name: "Algebra", marks: 20, chapters: "Polynomials, Linear Equations, Quadratic Equations, Arithmetic Progressions", weeks: range(4, 21) },
    { name: "Coordinate Geometry", marks: 6, chapters: "Coordinate Geometry", weeks: range(26, 29) },
    { name: "Geometry", marks: 15, chapters: "Triangles, Circles", weeks: [...range(22, 25), ...range(39, 41)] },
    { name: "Trigonometry", marks: 12, chapters: "Introduction to Trigonometry, Some Applications of Trigonometry", weeks: range(30, 38) },
    { name: "Mensuration", marks: 10, chapters: "Areas Related to Circles, Surface Areas and Volumes", weeks: range(42, 45) },
    { name: "Statistics & Probability", marks: 11, chapters: "Statistics, Probability", weeks: range(46, 50) },
  ],
  "science-10": [
    { name: "Chemical Substances", marks: 25, chapters: "Chemical Reactions, Acids Bases and Salts, Metals and Non-metals, Carbon and its Compounds", weeks: range(1, 15) },
    { name: "World of Living", marks: 25, chapters: "Life Processes, Control and Coordination, How do Organisms Reproduce, Heredity", weeks: range(16, 29) },
    { name: "Natural Phenomena", marks: 12, chapters: "Light, The Human Eye and the Colourful World", weeks: range(30, 35) },
    { name: "Effects of Current", marks: 13, chapters: "Electricity, Magnetic Effects of Electric Current", weeks: range(36, 42) },
    { name: "Natural Resources", marks: 5, chapters: "Our Environment", weeks: range(43, 44) },
  ],
};
