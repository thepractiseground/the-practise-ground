import Link from "next/link";
import FeatureIcon from "@/components/FeatureIcon";

type QuizRow = {
  label: string;
  emoji: string;
  iconColor: string;
  links: [string, string][];
};

const g = (prefix: string, gs: number[]): [string, string][] => gs.map((n) => [String(n), `${prefix}${n}`]);

const quizRows: QuizRow[] = [
  { label: "English", emoji: "📖", iconColor: "text-orange-300", links: g("/quiz/", [5, 6, 7, 8, 9, 10, 11, 12]) },
  { label: "Maths", emoji: "🔢", iconColor: "text-emerald-300", links: g("/quiz/maths/", [5, 6, 7, 8, 9, 10, 11, 12]) },
  { label: "Science", emoji: "⚛️", iconColor: "text-purple-300", links: g("/quiz/science/", [5, 6, 7, 8, 9, 10]) },
  { label: "Physics", emoji: "⚡", iconColor: "text-sky-300", links: g("/quiz/physics/", [11, 12]) },
  { label: "Chemistry", emoji: "🧪", iconColor: "text-teal-300", links: g("/quiz/chemistry/", [11, 12]) },
  { label: "Biology", emoji: "🧬", iconColor: "text-green-300", links: g("/quiz/biology/", [11, 12]) },
  { label: "Maths Higher", emoji: "📐", iconColor: "text-rose-300", links: g("/quiz/maths-higher/", [11, 12]) },
  {
    label: "Languages",
    emoji: "🌍",
    iconColor: "text-sky-300",
    links: [
      ["French", "/quiz/french"],
      ["German", "/quiz/german"],
      ["Spanish", "/quiz/spanish"],
    ],
  },
  {
    label: "3rd language",
    emoji: "📝",
    iconColor: "text-orange-300",
    links: [
      ["Hindi", "/third-language/hindi/class-6"],
      ["Kannada", "/third-language/kannada/class-6"],
    ],
  },
  { label: "English level", emoji: "🔤", iconColor: "text-amber-300", links: [["A2", "/quiz/english/a2"], ["B1", "/quiz/english/b1"]] },
];

const practiceLinks: [string, string][] = [
  ["8-Week Challenge", "/summer-challenge"],
  ["Fun Quizzes", "/fun"],
  ["Posters & Printables", "/posters-printables"],
  ["Colouring Books", "/colouring-books"],
  ["Blog", "/blog"],
];

const aboutLinks: [string, string][] = [
  ["For Parents", "/for-parents"],
  ["For Schools", "/for-schools"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
  ["Donate", "/donate"],
];

function LinkColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h3 className="text-white font-semibold mb-4">{title}</h3>
      <ul className="space-y-2.5 text-sm">
        {links.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className="text-gray-400 hover:text-brand-orange transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="tpg-footer text-gray-300" style={{ backgroundColor: "var(--color-footer-bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-8 gap-y-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3">
            <Link href="/" className="inline-block mb-4">
              <div className="border-2 border-gray-400 rounded-md px-2 py-1">
                <span className="text-[10px] text-gray-400 block leading-tight">THE</span>
                <span className="text-sm font-bold text-brand-orange leading-tight">PRACTISE</span>
                <span className="text-[10px] text-gray-300 block leading-tight tracking-[0.25em]">GROUND</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Free weekly quizzes for Grades 5–12. 39,000+ questions, no sign-up, completely free.
            </p>
            <p className="text-sm text-gray-500">hello@thepractiseground.in</p>
          </div>

          {/* Quizzes: one line per subject */}
          <div className="col-span-2 md:col-span-5">
            <h3 className="text-white font-semibold mb-4">Quizzes</h3>
            <ul className="space-y-2 text-sm">
              {quizRows.map((row) => (
                <li key={row.label} className="flex items-center gap-3">
                  <span className="flex items-center gap-2 w-32 shrink-0 whitespace-nowrap text-gray-200">
                    <FeatureIcon emoji={row.emoji} size="bare" className={row.iconColor} />
                    {row.label}
                  </span>
                  <span className="flex flex-wrap gap-x-2.5 gap-y-1">
                    {row.links.map(([label, href]) => (
                      <Link
                        key={href}
                        href={href}
                        aria-label={/^\d+$/.test(label) ? `${row.label} Grade ${label}` : undefined}
                        className="text-gray-400 hover:text-brand-orange transition-colors"
                      >
                        {label}
                      </Link>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <LinkColumn title="Practice" links={practiceLinks} />
          </div>
          <div className="md:col-span-2">
            <LinkColumn title="About" links={aboutLinks} />
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} The Practise Ground. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-brand-orange transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand-orange transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
