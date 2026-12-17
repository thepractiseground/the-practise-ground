import type { Metadata } from "next";
import KanaQuizPage, { type FAQ } from "@/components/KanaQuizPage";
import { KATAKANA_SETS } from "@/data/kana-quiz";
import { fitDescription } from "@/lib/meta";

const URL = "https://www.thepractiseground.in/japanese/katakana-quiz";
const TITLE = "Katakana Quiz: Free Online Practice with Instant Answers";

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(
    "Free katakana quiz: practise all 46 katakana, the voiced sounds, combinations, foreign-word sounds and look-alikes like シ and ツ. Instant answers, retry the ones you miss, no sign-up."
  ),
  keywords: ["katakana quiz", "katakana practice", "katakana test", "katakana quiz online", "learn katakana", "japanese quiz for beginners"],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: fitDescription("Practise reading katakana row by row, all mixed, or just the look-alikes. Instant answers, retry your mistakes, no sign-up."),
    url: URL,
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.thepractiseground.in/posters/thumbnails/katakana-chart-poster.png", width: 600, height: 848, alt: "Katakana chart with romaji" }],
  },
};

const faqs: FAQ[] = [
  { q: "How does the katakana quiz work?", a: "Pick a set, such as rows 1–3, the look-alikes or all 46 characters. Each question shows a katakana character and four sounds to choose from, or the other way round if you pick “Find”. Wrong answers show the right one straight away, and at the end you can retry just the ones you missed." },
  { q: "What is in the look-alikes set?", a: "Katakana that beginners often mix up: シ and ツ, ソ and ン, ク, ケ and タ, ス and ヌ, ワ, ウ, フ and ラ, チ and テ, コ, ユ and ロ, and ノ and メ. The wrong options are picked from the same group, so you have to look closely." },
  { q: "Why are ヂ and ヅ not in the quiz?", a: "ヂ and ヅ sound the same as ジ (ji) and ズ (zu) and are rarely used, so a question about them would have two right answers. They are on the katakana chart for reference." },
  { q: "Is my score saved?", a: "Your best score for each set is saved in your browser on this device only. Nothing is sent to us and there is no sign-up." },
  { q: "Do I need hiragana before katakana?", a: "It helps. Katakana has the same sounds as hiragana, so most learners study hiragana first and then katakana. Try the hiragana quiz if you are just starting." },
];

export default function KatakanaQuizPage() {
  return (
    <KanaQuizPage
      script="katakana"
      name="Katakana"
      url={URL}
      sample="ア イ ウ エ オ"
      sets={KATAKANA_SETS}
      faqs={faqs}
      intro="Practise reading katakana, one row at a time, all mixed, or just the look-alikes like シ and ツ. Instant answers, a retry round for the ones you miss, and no sign-up."
    />
  );
}
