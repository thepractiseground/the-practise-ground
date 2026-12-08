# SEO & Traffic Strategy

Full research (Aug 2026) is in project memory / `TPG_Traffic_Strategy_2026-08.md`. Summary:

## Ranked routes
1. **New-NCERT-textbook chapter MCQs + competency practice.** New books replaced incumbents' page-level equity (Classes 6–8 changed 2024–26, 9 & 11 in Apr 2026, 10 & 12 in 2027–28). Name pages as content: "MCQ Questions for Class 9 Science Exploration Chapter 3 with Answers". "with answers PDF" is the key modifier. New titles — Class 9: Exploration (Sci), Ganita Manjari (Maths), Kaveri (Eng), Ganga (Hindi), Sharada (Skt); Classes 6–8: Curiosity, Ganita Prakash, Poorvi/Mridang, Malhar, Santoor.
2. **Third language:** Sanskrit is the sweet spot (books changed: Deepakam 6–8, Sharada 9). Re-aim Kannada at KSEEB state board. R3 internal assessment only until ~2030–31.
3. **WhatsApp/teacher groups:** WhatsApp strips referrers (shows as "direct"). Forwardable objects = PDF, per-chapter deep link. UTM-tag everything (`utm_source=whatsapp`).
4. Third-language visibility fixes (orphaned Classes 7–10, server-render questions).
5. Video: brand asset, not traffic (~0.57% of views click through).

**Avoid:** sample papers/PYQ, worksheets as an India play, mind maps, board-exam news, old-textbook NCERT solutions head terms, GEO/AI-referral chasing.

## Tactics that shipped (Nov 2026)
Free printable PDFs with QR + "print and pin on your classroom noticeboard" line; CTR/title rewrites on high-impression pages; distance-formula calculator; physics numericals hub; in-guide mini quizzes; doubled-brand titles removed everywhere. Dropped: midpoint/slope calculators (no standalone demand).

## GSC findings (Nov 2026)
- **404s:** mostly old Next build assets (`/_next/static/...`) — benign.
- **Discovered / Crawled – not indexed:** crawl-priority + thin quiz pages. Quiz pages had intro + objectives + questions but no answers → added answer keys (`QuizQuestionList`). Quiz enrichment text is templated/mismatched on ~440 pages (see BACKLOG) — fixing this is the next quality lever.
- **Blocked by robots.txt (224) / Indexed though blocked (57):** OG/Twitter image routes were disallowed. Fixed: robots.txt now only disallows `/default-funnel-step-*`; OG/Twitter images are crawlable but served with `X-Robots-Tag: noindex` header (`next.config.ts`). Verify on production www, not previews.
- Re-check GSC ~17 Dec 2026.

## Dec 2026 batch (shipped 3–4 Dec, from Nov GSC export)
- **Diagnosis:** blog = 62% of impressions but 10% of clicks (CTR 0.26%); quiz pages = 72% of clicks (CTR ~4%, pos 5–8). Pages at **position ~1 with <0.5% CTR** (trig, geometry, generic letter/voice head terms) are answered on the SERP (AI Overview / snippet): don't chase with titles; grow the rankable long tail instead.
- `/fun`: H1 "Fun Quizzes & Tests to Take for Free", random-quiz button, intro + FAQ (FAQPage JSON-LD), link to the fun-quizzes blog post. Title untouched (11 Nov rewrite lifted CTR ~1.8%→2.6% at flat pos ~7.8).
- `BlogQuizCTA`: "Fun & Learning" posts without a grade → `/fun`; per-post overrides (`POST_QUIZ_OVERRIDES`): second-language → `/third-language`, science-experiments → `/quiz/science/5`. Previously these fell through to the English Grade 8/5 quiz.
- Letter guide: CBSE 2026-27 Class 10/12 pattern from official SQPs + marking schemes (Class 10: formal letter, ~120 words, 5 marks; Class 12: editor letter or job application + bio-data, 120–150 words, 5 marks; split Format 1/Content 2/Organisation 1/Accuracy 1; Class 12 closings "Yours truly" (editor) / "Yours sincerely" (job)). Fixed a ~10-mark split that was wrong for CBSE.
- `markdown.ts`: paragraphs whose every line is 4-space indented keep line breaks (`.markdown-indented`); sample letters had collapsed addresses.
- Active/passive: 12-tense chart, pronoun/modal/question/imperative/two-object rules, factual fixes, practice answers. Parts of speech: multi-role word table, 10-item practice with answers, CTA links.
- **Title test:** Grade 9 English week pages "‹Topic› Quiz for Class 9 with Answers", Grade 8 control. Review ~1 Jan 2027 (BACKLOG).

## GSC check 9 Dec 2026 (3 months, 7 Sep–6 Dec: 49.2k clicks, 2.56m impressions, CTR 1.9%, pos 4.8)
- Biggest low-CTR pages are still SERP-answered head terms at position ~1 (trig "sin cos tan" 414k impr 0.1%; letter "formal and informal letter" 353k 0.6%; geometry 146k 0%; active/passive 47k; "types of reactions"). Titles won't move these.
- Quiz hubs (e.g. /quiz/maths/6 4%, /quiz/science/6 9% at pos 3–5) are normal for position; searches say "class 6", titles say "Grade 6". Fold hubs into the ~1 Jan Class-title decision rather than changing them now.
- Small title/intent gaps (low volume): class-12 "90 percent" post (0 clicks / ~800 impr), English "full marks" post, articles a/an/the.

## Measurement dates
Letter pack GSC 28-day review 8 Dec; image search 15 Dec; Classroom share-click review ~9 Dec; physics numericals/distance/batch 2 about 4 weeks after ship.
