// Katakana chart data. Romaji uses modified Hepburn, matching the hiragana chart.
// null = no character in that slot. Checked against the Unicode Katakana block (U+30A0–U+30FF).

import type { Kana, KanaRow } from "./hiragana";

const k = (kana: string, romaji: string, note?: string): Kana => ({ kana, romaji, note });

/** The 46 basic katakana, in a-i-u-e-o columns. */
export const BASIC: KanaRow[] = [
  { label: "", cells: [k("ア", "a"), k("イ", "i"), k("ウ", "u"), k("エ", "e"), k("オ", "o")] },
  { label: "k", cells: [k("カ", "ka"), k("キ", "ki"), k("ク", "ku"), k("ケ", "ke"), k("コ", "ko")] },
  { label: "s", cells: [k("サ", "sa"), k("シ", "shi", "two dots on the left, long stroke sweeps up (compare ツ)"), k("ス", "su"), k("セ", "se"), k("ソ", "so", "one dot at the top, long stroke sweeps down (compare ン)")] },
  { label: "t", cells: [k("タ", "ta"), k("チ", "chi"), k("ツ", "tsu", "two dots along the top, long stroke sweeps down (compare シ)"), k("テ", "te"), k("ト", "to")] },
  { label: "n", cells: [k("ナ", "na"), k("ニ", "ni"), k("ヌ", "nu"), k("ネ", "ne"), k("ノ", "no")] },
  { label: "h", cells: [k("ハ", "ha"), k("ヒ", "hi"), k("フ", "fu"), k("ヘ", "he"), k("ホ", "ho")] },
  { label: "m", cells: [k("マ", "ma"), k("ミ", "mi"), k("ム", "mu"), k("メ", "me"), k("モ", "mo")] },
  { label: "y", cells: [k("ヤ", "ya"), null, k("ユ", "yu"), null, k("ヨ", "yo")] },
  { label: "r", cells: [k("ラ", "ra"), k("リ", "ri"), k("ル", "ru"), k("レ", "re"), k("ロ", "ro")] },
  { label: "w", cells: [k("ワ", "wa"), null, null, null, k("ヲ", "wo", "pronounced “o”; rarely used in modern Japanese")] },
  { label: "", cells: [k("ン", "n", "one dot on the left, long stroke sweeps up (compare ソ)"), null, null, null, null] },
];

/** Dakuten (゛) and handakuten (゜): 25 voiced sounds. */
export const DAKUTEN: KanaRow[] = [
  { label: "g", cells: [k("ガ", "ga"), k("ギ", "gi"), k("グ", "gu"), k("ゲ", "ge"), k("ゴ", "go")] },
  { label: "z", cells: [k("ザ", "za"), k("ジ", "ji"), k("ズ", "zu"), k("ゼ", "ze"), k("ゾ", "zo")] },
  { label: "d", cells: [k("ダ", "da"), k("ヂ", "ji", "rare; ジ is used instead"), k("ヅ", "zu", "rare; ズ is used instead"), k("デ", "de"), k("ド", "do")] },
  { label: "b", cells: [k("バ", "ba"), k("ビ", "bi"), k("ブ", "bu"), k("ベ", "be"), k("ボ", "bo")] },
  { label: "p", cells: [k("パ", "pa"), k("ピ", "pi"), k("プ", "pu"), k("ペ", "pe"), k("ポ", "po")] },
];

/** Yōon: a consonant + small ャ, ュ or ョ. 33 combinations. */
export const YOON: KanaRow[] = [
  { label: "k", cells: [k("キャ", "kya"), k("キュ", "kyu"), k("キョ", "kyo")] },
  { label: "s", cells: [k("シャ", "sha"), k("シュ", "shu"), k("ショ", "sho")] },
  { label: "t", cells: [k("チャ", "cha"), k("チュ", "chu"), k("チョ", "cho")] },
  { label: "n", cells: [k("ニャ", "nya"), k("ニュ", "nyu"), k("ニョ", "nyo")] },
  { label: "h", cells: [k("ヒャ", "hya"), k("ヒュ", "hyu"), k("ヒョ", "hyo")] },
  { label: "m", cells: [k("ミャ", "mya"), k("ミュ", "myu"), k("ミョ", "myo")] },
  { label: "r", cells: [k("リャ", "rya"), k("リュ", "ryu"), k("リョ", "ryo")] },
  { label: "g", cells: [k("ギャ", "gya"), k("ギュ", "gyu"), k("ギョ", "gyo")] },
  { label: "j", cells: [k("ジャ", "ja"), k("ジュ", "ju"), k("ジョ", "jo")] },
  { label: "b", cells: [k("ビャ", "bya"), k("ビュ", "byu"), k("ビョ", "byo")] },
  { label: "p", cells: [k("ピャ", "pya"), k("ピュ", "pyu"), k("ピョ", "pyo")] },
];

/** Extra combinations used only in katakana, for sounds from other languages. */
export const EXTENDED: KanaRow[] = [
  { label: "f", cells: [k("ファ", "fa"), k("フィ", "fi"), k("フェ", "fe"), k("フォ", "fo")] },
  { label: "v", cells: [k("ヴァ", "va"), k("ヴィ", "vi"), k("ヴェ", "ve"), k("ヴォ", "vo")] },
  { label: "w", cells: [k("ウィ", "wi"), k("ウェ", "we"), k("ウォ", "wo"), null] },
  { label: "", cells: [k("ティ", "ti"), k("ディ", "di"), k("トゥ", "tu"), k("ドゥ", "du")] },
  { label: "", cells: [k("シェ", "she"), k("ジェ", "je"), k("チェ", "che"), k("ヴ", "vu")] },
];

/** First words to read: common loanwords. Romaji uses ō, ī, ā for long vowels. */
export const FIRST_WORDS: { kana: string; romaji: string; meaning: string; shows?: string }[] = [
  { kana: "インド", romaji: "Indo", meaning: "India" },
  { kana: "パン", romaji: "pan", meaning: "bread" },
  { kana: "バス", romaji: "basu", meaning: "bus" },
  { kana: "テレビ", romaji: "terebi", meaning: "television" },
  { kana: "カメラ", romaji: "kamera", meaning: "camera" },
  { kana: "ピザ", romaji: "piza", meaning: "pizza" },
  { kana: "コーヒー", romaji: "kōhī", meaning: "coffee", shows: "ー makes the vowel before it long" },
  { kana: "ノート", romaji: "nōto", meaning: "notebook", shows: "ー after ノ: “nō”" },
  { kana: "サッカー", romaji: "sakkā", meaning: "football (soccer)", shows: "small ッ doubles the next sound" },
  { kana: "コンピューター", romaji: "konpyūtā", meaning: "computer", shows: "small ュ and two long vowels" },
];
