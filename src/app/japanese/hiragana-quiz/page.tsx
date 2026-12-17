import type { Metadata } from "next";
import KanaQuizPage, { type FAQ } from "@/components/KanaQuizPage";
import { HIRAGANA_SETS } from "@/data/kana-quiz";
import { fitDescription } from "@/lib/meta";

const URL = "https://www.thepractiseground.in/japanese/hiragana-quiz";
const TITLE = "Hiragana Quiz: Free Online Practice with Instant Answers";

export const metadata: Metadata = {
  title: TITLE,
  description: fitDescription(
    "Free hiragana quiz: practise reading all 46 hiragana, the voiced sounds and combinations, one row at a time or all mixed. Instant answers, retry the ones you miss, no sign-up."
  ),
  keywords: ["hiragana quiz", "hiragana practice", "hiragana test", "hiragana quiz online", "learn hiragana", "japanese quiz for beginners", "japanese test for beginners"],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: fitDescription("Practise reading hiragana row by row or all mixed. Instant answers, retry your mistakes, no sign-up."),
    url: URL,
    siteName: "The Practise Ground",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://www.thepractiseground.in/posters/thumbnails/hiragana-chart-poster.png", width: 600, height: 848, alt: "Hiragana chart with romaji" }],
  },
};

const faqs: FAQ[] = [
  { q: "How does the hiragana quiz work?", a: "Pick a set, such as rows 1–3 or all 46 characters. Each question shows a hiragana character and four sounds to choose from, or the other way round if you pick “Find”. Wrong answers show the right one straight away, and at the end you can retry just the ones you missed." },
  { q: "Which set should I start with?", a: "Start with rows 1–3 (the a, ka and sa rows). When you score 100% twice in a row, move to rows 4–6, then rows 7–11, then all 46 mixed. Add the voiced sounds and combinations once the basic chart feels easy." },
  { q: "Why are ぢ and づ not in the quiz?", a: "ぢ and づ sound the same as じ (ji) and ず (zu) and are rarely used, so a question about them would have two right answers. They are on the hiragana chart for reference." },
  { q: "Is my score saved?", a: "Your best score for each set is saved in your browser on this device only. Nothing is sent to us and there is no sign-up." },
  { q: "Should I learn hiragana or katakana first?", a: "Hiragana first. It is used for native Japanese words and grammar, so you meet it in almost every sentence. Katakana has the same sounds and is quicker to learn once you know hiragana." },
];

export default function HiraganaQuizPage() {
  return (
    <KanaQuizPage
      script="hiragana"
      name="Hiragana"
      url={URL}
      sample="あ い う え お"
      sets={HIRAGANA_SETS}
      faqs={faqs}
      intro="Practise reading hiragana, one row at a time or all mixed. Instant answers, a retry round for the ones you miss, and no sign-up."
    />
  );
}
