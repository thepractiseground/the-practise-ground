// Practice sets for the hiragana and katakana quizzes. Every question is
// generated from the verified chart data (src/data/hiragana.ts and
// src/data/katakana.ts), so nothing here is hand-typed kana.

import * as H from "./hiragana";
import * as K from "./katakana";
import type { KanaRow } from "./hiragana";

export type QuizItem = { kana: string; romaji: string };
export type QuizSet = { id: string; title: string; sub: string; items: QuizItem[]; confusables?: string[][] };

// Rare characters that share a romaji with a common one (ぢ/じ "ji", づ/ず "zu")
// are left out, so every question has exactly one right answer.
const RARE = new Set(["ぢ", "づ", "ヂ", "ヅ"]);

const items = (rows: KanaRow[]): QuizItem[] =>
  rows.flatMap((r) => r.cells).filter((c): c is NonNullable<typeof c> => !!c && !RARE.has(c.kana)).map(({ kana, romaji }) => ({ kana, romaji }));

const pick = (rows: KanaRow[], from: number, to: number) => items(rows.slice(from, to));

function build(script: typeof H | typeof K, name: string, extra: QuizSet[]): QuizSet[] {
  const basic = items(script.BASIC);
  const voiced = items(script.DAKUTEN);
  const yoon = items(script.YOON);
  return [
    { id: "a-so", title: `${name} rows 1–3`, sub: "a, ka and sa rows", items: pick(script.BASIC, 0, 3) },
    { id: "ta-ho", title: `${name} rows 4–6`, sub: "ta, na and ha rows", items: pick(script.BASIC, 3, 6) },
    { id: "ma-n", title: `${name} rows 7–11`, sub: "ma, ya, ra, wa rows and n", items: pick(script.BASIC, 6, 11) },
    { id: "basic", title: `All 46 basic ${name.toLowerCase()}`, sub: "The full basic chart, mixed", items: basic },
    { id: "voiced", title: "Voiced sounds", sub: "ga, za, da, ba and pa rows", items: voiced },
    { id: "yoon", title: "Combinations", sub: "kya, sho, ju and the rest", items: yoon },
    ...extra,
    {
      id: "all",
      title: "Everything",
      sub: "Every sound on the chart",
      // One character per sound: katakana ウォ is also "wo", so the basic ヲ is kept.
      items: [...basic, ...voiced, ...yoon, ...extra.filter((e) => e.id === "extended").flatMap((e) => e.items)].filter(
        (it, idx, arr) => arr.findIndex((x) => x.romaji === it.romaji) === idx
      ),
    },
  ];
}

export const HIRAGANA_SETS: QuizSet[] = build(H, "Hiragana", [
  {
    id: "lookalikes",
    title: "Look-alikes",
    sub: "さ き ち, ぬ め, ね れ わ and more",
    items: [],
    confusables: [["さ", "き", "ち"], ["ぬ", "め"], ["ね", "れ", "わ"], ["は", "ほ", "ま"], ["る", "ろ"], ["い", "り"], ["こ", "に"], ["う", "つ"], ["あ", "お"]],
  },
]);

export const KATAKANA_SETS: QuizSet[] = build(K, "Katakana", [
  { id: "extended", title: "Sounds for foreign words", sub: "fa, ti, va, she and more", items: items(K.EXTENDED) },
  {
    id: "lookalikes",
    title: "Look-alikes",
    sub: "シ ツ, ソ ン, ク ケ タ and more",
    items: [],
    confusables: [["シ", "ツ"], ["ソ", "ン"], ["ク", "ケ", "タ"], ["ス", "ヌ"], ["ワ", "ウ", "フ", "ラ"], ["チ", "テ"], ["コ", "ユ", "ロ"], ["ノ", "メ"]],
  },
]);

// Fill the look-alike sets from their groups.
for (const sets of [HIRAGANA_SETS, KATAKANA_SETS]) {
  const all = sets.find((s) => s.id === "basic")!.items;
  for (const s of sets) {
    if (s.confusables) {
      const wanted = new Set(s.confusables.flat());
      s.items = all.filter((i) => wanted.has(i.kana));
    }
  }
}
