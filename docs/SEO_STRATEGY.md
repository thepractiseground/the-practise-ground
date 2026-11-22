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

## Measurement dates
Letter pack GSC 28-day review 8 Dec; image search 15 Dec; Classroom share-click review ~9 Dec; physics numericals/distance/batch 2 about 4 weeks after ship.
