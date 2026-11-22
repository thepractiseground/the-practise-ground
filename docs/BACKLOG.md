# Backlog (22 Nov 2026)

## In flight
- **Poster branch `feat/poster-qr-fix`** — pushed, unmerged. Needs Ari's corrected poster images (typos/garbling) → rebuild PDFs/thumbnails → preview → approval → merge.
- **Verify OG-image noindex on production**: OG images return `X-Robots-Tag: noindex`, normal quiz pages don't; www robots.txt lacks the two share-image Disallow lines.

## High priority
1. **Quiz enrichment rewrite** (`src/data/quiz-enrichment.json`, shape `{subject:{grade:{week:{introduction, learningObjectives[]}}}}`): ~440 pages have templated/mismatched intros+objectives (english 413, maths 416, science 312, physics/chemistry/biology/maths-higher 104 each). Pilot on the 42 wrong English pages vs all — Ari hasn't chosen. Preview → approval → merge.
2. **Exam-season bundles** (Class 10 Maths, Class 12 sciences) before early December.
3. Retention follow-ups (see `RETENTION.md`).

## Reviews / reminders
- Classroom share data ~9 Dec; letter pack GSC 8 Dec; image search 15 Dec; GSC indexing re-check ~17 Dec; retention GA4 ~2 weeks after 18 Nov.
- Ari manual: URL Inspection → "Request indexing" for ~5 new pages; add sidebar "Scheduled" reminders.

## Later
Class 6–8 posters; extend in-guide quizzes after data; WhatsApp Channel; short videos (adult-framed English vocab, tpg-reel Remotion project); GA "Unassigned" spike; restrict `pdf_download` to same-origin links; mark `pdf_download` as a key event (Ari); update letter guide examples; Sanskrit pages for new books; Kannada → KSEEB.
