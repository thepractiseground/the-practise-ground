// Hiragana chart data. Romaji uses modified Hepburn (the system most textbooks
// and the JLPT materials use). null = no character in that slot.
// Checked against the Unicode Hiragana block (U+3041–U+309F).

export type Kana = { kana: string; romaji: string; note?: string };
export type KanaRow = { label: string; cells: (Kana | null)[] };

const k = (kana: string, romaji: string, note?: string): Kana => ({ kana, romaji, note });

/** The 46 basic hiragana (gojūon), in a-i-u-e-o columns. */
export const BASIC: KanaRow[] = [
  { label: "", cells: [k("あ", "a"), k("い", "i"), k("う", "u"), k("え", "e"), k("お", "o")] },
  { label: "k", cells: [k("か", "ka"), k("き", "ki"), k("く", "ku"), k("け", "ke"), k("こ", "ko")] },
  { label: "s", cells: [k("さ", "sa"), k("し", "shi"), k("す", "su"), k("せ", "se"), k("そ", "so")] },
  { label: "t", cells: [k("た", "ta"), k("ち", "chi"), k("つ", "tsu"), k("て", "te"), k("と", "to")] },
  { label: "n", cells: [k("な", "na"), k("に", "ni"), k("ぬ", "nu"), k("ね", "ne"), k("の", "no")] },
  { label: "h", cells: [k("は", "ha", "read “wa” as a particle"), k("ひ", "hi"), k("ふ", "fu"), k("へ", "he", "read “e” as a particle"), k("ほ", "ho")] },
  { label: "m", cells: [k("ま", "ma"), k("み", "mi"), k("む", "mu"), k("め", "me"), k("も", "mo")] },
  { label: "y", cells: [k("や", "ya"), null, k("ゆ", "yu"), null, k("よ", "yo")] },
  { label: "r", cells: [k("ら", "ra"), k("り", "ri"), k("る", "ru"), k("れ", "re"), k("ろ", "ro")] },
  { label: "w", cells: [k("わ", "wa"), null, null, null, k("を", "wo", "pronounced “o”; used only as a particle")] },
  { label: "", cells: [k("ん", "n"), null, null, null, null] },
];

/** Dakuten (゛) and handakuten (゜): 25 voiced sounds. */
export const DAKUTEN: KanaRow[] = [
  { label: "g", cells: [k("が", "ga"), k("ぎ", "gi"), k("ぐ", "gu"), k("げ", "ge"), k("ご", "go")] },
  { label: "z", cells: [k("ざ", "za"), k("じ", "ji"), k("ず", "zu"), k("ぜ", "ze"), k("ぞ", "zo")] },
  { label: "d", cells: [k("だ", "da"), k("ぢ", "ji", "rare; じ is used instead"), k("づ", "zu", "rare; ず is used instead"), k("で", "de"), k("ど", "do")] },
  { label: "b", cells: [k("ば", "ba"), k("び", "bi"), k("ぶ", "bu"), k("べ", "be"), k("ぼ", "bo")] },
  { label: "p", cells: [k("ぱ", "pa"), k("ぴ", "pi"), k("ぷ", "pu"), k("ぺ", "pe"), k("ぽ", "po")] },
];

/** Yōon: a consonant + small ゃ, ゅ or ょ. 33 combinations. */
export const YOON: KanaRow[] = [
  { label: "k", cells: [k("きゃ", "kya"), k("きゅ", "kyu"), k("きょ", "kyo")] },
  { label: "s", cells: [k("しゃ", "sha"), k("しゅ", "shu"), k("しょ", "sho")] },
  { label: "t", cells: [k("ちゃ", "cha"), k("ちゅ", "chu"), k("ちょ", "cho")] },
  { label: "n", cells: [k("にゃ", "nya"), k("にゅ", "nyu"), k("にょ", "nyo")] },
  { label: "h", cells: [k("ひゃ", "hya"), k("ひゅ", "hyu"), k("ひょ", "hyo")] },
  { label: "m", cells: [k("みゃ", "mya"), k("みゅ", "myu"), k("みょ", "myo")] },
  { label: "r", cells: [k("りゃ", "rya"), k("りゅ", "ryu"), k("りょ", "ryo")] },
  { label: "g", cells: [k("ぎゃ", "gya"), k("ぎゅ", "gyu"), k("ぎょ", "gyo")] },
  { label: "j", cells: [k("じゃ", "ja"), k("じゅ", "ju"), k("じょ", "jo")] },
  { label: "b", cells: [k("びゃ", "bya"), k("びゅ", "byu"), k("びょ", "byo")] },
  { label: "p", cells: [k("ぴゃ", "pya"), k("ぴゅ", "pyu"), k("ぴょ", "pyo")] },
];

/** First words to read: common, everyday and unambiguous. */
export const FIRST_WORDS: { kana: string; romaji: string; meaning: string; shows?: string }[] = [
  { kana: "ねこ", romaji: "neko", meaning: "cat" },
  { kana: "いぬ", romaji: "inu", meaning: "dog" },
  { kana: "やま", romaji: "yama", meaning: "mountain" },
  { kana: "さくら", romaji: "sakura", meaning: "cherry blossom" },
  { kana: "ともだち", romaji: "tomodachi", meaning: "friend" },
  { kana: "すし", romaji: "sushi", meaning: "sushi" },
  { kana: "きって", romaji: "kitte", meaning: "postage stamp", shows: "small っ doubles the next sound" },
  { kana: "ちょっと", romaji: "chotto", meaning: "a little", shows: "small ょ and small っ" },
  { kana: "おかあさん", romaji: "okaasan", meaning: "mother", shows: "long vowel: あ after か" },
  { kana: "ありがとう", romaji: "arigatō", meaning: "thank you", shows: "う after と makes a long “tō”" },
];
