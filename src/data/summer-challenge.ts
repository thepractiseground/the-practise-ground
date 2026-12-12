// Summer Challenge: 8-week curated curriculum per grade
// Each week maps to specific quiz weeks from existing data files

export interface ChallengeSubject {
  subject: "English" | "Maths" | "Science" | "Physics" | "Chemistry" | "Biology";
  quizWeek: number;
  topic: string;
  quizPath: string;
}

export interface ChallengeWeek {
  week: number;
  theme: string;
  subjects: ChallengeSubject[];
}

export interface GradeChallenge {
  grade: number;
  weeks: ChallengeWeek[];
}

export const SUMMER_CHALLENGE: Record<number, GradeChallenge> = {
  5: {
    grade: 5,
    weeks: [
      {
        week: 1,
        theme: "Building Blocks",
        subjects: [
          { subject: "English", quizWeek: 1, topic: "Sentences – Structure & Types", quizPath: "/quiz/5/1" },
          { subject: "Maths", quizWeek: 1, topic: "Numbers: Place Value up to 99,999", quizPath: "/quiz/maths/5/1" },
          { subject: "Science", quizWeek: 1, topic: "Living and Non-Living Things", quizPath: "/quiz/science/5/1" },
        ],
      },
      {
        week: 2,
        theme: "Words & Numbers",
        subjects: [
          { subject: "English", quizWeek: 2, topic: "Nouns – Types & Number", quizPath: "/quiz/5/2" },
          { subject: "Maths", quizWeek: 12, topic: "Adding 5-Digit Numbers", quizPath: "/quiz/maths/5/12" },
          { subject: "Science", quizWeek: 6, topic: "Food and Nutrition", quizPath: "/quiz/science/5/6" },
        ],
      },
      {
        week: 3,
        theme: "Action & Operations",
        subjects: [
          { subject: "English", quizWeek: 5, topic: "Verbs – Action, Linking, Tense", quizPath: "/quiz/5/5" },
          { subject: "Maths", quizWeek: 21, topic: "Multiplication: Grid & Partial Products", quizPath: "/quiz/maths/5/21" },
          { subject: "Science", quizWeek: 7, topic: "States of Matter", quizPath: "/quiz/science/5/7" },
        ],
      },
      {
        week: 4,
        theme: "Descriptions & Fractions",
        subjects: [
          { subject: "English", quizWeek: 7, topic: "Adjectives – Types & Degrees", quizPath: "/quiz/5/7" },
          { subject: "Maths", quizWeek: 6, topic: "Fractions: Equivalent Fractions", quizPath: "/quiz/maths/5/6" },
          { subject: "Science", quizWeek: 11, topic: "Force, Work, and Energy", quizPath: "/quiz/science/5/11" },
        ],
      },
      {
        week: 5,
        theme: "Tenses & Decimals",
        subjects: [
          { subject: "English", quizWeek: 6, topic: "Verb Tenses – Present, Past, Future", quizPath: "/quiz/5/6" },
          { subject: "Maths", quizWeek: 16, topic: "Length: Units & Conversions", quizPath: "/quiz/maths/5/16" },
          { subject: "Science", quizWeek: 13, topic: "Light – Sources, Shadows, Reflection", quizPath: "/quiz/science/5/13" },
        ],
      },
      {
        week: 6,
        theme: "Connections & Geometry",
        subjects: [
          { subject: "English", quizWeek: 14, topic: "Conjunctions", quizPath: "/quiz/5/14" },
          { subject: "Maths", quizWeek: 10, topic: "Angles as Turns: Types of Angles", quizPath: "/quiz/maths/5/10" },
          { subject: "Science", quizWeek: 17, topic: "The Solar System", quizPath: "/quiz/science/5/17" },
        ],
      },
      {
        week: 7,
        theme: "Vocabulary & Measurement",
        subjects: [
          { subject: "English", quizWeek: 23, topic: "Synonyms & Antonyms", quizPath: "/quiz/5/23" },
          { subject: "Maths", quizWeek: 37, topic: "Perimeter of Rectangles & Squares", quizPath: "/quiz/maths/5/37" },
          { subject: "Science", quizWeek: 21, topic: "Habitats and Ecosystems", quizPath: "/quiz/science/5/21" },
        ],
      },
      {
        week: 8,
        theme: "Comprehension & Review",
        subjects: [
          { subject: "English", quizWeek: 37, topic: "Reading Comprehension", quizPath: "/quiz/5/37" },
          { subject: "Maths", quizWeek: 38, topic: "Area of Rectangles", quizPath: "/quiz/maths/5/38" },
          { subject: "Science", quizWeek: 25, topic: "Circulatory System", quizPath: "/quiz/science/5/25" },
        ],
      },
    ],
  },
  6: {
    grade: 6,
    weeks: [
      {
        week: 1,
        theme: "Building Blocks",
        subjects: [
          { subject: "English", quizWeek: 1, topic: "Sentences & Sentence Structure", quizPath: "/quiz/6/1" },
          { subject: "Maths", quizWeek: 41, topic: "Integers: Negative Numbers & Number Line", quizPath: "/quiz/maths/6/41" },
          { subject: "Science", quizWeek: 20, topic: "Mindful Eating — Food and Its Components", quizPath: "/quiz/science/6/20" },
        ],
      },
      {
        week: 2,
        theme: "Parts of Speech & Operations",
        subjects: [
          { subject: "English", quizWeek: 3, topic: "Nouns", quizPath: "/quiz/6/3" },
          { subject: "Maths", quizWeek: 1, topic: "Patterns: Number Sequences", quizPath: "/quiz/maths/6/1" },
          { subject: "Science", quizWeek: 18, topic: "Diversity in the Living World — Grouping Plants", quizPath: "/quiz/science/6/18" },
        ],
      },
      {
        week: 3,
        theme: "Action & Fractions",
        subjects: [
          { subject: "English", quizWeek: 5, topic: "Verbs – Action, Linking, Helping", quizPath: "/quiz/6/5" },
          { subject: "Maths", quizWeek: 33, topic: "Fractions: Add & Subtract", quizPath: "/quiz/maths/6/33" },
          { subject: "Science", quizWeek: 10, topic: "Motion and Measurement", quizPath: "/quiz/science/6/10" },
        ],
      },
      {
        week: 4,
        theme: "Tenses & Decimals",
        subjects: [
          { subject: "English", quizWeek: 6, topic: "Verb Tenses – Present, Past, Future", quizPath: "/quiz/6/6" },
          { subject: "Maths", quizWeek: 11, topic: "Number Play: Place Value & Large Numbers", quizPath: "/quiz/maths/6/11" },
          { subject: "Science", quizWeek: 37, topic: "Methods of Separation — Handpicking, Threshing, Winnowing and Sieving", quizPath: "/quiz/science/6/37" },
        ],
      },
      {
        week: 5,
        theme: "Agreement & Ratios",
        subjects: [
          { subject: "English", quizWeek: 7, topic: "Subject-Verb Agreement", quizPath: "/quiz/6/7" },
          { subject: "Maths", quizWeek: 19, topic: "Prime Time: Factors & Multiples", quizPath: "/quiz/maths/6/19" },
          { subject: "Science", quizWeek: 24, topic: "Exploring Magnets — Magnetic Materials and Poles", quizPath: "/quiz/science/6/24" },
        ],
      },
      {
        week: 6,
        theme: "Voice & Algebra",
        subjects: [
          { subject: "English", quizWeek: 19, topic: "Active & Passive Voice", quizPath: "/quiz/6/19" },
          { subject: "Maths", quizWeek: 27, topic: "Area: Rectangles & Squares", quizPath: "/quiz/maths/6/27" },
          { subject: "Science", quizWeek: 40, topic: "Living Creatures — Characteristics of Living Beings", quizPath: "/quiz/science/6/40" },
        ],
      },
      {
        week: 7,
        theme: "Vocabulary & Shapes",
        subjects: [
          { subject: "English", quizWeek: 14, topic: "Synonyms & Antonyms", quizPath: "/quiz/6/14" },
          { subject: "Maths", quizWeek: 8, topic: "Angles: Types of Angles", quizPath: "/quiz/maths/6/8" },
          { subject: "Science", quizWeek: 31, topic: "Temperature — Hot, Cold and Temperature Scales", quizPath: "/quiz/science/6/31" },
        ],
      },
      {
        week: 8,
        theme: "Comprehension & Data",
        subjects: [
          { subject: "English", quizWeek: 29, topic: "Reading Comprehension", quizPath: "/quiz/6/29" },
          { subject: "Maths", quizWeek: 17, topic: "Data: Reading Bar Graphs", quizPath: "/quiz/maths/6/17" },
          { subject: "Science", quizWeek: 34, topic: "States of Water — Evaporation and Condensation", quizPath: "/quiz/science/6/34" },
        ],
      },
    ],
  },
  7: {
    grade: 7,
    weeks: [
      {
        week: 1,
        theme: "Foundations",
        subjects: [
          { subject: "English", quizWeek: 1, topic: "Types of Sentences", quizPath: "/quiz/7/1" },
          { subject: "Maths", quizWeek: 31, topic: "Integers - Adding and Subtracting Integers", quizPath: "/quiz/maths/7/31" },
          { subject: "Science", quizWeek: 3, topic: "Acidic, Basic and Neutral Substances", quizPath: "/quiz/science/7/3" },
        ],
      },
      {
        week: 2,
        theme: "Grammar & Fractions",
        subjects: [
          { subject: "English", quizWeek: 5, topic: "Pronouns – Types & Usage", quizPath: "/quiz/7/5" },
          { subject: "Maths", quizWeek: 24, topic: "Fractions - Multiplying Fractions", quizPath: "/quiz/maths/7/24" },
          { subject: "Science", quizWeek: 7, topic: "Electricity – Cells and Circuits", quizPath: "/quiz/science/7/7" },
        ],
      },
      {
        week: 3,
        theme: "Tenses & Rationals",
        subjects: [
          { subject: "English", quizWeek: 9, topic: "Verb Tenses – Present, Past, Future", quizPath: "/quiz/7/9" },
          { subject: "Maths", quizWeek: 7, topic: "Decimals - Tenths, Hundredths and Place Value", quizPath: "/quiz/maths/7/7" },
          { subject: "Science", quizWeek: 11, topic: "Properties of Metals", quizPath: "/quiz/science/7/11" },
        ],
      },
      {
        week: 4,
        theme: "Voice & Algebra",
        subjects: [
          { subject: "English", quizWeek: 17, topic: "Active & Passive Voice", quizPath: "/quiz/7/17" },
          { subject: "Maths", quizWeek: 11, topic: "Letter-Numbers - Writing Algebraic Expressions", quizPath: "/quiz/maths/7/11" },
          { subject: "Science", quizWeek: 16, topic: "Chemical Changes", quizPath: "/quiz/science/7/16" },
        ],
      },
      {
        week: 5,
        theme: "Speech & Equations",
        subjects: [
          { subject: "English", quizWeek: 18, topic: "Direct & Indirect Speech", quizPath: "/quiz/7/18" },
          { subject: "Maths", quizWeek: 45, topic: "Finding the Unknown - Simple Equations", quizPath: "/quiz/maths/7/45" },
          { subject: "Science", quizWeek: 21, topic: "Heat Transfer – Conduction", quizPath: "/quiz/science/7/21" },
        ],
      },
      {
        week: 6,
        theme: "Clauses & Geometry",
        subjects: [
          { subject: "English", quizWeek: 15, topic: "Phrases & Clauses", quizPath: "/quiz/7/15" },
          { subject: "Maths", quizWeek: 22, topic: "Triangles - The Angle Sum Property", quizPath: "/quiz/maths/7/22" },
          { subject: "Science", quizWeek: 27, topic: "Speed", quizPath: "/quiz/science/7/27" },
        ],
      },
      {
        week: 7,
        theme: "Vocabulary & Percent",
        subjects: [
          { subject: "English", quizWeek: 20, topic: "Vocabulary – Synonyms, Antonyms", quizPath: "/quiz/7/20" },
          { subject: "Maths", quizWeek: 34, topic: "Common Ground - Common Factors and HCF", quizPath: "/quiz/maths/7/34" },
          { subject: "Science", quizWeek: 33, topic: "Photosynthesis", quizPath: "/quiz/science/7/33" },
        ],
      },
      {
        week: 8,
        theme: "Comprehension & Data",
        subjects: [
          { subject: "English", quizWeek: 26, topic: "Reading Comprehension", quizPath: "/quiz/7/26" },
          { subject: "Maths", quizWeek: 40, topic: "Data - Mean (Average)", quizPath: "/quiz/maths/7/40" },
          { subject: "Science", quizWeek: 38, topic: "Reflection and Plane Mirrors", quizPath: "/quiz/science/7/38" },
        ],
      },
    ],
  },
  8: {
    grade: 8,
    weeks: [
      {
        week: 1,
        theme: "Foundations",
        subjects: [
          { subject: "English", quizWeek: 1, topic: "Types of Sentences & Functions", quizPath: "/quiz/8/1" },
          { subject: "Maths", quizWeek: 1, topic: "Squares - Perfect Squares and Their Patterns", quizPath: "/quiz/maths/8/1" },
          { subject: "Science", quizWeek: 3, topic: "Microorganisms — The Invisible Living World", quizPath: "/quiz/science/8/3" },
        ],
      },
      {
        week: 2,
        theme: "Grammar & Equations",
        subjects: [
          { subject: "English", quizWeek: 7, topic: "Verb Tenses – Simple, Continuous, Perfect", quizPath: "/quiz/8/7" },
          { subject: "Maths", quizWeek: 41, topic: "Algebra Play - Solving Linear Equations", quizPath: "/quiz/maths/8/41" },
          { subject: "Science", quizWeek: 8, topic: "Health — Hygiene, Immunity and Vaccination", quizPath: "/quiz/science/8/8" },
        ],
      },
      {
        week: 3,
        theme: "Voice & Exponents",
        subjects: [
          { subject: "English", quizWeek: 11, topic: "Active & Passive Voice", quizPath: "/quiz/8/11" },
          { subject: "Maths", quizWeek: 5, topic: "Powers - Exponents and the Laws of Exponents", quizPath: "/quiz/maths/8/5" },
          { subject: "Science", quizWeek: 11, topic: "Electricity — Magnetic Effect of Current", quizPath: "/quiz/science/8/11" },
        ],
      },
      {
        week: 4,
        theme: "Speech & Algebra",
        subjects: [
          { subject: "English", quizWeek: 12, topic: "Direct & Indirect Speech", quizPath: "/quiz/8/12" },
          { subject: "Maths", quizWeek: 18, topic: "Algebra - Multiplying Algebraic Expressions", quizPath: "/quiz/maths/8/18" },
          { subject: "Science", quizWeek: 15, topic: "Forces — Contact Forces", quizPath: "/quiz/science/8/15" },
        ],
      },
      {
        week: 5,
        theme: "Clauses & Percentage",
        subjects: [
          { subject: "English", quizWeek: 14, topic: "Clauses – Noun, Adjective, Adverb", quizPath: "/quiz/8/14" },
          { subject: "Maths", quizWeek: 25, topic: "Percentages - Fractions, Decimals and Percentages", quizPath: "/quiz/maths/8/25" },
          { subject: "Science", quizWeek: 22, topic: "Matter — Made of Particles", quizPath: "/quiz/science/8/22" },
        ],
      },
      {
        week: 6,
        theme: "Non-finites & Geometry",
        subjects: [
          { subject: "English", quizWeek: 10, topic: "Non-finite Verbs", quizPath: "/quiz/8/10" },
          { subject: "Maths", quizWeek: 11, topic: "Quadrilaterals - Types and the Angle Sum Property", quizPath: "/quiz/maths/8/11" },
          { subject: "Science", quizWeek: 27, topic: "Mixtures and Separating Them", quizPath: "/quiz/science/8/27" },
        ],
      },
      {
        week: 7,
        theme: "Vocabulary & Mensuration",
        subjects: [
          { subject: "English", quizWeek: 20, topic: "Synonyms & Antonyms", quizPath: "/quiz/8/20" },
          { subject: "Maths", quizWeek: 44, topic: "Area - Trapeziums and General Quadrilaterals", quizPath: "/quiz/maths/8/44" },
          { subject: "Science", quizWeek: 31, topic: "Light — Reflection", quizPath: "/quiz/science/8/31" },
        ],
      },
      {
        week: 8,
        theme: "Comprehension & Data",
        subjects: [
          { subject: "English", quizWeek: 31, topic: "Reading Comprehension", quizPath: "/quiz/8/31" },
          { subject: "Maths", quizWeek: 38, topic: "Data - Reading and Drawing Line Graphs", quizPath: "/quiz/maths/8/38" },
          { subject: "Science", quizWeek: 39, topic: "Ecosystems — Food Chains, Webs and Energy", quizPath: "/quiz/science/8/39" },
        ],
      },
    ],
  },
  9: {
    grade: 9,
    weeks: [
      {
        week: 1,
        theme: "Foundations",
        subjects: [
          { subject: "English", quizWeek: 3, topic: "Tenses and Sequence of Tenses", quizPath: "/quiz/9/3" },
          { subject: "Maths", quizWeek: 1, topic: "Coordinates - The Cartesian Plane, Axes and Quadrants", quizPath: "/quiz/maths/9/1" },
          { subject: "Science", quizWeek: 1, topic: "Exploration — Thinking Like a Scientist", quizPath: "/quiz/science/9/1" },
        ],
      },
      {
        week: 2,
        theme: "Grammar & Polynomials",
        subjects: [
          { subject: "English", quizWeek: 15, topic: "Reported Speech - Statements", quizPath: "/quiz/9/15" },
          { subject: "Maths", quizWeek: 6, topic: "The World of Numbers - Integers, Fractions and Rational Numbers", quizPath: "/quiz/maths/9/6" },
          { subject: "Science", quizWeek: 3, topic: "Cell — The Building Block of Life", quizPath: "/quiz/science/9/3" },
        ],
      },
      {
        week: 3,
        theme: "Voice & Coordinates",
        subjects: [
          { subject: "English", quizWeek: 10, topic: "Subject-Verb Concord", quizPath: "/quiz/9/10" },
          { subject: "Maths", quizWeek: 10, topic: "Algebraic Identities - Squares of Sums and Differences", quizPath: "/quiz/maths/9/10" },
          { subject: "Science", quizWeek: 7, topic: "Tissues in Action", quizPath: "/quiz/science/9/7" },
        ],
      },
      {
        week: 4,
        theme: "Clauses & Equations",
        subjects: [
          { subject: "English", quizWeek: 29, topic: "Clauses - Noun Clauses", quizPath: "/quiz/9/29" },
          { subject: "Maths", quizWeek: 14, topic: "Circles - Definitions, Symmetry and Chords", quizPath: "/quiz/maths/9/14" },
          { subject: "Science", quizWeek: 10, topic: "Describing Motion", quizPath: "/quiz/science/9/10" },
        ],
      },
      {
        week: 5,
        theme: "Connectors & Triangles",
        subjects: [
          { subject: "English", quizWeek: 9, topic: "Modals - Ability, Obligation, Permission, Possibility and Advice", quizPath: "/quiz/9/9" },
          { subject: "Maths", quizWeek: 22, topic: "Probability - Randomness and the Probability Scale", quizPath: "/quiz/maths/9/22" },
          { subject: "Science", quizWeek: 14, topic: "Exploring Mixtures", quizPath: "/quiz/science/9/14" },
        ],
      },
      {
        week: 6,
        theme: "Transformation & Circles",
        subjects: [
          { subject: "English", quizWeek: 36, topic: "Sentence Transformation", quizPath: "/quiz/9/36" },
          { subject: "Maths", quizWeek: 33, topic: "Data - Weighted Averages and Mixtures", quizPath: "/quiz/maths/9/33" },
          { subject: "Science", quizWeek: 18, topic: "How Forces Affect Motion", quizPath: "/quiz/science/9/18" },
        ],
      },
      {
        week: 7,
        theme: "Vocabulary & Statistics",
        subjects: [
          { subject: "English", quizWeek: 12, topic: "Vocabulary - Synonyms, Antonyms and Words in Context", quizPath: "/quiz/9/12" },
          { subject: "Maths", quizWeek: 41, topic: "Linear Equations - Standard Form and Solutions", quizPath: "/quiz/maths/9/41" },
          { subject: "Science", quizWeek: 22, topic: "Work, Energy and Simple Machines", quizPath: "/quiz/science/9/22" },
        ],
      },
      {
        week: 8,
        theme: "Comprehension & Probability",
        subjects: [
          { subject: "English", quizWeek: 6, topic: "Reading - Discursive Passages", quizPath: "/quiz/9/6" },
          { subject: "Maths", quizWeek: 20, topic: "Area - Heron's Formula", quizPath: "/quiz/maths/9/20" },
          { subject: "Science", quizWeek: 26, topic: "Journey Inside the Atom", quizPath: "/quiz/science/9/26" },
        ],
      },
    ],
  },
  10: {
    grade: 10,
    weeks: [
      {
        week: 1,
        theme: "Foundations",
        subjects: [
          { subject: "English", quizWeek: 4, topic: "Tenses and Tense Consistency", quizPath: "/quiz/10/4" },
          { subject: "Maths", quizWeek: 1, topic: "Real Numbers — Fundamental Theorem of Arithmetic", quizPath: "/quiz/maths/10/1" },
          { subject: "Science", quizWeek: 1, topic: "Chemical Reactions and Equations", quizPath: "/quiz/science/10/1" },
        ],
      },
      {
        week: 2,
        theme: "Grammar & Polynomials",
        subjects: [
          { subject: "English", quizWeek: 21, topic: "Reported Speech - Statements", quizPath: "/quiz/10/21" },
          { subject: "Maths", quizWeek: 5, topic: "Polynomials — Zeroes and Coefficients", quizPath: "/quiz/maths/10/5" },
          { subject: "Science", quizWeek: 4, topic: "Acids, Bases and Salts", quizPath: "/quiz/science/10/4" },
        ],
      },
      {
        week: 3,
        theme: "Editing & Equations",
        subjects: [
          { subject: "English", quizWeek: 10, topic: "Modals", quizPath: "/quiz/10/10" },
          { subject: "Maths", quizWeek: 7, topic: "Linear Equations — Graphical Method", quizPath: "/quiz/maths/10/7" },
          { subject: "Science", quizWeek: 16, topic: "Life Processes — Nutrition", quizPath: "/quiz/science/10/16" },
        ],
      },
      {
        week: 4,
        theme: "Cloze & Quadratics",
        subjects: [
          { subject: "English", quizWeek: 33, topic: "Grammar - Editing and Error Correction", quizPath: "/quiz/10/33" },
          { subject: "Maths", quizWeek: 13, topic: "Quadratic Equations — Factorisation", quizPath: "/quiz/maths/10/13" },
          { subject: "Science", quizWeek: 21, topic: "Control and Coordination — Nervous System", quizPath: "/quiz/science/10/21" },
        ],
      },
      {
        week: 5,
        theme: "Comprehension & Trigonometry",
        subjects: [
          { subject: "English", quizWeek: 17, topic: "Analytical Paragraph - Charts and Graphs", quizPath: "/quiz/10/17" },
          { subject: "Maths", quizWeek: 30, topic: "Trigonometry — Ratios", quizPath: "/quiz/maths/10/30" },
          { subject: "Science", quizWeek: 30, topic: "Light — Reflection", quizPath: "/quiz/science/10/30" },
        ],
      },
      {
        week: 6,
        theme: "Discourse & Geometry",
        subjects: [
          { subject: "English", quizWeek: 16, topic: "Subject-Verb Concord", quizPath: "/quiz/10/16" },
          { subject: "Maths", quizWeek: 24, topic: "Triangles — Similarity Criteria", quizPath: "/quiz/maths/10/24" },
          { subject: "Science", quizWeek: 36, topic: "Electricity — Current and Circuits", quizPath: "/quiz/science/10/36" },
        ],
      },
      {
        week: 7,
        theme: "Writing & Statistics",
        subjects: [
          { subject: "English", quizWeek: 5, topic: "Determiners", quizPath: "/quiz/10/5" },
          { subject: "Maths", quizWeek: 46, topic: "Statistics — Mean (Grouped Data)", quizPath: "/quiz/maths/10/46" },
          { subject: "Science", quizWeek: 27, topic: "Heredity", quizPath: "/quiz/science/10/27" },
        ],
      },
      {
        week: 8,
        theme: "Review & Probability",
        subjects: [
          { subject: "English", quizWeek: 25, topic: "Revision - Grammar and Writing (Term 1)", quizPath: "/quiz/10/25" },
          { subject: "Maths", quizWeek: 49, topic: "Probability — Theoretical", quizPath: "/quiz/maths/10/49" },
          { subject: "Science", quizWeek: 43, topic: "Our Environment", quizPath: "/quiz/science/10/43" },
        ],
      },
    ],
  },
  11: {
    grade: 11,
    weeks: [
      {
        week: 1,
        theme: "Foundations",
        subjects: [
          { subject: "English", quizWeek: 1, topic: "Advanced Tenses – Present Perfect & Present Perfect Continuous", quizPath: "/quiz/11/1" },
          { subject: "Maths", quizWeek: 1, topic: "Sets - Representation, Empty, Finite, Infinite and Equal Sets", quizPath: "/quiz/maths/11/1" },
          { subject: "Physics", quizWeek: 1, topic: "Units and Measurement – SI Units, Prefixes and Conversions", quizPath: "/quiz/physics/11/1" },
          { subject: "Chemistry", quizWeek: 1, topic: "Some Basic Concepts of Chemistry – Matter, Its Classification and SI Units", quizPath: "/quiz/chemistry/11/1" },
          { subject: "Biology", quizWeek: 1, topic: "The Living World – What Is Living? Biodiversity and Nomenclature", quizPath: "/quiz/biology/11/1" },
        ],
      },
      {
        week: 2,
        theme: "Language & Logic",
        subjects: [
          { subject: "English", quizWeek: 3, topic: "Modals – Obligation, Permission, Ability & Possibility", quizPath: "/quiz/11/3" },
          { subject: "Maths", quizWeek: 9, topic: "Trigonometric Functions - Angles, Degree and Radian Measure", quizPath: "/quiz/maths/11/9" },
          { subject: "Physics", quizWeek: 4, topic: "Motion in a Straight Line – Position, Displacement and Velocity", quizPath: "/quiz/physics/11/4" },
          { subject: "Chemistry", quizWeek: 6, topic: "Structure of Atom – Subatomic Particles and Early Atomic Models", quizPath: "/quiz/chemistry/11/6" },
          { subject: "Biology", quizWeek: 3, topic: "Biological Classification – Five Kingdoms and Kingdom Monera", quizPath: "/quiz/biology/11/3" },
        ],
      },
      {
        week: 3,
        theme: "Numbers & Patterns",
        subjects: [
          { subject: "English", quizWeek: 5, topic: "Clauses – Noun, Adjective & Adverb Clauses", quizPath: "/quiz/11/5" },
          { subject: "Maths", quizWeek: 17, topic: "Complex Numbers - The Argand Plane and Geometric Meaning", quizPath: "/quiz/maths/11/17" },
          { subject: "Physics", quizWeek: 7, topic: "Motion in a Plane – Scalars, Vectors and Vector Addition", quizPath: "/quiz/physics/11/7" },
          { subject: "Chemistry", quizWeek: 11, topic: "Classification of Elements and Periodicity – Development and Structure of the Periodic Table", quizPath: "/quiz/chemistry/11/11" },
          { subject: "Biology", quizWeek: 10, topic: "Animal Kingdom – Basis of Classification", quizPath: "/quiz/biology/11/10" },
        ],
      },
      {
        week: 4,
        theme: "Forces & Structures",
        subjects: [
          { subject: "English", quizWeek: 10, topic: "Sentence Re-ordering", quizPath: "/quiz/11/10" },
          { subject: "Maths", quizWeek: 23, topic: "Combinations - ⁿCᵣ, Its Properties and Selection Problems", quizPath: "/quiz/maths/11/23" },
          { subject: "Physics", quizWeek: 10, topic: "Laws of Motion – Inertia, Newton's First and Second Laws, Momentum and Impulse", quizPath: "/quiz/physics/11/10" },
          { subject: "Chemistry", quizWeek: 14, topic: "Chemical Bonding – Lewis Structures, the Octet Rule and Ionic Bonding", quizPath: "/quiz/chemistry/11/14" },
          { subject: "Biology", quizWeek: 14, topic: "Morphology of Flowering Plants – Root, Stem and Leaf", quizPath: "/quiz/biology/11/14" },
        ],
      },
      {
        week: 5,
        theme: "Energy & Reactions",
        subjects: [
          { subject: "English", quizWeek: 18, topic: "Reading Comprehension – Factual Passages", quizPath: "/quiz/11/18" },
          { subject: "Maths", quizWeek: 25, topic: "Binomial Theorem - Simple Applications", quizPath: "/quiz/maths/11/25" },
          { subject: "Physics", quizWeek: 13, topic: "Work, Energy and Power – Scalar Product and Work Done by a Force", quizPath: "/quiz/physics/11/13" },
          { subject: "Chemistry", quizWeek: 19, topic: "Thermodynamics – Systems, Internal Energy, Work and the First Law", quizPath: "/quiz/chemistry/11/19" },
          { subject: "Biology", quizWeek: 21, topic: "Cell: The Unit of Life – Cell Theory and Prokaryotic Cells", quizPath: "/quiz/biology/11/21" },
        ],
      },
      {
        week: 6,
        theme: "Matter & Life",
        subjects: [
          { subject: "English", quizWeek: 25, topic: "Speech Writing – Structure, Tone & Persuasion", quizPath: "/quiz/11/25" },
          { subject: "Maths", quizWeek: 33, topic: "Conic Sections - Sections of a Cone and the Circle", quizPath: "/quiz/maths/11/33" },
          { subject: "Physics", quizWeek: 26, topic: "Mechanical Properties of Fluids – Pressure, Pascal's Law and Buoyancy", quizPath: "/quiz/physics/11/26" },
          { subject: "Chemistry", quizWeek: 23, topic: "Equilibrium – Physical and Chemical Equilibrium", quizPath: "/quiz/chemistry/11/23" },
          { subject: "Biology", quizWeek: 29, topic: "Photosynthesis in Higher Plants – Early Experiments, Pigments and the Light Reaction", quizPath: "/quiz/biology/11/29" },
        ],
      },
      {
        week: 7,
        theme: "Waves & Organic Chemistry",
        subjects: [
          { subject: "English", quizWeek: 35, topic: "Discovering Tut: The Saga Continues - A.R. Williams", quizPath: "/quiz/11/35" },
          { subject: "Maths", quizWeek: 46, topic: "Statistics - Standard Deviation of Ungrouped and Grouped Data", quizPath: "/quiz/maths/11/46" },
          { subject: "Physics", quizWeek: 37, topic: "Oscillations – Periodic Motion and Simple Harmonic Motion", quizPath: "/quiz/physics/11/37" },
          { subject: "Chemistry", quizWeek: 34, topic: "Organic Chemistry – IUPAC Nomenclature", quizPath: "/quiz/chemistry/11/34" },
          { subject: "Biology", quizWeek: 37, topic: "Body Fluids and Circulation – Blood, Blood Groups, Coagulation and Lymph", quizPath: "/quiz/biology/11/37" },
        ],
      },
      {
        week: 8,
        theme: "Revision & Integration",
        subjects: [
          { subject: "English", quizWeek: 50, topic: "Hornbill Prose – Revision: Characters & Themes", quizPath: "/quiz/11/50" },
          { subject: "Maths", quizWeek: 52, topic: "Revision 3 - Conics, 3D Geometry, Limits, Derivatives, Statistics and Probability", quizPath: "/quiz/maths/11/52" },
          { subject: "Physics", quizWeek: 52, topic: "Revision – Final Mixed Quiz", quizPath: "/quiz/physics/11/52" },
          { subject: "Chemistry", quizWeek: 52, topic: "Revision – Final Mixed Quiz", quizPath: "/quiz/chemistry/11/52" },
          { subject: "Biology", quizWeek: 52, topic: "Final Revision – Mixed Grade 11 Biology", quizPath: "/quiz/biology/11/52" },
        ],
      },
    ],
  },
  12: {
    grade: 12,
    weeks: [
      {
        week: 1,
        theme: "Foundation Week",
        subjects: [
          { subject: "English", quizWeek: 1, topic: "Reading – Unseen Literary and Descriptive Passages", quizPath: "/quiz/12/1" },
          { subject: "Maths", quizWeek: 1, topic: "Relations - Types of Relations (empty, universal, reflexive, symmetric, transitive)", quizPath: "/quiz/maths/12/1" },
          { subject: "Physics", quizWeek: 1, topic: "Electric Charges and Fields – Electric Charge and Coulomb's Law", quizPath: "/quiz/physics/12/1" },
          { subject: "Chemistry", quizWeek: 1, topic: "Solutions – Types of Solutions and Expressing Concentration", quizPath: "/quiz/chemistry/12/1" },
          { subject: "Biology", quizWeek: 1, topic: "Sexual Reproduction in Flowering Plants – The Stamen, Microsporangium and Pollen Grain", quizPath: "/quiz/biology/12/1" },
        ],
      },
      {
        week: 2,
        theme: "Core Concepts",
        subjects: [
          { subject: "English", quizWeek: 5, topic: "Article and Report Writing – Practice with Cues", quizPath: "/quiz/12/5" },
          { subject: "Maths", quizWeek: 8, topic: "Matrices - Addition and Scalar Multiplication", quizPath: "/quiz/maths/12/8" },
          { subject: "Physics", quizWeek: 7, topic: "Current Electricity – Electric Current, Ohm's Law, Drift Velocity and Mobility", quizPath: "/quiz/physics/12/7" },
          { subject: "Chemistry", quizWeek: 6, topic: "Electrochemistry – The Nernst Equation, Gibbs Energy and Equilibrium Constant", quizPath: "/quiz/chemistry/12/6" },
          { subject: "Biology", quizWeek: 11, topic: "Principles of Inheritance and Variation – Mendel's Experiments and the Monohybrid Cross", quizPath: "/quiz/biology/12/11" },
        ],
      },
      {
        week: 3,
        theme: "Advanced Understanding",
        subjects: [
          { subject: "English", quizWeek: 9, topic: "Flamingo Prose – Extract-Based Practice 2", quizPath: "/quiz/12/9" },
          { subject: "Maths", quizWeek: 15, topic: "Continuity and Differentiability - Continuity", quizPath: "/quiz/maths/12/15" },
          { subject: "Physics", quizWeek: 9, topic: "Current Electricity – Kirchhoff's Rules and the Wheatstone Bridge", quizPath: "/quiz/physics/12/9" },
          { subject: "Chemistry", quizWeek: 9, topic: "Chemical Kinetics – Rate of a Reaction and the Rate Law", quizPath: "/quiz/chemistry/12/9" },
          { subject: "Biology", quizWeek: 16, topic: "Principles of Inheritance and Variation – Mutation, Pedigree Analysis and Genetic Disorders", quizPath: "/quiz/biology/12/16" },
        ],
      },
      {
        week: 4,
        theme: "Applied Learning",
        subjects: [
          { subject: "English", quizWeek: 14, topic: "Reading Comprehension – Discursive Passages", quizPath: "/quiz/12/14" },
          { subject: "Maths", quizWeek: 16, topic: "Continuity and Differentiability - Differentiability and the Chain Rule", quizPath: "/quiz/maths/12/16" },
          { subject: "Physics", quizWeek: 11, topic: "Moving Charges and Magnetism – Biot–Savart Law, Circular Loop, Ampère's Law and the Solenoid", quizPath: "/quiz/physics/12/11" },
          { subject: "Chemistry", quizWeek: 13, topic: "The d- and f-Block Elements – Position, Electronic Configuration and Physical Properties", quizPath: "/quiz/chemistry/12/13" },
          { subject: "Biology", quizWeek: 22, topic: "Molecular Basis of Inheritance – Translation", quizPath: "/quiz/biology/12/22" },
        ],
      },
      {
        week: 5,
        theme: "Complex Topics",
        subjects: [
          { subject: "English", quizWeek: 18, topic: "Notice Writing - Format & Content", quizPath: "/quiz/12/18" },
          { subject: "Maths", quizWeek: 22, topic: "Applications of Derivatives - Local Maxima and Minima (First Derivative Test)", quizPath: "/quiz/maths/12/22" },
          { subject: "Physics", quizWeek: 24, topic: "Ray Optics and Optical Instruments – Refraction and Total Internal Reflection", quizPath: "/quiz/physics/12/24" },
          { subject: "Chemistry", quizWeek: 18, topic: "Coordination Compounds – Werner's Theory and Key Terms", quizPath: "/quiz/chemistry/12/18" },
          { subject: "Biology", quizWeek: 26, topic: "Evolution – Adaptive Radiation and Darwin's Theory of Natural Selection", quizPath: "/quiz/biology/12/26" },
        ],
      },
      {
        week: 6,
        theme: "Specialized Domains",
        subjects: [
          { subject: "English", quizWeek: 22, topic: "Report Writing", quizPath: "/quiz/12/22" },
          { subject: "Maths", quizWeek: 35, topic: "Differential Equations - Variable Separable Method", quizPath: "/quiz/maths/12/35" },
          { subject: "Physics", quizWeek: 31, topic: "Dual Nature of Radiation and Matter – Electron Emission and the Photoelectric Effect", quizPath: "/quiz/physics/12/31" },
          { subject: "Chemistry", quizWeek: 25, topic: "Haloalkanes – Physical Properties and Nucleophilic Substitution (SN1 and SN2)", quizPath: "/quiz/chemistry/12/25" },
          { subject: "Biology", quizWeek: 30, topic: "Human Health and Disease – Immunity", quizPath: "/quiz/biology/12/30" },
        ],
      },
      {
        week: 7,
        theme: "Literature & Applications",
        subjects: [
          { subject: "English", quizWeek: 27, topic: "The Last Lesson (Alphonse Daudet)", quizPath: "/quiz/12/27" },
          { subject: "Maths", quizWeek: 50, topic: "Probability - Bayes' Theorem", quizPath: "/quiz/maths/12/50" },
          { subject: "Physics", quizWeek: 34, topic: "Atoms – The Bohr Model and the Hydrogen Spectrum", quizPath: "/quiz/physics/12/34" },
          { subject: "Chemistry", quizWeek: 32, topic: "Ethers – Preparation, Properties and Reactions", quizPath: "/quiz/chemistry/12/32" },
          { subject: "Biology", quizWeek: 38, topic: "Biotechnology and its Applications – Applications in Agriculture", quizPath: "/quiz/biology/12/38" },
        ],
      },
      {
        week: 8,
        theme: "Grand Revision",
        subjects: [
          { subject: "English", quizWeek: 52, topic: "Grand Revision – All Sections Combined", quizPath: "/quiz/12/52" },
          { subject: "Maths", quizWeek: 46, topic: "Linear Programming - Graphical Method and Optimal Solutions", quizPath: "/quiz/maths/12/46" },
          { subject: "Physics", quizWeek: 52, topic: "Revision – Final Mixed Paper", quizPath: "/quiz/physics/12/52" },
          { subject: "Chemistry", quizWeek: 52, topic: "Final Mixed Paper – Grade 12 Chemistry", quizPath: "/quiz/chemistry/12/52" },
          { subject: "Biology", quizWeek: 52, topic: "Revision – Final Mixed Paper (Grade 12 Biology)", quizPath: "/quiz/biology/12/52" },
        ],
      },
    ],
  },
};

export function getSummerChallenge(grade: number): GradeChallenge | null {
  return SUMMER_CHALLENGE[grade] || null;
}
