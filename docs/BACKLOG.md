# Backlog (22 Nov 2026)

## In flight
- **Poster branch `feat/poster-qr-fix`** — pushed, unmerged. Needs Ari's corrected poster images (typos/garbling) → rebuild PDFs/thumbnails → preview → approval → merge.
- **Verify OG-image noindex on production**: OG images return `X-Robots-Tag: noindex`, normal quiz pages don't; www robots.txt lacks the two share-image Disallow lines.

## High priority
1. **Quiz content gaps found in the Dec 2026 intro rewrite** (intros for all 461 templated weeks rewritten 9 Dec; 800+ flagged questions fixed; 77 labels made to match questions). Still open:
   - **Maths 9 weekly track rewritten (Dec 2026, 52 weeks, CBSE 2025-26 rationalised syllabus).** **Realigned 9 Dec 2026 to Ganita Manjari Parts I + II (14 chapters → 52 weeks; ~16 old weeks reused, rest new; blind-solved 1300/1300, flags fixed).** Old Euclid, lines & angles, congruence, statistics, surds and factor-theorem weeks dropped (not in the new book).
   - **Maths 8, 7 and 6 weekly tracks rewritten (Dec 2026, 52 weeks each) to the new Ganita Prakash 8, 7 and 6 books.** **Maths 5 rewritten (9 Dec 2026) to NCERT Maths Mela 5** (numbers to 99,999, no decimals, angles as turns, no HCF/LCM/Roman numerals). Maths 6: check w23 (HCF/LCM named) and w25 notch-shape wording. Maths 8/7: check w46 (circle area) and w11/w18/w21 extras against the book when convenient.
   - Duplicate English sets: none left in G5–G10 (English 10 w25, 31, 35, 44, 47, 52 rewritten 9 Dec 2026).
   - **English 9–12 answer-length cue (found 9 Dec 2026):** share of items where the correct option is clearly the longest — English 11: 68% → **fixed 9 Dec 2026 (now 2.5%; all 52 weeks repaired/rewritten, explanations added, weeks 27/28/30/36/38/49/50 retargeted to the 2025–26 syllabus)** **then realigned 10 Dec 2026 to the CBSE 2026-27 syllabus (Hornbill minus The Ailing Planet + Snapshots: Class XI grammar = gap filling and re-ordering/transformation; note-making + 50-word summary; data-based case passages; ads, posters, speeches and debates; 11 weeks new, 23 literature weeks fixed; 1,125 items blind-solved, all flags fixed, changed weeks re-solved)**, English 12: 60% → **fixed 9 Dec 2026 (now 1.8%; all 52 weeks repaired/rewritten, explanations added, writing and literature weeks retargeted to the 2025–26 syllabus)** **then realigned 10 Dec 2026 to the CBSE 2026-27 syllabus (no grammar in the Class XII paper: 13 grammar weeks replaced with reading/data, notice + invitation, letters, article + report practice, Flamingo prose/poetry and Vistas extract weeks, Flamingo inference and Vistas long-answer weeks; poems now one per week; 375 new items blind-solved, all keys correct, flags fixed, changed weeks re-solved)**, English 9: 33% → **fixed 9 Dec 2026 (now 3.1%; 36 weeks repaired, all 1,300 items have explanations; then **realigned 9 Dec 2026 to the CBSE 2026-27 syllabus and NCERT Kaveri: 18 literature weeks (8 units + 2 revision), syllabus grammar list, the 10 exam writing tasks, data-based reading; blind-solved 1300/1300, flags fixed)**, English 10: 23% → **realigned 9 Dec 2026 to the CBSE 2026-27 syllabus (First Flight + Footprints Without Feet: 27 text weeks + 4 literature revision; grammar limited to the 5 syllabus points; formal letter + analytical paragraph; data-based reading). Length cue now 3.5%, all items have explanations, blind-solved 1300/1300.** English 7: 17% → **realigned 10 Dec 2026 to NCERT Poorvi Grade 7 (2025): 15 chapter weeks + 1 year-end revision (weeks 25, 28, 30, 34–38, 44–50, 52) replaced overlapping reading-skill/writing weeks; grammar weeks 1, 2, 5, 6, 8, 10, 13, 19, 21, 24, 51 and reading/writing weeks 26, 27, 29, 31–33, 39, 43 rewritten. Length cue now 0.5%, all 1,300 items have explanations, 875 new items blind-solved, all keys correct, flags fixed.** English 8: 21% → **realigned 10 Dec 2026 to NCERT Poorvi (2025): 15 chapter weeks + 1 year-end revision (weeks 2, 15, 26–28, 30, 34–36, 40, 44–48, 52) replaced overlapping grammar/writing weeks; weeks 9, 10, 12–14, 16, 21, 29 (grammar) and 31–33, 37–39, 41–43 (reading/writing, candidate-line items) rewritten. Length cue now 0.8%, all 1,300 items have explanations, 825 new items blind-solved, all keys correct, flags fixed.** (chance is ~15–20%; Maths ≤4%, Science ~20%). Worst: English 11 w17–52 and English 12 w13–52 (literature weeks, often 20–25 of 25 items). English 10 writing-skills weeks (12, 15, 17, 19, 21, 28, 30, 32–45) use vague fragment stems ("The tone should be:"). Spot error: English 12 w30 "The Rattrap" item on the peddler's name has no correct option. Needs a rewrite pass.
   - English 10 labels not yet checked: w15, w18, w20 (clashes with w22), w36–38.
2. **Exam-season bundles** (Class 10 Maths, Class 12 sciences) before early December.
3. Retention follow-ups (see `RETENTION.md`).

## Reviews / reminders
- Classroom share data ~9 Dec; letter pack GSC 8 Dec; image search 15 Dec; GSC indexing re-check ~17 Dec; retention GA4 ~2 weeks after 18 Nov.
- **~1 Jan 2027 — GSC review of the 3–4 Dec 2026 SEO batch** (see `SEO_STRATEGY.md` → "Dec 2026 batch"):
  - **Grade 9 title test:** compare CTR + clicks of `/quiz/9/*` (test) vs `/quiz/8/*` (control) for the 28 days before 4 Dec vs after. Baseline Nov: G9 CTR 3.98% pos 6.7; G8 CTR 3.79% pos 6.6. If G9 CTR rises relative to G8 without losing position → roll "‹Topic› Quiz for Class N with Answers" to all grades (`CLASS_TITLE_TEST_GRADES` in `src/app/quiz/[grade]/[week]/page.tsx`); if worse → revert.
  - `/fun` average position (baseline 7.2–8.3) and clicks/day (baseline 30–60).
  - Letter guide class/CBSE queries (baseline ~16k impr at pos 6.5); active/passive and parts-of-speech CTR/position.
- Ari manual: URL Inspection → "Request indexing" for ~5 new pages; add sidebar "Scheduled" reminders.

## Later
Class 6–8 posters; extend in-guide quizzes after data; WhatsApp Channel; short videos (adult-framed English vocab, tpg-reel Remotion project); GA "Unassigned" spike; restrict `pdf_download` to same-origin links; mark `pdf_download` as a key event (Ari); letter guide examples (done 4 Dec: CBSE 2026-27 section, editor letter, bio-data; PDF pack checklist updated 4 Dec to the CBSE 5-mark split + Class 12 closings note; generator `../_letterpack_build/build_pack.py` needs reportlab<4.3 on Python 3.9 and FD/OUT repointed); mental maths tricks post (pos 6.2, CTR normal for position — content depth, not snippet); Sanskrit pages for new books; Kannada → KSEEB.

## Retention Phase 1 follow-ups (7 Dec 2026)
- [ ] **Ari:** GA4 → Admin → Custom definitions:
  - add `lens` (event-scoped)
  - add `tpg_tester` (user-scoped)
  - add `tpg_homescreen` (user-scoped)
  - Claude to remind after merge.
- [ ] **Ari:** Upstash Redis integration + push env keys in Vercel, then redeploy.
- [ ] **Ari:** TPG WhatsApp Channel (later).
- [ ] 4-week check against docs/RETENTION.md targets (~4 weeks after merge), then 8-week check.

- **Answer-position pattern — fixed 9 Dec 2026:** 1,187 weeks (29,675 questions across Maths, Science, Physics, Chemistry, Biology, English and NCERT Class 9) placed the correct option by one fixed rotated sequence. Options were re-ordered with a seeded, balanced per-week shuffle (question text, options and explanations unchanged; "None of these" options kept last). Any future apply.py must use the seeded shuffle from scratchpad e12/apply.py, not the fixed SEQ.
